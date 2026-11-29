/** INFO-ESTUDO: um diagnóstico por subtópico INF-09. */
export const INF_09_DIAGNOSTICS = Object.freeze({
  "INF-09": [
    {
      "subtopicId": "INF-09-001",
      "front": "Uma planilha calcula `=10+2*5`, mas alguém diz que o resultado é 60. Qual regra foi ignorada?",
      "back": "A precedência: a multiplicação é realizada antes da soma, produzindo 20; 60 corresponderia a `(10+2)*5`, que é expressão diferente."
    },
    {
      "subtopicId": "INF-09-002",
      "front": "Na fórmula `=$A2+B$1`, copiada de C2 para D3, quais partes se deslocam e quais permanecem?",
      "back": "`$A2` vira `$A3` porque a coluna A está fixa mas a linha muda; `B$1` vira `C$1` porque a linha 1 está fixa mas a coluna muda. Ambas as referências são mistas, não absolutas: cada uma permite deslocamento apenas em uma dimensão, conforme a posição do cifrão."
    },
    {
      "subtopicId": "INF-09-003",
      "front": "Em um intervalo há 8, 12, uma célula vazia e texto \"pendente\". Por que a média é 10 e não 5?",
      "back": "Porque MÉDIA calcula a média dos dois valores numéricos (8+12)/2=10, ignorando a célula vazia e o texto não numérico. Uma célula com zero numérico participaria da média, ao contrário de texto não numérico e de células efetivamente vazias."
    },
    {
      "subtopicId": "INF-09-004",
      "front": "Uma tabela contém setores A, B, A e valores 4, 7, 6. Quanto retornam CONT.SE para A e SOMASE dos valores de A?",
      "back": "CONT.SE retorna 2 registros do setor A; SOMASE soma 4+6=10. Contagem e soma são cálculos diferentes. A primeira função mede frequência de ocorrência; a segunda agrega valores de uma coluna numérica para as mesmas linhas selecionadas."
    },
    {
      "subtopicId": "INF-09-005",
      "front": "Uma planilha não acusa erro, mas o total está abaixo da soma das notas. O que é necessário verificar?",
      "back": "Os intervalos, valores, tipos de dados e referências. A ausência de `#REF!` ou `#DIV/0!` não garante correção lógica do total. É preciso refazer o cálculo sobre os registros esperados e comparar o resultado com as fontes, especialmente após inserções de novas linhas."
    }
  ]
});
