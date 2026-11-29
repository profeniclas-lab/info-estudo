/** INFO-ESTUDO — INF-19, material pedagógico autoral e defensivo. */
export const INF_19_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-19-001-01",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-001",
    "topic": "Malware, vírus, worm, trojan e ransomware",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Um programa que aparenta ser legítimo, mas contém comportamento malicioso, pode ser descrito como trojan mesmo sem propagação autônoma demonstrada.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Na recepção, uma mensagem inesperada motiva consulta ao setor de suporte. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação.",
    "challenge": "No tema malware, vírus, worm, trojan e ransomware, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-001-02",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-001",
    "topic": "Malware, vírus, worm, trojan e ransomware",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe a categoria ao traço mais característico: Coluna I: 1. Vírus; 2. Worm; 3. Trojan; 4. Ransomware. Coluna II: A. Propagação autônoma possível em ambientes conectados; B. Impacto sobre disponibilidade de dados associado a extorsão; C. Replicação tradicional ligada a arquivo ou programa hospedeiro; D. Aparência de aplicativo legítimo com ação nociva. Escolha a associação correta.",
    "options": [
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–A; 3–D; 4–B."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Vírus corresponde a Replicação tradicional ligada a arquivo ou programa hospedeiro, não à definição designada pela letra A. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Worm corresponde a Propagação autônoma possível em ambientes conectados, não à definição designada pela letra D. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Trojan corresponde a Aparência de aplicativo legítimo com ação nociva, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A classificação correta depende do comportamento indicado e não de tratar todas as ameaças como vírus. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "A classificação correta depende do comportamento indicado e não de tratar todas as ameaças como vírus. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Vírus corresponde a Replicação tradicional ligada a arquivo ou programa hospedeiro, não à definição designada pela letra A. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "No campus, a equipe documenta um comportamento suspeito de conta. Para comparar o problema, o setor emprega a seguinte regra técnica: A classificação correta depende do comportamento indicado e não de tratar todas as ameaças como vírus.",
    "challenge": "No tema malware, vírus, worm, trojan e ransomware, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “1–A; 2–C; 3–D; 4–B” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-001-03",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-001",
    "topic": "Malware, vírus, worm, trojan e ransomware",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere categorias de software malicioso: I. Malware é expressão ampla para diferentes programas nocivos. II. Worm depende obrigatoriamente de o usuário editar um arquivo de texto para replicar-se. III. Trojan pode aparentar legitimidade para induzir sua execução. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "V – V – V.",
      "V – F – V.",
      "F – F – V."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar III é V, pois O disfarce é central ao conceito de cavalo de Troia. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A propagação automática é característica atribuída a worms, sem essa condição universal. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Vírus, worm e trojan não são sinônimos; a descrição técnica determina a classificação. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A categoria inclui várias famílias com modos de ação diversos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Sequência V – F – V. Vírus, worm e trojan não são sinônimos; a descrição técnica determina a classificação. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois O disfarce é central ao conceito de cavalo de Troia. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Na biblioteca, uma instalação não autorizada é interrompida. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. Vírus, worm e trojan não são sinônimos; a descrição técnica determina a classificação.",
    "challenge": "No tema malware, vírus, worm, trojan e ransomware, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “V – F – F” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-001-04",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-001",
    "topic": "Malware, vírus, worm, trojan e ransomware",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Em uma situação de organização do trabalho administrativo: São afirmações adequadas sobre ameaças digitais, EXCETO:",
    "options": [
      "Ransomware pode afetar o acesso a arquivos e a continuidade de serviços.",
      "Worm pode apresentar propagação automática.",
      "Trojan costuma ser reconhecido pelo disfarce de software aparentemente útil.",
      "Todo malware é obrigatoriamente vírus que precisa de arquivo hospedeiro."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Essa família é associada à indisponibilização e extorsão. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A propagação autônoma diferencia-o de certos vírus tradicionais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A aparência enganosa é característica do termo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Malware é categoria ampla que inclui ameaças sem esse padrão de replicação. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Não se deve reduzir todas as categorias de malware ao modelo de vírus tradicional. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Essa família é associada à indisponibilização e extorsão. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Na secretaria, um aviso de segurança exige conferência da origem. Para decidir o problema, o setor emprega a seguinte regra técnica: Não se deve reduzir todas as categorias de malware ao modelo de vírus tradicional.",
    "challenge": "No tema malware, vírus, worm, trojan e ransomware, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Ransomware pode afetar o acesso a arquivos e a continuidade de serviços” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-002-01",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-002",
    "topic": "Phishing, engenharia social e mensagens suspeitas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma mensagem com logotipo e conexão HTTPS é necessariamente legítima, mesmo quando solicita senha ou código temporário de autenticação.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Na recepção, uma mensagem inesperada motiva consulta ao setor de suporte. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente.",
    "challenge": "No tema phishing, engenharia social e mensagens suspeitas, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-002-02",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-002",
    "topic": "Phishing, engenharia social e mensagens suspeitas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma mensagem diz ser do suporte e exige código MFA imediatamente. Qual reação é mais adequada?",
    "options": [
      "Não enviar o código; confirmar a solicitação por canal institucional previamente conhecido.",
      "Compartilhar código para demonstrar identidade ao suposto suporte.",
      "Abrir todos os links e repassar aos colegas para avaliar em conjunto.",
      "Aceitar o pedido porque a mensagem usa logotipo e tratamento formal."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A confirmação independente evita entregar o fator de acesso a interlocutor não verificado. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: O código autentica a conta e não deve ser repassado por mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Repassar conteúdo suspeito pode ampliar risco em vez de verificar a procedência. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Elementos visuais podem ser reproduzidos e não autenticam a solicitação. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "A defesa contra manipulação por urgência requer confirmação em canal confiável, sem transmitir credenciais. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: O código autentica a conta e não deve ser repassado por mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "No campus, a equipe documenta um comportamento suspeito de conta. Para comparar o problema, o setor emprega a seguinte regra técnica: A defesa contra manipulação por urgência requer confirmação em canal confiável, sem transmitir credenciais.",
    "challenge": "No tema phishing, engenharia social e mensagens suspeitas, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Compartilhar código para demonstrar identidade ao suposto suporte” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-002-03",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-002",
    "topic": "Phishing, engenharia social e mensagens suspeitas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue medidas contra tentativas de phishing: I. Uma solicitação inesperada de senha merece confirmação independente. II. HTTPS autentica obrigatoriamente a honestidade de quem opera uma página. III. Urgência incomum pode ser sinal de manipulação por engenharia social. Qual combinação é correta?",
    "options": [
      "I, II e III.",
      "Apenas I e III.",
      "Apenas III.",
      "Apenas I."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: TLS protege conexão e identificação de domínio, não a intenção do responsável. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Verificação independente, análise de contexto e proteção dos fatores de conta são complementares. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O pedido exige análise de identidade e finalidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Pressão por tempo é técnica comum de persuasão abusiva. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Verificação independente, análise de contexto e proteção dos fatores de conta são complementares. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: TLS protege conexão e identificação de domínio, não a intenção do responsável. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Na biblioteca, uma instalação não autorizada é interrompida. Para avaliar o problema, o setor emprega a seguinte regra técnica: Verificação independente, análise de contexto e proteção dos fatores de conta são complementares.",
    "challenge": "No tema phishing, engenharia social e mensagens suspeitas, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “I, II e III” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-002-04",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-002",
    "topic": "Phishing, engenharia social e mensagens suspeitas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Ao receber e-mail supostamente institucional com link de cadastro, assinale a conduta incompatível com prevenção:",
    "options": [
      "Communicar ao suporte ao suspeitar de tentativa de fraude.",
      "Conferir o endereço real por canal conhecido.",
      "Fornecer senha para evitar bloqueio anunciado na própria mensagem.",
      "Verificar se o pedido corresponde à rotina administrativa."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O canal oficial pode orientar tratamento seguro da mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Domínio e procedência precisam ser avaliados de modo independente. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A pressão por bloqueio não torna legítimo o pedido de credenciais. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: O contexto ajuda a detectar solicitações sem fundamento. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Urgência declarada por remetente não autoriza divulgar senha fora do processo de autenticação. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: O canal oficial pode orientar tratamento seguro da mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Na secretaria, um aviso de segurança exige conferência da origem. Para decidir o problema, o setor emprega a seguinte regra técnica: Urgência declarada por remetente não autoriza divulgar senha fora do processo de autenticação.",
    "challenge": "No tema phishing, engenharia social e mensagens suspeitas, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Communicar ao suporte ao suspeitar de tentativa de fraude” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-003-01",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-003",
    "topic": "Antivírus, antimalware e firewall: funções",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Um firewall configurado com regras de tráfego não substitui automaticamente um antimalware que verifica certos arquivos e comportamentos do dispositivo.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "Na recepção, uma mensagem inesperada motiva consulta ao setor de suporte. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam.",
    "challenge": "No tema antivírus, antimalware e firewall: funções, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-003-02",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-003",
    "topic": "Antivírus, antimalware e firewall: funções",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: um ______ controla tráfego conforme regras de rede; uma solução ______ procura identificar ou bloquear software nocivo.",
    "options": [
      "compressor ZIP; tradutor.",
      "firewall; antimalware.",
      "backup; impressora.",
      "editor de texto; navegador."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Compactação e tradução não controlam tráfego nem substituem proteção contra malware. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Firewall rege comunicações; antimalware reconhece ameaças em software e arquivos. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Backup recupera dados e impressora gera saída física, sem exercerem as funções descritas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: São aplicativos de trabalho ou navegação e não representam essas camadas de segurança. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Os mecanismos possuem finalidades diferentes e não devem ser tratados como substitutos universais. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Compactação e tradução não controlam tráfego nem substituem proteção contra malware. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "No campus, a equipe documenta um comportamento suspeito de conta. Para comparar o problema, o setor emprega a seguinte regra técnica: Os mecanismos possuem finalidades diferentes e não devem ser tratados como substitutos universais.",
    "challenge": "No tema antivírus, antimalware e firewall: funções, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “compressor ZIP; tradutor” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-003-03",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-003",
    "topic": "Antivírus, antimalware e firewall: funções",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere proteção de estações de trabalho: I. Uma solução antimalware pode combinar métodos de reputação e análise de comportamento. II. Firewall impede automaticamente qualquer fraude por mensagem de e-mail. III. Nenhum mecanismo isolado garante segurança total. Assinale a sequência V/F correta.",
    "options": [
      "V – F – V.",
      "V – F – F.",
      "V – V – V.",
      "F – F – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ferramentas atuam em camadas específicas; proteção depende também de atualizações e comportamento seguro. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação erra ao avaliar III é V, pois Defesa em camadas considera limites das soluções individuais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A filtragem de tráfego não avalia de forma infalível decisões do usuário ou legitimidade do pedido. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Produtos de proteção podem utilizar mecanismos diversos de detecção. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Sequência V – F – V. Ferramentas atuam em camadas específicas; proteção depende também de atualizações e comportamento seguro. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois Defesa em camadas considera limites das soluções individuais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "Na biblioteca, uma instalação não autorizada é interrompida. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. Ferramentas atuam em camadas específicas; proteção depende também de atualizações e comportamento seguro.",
    "challenge": "No tema antivírus, antimalware e firewall: funções, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “V – F – F” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-003-04",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-003",
    "topic": "Antivírus, antimalware e firewall: funções",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Qual frase sobre proteção do posto de trabalho é tecnicamente inadequada?",
    "options": [
      "Atualizações e menor privilégio continuam importantes mesmo com antivírus.",
      "Instalar firewall elimina necessidade de conferir permissões e backups.",
      "Antimalware pode verificar arquivos e comportamentos suspeitos.",
      "Firewall pode negar conexões que violem regras definidas."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Outros controles reduzem exposições que uma única ferramenta não resolve. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Controle de tráfego não define todos os direitos nem substitui recuperação de dados. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Essas funções integram soluções modernas conforme características do produto. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Regras de comunicação orientam permitir e bloquear tráfego. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Firewall não substitui autorização de usuários ou estratégia de cópias recuperáveis. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Outros controles reduzem exposições que uma única ferramenta não resolve. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "Na secretaria, um aviso de segurança exige conferência da origem. Para decidir o problema, o setor emprega a seguinte regra técnica: Firewall não substitui autorização de usuários ou estratégia de cópias recuperáveis.",
    "challenge": "No tema antivírus, antimalware e firewall: funções, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Atualizações e menor privilégio continuam importantes mesmo com antivírus” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-004-01",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-004",
    "topic": "Links, anexos, downloads e permissões suspeitas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: A extensão .zip de um anexo comprova a ausência de conteúdo malicioso, dispensando a verificação da origem.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Na recepção, uma mensagem inesperada motiva consulta ao setor de suporte. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo.",
    "challenge": "No tema links, anexos, downloads e permissões suspeitas, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-004-02",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-004",
    "topic": "Links, anexos, downloads e permissões suspeitas",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Relacione indício ou controle à análise adequada: Coluna I: 1. Link com texto visual diferente do endereço real; 2. Anexo .zip inesperado; 3. Aplicativo pede acesso a todos os arquivos; 4. Instalador enviado por mensagem informal. Coluna II: A. Verificar procedência e política institucional; B. Confirmar canal oficial antes de instalar; C. Conferir destino e contexto por recurso seguro; D. Avaliar necessidade e menor privilégio. Escolha a associação correta.",
    "options": [
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–D; 4–B."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Anexo .zip inesperado corresponde a Verificar procedência e política institucional, não à definição designada pela letra D. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Aplicativo pede acesso a todos os arquivos corresponde a Avaliar necessidade e menor privilégio, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Link com texto visual diferente do endereço real corresponde a Conferir destino e contexto por recurso seguro, não à definição designada pela letra A. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Sinais diferentes exigem conferir procedência, destino e permissões sem abrir conteúdo suspeito. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Sinais diferentes exigem conferir procedência, destino e permissões sem abrir conteúdo suspeito. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: Anexo .zip inesperado corresponde a Verificar procedência e política institucional, não à definição designada pela letra D. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "No campus, a equipe documenta um comportamento suspeito de conta. Para comparar o problema, o setor emprega a seguinte regra técnica: Sinais diferentes exigem conferir procedência, destino e permissões sem abrir conteúdo suspeito.",
    "challenge": "No tema links, anexos, downloads e permissões suspeitas, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “1–C; 2–D; 3–A; 4–B” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-004-03",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-004",
    "topic": "Links, anexos, downloads e permissões suspeitas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise cuidados com programas e links: I. Uma extensão de arquivo não prova legitimidade de sua origem. II. Solicitar permissões amplas é sempre normal para qualquer aplicativo simples. III. Uma loja reconhecida pode reduzir riscos, mas não garante segurança absoluta. Qual combinação é correta?",
    "options": [
      "I, II e III.",
      "Apenas I e III.",
      "Apenas III.",
      "Apenas I."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: As permissões precisam ser proporcionais à função e ao contexto. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Origem, finalidade e permissões precisam ser analisadas em conjunto. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Formato e procedência são avaliações diferentes. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A revisão de aplicativos não substitui avaliação institucional. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Origem, finalidade e permissões precisam ser analisadas em conjunto. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: As permissões precisam ser proporcionais à função e ao contexto. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Na biblioteca, uma instalação não autorizada é interrompida. Para avaliar o problema, o setor emprega a seguinte regra técnica: Origem, finalidade e permissões precisam ser analisadas em conjunto.",
    "challenge": "No tema links, anexos, downloads e permissões suspeitas, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “I, II e III” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-004-04",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-004",
    "topic": "Links, anexos, downloads e permissões suspeitas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma auxiliar recebe instalador não solicitado. Qual ação NÃO representa boa prática?",
    "options": [
      "Evitar abrir links e anexos desconhecidos para testes pessoais.",
      "Consultar o setor de TI para confirmar necessidade e origem.",
      "Executar o instalador desconhecido para ver se é seguro.",
      "Conferir se as permissões solicitadas são necessárias à finalidade."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Teste improvisado pode ampliar exposição do dispositivo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: O suporte institucional verifica autorização e procedência. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Rodar conteúdo suspeito não é verificação segura de procedência. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Restringir o acesso reduz impactos indevidos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Executar arquivo de origem não confirmada pode causar risco e não deve ser usado como teste. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: Teste improvisado pode ampliar exposição do dispositivo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Na secretaria, um aviso de segurança exige conferência da origem. Para decidir o problema, o setor emprega a seguinte regra técnica: Executar arquivo de origem não confirmada pode causar risco e não deve ser usado como teste.",
    "challenge": "No tema links, anexos, downloads e permissões suspeitas, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Evitar abrir links e anexos desconhecidos para testes pessoais” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-005-01",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-005",
    "topic": "Resposta inicial e comunicação de incidentes",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Quando há suspeita de incidente em uma estação institucional, a primeira atitude universalmente correta é apagar todos os arquivos e reinstalar tudo sem consultar o suporte.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "Na recepção, uma mensagem inesperada motiva consulta ao setor de suporte. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica.",
    "challenge": "No tema resposta inicial e comunicação de incidentes, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-005-02",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-005",
    "topic": "Resposta inicial e comunicação de incidentes",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um sistema apresenta comportamento inesperado e arquivos importantes estão inacessíveis. O que fazer inicialmente?",
    "options": [
      "Registrar o ocorrido e comunicar ao suporte ou equipe de segurança conforme procedimento local.",
      "Apagar histórico e mensagens de alerta para reiniciar as atividades.",
      "Instalar programas desconhecidos para tentar recuperar arquivos por conta própria.",
      "Divulgar imediatamente todos os documentos afetados a um grupo aberto."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Informações de contexto orientam a triagem sem ações improvisadas. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A eliminação de registros pode prejudicar a avaliação do evento. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Executar ferramentas não autorizadas pode agravar o incidente. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Divulgação pode expor informações e não substitui comunicação formal. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "O usuário final deve comunicar, registrar fatos relevantes e seguir instruções autorizadas. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A eliminação de registros pode prejudicar a avaliação do evento. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "No campus, a equipe documenta um comportamento suspeito de conta. Para comparar o problema, o setor emprega a seguinte regra técnica: O usuário final deve comunicar, registrar fatos relevantes e seguir instruções autorizadas.",
    "challenge": "No tema resposta inicial e comunicação de incidentes, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Apagar histórico e mensagens de alerta para reiniciar as atividades” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-005-03",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-005",
    "topic": "Resposta inicial e comunicação de incidentes",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere a comunicação de incidentes: I. Horário e descrição da mensagem observada podem ajudar na triagem. II. O usuário deve divulgar sua senha no chamado para comprovar sua boa-fé. III. Procedimentos concretos de contenção dependem do plano e da equipe competente. Assinale a sequência V/F correta.",
    "options": [
      "F – F – V.",
      "V – F – F.",
      "V – V – V.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar I é V, pois Registros factuais contextualizam o evento para análise técnica. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar III é V, pois As medidas variam conforme o sistema, tipo de evento e responsabilidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A comunicação não exige expor credenciais pessoais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Comunicação rápida e cuidadosa é mais apropriada que experimentação ou supressão de registros. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Sequência V – F – V. Comunicação rápida e cuidadosa é mais apropriada que experimentação ou supressão de registros. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois Registros factuais contextualizam o evento para análise técnica. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "Na biblioteca, uma instalação não autorizada é interrompida. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. Comunicação rápida e cuidadosa é mais apropriada que experimentação ou supressão de registros.",
    "challenge": "No tema resposta inicial e comunicação de incidentes, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “F – F – V” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-19-005-04",
    "moduleId": "INF-19",
    "subtopicId": "INF-19-005",
    "topic": "Resposta inicial e comunicação de incidentes",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Um servidor percebe comportamento suspeito em sistema público. Qual atitude contraria uma resposta inicial segura?",
    "options": [
      "Informar o horário aproximado e o serviço afetado.",
      "Seguir orientação técnica sobre eventuais medidas de contenção.",
      "Distribuir amostras suspeitas para outros setores tentarem abrir.",
      "Comunicar ao canal de segurança previsto pela instituição."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esses dados ajudam a contextualizar o problema. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A equipe autorizada decide providências proporcionais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Isso expõe outros usuários e não é prática adequada de triagem. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: O fluxo oficial ajuda a coordenar tratamento do incidente. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Encaminhar conteúdo suspeito para testes improvisados amplia o risco coletivo. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: Esses dados ajudam a contextualizar o problema. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "Na secretaria, um aviso de segurança exige conferência da origem. Para decidir o problema, o setor emprega a seguinte regra técnica: Encaminhar conteúdo suspeito para testes improvisados amplia o risco coletivo.",
    "challenge": "No tema resposta inicial e comunicação de incidentes, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Informar o horário aproximado e o serviço afetado” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
