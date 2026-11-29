/** INFO-ESTUDO — INF-22 a INF-25, conteúdo pedagógico autoral para concursos administrativos. */
export const INF_22_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-22-001-01",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-001",
    "topic": "Pasta de trabalho, planilhas, células e intervalos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Uma pasta de trabalho do Excel precisa conter exatamente uma única aba, pois abas adicionais exigem arquivos separados.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
      "Correta: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. O julgamento ERRADO é sustentado pela distinção explicitada. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "ERRADO: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Não confunda este recurso com: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Em uma secretaria escolar que mantém cadastros, um problema do tema “Pasta de trabalho, planilhas, células e intervalos” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “ERRADO: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma secretaria escolar que mantém cadastros precise resolver “Pasta de trabalho, planilhas, células e intervalos” e escolher entre “ERRADO” e “CERTO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-001-02",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-001",
    "topic": "Pasta de trabalho, planilhas, células e intervalos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Na aba “Estoque”, a servidora selecionou o intervalo B2:D5. Quantas células integram o retângulo selecionado?",
    "options": [
      "12 células.",
      "8 células.",
      "2 células.",
      "6 células."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: São três colunas B, C, D vezes quatro linhas 2, 3, 4, 5. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Isso confunde o número de limites com todas as células do intervalo. A consequência indicada não resolve a situação descrita.",
      "Incorreta: O endereço não designa apenas as duas extremidades B2 e D5. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Esse total ignora pelo menos duas linhas da seleção. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "O intervalo B2:D5 abrange 3 colunas por 4 linhas, totalizando 12 células. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Não confunda este recurso com: Isso confunde o número de limites com todas as células do intervalo. A consequência indicada não resolve a situação descrita.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Em um setor de patrimônio que revisa registros, um problema do tema “Pasta de trabalho, planilhas, células e intervalos” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “O intervalo B2:D5 abrange 3 colunas por 4 linhas, totalizando 12 células” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de patrimônio que revisa registros precise resolver “Pasta de trabalho, planilhas, células e intervalos” e escolher entre “12 células” e “8 células”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-001-03",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-001",
    "topic": "Pasta de trabalho, planilhas, células e intervalos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere a estrutura de um arquivo XLSX no Excel para Microsoft 365: I. O arquivo pode ter mais de uma aba. II. Renomear uma aba necessariamente renomeia o arquivo no sistema. III. A célula C7 está na coluna C e na linha 7. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "V – V – V.",
      "V – F – V.",
      "F – F – V."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Item III deve ser V: Endereços combinam letra de coluna e número de linha. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item II deve ser F: Nome de aba e nome do arquivo são propriedades distintas. A consequência indicada não resolve a situação descrita.",
      "Correta: Pasta de trabalho, planilha e célula são níveis distintos da estrutura. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Item I deve ser V: Uma pasta de trabalho pode conter múltiplas planilhas. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Sequência V – F – V. Pasta de trabalho, planilha e célula são níveis distintos da estrutura. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Não confunda este recurso com: Item III deve ser V: Endereços combinam letra de coluna e número de linha. A consequência indicada não resolve a situação descrita.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Em um almoxarifado que confere lançamentos, um problema do tema “Pasta de trabalho, planilhas, células e intervalos” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Sequência V – F – V. Pasta de trabalho, planilha e célula são níveis distintos da estrutura” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um almoxarifado que confere lançamentos precise resolver “Pasta de trabalho, planilhas, células e intervalos” e escolher entre “V – F – V” e “V – F – F”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-001-04",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-001",
    "topic": "Pasta de trabalho, planilhas, células e intervalos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Considere operações válidas com uma pasta de trabalho do Excel. Qual alternativa descreve uma equivalência incorreta (EXCETO)?",
    "options": [
      "Renomear uma aba altera sua identificação interna no arquivo.",
      "A extensão XLSX identifica um diretório do Windows em vez de um arquivo de planilha.",
      "Uma pasta de trabalho pode conter duas abas independentes.",
      "O intervalo A1:C2 inclui seis células."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A mudança de nome de aba não é igual a mudar o nome do arquivo. A consequência indicada não resolve a situação descrita.",
      "Correta: XLSX é formato de arquivo de pasta de trabalho, não uma pasta do gerenciador de arquivos. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Duas planilhas podem coexistir no mesmo arquivo. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Três colunas vezes duas linhas perfazem seis. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "XLSX identifica arquivo de planilha, não diretório do sistema operacional. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Não confunda este recurso com: A mudança de nome de aba não é igual a mudar o nome do arquivo. A consequência indicada não resolve a situação descrita.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Em uma repartição que prepara relatório mensal, um problema do tema “Pasta de trabalho, planilhas, células e intervalos” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “XLSX identifica arquivo de planilha, não diretório do sistema operacional” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma repartição que prepara relatório mensal precise resolver “Pasta de trabalho, planilhas, células e intervalos” e escolher entre “A extensão XLSX identifica um diretório do Windows em vez de um arquivo de planilha” e “Renomear uma aba altera sua identificação interna no arquivo”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-002-01",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-002",
    "topic": "Referências, preenchimento e edição",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Ao copiar de D2 para D3 a fórmula =B2*C2, mantendo referências relativas, o resultado textual da fórmula passa a =B3*C3.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ambos os endereços descem uma linha porque são referências relativas. A proposição é tecnicamente defensável nas condições dadas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Ambos os endereços descem uma linha porque são referências relativas. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "CERTO: Ambos os endereços descem uma linha porque são referências relativas. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Não confunda este recurso com: Ambos os endereços descem uma linha porque são referências relativas. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Em uma secretaria escolar que mantém cadastros, um problema do tema “Referências, preenchimento e edição” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “CERTO: Ambos os endereços descem uma linha porque são referências relativas” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma secretaria escolar que mantém cadastros precise resolver “Referências, preenchimento e edição” e escolher entre “CERTO” e “ERRADO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-002-02",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-002",
    "topic": "Referências, preenchimento e edição",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete a frase: ao ______ uma fórmula, seu original permanece; ao ______ apenas os valores, as expressões não são preservadas no destino.",
    "options": [
      "recortar; colar.",
      "copiar; colar.",
      "classificar; recortar.",
      "copiar; preencher."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Recortar prepara movimento do conteúdo, não equivale a copiá-lo com preservação do original. A consequência indicada não resolve a situação descrita.",
      "Correta: Copiar preserva o conteúdo original; Colar valores transporta o resultado em vez da fórmula. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Classificação reordena registros, e recortar não é a operação específica de colagem de valores. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Preencher pode copiar ou estender séries e não significa necessariamente colar apenas valores. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Copiar e Colar valores têm efeitos distintos sobre a fórmula de origem e o conteúdo de destino. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Não confunda este recurso com: Recortar prepara movimento do conteúdo, não equivale a copiá-lo com preservação do original. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Em um setor de patrimônio que revisa registros, um problema do tema “Referências, preenchimento e edição” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Copiar e Colar valores têm efeitos distintos sobre a fórmula de origem e o conteúdo de destino” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de patrimônio que revisa registros precise resolver “Referências, preenchimento e edição” e escolher entre “copiar; colar” e “recortar; colar”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-002-03",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-002",
    "topic": "Referências, preenchimento e edição",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre preenchimento e edição do Excel: I. Copiar uma fórmula relativa pode modificar referências conforme o deslocamento. II. Arrastar alça de preenchimento sempre produz progressão aritmética para qualquer conteúdo. III. Colar somente valores pode remover a fórmula do conteúdo colado. Quais assertivas estão corretas?",
    "options": [
      "I, II e III.",
      "Apenas I e III.",
      "Apenas I.",
      "Apenas III."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A assertiva II foi classificada incorretamente: Dependendo do conteúdo e opções, pode copiar ou gerar série. A consequência indicada não resolve a situação descrita.",
      "Correta: Referências e modo de colagem determinam se há cálculo ou valor estático. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: A assertiva III foi classificada incorretamente: O destino recebe resultado, não necessariamente a expressão. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A assertiva I foi classificada incorretamente: A posição de destino influencia os endereços relativos. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Referências e modo de colagem determinam se há cálculo ou valor estático. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Não confunda este recurso com: A assertiva II foi classificada incorretamente: Dependendo do conteúdo e opções, pode copiar ou gerar série. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Em um almoxarifado que confere lançamentos, um problema do tema “Referências, preenchimento e edição” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Referências e modo de colagem determinam se há cálculo ou valor estático” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um almoxarifado que confere lançamentos precise resolver “Referências, preenchimento e edição” e escolher entre “Apenas I e III” e “I, II e III”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-002-04",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-002",
    "topic": "Referências, preenchimento e edição",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Relacione operação de edição e efeito: Coluna I: 1. Copiar; 2. Recortar; 3. Colar valores; 4. Preencher série. Coluna II: A. Preparar movimento do conteúdo; B. Continuar padrão reconhecido sob opção apropriada; C. Preservar o conteúdo na origem ao replicar; D. Transferir o resultado sem manter fórmula no destino. Selecione a associação correta.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Copiar, recortar, colar valores e preencher série são operações distintas e não intercambiáveis. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: “Recortar” corresponde à definição “Preparar movimento do conteúdo”, não à letra D. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “Copiar” corresponde à definição “Preservar o conteúdo na origem ao replicar”, não à letra A. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “Colar valores” corresponde à definição “Transferir o resultado sem manter fórmula no destino”, não à letra B. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Copiar, recortar, colar valores e preencher série são operações distintas e não intercambiáveis. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Não confunda este recurso com: “Recortar” corresponde à definição “Preparar movimento do conteúdo”, não à letra D. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Em uma repartição que prepara relatório mensal, um problema do tema “Referências, preenchimento e edição” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Copiar, recortar, colar valores e preencher série são operações distintas e não intercambiáveis” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma repartição que prepara relatório mensal precise resolver “Referências, preenchimento e edição” e escolher entre “1–C; 2–A; 3–D; 4–B” e “1–C; 2–D; 3–A; 4–B”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-003-01",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-003",
    "topic": "Tipos de dados e formatações numéricas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: No Excel, formatar como 25% uma célula com valor 0,25 altera obrigatoriamente seu valor subjacente para 25.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
      "Correta: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. O julgamento ERRADO é sustentado pela distinção explicitada. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "ERRADO: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Não confunda este recurso com: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "Em uma secretaria escolar que mantém cadastros, um problema do tema “Tipos de dados e formatações numéricas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “ERRADO: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma secretaria escolar que mantém cadastros precise resolver “Tipos de dados e formatações numéricas” e escolher entre “ERRADO” e “CERTO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-003-02",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-003",
    "topic": "Tipos de dados e formatações numéricas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma lista contém código patrimonial “00072” e a quantidade 72. Qual organização é mais adequada?",
    "options": [
      "Transformar o código em número 72 e presumir que os zeros são preservados.",
      "Armazenar o código preservando zeros significativos e a quantidade como número.",
      "Usar percentual para o código porque sua extensão tem cinco dígitos.",
      "Salvar toda quantidade como texto para impedir cálculos."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O valor numérico 72 não contém os zeros iniciais do identificador. A consequência indicada não resolve a situação descrita.",
      "Correta: Identificador e quantidade têm naturezas distintas e exigem tratamento adequado. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Formato percentual não tem relação com a identificação patrimonial. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Quantidades usadas em operações precisam ser numéricas. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Códigos e valores quantitativos devem ser interpretados conforme sua finalidade, não apenas a aparência. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Não confunda este recurso com: O valor numérico 72 não contém os zeros iniciais do identificador. A consequência indicada não resolve a situação descrita.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "Em um setor de patrimônio que revisa registros, um problema do tema “Tipos de dados e formatações numéricas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Códigos e valores quantitativos devem ser interpretados conforme sua finalidade, não apenas a aparência” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de patrimônio que revisa registros precise resolver “Tipos de dados e formatações numéricas” e escolher entre “Armazenar o código preservando zeros significativos e a quantidade como número” e “Transformar o código em número 72 e presumir que os zeros são preservados”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-003-03",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-003",
    "topic": "Tipos de dados e formatações numéricas",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere valores e formatos no Excel em pt-BR: I. Exibir R$ pode ser somente uma propriedade de formato monetário. II. A célula formatada como 25% precisa armazenar o número 25 para representar um quarto. III. Um código com zeros iniciais pode exigir tratamento como texto. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "F – F – V.",
      "V – V – V.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Item III deve ser V: O identificador não é uma quantidade para operações matemáticas. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item I deve ser V: O símbolo não precisa integrar o valor armazenado. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item II deve ser F: Em formato percentual usual, o valor subjacente é 0,25. A consequência indicada não resolve a situação descrita.",
      "Correta: Formato de exibição e conteúdo numérico não são a mesma propriedade. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "Sequência V – F – V. Formato de exibição e conteúdo numérico não são a mesma propriedade. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Não confunda este recurso com: Item III deve ser V: O identificador não é uma quantidade para operações matemáticas. A consequência indicada não resolve a situação descrita.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "Em um almoxarifado que confere lançamentos, um problema do tema “Tipos de dados e formatações numéricas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Sequência V – F – V. Formato de exibição e conteúdo numérico não são a mesma propriedade” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um almoxarifado que confere lançamentos precise resolver “Tipos de dados e formatações numéricas” e escolher entre “V – F – V” e “V – F – F”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-003-04",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-003",
    "topic": "Tipos de dados e formatações numéricas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "A equipe organiza planilha com preços e identificadores. Qual afirmação NÃO está correta?",
    "options": [
      "Inserir 10 e formatar como percentual equivale sempre a registrar 10%.",
      "Identificadores podem precisar preservar zeros iniciais.",
      "O formato moeda pode apresentar símbolos sem mudar o valor calculável.",
      "Uma célula pode exibir casas decimais diferentes das usadas no cálculo."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O valor 10 exibido como percentual usual corresponde a 1000%, não a 10%. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: A sequência de caracteres pode ter importância própria. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A função do formato é apresentar o número adequadamente. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A apresentação pode arredondar visualmente o número. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Deve-se distinguir valor 10 de taxa 10%, cujo valor decimal é 0,10. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Não confunda este recurso com: A sequência de caracteres pode ter importância própria. A consequência indicada não resolve a situação descrita.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "Em uma repartição que prepara relatório mensal, um problema do tema “Tipos de dados e formatações numéricas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Deve-se distinguir valor 10 de taxa 10%, cujo valor decimal é 0,10” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma repartição que prepara relatório mensal precise resolver “Tipos de dados e formatações numéricas” e escolher entre “Inserir 10 e formatar como percentual equivale sempre a registrar 10%” e “Identificadores podem precisar preservar zeros iniciais”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-004-01",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-004",
    "topic": "Classificação, filtros e tabelas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Aplicar filtro “Pendente” a uma coluna de situação não exclui necessariamente os registros com outras situações da planilha.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. A proposição é tecnicamente defensável nas condições dadas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "CERTO: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Não confunda este recurso com: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Em uma secretaria escolar que mantém cadastros, um problema do tema “Classificação, filtros e tabelas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “CERTO: O filtro altera quais linhas são apresentadas, sem apagá-las por si só” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma secretaria escolar que mantém cadastros precise resolver “Classificação, filtros e tabelas” e escolher entre “CERTO” e “ERRADO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-004-02",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-004",
    "topic": "Classificação, filtros e tabelas",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe recursos de organização e suas finalidades: Coluna I: 1. Classificar; 2. Filtrar; 3. Tabela do Excel; 4. Cabeçalho de coluna. Coluna II: A. Mostrar somente registros que atendam critério; B. Identificar o significado dos dados em cada coluna; C. Reorganizar a sequência de registros; D. Estruturar intervalo com recursos próprios. Selecione a associação correta.",
    "options": [
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: “Classificar” corresponde à definição “Reorganizar a sequência de registros”, não à letra A. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “Tabela do Excel” corresponde à definição “Estruturar intervalo com recursos próprios”, não à letra B. A consequência indicada não resolve a situação descrita.",
      "Correta: Ordenação, filtro e estrutura tabular têm efeitos distintos sobre a planilha. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: “Filtrar” corresponde à definição “Mostrar somente registros que atendam critério”, não à letra D. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Ordenação, filtro e estrutura tabular têm efeitos distintos sobre a planilha. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Não confunda este recurso com: “Classificar” corresponde à definição “Reorganizar a sequência de registros”, não à letra A. A consequência indicada não resolve a situação descrita.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Em um setor de patrimônio que revisa registros, um problema do tema “Classificação, filtros e tabelas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Ordenação, filtro e estrutura tabular têm efeitos distintos sobre a planilha” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de patrimônio que revisa registros precise resolver “Classificação, filtros e tabelas” e escolher entre “1–C; 2–A; 3–D; 4–B” e “1–A; 2–C; 3–D; 4–B”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-004-03",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-004",
    "topic": "Classificação, filtros e tabelas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Na classificação de uma lista de protocolos, é recomendável realizar todas as ações a seguir, EXCETO:",
    "options": [
      "Verificar cabeçalhos e intervalo da tabela.",
      "Conferir se datas foram reconhecidas no formato correto.",
      "Incluir todos os campos do registro na classificação.",
      "Ordenar somente a coluna Nome e deixar os protocolos nas linhas antigas."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A definição da área é essencial para ordenar registros corretamente. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Datas como texto podem produzir ordenação inesperada. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A associação entre campos deve ser preservada. A consequência indicada não resolve a situação descrita.",
      "Correta: Isso quebra a correspondência entre pessoa e protocolo. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "A classificação precisa preservar a integridade da linha, sem separar campos do mesmo registro. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Não confunda este recurso com: A definição da área é essencial para ordenar registros corretamente. A consequência indicada não resolve a situação descrita.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Em um almoxarifado que confere lançamentos, um problema do tema “Classificação, filtros e tabelas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “A classificação precisa preservar a integridade da linha, sem separar campos do mesmo registro” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um almoxarifado que confere lançamentos precise resolver “Classificação, filtros e tabelas” e escolher entre “Ordenar somente a coluna Nome e deixar os protocolos nas linhas antigas” e “Verificar cabeçalhos e intervalo da tabela”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-004-04",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-004",
    "topic": "Classificação, filtros e tabelas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: ______ modifica a ordem das linhas; ______ restringe as linhas visíveis sem eliminar as demais por si só.",
    "options": [
      "Formatar; copiar.",
      "Classificar; filtrar.",
      "Filtrar; classificar.",
      "Excluir; recortar."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Aparência e cópia não correspondem às duas operações solicitadas. A consequência indicada não resolve a situação descrita.",
      "Correta: Classificação altera sequência, enquanto filtro altera visibilidade. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Os efeitos foram invertidos na relação proposta. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Ambos tratam conteúdo ou posição, e não descrevem ordenação e filtro. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Classificação e filtragem são operações diferentes sobre dados tabulares. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Não confunda este recurso com: Aparência e cópia não correspondem às duas operações solicitadas. A consequência indicada não resolve a situação descrita.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Em uma repartição que prepara relatório mensal, um problema do tema “Classificação, filtros e tabelas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Classificação e filtragem são operações diferentes sobre dados tabulares” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma repartição que prepara relatório mensal precise resolver “Classificação, filtros e tabelas” e escolher entre “Classificar; filtrar” e “Formatar; copiar”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-005-01",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-005",
    "topic": "Impressão, exportação e conferência",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Exportar uma planilha para PDF pode gerar um arquivo de distribuição sem substituir necessariamente seu XLSX editável.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: PDF é uma saída e a planilha original pode ser preservada para edição. A proposição é tecnicamente defensável nas condições dadas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: PDF é uma saída e a planilha original pode ser preservada para edição. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "CERTO: PDF é uma saída e a planilha original pode ser preservada para edição. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Não confunda este recurso com: PDF é uma saída e a planilha original pode ser preservada para edição. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Em uma secretaria escolar que mantém cadastros, um problema do tema “Impressão, exportação e conferência” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “CERTO: PDF é uma saída e a planilha original pode ser preservada para edição” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma secretaria escolar que mantém cadastros precise resolver “Impressão, exportação e conferência” e escolher entre “CERTO” e “ERRADO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-005-02",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-005",
    "topic": "Impressão, exportação e conferência",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma planilha com 14 colunas ficou ilegível ao ser comprimida para caber em uma página. Qual é a melhor providência?",
    "options": [
      "Alterar todos os preços da planilha para caberem na página.",
      "Excluir colunas essenciais até restar somente uma.",
      "Rever orientação, escala e número de páginas na visualização de impressão.",
      "Trocar a extensão XLSX por PDF no nome do arquivo."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Valores dos dados não são controles de layout. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Remover dados não é solução apropriada de paginação. A consequência indicada não resolve a situação descrita.",
      "Correta: Legibilidade exige equilibrar paginação e tamanho. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Renomear não executa exportação ou conversão. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "A revisão do layout de impressão não deve modificar nem eliminar dados necessários. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Não confunda este recurso com: Valores dos dados não são controles de layout. A consequência indicada não resolve a situação descrita.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Em um setor de patrimônio que revisa registros, um problema do tema “Impressão, exportação e conferência” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “A revisão do layout de impressão não deve modificar nem eliminar dados necessários” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de patrimônio que revisa registros precise resolver “Impressão, exportação e conferência” e escolher entre “Rever orientação, escala e número de páginas na visualização de impressão” e “Alterar todos os preços da planilha para caberem na página”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-005-03",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-005",
    "topic": "Impressão, exportação e conferência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre preparar saída no Excel: I. Área de impressão permite delimitar a região que será impressa. II. Orientação paisagem modifica automaticamente a ordem das linhas na tabela. III. Uma exportação PDF pode ser conferida na visualização final. Quais assertivas estão corretas?",
    "options": [
      "Apenas III.",
      "I, II e III.",
      "Apenas I.",
      "Apenas I e III."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A assertiva I foi classificada incorretamente: É um controle de recorte da saída. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A assertiva II foi classificada incorretamente: Orientação controla apresentação da página, não a sequência dos registros. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A assertiva III foi classificada incorretamente: O arquivo resultante precisa de verificação de legibilidade. A consequência indicada não resolve a situação descrita.",
      "Correta: Configurações de impressão afetam apresentação, não o valor dos dados. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "Configurações de impressão afetam apresentação, não o valor dos dados. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Não confunda este recurso com: A assertiva I foi classificada incorretamente: É um controle de recorte da saída. A consequência indicada não resolve a situação descrita.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Em um almoxarifado que confere lançamentos, um problema do tema “Impressão, exportação e conferência” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Configurações de impressão afetam apresentação, não o valor dos dados” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um almoxarifado que confere lançamentos precise resolver “Impressão, exportação e conferência” e escolher entre “Apenas I e III” e “Apenas III”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-22-005-04",
    "moduleId": "INF-22",
    "subtopicId": "INF-22-005",
    "topic": "Impressão, exportação e conferência",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Antes de imprimir relação de patrimônio, todas as ações são adequadas, EXCETO:",
    "options": [
      "Conferir a área de impressão e as colunas incluídas.",
      "Verificar se o PDF final não expõe dados adicionais.",
      "Revisar orientação e quebras de página na prévia.",
      "Presumir que toda linha de grade visível na tela será impressa obrigatoriamente."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O recorte determina os dados efetivamente exibidos na saída. A consequência indicada não resolve a situação descrita.",
      "Incorreta: O arquivo de saída deve corresponder ao material autorizado. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Isso ajuda a evitar cortes e páginas ilegíveis. A consequência indicada não resolve a situação descrita.",
      "Correta: Linhas de grade exibidas e impressas podem ter configurações distintas. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "Mostrar grade na tela e imprimi-la são opções separadas no Excel. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Não confunda este recurso com: O recorte determina os dados efetivamente exibidos na saída. A consequência indicada não resolve a situação descrita.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Em uma repartição que prepara relatório mensal, um problema do tema “Impressão, exportação e conferência” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Mostrar grade na tela e imprimi-la são opções separadas no Excel” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma repartição que prepara relatório mensal precise resolver “Impressão, exportação e conferência” e escolher entre “Presumir que toda linha de grade visível na tela será impressa obrigatoriamente” e “Conferir a área de impressão e as colunas incluídas”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
