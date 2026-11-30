/** INFO-ESTUDO — 20 questões autorais inéditas; módulo INF-05. */
export const INF_05_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-05-001-01",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-001",
    "topic": "Armazenamento local, removível e virtual",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando o Explorador de Arquivos atribui a letra Z: a uma pasta, isso prova que todos os arquivos estão armazenados em disco físico interno do computador do usuário.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A conclusão é falsa: o nome de unidade não prova onde está fisicamente o armazenamento.",
      "Correta: Uma letra de unidade pode representar compartilhamento mapeado na rede ou outros recursos lógicos."
    ],
    "explanation": "Uma letra de unidade pode representar compartilhamento mapeado na rede ou outros recursos lógicos. Uma letra de unidade pode apontar para disco interno, mídia removível ou recurso remoto mapeado. A aparência Z: no Explorador não identifica, sozinha, o meio físico onde os bytes do arquivo estão armazenados.",
    "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
    "trap": "Marcar CERTO sem considerar que uma letra de unidade pode representar compartilhamento mapeado na rede ou outros recursos lógicos.",
    "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe.",
    "newExample": "Um servidor da prefeitura oferece pasta de rede que aparece como unidade Z: no computador do setor.",
    "challenge": "Que fator poderá impedir acesso a essa unidade quando o computador estiver sem rede?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-001-02",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-001",
    "topic": "Armazenamento local, removível e virtual",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe 1. SSD interno; 2. mídia removível; 3. unidade de rede a A. acesso a recurso remoto por conexão autorizada; B. armazenamento conectado dentro do equipamento; C. dispositivo que pode ser desconectado e transportado.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-A, 2-C, 3-B"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: SSD interno é componente local, mídia removível pode ser transportada e unidade de rede depende de remoto.",
      "Incorreta: um SSD interno não é necessariamente a mídia transportada do cenário.",
      "Incorreta: mídia removível não corresponde por definição à unidade remota na rede.",
      "Incorreta: unidade de rede não é o SSD interno do computador."
    ],
    "explanation": "Local, removível e rede distinguem forma de acesso e posição dos dados. SSD interno fica no equipamento, mídia removível pode ser transportada e unidade de rede depende de conexão e autorização. A mesma interface de navegação do Windows pode exibir os três com aparência semelhante.",
    "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
    "trap": "Marcar o distrator “1-C, 2-B, 3-A” sem perceber o erro: um SSD interno não é necessariamente a mídia transportada do cenário.",
    "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe.",
    "newExample": "Um pen drive autorizado transporta arquivo para estação isolada, enquanto a equipe usa a pasta de rede para colaborar.",
    "challenge": "Que cuidados de proteção de dados merecem atenção ao transportar o pen drive?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-001-03",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-001",
    "topic": "Armazenamento local, removível e virtual",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie: I. Uma unidade de rede pode parecer unidade local na interface. II. Uma pasta compartilhada significa necessariamente backup independente do conteúdo. III. Dispositivos removíveis podem exigir políticas específicas de uso e proteção. Estão corretas:",
    "options": [
      "Apenas I e III",
      "Apenas I e II",
      "Apenas II e III",
      "Todas"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: mapeamento de rede é possível e mídias removíveis exigem controle; II confunde compartilhamento com backup.",
      "Incorreta: II é falsa, pois vários acessos podem apontar para o mesmo exemplar do arquivo.",
      "Incorreta: II confunde compartilhamento com backup independente, além de ignorar que I é verdadeira.",
      "Incorreta: II impede considerar todas as opções como verdadeiras."
    ],
    "explanation": "Acesso coletivo ao mesmo arquivo não cria automaticamente exemplares independentes recuperáveis. Unidade de rede mapeada pode parecer local, e mídias removíveis merecem controles próprios de proteção: I e III são verdadeiras. A II falha porque compartilhamento não gera automaticamente uma cópia independente ou recuperável.",
    "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
    "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI é falsa, pois vários acessos podem apontar para o mesmo exemplar do arquivo.",
    "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe.",
    "newExample": "Dois computadores editam o mesmo documento do servidor; uma falha única no servidor pode afetar os dois.",
    "challenge": "Como diferenciar redundância de acesso e backup verdadeiramente independente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-001-04",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-001",
    "topic": "Armazenamento local, removível e virtual",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre meios de armazenamento no ambiente administrativo, são afirmações corretas, EXCETO:",
    "options": [
      "Dados em mídia removível podem exigir proteção contra perda física.",
      "Unidade de rede pode depender de autenticação e disponibilidade.",
      "Um recurso remoto pode ser exibido por unidade mapeada.",
      "Uma unidade mapeada garante que todos os dados residam no SSD interno."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: a possibilidade de transporte eleva riscos de extravio e exposição.",
      "Adequada: acesso remoto é condicionado por rede e permissões.",
      "Adequada: o mapeamento apresenta recurso remoto como unidade lógica.",
      "Correta para EXCETO: mapeamento não transforma a localização física em armazenamento interno."
    ],
    "explanation": "Interface visual da unidade não define localização real dos dados nem substitui confirmação do caminho. Perda física de mídia, autenticação e dependência de rede são considerações legítimas. A letra da unidade não prova que os dados residem em SSD local; esse é justamente o erro da alternativa de exceção.",
    "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Dados em mídia removível podem exigir proteção contra perda física.",
    "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Uma letra atribuída ao servidor de contratos desaparece quando a rede institucional fica indisponível.",
    "challenge": "Qual pergunta deve ser feita antes de declarar que um arquivo existe apenas no disco local?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-002-01",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-002",
    "topic": "Cópias de segurança: tipos, periodicidade e retenção",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma política convencional de backups, o diferencial registra alterações desde a última cópia completa, enquanto o incremental registra alterações desde a última cópia da cadeia.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A referência temporal do diferencial é o último backup completo; a do incremental é o backup anterior pertinente.",
      "Incorreta: Incorreto negar: os esquemas diferem justamente pela referência usada para determinar mudanças."
    ],
    "explanation": "A referência temporal do diferencial é o último backup completo; a do incremental é o backup anterior pertinente. Em uma estratégia comum, diferenciais acumulam mudanças desde o último backup completo, e incrementais consideram a cópia anterior da sequência. Por isso a cadeia necessária para restauração pode ser diferente em cada modalidade.",
    "concept": "Backup cria cópia recuperável dos dados; completo copia o conjunto selecionado, incremental copia alterações desde o backup anterior e diferencial copia alterações desde o último completo.",
    "trap": "Marcar ERRADO sem considerar que a referência temporal do diferencial é o último backup completo; a do incremental é o backup anterior pertinente.",
    "examTip": "Em provas com datas, escreva a referência de cada cópia: último backup de qualquer tipo no incremental, último completo no diferencial.",
    "newExample": "Após completo na segunda, os diferenciais de terça e quarta cobrem alterações acumuladas desde segunda.",
    "challenge": "Quais cópias seriam necessárias para recuperar o estado de quarta nesse exemplo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-002-02",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-002",
    "topic": "Cópias de segurança: tipos, periodicidade e retenção",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um setor realiza backup completo no domingo e incremental na segunda e na terça. Em regra, para reconstruir os dados até terça, qual conjunto será necessário?",
    "options": [
      "Apenas o incremental de terça",
      "Completo de domingo e os incrementais de segunda e terça",
      "Apenas o completo de domingo",
      "Apenas o incremental de segunda e o completo de domingo"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: o incremental de terça contém somente alterações desde a cópia anterior, não toda a base.",
      "Correta: a cadeia inclui completo e os incrementais necessários até a data desejada.",
      "Incorreta: o completo não recupera alterações realizadas depois de domingo.",
      "Incorreta: o incremental de terça foi omitido e não se alcança o estado de terça."
    ],
    "explanation": "Restauração incremental depende da cadeia desde o backup completo até o ponto desejado. Para voltar ao estado da terça-feira, o backup completo fornece a base, e os dois incrementais aplicam as modificações sucessivas. Sem o incremental de segunda, o de terça pode não conter alterações realizadas naquele dia anterior.",
    "concept": "Backup cria cópia recuperável dos dados; completo copia o conjunto selecionado, incremental copia alterações desde o backup anterior e diferencial copia alterações desde o último completo.",
    "trap": "Marcar o distrator “Apenas o incremental de terça” sem perceber o erro: o incremental de terça contém somente alterações desde a cópia anterior, não toda a base.",
    "examTip": "Em provas com datas, escreva a referência de cada cópia: último backup de qualquer tipo no incremental, último completo no diferencial.",
    "newExample": "Em laboratório, um backup completo é mantido com incrementais diários para reduzir volume copiado.",
    "challenge": "Qual risco surge se um dos incrementais intermediários estiver corrompido?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-002-03",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-002",
    "topic": "Cópias de segurança: tipos, periodicidade e retenção",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Classifique: I. A cópia completa normalmente inclui todo o conjunto selecionado. II. O diferencial toma como referência o último incremental. III. Retenção determina por quanto tempo cópias serão mantidas.",
    "options": [
      "V – F – V",
      "V – V – F",
      "F – V – V",
      "V – V – V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: completo cobre seleção, diferencial compara com último completo e retenção regula duração.",
      "Incorreta: II é falsa porque o diferencial se refere ao completo.",
      "Incorreta: I é verdadeira, e II não descreve o diferencial.",
      "Incorreta: II é falsa apesar da existência de políticas de retenção."
    ],
    "explanation": "Complete, incremental, diferencial e retenção têm finalidades e referências separadas. Backup completo inclui o conjunto selecionado e política de retenção define o período de conservação. Diferencial não se baseia no último incremental, mas no último completo, tornando II falsa.",
    "concept": "Backup cria cópia recuperável dos dados; completo copia o conjunto selecionado, incremental copia alterações desde o backup anterior e diferencial copia alterações desde o último completo.",
    "trap": "Marcar o distrator “V – V – F” sem perceber o erro: iI é falsa porque o diferencial se refere ao completo.",
    "examTip": "Em provas com datas, escreva a referência de cada cópia: último backup de qualquer tipo no incremental, último completo no diferencial.",
    "newExample": "Um órgão guarda cópias semanais por trimestre e cópias mensais por prazo maior.",
    "challenge": "Por que a retenção não deve ser escolhida sem avaliar normas e riscos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-002-04",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-002",
    "topic": "Cópias de segurança: tipos, periodicidade e retenção",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. completo; 2. incremental; 3. diferencial a A. mudanças desde último backup da cadeia; B. todos os dados do conjunto escolhido; C. mudanças desde último completo.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-A, 2-B, 3-C",
      "1-B, 2-A, 3-C",
      "1-C, 2-A, 3-B"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: confunde as referências das cópias incrementais e diferenciais.",
      "Incorreta: backup completo não é apenas mudança desde uma cópia anterior.",
      "Correta: completo cobre todos, incremental segue a cadeia e diferencial compara com o completo.",
      "Incorreta: completo não é somente a diferença desde outra cópia completa."
    ],
    "explanation": "Distinguir as três modalidades exige reconhecer o conjunto copiado e a dependência na restauração. Completo fornece a base, incremental acrescenta mudanças desde o último backup da cadeia, e diferencial acrescenta mudanças desde o último completo. A correspondência correta deve respeitar a referência temporal de cada modalidade.",
    "concept": "Backup cria cópia recuperável dos dados; completo copia o conjunto selecionado, incremental copia alterações desde o backup anterior e diferencial copia alterações desde o último completo.",
    "trap": "Marcar o distrator “1-B, 2-C, 3-A” sem perceber o erro: confunde as referências das cópias incrementais e diferenciais.",
    "examTip": "Em provas com datas, escreva a referência de cada cópia: último backup de qualquer tipo no incremental, último completo no diferencial.",
    "newExample": "Um plano de backup alterna completo mensal com diferenciais semanais baseados no mesmo completo.",
    "challenge": "Que relação há entre frequência de backup e perda máxima aceitável de alterações?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-003-01",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-003",
    "topic": "Restauração, versões, verificação e perda de dados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um registro automático informando “backup concluído” demonstra por si só que todo documento necessário poderá ser restaurado integralmente no futuro.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação é falsa: testes efetivos e conferência de seleção são necessários.",
      "Correta: O status da tarefa não valida por si só a presença, integridade e recuperabilidade de todos os documentos."
    ],
    "explanation": "O status da tarefa não valida por si só a presença, integridade e recuperabilidade de todos os documentos. A execução sem erro da tarefa de backup verifica apenas parte do processo. Um teste de restauração precisa confirmar cobertura, integridade, possibilidade de abrir os arquivos e condições efetivas de recuperação.",
    "concept": "Backup útil é aquele que pode ser restaurado. Histórico de versões conserva estados anteriores; testes e controles de integridade verificam recuperabilidade.",
    "trap": "Marcar CERTO sem considerar que o status da tarefa não valida por si só a presença, integridade e recuperabilidade de todos os documentos.",
    "examTip": "Questões costumam comparar RPO (perda temporal tolerada) e RTO (prazo de retorno). Identifique qual grandeza foi perguntada.",
    "newExample": "Uma rotina aparentemente bem-sucedida é testada em pasta de recuperação e revela que um diretório não estava incluído.",
    "challenge": "Qual procedimento impediria descobrir essa falha apenas durante um incidente real?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-003-02",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-003",
    "topic": "Restauração, versões, verificação e perda de dados",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Em continuidade de serviços, o objetivo ______ relaciona-se à perda temporal máxima de dados tolerada, enquanto ______ se refere ao tempo previsto para restabelecer a operação.",
    "options": [
      "RTO / RPO",
      "RPO / RTO",
      "RAM / ROM",
      "SSL / TLS"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: inverte os conceitos de ponto de recuperação e tempo de retorno.",
      "Correta: RPO expressa ponto/perda temporal e RTO o prazo-alvo de restauração.",
      "Incorreta: RAM e ROM são classificações de memória, não objetivos de recuperação.",
      "Incorreta: SSL/TLS são protocolos de segurança, não as métricas solicitadas."
    ],
    "explanation": "RPO delimita quanto dado recente pode ser perdido; RTO define quanto tempo a retomada pode levar. RPO expressa a quantidade máxima de dados recentes que uma organização aceita perder, medida como intervalo temporal; RTO expressa o tempo-alvo para voltar a operar. Um valor baixo de um não implica automaticamente valor baixo do outro.",
    "concept": "Backup útil é aquele que pode ser restaurado. Histórico de versões conserva estados anteriores; testes e controles de integridade verificam recuperabilidade.",
    "trap": "Marcar o distrator “RTO / RPO” sem perceber o erro: inverte os conceitos de ponto de recuperação e tempo de retorno.",
    "examTip": "Questões costumam comparar RPO (perda temporal tolerada) e RTO (prazo de retorno). Identifique qual grandeza foi perguntada.",
    "newExample": "Uma biblioteca define RPO de quatro horas e RTO de uma hora para seu serviço de empréstimos.",
    "challenge": "Qual seria a diferença prática entre perder dados recentes e ficar indisponível por muito tempo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-003-03",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-003",
    "topic": "Restauração, versões, verificação e perda de dados",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "A respeito de restauração: I. Testar em ambiente separado pode reduzir risco de sobrescrever produção. II. Histórico de versões depende de retenção e configuração. III. O êxito de uma tarefa agendada comprova automaticamente a integridade dos arquivos. Estão corretas:",
    "options": [
      "Apenas II e III",
      "Apenas I e III",
      "Apenas I e II",
      "Todas"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III não garante que os dados estejam completos e recuperáveis.",
      "Incorreta: III é falsa, ainda que testes separados sejam recomendados.",
      "Correta: I e II são verdadeiras, enquanto III confunde execução e recuperação efetiva.",
      "Incorreta: a validade de III não é sustentada por uma simples tarefa agendada."
    ],
    "explanation": "A restauração deve ser ensaiada e verificada; retenção influencia versões disponíveis. Restaurar em local separado evita sobrescrever a versão em uso e permite validar resultados. Histórico de versões depende da configuração, e uma mensagem de conclusão não comprova integridade nem que todas as pastas necessárias foram cobertas.",
    "concept": "Backup útil é aquele que pode ser restaurado. Histórico de versões conserva estados anteriores; testes e controles de integridade verificam recuperabilidade.",
    "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iII não garante que os dados estejam completos e recuperáveis.",
    "examTip": "Questões costumam comparar RPO (perda temporal tolerada) e RTO (prazo de retorno). Identifique qual grandeza foi perguntada.",
    "newExample": "Uma equipe recupera uma cópia de planilha em pasta de testes e confere seus totais antes de substituir a planilha de uso.",
    "challenge": "Por que conferir somente a presença do arquivo não é teste suficiente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-003-04",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-003",
    "topic": "Restauração, versões, verificação e perda de dados",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Um plano de recuperação bem executado contempla as ações abaixo, EXCETO:",
    "options": [
      "Conferir a possibilidade real de abrir arquivos restaurados.",
      "Verificar se a cópia cobre os documentos necessários.",
      "Considerar prazo de retorno e perda temporal tolerada.",
      "Sobrescrever primeiro e sem teste o único exemplar íntegro dos registros."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: arquivo restaurado deve ser legível e coerente.",
      "Adequada: seleção incompleta compromete a finalidade do backup.",
      "Adequada: RTO e RPO orientam metas de continuidade.",
      "Correta para EXCETO: sobrescrita sem validação pode destruir o último exemplar bom."
    ],
    "explanation": "Restaurar em ambiente seguro e conferir resultados ajuda a evitar danos adicionais à informação. Um plano de recuperação deve preservar o único exemplar íntegro até conferir a cópia restaurada. Sobrescrever a única versão válida sem teste destrói uma possibilidade essencial de retorno e contradiz o objetivo do plano.",
    "concept": "Backup útil é aquele que pode ser restaurado. Histórico de versões conserva estados anteriores; testes e controles de integridade verificam recuperabilidade.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Conferir a possibilidade real de abrir arquivos restaurados.",
    "examTip": "Questões costumam comparar RPO (perda temporal tolerada) e RTO (prazo de retorno). Identifique qual grandeza foi perguntada. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Uma unidade recupera um documento em pasta temporária e compara com registros de validação.",
    "challenge": "Como proteger a versão atual durante um exercício de recuperação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-004-01",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-004",
    "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando um cliente sincroniza uma pasta entre computador e nuvem, a exclusão de arquivo pode ser propagada para outros dispositivos conectados à mesma sincronização.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Sincronização tende a refletir mudanças, inclusive exclusões, nos locais participantes segundo o serviço.",
      "Incorreta: Incorreto negar: a propagação de exclusões é precisamente um risco de confiar apenas em sincronização."
    ],
    "explanation": "Sincronização tende a refletir mudanças, inclusive exclusões, nos locais participantes segundo o serviço. Sincronização replica estados, inclusive exclusões, entre locais conectados à mesma conta ou pasta. Ela facilita colaboração, mas não cria necessariamente uma cópia isolada capaz de resistir a erros propagados.",
    "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
    "trap": "Marcar ERRADO sem considerar que sincronização tende a refletir mudanças, inclusive exclusões, nos locais participantes segundo o serviço.",
    "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta.",
    "newExample": "Uma pasta de equipe perde um documento após exclusão sincronizada em outra estação da mesma conta.",
    "challenge": "Qual recurso de versões ou backup poderia ajudar a recuperá-lo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-004-02",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-004",
    "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um usuário tem um documento listado no OneDrive, mas configurado como apenas online. Sem conexão à internet e sem cópia local previamente baixada, qual situação é mais provável?",
    "options": [
      "O documento estará sempre totalmente disponível para edição offline.",
      "O usuário poderá depender da rede para obter o conteúdo do arquivo.",
      "O documento é automaticamente convertido em atalho físico permanente.",
      "O arquivo torna-se cópia de segurança offline mesmo sem download."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: item apenas online pode não ter conteúdo local e exigir conexão.",
      "Correta: o conteúdo remoto precisa estar acessível ou ter sido baixado para uso offline.",
      "Incorreta: o status online não transforma o arquivo em atalho permanente de backup.",
      "Incorreta: sem cópia baixada não há arquivo offline assegurado."
    ],
    "explanation": "Arquivos sob demanda podem ser visíveis localmente sem ocupar espaço de arquivo completo. O recurso Arquivos Sob Demanda pode listar um documento na pasta sem manter seu conteúdo completo em disco. Para edição sem rede, ele precisa estar baixado e acessível localmente antes da desconexão.",
    "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
    "trap": "Marcar o distrator “O documento estará sempre totalmente disponível para edição offline.” sem perceber o erro: item apenas online pode não ter conteúdo local e exigir conexão.",
    "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta.",
    "newExample": "Uma pessoa marca relatório importante para permanecer no dispositivo antes de viajar sem rede.",
    "challenge": "Quais verificações devem ser feitas antes de depender do uso offline?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-004-03",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-004",
    "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue: I. Sincronização pode propagar alterações de edição e exclusão. II. Arquivos apenas online são sempre utilizáveis sem internet. III. Backup independente pode preservar versões não afetadas pela sincronização.",
    "options": [
      "V – V – F",
      "V – F – V",
      "F – V – V",
      "V – F – F"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II não é verdade e III descreve benefício de cópias independentes.",
      "Correta: I e III são verdadeiras e II falha sem conteúdo local disponível.",
      "Incorreta: I é verdadeira, pois sincronização replica mudanças.",
      "Incorreta: III também é verdadeira na política de backup indicada."
    ],
    "explanation": "Sincronização facilita acesso, mas não garante isolamento contra alterações indevidas nem uso offline. I é verdadeira porque a sincronização propaga alterações; III é verdadeira porque backup separado pode manter uma versão anterior. II ignora que o item somente online depende de acesso para baixar conteúdo ainda ausente do dispositivo.",
    "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
    "trap": "Marcar o distrator “V – V – F” sem perceber o erro: iI não é verdade e III descreve benefício de cópias independentes.",
    "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta.",
    "newExample": "Uma equipe recupera uma versão anterior de arquivo após modificação errada sincronizada.",
    "challenge": "Por que o recurso de versões ainda precisa de política de retenção?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-004-04",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-004",
    "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Na utilização de arquivos sincronizados em nuvem, todas as afirmações podem ser corretas, EXCETO:",
    "options": [
      "Um arquivo listado pode ainda não estar integralmente baixado.",
      "O estado offline depende de conteúdo local disponível.",
      "Conflitos de edição podem exigir reconciliação conforme serviço.",
      "Sincronizar é sinônimo obrigatório de backup independente e imune a exclusões."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: arquivos sob demanda podem representar itens remotos na listagem local.",
      "Adequada: uso offline requer disponibilidade de dados no dispositivo.",
      "Adequada: alterações concorrentes podem causar conflitos e versões divergentes.",
      "Correta para EXCETO: sincronização propaga mudanças e não garante cópias protegidas de exclusões."
    ],
    "explanation": "Cópia independente com recuperação verificada é diferente da mera replicação de estado corrente. O estado somente online pode exigir rede, e conflitos de sincronização dependem do serviço. Equiparar sincronização a backup independente é incorreto, pois exclusões e alterações erradas podem ser propagadas a todas as cópias sincronizadas.",
    "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Um arquivo listado pode ainda não estar integralmente baixado.",
    "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Dois computadores sincronizam uma pasta, mas mantêm backup independente para preservar arquivos apagados acidentalmente.",
    "challenge": "Qual característica transforma uma cópia em opção confiável de recuperação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-005-01",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-005",
    "topic": "Compartilhamento: links, permissões e colaboração segura",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um arquivo armazenado em nuvem torna-se automaticamente público para qualquer pessoa na internet, independentemente de suas configurações de compartilhamento.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação é falsa: armazenar remotamente não é publicar irrestritamente.",
      "Correta: Arquivos podem estar privados e acessíveis somente a pessoas ou grupos autorizados, conforme serviço e política."
    ],
    "explanation": "Arquivos podem estar privados e acessíveis somente a pessoas ou grupos autorizados, conforme serviço e política. Armazenar em nuvem não equivale a publicar na internet. Quem pode consultar o arquivo depende das configurações de compartilhamento, da identidade dos destinatários e das políticas administrativas aplicadas.",
    "concept": "Compartilhar concede acesso a terceiros conforme identidade, escopo e nível de permissão; link público e convite nominal não oferecem necessariamente a mesma proteção.",
    "trap": "Marcar CERTO sem considerar que arquivos podem estar privados e acessíveis somente a pessoas ou grupos autorizados, conforme serviço e política.",
    "examTip": "Identifique o destinatário, o dado e a ação permitida; o princípio do menor privilégio costuma definir a opção mais adequada.",
    "newExample": "Uma pasta institucional exige convite nominal e autenticação para acesso a atas internas.",
    "challenge": "Que diferença existe entre acesso nominal e link liberado a qualquer pessoa com a URL?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-005-02",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-005",
    "topic": "Compartilhamento: links, permissões e colaboração segura",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma chefia deseja que os membros da equipe leiam o comunicado, mas não editem seu conteúdo. Qual permissão é mais adequada?",
    "options": [
      "Edição completa para qualquer pessoa",
      "Acesso público irrestrito",
      "Permissão de visualização para destinatários definidos",
      "Transferência de propriedade para todos"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: edição permite modificações que não são necessárias à tarefa.",
      "Incorreta: acesso público amplia exposição e não atende ao princípio do menor privilégio.",
      "Correta: visualização restrita habilita leitura sem liberar mudanças no conteúdo.",
      "Incorreta: transferir propriedade não é necessário para consultar uma mensagem."
    ],
    "explanation": "O menor privilégio exige oferecer somente o acesso indispensável à atividade. Visualizador pode consultar sem editar diretamente o conteúdo; editor teria poderes de alteração e acesso público amplia indevidamente a audiência. O princípio de menor privilégio favorece a permissão restrita requerida pela chefia.",
    "concept": "Compartilhar concede acesso a terceiros conforme identidade, escopo e nível de permissão; link público e convite nominal não oferecem necessariamente a mesma proteção.",
    "trap": "Marcar o distrator “Edição completa para qualquer pessoa” sem perceber o erro: edição permite modificações que não são necessárias à tarefa.",
    "examTip": "Identifique o destinatário, o dado e a ação permitida; o princípio do menor privilégio costuma definir a opção mais adequada.",
    "newExample": "Um comunicado interno é compartilhado em modo somente leitura com servidores previamente cadastrados.",
    "challenge": "Como permitir revisão com comentários sem conceder direito de modificar o texto principal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-005-03",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-005",
    "topic": "Compartilhamento: links, permissões e colaboração segura",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie: I. Link “qualquer pessoa com o link” pode ampliar a audiência do arquivo. II. Permissão de editor é idêntica à de visualizador quanto à alteração do conteúdo. III. Revisar permissões após mudança de equipe é medida de segurança. Estão corretas:",
    "options": [
      "Apenas I e III",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: acesso por link amplo pode expor dados e permissões precisam ser revisadas; II é falsa.",
      "Incorreta: editor e visualizador não são equivalentes nas capacidades de alteração.",
      "Incorreta: II é falsa e a exposição de link amplo também é relevante.",
      "Incorreta: II invalida a alternativa que considera todas verdadeiras."
    ],
    "explanation": "Permissões distintas produzem capacidades distintas; gestão periódica de acesso reduz riscos. Um link acessível por qualquer pessoa que o possua pode ampliar a audiência; revisar privilégios após mudanças da equipe reduz exposições. Editor e visualizador não têm autorização idêntica, tornando a segunda proposição falsa.",
    "concept": "Compartilhar concede acesso a terceiros conforme identidade, escopo e nível de permissão; link público e convite nominal não oferecem necessariamente a mesma proteção.",
    "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: editor e visualizador não são equivalentes nas capacidades de alteração.",
    "examTip": "Identifique o destinatário, o dado e a ação permitida; o princípio do menor privilégio costuma definir a opção mais adequada.",
    "newExample": "Um setor retira o acesso de estagiário que concluiu atividades sem apagar os documentos institucionais.",
    "challenge": "Qual efeito de compartilhar link com privilégios maiores do que o necessário?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-05-005-04",
    "moduleId": "INF-05",
    "subtopicId": "INF-05-005",
    "topic": "Compartilhamento: links, permissões e colaboração segura",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. visualizador; 2. comentarista; 3. editor a A. alterar o conteúdo autorizado; B. consultar o documento sem editar; C. registrar observações sem edição direta, quando o serviço permite.",
    "options": [
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-A, 2-C, 3-B",
      "1-B, 2-A, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: visualização é leitura, comentário adiciona observações e edição permite modificar conteúdo.",
      "Incorreta: visualizador não tem por definição permissão para inserir comentários.",
      "Incorreta: visualizador não é equivalente ao editor quanto à alteração.",
      "Incorreta: comentarista e editor têm capacidades diferentes e foram trocados."
    ],
    "explanation": "Níveis de compartilhamento dependem do serviço, mas leitura, comentário e edição são capacidades logicamente distintas. Visualizar permite leitura, comentar autoriza registrar observações conforme o serviço, e editar permite modificar o documento. Atribuir permissões distintas separa contribuição, revisão e responsabilidade pelo conteúdo final.",
    "concept": "Compartilhar concede acesso a terceiros conforme identidade, escopo e nível de permissão; link público e convite nominal não oferecem necessariamente a mesma proteção.",
    "trap": "Marcar o distrator “1-C, 2-B, 3-A” sem perceber o erro: visualizador não tem por definição permissão para inserir comentários.",
    "examTip": "Identifique o destinatário, o dado e a ação permitida; o princípio do menor privilégio costuma definir a opção mais adequada.",
    "newExample": "Um grupo recebe link para comentar uma minuta; somente o redator responsável altera a versão final.",
    "challenge": "Qual vantagem administrativa existe em separar a coleta de sugestões da edição final?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
