/** INFO-ESTUDO — Lote real 01: regressão de 520 autorais + 13 reais (sem auditoria de duplicações). */
import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {MODULES,validateCatalog} from '../js/data/modules.js';
import {INF_REAL_LOTE_01_QUESTIONS} from '../js/data/informatica/questoes-reais-lote-01.js';
import {createInitialState} from '../js/core/state.js';
import {exercisePool,createExerciseSession,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {renderQuestionBank,updateBankFilter,startBankSession,answerBankQuestion,closeBankSession,resetBankFilters} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,closeSimulado,renderSimulados} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';

const real=INF_REAL_LOTE_01_QUESTIONS; // Mantém o escopo do teste original restrito ao Lote 01.
const authorial=QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const blank=()=>({innerHTML:''});

test('Catálogo mantém os 520 autorais, 13 REAL do Lote 01 e 10 REAL do Lote 02',()=>{
 assert.equal(QUESTIONS.length,643);
 assert.equal(authorial.length,520);
 assert.equal(real.length,13);
 assert.equal(INF_REAL_LOTE_01_QUESTIONS.length,13);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,643);
 assert.equal(MODULES.length,26);
 assert.deepEqual(validateCatalog(),[]);
 assert.ok(QUESTIONS.slice(0,500).every(q=>q.origem==='AUTORAL_INEDITA'));
});

test('Cada questão real contém cinco opções, correção por alternativa e referência contextualizada',()=>{
 const expected={
  'CASAN-2026-26':'B','CASAN-2026-27':'C','CASAN-2026-28':'E','CASAN-2026-29':'D','CASAN-2026-30':'A',
  'EPTC-2026-31':'C','EPTC-2026-32':'A','EPTC-2026-33':'C','EPTC-2026-34':'B',
  'EPTC-2026-35':'A','EPTC-2026-36':'D','EPTC-2026-37':'E','EPTC-2026-38':'B'
 };
 const modules=new Map(MODULES.map(m=>[m.id,m]));
 for(const q of real){
  const key=q.fonte.identificacao;
  assert.equal(q.tipo,'REAL',key);
  assert.equal(q.answer,expected[key].charCodeAt(0)-65,key);
  assert.equal(q.options.length,5,key);
  assert.equal(q.optionComments.length,5,key);
  assert.ok(q.optionComments.every(c=>c.length>=30),key);
  assert.ok(q.optionComments[q.answer].startsWith('Correta:'),key);
  assert.ok(q.stem.length>=50&&q.explanation.length>=80,key);
  assert.ok(q.concept&&q.trap&&q.examTip&&q.newExample&&q.challenge,key);
  assert.equal(q.fonte.gabaritoInformado,expected[key],key);
  assert.equal(q.fonte.documentosPDFConferidos,false,key);
  assert.ok(modules.get(q.moduleId)?.subtopics.some(t=>t.id===q.subtopicId),key);
  assert.ok(questionsForModule(q.moduleId).some(x=>x.id===q.id),key);
 }
 assert.equal(new Set(real.map(q=>q.fonte.identificacao)).size,13);
});

test('Situação documental permanece diferenciada entre CASAN e EPTC',()=>{
 assert.equal(real.filter(q=>q.fonte.situacaoGabarito==='PRELIMINAR').length,8);
 assert.equal(real.filter(q=>q.fonte.situacaoGabarito==='NAO_IDENTIFICADO').length,5);
 assert.ok(real.every(q=>q.fonte.natureza==='questao_de_prova'));
});

test('O banco inicia em Ambas e mantém filtros antigos salvos',()=>{
 const s=createInitialState(),box=blank();
 s.progress.questionBank={filter:{area:'todas',moduleId:'todos',difficulty:'todas',situation:'nao-respondidas',limit:'10'},session:null};
 renderQuestionBank(box,s);
 assert.equal(s.progress.questionBank.filter.origem,'ambas');
 assert.equal(s.progress.questionBank.filter.situation,'nao-respondidas');
 assert.equal(s.progress.questionBank.filter.limit,'10');
 assert.ok(box.innerHTML.includes('data-bank-quick="origem"'));
 assert.ok(box.innerHTML.includes('Origem das questões'));
 assert.ok(box.innerHTML.includes('643'));
 assert.equal(updateBankFilter(s,'subtopicId','INF-01-003'),false);
 assert.equal(updateBankFilter(s,'type','classica'),false);
 assert.equal(updateBankFilter(s,'origem','invalida'),false);
});

test('Filtro Reais seleciona os 123 itens e preserva a leitura dos 13 do Lote 01',()=>{
 const s=createInitialState(),box=blank();
 assert.ok(updateBankFilter(s,'origem','real'));
 renderQuestionBank(box,s);
 assert.ok(box.innerHTML.includes('123 questão'));
 assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.equal(session.ids.length,123);
 assert.ok(session.ids.every(id=>byId.get(id)?.origem==='REAL'));
 const id=session.ids[0],q=byId.get(id);
 renderQuestionBank(box,s);
 assert.ok(box.innerHTML.includes('Questão REAL'));
 assert.ok(box.innerHTML.includes(q.banca));
 assert.ok(!box.innerHTML.includes('CORREÇÃO IMEDIATA'));
 assert.equal(answerBankQuestion(s,id,q.answer),true);
 renderQuestionBank(box,s);
 assert.ok(box.innerHTML.includes('CORREÇÃO IMEDIATA'));
 assert.ok(box.innerHTML.includes(q.explanation.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')));
 assert.ok(s.progress.questionHistory[id]);
 assert.ok(inspectProgressIdentity(s).ok);
 assert.ok(validateStateForSaving(s));
 assert.ok(closeBankSession(s));
});

test('Filtro Autorais seleciona as 500 e combina com módulo sem fugir do currículo',()=>{
 const s=createInitialState(),box=blank();
 assert.ok(updateBankFilter(s,'origem','autoral'));
 assert.ok(updateBankFilter(s,'moduleId','INF-21'));
 assert.ok(startBankSession(s));
 assert.equal(s.progress.questionBank.session.ids.length,20);
 assert.ok(s.progress.questionBank.session.ids.every(id=>byId.get(id)?.origem==='AUTORAL_INEDITA'&&byId.get(id)?.moduleId==='INF-21'));
 assert.ok(closeBankSession(s));
 assert.ok(resetBankFilters(s));
 assert.ok(startBankSession(s));
 assert.equal(s.progress.questionBank.session.ids.length,643);
});

test('Novas sessões de exercícios usam 10 médias autorais + 6 difíceis autorais',()=>{
 for(const mid of MODULES.map(m=>m.id)){
  const s=createInitialState();
  assert.equal(createExerciseSession(s,mid),true,mid);
  const session=s.progress.exercises[mid];
  assert.equal(session.ids.length,16,mid);
  assert.equal(session.ids.filter(id=>byId.get(id)?.difficulty==='media').length,10,mid);
  assert.equal(session.ids.filter(id=>byId.get(id)?.difficulty==='dificil').length,6,mid);
  assert.ok(session.ids.every(id=>byId.get(id)?.origem==='AUTORAL_INEDITA'),mid);
  assert.ok(exercisePool(mid).length>=20,mid);
  assert.ok(validateStateForSaving(s),mid);
 }
});

test('Leitura de tentativa já iniciada é compatível com catálogo compartilhado',()=>{
 const s=createInitialState();
 createExerciseSession(s,'INF-21');
 const session=s.progress.exercises['INF-21'];
 const q=real.find(q=>q.moduleId==='INF-21');
 session.ids[0]=q.id;
 session.optionOrders[q.id]=q.options.map((_,i)=>i);
 const main=blank();renderExercises(main,'INF-21',s);
 assert.ok(main.innerHTML.includes(q.stem));
 assert.equal(exerciseSummary(s,'INF-21').total,16);
 assert.ok(validateStateForSaving(s));
});

test('Simulado de módulo pode incluir REAL, finalizar e conservar histórico',()=>{
 const s=createInitialState();
 const count=questionsForModule('INF-25').length;
 assert.equal(count,26);
 assert.equal(startSimulado(s,'modulo:INF-25',String(count)).ok,true);
 const session=s.progress.simulados.active;
 assert.equal(session.ids.length,count);
 assert.ok(session.ids.some(id=>byId.get(id)?.origem==='REAL'));
 for(const id of session.ids){assert.equal(answerSimulado(s,id,byId.get(id).answer),true,id)}
 assert.equal(finishSimulado(s),true);
 assert.equal(s.progress.simulados.history.at(-1).correct,count);
 assert.ok(validateStateForSaving(s));
 assert.equal(closeSimulado(s),true);
});

test('Campo opcional de divergência fica oculto até a correção do Banco',()=>{
 const s=createInitialState();
 const q=real[0];
 // O Lote 01 não tem divergências; não inventar comentários de desacordo.
 assert.equal(q.observacaoTecnicaGabarito,undefined);
 assert.equal(q.revisao.divergenciaGabarito,false);
 const box=blank();renderQuestionBank(box,s);
 assert.ok(!box.innerHTML.includes('Observação técnica sobre o gabarito'));
});
