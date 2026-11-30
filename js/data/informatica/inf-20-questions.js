/** INFO-ESTUDO — INF-20, material pedagógico autoral e defensivo. */
export const INF_20_QUESTIONS = Object.freeze(
[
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
      "Incorreta: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação."
    ],
    "explanation": "ERRADO: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Apagar a exibição não equivale a acionar o controle de bloqueio e nova autenticação. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Uma estação ficou com a tela apagada, mas a conta continuou ativa sem exigir autenticação ao retorno. O setor adotou bloqueio efetivo de sessão ao afastar-se.",
    "challenge": "Um monitor desligado oculta a imagem, mas alguém pode interagir com o computador. Qual controle impede o uso da sessão já autenticada?",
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
      "Incorreta: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido.",
      "Incorreta: Alterar brilho não restringe acesso às aplicações abertas.",
      "Correta: Bloquear impede uso normal por terceiros e preserva o contexto de trabalho.",
      "Incorreta: Privilégio elevado não é necessário para proteger sessão temporariamente ausente."
    ],
    "explanation": "Bloqueio de sessão protege o posto sem exigir encerramento dos programas em uso. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Uma atendente bloqueou o computador durante uma pausa e retomou suas tarefas após desbloquear a sessão. Não precisou encerrar os aplicativos.",
    "challenge": "Um servidor precisa ausentar-se por poucos minutos sem perder rascunhos abertos. Qual ação preserva o trabalho e reduz acesso indevido?",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O bloqueio restringe uso até o usuário voltar a autenticar-se.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Identidades distintas permitem associar ações aos respectivos usuários.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Acesso físico e autorização lógica são controles distintos.",
      "Correta: Controle físico, identidade e sessão possuem escopos diferentes e complementares."
    ],
    "explanation": "Controle físico, identidade e sessão possuem escopos diferentes e complementares. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva I: O bloqueio restringe uso até o usuário voltar a autenticar-se.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Um armário trancado protegia documentos físicos, mas não definia quem poderia ler os registros eletrônicos. A organização manteve controle de contas individuais.",
    "challenge": "Um funcionário possui chave da sala de atendimento. Isso lhe dá autorização para consultar prontuários digitais? Diferencie as permissões envolvidas.",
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
      "Incorreta: Encerramento apropriado evita uso posterior de sessão aberta.",
      "Incorreta: A medida reduz exposição de cadastros abertos.",
      "Incorreta: Acesso individual ajuda rastrear responsabilidade e limitar permissões.",
      "Correta: Tela desligada não impede necessariamente o uso da sessão por outra pessoa."
    ],
    "explanation": "Exibição apagada não é substituta de mecanismo de bloqueio ou encerramento de sessão. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
    "trap": "Evite o erro conceitual: Encerramento apropriado evita uso posterior de sessão aberta.",
    "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
    "newExample": "Em um balcão de atendimento, cada funcionário usou uma conta própria e bloqueou a sessão ao se afastar; apagar apenas a tela não foi considerado proteção suficiente.",
    "challenge": "Um computador é revezado entre turnos. Como reduzir a chance de o próximo usuário encontrar a sessão anterior ainda aberta?",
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
      "Correta: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização."
    ],
    "explanation": "CERTO: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: O nome não autentica origem nem necessidade; instalação deve respeitar fonte confiável e autorização.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "Um anúncio ofereceu atualização urgente de aplicativo, mas o setor baixou a versão permitida pelo procedimento oficial, não pelo pop-up. A aparência do aviso não bastou.",
    "challenge": "Um instalador usa o nome 'correção de segurança', porém a origem é desconhecida. Que verificação deve ocorrer antes da execução?",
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
      "Correta: Correções reduzem falhas conhecidas e privilégios devem atender à necessidade.",
      "Incorreta: A definição não responde ao problema de segurança e acesso universal não é medida proporcional.",
      "Incorreta: Não há justificativa para obter credenciais alheias nem distribuir arquivos abertamente.",
      "Incorreta: Atualizar não é operação exclusiva sobre pastas e concessões amplas aumentam risco."
    ],
    "explanation": "Atualização preventiva e permissões restritas atuam em etapas diferentes do ciclo de proteção. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: A definição não responde ao problema de segurança e acesso universal não é medida proporcional.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "A equipe atualizou programas com suporte e revisou as permissões de uma extensão de navegador. Corrigir falhas conhecidas e limitar acesso são controles complementares.",
    "challenge": "Uma extensão de calendário solicita acesso a todos os arquivos do órgão. Que princípio orienta a revisão dessa permissão?",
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
      "Incorreta: A combinação erra ao avaliar II é F, pois Revisão de loja não garante segurança infalível.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Atualizações podem resolver vulnerabilidades e defeitos.",
      "Incorreta: A combinação erra ao avaliar III é V, pois A avaliação segue o princípio de necessidade e menor privilégio.",
      "Correta: A procedência, a versão e as permissões devem ser verificadas conjuntamente."
    ],
    "explanation": "Sequência V – F – V. A procedência, a versão e as permissões devem ser verificadas conjuntamente. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar II é F, pois Revisão de loja não garante segurança infalível.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "Após aplicar uma atualização homologada, o administrador verificou que o navegador continuava com apenas as extensões necessárias. Instalação legítima não implica conceder todo acesso solicitado.",
    "challenge": "Uma ferramenta recebe atualizações frequentes, mas está fora da lista de programas autorizados. Que outros critérios precisam ser considerados?",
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
    "stem": "Um setor organiza a manutenção de software. São condutas adequadas para atualizar programas, EXCETO:",
    "options": [
      "Examinar permissões extras solicitadas por extensão nova.",
      "Instalar qualquer pop-up de atualização sem consultar procedência.",
      "Conferir se o programa é autorizado pela política interna.",
      "Atualizar por meio de procedimento oficialmente divulgado."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Permissões excessivas precisam ser justificadas.",
      "Correta: A aparência de atualização não comprova legitimidade do programa.",
      "Incorreta: A autorização ajuda proteger ambiente e suporte.",
      "Incorreta: Canal reconhecido reduz risco de instaladores suspeitos."
    ],
    "explanation": "Instaladores não verificados não se tornam confiáveis por alegarem ser uma atualização. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
    "trap": "Evite o erro conceitual: Permissões excessivas precisam ser justificadas.",
    "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
    "newExample": "O departamento utilizou o catálogo oficial de programas para atualizações e não aceitou instaladores de janelas inesperadas. Essa escolha reduz risco de origem não verificada.",
    "challenge": "Se o computador mostrar um aviso solicitando instalação imediata fora do canal oficial, como você confirma a necessidade com a TI?",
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
      "Incorreta: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Correta: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página."
    ],
    "explanation": "ERRADO: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: HTTPS protege características da comunicação e validação do domínio, mas não comprova finalidade legítima da página. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "O acesso ao portal utilizava HTTPS, mas o texto da página continha orientações fraudulentas. A criptografia da conexão não validava o conteúdo publicado.",
    "challenge": "Um cidadão pergunta se um site é honesto porque aparece um cadeado. Qual garantia o HTTPS oferece e qual garantia ele não oferece?",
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
      "Correta: As quatro técnicas lidam com condições diferentes de confidencialidade, acesso e recuperação.",
      "Incorreta: Autorização corresponde a Define quais operações uma conta pode executar, não à definição designada pela letra B.",
      "Incorreta: HTTPS/TLS corresponde a Protege comunicação entre cliente e serviço, não à definição designada pela letra D.",
      "Incorreta: Criptografia de disco corresponde a Protege conteúdo armazenado em certas condições de acesso, não à definição designada pela letra A."
    ],
    "explanation": "As quatro técnicas lidam com condições diferentes de confidencialidade, acesso e recuperação. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: Autorização corresponde a Define quais operações uma conta pode executar, não à definição designada pela letra B.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "O notebook institucional tinha disco criptografado para proteger dados em caso de perda; o sistema também aplicava permissões e mantinha cópias recuperáveis.",
    "challenge": "Um dispositivo com armazenamento criptografado é roubado. Que outro controle continua relevante para o acesso de usuários a documentos em nuvem?",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Proteção do transporte não equivale a avaliação do conteúdo.",
      "Correta: Criptografia, TLS e permissões são mecanismos complementares, não equivalentes.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: A cifragem armazenada não impede necessariamente exposição por usuário autorizado.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Autenticação e autorização têm objetivos distintos."
    ],
    "explanation": "Criptografia, TLS e permissões são mecanismos complementares, não equivalentes. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva I: Proteção do transporte não equivale a avaliação do conteúdo.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "Um sistema transmitiu dados via HTTPS, mas um link compartilhado permaneceu acessível a destinatários indevidos. O problema era autorização, não ausência de criptografia no transporte.",
    "challenge": "Um relatório está protegido por HTTPS e armazenado em disco criptografado. Como um link público ainda pode comprometer o sigilo?",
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
    "stem": "Ao compartilhar documentos institucionais, são afirmações tecnicamente corretas, EXCETO:",
    "options": [
      "HTTPS pode proteger o trânsito dos dados entre cliente e servidor.",
      "Um link em HTTPS ainda deve ter o domínio e finalidade conferidos.",
      "Criptografia do armazenamento pode reduzir exposição em caso de perda de dispositivo.",
      "Criptografia do disco dispensa revisar quem tem acesso ao link."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O protocolo utiliza TLS para proteger a comunicação.",
      "Incorreta: Conexão segura não prova conteúdo verdadeiro.",
      "Incorreta: A proteção depende de chaves e do estado do equipamento.",
      "Correta: Um usuário com acesso autorizado ainda pode compartilhar indevidamente dados."
    ],
    "explanation": "Proteção de dados em repouso não substitui restrições de acesso ao arquivo compartilhado. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
    "trap": "Evite o erro conceitual: O protocolo utiliza TLS para proteger a comunicação.",
    "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
    "newExample": "O setor revisou destinatários de um arquivo e as permissões do link, mesmo sabendo que os computadores tinham criptografia de disco. Os controles atuam em camadas distintas.",
    "challenge": "Se todos os laptops da equipe tiverem disco criptografado, é correto abrir acesso de edição irrestrito aos relatórios compartilhados? Por quê?",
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
      "Correta: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades."
    ],
    "explanation": "CERTO: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: Verificar a recuperação mostra se os arquivos têm integridade, acesso e adequação às necessidades.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "Uma cópia foi criada no servidor, mas o setor só confiou no procedimento após restaurar o arquivo em teste controlado e comparar o conteúdo recuperado.",
    "challenge": "Que informação um teste de restauração revela que o simples registro 'backup concluído' não fornece?",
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
      "Incorreta: A propagação mais rápida pode replicar a exclusão sem preservar histórico.",
      "Correta: Uma cópia histórica protegida permite voltar a ponto adequado antes da exclusão.",
      "Incorreta: Mudar formatos não garante cópia histórica nem recuperação.",
      "Incorreta: A apresentação visual não cria versões recuperáveis."
    ],
    "explanation": "Recuperação depende de cópias e versões, não somente do espelhamento entre dispositivos. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: A propagação mais rápida pode replicar a exclusão sem preservar histórico.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "A sincronização removeu um arquivo de todos os dispositivos. A equipe recorreu a versões retidas por uma solução de backup separada, segundo a política de continuidade.",
    "challenge": "Uma planilha foi substituída por engano e sincronizada. Como uma versão de recuperação independente poderia resolver a perda?",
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
      "Incorreta: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes.",
      "Incorreta: A combinação erra ao avaliar I é V, pois Criar cópia e recuperar dados a partir dela são etapas distintas.",
      "Incorreta: A combinação erra ao avaliar III é V, pois Plano de continuidade deve considerar necessidades e riscos institucionais.",
      "Correta: Cópias, testes e prioridades operacionais se complementam."
    ],
    "explanation": "Sequência V – F – V. Cópias, testes e prioridades operacionais se complementam. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "Um setor definiu que seus registros mais críticos deveriam poder ser recuperados em prazo compatível com o atendimento. Um backup antigo ou inacessível poderia não atender à necessidade.",
    "challenge": "Dois departamentos possuem cópias, mas só um testou o tempo de restauração. Que aspecto do plano de continuidade ainda deve ser verificado no outro?",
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
      "Correta: Sincronização pode espelhar erros ou exclusões sem retenção suficiente.",
      "Incorreta: Testes mostram se a cópia pode ser utilizada.",
      "Incorreta: Continuidade também envolve processos e pessoas.",
      "Incorreta: A atualização dos dados influencia periodicidade e retenção."
    ],
    "explanation": "Espelhamento simples não garante cópia separada para recuperação histórica. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
    "trap": "Evite o erro conceitual: Testes mostram se a cópia pode ser utilizada.",
    "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
    "newExample": "Uma coordenação tratou sincronização como conveniência de acesso, não como garantia universal de recuperação de exclusões. A política incluiu retenção e testes.",
    "challenge": "Um gestor diz que a nuvem elimina a necessidade de planejar restauração. Que riscos de exclusão e versionamento você apresentaria?",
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
      "Correta: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. A afirmação deve ser julgada pela função do recurso, não por sua aparência de interface.",
      "Incorreta: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações."
    ],
    "explanation": "CERTO: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: A identificação de pessoa natural pode decorrer de diferentes dados ou combinações.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Antes de compartilhar um relatório, a comissão removeu colunas de identificação desnecessárias e revisou quem poderia abrir o arquivo. O modo 'somente leitura' não resolveria sozinho a exposição a destinatários indevidos.",
    "challenge": "Um documento permite apenas visualização, mas seu link está disponível publicamente. Como isso pode comprometer dados pessoais?",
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
      "Incorreta: Extensão e layout da janela não substituem avaliação de permissões.",
      "Correta: Direitos de acesso e finalidade adequada orientam o compartilhamento.",
      "Incorreta: A aparência da planilha não determina proteção de dados.",
      "Incorreta: Configuração visual ou velocidade de rede não define finalidade."
    ],
    "explanation": "Acesso proporcional e finalidade legítima devem orientar a divulgação de dados. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: Extensão e layout da janela não substituem avaliação de permissões.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Uma secretaria enviou um recorte da planilha contendo somente informações necessárias à tarefa, para destinatários autorizados. As permissões foram ajustadas à finalidade.",
    "challenge": "Um parceiro solicita edição total de dados para apenas conferir quantidades. Que tipo de acesso e quais campos você avaliaria oferecer?",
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
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: A visualização concede menos operações quando não há necessidade de edição.",
      "Correta: Minimização e restrição de compartilhamento dependem da finalidade de acesso.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Link irrestrito pode ampliar exposição indevida dos dados.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Ocultar muda a exibição, não remove necessariamente o conteúdo."
    ],
    "explanation": "Minimização e restrição de compartilhamento dependem da finalidade de acesso. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva II: A visualização concede menos operações quando não há necessidade de edição.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Uma aba com dados pessoais foi ocultada na interface, mas permaneceu no arquivo compartilhado. A equipe gerou uma cópia sanitizada antes da divulgação.",
    "challenge": "Uma tabela inclui notas de alunos em coluna oculta. Por que ocultar a coluna não equivale a removê-la de uma cópia distribuída?",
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
    "stem": "Uma comissão compartilha uma planilha com dados do público. As medidas seguintes são apropriadas, EXCETO:",
    "options": [
      "Verificar destinatários e política de compartilhamento do órgão.",
      "Apenas ocultar abas sensíveis e publicar o arquivo em link aberto.",
      "Avaliar campos desnecessários antes de distribuir uma cópia.",
      "Conceder leitura quando não é necessário modificar dados."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Público autorizado deve ser compatível com finalidade institucional.",
      "Correta: Abas ocultas normalmente permanecem no arquivo e link aberto amplia acesso.",
      "Incorreta: A minimização reduz exposição sem finalidade.",
      "Incorreta: Restringir poderes atende ao princípio do menor privilégio."
    ],
    "explanation": "Ocultar não equivale a retirar dados do arquivo nem define público autorizado. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
    "trap": "Evite o erro conceitual: Público autorizado deve ser compatível com finalidade institucional.",
    "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
    "newExample": "Para uma publicação de estatísticas, o departamento separou os totais agregados das fichas individuais e restringiu o acesso ao arquivo original.",
    "challenge": "Um relatório será publicado na página pública do órgão. Como decidir se nomes e telefones devem estar nesse arquivo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
