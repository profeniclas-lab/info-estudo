import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS,questionsForModule } from '../js/data/questions.js';
import { INF_REAL_LOTE_09_QUESTIONS as L9 } from '../js/data/informatica/questoes-reais-lote-09.js';
import { MODULES } from '../js/data/modules.js';
import {createInitialState} from '../js/core/state.js';
import {renderQuestionBank,startBankSession,answerBankQuestion,updateBankFilter} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {renderQuestionMedia} from '../js/core/question-media.js';
const keys=new Set(MODULES.flatMap(m=>m.subtopics.map(s=>s.id)));
test('L09 36 reais novos; 159 reais; 520 autorais; 679 totais',()=>{
 assert.equal(L9.length,36);assert.equal(QUESTIONS.length,679);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,159);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,679);
 assert.deepEqual(QUESTIONS.slice(-36).map(x=>x.id),L9.map(x=>x.id));
});
test('Gabarito técnico, alternativa correta, comentários independentes e subtópicos',()=>{
 for(const q of L9){
  assert.ok(keys.has(q.subtopicId),q.id);
  assert.equal(q.moduleId,q.subtopicId.slice(0,6));
  assert.ok(q.options.length===2||q.options.length===4||q.options.length===5,q.id);
  assert.equal(q.optionComments.length,q.options.length,q.id);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'),q.id);
  assert.equal(q.optionComments.filter(c=>c.startsWith('Correta:')).length,1,q.id);
  assert.equal(q.fonte.gabaritoInformado,null);assert.equal(q.fonte.autorizacaoRepublicacaoConferida,false);
  assert.equal(q.revisao.divergenciaGabarito,null);
  assert.ok(q.observacaoTecnicaGabarito.includes('independente'),q.id);
  assert.ok(q.id.endsWith('-L09'));
 }
});
test('Três imagens completas do PDF, sem dependências externas',()=>{
 const ids=['4463271','4462360','4461955'];
 assert.equal(L9.filter(q=>q.imagens).length,3);
 for(const id of ids){const q=L9.find(x=>x.fonte.identificacaoQConcursos==='Q'+id);
  assert.ok(q.imagens[0].src.includes('lote-09'));assert.ok(renderQuestionMedia(q).includes('<img'),q.id);
 }
});
test('Banco com filtros e nota técnica somente depois de responder',()=>{
 for(const [origin,count] of [['real',159],['autoral',520],['ambas',679]]){
  const st=createInitialState();assert.ok(updateBankFilter(st,'origem',origin));
  const out={innerHTML:''};renderQuestionBank(out,st);assert.ok(startBankSession(st));
  assert.equal(st.progress.questionBank.session.ids.length,count);assert.ok(validateStateForSaving(st));
 }
 const q=L9[0],st=createInitialState();assert.ok(updateBankFilter(st,'moduleId',q.moduleId));
 assert.ok(startBankSession(st));st.progress.questionBank.session.ids=[q.id];st.progress.questionBank.session.cursor=0;
 const out={innerHTML:''};renderQuestionBank(out,st);assert.ok(!out.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.ok(answerBankQuestion(st,q.id,q.answer));renderQuestionBank(out,st);
 assert.ok(out.innerHTML.includes(q.observacaoTecnicaGabarito));
});
test('Simulado INF-26 inclui as novas questões e mantém progresso antigo',()=>{
 const st=createInitialState(),oldId='Q-INF-25-001-01';st.progress.questionHistory[oldId]={correct:false,updatedAt:'2026-11-30T10:00:00Z'};
 const old=JSON.stringify(st.progress.questionHistory[oldId]),pool=questionsForModule('INF-26');
 assert.ok(startSimulado(st,'modulo:INF-26','40').ok);
 const ids=st.progress.simulados.active.ids;assert.equal(ids.length,40);
 assert.ok(L9.filter(q=>q.moduleId==='INF-26').filter(q=>ids.includes(q.id)).length>=14);
 for(const id of ids)assert.ok(answerSimulado(st,id,QUESTIONS.find(q=>q.id===id).answer));
 assert.ok(finishSimulado(st));assert.equal(st.progress.simulados.active.correct,40);
 assert.equal(JSON.stringify(st.progress.questionHistory[oldId]),old);
 assert.ok(inspectProgressIdentity(st).ok);assert.ok(validateStateForSaving(st));
});
test('PDF: quatro questões com gabarito incerto não são incorporadas',()=>{
 const pending=['Q4368542','Q4301733','Q4294393','Q4269985'];
 assert.ok(pending.every(id=>!L9.some(q=>q.fonte.identificacaoQConcursos===id)));
 assert.equal(L9.filter(q=>q.moduleId==='INF-26').length,16);
 assert.equal(L9.filter(q=>q.moduleId!=='INF-26').length,20);
});
