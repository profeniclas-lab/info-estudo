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
      "Incorreta: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
      "Correta: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. O julgamento ERRADO é sustentado pela distinção explicitada. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "ERRADO: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Não confunda este recurso com: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Em um setor de compras que calcula valores, um problema do tema “Operadores e referências absolutas/mistas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “ERRADO: A referência mista $B2 ajusta a linha para 3 e C$1 ajusta a coluna para D, mantendo a linha 1; o correto seria =$B3*D$1” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de compras que calcula valores precise resolver “Operadores e referências absolutas/mistas” e escolher entre “ERRADO” e “CERTO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: Fixa o preço na linha 2 e deixa a linha de taxa variar. A consequência indicada não resolve a situação descrita.",
      "Correta: O endereço B2 acompanha a linha, enquanto F1 permanece fixo. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: O preço da linha 2 fica fixo e a taxa muda ao copiar. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A referência F1 é relativa e desce quando a fórmula é copiada. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Referência absoluta $F$1 é adequada para taxa única usada em várias linhas. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Não confunda este recurso com: Fixa o preço na linha 2 e deixa a linha de taxa variar. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Em uma biblioteca que analisa pedidos, um problema do tema “Operadores e referências absolutas/mistas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Referência absoluta $F$1 é adequada para taxa única usada em várias linhas” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma biblioteca que analisa pedidos precise resolver “Operadores e referências absolutas/mistas” e escolher entre “=B2*$F$1” e “=B$2*$F1”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: Item II deve ser F: O cifrão fixa a linha 2, que não muda ao copiar. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item III deve ser V: Ambas as dimensões da referência são absolutas. A consequência indicada não resolve a situação descrita.",
      "Correta: Fique atento ao local do cifrão e ao deslocamento da cópia. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Item I deve ser V: A coluna está fixa, mas a linha é relativa. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Sequência V – F – V. Fique atento ao local do cifrão e ao deslocamento da cópia. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Não confunda este recurso com: Item II deve ser F: O cifrão fixa a linha 2, que não muda ao copiar. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Em uma equipe financeira que confere fórmulas, um problema do tema “Operadores e referências absolutas/mistas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Sequência V – F – V. Fique atento ao local do cifrão e ao deslocamento da cópia” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma equipe financeira que confere fórmulas precise resolver “Operadores e referências absolutas/mistas” e escolher entre “V – F – V” e “V – V – V”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: B$2 mantém o número 2. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Linha e coluna acompanham o deslocamento. A consequência indicada não resolve a situação descrita.",
      "Correta: Somente a coluna está fixa; a linha pode mudar. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: $B2 fixa B, mas permite variar a linha. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "$B2 é referência mista e não absoluta integral. Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Referência relativa ajusta linha e coluna; absoluta ($A$1) fixa ambas; mista ($A1 ou A$1) fixa uma dimensão.",
    "trap": "Não confunda este recurso com: B$2 mantém o número 2. A consequência indicada não resolve a situação descrita.",
    "examTip": "Copiar para baixo: $B2 vira $B3; B$2 permanece B$2; $B$2 permanece $B$2.",
    "newExample": "Em uma unidade administrativa que valida uma planilha, um problema do tema “Operadores e referências absolutas/mistas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “$B2 é referência mista e não absoluta integral” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma unidade administrativa que valida uma planilha precise resolver “Operadores e referências absolutas/mistas” e escolher entre “$B2 fixa simultaneamente a coluna B e a linha 2” e “O cifrão antes do número fixa a linha”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
      "Correta: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. O julgamento ERRADO é sustentado pela distinção explicitada. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "ERRADO: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Não confunda este recurso com: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Em um setor de compras que calcula valores, um problema do tema “SOMA, MÉDIA, CONT.SE e SOMASE” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “ERRADO: CONT.SE conta ocorrências; SOMASE soma valores do intervalo correspondente” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de compras que calcula valores precise resolver “SOMA, MÉDIA, CONT.SE e SOMASE” e escolher entre “ERRADO” e “CERTO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: Contagem é o retorno de CONT.SE, não de SOMASE. A consequência indicada não resolve a situação descrita.",
      "Incorreta: MÉDIA é outra operação; SOMASE não divide pelo número de ocorrências. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Nenhuma das duas funções calcula o número de abas da pasta. A consequência indicada não resolve a situação descrita.",
      "Correta: SOMASE agrega os valores do intervalo_soma cujas categorias cumprem o critério. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "SOMASE soma valores, enquanto CONT.SE contabiliza células com correspondência. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Não confunda este recurso com: Contagem é o retorno de CONT.SE, não de SOMASE. A consequência indicada não resolve a situação descrita.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Em uma biblioteca que analisa pedidos, um problema do tema “SOMA, MÉDIA, CONT.SE e SOMASE” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “SOMASE soma valores, enquanto CONT.SE contabiliza células com correspondência” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma biblioteca que analisa pedidos precise resolver “SOMA, MÉDIA, CONT.SE e SOMASE” e escolher entre “soma” e “contagem”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: A assertiva III foi classificada incorretamente: A função de média é diferente de SOMA e CONT.SE. A consequência indicada não resolve a situação descrita.",
      "Correta: Identifique a natureza do resultado: soma, média ou contagem. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: A assertiva II foi classificada incorretamente: CONT.SE retorna quantidade de ocorrências, não soma monetária. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A assertiva I foi classificada incorretamente: SOMA agrega os valores numéricos aplicáveis. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Identifique a natureza do resultado: soma, média ou contagem. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Não confunda este recurso com: A assertiva III foi classificada incorretamente: A função de média é diferente de SOMA e CONT.SE. A consequência indicada não resolve a situação descrita.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Em uma equipe financeira que confere fórmulas, um problema do tema “SOMA, MÉDIA, CONT.SE e SOMASE” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Identifique a natureza do resultado: soma, média ou contagem” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma equipe financeira que confere fórmulas precise resolver “SOMA, MÉDIA, CONT.SE e SOMASE” e escolher entre “Apenas I e III” e “Apenas I”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: SOMA, MÉDIA, CONT.SE e SOMASE têm finalidades distintas e exigem argumentos apropriados. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: “SOMA” corresponde à definição “Totalizar valores numéricos”, não à letra A. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “CONT.SE” corresponde à definição “Contar ocorrências de um critério”, não à letra B. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “MÉDIA” corresponde à definição “Calcular média aritmética”, não à letra D. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "SOMA, MÉDIA, CONT.SE e SOMASE têm finalidades distintas e exigem argumentos apropriados. SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SOMA agrega valores; MÉDIA calcula a média; CONT.SE conta correspondências; SOMASE soma células associadas a um critério.",
    "trap": "Não confunda este recurso com: “SOMA” corresponde à definição “Totalizar valores numéricos”, não à letra A. A consequência indicada não resolve a situação descrita.",
    "examTip": "CONT.SE conta linhas que atendem ao critério; SOMASE soma valores correspondentes; use ponto e vírgula no exemplo pt-BR.",
    "newExample": "Em uma unidade administrativa que valida uma planilha, um problema do tema “SOMA, MÉDIA, CONT.SE e SOMASE” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “SOMA, MÉDIA, CONT.SE e SOMASE têm finalidades distintas e exigem argumentos apropriados” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma unidade administrativa que valida uma planilha precise resolver “SOMA, MÉDIA, CONT.SE e SOMASE” e escolher entre “1–C; 2–A; 3–D; 4–B” e “1–A; 2–C; 3–D; 4–B”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. A proposição é tecnicamente defensável nas condições dadas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "CERTO: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Não confunda este recurso com: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Em um setor de compras que calcula valores, um problema do tema “SE, E, OU e tratamento de condições” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “CERTO: Ambas as condições de E são verdadeiras, portanto SE retorna o primeiro resultado” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de compras que calcula valores precise resolver “SE, E, OU e tratamento de condições” e escolher entre “CERTO” e “ERRADO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: E excluiria situações em que apenas um risco existe. A consequência indicada não resolve a situação descrita.",
      "Correta: Basta que uma das condições seja verdadeira para haver alerta. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: SOMA não é função lógica para os critérios descritos. A consequência indicada não resolve a situação descrita.",
      "Incorreta: MÉDIA calcula números, não substitui a disjunção de condições. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "O conectivo OU atende ao aviso quando qualquer uma das condições é verdadeira. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Não confunda este recurso com: E excluiria situações em que apenas um risco existe. A consequência indicada não resolve a situação descrita.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Em uma biblioteca que analisa pedidos, um problema do tema “SE, E, OU e tratamento de condições” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “O conectivo OU atende ao aviso quando qualquer uma das condições é verdadeira” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma biblioteca que analisa pedidos precise resolver “SE, E, OU e tratamento de condições” e escolher entre “Usar OU entre as duas condições” e “Usar E e exigir que os dois problemas ocorram”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: SE decide saída; E exige simultaneidade; OU aceita uma alternativa verdadeira. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Item III deve ser V: A função seleciona um de dois resultados conforme seu teste. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item II deve ser F: OU é verdadeiro quando pelo menos uma condição é verdadeira. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Item I deve ser V: É a lógica de conjunção. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Sequência V – F – V. SE decide saída; E exige simultaneidade; OU aceita uma alternativa verdadeira. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Não confunda este recurso com: Item III deve ser V: A função seleciona um de dois resultados conforme seu teste. A consequência indicada não resolve a situação descrita.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Em uma equipe financeira que confere fórmulas, um problema do tema “SE, E, OU e tratamento de condições” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Sequência V – F – V. SE decide saída; E exige simultaneidade; OU aceita uma alternativa verdadeira” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma equipe financeira que confere fórmulas precise resolver “SE, E, OU e tratamento de condições” e escolher entre “V – F – V” e “V – F – F”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
    "stem": "Para a fórmula =SE(B2>=5;\"Dentro\";\"Fora\"), qual descrição está INCORRETA?",
    "options": [
      "Se B2 vale 5, retorna “Fora”, pois >= não inclui igualdade.",
      "Se B2 vale 4, retorna “Fora”.",
      "Se B2 vale 5, retorna “Dentro”.",
      "Se B2 vale 6, retorna “Dentro”."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O sinal >= inclui igualdade, e o resultado será “Dentro”. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: Quatro não alcança o limite definido. A consequência indicada não resolve a situação descrita.",
      "Incorreta: O operador >= inclui o valor de fronteira 5. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Seis atende à condição de ser pelo menos cinco. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "O comparador >= inclui o valor de fronteira; > não incluiria. SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "SE escolhe um resultado conforme condição; E exige todas as condições verdadeiras; OU exige pelo menos uma verdadeira.",
    "trap": "Não confunda este recurso com: Quatro não alcança o limite definido. A consequência indicada não resolve a situação descrita.",
    "examTip": "SE escolhe dois resultados; E = todas verdadeiras; OU = ao menos uma; confira valores iguais ao limite.",
    "newExample": "Em uma unidade administrativa que valida uma planilha, um problema do tema “SE, E, OU e tratamento de condições” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “O comparador >= inclui o valor de fronteira; > não incluiria” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma unidade administrativa que valida uma planilha precise resolver “SE, E, OU e tratamento de condições” e escolher entre “Se B2 vale 5, retorna “Fora”, pois >= não inclui igualdade” e “Se B2 vale 4, retorna “Fora””. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: O destaque muda a apresentação; o valor numérico não precisa mudar. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
      "Correta: O destaque muda a apresentação; o valor numérico não precisa mudar. O julgamento ERRADO é sustentado pela distinção explicitada. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "ERRADO: O destaque muda a apresentação; o valor numérico não precisa mudar. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Não confunda este recurso com: O destaque muda a apresentação; o valor numérico não precisa mudar. A proposição apresentada é generalização ou equivalência incorreta. A consequência indicada não resolve a situação descrita.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Em um setor de compras que calcula valores, um problema do tema “Gráficos, formatação condicional e validação” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “ERRADO: O destaque muda a apresentação; o valor numérico não precisa mudar” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de compras que calcula valores precise resolver “Gráficos, formatação condicional e validação” e escolher entre “ERRADO” e “CERTO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: Entrada, destaque e representação gráfica são problemas diferentes. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “Formatação condicional” corresponde à definição “Destacar células que satisfazem regra visual”, não à letra D. A consequência indicada não resolve a situação descrita.",
      "Incorreta: “Gráfico de linhas” corresponde à definição “Mostrar evolução em períodos ordenados”, não à letra B. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Entrada, destaque e representação gráfica são problemas diferentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Não confunda este recurso com: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A. A consequência indicada não resolve a situação descrita.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Em uma biblioteca que analisa pedidos, um problema do tema “Gráficos, formatação condicional e validação” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Entrada, destaque e representação gráfica são problemas diferentes” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma biblioteca que analisa pedidos precise resolver “Gráficos, formatação condicional e validação” e escolher entre “1–C; 2–A; 3–D; 4–B” e “1–A; 2–C; 3–D; 4–B”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: Gráficos dependem de séries e referências coerentes. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Formatação condicional apoia interpretação visual. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Validação pode orientar entradas consistentes. A consequência indicada não resolve a situação descrita.",
      "Correta: Validação de entrada não determina quem pode abrir ou editar o arquivo. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "Validação restringe ou orienta entradas; autorização protege acesso e edição. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Não confunda este recurso com: Gráficos dependem de séries e referências coerentes. A consequência indicada não resolve a situação descrita.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Em uma equipe financeira que confere fórmulas, um problema do tema “Gráficos, formatação condicional e validação” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Validação restringe ou orienta entradas; autorização protege acesso e edição” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma equipe financeira que confere fórmulas precise resolver “Gráficos, formatação condicional e validação” e escolher entre “Tratar a validação de dados como substituta completa de controle de acesso” e “Verificar se o gráfico usa o intervalo de dados correto”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: Esses recursos não realizam as operações solicitadas. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Gráfico representa números e classificação reorganiza registros. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Ordenar registros não configura a lista de entradas. A consequência indicada não resolve a situação descrita.",
      "Correta: Validação orienta o que se insere; formatação condicional destaca o resultado. Esta é a interpretação técnica exigida pelo comando."
    ],
    "explanation": "Entrada padronizada e destaque visual são objetivos independentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
    "trap": "Não confunda este recurso com: Esses recursos não realizam as operações solicitadas. A consequência indicada não resolve a situação descrita.",
    "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
    "newExample": "Em uma unidade administrativa que valida uma planilha, um problema do tema “Gráficos, formatação condicional e validação” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Entrada padronizada e destaque visual são objetivos independentes” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma unidade administrativa que valida uma planilha precise resolver “Gráficos, formatação condicional e validação” e escolher entre “validação de dados; formatação condicional” e “exportação PDF; congelar painéis”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: #REF! sinaliza referência que deixou de apontar para células válidas. A proposição é tecnicamente defensável nas condições dadas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: #REF! sinaliza referência que deixou de apontar para células válidas. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "CERTO: #REF! sinaliza referência que deixou de apontar para células válidas. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Não confunda este recurso com: #REF! sinaliza referência que deixou de apontar para células válidas. Negá-la confundiria as funções ou os limites dos recursos mencionados. A consequência indicada não resolve a situação descrita.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Em um setor de compras que calcula valores, um problema do tema “Mensagens de erro e auditoria básica de fórmulas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “CERTO: #REF! sinaliza referência que deixou de apontar para células válidas” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que um setor de compras que calcula valores precise resolver “Mensagens de erro e auditoria básica de fórmulas” e escolher entre “CERTO” e “ERRADO”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Correta: A exclusão pode invalidar endereços usados no cálculo. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: #REF! não é diagnóstico de autenticação de conta. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Tema ou cor não resolve uma referência inválida. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A origem descrita foi exclusão de coluna, não digitação de senha. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "O código #REF! aponta para referência inválida no cálculo. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Não confunda este recurso com: #REF! não é diagnóstico de autenticação de conta. A consequência indicada não resolve a situação descrita.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Em uma biblioteca que analisa pedidos, um problema do tema “Mensagens de erro e auditoria básica de fórmulas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “O código #REF! aponta para referência inválida no cálculo” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma biblioteca que analisa pedidos precise resolver “Mensagens de erro e auditoria básica de fórmulas” e escolher entre “Se a fórmula perdeu uma célula ou intervalo de referência” e “Se a senha da conta Excel está errada”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
      "Incorreta: A assertiva II foi classificada incorretamente: Largura insuficiente da coluna pode causar essa exibição. A consequência indicada não resolve a situação descrita.",
      "Incorreta: A assertiva I foi classificada incorretamente: O denominador nulo não gera quociente numérico válido. A consequência indicada não resolve a situação descrita.",
      "Correta: Mensagens de erro precisam de investigação específica e não são sinônimas. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: A assertiva III foi classificada incorretamente: A sintaxe ou identificação de função pode estar incorreta. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "Mensagens de erro precisam de investigação específica e não são sinônimas. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Não confunda este recurso com: A assertiva II foi classificada incorretamente: Largura insuficiente da coluna pode causar essa exibição. A consequência indicada não resolve a situação descrita.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Em uma equipe financeira que confere fórmulas, um problema do tema “Mensagens de erro e auditoria básica de fórmulas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “Mensagens de erro precisam de investigação específica e não são sinônimas” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma equipe financeira que confere fórmulas precise resolver “Mensagens de erro e auditoria básica de fórmulas” e escolher entre “Apenas I e III” e “I, II e III”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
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
    "stem": "Quando uma planilha apresenta erros, qual associação é INCORRETA?",
    "options": [
      "#VALOR! — documento necessariamente protegido por senha desconhecida.",
      "#DIV/0! — divisão por divisor zero.",
      "#NOME? — nome de função ou referência nomeada não reconhecido.",
      "#REF! — endereço de célula ou intervalo inválido."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: #VALOR! indica incompatibilidade de tipo ou argumento, não senha. Esta é a interpretação técnica exigida pelo comando.",
      "Incorreta: A expressão tenta realizar divisão não definida. A consequência indicada não resolve a situação descrita.",
      "Incorreta: Nomes não resolvidos podem produzir o erro. A consequência indicada não resolve a situação descrita.",
      "Incorreta: O código refere-se à referência incorreta. A consequência indicada não resolve a situação descrita."
    ],
    "explanation": "#VALOR! está associado a valores ou argumentos inadequados em cálculos. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo. A correção depende do efeito descrito, não da posição da alternativa.",
    "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
    "trap": "Não confunda este recurso com: A expressão tenta realizar divisão não definida. A consequência indicada não resolve a situação descrita.",
    "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
    "newExample": "Em uma unidade administrativa que valida uma planilha, um problema do tema “Mensagens de erro e auditoria básica de fórmulas” exige decisão justificada. A equipe testa um registro pequeno, aplica o princípio “#VALOR! está associado a valores ou argumentos inadequados em cálculos” e confere o resultado antes de repetir a operação no conjunto todo.",
    "challenge": "Imagine que uma unidade administrativa que valida uma planilha precise resolver “Mensagens de erro e auditoria básica de fórmulas” e escolher entre “#VALOR! — documento necessariamente protegido por senha desconhecida” e “#DIV/0! — divisão por divisor zero”. Explique o motivo técnico da escolha e descreva um teste ou observação que permitiria detectar o erro na segunda hipótese.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
