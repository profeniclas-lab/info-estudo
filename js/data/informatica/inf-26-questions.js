/** INFO-ESTUDO — INF-26: 20 questões autorais inéditas (5x4, 10 médias e 10 difíceis). */
export const INF_26_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-26-001-01",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-001",
    "topic": "Fundamentos de IA e aplicações administrativas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um setor apenas encaminha automaticamente todo protocolo com código 07 à mesma unidade. Por utilizar um algoritmo fixo, esse fluxo é obrigatoriamente um sistema de aprendizado de máquina. Julgue CERTO ou ERRADO.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A presença de um algoritmo determinístico não evidencia treinamento de modelo nem inferência a partir de dados. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: A afirmação erra ao confundir procedimento automatizado por regras fixas com aprendizado de máquina. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: A afirmação erra ao confundir procedimento automatizado por regras fixas com aprendizado de máquina. Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana.",
    "trap": "Atenção à pegadinha: A presença de um algoritmo determinístico não evidencia treinamento de modelo nem inferência a partir de dados. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Não confunda executar uma regra fixa com treinamento de modelo; o enunciado deve informar o método e a finalidade.",
    "newExample": "Uma prefeitura usa um filtro rígido de CEP para separar expedientes, sem treinar ou atualizar qualquer modelo estatístico.",
    "challenge": "Se o encaminhamento passasse a reconhecer assuntos de mensagens novas após treinamento com exemplos, o que mudaria no método?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-001-02",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-001",
    "topic": "Fundamentos de IA e aplicações administrativas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma equipe quer classificar pedidos por assunto a partir de exemplos históricos, sem escrever uma lista exaustiva de palavras-chave. Qual descrição melhor caracteriza a solução pretendida?",
    "options": [
      "Um procedimento que sorteia a categoria e descarta o conteúdo do pedido.",
      "Um arquivo estático com categorias digitadas uma vez e sem análise de novos textos.",
      "Um modelo treinado com exemplos que estima categorias para entradas ainda não analisadas.",
      "Uma regra que envia todos os pedidos ao mesmo setor, independentemente do texto."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Sorteio ignora o assunto e não aprende padrões para produzir classificação útil. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Lista estática não representa, por si, inferência de padrões em textos novos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Modelo treinado reconhece relações nos exemplos e pode sugerir classe para novos registros. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Encaminhamento único não implementa classificação por assunto de cada pedido. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Modelo treinado reconhece relações nos exemplos e pode sugerir classe para novos registros. Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana.",
    "trap": "Atenção à pegadinha: Sorteio ignora o assunto e não aprende padrões para produzir classificação útil. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Não confunda executar uma regra fixa com treinamento de modelo; o enunciado deve informar o método e a finalidade.",
    "newExample": "O sistema aprende a distinguir reclamações de iluminação e de limpeza em registros anteriores, antes de receber demandas inéditas.",
    "challenge": "Que tipo de verificação a secretaria deve realizar quando o modelo classifica um pedido fora das categorias habituais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-001-03",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-001",
    "topic": "Fundamentos de IA e aplicações administrativas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Em uma rotina de triagem administrativa, avalie as afirmativas: I. Sistemas de IA podem auxiliar a classificar documentos por tema. II. Todo software que executa instruções automaticamente aprende com os próprios erros. III. Uma classificação gerada por IA pode exigir conferência antes da decisão formal. É correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "I e III, apenas.",
      "II e III, apenas.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é falsa porque rotinas automáticas podem seguir regras imutáveis sem aprendizado. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: I descreve uso plausível de IA e III preserva a validação e responsabilidade institucional. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: II continua incorreta mesmo quando III reconhece corretamente a necessidade de conferência. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Incluir II generaliza incorretamente que toda automação melhora ou aprende sozinha. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: I descreve uso plausível de IA e III preserva a validação e responsabilidade institucional. Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana.",
    "trap": "Atenção à pegadinha: II é falsa porque rotinas automáticas podem seguir regras imutáveis sem aprendizado. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Não confunda executar uma regra fixa com treinamento de modelo; o enunciado deve informar o método e a finalidade.",
    "newExample": "Um sistema sugere a unidade responsável pela demanda; um servidor verifica casos ambíguos antes de formalizar o encaminhamento.",
    "challenge": "Por que a classificação sugerida por modelo não equivale automaticamente a uma decisão administrativa definitiva?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-001-04",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-001",
    "topic": "Fundamentos de IA e aplicações administrativas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Todas as características a seguir são compatíveis com uma utilização responsável de IA em atividades administrativas, EXCETO:",
    "options": [
      "Avaliar possíveis erros antes de usar a sugestão em documento oficial.",
      "Reconhecer que resultados variam com a qualidade dos dados de treinamento.",
      "Documentar quem revisou uma recomendação automatizada em procedimento sensível.",
      "Considerar que o uso de IA garante acerto integral e dispensa controle humano."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: É boa prática conferir a saída antes de incorporá-la a ato ou expediente oficial. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: A representatividade e precisão dos dados podem afetar resultados do modelo. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: O registro de revisão contribui para rastreabilidade e responsabilização no órgão. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: IA pode cometer erros; não há garantia geral de precisão total nem dispensa de supervisão. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: IA pode cometer erros; não há garantia geral de precisão total nem dispensa de supervisão. Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Automação determinística e modelos de IA diferem pelo modo como chegam ao resultado; reconhecer padrões não prova consciência nem substitui checagem humana.",
    "trap": "Atenção à pegadinha: É boa prática conferir a saída antes de incorporá-la a ato ou expediente oficial. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Não confunda executar uma regra fixa com treinamento de modelo; o enunciado deve informar o método e a finalidade.",
    "newExample": "A chefia recebe relatório parcialmente elaborado por IA, compara números com as planilhas originais e registra os ajustes realizados.",
    "challenge": "Que consequência prática pode surgir quando um órgão considera infalível um sistema de classificação automatizada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-002-01",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-002",
    "topic": "Aprendizado de máquina, redes neurais e deep learning",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um modelo treinado com centenas de processos previamente identificados como públicos ou restritos é um exemplo de aprendizado supervisionado, pois utiliza rótulos-alvo associados aos exemplos. Julgue CERTO ou ERRADO.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A existência de classes identificadas nos exemplos caracteriza o treinamento supervisionado de classificação. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Negar a modalidade ignoraria que as classes conhecidas orientam o ajuste do modelo. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: A existência de classes identificadas nos exemplos caracteriza o treinamento supervisionado de classificação. Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas.",
    "trap": "Atenção à pegadinha: Negar a modalidade ignoraria que as classes conhecidas orientam o ajuste do modelo. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Procure pistas: rótulo prévio, agrupamento sem classes, recompensa ou camadas de rede neural; não generalize sobre qualidade do modelo.",
    "newExample": "Uma universidade possui documentos já classificados para treinar um modelo que sugere a mesma categoria em novos processos.",
    "challenge": "Se os documentos não possuíssem nenhuma classe anterior e a meta fosse descobrir grupos, qual modalidade seria mais adequada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-002-02",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-002",
    "topic": "Aprendizado de máquina, redes neurais e deep learning",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma secretaria possui milhares de manifestações sem categorias prévias e quer identificar grupos semelhantes para orientar estudos, sem estabelecer rótulos de treinamento. Qual técnica é mais compatível?",
    "options": [
      "Regressão supervisionada com variável numérica conhecida.",
      "Aprendizado não supervisionado com clusterização.",
      "Aprendizado supervisionado com classes previamente rotuladas.",
      "Classificação manual aleatória de cada mensagem, sem análise estatística."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Regressão supervisionada pressupõe alvo conhecido e busca prever valor numérico. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Clusterização procura estrutura de grupos em registros sem rótulos de classe prévios. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: O cenário informa expressamente que não há rótulos anteriores para treinar classificador. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: A escolha aleatória não encontra automaticamente semelhanças entre os conteúdos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Clusterização procura estrutura de grupos em registros sem rótulos de classe prévios. Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas.",
    "trap": "Atenção à pegadinha: Regressão supervisionada pressupõe alvo conhecido e busca prever valor numérico. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Procure pistas: rótulo prévio, agrupamento sem classes, recompensa ou camadas de rede neural; não generalize sobre qualidade do modelo.",
    "newExample": "Mensagens sobre transporte e coleta de lixo são agrupadas por similaridade sem categorias pré-definidas no banco original.",
    "challenge": "Por que os agrupamentos descobertos devem ser interpretados pela equipe antes de se tornarem categorias oficiais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-002-03",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-002",
    "topic": "Aprendizado de máquina, redes neurais e deep learning",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Sobre métodos de aprendizado, julgue os itens como V ou F: I. Em classificação supervisionada, podem existir rótulos conhecidos para treinamento. II. Clusterização pode identificar grupos sem rótulos prévios. III. Aprendizado por reforço envolve retorno de recompensas por ações. IV. Deep learning é sempre isento de vieses. Assinale a sequência correta:",
    "options": [
      "V – V – F – F.",
      "F – V – V – F.",
      "V – V – V – F.",
      "V – F – V – V."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O item III deveria ser V, pois recompensas podem orientar o agente por reforço. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: O item I deveria ser V, porque exemplos rotulados são típicos da supervisão. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Os três primeiros itens descrevem técnicas corretamente; o quarto erra ao afirmar ausência universal de vieses. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: O item II é verdadeiro e o IV é falso: modelos profundos podem reproduzir vieses. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Os três primeiros itens descrevem técnicas corretamente; o quarto erra ao afirmar ausência universal de vieses. Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas.",
    "trap": "Atenção à pegadinha: O item III deveria ser V, pois recompensas podem orientar o agente por reforço. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Procure pistas: rótulo prévio, agrupamento sem classes, recompensa ou camadas de rede neural; não generalize sobre qualidade do modelo.",
    "newExample": "Em uma prova, a banca combina classificação, agrupamento, agente que aprende por recompensa e riscos de redes profundas.",
    "challenge": "O que torna incorreta a promessa de que um modelo profundo é automaticamente neutro?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-002-04",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-002",
    "topic": "Aprendizado de máquina, redes neurais e deep learning",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os conceitos (Coluna I) às descrições (Coluna II). Coluna I: 1. Classificação supervisionada; 2. Clusterização; 3. Aprendizado por reforço; 4. Deep learning. Coluna II: A. Agrupa registros sem rótulos anteriores; B. Usa redes com múltiplas camadas; C. Aprende com exemplos rotulados para indicar classes; D. Ajusta ações conforme recompensas. Assinale a correspondência correta:",
    "options": [
      "1–A; 2–C; 3–B; 4–D.",
      "1–C; 2–B; 3–D; 4–A.",
      "1–D; 2–A; 3–C; 4–B.",
      "1–C; 2–A; 3–D; 4–B."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Classificação não corresponde a agrupamento sem rótulos; associação 1–A está incorreta. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Clusterização busca grupos e não é definida por redes profundas; 2–B está incorreta. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Recompensa define reforço, não classificação; 1–D e 3–C estão invertidos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: As quatro descrições associam corretamente classificação, agrupamento, reforço e redes profundas. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: As quatro descrições associam corretamente classificação, agrupamento, reforço e redes profundas. Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Supervisionado aprende com rótulos; não supervisionado descobre estruturas sem rótulos; reforço usa retorno de ações; redes profundas têm múltiplas camadas.",
    "trap": "Atenção à pegadinha: Classificação não corresponde a agrupamento sem rótulos; associação 1–A está incorreta. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Procure pistas: rótulo prévio, agrupamento sem classes, recompensa ou camadas de rede neural; não generalize sobre qualidade do modelo.",
    "newExample": "Um edital pede identificar método para rótulos de documentos, método para grupos sem rótulo, treino por retorno e arquitetura profunda.",
    "challenge": "Como distinguir a técnica de aprendizado por reforço do simples ato de um servidor revisar uma previsão?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-003-01",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-003",
    "topic": "IA generativa, modelos de linguagem e prompts",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma resposta produzida por um modelo de linguagem deve ser considerada oficialmente verdadeira sempre que contiver citações e for escrita com linguagem formal. Julgue CERTO ou ERRADO.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Citações geradas podem estar erradas ou não existir; o tom formal não autentica fontes. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Formalidade e referências aparentes não substituem conferência documental independente. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Formalidade e referências aparentes não substituem conferência documental independente. IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso.",
    "trap": "Atenção à pegadinha: Citações geradas podem estar erradas ou não existir; o tom formal não autentica fontes. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Prompt claro organiza a tarefa, mas não funciona como documento oficial nem como autorização de inserir dados sigilosos.",
    "newExample": "Um assistente redige minuta e cita uma portaria inexistente; a servidora procura o documento no portal oficial antes de assinar.",
    "challenge": "Quais dados de uma referência normativa devem ser verificados em fonte primária antes de usá-la num ofício?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-003-02",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-003",
    "topic": "IA generativa, modelos de linguagem e prompts",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Para solicitar um resumo institucional por IA com menor ambiguidade, o prompt deve indicar a ______ solicitada, o ______ autorizado e o ______ de apresentação esperado. Assinale a sequência que preenche corretamente as lacunas:",
    "options": [
      "senha pessoal; arquivo sigiloso; improviso",
      "tarefa; contexto; formato",
      "marca do computador; navegador; preço",
      "nome de usuário; acesso irrestrito; palpite"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Senhas e arquivos sigilosos não são requisitos aceitáveis de um prompt comum. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Tarefa, contexto permitido e formato ajudam a delimitar pedido e avaliação da resposta. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Dados técnicos irrelevantes ao pedido não definem por si o objetivo do resumo. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Credenciais e acesso irrestrito não substituem uma instrução clara e segura. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Tarefa, contexto permitido e formato ajudam a delimitar pedido e avaliação da resposta. IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso.",
    "trap": "Atenção à pegadinha: Senhas e arquivos sigilosos não são requisitos aceitáveis de um prompt comum. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Prompt claro organiza a tarefa, mas não funciona como documento oficial nem como autorização de inserir dados sigilosos.",
    "newExample": "A orientação pede resumo em cinco pontos de texto público fornecido, para cidadãos, sem acrescentar normas não mencionadas.",
    "challenge": "Por que acrescentar contexto permitido e formato ao prompt não elimina a necessidade de checar a versão final?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-003-03",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-003",
    "topic": "IA generativa, modelos de linguagem e prompts",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma servidora deseja usar IA generativa para preparar um comunicado baseado em orientações já públicas. Qual prompt reduz ambiguidades sem prometer resultados infalíveis?",
    "options": [
      "“Escreva qualquer coisa sobre atendimento e invente as normas que faltarem.”",
      "“Aja como autoridade do órgão e decida sozinho se haverá penalidade.”",
      "“Copie os dados pessoais completos dos servidores e envie a serviço aberto.”",
      "“Resuma estas orientações públicas em linguagem clara, indique dúvidas e não acrescente normas não verificadas.”"
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Pedido vago e autorização para inventar referências aumenta risco de conteúdo falso. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: A ferramenta não recebe competência legal para decidir penalidades administrativas. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Transferir dados pessoais a ferramenta pública sem autorização viola cuidados de segurança. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: O pedido delimita fonte, público e restrição; a servidora ainda deve conferir os fatos. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: O pedido delimita fonte, público e restrição; a servidora ainda deve conferir os fatos. IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso.",
    "trap": "Atenção à pegadinha: Pedido vago e autorização para inventar referências aumenta risco de conteúdo falso. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Prompt claro organiza a tarefa, mas não funciona como documento oficial nem como autorização de inserir dados sigilosos.",
    "newExample": "Uma coordenação solicita minuta de aviso sobre horário de atendimento com base em comunicado público e faz revisão humana.",
    "challenge": "Quais verificações devem ocorrer antes de publicar uma minuta gerada para um serviço público?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-003-04",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-003",
    "topic": "IA generativa, modelos de linguagem e prompts",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre ferramentas de IA generativa, analise: I. Um LLM pode produzir respostas textuais sem garantir factualidade. II. RAG pode fornecer trechos recuperados de documentos, mas depende da qualidade das fontes. III. Um prompt claro autoriza automaticamente o envio de dados sigilosos a qualquer serviço externo. Está correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "I e III, apenas.",
      "II e III, apenas.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I e II descrevem limites e função da recuperação; III erra ao presumir autorização inexistente. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: III não é verdadeira porque autorização e segurança não decorrem da clareza do prompt. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: III continua falsa mesmo quando a recuperação de documentos é corretamente descrita. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Incluir III equivale a dispensar regras de acesso e de confidencialidade institucional. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: I e II descrevem limites e função da recuperação; III erra ao presumir autorização inexistente. IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "IA generativa produz conteúdos a partir de contexto e instruções, mas prompts detalhados e modelos de linguagem não asseguram correção factual nem autorização de acesso.",
    "trap": "Atenção à pegadinha: III não é verdadeira porque autorização e segurança não decorrem da clareza do prompt. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Prompt claro organiza a tarefa, mas não funciona como documento oficial nem como autorização de inserir dados sigilosos.",
    "newExample": "Um chatbot ligado a acervo institucional busca trechos autorizados, mas exige conferência de data e acesso antes de responder.",
    "challenge": "Por que a recuperação de documentos não garante que o trecho encontrado seja o mais recente ou aplicável ao caso?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-004-01",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-004",
    "topic": "Confiabilidade, vieses, alucinações e desinformação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um áudio sintético que imita a voz de uma autoridade pode constituir deepfake e deve ser checado por fonte oficial antes de ser tratado como comunicação autêntica. Julgue CERTO ou ERRADO.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A falsificação de mídia pode simular voz e exige confirmação por canal independente. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Deepfakes não se limitam a imagens fixas; áudios também podem ser sintéticos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: A falsificação de mídia pode simular voz e exige confirmação por canal independente. Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente.",
    "trap": "Atenção à pegadinha: Deepfakes não se limitam a imagens fixas; áudios também podem ser sintéticos. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Checagem independente é indispensável, mesmo quando a saída tem citações ou aparência convincente.",
    "newExample": "Um grupo recebe voz supostamente da chefia anunciando nova regra; antes de cumprir, consulta os canais oficiais do setor.",
    "challenge": "Que evidências adicionais seriam úteis para verificar a origem e a data de um comunicado audiovisual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-004-02",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-004",
    "topic": "Confiabilidade, vieses, alucinações e desinformação",
    "type": "exceto",
    "difficulty": "media",
    "stem": "Considere cuidados ao utilizar uma resposta de IA numa rotina administrativa. São condutas recomendadas, EXCETO:",
    "options": [
      "Conferir se a norma citada existe e está vigente.",
      "Comparar números com a base de dados original autorizada.",
      "Compartilhar imediatamente, sem conferência, porque a resposta soa convincente.",
      "Documentar correções relevantes antes de concluir o expediente."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Conferir fonte e vigência evita usar norma inexistente ou desatualizada. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Validar números reduz o risco de erro em relatório ou prestação de contas. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: A confiança textual não comprova veracidade e pode mascarar uma alucinação. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Registrar correções favorece rastreabilidade e responsabilidade pela versão final. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: A confiança textual não comprova veracidade e pode mascarar uma alucinação. Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente.",
    "trap": "Atenção à pegadinha: Conferir fonte e vigência evita usar norma inexistente ou desatualizada. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Checagem independente é indispensável, mesmo quando a saída tem citações ou aparência convincente.",
    "newExample": "Uma minuta da IA informa 1.400 atendimentos; a planilha oficial registra 1.040 e a equipe corrige o dado.",
    "challenge": "Qual é o problema de usar a segurança aparente da linguagem como prova de que os fatos são corretos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-004-03",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-004",
    "topic": "Confiabilidade, vieses, alucinações e desinformação",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Examine as proposições sobre riscos: I. Dados de treinamento pouco representativos podem gerar vieses. II. Um sistema pode apresentar referências falsas como se fossem verdadeiras. III. Uma citação com endereço eletrônico elimina a necessidade de verificar a fonte. Assinale a sequência V/F correta:",
    "options": [
      "V – F – F.",
      "V – V – F.",
      "F – V – V.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O item II é verdadeiro: modelos podem inventar citações, ainda que plausíveis. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: I e II são verdadeiros; III é falso porque links e citações precisam de validação. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: O item I é verdadeiro e o III é falso; o arranjo proposto inverte ambos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: III está incorreto: um endereço fornecido pelo modelo pode falhar ou apontar fonte inadequada. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: I e II são verdadeiros; III é falso porque links e citações precisam de validação. Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente.",
    "trap": "Atenção à pegadinha: O item II é verdadeiro: modelos podem inventar citações, ainda que plausíveis. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Checagem independente é indispensável, mesmo quando a saída tem citações ou aparência convincente.",
    "newExample": "Uma ferramenta atribui a uma notícia um link que não contém o texto citado; o servidor confronta o conteúdo em fonte primária.",
    "challenge": "Por que apresentar um link não transforma automaticamente uma resposta em fonte documental confiável?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-004-04",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-004",
    "topic": "Confiabilidade, vieses, alucinações e desinformação",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os riscos de IA (Coluna I) às descrições (Coluna II). Coluna I: 1. Alucinação; 2. Viés algorítmico; 3. Deepfake; 4. Desatualização. Coluna II: A. Resultado sistematicamente distorcido por dados ou critérios; B. Informação baseada em cenário ou regra antiga; C. Norma ou fato inventado com aparência de certeza; D. Mídia sintética que simula pessoa ou voz. Assinale a alternativa correta:",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–B; 2–A; 3–D; 4–C."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada risco corresponde ao mecanismo descrito: invenção, distorção, mídia simulada e informação antiga. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Viés não é sinônimo de inventar fato isolado; 1–A e 2–C estão trocados. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Viés não é uma mídia sintética; 2–D e 3–A confundem categorias diferentes. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Alucinação não se define por informação apenas antiga; 1–B e 4–C estão invertidos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Cada risco corresponde ao mecanismo descrito: invenção, distorção, mídia simulada e informação antiga. Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Alucinações, vieses, deepfakes e desatualização são riscos distintos; respostas plausíveis precisam de confirmação por fonte independente.",
    "trap": "Atenção à pegadinha: Viés não é sinônimo de inventar fato isolado; 1–A e 2–C estão trocados. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "Checagem independente é indispensável, mesmo quando a saída tem citações ou aparência convincente.",
    "newExample": "Um setor identifica decisão inventada, triagem injusta, áudio falso e norma revogada em quatro resultados distintos.",
    "challenge": "Que procedimento específico é adequado para cada um dos quatro riscos ao revisar uma resposta institucional?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-005-01",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-005",
    "topic": "Ética, privacidade e uso responsável no serviço público",
    "type": "ce",
    "difficulty": "media",
    "stem": "A obtenção de um resumo administrativo por IA dispensa verificação de finalidade e proteção de dados pessoais, desde que a ferramenta seja popular e gratuita. Julgue CERTO ou ERRADO.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Popularidade e gratuidade não dispensam LGPD, autorização e análise dos dados envolvidos. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: A finalidade institucional e o tratamento de dados exigem cuidados independentemente da marca. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: A finalidade institucional e o tratamento de dados exigem cuidados independentemente da marca. Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais.",
    "trap": "Atenção à pegadinha: Popularidade e gratuidade não dispensam LGPD, autorização e análise dos dados envolvidos. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "LGPD e políticas do órgão são aplicáveis conforme o tratamento: rapidez não elimina necessidade de finalidade nem de revisão.",
    "newExample": "Uma repartição consulta a política institucional antes de usar uma ferramenta externa com documentos que possuem dados de cidadãos.",
    "challenge": "Por que a disponibilidade pública de um chatbot não equivale a permissão para inserir dados pessoais nele?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-005-02",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-005",
    "topic": "Ética, privacidade e uso responsável no serviço público",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma equipe precisa preparar síntese de documentos com dados pessoais para uma reunião administrativa. Qual procedimento é mais adequado?",
    "options": [
      "Colar documentos integrais em qualquer chatbot público, dispensando revisão porque a tarefa é interna.",
      "Publicar todas as informações pessoais em rede aberta para obter revisão colaborativa.",
      "Utilizar ambiente institucional autorizado, limitar os dados ao necessário e conferir a síntese com os documentos originais.",
      "Considerar que remover apenas o nome sempre impossibilita identificar os titulares dos dados."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O uso interno não autoriza automaticamente transferência de dados a serviço externo sem controle. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Publicação aberta amplia exposição e ignora necessidade e confidencialidade da informação. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: Uso autorizado, minimização e conferência atendem aos controles essenciais do cenário. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Outras características podem reidentificar pessoas mesmo quando nomes são retirados. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Uso autorizado, minimização e conferência atendem aos controles essenciais do cenário. Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais.",
    "trap": "Atenção à pegadinha: O uso interno não autoriza automaticamente transferência de dados a serviço externo sem controle. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "LGPD e políticas do órgão são aplicáveis conforme o tratamento: rapidez não elimina necessidade de finalidade nem de revisão.",
    "newExample": "Um setor acessa ambiente aprovado, resume apenas informações necessárias e mantém a revisão final sob responsabilidade de servidor.",
    "challenge": "Em que condições retirar os nomes de uma base pode ser insuficiente para proteger a identidade dos titulares?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-005-03",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-005",
    "topic": "Ética, privacidade e uso responsável no serviço público",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre uso institucional de IA, analise: I. A finalidade e a necessidade devem orientar quais dados podem ser tratados. II. Uma decisão relevante pode exigir supervisão e responsabilização humana. III. A existência de IA elimina a necessidade de observar políticas de acesso do órgão. É correto o que se afirma em:",
    "options": [
      "I, II e III.",
      "II e III, apenas.",
      "I e III, apenas.",
      "I e II, apenas."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: III está errada porque a introdução de IA não elimina regras institucionais. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: III permanece incorreta ainda que II reconheça supervisão humana necessária. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: III continua incorreta e II foi indevidamente excluída do conjunto correto. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Correta: I e II contemplam finalidade, necessidade e supervisão; III contraria regras de acesso. Esta é a leitura tecnicamente apropriada do enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: I e II contemplam finalidade, necessidade e supervisão; III contraria regras de acesso. Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais.",
    "trap": "Atenção à pegadinha: III está errada porque a introdução de IA não elimina regras institucionais. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "LGPD e políticas do órgão são aplicáveis conforme o tratamento: rapidez não elimina necessidade de finalidade nem de revisão.",
    "newExample": "Antes de gerar síntese de reclamações, o órgão define campos permitidos e mantém conferência por servidor designado.",
    "challenge": "Quem deve responder por uma recomendação automatizada incorporada a um procedimento administrativo formal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-26-005-04",
    "moduleId": "INF-26",
    "subtopicId": "INF-26-005",
    "topic": "Ética, privacidade e uso responsável no serviço público",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "No uso de IA com processos administrativos, deve-se observar a ______ do tratamento, utilizar somente os dados ______ e manter ______ da saída pela equipe responsável. Assinale a sequência correta:",
    "options": [
      "finalidade; necessários; revisão humana",
      "curiosidade; disponíveis; publicação automática",
      "popularidade; desconhecidos; confiança cega",
      "facilidade; sigilosos; dispensa de controle"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Finalidade, minimização e conferência representam critérios concretos de uso responsável. Esta é a leitura tecnicamente apropriada do enunciado.",
      "Incorreta: Curiosidade e divulgação automática não substituem uma finalidade institucional legítima. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Popularidade de uma ferramenta e confiança cega não asseguram proteção nem precisão. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado.",
      "Incorreta: Facilidade de uso não autoriza inserir dados sigilosos nem dispensar controles. Essa interpretação não satisfaz integralmente o critério solicitado no enunciado."
    ],
    "explanation": "A resposta indicada decorre da distinção técnica principal: Finalidade, minimização e conferência representam critérios concretos de uso responsável. Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais. Em provas administrativas de nível médio, o contexto do serviço público é essencial para distinguir finalidades, métodos e limitações sem pressupor automatização infalível.",
    "concept": "Finalidade, necessidade, segurança, transparência e supervisão humana são critérios essenciais no emprego institucional de IA com dados pessoais.",
    "trap": "Atenção à pegadinha: Curiosidade e divulgação automática não substituem uma finalidade institucional legítima. Não conclua pelo nome da ferramenta ou por uma única palavra fora do contexto.",
    "examTip": "LGPD e políticas do órgão são aplicáveis conforme o tratamento: rapidez não elimina necessidade de finalidade nem de revisão.",
    "newExample": "Em um gabinete, o resumo usa apenas indicadores sem identificação pessoal, com checagem de dados antes da publicação autorizada.",
    "challenge": "Quais riscos surgem quando uma ferramenta usa dados além do necessário e a saída é publicada sem revisão?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
