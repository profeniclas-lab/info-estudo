/** INFO-ESTUDO — diagnósticos autorais de INF-02; ainda NÃO ativados no motor. */
export const INF_02_DIAGNOSTICS = Object.freeze({
  "INF-02": [
    {
      "subtopicId": "INF-02-001",
      "front": "Duas máquinas têm processadores com quantidade diferente de núcleos. O equipamento com mais núcleos sempre terminará qualquer tarefa primeiro?",
      "back": "Não. Núcleos permitem executar tarefas e partes de programas em paralelo, mas o ganho depende de como o software foi projetado, da arquitetura, frequência, memória e outros fatores. Uma operação essencialmente sequencial pode não aproveitar todos os núcleos."
    },
    {
      "subtopicId": "INF-02-002",
      "front": "Por que um documento aberto ainda não salvo pode ser perdido após a falta de energia, mesmo em um computador com SSD?",
      "back": "A RAM mantém temporariamente dados e programas em execução e é volátil. O SSD conserva o que foi efetivamente gravado em armazenamento não volátil. ROM e firmware têm finalidade diferente; cache acelera certos acessos. O salvamento determina quando mudanças passam a persistir."
    },
    {
      "subtopicId": "INF-02-003",
      "front": "Em um computador de secretaria, qual diferença prática existe entre SSD e HD, e por que um pen drive não deve ser a única cópia de documentos importantes?",
      "back": "SSD usa memória de estado sólido; HD tradicional usa discos magnéticos e partes móveis. Ambos armazenam dados persistentemente. Um pen drive é removível e conveniente para transporte, mas está sujeito a falha, perda ou infecção; documentos importantes precisam de cópias verificadas em locais distintos."
    },
    {
      "subtopicId": "INF-02-004",
      "front": "Um equipamento multifuncional digitaliza um documento e imprime uma cópia. Ele deve ser classificado apenas como periférico de entrada ou saída?",
      "back": "É um dispositivo com funções de entrada e saída: o scanner captura informação para o computador; a impressora materializa a informação em papel. A classificação deve observar a função usada, não atribuir ao equipamento uma única categoria fixa."
    },
    {
      "subtopicId": "INF-02-005",
      "front": "Um monitor é conectado ao HDMI e um teclado ao USB. Isso implica que qualquer porta USB poderá transmitir vídeo como um HDMI?",
      "back": "Não. HDMI foi desenvolvido para transmitir áudio/vídeo digital. USB é uma família de interfaces para dados e energia, e alguns conectores USB-C suportam modos de vídeo quando dispositivo, cabo e porta são compatíveis. O formato da porta, sozinho, não garante todas as funções."
    }
  ]
});
