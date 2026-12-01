/** INFO-ESTUDO L08 — transcrição Gran Questões, gabaritos técnicos sem status oficial. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
import { INF_REAL_LOTE_08_QUESTIONS as L8 } from '../js/data/informatica/questoes-reais-lote-08.js';
import { INF_REAL_LOTE_07_QUESTIONS as L7 } from '../js/data/informatica/questoes-reais-lote-07.js';
import { MODULES } from '../js/data/modules.js';
import {createInitialState} from '../js/core/state.js';
import {renderQuestionBank,startBankSession,answerBankQuestion,updateBankFilter} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const subtopics=new Set(MODULES.flatMap(m=>m.subtopics.map(t=>t.id)));
const seen=new Set('4364833 4432066 4482878 4341593 4320885 4369695 4773507 4309699 4634433 4386378 4369697 4792949 4394698 4314442 4634435 4314434 4387559 4752625 4386122 4328942 4277773 4074306'.split(' '));

test('L08 incorpora 22 IDs Gran únicos; catálogo 520 autorais + 159 reais',()=>{
 assert.equal(L8.length,22);
 assert.equal(QUESTIONS.length,679);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,159);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,679);
 assert.deepEqual(QUESTIONS.slice(-58,-36).map(q=>q.id),L8.map(q=>q.id));
 assert.deepEqual(QUESTIONS.slice(-66,-58).map(q=>q.id),L7.map(q=>q.id));
 assert.deepEqual(new Set(L8.map(q=>q.fonte.identificacaoGran.slice(1))),seen);
});

test('Gabarito é independente, nunca documental/oficial; respostas e comentários coerentes',()=>{
 for(const q of L8){
  assert.ok(subtopics.has(q.subtopicId),q.id);
  assert.equal(q.moduleId,q.subtopicId.slice(0,6));
  assert.ok(['ce','classica'].includes(q.type));
  assert.ok(q.options.length===2||q.options.length===4||q.options.length===5);
  if(q.type==='ce') assert.deepEqual(q.options,['CERTO','ERRADO']);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
  assert.equal(q.optionComments.length,q.options.length,q.id);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'),q.id);
  assert.equal(q.optionComments.filter(c=>c.startsWith('Correta:')).length,1,q.id);
  assert.equal(q.fonte.gabaritoInformado,null);
  assert.equal(q.fonte.situacaoGabarito,'SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE');
  assert.equal(q.fonte.documentosPDFConferidos,false);
  assert.equal(q.fonte.autorizacaoRepublicacaoConferida,false);
  assert.equal(q.revisao.divergenciaGabarito,null);
  assert.equal(q.revisao.necessitaConferenciaPDF,true);
  assert.ok(q.observacaoTecnicaGabarito.includes('sem conferência oficial'));
  assert.ok(/^Gran Q\d{7}$/.test(q.numeroQuestao),q.id);
  for(const k of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k]?.length>30,q.id+':'+k);
 }
});

test('INF-06, INF-09 e INF-10 deixam de estar zerados; mantém-se a origem das questões',()=>{
 for(const [id,count] of [['INF-06',3],['INF-09',3],['INF-10',1]]){
  assert.equal(questionsForModule(id).filter(q=>q.origem==='REAL').length,count,id);
 }
 assert.ok(!L8.some(q=>['4369690','4849928'].some(k=>q.fonte.identificacaoGran==='Q'+k)));
});

test('Filtros do banco mantêm 159 reais, 520 autorais e 679 itens no conjunto',()=>{
 for(const [origin,count] of [['real',159],['autoral',520],['ambas',679]]){
  const st=createInitialState();assert.ok(updateBankFilter(st,'origem',origin));
  const out={innerHTML:''};renderQuestionBank(out,st);
  assert.ok(startBankSession(st));assert.equal(st.progress.questionBank.session.ids.length,count);
  if(origin==='real')assert.ok(L8.every(q=>st.progress.questionBank.session.ids.includes(q.id)));
  assert.ok(validateStateForSaving(st));
 }
});

test('Observação sobre gabarito técnico só aparece após resposta no Banco',()=>{
 const q=L8.find(x=>x.fonte.identificacaoGran==='Q4320885');
 const st=createInitialState();assert.ok(updateBankFilter(st,'moduleId',q.moduleId));
 assert.ok(startBankSession(st));
 st.progress.questionBank.session.ids=[q.id];st.progress.questionBank.session.cursor=0;
 const out={innerHTML:''};renderQuestionBank(out,st);
 assert.ok(!out.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.ok(answerBankQuestion(st,q.id,q.answer));
 renderQuestionBank(out,st);
 assert.ok(out.innerHTML.includes(q.observacaoTecnicaGabarito));
});

test('Simulado completo do INF-09 corrige as novas questões sem alterar histórico antigo',()=>{
 const st=createInitialState();
 const oldId='Q-INF-25-001-01';st.progress.questionHistory[oldId]={correct:false,updatedAt:'2026-11-30T10:00:00.000Z'};
 const snapshot=JSON.stringify(st.progress.questionHistory[oldId]);
 const pool=questionsForModule('INF-09');
 assert.equal(pool.length,23);
 assert.ok(startSimulado(st,'modulo:INF-09',String(pool.length)).ok);
 const ids=st.progress.simulados.active.ids;
 assert.equal(ids.length,pool.length);
 assert.ok(L8.filter(q=>q.moduleId==='INF-09').every(q=>ids.includes(q.id)));
 for(const id of ids)assert.ok(answerSimulado(st,id,byId.get(id).answer));
 assert.ok(finishSimulado(st));assert.equal(st.progress.simulados.active.correct,pool.length);
 assert.equal(JSON.stringify(st.progress.questionHistory[oldId]),snapshot);
 assert.ok(inspectProgressIdentity(st).ok);assert.ok(validateStateForSaving(st));
});
