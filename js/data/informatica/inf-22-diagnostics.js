/** INFO-ESTUDO — INF-22 a INF-25, conteúdo pedagógico autoral para concursos administrativos. */
export const INF_22_DIAGNOSTICS = Object.freeze({
  "INF-22": [
    {
      "subtopicId": "INF-22-001",
      "front": "Uma secretaria renomeou a aba “Fevereiro” e concluiu que o arquivo Excel também mudou de nome. Qual é o erro conceitual?",
      "back": "O nome da aba identifica uma planilha dentro da pasta de trabalho; o nome do arquivo identifica o documento armazenado. Alterar uma aba não renomeia necessariamente o arquivo .xlsx."
    },
    {
      "subtopicId": "INF-22-002",
      "front": "Um servidor copiou uma fórmula, mas o preço fixo passou a apontar para a linha seguinte. Qual comportamento explica o problema?",
      "back": "A referência relativa foi ajustada ao deslocamento da fórmula. Para usar uma célula fixa em várias linhas, é preciso construir a referência apropriada, geralmente com cifrões."
    },
    {
      "subtopicId": "INF-22-003",
      "front": "Uma instituição armazenou um código “0031” como número 31 e depois quis recuperar os zeros iniciais. O que foi confundido?",
      "back": "Foi confundido identificador com quantidade. Zeros iniciais podem ser significativos para códigos, mas não para o número 31; convém armazenar o código como texto ou usar apresentação apropriada."
    },
    {
      "subtopicId": "INF-22-004",
      "front": "Após ordenar apenas a coluna “Nome”, os números de protocolo deixam de corresponder às pessoas. Qual foi o problema?",
      "back": "A classificação não manteve os campos do mesmo registro juntos. A área tabular deve ser ordenada como conjunto, preservando a integridade das linhas."
    },
    {
      "subtopicId": "INF-22-005",
      "front": "Uma equipe exportou a listagem em PDF e apagou o XLSX porque “é o mesmo arquivo”. Qual distinção foi ignorada?",
      "back": "PDF atende à distribuição com layout previsto; XLSX mantém estrutura tabular e fórmulas para edição. Exportar não torna esses formatos equivalentes."
    }
  ]
});
