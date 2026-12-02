/** INFO-ESTUDO — Lote 07: oito pendências reais agora classificadas (IA, Teams, Android). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
import { INF_REAL_LOTE_07_QUESTIONS as L7 } from '../js/data/informatica/questoes-reais-lote-07.js';
import { INF_REAL_LOTE_06_QUESTIONS as L6 } from '../js/data/informatica/questoes-reais-lote-06.js';
import { MODULES } from '../js/data/modules.js';
import { createInitialState } from '../js/core/state.js';
import { renderQuestionBank, startBankSession, updateBankFilter } from '../js/features/banco-questoes.js';
import { startSimulado, answerSimulado, finishSimulado } from '../js/features/simulados.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';

const expected = new Map([
 ['Q-REAL-INF-FAFIPA-FOZ-2026-013-L07', ['INF-26-002','A',0,'DEFINITIVO_CONFORME_TXT_EDITAL_08_001_2026']],
 ['Q-REAL-INF-FAFIPA-FOZ-2026-016-L07', ['INF-26-002','B',1,'DEFINITIVO_CONFORME_TXT_EDITAL_08_001_2026']],
 ['Q-REAL-INF-FAFIPA-FOZ-2026-018-L07', ['INF-26-002','B',1,'DEFINITIVO_CONFORME_TXT_EDITAL_08_001_2026']],
 ['Q-REAL-INF-CRMV-RN-2026-032-L07', ['INF-15-004','ERRADO',1,'DEFINITIVO_CONFORME_TXT']],
 ['Q-REAL-INF-CRMV-RN-2026-035-L07', ['INF-20-002','CERTO',0,'DEFINITIVO_CONFORME_TXT']],
 ['Q-REAL-INF-CRMV-RN-2026-039-L07', ['INF-26-002','CERTO',0,'DEFINITIVO_CONFORME_TXT']],
 ['Q-REAL-INF-CRMV-RN-2026-040-L07', ['INF-26-002','ERRADO',1,'DEFINITIVO_CONFORME_TXT']],
 ['Q-REAL-INF-PROCON-RJ-2026-020-L07', ['INF-26-002','A',0,'DEFINITIVO_CONFORME_TXT']]
]);

test('L07 soma oito reais, catálogo 679, com IDs únicos e preservação da ordem dos lotes anteriores',()=>{
 assert.equal(QUESTIONS.length,679);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,159);
 assert.equal(L7.length,8);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,679);
 assert.deepEqual(QUESTIONS.slice(-66,-58).map(q=>q.id),L7.map(q=>q.id));
 assert.deepEqual(QUESTIONS.slice(-81,-66).map(q=>q.id),L6.map(q=>q.id));
 assert.equal(L7.filter(q=>q.moduleId==='INF-26').length,6);
 assert.equal(L7.filter(q=>q.moduleId==='INF-15').length,1);
 assert.equal(L7.filter(q=>q.moduleId==='INF-20').length,1);
 assert.equal(questionsForModule('INF-26').length,42);
});

test('Gabaritos conferidos, módulos válidos e todos os campos pedagógicos com comentários individualizados',()=>{
 const modules=new Map(MODULES.map(m=>[m.id,m]));
 for(const q of L7){
  const [topic,answer,ix,documentStatus]=expected.get(q.id)||[];
  assert.ok(topic,q.id);
  assert.equal(q.subtopicId,topic,q.id);
  assert.equal(q.moduleId,topic.slice(0,6));
  assert.ok(modules.get(q.moduleId)?.subtopics.some(t=>t.id===topic));
  assert.equal(q.fonte.gabaritoInformado,answer);
  assert.equal(q.revisao.resolucaoIndependente,answer);
  assert.equal(q.answer,ix);
  assert.ok(q.optionComments[ix].startsWith('Correta:'));
  assert.equal(q.optionComments.filter(c=>c.startsWith('Correta:')).length,1);
  assert.equal(q.optionComments.length,q.options.length);
  assert.ok(q.optionComments.every(c=>c.length>60));
  assert.equal(q.fonte.situacaoGabarito,documentStatus);
  assert.equal(q.fonte.documentosPDFConferidos,false);
  assert.equal(q.fonte.autorizacaoRepublicacaoConferida,false);
  assert.equal(q.revisao.divergenciaGabarito,false);
  assert.equal(q.revisao.necessitaConferenciaPDF,true);
  for(const k of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k]?.length>48,`${q.id}/${k}`);
  assert.equal(q.origem,'REAL');assert.equal(q.tipo,'REAL');
  assert.ok(questionsForModule(q.moduleId).some(y=>y.id===q.id));
 }
});

test('Sem LibreOffice Math, AndroidManifest e textos de pescaria; julgamento CERTO/ERRADO correto',()=>{
 const text=L7.map(q=>q.stem).join('\n');
 assert.doesNotMatch(text,/pescaria|peixes|AndroidManifest|LibreOffice Math/);
 for(const q of L7.filter(q=>q.type==='ce'))assert.deepEqual(q.options,['CERTO','ERRADO']);
 assert.equal(L7.filter(q=>q.type==='ce').length,4);
 assert.equal(L7.filter(q=>q.type==='classica').length,4);
 assert.ok(!L7.some(q=>q.numeroQuestao===34&&q.orgao.includes('CRMV')));
});

test('Banco: filtros REAL, AUTORAL e AMBAS incluem corretamente as oito questões',()=>{
 for(const [origin,total] of [['real',159],['autoral',520],['ambas',679]]){
  const st=createInitialState();assert.ok(updateBankFilter(st,'origem',origin));
  const el={innerHTML:''};renderQuestionBank(el,st);
  assert.ok(startBankSession(st));assert.equal(st.progress.questionBank.session.ids.length,total);
  if(origin==='real')assert.ok(L7.every(q=>st.progress.questionBank.session.ids.includes(q.id)));
 }
});

test('Simulados de INF-26 selecionam amostra válida das seis questões reais e preservam progresso antigo',()=>{
 const st=createInitialState();const id='Q-INF-25-001-01';
 st.progress.questionHistory[id]={lastAnswer:0,correct:false,assessment:'duvida',updatedAt:'2026-11-30T00:00:00.000Z'};
 const old=JSON.stringify(st.progress.questionHistory[id]);
 const pool=questionsForModule('INF-26');
 const loteIds=new Set(L7.filter(q=>q.moduleId==='INF-26').map(q=>q.id));
 assert.equal(loteIds.size,6);
 assert.ok([...loteIds].every(qid=>pool.some(q=>q.id===qid)));
 assert.ok(startSimulado(st,'modulo:INF-26',40).ok);
 const ids=st.progress.simulados.active.ids;
 assert.equal(ids.length,40);
 assert.equal(new Set(ids).size,40);
 const poolIds=new Set(pool.map(q=>q.id));
 assert.ok(ids.every(qid=>poolIds.has(qid)),'O simulado deve selecionar apenas questões do INF-26');
 // A amostra contém 40 das questões do módulo. As questões do L07 não
 // precisam aparecer todas em toda tentativa: o sorteio é equilibrado.
 const selectedLote=ids.filter(qid=>loteIds.has(qid)).length;
 const skipped=poolIds.size-ids.length;
 assert.ok(selectedLote>=Math.max(0,loteIds.size-skipped),`Cobertura mínima do L07: ${selectedLote}`);
 assert.ok(selectedLote<=Math.min(loteIds.size,ids.length),`Cobertura máxima do L07: ${selectedLote}`);
 for(const qid of ids){const q=QUESTIONS.find(q=>q.id===qid);assert.ok(answerSimulado(st,qid,q.answer));}
 assert.ok(finishSimulado(st));assert.equal(st.progress.simulados.active.correct,40);
 assert.equal(JSON.stringify(st.progress.questionHistory[id]),old);
 assert.ok(validateStateForSaving(st));assert.ok(inspectProgressIdentity(st).ok);
});
