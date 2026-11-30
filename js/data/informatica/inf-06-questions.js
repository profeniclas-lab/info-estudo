/** INFO-ESTUDO: 20 questões autorais INF-06; IDs e gabaritos originais estáveis. */
export const INF_06_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-06-001-01",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-001",
    "topic": "Interface, criação, abertura e nomes de documentos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Renomear um arquivo no Google Documentos modifica sua identificação, mas não implica, por si só, criar uma segunda cópia ou deslocá-lo para outra pasta.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O nome pode ser alterado independentemente da pasta e não cria cópia por si mesmo; criar cópia exige operação específica.",
      "Incorreta: A operação de renomeação conserva a identidade e a localização do arquivo, portanto não equivale a duplicar ou mover."
    ],
    "explanation": "O nome pode ser alterado independentemente da pasta e não cria cópia por si mesmo; criar cópia exige operação específica. O título é um atributo do mesmo documento: alterar esse atributo não troca sua identidade no Drive nem produz outro registro independente. Uma cópia ou movimentação depende de comandos próprios.",
    "concept": "O Google Documentos é um editor de textos integrado ao Google Drive; o nome identifica o arquivo, enquanto sua localização e suas permissões definem como ele é encontrado e acessado.",
    "trap": "A operação de renomeação conserva a identidade e a localização do arquivo, portanto não equivale a duplicar ou mover.",
    "examTip": "Para julgar uma operação de arquivo, pergunte separadamente se mudou nome, pasta ou quantidade de arquivos.",
    "newExample": "Um ofício antes chamado \"Minuta 4\" recebe o nome \"Ofício 14\" sem que sua pasta no Drive seja alterada.",
    "challenge": "Como distinguir alteração de título, mudança de pasta e criação de cópia no histórico de um processo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-001-02",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-001",
    "topic": "Interface, criação, abertura e nomes de documentos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma equipe precisa preservar o mesmo documento, mas corrigir seu título antes de compartilhá-lo. Qual ação atende ao objetivo?",
    "options": [
      "Renomear o documento original no campo de título.",
      "Escolher criar uma cópia para cada correção no título.",
      "Abrir o documento em outra aba e presumir que uma nova cópia foi criada.",
      "Trocar a pasta por uma lista de arquivos recentes."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Modificar o título identifica melhor o mesmo arquivo sem exigir duplicação ou mudança de pasta.",
      "Incorreta: Criar cópia introduz outro arquivo e versões paralelas desnecessárias para mera correção de nome.",
      "Incorreta: Abrir uma segunda aba normalmente mostra o mesmo documento, não gera novo arquivo independente.",
      "Incorreta: Recentes é uma visualização de acesso; não é um destino de armazenamento criado para renomear."
    ],
    "explanation": "O campo de título permite corrigir o nome sem mudar o conteúdo ou a localização do arquivo. A equipe precisa preservar o arquivo que será compartilhado, inclusive seu histórico e suas permissões. Renomear altera somente a identificação; duplicar abriria outro objeto que exigiria controle próprio.",
    "concept": "O Google Documentos é um editor de textos integrado ao Google Drive; o nome identifica o arquivo, enquanto sua localização e suas permissões definem como ele é encontrado e acessado.",
    "trap": "Criar cópia introduz outro arquivo e versões paralelas desnecessárias para mera correção de nome.",
    "examTip": "O verbo preservar no enunciado exclui a ação Criar uma cópia; compare o objetivo com o efeito real de cada comando.",
    "newExample": "A coordenação altera \"Rascunho sem título\" para \"Escala Atendimento 2026\" mantendo os colaboradores do arquivo.",
    "challenge": "Que evidência diferenciaria uma nova cópia de uma simples alteração no título?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-001-03",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-001",
    "topic": "Interface, criação, abertura e nomes de documentos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre arquivos no Google Documentos e no Drive, avalie: I. O título pode ser alterado sem editar o corpo do documento. II. A seção Recentes é necessariamente a pasta física onde todos os arquivos ficam. III. Abrir o mesmo arquivo em duas abas cria obrigatoriamente dois arquivos independentes. Assinale a alternativa correta.",
    "options": [
      "Apenas I.",
      "Apenas II.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Somente I é correta: o título é editável; Recentes não é pasta obrigatória e abrir abas não duplica arquivo.",
      "Incorreta: Recentes apresenta itens acessados e não estabelece a localização física dos documentos apresentados.",
      "Incorreta: Abrir duas abas do mesmo documento não executa criação de cópia, tornando a afirmativa III incorreta.",
      "Incorreta: As afirmações II e III confundem lista de navegação e visualização repetida com operações de arquivo."
    ],
    "explanation": "Alterar título é independente de local e conteúdo; Recentes não é pasta universal; duas abas podem exibir o mesmo arquivo. A primeira afirmação trata apenas do título; as outras confundem formas de localizar ou exibir um documento com ações de armazenamento. A lista Recentes é uma visualização, e outra aba pode apontar ao mesmo arquivo.",
    "concept": "O Google Documentos é um editor de textos integrado ao Google Drive; o nome identifica o arquivo, enquanto sua localização e suas permissões definem como ele é encontrado e acessado.",
    "trap": "Recentes apresenta itens acessados e não estabelece a localização física dos documentos apresentados.",
    "examTip": "Avalie I, II e III isoladamente: mudar metadados, navegar e duplicar são operações diferentes.",
    "newExample": "A servidora encontra o mesmo relatório por pesquisa e por Recentes, sem deslocar a pasta que o contém.",
    "challenge": "Quais ações efetivamente mudariam a organização ou a quantidade de arquivos no Drive?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-001-04",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-001",
    "topic": "Interface, criação, abertura e nomes de documentos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Ao organizar minutas no Google Drive, todas as operações abaixo mantêm o mesmo arquivo sem criar outra cópia, EXCETO:",
    "options": [
      "Abrir a minuta e editar seu título.",
      "Abrir a mesma minuta em outra guia do navegador.",
      "Criar uma cópia da minuta para nova versão de trabalho.",
      "Localizar a minuta por pesquisa do Drive."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Renomear não produz outra cópia, embora mude o nome exibido para identificar o arquivo.",
      "Incorreta: Outra guia pode mostrar o arquivo original, sem executar operação de duplicação.",
      "Correta: Criar uma cópia é precisamente a operação que acrescenta outro arquivo ao conjunto.",
      "Incorreta: Pesquisar só procura um arquivo existente e não altera sua quantidade."
    ],
    "explanation": "O comando de criação de cópia produz um arquivo distinto, diferentemente das operações de abrir, localizar e renomear. Abrir uma guia, pesquisar e renomear não fazem surgir um segundo arquivo. Criar uma cópia é a única ação que gera um item distinto e, por isso, satisfaz a exceção solicitada.",
    "concept": "O Google Documentos é um editor de textos integrado ao Google Drive; o nome identifica o arquivo, enquanto sua localização e suas permissões definem como ele é encontrado e acessado.",
    "trap": "Renomear não produz outra cópia, embora mude o nome exibido para identificar o arquivo.",
    "examTip": "Em questões EXCETO, procure primeiro qual operação efetivamente aumenta a quantidade de arquivos.",
    "newExample": "O setor faz uma cópia de \"Modelo Ofício\" para um novo processo, preservando o arquivo-base intacto.",
    "challenge": "Por que pesquisar e abrir um modelo não geram nova versão de trabalho por si só?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-002-01",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-002",
    "topic": "Texto, seleção, edição, copiar e colar",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando um trecho é copiado e colado em outro parágrafo, a operação normalmente retira a ocorrência da posição de origem.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação descreve o efeito de recortar, mas atribui esse efeito a copiar e colar, operações de duplicação.",
      "Correta: Copiar preserva a ocorrência original e permite inserir outra no destino; apenas recortar retira o trecho de origem."
    ],
    "explanation": "Copiar preserva a ocorrência original e permite inserir outra no destino; apenas recortar retira o trecho de origem. Na cópia, o trecho de origem continua no documento e pode aparecer também no destino; no recorte, ele deixa a posição inicial. O enunciado descreve recortar, embora use a palavra copiar.",
    "concept": "Selecionar delimita o conteúdo da operação; copiar mantém o original, recortar remove-o da posição de origem e colar insere o conteúdo da área de transferência no destino.",
    "trap": "A afirmação descreve o efeito de recortar, mas atribui esse efeito a copiar e colar, operações de duplicação.",
    "examTip": "Depois de cada comando, conte quantas ocorrências permanecem na origem e quantas foram inseridas no destino.",
    "newExample": "A frase de aviso é copiada para outro parágrafo do comunicado e continua presente na introdução.",
    "challenge": "Que operação usaria para mover um trecho sem multiplicar o número de ocorrências?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-002-02",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-002",
    "topic": "Texto, seleção, edição, copiar e colar",
    "type": "vf",
    "difficulty": "media",
    "stem": "Julgue as ações do editor: I. Selecionar delimita o alvo de formatação. II. Recortar e colar tende a mover o trecho. III. Copiar e colar exige excluir o original. Qual sequência está correta?",
    "options": [
      "V – V – F.",
      "V – F – V.",
      "F – V – F.",
      "F – F – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Seleção delimita a operação, recorte desloca o conteúdo, e cópia não exige exclusão do original.",
      "Incorreta: Recortar com posterior colagem normalmente move texto; cópia não pressupõe apagar origem.",
      "Incorreta: Uma seleção realmente identifica quais caracteres ou objetos serão afetados pela edição.",
      "Incorreta: As duas primeiras proposições descrevem corretamente seleção e recorte; a terceira é falsa."
    ],
    "explanation": "As proposições I e II são verdadeiras; a III confunde duplicação por cópia com movimentação por recorte. I é verdadeira porque a seleção define o alcance da edição; II é verdadeira porque recortar e colar transfere a ocorrência. III é falsa: copiar não obriga a apagar a frase anterior.",
    "concept": "Selecionar delimita o conteúdo da operação; copiar mantém o original, recortar remove-o da posição de origem e colar insere o conteúdo da área de transferência no destino.",
    "trap": "Recortar com posterior colagem normalmente move texto; cópia não pressupõe apagar origem.",
    "examTip": "Marque cada proposição V ou F antes de comparar a sequência com as alternativas.",
    "newExample": "Na minuta, a assistente seleciona o número do processo, move uma frase por recorte e copia o aviso de rodapé.",
    "challenge": "Explique a diferença entre a posição do cursor e uma seleção de múltiplos caracteres.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-002-03",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-002",
    "topic": "Texto, seleção, edição, copiar e colar",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Copiar; 2. Recortar; 3. Colar; 4. Desfazer. A. Inserir o conteúdo transferido; B. Reverter alteração recente; C. Preservar original e enviar cópia à área de transferência; D. Retirar o trecho da origem para possível movimentação. Selecione a correspondência.",
    "options": [
      "1–C; 2–D; 3–A; 4–B.",
      "1–D; 2–C; 3–B; 4–A.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–B; 2–D; 3–A; 4–C."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Copiar mantém a origem, recortar retira, colar insere, e desfazer reverte edição recente.",
      "Incorreta: Inverte copiar e recortar e também confunde inserção com reversão de edição.",
      "Incorreta: Recortar não insere texto no destino; inserir é operação específica de colar.",
      "Incorreta: Desfazer reverte uma alteração, e não é sinônimo de copiar para a área de transferência."
    ],
    "explanation": "Cada operação tem efeito específico: preservar, retirar, inserir ou reverter uma alteração. A associação resolve quatro ações com finalidades distintas: copiar preserva, recortar retira, colar insere e desfazer reverte uma edição. Confundir desfazer com colar troca a direção do processo de edição.",
    "concept": "Selecionar delimita o conteúdo da operação; copiar mantém o original, recortar remove-o da posição de origem e colar insere o conteúdo da área de transferência no destino.",
    "trap": "Inverte copiar e recortar e também confunde inserção com reversão de edição.",
    "examTip": "Verifique a associação pelo efeito do comando, e não por semelhança verbal entre os nomes.",
    "newExample": "Após erro de colagem, o redator desfaz a inserção e depois copia apenas o trecho correto.",
    "challenge": "Como verificar se o trecho inicial deve permanecer antes de escolher copiar ou recortar?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-002-04",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-002",
    "topic": "Texto, seleção, edição, copiar e colar",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Uma servidora quer mover um parágrafo sem deixá-lo na posição original. Primeiro deve ______ o trecho, depois usar ______ e finalmente ______ no destino.",
    "options": [
      "selecionar; recortar; colar.",
      "selecionar; copiar; colar.",
      "excluir; copiar; desfazer.",
      "colar; selecionar; recortar."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A sequência delimita o conteúdo, remove-o da origem e o insere em novo ponto.",
      "Incorreta: Copiar mantém a ocorrência inicial, portanto não atende ao requisito de mover sem duplicar.",
      "Incorreta: Depois de excluir, não há seleção adequada a copiar; desfazer não executa deslocamento final.",
      "Incorreta: A ordem começa inserindo algo sem definir origem e termina removendo, não concluindo movimentação."
    ],
    "explanation": "A seleção identifica o parágrafo, o recorte retira a ocorrência original e a colagem a posiciona no destino. Primeiro é preciso indicar qual parágrafo será movido; depois, o recorte o remove da posição inicial; por último, a colagem o insere no novo local. Copiar falharia porque conservaria duas ocorrências.",
    "concept": "Selecionar delimita o conteúdo da operação; copiar mantém o original, recortar remove-o da posição de origem e colar insere o conteúdo da área de transferência no destino.",
    "trap": "Copiar mantém a ocorrência inicial, portanto não atende ao requisito de mover sem duplicar.",
    "examTip": "Questões de lacunas com etapas exigem sequência operacional completa, inclusive a seleção anterior ao recorte.",
    "newExample": "Uma observação sobre identificação de documentos é movida do rodapé para a primeira seção após seleção do trecho.",
    "challenge": "Por que a sequência copiar/colar não é suficiente quando a instrução exige remover a origem?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-003-01",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-003",
    "topic": "Formatação de fonte, parágrafos e estilos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Aplicar apenas negrito e tamanho maior a um subtítulo não garante que ele tenha sido marcado como nível estrutural de cabeçalho no documento.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Formatação manual altera aspecto visual; estilos de cabeçalho expressam estrutura reconhecida pelo editor.",
      "Incorreta: Fonte grande não transforma automaticamente um trecho em um nível de navegação estruturado."
    ],
    "explanation": "Formatação manual altera aspecto visual; estilos de cabeçalho expressam estrutura reconhecida pelo editor. Negrito e corpo maior produzem destaque visual, mas não atribuem necessariamente o papel estrutural de cabeçalho. A hierarquia reconhecida pelo editor depende do estilo aplicado ao parágrafo.",
    "concept": "Formatação de caracteres modifica aparência de trechos, formatação de parágrafos controla organização do bloco e estilos de título indicam hierarquia semântica.",
    "trap": "Fonte grande não transforma automaticamente um trecho em um nível de navegação estruturado.",
    "examTip": "Diferencie aparência tipográfica de metadados estruturais que permitem navegação por títulos.",
    "newExample": "No manual de rotinas, o subtítulo \"Recepção\" recebe estilo de cabeçalho, facilitando a organização das seções.",
    "challenge": "Como um documento longo se beneficia de estilos em vez de formatação manual inconsistente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-003-02",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-003",
    "topic": "Formatação de fonte, parágrafos e estilos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um documento institucional possui quinze seções. Qual escolha facilita identificar níveis e manter consistência de títulos?",
    "options": [
      "Digitar todos os títulos em maiúsculas sem estilos.",
      "Aplicar estilos de cabeçalho de acordo com a hierarquia de seções.",
      "Criar recuos pressionando a barra de espaço repetidas vezes.",
      "Centralizar todo o documento para destacar os títulos."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Maiúsculas alteram aparência, mas não atribuem hierarquia estrutural reconhecida pelo editor.",
      "Correta: Cabeçalhos explicitam níveis, promovem consistência e apoiam recursos de navegação.",
      "Incorreta: Espaços não substituem controle de recuo e podem desalinhar com mudanças de fonte.",
      "Incorreta: Centralizar todo o conteúdo prejudica parágrafos comuns e não cria estrutura de cabeçalhos."
    ],
    "explanation": "Estilos de cabeçalho dão semântica hierárquica e uma aparência ajustável de modo consistente. Estilos de cabeçalho representam níveis lógicos de seção e auxiliam uma apresentação consistente. Maiúsculas, centralização e espaços podem mudar a aparência, mas não criam a mesma estrutura navegável.",
    "concept": "Formatação de caracteres modifica aparência de trechos, formatação de parágrafos controla organização do bloco e estilos de título indicam hierarquia semântica.",
    "trap": "Maiúsculas alteram aparência, mas não atribuem hierarquia estrutural reconhecida pelo editor.",
    "examTip": "Quando um documento é longo, prefira recursos que preservem a hierarquia após futuras edições.",
    "newExample": "A chefia aplica \"Cabeçalho 1\" às seções e \"Cabeçalho 2\" às subseções do regulamento.",
    "challenge": "Como diferenciar um cabeçalho semântico de um parágrafo apenas destacado com negrito?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-003-03",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-003",
    "topic": "Formatação de fonte, parágrafos e estilos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São procedimentos que contribuem para padronização estrutural de documentos, EXCETO:",
    "options": [
      "Usar níveis de cabeçalho nos títulos e subtítulos.",
      "Aplicar espaçamento de parágrafo pelas ferramentas do editor.",
      "Simular recuos com sequências variáveis de espaços comuns.",
      "Utilizar listas numeradas para instruções sequenciais."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Cabeçalhos preservam relações hierárquicas e ajudam a uniformizar seções.",
      "Incorreta: Controles de parágrafo são adequados e evitam simulações manuais frágeis.",
      "Correta: Inserir espaços não fornece controle estrutural consistente de recuo de parágrafo.",
      "Incorreta: Listas numeradas representam melhor uma ordem do que números digitados sem controle de lista."
    ],
    "explanation": "A simulação de recuo por espaços depende da largura dos caracteres e perde consistência ao editar o texto. Espaços inseridos manualmente são caracteres comuns, sujeitos à largura da fonte e a futuras alterações. O controle de recuo é um atributo de parágrafo e mantém alinhamento com mais previsibilidade.",
    "concept": "Formatação de caracteres modifica aparência de trechos, formatação de parágrafos controla organização do bloco e estilos de título indicam hierarquia semântica.",
    "trap": "Cabeçalhos preservam relações hierárquicas e ajudam a uniformizar seções.",
    "examTip": "A resposta EXCETO é a técnica que simula um recuo em vez de configurá-lo nas ferramentas de parágrafo.",
    "newExample": "Uma secretaria substitui dez espaços no início dos parágrafos por recuo configurado no estilo do corpo.",
    "challenge": "Por que os espaços não preservam alinhamento após alteração de fonte ou tamanho?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-003-04",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-003",
    "topic": "Formatação de fonte, parágrafos e estilos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Alterar fonte é formatação de caracteres. II. Alinhar parágrafo e ajustar recuos são operações de parágrafo. III. Estilo de cabeçalho e fonte grande são sempre equivalentes em estrutura. Assinale a correta.",
    "options": [
      "Apenas I.",
      "Apenas II e III.",
      "I, II e III.",
      "Apenas I e II."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A proposição II também é verdadeira, pois alinhamento e recuo pertencem à organização do parágrafo.",
      "Incorreta: Estilo estrutural não se confunde com simples aumento manual de fonte, invalidando III.",
      "Incorreta: III é falsa: aparência tipográfica não atribui necessariamente nível de cabeçalho reconhecido.",
      "Correta: Fonte é atributo visual local; alinhamento e recuo são de parágrafo; III confunde estilo com aparência."
    ],
    "explanation": "I e II descrevem corretamente escalas de formatação; III erra ao igualar hierarquia estrutural à aparência. As afirmativas I e II classificam corretamente propriedades de caracteres e de parágrafos. III é falsa porque uma palavra em fonte grande pode continuar marcada como texto normal, sem nível de cabeçalho.",
    "concept": "Formatação de caracteres modifica aparência de trechos, formatação de parágrafos controla organização do bloco e estilos de título indicam hierarquia semântica.",
    "trap": "A proposição II também é verdadeira, pois alinhamento e recuo pertencem à organização do parágrafo.",
    "examTip": "Em assertivas combinadas, uma afirmação falsa sobre estilos elimina qualquer alternativa que a inclua.",
    "newExample": "Uma circular usa fonte do corpo em 11 pontos, recuo de primeira linha e estilo de cabeçalho para o assunto.",
    "challenge": "Como provaria que um subtítulo foi estruturado sem depender apenas do tamanho de suas letras?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-004-01",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-004",
    "topic": "Inserção de tabelas, listas, imagens e links",
    "type": "ce",
    "difficulty": "media",
    "stem": "Uma tabela inserida no Google Documentos possui, por padrão, o mesmo sistema de fórmulas automáticas do Google Planilhas.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação confunde disposição tabular de texto com recursos próprios de um aplicativo de planilhas.",
      "Correta: Tabela de editor de texto organiza dados visualmente; não possui, por padrão, o motor de fórmulas das planilhas eletrônicas."
    ],
    "explanation": "Tabela de editor de texto organiza dados visualmente; não possui, por padrão, o motor de fórmulas das planilhas eletrônicas. Linhas e colunas em um documento organizam informações para leitura, mas não oferecem por padrão os mesmos recursos de cálculo, referências e funções de um editor de planilhas. A semelhança visual não implica equivalência funcional.",
    "concept": "Tabelas organizam informação tabular, listas organizam sequências ou itens, imagens acrescentam contexto e links conectam a recursos externos ou destinos internos.",
    "trap": "A afirmação confunde disposição tabular de texto com recursos próprios de um aplicativo de planilhas.",
    "examTip": "Identifique se a tabela apenas apresenta horários ou precisa recalcular valores e fórmulas.",
    "newExample": "Um ofício inclui uma tabela de dias e horários, enquanto valores de orçamento são calculados em arquivo de planilha.",
    "challenge": "Quando a equipe deveria preferir uma planilha em vez de tabela simples no documento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-004-02",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-004",
    "topic": "Inserção de tabelas, listas, imagens e links",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe os recursos: 1. Lista numerada; 2. Lista com marcadores; 3. Tabela; 4. Hiperlink. A. Informações em linhas e colunas; B. Referência clicável para destino; C. Etapas sequenciais; D. Itens sem ordenação necessária.",
    "options": [
      "1–D; 2–C; 3–A; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–B; 2–D; 3–A; 4–C."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Inverte a finalidade das listas numeradas e com marcadores; as demais relações não corrigem o erro.",
      "Correta: Numeração expressa sequência, marcadores agrupam, tabela compara e hiperlink aponta para destino.",
      "Incorreta: Marcadores não criam necessariamente tabela e tabela não se define como lista não ordenada.",
      "Incorreta: Hiperlinks apontam destinos; numeração não cumpre a função de referência clicável."
    ],
    "explanation": "A correspondência distingue estruturas de leitura, comparação visual e navegação. Lista numerada comunica ordem; marcadores agrupam itens; tabela permite cruzar linhas e colunas; hiperlink aponta a um destino. A correspondência é determinada pela finalidade informativa de cada recurso.",
    "concept": "Tabelas organizam informação tabular, listas organizam sequências ou itens, imagens acrescentam contexto e links conectam a recursos externos ou destinos internos.",
    "trap": "Inverte a finalidade das listas numeradas e com marcadores; as demais relações não corrigem o erro.",
    "examTip": "Relacione cada ferramenta a uma necessidade concreta: sequência, agrupamento, comparação ou navegação.",
    "newExample": "Uma orientação de atendimento inclui uma sequência de quatro etapas, itens de verificação e tabela de horários.",
    "challenge": "Que aspecto mudaria se uma sequência obrigatória fosse apresentada apenas com marcadores?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-004-03",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-004",
    "topic": "Inserção de tabelas, listas, imagens e links",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue: I. Lista numerada pode indicar ordem de execução. II. O texto exibido de um link sempre comprova que seu destino é oficial. III. Tabela em documento facilita comparar horários por setor. Selecione a sequência.",
    "options": [
      "V – V – V.",
      "F – F – V.",
      "V – F – V.",
      "V – F – F."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa: o texto visível do link pode divergir do endereço efetivamente acessado.",
      "Incorreta: I é verdadeira: a numeração pode representar sequência de passos obrigatórios.",
      "Correta: I e III são aplicações corretas; II confunde aparência de link com legitimidade do destino.",
      "Incorreta: III é verdadeira: linhas e colunas servem à organização comparativa de horários."
    ],
    "explanation": "Numeração ajuda na ordem e tabela compara dados; o texto clicável sozinho não valida o endereço de destino. I e III estão corretas porque numeração pode ordenar procedimentos e tabelas permitem comparar horários. II é falsa: o texto visível de um link pode divergir do endereço de destino, que precisa ser conferido.",
    "concept": "Tabelas organizam informação tabular, listas organizam sequências ou itens, imagens acrescentam contexto e links conectam a recursos externos ou destinos internos.",
    "trap": "II é falsa: o texto visível do link pode divergir do endereço efetivamente acessado.",
    "examTip": "Não tome um texto com aparência de site oficial como prova de que o endereço vinculado é confiável.",
    "newExample": "Antes de enviar um manual, o revisor verifica o link de formulário institucional e a tabela de horários.",
    "challenge": "Que verificação de segurança cabe realizar em um hiperlink antes de publicar o documento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-004-04",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-004",
    "topic": "Inserção de tabelas, listas, imagens e links",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um setor precisa apresentar cinco etapas obrigatórias para emissão de certidão e comparar os horários de três postos. A combinação mais adequada é:",
    "options": [
      "Lista numerada para etapas e tabela para horários.",
      "Marcadores sem ordem para etapas e frases corridas para horários.",
      "Somente imagem dos dados, sem texto de apoio.",
      "Somente hiperlinks sem conteúdo explicativo."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Numeração representa sequência e tabela permite leitura comparativa de horários por posto.",
      "Incorreta: Marcadores não salientam adequadamente sequência obrigatória e frases tornam comparação menos direta.",
      "Incorreta: Imagem isolada dificulta atualização, pesquisa e acessibilidade de informações operacionais.",
      "Incorreta: Links podem indicar recursos, mas não apresentam diretamente as etapas e horários solicitados."
    ],
    "explanation": "A estrutura combina lista sequencial e disposição tabular apropriadas à natureza de cada informação. Etapas obrigatórias têm sequência, portanto pedem numeração; horários de postos ficam mais claros em linhas e colunas. A escolha de dois recursos distintos atende simultaneamente às duas necessidades do enunciado.",
    "concept": "Tabelas organizam informação tabular, listas organizam sequências ou itens, imagens acrescentam contexto e links conectam a recursos externos ou destinos internos.",
    "trap": "Marcadores não salientam adequadamente sequência obrigatória e frases tornam comparação menos direta.",
    "examTip": "Separe a informação procedimental da comparativa antes de escolher o recurso de formatação.",
    "newExample": "A instituição usa uma lista de solicitação em cinco passos e uma tabela simples com horários de três balcões.",
    "challenge": "Como reorganizaria o conteúdo para melhorar leitura em tela e impressão?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-005-01",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-005",
    "topic": "Configuração de página, impressão e exportação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Baixar um documento como PDF normalmente cria uma cópia de distribuição e não exclui automaticamente seu original editável no Google Drive.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O download/exportação pode gerar um arquivo derivado sem substituir o documento colaborativo mantido no Drive.",
      "Incorreta: A existência de cópia em PDF não prova que a versão original foi removida ou convertida permanentemente."
    ],
    "explanation": "O download/exportação pode gerar um arquivo derivado sem substituir o documento colaborativo mantido no Drive. Baixar um PDF normalmente gera um arquivo de saída independente do documento editável no Drive. O original continua disponível para futuras revisões, a menos que seja excluído em outra operação.",
    "concept": "Configuração de página organiza margens, papel e orientação; imprimir envia a saída a um dispositivo ou PDF; exportar gera arquivo em formato escolhido sem necessariamente substituir o original.",
    "trap": "A existência de cópia em PDF não prova que a versão original foi removida ou convertida permanentemente.",
    "examTip": "Exportar não é excluir: acompanhe a existência do documento de origem e do arquivo gerado.",
    "newExample": "A chefia mantém minuta editável online e entrega cópia PDF conferida para consulta dos setores.",
    "challenge": "O que precisa ser verificado no PDF final antes de considerá-lo documento pronto para circulação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-005-02",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-005",
    "topic": "Configuração de página, impressão e exportação",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Para conferir a impressão de um comunicado, devem-se verificar ______ e ______; ao baixar uma cópia PDF, o ______ pode permanecer editável no Drive.",
    "options": [
      "somente a cor da fonte; nomes dos autores; papel impresso.",
      "margens; orientação; documento original.",
      "permissões públicas; posição do cursor; novo arquivo DOCX.",
      "histórico de versões; comentários; arquivo PDF apagado."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A cor da fonte e os autores não substituem verificação de margens e orientação; papel impresso não é o original.",
      "Correta: Margens e orientação determinam o layout físico, enquanto exportar PDF não remove automaticamente o original.",
      "Incorreta: Permissões e cursor não são controles principais da paginação exigida pelo enunciado.",
      "Incorreta: Histórico e comentários não substituem configuração de página e a exportação não implica apagar PDF."
    ],
    "explanation": "A revisão de margens e orientação prepara a impressão e o download em PDF preserva o original editável. Margens e orientação determinam como o conteúdo ocupa a página. Baixar uma versão em PDF não transforma automaticamente o arquivo colaborativo original em um PDF nem elimina sua editabilidade.",
    "concept": "Configuração de página organiza margens, papel e orientação; imprimir envia a saída a um dispositivo ou PDF; exportar gera arquivo em formato escolhido sem necessariamente substituir o original.",
    "trap": "A cor da fonte e os autores não substituem verificação de margens e orientação; papel impresso não é o original.",
    "examTip": "A sequência correta reúne duas configurações da página e identifica o documento original que continua no Drive.",
    "newExample": "Um boletim é configurado para papel A4, orientação retrato, e sua cópia PDF é conferida sem apagar a minuta.",
    "challenge": "Qual risco aparece quando uma tabela larga é exportada sem prévia avaliação da paginação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-005-03",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-005",
    "topic": "Configuração de página, impressão e exportação",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São verificações apropriadas antes de distribuir PDF de um documento institucional, EXCETO:",
    "options": [
      "Conferir se tabelas não ficaram cortadas nas páginas.",
      "Verificar destinatários, datas e anexos citados no texto.",
      "Presumir que todo PDF está automaticamente correto e acessível por ser PDF.",
      "Abrir a cópia gerada e checar a formatação final."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A conferência visual detecta problemas de paginação e disposição de tabelas na exportação.",
      "Incorreta: Consistência dos dados e anexos compõe revisão de documento institucional.",
      "Correta: O formato não garante correção, acessibilidade, segurança ou ausência de conteúdo incompleto.",
      "Incorreta: Examinar o PDF baixado confirma se a saída preservou apresentação e legibilidade previstas."
    ],
    "explanation": "O formato PDF preserva apresentação com frequência, mas não substitui inspeção de conteúdo, layout ou acessibilidade. PDF é um formato de distribuição, não um certificado de conteúdo correto ou de acessibilidade. Mesmo após a exportação, é necessário conferir paginação, textos, links e uso adequado de elementos gráficos.",
    "concept": "Configuração de página organiza margens, papel e orientação; imprimir envia a saída a um dispositivo ou PDF; exportar gera arquivo em formato escolhido sem necessariamente substituir o original.",
    "trap": "A conferência visual detecta problemas de paginação e disposição de tabelas na exportação.",
    "examTip": "Em um comando EXCETO, desconfie da opção que dispensa a conferência humana apenas pelo formato do arquivo.",
    "newExample": "O PDF gerado mostrou um cabeçalho isolado em página vazia; a equipe revisou quebras antes de distribuir.",
    "challenge": "Que diferença existe entre exportação técnica bem-sucedida e revisão documental aprovada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-06-005-04",
    "moduleId": "INF-06",
    "subtopicId": "INF-06-005",
    "topic": "Configuração de página, impressão e exportação",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Orientação paisagem altera a disposição da página. II. Exportar como DOCX pode ser útil para edição em programas compatíveis. III. Baixar PDF significa apagar o original do Drive. Marque a correta.",
    "options": [
      "Apenas I.",
      "I, II e III.",
      "Apenas II e III.",
      "Apenas I e II."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A proposição II também é válida: DOCX pode ser usado para edição em editores compatíveis.",
      "Incorreta: III é falsa: exportar/baixar não remove automaticamente o arquivo original da conta.",
      "Incorreta: III é falsa; a orientação também influencia a disposição física da folha.",
      "Correta: I descreve configuração de página e II descreve uso compatível; III confunde exportação com exclusão."
    ],
    "explanation": "I e II são verdadeiras e III é falsa, pois gerar cópia não apaga o documento colaborativo original. I e II descrevem funções diferentes: orientar a página modifica seu layout, enquanto exportar DOCX facilita edição em softwares compatíveis. III atribui à exportação uma exclusão que normalmente não ocorre.",
    "concept": "Configuração de página organiza margens, papel e orientação; imprimir envia a saída a um dispositivo ou PDF; exportar gera arquivo em formato escolhido sem necessariamente substituir o original.",
    "trap": "A proposição II também é válida: DOCX pode ser usado para edição em editores compatíveis.",
    "examTip": "Analise cada afirmação pela operação efetivamente realizada: configurar, exportar ou excluir.",
    "newExample": "A equipe entrega PDF ao público e mantém DOCX de intercâmbio e documento nativo para revisão interna.",
    "challenge": "Em qual cenário uma cópia exportada poderia divergir visualmente do original editável?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
