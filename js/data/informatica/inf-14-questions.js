/** INFO-ESTUDO — INF-14, conteúdo autoral; respeita o contrato original do motor. */
export const INF_14_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-14-001-01",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-001",
    "topic": "Endereços de e-mail, mensagens e cabeçalhos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: O nome que aparece em “De” pode ser definido pelo emissor e, isoladamente, não autentica a origem da mensagem.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Um nome visual não substitui verificação do endereço completo, do domínio e de canais oficiais; campos exibidos podem ser falsificados.",
      "Incorreta: O nome do remetente pode ser definido livremente na interface de envio; negar isso atribui ao campo visual uma autenticação que ele não oferece."
    ],
    "explanation": "CERTO: Um nome visual não substitui verificação do endereço completo, do domínio e de canais oficiais; campos exibidos podem ser falsificados. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "trap": "Atenção à armadilha: O nome do remetente pode ser definido livremente na interface de envio; negar isso atribui ao campo visual uma autenticação que ele não oferece.",
    "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
    "newExample": "Uma servidora recebe um aviso assinado visualmente como “Direção”, mas o endereço de origem termina em um domínio não utilizado pelo instituto. Ela verifica a solicitação pelo contato institucional já conhecido antes de agir.",
    "challenge": "Um comunicado sobre mudança de horário mostra o nome do diretor, mas nenhum dado de identificação além disso. Que evidências independentes você buscaria antes de repassá-lo à equipe?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-001-02",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-001",
    "topic": "Endereços de e-mail, mensagens e cabeçalhos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma mensagem parece partir da coordenação, mas o endereço completo do remetente pertence a domínio não reconhecido. Qual atitude é tecnicamente adequada?",
    "options": [
      "Encaminhar automaticamente a todos os colegas para que testem o link.",
      "Conferir o domínio completo e confirmar a solicitação por canal oficial conhecido.",
      "Responder com senha para solicitar identificação do responsável.",
      "Considerar legítimo porque o nome do remetente coincide com o da unidade."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Divulgar link suspeito amplia exposição e não substitui verificação.",
      "Correta: A conferência independente verifica o contexto e evita confiar apenas no nome exibido.",
      "Incorreta: Enviar credenciais em resposta não confirma remetente e aumenta o risco.",
      "Incorreta: O nome de exibição é configurável e não prova identidade."
    ],
    "explanation": "A origem não se comprova pelo nome de exibição; confirmar o domínio e a solicitação por canal confiável. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "trap": "Atenção à armadilha: Divulgar link suspeito amplia exposição e não substitui verificação.",
    "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
    "newExample": "O setor de pessoal recebe uma mensagem supostamente enviada pela tesouraria com um link para atualizar dados cadastrais. Em vez de abrir o link, o responsável telefona para a tesouraria pelo número registrado no diretório interno.",
    "challenge": "Se o domínio escrito no campo De tiver uma letra trocada em relação ao domínio do órgão, como você distinguiria um erro de digitação de uma solicitação que exige tratamento como suspeita?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-001-03",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-001",
    "topic": "Endereços de e-mail, mensagens e cabeçalhos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Sobre ações de correio institucional, julgue as proposições: I. Responder normalmente direciona uma resposta ao remetente ou endereço de resposta designado. II. Encaminhar necessariamente preserva os destinatários originais como novos destinatários. III. Assunto descritivo auxilia a localizar mensagens e reconhecer seu contexto. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "F – F – V.",
      "V – V – V.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O assunto facilita triagem e pesquisa posterior.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Responder retorna à origem indicada pela mensagem.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Encaminhar prepara envio a novos destinatários, sem essa obrigação.",
      "Correta: Responder, encaminhar e assunto cumprem funções distintas."
    ],
    "explanation": "Sequência V – F – V. Responder, encaminhar e assunto cumprem funções distintas. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O assunto facilita triagem e pesquisa posterior.",
    "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
    "newExample": "Uma solicitação de compra chega à unidade: a resposta é enviada ao responsável indicado, enquanto o encaminhamento para a comissão inclui um novo destinatário escolhido manualmente e um assunto que identifica o processo.",
    "challenge": "Descreva quando usar Responder, Responder a todos ou Encaminhar em uma troca de mensagens sobre licitação; explique o risco de adicionar destinatários sem revisão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-001-04",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-001",
    "topic": "Endereços de e-mail, mensagens e cabeçalhos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São cuidados adequados ao responder e encaminhar mensagens administrativas, EXCETO:",
    "options": [
      "Identificar o processo no assunto sempre que isso for necessário e permitido.",
      "Tomar o nome visual do remetente como prova suficiente de autenticidade.",
      "Revisar os destinatários antes de utilizar Responder a todos.",
      "Verificar se o anexo pode ser enviado a todos os novos destinatários."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Referências claras ajudam a organizar a comunicação.",
      "Correta: O nome exibido pode ser configurado ou falsificado; não autentica a solicitação.",
      "Incorreta: Responder a todos pode incluir pessoas que não precisam da informação.",
      "Incorreta: Encaminhar mensagem pode expor anexos, logo é preciso conferir autorização."
    ],
    "explanation": "A exceção é usar nome visível como autenticação suficiente do remetente. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
    "trap": "Atenção à armadilha: Referências claras ajudam a organizar a comunicação.",
    "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
    "newExample": "Antes de encaminhar o parecer de um processo, a assistente confere o endereço completo da pessoa que pediu a informação, revê os integrantes da mensagem e retira um documento confidencial que não pode circular.",
    "challenge": "Um e-mail com nome conhecido solicita a retransmissão integral de uma conversa interna. Quais verificações devem anteceder o envio e por que o nome exibido não é suficiente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-002-01",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-002",
    "topic": "Destinatários: Para, Cc e Cco",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: O endereço colocado em Cco fica oculto dos destinatários comuns indicados em Para e Cc no recebimento da mensagem.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cco é cópia oculta; a informação sobre endereços incluídos nesse campo não é exibida normalmente aos demais destinatários.",
      "Incorreta: Quem recebe em Para ou Cc normalmente não vê os destinatários em Cco; negar a ocultação confunde Cco com a cópia visível Cc."
    ],
    "explanation": "CERTO: Cco é cópia oculta; a informação sobre endereços incluídos nesse campo não é exibida normalmente aos demais destinatários. Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "concept": "Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "trap": "Atenção à armadilha: Quem recebe em Para ou Cc normalmente não vê os destinatários em Cco; negar a ocultação confunde Cco com a cópia visível Cc.",
    "examTip": "Memorize a distinção funcional: Para recebe a ação principal; Cc é ciência visível; Cco preserva a lista de destinatários perante os demais, mas não garante sigilo integral.",
    "newExample": "Para comunicar o cronograma de um evento a convidados externos, a organização põe os responsáveis internos em Para e envia aos convidados em Cco, evitando expor a lista de contatos entre eles.",
    "challenge": "Uma mensagem enviada em Cco é encaminhada por um dos destinatários a terceiros. O que a ocultação de endereços protege e o que ela não consegue impedir?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-002-02",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-002",
    "topic": "Destinatários: Para, Cc e Cco",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: quem precisa executar a tarefa costuma constar em ______; quem deve receber ciência visível pode ficar em ______; para evitar expor uma lista de contatos externos aos demais, considera-se ______.",
    "options": [
      "Assunto; Para; Anexos.",
      "Para; Cc; Cco.",
      "Cc; Cco; Para.",
      "Cco; Para; Cc."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Assunto e anexos não substituem os campos de endereçamento e visibilidade.",
      "Correta: Para é destinatário principal; Cc visível e Cco oculta os endereços dos destinatários copiados.",
      "Incorreta: Para não é campo de ocultação da lista e Cco não é ciência visível.",
      "Incorreta: Cc deixa endereços visíveis e não protege a lista de contatos."
    ],
    "explanation": "O preenchimento coerente é Para, Cc e Cco, segundo responsabilidade e privacidade. Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "concept": "Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "trap": "Atenção à armadilha: Assunto e anexos não substituem os campos de endereçamento e visibilidade.",
    "examTip": "Memorize a distinção funcional: Para recebe a ação principal; Cc é ciência visível; Cco preserva a lista de destinatários perante os demais, mas não garante sigilo integral.",
    "newExample": "Na preparação de uma reunião, a secretaria coloca a pessoa encarregada da ata em Para, os coordenadores em Cc e fornecedores externos em Cco, conforme a necessidade de visibilidade dos destinatários.",
    "challenge": "Uma circular precisa de responsável pela execução, gestores para ciência e convidados externos sem exposição mútua de endereços. Distribua os três grupos entre Para, Cc e Cco e justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-002-03",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-002",
    "topic": "Destinatários: Para, Cc e Cco",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie Cc, Cco e proteção de dados: I. Destinatários em Cc são normalmente visíveis aos outros destinatários. II. Cco torna o corpo e o anexo criptograficamente inacessíveis aos demais destinatários. III. Responder a todos não deve ser acionado sem avaliar quem receberá a resposta. Qual combinação é correta?",
    "options": [
      "Apenas I.",
      "Apenas III.",
      "I, II e III.",
      "Apenas I e III."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: O comando pode incluir destinatários sem necessidade de acesso.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Cc representa cópia com endereços visíveis.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Cco oculta endereços, mas não criptografa o conteúdo recebido.",
      "Correta: I e III estão corretas; Cco não é criptografia do conteúdo."
    ],
    "explanation": "I e III estão corretas; Cco não é criptografia do conteúdo. Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "concept": "Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva III: O comando pode incluir destinatários sem necessidade de acesso.",
    "examTip": "Memorize a distinção funcional: Para recebe a ação principal; Cc é ciência visível; Cco preserva a lista de destinatários perante os demais, mas não garante sigilo integral.",
    "newExample": "Um servidor recebe um comunicado com vários gestores copiados. Ele evita Responder a todos ao tratar de assunto individual; sabe que Cco esconde os endereços, mas não protege o texto do anexo com criptografia.",
    "challenge": "Um documento reservado foi enviado a vários contatos em Cco. Explique por que esse campo não equivale a controle de acesso ao conteúdo e que providência adicional deve ser considerada.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-002-04",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-002",
    "topic": "Destinatários: Para, Cc e Cco",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma equipe enviará comunicado a parceiros que não precisam conhecer endereços uns dos outros. São orientações adequadas nessa situação, EXCETO:",
    "options": [
      "Revisar o conteúdo porque Cco não impede que ele seja encaminhado por quem o recebeu.",
      "Conferir se a lista de contatos está apropriada à finalidade.",
      "Avaliar o uso de Cco para os contatos externos.",
      "Inserir todos em Cc porque os endereços ficarão invisíveis aos outros."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Ocultar o endereço não torna sigiloso o material distribuído.",
      "Incorreta: Minimizar destinatários e dados é parte do cuidado institucional.",
      "Incorreta: Cco pode preservar os endereços perante os demais participantes.",
      "Correta: Cc é visível para os demais destinatários, justamente o contrário do objetivo."
    ],
    "explanation": "É incorreto declarar que Cc oculta endereços. Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "concept": "Para identifica destinatário principal; Cc dá ciência com endereços visíveis; Cco oculta esses destinatários dos demais recipientes habituais.",
    "trap": "Atenção à armadilha: Ocultar o endereço não torna sigiloso o material distribuído.",
    "examTip": "Memorize a distinção funcional: Para recebe a ação principal; Cc é ciência visível; Cco preserva a lista de destinatários perante os demais, mas não garante sigilo integral.",
    "newExample": "Uma universidade divulga orientações de matrícula a centenas de interessados. Para preservar os endereços dos estudantes, não coloca toda a lista em Cc; usa um canal institucional apropriado com destinatários ocultos.",
    "challenge": "Se uma pessoa afirmar que Cc e Cco são intercambiáveis porque ambos distribuem cópias, como demonstraria a diferença de privacidade em uma comunicação a candidatos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-003-01",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-003",
    "topic": "Anexos, links e formatos de arquivos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Editar a planilha original armazenada no Drive substitui automaticamente qualquer cópia PDF já enviada como anexo de e-mail.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Uma cópia PDF já anexada não mantém vínculo de atualização automática com a planilha de origem; aceitar a afirmação seria confundir anexo com acesso ao arquivo compartilhado.",
      "Correta: O anexo é uma cópia distribuída; alterações posteriores do arquivo de origem não reescrevem anexos já recebidos."
    ],
    "explanation": "ERRADO: O anexo é uma cópia distribuída; alterações posteriores do arquivo de origem não reescrevem anexos já recebidos. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "trap": "Atenção à armadilha: Uma cópia PDF já anexada não mantém vínculo de atualização automática com a planilha de origem; aceitar a afirmação seria confundir anexo com acesso ao arquivo compartilhado.",
    "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
    "newExample": "Uma planilha de controle de materiais é exportada em PDF e anexada ao e-mail da comissão. No dia seguinte, a origem é atualizada; o PDF já recebido continua com os números anteriores.",
    "challenge": "Um relatório foi enviado como anexo na segunda-feira e corrigido na terça. Como garantir que os avaliadores não usem a versão desatualizada sem supor atualização automática do anexo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-003-02",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-003",
    "topic": "Anexos, links e formatos de arquivos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um setor atualiza diariamente a mesma planilha e precisa que revisores autorizados consultem a versão corrente. Qual opção atende melhor à finalidade?",
    "options": [
      "Compartilhar link restrito à planilha, conferindo permissões de visualização ou edição.",
      "Enviar PDF como anexo uma única vez e supor que ele acompanhará mudanças.",
      "Enviar link público irrestrito porque se trata de documento editável.",
      "Renomear o arquivo para .zip e dispensar revisão de acesso."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O link dá acesso ao mesmo recurso atualizado, sujeito a permissões.",
      "Incorreta: O PDF anexado é uma cópia estática daquela versão.",
      "Incorreta: A edição não justifica divulgação indiscriminada de dados.",
      "Incorreta: A extensão não controla permissões nem garante integridade."
    ],
    "explanation": "Link controlado pode manter acesso à mesma fonte de dados sem multiplicar cópias desatualizadas. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "trap": "Atenção à armadilha: O PDF anexado é uma cópia estática daquela versão.",
    "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
    "newExample": "O almoxarifado mantém uma única planilha de estoque no Drive, compartilhada com leitura para a chefia. Quando os saldos são atualizados, a chefia consulta o mesmo arquivo pelo link autorizado.",
    "challenge": "Uma equipe precisa consultar a versão vigente de um inventário, mas não editar seus valores. Qual modalidade de entrega você adotaria e como verificaria o nível de acesso concedido?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-003-03",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-003",
    "topic": "Anexos, links e formatos de arquivos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere formatos e envio de arquivos: I. Um arquivo anexado à mensagem não é necessariamente atualizado quando a fonte em nuvem muda. II. Extensão .pdf garante que o documento é autêntico e seguro. III. Compartilhar um link do Drive pode exigir configuração de permissões. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "V – F – V.",
      "F – F – V.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O recurso é acessado conforme direitos concedidos.",
      "Correta: Anexo é cópia; extensão não autentica; link exige acesso adequado.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: O anexo representa cópia no instante do envio.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Extensão indica formato, não autenticidade ou ausência de riscos."
    ],
    "explanation": "Sequência V – F – V. Anexo é cópia; extensão não autentica; link exige acesso adequado. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O recurso é acessado conforme direitos concedidos.",
    "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
    "newExample": "Uma equipe recebe por e-mail um PDF e um link para a pasta da comissão. Ela reconhece que o PDF anexado é uma cópia e que a extensão do arquivo não comprova autoria, enquanto o link requer permissão apropriada.",
    "challenge": "Um arquivo termina em .pdf e chega de remetente desconhecido. Que conclusões seriam indevidas apenas pela extensão e por que um link de nuvem demanda verificação distinta?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-003-04",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-003",
    "topic": "Anexos, links e formatos de arquivos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Ao enviar arquivos digitais a uma comissão, os cuidados abaixo são adequados, EXCETO:",
    "options": [
      "Confirmar formato, integridade e versão do documento antes do envio.",
      "Verificar o público autorizado para receber os dados.",
      "Distinguir link compartilhado de cópia enviada por anexo.",
      "Presumir que arquivo compactado está livre de riscos apenas por terminar em .zip."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A conferência evita distribuição de arquivo incompleto ou antigo.",
      "Incorreta: A permissão precisa corresponder à finalidade do compartilhamento.",
      "Incorreta: Links e anexos têm atualização e controle de acesso distintos.",
      "Correta: Compactação não autentica o conteúdo nem substitui verificações de segurança."
    ],
    "explanation": "É incorreto associar compactação ZIP a garantia de segurança. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
    "trap": "Atenção à armadilha: A conferência evita distribuição de arquivo incompleto ou antigo.",
    "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
    "newExample": "Um arquivo ZIP com propostas é enviado à comissão. O responsável verifica procedência, autorização de recebimento e política de segurança, sem presumir que a compressão torna o conteúdo inofensivo.",
    "challenge": "Um colega considera seguro qualquer arquivo compactado recebido de fora. Que critérios você usaria para avaliar o envio sem executar nem abrir conteúdos suspeitos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-004-01",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-004",
    "topic": "Organização por pastas, marcadores e busca",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: No Gmail, arquivar uma mensagem normalmente a remove da Caixa de entrada, sem significar apagamento definitivo.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O arquivamento mantém a mensagem consultável em Todos os e-mails e na busca, salvo outras ações ou políticas.",
      "Incorreta: No Gmail, arquivar apenas retira a mensagem da Caixa de entrada sem enviá-la à Lixeira; tratá-la como apagada troca organização por exclusão."
    ],
    "explanation": "CERTO: O arquivamento mantém a mensagem consultável em Todos os e-mails e na busca, salvo outras ações ou políticas. Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "concept": "Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "trap": "Atenção à armadilha: No Gmail, arquivar apenas retira a mensagem da Caixa de entrada sem enviá-la à Lixeira; tratá-la como apagada troca organização por exclusão.",
    "examTip": "Gmail: marcador não é pasta exclusiva; arquivar não equivale a excluir; filtros organizam e a busca pode localizar mensagens sem alterar seu armazenamento.",
    "newExample": "Depois de concluir a reserva de salas, a secretaria arquiva a conversa no Gmail. A mensagem deixa a Caixa de entrada, mas pode ser localizada pela busca quando o processo for conferido.",
    "challenge": "Um e-mail importante desapareceu da Caixa de entrada após ser arquivado. Quais locais e ferramentas de pesquisa você consultaria antes de concluir que ele foi excluído?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-004-02",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-004",
    "topic": "Organização por pastas, marcadores e busca",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: no Gmail, ______ pode classificar a mesma conversa em temas diferentes; ______ retira a mensagem da Caixa de entrada sem excluí-la necessariamente.",
    "options": [
      "Lixeira; bloquear.",
      "marcador; arquivar.",
      "responder; encaminhar.",
      "assinatura; excluir."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Lixeira é associada a exclusão e bloqueio não descreve arquivamento.",
      "Correta: Marcadores organizam e arquivamento retira da Caixa de entrada sem apagar automaticamente.",
      "Incorreta: São ações de comunicação, não de organização e retenção da mensagem.",
      "Incorreta: Assinatura não classifica conversas e exclusão é diferente de arquivamento."
    ],
    "explanation": "Marcadores classificam mensagens; arquivamento altera a presença na caixa de entrada. Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "concept": "Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "trap": "Atenção à armadilha: Lixeira é associada a exclusão e bloqueio não descreve arquivamento.",
    "examTip": "Gmail: marcador não é pasta exclusiva; arquivar não equivale a excluir; filtros organizam e a busca pode localizar mensagens sem alterar seu armazenamento.",
    "newExample": "A equipe aplica os marcadores “Contratos” e “Urgente” à mesma mensagem no Gmail. Quando encerra a demanda, arquiva a conversa, que continua classificada e recuperável.",
    "challenge": "Como organizar uma mensagem que trata simultaneamente de compras e prazos sem criar cópias desnecessárias? Diferencie classificar por marcador de arquivar.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-004-03",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-004",
    "topic": "Organização por pastas, marcadores e busca",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre organização de uma caixa Gmail: I. Uma mensagem arquivada pode continuar sendo encontrada por pesquisa. II. Um marcador aplicado cria obrigatoriamente cópia física independente da mensagem. III. Filtros podem organizar mensagens por critérios definidos pelo usuário. Qual combinação é correta?",
    "options": [
      "I, II e III.",
      "Apenas I.",
      "Apenas III.",
      "Apenas I e III."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Marcadores classificam a mesma mensagem, não duplicam obrigatoriamente o conteúdo.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: O Gmail permite ações automáticas associadas a critérios.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Arquivar não é excluir definitivamente.",
      "Correta: I e III são corretas; marcador não exige duplicação de conteúdo."
    ],
    "explanation": "I e III são corretas; marcador não exige duplicação de conteúdo. Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "concept": "Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva II: Marcadores classificam a mesma mensagem, não duplicam obrigatoriamente o conteúdo.",
    "examTip": "Gmail: marcador não é pasta exclusiva; arquivar não equivale a excluir; filtros organizam e a busca pode localizar mensagens sem alterar seu armazenamento.",
    "newExample": "Um filtro no Gmail aplica o marcador “Protocolos” a mensagens com determinado assunto. Ao final da semana, a servidora localiza conversas arquivadas pelo marcador e pela pesquisa.",
    "challenge": "Um gestor acredita que aplicar um marcador duplica a mensagem no armazenamento. Como explicaria o efeito dos marcadores e dos filtros usando uma única conversa como exemplo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-004-04",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-004",
    "topic": "Organização por pastas, marcadores e busca",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Relacione o recurso do correio à sua função: Coluna I: 1. Marcador; 2. Filtro; 3. Arquivar; 4. Excluir. Coluna II: A. Organiza automaticamente segundo critérios; B. Encaminha à Lixeira conforme o serviço; C. Classifica conversas por temas; D. Retira da Caixa de entrada mantendo consulta. Escolha a associação correta.",
    "options": [
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Marcador corresponde a Classifica conversas por temas, não à definição designada pela letra A.",
      "Incorreta: Filtro corresponde a Organiza automaticamente segundo critérios, não à definição designada pela letra D.",
      "Correta: Cada recurso corresponde a uma operação diferente sobre organização e retenção de mensagens.",
      "Incorreta: Arquivar corresponde a Retira da Caixa de entrada mantendo consulta, não à definição designada pela letra B."
    ],
    "explanation": "Cada recurso corresponde a uma operação diferente sobre organização e retenção de mensagens. Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "concept": "Pastas e marcadores são modelos de organização distintos; arquivar retira da caixa de entrada sem necessariamente excluir.",
    "trap": "Atenção à armadilha: Marcador corresponde a Classifica conversas por temas, não à definição designada pela letra A.",
    "examTip": "Gmail: marcador não é pasta exclusiva; arquivar não equivale a excluir; filtros organizam e a busca pode localizar mensagens sem alterar seu armazenamento.",
    "newExample": "Na caixa de atendimento, o marcador “Requer análise” identifica mensagens, um filtro automatiza sua aplicação, arquivar limpa a entrada e excluir leva correspondências à Lixeira segundo as regras do serviço.",
    "challenge": "Uma servidora deseja automatizar a classificação de mensagens novas e manter arquivados os atendimentos concluídos. Que recursos diferentes escolheria e qual operação evitaria para não perder registros?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-005-01",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-005",
    "topic": "Golpes por e-mail e boas práticas institucionais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma página com HTTPS indicado no navegador é necessariamente legítima e não pode participar de uma tentativa de phishing.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: HTTPS pode proteger a transmissão até um site fraudulento; aceitar a afirmação faria da criptografia uma prova inexistente de legitimidade do conteúdo.",
      "Correta: HTTPS protege propriedades da conexão, mas não valida por si só a finalidade ou a legitimidade de uma página."
    ],
    "explanation": "ERRADO: HTTPS protege propriedades da conexão, mas não valida por si só a finalidade ou a legitimidade de uma página. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "trap": "Atenção à armadilha: HTTPS pode proteger a transmissão até um site fraudulento; aceitar a afirmação faria da criptografia uma prova inexistente de legitimidade do conteúdo.",
    "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
    "newExample": "Um portal fraudulento usa HTTPS e apresenta certificado válido para seu próprio domínio, mas solicita dados institucionais de forma indevida. A conexão pode estar protegida sem que o serviço seja confiável.",
    "challenge": "Ao verificar uma página com cadeado e identidade visual semelhante à do órgão, que outras evidências são necessárias antes de inserir credenciais ou documentos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-005-02",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-005",
    "topic": "Golpes por e-mail e boas práticas institucionais",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um e-mail pede senha de sistema administrativo em dez minutos por link desconhecido. Que conduta é adequada?",
    "options": [
      "Encaminhar o link a todos para que cada um tente abrir o formulário.",
      "Enviar o código de autenticação multifator por resposta ao e-mail.",
      "Não fornecer credenciais; confirmar a solicitação por canal institucional conhecido e registrar a suspeita.",
      "Digitar a senha apenas porque o site apresenta cadeado HTTPS."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Isso aumenta a exposição e não verifica procedência.",
      "Incorreta: Códigos de MFA não devem ser compartilhados com remetentes.",
      "Correta: A verificação independente evita agir sob pressão de uma mensagem potencialmente fraudulenta.",
      "Incorreta: HTTPS não confirma a legitimidade da solicitação."
    ],
    "explanation": "Uma solicitação suspeita deve ser validada fora da mensagem e sem fornecimento de credenciais. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "trap": "Atenção à armadilha: Isso aumenta a exposição e não verifica procedência.",
    "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
    "newExample": "Um e-mail anuncia bloqueio imediato da conta funcional e pede senha em um endereço externo. A servidora interrompe a ação, acessa o serviço pelo endereço já conhecido e comunica a tentativa à equipe responsável.",
    "challenge": "Um colega recebeu ameaça de suspensão da conta caso não responda em cinco minutos. Como orientá-lo a confirmar a autenticidade sem fornecer informações ao remetente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-005-03",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-005",
    "topic": "Golpes por e-mail e boas práticas institucionais",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue práticas contra mensagens fraudulentas: I. Um pedido inesperado de senha é indício que merece verificação independente. II. Um brasão no rodapé autentica tecnicamente qualquer mensagem. III. Um site pode usar HTTPS e ainda assim apresentar conteúdo fraudulento. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "V – F – V.",
      "F – F – V.",
      "V – F – F."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Logotipos e assinaturas visuais podem ser copiados.",
      "Correta: A proteção requer confirmar procedência; brasão e HTTPS não bastam.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Credenciais são dados sensíveis e a urgência pode integrar golpe.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: TLS não avalia a finalidade da página."
    ],
    "explanation": "Sequência V – F – V. A proteção requer confirmar procedência; brasão e HTTPS não bastam. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Logotipos e assinaturas visuais podem ser copiados.",
    "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
    "newExample": "Um aviso com brasão e logotipo usa link HTTPS para solicitar uma senha. A equipe não toma a aparência como autenticação e verifica a solicitação por canais previamente estabelecidos.",
    "challenge": "Explique por que brasão, linguagem formal e HTTPS não bastam, isoladamente, para aprovar uma mensagem que exige alteração de credenciais.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-14-005-04",
    "moduleId": "INF-14",
    "subtopicId": "INF-14-005",
    "topic": "Golpes por e-mail e boas práticas institucionais",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São comportamentos compatíveis com prevenção de phishing em órgão público, EXCETO:",
    "options": [
      "Desconfiar de solicitação inesperada de credenciais ou código MFA.",
      "Conferir domínio real do endereço e o contexto do pedido.",
      "Acionar o suporte definido pelo órgão ao suspeitar de fraude.",
      "Abrir link suspeito para fornecer dados de teste e comprovar se o golpe funciona."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Esses pedidos merecem verificação independente.",
      "Incorreta: O domínio e a finalidade são evidências importantes a considerar.",
      "Incorreta: Comunicar pelos canais previstos facilita tratamento seguro.",
      "Correta: Não é necessário interagir com página suspeita; a tentativa pode provocar exposição desnecessária."
    ],
    "explanation": "A exceção é interagir com conteúdo suspeito para “testá-lo” sem necessidade. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
    "trap": "Atenção à armadilha: Esses pedidos merecem verificação independente.",
    "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
    "newExample": "A unidade recebe suposta cobrança com link inesperado. O servidor registra a suspeita e encaminha ao suporte conforme o procedimento institucional, sem enviar dados de teste nem acessar o destino para experimentação.",
    "challenge": "Uma equipe pretende abrir um endereço suspeito apenas para comprovar se é golpe. Qual alternativa segura preserva as evidências necessárias para o setor de segurança?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
