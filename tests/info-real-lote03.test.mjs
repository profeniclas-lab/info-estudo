/** INFO-ESTUDO — Questões reais Lote 03, 24 itens de 2026. Sem pesquisa de duplicações textuais. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {INF_REAL_LOTE_01_QUESTIONS} from '../js/data/informatica/questoes-reais-lote-01.js';
import {INF_REAL_LOTE_02_QUESTIONS} from '../js/data/informatica/questoes-reais-lote-02.js';
import {INF_REAL_LOTE_03_QUESTIONS as L3} from '../js/data/informatica/questoes-reais-lote-03.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession} from '../js/features/exercises.js';
import {renderQuestionBank,updateBankFilter,startBankSession,answerBankQuestion} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado} from '../js/features/simulados.js';
import {inspectProgressIdentity} from '../js/core/progress-identity.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';

const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const blank=()=>({innerHTML:''});
const expected={
 'UFT-2026-016':['A','INF-03','INF-03-005'],
 'UFT-2026-017':['E','INF-12','INF-12-002'],
 'UFT-2026-018':['A','INF-05','INF-05-002'],
 'UFT-2026-019':['C','INF-23','INF-23-001'],
 'UFT-2026-020':['B','INF-22','INF-22-004'],
 'UFAC-2026-011':['C','INF-02','INF-02-002'],
 'UFAC-2026-012':['C','INF-24','INF-24-001'],
 'UFAC-2026-013':['C','INF-16','INF-16-003'],
 'UFAC-2026-014':['D','INF-16','INF-16-003'],
 'UFAC-2026-015':['D','INF-18','INF-18-003'],
 'FAFIPA-2026-11':['E','INF-03','INF-03-002'],
 'FAFIPA-2026-12':['C','INF-12','INF-12-001'],
 'FAFIPA-2026-14':['D','INF-23','INF-23-001'],
 'FAFIPA-2026-15':['D','INF-14','INF-14-002'],
 'FAFIPA-2026-17':['B','INF-03','INF-03-005'],
 'FAFIPA-2026-19':['E','INF-03','INF-03-002'],
 'UNIFAP-2026-11':['B','INF-05','INF-05-004'],
 'UNIFAP-2026-12':['C','INF-15','INF-15-001'],
 'UNIFAP-2026-13':['C','INF-23','INF-23-002'],
 'UNIFAP-2026-14':['C','INF-12','INF-12-001'],
 'UNIFAP-2026-15':['D','INF-04','INF-04-002'],
 'UNIFAE-2026-16':['B','INF-03','INF-03-002'],
 'UNIFAE-2026-17':['C','INF-23','INF-23-002'],
 'UNIFAE-2026-18':['A','INF-23','INF-23-002']
};

test('Acervo Lote 03: 500 autorais + 13 reais L1 + 10 reais L2 + 24 reais L3 = 578',()=>{
 assert.equal(QUESTIONS.length,578);
 assert.equal(QUESTIONS.filter(q=>q.origem==='AUTORAL_INEDITA').length,500);
 assert.equal(QUESTIONS.filter(q=>q.origem==='REAL').length,78);
 assert.equal(INF_REAL_LOTE_01_QUESTIONS.length,13);
 assert.equal(INF_REAL_LOTE_02_QUESTIONS.length,10);
 assert.equal(L3.length,24);
 assert.equal(Object.keys(expected).length,24);
 assert.deepEqual(QUESTIONS.filter(q=>L3.includes(q)).map(q=>q.id),L3.map(q=>q.id));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,578);
});

test('24 itens por prova: gabaritos transcritos, módulos e subtópicos válidos',()=>{
 const byModule=new Map(MODULES.map(m=>[m.id,m]));
 for(const q of L3){
  const code=q.fonte.identificacao,[letter,mid,sub]=expected[code]??[];
  assert.ok(letter,code);
  assert.equal(q.id,'Q-REAL-INF-'+code,code);
  assert.equal(q.moduleId,mid,code);
  assert.equal(q.subtopicId,sub,code);
  assert.ok(byModule.get(mid)?.subtopics.some(s=>s.id===sub),code);
  assert.equal(q.answer,letter.charCodeAt(0)-65,code);
  assert.equal(q.fonte.gabaritoInformado,letter,code);
  assert.ok(questionsForModule(mid).some(x=>x.id===q.id),code);
 }
});

test('Somente provas de Informática e itens independentes de figuras ausentes',()=>{
 const ignored=['FAFIPA-2026-13','FAFIPA-2026-16','FAFIPA-2026-18','UNIFAE-2026-19','UNIFAE-2026-20'];
 for(const code of ignored)assert.ok(!QUESTIONS.some(q=>q.id==='Q-REAL-INF-'+code),code);
 assert.ok(L3.every(q=>q.origem==='REAL'&&q.tipo==='REAL'));
 assert.ok(L3.every(q=>!q.stem.includes('imagens_questoes/')));
 assert.ok(L3.find(q=>q.fonte.identificacao==='UNIFAE-2026-18').stem.includes('AutoSoma'));
});

test('Os 24 itens têm alternativas íntegros, comentários específicos e campos pedagógicos',()=>{
 for(const q of L3){
  const code=q.fonte.identificacao;
  assert.equal(q.options.length,code.startsWith('UNIFAE')?4:5,code);
  assert.equal(q.optionComments.length,q.options.length,code);
  assert.ok(q.optionComments.every(c=>c.startsWith('Correta')||c.startsWith('Incorreta')),code);
  assert.ok(q.optionComments.every(c=>c.length>=55),code);
  assert.ok(q.optionComments[q.answer].startsWith('Correta'),code);
  assert.ok(q.options.every(o=>typeof o==='string'&&o.length>=1&&!o.includes('CLASSIFICAÇÃO CURRICULAR')),code);
  for(const field of ['stem','explanation','concept','trap','examTip','newExample','challenge']){
   assert.ok(typeof q[field]==='string'&&q[field].length>=35,code+'/'+field);
  }
 }
});

test('Situação documental diferencia provisório, preliminar, definitivo informado e não identificado',()=>{
 const counts={};for(const q of L3)counts[q.fonte.situacaoGabarito]=(counts[q.fonte.situacaoGabarito]||0)+1;
 assert.deepEqual(counts,{PROVISORIO:5,PRELIMINAR:5,DEFINITIVO_INFORMADO_NO_TXT:9,NAO_IDENTIFICADO:5});
 assert.ok(L3.every(q=>q.fonte.documentosPDFConferidos===false));
 assert.ok(L3.every(q=>q.fonte.arquivoProvaReferenciado.endsWith('.pdf')));
 assert.ok(L3.every(q=>q.fonte.arquivoGabaritoReferenciado.endsWith('.pdf')));
});

test('Verificações matemáticas/conceituais dos gabaritos de Excel, backup e sequência V/F',()=>{
 const q=id=>L3.find(x=>x.fonte.identificacao===id);
 assert.ok(q('FAFIPA-2026-14').options[3].includes('&'));
 assert.equal(q('UNIFAP-2026-13').options[2].includes('CONT.SE'),true);
 assert.equal(q('UNIFAE-2026-17').options[2],'=SOMA(B3:B7)');
 assert.equal(q('UFT-2026-018').answer,0);
 assert.equal(q('UFAC-2026-012').options[2],'V, F, V, F.');
 assert.equal(q('UNIFAE-2026-18').answer,0);
 assert.equal(q('FAFIPA-2026-19').options[4].toLowerCase(),'tecla windows + z');
});

test('Símbolo AutoSoma preserva gabarito A e alerta de transcrição só após correção',()=>{
 const q=L3.find(x=>x.fonte.identificacao==='UNIFAE-2026-18');
 assert.equal(q.answer,0);assert.ok(q.observacaoTecnicaGabarito.includes('Ʃ'));
 const s=createInitialState(),main=blank();
 assert.ok(updateBankFilter(s,'origem','real'));
 assert.ok(startBankSession(s));
 s.progress.questionBank.session={ids:[q.id],cursor:0,answers:{},orders:{[q.id]:[0,1,2,3]}};
 renderQuestionBank(main,s);
 assert.ok(!main.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.equal(answerBankQuestion(s,q.id,q.answer),true);
 renderQuestionBank(main,s);
 const ix=main.innerHTML.indexOf('Observação técnica sobre o gabarito'),fx=main.innerHTML.indexOf('<h4>Fundamento</h4>');
 assert.ok(ix>0&&ix<fx);
 assert.ok(main.innerHTML.includes(q.observacaoTecnicaGabarito));
 assert.ok(validateStateForSaving(s));
});

test('Filtros de origem preservam 500 autorais, 78 reais, 578 ambas',()=>{
 for(const [origem,count] of [['autoral',500],['real',78],['ambas',578]]){
  const s=createInitialState(),main=blank();
  assert.ok(updateBankFilter(s,'origem',origem));
  renderQuestionBank(main,s);
  assert.ok(main.innerHTML.includes(String(count)),origem);
  assert.ok(startBankSession(s));
  assert.equal(s.progress.questionBank.session.ids.length,count,origem);
  assert.ok(validateStateForSaving(s));
 }
});

test('Exercícios dos 25 módulos mantêm 10 médias e 6 difíceis só autorais',()=>{
 for(const m of MODULES){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id),m.id);
  const ids=s.progress.exercises[m.id].ids;
  assert.equal(ids.length,16,m.id);
  assert.equal(ids.filter(id=>byId.get(id).difficulty==='media').length,10,m.id);
  assert.equal(ids.filter(id=>byId.get(id).difficulty==='dificil').length,6,m.id);
  assert.ok(ids.every(id=>byId.get(id).origem==='AUTORAL_INEDITA'),m.id);
 }
});

test('Simulado de INF-03 aceita novas questões REAIS e corrige sem alterar o gabarito',()=>{
 const idsWanted=L3.filter(q=>q.moduleId==='INF-03').map(q=>q.id);
 const pool=questionsForModule('INF-03');
 assert.equal(pool.length,34);
 const s=createInitialState();assert.ok(startSimulado(s,'modulo:INF-03',String(pool.length)).ok);
 const ids=s.progress.simulados.active.ids;
 assert.equal(ids.length,pool.length);
 assert.ok(idsWanted.every(id=>ids.includes(id)));
 for(const id of ids)assert.ok(answerSimulado(s,id,byId.get(id).answer),id);
 assert.ok(finishSimulado(s));
 assert.equal(s.progress.simulados.history.at(-1).correct,pool.length);
 assert.ok(inspectProgressIdentity(s).ok);assert.ok(validateStateForSaving(s));
});

test('Registro do Lote 03 não altera IDs nem progresso dos Lotes 01 e 02',()=>{
 assert.ok(INF_REAL_LOTE_01_QUESTIONS.every(q=>byId.get(q.id)===q));
 assert.ok(INF_REAL_LOTE_02_QUESTIONS.every(q=>byId.get(q.id)===q));
 const s=createInitialState();
 for(const q of [INF_REAL_LOTE_01_QUESTIONS[0],INF_REAL_LOTE_02_QUESTIONS[0],L3[0]])s.progress.questionHistory[q.id]={lastAnswer:q.answer,correct:true,updatedAt:new Date().toISOString()};
 assert.ok(inspectProgressIdentity(s).ok);
 assert.ok(validateStateForSaving(s));
});
