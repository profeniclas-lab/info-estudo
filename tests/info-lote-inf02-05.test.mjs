/** INFO-ESTUDO — INF-02 a INF-05. Testes estruturais sem acesso ao localStorage real. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALL_PLANNED_MODULES, MODULES, PENDING_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
const AUTHORIAL_QUESTIONS = QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const authorialForModule = id => AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);

import { createInitialState } from '../js/core/state.js';
import { createExerciseSession, answerExercise, assessExercise } from '../js/features/exercises.js';
import { startSimulado, finishSimulado } from '../js/features/simulados.js';
import { validateProgressBackup, BACKUP_FORMAT } from '../js/core/progress-backup-validator.js';
import { STORAGE_KEY } from '../js/core/storage.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { renderModuleDetail } from '../js/features/module-detail.js';
const mids=['INF-02','INF-03','INF-04','INF-05'];
const summary=JSON.parse(readFileSync(new URL('../docs/FASE_C_INF02_05_REVISAO_GABARITOS.json', import.meta.url),'utf8'));
const envelope=s=>({format:BACKUP_FORMAT, backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:s.schemaVersion,state:s});
const qtypes=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'].sort();

test('Matriz: 26 módulos planejados e todos publicados',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,26);
 assert.equal(ALL_PLANNED_MODULES.reduce((n,m)=>n+m.subtopics.length,0),130);
 assert.deepEqual(MODULES.map(m=>m.id),['INF-01',...mids,'INF-06','INF-07','INF-08','INF-09','INF-10','INF-11','INF-12','INF-13','INF-14','INF-15','INF-16','INF-17','INF-18','INF-19','INF-20','INF-21','INF-22','INF-23','INF-24','INF-25','INF-26']);
 assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(Boolean(LESSONS['INF-22-001']),true);
});

test('Aulas: 20 novas e uma para cada subtópico, com desenvolvimento próprio',()=>{
 assert.equal(Object.keys(LESSONS).length,130);
 const seen=new Set();
 for(const m of MODULES){
  for(const sub of m.subtopics){
   const l=LESSONS[sub.id];assert.ok(l,sub.id);assert.equal(l.id,sub.id);
   for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])
    assert.equal(typeof l[key],'string',`${sub.id}/${key}`);
   if(mids.includes(m.id)){
    assert.ok(l.explanation.length>=850,sub.id);
    assert.ok(l.example.length>=90,sub.id);
    assert.ok(l.reviewAnswer.length>=40,sub.id);
   }
   assert.ok(!seen.has(sub.id));seen.add(sub.id);
  }
 }
});

test('Diagnóstico: um flashcard para cada um dos 25 subtópicos dos quatro módulos',()=>{
 const fronts=[];
 for(const id of mids){
  const m=MODULES.find(x=>x.id===id),cards=getDiagnosticCards(m);
  assert.equal(cards.length,5,id);
  assert.deepEqual(cards.map(x=>x.subtopicId),m.subtopics.map(x=>x.id));
  for(const c of cards){assert.ok(c.question.length>=50);assert.ok(c.answer.length>=100);fronts.push(c.question);}
 }
 assert.equal(new Set(fronts).size,20);
});

test('80 novas questões, quatro por subtópico, origem AUTORAL, gabaritos válidos',()=>{
 assert.equal(QUESTIONS.length,643);
 const ids=new Set(QUESTIONS.map(q=>q.id));assert.equal(ids.size,643);
 for(const id of mids){
  const m=MODULES.find(x=>x.id===id),qs=authorialForModule(id);
  assert.equal(qs.length,20,id);
  assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),qtypes,id);
  for(const t of m.subtopics){
   const set=qs.filter(q=>q.subtopicId===t.id);
   assert.equal(set.length,4,t.id);
   assert.deepEqual(set.map(q=>q.difficulty),['media','media','dificil','dificil']);
   assert.equal(set[0].type,'ce');
   for(const q of set){
    assert.match(q.id,new RegExp('^Q-'+t.id+'-0[1-4]$'));
    assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
    assert.equal(q.options.length,q.optionComments.length,q.id);
    assert.ok(q.optionComments.every(c=>c.length>=50),q.id);
    assert.ok(q.optionComments[q.answer].includes('Correta'),q.id);
    assert.ok(q.explanation.length>=60 && q.newExample.length>=50 && q.challenge.length>=35,q.id);
    if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
   }
  }
 }
});

test('Exemplos e desafios inéditos não são duplicados no lote',()=>{
 const arr=mids.flatMap(id=>authorialForModule(id));
 assert.equal(new Set(arr.map(q=>q.newExample)).size,80);
 assert.equal(new Set(arr.map(q=>q.challenge)).size,80);
});

test('Conferência interna das 80 respostas em registro editorial separado',()=>{
 assert.equal(summary.answer_checks.length,80);
 for(const row of summary.answer_checks){
  const q=QUESTIONS.find(q=>q.id===row.id);
  assert.ok(q,row.id);
  assert.equal(q.answer,row.expected_index,row.id);
  assert.equal(q.answer,row.recorded_index,row.id);
  assert.equal(q.options[q.answer],row.answer_option,row.id);
 }
 assert.equal(summary.external_review,false);
});

test('Geração de exercícios: 16 por módulo, 10 médias e 6 difíceis, 20 vezes',()=>{
 for(const mid of mids){
  for(let i=0;i<20;i++){
   const s=createInitialState();assert.equal(createExerciseSession(s,mid),true,`${mid}/${i}`);
   const ids=s.progress.exercises[mid].ids;
   assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
   const qs=authorialForModule(mid);
   assert.equal(ids.filter(id=>qs.find(q=>q.id===id)?.difficulty==='media').length,10);
   assert.equal(ids.filter(id=>qs.find(q=>q.id===id)?.difficulty==='dificil').length,6);
   const orders=s.progress.exercises[mid].optionOrders;
   for(const id of ids){
    const q=qs.find(x=>x.id===id),order=orders[id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,j)=>j),id);
    if(q.type==='ce')assert.deepEqual(order,[0,1]);
   }
   assert.ok(validateStateForSaving(s));
  }
 }
});

test('Correção de uma questão e autoavaliação preservam progresso válido',()=>{
 const s=createInitialState();assert.equal(createExerciseSession(s,'INF-02'),true);
 const session=s.progress.exercises['INF-02'];const q=QUESTIONS.find(q=>q.id===session.ids[0]);
 assert.ok(q);assert.equal(answerExercise(s,'INF-02',q.id,q.answer),true);
 assert.equal(assessExercise(s,'INF-02',q.id,'seguro'),true);
 assert.ok(validateStateForSaving(s));
});

test('Simulados integrados: 20 IDs distintos, filtragem por módulo e área',()=>{
 for(const area of ['todas','INFO',...mids.map(m=>'modulo:'+m)]){
  const s=createInitialState();const start=startSimulado(s,area,20);
  assert.equal(start.ok,true,`${area} ${start.message}`);
  const ids=s.progress.simulados.active.ids;
  assert.equal(ids.length,20);assert.equal(new Set(ids).size,20);
  if(area.startsWith('modulo:'))assert.ok(ids.every(id=>QUESTIONS.find(q=>q.id===id)?.moduleId===area.slice(7)));
  assert.ok(validateStateForSaving(s));
 }
});

test('Isolamento: estado e backup INF válidos; PT/ADM recusados',()=>{
 const s=createInitialState();
 s.progress.questionHistory['Q-INF-05-005-04']={attempts:[]};
 assert.equal(inspectProgressIdentity(s).ok,true);
 assert.equal(validateProgressBackup(envelope(s)).valid,true);
 for(const foreign of ['Q-POR-01-001-01','Q-ADM-01-001-01','Q-INFO-01-001-01']){
  const st=createInitialState();st.progress.questionHistory[foreign]={};
  assert.equal(inspectProgressIdentity(st).ok,false,foreign);
  assert.equal(validateProgressBackup(envelope(st)).valid,false,foreign);
 }
});

test('Tela dos novos módulos mantém aproveitamento no topo e demais indicadores no fim',()=>{
 for(const mid of mids){
  const root={innerHTML:''};renderModuleDetail(root,mid,createInitialState());
  const s=root.innerHTML;
  for(const id of ['achievementTitle','stage-0','stage-1','stage-2','moduleInfoTitle','achievementDetailsTitle','performanceTitle'])
   assert.ok(s.includes(`id="${id}"`),`${mid}/${id}`);
  assert.ok(s.indexOf('id="achievementTitle"')<s.indexOf('id="stage-0"'));
  assert.ok(s.indexOf('id="moduleInfoTitle"')<s.indexOf('id="performanceTitle"'));
  assert.ok(s.includes(`data-lesson-open="${mid}-001"`));
  assert.ok(s.includes('data-action="diagnostic-open"'));
  assert.ok(s.includes('data-action="exercise-open"'));
 }
});
