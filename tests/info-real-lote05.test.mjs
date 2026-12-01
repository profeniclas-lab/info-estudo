/** INFO-ESTUDO — Lote 05: 16 questões; duas imagens, nenhuma auditoria de textos repetidos. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
import { MODULES } from '../js/data/modules.js';
import { INF_REAL_LOTE_01_QUESTIONS as L1 } from '../js/data/informatica/questoes-reais-lote-01.js';
import { INF_REAL_LOTE_02_QUESTIONS as L2 } from '../js/data/informatica/questoes-reais-lote-02.js';
import { INF_REAL_LOTE_03_QUESTIONS as L3 } from '../js/data/informatica/questoes-reais-lote-03.js';
import { INF_REAL_LOTE_04_QUESTIONS as L4 } from '../js/data/informatica/questoes-reais-lote-04.js';
import { INF_REAL_LOTE_05_QUESTIONS as L5 } from '../js/data/informatica/questoes-reais-lote-05.js';
import { renderQuestionMedia, renderTechnicalNote } from '../js/core/question-media.js';
import { renderQuestionBank, updateBankFilter, startBankSession, answerBankQuestion } from '../js/features/banco-questoes.js';
import { renderSimulados } from '../js/features/simulados.js';
import { createExerciseSession } from '../js/features/exercises.js';
import { createInitialState } from '../js/core/state.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';

const select = code => L5.find(q => q.fonte.identificacao === code);
const box=()=>({innerHTML:''});
const expected = {
 'FAFIPA-2026-11':['E','INF-03-002'],
 'FAFIPA-2026-12':['C','INF-12-001'],
 'FAFIPA-2026-14':['D','INF-23-001'],
 'FAFIPA-2026-15':['D','INF-14-002'],
 'FAFIPA-2026-17':['B','INF-03-005'],
 'FAFIPA-2026-19':['E','INF-03-002'],
 'UNIFAP-2026-11':['B','INF-05-004'],
 'UNIFAP-2026-12':['C','INF-15-001'],
 'UNIFAP-2026-13':['C','INF-23-002'],
 'UNIFAP-2026-14':['C','INF-12-001'],
 'UNIFAP-2026-15':['D','INF-04-002'],
 'UNIFAE-2026-16':['B','INF-03-002'],
 'UNIFAE-2026-17':['C','INF-23-002'],
 'UNIFAE-2026-18':['A','INF-23-002'],
 'UNIFAE-2026-19':['D','INF-21-005'],
 'UNIFAE-2026-20':['B','INF-21-001']
};

test('Lote 05 preservado: catálogo acumulado com 679 IDs distintos',()=>{
 assert.equal(L5.length,16);
 assert.equal(QUESTIONS.length,679);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,159);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,679);
 assert.equal(L1.length,13);assert.equal(L2.length,10);assert.equal(L3.length,24);assert.equal(L4.length,15);
 for(const q of [...L1,...L2,...L3,...L4])assert.equal(QUESTIONS.find(x=>x.id===q.id),q);
 assert.deepEqual(QUESTIONS.slice(-97,-81).map(q=>q.id),L5.map(q=>q.id));
});

test('Classificação, gabarito documental e resolução independente para os 16 itens',()=>{
 const known=new Map(MODULES.map(m=>[m.id,m]));
 assert.equal(Object.keys(expected).length,16);
 for(const q of L5){
  const code=q.fonte.identificacao, [gabarito, subtopic]=expected[code]||[];
  assert.ok(gabarito,code);
  assert.equal(q.id,`Q-REAL-INF-${code}-L05`,code);
  assert.equal(q.moduleId,subtopic.slice(0,6),code);
  assert.equal(q.subtopicId,subtopic,code);
  assert.ok(known.get(q.moduleId)?.subtopics.some(x=>x.id===q.subtopicId));
  assert.ok(questionsForModule(q.moduleId).some(x=>x.id===q.id));
  assert.equal(q.answer,gabarito.charCodeAt(0)-65,code);
  assert.equal(q.fonte.gabaritoInformado,gabarito,code);
  assert.equal(q.revisao.resolucaoIndependente,gabarito,code);
  assert.equal(q.revisao.divergenciaGabarito,false,code);
  assert.equal(q.fonte.documentosPDFConferidos,false,code);
  assert.ok(q.origem==='REAL'&&q.tipo==='REAL');
  assert.equal(q.optionComments.length,q.options.length,code);
  assert.ok(q.optionComments.every(x=>x.length>=45),code);
  for(const k of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k]?.length>35,code+'/'+k);
 }
});

test('Novo INF-26 contempla IA sem modificar as 16 questões reais do Lote 05',()=>{
 assert.equal(MODULES.length,26);
 assert.ok(MODULES.some(m=>m.id==='INF-26' && m.subtopics.some(s=>s.id==='INF-26-002')));
 assert.ok(!L5.some(q=>['FAFIPA-2026-13','FAFIPA-2026-16','FAFIPA-2026-18'].includes(q.fonte.identificacao)));
});

test('Duas figuras Word estão presentes, acessíveis e só vinculadas a UNIFAE 19 e 20',()=>{
 const attached=L5.filter(q=>q.imagens?.length);
 assert.deepEqual(attached.map(q=>q.fonte.identificacao),['UNIFAE-2026-19','UNIFAE-2026-20']);
 assert.equal(new Set(attached.map(q=>q.imagens[0].src)).size,2);
 for(const q of attached){
  const img=q.imagens[0];
  assert.equal(img.obrigatoria,true);
  assert.equal(img.direitosPublicacao,'PENDENTE_VERIFICACAO');
  assert.ok(existsSync(new URL('../'+img.src,import.meta.url)),img.src);
  assert.match(renderQuestionMedia(q),/<img\s/);
  assert.ok(img.alt.length>45&&!/resposta correta/i.test(img.alt));
 }
 assert.equal(renderQuestionMedia(select('UNIFAE-2026-18')),'');
});

test('Banco exibe imagem antes de responder; observação técnica de glifo só após a resposta',()=>{
 const img=select('UNIFAE-2026-19'),note=select('UNIFAE-2026-18');
 const state=createInitialState(),main=box();
 assert.ok(updateBankFilter(state,'origem','real'));
 assert.ok(startBankSession(state));
 assert.equal(state.progress.questionBank.session.ids.length,159);
 state.progress.questionBank.session={ids:[img.id],cursor:0,answers:{},orders:{[img.id]:img.options.map((_,i)=>i)}};
 renderQuestionBank(main,state);
 assert.match(main.innerHTML,/unifae-2026-q19\.png/);
 assert.ok(!main.innerHTML.includes('CORREÇÃO IMEDIATA'));
 state.progress.questionBank.session={ids:[note.id],cursor:0,answers:{},orders:{[note.id]:note.options.map((_,i)=>i)}};
 renderQuestionBank(main,state);
 assert.ok(!main.innerHTML.includes('O arquivo TXT registra Ʃ'));
 assert.equal(answerBankQuestion(state,note.id,note.answer),true);
 renderQuestionBank(main,state);
 assert.match(main.innerHTML,/Observação técnica sobre o gabarito/);
 assert.ok(main.innerHTML.indexOf('Observação técnica sobre o gabarito')<main.innerHTML.indexOf('<h4>Fundamento</h4>'));
 assert.ok(validateStateForSaving(state));
});

test('Simulado renderiza imagem antes de finalizar e conserva respostas',()=>{
 const q=select('UNIFAE-2026-20');const s=createInitialState(),main=box();
 s.progress.simulados={history:[],active:{id:'SIM-LOTE05',area:'modulo:INF-21',ids:[q.id],orders:{[q.id]:[0,1,2,3]},answers:{},cursor:0,startedAt:new Date().toISOString(),finishedAt:null}};
 renderSimulados(main,s);
 assert.match(main.innerHTML,/unifae-2026-q20\.png/);
 assert.ok(!main.innerHTML.includes('Correção comentada do simulado'));
 s.progress.simulados.active.answers={[q.id]:q.answer};s.progress.simulados.active.finishedAt=new Date().toISOString();
 renderSimulados(main,s);
 assert.match(main.innerHTML,/Correção comentada do simulado/);
 assert.match(main.innerHTML,/unifae-2026-q20\.png/);
});

test('Sessões pós-aula continuam com 16 itens autorais e progresso compatível',()=>{
 const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
 for(const module of MODULES){
  const s=createInitialState();assert.ok(createExerciseSession(s,module.id));
  const ids=s.progress.exercises[module.id].ids;
  assert.equal(ids.length,16,module.id);
  assert.ok(ids.every(id=>byId.get(id)?.origem==='AUTORAL_INEDITA'),module.id);
  assert.ok(inspectProgressIdentity(s).ok);
  assert.ok(validateStateForSaving(s));
 }
});
