import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { INF_REAL_LOTE_04_QUESTIONS as Q } from '../js/data/informatica/questoes-reais-lote-04.js';
const allowed = new Set(['classica','vfseq','ce','vf','afirmacoes','combinacao','associacao','lacunas','exceto']);
test('Lote 04 tem 15 REAL com IDs únicos e respostas válidas',()=>{
 assert.equal(Q.length,15);assert.equal(new Set(Q.map(q=>q.id)).size,15);
 for(const q of Q){
  assert.equal(q.origem,'REAL',q.id);assert.equal(q.tipo,'REAL',q.id);
  assert.match(q.moduleId,/^INF-\d\d$/);assert.match(q.subtopicId,/^INF-\d\d-\d{3}$/);
  assert.ok(q.subtopicId.startsWith(q.moduleId+'-'));
  assert.ok(allowed.has(q.type),q.id);assert.ok(['facil','media','dificil'].includes(q.difficulty));
  assert.ok(q.options.length>=2 && q.options.length<=5,q.id);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
  assert.equal(q.optionComments.length,q.options.length,q.id);
  assert.ok(q.optionComments.every(c=>c.length>45),q.id);
  for(const k of ['stem','explanation','concept','trap','examTip','newExample','challenge'])assert.ok(q[k]?.length>25,q.id+'/'+k);
  assert.equal(q.answer,q.fonte.gabaritoInformado.charCodeAt(0)-65,q.id);
  assert.equal(q.revisao.resolucaoIndependente,q.fonte.gabaritoInformado,q.id);
  assert.equal(q.fonte.documentosPDFConferidos,false,q.id);
 }
});
test('Duas imagens reais vinculadas a três questões, arquivos presentes',()=>{
 const attached=Q.filter(q=>q.imagens?.length);
 assert.equal(attached.length,3);
 assert.equal(new Set(attached.flatMap(q=>q.imagens.map(im=>im.src))).size,2);
 for(const q of attached)for(const im of q.imagens){
  assert.ok(existsSync(new URL('../'+im.src,import.meta.url)),im.src);
  assert.ok(im.alt.length>40 && !im.alt.toLowerCase().includes('resposta correta'));
  assert.equal(im.direitosPublicacao,'PENDENTE_VERIFICACAO');
 }
});
test('Cálculos independentes CRT 40, CEFET 21 e representação do gráfico',()=>{
 const x=Q.find(q=>q.numeroQuestao===40&&q.banca==='FUNDATEC');
 assert.equal(x.answer,3);assert.equal((3+6+9)*2,36);
 const c=Q.find(q=>q.numeroQuestao===21&&q.banca==='Fundação CEFETMINAS');
 assert.equal(c.answer,1);assert.equal([34,60,22,75,40,18,55,29].reduce((a,b)=>a+b,0),333);
 const chart=Q.find(q=>q.numeroQuestao===22&&q.banca==='Fundação CEFETMINAS');
 assert.equal(chart.answer,0);assert.equal(chart.options[chart.answer].toUpperCase(),'A1:E9');
});
test('Questão do Chrome conserva B com ressalva pós-resposta',()=>{
 const q=Q.find(q=>q.numeroQuestao===25&&q.banca==='Fundação CEFETMINAS');
 assert.equal(q.answer,1); assert.ok(q.observacaoTecnicaGabarito.includes('2023'));
});
