/** INFO-ESTUDO — lote INF-10 a INF-13: conteúdo autoral completo. */
export const INF_10_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-10-001-01",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-001",
    "topic": "Classificação e filtros de dados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Aplicar um filtro para mostrar somente linhas com situação “Pendente” não exclui as demais linhas da planilha.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O filtro restringe quais registros aparecem, sem apagar os dados que não atendem ao critério. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
      "Incorreta: O filtro restringe quais registros aparecem, sem apagar os dados que não atendem ao critério. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa."
    ],
    "explanation": "CERTO: O filtro restringe quais registros aparecem, sem apagar os dados que não atendem ao critério.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Atenção à distinção entre os recursos: O filtro restringe quais registros aparecem, sem apagar os dados que não atendem ao critério. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa.",
    "examTip": "Questões de concurso costumam perguntar se filtros apagam linhas e qual a consequência de ordenar apenas parte de um conjunto tabular; compare antes e depois de uma tabela pequena.",
    "newExample": "Uma planilha de protocolo apresenta apenas pedidos pendentes; ao remover o filtro, os concluídos voltam a aparecer sem recadastro.",
    "challenge": "Explique por que uma linha não visível após o filtro ainda deve ser considerada no controle geral.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-001-02",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-001",
    "topic": "Classificação e filtros de dados",
    "type": "classica",
    "difficulty": "media",
    "stem": "Uma tabela apresenta matrícula, nome e setor de cada servidor. Qual procedimento preserva a integridade dos registros ao ordenar alfabeticamente por nome?",
    "options": [
      "Filtrar somente o setor e considerar a tabela ordenada.",
      "Apagar as matrículas e reinseri-las depois da classificação.",
      "Selecionar toda a tabela e classificar pela coluna Nome.",
      "Selecionar apenas Nome e ordenar sem expandir a seleção."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Filtro altera a visibilidade, não a ordem alfabética de todos os registros. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Excluir identificadores cria risco de transcrição e não é requisito para a ordenação correta. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: A classificação conjunta preserva a correspondência entre nome, matrícula e setor em cada linha. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: A coluna isolada pode se deslocar sem as matrículas e os setores, trocando associações entre pessoas. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A ordenação deve abranger as colunas que integram o mesmo registro.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Atenção à distinção entre os recursos: A coluna isolada pode se deslocar sem as matrículas e os setores, trocando associações entre pessoas. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Questões de concurso costumam perguntar se filtros apagam linhas e qual a consequência de ordenar apenas parte de um conjunto tabular; compare antes e depois de uma tabela pequena.",
    "newExample": "Na lista do almoxarifado, o nome do material é classificado junto do código e do estoque para não trocar identificações.",
    "challenge": "Como você detectaria que um código de servidor foi associado ao nome errado após uma ordenação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-001-03",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-001",
    "topic": "Classificação e filtros de dados",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue: I. Filtrar é equivalente a excluir permanentemente linhas. II. Classificar pode alterar a ordem dos registros. III. Visualização de filtro pode permitir análise individual sem impor a mesma visão aos colegas. Assinale a sequência.",
    "options": [
      "V – V – F.",
      "F – F – V.",
      "V – F – V.",
      "F – V – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: I confunde ocultação por critério com exclusão, e III ignora o propósito de visualizações individuais. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: II é verdadeira, porque a classificação altera a sequência de linhas pelos valores da coluna selecionada. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: I e II foram invertidas: a filtragem não exclui, e a classificação reorganiza os registros. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: I é falsa, pois filtrar preserva linhas; II e III descrevem efeitos possíveis de ordenação e visualização de filtro. A interpretação atende exatamente ao comando e ao contexto apresentado."
    ],
    "explanation": "A sequência correta é F–V–V; ocultar por critério não equivale a apagar dados.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Atenção à distinção entre os recursos: I confunde ocultação por critério com exclusão, e III ignora o propósito de visualizações individuais. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Questões de concurso costumam perguntar se filtros apagam linhas e qual a consequência de ordenar apenas parte de um conjunto tabular; compare antes e depois de uma tabela pequena.",
    "newExample": "Um analista usa visualização de filtro para ver só processos atrasados sem obrigar os demais a trabalhar na mesma exibição.",
    "challenge": "Qual consequência surgiria se a equipe excluísse linhas em vez de aplicar filtro?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-001-04",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-001",
    "topic": "Classificação e filtros de dados",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São orientações corretas para organizar dados no Google Planilhas, EXCETO:",
    "options": [
      "Verificar se o intervalo selecionado inclui todas as colunas do registro.",
      "Identificar se há linha de cabeçalho para não misturá-la com os dados.",
      "Conferir a quantidade de linhas após aplicar critérios de filtro.",
      "Tratar registros ocultados pelo filtro como permanentemente eliminados."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Selecionar as colunas relacionadas preserva a integridade das linhas durante uma classificação. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: O cabeçalho descreve campos e não deve ser classificado como um registro comum. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Conferir o resultado ajuda a perceber critérios excessivamente restritivos ou incorretos. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: Registros filtrados continuam armazenados e retornam à visualização ao remover ou alterar o filtro. A interpretação atende exatamente ao comando e ao contexto apresentado."
    ],
    "explanation": "A exceção é confundir filtragem e exclusão; filtros preservam os dados não mostrados.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Atenção à distinção entre os recursos: Selecionar as colunas relacionadas preserva a integridade das linhas durante uma classificação. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Questões de concurso costumam perguntar se filtros apagam linhas e qual a consequência de ordenar apenas parte de um conjunto tabular; compare antes e depois de uma tabela pequena.",
    "newExample": "Um setor filtra 12 chamados em aberto num universo de 140 e mantém os outros 128 disponíveis para consultas futuras.",
    "challenge": "Como seria possível recuperar visualmente os registros ocultos sem recriá-los?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-002-01",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-002",
    "topic": "Validação de dados e formatação condicional",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Uma regra de formatação condicional que pinta células de vermelho altera automaticamente os valores numéricos armazenados nelas.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A formatação condicional altera a apresentação segundo uma regra; não substitui por si só o conteúdo da célula. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
      "Correta: A formatação condicional altera a apresentação segundo uma regra; não substitui por si só o conteúdo da célula. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa."
    ],
    "explanation": "ERRADO: A formatação condicional altera a apresentação segundo uma regra; não substitui por si só o conteúdo da célula.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Atenção à distinção entre os recursos: A formatação condicional altera a apresentação segundo uma regra; não substitui por si só o conteúdo da célula. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
    "examTip": "Em provas, compare o objetivo do recurso com o efeito real: limitar valores permitidos é diferente de destacar visualmente uma condição.",
    "newExample": "Uma quantidade abaixo do mínimo fica vermelha, mas permanece o número 4 para cálculos e relatórios.",
    "challenge": "Qual recurso seria necessário para restringir a entrada de estados a uma lista aprovada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-002-02",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-002",
    "topic": "Validação de dados e formatação condicional",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: para restringir valores de “Situação” usa-se ______; para destacar visualmente prazos vencidos usa-se ______.",
    "options": [
      "impressão; filtro de linhas.",
      "classificação alfabética; mesclagem de células.",
      "formatação condicional; proteção por senha.",
      "validação de dados; formatação condicional."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Configurar impressão e ocultar registros não padroniza digitação nem modifica cor automaticamente. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Ordenar e mesclar não implementam lista de valores admitidos nem sinalização condicional de prazo. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Colorir a célula não define necessariamente uma entrada permitida, e senha não descreve destaque por prazo. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: Validação orienta ou restringe entradas, enquanto regra condicional destaca valores conforme condição. A interpretação atende exatamente ao comando e ao contexto apresentado."
    ],
    "explanation": "A dupla correta associa padronização de entrada à validação e destaque visual à formatação condicional.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Atenção à distinção entre os recursos: Configurar impressão e ocultar registros não padroniza digitação nem modifica cor automaticamente. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em provas, compare o objetivo do recurso com o efeito real: limitar valores permitidos é diferente de destacar visualmente uma condição.",
    "newExample": "O setor limita a coluna Status a três escolhas e colore em laranja os processos cujo prazo chega amanhã.",
    "challenge": "Qual risco permanece se a validação emitir apenas aviso em vez de rejeitar entradas inválidas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-002-03",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-002",
    "topic": "Validação de dados e formatação condicional",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Uma lista de validação pode padronizar estados de um protocolo. II. Uma regra condicional pode destacar números abaixo de um limite. III. Uma célula colorida prova que seus dados foram corrigidos. Assinale a alternativa correta.",
    "options": [
      "Apenas I e III.",
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: III está incorreta porque a mudança de aparência não comprova correção do conteúdo da célula. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: I descreve padronização de entrada; II descreve indicação visual; III atribui edição automática inexistente à cor. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: I também é verdadeira, enquanto III confunde sinalização visual com correção dos valores. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: III não é verdadeira: a formatação condicional pode deixar um valor incorreto destacado sem alterá-lo. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "As afirmações I e II são corretas; cor não substitui revisão de dados.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Atenção à distinção entre os recursos: I também é verdadeira, enquanto III confunde sinalização visual com correção dos valores. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em provas, compare o objetivo do recurso com o efeito real: limitar valores permitidos é diferente de destacar visualmente uma condição.",
    "newExample": "Em um relatório, valores fora do limite aparecem em vermelho e são corrigidos somente após conferência manual.",
    "challenge": "Por que confiar apenas na cor não é suficiente para validar um número recém-importado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-002-04",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-002",
    "topic": "Validação de dados e formatação condicional",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Validação; 2. Formatação condicional; 3. Filtro; 4. Classificação. A. Restringe registros visíveis; B. Define condições de entrada; C. Altera ordem dos registros; D. Destaca por regra visual.",
    "options": [
      "1–C; 2–D; 3–A; 4–B.",
      "1–B; 2–A; 3–D; 4–C.",
      "1–B; 2–D; 3–A; 4–C.",
      "1–D; 2–B; 3–A; 4–C."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Confunde classificação com validação: ordenar linhas não define valores permitidos de digitação. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Filtro não muda cor por regra, e formatação condicional não restringe registros visíveis. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: A validação atua na entrada; o destaque é visual; filtro limita exibição e classificação altera ordem. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: Troca as funções de validação e formatação: colorir não equivale a controlar entrada. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "Cada recurso cumpre função diferente no ciclo de dados: entrada, sinalização, exibição e ordenação.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Atenção à distinção entre os recursos: Troca as funções de validação e formatação: colorir não equivale a controlar entrada. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em provas, compare o objetivo do recurso com o efeito real: limitar valores permitidos é diferente de destacar visualmente uma condição.",
    "newExample": "Um cadastro aplica lista de setores, destaca atrasos, filtra vencidos e ordena por número de processo.",
    "challenge": "Qual desses recursos deve ser verificado primeiro quando há estados digitados de formas inconsistentes?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-003-01",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-003",
    "topic": "Gráficos: seleção do tipo e leitura",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Um gráfico de setores é sempre mais adequado do que linhas para apresentar a evolução mensal de atendimentos ao longo de dois anos.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um gráfico de linhas comunica com mais clareza a evolução temporal; setores representam partes de um total definido. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
      "Correta: Um gráfico de linhas comunica com mais clareza a evolução temporal; setores representam partes de um total definido. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa."
    ],
    "explanation": "ERRADO: Um gráfico de linhas comunica com mais clareza a evolução temporal; setores representam partes de um total definido.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Atenção à distinção entre os recursos: Um gráfico de linhas comunica com mais clareza a evolução temporal; setores representam partes de um total definido. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
    "examTip": "Bancas pedem o gráfico mais adequado para determinada finalidade; primeiro identifique se a informação é evolução, comparação ou composição.",
    "newExample": "Para explicar a tendência de 24 meses, a chefia usa linha em vez de 24 fatias de setores.",
    "challenge": "Qual tipo de gráfico escolheria para comparar o total de atendimentos de três setores no mesmo período?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-003-02",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-003",
    "topic": "Gráficos: seleção do tipo e leitura",
    "type": "classica",
    "difficulty": "media",
    "stem": "A chefia quer comparar a quantidade de requerimentos de quatro unidades administrativas no mesmo mês. Qual gráfico é geralmente mais apropriado?",
    "options": [
      "Gráfico de colunas, com uma coluna por unidade.",
      "Gráfico de setores com cada quantidade exibida como série temporal.",
      "Nenhum gráfico; os dados de setores só podem aparecer como texto.",
      "Gráfico de linhas, com meses inexistentes no eixo horizontal."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Colunas favorecem comparação direta de quantidades entre categorias no mesmo período. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: Setores mostram participação em um total, não são séries temporais por si só. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Quantidades categóricas podem ser representadas em colunas ou barras com rótulos adequados. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Linhas normalmente favorecem sequência ordenada, e o enunciado compara categorias em único mês. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A comparação entre unidades no mesmo período é bem representada por barras ou colunas.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Atenção à distinção entre os recursos: Setores mostram participação em um total, não são séries temporais por si só. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Bancas pedem o gráfico mais adequado para determinada finalidade; primeiro identifique se a informação é evolução, comparação ou composição.",
    "newExample": "Uma tabela traz 30, 45, 20 e 60 solicitações de quatro guichês; cada guichê recebe uma coluna.",
    "challenge": "Quando seria mais esclarecedor usar uma linha em vez de colunas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-003-03",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-003",
    "topic": "Gráficos: seleção do tipo e leitura",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São medidas adequadas para evitar interpretação enganosa de um gráfico, EXCETO:",
    "options": [
      "Truncar silenciosamente o eixo para exagerar diferença pequena entre unidades.",
      "Identificar a unidade de medida de cada eixo.",
      "Comparar rótulos e valores absolutos antes de concluir.",
      "Conferir se a seleção inclui os registros e cabeçalhos corretos."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Escala truncada sem contextualização pode distorcer a percepção de diferenças numéricas. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: A unidade evita comparar números que representam medidas incompatíveis ou desconhecidas. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Valores e rótulos ajudam a perceber distorções criadas apenas pela aparência do gráfico. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: A faixa e os cabeçalhos determinam categorias, séries e medidas representadas. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A exceção é manipular a escala sem contextualização, produzindo impressão exagerada das diferenças.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Atenção à distinção entre os recursos: A unidade evita comparar números que representam medidas incompatíveis ou desconhecidas. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Bancas pedem o gráfico mais adequado para determinada finalidade; primeiro identifique se a informação é evolução, comparação ou composição.",
    "newExample": "Dois postos atendem 98 e 102 pessoas; uma escala começando em 95 faz a diferença parecer enorme.",
    "challenge": "Como apresentar esses dados de forma que o leitor perceba a diferença real?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-003-04",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-003",
    "topic": "Gráficos: seleção do tipo e leitura",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Linha; 2. Colunas; 3. Setores; 4. Legenda. A. Partes do mesmo total; B. Identificação de séries; C. Evolução temporal; D. Comparação por categorias.",
    "options": [
      "1–C; 2–B; 3–D; 4–A.",
      "1–D; 2–A; 3–C; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Legenda não compara quantidades e não equivale à representação de partes do total. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Troca as funções centrais: setor não é gráfico de evolução temporal por natureza. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Gráfico de linhas não é a representação principal de fatias de um total único. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: Linhas expressam tendência, colunas comparam grupos, setores mostram composição e legenda identifica séries. A interpretação atende exatamente ao comando e ao contexto apresentado."
    ],
    "explanation": "Tipo e elemento do gráfico devem ser escolhidos pela relação que se deseja comunicar.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Atenção à distinção entre os recursos: Legenda não compara quantidades e não equivale à representação de partes do total. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Bancas pedem o gráfico mais adequado para determinada finalidade; primeiro identifique se a informação é evolução, comparação ou composição.",
    "newExample": "Um relatório usa linha para meses, colunas para unidades, setores para percentual do orçamento e legenda para séries.",
    "challenge": "Qual informação indispensável deve acompanhar um gráfico de setores em relatório de despesas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-004-01",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-004",
    "topic": "Importação e obtenção de dados externos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Ao importar um CSV para o Google Planilhas, é necessário conferir os delimitadores e o reconhecimento dos tipos de dados para evitar interpretação incorreta.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: CSV é texto delimitado; a importação pode separar campos ou converter valores incorretamente se não houver conferência. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
      "Incorreta: CSV é texto delimitado; a importação pode separar campos ou converter valores incorretamente se não houver conferência. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa."
    ],
    "explanation": "CERTO: CSV é texto delimitado; a importação pode separar campos ou converter valores incorretamente se não houver conferência.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Atenção à distinção entre os recursos: CSV é texto delimitado; a importação pode separar campos ou converter valores incorretamente se não houver conferência. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa.",
    "examTip": "Provas podem combinar delimitadores, CSV, tipos de dados e localidade; lembre que uma importação bem-sucedida visualmente pode ter mudado o significado dos valores.",
    "newExample": "Uma tabela de estoque exportada em CSV mantém campos de texto, mas não leva um gráfico incorporado como objeto editável.",
    "challenge": "Qual formato seria mais indicado para preservar visualização paginada de relatório final?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-004-02",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-004",
    "topic": "Importação e obtenção de dados externos",
    "type": "vf",
    "difficulty": "media",
    "stem": "Julgue: I. Um CSV pode necessitar de separador corretamente configurado. II. Protocolos com zeros iniciais podem exigir tratamento como texto. III. Importar um arquivo comprova automaticamente que os dados são atuais. Assinale a sequência.",
    "options": [
      "V – F – V.",
      "V – V – F.",
      "F – V – V.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O identificador com zeros iniciais pode perder representação se convertido para número, e III é falsa. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: A e B são verdadeiras; a simples importação não verifica data, integridade ou atualização dos registros. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: Separadores são essenciais para reconhecer campos de CSV, e a importação não prova atualidade. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: A III é falsa: a fonte e o momento da extração precisam ser verificados separadamente. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "CSV exige interpretação de delimitadores e tipos; atualidade depende da procedência e da data da extração.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Atenção à distinção entre os recursos: Separadores são essenciais para reconhecer campos de CSV, e a importação não prova atualidade. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Provas podem combinar delimitadores, CSV, tipos de dados e localidade; lembre que uma importação bem-sucedida visualmente pode ter mudado o significado dos valores.",
    "newExample": "O arquivo de inscrições traz protocolo 000091 e uma coluna de data de extração que deve ser conferida.",
    "challenge": "Como você verificaria se uma base importada corresponde à última versão publicada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-004-03",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-004",
    "topic": "Importação e obtenção de dados externos",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise: I. Uma data em texto pode ser interpretada de maneira diferente conforme a localidade. II. A codificação pode afetar acentos na importação. III. Um CSV armazena nativamente todos os gráficos editáveis de várias abas. Qual alternativa é correta?",
    "options": [
      "I, II e III.",
      "Apenas I e III.",
      "Apenas I e II.",
      "Apenas II e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O terceiro item é falso: CSV representa texto delimitado, não planilhas completas com gráficos. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: A codificação também importa; III confunde conteúdo tabular simples com pacote completo de planilha. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: Interpretação de datas e codificação são cuidados reais; CSV não representa gráficos e múltiplas abas como objetos. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: A III atribui ao formato CSV uma estrutura de apresentação que ele não preserva. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A importação exige conferir formatos de data e codificação; CSV não conserva gráficos e abas.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Atenção à distinção entre os recursos: A III atribui ao formato CSV uma estrutura de apresentação que ele não preserva. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Provas podem combinar delimitadores, CSV, tipos de dados e localidade; lembre que uma importação bem-sucedida visualmente pode ter mudado o significado dos valores.",
    "newExample": "Um arquivo antigo usa ponto e vírgula como delimitador e contém nomes com acentos; a prévia revela ambas as necessidades.",
    "challenge": "Quais evidências indicam que uma data foi interpretada como texto, e não como valor de data?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-004-04",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-004",
    "topic": "Importação e obtenção de dados externos",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Preencha: ao importar `000417;2026-04-03;Arquivo`, o ponto e vírgula é o ______ e o protocolo deve ser preservado preferencialmente como ______.",
    "options": [
      "código de erro; data.",
      "delimitador; texto identificador.",
      "separador decimal; número de valor 417.",
      "marcador de fórmula; porcentagem."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O sinal separador não identifica erro; o campo inicial corresponde a protocolo, não a uma data. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: O ponto e vírgula separa campos e os zeros iniciais integram o identificador textual do protocolo. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: O símbolo delimita campos, não casas decimais, e converter a número pode eliminar zeros de identificação. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: O arquivo CSV contém campos de texto e não fórmulas exigidas por esse símbolo neste contexto. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A separação de campos e a preservação de zeros são decisões distintas e necessárias na importação.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Atenção à distinção entre os recursos: O símbolo delimita campos, não casas decimais, e converter a número pode eliminar zeros de identificação. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Provas podem combinar delimitadores, CSV, tipos de dados e localidade; lembre que uma importação bem-sucedida visualmente pode ter mudado o significado dos valores.",
    "newExample": "Os registros com identificadores 000417 e 000418 são importados sem perda dos prefixos numéricos.",
    "challenge": "O que aconteceria se o sistema convertesse os identificadores em 417 e 418 e depois comparasse com os documentos oficiais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-005-01",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-005",
    "topic": "Layout, impressão, exportação e revisão dos resultados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: A exportação de uma planilha para PDF torna automaticamente os valores conferidos, a paginação correta e os dados livres de informações sensíveis.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Exportar cria uma saída; não realiza por si só revisão do conteúdo, da formatação ou da confidencialidade. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
      "Correta: Exportar cria uma saída; não realiza por si só revisão do conteúdo, da formatação ou da confidencialidade. A classificação contrária confunde conceitos que possuem consequências distintas na tarefa."
    ],
    "explanation": "ERRADO: Exportar cria uma saída; não realiza por si só revisão do conteúdo, da formatação ou da confidencialidade.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Atenção à distinção entre os recursos: Exportar cria uma saída; não realiza por si só revisão do conteúdo, da formatação ou da confidencialidade. A proposição deve ser julgada pelo efeito técnico descrito, não pela aparência da interface.",
    "examTip": "Em concurso, identifique o efeito de orientação, escala, intervalo impresso e formatos PDF/CSV em cenários concretos.",
    "newExample": "Um relatório exportado para PDF manteve uma coluna oculta e dados que precisavam de revisão antes do envio.",
    "challenge": "Qual inspeção adicional deve preceder a distribuição pública de um relatório contendo informações internas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-005-02",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-005",
    "topic": "Layout, impressão, exportação e revisão dos resultados",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe os recursos de impressão: 1. Orientação; 2. Escala; 3. Área de impressão; 4. Pré-visualização. A. Conferir cortes; B. Ajustar tamanho do conteúdo; C. Escolher o intervalo; D. Retrato ou paisagem.",
    "options": [
      "1–B; 2–D; 3–A; 4–C.",
      "1–D; 2–C; 3–A; 4–B.",
      "1–D; 2–B; 3–C; 4–A.",
      "1–A; 2–C; 3–B; 4–D."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Escala não seleciona retrato/paisagem, e prévia não define o conteúdo da área por si só. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: A escala não escolhe células e a prévia não executa redimensionamento em substituição ao ajuste. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: Orientação controla página; escala dimensiona; intervalo define o que entra; prévia mostra o resultado. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: A pré-visualização permite observar o layout, enquanto escala e área têm efeitos diferentes. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "Uma impressão adequada exige coordenar orientação, escala, intervalo e prévia antes de exportar.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Atenção à distinção entre os recursos: A pré-visualização permite observar o layout, enquanto escala e área têm efeitos diferentes. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em concurso, identifique o efeito de orientação, escala, intervalo impresso e formatos PDF/CSV em cenários concretos.",
    "newExample": "Uma planilha com dez colunas é exibida em paisagem, com escala ajustada e duas páginas conferidas.",
    "challenge": "Qual risco aparece quando o documento cabe em uma folha mas usa letras pequenas demais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-005-03",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-005",
    "topic": "Layout, impressão, exportação e revisão dos resultados",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma tabela larga está sendo cortada no PDF. Qual providência é mais apropriada antes de distribuir?",
    "options": [
      "Apagar as colunas cortadas antes de exportar.",
      "Aumentar automaticamente a fonte até caber tudo.",
      "Revisar intervalo, orientação paisagem, escala e prévia de impressão.",
      "Converter para CSV para manter a paginação original."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Excluir dados pode eliminar informações necessárias e não corrige a configuração de impressão. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Aumento da fonte tende a exigir mais espaço e pode ampliar o problema de corte. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Correta: A combinação permite incluir as colunas e avaliar a legibilidade na saída final. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: CSV não conserva a paginação e os recursos de impressão de uma planilha. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A solução requer ajustar a apresentação de saída sem eliminar informação do conjunto de dados.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Atenção à distinção entre os recursos: CSV não conserva a paginação e os recursos de impressão de uma planilha. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em concurso, identifique o efeito de orientação, escala, intervalo impresso e formatos PDF/CSV em cenários concretos.",
    "newExample": "Uma lista de contratos recebe orientação horizontal e escala adequada, mantendo legíveis os totais no PDF.",
    "challenge": "Como você verificaria se todas as colunas, inclusive a última, aparecem no documento exportado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-10-005-04",
    "moduleId": "INF-10",
    "subtopicId": "INF-10-005",
    "topic": "Layout, impressão, exportação e revisão dos resultados",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São verificações adequadas antes de emitir um relatório em PDF a partir de Planilhas Google, EXCETO:",
    "options": [
      "Presumir que todo PDF exportado está automaticamente correto e acessível.",
      "Verificar margens, orientação e escala aplicadas.",
      "Conferir se todas as páginas incluem os dados necessários.",
      "Validar valores e datas presentes no documento."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O formato não garante exatidão, legibilidade, proteção de dados nem acessibilidade do documento. A interpretação atende exatamente ao comando e ao contexto apresentado.",
      "Incorreta: Essas configurações influenciam diretamente a apresentação da saída impressa ou em PDF. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: A prévia permite detectar cortes, quebras inesperadas e páginas em branco. Esta opção não satisfaz a condição exigida pelo enunciado.",
      "Incorreta: Exportar não corrige erros de conteúdo e a conferência prévia continua indispensável. Esta opção não satisfaz a condição exigida pelo enunciado."
    ],
    "explanation": "A exceção é tomar a exportação como revisão automática, pois os dados e o layout podem conter erros.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Atenção à distinção entre os recursos: Essas configurações influenciam diretamente a apresentação da saída impressa ou em PDF. Esta opção não satisfaz a condição exigida pelo enunciado.",
    "examTip": "Em concurso, identifique o efeito de orientação, escala, intervalo impresso e formatos PDF/CSV em cenários concretos.",
    "newExample": "Uma equipe detectou páginas com colunas ausentes no PDF e corrigiu a área de impressão antes de divulgar.",
    "challenge": "Por que um arquivo PDF criado sem erro de software pode continuar inadequado para o público?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
