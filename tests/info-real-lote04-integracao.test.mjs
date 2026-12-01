/** INFO-ESTUDO | regressão do catálogo acumulado, imagens e observações técnicas. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { INF_REAL_LOTE_04_QUESTIONS as lote } from '../js/data/informatica/questoes-reais-lote-04.js';
import { MODULES } from '../js/data/modules.js';
import { createInitialState } from '../js/core/state.js';
import { renderQuestionMedia,renderTechnicalNote } from '../js/core/question-media.js';
import { renderQuestionBank,updateBankFilter,startBankSession,answerBankQuestion } from '../js/features/banco-questoes.js';
import { renderSimulados } from '../js/features/simulados.js';
import { createExerciseSession } from '../js/features/exercises.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
const box=()=>({innerHTML:''});
const get=code=>lote.find(q=>q.fonte.identificacao===code);

test('Catalogo final soma 520 autorais e 123 reais sem IDs tecnicos duplicados',()=>{
 assert.equal(QUESTIONS.length,643);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,123);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,520);
 assert.equal(lote.length,15);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,643);
 for(const q of lote){
   assert.ok(QUESTIONS.some(x=>x===q));
   assert.ok(MODULES.find(m=>m.id===q.moduleId)?.subtopics.some(t=>t.id===q.subtopicId));
 }
});

test('Figuras de duas provas renderizam com texto alternativo e sem alterar gabarito',()=>{
 const a=get('CRT-RS-2026-040'),b=get('CEFET-MG-2026-021'),c=get('CEFET-MG-2026-022');
 const htmlA=renderQuestionMedia(a),htmlB=renderQuestionMedia(b),htmlC=renderQuestionMedia(c);
 assert.match(htmlA,/<img\b/);assert.match(htmlB,/<img\b/);assert.match(htmlC,/<img\b/);
 assert.ok(htmlB.includes('cefet-mg-2026-q21-q22.png'));
 assert.ok(htmlC.includes('cefet-mg-2026-q21-q22.png'));
 assert.equal(renderQuestionMedia(get('CRT-RS-2026-036')),'');
 assert.ok(!renderQuestionMedia({imagens:[{src:'javascript:alert(1)',alt:'x'}]}));
 assert.match(htmlA,/alt="[^"]+"/);
});

test('No Banco, figura aparece antes da resposta; observacao so depois',()=>{
 const q=get('CEFET-MG-2026-025'),fig=get('CRT-RS-2026-040');
 const s=createInitialState(),main=box();
 assert.ok(updateBankFilter(s,'origem','real'));
 assert.ok(startBankSession(s));
 s.progress.questionBank.session={ids:[q.id],cursor:0,answers:{},orders:{[q.id]:q.options.map((_,i)=>i)}};
 renderQuestionBank(main,s);
 assert.ok(!main.innerHTML.includes('Observação técnica sobre o gabarito'));
 assert.equal(answerBankQuestion(s,q.id,q.answer),true);
 renderQuestionBank(main,s);
 assert.match(main.innerHTML,/Observação técnica sobre o gabarito/);
 assert.ok(main.innerHTML.indexOf('Observação técnica sobre o gabarito')<main.innerHTML.indexOf('<h4>Fundamento</h4>'));
 s.progress.questionBank.session={ids:[fig.id],cursor:0,answers:{},orders:{[fig.id]:fig.options.map((_,i)=>i)}};
 renderQuestionBank(main,s);
 assert.match(main.innerHTML,/<img\b[^>]+crt-rs-2026-q40\.png/);
 assert.ok(inspectProgressIdentity(s).ok);
 assert.ok(validateStateForSaving(s));
});

test('No Simulado, imagem aparece antes de concluir e observacao aparece apenas na correcao',()=>{
 const q=get('CEFET-MG-2026-025'),img=get('CEFET-MG-2026-021');
 const s=createInitialState(),out=box();
 s.progress.simulados={history:[],active:{id:'SIM-123',area:'modulo:INF-25',ids:[img.id,q.id],orders:{[img.id]:img.options.map((_,i)=>i),[q.id]:q.options.map((_,i)=>i)},answers:{},cursor:0,startedAt:new Date().toISOString(),finishedAt:null}};
 renderSimulados(out,s);
 assert.match(out.innerHTML,/<img\b[^>]+cefet-mg-2026-q21-q22\.png/);
 assert.ok(!out.innerHTML.includes('Observação técnica sobre o gabarito'));
 s.progress.simulados.active.answers={[img.id]:img.answer,[q.id]:q.answer};
 s.progress.simulados.active.finishedAt=new Date().toISOString();
 renderSimulados(out,s);
 assert.match(out.innerHTML,/Observação técnica sobre o gabarito/);
 assert.match(out.innerHTML,/<img\b[^>]+cefet-mg-2026-q21-q22\.png/);
});

test('Exercicios continuam selecionando somente autorais e progresso valido',()=>{
 for(const m of MODULES){
   const s=createInitialState();assert.equal(createExerciseSession(s,m.id),true);
   const ids=s.progress.exercises[m.id].ids;
   assert.equal(ids.length,16);
   assert.ok(ids.every(id=>QUESTIONS.find(q=>q.id===id)?.origem==='AUTORAL_INEDITA'));
   assert.ok(validateStateForSaving(s));
 }
});
