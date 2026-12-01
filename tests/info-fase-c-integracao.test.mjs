/** INFO-ESTUDO — Fase C, integração autorizada: verificações em memória. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createInitialState, APP_ID } from '../js/core/state.js';
import { ALL_PLANNED_MODULES, MODULES, PENDING_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
const AUTHORIAL_QUESTIONS = QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const authorialForModule = id => AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);

import { createExerciseSession } from '../js/features/exercises.js';
import { startSimulado, finishSimulado } from '../js/features/simulados.js';
import { renderModuleDetail } from '../js/features/module-detail.js';
import { renderQuestionBank, updateBankFilter, startBankSession } from '../js/features/banco-questoes.js';
import { moduleAchievement } from '../js/features/module-achievement.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { validateProgressBackup, summarizeRecordedActivity, BACKUP_FORMAT } from '../js/core/progress-backup-validator.js';
import { STORAGE_KEY } from '../js/core/storage.js';
import { runBackupIntegrityChecks } from '../js/core/backup-integrity-tests.js';
import { runPersistenceDiagnostics } from '../js/core/persistence-diagnostics.js';
import { runStorageRoundtripTests } from '../js/core/storage-roundtrip-tests.js';

const envelope = state => ({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:state.schemaVersion,state});
const storage = () => ({getItem:()=>null,setItem(){throw Error('Não deveria gravar')},removeItem(){throw Error('Não deveria apagar')}});

test('Catálogo publicado: INF-01 a INF-26 completos; 26 módulos disponíveis',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,26);
 assert.equal(ALL_PLANNED_MODULES.reduce((n,m)=>n+m.subtopics.length,0),130);
 assert.equal(MODULES.length,26);
 assert.deepEqual(MODULES.map(m=>m.id),['INF-01','INF-02','INF-03','INF-04','INF-05','INF-06','INF-07','INF-08','INF-09','INF-10','INF-11','INF-12','INF-13','INF-14','INF-15','INF-16','INF-17','INF-18','INF-19','INF-20','INF-21','INF-22','INF-23','INF-24','INF-25','INF-26']);
 assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(validateCatalog(),[]);
 assert.equal(Object.keys(LESSONS).length,130);
 assert.equal(getDiagnosticCards(MODULES[0]).length,5);
 assert.equal(QUESTIONS.length,679);
 assert.equal(authorialForModule('INF-02').length,20);
 assert.equal(authorialForModule('INF-22').length,20);
 for(const m of PENDING_MODULES) assert.ok(!MODULES.some(x=>x.id===m.id));
});

test('Questões integradas: 4 por subtópico, gabaritos válidos e origem AUTORAL correta',()=>{
 const ids=new Set();
 for(const q of AUTHORIAL_QUESTIONS){
  assert.ok(!ids.has(q.id));ids.add(q.id);
  assert.ok(MODULES.some(m=>m.id===q.moduleId && m.subtopics.some(t=>t.id===q.subtopicId)));
  assert.ok(q.tipo==='AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
  assert.ok(q.answer>=0&&q.answer<q.options.length);
  assert.equal(q.options.length,q.optionComments.length);
 }
 for(const sub of MODULES[0].subtopics){
  const a=AUTHORIAL_QUESTIONS.filter(q=>q.subtopicId===sub.id);
  assert.equal(a.length,4);
  assert.equal(a.filter(q=>q.difficulty==='media').length,2);
  assert.equal(a.filter(q=>q.difficulty==='dificil').length,2);
 }
});

test('Exercícios e simulados: sessão seleciona 10 médias + 6 difíceis e 20 IDs distintos',()=>{
 const state=createInitialState();
 assert.equal(createExerciseSession(state,'INF-01'),true);
 const ids=state.progress.exercises['INF-01'].ids;
 assert.equal(ids.length,16);assert.equal(new Set(ids).size,16);
 assert.equal(ids.filter(id=>QUESTIONS.find(q=>q.id===id).difficulty==='media').length,10);
 assert.equal(ids.filter(id=>QUESTIONS.find(q=>q.id===id).difficulty==='dificil').length,6);
 assert.ok(validateStateForSaving(state));
 const s=createInitialState();
 assert.equal(startSimulado(s,'todas','20').ok,true);
 assert.equal(s.progress.simulados.active.ids.length,20);
 assert.equal(new Set(s.progress.simulados.active.ids).size,20);
 assert.ok(validateStateForSaving(s));
});

test('INF é permitido; INFO, Português, Redação e Administração são bloqueados',()=>{
 for(const code of ['INF-01','INF-01-001','Q-INF-01-001-01','Q-REAL-INF-01-001-01']){
  const s=createInitialState();s.progress.questionHistory[code]={};
  assert.ok(inspectProgressIdentity(s).ok,code);
  assert.ok(validateProgressBackup(envelope(s)).valid,code);
 }
 for(const code of ['INFO-01','POR-01','RED-02','ADM-01','DA-17','Q-INFO-01-001-01','Q-REAL-POR-01-001-01']){
  const s=createInitialState();s.progress.questionHistory[code]={};
  assert.equal(inspectProgressIdentity(s).ok,false,code);
  assert.equal(validateProgressBackup(envelope(s)).valid,false,code);
 }
 assert.equal(APP_ID,'info-estudo');
});

test('Backups INF registram quantitativos corretos sem alterar a identidade INFO',()=>{
 const s=createInitialState();s.progress.modules['INF-01']={started:true};
 s.progress.lessons['INF-01-001']={completed:true};
 s.progress.questionHistory['Q-INF-01-001-01']={attempts:[]};
 assert.equal(validateProgressBackup(envelope(s)).valid,true);
 const report=summarizeRecordedActivity(s.progress);
 assert.equal(report.modules,1);assert.deepEqual(report.moduleIds,['INF-01']);
 assert.equal(report.lessons,1);assert.equal(report.answeredQuestions,1);
 assert.equal(s.appId,'info-estudo');
});

test('Module-detail: somente aproveitamento no topo; indicadores e desempenho no final',()=>{
 const main={innerHTML:''};const s=createInitialState();
 renderModuleDetail(main,'INF-01',s);
 const html=main.innerHTML;
 for(const label of ['achievementTitle','stage-0','stage-1','stage-2','moduleInfoTitle','achievementDetailsTitle','performanceTitle']){
  assert.ok(html.includes(label),label);
 }
 const pos=(k)=>html.indexOf('id="'+k+'"');
 assert.ok(pos('achievementTitle')<pos('stage-0'));
 assert.ok(pos('stage-0')<pos('stage-1')&&pos('stage-1')<pos('stage-2'));
 assert.ok(pos('stage-2')<pos('moduleInfoTitle'));
 assert.ok(pos('moduleInfoTitle')<pos('achievementDetailsTitle'));
 assert.ok(pos('achievementDetailsTitle')<pos('performanceTitle'));
 assert.ok(html.includes('0 <small') && html.includes('data-action="diagnostic-open"'));
 assert.ok(html.includes('data-lesson-open="INF-01-001"'));
 assert.ok(html.includes('data-action="exercise-open"'));
 const summaryChunk=html.slice(pos('achievementTitle'),pos('stage-0'));
 assert.ok(!summaryChunk.includes('Desempenho nas questões'));
 assert.ok(!summaryChunk.includes('Diagnóstico')&&!summaryChunk.includes('Banco de Questões'));
});

test('Banco preservado com filtro de origem, sem subtópico/formato',()=>{
 const s=createInitialState(),main={innerHTML:''};
 renderQuestionBank(main,s);
 assert.ok(main.innerHTML.includes('Banco de Questões'));
 assert.ok(main.innerHTML.includes('Não respondidas'));
 for(const key of ['area','moduleId','difficulty','origem','situation','limit'])assert.ok(updateBankFilter(s,key,s.progress.questionBank.filter[key]));
 for(const key of ['tipo','subtopicId','format','source'])assert.equal(updateBankFilter(s,key,'todas'),false);
 assert.ok(main.innerHTML.includes('data-bank-quick="origem"'));
 assert.ok(!main.innerHTML.includes('data-bank-filter="subtopicId"'));
 assert.ok(!main.innerHTML.includes('data-bank-filter="type"'));
 assert.equal(startBankSession(s),true);
 assert.equal(s.progress.questionBank.session.ids.length,679);
 assert.ok(validateStateForSaving(s));
});

test('Diagnósticos locais: backup, persistência e roundtrip passaram sem dados externos',()=>{
 const results=[runBackupIntegrityChecks(storage()),runPersistenceDiagnostics(storage()),runStorageRoundtripTests(storage())];
 for(const report of results){
  assert.equal(report.ok,true,JSON.stringify(report.checks.filter(x=>x.pass===false||x.passed===false),null,2));
 }
});
