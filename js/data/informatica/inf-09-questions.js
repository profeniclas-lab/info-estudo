/** INFO-ESTUDO: 20 questões autorais INF-09; IDs e gabaritos originais estáveis. */
export const INF_09_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-09-001-01",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-001",
    "topic": "Fórmulas, operadores e ordem de precedência",
    "type": "ce",
    "difficulty": "media",
    "stem": "A expressão `=2+3*4` resulta em 20, pois a adição é realizada antes da multiplicação nessa fórmula.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O cálculo proposto ignora a precedência usual de operadores e chega a resultado diferente do correto.",
      "Correta: A multiplicação vem antes da adição, dando 2+(3×4)=14; 20 requer parênteses em `(2+3)*4`."
    ],
    "explanation": "A multiplicação vem antes da adição, dando 2+(3×4)=14; 20 requer parênteses em `(2+3)*4`.",
    "concept": "Fórmulas começam com =; operadores como +, -, *, / e ^ seguem regras de precedência, que podem ser alteradas por parênteses.",
    "trap": "O cálculo proposto ignora a precedência usual de operadores e chega a resultado diferente do correto.",
    "examTip": "Em questões de cálculo, copie a expressão e resolva primeiro os parênteses e as operações de maior prioridade.",
    "newExample": "Um controle calcula frete de 2 unidades mais 3 caixas a 4 reais cada, totalizando 14 reais.",
    "challenge": "Como a colocação de parênteses pode alterar a interpretação de um custo composto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-001-02",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-001",
    "topic": "Fórmulas, operadores e ordem de precedência",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um setor registra 4 itens a R$ 7 cada, mais frete fixo de R$ 5. Qual expressão calcula o custo de R$ 33?",
    "options": [
      "`=4*(7+5)`, que soma frete ao preço unitário antes de multiplicar.",
      "`=(4+7)*5`, que aplica frete a quantidade e preço somados.",
      "`=4*7+5`, que multiplica itens pelo preço e acrescenta frete uma vez.",
      "`=4+7*5`, que soma quantidade e frete multiplicado pelo preço."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Essa expressão resulta em 48, cobrando o frete quatro vezes em vez de uma.",
      "Incorreta: A expressão produz 55, não o custo de quatro itens mais frete fixo.",
      "Correta: 4×7+5=28+5=33; a precedência preserva o frete como parcela fixa.",
      "Incorreta: O cálculo resulta em 39 e mistura grandezas sem representar o custo total descrito."
    ],
    "explanation": "O custo é 4×7+5=33; a soma do frete deve ocorrer depois do produto dos itens pelo valor unitário.",
    "concept": "Fórmulas começam com =; operadores como +, -, *, / e ^ seguem regras de precedência, que podem ser alteradas por parênteses.",
    "trap": "Essa expressão resulta em 48, cobrando o frete quatro vezes em vez de uma.",
    "examTip": "Em questões de cálculo, copie a expressão e resolva primeiro os parênteses e as operações de maior prioridade.",
    "newExample": "Duas caixas de papel custam R$ 18 cada e o transporte R$ 9: `=2*18+9` retorna R$ 45.",
    "challenge": "Que resultado incorreto surgiria se o frete fosse incluído no parêntese antes da multiplicação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-001-03",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-001",
    "topic": "Fórmulas, operadores e ordem de precedência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere A1=6 e B1=2. I. `=A1/B1` retorna 3. II. `=A1+B1*3` retorna 12. III. `=(A1+B1)*3` retorna 24. Assinale a correta.",
    "options": [
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III.",
      "Apenas I e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é verdadeira: (6+2)×3=24, portanto essa opção deixa afirmação correta de fora.",
      "Incorreta: I também é verdadeira: 6 dividido por 2 produz 3.",
      "Correta: As expressões resultam, respectivamente, em 3, 12 e 24, conforme divisão e precedência.",
      "Incorreta: II também é verdadeira: 6+2×3=6+6=12. No caso, 6+6 confirma a segunda afirmação."
    ],
    "explanation": "As três expressões têm resultados corretos: 6 dividido por 2 é 3; 6 mais 2 vezes 3 é 12; e a soma de 6 e 2 multiplicada por 3 é 24.",
    "concept": "Fórmulas começam com =; operadores como +, -, *, / e ^ seguem regras de precedência, que podem ser alteradas por parênteses.",
    "trap": "III também é verdadeira: (6+2)×3=24, portanto essa opção deixa afirmação correta de fora.",
    "examTip": "Em questões de cálculo, copie a expressão e resolva primeiro os parênteses e as operações de maior prioridade.",
    "newExample": "Em uma previsão, `=2+5*4` retorna 22, enquanto `=(2+5)*4` retorna 28 por mudar a prioridade.",
    "challenge": "Qual seria o resultado se A1 e B1 trocassem de valores nas três expressões?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-001-04",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-001",
    "topic": "Fórmulas, operadores e ordem de precedência",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Em fórmulas aritméticas de Planilhas, as equivalências estão corretas, EXCETO:",
    "options": [
      "`=5+3*2` resulta em 11.",
      "`=(5+3)*2` resulta em 16.",
      "`=12/3+1` resulta em 5.",
      "`=5+3*2` resulta em 16 porque a soma ocorre primeiro."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A multiplicação 3×2=6 precede a soma, dando 5+6=11.",
      "Incorreta: O parêntese dá 5+3=8, multiplicado por 2 produz 16.",
      "Incorreta: A divisão 12/3=4 precede a soma 4+1=5. A divisão precede a adição nessa expressão.",
      "Correta: O cálculo é 11; 16 corresponderia à expressão com parênteses em (5+3)×2."
    ],
    "explanation": "O único cálculo incorreto ignora a precedência e trata soma como anterior à multiplicação sem parênteses.",
    "concept": "Fórmulas começam com =; operadores como +, -, *, / e ^ seguem regras de precedência, que podem ser alteradas por parênteses.",
    "trap": "A multiplicação 3×2=6 precede a soma, dando 5+6=11.",
    "examTip": "Em questões de cálculo, copie a expressão e resolva primeiro os parênteses e as operações de maior prioridade.",
    "newExample": "Um relatório informa `=8+2*5`, cujo total é 18; um editor revê se a operação foi parentizada corretamente.",
    "challenge": "Como redigiria uma fórmula em que a soma 8+2 precisasse ocorrer antes da multiplicação por cinco?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-002-01",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-002",
    "topic": "Referências relativas, absolutas e mistas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Na referência `$B$3` inserida em uma fórmula, o símbolo `$` fixa a coluna B e a linha 3 durante sua cópia para outra posição.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O cifrão antes da letra fixa coluna e antes do número fixa linha, compondo referência absoluta.",
      "Incorreta: Não é símbolo de moeda ou indicação de valor numérico congelado: é mecanismo de posicionamento de referência."
    ],
    "explanation": "O cifrão antes da letra fixa coluna e antes do número fixa linha, compondo referência absoluta.",
    "concept": "Sem $, coluna e linha podem ajustar-se; `$A$1` fixa ambas; `$A1` fixa a coluna e `A$1` fixa a linha durante o preenchimento.",
    "trap": "Não é símbolo de moeda ou indicação de valor numérico congelado: é mecanismo de posicionamento de referência.",
    "examTip": "Provas pedem translação de fórmulas: marque separadamente o que está travado na letra e no número.",
    "newExample": "Uma taxa em B3 é usada por várias linhas da fórmula com a referência `$B$3`, enquanto os valores de entrada mudam.",
    "challenge": "Em que situação deve-se usar somente `$B3` ou `B$3` em vez de fixar ambas as dimensões?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-002-02",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-002",
    "topic": "Referências relativas, absolutas e mistas",
    "type": "vf",
    "difficulty": "media",
    "stem": "Uma fórmula em D2 tem `=B2*$F$1` e é copiada para D4. I. B2 ajusta para B4. II. `$F$1` permanece fixa. III. O símbolo $ realiza conversão de reais. Qual sequência?",
    "options": [
      "V – V – F.",
      "V – F – F.",
      "F – V – F.",
      "V – V – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: B2 é relativa e desce duas linhas; F1 está totalmente fixa; $ de referência não indica moeda.",
      "Incorreta: A referência `$F$1` não se desloca ao copiar a fórmula, portanto II é verdadeira.",
      "Incorreta: B2 é relativa e acompanha a nova linha, tornando a primeira proposição verdadeira.",
      "Incorreta: A terceira é falsa porque cifrões em referências fixam coluna ou linha, não convertem moeda."
    ],
    "explanation": "Ao copiar a fórmula duas linhas abaixo, B2 muda para B4; a referência absoluta $F$1 permanece fixa em F1, e o cifrão não implica moeda.",
    "concept": "Sem $, coluna e linha podem ajustar-se; `$A$1` fixa ambas; `$A1` fixa a coluna e `A$1` fixa a linha durante o preenchimento.",
    "trap": "A referência `$F$1` não se desloca ao copiar a fórmula, portanto II é verdadeira.",
    "examTip": "Provas pedem translação de fórmulas: marque separadamente o que está travado na letra e no número.",
    "newExample": "A fórmula de imposto fixa `$G$1` como taxa e calcula os valores de cada linha de itens.",
    "challenge": "Qual seria o erro provável se G1 fosse referenciada de forma relativa e a fórmula descesse cinco linhas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-002-03",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-002",
    "topic": "Referências relativas, absolutas e mistas",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. A2; 2. `$A$2`; 3. `$A2`; 4. `A$2`. A. Coluna fixa e linha relativa; B. Ambas fixas; C. Ambas relativas; D. Linha fixa e coluna relativa.",
    "options": [
      "1–B; 2–C; 3–A; 4–D.",
      "1–C; 2–B; 3–A; 4–D.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–D; 2–B; 3–C; 4–A."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A2 não tem cifrões, portanto não é absoluta; `$A$2` fixa ambas as dimensões.",
      "Correta: A2 é relativa, `$A$2` é absoluta e as formas mistas travam coluna ou linha.",
      "Incorreta: `$A$2` fixa ambas as dimensões, enquanto `$A2` fixa somente a coluna.",
      "Incorreta: A2 é relativa em ambas as dimensões; `A$2` fixa apenas a linha."
    ],
    "explanation": "O símbolo $ antes da letra fixa coluna e antes do número fixa linha, permitindo as quatro combinações.",
    "concept": "Sem $, coluna e linha podem ajustar-se; `$A$1` fixa ambas; `$A1` fixa a coluna e `A$1` fixa a linha durante o preenchimento.",
    "trap": "A2 não tem cifrões, portanto não é absoluta; `$A$2` fixa ambas as dimensões.",
    "examTip": "Provas pedem translação de fórmulas: marque separadamente o que está travado na letra e no número.",
    "newExample": "Em uma tabela cruzada, `$B4` fixa coluna B e `C$1` fixa linha 1 para multiplicações ao preencher.",
    "challenge": "Como a fórmula `=$B4*C$1` se transforma ao copiar uma linha abaixo e uma coluna à direita?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-002-04",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-002",
    "topic": "Referências relativas, absolutas e mistas",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "A fórmula `=$A2+B$1` é copiada de C2 para D3. A primeira referência vira ______ e a segunda vira ______.",
    "options": [
      "`$A3`; `C$1`.",
      "`B3`; `C2`.",
      "`$B3`; `B$2`.",
      "`$A2`; `B$1`."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A coluna da primeira fica A, a linha desce a 3; a segunda desloca a coluna para C e mantém linha 1.",
      "Incorreta: As travas de coluna e linha foram desconsideradas, produzindo referências incompatíveis.",
      "Incorreta: A coluna A está fixa na primeira e a linha 1 está fixa na segunda, não podendo mudar.",
      "Incorreta: As partes relativas deveriam se deslocar ao copiar uma linha e uma coluna, embora as travadas permaneçam."
    ],
    "explanation": "`$A2` passa a `$A3` e `B$1` passa a `C$1` porque cada fixação preserva apenas uma dimensão.",
    "concept": "Sem $, coluna e linha podem ajustar-se; `$A$1` fixa ambas; `$A1` fixa a coluna e `A$1` fixa a linha durante o preenchimento.",
    "trap": "As travas de coluna e linha foram desconsideradas, produzindo referências incompatíveis.",
    "examTip": "Provas pedem translação de fórmulas: marque separadamente o que está travado na letra e no número.",
    "newExample": "Uma planilha de rateio copia `=$A5+D$1` à direita e abaixo, usando coluna fixa de código e linha fixa de índice.",
    "challenge": "Quais componentes de `=$A2+B$1` são flexíveis ao preencher na diagonal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-003-01",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-003",
    "topic": "SOMA, MÉDIA, MÍNIMO, MÁXIMO e CONTAGEM",
    "type": "ce",
    "difficulty": "media",
    "stem": "CONT.NÚM contabiliza também textos não vazios, enquanto CONT.VALORES limita a contagem a números.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Texto não vazio pode contar em CONT.VALORES, mas não integra a contagem numérica de CONT.NÚM.",
      "Correta: CONT.NÚM conta números e CONT.VALORES conta células não vazias, inclusive textos; a afirmação inverte as funções."
    ],
    "explanation": "CONT.NÚM conta números e CONT.VALORES conta células não vazias, inclusive textos; a afirmação inverte as funções.",
    "concept": "Funções de agregação calculam soma, média e extremos; CONT.NÚM conta valores numéricos, enquanto CONT.VALORES conta células não vazias, inclusive textos.",
    "trap": "Texto não vazio pode contar em CONT.VALORES, mas não integra a contagem numérica de CONT.NÚM.",
    "examTip": "Bancas frequentemente usam texto e células vazias para confundir CONT.NÚM com CONT.VALORES e média com soma.",
    "newExample": "Uma lista com 4, 8 e \"pendente\" tem CONT.NÚM igual a 2 e CONT.VALORES igual a 3.",
    "challenge": "Qual das funções contaria também células preenchidas com nome de setor?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-003-02",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-003",
    "topic": "SOMA, MÉDIA, MÍNIMO, MÁXIMO e CONTAGEM",
    "type": "classica",
    "difficulty": "media",
    "stem": "Em A1:A5 há 10, 20, texto \"pendente\", 0 e célula vazia. Qual é o resultado de `=CONT.NÚM(A1:A5)`?",
    "options": [
      "2, porque zero não entra na contagem de valores numéricos.",
      "3, porque 10, 20 e 0 são números.",
      "4, porque qualquer célula preenchida é numérica.",
      "5, porque o intervalo tem cinco células."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Zero é número válido e deve ser incluído, além de 10 e 20.",
      "Correta: A função conta três valores numéricos; texto e célula vazia não são contados.",
      "Incorreta: A quarta entrada preenchida é texto; isso se aproxima de CONT.VALORES, não de CONT.NÚM.",
      "Incorreta: Comprimento do intervalo não determina contagem numérica; há uma célula vazia e outra textual."
    ],
    "explanation": "10, 20 e 0 formam três entradas numéricas, enquanto texto e célula vazia não entram em CONT.NÚM.",
    "concept": "Funções de agregação calculam soma, média e extremos; CONT.NÚM conta valores numéricos, enquanto CONT.VALORES conta células não vazias, inclusive textos.",
    "trap": "Zero é número válido e deve ser incluído, além de 10 e 20.",
    "examTip": "Bancas frequentemente usam texto e células vazias para confundir CONT.NÚM com CONT.VALORES e média com soma.",
    "newExample": "Um registro de estoque contém 7, 0 e \"sem informe\": CONT.NÚM retorna 2, não 3.",
    "challenge": "Como o resultado mudaria usando CONT.VALORES no mesmo intervalo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-003-03",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-003",
    "topic": "SOMA, MÉDIA, MÍNIMO, MÁXIMO e CONTAGEM",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Com A1=8, A2=12, A3 vazio e A4 com texto \"aguardando\", as afirmações são corretas, EXCETO:",
    "options": [
      "SOMA(A1:A4) pode retornar 20 para esses valores.",
      "MÉDIA(A1:A4) retorna 10 para esses dados.",
      "CONT.NÚM(A1:A4) retorna 4 porque há quatro posições no intervalo.",
      "CONT.VALORES(A1:A4) retorna 3 porque há duas entradas numéricas e uma textual."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A soma considera os números 8 e 12, ignorando o texto não numérico e vazio.",
      "Incorreta: A média dos dois valores numéricos é (8+12)/2=10.",
      "Correta: CONT.NÚM conta apenas os dois valores numéricos, não todas as posições.",
      "Incorreta: Três células têm conteúdo; a quarta está vazia e não entra na contagem de não vazios."
    ],
    "explanation": "CONT.NÚM retorna 2, e não 4; o intervalo contém duas entradas numéricas, um texto e uma célula vazia.",
    "concept": "Funções de agregação calculam soma, média e extremos; CONT.NÚM conta valores numéricos, enquanto CONT.VALORES conta células não vazias, inclusive textos.",
    "trap": "A soma considera os números 8 e 12, ignorando o texto não numérico e vazio.",
    "examTip": "Bancas frequentemente usam texto e células vazias para confundir CONT.NÚM com CONT.VALORES e média com soma.",
    "newExample": "Uma folha contém 5, 15, \"não informado\" e vazio; a contagem numérica é 2, embora existam três registros preenchidos.",
    "challenge": "Por que o tamanho de um intervalo não é, por si só, sua contagem numérica?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-003-04",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-003",
    "topic": "SOMA, MÉDIA, MÍNIMO, MÁXIMO e CONTAGEM",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Suponha B2:B4 com 4, 6 e 8. I. SOMA(B2:B4)=18. II. MÉDIA(B2:B4)=6. III. MÁXIMO(B2:B4)=8 e MÍNIMO(B2:B4)=4. Marque a correta.",
    "options": [
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III.",
      "Apenas I e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: III também é verdadeira: o menor valor é 4 e o maior é 8.",
      "Incorreta: I também é verdadeira: 4+6+8=18. O intervalo possui os três valores informados.",
      "Correta: Soma 18, média 18/3=6 e extremos 4 e 8 confirmam as três proposições.",
      "Incorreta: II também é verdadeira: a média dos três números é 6."
    ],
    "explanation": "Os cálculos independentes são: soma 4+6+8=18, média 18 dividido por 3=6, máximo 8 e mínimo 4. Todas as assertivas conferem com esses resultados.",
    "concept": "Funções de agregação calculam soma, média e extremos; CONT.NÚM conta valores numéricos, enquanto CONT.VALORES conta células não vazias, inclusive textos.",
    "trap": "III também é verdadeira: o menor valor é 4 e o maior é 8.",
    "examTip": "Bancas frequentemente usam texto e células vazias para confundir CONT.NÚM com CONT.VALORES e média com soma.",
    "newExample": "Em planilha de atendimento, 3, 5 e 10 registros geram soma 18, média 6 e máximo 10.",
    "challenge": "Se uma quarta célula tivesse valor 0, como a média se modificaria e por quê?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-004-01",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-004",
    "topic": "SE e condições lógicas; CONT.SE e SOMASE",
    "type": "ce",
    "difficulty": "media",
    "stem": "A função CONT.SE permite contar quantos registros atendem a um critério, enquanto SOMASE soma valores associados ao critério.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: CONT.SE devolve quantidade de correspondências; SOMASE devolve a soma de valores das linhas correspondentes.",
      "Incorreta: Contar registros não é o mesmo que somar quantidades armazenadas em outra coluna."
    ],
    "explanation": "CONT.SE devolve quantidade de correspondências; SOMASE devolve a soma de valores das linhas correspondentes.",
    "concept": "SE escolhe entre dois resultados conforme uma condição; CONT.SE conta quantos valores satisfazem critério; SOMASE soma valores relacionados a um critério.",
    "trap": "Contar registros não é o mesmo que somar quantidades armazenadas em outra coluna.",
    "examTip": "Provas podem fornecer tabela pequena e pedir dois cálculos: conte ocorrências separadamente e depois some quantidades das linhas selecionadas.",
    "newExample": "Uma relação contém setores A,B,A e gastos 10,20,30: CONT.SE(A)=2 e SOMASE(A)=40.",
    "challenge": "Como o resultado difere se o mesmo setor aparece várias vezes com quantidades distintas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-004-02",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-004",
    "topic": "SE e condições lógicas; CONT.SE e SOMASE",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe as funções: 1. SE; 2. CONT.SE; 3. SOMASE; 4. SOMA. A. Soma valores sem critério específico; B. Escolhe saída conforme teste lógico; C. Conta ocorrências por critério; D. Soma valores conforme critério.",
    "options": [
      "1–B; 2–C; 3–D; 4–A.",
      "1–D; 2–C; 3–B; 4–A.",
      "1–B; 2–D; 3–C; 4–A.",
      "1–A; 2–B; 3–D; 4–C."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: SE classifica, CONT.SE conta, SOMASE soma condicionalmente e SOMA agrega valores.",
      "Incorreta: SE não soma condicionalmente e SOMASE não é teste que escolhe duas saídas.",
      "Incorreta: CONT.SE devolve contagem, enquanto SOMASE devolve soma; a alternativa as inverte.",
      "Incorreta: SOMA não conta correspondências e SE não é apenas a soma simples de dados."
    ],
    "explanation": "As funções representam três operações distintas: condição com escolha, contagem e soma, sendo uma soma sem condição.",
    "concept": "SE escolhe entre dois resultados conforme uma condição; CONT.SE conta quantos valores satisfazem critério; SOMASE soma valores relacionados a um critério.",
    "trap": "SE não soma condicionalmente e SOMASE não é teste que escolhe duas saídas.",
    "examTip": "Provas podem fornecer tabela pequena e pedir dois cálculos: conte ocorrências separadamente e depois some quantidades das linhas selecionadas.",
    "newExample": "Em compras, SE marca \"urgente\", CONT.SE conta os urgentes, SOMASE totaliza seus valores e SOMA agrega todas as compras.",
    "challenge": "Em que caso CONT.SE e SOMASE podem coincidir numericamente, embora ainda tenham significados diferentes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-004-03",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-004",
    "topic": "SE e condições lógicas; CONT.SE e SOMASE",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Com A2:A4 = [\"Norte\",\"Sul\",\"Norte\"] e B2:B4 = [4,7,6]: I. CONT.SE(A2:A4;\"Norte\")=2. II. SOMASE(A2:A4;\"Norte\";B2:B4)=10. III. SE(60>=60;\"Sim\";\"Não\") retorna \"Não\". Qual sequência?",
    "options": [
      "V – V – V.",
      "V – V – F.",
      "V – F – F.",
      "F – V – F."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A terceira é falsa porque o operador >= inclui o caso de igualdade, retornando \"Sim\".",
      "Correta: Norte ocorre duas vezes, soma 4+6=10 e 60>=60 é verdadeiro.",
      "Incorreta: A segunda é verdadeira porque 4+6=10 para as duas linhas com critério Norte.",
      "Incorreta: A primeira também é verdadeira porque há exatamente duas ocorrências do setor Norte."
    ],
    "explanation": "CONT.SE conta dois, SOMASE soma dez e SE com igualdade satisfeita devolve \"Sim\".",
    "concept": "SE escolhe entre dois resultados conforme uma condição; CONT.SE conta quantos valores satisfazem critério; SOMASE soma valores relacionados a um critério.",
    "trap": "A terceira é falsa porque o operador >= inclui o caso de igualdade, retornando \"Sim\".",
    "examTip": "Provas podem fornecer tabela pequena e pedir dois cálculos: conte ocorrências separadamente e depois some quantidades das linhas selecionadas.",
    "newExample": "Para uma lista A,B,A e valores 9,2,1, CONT.SE(A)=2 e SOMASE(A)=10.",
    "challenge": "Como mudaria a condição lógica se o operador fosse > em vez de >=?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-004-04",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-004",
    "topic": "SE e condições lógicas; CONT.SE e SOMASE",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma tabela registra \"Arquivo\", \"Protocolo\", \"Arquivo\" em A2:A4 e valores 3, 5, 7 em B2:B4. Qual função calcula o total 10 para Arquivo?",
    "options": [
      "`=CONT.SE(A2:A4;\"Arquivo\")`.",
      "`=SOMA(A2:A4)`.",
      "`=SOMASE(A2:A4;\"Arquivo\";B2:B4)`.",
      "`=SE(A2=\"Arquivo\";3;7)`."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Essa função retorna 2 ocorrências, não a soma dos valores 3 e 7.",
      "Incorreta: O intervalo A2:A4 contém rótulos textuais, não os valores numéricos a totalizar.",
      "Correta: O critério seleciona as duas linhas de Arquivo e a soma em B retorna 3+7=10.",
      "Incorreta: Essa expressão avalia só uma célula e escolhe um resultado, não agrega as linhas do setor."
    ],
    "explanation": "SOMASE aplica o critério ao intervalo de setores e soma os valores correspondentes no outro intervalo.",
    "concept": "SE escolhe entre dois resultados conforme uma condição; CONT.SE conta quantos valores satisfazem critério; SOMASE soma valores relacionados a um critério.",
    "trap": "Essa função retorna 2 ocorrências, não a soma dos valores 3 e 7.",
    "examTip": "Provas podem fornecer tabela pequena e pedir dois cálculos: conte ocorrências separadamente e depois some quantidades das linhas selecionadas.",
    "newExample": "Um setor controla multas por unidade: a coluna A contém áreas e a coluna C contém multas a somar por área.",
    "challenge": "Que erro ocorreria se o intervalo da soma não correspondesse às mesmas linhas do intervalo do critério?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-005-01",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-005",
    "topic": "Erros de fórmula, diagnóstico e conferência",
    "type": "ce",
    "difficulty": "media",
    "stem": "Quando uma SOMA não inclui uma linha necessária, o Google Planilhas apresenta obrigatoriamente o erro `#REF!`.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O enunciado confunde erro de seleção lógica do intervalo com referência inválida detectável pelo aplicativo.",
      "Correta: Um intervalo sintaticamente válido, embora incompleto, pode devolver número normal; `#REF!` refere-se a erro de referência."
    ],
    "explanation": "Um intervalo sintaticamente válido, embora incompleto, pode devolver número normal; `#REF!` refere-se a erro de referência.",
    "concept": "Erros de fórmula podem decorrer de sintaxe, referências inexistentes, tipos incompatíveis, divisão por zero ou indisponibilidade de valores; conferir dados é parte do cálculo.",
    "trap": "O enunciado confunde erro de seleção lógica do intervalo com referência inválida detectável pelo aplicativo.",
    "examTip": "Questões podem distinguir erro detectado pelo aplicativo de resultado matematicamente válido, porém baseado em intervalo errado.",
    "newExample": "Uma SOMA de B2:B5 retorna 40, mas uma nova nota em B6 ficou fora do cálculo do relatório.",
    "challenge": "Qual conferência detecta erro silencioso quando a fórmula parece funcionar normalmente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-005-02",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-005",
    "topic": "Erros de fórmula, diagnóstico e conferência",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Uma fórmula pode gerar ______ ao dividir por zero; quando soma um intervalo incompleto, pode devolver ______ sem mensagem automática de erro.",
    "options": [
      "`#DIV/0!`; um número incorreto.",
      "`#REF!`; sempre mensagem de erro.",
      "formato moeda; apenas células vazias.",
      "`#NOME?`; o resultado exato em todos os casos."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Divisão por zero costuma gerar erro visível; intervalo incompleto pode produzir valor lógico incorreto.",
      "Incorreta: Referência inválida é outra situação, e somar intervalo válido porém incompleto pode não gerar alerta.",
      "Incorreta: Formato monetário não é o tipo de erro da divisão; omissões de intervalo não são só células vazias.",
      "Incorreta: Nome de função incorreto não caracteriza divisão por zero e não garante correção de intervalo incompleto."
    ],
    "explanation": "Divisão por zero tende a produzir `#DIV/0!`, enquanto seleção parcial de dados pode gerar resultado plausível mas errado.",
    "concept": "Erros de fórmula podem decorrer de sintaxe, referências inexistentes, tipos incompatíveis, divisão por zero ou indisponibilidade de valores; conferir dados é parte do cálculo.",
    "trap": "Referência inválida é outra situação, e somar intervalo válido porém incompleto pode não gerar alerta.",
    "examTip": "Questões podem distinguir erro detectado pelo aplicativo de resultado matematicamente válido, porém baseado em intervalo errado.",
    "newExample": "Um cálculo `=B2/0` falha visivelmente e outra fórmula `=SOMA(C2:C4)` ignora sem aviso o valor de C5.",
    "challenge": "Qual verificação separa erro de sintaxe ou referência de erro de seleção dos registros?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-005-03",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-005",
    "topic": "Erros de fórmula, diagnóstico e conferência",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "As medidas abaixo são adequadas para conferir uma planilha de controle, EXCETO:",
    "options": [
      "Conferir se os intervalos incluem todas as linhas relevantes.",
      "Verificar se valores aparentemente numéricos não estão armazenados como texto.",
      "Assumir que toda célula sem código de erro contém necessariamente cálculo correto.",
      "Comparar resultados simples com cálculo independente antes de publicar."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Intervalos incompletos podem retornar valores numéricos sem alerta explícito.",
      "Incorreta: Tipo de dado incorreto pode afetar soma, média e critérios de cálculo.",
      "Correta: Erros de lógica e seleção podem não produzir indicação de erro no aplicativo.",
      "Incorreta: Conferência por outra operação ajuda detectar erros de fórmulas e de dados."
    ],
    "explanation": "A ausência de erro visual não garante integridade lógica, pois fórmulas podem referenciar intervalo incompleto.",
    "concept": "Erros de fórmula podem decorrer de sintaxe, referências inexistentes, tipos incompatíveis, divisão por zero ou indisponibilidade de valores; conferir dados é parte do cálculo.",
    "trap": "Intervalos incompletos podem retornar valores numéricos sem alerta explícito.",
    "examTip": "Questões podem distinguir erro detectado pelo aplicativo de resultado matematicamente válido, porém baseado em intervalo errado.",
    "newExample": "O controle financeiro reconcilia soma automática com notas individuais e identifica uma linha esquecida no intervalo.",
    "challenge": "Em que circunstância um erro de referência seria evidente, mas um erro de intervalo ficaria oculto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-09-005-04",
    "moduleId": "INF-09",
    "subtopicId": "INF-09-005",
    "topic": "Erros de fórmula, diagnóstico e conferência",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. `#DIV/0!` pode indicar divisão por zero. II. `#REF!` pode indicar referência inválida. III. Uma SOMA que omite registros sempre apresenta um código de erro. Assinale a correta.",
    "options": [
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III.",
      "Apenas I e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Divisão por zero e referência inválida podem gerar erros visíveis; soma incompleta pode ser válida sintaticamente.",
      "Incorreta: III é falsa porque intervalo incompleto pode retornar número comum; I também é verdadeira.",
      "Incorreta: III é falsa: uma fórmula pode excluir linhas sem gerar qualquer indicação de erro.",
      "Incorreta: II também é verdadeira e III é falsa, pois referência inválida pode ser detectada, mas erro de omissão pode não ser."
    ],
    "explanation": "I e II são possíveis códigos de erro; III confunde validação sintática com correção lógica da fórmula.",
    "concept": "Erros de fórmula podem decorrer de sintaxe, referências inexistentes, tipos incompatíveis, divisão por zero ou indisponibilidade de valores; conferir dados é parte do cálculo.",
    "trap": "III é falsa porque intervalo incompleto pode retornar número comum; I também é verdadeira.",
    "examTip": "Questões podem distinguir erro detectado pelo aplicativo de resultado matematicamente válido, porém baseado em intervalo errado.",
    "newExample": "A planilha de despesas retorna 75 sem erro, mas o total esperado 105 revela que a última despesa não entrou no cálculo.",
    "challenge": "Como seria possível demonstrar independentemente que o resultado 75 omitiu uma linha necessária?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
