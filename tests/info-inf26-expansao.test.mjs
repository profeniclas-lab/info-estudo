/** INFO-ESTUDO — INF-26 e complementos Teams/Android, contrato pedagógico e regressão. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, ALL_PLANNED_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { DIAGNOSTICS, getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
import { INF_26_QUESTIONS } from '../js/data/informatica/inf-26-questions.js';
import { createInitialState } from '../js/core/state.js';
import { createExerciseSession, answerExercise, assessExercise, renderExercises } from '../js/features/exercises.js';
import { startSimulado, answerSimulado, finishSimulado } from '../js/features/simulados.js';
import { renderModuleDetail } from '../js/features/module-detail.js';
import { renderQuestionBank, startBankSession, updateBankFilter } from '../js/features/banco-questoes.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';

const mid='INF-26';
const m=MODULES.find(m=>m.id===mid);
const autorais=QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const reais=QUESTIONS.filter(q=>q.origem==='REAL');
const correct=[1,2,1,3,0,1,2,3,1,1,3,0,0,2,1,0,1,2,3,0];
const types=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'].sort();

test('INF-26 publicado: currículo com 26 módulos, 130 subtópicos e IDs estáveis',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(MODULES.length,26);
 assert.equal(ALL_PLANNED_MODULES.length,26);
 assert.equal(MODULES.reduce((n,x)=>n+x.subtopics.length,0),130);
 assert.equal(m.subtopics.length,5);
 assert.deepEqual(m.subtopics.map(s=>s.id),[1,2,3,4,5].map(n=>`INF-26-${String(n).padStart(3,'0')}`));
 assert.deepEqual(MODULES.slice(0,25).map(x=>x.id),Array.from({length:25},(_,i)=>`INF-${String(i+1).padStart(2,'0')}`));
});

test('Cinco aulas inéditas longas e cinco diagnósticos por subtópico',()=>{
 const cards=getDiagnosticCards(m);
 assert.equal(cards.length,5);
 assert.equal(Object.keys(LESSONS).length,130);
 assert.equal(Object.keys(DIAGNOSTICS).length,26);
 for(const t of m.subtopics){
  const a=LESSONS[t.id];assert.equal(a.id,t.id);
  assert.equal(a.explanation.split('\n\n').length,4,t.id);
  assert.ok(a.explanation.length>1800,t.id);
  for(const key of ['objective','concept','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(a[key]?.length>55,t.id+'/'+key);
  assert.ok(cards.some(c=>c.subtopicId===t.id));
 }
 assert.equal(new Set(cards.map(c=>c.question)).size,5);
});

test('Catálogo: 520 autorais, 159 reais, 679 no total, sem IDs repetidos',()=>{
 assert.equal(QUESTIONS.length,679);
 assert.equal(autorais.length,520);
 assert.equal(reais.length,159);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,679);
 assert.equal(INF_26_QUESTIONS.length,20);
 assert.equal(questionsForModule(mid).length,42);
 assert.equal(reais.filter(q=>q.moduleId===mid).length,22);
});

test('20 questões: quatro por subtópico, comentários individuais, sete formatos e gabaritos auditados',()=>{
 assert.deepEqual([...new Set(INF_26_QUESTIONS.map(q=>q.type))].sort(),types);
 for(let i=0;i<INF_26_QUESTIONS.length;i++){
  const q=INF_26_QUESTIONS[i], t=String(Math.floor(i/4)+1).padStart(3,'0'),n=String(i%4+1).padStart(2,'0');
  assert.equal(q.id,`Q-INF-26-${t}-${n}`);
  assert.equal(q.subtopicId,`INF-26-${t}`);
  assert.equal(q.answer,correct[i],q.id);
  assert.equal(q.difficulty,i%4<2?'media':'dificil',q.id);
  assert.equal(q.options.length,q.optionComments.length);
  assert.equal(new Set(q.options).size,q.options.length);
  assert.equal(q.optionComments.filter(c=>c.startsWith('Correta:')).length,1);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'));
  assert.ok(q.optionComments.every(c=>c.length>65));
  for(const key of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[key]?.length>50,`${q.id}/${key}`);
  assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
  if(i%4===0)assert.deepEqual(q.options,['CERTO','ERRADO']);
 }
 for(const t of m.subtopics){const qs=INF_26_QUESTIONS.filter(q=>q.subtopicId===t.id);assert.equal(qs.length,4);assert.equal(qs.filter(q=>q.difficulty==='media').length,2);}
});

test('Exercícios novos: 10 médias e 6 difíceis, IDs e respostas estáveis',()=>{
 const byId=new Map(INF_26_QUESTIONS.map(q=>[q.id,q]));
 for(let i=0;i<30;i++){
  const st=createInitialState();assert.ok(createExerciseSession(st,mid));
  const session=st.progress.exercises[mid];assert.equal(session.ids.length,16);assert.equal(new Set(session.ids).size,16);
  assert.equal(session.ids.filter(id=>byId.get(id)?.difficulty==='media').length,10);
  assert.equal(session.ids.filter(id=>byId.get(id)?.difficulty==='dificil').length,6);
  for(const id of session.ids){const q=byId.get(id);assert.ok(q);const order=session.optionOrders[id];assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,n)=>n));}
  assert.ok(validateStateForSaving(st));
 }
});

test('INF-26 mantém salvamento, histórico anterior, autoavaliação e identidade',()=>{
 const st=createInitialState();const old='Q-INF-25-001-01';
 st.progress.questionHistory[old]={lastAnswer:1,correct:true,assessment:'seguro',updatedAt:'2026-01-01T00:00:00.000Z'};
 const snapshot=JSON.stringify(st.progress.questionHistory[old]);
 assert.ok(createExerciseSession(st,mid));const qid=st.progress.exercises[mid].ids[0],q=QUESTIONS.find(q=>q.id===qid);
 assert.ok(answerExercise(st,mid,qid,q.answer));assert.ok(assessExercise(st,mid,qid,'seguro'));
 assert.equal(JSON.stringify(st.progress.questionHistory[old]),snapshot);
 assert.ok(validateStateForSaving(st));assert.ok(inspectProgressIdentity(st).ok);
});

test('Simulado completo de INF-26 e Banco com filtro REAL/AUTORAL/AMBAS',()=>{
 const st=createInitialState();assert.ok(startSimulado(st,`modulo:${mid}`,20).ok);
 const ids=st.progress.simulados.active.ids;assert.equal(ids.length,20);assert.equal(new Set(ids).size,20);
 for(const id of ids){const q=QUESTIONS.find(q=>q.id===id);assert.ok(answerSimulado(st,id,q.answer));}
 assert.ok(finishSimulado(st));assert.equal(st.progress.simulados.active.correct,20);
 for(const [origin,count] of [['real',159],['autoral',520],['ambas',679]]){
  const s=createInitialState(),main={innerHTML:''};assert.ok(updateBankFilter(s,'origem',origin));
  renderQuestionBank(main,s);assert.ok(startBankSession(s));assert.equal(s.progress.questionBank.session.ids.length,count);
 }
 const main={innerHTML:''};renderModuleDetail(main,mid,createInitialState());assert.match(main.innerHTML,/Inteligência Artificial/);
 const ex={innerHTML:''};renderExercises(ex,mid,createInitialState());assert.match(ex.innerHTML,/Praticar o que aprendi/);
});

test('Teams e segurança básica Android incluídos em aulas existentes; nenhum Math novo',()=>{
 assert.match(LESSONS['INF-15-004'].explanation,/Microsoft Teams/);
 assert.match(LESSONS['INF-15-003'].explanation,/Microsoft Teams/);
 assert.match(LESSONS['INF-15-004'].explanation,/OneDrive ou SharePoint/);
 assert.match(LESSONS['INF-20-002'].explanation,/sandbox/);
 assert.match(LESSONS['INF-20-002'].explanation,/Android/);
 assert.ok(!m.subtopics.some(s=>/LibreOffice Math/i.test(s.title)));
 assert.ok(!Object.values(LESSONS).filter(l=>l.id.startsWith('INF-26')).some(l=>/LibreOffice Math/i.test(l.explanation)));
});
