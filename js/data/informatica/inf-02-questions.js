/** INFO-ESTUDO — 20 questões autorais inéditas; módulo INF-02. */
export const INF_02_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-02-001-01",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-001",
    "topic": "Processadores, núcleos e execução de instruções",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em qualquer programa, dobrar a quantidade de núcleos da CPU reduz automaticamente à metade o tempo de execução, mesmo quando as tarefas são estritamente sequenciais.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Falso afirmar proporcionalidade universal: a estrutura da tarefa e os demais recursos condicionam o ganho.",
      "Correta: Um programa estritamente sequencial não consegue dividir essa parte do trabalho entre núcleos para obter aceleração proporcional."
    ],
    "explanation": "Um programa estritamente sequencial não consegue dividir essa parte do trabalho entre núcleos para obter aceleração proporcional. Uma etapa sequencial precisa terminar antes da próxima; mais núcleos não dividem automaticamente esse trecho. Mesmo com partes paralelas, sincronização e entrada/saída podem limitar o ganho obtido.",
    "concept": "O processador (CPU) executa instruções; seus núcleos podem executar fluxos de trabalho simultaneamente, mas a velocidade percebida depende de vários recursos do sistema.",
    "trap": "Marcar CERTO sem considerar que um programa estritamente sequencial não consegue dividir essa parte do trabalho entre núcleos para obter aceleração proporcional.",
    "examTip": "Em questões de hardware, compare função e condição de uso antes de concluir que uma especificação isolada garante desempenho.",
    "newExample": "Uma rotina que valida formulários um a um pode continuar limitada à sequência imposta pelo programa.",
    "challenge": "Qual característica do programa precisa ser conhecida antes de estimar o benefício de vários núcleos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-001-02",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-001",
    "topic": "Processadores, núcleos e execução de instruções",
    "type": "classica",
    "difficulty": "media",
    "stem": "Na execução de uma planilha que calcula milhares de linhas, qual componente executa as instruções e operações de controle?",
    "options": [
      "Placa de vídeo dedicada",
      "Processador (CPU)",
      "Monitor",
      "SSD"
    ],
    "answer": 1,
    "optionComments": [
      "A placa gráfica pode auxiliar tarefas especializadas, mas não substitui a CPU na execução geral do sistema.",
      "Correta: a CPU interpreta e executa instruções e coordena operações de processamento.",
      "O monitor é dispositivo de saída visual, não o executor das fórmulas.",
      "O SSD conserva dados e programas, mas não executa suas instruções como a CPU."
    ],
    "explanation": "A CPU é responsável pelo processamento de instruções dos programas, embora outros componentes participem da atividade. A CPU interpreta e executa instruções e coordena operações gerais do programa. O SSD fornece armazenamento persistente; monitor é saída visual; GPU pode acelerar tarefas compatíveis, mas não substitui a resposta pedida para o processamento geral.",
    "concept": "O processador (CPU) executa instruções; seus núcleos podem executar fluxos de trabalho simultaneamente, mas a velocidade percebida depende de vários recursos do sistema.",
    "trap": "Marcar o distrator “Placa de vídeo dedicada” sem perceber o erro: a placa gráfica pode auxiliar tarefas especializadas, mas não substitui a CPU na execução geral do sistema.",
    "examTip": "Em questões de hardware, compare função e condição de uso antes de concluir que uma especificação isolada garante desempenho.",
    "newExample": "Um editor faz uma operação de ordenação de registros que exige instruções processadas pela CPU.",
    "challenge": "O que muda se o processamento passar a esperar muito por dados armazenados?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-001-03",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-001",
    "topic": "Processadores, núcleos e execução de instruções",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere um servidor que executa tarefas administrativas: I. Vários núcleos podem trabalhar em paralelo quando há tarefas independentes. II. Frequência em GHz é medida direta e completa de desempenho entre arquiteturas distintas. III. Escalonamento pode alternar o uso de CPU entre processos. Estão corretas:",
    "options": [
      "Apenas I",
      "Apenas II e III",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 2,
    "optionComments": [
      "Incompleta: I está correta, mas III também descreve o escalonamento de processos.",
      "Incorreta: II atribui à frequência uma equivalência de desempenho que ela não garante.",
      "Correta: I descreve paralelismo condicionado e III a divisão do tempo de CPU.",
      "Incorreta: II é falsa mesmo quando I e III são verdadeiras."
    ],
    "explanation": "Núcleos favorecem paralelismo de cargas compatíveis; alternância de tarefas é feita pelo sistema operacional; GHz sozinho não mede desempenho total. I descreve paralelismo real entre tarefas independentes; III descreve o escalonamento entre processos. II é falsa porque desempenho também depende da arquitetura, trabalho por ciclo, cache e comportamento do programa.",
    "concept": "O processador (CPU) executa instruções; seus núcleos podem executar fluxos de trabalho simultaneamente, mas a velocidade percebida depende de vários recursos do sistema.",
    "trap": "Marcar o distrator “Apenas I” sem perceber o erro: i está correta, mas III também descreve o escalonamento de processos.",
    "examTip": "Em questões de hardware, compare função e condição de uso antes de concluir que uma especificação isolada garante desempenho.",
    "newExample": "Um programa de conferência usa quatro tarefas independentes enquanto o Windows alterna processos de fundo.",
    "challenge": "Por que um único núcleo ainda consegue oferecer multitarefa perceptível?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-001-04",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-001",
    "topic": "Processadores, núcleos e execução de instruções",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre CPU e desempenho, todas as afirmações são tecnicamente adequadas, EXCETO:",
    "options": [
      "A cache pode reduzir o tempo de acesso a dados frequentemente reutilizados.",
      "O sistema operacional pode escalonar processos concorrentes.",
      "A eficiência de instruções por ciclo influencia o desempenho.",
      "Qualquer CPU de maior frequência é necessariamente superior em toda carga de trabalho."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: cache aproxima dados frequentes da CPU e pode reduzir latências.",
      "Adequada: escalonamento distribui tempo de execução entre processos.",
      "Adequada: microarquitetura e trabalho por ciclo variam entre processadores.",
      "Correta para EXCETO: a frequência isolada não garante superioridade em tarefas e arquiteturas distintas."
    ],
    "explanation": "A relação entre clock e trabalho efetivo depende da microarquitetura, paralelização, cache e gargalos do restante do sistema. Comparar somente GHz ignora quantas instruções úteis são executadas por ciclo e os gargalos de memória. A melhor CPU varia conforme a carga medida, e desempenho não pode ser ordenado por uma frequência isolada.",
    "concept": "O processador (CPU) executa instruções; seus núcleos podem executar fluxos de trabalho simultaneamente, mas a velocidade percebida depende de vários recursos do sistema.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: A cache pode reduzir o tempo de acesso a dados frequentemente reutilizados.",
    "examTip": "Em questões de hardware, compare função e condição de uso antes de concluir que uma especificação isolada garante desempenho. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Um chip com frequência menor termina uma tarefa antes graças à maior eficiência da arquitetura.",
    "challenge": "Que especificações e testes deveriam acompanhar o número de GHz numa comparação séria?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-002-01",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-002",
    "topic": "Memórias RAM, ROM e cache",
    "type": "ce",
    "difficulty": "media",
    "stem": "A memória cache pode melhorar o acesso a informações reutilizadas pela CPU, mas não funciona como cópia de segurança permanente dos documentos do usuário.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A cache é temporária e otimizada para acesso rápido; backup exige cópia persistente e recuperável em condições definidas.",
      "Incorreta: Errado negar isso: cache de CPU e backup de arquivos possuem finalidades e retenções distintas."
    ],
    "explanation": "A cache é temporária e otimizada para acesso rápido; backup exige cópia persistente e recuperável em condições definidas. Cache guarda cópias temporárias de dados de acesso frequente para reduzir latência da CPU. Documento recuperável depois de falha precisa estar gravado em armazenamento persistente e coberto pela política de cópias.",
    "concept": "RAM mantém dados e programas em uso, geralmente de forma volátil; cache guarda cópias de dados de acesso frequente; ROM e memória não volátil podem manter conteúdo sem alimentação elétrica.",
    "trap": "Marcar ERRADO sem considerar que a cache é temporária e otimizada para acesso rápido; backup exige cópia persistente e recuperável em condições definidas.",
    "examTip": "Identifique primeiro se o enunciado trata de persistência, velocidade, capacidade ou função do componente.",
    "newExample": "Uma CPU mantém dados intermediários em cache enquanto o relatório é salvo separadamente no SSD.",
    "challenge": "Que risco existe se o relatório nunca for gravado fora da memória de trabalho?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-002-02",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-002",
    "topic": "Memórias RAM, ROM e cache",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: durante a edição de um ofício, os dados de trabalho são mantidos principalmente na memória ______; para conservar o arquivo após desligar, ele precisa ser gravado em armazenamento ______.",
    "options": [
      "RAM / não volátil",
      "ROM / volátil",
      "cache / necessariamente volátil",
      "registrador / somente leitura"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: RAM suporta o trabalho em uso e SSD/HDD conservam os dados sem energia.",
      "Incorreta: ROM não é área principal de edição; gravação volátil não preservaria o arquivo.",
      "Incorreta: cache não é o destino duradouro e armazenamento não deve ser necessariamente volátil.",
      "Incorreta: registrador é recurso interno da CPU; memória só de leitura não é destino típico do arquivo editável."
    ],
    "explanation": "RAM normalmente perde o conteúdo ao desligar, enquanto SSD e HDD preservam dados gravados. Dados de edição podem estar na RAM e ser perdidos se não forem salvos. Armazenamento não volátil, como SSD, conserva o arquivo após desligar, desde que a gravação tenha sido concluída com sucesso.",
    "concept": "RAM mantém dados e programas em uso, geralmente de forma volátil; cache guarda cópias de dados de acesso frequente; ROM e memória não volátil podem manter conteúdo sem alimentação elétrica.",
    "trap": "Marcar o distrator “ROM / volátil” sem perceber o erro: rOM não é área principal de edição; gravação volátil não preservaria o arquivo.",
    "examTip": "Identifique primeiro se o enunciado trata de persistência, velocidade, capacidade ou função do componente.",
    "newExample": "Uma minuta aberta no editor é gravada em um SSD antes do desligamento do computador.",
    "challenge": "Qual processo separa modificações temporárias da versão duradoura do arquivo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-002-03",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-002",
    "topic": "Memórias RAM, ROM e cache",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe Coluna I — 1. RAM; 2. cache da CPU; 3. flash do firmware — à Coluna II, respectivamente: A. guarda dados em execução; B. mantém firmware sem energia; C. acelera acessos frequentes próximos à CPU.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B",
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: RAM não é a área destinada a preservar firmware sem energia.",
      "Correta: RAM trabalha com dados ativos, cache reduz acessos lentos e flash guarda firmware.",
      "Incorreta: troca as funções de cache e memória não volátil de firmware.",
      "Incorreta: cache e RAM têm funções diferentes e flash não é a área principal de execução."
    ],
    "explanation": "Cada tecnologia de memória possui função predominante diferente: trabalho volátil, acesso rápido e armazenamento persistente do firmware. RAM serve à execução corrente, cache reduz latências de acesso e memória flash não volátil pode conservar firmware. A associação decorre da função predominante, não da proximidade física da memória à CPU.",
    "concept": "RAM mantém dados e programas em uso, geralmente de forma volátil; cache guarda cópias de dados de acesso frequente; ROM e memória não volátil podem manter conteúdo sem alimentação elétrica.",
    "trap": "Marcar o distrator “1-B, 2-C, 3-A” sem perceber o erro: rAM não é a área destinada a preservar firmware sem energia.",
    "examTip": "Identifique primeiro se o enunciado trata de persistência, velocidade, capacidade ou função do componente.",
    "newExample": "O computador retém configurações de inicialização em memória não volátil após ficar desconectado.",
    "challenge": "Por que seria incorreto usar a palavra ROM como sinônimo obrigatório de chip impossível de atualizar?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-002-04",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-002",
    "topic": "Memórias RAM, ROM e cache",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue a sequência: I. Adicionar RAM elimina obrigatoriamente todo gargalo de armazenamento. II. A cache pode reduzir acessos à RAM. III. Memória virtual pode recorrer a espaço em armazenamento secundário.",
    "options": [
      "V – V – F",
      "F – F – V",
      "F – V – V",
      "V – F – V"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: I é falsa porque gargalos podem persistir em CPU e disco; II é verdadeira.",
      "Incorreta: II é verdadeira; a cache reduz parte das consultas à memória principal.",
      "Correta: I é falsa, II e III são verdadeiras, respeitando as diferentes funções.",
      "Incorreta: I não é garantia e II não deve ser marcada falsa."
    ],
    "explanation": "Aumento de RAM não resolve toda lentidão; cache e memória virtual complementam o gerenciamento em condições diferentes. I é falsa por afirmar que qualquer gargalo desaparece; um disco lento pode continuar limitando o sistema. II é verdadeira pelo papel da cache; III é verdadeira porque paginação pode utilizar armazenamento secundário como apoio à memória virtual.",
    "concept": "RAM mantém dados e programas em uso, geralmente de forma volátil; cache guarda cópias de dados de acesso frequente; ROM e memória não volátil podem manter conteúdo sem alimentação elétrica.",
    "trap": "Marcar o distrator “V – V – F” sem perceber o erro: i é falsa porque gargalos podem persistir em CPU e disco; II é verdadeira.",
    "examTip": "Identifique primeiro se o enunciado trata de persistência, velocidade, capacidade ou função do componente.",
    "newExample": "Um computador pagina dados para o SSD quando a memória física disponível está sob pressão.",
    "challenge": "Como a paginação intensa pode afetar a resposta de um aplicativo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-003-01",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-003",
    "topic": "HDD, SSD, armazenamento interno e externo",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um SSD NVMe perde necessariamente todos os documentos ao desligar o computador, pois é classificado como memória volátil.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação confunde SSD com RAM: SSD preserva os dados gravados após desligamento normal.",
      "Correta: SSD é armazenamento não volátil; a tecnologia NVMe define comunicação, não volatilidade dos dados."
    ],
    "explanation": "SSD é armazenamento não volátil; a tecnologia NVMe define comunicação, não volatilidade dos dados. SSD mantém dados sem alimentação; NVMe descreve um protocolo de comunicação associado a determinados SSDs. Confundir protocolo com volatilidade levaria à conclusão absurda de que um documento salvo não sobreviveria ao desligamento.",
    "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
    "trap": "Marcar CERTO sem considerar que sSD é armazenamento não volátil; a tecnologia NVMe define comunicação, não volatilidade dos dados.",
    "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias.",
    "newExample": "Uma planilha salva no SSD NVMe permanece disponível na próxima inicialização.",
    "challenge": "O que pode causar perda de dados mesmo em um dispositivo não volátil?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-003-02",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-003",
    "topic": "HDD, SSD, armazenamento interno e externo",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma unidade quer reduzir a latência de abertura de muitos arquivos pequenos sem trocar o computador inteiro. Qual característica costuma favorecer um SSD em relação a um HDD mecânico?",
    "options": [
      "Ter leitura dependente de cabeça móvel",
      "Ser volátil como a RAM",
      "Não exigir movimentação mecânica de cabeça de leitura",
      "Usar necessariamente cabo HDMI"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: cabeças móveis são características de HDDs mecânicos, não vantagem do SSD.",
      "Incorreta: SSD é não volátil e conserva dados depois de desligado.",
      "Correta: ausência de mecanismo mecânico de busca pode reduzir latência e favorecer acessos aleatórios.",
      "Incorreta: HDMI é interface de áudio e vídeo, não conexão necessária de armazenamento."
    ],
    "explanation": "SSDs costumam responder mais rapidamente a acessos dispersos, embora o desempenho varie por modelo e interface. Um HDD precisa posicionar partes mecânicas para muitas leituras; o SSD acessa células eletronicamente. A vantagem é especialmente relevante em operações aleatórias, mas interface, controlador e carga também influenciam a latência.",
    "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
    "trap": "Marcar o distrator “Ter leitura dependente de cabeça móvel” sem perceber o erro: cabeças móveis são características de HDDs mecânicos, não vantagem do SSD.",
    "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias.",
    "newExample": "Um computador abre dezenas de PDFs pequenos em SSD sem aguardar posicionamento de cabeça magnética.",
    "challenge": "Por que uma taxa sequencial alta não garante o mesmo ganho em toda operação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-003-03",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-003",
    "topic": "HDD, SSD, armazenamento interno e externo",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie: I. Um HDD tradicional armazena dados em meios magnéticos com partes móveis. II. SATA e NVMe são ambos tipos de memória RAM volátil. III. Um SSD externo continua sendo armazenamento persistente. Estão corretas:",
    "options": [
      "Apenas I e III",
      "Apenas I e II",
      "Apenas II e III",
      "Apenas III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I descreve HDD, e III classifica adequadamente a persistência do SSD externo.",
      "Incorreta: II confunde interfaces/protocolos com RAM.",
      "Incorreta: II é falsa e I não deve ser descartada.",
      "Incompleta: I também é verdadeira, pois HDDs tradicionais utilizam componentes móveis de leitura."
    ],
    "explanation": "HDD e SSD diferem em tecnologia física, enquanto SATA/NVMe designam aspectos de comunicação e não a volatilidade. I descreve a gravação magnética em HDD, enquanto III trata da persistência de SSD externo. II mistura conceitos: SATA é interface e NVMe é protocolo, não variedades de RAM que perdem dados ao desligar.",
    "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
    "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI confunde interfaces/protocolos com RAM.",
    "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias.",
    "newExample": "Um servidor arquiva em HDD interno e transporta a cópia autorizada num SSD USB.",
    "challenge": "Que cuidados são necessários para preservar confidencialidade ao transportar uma unidade externa?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-003-04",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-003",
    "topic": "HDD, SSD, armazenamento interno e externo",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Um técnico compara opções de armazenamento. Todas as afirmações são corretas, EXCETO:",
    "options": [
      "A ausência de partes móveis pode favorecer a resistência de SSDs a choques mecânicos.",
      "O desempenho depende também da interface e do tipo de operação.",
      "SSDs e HDDs ainda necessitam de estratégia de backup.",
      "Um dispositivo vendido como SSD necessariamente utiliza o protocolo NVMe."
    ],
    "answer": 3,
    "optionComments": [
      "Verdadeira: menor dependência de mecanismos móveis pode reduzir riscos mecânicos específicos.",
      "Verdadeira: interface, arquivos e padrão de acesso influenciam o resultado.",
      "Verdadeira: qualquer mídia pode falhar ou ter arquivos apagados.",
      "Correta para EXCETO: há SSDs SATA, USB e outros, sem uso obrigatório de NVMe."
    ],
    "explanation": "NVMe não é requisito conceitual de um SSD; a tecnologia de memória e a interface devem ser avaliadas separadamente. Um SSD pode utilizar SATA ou NVMe; ambos podem guardar dados de modo persistente. As outras afirmações tratam de resistência, desempenho e backup, que devem ser avaliados separadamente do protocolo adotado.",
    "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: A ausência de partes móveis pode favorecer a resistência de SSDs a choques mecânicos.",
    "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Um SSD SATA guarda documentos de trabalho e pode funcionar sem protocolo NVMe.",
    "challenge": "Qual erro é cometido ao usar NVMe como sinônimo de armazenamento em estado sólido?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-004-01",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-004",
    "topic": "Periféricos de entrada, saída e dispositivos híbridos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um monitor sensível ao toque pode operar como dispositivo de entrada e de saída, pois exibe imagens e recebe comandos por toque.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A tela apresenta informação visual e seus sensores captam a interação do usuário, compondo duas funções.",
      "Incorreta: Incorreto negar a dupla função: a classificação depende do fluxo de informação em cada operação."
    ],
    "explanation": "A tela apresenta informação visual e seus sensores captam a interação do usuário, compondo duas funções. A tela é saída ao apresentar informações e entrada ao captar toques. A classificação depende da direção da informação em cada operação, não de um rótulo único para o equipamento inteiro.",
    "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
    "trap": "Marcar ERRADO sem considerar que a tela apresenta informação visual e seus sensores captam a interação do usuário, compondo duas funções.",
    "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo.",
    "newExample": "No guichê, o cidadão lê opções e toca na tela para escolher o tipo de atendimento.",
    "challenge": "Qual operação corresponde à entrada e qual corresponde à saída nessa tela?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-004-02",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-004",
    "topic": "Periféricos de entrada, saída e dispositivos híbridos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "No cadastro de protocolos, associe 1. scanner, 2. impressora simples, 3. teclado às funções A. entrada de texto, B. saída em papel, C. captura de imagem de documento.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-B, 3-A",
      "1-B, 2-C, 3-A",
      "1-C, 2-A, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: scanner não tem como função principal digitar texto.",
      "Correta: scanner captura, impressora emite papel e teclado recebe digitação.",
      "Incorreta: impressão não é captura, e scanner não imprime por si só.",
      "Incorreta: teclado não gera papel, e impressora não é o teclado."
    ],
    "explanation": "Periféricos são classificados pelo sentido do fluxo: captura, entrada textual ou saída material. Scanner digitaliza, impressora produz saída física e teclado recebe entrada textual. Uma multifuncional pode combinar etapas, mas a correspondência do exercício considera a função indicada de cada dispositivo.",
    "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
    "trap": "Marcar o distrator “1-A, 2-B, 3-C” sem perceber o erro: scanner não tem como função principal digitar texto.",
    "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo.",
    "newExample": "Um documento é digitalizado, recebe número digitado e tem comprovante impresso ao final.",
    "challenge": "Qual dispositivo pode substituir scanner e impressora quando reúne ambas as funções?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-004-03",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-004",
    "topic": "Periféricos de entrada, saída e dispositivos híbridos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Classifique V/F: I. Scanner de mesa capta documento físico como dado digital. II. Impressora simples é normalmente periférico de entrada. III. Headset com microfone reúne entrada e saída de áudio.",
    "options": [
      "V – F – V",
      "V – V – F",
      "F – V – V",
      "V – F – F"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: scanner capta, a impressora simples emite e o headset com microfone faz ambos.",
      "Incorreta: a impressora simples não é periférico de entrada.",
      "Incorreta: o scanner é periférico de entrada, não de saída.",
      "Incorreta: o microfone do headset também captura áudio."
    ],
    "explanation": "O conjunto de equipamentos pode ter múltiplas funções, enquanto cada função individual determina a classe. O microfone capta áudio, e os fones o reproduzem; por isso o headset reúne entrada e saída. A impressora simples produz saída, enquanto o scanner capta dados físicos para representação digital.",
    "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
    "trap": "Marcar o distrator “V – V – F” sem perceber o erro: a impressora simples não é periférico de entrada.",
    "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo.",
    "newExample": "Um atendente ouve orientação por fones e responde pelo microfone do mesmo dispositivo.",
    "challenge": "Seria correto classificar o headset inteiro como apenas saída? Justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-004-04",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-004",
    "topic": "Periféricos de entrada, saída e dispositivos híbridos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre um equipamento multifuncional de escritório, são possíveis operações de entrada ou saída, EXCETO:",
    "options": [
      "Digitalizar imagem de um formulário para o computador.",
      "Imprimir em papel um relatório do sistema.",
      "Copiar uma folha por impressão após leitura do original.",
      "Executar internamente o sistema operacional principal do computador no lugar da CPU."
    ],
    "answer": 3,
    "optionComments": [
      "Possível: o scanner integra a entrada de imagem ao ambiente digital.",
      "Possível: impressão é saída de informação para meio físico.",
      "Possível: a função de cópia combina aquisição e produção de papel.",
      "Correta para EXCETO: o equipamento não substitui a CPU responsável pelo sistema operacional do computador."
    ],
    "explanation": "Multifuncionais oferecem captura e impressão, mas não substituem o componente de processamento do computador hospedeiro. Uma multifuncional pode digitalizar, copiar e imprimir. O processamento principal do sistema operacional do computador permanece no computador; ter controladores próprios não transforma a impressora em substituta universal da CPU hospedeira.",
    "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Digitalizar imagem de um formulário para o computador.",
    "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Uma multifuncional de rede recebe um trabalho de impressão enviado por um notebook.",
    "challenge": "Que funções de entrada ou saída a multifuncional exerce em uma cópia local?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-005-01",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-005",
    "topic": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Qualquer notebook com porta USB-C necessariamente transmite vídeo, transfere dados na mesma velocidade e oferece a mesma potência de carregamento.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A assertiva generaliza características que dependem de implementação, versões e cabos compatíveis.",
      "Correta: Formato do conector USB-C não garante suporte uniforme a vídeo, velocidades ou entrega de energia."
    ],
    "explanation": "Formato do conector USB-C não garante suporte uniforme a vídeo, velocidades ou entrega de energia. USB-C define a forma do conector, mas capacidades de dados, modo de vídeo e fornecimento de energia variam por porta, cabo e equipamento. Uma conexão física compatível não comprova todos os recursos possíveis.",
    "concept": "A placa-mãe interliga componentes; portas e interfaces permitem comunicação e alimentação; conectores semelhantes não garantem necessariamente a mesma função.",
    "trap": "Marcar CERTO sem considerar que formato do conector USB-C não garante suporte uniforme a vídeo, velocidades ou entrega de energia.",
    "examTip": "Questões sobre portas exigem distinguir função, padrão técnico e formato físico; evite universalizações sobre versões.",
    "newExample": "Um notebook USB-C apenas para dados não alimenta obrigatoriamente o monitor por essa porta.",
    "challenge": "Quais especificações precisam ser verificadas antes de comprar uma estação USB-C?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-005-02",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-005",
    "topic": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Para conectar o notebook a uma tela externa por interface comum de áudio e vídeo, usa-se ______; para conectar a uma rede cabeada Ethernet, utiliza-se normalmente ______.",
    "options": [
      "USB-A / HDMI",
      "HDMI / porta Ethernet",
      "Ethernet / saída de fones",
      "HDMI / teclado PS/2"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: USB-A não é interface padrão específica de áudio e vídeo para monitores.",
      "Correta: HDMI transmite áudio/vídeo e Ethernet conecta a rede cabeada.",
      "Incorreta: Ethernet não é saída de vídeo para tela, e áudio não é rede.",
      "Incorreta: PS/2 foi usado para dispositivos de entrada, não para Ethernet."
    ],
    "explanation": "HDMI e Ethernet atendem propósitos diferentes; a porta física deve ser compatível com o serviço. HDMI normalmente transporta áudio e vídeo digital; Ethernet é tecnologia de rede local cabeada. Para um equipamento sem conector apropriado pode haver adaptadores, sem alterar as funções pedidas nas lacunas.",
    "concept": "A placa-mãe interliga componentes; portas e interfaces permitem comunicação e alimentação; conectores semelhantes não garantem necessariamente a mesma função.",
    "trap": "Marcar o distrator “USB-A / HDMI” sem perceber o erro: uSB-A não é interface padrão específica de áudio e vídeo para monitores.",
    "examTip": "Questões sobre portas exigem distinguir função, padrão técnico e formato físico; evite universalizações sobre versões.",
    "newExample": "Um equipamento transmite a apresentação por HDMI enquanto acessa arquivos do setor via Ethernet.",
    "challenge": "Como distinguir conector, interface de dados e serviço oferecido pelo computador?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-005-03",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-005",
    "topic": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. A placa-mãe interliga processador, memória e interfaces. II. Um conector físico USB-C garante todos os recursos possíveis do padrão. III. O cabo e a porta podem limitar a taxa real de comunicação. Estão corretas:",
    "options": [
      "Apenas II e III",
      "Apenas I e II",
      "Apenas I e III",
      "Todas"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa, pois o formato USB-C não assegura o conjunto de recursos.",
      "Incorreta: II é falsa e III foi indevidamente excluída.",
      "Correta: I descreve a integração, e III contempla limitações técnicas de porta e cabo.",
      "Incorreta: a assertiva II atribui a USB-C capacidades universais inexistentes, invalidando a combinação integral."
    ],
    "explanation": "A especificação de conexão precisa considerar o controlador, as capacidades da porta e o cabo utilizado. I é correta porque a placa-mãe integra componentes; III também é correta, pois cabo e porta podem limitar a velocidade. II falha ao presumir que o formato do conector determina todos os protocolos e potências suportados.",
    "concept": "A placa-mãe interliga componentes; portas e interfaces permitem comunicação e alimentação; conectores semelhantes não garantem necessariamente a mesma função.",
    "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iI é falsa, pois o formato USB-C não assegura o conjunto de recursos.",
    "examTip": "Questões sobre portas exigem distinguir função, padrão técnico e formato físico; evite universalizações sobre versões.",
    "newExample": "Um cabo USB-C básico permite transferência de dados, mas não atende à velocidade anunciada por outro cabo certificado.",
    "challenge": "Por que a porta e o cabo precisam ser avaliados juntos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-02-005-04",
    "moduleId": "INF-02",
    "subtopicId": "INF-02-005",
    "topic": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. placa-mãe, 2. HDMI, 3. Ethernet com A. conexão usual de rede cabeada, B. integração de componentes internos, C. transporte de áudio/vídeo digital.",
    "options": [
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: HDMI não é interface típica para rede cabeada e Ethernet não é vídeo.",
      "Correta: placa-mãe integra, HDMI transmite áudio/vídeo e Ethernet conecta redes.",
      "Incorreta: a placa-mãe não é apenas saída de vídeo e HDMI não é sua estrutura interna.",
      "Incorreta: o componente interno não é interface Ethernet por definição."
    ],
    "explanation": "Placa-mãe, HDMI e Ethernet correspondem a categorias de função distintas: integração física, vídeo e rede. A placa-mãe interliga recursos internos, HDMI conecta transmissão audiovisual e Ethernet atende comunicação em rede. Não basta reconhecer o formato do plugue: cada conexão tem finalidade técnica específica.",
    "concept": "A placa-mãe interliga componentes; portas e interfaces permitem comunicação e alimentação; conectores semelhantes não garantem necessariamente a mesma função.",
    "trap": "Marcar o distrator “1-B, 2-A, 3-C” sem perceber o erro: hDMI não é interface típica para rede cabeada e Ethernet não é vídeo.",
    "examTip": "Questões sobre portas exigem distinguir função, padrão técnico e formato físico; evite universalizações sobre versões.",
    "newExample": "Uma sala de reuniões usa HDMI na TV e Ethernet para enviar arquivos ao servidor.",
    "challenge": "Por que duas conexões visualmente distintas não podem ser tratadas como equivalentes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
