/** INFO-ESTUDO — INF-22 a INF-25, conteúdo pedagógico autoral para concursos administrativos. */
export const INF_23_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-23-001-01",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-001",
    "topic": "Operadores e referências absolutas/mistas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Ao copiar =$B2*C$1 da célula D2 para E3, a fórmula resultante é =$B2*D$3.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
      "Correta: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. Por isso o julgamento correto da proposição é ERRADO."
    ],
    "explanation": "ERRADO: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Armadilha conceitual: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Em D2, a fórmula =$B2*C$1, copiada para E3, torna-se =$B3*D$1: a coluna B e a linha 1 permanecem fixas.",
    "challenge": "Escreva como ficam $A4, C$3 e $D$5 quando uma fórmula é copiada uma coluna à direita e duas linhas abaixo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-001-02",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-001",
    "topic": "Operadores e referências absolutas/mistas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma taxa fica em F1 e os preços variam na coluna B. Qual fórmula copiada para baixo mantém F1 fixa?",
    "options": [
      "=B$2*$F1.",
      "=B2*$F$1.",
      "=$B$2*F1.",
      "=B2*F1."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Fixa o preço na linha 2 e deixa a linha de taxa variar.",
      "Correta: O endereço B2 acompanha a linha, enquanto F1 permanece fixo.",
      "Incorreta: O preço da linha 2 fica fixo e a taxa muda ao copiar.",
      "Incorreta: A referência F1 é relativa e desce quando a fórmula é copiada."
    ],
    "explanation": "Referência absoluta $F$1 é adequada para taxa única usada em várias linhas. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Armadilha conceitual: Fixa o preço na linha 2 e deixa a linha de taxa variar.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Uma planilha usa E1 para a taxa do imposto. A fórmula =B2*$E$1, copiada até a linha 30, continua usando a mesma taxa.",
    "challenge": "Se a alíquota está em G2, como escreveria em C5 uma multiplicação por B5 que permaneça vinculada a G2 após copiar a fórmula para C6?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-001-03",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-001",
    "topic": "Operadores e referências absolutas/mistas",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere uma fórmula copiada uma linha abaixo sem modificar colunas: I. A referência $A2 transforma-se em $A3. II. A referência B$2 passa a B$3. III. A referência $C$1 continua $C$1. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "V – F – F.",
      "V – F – V.",
      "F – F – V."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Item II deve ser F: O cifrão fixa a linha 2, que não muda ao copiar.",
      "Incorreta: Item III deve ser V: Ambas as dimensões da referência são absolutas.",
      "Correta: Fique atento ao local do cifrão e ao deslocamento da cópia.",
      "Incorreta: Item I deve ser V: A coluna está fixa, mas a linha é relativa."
    ],
    "explanation": "Sequência V – F – V. Fique atento ao local do cifrão e ao deslocamento da cópia. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Armadilha conceitual: Item II deve ser F: O cifrão fixa a linha 2, que não muda ao copiar.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Ao copiar uma fórmula duas linhas abaixo, $C3 transforma-se em $C5, D$1 continua D$1 e $E$2 permanece $E$2.",
    "challenge": "Explique, separadamente, o papel do cifrão antes da letra e antes do número numa referência como $F7 e noutra como F$7.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-001-04",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-001",
    "topic": "Operadores e referências absolutas/mistas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre referências do Excel, todas as afirmações estão corretas, EXCETO:",
    "options": [
      "O cifrão antes do número fixa a linha.",
      "A referência B2 é relativa ao copiar fórmulas.",
      "$B2 fixa simultaneamente a coluna B e a linha 2.",
      "O cifrão antes da letra fixa a coluna."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: B$2 mantém o número 2. O cifrão antes do número impede que essa linha mude na cópia.",
      "Incorreta: Linha e coluna acompanham o deslocamento. Sem cifrões, B2 acompanha os deslocamentos horizontal e vertical.",
      "Correta: Somente a coluna está fixa; a linha pode mudar. Por isso $B2 não se comporta como $B$2, que fixa as duas dimensões.",
      "Incorreta: $B2 fixa B, mas permite variar a linha. O cifrão antes da letra não impede a variação do número da linha."
    ],
    "explanation": "$B2 é referência mista e não absoluta integral. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Armadilha conceitual: B$2 mantém o número 2. O cifrão antes do número impede que essa linha mude na cópia.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Na referência $H4, a coluna H é fixa, mas a linha 4 muda se a fórmula for copiada verticalmente; em $H$4 ambas ficam fixas.",
    "challenge": "Uma fórmula em B2 menciona $D5. Ela é copiada para B8. Que endereço resultará e por que não seria $D$5?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-002-01",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-002",
    "topic": "SOMA, MÉDIA, CONT.SE e SOMASE",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: CONT.SE e SOMASE retornam necessariamente o mesmo resultado quando recebem critérios sobre uma categoria.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
      "Correta: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. Por isso o julgamento correto da proposição é ERRADO."
    ],
    "explanation": "ERRADO: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Armadilha conceitual: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Uma lista com categorias A, B, A e valores 10, 12, 7 retorna 2 em CONT.SE para A, mas 17 em SOMASE para A.",
    "challenge": "Num controle de almoxarifado, quando usar CONT.SE e quando usar SOMASE para responder, respectivamente, quantos pedidos existem e qual seu valor total?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-002-02",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-002",
    "topic": "SOMA, MÉDIA, CONT.SE e SOMASE",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: =CONT.SE(B2:B4;\"A\") retorna o número de linhas com A; =SOMASE(B2:B4;\"A\";C2:C4) retorna a ______ de valores da coluna C relacionados à categoria A.",
    "options": [
      "contagem.",
      "média.",
      "quantidade de abas.",
      "soma."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Contagem é o retorno de CONT.SE, não de SOMASE. SOMASE usa o intervalo C2:C4 para somar os valores de linhas que satisfazem o critério.",
      "Incorreta: MÉDIA é outra operação; SOMASE não divide pelo número de ocorrências.",
      "Incorreta: Nenhuma das duas funções calcula o número de abas da pasta.",
      "Correta: SOMASE agrega os valores do intervalo_soma cujas categorias cumprem o critério."
    ],
    "explanation": "SOMASE soma valores, enquanto CONT.SE contabiliza células com correspondência. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Armadilha conceitual: Contagem é o retorno de CONT.SE, não de SOMASE. SOMASE usa o intervalo C2:C4 para somar os valores de linhas que satisfazem o critério.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Com B2:B4 iguais a A, B, A e C2:C4 iguais a 10, 20, 30, SOMASE(B2:B4;\"A\";C2:C4) devolve 40.",
    "challenge": "Se o critério passar de A para B na tabela descrita, qual será o resultado de CONT.SE e de SOMASE? Mostre o cálculo.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-002-03",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-002",
    "topic": "SOMA, MÉDIA, CONT.SE e SOMASE",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Sobre funções do Excel em português: I. SOMA(B2:B4) pode totalizar os números do intervalo. II. CONT.SE(B2:B4;\"A\") retorna a soma de valores monetários associados a A. III. MÉDIA(B2:B4) calcula média aritmética dos números considerados. Quais assertivas estão corretas?",
    "options": [
      "Apenas I.",
      "Apenas I e III.",
      "I, II e III.",
      "Apenas III."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A assertiva III foi classificada incorretamente: A função de média é diferente de SOMA e CONT.SE.",
      "Correta: Identifique a natureza do resultado: soma, média ou contagem.",
      "Incorreta: A assertiva II foi classificada incorretamente: CONT.SE retorna quantidade de ocorrências, não soma monetária.",
      "Incorreta: A assertiva I foi classificada incorretamente: SOMA agrega os valores numéricos aplicáveis."
    ],
    "explanation": "Identifique a natureza do resultado: soma, média ou contagem. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Armadilha conceitual: A assertiva III foi classificada incorretamente: A função de média é diferente de SOMA e CONT.SE.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Uma planilha soma 15, 25 e 35 com SOMA, calcula 25 com MÉDIA e conta duas ocorrências da categoria \"Urgente\" com CONT.SE.",
    "challenge": "Explique por que CONT.SE(B2:B9;\"Aprovado\") não fornece a soma de valores da coluna D e qual função serviria para isso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-002-04",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-002",
    "topic": "SOMA, MÉDIA, CONT.SE e SOMASE",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe a função de planilha à operação de resultado: Coluna I: 1. SOMA; 2. MÉDIA; 3. CONT.SE; 4. SOMASE. Coluna II: A. Calcular média aritmética; B. Somar valores ligados a critério; C. Totalizar valores numéricos; D. Contar ocorrências de um critério. Selecione a associação correta.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–D; 3–A; 4–B."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: SOMA, MÉDIA, CONT.SE e SOMASE têm finalidades distintas e exigem argumentos apropriados.",
      "Incorreta: “SOMA” corresponde à definição “Totalizar valores numéricos”, não à letra A.",
      "Incorreta: “CONT.SE” corresponde à definição “Contar ocorrências de um critério”, não à letra B.",
      "Incorreta: “MÉDIA” corresponde à definição “Calcular média aritmética”, não à letra D."
    ],
    "explanation": "SOMA, MÉDIA, CONT.SE e SOMASE têm finalidades distintas e exigem argumentos apropriados. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Armadilha conceitual: “SOMA” corresponde à definição “Totalizar valores numéricos”, não à letra A.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Em um relatório, a equipe usa SOMA para despesas, MÉDIA para gasto médio, CONT.SE para contar protocolos vencidos e SOMASE para totalizar apenas seus valores.",
    "challenge": "Escolha entre SOMA, MÉDIA, CONT.SE e SOMASE para: obter valor médio de compras, contar compras de um setor e somar somente o custo dessas compras.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-003-01",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-003",
    "topic": "SE, E, OU e tratamento de condições",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Na fórmula =SE(E(B2>=70;C2=\"Sim\");\"Apto\";\"Revisar\"), com B2=70 e C2=\"Sim\", o resultado é \"Apto\".",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. Por isso a afirmação deve ser julgada CERTO.",
      "Incorreta: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. Portanto o julgamento ERRADO contraria o efeito descrito."
    ],
    "explanation": "CERTO: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Armadilha conceitual: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. Portanto o julgamento ERRADO contraria o efeito descrito.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Com nota 70 e frequência regular marcada como \"Sim\", =SE(E(B2>=70;C2=\"Sim\");\"Apto\";\"Revisar\") retorna Apto.",
    "challenge": "Para a mesma fórmula, qual seria a saída se a nota fosse 69 e a frequência \"Sim\"? E se a nota fosse 70 e a frequência \"Não\"?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-003-02",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-003",
    "topic": "SE, E, OU e tratamento de condições",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma unidade deseja emitir “Alerta” quando o prazo venceu OU a documentação está incompleta. Qual lógica representa esse critério?",
    "options": [
      "Usar E e exigir que os dois problemas ocorram.",
      "Usar OU entre as duas condições.",
      "Usar SOMA para transformar os textos em datas.",
      "Usar MÉDIA para decidir o estado de documentação."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: E excluiria situações em que apenas um risco existe.",
      "Correta: Basta que uma das condições seja verdadeira para haver alerta.",
      "Incorreta: SOMA não é função lógica para os critérios descritos.",
      "Incorreta: MÉDIA calcula números, não substitui a disjunção de condições."
    ],
    "explanation": "O conectivo OU atende ao aviso quando qualquer uma das condições é verdadeira. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Armadilha conceitual: E excluiria situações em que apenas um risco existe.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "O sistema deve mostrar \"Alerta\" tanto para prazo vencido quanto para documentação incompleta, mesmo que só uma dessas condições ocorra.",
    "challenge": "Construa uma tabela verdade com as quatro combinações possíveis de prazo vencido e documentação incompleta para justificar o uso de OU.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-003-03",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-003",
    "topic": "SE, E, OU e tratamento de condições",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Sobre operadores lógicos no Excel: I. E exige que todas as condições avaliadas sejam verdadeiras. II. OU retorna verdadeiro somente quando todas as condições são verdadeiras. III. SE escolhe um retorno conforme a condição ser verdadeira ou falsa. Assinale a sequência V/F correta.",
    "options": [
      "V – F – V.",
      "V – F – F.",
      "V – V – V.",
      "F – F – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: SE decide saída; E exige simultaneidade; OU aceita uma alternativa verdadeira.",
      "Incorreta: Item III deve ser V: A função seleciona um de dois resultados conforme seu teste.",
      "Incorreta: Item II deve ser F: OU é verdadeiro quando pelo menos uma condição é verdadeira.",
      "Incorreta: Item I deve ser V: É a lógica de conjunção. A função E devolve falso quando qualquer condição exigida não é satisfeita."
    ],
    "explanation": "Sequência V – F – V. SE decide saída; E exige simultaneidade; OU aceita uma alternativa verdadeira. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Armadilha conceitual: Item III deve ser V: A função seleciona um de dois resultados conforme seu teste.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Uma conferência exige que nome e matrícula estejam preenchidos: usa E; outra aciona alerta se qualquer um dos campos estiver em branco: usa OU.",
    "challenge": "Se E(V;F) é falso, OU(V;F) é verdadeiro e SE(V;\"A\";\"B\") retorna \"A\", explique por que esses resultados não são contraditórios.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-003-04",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-003",
    "topic": "SE, E, OU e tratamento de condições",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Para a fórmula =SE(B2>=5;\"Dentro\";\"Fora\"), todas as descrições estão corretas, EXCETO:",
    "options": [
      "Se B2 vale 5, retorna “Fora”, pois >= não inclui igualdade.",
      "Se B2 vale 4, retorna “Fora”.",
      "Se B2 vale 5, retorna “Dentro”.",
      "Se B2 vale 6, retorna “Dentro”."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O sinal >= inclui igualdade, e o resultado será “Dentro”.",
      "Incorreta: Quatro não alcança o limite definido. Nesse caso, SE escolhe o segundo texto, \"Fora\".",
      "Incorreta: O operador >= inclui o valor de fronteira 5. A igualdade torna a condição verdadeira e seleciona \"Dentro\".",
      "Incorreta: Seis atende à condição de ser pelo menos cinco. Como 6 é maior que 5, a saída continua sendo \"Dentro\"."
    ],
    "explanation": "O comparador >= inclui o valor de fronteira; > não incluiria. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Armadilha conceitual: Quatro não alcança o limite definido. Nesse caso, SE escolhe o segundo texto, \"Fora\".",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Quando B2 vale 5, =SE(B2>=5;\"Dentro\";\"Fora\") retorna Dentro: o sinal >= inclui a igualdade.",
    "challenge": "Teste mentalmente a mesma fórmula com B2 igual a 4, 5 e 6. Qual seria a mudança se o operador fosse > em lugar de >=?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-004-01",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-004",
    "topic": "Gráficos, formatação condicional e validação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: Uma regra de formatação condicional que destaca números negativos altera necessariamente o valor armazenado na célula.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O destaque muda a apresentação; o valor numérico não precisa mudar. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
      "Correta: O destaque muda a apresentação; o valor numérico não precisa mudar. Por isso o julgamento correto da proposição é ERRADO."
    ],
    "explanation": "ERRADO: O destaque muda a apresentação; o valor numérico não precisa mudar. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Armadilha conceitual: O destaque muda a apresentação; o valor numérico não precisa mudar. A generalização do enunciado não se sustenta, então não pode ser CERTO.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Um painel destaca em vermelho despesas negativas com formatação condicional; a soma posterior continua usando os valores numéricos originais.",
    "challenge": "Se uma célula com -12 fica vermelha pela regra de formatação, o resultado de =ABS(A1) é alterado pela cor? Justifique.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-004-02",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-004",
    "topic": "Gráficos, formatação condicional e validação",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe o recurso ao objetivo da análise: Coluna I: 1. Validação de dados; 2. Formatação condicional; 3. Gráfico de linhas; 4. Gráfico de colunas. Coluna II: A. Destacar células que satisfazem regra visual; B. Comparar grandezas entre categorias; C. Orientar ou restringir entradas conforme critérios; D. Mostrar evolução em períodos ordenados. Selecione a associação correta.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–B; 4–D."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Entrada, destaque e representação gráfica são problemas diferentes.",
      "Incorreta: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A.",
      "Incorreta: “Formatação condicional” corresponde à definição “Destacar células que satisfazem regra visual”, não à letra D.",
      "Incorreta: “Gráfico de linhas” corresponde à definição “Mostrar evolução em períodos ordenados”, não à letra B."
    ],
    "explanation": "Entrada, destaque e representação gráfica são problemas diferentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Armadilha conceitual: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Uma ficha usa validação de dados para limitar a Situação a Pendente ou Concluído e um gráfico de colunas para comparar volumes por setor.",
    "challenge": "Compare o papel de validar uma entrada, destacar automaticamente atrasos e representar os totais de cada unidade num gráfico.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-004-03",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-004",
    "topic": "Gráficos, formatação condicional e validação",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre gráficos e controle de dados, as ações são adequadas, EXCETO:",
    "options": [
      "Verificar se o gráfico usa o intervalo de dados correto.",
      "Usar regras de destaque para localizar valores abaixo do mínimo.",
      "Criar lista de status para diminuir variações de digitação.",
      "Tratar a validação de dados como substituta completa de controle de acesso."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Gráficos dependem de séries e referências coerentes.",
      "Incorreta: Formatação condicional apoia interpretação visual.",
      "Incorreta: Validação pode orientar entradas consistentes. Ela não substitui mecanismos de autenticação e autorização.",
      "Correta: Validação de entrada não determina quem pode abrir ou editar o arquivo."
    ],
    "explanation": "Validação restringe ou orienta entradas; autorização protege acesso e edição. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Armadilha conceitual: Gráficos dependem de séries e referências coerentes.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "A equipe permite escolher apenas setores cadastrados numa lista de validação, mas mantém a autorização de acesso controlada por sistema próprio.",
    "challenge": "Por que uma lista suspensa de validação não substitui controle de acesso nem garante, por si só, ausência de valores incorretos em dados importados?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-004-04",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-004",
    "topic": "Gráficos, formatação condicional e validação",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: o recurso ______ auxilia a padronizar a entrada de “Pendente” ou “Concluído”; ______ destaca visualmente células que cumprem regra.",
    "options": [
      "exportação PDF; congelar painéis.",
      "gráfico de colunas; classificação.",
      "classificação; validação de dados.",
      "validação de dados; formatação condicional."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Esses recursos não realizam as operações solicitadas.",
      "Incorreta: Gráfico representa números e classificação reorganiza registros.",
      "Incorreta: Ordenar registros não configura a lista de entradas.",
      "Correta: Validação orienta o que se insere; formatação condicional destaca o resultado."
    ],
    "explanation": "Entrada padronizada e destaque visual são objetivos independentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Armadilha conceitual: Esses recursos não realizam as operações solicitadas.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Um modelo usa validação para registrar status e formatação condicional para mostrar de amarelo apenas os registros com prazo próximo.",
    "challenge": "Para impedir digitação de status não previstos e destacar os vencidos, quais dois recursos diferentes utilizaria e em que ordem configuraria?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-005-01",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-005",
    "topic": "Mensagens de erro e auditoria básica de fórmulas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em Informática para concursos, julgue CERTO ou ERRADO: O código #REF! indica normalmente que uma fórmula contém referência inválida, e não que uma senha de usuário foi digitada incorretamente.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: #REF! sinaliza referência que deixou de apontar para células válidas. Por isso a afirmação deve ser julgada CERTO.",
      "Incorreta: #REF! sinaliza referência que deixou de apontar para células válidas. Portanto o julgamento ERRADO contraria o efeito descrito."
    ],
    "explanation": "CERTO: #REF! sinaliza referência que deixou de apontar para células válidas. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Armadilha conceitual: #REF! sinaliza referência que deixou de apontar para células válidas. Portanto o julgamento ERRADO contraria o efeito descrito.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Uma fórmula que apontava para a coluna excluída passou a mostrar #REF! porque a referência não aponta mais para uma célula válida.",
    "challenge": "Se uma fórmula começa a exibir #REF! depois que uma coluna foi apagada, qual hipótese você investiga antes de suspeitar de senha ou conexão?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-005-02",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-005",
    "topic": "Mensagens de erro e auditoria básica de fórmulas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Após excluir uma coluna, uma fórmula mostra #REF!. O que é mais adequado verificar primeiro?",
    "options": [
      "Se a fórmula perdeu uma célula ou intervalo de referência.",
      "Se a senha da conta Excel está errada.",
      "Se o tema visual da planilha foi alterado.",
      "Se o teclado usa layout brasileiro."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A exclusão pode invalidar endereços usados no cálculo.",
      "Incorreta: #REF! não é diagnóstico de autenticação de conta.",
      "Incorreta: Tema ou cor não resolve uma referência inválida. É necessário recompor ou corrigir o endereço da fórmula.",
      "Incorreta: A origem descrita foi exclusão de coluna, não digitação de senha."
    ],
    "explanation": "O código #REF! aponta para referência inválida no cálculo. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Armadilha conceitual: #REF! não é diagnóstico de autenticação de conta.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Após excluir a coluna D de uma tabela, um total mostra #REF!; a equipe confere os endereços da fórmula e restaura o intervalo adequado.",
    "challenge": "Descreva uma sequência de diagnóstico que preserve o histórico de alterações ao corrigir uma referência quebrada por exclusão de coluna.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-005-03",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-005",
    "topic": "Mensagens de erro e auditoria básica de fórmulas",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie códigos e mensagens da planilha: I. #DIV/0! pode ocorrer numa divisão por zero. II. ####### indica obrigatoriamente que a fórmula contém erro de sintaxe. III. #NOME? pode surgir de nome de função não reconhecido. Quais assertivas estão corretas?",
    "options": [
      "I, II e III.",
      "Apenas III.",
      "Apenas I e III.",
      "Apenas I."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A assertiva II foi classificada incorretamente: Largura insuficiente da coluna pode causar essa exibição.",
      "Incorreta: A assertiva I foi classificada incorretamente: O denominador nulo não gera quociente numérico válido.",
      "Correta: Mensagens de erro precisam de investigação específica e não são sinônimas.",
      "Incorreta: A assertiva III foi classificada incorretamente: A sintaxe ou identificação de função pode estar incorreta."
    ],
    "explanation": "Mensagens de erro precisam de investigação específica e não são sinônimas. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Armadilha conceitual: A assertiva II foi classificada incorretamente: Largura insuficiente da coluna pode causar essa exibição.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Em cálculos, =10/0 pode produzir #DIV/0!, um nome de função desconhecido pode gerar #NOME? e ####### pode indicar coluna estreita.",
    "challenge": "Qual erro esperaria de uma divisão por zero? E o que examinaria se apenas aparecem cerquilhas numa coluna de datas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-23-005-04",
    "moduleId": "INF-23",
    "subtopicId": "INF-23-005",
    "topic": "Mensagens de erro e auditoria básica de fórmulas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Quando uma planilha apresenta erros, todas as associações abaixo são corretas, EXCETO:",
    "options": [
      "#VALOR! — documento necessariamente protegido por senha desconhecida.",
      "#DIV/0! — divisão por divisor zero.",
      "#NOME? — nome de função ou referência nomeada não reconhecido.",
      "#REF! — endereço de célula ou intervalo inválido."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: #VALOR! indica incompatibilidade de tipo ou argumento, não senha.",
      "Incorreta: A expressão tenta realizar divisão não definida. O denominador zero impede a divisão numérica definida.",
      "Incorreta: Nomes não resolvidos podem produzir o erro. Verifique a grafia dos nomes e a disponibilidade da função.",
      "Incorreta: O código refere-se à referência incorreta. Revise se a célula ou intervalo referido ainda existe."
    ],
    "explanation": "#VALOR! está associado a valores ou argumentos inadequados em cálculos. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Armadilha conceitual: A expressão tenta realizar divisão não definida. O denominador zero impede a divisão numérica definida.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Um servidor encontra #VALOR! ao combinar textos e números incompatíveis; procura o tipo de dado usado, em vez de solicitar senha de arquivo.",
    "challenge": "Diferencie a primeira verificação para #REF!, #DIV/0! e #VALOR!, indicando uma causa provável para cada situação.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]
);
