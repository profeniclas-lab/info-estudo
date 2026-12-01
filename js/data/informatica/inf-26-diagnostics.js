/** INFO-ESTUDO — INF-26: diagnóstico por subtópico. */
export const INF_26_DIAGNOSTICS = Object.freeze({
  "INF-26": [
    {
      "subtopicId": "INF-26-001",
      "front": "Um setor automatiza o encaminhamento de e-mails por código fixo e outro treina um classificador por exemplos. Por que ambos não são necessariamente IA?",
      "back": "O encaminhamento por regra pode ocorrer sem aprendizado de máquina. O classificador utiliza dados para identificar padrões; nos dois casos é preciso conferir finalidade, resultados e responsabilidades."
    },
    {
      "subtopicId": "INF-26-002",
      "front": "Como diferenciar o treinamento de um classificador com protocolos previamente rotulados e o agrupamento de milhares de solicitações sem categorias?",
      "back": "O classificador exemplifica aprendizado supervisionado, porque usa rótulos-alvo conhecidos. O agrupamento exemplifica não supervisionado, pois identifica estruturas em dados sem categorias anteriores."
    },
    {
      "subtopicId": "INF-26-003",
      "front": "O que torna um prompt administrativo melhor do que pedir apenas “escreva um relatório” e qual limite permanece?",
      "back": "É melhor especificar tarefa, contexto permitido, público, formato, restrições e evidências a conferir. Um prompt bem formulado ainda pode produzir erros e não autoriza inserir dados sigilosos."
    },
    {
      "subtopicId": "INF-26-004",
      "front": "Uma IA redigiu resposta convincente citando um decreto que ninguém encontra. Que riscos estão presentes e como agir?",
      "back": "Pode ser alucinação ou uso de informação desatualizada. A equipe deve verificar a referência em fonte oficial, checar datas e não encaminhar o texto até resolver a inconsistência."
    },
    {
      "subtopicId": "INF-26-005",
      "front": "Um servidor deseja colocar documentos com dados pessoais em chatbot público para acelerar atendimento. Quais cuidados são indispensáveis?",
      "back": "É preciso observar a LGPD e a política do órgão, verificar finalidade e autorização, minimizar dados, usar ambiente apropriado e exigir revisão humana; rapidez não substitui proteção e responsabilidade."
    }
  ]
});
