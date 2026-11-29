/** INFO-ESTUDO — INF-18, material pedagógico autoral e defensivo. */
export const INF_18_QUESTIONS = Object.freeze([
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
      "Correta: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "No setor de matrículas, a equipe avalia quem pode consultar registros. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Indisponibilidade significa que usuários autorizados não conseguem usar o serviço quando precisam; não comprova violação das outras propriedades.",
    "challenge": "No tema confidencialidade, integridade e disponibilidade, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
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
      "Incorreta: A exposição não depende do formato e não caracteriza alteração de tipo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: O problema descrito não é impossibilidade de acesso pelos autorizados. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Confidencialidade diz respeito ao acesso e à divulgação permitidos. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Enviar uma cópia não implica necessariamente alterar o conteúdo. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "O evento mais direto é vazamento de informações, mesmo sem modificação ou interrupção do sistema. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: A exposição não depende do formato e não caracteriza alteração de tipo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "Na gestão de pessoal, profissionais precisam distinguir identidade e autorização. Para comparar o problema, o setor emprega a seguinte regra técnica: O evento mais direto é vazamento de informações, mesmo sem modificação ou interrupção do sistema.",
    "challenge": "No tema confidencialidade, integridade e disponibilidade, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Autenticidade do formato PDF, pois divulgação altera o tipo do arquivo” e apresente uma consequência prática.",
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
      "Correta: A tríade classifica natureza do dano; o mesmo incidente pode afetar mais de uma propriedade. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A propriedade limita divulgação sem autorização. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar III é F, pois Indisponibilidade, isoladamente, não comprova alteração de autenticidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar II é V, pois A correção e completude dos dados são propriedades de integridade. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Sequência V – V – F. A tríade classifica natureza do dano; o mesmo incidente pode afetar mais de uma propriedade. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois A propriedade limita divulgação sem autorização. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "Na direção acadêmica, a proteção da conta deve respeitar as normas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – V – F. A tríade classifica natureza do dano; o mesmo incidente pode afetar mais de uma propriedade.",
    "challenge": "No tema confidencialidade, integridade e disponibilidade, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “F – V – F” e apresente uma consequência prática.",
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
      "Correta: O fato descrito é divulgação indevida; operação normal não demonstra perda de disponibilidade. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Serviço fora do ar impede acesso quando necessário. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Exposição inadequada ameaça sigilo e controle de divulgação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Mudança indevida compromete fidelidade do registro. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Não se deve classificar o acesso indevido como perda de disponibilidade apenas porque há risco de segurança. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
    "trap": "Evite o erro conceitual: Serviço fora do ar impede acesso quando necessário. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
    "newExample": "No protocolo, serviços e backups são avaliados conforme prioridades. Para decidir o problema, o setor emprega a seguinte regra técnica: Não se deve classificar o acesso indevido como perda de disponibilidade apenas porque há risco de segurança.",
    "challenge": "No tema confidencialidade, integridade e disponibilidade, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Disponibilidade — interrupção de acesso ao sistema durante atendimento” e apresente uma consequência prática.",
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
      "Correta: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "No setor de matrículas, a equipe avalia quem pode consultar registros. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Login confirma a identidade, mas exclusão exige permissão específica e respeito ao menor privilégio.",
    "challenge": "No tema autenticação, autorização e princípio do menor privilégio, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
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
      "Correta: Identificar usuário e conceder operações são funções separadas. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Troca conceitos: autorização verifica o que pode fazer, não quem entrou. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Auditoria registra acontecimentos e backup recupera dados, não define acesso. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: São medidas de proteção de dados, não substituem identidade e permissão. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "A autenticação antecede, em geral, a verificação das permissões de operação. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: Troca conceitos: autorização verifica o que pode fazer, não quem entrou. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "Na gestão de pessoal, profissionais precisam distinguir identidade e autorização. Para comparar o problema, o setor emprega a seguinte regra técnica: A autenticação antecede, em geral, a verificação das permissões de operação.",
    "challenge": "No tema autenticação, autorização e princípio do menor privilégio, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “autorização; autenticação” e apresente uma consequência prática.",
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
      "Correta: Identidade, permissão e registro têm papéis complementares. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Auditoria apoia rastreabilidade das ações. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Autorização pode limitar operações por perfil. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Identidade, permissão e registro têm papéis complementares. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "Na direção acadêmica, a proteção da conta deve respeitar as normas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Identidade, permissão e registro têm papéis complementares.",
    "challenge": "No tema autenticação, autorização e princípio do menor privilégio, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “I, II e III” e apresente uma consequência prática.",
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
    "stem": "Um órgão revisa permissões de contas após mudança de setor. Qual conduta NÃO segue o menor privilégio?",
    "options": [
      "Retirar a permissão de editar cadastros do setor antigo.",
      "Manter leitura apenas das informações necessárias à nova função.",
      "Atribuir permissão de administrador a todos os usuários por conveniência.",
      "Registrar aprovações sensíveis conforme regras de auditoria."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A mudança de função pode exigir revogação de direito antigo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Acesso proporcional atende à necessidade institucional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Poderes amplos indiscriminados violam a restrição por necessidade. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: O registro auxilia rastreabilidade, sem autorizar permissões amplas. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Permissões administrativas generalizadas não se justificam por facilidade de atendimento. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
    "trap": "Evite o erro conceitual: A mudança de função pode exigir revogação de direito antigo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
    "newExample": "No protocolo, serviços e backups são avaliados conforme prioridades. Para decidir o problema, o setor emprega a seguinte regra técnica: Permissões administrativas generalizadas não se justificam por facilidade de atendimento.",
    "challenge": "No tema autenticação, autorização e princípio do menor privilégio, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Retirar a permissão de editar cadastros do setor antigo” e apresente uma consequência prática.",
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
      "Incorreta: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "No setor de matrículas, a equipe avalia quem pode consultar registros. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: Senha e perguntas secretas pertencem ao conhecimento, mesmo quando são três informações diferentes.",
    "challenge": "No tema senhas, gerenciadores e autenticação multifator, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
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
      "Incorreta: MFA corresponde a Combina categorias de fatores de identificação, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Gerenciador de senhas corresponde a Auxilia a guardar credenciais distintas conforme política, não à definição designada pela letra D. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: As quatro práticas protegem dimensões distintas: segredo, armazenamento, identidade e autorização. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Senha exclusiva corresponde a Reduz repercussão do vazamento de uma conta sobre outra, não à definição designada pela letra A. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "As quatro práticas protegem dimensões distintas: segredo, armazenamento, identidade e autorização. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: MFA corresponde a Combina categorias de fatores de identificação, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "Na gestão de pessoal, profissionais precisam distinguir identidade e autorização. Para comparar o problema, o setor emprega a seguinte regra técnica: As quatro práticas protegem dimensões distintas: segredo, armazenamento, identidade e autorização.",
    "challenge": "No tema senhas, gerenciadores e autenticação multifator, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “1–C; 2–A; 3–B; 4–D” e apresente uma consequência prática.",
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
      "Incorreta: A combinação erra ao avaliar III é V, pois A ferramenta reduz a necessidade de memorizar várias combinações. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar I é V, pois A exclusividade reduz reutilização em caso de vazamento. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Senhas exclusivas e MFA são controles complementares; nunca se compartilha código por solicitação inesperada. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação erra ao avaliar II é F, pois A aparência visual não autoriza compartilhar o fator de autenticação. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Sequência V – F – V. Senhas exclusivas e MFA são controles complementares; nunca se compartilha código por solicitação inesperada. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar III é V, pois A ferramenta reduz a necessidade de memorizar várias combinações. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "Na direção acadêmica, a proteção da conta deve respeitar as normas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. Senhas exclusivas e MFA são controles complementares; nunca se compartilha código por solicitação inesperada.",
    "challenge": "No tema senhas, gerenciadores e autenticação multifator, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “V – F – F” e apresente uma consequência prática.",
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
    "stem": "Quanto à proteção de credenciais, identifique a recomendação inadequada:",
    "options": [
      "Conceder código temporário a quem afirma ser da TI para provar confiança.",
      "Confirmar solicitações inesperadas de autenticação por canal oficial.",
      "Utilizar gerenciador aprovado pela organização quando permitido.",
      "Usar combinações exclusivas para contas diferentes."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Códigos de autenticação pertencem ao fluxo da conta e não devem ser entregues a solicitantes. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A conferência reduz risco de manipulação por mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Um gerenciador confiável pode auxiliar a manter senhas fortes e distintas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Evita que um vazamento exponha outras contas reutilizadas. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Compartilhar código temporário é diferente de autenticar-se no serviço legítimo. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
    "trap": "Evite o erro conceitual: A conferência reduz risco de manipulação por mensagem. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
    "newExample": "No protocolo, serviços e backups são avaliados conforme prioridades. Para decidir o problema, o setor emprega a seguinte regra técnica: Compartilhar código temporário é diferente de autenticar-se no serviço legítimo.",
    "challenge": "No tema senhas, gerenciadores e autenticação multifator, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Confirmar solicitações inesperadas de autenticação por canal oficial” e apresente uma consequência prática.",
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
      "Correta: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "No setor de matrículas, a equipe avalia quem pode consultar registros. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Sincronizar replica alterações, enquanto backup precisa permitir recuperação de pontos adequados do histórico.",
    "challenge": "No tema atualizações, cópias de segurança e proteção de dados, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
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
      "Incorreta: Indicador de sincronização não assegura cópia histórica recuperável. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Suspender correções aumenta exposição e não testa cópias. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Mudar a extensão não demonstra integridade nem recuperabilidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: O teste observa se os dados podem ser efetivamente recuperados. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Uma cópia só cumpre sua função se os dados necessários forem recuperáveis quando exigidos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Indicador de sincronização não assegura cópia histórica recuperável. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "Na gestão de pessoal, profissionais precisam distinguir identidade e autorização. Para comparar o problema, o setor emprega a seguinte regra técnica: Uma cópia só cumpre sua função se os dados necessários forem recuperáveis quando exigidos.",
    "challenge": "No tema atualizações, cópias de segurança e proteção de dados, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Considerar suficiente a existência de ícone de nuvem verde” e apresente uma consequência prática.",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: O espelhamento pode propagar exclusões sem retenção histórica. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: O ensaio verifica acesso e consistência da cópia. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Correções reduzem exposição a falhas previamente identificadas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Atualização previne falhas conhecidas; backup e restauração apoiam recuperação após perda de dados. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Atualização previne falhas conhecidas; backup e restauração apoiam recuperação após perda de dados. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva III: O espelhamento pode propagar exclusões sem retenção histórica. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "Na direção acadêmica, a proteção da conta deve respeitar as normas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Atualização previne falhas conhecidas; backup e restauração apoiam recuperação após perda de dados.",
    "challenge": "No tema atualizações, cópias de segurança e proteção de dados, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “I, II e III” e apresente uma consequência prática.",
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
    "stem": "Uma unidade organiza sua rotina de proteção de dados. Qual prática representa erro?",
    "options": [
      "Limitar quem acessa e altera as cópias de segurança.",
      "Planejar a periodicidade das cópias segundo a frequência das mudanças.",
      "Desativar correções de segurança por possuir backup atualizado.",
      "Testar periodicamente a restauração de arquivos relevantes."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Restringir acesso também protege os arquivos de recuperação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A periodicidade deve acompanhar o risco e a necessidade operacional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Backup não corrige vulnerabilidades e não substitui atualização. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Teste ajuda a comprovar que os arquivos podem voltar a ser usados. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Possuir cópia não dispensa correções nem outros controles preventivos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
    "trap": "Evite o erro conceitual: Restringir acesso também protege os arquivos de recuperação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
    "newExample": "No protocolo, serviços e backups são avaliados conforme prioridades. Para decidir o problema, o setor emprega a seguinte regra técnica: Possuir cópia não dispensa correções nem outros controles preventivos.",
    "challenge": "No tema atualizações, cópias de segurança e proteção de dados, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Limitar quem acessa e altera as cópias de segurança” e apresente uma consequência prática.",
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
      "Incorreta: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "No setor de matrículas, a equipe avalia quem pode consultar registros. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: Dado relacionado à pessoa natural identificada ou identificável pode ser pessoal mesmo sem CPF.",
    "challenge": "No tema privacidade e proteção de informações institucionais, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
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
      "Incorreta: O tipo de arquivo não justifica divulgação excessiva de informações pessoais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Finalidade e necessidade orientam seleção de dados e destinatários. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A aparência não substitui avaliação de finalidade e necessidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Características de equipamento e quantidade de colunas não definem autorização. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "A proteção de informações deve ser proporcional à tarefa legítima e ao público autorizado. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: O tipo de arquivo não justifica divulgação excessiva de informações pessoais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "Na gestão de pessoal, profissionais precisam distinguir identidade e autorização. Para comparar o problema, o setor emprega a seguinte regra técnica: A proteção de informações deve ser proporcional à tarefa legítima e ao público autorizado.",
    "challenge": "No tema privacidade e proteção de informações institucionais, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “extensão; máximo possível” e apresente uma consequência prática.",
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
      "Incorreta: A combinação erra ao avaliar I é V, pois A identificação não depende exclusivamente de CPF. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar III é F, pois A relação com pessoa identificável continua relevante, observadas regras legais específicas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar II é V, pois Minimização reduz tratamento desnecessário de dados. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Dado pessoal depende de relação com pessoa identificável; a divulgação exige base e finalidade apropriadas. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Sequência V – V – F. Dado pessoal depende de relação com pessoa identificável; a divulgação exige base e finalidade apropriadas. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar I é V, pois A identificação não depende exclusivamente de CPF. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "Na direção acadêmica, a proteção da conta deve respeitar as normas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – V – F. Dado pessoal depende de relação com pessoa identificável; a divulgação exige base e finalidade apropriadas.",
    "challenge": "No tema privacidade e proteção de informações institucionais, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “F – V – F” e apresente uma consequência prática.",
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
    "stem": "Uma equipe prepara comunicado público com prazos de atendimento. Qual escolha é inadequada?",
    "options": [
      "Informar as datas e os canais úteis ao público.",
      "Conferir autorização e orientação institucional antes de publicar.",
      "Suprimir telefone pessoal sem relação com o aviso.",
      "Publicar toda a base de cidadãos cadastrados por ser órgão público."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Informações necessárias atendem à finalidade do comunicado. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: O fluxo formal ajuda a equilibrar transparência e proteção. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Evitar campo desnecessário reduz exposição. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A natureza pública da instituição não autoriza divulgação irrestrita de dados pessoais. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Transparência de atos não equivale à divulgação irrestrita de cadastros pessoais. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
    "trap": "Evite o erro conceitual: Informações necessárias atendem à finalidade do comunicado. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
    "newExample": "No protocolo, serviços e backups são avaliados conforme prioridades. Para decidir o problema, o setor emprega a seguinte regra técnica: Transparência de atos não equivale à divulgação irrestrita de cadastros pessoais.",
    "challenge": "No tema privacidade e proteção de informações institucionais, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Informar as datas e os canais úteis ao público” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
