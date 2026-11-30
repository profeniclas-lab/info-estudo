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
      "Correta: O filtro restringe quais registros aparecem, sem apagar os dados que não atendem ao critério.",
      "Incorreta: Julgar ERRADO confundiria o critério de visibilidade do filtro com a exclusão permanente de linhas; as demais continuam no arquivo."
    ],
    "explanation": "O item está CERTO. O filtro determina quais linhas ficam visíveis conforme o critério escolhido; os registros fora do critério continuam armazenados e podem voltar à tela quando o filtro é removido. Isso é diferente de excluir linhas, operação que modifica o conjunto de dados.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Julgar ERRADO confundiria o critério de visibilidade do filtro com a exclusão permanente de linhas; as demais continuam no arquivo.",
    "examTip": "Em uma tabela de processos, diferencie explicitamente “não aparece nesta visualização” de “não existe mais no arquivo”.",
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
      "Incorreta: Filtro altera a visibilidade, não a ordem alfabética de todos os registros.",
      "Incorreta: Excluir identificadores cria risco de transcrição e não é requisito para a ordenação correta.",
      "Correta: A classificação conjunta preserva a correspondência entre nome, matrícula e setor em cada linha.",
      "Incorreta: A coluna isolada pode se deslocar sem as matrículas e os setores, trocando associações entre pessoas."
    ],
    "explanation": "A resposta é classificar pela coluna Nome com todas as colunas pertencentes ao mesmo registro incluídas no intervalo. Se apenas os nomes forem ordenados, matrícula e setor poderão permanecer na posição antiga, gerando associações falsas entre pessoas e dados.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "A coluna isolada pode se deslocar sem as matrículas e os setores, trocando associações entre pessoas.",
    "examTip": "Antes de aceitar uma ordenação, confira se os campos de uma mesma linha continuam identificando o mesmo servidor.",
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
      "Incorreta: I confunde ocultação por critério com exclusão, e III ignora o propósito de visualizações individuais.",
      "Incorreta: II é verdadeira, porque a classificação altera a sequência de linhas pelos valores da coluna selecionada.",
      "Incorreta: I e II foram invertidas: a filtragem não exclui, e a classificação reorganiza os registros.",
      "Correta: I é falsa, pois filtrar preserva linhas; II e III descrevem efeitos possíveis de ordenação e visualização de filtro."
    ],
    "explanation": "A sequência é F–V–V. Filtrar não apaga linhas, portanto I é falsa; classificar altera a sequência de registros, tornando II verdadeira. A visualização de filtro permite uma visão própria dos dados sem necessariamente modificar a visão dos demais colaboradores, validando III.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "I confunde ocultação por critério com exclusão, e III ignora o propósito de visualizações individuais.",
    "examTip": "Julgue cada proposição isoladamente: visibilidade, ordem dos registros e visualização individual são três efeitos distintos.",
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
      "Incorreta: Selecionar as colunas relacionadas preserva a integridade das linhas durante uma classificação.",
      "Incorreta: O cabeçalho descreve campos e não deve ser classificado como um registro comum.",
      "Incorreta: Conferir o resultado ajuda a perceber critérios excessivamente restritivos ou incorretos.",
      "Correta: Registros filtrados continuam armazenados e retornam à visualização ao remover ou alterar o filtro."
    ],
    "explanation": "A exceção é considerar os registros filtrados como eliminados definitivamente. As outras orientações protegem a integridade da tabela: selecionar todo o registro, reconhecer cabeçalhos e conferir os resultados do filtro. Ao retirar o critério, as linhas ocultas voltam a aparecer.",
    "concept": "Classificação reorganiza a sequência de registros; filtros mostram apenas linhas que atendem condições, mantendo as demais na planilha.",
    "trap": "Selecionar as colunas relacionadas preserva a integridade das linhas durante uma classificação.",
    "examTip": "Em comandos EXCETO, verifique se a alternativa descreve uma consequência real da ferramenta ou atribui a ela exclusão permanente.",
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
      "Incorreta: Julgar CERTO atribuiria à cor da célula a capacidade de corrigir dados; a regra apenas altera a apresentação visual.",
      "Correta: A formatação condicional altera a apresentação segundo uma regra; não substitui por si só o conteúdo da célula."
    ],
    "explanation": "O item está ERRADO. A formatação condicional muda a aparência da célula quando uma regra é atendida, mas seu número, texto ou fórmula não é corrigido automaticamente pela cor. Um valor 4 destacado em vermelho continua sendo 4 nos cálculos.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Julgar CERTO atribuiria à cor da célula a capacidade de corrigir dados; a regra apenas altera a apresentação visual.",
    "examTip": "Não confunda sinalização de irregularidade com correção efetiva do dado: o destaque é visual.",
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
      "Incorreta: Configurar impressão e ocultar registros não padroniza digitação nem modifica cor automaticamente.",
      "Incorreta: Ordenar e mesclar não implementam lista de valores admitidos nem sinalização condicional de prazo.",
      "Incorreta: Colorir a célula não define necessariamente uma entrada permitida, e senha não descreve destaque por prazo.",
      "Correta: Validação orienta ou restringe entradas, enquanto regra condicional destaca valores conforme condição."
    ],
    "explanation": "A primeira lacuna corresponde a validação de dados, que pode oferecer opções e controlar entradas; a segunda, a formatação condicional, que aplica estilo de acordo com condições. A lista de estados melhora a consistência, enquanto a cor chama atenção para o atraso.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Configurar impressão e ocultar registros não padroniza digitação nem modifica cor automaticamente.",
    "examTip": "Para resolver lacunas, associe “entrada permitida” a validação e “aparência conforme regra” a formatação condicional.",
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
      "Incorreta: III está incorreta porque a mudança de aparência não comprova correção do conteúdo da célula.",
      "Correta: I descreve padronização de entrada; II descreve indicação visual; III atribui edição automática inexistente à cor.",
      "Incorreta: I também é verdadeira, enquanto III confunde sinalização visual com correção dos valores.",
      "Incorreta: III não é verdadeira: a formatação condicional pode deixar um valor incorreto destacado sem alterá-lo."
    ],
    "explanation": "Somente I e II são verdadeiras. A validação pode padronizar um campo, e uma condição pode destacar valores abaixo de um limite. A afirmativa III é falsa: a cor é um alerta e não demonstra que o valor incorreto tenha sido corrigido ou validado.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "I também é verdadeira, enquanto III confunde sinalização visual com correção dos valores.",
    "examTip": "Quando uma assertiva usa “prova” ou “automaticamente”, confirme se o recurso realmente altera o conteúdo ou apenas o exibe.",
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
      "Incorreta: Confunde classificação com validação: ordenar linhas não define valores permitidos de digitação.",
      "Incorreta: Filtro não muda cor por regra, e formatação condicional não restringe registros visíveis.",
      "Correta: A validação atua na entrada; o destaque é visual; filtro limita exibição e classificação altera ordem.",
      "Incorreta: Troca as funções de validação e formatação: colorir não equivale a controlar entrada."
    ],
    "explanation": "A associação correta é 1–B; 2–D; 3–A; 4–C. Validação atua sobre a entrada; formatação condicional, sobre a aparência; filtro, sobre linhas visíveis; classificação, sobre a ordenação dos registros. Cada recurso resolve uma etapa diferente do tratamento de dados.",
    "concept": "Validação de dados define condições ou opções de entrada; formatação condicional modifica a aparência conforme regras sobre os valores.",
    "trap": "Troca as funções de validação e formatação: colorir não equivale a controlar entrada.",
    "examTip": "Monte primeiro uma tabela de funções: entrada, destaque, visibilidade e ordem; depois converta as letras da associação.",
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
      "Incorreta: Julgar CERTO tornaria o gráfico de setores uma escolha universal para séries temporais, embora linhas geralmente representem melhor a evolução por mês.",
      "Correta: Um gráfico de linhas comunica com mais clareza a evolução temporal; setores representam partes de um total definido."
    ],
    "explanation": "O item está ERRADO porque uma série temporal de 24 meses geralmente é mais legível em gráfico de linhas, que evidencia evolução e tendências. Gráficos de setores servem à participação de categorias em um total determinado e não são escolha universal para acompanhamento no tempo.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Julgar CERTO tornaria o gráfico de setores uma escolha universal para séries temporais, embora linhas geralmente representem melhor a evolução por mês.",
    "examTip": "Identifique a pergunta analítica: evolução ao longo do tempo sugere linhas; participação em um total sugere setores.",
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
      "Correta: Colunas favorecem comparação direta de quantidades entre categorias no mesmo período.",
      "Incorreta: Setores mostram participação em um total, não são séries temporais por si só.",
      "Incorreta: Quantidades categóricas podem ser representadas em colunas ou barras com rótulos adequados.",
      "Incorreta: Linhas normalmente favorecem sequência ordenada, e o enunciado compara categorias em único mês."
    ],
    "explanation": "O gráfico de colunas representa adequadamente quatro unidades administrativas num mesmo período, permitindo comparar visualmente magnitudes por categoria. Um gráfico de linhas seria mais indicado para acompanhar a variação dessas quantidades ao longo dos meses.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Setores mostram participação em um total, não são séries temporais por si só.",
    "examTip": "A escolha do gráfico depende do eixo de comparação: unidades no mesmo mês versus uma unidade ao longo de vários meses.",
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
      "Correta: Escala truncada sem contextualização pode distorcer a percepção de diferenças numéricas.",
      "Incorreta: A unidade evita comparar números que representam medidas incompatíveis ou desconhecidas.",
      "Incorreta: Valores e rótulos ajudam a perceber distorções criadas apenas pela aparência do gráfico.",
      "Incorreta: A faixa e os cabeçalhos determinam categorias, séries e medidas representadas."
    ],
    "explanation": "A alternativa EXCETO é truncar silenciosamente o eixo para ampliar visualmente diferenças pequenas. Ajustes de escala podem ser legítimos quando claramente identificados, mas esconder a alteração pode induzir uma interpretação desproporcional dos dados.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "A unidade evita comparar números que representam medidas incompatíveis ou desconhecidas.",
    "examTip": "Observe o ponto inicial e os intervalos do eixo antes de concluir que a diferença entre barras é grande.",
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
      "Incorreta: Legenda não compara quantidades e não equivale à representação de partes do total.",
      "Incorreta: Troca as funções centrais: setor não é gráfico de evolução temporal por natureza.",
      "Incorreta: Gráfico de linhas não é a representação principal de fatias de um total único.",
      "Correta: Linhas expressam tendência, colunas comparam grupos, setores mostram composição e legenda identifica séries."
    ],
    "explanation": "O mapeamento 1–C; 2–D; 3–A; 4–B relaciona linhas a tendências no tempo, colunas à comparação de categorias e setores a parcelas de um total. A legenda não é um tipo de gráfico: ela identifica as séries ou categorias representadas.",
    "concept": "Gráficos transformam dados em representação visual: colunas comparam categorias, linhas favorecem séries temporais, setores mostram partes de um todo.",
    "trap": "Legenda não compara quantidades e não equivale à representação de partes do total.",
    "examTip": "Em associações, separe elementos de apresentação, como legenda, dos tipos de visualização, como linhas e setores.",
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
      "Correta: CSV é texto delimitado; a importação pode separar campos ou converter valores incorretamente se não houver conferência.",
      "Incorreta: Julgar ERRADO dispensaria a conferência do separador e dos tipos de dados, permitindo importar códigos, datas ou colunas incorretamente."
    ],
    "explanation": "O item está CERTO. CSV guarda campos como texto delimitado, de modo que o separador adotado e a interpretação automática de datas, números e identificadores precisam ser conferidos. Uma importação sem revisão pode unir colunas ou converter códigos em números indevidos.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Julgar ERRADO dispensaria a conferência do separador e dos tipos de dados, permitindo importar códigos, datas ou colunas incorretamente.",
    "examTip": "Verifique o delimitador, a codificação e se matrículas com zeros iniciais foram preservadas como texto.",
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
      "Incorreta: O identificador com zeros iniciais pode perder representação se convertido para número, e III é falsa.",
      "Correta: A e B são verdadeiras; a simples importação não verifica data, integridade ou atualização dos registros.",
      "Incorreta: Separadores são essenciais para reconhecer campos de CSV, e a importação não prova atualidade.",
      "Incorreta: A III é falsa: a fonte e o momento da extração precisam ser verificados separadamente."
    ],
    "explanation": "A sequência é V–V–F. Delimitadores precisam ser interpretados corretamente; identificadores como 000417 podem perder zeros se tratados como números. A importação, porém, não atesta que o arquivo seja recente ou extraído da fonte correta.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "Separadores são essenciais para reconhecer campos de CSV, e a importação não prova atualidade.",
    "examTip": "Não atribua à importação propriedades de auditoria de origem: converter formato não comprova atualidade do cadastro.",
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
      "Incorreta: O terceiro item é falso: CSV representa texto delimitado, não planilhas completas com gráficos.",
      "Incorreta: A codificação também importa; III confunde conteúdo tabular simples com pacote completo de planilha.",
      "Correta: Interpretação de datas e codificação são cuidados reais; CSV não representa gráficos e múltiplas abas como objetos.",
      "Incorreta: A III atribui ao formato CSV uma estrutura de apresentação que ele não preserva."
    ],
    "explanation": "Apenas I e II são verdadeiras: regras regionais influenciam datas e separadores, e a codificação de caracteres afeta acentos. CSV é formato textual tabular simples; ele não conserva, como recursos nativos, várias abas, fórmulas editáveis ou gráficos da planilha original.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "A III atribui ao formato CSV uma estrutura de apresentação que ele não preserva.",
    "examTip": "Compare um arquivo CSV com o formato nativo de planilha: exportar dados tabulares não equivale a preservar toda a apresentação.",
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
      "Incorreta: O sinal separador não identifica erro; o campo inicial corresponde a protocolo, não a uma data.",
      "Correta: O ponto e vírgula separa campos e os zeros iniciais integram o identificador textual do protocolo.",
      "Incorreta: O símbolo delimita campos, não casas decimais, e converter a número pode eliminar zeros de identificação.",
      "Incorreta: O arquivo CSV contém campos de texto e não fórmulas exigidas por esse símbolo neste contexto."
    ],
    "explanation": "O ponto e vírgula separa os três campos do registro, enquanto 000417 é um identificador, não uma quantidade. Tratá-lo como número pode produzir 417 e destruir a correspondência com o protocolo original; por isso o campo deve permanecer como texto.",
    "concept": "Importar traz dados de outra origem à planilha; a separação de campos e o reconhecimento de valores precisam ser verificados antes das análises.",
    "trap": "O símbolo delimita campos, não casas decimais, e converter a número pode eliminar zeros de identificação.",
    "examTip": "Se um número não será somado nem medido, considere se ele funciona como código e deve manter zeros iniciais.",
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
      "Incorreta: Julgar CERTO trataria a exportação como auditoria automática, embora ela não revise números, cortes de página ou sigilo.",
      "Correta: Exportar cria uma saída; não realiza por si só revisão do conteúdo, da formatação ou da confidencialidade."
    ],
    "explanation": "O item está ERRADO. Exportar para PDF transforma a forma de apresentação, mas não valida o conteúdo, não confere cortes de página e não remove informações sensíveis. Antes de distribuir, é necessário revisar valores, páginas, destinatários e eventual exposição indevida.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Julgar CERTO trataria a exportação como auditoria automática, embora ela não revise números, cortes de página ou sigilo.",
    "examTip": "Diferencie “arquivo exportado com sucesso” de “relatório revisado e autorizado para divulgação”.",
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
      "Incorreta: Escala não seleciona retrato/paisagem, e prévia não define o conteúdo da área por si só.",
      "Incorreta: A escala não escolhe células e a prévia não executa redimensionamento em substituição ao ajuste.",
      "Correta: Orientação controla página; escala dimensiona; intervalo define o que entra; prévia mostra o resultado.",
      "Incorreta: A pré-visualização permite observar o layout, enquanto escala e área têm efeitos diferentes."
    ],
    "explanation": "A sequência 1–D; 2–B; 3–C; 4–A associa orientação ao formato retrato/paisagem, escala ao tamanho do conteúdo na página, área ao intervalo exportado e pré-visualização à inspeção de cortes. São escolhas complementares, não substitutas.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "A pré-visualização permite observar o layout, enquanto escala e área têm efeitos diferentes.",
    "examTip": "Ao ver uma tabela cortada, pense em orientação, escala, intervalo e prévia antes de modificar os dados originais.",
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
      "Incorreta: Excluir dados pode eliminar informações necessárias e não corrige a configuração de impressão.",
      "Incorreta: Aumento da fonte tende a exigir mais espaço e pode ampliar o problema de corte.",
      "Correta: A combinação permite incluir as colunas e avaliar a legibilidade na saída final.",
      "Incorreta: CSV não conserva a paginação e os recursos de impressão de uma planilha."
    ],
    "explanation": "A solução é revisar o intervalo exportado, mudar para paisagem quando adequado, ajustar a escala e examinar a prévia de impressão. Reduzir aleatoriamente colunas ou excluir dados para “caber” no PDF comprometeria a integridade do relatório.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "CSV não conserva a paginação e os recursos de impressão de uma planilha.",
    "examTip": "Uma impressão legível exige equilíbrio: ajustar a largura sem diminuir o texto a ponto de prejudicar a leitura.",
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
      "Correta: O formato não garante exatidão, legibilidade, proteção de dados nem acessibilidade do documento.",
      "Incorreta: Essas configurações influenciam diretamente a apresentação da saída impressa ou em PDF.",
      "Incorreta: A prévia permite detectar cortes, quebras inesperadas e páginas em branco.",
      "Incorreta: Exportar não corrige erros de conteúdo e a conferência prévia continua indispensável."
    ],
    "explanation": "A exceção é presumir que o PDF exportado esteja correto e acessível. O formato de saída não garante números conferidos, ordem de páginas, legibilidade, acessibilidade ou ausência de dados pessoais desnecessários; esses aspectos demandam inspeção própria.",
    "concept": "Layout de impressão controla área, escala, orientação, margens e apresentação; exportação produz uma saída que exige conferência.",
    "trap": "Essas configurações influenciam diretamente a apresentação da saída impressa ou em PDF.",
    "examTip": "Em questões de relatório, desconfie de afirmações que tratam a conversão para PDF como validação automática.",
    "newExample": "Uma equipe detectou páginas com colunas ausentes no PDF e corrigiu a área de impressão antes de divulgar.",
    "challenge": "Por que um arquivo PDF criado sem erro de software pode continuar inadequado para o público?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
