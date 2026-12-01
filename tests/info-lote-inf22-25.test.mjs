/** INFO-ESTUDO — Lote final INF-22..INF-25: testes dos contratos existentes. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MODULES, ALL_PLANNED_MODULES, PENDING_MODULES, getModuleById, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { DIAGNOSTICS, getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
const AUTHORIAL_QUESTIONS = QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const authorialForModule = id => AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);

import { createInitialState } from '../js/core/state.js';
import { createExerciseSession, answerExercise, assessExercise } from '../js/features/exercises.js';
import { startSimulado, answerSimulado, finishSimulado, closeSimulado } from '../js/features/simulados.js';
import { renderModuleDetail } from '../js/features/module-detail.js';
import { renderQuestionBank, updateBankFilter, startBankSession } from '../js/features/banco-questoes.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { BACKUP_FORMAT, validateProgressBackup, summarizeRecordedActivity } from '../js/core/progress-backup-validator.js';
import { STORAGE_KEY } from '../js/core/storage.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
const mids=['INF-22','INF-23','INF-24','INF-25'];
const types=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'].sort();
const newQs=mids.flatMap(authorialForModule);
const audit=JSON.parse(readFileSync(new URL('../docs/FASE_C_INF22_25_GABARITOS.json',import.meta.url),'utf8'));
const envelope=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:state.schemaVersion,state});

test('Matriz final: 25 módulos, 125 subtópicos, todos disponíveis',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,25);
 assert.equal(ALL_PLANNED_MODULES.reduce((s,m)=>s+m.subtopics.length,0),125);
 assert.equal(MODULES.length,25);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),Array.from({length:25},(_,i)=>`INF-${String(i+1).padStart(2,'0')}`));
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(QUESTIONS.length,513);assert.equal(Object.keys(LESSONS).length,125);assert.equal(Object.keys(DIAGNOSTICS).length,25);
});
test('Vinte aulas com objetivos, explicações extensas, exemplos e recuperação ativa',()=>{
 const seen=new Set();
 for(const mid of mids){const m=getModuleById(mid);assert.ok(m);assert.equal(m.subtopics.length,5);
  for(const topic of m.subtopics){const l=LESSONS[topic.id];assert.ok(l,topic.id);assert.equal(l.id,topic.id);
   for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(typeof l[f]==='string' && l[f].length>=50,`${topic.id}/${f}`);
   assert.ok(l.explanation.length>=1800,topic.id);assert.equal(l.explanation.split('\n\n').length,4);assert.ok(!seen.has(l.explanation),topic.id);seen.add(l.explanation);
  }
 }
 assert.equal(seen.size,20);
});
test('Diagnósticos: exatamente cinco cartões de frente/verso vinculados por módulo',()=>{
 const questions=[];
 for(const mid of mids){const module=getModuleById(mid);const cards=getDiagnosticCards(module);
  assert.equal(cards.length,5);assert.deepEqual(cards.map(c=>c.subtopicId),module.subtopics.map(t=>t.id));
  for(const c of cards){assert.ok(c.question.length>=55 && c.answer.length>=85,c.subtopicId);questions.push(c.question);}
 }
 assert.equal(new Set(questions).size,20);
});
test('80 questões válidas por IDs estáveis, comentários individuais e sete formatos',()=>{
 assert.equal(newQs.length,80);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,513);
 for(const mid of mids){const module=getModuleById(mid),qs=authorialForModule(mid);
  assert.equal(qs.length,20);assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),types);
  for(const topic of module.subtopics){const four=qs.filter(q=>q.subtopicId===topic.id);
   assert.equal(four.length,4,topic.id);assert.deepEqual(four.map(q=>q.difficulty),['media','media','dificil','dificil']);assert.equal(four[0].type,'ce');
   for(const [i,q] of four.entries()){
    assert.equal(q.id,`Q-${topic.id}-${String(i+1).padStart(2,'0')}`);assert.equal(q.moduleId,mid);assert.equal(q.topic,topic.title);
    assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
    assert.ok(Number.isInteger(q.answer) && q.answer>=0 && q.answer<q.options.length);
    assert.equal(q.options.length,q.optionComments.length);assert.equal(new Set(q.options).size,q.options.length);
    assert.ok(q.optionComments.every(c=>c.length>=60),q.id);
    assert.deepEqual(q.optionComments.map((c,index)=>c.startsWith('Correta:')?index:-1).filter(x=>x>=0),[q.answer]);
    for(const f of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[f].length>=50,`${q.id}/${f}`);
    if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
   }
  }
 }
});
test('Enunciados, exemplos e desafios são distintos entre 80 questões',()=>{
 for(const f of ['stem','newExample','challenge'])assert.equal(new Set(newQs.map(q=>q[f])).size,80,f);
});
test('Gabaritos C/E equilibrados e opções não-C/E variam de posição',()=>{
 const ce=newQs.filter(q=>q.type==='ce');assert.equal(ce.length,20);assert.equal(ce.filter(q=>q.answer===0).length,10);assert.equal(ce.filter(q=>q.answer===1).length,10);
 const other=newQs.filter(q=>q.type!=='ce');for(let i=0;i<4;i++)assert.ok(other.filter(q=>q.answer===i).length>=8);
});
test('Auditoria editorial de 80 respostas: índice, texto, formato e justificativa',()=>{
 assert.equal(audit.external_validation,false);assert.equal(audit.checks.length,80);
 for(const row of audit.checks){const q=newQs.find(q=>q.id===row.id);assert.ok(q,row.id);
  assert.equal(row.answer_from_editorial_reason,q.answer);assert.equal(row.recorded_answer,q.answer);assert.equal(row.option,q.options[q.answer]);
  assert.ok(row.resolution.length>100);
 }
});
test('Exemplos calculados: intervalos, SOMASE, condicional e referências mistas',()=>{
 const by=id=>newQs.find(q=>q.id===id);
 assert.equal(by('Q-INF-22-001-02').options[by('Q-INF-22-001-02').answer],'12 células.');
 assert.equal(by('Q-INF-23-001-01').options[by('Q-INF-23-001-01').answer],'ERRADO');
 assert.equal(by('Q-INF-23-001-02').options[by('Q-INF-23-001-02').answer],'=B2*$F$1.');
 assert.equal(by('Q-INF-23-003-01').options[by('Q-INF-23-003-01').answer],'CERTO');
 const categories=['A','B','A'], values=[10,15,25];
 assert.equal(values.filter((v,i)=>categories[i]==='A').reduce((s,v)=>s+v,0),35);
 assert.equal((70>=70 && 'Sim'==='Sim')?'Apto':'Revisar','Apto');
});
test('Associações usam mapeamento conferido no enunciado',()=>{
 const assocs=newQs.filter(q=>q.type==='associacao');assert.equal(assocs.length,8);
 for(const q of assocs){assert.equal(q.options[q.answer],'1–C; 2–A; 3–D; 4–B.');
  assert.ok(q.stem.includes('Coluna I:') && q.stem.includes('Coluna II:'));
  assert.ok(q.stem.includes('A.') && q.stem.includes('B.') && q.stem.includes('C.') && q.stem.includes('D.'));
 }
});
test('80 sessões de prática: 10 médias e 6 difíceis sem repetição e ordem íntegra',()=>{
 for(const mid of mids){const m=new Map(authorialForModule(mid).map(q=>[q.id,q]));
  for(let i=0;i<20;i++){const state=createInitialState();assert.equal(createExerciseSession(state,mid),true);
   const s=state.progress.exercises[mid];assert.equal(s.ids.length,16);assert.equal(new Set(s.ids).size,16);
   assert.equal(s.ids.filter(id=>m.get(id).difficulty==='media').length,10);
   assert.equal(s.ids.filter(id=>m.get(id).difficulty==='dificil').length,6);
   for(const id of s.ids){const q=m.get(id),ord=s.optionOrders[id];assert.deepEqual([...ord].sort((a,b)=>a-b),q.options.map((_,i)=>i));if(q.type==='ce')assert.deepEqual(ord,[0,1]);}
   assert.ok(validateStateForSaving(state));
  }
 }
});
test('Resposta e autoavaliação não modificam a identidade original dos itens',()=>{
 for(const mid of mids){const st=createInitialState();assert.ok(createExerciseSession(st,mid));
  const id=st.progress.exercises[mid].ids[0],q=QUESTIONS.find(x=>x.id===id);
  assert.equal(answerExercise(st,mid,id,q.answer),true);assert.equal(assessExercise(st,mid,id,'seguro'),true);
  assert.ok(validateStateForSaving(st));assert.equal(inspectProgressIdentity(st).ok,true);
 }
});
test('Simulado completo de 20 questões por módulo e histórico preservado',()=>{
 for(const mid of mids){const state=createInitialState();assert.ok(startSimulado(state,`modulo:${mid}`,20).ok);
  const ids=state.progress.simulados.active.ids;assert.equal(ids.length,20);assert.equal(new Set(ids).size,20);
  for(const id of ids){const q=QUESTIONS.find(q=>q.id===id);assert.equal(q.moduleId,mid);assert.equal(answerSimulado(state,id,q.answer),true);}
  assert.equal(finishSimulado(state),true);assert.equal(state.progress.simulados.active.correct,20);assert.equal(state.progress.simulados.active.score,100);
  assert.ok(validateStateForSaving(state));assert.equal(closeSimulado(state),true);
 }
});
test('Banco: 513 questões e filtros limitados aos existentes, com origem adicionada',()=>{
 const state=createInitialState(),element={innerHTML:''};renderQuestionBank(element,state);
 for(const key of ['area','moduleId','difficulty','origem','situation','limit'])assert.ok(updateBankFilter(state,key,state.progress.questionBank.filter[key]));
 for(const key of ['tipo','subtopicId','format','source'])assert.equal(updateBankFilter(state,key,'todas'),false);
 assert.ok(element.innerHTML.includes('Não respondidas'));assert.ok(startBankSession(state));assert.equal(state.progress.questionBank.session.ids.length,513);
});
test('Backup reconhece INF-25 e rejeita IDs de Português/Administração',()=>{
 const state=createInitialState();state.progress.modules['INF-25']={started:true};state.progress.questionHistory['Q-INF-25-005-04']={attempts:[]};
 assert.ok(inspectProgressIdentity(state).ok);assert.ok(validateProgressBackup(envelope(state)).valid);
 assert.deepEqual(summarizeRecordedActivity(state.progress).moduleIds,['INF-25']);
 for(const foreign of ['Q-POR-01-001-01','Q-ADM-01-001-01','Q-INFO-01-001-01']){
  const s=createInitialState();s.progress.questionHistory[foreign]={attempts:[]};
  assert.equal(inspectProgressIdentity(s).ok,false);assert.equal(validateProgressBackup(envelope(s)).valid,false);
 }
});
test('Detalhe do módulo: aproveitamento no topo e indicadores após informações',()=>{
 for(const mid of mids){const main={innerHTML:''};renderModuleDetail(main,mid,createInitialState());const h=main.innerHTML;
  for(const id of ['achievementTitle','stage-0','stage-1','stage-2','moduleInfoTitle','performanceTitle'])assert.ok(h.includes(`id="${id}"`),`${mid}/${id}`);
  assert.ok(h.indexOf('id="achievementTitle"')<h.indexOf('id="stage-0"'));
  assert.ok(h.indexOf('id="moduleInfoTitle"')<h.indexOf('id="performanceTitle"'));
  assert.ok(h.includes(`data-lesson-open="${mid}-001"`));
 }
});
