/** Testes não destrutivos da matriz/diagnósticos; não importam motor nem usam armazenamento. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATRIZ_CURRICULAR_INFO } from '../js/data/informatica/matriz-curricular.js';
import { INF_01_DIAGNOSTICS } from '../js/data/informatica/inf-01-diagnostics.js';
import { INF_02_DIAGNOSTICS } from '../js/data/informatica/inf-02-diagnostics.js';
import { INF_03_DIAGNOSTICS } from '../js/data/informatica/inf-03-diagnostics.js';
import { INF_04_DIAGNOSTICS } from '../js/data/informatica/inf-04-diagnostics.js';
import { INF_05_DIAGNOSTICS } from '../js/data/informatica/inf-05-diagnostics.js';
import { INF_01_LESSONS } from '../js/data/informatica/inf-01-lessons.js';
import { INF_01_QUESTIONS } from '../js/data/informatica/inf-01-questions.js';
const diagnostics = [INF_01_DIAGNOSTICS, INF_02_DIAGNOSTICS, INF_03_DIAGNOSTICS, INF_04_DIAGNOSTICS, INF_05_DIAGNOSTICS];
const modules = MATRIZ_CURRICULAR_INFO;
const ids = new Set();
test('26 módulos e 130 subtópicos planejados', () => {
 assert.equal(modules.length,26);
 assert.equal(modules.reduce((n,m)=>n+m.subtopics.length,0),130);
});
test('IDs, área e status consistentes; nada publicado como disponível', () => {
 for(const [i,m] of modules.entries()) {
  assert.equal(m.id,`INF-${String(i+1).padStart(2,'0')}`);
  assert.equal(m.area,'INFO'); assert.equal(m.status,'planejado'); assert.equal(m.subtopics.length,5);
  assert.ok(m.title && m.objective && ['alta','media','baixa'].includes(m.priority));
  assert.ok(!ids.has(m.id)); ids.add(m.id);
  for(const [j,t] of m.subtopics.entries()) {
   assert.equal(t.id,`${m.id}-${String(j+1).padStart(3,'0')}`);
   assert.ok(t.title && t.priority && !ids.has(t.id)); ids.add(t.id);
  }
 }
});
test('Pré-requisitos acíclicos e existentes',()=>{
 for(const m of modules)for(const dep of m.prerequisites){
  const target=modules.find(x=>x.id===dep);assert.ok(target,`Ausente: ${dep}`);
  assert.ok(Number(dep.slice(4))<Number(m.id.slice(4)),`Dependência futura/cíclica: ${m.id}->${dep}`);
 }
});
test('Cada um dos cinco módulos iniciais possui um cartão por subtópico',()=>{
 diagnostics.forEach((batch,i)=>{
  const m=modules[i], cards=batch[m.id];assert.equal(cards.length,m.subtopics.length);
  assert.deepEqual(cards.map(x=>x.subtopicId),m.subtopics.map(x=>x.id));
  assert.ok(cards.every(x=>x.front.length>=50 && x.back.length>=100));
 });
});
test('Perguntas e respostas diagnósticas não repetidas',()=>{
 const cards=diagnostics.flatMap((batch,i)=>batch[modules[i].id]);
 assert.equal(cards.length,25);
 assert.equal(new Set(cards.map(x=>x.front)).size,25);
 assert.equal(new Set(cards.map(x=>x.back)).size,25);
});
test('Matriz mantém meta matemática: 4 questões por subtópico',()=>{
 const topics=modules.flatMap(m=>m.subtopics);
 assert.equal(topics.length*4,520);
 assert.equal(modules.slice(0,5).reduce((s,m)=>s+m.subtopics.length*4,0),100);
});

test('INF-01: cinco aulas compatíveis com campos existentes',()=>{
 const module=modules[0];assert.equal(Object.keys(INF_01_LESSONS).length,5);
 for(const s of module.subtopics){
  const lesson=INF_01_LESSONS[s.id];assert.ok(lesson && lesson.id===s.id);
  for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer']) assert.ok(typeof lesson[key]==='string' && lesson[key].length>35,`${s.id}:${key}`);
  assert.ok(lesson.explanation.length>=700,`${s.id}: aula deve ter desenvolvimento teórico`);
 }
});
test('INF-01: quatro questões/subtópico, duas médias e duas difíceis',()=>{
 assert.equal(INF_01_QUESTIONS.length,20);
 const expectedModule=modules[0];
 for(const t of expectedModule.subtopics){
  const set=INF_01_QUESTIONS.filter(q=>q.subtopicId===t.id);
  assert.equal(set.length,4);assert.equal(set.filter(q=>q.difficulty==='media').length,2);
  assert.equal(set.filter(q=>q.difficulty==='dificil').length,2);
  assert.equal(set.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);
 }
});
test('INF-01: sete formatos, IDs, gabaritos e comentários individualizados',()=>{
 const types=new Set(), seen=new Set();
 for(const q of INF_01_QUESTIONS){
  types.add(q.type); assert.ok(!seen.has(q.id),q.id);seen.add(q.id);
  assert.match(q.id,/^Q-INF-01-00[1-5]-0[1-4]$/);
  assert.equal(q.moduleId,'INF-01');assert.equal(q.tipo,'AUTORAL');
  assert.ok(Number.isInteger(q.answer) && q.answer>=0 && q.answer<q.options.length);
  assert.equal(q.options.length,q.optionComments.length);
  assert.ok(q.optionComments.every(c=>c.length>=50),`${q.id}: comentário breve`);
  assert.ok(q.explanation.length>50 && q.newExample.length>50 && q.challenge.length>25);
  if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
 }
 assert.deepEqual([...types].sort(),['afirmacoes','associacao','ce','classica','exceto','lacunas','vf'].sort());
});
test('INF-01: segunda verificação de gabarito contra resolução independente',()=>{
 // Resultados aferidos separadamente pela análise de conceitos, conversões e assertivas.
 const independentlySolved=[0,1,2,3,1,0,0,0,0,0,3,2,0,2,0,0,1,0,0,3];
 assert.equal(independentlySolved.length,INF_01_QUESTIONS.length);
 for(const [i,q] of INF_01_QUESTIONS.entries()) assert.equal(q.answer,independentlySolved[i],q.id);
});
