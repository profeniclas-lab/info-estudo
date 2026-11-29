/** INFO-ESTUDO: um diagnóstico por subtópico INF-08. */
export const INF_08_DIAGNOSTICS = Object.freeze({
  "INF-08": [
    {
      "subtopicId": "INF-08-001",
      "front": "Um arquivo possui as abas \"Receitas\" e \"Despesas\". O que muda ao acrescentar a aba \"Resumo\"?",
      "back": "Cria-se uma nova grade dentro do mesmo arquivo. A operação não gera automaticamente outra planilha independente no Drive nem altera os valores das outras abas."
    },
    {
      "subtopicId": "INF-08-002",
      "front": "A fórmula de uma linha é arrastada para a linha seguinte e o resultado passa a usar outras células. Isso é erro do Planilhas?",
      "back": "Não necessariamente. Referências relativas são atualizadas com o deslocamento para manter a relação posicional; para fixar posições usa-se referência apropriada."
    },
    {
      "subtopicId": "INF-08-003",
      "front": "Uma coluna contém o identificador \"0042\" e outra contém 42 unidades. Por que não tratá-los como o mesmo tipo de dado?",
      "back": "No identificador a sequência de caracteres é significativa; na quantidade importam operações numéricas. Se o código virar número, seus zeros iniciais podem desaparecer."
    },
    {
      "subtopicId": "INF-08-004",
      "front": "Uma célula guarda 0,25 e passa a ser exibida como 25%. Qual valor foi multiplicado pelo operador de formatação?",
      "back": "Nenhum valor foi multiplicado para substituir o conteúdo armazenado: a formatação mostra a representação percentual de 0,25. O valor interno continua 0,25."
    },
    {
      "subtopicId": "INF-08-005",
      "front": "Uma chefia deseja que funcionários preencham quantidades, mas não modifiquem fórmulas. Qual recurso é mais apropriado além do compartilhamento?",
      "back": "Proteção de intervalos de fórmula, com permissões de edição específicas. Ela previne alterações em áreas selecionadas, sem substituir controle de acesso ao arquivo como um todo."
    }
  ]
});
