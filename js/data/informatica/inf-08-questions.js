/** INFO-ESTUDO: 20 questões autorais INF-08; IDs e gabaritos originais estáveis. */
export const INF_08_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-08-001-01",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-001",
    "topic": "Planilhas, abas, linhas, colunas e células",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na referência C7 da notação A1, o número representa a coluna e a letra representa a linha da planilha.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O enunciado inverte indevidamente as duas dimensões do endereço de célula.",
      "Correta: No padrão A1, letras identificam colunas e números identificam linhas; C7 é coluna C e linha 7."
    ],
    "explanation": "No padrão A1, letras identificam colunas e números identificam linhas; C7 é coluna C e linha 7. Na notação A1, a letra identifica a coluna e o número identifica a linha. Logo, C7 corresponde à terceira coluna e à sétima linha; inverter esses papéis torna a afirmação falsa.",
    "concept": "Uma planilha é uma grade de células organizada em linhas numeradas e colunas identificadas por letras; um arquivo pode reunir várias abas.",
    "trap": "O enunciado inverte indevidamente as duas dimensões do endereço de célula.",
    "examTip": "Ao ler um endereço, traduza primeiro a letra para coluna e depois o número para linha.",
    "newExample": "No inventário, C7 contém a quantidade do sétimo registro e pode ser citada por uma fórmula.",
    "challenge": "Como identifica o endereço da célula na coluna F e linha 12?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-001-02",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-001",
    "topic": "Planilhas, abas, linhas, colunas e células",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma tabela utiliza o intervalo B2:D5. Quantas células esse intervalo inclui?",
    "options": [
      "8 células, pois são duas linhas e quatro colunas.",
      "12 células, pois são três colunas por quatro linhas.",
      "6 células, pois B2 e D5 são dois endereços de três caracteres.",
      "3 células, uma por cada coluna do intervalo."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A contagem usa limites incorretos: há quatro linhas numeradas de 2 a 5 e três colunas B a D.",
      "Correta: As extremidades B e D e 2 e 5 são inclusivas, resultando em três vezes quatro células.",
      "Incorreta: O tamanho do texto dos endereços não determina a quantidade de células no intervalo.",
      "Incorreta: Cada coluna contém quatro linhas do intervalo, portanto contar apenas colunas subestima o total."
    ],
    "explanation": "Três colunas (B,C,D) multiplicadas por quatro linhas (2,3,4,5) resultam em doze células. O intervalo B2:D5 inclui as colunas B, C e D e as linhas 2, 3, 4 e 5. Como os limites são inclusivos, o produto 3 × 4 fornece 12 células.",
    "concept": "Uma planilha é uma grade de células organizada em linhas numeradas e colunas identificadas por letras; um arquivo pode reunir várias abas.",
    "trap": "A contagem usa limites incorretos: há quatro linhas numeradas de 2 a 5 e três colunas B a D.",
    "examTip": "Conte linhas e colunas incluindo as extremidades do intervalo; depois multiplique as quantidades.",
    "newExample": "O setor seleciona A3:C6 para preencher doze campos do registro de bens.",
    "challenge": "Quantas células teria o intervalo A1:C1 e como a contagem muda se incluir a linha 2?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-001-03",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-001",
    "topic": "Planilhas, abas, linhas, colunas e células",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. Um arquivo pode reunir várias abas. II. Renomear uma aba cria necessariamente outro arquivo no Drive. III. A2:C4 abrange as colunas A, B e C e as linhas 2, 3 e 4. Assinale a correta.",
    "options": [
      "Apenas I.",
      "Apenas II e III.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é correta, pois o intervalo inclui três colunas e três linhas.",
      "Incorreta: II é falsa: renomear aba não cria automaticamente outro arquivo no Drive.",
      "Correta: O arquivo pode ter abas e o intervalo é inclusivo; renomear uma aba não duplica arquivo.",
      "Incorreta: II confunde alteração de nome de aba com criação de arquivo independente."
    ],
    "explanation": "I e III são verdadeiras; a segunda é falsa porque nome da aba e identidade do arquivo são diferentes. I é correta porque uma pasta de trabalho pode conter várias abas; II é falsa porque renomear aba não cria arquivo novo; III é verdadeira porque A2:C4 é um retângulo de nove células.",
    "concept": "Uma planilha é uma grade de células organizada em linhas numeradas e colunas identificadas por letras; um arquivo pode reunir várias abas.",
    "trap": "III também é correta, pois o intervalo inclui três colunas e três linhas.",
    "examTip": "Distinga arquivo, aba e intervalo antes de avaliar cada uma das três assertivas.",
    "newExample": "Uma planilha mantém as abas \"Compras\" e \"Pagamentos\" em um arquivo e renomeia a primeira sem duplicá-lo.",
    "challenge": "Em que situação seria necessário criar um arquivo separado para preservar uma cópia independente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-001-04",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-001",
    "topic": "Planilhas, abas, linhas, colunas e células",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São descrições corretas de elementos do Google Planilhas, EXCETO:",
    "options": [
      "A célula D9 é a interseção da coluna D com a linha 9.",
      "Uma aba integra um arquivo de planilha que pode conter outras abas.",
      "O intervalo A1:B2 contém quatro células.",
      "Uma aba renomeada transforma-se obrigatoriamente em arquivo separado."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A referência D9 identifica corretamente a letra de coluna e número de linha.",
      "Incorreta: Várias abas podem integrar o mesmo arquivo de trabalho.",
      "Incorreta: São duas colunas por duas linhas, resultando em quatro células inclusivas.",
      "Correta: Renomeação de aba apenas modifica sua identificação dentro do arquivo existente."
    ],
    "explanation": "Renomear uma aba não é o mesmo que criar novo arquivo, ao contrário das três afirmações corretas. Uma aba é parte interna do arquivo de planilha. Alterar sua etiqueta não equivale a duplicar a planilha no Drive; a exceção confunde organização interna com criação de outro arquivo.",
    "concept": "Uma planilha é uma grade de células organizada em linhas numeradas e colunas identificadas por letras; um arquivo pode reunir várias abas.",
    "trap": "A referência D9 identifica corretamente a letra de coluna e número de linha.",
    "examTip": "Em questões EXCETO, identifique se a opção mistura objetos de níveis diferentes: arquivo e aba.",
    "newExample": "Um arquivo anual recebe abas por trimestre; mudar \"1º Trimestre\" para \"Jan-Mar\" não cria outro arquivo.",
    "challenge": "Como distinguir a criação de uma nova aba da duplicação de uma planilha inteira?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-002-01",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-002",
    "topic": "Endereços, intervalos e referências relativas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Copiar uma fórmula com referências relativas da linha 2 para a linha 3 normalmente desloca as referências para a linha 3.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Referências relativas acompanham a posição da fórmula, conservando a relação posicional entre origem e destino.",
      "Incorreta: As referências só permanecem fixas se houver mecanismo de fixação apropriado ou particularidades de operação."
    ],
    "explanation": "Referências relativas acompanham a posição da fórmula, conservando a relação posicional entre origem e destino. Referências relativas acompanham o deslocamento da fórmula: ao descer uma linha, as linhas referenciadas também descem uma unidade. O resultado exato depende da posição inicial de cada referência.",
    "concept": "Referências relativas mudam quando uma fórmula é copiada para outra posição; intervalos relacionam conjuntos de células, e referências absolutas/mistas controlam quais partes permanecem fixas.",
    "trap": "As referências só permanecem fixas se houver mecanismo de fixação apropriado ou particularidades de operação.",
    "examTip": "Calcule a diferença entre a célula de origem e a de destino antes de transladar referências.",
    "newExample": "Em E3, uma fórmula copiada de E2 passa a buscar os valores de B3 e C3, em vez de B2 e C2.",
    "challenge": "Por que o preenchimento vertical pode gerar resultados diferentes em cada linha?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-002-02",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-002",
    "topic": "Endereços, intervalos e referências relativas",
    "type": "vf",
    "difficulty": "media",
    "stem": "I. A referência B4 designa coluna B e linha 4. II. Ao copiar `=A2+B2` de C2 para C3, normalmente resulta `=A3+B3`. III. A notação A2:A4 descreve somente as células A2 e A4, excluindo A3. Qual sequência?",
    "options": [
      "V – V – F.",
      "V – F – V.",
      "F – V – F.",
      "V – V – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: B4 usa coluna e linha, a cópia ajusta relativas, e o intervalo inclui também A3.",
      "Incorreta: A segunda proposição descreve o ajuste relativo corretamente; A3 integra o intervalo contínuo.",
      "Incorreta: A primeira é verdadeira: letra identifica coluna e número identifica linha no padrão A1.",
      "Incorreta: O intervalo A2:A4 abrange A2, A3 e A4, tornando III falsa."
    ],
    "explanation": "I e II são verdadeiras; III é falsa porque intervalos com dois-pontos incluem todas as células intermediárias. A referência B4 está na coluna B, linha 4; ao copiar C2 para C3, A2 e B2 avançam para A3 e B3. Já A2:A4 inclui A3, tornando falsa a última afirmação.",
    "concept": "Referências relativas mudam quando uma fórmula é copiada para outra posição; intervalos relacionam conjuntos de células, e referências absolutas/mistas controlam quais partes permanecem fixas.",
    "trap": "A segunda proposição descreve o ajuste relativo corretamente; A3 integra o intervalo contínuo.",
    "examTip": "Em uma sequência V/F, verifique separadamente endereço, cópia relativa e limites inclusivos.",
    "newExample": "A fórmula da linha 7 é preenchida até a linha 12 e continua usando as duas colunas adjacentes de cada linha.",
    "challenge": "Como seria alterada a leitura se, em vez de A2:A4, a fórmula citasse apenas A2 e A4?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-002-03",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-002",
    "topic": "Endereços, intervalos e referências relativas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. A1; 2. A1:A4; 3. Fórmula `=B2*C2`; 4. Copiar fórmula relativa uma linha abaixo. A. Multiplica dois valores de referência; B. Pode mudar B2 para B3; C. Uma célula; D. Intervalo contínuo.",
    "options": [
      "1–D; 2–C; 3–A; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–B; 3–D; 4–A.",
      "1–B; 2–D; 3–A; 4–C."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A1 é uma célula, enquanto A1:A4 é o intervalo contínuo; a alternativa inverte esses conceitos.",
      "Correta: A1 é célula, A1:A4 intervalo, fórmula multiplica e cópia relativa ajusta linhas.",
      "Incorreta: Um intervalo não representa automaticamente deslocamento e uma fórmula de produto não é apenas descrição de área.",
      "Incorreta: A1 sozinho não representa ação de cópia e o deslocamento não é uma célula."
    ],
    "explanation": "Os quatro elementos representam endereço, intervalo, expressão aritmética e efeito da cópia de referências. Uma célula isolada não é um intervalo contínuo. A2:A4 inclui as três linhas; `=B2*C2` calcula um produto; a referência relativa acompanha deslocamentos quando a fórmula é copiada.",
    "concept": "Referências relativas mudam quando uma fórmula é copiada para outra posição; intervalos relacionam conjuntos de células, e referências absolutas/mistas controlam quais partes permanecem fixas.",
    "trap": "A1 é uma célula, enquanto A1:A4 é o intervalo contínuo; a alternativa inverte esses conceitos.",
    "examTip": "Associe pela operação realizada: selecionar endereço, delimitar intervalo, calcular ou transladar.",
    "newExample": "Na planilha de despesas, `=B5*C5` é copiada para a linha 6, onde passa a usar B6 e C6.",
    "challenge": "Em que situação uma fórmula deveria manter uma referência da linha 5 ao ser copiada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-002-04",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-002",
    "topic": "Endereços, intervalos e referências relativas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Uma fórmula em D2 contém `=B2+C2`. Ao copiá-la para D4, as referências ______ acompanham duas linhas e a fórmula passa a ______.",
    "options": [
      "absolutas; `=B2+C2`.",
      "relativas; `=B4+C4`.",
      "relativas; `=B3+C3`.",
      "textuais; `=D2+D4`."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O enunciado apresenta referências sem cifrões de fixação; elas não são absolutas.",
      "Correta: A cópia desce duas linhas e desloca as referências relativas pelo mesmo número de linhas.",
      "Incorreta: B3 e C3 corresponderiam a deslocamento de uma linha, não de duas.",
      "Incorreta: B2 e C2 são endereços de células e não se transformam em referências à coluna de destino."
    ],
    "explanation": "D2 para D4 é translação de duas linhas; referências B2 e C2 ajustam-se a B4 e C4. A fórmula foi movida de D2 para D4, duas linhas abaixo e sem mudança de coluna. Por isso, B2 passa a B4 e C2 a C4, produzindo `=B4+C4`.",
    "concept": "Referências relativas mudam quando uma fórmula é copiada para outra posição; intervalos relacionam conjuntos de células, e referências absolutas/mistas controlam quais partes permanecem fixas.",
    "trap": "O enunciado apresenta referências sem cifrões de fixação; elas não são absolutas.",
    "examTip": "Em cópias verticais, some o deslocamento às linhas relativas e mantenha as letras quando não houver movimento horizontal.",
    "newExample": "O gasto de duas unidades é calculado em D2 e a fórmula é preenchida até D4 com valores da linha correspondente.",
    "challenge": "Como verificaria um erro de referência se D4 estivesse trazendo valores da linha anterior?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-003-01",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-003",
    "topic": "Entrada e tipos de dados; edição e preenchimento",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um código de protocolo como \"00127\" deve ser convertido em número porque seus zeros iniciais não fazem parte do identificador.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um identificador não é, por princípio, uma quantidade aritmética e pode exigir preservação literal.",
      "Correta: Os zeros iniciais podem ser parte significativa do código textual; a conversão numérica pode eliminá-los."
    ],
    "explanation": "Os zeros iniciais podem ser parte significativa do código textual; a conversão numérica pode eliminá-los. Identificadores não são quantidades; perder zeros à esquerda pode alterar o código de protocolo. Tratá-lo como texto permite preservar `00127` sem convertê-lo no número 127.",
    "concept": "O tipo de dado influencia cálculos e ordenação: números participam de operações, textos representam caracteres, datas têm interpretação dependente da localidade e fórmulas calculam resultados.",
    "trap": "Um identificador não é, por princípio, uma quantidade aritmética e pode exigir preservação literal.",
    "examTip": "Classifique o campo pela finalidade: códigos são identificadores, enquanto quantidades participam de cálculos.",
    "newExample": "A série \"0008\", \"0009\", \"0010\" é cadastrada como identificação textual de pastas administrativas.",
    "challenge": "Como você distinguiria a coluna de código da coluna de quantidade na importação de dados?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-003-02",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-003",
    "topic": "Entrada e tipos de dados; edição e preenchimento",
    "type": "classica",
    "difficulty": "media",
    "stem": "Na coluna A há protocolos \"0035\" e na B há quantidades 35. Qual distinção é mais adequada?",
    "options": [
      "Ambas devem ser necessariamente tratadas como porcentagens.",
      "O código deve ser sempre convertido em valor numérico para evitar zeros.",
      "O código pode ser texto e a quantidade deve ser numérica para cálculos.",
      "Ambas devem ser obrigatoriamente datas com ano 2035."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Porcentagem representa proporção e não identifica códigos nem substitui quantidade simples.",
      "Incorreta: A conversão numérica pode eliminar zeros que fazem parte do identificador textual.",
      "Correta: O identificador preserva caracteres; a quantidade participa de operações como SOMA.",
      "Incorreta: A sequência de dígitos não implica dado temporal e sua interpretação como data seria inadequada."
    ],
    "explanation": "Identificador exige fidelidade textual e quantidade exige comportamento aritmético. O protocolo `0035` precisa manter os caracteres que identificam o registro. Já a quantidade 35 é valor numérico que pode ser somado ou comparado por fórmulas.",
    "concept": "O tipo de dado influencia cálculos e ordenação: números participam de operações, textos representam caracteres, datas têm interpretação dependente da localidade e fórmulas calculam resultados.",
    "trap": "Porcentagem representa proporção e não identifica códigos nem substitui quantidade simples.",
    "examTip": "O mesmo conjunto de algarismos pode exigir tipo de dados diferente conforme represente código ou valor.",
    "newExample": "O protocolo \"0071\" permanece com quatro caracteres enquanto estoque de 71 unidades é somado com outras quantidades.",
    "challenge": "Que problema ocorreria ao somar identificadores de processos como se fossem quantidades?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-003-03",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-003",
    "topic": "Entrada e tipos de dados; edição e preenchimento",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São cuidados adequados na entrada de dados em uma planilha, EXCETO:",
    "options": [
      "Conferir a localidade ao interpretar uma data ambígua.",
      "Preservar códigos com zeros iniciais quando eles são parte do identificador.",
      "Supor que qualquer texto com símbolo de moeda é valor numérico válido para SOMA.",
      "Verificar o resultado após usar preenchimento automático."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A representação de datas pode variar entre regiões e causar troca entre mês e dia.",
      "Incorreta: Guardar a sequência textual evita perda de informação de cadastro.",
      "Correta: Texto não é automaticamente número; formato ou importação inadequados podem impedir cálculos.",
      "Incorreta: O preenchimento pode copiar ou continuar padrões, e por isso exige inspeção do resultado."
    ],
    "explanation": "Um símbolo de moeda digitado em texto não garante que o conteúdo seja número reconhecido por fórmulas. Símbolos monetários digitados como texto podem impedir o reconhecimento numérico, dependendo da configuração regional e da forma de entrada. Uma célula aparentemente formatada não garante que fórmulas possam usar o valor.",
    "concept": "O tipo de dado influencia cálculos e ordenação: números participam de operações, textos representam caracteres, datas têm interpretação dependente da localidade e fórmulas calculam resultados.",
    "trap": "A representação de datas pode variar entre regiões e causar troca entre mês e dia.",
    "examTip": "Não confunda aparência de moeda com um número efetivamente reconhecido pelo editor.",
    "newExample": "Uma importação trouxe \"R$ 30,00\" como texto puro; a equipe verifica antes de somar a coluna de despesas.",
    "challenge": "Como identificar que uma coluna aparentemente numérica está armazenada como texto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-003-04",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-003",
    "topic": "Entrada e tipos de dados; edição e preenchimento",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. Códigos podem exigir formato textual. II. Datas são sempre interpretadas da mesma forma em todas as localidades. III. Preenchimento automático pode repetir valores ou reconhecer uma sequência, conforme operação. Marque a correta.",
    "options": [
      "Apenas II.",
      "I, II e III.",
      "Apenas I e III.",
      "Apenas I."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Datas podem ter interpretação distinta conforme localidade e configuração; II é falsa.",
      "Incorreta: A afirmação II é falsa porque a sequência 03/04 pode representar datas distintas em localidades diferentes.",
      "Correta: Identificadores textuais e comportamento variável de preenchimento são corretos; a interpretação de data não é universal.",
      "Incorreta: III também é verdadeira: preenchimento depende do padrão selecionado e do comando realizado."
    ],
    "explanation": "I e III são verdadeiras; datas exigem localidade especificada para evitar leitura equivocada. I é verdadeira porque códigos podem exigir texto; II é falsa porque interpretação de datas varia por localidade e formatação; III é verdadeira porque o preenchimento pode repetir ou continuar sequências.",
    "concept": "O tipo de dado influencia cálculos e ordenação: números participam de operações, textos representam caracteres, datas têm interpretação dependente da localidade e fórmulas calculam resultados.",
    "trap": "Datas podem ter interpretação distinta conforme localidade e configuração; II é falsa.",
    "examTip": "Na assertiva sobre datas, procure a dependência de localidade, que impede uma regra universal.",
    "newExample": "Em planilha de pedidos, códigos de cinco dígitos permanecem textuais e datas importadas são verificadas antes de ordenar.",
    "challenge": "Como evitar que uma data em texto seja confundida com uma data reconhecida pelo Planilhas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-004-01",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-004",
    "topic": "Formatação de números, datas, moedas e percentuais",
    "type": "ce",
    "difficulty": "media",
    "stem": "Formatar a exibição de um número decimal 0,25 como porcentagem pode apresentar 25% sem alterar necessariamente o valor numérico subjacente.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O formato percentual apresenta a proporção multiplicada por cem para exibição; o valor armazenado continua 0,25.",
      "Incorreta: A máscara de apresentação não executa por si só uma nova atribuição aritmética ao conteúdo da célula."
    ],
    "explanation": "O formato percentual apresenta a proporção multiplicada por cem para exibição; o valor armazenado continua 0,25. O valor armazenado 0,25 pode ser apresentado como 25% ao aplicar o formato percentual. A mudança de máscara não implica que a base dos cálculos passe de 0,25 para 25.",
    "concept": "Formatação numérica controla como uma quantidade é exibida, mas em regra não altera seu valor interno armazenado.",
    "trap": "A máscara de apresentação não executa por si só uma nova atribuição aritmética ao conteúdo da célula.",
    "examTip": "Em porcentagem, diferencie o valor de cálculo da representação exibida pela célula.",
    "newExample": "Uma taxa 0,075 é exibida como 7,5% em relatório, preservando seu uso em multiplicações.",
    "challenge": "Qual diferença entre formatar 0,25 como 25% e digitar diretamente 25 em uma célula percentual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-004-02",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-004",
    "topic": "Formatação de números, datas, moedas e percentuais",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: 1. Formato percentual; 2. Formato de moeda; 3. Casas decimais; 4. Formato de data. A. Apresenta calendário conforme máscara; B. Mostra unidade monetária; C. Apresenta proporção em porcentagem; D. Determina quantidade de dígitos exibidos após a vírgula.",
    "options": [
      "1–C; 2–B; 3–D; 4–A.",
      "1–B; 2–C; 3–D; 4–A.",
      "1–C; 2–D; 3–B; 4–A.",
      "1–A; 2–B; 3–D; 4–C."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Porcentagem, moeda, casas decimais e data descrevem máscaras de apresentação específicas.",
      "Incorreta: Formato percentual não indica moeda, e formato monetário não é apresentação de proporção.",
      "Incorreta: Casas decimais não são unidade monetária e moeda não se reduz à quantidade de dígitos.",
      "Incorreta: Formato percentual não mostra um calendário; formato de data cumpre essa função."
    ],
    "explanation": "Os formatos apresentam valor numérico ou temporal segundo a máscara escolhida, sem conversão implícita de moeda. O formato percentual expressa uma proporção, o monetário exibe unidade de moeda, casas decimais ajustam a precisão visual e data apresenta o valor em convenção de calendário.",
    "concept": "Formatação numérica controla como uma quantidade é exibida, mas em regra não altera seu valor interno armazenado.",
    "trap": "Formato percentual não indica moeda, e formato monetário não é apresentação de proporção.",
    "examTip": "Associe o formato ao modo de exibição, sem supor que ele altera necessariamente o dado armazenado.",
    "newExample": "Um controle mostra R$ 150,00 para custo, 12,5% para taxa e 29/11/2026 para data da análise.",
    "challenge": "Qual efeito indesejado surgiria se uma taxa fosse digitada em magnitude errada antes de aplicar o formato?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-004-03",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-004",
    "topic": "Formatação de números, datas, moedas e percentuais",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "I. Exibir 2 casas decimais pode não alterar o valor interno usado pela fórmula. II. Selecionar formato em reais converte automaticamente dólar para real. III. O número 0,5 pode aparecer como 50%. Indique a sequência.",
    "options": [
      "V – V – V.",
      "F – F – V.",
      "V – F – V.",
      "V – F – F."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: II é falsa: selecionar símbolo monetário não realiza conversão cambial real.",
      "Incorreta: I é verdadeira: a aparência arredondada não altera necessariamente o valor armazenado.",
      "Correta: I e III descrevem formato, e II confunde máscara monetária com conversão de valor.",
      "Incorreta: III é verdadeira: 0,5 equivale a uma metade, ou 50 por cento."
    ],
    "explanation": "Formatação numérica altera apresentação; moeda não converte valores e 0,5 representa 50%. I e III são verdadeiras: arredondamento visual pode não mudar valor interno, e 0,5 corresponde a 50%. II é falsa: escolher a máscara R$ não consulta cotação nem converte moeda automaticamente.",
    "concept": "Formatação numérica controla como uma quantidade é exibida, mas em regra não altera seu valor interno armazenado.",
    "trap": "II é falsa: selecionar símbolo monetário não realiza conversão cambial real.",
    "examTip": "Converter moeda exige cálculo ou fonte de taxa; formatar moeda apenas muda a apresentação.",
    "newExample": "Um gestor formata preço em reais após receber valores em reais, sem interpretar o símbolo como câmbio automático.",
    "challenge": "Por que arredondar apenas a exibição pode gerar discrepância na soma de várias parcelas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-004-04",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-004",
    "topic": "Formatação de números, datas, moedas e percentuais",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma célula armazena 0,125. Após aplicar formato percentual, como pode aparecer esse valor?",
    "options": [
      "0,125%, porque o símbolo é acrescentado sem conversão visual.",
      "12,5%, porque 0,125 representa doze e meio por cento.",
      "125%, porque a vírgula deve ser ignorada.",
      "1.250%, porque qualquer fração recebe quatro algarismos."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O formato percentual normalmente mostra a fração como porcentagem, multiplicando por cem na exibição.",
      "Correta: 0,125 × 100 = 12,5, que é o percentual correspondente ao valor decimal.",
      "Incorreta: O deslocamento de vírgula pretendido é de duas casas, resultando em 12,5%, não 125%.",
      "Incorreta: A quantidade de algarismos da fração não determina fator de porcentagem diferente de cem."
    ],
    "explanation": "O valor numérico 0,125 equivale a doze e meio centésimos, logo a apresentação em porcentagem é 12,5%, sem mudar o valor interno da célula. Uma porcentagem é a razão multiplicada por 100 para exibição: 0,125 × 100 = 12,5. O formato percentual pode, portanto, apresentar 12,5% sem mudar o valor de cálculo 0,125.",
    "concept": "Formatação numérica controla como uma quantidade é exibida, mas em regra não altera seu valor interno armazenado.",
    "trap": "O formato percentual normalmente mostra a fração como porcentagem, multiplicando por cem na exibição.",
    "examTip": "Faça a conversão matemática do decimal para percentual antes de escolher a alternativa.",
    "newExample": "Uma taxa mensal de 0,0125 é exibida como 1,25%, mantendo seu valor para calcular acréscimo sobre orçamento.",
    "challenge": "Qual valor deveria ser armazenado para exibir exatamente 2,5% sem digitar o símbolo de porcentagem?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-005-01",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-005",
    "topic": "Organização, compartilhamento e proteção básica",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ocultar uma aba de planilha torna seus dados inacessíveis aos colaboradores que já possuem permissão de editar o arquivo.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O enunciado equipara ocultação de interface ao bloqueio de leitura, funções de segurança distintas.",
      "Correta: Ocultação modifica visualização e não é mecanismo robusto de confidencialidade contra usuários com acesso ao arquivo."
    ],
    "explanation": "Ocultação modifica visualização e não é mecanismo robusto de confidencialidade contra usuários com acesso ao arquivo. Ocultar uma aba é uma conveniência de organização visual, não uma barreira de confidencialidade. Pessoas com edição permitida podem ter meios de revelar o conteúdo; segurança depende de permissões apropriadas.",
    "concept": "O compartilhamento estabelece quem vê ou edita o arquivo; proteção de intervalos pode restringir edição em partes da planilha, mas não substitui políticas de segurança.",
    "trap": "O enunciado equipara ocultação de interface ao bloqueio de leitura, funções de segurança distintas.",
    "examTip": "Não trate esconder dados na interface como substituto de controle efetivo de acesso.",
    "newExample": "A planilha de pessoal mantém dados sensíveis em arquivo de acesso restrito, em vez de confiar só na aba oculta.",
    "challenge": "Como combinar permissões do arquivo e proteção de intervalos para reduzir riscos diferentes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-005-02",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-005",
    "topic": "Organização, compartilhamento e proteção básica",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma equipe quer reduzir mudanças indevidas em células de fórmula, sem impedir o preenchimento de dados. Deve usar ______ e conferir ______ do arquivo.",
    "options": [
      "ocultação de aba; fonte do texto.",
      "exclusão do histórico; idioma da fórmula.",
      "proteção de intervalos; permissões de compartilhamento.",
      "formatação percentual; nomes de abas."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Ocultar a aba não controla adequadamente quem edita fórmulas nem o alcance do compartilhamento.",
      "Incorreta: Apagar histórico não é medida de prevenção de edição e idioma não resolve permissões.",
      "Correta: Proteger células de cálculo e controlar papéis dos colaboradores são controles complementares.",
      "Incorreta: A apresentação numérica não restringe alterações e nomes das abas não são mecanismo de acesso."
    ],
    "explanation": "Proteção de intervalo controla mudanças em células selecionadas; permissões definem capacidade de acesso ao arquivo. Proteger intervalos ajuda a limitar a edição de células com fórmulas; configurar compartilhamento define quem entra e com qual papel. Ambas as camadas são necessárias para reduzir alterações indevidas.",
    "concept": "O compartilhamento estabelece quem vê ou edita o arquivo; proteção de intervalos pode restringir edição em partes da planilha, mas não substitui políticas de segurança.",
    "trap": "Ocultar a aba não controla adequadamente quem edita fórmulas nem o alcance do compartilhamento.",
    "examTip": "Escolha proteção de células para preservar fórmulas e permissões para controlar quem acessa o arquivo.",
    "newExample": "O setor permite preencher quantidade em B, mas restringe edição das fórmulas em D por colaboradores específicos.",
    "challenge": "Quais riscos não são eliminados apenas por proteger as células de fórmula?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-005-03",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-005",
    "topic": "Organização, compartilhamento e proteção básica",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São medidas de organização e segurança pertinentes a planilhas de controle, EXCETO:",
    "options": [
      "Conceder acesso somente a colaboradores que precisam trabalhar nos dados.",
      "Definir permissões de leitura ou edição conforme a função de cada pessoa.",
      "Considerar uma aba oculta como equivalente à criptografia de seu conteúdo.",
      "Proteger fórmulas de modificações por editores sem essa atribuição."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Controle de destinatários reduz exposição e aplica menor privilégio ao arquivo.",
      "Incorreta: Papéis diferentes correspondem a necessidades distintas de consulta e alteração.",
      "Correta: Ocultar altera visualização, mas não fornece proteção criptográfica nem confidencialidade robusta.",
      "Incorreta: Proteção de intervalos pode prevenir mudanças não autorizadas em células específicas."
    ],
    "explanation": "Ocultação de aba não equivale a criptografia nem impede por si só acesso por pessoas com permissão ao arquivo. Criptografia protege dados por mecanismos próprios; a opção de ocultar aba apenas altera a visualização. A exceção é considerar uma ação de interface como proteção criptográfica.",
    "concept": "O compartilhamento estabelece quem vê ou edita o arquivo; proteção de intervalos pode restringir edição em partes da planilha, mas não substitui políticas de segurança.",
    "trap": "Controle de destinatários reduz exposição e aplica menor privilégio ao arquivo.",
    "examTip": "Sempre distinga recurso de apresentação de mecanismo de segurança da informação.",
    "newExample": "Em uma lista interna, a equipe remove dados pessoais que não precisam ser compartilhados antes de distribuir cópia.",
    "challenge": "Por que usar permissões restritas é diferente de esconder a aba em que dados sensíveis estão escritos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-08-005-04",
    "moduleId": "INF-08",
    "subtopicId": "INF-08-005",
    "topic": "Organização, compartilhamento e proteção básica",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. Permissões de arquivo definem capacidades de acesso. II. Proteção de intervalo pode restringir edição de fórmulas. III. Ocultar uma aba torna os dados automaticamente inacessíveis para qualquer editor. Assinale a correta.",
    "options": [
      "Apenas I e II.",
      "Apenas III.",
      "I, II e III.",
      "Apenas II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Permissões e proteção de intervalos têm funções distintas; ocultação não impede acesso em todas as situações.",
      "Incorreta: III confunde ocultação visual com restrição real de acesso; I e II descrevem recursos adequados.",
      "Incorreta: III é falsa porque aba oculta não é proteção suficiente contra colaboradores com acesso ao arquivo.",
      "Incorreta: I é verdadeira e III é falsa, por isso a combinação apresentada não corresponde aos fatos."
    ],
    "explanation": "I e II são corretas; III erra ao atribuir a uma opção visual uma garantia de segurança inexistente. I e II são verdadeiras porque permissões controlam acesso e proteção de intervalo pode controlar edição. III é falsa porque ocultar uma aba não retira automaticamente o acesso de quem já está autorizado.",
    "concept": "O compartilhamento estabelece quem vê ou edita o arquivo; proteção de intervalos pode restringir edição em partes da planilha, mas não substitui políticas de segurança.",
    "trap": "III confunde ocultação visual com restrição real de acesso; I e II descrevem recursos adequados.",
    "examTip": "Verifique se cada medida atua sobre identidade do usuário, edição de célula ou apenas visibilidade da aba.",
    "newExample": "O arquivo do almoxarifado é restrito, e só responsáveis podem alterar as células que calculam o total.",
    "challenge": "Que controle adicional seria necessário se terceiros não devessem visualizar sequer parte dos dados?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
