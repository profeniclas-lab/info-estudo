/** INFO-ESTUDO — Lote INF-06 a INF-09: contratos e integração in-memory. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {MODULES, PENDING_MODULES, ALL_PLANNED_MODULES, validateCatalog} from '../js/data/modules.js';
import {LESSONS} from '../js/data/lessons.js';
import {DIAGNOSTICS, getDiagnosticCards} from '../js/data/diagnostics.js';
import {QUESTIONS, questionsForModule} from '../js/data/questions.js';
const AUTHORIAL_QUESTIONS = QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const authorialForModule = id => AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);

import {createInitialState} from '../js/core/state.js';
import {createExerciseSession, answerExercise, assessExercise} from '../js/features/exercises.js';
import {startSimulado, answerSimulado, finishSimulado, closeSimulado} from '../js/features/simulados.js';
import {renderModuleDetail} from '../js/features/module-detail.js';
import {renderQuestionBank,updateBankFilter,startBankSession} from '../js/features/banco-questoes.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {BACKUP_FORMAT,validateProgressBackup,summarizeRecordedActivity} from '../js/core/progress-backup-validator.js';
import {STORAGE_KEY} from '../js/core/storage.js';
const mids=['INF-06','INF-07','INF-08','INF-09'];
const types=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'].sort();
const audit=JSON.parse(readFileSync(new URL('../docs/FASE_C_INF06_09_GABARITOS.json',import.meta.url),'utf8'));
const envelope=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:s.schemaVersion,state:s});

test('Catálogo: 26 módulos previstos e todos publicados',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,26);
 assert.equal(ALL_PLANNED_MODULES.reduce((n,m)=>n+m.subtopics.length,0),130);
 assert.equal(MODULES.length,26);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(x=>x.id),Array.from({length:26},(_,i)=>`INF-${String(i+1).padStart(2,'0')}`));
 assert.deepEqual(validateCatalog(),[]);assert.equal(Boolean(LESSONS['INF-22-001']),true);
});
test('20 aulas aprofundadas, uma por subtópico, com campos completos e material único',()=>{
 assert.equal(Object.keys(LESSONS).length,130);
 for(const mid of mids){
  const m=MODULES.find(x=>x.id===mid);assert.ok(m);
  for(const topic of m.subtopics){
   const l=LESSONS[topic.id];assert.ok(l,topic.id);assert.equal(l.id,topic.id);
   for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.equal(typeof l[key],'string',`${topic.id}/${key}`);
   assert.ok(l.explanation.length>=1200,topic.id);assert.ok(l.example.length>=100,topic.id);assert.ok(l.reviewAnswer.length>=80,topic.id);
  }
 }
});
test('20 diagnósticos explicativos completos, um por subtópico',()=>{
 for(const mid of mids){
  const m=MODULES.find(x=>x.id===mid),cards=getDiagnosticCards(m);
  assert.equal(cards.length,5);
  assert.deepEqual(cards.map(x=>x.subtopicId),m.subtopics.map(x=>x.id));
  for(const c of cards){assert.ok(c.question.length>=65);assert.ok(c.answer.length>=130);}
 }
});
test('80 novas questões: formatos, níveis, IDs, comentários, origem e gabaritos',()=>{
 assert.equal(QUESTIONS.length,613);assert.equal(new Set(QUESTIONS.map(x=>x.id)).size,613);
 for(const mid of mids){
  const qs=authorialForModule(mid),m=MODULES.find(x=>x.id===mid);
  assert.equal(qs.length,20,mid);
  assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),types);
  for(const s of m.subtopics){
   const group=qs.filter(q=>q.subtopicId===s.id);
   assert.equal(group.length,4,s.id);
   assert.deepEqual(group.map(q=>q.difficulty),['media','media','dificil','dificil']);
   assert.equal(group[0].type,'ce');
   for(const [i,q] of group.entries()){
    assert.equal(q.id,`Q-${s.id}-${String(i+1).padStart(2,'0')}`);
    assert.equal(q.moduleId,mid);assert.equal(q.topic,s.title);
    assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
    assert.equal(q.options.length,q.optionComments.length);
    assert.ok(q.optionComments.every(c=>c.length>=50),q.id);
    assert.ok(q.optionComments[q.answer].startsWith('Correta:'),q.id);
    assert.ok(q.explanation.length>=65&&q.newExample.length>=55&&q.challenge.length>=35,q.id);
    if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
   }
  }
 }
});
test('Enunciados, exemplos e desafios únicos e distribuição equilibrada de C/E',()=>{
 const qs=mids.flatMap(authorialForModule);
 for(const key of ['stem','newExample','challenge'])assert.equal(new Set(qs.map(x=>x[key])).size,80,key);
 const ce=qs.filter(q=>q.type==='ce');assert.equal(ce.length,20);
 assert.equal(ce.filter(q=>q.answer===0).length,10);
 assert.equal(ce.filter(q=>q.answer===1).length,10);
});
test('80 registros de fundamentação interna de gabarito correspondem ao objeto publicado',()=>{
 assert.equal(audit.external_review,false);assert.equal(audit.checks.length,80);
 for(const row of audit.checks){const q=QUESTIONS.find(q=>q.id===row.id);
  assert.ok(q);assert.equal(q.answer,row.expected_index,q.id);
  assert.equal(q.answer,row.recorded_index,q.id);
  assert.equal(q.options[q.answer],row.answer_option,q.id);
  assert.ok(row.independent_reason.length>=65,q.id);
 }
});
test('80 sessões em memória: dez médias + seis difíceis sem repetição e sem corromper alternativas',()=>{
 for(const mid of mids){
  const qmap=new Map(authorialForModule(mid).map(q=>[q.id,q]));
  for(let x=0;x<20;x++){
   const s=createInitialState();assert.equal(createExerciseSession(s,mid),true,mid);
   const session=s.progress.exercises[mid];assert.equal(session.ids.length,16);
   assert.equal(new Set(session.ids).size,16);
   assert.equal(session.ids.filter(id=>qmap.get(id).difficulty==='media').length,10);
   assert.equal(session.ids.filter(id=>qmap.get(id).difficulty==='dificil').length,6);
   for(const id of session.ids){
    const q=qmap.get(id),permutation=session.optionOrders[id];
    assert.deepEqual([...permutation].sort((a,b)=>a-b),q.options.map((_,i)=>i));
    if(q.type==='ce')assert.deepEqual(permutation,[0,1]);
   }
   assert.ok(validateStateForSaving(s));
  }
 }
});
test('Respostas e autoavaliação constam do estado válido para cada módulo',()=>{
 for(const mid of mids){
  const s=createInitialState();assert.equal(createExerciseSession(s,mid),true);
  const id=s.progress.exercises[mid].ids[0],q=QUESTIONS.find(q=>q.id===id);
  assert.equal(answerExercise(s,mid,id,q.answer),true);
  assert.equal(assessExercise(s,mid,id,'seguro'),true);
  assert.ok(validateStateForSaving(s));
 }
});
test('Simulados selecionam 20 questões distintas por módulo e corrigem respostas',()=>{
 for(const mid of mids){
  const s=createInitialState();assert.ok(startSimulado(s,`modulo:${mid}`,20).ok);
  const a=s.progress.simulados.active;assert.equal(a.ids.length,20);
  assert.equal(new Set(a.ids).size,20);
  for(const id of a.ids){assert.equal(QUESTIONS.find(q=>q.id===id)?.moduleId,mid);assert.equal(answerSimulado(s,id,QUESTIONS.find(q=>q.id===id).answer),true);}
  assert.equal(finishSimulado(s),true);assert.equal(s.progress.simulados.active.correct,20);assert.equal(s.progress.simulados.active.score,100);
  assert.ok(validateStateForSaving(s));assert.equal(closeSimulado(s),true);
 }
});
test('Banco preserva filtros existentes, inclui origem, sem subtópico/formato',()=>{
 const s=createInitialState(),main={innerHTML:''};renderQuestionBank(main,s);
 for(const key of ['area','moduleId','difficulty','origem','situation','limit'])assert.ok(updateBankFilter(s,key,s.progress.questionBank.filter[key]));
 for(const key of ['tipo','subtopicId','format','source'])assert.equal(updateBankFilter(s,key,'todas'),false);
 assert.ok(main.innerHTML.includes('Não respondidas'));assert.equal(startBankSession(s),true);
 assert.equal(s.progress.questionBank.session.ids.length,613);
});
test('Identidade, backup e histórico: novos INF permitidos, PT/ADM rejeitados',()=>{
 const s=createInitialState();s.progress.modules['INF-09']={started:true};s.progress.questionHistory['Q-INF-09-005-04']={attempts:[]};
 assert.ok(inspectProgressIdentity(s).ok);assert.ok(validateProgressBackup(envelope(s)).valid);
 const summary=summarizeRecordedActivity(s.progress);assert.deepEqual(summary.moduleIds,['INF-09']);
 for(const foreign of ['Q-POR-01-001-01','Q-ADM-01-001-01','Q-INFO-01-001-01']){
  const x=createInitialState();x.progress.questionHistory[foreign]={};
  assert.equal(inspectProgressIdentity(x).ok,false);assert.equal(validateProgressBackup(envelope(x)).valid,false);
 }
});
test('Telas de módulos novos mantêm índice no topo e estatísticas adicionais ao final',()=>{
 for(const mid of mids){
  const main={innerHTML:''};renderModuleDetail(main,mid,createInitialState());const h=main.innerHTML;
  for(const token of ['achievementTitle','stage-0','stage-1','stage-2','moduleInfoTitle','achievementDetailsTitle','performanceTitle'])assert.ok(h.includes(`id="${token}"`),`${mid}/${token}`);
  assert.ok(h.indexOf('id="achievementTitle"')<h.indexOf('id="stage-0"'));
  assert.ok(h.indexOf('id="moduleInfoTitle"')<h.indexOf('id="performanceTitle"'));
  assert.ok(h.includes(`data-lesson-open="${mid}-001"`));
 }
});
test('Fórmulas: resolução aritmética reproduzível e deslocamentos mistos',()=>{
 assert.equal(2+3*4,14);assert.equal((2+3)*4,20);
 assert.equal(4*7+5,33);assert.equal((6+2)*3,24);assert.equal(6+2*3,12);
 assert.equal([8,12].reduce((a,b)=>a+b,0),20);assert.equal((4+6+8)/3,6);
 const cells=[10,20,'pendente',0,null];
 assert.equal(cells.filter(x=>typeof x==='number').length,3);
 assert.equal(cells.filter(x=>x!==null&&x!=='').length,4);
 const sectors=['Arquivo','Protocolo','Arquivo'],vals=[3,5,7];
 assert.equal(sectors.filter(s=>s==='Arquivo').length,2);
 assert.equal(sectors.reduce((sum,s,i)=>sum+(s==='Arquivo'?vals[i]:0),0),10);
 const correct=mids.flatMap(authorialForModule).find(q=>q.id==='Q-INF-09-002-04');
 assert.ok(correct.options[correct.answer].includes('$A3')&&correct.options[correct.answer].includes('C$1'));
});
