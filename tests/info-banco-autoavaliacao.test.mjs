/** INFO-ESTUDO: autoavaliação do Banco sem duplicar tentativas ou perder progresso. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createInitialState} from '../js/core/state.js';
import {QUESTIONS} from '../js/data/questions.js';
import {recordBankReview} from '../js/core/review-events.js';
import {scheduleAdaptiveReview} from '../js/core/adaptive-review.js';
import {recordQuestionAttempt, assessLatestQuestionAttempt} from '../js/core/question-attempts.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {renderQuestionBank,answerBankQuestion,assessBankQuestion,nextBankQuestion,closeBankSession} from '../js/features/banco-questoes.js';

const q1=QUESTIONS.find(q=>q.type==='classica'&&q.options.length>=4);
const q2=QUESTIONS.find(q=>q.id!==q1.id&&q.options.length>=2);
const wrong=q=>q.answer===0?1:0;
const stateFor=(...questions)=>{
  const state=createInitialState();
  state.progress.questionBank={filter:{area:'todas',moduleId:'todos',difficulty:'todas',origem:'ambas',situation:'todas',limit:'todas'},session:{
    ids:questions.map(q=>q.id),cursor:0,answers:{},orders:Object.fromEntries(questions.map(q=>[q.id,q.options.map((_,i)=>i)])),
    startedAt:new Date().toISOString()
  }};
  return state;
};
const ui=()=>({innerHTML:''});

test('Banco: acerto apresenta as três avaliações e exige classificação antes de avançar',()=>{
  const s=stateFor(q1,q2),page=ui();
  assert.equal(answerBankQuestion(s,q1.id,q1.answer),true);
  recordQuestionAttempt(s,q1.id,q1.answer,'banco');
  renderQuestionBank(page,s);
  assert.match(page.innerHTML,/Como foi seu desempenho nesta questão\?/);
  for(const [reason,label] of [['seguro','Acertei com segurança'],['duvida','Acertei com dúvida'],['chute','Acertei chutando']]){
    assert.match(page.innerHTML,new RegExp(`data-bank-assess="${reason}"`));
    assert.ok(page.innerHTML.includes(label));
  }
  assert.doesNotMatch(page.innerHTML,/data-bank-assess="desconhecimento"/);
  assert.doesNotMatch(page.innerHTML,/data-action="bank-next"/);
  assert.equal(nextBankQuestion(s),false);
  assert.equal(assessBankQuestion(s,q1.id,'desconhecimento'),false);
  assert.equal(assessBankQuestion(s,q1.id,'duvida'),true);
  assert.equal(assessLatestQuestionAttempt(s,q1.id,'banco','duvida'),true);
  assert.equal(assessBankQuestion(s,q1.id,'seguro'),false);
  assert.equal(s.progress.questionBank.session.assessments[q1.id].reason,'duvida');
  assert.equal(s.progress.questionHistory[q1.id].attempts.at(-1).assessment,'duvida');
  renderQuestionBank(page,s);
  assert.match(page.innerHTML,/Registrado:/);
  assert.match(page.innerHTML,/Acertei com dúvida/);
  assert.match(page.innerHTML,/data-action="bank-next"/);
  assert.equal(nextBankQuestion(s),true);
  assert.equal(s.progress.questionBank.session.cursor,1);
  assert.ok(validateStateForSaving(s));
});

test('Banco: erro mostra quatro motivos e agenda conforme a opção escolhida',()=>{
  const s=stateFor(q1),page=ui(),key=`question:${q1.id}`;
  assert.equal(answerBankQuestion(s,q1.id,wrong(q1)),true);
  renderQuestionBank(page,s);
  for(const reason of ['desconhecimento','pegadinha','interpretacao','desatencao'])
    assert.match(page.innerHTML,new RegExp(`data-bank-assess="${reason}"`));
  assert.doesNotMatch(page.innerHTML,/data-bank-assess="seguro"/);
  assert.equal(assessBankQuestion(s,q1.id,'seguro'),false);
  assert.equal(assessBankQuestion(s,q1.id,'pegadinha'),true);
  assert.equal(s.progress.questionHistory[q1.id].correct,false);
  assert.equal(s.progress.questionHistory[q1.id].assessment,'pegadinha');
  assert.equal(s.progress.reviewSchedule[q1.id].reason,'pegadinha');
  assert.equal(s.progress.reviewSchedule[q1.id].intervalDays,3);
  assert.equal(s.progress.adaptiveReview[key].rating,'pegadinha');
  assert.equal(s.progress.adaptiveReview[key].lapses,0);
  assert.equal(s.progress.adaptiveReview[key].attempts,1);
  assert.equal(s.progress.errorAttemptHistory[key].length,1);
  assert.ok(s.progress.errors.some(e=>e.questionId===q1.id));
  renderQuestionBank(page,s);
  assert.match(page.innerHTML,/Errei por pegadinha/);
  assert.match(page.innerHTML,/data-action="bank-close"/);
  assert.equal(closeBankSession(s),true);
  assert.ok(validateStateForSaving(s));
});

test('Banco: troca de agenda provisória mantém uma única avaliação adaptativa por resposta',()=>{
  const s=stateFor(q1),key=`question:${q1.id}`;
  scheduleAdaptiveReview(s,'question',q1.id,'seguro');
  const before={...s.progress.adaptiveReview[key]};
  const eventsBefore=s.progress.errorAttemptHistory[key].length;
  assert.equal(answerBankQuestion(s,q1.id,wrong(q1)),true);
  assert.equal(s.progress.adaptiveReview[key].attempts,before.attempts+1);
  assert.equal(s.progress.adaptiveReview[key].lapses,before.lapses+1);
  assert.equal(assessBankQuestion(s,q1.id,'interpretacao'),true);
  const current=s.progress.adaptiveReview[key];
  assert.equal(current.attempts,before.attempts+1);
  assert.equal(current.lapses,before.lapses);
  assert.equal(current.streak,Math.max(0,before.streak-1));
  assert.equal(s.progress.errorAttemptHistory[key].length,eventsBefore+1);
  assert.equal(s.progress.errorAttemptHistory[key].at(-1).rating,'interpretacao');
  assert.equal(s.progress.unifiedReviewQueue.find(x=>x.itemId===q1.id)?.rating,'interpretacao');
  assert.equal(s.progress.questionBank.session.provisionalReviews[q1.id],undefined);
});

test('Banco: classificação de acerto com chute não produz contagem dupla',()=>{
  const s=stateFor(q1),key=`question:${q1.id}`;
  assert.equal(answerBankQuestion(s,q1.id,q1.answer),true);
  assert.equal(assessBankQuestion(s,q1.id,'chute'),true);
  assert.equal(s.progress.adaptiveReview[key].attempts,1);
  assert.equal(s.progress.adaptiveReview[key].lapses,1);
  assert.equal(s.progress.adaptiveReview[key].intervalDays,1);
  assert.equal(s.progress.errorAttemptHistory[key].length,1);
  assert.equal(s.progress.reviewSchedule[q1.id].correct,true);
});

test('Banco: estado serializado recupera avaliação pendente sem perder histórico',()=>{
  let s=stateFor(q1,q2);
  assert.equal(answerBankQuestion(s,q1.id,q1.answer),true);
  recordQuestionAttempt(s,q1.id,q1.answer,'banco');
  assert.ok(validateStateForSaving(s));
  s=JSON.parse(JSON.stringify(s));
  assert.equal(assessBankQuestion(s,q1.id,'seguro'),true);
  assert.equal(assessLatestQuestionAttempt(s,q1.id,'banco','seguro'),true);
  assert.equal(s.progress.adaptiveReview[`question:${q1.id}`].attempts,1);
  assert.ok(nextBankQuestion(s));
  assert.equal(answerBankQuestion(s,q2.id,wrong(q2)),true);
  assert.equal(assessBankQuestion(s,q2.id,'desconhecimento'),true);
  assert.ok(validateStateForSaving(s));
});

test('Banco: sessão legada sem avaliações continua utilizável e preserva o agendamento provisório quando encerrada',()=>{
  const s=stateFor(q1);s.progress.questionBank.session.answers[q1.id]=q1.answer;
  assert.ok(recordBankReview(s,q1,q1.answer));
  const page=ui();renderQuestionBank(page,s);
  assert.match(page.innerHTML,/Como foi seu desempenho nesta questão/);
  assert.equal(nextBankQuestion(s),false);
  assert.equal(closeBankSession(s),true);
  assert.equal(s.progress.reviewSchedule[q1.id].reason,'acerto_banco');
  assert.ok(validateStateForSaving(s));
});

test('App e CSS: clique de avaliação conectado ao Banco, com estilo responsivo e escopo local',()=>{
  const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
  const css=readFileSync(new URL('../css/banco-questoes.css',import.meta.url),'utf8');
  assert.match(app,/data-bank-assess/);
  assert.match(app,/assessLatestQuestionAttempt\(state,id,'banco',reason\)/);
  assert.match(css,/\.qb-assessment-options/);
  assert.match(css,/body\.dark .*\.qb-assessment/);
  assert.doesNotMatch(app,/data-exercise-assess=\"/);
});

test('Banco: autoavaliação de sessão legada recalcula tentativa sem duplicá-la',()=>{
  const s=stateFor(q1),key=`question:${q1.id}`;
  s.progress.questionBank.session.answers[q1.id]=q1.answer;
  assert.equal(recordBankReview(s,q1,q1.answer),true);
  const attempts=s.progress.adaptiveReview[key].attempts;
  assert.equal(assessBankQuestion(s,q1.id,'duvida'),true);
  assert.equal(s.progress.adaptiveReview[key].attempts,attempts);
  assert.equal(s.progress.errorAttemptHistory[key].length,1);
  assert.equal(s.progress.reviewSchedule[q1.id].reason,'duvida');
  assert.ok(validateStateForSaving(s));
});
