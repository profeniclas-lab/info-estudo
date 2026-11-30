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
      "Incorreta: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
      "Correta: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. Por isso o julgamento correto da proposição é ERRADO."
    ],
    "explanation": "ERRADO: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Armadilha conceitual: Um único arquivo XLSX pode reunir várias planilhas identificadas por abas. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Uma coordenação guarda Frequência e Matrícula em duas abas de um único arquivo XLSX; separa as listas por assunto sem criar dois arquivos.",
    "challenge": "Se um arquivo chamado Controle.xlsx possui as abas Janeiro e Fevereiro, o que ocorre com o nome do arquivo ao renomear Janeiro para Recebimentos? Justifique.",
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
      "Correta: São três colunas B, C, D vezes quatro linhas 2, 3, 4, 5.",
      "Incorreta: Isso confunde o número de limites com todas as células do intervalo.",
      "Incorreta: O endereço não designa apenas as duas extremidades B2 e D5.",
      "Incorreta: Esse total ignora pelo menos duas linhas da seleção."
    ],
    "explanation": "O intervalo B2:D5 abrange 3 colunas por 4 linhas, totalizando 12 células. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Armadilha conceitual: Isso confunde o número de limites com todas as células do intervalo.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "Em um levantamento, o intervalo F4:H8 contém três colunas e cinco linhas: são quinze posições, inclusive as vazias.",
    "challenge": "Um servidor selecionou C3:F6. Calcule o número de células contando as linhas e as colunas, sem contar apenas as extremidades.",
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
      "Incorreta: Item III deve ser V: Endereços combinam letra de coluna e número de linha.",
      "Incorreta: Item II deve ser F: Nome de aba e nome do arquivo são propriedades distintas.",
      "Correta: Pasta de trabalho, planilha e célula são níveis distintos da estrutura.",
      "Incorreta: Item I deve ser V: Uma pasta de trabalho pode conter múltiplas planilhas."
    ],
    "explanation": "Sequência V – F – V. Pasta de trabalho, planilha e célula são níveis distintos da estrutura. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Armadilha conceitual: Item III deve ser V: Endereços combinam letra de coluna e número de linha.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "No livro de patrimônio, a aba Equipamentos é renomeada para Bens sem modificar o nome inventario.xlsx; o código E12 continua indicando coluna E, linha 12.",
    "challenge": "Classifique como V ou F: (a) G9 indica linha G; (b) é possível manter três abas num mesmo XLSX; (c) renomear uma aba obriga salvar com outro nome.",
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
    "stem": "Sobre pastas de trabalho do Excel, todas as afirmações a seguir estão corretas, EXCETO:",
    "options": [
      "Renomear uma aba altera sua identificação interna no arquivo.",
      "A extensão XLSX identifica um diretório do Windows em vez de um arquivo de planilha.",
      "Uma pasta de trabalho pode conter duas abas independentes.",
      "O intervalo A1:C2 inclui seis células."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A mudança de nome de aba não é igual a mudar o nome do arquivo.",
      "Correta: XLSX é formato de arquivo de pasta de trabalho, não uma pasta do gerenciador de arquivos.",
      "Incorreta: Duas planilhas podem coexistir no mesmo arquivo. Não é obrigatório criar um segundo arquivo ao adicionar outra aba.",
      "Incorreta: Três colunas vezes duas linhas perfazem seis. O intervalo inclui A1, B1, C1, A2, B2 e C2."
    ],
    "explanation": "XLSX identifica arquivo de planilha, não diretório do sistema operacional. A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "concept": "A pasta de trabalho é um arquivo; planilhas são abas; células ficam na interseção de linha e coluna; intervalos agrupam células.",
    "trap": "Armadilha conceitual: A mudança de nome de aba não é igual a mudar o nome do arquivo.",
    "examTip": "Em prova, A1:C3 abrange nove células; a pasta de trabalho pode conter várias abas; endereço = coluna seguida de linha.",
    "newExample": "A equipe recebe Inventario.xlsx com abas Móveis e Computadores: ambas pertencem ao mesmo arquivo, mas cada uma mantém suas próprias células.",
    "challenge": "Explique por que o caminho C:\\Arquivos\\Inventario.xlsx é um caminho para arquivo, e não para um diretório chamado XLSX; qual evidência encontraria no Explorador?",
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
      "Correta: Ambos os endereços descem uma linha porque são referências relativas. Por isso a afirmação deve ser julgada CERTO.",
      "Incorreta: Ambos os endereços descem uma linha porque são referências relativas. Portanto o julgamento ERRADO contraria o efeito descrito."
    ],
    "explanation": "CERTO: Ambos os endereços descem uma linha porque são referências relativas. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Armadilha conceitual: Ambos os endereços descem uma linha porque são referências relativas. Portanto o julgamento ERRADO contraria o efeito descrito.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Uma fórmula em E4 é =C4+D4. Copiada uma linha abaixo, para E5, vira =C5+D5 porque nenhuma referência foi fixada.",
    "challenge": "Partindo de F7 com =A7*B7, escreva a fórmula após copiá-la para F10. Qual referência mudaria se a cópia fosse para G10?",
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
      "Incorreta: Recortar prepara movimento do conteúdo, não equivale a copiá-lo com preservação do original.",
      "Correta: Copiar preserva o conteúdo original; Colar valores transporta o resultado em vez da fórmula.",
      "Incorreta: Classificação reordena registros, e recortar não é a operação específica de colagem de valores.",
      "Incorreta: Preencher pode copiar ou estender séries e não significa necessariamente colar apenas valores."
    ],
    "explanation": "Copiar e Colar valores têm efeitos distintos sobre a fórmula de origem e o conteúdo de destino. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Armadilha conceitual: Recortar prepara movimento do conteúdo, não equivale a copiá-lo com preservação do original.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "O setor calcula preços por =C2*D2 e depois cola somente valores na coluna Relatório: o número permanece, mas não há fórmula para recalcular.",
    "challenge": "Se D2 contém =B2*C2, qual diferença haverá entre copiar D2 para E2 e colar somente o valor calculado? Considere uma mudança posterior em B2.",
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
      "Incorreta: A assertiva II foi classificada incorretamente: Dependendo do conteúdo e opções, pode copiar ou gerar série.",
      "Correta: Referências e modo de colagem determinam se há cálculo ou valor estático.",
      "Incorreta: A assertiva III foi classificada incorretamente: O destino recebe resultado, não necessariamente a expressão.",
      "Incorreta: A assertiva I foi classificada incorretamente: A posição de destino influencia os endereços relativos."
    ],
    "explanation": "Referências e modo de colagem determinam se há cálculo ou valor estático. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Armadilha conceitual: A assertiva II foi classificada incorretamente: Dependendo do conteúdo e opções, pode copiar ou gerar série.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Ao arrastar uma célula que contém Maio, o comportamento depende do reconhecimento de série e das opções de preenchimento, não de uma regra universal de soma.",
    "challenge": "Compare copiar uma fórmula relativa de C4 para C5 com preencher a sequência 5, 10, 15: por que as duas operações não obedecem à mesma lógica?",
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
      "Correta: Copiar, recortar, colar valores e preencher série são operações distintas e não intercambiáveis.",
      "Incorreta: “Recortar” corresponde à definição “Preparar movimento do conteúdo”, não à letra D.",
      "Incorreta: “Copiar” corresponde à definição “Preservar o conteúdo na origem ao replicar”, não à letra A.",
      "Incorreta: “Colar valores” corresponde à definição “Transferir o resultado sem manter fórmula no destino”, não à letra B."
    ],
    "explanation": "Copiar, recortar, colar valores e preencher série são operações distintas e não intercambiáveis. Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "concept": "Preenchimento de valores e cópia de fórmulas são operações diferentes; referências relativas ajustam-se conforme deslocamento.",
    "trap": "Armadilha conceitual: “Recortar” corresponde à definição “Preparar movimento do conteúdo”, não à letra D.",
    "examTip": "Copiar fórmula relativa desloca referências; colar somente valores não mantém o cálculo; preenchimento de série depende das opções.",
    "newExample": "Uma técnica recorta um registro para deslocá-lo, copia outro para duplicá-lo e cola os resultados de fórmulas como valores na planilha de prestação de contas.",
    "challenge": "Associe cada decisão à operação adequada: mover um dado, preservar o original ao duplicar, congelar um resultado calculado e continuar meses de uma série.",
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
      "Incorreta: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
      "Correta: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. Por isso o julgamento correto da proposição é ERRADO."
    ],
    "explanation": "ERRADO: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Armadilha conceitual: A formatação altera a apresentação para 25%, enquanto o valor numérico continua 0,25. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "O valor 0,125 pode aparecer como 12,5% após formatar a célula; a fórmula =A1*100 continua trabalhando sobre 0,125.",
    "challenge": "Uma célula contém 0,4 e recebe formato percentual. O que será exibido e qual será o valor utilizado numa fórmula =A1+1?",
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
      "Incorreta: O valor numérico 72 não contém os zeros iniciais do identificador.",
      "Correta: Identificador e quantidade têm naturezas distintas e exigem tratamento adequado.",
      "Incorreta: Formato percentual não tem relação com a identificação patrimonial.",
      "Incorreta: Quantidades usadas em operações precisam ser numéricas."
    ],
    "explanation": "Códigos e valores quantitativos devem ser interpretados conforme sua finalidade, não apenas a aparência. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Armadilha conceitual: O valor numérico 72 não contém os zeros iniciais do identificador.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "O cadastro municipal mantém o identificador 000048 como texto, mas registra 48 unidades como número para permitir soma de quantidades.",
    "challenge": "Por que armazenar uma matrícula 00127 como número pode ser inconveniente, embora a quantidade 127 precise ser numérica?",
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
      "Incorreta: Item III deve ser V: O identificador não é uma quantidade para operações matemáticas.",
      "Incorreta: Item I deve ser V: O símbolo não precisa integrar o valor armazenado.",
      "Incorreta: Item II deve ser F: Em formato percentual usual, o valor subjacente é 0,25.",
      "Correta: Formato de exibição e conteúdo numérico não são a mesma propriedade."
    ],
    "explanation": "Sequência V – F – V. Formato de exibição e conteúdo numérico não são a mesma propriedade. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Armadilha conceitual: Item III deve ser V: O identificador não é uma quantidade para operações matemáticas.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "A coluna Preço exibe R$ 15,00, mas o conteúdo continua um valor numérico de 15; um identificador como 00015 não precisa ser usado em contas.",
    "challenge": "Analise as diferenças entre as células 0,2 com formato percentual, 20 com formato numérico e o texto \"00020\". Quais participam do cálculo 1+A1?",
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
    "stem": "Uma equipe organiza planilha com preços e identificadores. Todas as afirmações estão corretas, EXCETO:",
    "options": [
      "Inserir 10 e formatar como percentual equivale sempre a registrar 10%.",
      "Identificadores podem precisar preservar zeros iniciais.",
      "O formato moeda pode apresentar símbolos sem mudar o valor calculável.",
      "Uma célula pode exibir casas decimais diferentes das usadas no cálculo."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O valor 10 exibido como percentual usual corresponde a 1000%, não a 10%.",
      "Incorreta: A sequência de caracteres pode ter importância própria.",
      "Incorreta: A função do formato é apresentar o número adequadamente.",
      "Incorreta: A apresentação pode arredondar visualmente o número."
    ],
    "explanation": "Deve-se distinguir valor 10 de taxa 10%, cujo valor decimal é 0,10. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
    "trap": "Armadilha conceitual: A sequência de caracteres pode ter importância própria.",
    "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
    "newExample": "No orçamento, a equipe percebe que uma taxa de 10% corresponde ao decimal 0,1; formatar o número 10 como porcentagem pode exibir 1.000%.",
    "challenge": "Uma fórmula multiplica o custo por A1, que contém 10. Explique por que aplicar o símbolo % visualmente não equivale a substituir A1 por 0,1.",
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
      "Correta: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Por isso a afirmação deve ser julgada CERTO.",
      "Incorreta: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Portanto o julgamento ERRADO contraria o efeito descrito."
    ],
    "explanation": "CERTO: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Armadilha conceitual: O filtro altera quais linhas são apresentadas, sem apagá-las por si só. Portanto o julgamento ERRADO contraria o efeito descrito.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "O filtro Situação=Pendente mostra cinco protocolos dentre vinte, sem excluir os quinze registros ocultados pela visualização.",
    "challenge": "Depois de filtrar a lista por \"Pendente\", um servidor conta apenas cinco linhas. Isso prova que as demais foram apagadas? Como verificaria?",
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
      "Incorreta: “Classificar” corresponde à definição “Reorganizar a sequência de registros”, não à letra A.",
      "Incorreta: “Tabela do Excel” corresponde à definição “Estruturar intervalo com recursos próprios”, não à letra B.",
      "Correta: Ordenação, filtro e estrutura tabular têm efeitos distintos sobre a planilha.",
      "Incorreta: “Filtrar” corresponde à definição “Mostrar somente registros que atendam critério”, não à letra D."
    ],
    "explanation": "Ordenação, filtro e estrutura tabular têm efeitos distintos sobre a planilha. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Armadilha conceitual: “Classificar” corresponde à definição “Reorganizar a sequência de registros”, não à letra A.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Uma tabela de 300 servidores é ordenada pelo campo Lotação; o Excel mantém nome, matrícula e unidade na mesma linha de cada registro.",
    "challenge": "Explique a diferença entre ordenar uma tabela inteira por Lotação e aplicar filtro para visualizar apenas uma unidade, preservando os demais dados.",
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
      "Incorreta: A definição da área é essencial para ordenar registros corretamente.",
      "Incorreta: Datas como texto podem produzir ordenação inesperada.",
      "Incorreta: A associação entre campos deve ser preservada. A classificação deve abranger todos os campos de cada protocolo.",
      "Correta: Isso quebra a correspondência entre pessoa e protocolo."
    ],
    "explanation": "A classificação precisa preservar a integridade da linha, sem separar campos do mesmo registro. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Armadilha conceitual: A definição da área é essencial para ordenar registros corretamente.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Uma planilha contém Nome, Matrícula e Unidade. Se alguém ordenar só a coluna Nome, poderá associar nomes às matrículas erradas.",
    "challenge": "Uma equipe ordenou apenas uma coluna de uma lista de salários. Que verificação deve fazer antes de usar os resultados e qual a razão?",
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
      "Incorreta: Aparência e cópia não correspondem às duas operações solicitadas.",
      "Correta: Classificação altera sequência, enquanto filtro altera visibilidade.",
      "Incorreta: Os efeitos foram invertidos na relação proposta. Classificar reordena registros; filtrar restringe o que se vê.",
      "Incorreta: Ambos tratam conteúdo ou posição, e não descrevem ordenação e filtro."
    ],
    "explanation": "Classificação e filtragem são operações diferentes sobre dados tabulares. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
    "trap": "Armadilha conceitual: Aparência e cópia não correspondem às duas operações solicitadas.",
    "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
    "newExample": "Os protocolos são classificados por data de abertura e, em outra etapa, filtrados por setor responsável; o critério de filtro não apaga registros.",
    "challenge": "Uma relação foi filtrada por unidade e ordenada por data. Indique qual operação modificou a ordem e qual determinou a visibilidade das linhas.",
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
      "Correta: PDF é uma saída e a planilha original pode ser preservada para edição. Por isso a afirmação deve ser julgada CERTO.",
      "Incorreta: PDF é uma saída e a planilha original pode ser preservada para edição. Portanto o julgamento ERRADO contraria o efeito descrito."
    ],
    "explanation": "CERTO: PDF é uma saída e a planilha original pode ser preservada para edição. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Armadilha conceitual: PDF é uma saída e a planilha original pode ser preservada para edição. Portanto o julgamento ERRADO contraria o efeito descrito.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Uma secretaria exporta o relatório.xlsx para relatório.pdf e conserva o arquivo XLSX para as atualizações do mês seguinte.",
    "challenge": "Após enviar um PDF de prestação de contas, qual arquivo deve ser preservado para atualizar fórmulas e tabelas no próximo mês? Por quê?",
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
      "Incorreta: Valores dos dados não são controles de layout. Preço e quantidade pertencem aos dados; não ao tamanho do papel.",
      "Incorreta: Remover dados não é solução apropriada de paginação.",
      "Correta: Legibilidade exige equilibrar paginação e tamanho. Uma escala adequada preserva a leitura dos rótulos e valores.",
      "Incorreta: Renomear não executa exportação ou conversão. Alterar o nome do arquivo não cria um PDF nem ajusta a impressão."
    ],
    "explanation": "A revisão do layout de impressão não deve modificar nem eliminar dados necessários. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Armadilha conceitual: Valores dos dados não são controles de layout. Preço e quantidade pertencem aos dados; não ao tamanho do papel.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "Uma planilha extensa passa a ser impressa em orientação paisagem, repartida em duas páginas para que os valores permaneçam legíveis.",
    "challenge": "Se uma tabela de doze colunas fica ilegível ao forçar impressão numa página, quais dois parâmetros de impressão você verificaria antes de excluir qualquer coluna?",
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
      "Incorreta: A assertiva I foi classificada incorretamente: É um controle de recorte da saída.",
      "Incorreta: A assertiva II foi classificada incorretamente: Orientação controla apresentação da página, não a sequência dos registros.",
      "Incorreta: A assertiva III foi classificada incorretamente: O arquivo resultante precisa de verificação de legibilidade.",
      "Correta: Configurações de impressão afetam apresentação, não o valor dos dados."
    ],
    "explanation": "Configurações de impressão afetam apresentação, não o valor dos dados. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Armadilha conceitual: A assertiva I foi classificada incorretamente: É um controle de recorte da saída.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "O gestor define A1:F40 como área de impressão e confere na prévia se a região exportada para PDF termina na última linha necessária.",
    "challenge": "Qual é a diferença entre alterar a área de impressão e trocar a orientação de retrato para paisagem? Alguma dessas ações altera os números?",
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
      "Incorreta: O recorte determina os dados efetivamente exibidos na saída.",
      "Incorreta: O arquivo de saída deve corresponder ao material autorizado.",
      "Incorreta: Isso ajuda a evitar cortes e páginas ilegíveis. A prévia mostra se informações necessárias foram omitidas ou cortadas.",
      "Correta: Linhas de grade exibidas e impressas podem ter configurações distintas."
    ],
    "explanation": "Mostrar grade na tela e imprimi-la são opções separadas no Excel. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
    "trap": "Armadilha conceitual: O recorte determina os dados efetivamente exibidos na saída.",
    "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
    "newExample": "No inventário, aparecem linhas de grade na tela, mas a visualização de impressão não as mostra porque a configuração de impressão de grades não foi ativada.",
    "challenge": "Antes de distribuir um PDF com dados de patrimônio, quais verificações impedem tanto o corte de colunas quanto a divulgação acidental de informações extras?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
