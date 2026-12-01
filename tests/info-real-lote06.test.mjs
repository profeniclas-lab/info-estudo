import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
import { MODULES } from '../js/data/modules.js';
import { INF_REAL_LOTE_06_QUESTIONS as L6 } from '../js/data/informatica/questoes-reais-lote-06.js';
import { createInitialState } from '../js/core/state.js';
import { updateBankFilter, startBankSession, renderQuestionBank, answerBankQuestion, closeBankSession } from '../js/features/banco-questoes.js';
import { createExerciseSession } from '../js/features/exercises.js';
import { startSimulado, answerSimulado, finishSimulado, closeSimulado } from '../js/features/simulados.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
const qMap = new Map(QUESTIONS.map(q=>[q.id,q]));
const blank=()=>({innerHTML:''});
test('Lote 06 tem 15 itens, catálogo acumulado 520 autorais + 123 reais, IDs únicos',()=>{
 assert.equal(L6.length,15);assert.equal(QUESTIONS.length,643);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,123);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,643);
 assert.deepEqual(QUESTIONS.slice(-45,-30).map(q=>q.id),L6.map(q=>q.id));
});
test('15 questões do lote possuem campos completos, módulos válidos, enunciados revisados e gabaritos documentais',()=>{
 const mods=new Map(MODULES.map(m=>[m.id,m]));
 for(const q of L6){
  assert.equal(q.origem,'REAL');assert.equal(q.tipo,'REAL');
  assert.ok(q.id.endsWith('-L06'),q.id);assert.ok(mods.get(q.moduleId)?.subtopics.some(s=>s.id===q.subtopicId),q.id);
  assert.equal(q.options.length,q.optionComments.length,q.id);assert.ok(q.options.length===2||q.options.length===5);
  assert.ok(q.answer>=0&&q.answer<q.options.length);
  assert.equal(q.fonte.gabaritoInformado, q.type==='ce'?q.options[q.answer]:'ABCDE'[q.answer],q.id);
  assert.equal(q.revisao.resolucaoIndependente,q.fonte.gabaritoInformado,q.id);
  assert.equal(q.revisao.divergenciaGabarito,false,q.id);
  assert.equal(q.fonte.documentosPDFConferidos,false,q.id);
  assert.ok(q.optionComments.every(s=>s.length>45),q.id);
  for(const f of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[f]?.length>30,q.id+'/'+f);
  assert.ok(!q.stem.includes('pescaria')&&!q.stem.includes('de Prova pacotes'),q.id);
  assert.equal(questionsForModule(q.moduleId).some(x=>x.id===q.id),true);
 }
 assert.equal(L6.some(q=>q.fonte.identificacao==='UFRJ-2026-026'),false);
});
test('Filtro mantém REAL/AUTORAL/AMBAS após novo lote e registra resposta sem alterar o histórico',()=>{
 for(const [origem,count] of [['real',123],['autoral',520],['ambas',643]]){
  const s=createInitialState();assert.equal(updateBankFilter(s,'origem',origem),true);
  const el=blank();renderQuestionBank(el,s);assert.ok(el.innerHTML.includes(String(count)),origem);
  assert.ok(startBankSession(s));assert.equal(s.progress.questionBank.session.ids.length,count);
  assert.ok(validateStateForSaving(s));assert.ok(closeBankSession(s));
 }
 const s=createInitialState();assert.ok(updateBankFilter(s,'origem','real'));assert.ok(startBankSession(s));
 const id=s.progress.questionBank.session.ids[0],q=qMap.get(id);assert.ok(answerBankQuestion(s,id,q.answer));
 assert.ok(inspectProgressIdentity(s).ok);assert.ok(validateStateForSaving(s));
});
test('25 exercícios continuam exclusivamente autorais com 16 questões por tentativa',()=>{
 for(const m of MODULES){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id),m.id);
  const ids=s.progress.exercises[m.id].ids;assert.equal(ids.length,16);
  assert.ok(ids.every(id=>qMap.get(id).origem==='AUTORAL_INEDITA'),m.id);
 }
});
test('Simulado aceita item REAL do Lote 06 e registra correção sem alterar ID',()=>{
 const s=createInitialState();const q=L6[0];const n=questionsForModule(q.moduleId).length;
 assert.ok(startSimulado(s,'modulo:'+q.moduleId,String(n)).ok);
 const ids=s.progress.simulados.active.ids;assert.ok(ids.includes(q.id));
 for(const id of ids)assert.ok(answerSimulado(s,id,qMap.get(id).answer));
 assert.ok(finishSimulado(s));assert.ok(validateStateForSaving(s));assert.ok(closeSimulado(s));
});
