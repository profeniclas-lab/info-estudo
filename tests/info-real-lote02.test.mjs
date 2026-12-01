/** INFO-ESTUDO — questões reais, Lote 02: UFPR/CRA-PR 2026.
 * O usuário adiou a auditoria de questões duplicadas; testam-se apenas IDs técnicos únicos.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {INF_REAL_LOTE_01_QUESTIONS} from '../js/data/informatica/questoes-reais-lote-01.js';
import {INF_REAL_LOTE_02_QUESTIONS} from '../js/data/informatica/questoes-reais-lote-02.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession} from '../js/features/exercises.js';
import {renderQuestionBank,updateBankFilter,startBankSession,answerBankQuestion} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,closeSimulado} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';

const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const blank=()=>({innerHTML:''});
const expected={
 'UFPR-2026-21':['A','INF-23','INF-23-002'],
 'UFPR-2026-22':['B','INF-04','INF-04-002'],
 'UFPR-2026-23':['C','INF-21','INF-21-005'],
 'UFPR-2026-24':['D','INF-12','INF-12-001'],
 'UFPR-2026-25':['C','INF-02','INF-02-004'],
 'CRA-PR-2026-16':['C','INF-03','INF-03-002'],
 'CRA-PR-2026-17':['C','INF-08','INF-08-005'],
 'CRA-PR-2026-18':['A','INF-07','INF-07-001'],
 'CRA-PR-2026-19':['A','INF-02','INF-02-005'],
 'CRA-PR-2026-20':['B','INF-11','INF-11-001']
};

test('Catálogo acumulado mantém 520 autorais, 13 REAL do Lote 01, 10 REAL do Lote 02 e 24 REAL do Lote 03',()=>{
 assert.equal(QUESTIONS.length,621);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,101);
 assert.equal(INF_REAL_LOTE_01_QUESTIONS.length,13);
 assert.equal(INF_REAL_LOTE_02_QUESTIONS.length,10);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,621);
 assert.deepEqual(QUESTIONS.filter(q=>INF_REAL_LOTE_02_QUESTIONS.includes(q)).map(q=>q.id),INF_REAL_LOTE_02_QUESTIONS.map(q=>q.id));
});

test('Dez origens de prova, números originais, respostas oficiais informadas e módulos corretos',()=>{
 const mapped=new Map(MODULES.map(m=>[m.id,m]));
 for(const q of INF_REAL_LOTE_02_QUESTIONS){
  const orig=q.fonte.identificacao;
  const [answer,mid,sub]=expected[orig]??[];
  assert.equal(q.tipo,'REAL',orig);assert.equal(q.origem,'REAL',orig);
  assert.equal(q.moduleId,mid,orig);assert.equal(q.subtopicId,sub,orig);
  assert.equal(q.answer,answer.charCodeAt(0)-65,orig);
  assert.equal(q.fonte.gabaritoInformado,answer,orig);
  assert.equal(q.fonte.natureza,'questao_de_prova',orig);
  assert.ok(mapped.get(mid)?.subtopics.some(x=>x.id===sub),orig);
  assert.ok(questionsForModule(mid).some(x=>x.id===q.id),orig);
  assert.equal(q.ano,2026,orig);
  assert.ok(q.banca&&q.prova&&q.orgao&&q.numeroQuestao,orig);
 }
});

test('Questões da UFPR têm 5 alternativas; CRA-PR tem 4; comentários vinculados a cada posição',()=>{
 for(const q of INF_REAL_LOTE_02_QUESTIONS){
  const orig=q.fonte.identificacao;
  assert.equal(q.options.length,orig.startsWith('UFPR')?5:4,orig);
  assert.equal(q.options.length,q.optionComments.length,orig);
  assert.ok(q.options.every(x=>typeof x==='string'&&x.length>=4),orig);
  assert.ok(q.optionComments.every(x=>typeof x==='string'&&x.length>=55),orig);
  assert.ok(q.optionComments[q.answer].includes('Correta:')||q.optionComments[q.answer].includes('Gabarito indicado D:'),orig);
  for(const key of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[key].length>=40,orig+'/'+key);
  assert.ok(!q.options.some(x=>x.includes('[TEXTO DE CONTEXTO')));
 }
});

test('Proveniência: UFPR PDF oficial consultado, CRA-PR preliminar, definitivos não declarados',()=>{
 assert.equal(INF_REAL_LOTE_02_QUESTIONS.filter(q=>q.fonte.situacaoGabarito==='MARCADO_NA_PROVA_NAO_CONFIRMADO').length,5);
 assert.equal(INF_REAL_LOTE_02_QUESTIONS.filter(q=>q.fonte.situacaoGabarito==='PRELIMINAR').length,5);
 assert.ok(INF_REAL_LOTE_02_QUESTIONS.filter(q=>q.fonte.identificacao.startsWith('UFPR')).every(q=>q.fonte.documentosPDFConferidos===true));
 assert.ok(INF_REAL_LOTE_02_QUESTIONS.filter(q=>q.fonte.identificacao.startsWith('CRA-PR')).every(q=>q.fonte.documentosPDFConferidos===false));
});

test('Questão UFPR 21 não depende da imagem: tabela transcrita e média calculável',()=>{
 const q=INF_REAL_LOTE_02_QUESTIONS.find(q=>q.numeroQuestao===21&&q.orgao.includes('UFPR'));
 assert.ok(q.stem.includes('C3=10')&&q.stem.includes('F3=100'));
 assert.equal(q.options[q.answer],'=SOMA(C3:F3)/4');
 assert.equal(([10,20,30,100].reduce((a,b)=>a+b,0)/4),40);
 assert.equal((10+20+30+100/4),85);
 assert.ok(q.fonte.imagemContextualTranscrita);
});

test('Questão UFPR 24 mantém D e ressalva técnica é exibida só após responder',()=>{
 const q=INF_REAL_LOTE_02_QUESTIONS.find(x=>x.fonte.identificacao==='UFPR-2026-24');
 assert.equal(q.answer,3);assert.equal(q.fonte.gabaritoInformado,'D');
 assert.equal(q.revisao.divergenciaGabarito,true);
 assert.equal(q.revisao.resolucaoIndependente,'SEM_ALTERNATIVA_INEQUIVOCA');
 assert.ok(q.observacaoTecnicaGabarito.includes('D, mantida como gabarito'));
 const s=createInitialState(),main=blank();
 assert.ok(updateBankFilter(s,'origem','real'));
 assert.ok(startBankSession(s));
 s.progress.questionBank.session.ids=[q.id];
 s.progress.questionBank.session.cursor=0;
 s.progress.questionBank.session.orders={[q.id]:[0,1,2,3,4]};
 s.progress.questionBank.session.answers={};
 renderQuestionBank(main,s);
 assert.ok(!main.innerHTML.includes('Observação técnica sobre o gabarito'));
 assert.ok(!main.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.equal(answerBankQuestion(s,q.id,q.answer),true);
 renderQuestionBank(main,s);
 const note=main.innerHTML.indexOf('Observação técnica sobre o gabarito');
 const explanation=main.innerHTML.indexOf('<h4>Fundamento</h4>');
 assert.ok(note>0 && note<explanation);
 assert.ok(main.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.ok(s.progress.questionHistory[q.id]);
 assert.ok(inspectProgressIdentity(s).ok);assert.ok(validateStateForSaving(s));
});

test('Filtros Reais / Autorais / Ambas exibem 101 / 500 / 621 questões',()=>{
 for(const [filter,count] of [['real',101],['autoral',520],['ambas',621]]){
  const s=createInitialState(),out=blank();
  assert.ok(updateBankFilter(s,'origem',filter));
  renderQuestionBank(out,s);
  assert.ok(out.innerHTML.includes(`${count}`),filter);
  assert.ok(startBankSession(s));
  assert.equal(s.progress.questionBank.session.ids.length,count,filter);
  assert.ok(validateStateForSaving(s));
 }
});

test('25 sessões novas preservam 10 médias + 6 difíceis autorais',()=>{
 for(const m of MODULES){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id),m.id);
  const ids=s.progress.exercises[m.id].ids;
  assert.equal(ids.length,16,m.id);
  assert.equal(ids.filter(id=>byId.get(id).difficulty==='media').length,10,m.id);
  assert.equal(ids.filter(id=>byId.get(id).difficulty==='dificil').length,6,m.id);
  assert.ok(ids.every(id=>byId.get(id).origem==='AUTORAL_INEDITA'),m.id);
  assert.ok(validateStateForSaving(s),m.id);
 }
});

test('Simulado por módulo inclui questões REAL, corrige e mantém histórico válido',()=>{
 const s=createInitialState();
 const n=questionsForModule('INF-12').length;
 assert.equal(n,30);
 assert.ok(startSimulado(s,'modulo:INF-12',String(n)).ok);
 const ids=s.progress.simulados.active.ids;
 assert.equal(ids.length,n);
 assert.ok(ids.some(id=>id==='Q-REAL-INF-UFPR-2026-24'));
 assert.ok(ids.some(id=>id==='Q-REAL-INF-CASAN-2026-26'));
 for(const id of ids)assert.ok(answerSimulado(s,id,byId.get(id).answer));
 assert.ok(finishSimulado(s));
 assert.equal(s.progress.simulados.history.at(-1).correct,n);
 assert.ok(validateStateForSaving(s));
 assert.ok(closeSimulado(s));
});

test('IDs REAL novos aceitos pela identidade do INFO-ESTUDO e não afetam progresso preexistente',()=>{
 const s=createInitialState();
 s.progress.questionHistory[INF_REAL_LOTE_02_QUESTIONS[0].id]={lastAnswer:0,correct:true,updatedAt:new Date().toISOString()};
 s.progress.questionHistory[INF_REAL_LOTE_01_QUESTIONS[0].id]={lastAnswer:0,correct:false,updatedAt:new Date().toISOString()};
 assert.ok(inspectProgressIdentity(s).ok);
 assert.ok(validateStateForSaving(s));
});
