/** INFO-ESTUDO — INF-19, material pedagógico autoral e defensivo. */
export const INF_19_QUESTIONS = Object.freeze(
[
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
      "Correta: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação."
    ],
    "explanation": "CERTO: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Trojan descreve o disfarce do software; propagação automática não é requisito dessa classificação.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Um aplicativo aparentava ser um leitor de documentos, mas executava uma função nociva oculta. Sua apresentação enganosa caracteriza o disfarce típico de um trojan, sem exigir prova de autopropagação.",
    "challenge": "Um alerta relata software disfarçado de ferramenta útil, mas não informa que ele copia a si mesmo. Qual classificação é sustentada pelos fatos e qual não pode ser presumida?",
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
      "Incorreta: Vírus corresponde a Replicação tradicional ligada a arquivo ou programa hospedeiro, não à definição designada pela letra A.",
      "Incorreta: Worm corresponde a Propagação autônoma possível em ambientes conectados, não à definição designada pela letra D.",
      "Incorreta: Trojan corresponde a Aparência de aplicativo legítimo com ação nociva, não à definição designada pela letra B.",
      "Correta: A classificação correta depende do comportamento indicado e não de tratar todas as ameaças como vírus."
    ],
    "explanation": "A classificação correta depende do comportamento indicado e não de tratar todas as ameaças como vírus. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Vírus corresponde a Replicação tradicional ligada a arquivo ou programa hospedeiro, não à definição designada pela letra A.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Em um relatório, a equipe diferenciou vírus associado a hospedeiro, worm que pode se propagar sem essa dependência tradicional, trojan disfarçado e ransomware que prejudica acesso a dados.",
    "challenge": "Uma notícia chama toda ameaça de 'vírus'. Escolha dois tipos de malware e explique quais comportamentos permitem distingui-los.",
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
      "Incorreta: A combinação erra ao avaliar III é V, pois O disfarce é central ao conceito de cavalo de Troia.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A propagação automática é característica atribuída a worms, sem essa condição universal.",
      "Correta: Vírus, worm e trojan não são sinônimos; a descrição técnica determina a classificação.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A categoria inclui várias famílias com modos de ação diversos."
    ],
    "explanation": "Sequência V – F – V. Vírus, worm e trojan não são sinônimos; a descrição técnica determina a classificação. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois O disfarce é central ao conceito de cavalo de Troia.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Um incidente começou com programa disfarçado e também causou bloqueio de documentos. Os rótulos podem descrever características distintas da mesma ocorrência.",
    "challenge": "Se um malware altera arquivos mas não há evidência de que se replica sozinho, você poderia classificá-lo automaticamente como worm? Justifique.",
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
      "Incorreta: Essa família é associada à indisponibilização e extorsão.",
      "Incorreta: A propagação autônoma diferencia-o de certos vírus tradicionais.",
      "Incorreta: A aparência enganosa é característica do termo.",
      "Correta: Malware é categoria ampla que inclui ameaças sem esse padrão de replicação."
    ],
    "explanation": "Não se deve reduzir todas as categorias de malware ao modelo de vírus tradicional. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
    "trap": "Evite o erro conceitual: Essa família é associada à indisponibilização e extorsão.",
    "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
    "newExample": "Uma comissão registrou a indisponibilidade de documentos associada a extorsão sem concluir que o software dependia de arquivo hospedeiro. A descrição evita confundir efeito e modo de propagação.",
    "challenge": "Ao preencher um chamado, que informações diferenciariam ransomware e um vírus tradicional sem depender somente do nome informado pelo usuário?",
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
      "Incorreta: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente."
    ],
    "explanation": "ERRADO: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: A aparência e a proteção da conexão não comprovam finalidade legítima; solicitações inesperadas de credenciais exigem verificação independente. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Um e-mail com marca visual semelhante à do órgão abriu uma página HTTPS e pediu credenciais. A equipe verificou o domínio pelo portal conhecido, pois HTTPS não comprova a finalidade de quem opera a página.",
    "challenge": "Uma mensagem falsa mostra um cadeado no navegador. Que verificações independentes podem apontar fraude mesmo com conexão criptografada?",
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
      "Correta: A confirmação independente evita entregar o fator de acesso a interlocutor não verificado.",
      "Incorreta: O código autentica a conta e não deve ser repassado por mensagem.",
      "Incorreta: Repassar conteúdo suspeito pode ampliar risco em vez de verificar a procedência.",
      "Incorreta: Elementos visuais podem ser reproduzidos e não autenticam a solicitação."
    ],
    "explanation": "A defesa contra manipulação por urgência requer confirmação em canal confiável, sem transmitir credenciais. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: O código autentica a conta e não deve ser repassado por mensagem.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Uma mensagem solicitou código de acesso imediato para 'evitar suspensão'. A atendente interrompeu o processo e contatou o suporte pelo endereço institucional previamente registrado.",
    "challenge": "Um suposto diretor solicita, por aplicativo de mensagens, seu código de autenticação. Como você pode confirmar o pedido sem entregar o código?",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: TLS protege conexão e identificação de domínio, não a intenção do responsável.",
      "Correta: Verificação independente, análise de contexto e proteção dos fatores de conta são complementares.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O pedido exige análise de identidade e finalidade.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Pressão por tempo é técnica comum de persuasão abusiva."
    ],
    "explanation": "Verificação independente, análise de contexto e proteção dos fatores de conta são complementares. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: TLS protege conexão e identificação de domínio, não a intenção do responsável.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Uma funcionária analisou o contexto, identificou urgência incomum e confirmou a solicitação por canal independente. O sinal de HTTPS foi tratado como proteção de transporte, não como atestado de honestidade.",
    "challenge": "Uma página legítima usa HTTPS e uma página fraudulenta também. Qual aspecto da segurança da conexão não permite concluir que ambas são confiáveis?",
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
    "stem": "Ao receber um e-mail supostamente institucional com link de cadastro, são condutas preventivas adequadas, EXCETO:",
    "options": [
      "Communicar ao suporte ao suspeitar de tentativa de fraude.",
      "Conferir o endereço real por canal conhecido.",
      "Fornecer senha para evitar bloqueio anunciado na própria mensagem.",
      "Verificar se o pedido corresponde à rotina administrativa."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O canal oficial pode orientar tratamento seguro da mensagem.",
      "Incorreta: Domínio e procedência precisam ser avaliados de modo independente.",
      "Correta: A pressão por bloqueio não torna legítimo o pedido de credenciais.",
      "Incorreta: O contexto ajuda a detectar solicitações sem fundamento."
    ],
    "explanation": "Urgência declarada por remetente não autoriza divulgar senha fora do processo de autenticação. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
    "trap": "Evite o erro conceitual: O canal oficial pode orientar tratamento seguro da mensagem.",
    "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
    "newExample": "Uma campanha de recadastramento chegou por e-mail inesperado. O departamento checou a existência da campanha no sistema oficial antes de inserir qualquer dado.",
    "challenge": "Um aviso informa que sua conta será bloqueada em cinco minutos se você não fornecer a senha. Qual é o passo seguro para verificar a informação?",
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
      "Correta: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam."
    ],
    "explanation": "CERTO: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Firewall controla comunicações e antimalware trata ameaças de outra camada; os mecanismos se complementam.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "O firewall do escritório bloqueou uma comunicação não autorizada pela política de rede, enquanto o antimalware analisou um arquivo recebido. São controles com funções diferentes.",
    "challenge": "Se uma mensagem aparentemente legítima enganar um funcionário, por que ter firewall não dispensa treinamento e verificação das solicitações?",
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
      "Incorreta: Compactação e tradução não controlam tráfego nem substituem proteção contra malware.",
      "Correta: Firewall rege comunicações; antimalware reconhece ameaças em software e arquivos.",
      "Incorreta: Backup recupera dados e impressora gera saída física, sem exercerem as funções descritas.",
      "Incorreta: São aplicativos de trabalho ou navegação e não representam essas camadas de segurança."
    ],
    "explanation": "Os mecanismos possuem finalidades diferentes e não devem ser tratados como substitutos universais. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Compactação e tradução não controlam tráfego nem substituem proteção contra malware.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "A equipe configurou regras de tráfego no firewall e manteve uma ferramenta antimalware atualizada nos computadores. Nenhuma dessas medidas substituiu o gerenciamento de permissões.",
    "challenge": "Um gestor confunde filtro de conexões e análise de arquivos. Descreva qual ferramenta atende melhor a cada necessidade.",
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
      "Correta: Ferramentas atuam em camadas específicas; proteção depende também de atualizações e comportamento seguro.",
      "Incorreta: A combinação erra ao avaliar III é V, pois Defesa em camadas considera limites das soluções individuais.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A filtragem de tráfego não avalia de forma infalível decisões do usuário ou legitimidade do pedido.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Produtos de proteção podem utilizar mecanismos diversos de detecção."
    ],
    "explanation": "Sequência V – F – V. Ferramentas atuam em camadas específicas; proteção depende também de atualizações e comportamento seguro. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois Defesa em camadas considera limites das soluções individuais.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "Um arquivo suspeito foi identificado pela proteção do dispositivo, mas isso não demonstrou que todas as fraudes por mensagem haviam sido bloqueadas. A defesa depende de várias camadas.",
    "challenge": "Uma estação possui antimalware e firewall. Que outras duas práticas administrativas contribuiriam para reduzir riscos fora do alcance direto dessas ferramentas?",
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
    "stem": "São afirmações tecnicamente adequadas sobre a proteção do posto de trabalho, EXCETO:",
    "options": [
      "Atualizações e menor privilégio continuam importantes mesmo com antivírus.",
      "Instalar firewall elimina necessidade de conferir permissões e backups.",
      "Antimalware pode verificar arquivos e comportamentos suspeitos.",
      "Firewall pode negar conexões que violem regras definidas."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Outros controles reduzem exposições que uma única ferramenta não resolve.",
      "Correta: Controle de tráfego não define todos os direitos nem substitui recuperação de dados.",
      "Incorreta: Essas funções integram soluções modernas conforme características do produto.",
      "Incorreta: Regras de comunicação orientam permitir e bloquear tráfego."
    ],
    "explanation": "Firewall não substitui autorização de usuários ou estratégia de cópias recuperáveis. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
    "trap": "Evite o erro conceitual: Outros controles reduzem exposições que uma única ferramenta não resolve.",
    "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
    "newExample": "Mesmo com uma política de firewall ativa, o departamento manteve controles de acesso, atualizações e backups. A filtragem de tráfego não torna essas ações redundantes.",
    "challenge": "Um novo equipamento recebeu regras de rede, mas todos os usuários possuem acesso de administrador. Que fragilidade continua existindo?",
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
      "Incorreta: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo."
    ],
    "explanation": "ERRADO: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: ZIP é formato de compactação; não autentica remetente nem comprova segurança do conteúdo. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Um arquivo compactado chegou com título de 'relatório mensal'. O setor confirmou remetente e necessidade antes de tratá-lo; o formato ZIP não indicava a legitimidade do conteúdo.",
    "challenge": "Dois arquivos têm a extensão .zip, um veio de sistema oficial e outro de remetente desconhecido. Por que a extensão não é suficiente para decidir se devem ser abertos?",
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
      "Incorreta: Anexo .zip inesperado corresponde a Verificar procedência e política institucional, não à definição designada pela letra D.",
      "Incorreta: Aplicativo pede acesso a todos os arquivos corresponde a Avaliar necessidade e menor privilégio, não à definição designada pela letra B.",
      "Incorreta: Link com texto visual diferente do endereço real corresponde a Conferir destino e contexto por recurso seguro, não à definição designada pela letra A.",
      "Correta: Sinais diferentes exigem conferir procedência, destino e permissões sem abrir conteúdo suspeito."
    ],
    "explanation": "Sinais diferentes exigem conferir procedência, destino e permissões sem abrir conteúdo suspeito. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: Anexo .zip inesperado corresponde a Verificar procedência e política institucional, não à definição designada pela letra D.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Um link exibia o nome do portal institucional, mas seu endereço real era diferente. A equipe conferiu o destino e tratou a solicitação de permissões do programa separadamente.",
    "challenge": "Ao avaliar um aplicativo de scanner que solicita acesso a todos os documentos da rede, qual princípio ajuda a questionar a necessidade da permissão?",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: As permissões precisam ser proporcionais à função e ao contexto.",
      "Correta: Origem, finalidade e permissões precisam ser analisadas em conjunto.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Formato e procedência são avaliações diferentes.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A revisão de aplicativos não substitui avaliação institucional."
    ],
    "explanation": "Origem, finalidade e permissões precisam ser analisadas em conjunto. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: As permissões precisam ser proporcionais à função e ao contexto.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Uma instalação solicitou acesso amplo sem relação com sua finalidade declarada. A equipe consultou a TI antes de autorizar o programa, mesmo ele estando disponível em plataforma conhecida.",
    "challenge": "Se um instalador vier de uma loja reconhecida, o que ainda deve ser verificado em relação a permissões e política interna?",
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
    "stem": "Uma auxiliar recebe um instalador não solicitado. São boas práticas de avaliação do risco, EXCETO:",
    "options": [
      "Evitar abrir links e anexos desconhecidos para testes pessoais.",
      "Consultar o setor de TI para confirmar necessidade e origem.",
      "Executar o instalador desconhecido para ver se é seguro.",
      "Conferir se as permissões solicitadas são necessárias à finalidade."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Teste improvisado pode ampliar exposição do dispositivo.",
      "Incorreta: O suporte institucional verifica autorização e procedência.",
      "Correta: Rodar conteúdo suspeito não é verificação segura de procedência.",
      "Incorreta: Restringir o acesso reduz impactos indevidos."
    ],
    "explanation": "Executar arquivo de origem não confirmada pode causar risco e não deve ser usado como teste. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
    "trap": "Evite o erro conceitual: Teste improvisado pode ampliar exposição do dispositivo.",
    "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
    "newExample": "Um instalador não solicitado foi encaminhado ao suporte conforme procedimento da organização, sem execução experimental pelo destinatário. A análise ocorreu em canal apropriado.",
    "challenge": "Um fornecedor envia um link de instalação sem aviso prévio ao setor. Que passos de verificação podem ser adotados sem executar o arquivo?",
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
      "Incorreta: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica."
    ],
    "explanation": "ERRADO: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A reação depende do plano institucional; alterações precipitadas podem agravar a situação ou dificultar análise técnica. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "Uma estação apresentou comportamento suspeito. O servidor registrou horário, mensagens observadas e comunicou a TI, evitando medidas improvisadas que poderiam apagar evidências relevantes.",
    "challenge": "Ao perceber falha inesperada em terminal institucional, por que apagar todos os dados antes de informar o suporte pode dificultar a apuração?",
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
      "Correta: Informações de contexto orientam a triagem sem ações improvisadas.",
      "Incorreta: A eliminação de registros pode prejudicar a avaliação do evento.",
      "Incorreta: Executar ferramentas não autorizadas pode agravar o incidente.",
      "Incorreta: Divulgação pode expor informações e não substitui comunicação formal."
    ],
    "explanation": "O usuário final deve comunicar, registrar fatos relevantes e seguir instruções autorizadas. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A eliminação de registros pode prejudicar a avaliação do evento.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "O sistema deixou de abrir relatórios e apareceu uma mensagem incomum. O funcionário comunicou o ocorrido pelo canal previsto, mantendo a descrição factual do que viu.",
    "challenge": "O suporte pergunta quando o problema começou e quais funções foram afetadas. Que informações objetivas você conseguiria relatar sem investigar por conta própria?",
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
      "Incorreta: A combinação erra ao avaliar I é V, pois Registros factuais contextualizam o evento para análise técnica.",
      "Incorreta: A combinação erra ao avaliar III é V, pois As medidas variam conforme o sistema, tipo de evento e responsabilidade.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A comunicação não exige expor credenciais pessoais.",
      "Correta: Comunicação rápida e cuidadosa é mais apropriada que experimentação ou supressão de registros."
    ],
    "explanation": "Sequência V – F – V. Comunicação rápida e cuidadosa é mais apropriada que experimentação ou supressão de registros. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois Registros factuais contextualizam o evento para análise técnica.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "Uma atendente informou o horário e o equipamento afetado, mas não enviou a senha para comprovar identidade no chamado. O suporte verificou a identidade pelo procedimento institucional.",
    "challenge": "Um chamado pede senha pessoal para 'agilizar' a análise do incidente. Por que esse pedido deve ser recusado e encaminhado ao canal oficial?",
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
    "stem": "Um servidor percebe comportamento suspeito em sistema público. São atitudes iniciais seguras, EXCETO:",
    "options": [
      "Informar o horário aproximado e o serviço afetado.",
      "Seguir orientação técnica sobre eventuais medidas de contenção.",
      "Distribuir amostras suspeitas para outros setores tentarem abrir.",
      "Comunicar ao canal de segurança previsto pela instituição."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esses dados ajudam a contextualizar o problema.",
      "Incorreta: A equipe autorizada decide providências proporcionais.",
      "Correta: Isso expõe outros usuários e não é prática adequada de triagem.",
      "Incorreta: O fluxo oficial ajuda a coordenar tratamento do incidente."
    ],
    "explanation": "Encaminhar conteúdo suspeito para testes improvisados amplia o risco coletivo. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
    "trap": "Evite o erro conceitual: Esses dados ajudam a contextualizar o problema.",
    "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
    "newExample": "O setor recebeu aviso de possível incidente e comunicou os profissionais responsáveis sem encaminhar arquivos suspeitos a outros funcionários. Isso limitou a exposição desnecessária.",
    "challenge": "Uma mensagem anormal aparece em vários computadores. Por que distribuir o anexo suspeito aos colegas para teste é contraproducente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
