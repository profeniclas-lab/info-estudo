/** INFO-ESTUDO — Lote INF-14 a INF-17, testes não destrutivos do motor pedagógico. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MODULES, ALL_PLANNED_MODULES, PENDING_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { DIAGNOSTICS, getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS, questionsForModule } from '../js/data/questions.js';
const AUTHORIAL_QUESTIONS = QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA');
const authorialForModule = id => AUTHORIAL_QUESTIONS.filter(q=>q.moduleId===id);

import { createInitialState } from '../js/core/state.js';
import { createExerciseSession, answerExercise, assessExercise } from '../js/features/exercises.js';
import { startSimulado, answerSimulado, finishSimulado, closeSimulado } from '../js/features/simulados.js';
import { renderModuleDetail } from '../js/features/module-detail.js';
import { renderQuestionBank, updateBankFilter, startBankSession } from '../js/features/banco-questoes.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { BACKUP_FORMAT, validateProgressBackup, summarizeRecordedActivity } from '../js/core/progress-backup-validator.js';
import { STORAGE_KEY } from '../js/core/storage.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
const mids=['INF-14','INF-15','INF-16','INF-17'];
const types=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'].sort();
const newQs=mids.flatMap(authorialForModule);
const audit=JSON.parse(readFileSync(new URL('../docs/FASE_C_INF14_17_GABARITOS.json',import.meta.url),'utf8'));
const envelope=state=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:state.schemaVersion,state});

test('Catálogo: 25 planejados e 25 disponíveis',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,25);assert.equal(ALL_PLANNED_MODULES.reduce((n,m)=>n+m.subtopics.length,0),125);
 assert.equal(MODULES.length,25);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(MODULES.map(m=>m.id),Array.from({length:25},(_,i)=>`INF-${String(i+1).padStart(2,'0')}`));
 assert.deepEqual(validateCatalog(),[]);assert.equal(Boolean(LESSONS['INF-22-001']),true);
 assert.equal(QUESTIONS.length,562);assert.equal(Object.keys(LESSONS).length,125);
 assert.equal(Object.keys(DIAGNOSTICS).length,25);
});
test('20 aulas: campos de ensino completos, explicações profundas, sem duplicatas',()=>{
 const seen=new Set();
 for(const mid of mids){const m=MODULES.find(m=>m.id===mid);assert.ok(m);assert.equal(m.subtopics.length,5);
  for(const t of m.subtopics){const l=LESSONS[t.id];assert.ok(l,t.id);assert.equal(l.id,t.id);
   for(const f of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(typeof l[f]==='string'&&l[f].length>35,`${t.id}/${f}`);
   assert.ok(l.explanation.length>=1200,t.id);assert.ok(l.example.length>=100,t.id);assert.ok(l.reviewAnswer.length>=80,t.id);
   assert.ok(!seen.has(l.explanation),`Aula duplicada: ${t.id}`);seen.add(l.explanation);
  }
 }
 assert.equal(seen.size,20);
});
test('20 diagnósticos com frente e verso, exatamente um por subtópico',()=>{
 const all=[];
 for(const mid of mids){const m=MODULES.find(m=>m.id===mid),cards=getDiagnosticCards(m);
  assert.equal(cards.length,5);assert.deepEqual(cards.map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
  for(const c of cards){assert.ok(c.question.length>=65);assert.ok(c.answer.length>=120);all.push(c);}
 }
 assert.equal(new Set(all.map(x=>x.question)).size,20);
});
test('80 questões: quatro por tópico, dois níveis, sete formatos, origem, gabaritos e comentários',()=>{
 assert.equal(newQs.length,80);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,562);
 for(const mid of mids){const m=MODULES.find(m=>m.id===mid),qs=authorialForModule(mid);
  assert.equal(qs.length,20);assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),types);
  for(const t of m.subtopics){const four=qs.filter(q=>q.subtopicId===t.id);
   assert.equal(four.length,4,t.id);assert.deepEqual(four.map(q=>q.difficulty),['media','media','dificil','dificil']);assert.equal(four[0].type,'ce');
   for(const [i,q] of four.entries()){
    assert.equal(q.id,`Q-${t.id}-${String(i+1).padStart(2,'0')}`);
    assert.equal(q.moduleId,mid);assert.equal(q.topic,t.title);assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
    assert.equal(q.options.length,q.optionComments.length);assert.equal(new Set(q.options).size,q.options.length,q.id);
    assert.ok(q.optionComments.every(s=>s.length>=50));
    assert.deepEqual(q.optionComments.map((c,i)=>c.startsWith('Correta:')?i:-1).filter(x=>x>=0),[q.answer],q.id);
    assert.ok(q.stem.length>=60&&q.explanation.length>=65&&q.newExample.length>=55&&q.challenge.length>=35,q.id);
    if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
   }
  }
 }
});
test('Ineditismo de enunciados, exemplos e desafios entre 80 itens',()=>{
 for(const field of ['stem','newExample','challenge'])assert.equal(new Set(newQs.map(q=>q[field])).size,80,field);
});
test('Certo/Errado equilibrado e demais posições de gabarito diversificadas',()=>{
 const ce=newQs.filter(q=>q.type==='ce'),other=newQs.filter(q=>q.type!=='ce');assert.equal(ce.length,20);
 assert.equal(ce.filter(q=>q.answer===0).length,10);assert.equal(ce.filter(q=>q.answer===1).length,10);
 for(const idx of [0,1,2,3])assert.ok(other.filter(q=>q.answer===idx).length>=10,`${idx}: pouca variação`);
});
test('Registro editorial completo com 80 gabaritos e índices coerentes',()=>{
 assert.equal(audit.external_review,false);assert.equal(audit.checks.length,80);
 for(const row of audit.checks){const q=newQs.find(x=>x.id===row.id);assert.ok(q);
  assert.equal(row.answer_from_reasoned_option,q.answer);assert.equal(row.recorded_answer,q.answer);
  assert.equal(row.answer_option,q.options[q.answer]);assert.ok(row.reason.length>=65);
 }
});
test('80 simulações de sessão de aprendizagem com 10 médias e 6 difíceis e permutações íntegras',()=>{
 for(const mid of mids){const qmap=new Map(authorialForModule(mid).map(q=>[q.id,q]));
  for(let i=0;i<20;i++){const s=createInitialState();assert.equal(createExerciseSession(s,mid),true);
   const session=s.progress.exercises[mid];assert.equal(session.ids.length,16);assert.equal(new Set(session.ids).size,16);
   assert.equal(session.ids.filter(id=>qmap.get(id).difficulty==='media').length,10);
   assert.equal(session.ids.filter(id=>qmap.get(id).difficulty==='dificil').length,6);
   for(const id of session.ids){const q=qmap.get(id),order=session.optionOrders[id];
    assert.deepEqual([...order].sort((a,b)=>a-b),q.options.map((_,i)=>i));if(q.type==='ce')assert.deepEqual(order,[0,1]);
   }
   assert.ok(validateStateForSaving(s));
  }
 }
});
test('Resposta e autoavaliação do exercício preservam os identificadores originais',()=>{
 for(const mid of mids){const s=createInitialState();assert.equal(createExerciseSession(s,mid),true);
  const id=s.progress.exercises[mid].ids[0],q=QUESTIONS.find(q=>q.id===id);
  assert.equal(answerExercise(s,mid,id,q.answer),true);assert.equal(assessExercise(s,mid,id,'seguro'),true);
  assert.ok(validateStateForSaving(s));assert.ok(inspectProgressIdentity(s).ok);
 }
});
test('Simulado de 20 itens por módulo registra respostas, acertos e histórico',()=>{
 for(const mid of mids){const s=createInitialState();assert.ok(startSimulado(s,`modulo:${mid}`,20).ok);
  const active=s.progress.simulados.active;assert.equal(active.ids.length,20);assert.equal(new Set(active.ids).size,20);
  for(const id of active.ids){const q=QUESTIONS.find(q=>q.id===id);assert.equal(q.moduleId,mid);assert.equal(answerSimulado(s,id,q.answer),true);}
  assert.equal(finishSimulado(s),true);assert.equal(s.progress.simulados.active.correct,20);assert.equal(s.progress.simulados.active.score,100);
  assert.ok(validateStateForSaving(s));assert.equal(closeSimulado(s),true);
 }
});
test('Banco global tem 562 itens e preserva filtros anteriores e origem',()=>{
 const s=createInitialState(),main={innerHTML:''};renderQuestionBank(main,s);
 for(const key of ['area','moduleId','difficulty','origem','situation','limit'])assert.ok(updateBankFilter(s,key,s.progress.questionBank.filter[key]));
 for(const key of ['tipo','subtopicId','format','source'])assert.equal(updateBankFilter(s,key,'todas'),false);
 assert.ok(main.innerHTML.includes('Não respondidas'));assert.equal(startBankSession(s),true);
 assert.equal(s.progress.questionBank.session.ids.length,562);
});
test('Backup INFO aceita INF-17 e bloqueia registros PT/ADM/INFO antigos',()=>{
 const s=createInitialState();s.progress.modules['INF-17']={started:true};s.progress.questionHistory['Q-INF-17-005-04']={attempts:[]};
 assert.ok(inspectProgressIdentity(s).ok);assert.ok(validateProgressBackup(envelope(s)).valid);
 assert.deepEqual(summarizeRecordedActivity(s.progress).moduleIds,['INF-17']);
 for(const foreign of ['Q-POR-01-001-01','Q-ADM-01-001-01','Q-INFO-01-001-01']){
  const x=createInitialState();x.progress.questionHistory[foreign]={attempts:[]};
  assert.equal(inspectProgressIdentity(x).ok,false);assert.equal(validateProgressBackup(envelope(x)).valid,false);
 }
});
test('Module-detail preserva aproveitamento acima e informações finais abaixo',()=>{
 for(const mid of mids){const main={innerHTML:''};renderModuleDetail(main,mid,createInitialState());const h=main.innerHTML;
  for(const x of ['achievementTitle','stage-0','stage-1','stage-2','moduleInfoTitle','achievementDetailsTitle','performanceTitle'])assert.ok(h.includes(`id="${x}"`));
  assert.ok(h.indexOf('id="achievementTitle"')<h.indexOf('id="stage-0"'));
  assert.ok(h.indexOf('id="moduleInfoTitle"')<h.indexOf('id="performanceTitle"'));
  assert.ok(h.includes(`data-lesson-open="${mid}-001"`));
 }
});
test('Conferência de três armadilhas conceituais diretamente nas opções corretas do novo lote',()=>{
 const by=id=>newQs.find(q=>q.id===id);
 assert.equal(by('Q-INF-14-003-01').options[by('Q-INF-14-003-01').answer],'ERRADO');
 assert.equal(by('Q-INF-16-004-01').options[by('Q-INF-16-004-01').answer],'ERRADO');
 assert.equal(by('Q-INF-17-005-01').options[by('Q-INF-17-005-01').answer],'CERTO');
});
test('Conferência conceitual dirigida: campos de e-mail, conversões e protocolos',()=>{
 const by=id=>newQs.find(q=>q.id===id);
 assert.equal(by('Q-INF-14-002-02').options[by('Q-INF-14-002-02').answer],'Para; Cc; Cco.');
 assert.equal(by('Q-INF-16-004-02').options[by('Q-INF-16-004-02').answer],'5 MB/s.');
 assert.equal(40/8,5,'40 Mb/s = 5 MB/s antes de sobrecarga');
 assert.equal(by('Q-INF-17-003-02').options[by('Q-INF-17-003-02').answer],'DHCP; DNS.');
 assert.equal(by('Q-INF-17-004-02').options[by('Q-INF-17-004-02').answer],'1–C; 2–A; 3–D; 4–B.');
 assert.equal(by('Q-INF-17-005-01').options[by('Q-INF-17-005-01').answer],'CERTO');
});
