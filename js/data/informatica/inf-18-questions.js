/** INFO-ESTUDO — INF-18, material pedagógico autoral e defensivo. */
export const INF_18_QUESTIONS = Object.freeze(
[
  {
    "id": "Q-INF-18-001-01",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-001",
    "topic": "Confidencialidade, integridade e disponibilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Um portal pode sofrer perda de disponibilidade sem que existam evidências de leitura indevida ou alteração dos dados.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades."
    ],
    "explanation": "CERTO: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "Durante a matrícula, o portal ficou fora do ar por uma hora; o registro de auditoria não indicou acesso indevido nem mudança nos cadastros. A equipe registrou um problema de disponibilidade, sem presumir outras violações.",
    "challenge": "Um sistema de emissão de comprovantes abre normalmente, mas mostra valores diferentes dos aprovados. Qual propriedade precisa ser investigada prioritariamente e que evidência você buscaria?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-001-02",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-001",
    "topic": "Confidencialidade, integridade e disponibilidade",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma relação de beneficiários permanece correta e acessível, mas é enviada a pessoas sem autorização. Que propriedade foi mais diretamente comprometida?",
    "options": [
      "Autenticidade do formato PDF, pois divulgação altera o tipo do arquivo.",
      "Disponibilidade, pois o arquivo foi acessado e continua disponível.",
      "Confidencialidade, pela divulgação a destinatários não autorizados.",
      "Integridade, porque qualquer envio altera obrigatoriamente os dados."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A exposição não depende do formato e não caracteriza alteração de tipo.",
      "Incorreta: O problema descrito não é impossibilidade de acesso pelos autorizados.",
      "Correta: Confidencialidade diz respeito ao acesso e à divulgação permitidos.",
      "Incorreta: Enviar uma cópia não implica necessariamente alterar o conteúdo."
    ],
    "explanation": "O evento mais direto é vazamento de informações, mesmo sem modificação ou interrupção do sistema. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: A exposição não depende do formato e não caracteriza alteração de tipo.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "Uma lista de candidatos foi anexada ao e-mail de uma pessoa de outro setor, sem autorização de consulta; a lista permaneceu íntegra. O incidente compromete o sigilo mesmo sem alterar arquivos.",
    "challenge": "Um documento contém números corretos, mas seu link foi tornado público por engano. Explique por que restaurar a versão antiga não resolve necessariamente o problema principal.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-001-03",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-001",
    "topic": "Confidencialidade, integridade e disponibilidade",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue os efeitos de três situações de segurança: I. Um cadastro divulgado indevidamente compromete confidencialidade. II. Uma falha que altera números de uma planilha afeta integridade. III. Serviço indisponível compromete necessariamente a autenticidade dos dados. Assinale a sequência V/F correta.",
    "options": [
      "V – V – F.",
      "F – V – F.",
      "V – V – V.",
      "V – F – F."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A tríade classifica natureza do dano; o mesmo incidente pode afetar mais de uma propriedade.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A propriedade limita divulgação sem autorização.",
      "Incorreta: A combinação erra ao avaliar III é F, pois Indisponibilidade, isoladamente, não comprova alteração de autenticidade.",
      "Incorreta: A combinação erra ao avaliar II é V, pois A correção e completude dos dados são propriedades de integridade."
    ],
    "explanation": "Sequência V – V – F. A tríade classifica natureza do dano; o mesmo incidente pode afetar mais de uma propriedade. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois A propriedade limita divulgação sem autorização.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "O painel de atendimentos exibiu dados desatualizados enquanto o acesso ao serviço continuava normal; depois, uma falha independente deixou o portal indisponível. São impactos diferentes, que precisam de registros separados.",
    "challenge": "Compare dois incidentes: alteração de notas sem permissão e queda temporária do sistema. Que propriedade corresponde a cada um e elas poderiam ser afetadas simultaneamente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-001-04",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-001",
    "topic": "Confidencialidade, integridade e disponibilidade",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São associações técnicas adequadas entre propriedade de segurança e evento, EXCETO:",
    "options": [
      "Disponibilidade — acesso não autorizado a cadastro que permanece operacional.",
      "Disponibilidade — interrupção de acesso ao sistema durante atendimento.",
      "Confidencialidade — exposição de lista pessoal a pessoa não autorizada.",
      "Integridade — mudança acidental de valor em documento de controle."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O fato descrito é divulgação indevida; operação normal não demonstra perda de disponibilidade.",
      "Incorreta: Serviço fora do ar impede acesso quando necessário.",
      "Incorreta: Exposição inadequada ameaça sigilo e controle de divulgação.",
      "Incorreta: Mudança indevida compromete fidelidade do registro."
    ],
    "explanation": "Não se deve classificar o acesso indevido como perda de disponibilidade apenas porque há risco de segurança. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: Serviço fora do ar impede acesso quando necessário.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "Um cadastro institucional estava acessível a usuários legítimos, mas uma permissão errada deixou terceiros consultarem seu conteúdo. A disponibilidade continuou normal; o risco principal era de confidencialidade.",
    "challenge": "Ao receber relatório de acesso indevido a registros, como você justificaria que a existência de sessões ativas não prova uma falha de disponibilidade?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-002-01",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-002",
    "topic": "Autenticação, autorização e princípio do menor privilégio",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Mesmo após autenticar-se corretamente, um servidor pode ter a exclusão de registros negada por falta de autorização específica.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio."
    ],
    "explanation": "CERTO: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "Uma servidora entrou no sistema de protocolo usando sua conta, mas não conseguiu autorizar pagamentos: a identidade estava confirmada, porém a operação não fazia parte das permissões de seu cargo.",
    "challenge": "Uma pessoa autentica-se corretamente em uma plataforma de pessoal, mas consegue alterar dados sigilosos sem relação com suas funções. Que controle deveria ter restringido a operação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-002-02",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-002",
    "topic": "Autenticação, autorização e princípio do menor privilégio",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: a verificação de quem entrou no sistema corresponde à ______; a avaliação do direito de aprovar um processo corresponde à ______.",
    "options": [
      "autenticação; autorização.",
      "autorização; autenticação.",
      "auditoria; backup.",
      "cópia de segurança; criptografia."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Identificar usuário e conceder operações são funções separadas.",
      "Incorreta: Troca conceitos: autorização verifica o que pode fazer, não quem entrou.",
      "Incorreta: Auditoria registra acontecimentos e backup recupera dados, não define acesso.",
      "Incorreta: São medidas de proteção de dados, não substituem identidade e permissão."
    ],
    "explanation": "A autenticação antecede, em geral, a verificação das permissões de operação. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: Troca conceitos: autorização verifica o que pode fazer, não quem entrou.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "No sistema de diárias, a credencial individual identifica quem iniciou a sessão; uma regra distinta decide quem pode homologar solicitações. O registro de auditoria informa quem efetivamente aprovou.",
    "challenge": "Um gestor quer descobrir se houve acesso a relatório restrito. Diferencie o papel do registro de auditoria e o da autorização para ler o arquivo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-002-03",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-002",
    "topic": "Autenticação, autorização e princípio do menor privilégio",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie três afirmações sobre permissões e controle: I. Um usuário autenticado ainda pode ter acesso negado a determinada função. II. Uma trilha de auditoria registra eventos conforme configuração do sistema. III. O menor privilégio recomenda conceder toda permissão disponível para evitar chamados. Qual combinação é correta?",
    "options": [
      "Apenas I e II.",
      "I, II e III.",
      "Apenas I.",
      "Apenas II."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Identidade, permissão e registro têm papéis complementares.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Auditoria apoia rastreabilidade das ações.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Autorização pode limitar operações por perfil."
    ],
    "explanation": "Identidade, permissão e registro têm papéis complementares. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "Uma técnica mudou de setor e manteve leitura sobre o histórico necessário, mas perdeu permissão para editar os cadastros antigos. Esse recorte ilustra o menor privilégio.",
    "challenge": "Ao revisar perfis de estagiários, como você equilibraria tarefas cotidianas, autorização para excluir registros e necessidade de rastrear alterações?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-002-04",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-002",
    "topic": "Autenticação, autorização e princípio do menor privilégio",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Um órgão revisa as permissões de contas após mudança de setor. Todas as condutas seguintes respeitam o princípio do menor privilégio, EXCETO:",
    "options": [
      "Retirar a permissão de editar cadastros do setor antigo.",
      "Manter leitura apenas das informações necessárias à nova função.",
      "Atribuir permissão de administrador a todos os usuários por conveniência.",
      "Registrar aprovações sensíveis conforme regras de auditoria."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A mudança de função pode exigir revogação de direito antigo.",
      "Incorreta: Acesso proporcional atende à necessidade institucional.",
      "Correta: Poderes amplos indiscriminados violam a restrição por necessidade.",
      "Incorreta: O registro auxilia rastreabilidade, sem autorizar permissões amplas."
    ],
    "explanation": "Permissões administrativas generalizadas não se justificam por facilidade de atendimento. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: A mudança de função pode exigir revogação de direito antigo.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "A equipe de compras desativou a permissão de aprovação de uma conta transferida e manteve somente as consultas justificadas. Conceder perfil de administrador a todos não seria uma medida equivalente.",
    "challenge": "Um aplicativo oferece somente perfis de leitor e administrador; os usuários precisam apenas cadastrar solicitações. Que risco existe em liberar administração por conveniência?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-003-01",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-003",
    "topic": "Senhas, gerenciadores e autenticação multifator",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Digitar uma senha e responder duas perguntas secretas é suficiente, por si só, para demonstrar uso de categorias diferentes de fatores de autenticação.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes."
    ],
    "explanation": "ERRADO: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "Uma senha seguida de duas respostas secretas utiliza informações de conhecimento; a multiplicidade de perguntas não cria automaticamente um segundo fator de posse ou biometria.",
    "challenge": "Um sistema exige senha e PIN. Explique por que a presença de dois campos não demonstra, por si só, autenticação multifator.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-003-02",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-003",
    "topic": "Senhas, gerenciadores e autenticação multifator",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe cada prática à sua finalidade característica: Coluna I: 1. Senha exclusiva; 2. Gerenciador de senhas; 3. MFA; 4. Menor privilégio. Coluna II: A. Auxilia a guardar credenciais distintas conforme política; B. Restringe operações autorizadas à função; C. Reduz repercussão do vazamento de uma conta sobre outra; D. Combina categorias de fatores de identificação. Escolha a associação correta.",
    "options": [
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–A; 2–C; 3–D; 4–B."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: MFA corresponde a Combina categorias de fatores de identificação, não à definição designada pela letra B.",
      "Incorreta: Gerenciador de senhas corresponde a Auxilia a guardar credenciais distintas conforme política, não à definição designada pela letra D.",
      "Correta: As quatro práticas protegem dimensões distintas: segredo, armazenamento, identidade e autorização.",
      "Incorreta: Senha exclusiva corresponde a Reduz repercussão do vazamento de uma conta sobre outra, não à definição designada pela letra A."
    ],
    "explanation": "As quatro práticas protegem dimensões distintas: segredo, armazenamento, identidade e autorização. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: MFA corresponde a Combina categorias de fatores de identificação, não à definição designada pela letra B.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "A secretaria adotou credenciais distintas para cada serviço e um gerenciador aprovado; para operações críticas também exige um segundo fator. Cada controle atua sobre um risco diferente.",
    "challenge": "Uma senha usada em dois sistemas vazou. Qual medida anterior teria limitado a propagação do risco e qual controle complementar ajudaria no próximo login?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-003-03",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-003",
    "topic": "Senhas, gerenciadores e autenticação multifator",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Avalie afirmações sobre contas de trabalho: I. Senhas exclusivas evitam repetir a mesma credencial em todos os serviços. II. Um código MFA solicitado por terceiro deve ser transmitido se houver logotipo institucional. III. Um gerenciador pode ajudar a manter senhas diferentes, respeitadas políticas locais. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "F – F – V.",
      "V – F – V.",
      "V – V – V."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar III é V, pois A ferramenta reduz a necessidade de memorizar várias combinações.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A exclusividade reduz reutilização em caso de vazamento.",
      "Correta: Senhas exclusivas e MFA são controles complementares; nunca se compartilha código por solicitação inesperada.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A aparência visual não autoriza compartilhar o fator de autenticação."
    ],
    "explanation": "Sequência V – F – V. Senhas exclusivas e MFA são controles complementares; nunca se compartilha código por solicitação inesperada. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois A ferramenta reduz a necessidade de memorizar várias combinações.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "Uma pessoa recebeu um pedido inesperado de código temporário por mensagem. Em vez de compartilhá-lo, conferiu a solicitação pelo suporte que já conhecia.",
    "challenge": "O telefone recebe repetidas solicitações de aprovação de login sem que você esteja entrando no sistema. Que conduta segura deve orientar sua resposta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-003-04",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-003",
    "topic": "Senhas, gerenciadores e autenticação multifator",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São recomendações adequadas para proteger credenciais institucionais, EXCETO:",
    "options": [
      "Conceder código temporário a quem afirma ser da TI para provar confiança.",
      "Confirmar solicitações inesperadas de autenticação por canal oficial.",
      "Utilizar gerenciador aprovado pela organização quando permitido.",
      "Usar combinações exclusivas para contas diferentes."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Códigos de autenticação pertencem ao fluxo da conta e não devem ser entregues a solicitantes.",
      "Incorreta: A conferência reduz risco de manipulação por mensagem.",
      "Incorreta: Um gerenciador confiável pode auxiliar a manter senhas fortes e distintas.",
      "Incorreta: Evita que um vazamento exponha outras contas reutilizadas."
    ],
    "explanation": "Compartilhar código temporário é diferente de autenticar-se no serviço legítimo. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: A conferência reduz risco de manipulação por mensagem.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "Ao trocar a senha de acesso institucional, o setor seguiu a política de senhas e não pediu códigos temporários dos funcionários. A validação é feita no canal legítimo.",
    "challenge": "Alguém com crachá institucional solicita, pessoalmente, seu código de verificação de conta. O crachá comprova autorização para receber esse código? Justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-004-01",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-004",
    "topic": "Atualizações, cópias de segurança e proteção de dados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma pasta sincronizada pode propagar uma exclusão acidental; por isso, não equivale necessariamente a um backup com retenção de versões.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico."
    ],
    "explanation": "CERTO: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "Uma exclusão indevida em pasta sincronizada chegou aos demais dispositivos; a equipe recuperou o documento por uma versão preservada separadamente. Sincronização e backup não têm necessariamente o mesmo alcance.",
    "challenge": "Se um erro de digitação for sincronizado imediatamente para todos os computadores, que característica de uma política de backup permitiria voltar ao conteúdo correto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-004-02",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-004",
    "topic": "Atualizações, cópias de segurança e proteção de dados",
    "type": "classica",
    "difficulty": "media",
    "stem": "A equipe possui cópia de uma planilha, mas não sabe se ela pode ser restaurada. Que medida verifica a utilidade do backup?",
    "options": [
      "Considerar suficiente a existência de ícone de nuvem verde.",
      "Desligar atualizações para impedir qualquer alteração futura.",
      "Renomear o arquivo da cópia para .backup sem abri-lo.",
      "Realizar teste controlado de restauração conforme o plano institucional."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Indicador de sincronização não assegura cópia histórica recuperável.",
      "Incorreta: Suspender correções aumenta exposição e não testa cópias.",
      "Incorreta: Mudar a extensão não demonstra integridade nem recuperabilidade.",
      "Correta: O teste observa se os dados podem ser efetivamente recuperados."
    ],
    "explanation": "Uma cópia só cumpre sua função se os dados necessários forem recuperáveis quando exigidos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Indicador de sincronização não assegura cópia histórica recuperável.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "Uma unidade realizou uma restauração de teste em ambiente controlado, confirmou a integridade da planilha recuperada e registrou o tempo necessário. A mera existência do arquivo de cópia não bastava.",
    "challenge": "O backup do setor terminou com mensagem de sucesso, mas nunca foi restaurado. Que evidências adicionais sustentariam a confiança na recuperação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-004-03",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-004",
    "topic": "Atualizações, cópias de segurança e proteção de dados",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere proteção e continuidade: I. Atualizar softwares pode corrigir vulnerabilidades conhecidas. II. Testar a restauração oferece evidência de recuperabilidade das cópias. III. Sincronização instantânea garante sempre preservação de versões antes de exclusão. Qual combinação é correta?",
    "options": [
      "I, II e III.",
      "Apenas I.",
      "Apenas II.",
      "Apenas I e II."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: O espelhamento pode propagar exclusões sem retenção histórica.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: O ensaio verifica acesso e consistência da cópia.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Correções reduzem exposição a falhas previamente identificadas.",
      "Correta: Atualização previne falhas conhecidas; backup e restauração apoiam recuperação após perda de dados."
    ],
    "explanation": "Atualização previne falhas conhecidas; backup e restauração apoiam recuperação após perda de dados. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva III: O espelhamento pode propagar exclusões sem retenção histórica.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "O setor aplica correções de segurança e mantém cópias com retenção de versões. A atualização reduz alguns riscos de exploração; as cópias apoiam a recuperação após perdas.",
    "challenge": "Após atualizar o sistema, seria coerente eliminar todas as cópias históricas? Explique quais riscos cada controle continua a enfrentar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-004-04",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-004",
    "topic": "Atualizações, cópias de segurança e proteção de dados",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma unidade organiza sua rotina de proteção de dados. As práticas a seguir contribuem para a segurança, EXCETO:",
    "options": [
      "Limitar quem acessa e altera as cópias de segurança.",
      "Planejar a periodicidade das cópias segundo a frequência das mudanças.",
      "Desativar correções de segurança por possuir backup atualizado.",
      "Testar periodicamente a restauração de arquivos relevantes."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Restringir acesso também protege os arquivos de recuperação.",
      "Incorreta: A periodicidade deve acompanhar o risco e a necessidade operacional.",
      "Correta: Backup não corrige vulnerabilidades e não substitui atualização.",
      "Incorreta: Teste ajuda a comprovar que os arquivos podem voltar a ser usados."
    ],
    "explanation": "Possuir cópia não dispensa correções nem outros controles preventivos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Restringir acesso também protege os arquivos de recuperação.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "Mesmo dispondo de backup diário, a biblioteca não adiou indefinidamente as correções de segurança aprovadas. Cópias recuperáveis não substituem prevenção.",
    "challenge": "Uma chefia diz que atualizar estações é desnecessário porque haverá restauração em caso de incidente. Que diferença de finalidade você apontaria?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-005-01",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-005",
    "topic": "Privacidade e proteção de informações institucionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma informação só é considerada dado pessoal se contiver obrigatoriamente o número do CPF do titular.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF."
    ],
    "explanation": "ERRADO: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "A lista de empréstimos contém nomes e identificadores de estudantes, ainda que não traga CPF. O vínculo com pessoas identificáveis requer tratamento adequado.",
    "challenge": "Uma planilha contém e-mail pessoal e número de matrícula, mas nenhum nome. Em que condições esses campos podem permitir identificação de alguém?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-005-02",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-005",
    "topic": "Privacidade e proteção de informações institucionais",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: antes de divulgar uma planilha institucional, deve-se conferir a ______ do compartilhamento e limitar os dados ao ______ para essa finalidade.",
    "options": [
      "extensão; máximo possível.",
      "finalidade; necessário.",
      "cor da planilha; tamanho da fonte.",
      "marca do computador; total de campos."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O tipo de arquivo não justifica divulgação excessiva de informações pessoais.",
      "Correta: Finalidade e necessidade orientam seleção de dados e destinatários.",
      "Incorreta: A aparência não substitui avaliação de finalidade e necessidade.",
      "Incorreta: Características de equipamento e quantidade de colunas não definem autorização."
    ],
    "explanation": "A proteção de informações deve ser proporcional à tarefa legítima e ao público autorizado. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: O tipo de arquivo não justifica divulgação excessiva de informações pessoais.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "Um relatório público mostrou quantidade de atendimentos por bairro, sem anexar telefones e endereços dos usuários; a equipe adequou os campos à finalidade de transparência.",
    "challenge": "Para divulgar indicadores de atendimento, como você decidiria se a coluna de data de nascimento individual é necessária?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-005-03",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-005",
    "topic": "Privacidade e proteção de informações institucionais",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue as seguintes afirmações sobre dados pessoais: I. Nome associado a matrícula pode permitir identificação de pessoa natural. II. O princípio da necessidade incentiva limitar campos ao indispensável à finalidade. III. Todas as informações relativas a servidores públicos deixam de ser dados pessoais. Assinale a sequência V/F correta.",
    "options": [
      "F – V – F.",
      "V – V – V.",
      "V – F – F.",
      "V – V – F."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar I é V, pois A identificação não depende exclusivamente de CPF.",
      "Incorreta: A combinação erra ao avaliar III é F, pois A relação com pessoa identificável continua relevante, observadas regras legais específicas.",
      "Incorreta: A combinação erra ao avaliar II é V, pois Minimização reduz tratamento desnecessário de dados.",
      "Correta: Dado pessoal depende de relação com pessoa identificável; a divulgação exige base e finalidade apropriadas."
    ],
    "explanation": "Sequência V – V – F. Dado pessoal depende de relação com pessoa identificável; a divulgação exige base e finalidade apropriadas. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois A identificação não depende exclusivamente de CPF.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "Antes de compartilhar uma lista nominal, o órgão verificou finalidade, destinatários e base de acesso. O caráter público da instituição não tornou irrestrita a divulgação dos dados.",
    "challenge": "Um pedido externo solicita todas as fichas cadastrais de estudantes. Por que a resposta não deve se basear apenas no fato de o órgão ser público?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-18-005-04",
    "moduleId": "INF-18",
    "subtopicId": "INF-18-005",
    "topic": "Privacidade e proteção de informações institucionais",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma equipe prepara um comunicado público com prazos de atendimento. Todas as escolhas são compatíveis com divulgação responsável, EXCETO:",
    "options": [
      "Informar as datas e os canais úteis ao público.",
      "Conferir autorização e orientação institucional antes de publicar.",
      "Suprimir telefone pessoal sem relação com o aviso.",
      "Publicar toda a base de cidadãos cadastrados por ser órgão público."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Informações necessárias atendem à finalidade do comunicado.",
      "Incorreta: O fluxo formal ajuda a equilibrar transparência e proteção.",
      "Incorreta: Suprimir telefone pessoal não relacionado aos prazos evita divulgar um dado desnecessário; por isso, é uma medida adequada, e não a exceção pedida.",
      "Correta: A natureza pública da instituição não autoriza divulgação irrestrita de dados pessoais."
    ],
    "explanation": "Transparência de atos não equivale à divulgação irrestrita de cadastros pessoais. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: Informações necessárias atendem à finalidade do comunicado.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "A coordenação publicou horários e locais de atendimento, mas não expôs um arquivo completo com telefones e endereços dos cadastrados. A divulgação foi limitada ao objetivo anunciado.",
    "challenge": "Um comunicado institucional precisa informar mudanças no calendário. Qual informação deve permanecer fora do aviso se não contribuir para a finalidade?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
