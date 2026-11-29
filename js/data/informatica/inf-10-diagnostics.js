/** INFO-ESTUDO — lote INF-10 a INF-13: conteúdo autoral completo. */
export const INF_10_DIAGNOSTICS = Object.freeze({
  "INF-10": [
    {
      "subtopicId": "INF-10-001",
      "front": "Uma lista de servidores tem nome, matrícula e setor. O que muda quando ela é ordenada e o que muda quando é filtrada?",
      "back": "A ordenação muda a sequência das linhas sem mudar a associação correta entre as colunas; um filtro apenas limita quais linhas são visíveis. É importante selecionar toda a tabela para manter matrícula e setor unidos ao mesmo servidor."
    },
    {
      "subtopicId": "INF-10-002",
      "front": "Uma planilha precisa padronizar estados de processos e marcar visualmente prazos vencidos. Que dois recursos você usaria e com que objetivos diferentes?",
      "back": "Usaria validação de dados com lista de estados para padronizar o preenchimento e formatação condicional baseada no prazo para destacar registros vencidos. Uma controla entrada; a outra, aparência."
    },
    {
      "subtopicId": "INF-10-003",
      "front": "Se um gráfico tem valores corretos mas começa o eixo vertical perto do valor máximo, ele pode influenciar a percepção de diferenças? Explique.",
      "back": "Sim. A escala escolhida pode exagerar visualmente pequenas diferenças. A interpretação deve considerar rótulos, unidades, base do eixo e valores absolutos, não somente o tamanho aparente das barras."
    },
    {
      "subtopicId": "INF-10-004",
      "front": "Uma tabela CSV abre com todas as informações na coluna A. Qual hipótese deve ser testada antes de alterar os registros manualmente?",
      "back": "O delimitador foi interpretado incorretamente. Deve-se verificar o separador real do arquivo, usar a opção de importação adequada e conferir se cada campo foi distribuído em coluna própria."
    },
    {
      "subtopicId": "INF-10-005",
      "front": "Uma planilha exportada em PDF perdeu a última coluna. Que configurações você avaliaria antes de distribuir novamente?",
      "back": "Avaliar a área selecionada, orientação, margens, escala, largura e visualização de impressão; uma cópia precisa conter todas as colunas necessárias e permanecer legível."
    }
  ]
});
