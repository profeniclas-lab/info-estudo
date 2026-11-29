/** INFO-ESTUDO — INF-20, material pedagógico autoral e defensivo. */
export const INF_20_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-20-001-01",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-001",
    "topic": "Controles de acesso e bloqueio de sessão",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Apagar somente a imagem do monitor significa necessariamente que a sessão do usuário foi bloqueada por senha.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "No balcão de atendimento, contas e sessões precisam ficar protegidas. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação.",
    "challenge": "No tema controles de acesso e bloqueio de sessão, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-001-02",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-001",
    "topic": "Controles de acesso e bloqueio de sessão",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma atendente se afasta por cinco minutos, mas quer manter abertos os aplicativos autorizados. Que operação é adequada?",
    "options": [
      "Enviar senha por mensagem a colega para que acompanhe a estação.",
      "Apenas reduzir o brilho do monitor ao mínimo.",
      "Bloquear a sessão do usuário segundo a política do órgão.",
      "Conceder permissão de administrador para que todos possam retomar tarefas."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Alterar brilho não restringe acesso às aplicações abertas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Bloquear impede uso normal por terceiros e preserva o contexto de trabalho. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Privilégio elevado não é necessário para proteger sessão temporariamente ausente. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Bloqueio de sessão protege o posto sem exigir encerramento dos programas em uso. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Na sala de reuniões, dispositivos exigem configuração segura. Para comparar o problema, o setor emprega a seguinte regra técnica: Bloqueio de sessão protege o posto sem exigir encerramento dos programas em uso.",
    "challenge": "No tema controles de acesso e bloqueio de sessão, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Enviar senha por mensagem a colega para que acompanhe a estação” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-001-03",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-001",
    "topic": "Controles de acesso e bloqueio de sessão",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre controles de acesso físicos e lógicos: I. Bloqueio de sessão exige retomada conforme autenticação configurada. II. Uma chave da sala concede automaticamente direito de consultar qualquer sistema. III. Contas individuais melhoram a rastreabilidade das operações. Qual combinação é correta?",
    "options": [
      "Apenas III.",
      "Apenas I.",
      "I, II e III.",
      "Apenas I e III."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O bloqueio restringe uso até o usuário voltar a autenticar-se. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Identidades distintas permitem associar ações aos respectivos usuários. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Acesso físico e autorização lógica são controles distintos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Controle físico, identidade e sessão possuem escopos diferentes e complementares. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Controle físico, identidade e sessão possuem escopos diferentes e complementares. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva I: O bloqueio restringe uso até o usuário voltar a autenticar-se. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "No setor de contratos, planilhas circulam com permissões restritas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Controle físico, identidade e sessão possuem escopos diferentes e complementares.",
    "challenge": "No tema controles de acesso e bloqueio de sessão, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “Apenas III” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-001-04",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-001",
    "topic": "Controles de acesso e bloqueio de sessão",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São práticas adequadas em computador de atendimento compartilhado, EXCETO:",
    "options": [
      "Sair dos sistemas ao encerrar o turno, conforme instruções.",
      "Bloquear a sessão ao afastar-se temporariamente.",
      "Utilizar credenciais individuais em vez de conta coletiva.",
      "Deixar o monitor desligado e a sessão aberta como proteção suficiente."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Encerramento apropriado evita uso posterior de sessão aberta. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A medida reduz exposição de cadastros abertos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Acesso individual ajuda rastrear responsabilidade e limitar permissões. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Tela desligada não impede necessariamente o uso da sessão por outra pessoa. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Exibição apagada não é substituta de mecanismo de bloqueio ou encerramento de sessão. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Encerramento apropriado evita uso posterior de sessão aberta. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Na coordenação, a equipe organiza backup e continuidade de serviço. Para decidir o problema, o setor emprega a seguinte regra técnica: Exibição apagada não é substituta de mecanismo de bloqueio ou encerramento de sessão.",
    "challenge": "No tema controles de acesso e bloqueio de sessão, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Sair dos sistemas ao encerrar o turno, conforme instruções” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-002-01",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-002",
    "topic": "Atualizações, instalação confiável e permissões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Mesmo que um instalador se chame “Atualização de segurança”, sua origem e autorização devem ser verificadas antes da instalação.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "No balcão de atendimento, contas e sessões precisam ficar protegidas. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização.",
    "challenge": "No tema atualizações, instalação confiável e permissões, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-002-02",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-002",
    "topic": "Atualizações, instalação confiável e permissões",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: atualização de software pode corrigir ______ conhecidas; antes de conceder acesso a arquivos, aplica-se o princípio do ______.",
    "options": [
      "vulnerabilidades; menor privilégio.",
      "fontes tipográficas; acesso universal.",
      "senhas de colegas; compartilhamento aberto.",
      "pastas; maior privilégio."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Correções reduzem falhas conhecidas e privilégios devem atender à necessidade. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A definição não responde ao problema de segurança e acesso universal não é medida proporcional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Não há justificativa para obter credenciais alheias nem distribuir arquivos abertamente. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Atualizar não é operação exclusiva sobre pastas e concessões amplas aumentam risco. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Atualização preventiva e permissões restritas atuam em etapas diferentes do ciclo de proteção. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: A definição não responde ao problema de segurança e acesso universal não é medida proporcional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "Na sala de reuniões, dispositivos exigem configuração segura. Para comparar o problema, o setor emprega a seguinte regra técnica: Atualização preventiva e permissões restritas atuam em etapas diferentes do ciclo de proteção.",
    "challenge": "No tema atualizações, instalação confiável e permissões, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “fontes tipográficas; acesso universal” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-002-03",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-002",
    "topic": "Atualizações, instalação confiável e permissões",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Avalie afirmações sobre programas: I. Manter versões com suporte e correções reduz exposição a falhas conhecidas. II. Toda extensão de navegador aprovada em loja é absolutamente livre de risco. III. Permissões pedidas devem ser coerentes com a função do aplicativo. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "F – F – V.",
      "V – F – F.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar II é F, pois Revisão de loja não garante segurança infalível. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Atualizações podem resolver vulnerabilidades e defeitos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar III é V, pois A avaliação segue o princípio de necessidade e menor privilégio. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A procedência, a versão e as permissões devem ser verificadas conjuntamente. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Sequência V – F – V. A procedência, a versão e as permissões devem ser verificadas conjuntamente. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar II é F, pois Revisão de loja não garante segurança infalível. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "No setor de contratos, planilhas circulam com permissões restritas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. A procedência, a versão e as permissões devem ser verificadas conjuntamente.",
    "challenge": "No tema atualizações, instalação confiável e permissões, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “V – V – V” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-002-04",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-002",
    "topic": "Atualizações, instalação confiável e permissões",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Um setor organiza manutenção de software. Qual opção é inadequada?",
    "options": [
      "Examinar permissões extras solicitadas por extensão nova.",
      "Instalar qualquer pop-up de atualização sem consultar procedência.",
      "Conferir se o programa é autorizado pela política interna.",
      "Atualizar por meio de procedimento oficialmente divulgado."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Permissões excessivas precisam ser justificadas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: A aparência de atualização não comprova legitimidade do programa. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A autorização ajuda proteger ambiente e suporte. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Canal reconhecido reduz risco de instaladores suspeitos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Instaladores não verificados não se tornam confiáveis por alegarem ser uma atualização. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: Permissões excessivas precisam ser justificadas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "Na coordenação, a equipe organiza backup e continuidade de serviço. Para decidir o problema, o setor emprega a seguinte regra técnica: Instaladores não verificados não se tornam confiáveis por alegarem ser uma atualização.",
    "challenge": "No tema atualizações, instalação confiável e permissões, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Examinar permissões extras solicitadas por extensão nova” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-003-01",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-003",
    "topic": "Criptografia, HTTPS e armazenamento protegido",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma conexão HTTPS comprova que o conteúdo publicado pelo site é legítimo e que qualquer informação solicitada deve ser fornecida.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. A classificação oposta confunde operações e seus efeitos técnicos. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "ERRADO: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "No balcão de atendimento, contas e sessões precisam ficar protegidas. Para identificar o problema, o setor emprega a seguinte regra técnica: ERRADO: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página.",
    "challenge": "No tema criptografia, https e armazenamento protegido, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “CERTO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-003-02",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-003",
    "topic": "Criptografia, HTTPS e armazenamento protegido",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Relacione mecanismo a sua função predominante: Coluna I: 1. Criptografia de disco; 2. HTTPS/TLS; 3. Autorização; 4. Backup. Coluna II: A. Protege comunicação entre cliente e serviço; B. Preserva cópias recuperáveis de dados; C. Protege conteúdo armazenado em certas condições de acesso; D. Define quais operações uma conta pode executar. Escolha a associação correta.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–A; 2–C; 3–D; 4–B."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As quatro técnicas lidam com condições diferentes de confidencialidade, acesso e recuperação. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Autorização corresponde a Define quais operações uma conta pode executar, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: HTTPS/TLS corresponde a Protege comunicação entre cliente e serviço, não à definição designada pela letra D. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Criptografia de disco corresponde a Protege conteúdo armazenado em certas condições de acesso, não à definição designada pela letra A. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "As quatro técnicas lidam com condições diferentes de confidencialidade, acesso e recuperação. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: Autorização corresponde a Define quais operações uma conta pode executar, não à definição designada pela letra B. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "Na sala de reuniões, dispositivos exigem configuração segura. Para comparar o problema, o setor emprega a seguinte regra técnica: As quatro técnicas lidam com condições diferentes de confidencialidade, acesso e recuperação.",
    "challenge": "No tema criptografia, https e armazenamento protegido, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “1–C; 2–A; 3–B; 4–D” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-003-03",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-003",
    "topic": "Criptografia, HTTPS e armazenamento protegido",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere proteção de informações: I. HTTPS não garante sozinho a honestidade da página acessada. II. Criptografia de disco substitui controle de compartilhamento de arquivos. III. Uma conta pode autenticar-se com sucesso e não ter autorização para certo arquivo. Qual combinação é correta?",
    "options": [
      "Apenas III.",
      "Apenas I e III.",
      "I, II e III.",
      "Apenas I."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Proteção do transporte não equivale a avaliação do conteúdo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Criptografia, TLS e permissões são mecanismos complementares, não equivalentes. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: A cifragem armazenada não impede necessariamente exposição por usuário autorizado. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Autenticação e autorização têm objetivos distintos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Criptografia, TLS e permissões são mecanismos complementares, não equivalentes. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva I: Proteção do transporte não equivale a avaliação do conteúdo. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "No setor de contratos, planilhas circulam com permissões restritas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Criptografia, TLS e permissões são mecanismos complementares, não equivalentes.",
    "challenge": "No tema criptografia, https e armazenamento protegido, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “Apenas III” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-003-04",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-003",
    "topic": "Criptografia, HTTPS e armazenamento protegido",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Ao compartilhar documentos institucionais, qual afirmação é incorreta?",
    "options": [
      "HTTPS pode proteger o trânsito dos dados entre cliente e servidor.",
      "Um link em HTTPS ainda deve ter o domínio e finalidade conferidos.",
      "Criptografia do armazenamento pode reduzir exposição em caso de perda de dispositivo.",
      "Criptografia do disco dispensa revisar quem tem acesso ao link."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O protocolo utiliza TLS para proteger a comunicação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Conexão segura não prova conteúdo verdadeiro. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A proteção depende de chaves e do estado do equipamento. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Um usuário com acesso autorizado ainda pode compartilhar indevidamente dados. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Proteção de dados em repouso não substitui restrições de acesso ao arquivo compartilhado. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: O protocolo utiliza TLS para proteger a comunicação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "Na coordenação, a equipe organiza backup e continuidade de serviço. Para decidir o problema, o setor emprega a seguinte regra técnica: Proteção de dados em repouso não substitui restrições de acesso ao arquivo compartilhado.",
    "challenge": "No tema criptografia, https e armazenamento protegido, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “HTTPS pode proteger o trânsito dos dados entre cliente e servidor” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-004-01",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-004",
    "topic": "Backup, restauração e continuidade do trabalho",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Testes controlados de restauração são úteis porque a simples existência de arquivos de backup não comprova que poderão ser recuperados.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "No balcão de atendimento, contas e sessões precisam ficar protegidas. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades.",
    "challenge": "No tema backup, restauração e continuidade do trabalho, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-004-02",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-004",
    "topic": "Backup, restauração e continuidade do trabalho",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma pasta sincronizada remove a versão local assim que o arquivo é apagado na nuvem. Qual controle ajuda a recuperar exclusões acidentais?",
    "options": [
      "Apenas ativar sincronização mais rápida entre dispositivos.",
      "Backup independente com retenção e possibilidade de restauração de versão anterior.",
      "Trocar automaticamente todos os documentos para extensão .txt.",
      "Alterar a cor da pasta no Explorador de Arquivos."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A propagação mais rápida pode replicar a exclusão sem preservar histórico. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Uma cópia histórica protegida permite voltar a ponto adequado antes da exclusão. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Mudar formatos não garante cópia histórica nem recuperação. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A apresentação visual não cria versões recuperáveis. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Recuperação depende de cópias e versões, não somente do espelhamento entre dispositivos. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: A propagação mais rápida pode replicar a exclusão sem preservar histórico. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "Na sala de reuniões, dispositivos exigem configuração segura. Para comparar o problema, o setor emprega a seguinte regra técnica: Recuperação depende de cópias e versões, não somente do espelhamento entre dispositivos.",
    "challenge": "No tema backup, restauração e continuidade do trabalho, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “Apenas ativar sincronização mais rápida entre dispositivos” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-004-03",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-004",
    "topic": "Backup, restauração e continuidade do trabalho",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Analise continuidade de atividades: I. Restauração é operação diferente da criação de backup. II. Uma cópia desatualizada atende automaticamente qualquer necessidade de negócio. III. Prioridades de retorno dependem da criticidade dos serviços do órgão. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "F – F – V.",
      "V – F – F.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Criar cópia e recuperar dados a partir dela são etapas distintas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação erra ao avaliar III é V, pois Plano de continuidade deve considerar necessidades e riscos institucionais. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Cópias, testes e prioridades operacionais se complementam. O fundamento corresponde exatamente à situação e ao comando da questão."
    ],
    "explanation": "Sequência V – F – V. Cópias, testes e prioridades operacionais se complementam. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "No setor de contratos, planilhas circulam com permissões restritas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Sequência V – F – V. Cópias, testes e prioridades operacionais se complementam.",
    "challenge": "No tema backup, restauração e continuidade do trabalho, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “V – V – V” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-004-04",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-004",
    "topic": "Backup, restauração e continuidade do trabalho",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São medidas adequadas para continuidade administrativa, EXCETO:",
    "options": [
      "Supor que um único diretório sincronizado é sempre backup independente.",
      "Verificar periodicamente a restauração de arquivos importantes.",
      "Definir atividades prioritárias para momentos de indisponibilidade.",
      "Manter política de cópias coerente com a frequência das alterações."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Sincronização pode espelhar erros ou exclusões sem retenção suficiente. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: Testes mostram se a cópia pode ser utilizada. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Continuidade também envolve processos e pessoas. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A atualização dos dados influencia periodicidade e retenção. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Espelhamento simples não garante cópia separada para recuperação histórica. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: Testes mostram se a cópia pode ser utilizada. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "Na coordenação, a equipe organiza backup e continuidade de serviço. Para decidir o problema, o setor emprega a seguinte regra técnica: Espelhamento simples não garante cópia separada para recuperação histórica.",
    "challenge": "No tema backup, restauração e continuidade do trabalho, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Verificar periodicamente a restauração de arquivos importantes” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-005-01",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-005",
    "topic": "Dados pessoais, compartilhamento e boas práticas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma planilha com nomes e informações identificáveis pode conter dados pessoais mesmo quando não há CPF dos titulares.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "CERTO: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. A classificação oposta confunde operações e seus efeitos técnicos. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "No balcão de atendimento, contas e sessões precisam ficar protegidas. Para identificar o problema, o setor emprega a seguinte regra técnica: CERTO: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações.",
    "challenge": "No tema dados pessoais, compartilhamento e boas práticas, como você aplicaria o critério ao identificar uma ocorrência semelhante? Compare com o erro conceitual representado por “ERRADO” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-005-02",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-005",
    "topic": "Dados pessoais, compartilhamento e boas práticas",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: um compartilhamento seguro deve limitar ______ de acesso e conferir a ______ de uso das informações.",
    "options": [
      "extensões; posição da janela.",
      "permissões; finalidade.",
      "quantidade de cores; resolução.",
      "tamanho dos ícones; velocidade."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Extensão e layout da janela não substituem avaliação de permissões. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Direitos de acesso e finalidade adequada orientam o compartilhamento. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A aparência da planilha não determina proteção de dados. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Configuração visual ou velocidade de rede não define finalidade. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Acesso proporcional e finalidade legítima devem orientar a divulgação de dados. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: Extensão e layout da janela não substituem avaliação de permissões. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Na sala de reuniões, dispositivos exigem configuração segura. Para comparar o problema, o setor emprega a seguinte regra técnica: Acesso proporcional e finalidade legítima devem orientar a divulgação de dados.",
    "challenge": "No tema dados pessoais, compartilhamento e boas práticas, como você aplicaria o critério ao comparar uma ocorrência semelhante? Compare com o erro conceitual representado por “extensões; posição da janela” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-005-03",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-005",
    "topic": "Dados pessoais, compartilhamento e boas práticas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue práticas com arquivos pessoais: I. Uma coluna oculta pode continuar armazenada no arquivo. II. Compartilhar como leitor em vez de editor pode reduzir permissões indevidas. III. Qualquer link aberto é mais seguro que restrição a pessoas autorizadas. Qual combinação é correta?",
    "options": [
      "Apenas I.",
      "Apenas I e II.",
      "I, II e III.",
      "Apenas II."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: A visualização concede menos operações quando não há necessidade de edição. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Minimização e restrição de compartilhamento dependem da finalidade de acesso. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Link irrestrito pode ampliar exposição indevida dos dados. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Ocultar muda a exibição, não remove necessariamente o conteúdo. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Minimização e restrição de compartilhamento dependem da finalidade de acesso. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: A visualização concede menos operações quando não há necessidade de edição. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "No setor de contratos, planilhas circulam com permissões restritas. Para avaliar o problema, o setor emprega a seguinte regra técnica: Minimização e restrição de compartilhamento dependem da finalidade de acesso.",
    "challenge": "No tema dados pessoais, compartilhamento e boas práticas, como você aplicaria o critério ao avaliar uma ocorrência semelhante? Compare com o erro conceitual representado por “Apenas I” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-20-005-04",
    "moduleId": "INF-20",
    "subtopicId": "INF-20-005",
    "topic": "Dados pessoais, compartilhamento e boas práticas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma comissão compartilha planilha com dados do público. Qual ação é inadequada?",
    "options": [
      "Verificar destinatários e política de compartilhamento do órgão.",
      "Apenas ocultar abas sensíveis e publicar o arquivo em link aberto.",
      "Avaliar campos desnecessários antes de distribuir uma cópia.",
      "Conceder leitura quando não é necessário modificar dados."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Público autorizado deve ser compatível com finalidade institucional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Correta: Abas ocultas normalmente permanecem no arquivo e link aberto amplia acesso. O fundamento corresponde exatamente à situação e ao comando da questão.",
      "Incorreta: A minimização reduz exposição sem finalidade. A distinção técnica indicada torna essa resposta inadequada ao comando.",
      "Incorreta: Restringir poderes atende ao princípio do menor privilégio. A distinção técnica indicada torna essa resposta inadequada ao comando."
    ],
    "explanation": "Ocultar não equivale a retirar dados do arquivo nem define público autorizado. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários. Essa distinção modifica o procedimento que a equipe deve adotar para não confundir as funções avaliadas.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: Público autorizado deve ser compatível com finalidade institucional. A distinção técnica indicada torna essa resposta inadequada ao comando.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Na coordenação, a equipe organiza backup e continuidade de serviço. Para decidir o problema, o setor emprega a seguinte regra técnica: Ocultar não equivale a retirar dados do arquivo nem define público autorizado.",
    "challenge": "No tema dados pessoais, compartilhamento e boas práticas, como você aplicaria o critério ao decidir uma ocorrência semelhante? Compare com o erro conceitual representado por “Verificar destinatários e política de compartilhamento do órgão” e apresente uma consequência prática.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
