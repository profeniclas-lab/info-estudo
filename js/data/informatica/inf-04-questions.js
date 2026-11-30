/** INFO-ESTUDO — 20 questões autorais inéditas; módulo INF-04. */
export const INF_04_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-04-001-01",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-001",
    "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em C:\\Projetos\\2026\\ata.pdf, o arquivo ata.pdf está na pasta 2026, que por sua vez está dentro da pasta Projetos na unidade C:.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O caminho usa a estrutura hierárquica da unidade C: e indica corretamente pasta, subpasta e arquivo.",
      "Incorreta: Incorreto negar: os separadores do caminho estabelecem exatamente essa hierarquia."
    ],
    "explanation": "O caminho usa a estrutura hierárquica da unidade C: e indica corretamente pasta, subpasta e arquivo. Os separadores indicam uma hierarquia: unidade C:, pasta Projetos, subpasta 2026 e arquivo ata.pdf. O nome do arquivo sozinho não informa sua localização, que também depende das pastas anteriores no caminho.",
    "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
    "trap": "Marcar ERRADO sem considerar que o caminho usa a estrutura hierárquica da unidade C: e indica corretamente pasta, subpasta e arquivo.",
    "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
    "newExample": "O arquivo recibo.pdf em D:\\Compras\\Junho pertence à pasta Junho dentro de Compras.",
    "challenge": "Qual é a pasta imediatamente superior ao arquivo ata.pdf do enunciado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-001-02",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-001",
    "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Para abrir o Explorador de Arquivos no Windows 11 usando um atalho de sistema, qual combinação é apropriada?",
    "options": [
      "Win+E",
      "Ctrl+P",
      "Alt+F4",
      "Win+L"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Win+E abre o Explorador de Arquivos sem encerrar outras janelas.",
      "Incorreta: Ctrl+P normalmente aciona impressão no aplicativo atual.",
      "Incorreta: Alt+F4 costuma fechar a janela ativa ou acionar encerramento em contextos específicos.",
      "Incorreta: Win+L bloqueia a sessão em vez de abrir pastas."
    ],
    "explanation": "Win+E é o atalho do Windows para abrir o Explorador de Arquivos. Win+E abre o Explorador de Arquivos. Ctrl+P é associado à impressão em vários aplicativos, Alt+F4 fecha a janela ativa e Win+L bloqueia a sessão; são ações distintas e não substituem o atalho perguntado.",
    "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
    "trap": "Marcar o distrator “Ctrl+P” sem perceber o erro: ctrl+P normalmente aciona impressão no aplicativo atual.",
    "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
    "newExample": "Um usuário abre o Explorador com Win+E para anexar um PDF ao processo eletrônico.",
    "challenge": "Qual é a diferença entre abrir o Explorador e abrir diretamente um arquivo PDF?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-001-03",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-001",
    "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere a navegação: I. Uma unidade mapeada pode apontar para um local remoto. II. Mostrar pasta em Acesso Rápido necessariamente duplica os arquivos fisicamente. III. Um caminho absoluto identifica um local a partir de referência definida. Estão corretas:",
    "options": [
      "Apenas I e III",
      "Apenas I e II",
      "Apenas II e III",
      "Todas"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I e III são verdadeiras; Acesso Rápido pode apenas referenciar destinos.",
      "Incorreta: II confunde referência de navegação com cópia física.",
      "Incorreta: II é falsa, e unidades mapeadas podem ser remotas.",
      "Incorreta: II impede considerar as três afirmativas corretas."
    ],
    "explanation": "Letra de unidade pode representar recurso de rede; itens recentes não são necessariamente duplicações. Uma unidade mapeada pode indicar um compartilhamento remoto, e um caminho absoluto especifica a localização a partir de uma raiz. O Acesso Rápido organiza referências para navegação; não cria automaticamente uma segunda cópia física dos documentos.",
    "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
    "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI confunde referência de navegação com cópia física.",
    "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
    "newExample": "Um atalho de rede mostra pasta institucional na navegação sem armazenar os documentos duas vezes.",
    "challenge": "Qual evidência distinguiria uma cópia real de um simples apontamento no Explorador?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-001-04",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-001",
    "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. arquivo; 2. pasta; 3. caminho absoluto com A. sequência que parte de raiz/unidade; B. objeto que contém dados; C. contêiner que agrupa itens.",
    "options": [
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C",
      "1-B, 2-C, 3-A",
      "1-A, 2-C, 3-B"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: arquivo não é tipicamente o contêiner usado para organizar pastas.",
      "Incorreta: pasta não é um caminho absoluto por si só.",
      "Correta: arquivo armazena dados, pasta agrupa itens e caminho absoluto indica localização completa.",
      "Incorreta: arquivo e caminho absoluto representam objetos e descrições distintos."
    ],
    "explanation": "Os conceitos de arquivo, diretório e caminho servem a funções relacionadas mas não equivalentes. Arquivo contém dados, pasta organiza arquivos e subpastas, e caminho absoluto aponta desde a raiz ou unidade indicada. Um documento com mesmo nome em pastas diferentes não é necessariamente o mesmo item.",
    "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
    "trap": "Marcar o distrator “1-C, 2-B, 3-A” sem perceber o erro: arquivo não é tipicamente o contêiner usado para organizar pastas.",
    "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
    "newExample": "Uma equipe organiza arquivos em pastas por ano e identifica cada item pelo caminho completo.",
    "challenge": "Por que o nome ata.docx isoladamente pode não identificar unicamente um arquivo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-002-01",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-002",
    "topic": "Criar, renomear, selecionar, copiar, mover e excluir",
    "type": "ce",
    "difficulty": "media",
    "stem": "No Explorador de Arquivos, usar Ctrl+C seguido de Ctrl+V para copiar um documento significa que o original será removido de sua pasta automaticamente.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A descrição é falsa porque confunde operação de cópia com movimentação.",
      "Correta: Copiar preserva a origem; a remoção da origem é objetivo típico de mover, não de copiar."
    ],
    "explanation": "Copiar preserva a origem; a remoção da origem é objetivo típico de mover, não de copiar. Ctrl+C seguido de Ctrl+V realiza cópia e deixa o original disponível no destino anterior. Remover a origem corresponde à intenção usual de mover, por exemplo com recortar e colar, respeitando permissões e condições da operação.",
    "concept": "Copiar preserva a origem; mover altera a localização lógica; renomear muda o nome; excluir pode encaminhar à Lixeira conforme contexto.",
    "trap": "Marcar CERTO sem considerar que copiar preserva a origem; a remoção da origem é objetivo típico de mover, não de copiar.",
    "examTip": "Dê atenção à sequência de comandos e ao destino; em provas contextualizadas, origem e destino determinam o efeito.",
    "newExample": "A equipe copia modelo.docx para a pasta Maio e continua com modelo.docx na pasta Modelos.",
    "challenge": "Como seria possível deixar apenas o exemplar na pasta de destino?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-002-02",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-002",
    "topic": "Criar, renomear, selecionar, copiar, mover e excluir",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "No Windows 11, a operação ______ cria uma segunda instância de arquivo sem apagar a origem; a operação ______ altera a localização do arquivo.",
    "options": [
      "mover / renomear",
      "copiar / mover",
      "excluir / copiar",
      "renomear / compactar"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: mover não cria por definição cópia independente; renomear altera o nome.",
      "Correta: cópia preserva a origem e movimentação troca o local do item.",
      "Incorreta: excluir remove uma referência e copiar não exige remover a origem.",
      "Incorreta: renomeação e compactação são outras transformações, não as duas pedidas."
    ],
    "explanation": "Copiar e mover diferem no destino da origem; renomear e excluir são operações separadas. Copiar cria outro exemplar sem retirar o original; mover muda sua localização. Excluir elimina um item do local e renomear altera sua identificação, de modo que não satisfazem as lacunas apresentadas.",
    "concept": "Copiar preserva a origem; mover altera a localização lógica; renomear muda o nome; excluir pode encaminhar à Lixeira conforme contexto.",
    "trap": "Marcar o distrator “mover / renomear” sem perceber o erro: mover não cria por definição cópia independente; renomear altera o nome.",
    "examTip": "Dê atenção à sequência de comandos e ao destino; em provas contextualizadas, origem e destino determinam o efeito.",
    "newExample": "Um servidor faz cópia do plano anual em pasta de trabalho sem remover o documento de referência.",
    "challenge": "Por que a operação de copiar é útil para preservar um modelo antes da edição?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-002-03",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-002",
    "topic": "Criar, renomear, selecionar, copiar, mover e excluir",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Avalie: I. F2 pode renomear o item selecionado no Explorador. II. Selecionar vários itens com Ctrl costuma permitir escolha não contígua. III. Ctrl+X seguido de Ctrl+V é sempre sinônimo de cópia que mantém todos os originais.",
    "options": [
      "V – V – F",
      "V – F – V",
      "F – V – V",
      "V – V – V"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: F2 renomeia, Ctrl seleciona itens separados e recortar/colar tende a mover.",
      "Incorreta: Ctrl permite seleção de itens não contíguos nas listagens usuais.",
      "Incorreta: F2 é atalho de renomear e III não descreve a movimentação.",
      "Incorreta: recortar não assegura conservar a origem como cópia."
    ],
    "explanation": "O atalho F2 e as teclas de seleção são distintos das operações de copiar e recortar. F2 normalmente inicia renomeação, e Ctrl auxilia a seleção descontínua. Recortar com Ctrl+X e colar com Ctrl+V tem propósito de movimentação, não a simples duplicação de um arquivo na origem.",
    "concept": "Copiar preserva a origem; mover altera a localização lógica; renomear muda o nome; excluir pode encaminhar à Lixeira conforme contexto.",
    "trap": "Marcar o distrator “V – F – V” sem perceber o erro: ctrl permite seleção de itens não contíguos nas listagens usuais.",
    "examTip": "Dê atenção à sequência de comandos e ao destino; em provas contextualizadas, origem e destino determinam o efeito.",
    "newExample": "A responsável seleciona dois PDFs não adjacentes e renomeia um arquivo individual com F2.",
    "challenge": "Qual é o risco de não verificar a pasta de destino antes de colar?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-002-04",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-002",
    "topic": "Criar, renomear, selecionar, copiar, mover e excluir",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "No trabalho com arquivos, todas as descrições estão corretas, EXCETO:",
    "options": [
      "Renomear um arquivo não muda necessariamente seu conteúdo interno.",
      "Copiar uma pasta pode replicar sua estrutura de subpastas.",
      "O sistema pode solicitar ação diante de conflito de nomes no destino.",
      "Recortar e colar sempre mantém obrigatoriamente o arquivo na pasta original."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: renomear muda o nome, não uma transcrição dos dados internos.",
      "Adequada: uma cópia de diretório pode conter todos os itens selecionados.",
      "Adequada: conflitos de nomes exigem decisão conforme aplicação e local.",
      "Correta para EXCETO: recortar e colar é operação de transferência, não garantia de permanência da origem."
    ],
    "explanation": "Mover e copiar não são a mesma coisa e podem ter comportamentos específicos em contextos especiais. Renomear altera nome ou extensão, copiar pode reproduzir a estrutura de uma pasta e conflitos podem gerar avisos. A última alternativa é incompatível com a função de recortar e colar, que visa mover o item.",
    "concept": "Copiar preserva a origem; mover altera a localização lógica; renomear muda o nome; excluir pode encaminhar à Lixeira conforme contexto.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Renomear um arquivo não muda necessariamente seu conteúdo interno.",
    "examTip": "Dê atenção à sequência de comandos e ao destino; em provas contextualizadas, origem e destino determinam o efeito. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Um documento é transferido da pasta Entrada para a pasta Arquivados por recortar e colar.",
    "challenge": "Por que uma operação sobre uma unidade de rede pode exigir verificar permissões?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-003-01",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-003",
    "topic": "Extensões, formatos, propriedades e associações de arquivos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Renomear arquivo.txt para arquivo.pdf converte automaticamente a estrutura interna dos dados em um documento PDF válido e com todas as propriedades do formato.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A afirmação é falsa: conversão exige ferramenta capaz de gravar efetivamente no formato desejado.",
      "Correta: Mudar a extensão altera o nome e possivelmente a associação, mas não executa conversão do conteúdo interno."
    ],
    "explanation": "Mudar a extensão altera o nome e possivelmente a associação, mas não executa conversão do conteúdo interno. Substituir .txt por .pdf modifica a designação do arquivo, mas não reescreve seus bytes segundo a estrutura de um PDF. Converter exige uma operação de exportação ou transformação apropriada ao formato.",
    "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
    "trap": "Marcar CERTO sem considerar que mudar a extensão altera o nome e possivelmente a associação, mas não executa conversão do conteúdo interno.",
    "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
    "newExample": "Um editor exporta contrato.docx para PDF em vez de só substituir a extensão do nome.",
    "challenge": "Como verificar se a operação resultou em PDF realmente legível?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-003-02",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-003",
    "topic": "Extensões, formatos, propriedades e associações de arquivos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um usuário recebeu `comprovante.pdf.exe` por e-mail. Qual interpretação mais adequada para o nome do anexo no Windows?",
    "options": [
      "É necessariamente PDF porque contém “.pdf” no meio.",
      "Não há indicação de tipo porque possui dois pontos.",
      "A extensão final .exe sugere executável e exige cautela especial.",
      "Basta mudar a extensão para .pdf para eliminar qualquer risco."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: a extensão final importa para associação; “.pdf” no meio pode ser enganoso.",
      "Incorreta: o nome contém extensão identificável após o último ponto.",
      "Correta: .exe pode indicar programa executável, não PDF seguro.",
      "Incorreta: renomear não remove códigos potencialmente perigosos nem converte o arquivo."
    ],
    "explanation": "Extensões duplas podem disfarçar executáveis; a extensão final é importante, sem constituir garantia de segurança. Em comprovante.pdf.exe, o último sufixo sugere um executável no Windows; uma sequência anterior com .pdf não transforma o conteúdo em PDF. Ícone e extensão são pistas, não provas de autenticidade.",
    "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
    "trap": "Marcar o distrator “É necessariamente PDF porque contém “.pdf” no meio.” sem perceber o erro: a extensão final importa para associação; “.pdf” no meio pode ser enganoso.",
    "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
    "newExample": "Um setor mantém as extensões de arquivos visíveis para identificar anexos com nomes enganosos.",
    "challenge": "Por que o ícone de um arquivo não é prova conclusiva de legitimidade?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-003-03",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-003",
    "topic": "Extensões, formatos, propriedades e associações de arquivos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. A extensão participa da associação com aplicativo padrão. II. Um ícone de documento garante que o conteúdo foi examinado e é seguro. III. Um arquivo pode ser aberto por mais de um programa compatível. Estão corretas:",
    "options": [
      "Apenas II e III",
      "Apenas I e III",
      "Apenas I e II",
      "Todas"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: II é falsa porque o ícone pode depender de associação e não atesta segurança.",
      "Correta: extensão participa da associação e múltiplos programas podem suportar o mesmo formato.",
      "Incorreta: II continua falsa e III também pode ser verdadeira.",
      "Incorreta: II não é fundamento de segurança de conteúdo."
    ],
    "explanation": "Formato, extensão, associação e legitimidade do conteúdo são dimensões diferentes. A extensão influencia associações de abertura, e diferentes programas podem aceitar o mesmo formato; I e III são verdadeiras. Um ícone familiar pode ser escolhido ou falsificado, portanto não assegura análise do conteúdo nem segurança.",
    "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
    "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iI é falsa porque o ícone pode depender de associação e não atesta segurança.",
    "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
    "newExample": "Uma planilha .xlsx pode abrir em programas compatíveis, sem que seu ícone prove autenticidade.",
    "challenge": "Qual teste é necessário para verificar formato real em vez de apenas olhar o nome?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-003-04",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-003",
    "topic": "Extensões, formatos, propriedades e associações de arquivos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. extensão; 2. formato; 3. aplicativo padrão com A. estrutura codificada dos dados; B. programa escolhido para abertura; C. sufixo do nome do arquivo.",
    "options": [
      "1-C, 2-A, 3-B",
      "1-A, 2-C, 3-B",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: extensão é sufixo, formato estrutura de dados, aplicativo padrão a associação de abertura.",
      "Incorreta: sufixo e estrutura interna não são a mesma propriedade.",
      "Incorreta: formato não é simplesmente a escolha de um aplicativo.",
      "Incorreta: programa padrão não é o sufixo do nome do arquivo."
    ],
    "explanation": "O nome pode indicar formato, mas não muda automaticamente os dados armazenados nem comprova integridade. Extensão é parte do nome, formato é a estrutura real dos dados e aplicativo padrão é a preferência de abertura do sistema. Confundir qualquer um desses conceitos pode gerar falsas conclusões sobre a natureza do arquivo.",
    "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
    "trap": "Marcar o distrator “1-A, 2-C, 3-B” sem perceber o erro: sufixo e estrutura interna não são a mesma propriedade.",
    "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
    "newExample": "Um navegador padrão abre um PDF, enquanto outro aplicativo também poderia processar esse mesmo arquivo.",
    "challenge": "O que acontece quando o usuário altera apenas o aplicativo padrão do formato PDF?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-004-01",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-004",
    "topic": "Pesquisa, classificação, visualização e organização",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ordenar a listagem do Explorador de Arquivos por data de modificação muda a sequência de apresentação dos itens, mas não altera necessariamente os documentos armazenados.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ordenação modifica a disposição na interface; a operação não reescreve o conteúdo dos arquivos por si só.",
      "Incorreta: Incorreto negar: organizar visualização é diferente de alterar dados persistentes."
    ],
    "explanation": "Ordenação modifica a disposição na interface; a operação não reescreve o conteúdo dos arquivos por si só. Ordenar modifica o critério de exibição, por exemplo data ou nome. O procedimento não regrava sozinho os dados de cada documento, embora outras ações posteriores do usuário possam de fato alterar arquivos.",
    "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
    "trap": "Marcar ERRADO sem considerar que ordenação modifica a disposição na interface; a operação não reescreve o conteúdo dos arquivos por si só.",
    "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos.",
    "newExample": "Um funcionário passa de ordem alfabética para ordem por tamanho e mantém os documentos intactos.",
    "challenge": "Como a ordenação por tamanho pode auxiliar na identificação de arquivos muito grandes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-004-02",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-004",
    "topic": "Pesquisa, classificação, visualização e organização",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: ______ altera a ordem dos itens apresentados; ______ restringe os itens visíveis a um critério determinado.",
    "options": [
      "Excluir / classificar",
      "Ordenar / filtrar",
      "Mover / renomear",
      "Compactar / criar"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: excluir modifica a existência do item, enquanto classificar não descreve o filtro.",
      "Correta: ordenação muda sequência, e filtragem restringe a visualização conforme regra.",
      "Incorreta: movimentar e renomear são operações sobre os objetos armazenados.",
      "Incorreta: compactação e criação não se resumem a organizar uma listagem."
    ],
    "explanation": "Ordenação e filtragem atuam sobre o modo de exibição, não necessariamente sobre o conteúdo em disco. Ordenação muda a sequência dos itens, enquanto filtragem restringe temporariamente o que aparece segundo um critério. Nenhuma dessas duas ações implica exclusão ou movimentação efetiva dos documentos.",
    "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
    "trap": "Marcar o distrator “Excluir / classificar” sem perceber o erro: excluir modifica a existência do item, enquanto classificar não descreve o filtro.",
    "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos.",
    "newExample": "No arquivo de processos, um filtro por PDF exibe apenas documentos daquele tipo sem apagar planilhas.",
    "challenge": "Por que um filtro não é método adequado de exclusão definitiva de documentos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-004-03",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-004",
    "topic": "Pesquisa, classificação, visualização e organização",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Julgue: I. Resultados de pesquisa podem depender da pasta de origem e das permissões. II. Filtrar por extensão exclui automaticamente os itens não correspondentes. III. Busca por conteúdo em todo tipo de arquivo é garantida mesmo sem indexação ou suporte ao formato. Estão corretas:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas I e III",
      "I, II e III"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: só I é defensável; escopo e permissões afetam pesquisa, sem garantir busca em todo formato.",
      "Incorreta: filtro não executa exclusão física dos outros itens.",
      "Incorreta: III generaliza capacidade de busca que depende de indexação e formato.",
      "Incorreta: II e III são falsas e invalidam a opção ampla."
    ],
    "explanation": "Localização, indexação e permissões condicionam busca; filtro não remove itens não exibidos. A busca pode variar pelo local consultado, por permissões, indexação e capacidade de ler o formato. Filtrar não exclui os arquivos ocultados; pesquisar conteúdo não é universalmente garantido para imagens ou formatos não suportados.",
    "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
    "trap": "Marcar o distrator “Apenas II” sem perceber o erro: filtro não executa exclusão física dos outros itens.",
    "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos.",
    "newExample": "Um usuário procura palavra interna de um PDF digitalizado por imagem, sem OCR, e não encontra o trecho.",
    "challenge": "Que diferença há entre pesquisar nome de arquivo e pesquisar seu conteúdo textual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-004-04",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-004",
    "topic": "Pesquisa, classificação, visualização e organização",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Em uma auditoria documental, as ações abaixo não precisam alterar o conteúdo dos arquivos, EXCETO:",
    "options": [
      "Ordenar a pasta por tamanho.",
      "Filtrar a lista para mostrar somente PDFs.",
      "Alterar o modo de exibição para detalhes.",
      "Abrir e sobrescrever uma planilha com novos valores de dados."
    ],
    "answer": 3,
    "optionComments": [
      "Adequada: ordenar modifica posição visual dos itens.",
      "Adequada: filtro esconde temporariamente itens fora do critério.",
      "Adequada: visualização em detalhes muda colunas e exibição.",
      "Correta para EXCETO: salvar novos valores sobrescreve dados e altera o conteúdo da planilha."
    ],
    "explanation": "Operações de apresentação são distintas da edição e gravação efetiva do arquivo. Ordenar, filtrar e escolher a visualização são operações de interface. Abrir, alterar células e sobrescrever uma planilha modifica os dados persistidos, caracterizando a exceção solicitada.",
    "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
    "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Ordenar a pasta por tamanho.",
    "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
    "newExample": "Uma unidade reorganiza visualmente arquivos por data sem modificar seus conteúdos.",
    "challenge": "Como distinguir mudança de metadado ou conteúdo de mudança apenas na interface?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-005-01",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-005",
    "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um arquivo ZIP é obrigatoriamente criptografado e protegido por senha apenas por ter sido compactado; por isso pode ser distribuído sem conferir permissões.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A assertiva é falsa: compactação não implica confidencialidade nem impede compartilhamento indevido.",
      "Correta: ZIP pode agrupar e comprimir arquivos sem qualquer criptografia ou senha; segurança exige controles específicos."
    ],
    "explanation": "ZIP pode agrupar e comprimir arquivos sem qualquer criptografia ou senha; segurança exige controles específicos. ZIP é formato de arquivo que pode agrupar e comprimir conteúdos; criptografia e senha são recursos adicionais, que não são inerentes a qualquer ZIP. Para dados sensíveis, também importam permissões e canal de envio.",
    "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
    "trap": "Marcar CERTO sem considerar que zIP pode agrupar e comprimir arquivos sem qualquer criptografia ou senha; segurança exige controles específicos.",
    "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
    "newExample": "Um conjunto de PDFs é compactado em ZIP simples e continua legível para quem recebe o pacote.",
    "challenge": "Qual recurso seria necessário para impedir a leitura por pessoas não autorizadas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-005-02",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-005",
    "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um usuário apaga somente o atalho de um relatório na área de trabalho. Em situação usual, qual é o efeito sobre o arquivo de destino?",
    "options": [
      "O arquivo original é automaticamente destruído.",
      "O aplicativo associado ao documento é desinstalado.",
      "A referência é removida, mas o original pode permanecer no local de destino.",
      "Todos os atalhos do mesmo programa são removidos."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: excluir atalho não realiza exclusão necessária do alvo.",
      "Incorreta: a remoção de atalho não é o desinstalador do programa.",
      "Correta: o atalho é referência, e o objeto original em geral permanece disponível.",
      "Incorreta: o efeito não deve ser generalizado a outros atalhos."
    ],
    "explanation": "Atalhos são referências: apagar a referência não é o mesmo que excluir o alvo. Um atalho é uma referência que aponta para arquivo, pasta ou aplicativo. Excluir somente esse apontamento não desinstala um programa nem determina a exclusão do alvo situado em outra pasta.",
    "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
    "trap": "Marcar o distrator “O arquivo original é automaticamente destruído.” sem perceber o erro: excluir atalho não realiza exclusão necessária do alvo.",
    "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
    "newExample": "Um atalho para a pasta Atas é removido da área de trabalho, mas o diretório continua no servidor.",
    "challenge": "Como um usuário pode reencontrar a pasta original após apagar o atalho?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-005-03",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-005",
    "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Classifique: I. Shift+Delete costuma excluir sem enviar o item para a Lixeira em situações usuais. II. A Lixeira substitui a política de backup externo. III. Apagar um atalho normalmente não apaga o arquivo de destino.",
    "options": [
      "V – V – F",
      "F – V – V",
      "V – F – V",
      "V – F – F"
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa e III é verdadeira, pois atalho não é o alvo.",
      "Incorreta: I é verdadeira e II não constitui substituição de backup.",
      "Correta: I e III são verdadeiras; Lixeira não é backup independente.",
      "Incorreta: III é verdadeira na situação usual de exclusão de atalho."
    ],
    "explanation": "Exclusão sem Lixeira é diferente de recuperação; atalhos são referências e backups precisam de cópias independentes. Shift+Delete costuma evitar o envio à Lixeira em itens compatíveis, mas não equivale a política de backup. A Lixeira pode apoiar recuperação local de certas exclusões; atalhos, por sua vez, são apontamentos sem cópia do conteúdo de destino.",
    "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
    "trap": "Marcar o distrator “V – V – F” sem perceber o erro: iI é falsa e III é verdadeira, pois atalho não é o alvo.",
    "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
    "newExample": "Uma unidade restaura arquivo da Lixeira, mas sabe que uma falha no SSD exige backup separado.",
    "challenge": "Por que a Lixeira pode não ser acessível após falha física grave do disco?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-04-005-04",
    "moduleId": "INF-04",
    "subtopicId": "INF-04-005",
    "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe 1. Lixeira; 2. atalho; 3. ZIP a A. contêiner de agrupamento/compressão; B. recuperação de certos itens excluídos; C. referência a arquivo ou programa.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-B, 2-C, 3-A",
      "1-C, 2-B, 3-A",
      "1-B, 2-A, 3-C"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Lixeira não é formato de arquivo compactado.",
      "Correta: Lixeira guarda itens elegíveis, atalho aponta para alvo e ZIP agrupa conteúdos.",
      "Incorreta: Lixeira não atua como referência simbólica típica de atalho.",
      "Incorreta: atalho não compacta automaticamente os documentos do destino."
    ],
    "explanation": "Cada recurso tem propósito distinto na organização e recuperação de arquivos. A Lixeira guarda certos itens eliminados para possível restauração, o atalho aponta para um destino e ZIP organiza/comprime um conjunto. Uma recuperação confiável de desastre ainda depende de cópias independentes, não desses dois últimos recursos.",
    "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
    "trap": "Marcar o distrator “1-A, 2-B, 3-C” sem perceber o erro: lixeira não é formato de arquivo compactado.",
    "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
    "newExample": "O departamento cria um ZIP de anexos para enviar pacote, mantendo um atalho à pasta de origem.",
    "challenge": "Qual desses recursos ajuda a recuperar exclusão local e em quais condições isso pode falhar?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
