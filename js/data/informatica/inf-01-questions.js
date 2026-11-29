/** INFO-ESTUDO — questões originais INF-01, não ativadas até homologação do módulo. */
export const INF_01_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-01-001-01",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-001",
    "topic": "Dados, informação e processamento",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma secretaria, o número 420, sem indicação de origem ou significado, pode ser um dado; ao ser identificado como quantidade de atendimentos de março, torna-se informação contextualizada.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: o contexto permite interpretar o registro e utilizá-lo para compreender atendimentos.",
      "Incorreta: a informação exige contexto, exatamente o que a identificação do período e da finalidade acrescenta."
    ],
    "explanation": "Dados precisam ser interpretados para se tornarem informação útil; um número isolado pode não sustentar decisões.",
    "concept": "Dados, informação e processamento",
    "trap": "Presumir que apresentação visual correta assegure qualidade dos registros.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "O código 56 vira informação quando associado ao número de solicitações pendentes de um setor.",
    "challenge": "Qual metadado seria necessário para comparar os 420 atendimentos a outros meses?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-001-02",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-001",
    "topic": "Dados, informação e processamento",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um sistema recebe pedidos digitais, verifica duplicidades e produz uma relação de pendências. Qual operação representa o processamento?",
    "options": [
      "Receber os formulários submetidos pelo público.",
      "Conferir e eliminar registros duplicados segundo critérios definidos.",
      "Exibir ao servidor a relação final de pendências.",
      "Imprimir o relatório já produzido."
    ],
    "answer": 1,
    "optionComments": [
      "A recepção corresponde à entrada; ainda não realiza a transformação dos registros.",
      "Correta: validar e eliminar duplicações transforma os dados recebidos.",
      "Exibir o resultado é uma saída, posterior ao tratamento dos dados.",
      "A impressão materializa uma saída; não descreve a etapa de tratamento."
    ],
    "explanation": "No modelo entrada–processamento–saída, conferir registros duplicados é processamento.",
    "concept": "Dados, informação e processamento",
    "trap": "Presumir que apresentação visual correta assegure qualidade dos registros.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma planilha calcula quantos pedidos estão atrasados a partir de datas recebidas.",
    "challenge": "Se o sistema não validar datas, qual risco existe para o relatório de atrasos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-001-03",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-001",
    "topic": "Dados, informação e processamento",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Em um sistema de protocolos, avalie: I. Um relatório pode estar visualmente correto e conter informação enganosa. II. A existência de processamento assegura a veracidade dos dados de entrada. III. Classificar demandas por prazo pode transformar registros em informação útil. Quais assertivas são corretas?",
    "options": [
      "Apenas I e II.",
      "Apenas II e III.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 2,
    "optionComments": [
      "I é correta, mas II é incorreta: processar entradas equivocadas não as torna verdadeiras.",
      "III é correta, mas II é incorreta pelo mesmo problema de qualidade da entrada.",
      "Correta: I e III reconhecem qualidade da informação e uso de contexto; II é falsa.",
      "Inclui II, que atribui ao processamento uma garantia inexistente."
    ],
    "explanation": "I e III são verdadeiras. II é falsa porque a saída pode herdar erros da entrada.",
    "concept": "Dados, informação e processamento",
    "trap": "Presumir que apresentação visual correta assegure qualidade dos registros.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Um mapa de filas construído com registros duplicados pode indicar demanda artificialmente alta.",
    "challenge": "Como verificar se um gráfico não está amplificando erros da base?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-001-04",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-001",
    "topic": "Dados, informação e processamento",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma equipe quer elevar a qualidade de um relatório público. Todas as medidas abaixo ajudam a atingir esse objetivo, EXCETO:",
    "options": [
      "Identificar a data de atualização dos dados.",
      "Definir claramente o período e a unidade de medida do indicador.",
      "Conferir a consistência e a origem dos registros.",
      "Retirar deliberadamente as ressalvas que contradizem a conclusão desejada."
    ],
    "answer": 3,
    "optionComments": [
      "Informar a data ajuda o leitor a avaliar a atualidade dos dados.",
      "Período e unidade evitam interpretação errada do indicador.",
      "Verificar origem e consistência aumenta a confiabilidade das conclusões.",
      "Correta para EXCETO: omitir ressalvas distorce a informação e prejudica sua qualidade."
    ],
    "explanation": "A questão pede a conduta que NÃO melhora a confiabilidade; a omissão deliberada distorce o resultado.",
    "concept": "Dados, informação e processamento",
    "trap": "Presumir que apresentação visual correta assegure qualidade dos registros.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Ao informar uma queda de atrasos, incluir também a alteração do método de contagem mantém transparência.",
    "challenge": "Por que omitir uma mudança metodológica pode comprometer séries históricas?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-002-01",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-002",
    "topic": "Hardware, software, firmware e drivers",
    "type": "ce",
    "difficulty": "media",
    "stem": "O firmware não pode ser considerado software porque está gravado em um componente físico do equipamento.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: localização em memória física não muda a natureza de instruções executáveis.",
      "Correta: firmware é software de controle, frequentemente armazenado em memória não volátil do dispositivo."
    ],
    "explanation": "Firmware contém instruções; o fato de estar incorporado ao equipamento não o transforma em hardware.",
    "concept": "Hardware, software, firmware e drivers",
    "trap": "Confundir software embarcado com componente físico.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma impressora recebe atualização do firmware sem substituição de suas peças.",
    "challenge": "Por que uma atualização de firmware merece cuidados específicos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-002-02",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-002",
    "topic": "Hardware, software, firmware e drivers",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe: I. Hardware; II. Driver; III. Firmware. Descrições: (1) Componente físico; (2) Software que permite ao sistema interagir com um dispositivo; (3) Software de controle incorporado ao dispositivo. Qual sequência I–II–III está correta?",
    "options": [
      "1–2–3.",
      "2–1–3.",
      "3–2–1.",
      "1–3–2."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: hardware é físico; driver permite comunicação; firmware executa controle do dispositivo.",
      "Inverte hardware e driver, confundindo objeto material com código executável.",
      "Atribui a hardware a função de firmware e a firmware o papel físico.",
      "Troca as funções de driver e firmware, que não são sinônimos."
    ],
    "explanation": "A correspondência é hardware→1, driver→2 e firmware→3.",
    "concept": "Hardware, software, firmware e drivers",
    "trap": "Confundir software embarcado com componente físico.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "A webcam é hardware; seu driver ajuda o sistema a usá-la; firmware pode controlar rotinas internas.",
    "challenge": "Qual categoria você verificaria primeiro em um problema causado pela ausência do driver correto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-002-03",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-002",
    "topic": "Hardware, software, firmware e drivers",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Após trocar de impressora, um computador não consegue imprimir, embora o cabo e o papel estejam corretos. Qual hipótese envolve diretamente software de comunicação com o dispositivo?",
    "options": [
      "O driver instalado pode ser incompatível com o modelo da impressora.",
      "O cartucho de tinta pode estar vazio.",
      "A bandeja pode estar sem papel.",
      "O cabo pode estar fisicamente danificado."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: o driver conecta as instruções do sistema às capacidades do periférico.",
      "Tinta é suprimento físico; não representa software de comunicação.",
      "Ausência de papel é condição de hardware/suprimento, não de driver.",
      "Cabo danificado é falha física, além de contrariar a condição dada."
    ],
    "explanation": "Driver é software que viabiliza comunicação; problemas de driver podem impedir impressão mesmo com equipamento funcional.",
    "concept": "Hardware, software, firmware e drivers",
    "trap": "Confundir software embarcado com componente físico.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Um scanner novo só passa a funcionar após instalar pacote compatível fornecido pelo fabricante.",
    "challenge": "Que evidência ajudaria a diferenciar erro do driver e papel atolado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-002-04",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-002",
    "topic": "Hardware, software, firmware e drivers",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue a sequência: I. Um serviço do sistema pode funcionar sem janela aberta. II. Todo software deve ser instalado fisicamente como um periférico. III. Um driver é classificado como software. Qual sequência V/F é correta?",
    "options": [
      "V–F–V.",
      "F–F–V.",
      "V–V–F.",
      "V–F–F."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: serviços em segundo plano existem; II confunde software e periférico; drivers são software.",
      "I não é falsa: processos e serviços podem operar sem interface gráfica.",
      "II é falsa e III verdadeira, pois driver é software, não hardware.",
      "III é verdadeira: driver contém instruções para comunicação com dispositivo."
    ],
    "explanation": "I e III verdadeiras; II falsa. Software não é periférico, embora dependa de hardware para executar.",
    "concept": "Hardware, software, firmware e drivers",
    "trap": "Confundir software embarcado com componente físico.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Um programa de sincronização atualiza arquivos sem exibir uma janela constante.",
    "challenge": "Por que fechar a janela de um programa não prova que não há processos relacionados em execução?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-003-01",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-003",
    "topic": "Sistema operacional, aplicativo, arquivo e processo",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um sistema operacional gerencia recursos como memória e dispositivos, enquanto um aplicativo usa serviços do sistema para executar tarefas específicas do usuário.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: a distinção descreve as funções centrais de sistema operacional e aplicativo.",
      "Incorreta: editor de textos e navegador dependem de serviços do sistema para operar."
    ],
    "explanation": "O sistema operacional administra recursos; aplicações oferecem funções voltadas a tarefas.",
    "concept": "Sistema operacional, aplicativo, arquivo e processo",
    "trap": "Tratar arquivo armazenado como processo em execução.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma ferramenta de agenda usa o sistema para gravar compromissos no disco.",
    "challenge": "Por que um editor de texto não substitui o gerenciador de memória do sistema?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-003-02",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-003",
    "topic": "Sistema operacional, aplicativo, arquivo e processo",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: um documento salvo é um ______; o programa que o edita é um ______; sua execução em andamento pode ser representada por um ______.",
    "options": [
      "arquivo – aplicativo – processo.",
      "processo – arquivo – sistema operacional.",
      "aplicativo – processo – arquivo.",
      "arquivo – sistema operacional – pasta."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: arquivo persiste, aplicativo executa uma função e processo representa execução.",
      "Processo não designa documento salvo, nem arquivo é o programa em execução.",
      "Documento salvo não é aplicativo; processo não define o editor em si.",
      "O editor de documentos é aplicativo, e pasta não representa programa em execução."
    ],
    "explanation": "Arquivo, aplicativo e processo não são intercambiáveis: armazenamento e execução são estados distintos.",
    "concept": "Sistema operacional, aplicativo, arquivo e processo",
    "trap": "Tratar arquivo armazenado como processo em execução.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "A ata da reunião permanece no armazenamento após o encerramento do editor.",
    "challenge": "O que acontece com o arquivo se o aplicativo for fechado sem excluir o documento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-003-03",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-003",
    "topic": "Sistema operacional, aplicativo, arquivo e processo",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São responsabilidades típicas de um sistema operacional, EXCETO:",
    "options": [
      "Gerenciar a alocação de memória para processos.",
      "Controlar acesso a arquivos conforme permissões.",
      "Coordenar o uso de dispositivos por aplicativos.",
      "Definir o conteúdo argumentativo e a conclusão de uma redação oficial."
    ],
    "answer": 3,
    "optionComments": [
      "Gerenciar memória é função comum de sistemas operacionais.",
      "O SO participa do controle de acesso ao sistema de arquivos.",
      "O SO oferece mecanismos de controle de dispositivos e serviços.",
      "Correta para EXCETO: redigir conteúdo argumentativo é atividade do usuário ou do aplicativo, não função nuclear do SO."
    ],
    "explanation": "A questão busca a tarefa que não pertence ao gerenciamento de recursos do sistema operacional.",
    "concept": "Sistema operacional, aplicativo, arquivo e processo",
    "trap": "Tratar arquivo armazenado como processo em execução.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "O Windows permite salvar uma nota; a escolha das palavras da nota pertence a quem a escreve.",
    "challenge": "Qual é a diferença entre o sistema gravar um arquivo e o usuário determinar seu conteúdo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-003-04",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-003",
    "topic": "Sistema operacional, aplicativo, arquivo e processo",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere: I. Um arquivo .xlsx pode existir sem o Excel aberto. II. Todo arquivo com extensão .exe é seguro por ser reconhecido pelo Windows. III. Um processo pode consumir RAM enquanto está executando. Assinale a combinação correta.",
    "options": [
      "Apenas I.",
      "Apenas II.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 2,
    "optionComments": [
      "III também é correta, pois processos usam recursos durante a execução.",
      "II é falsa: extensão não garante origem, legitimidade ou segurança.",
      "Correta: I explica persistência, III explica execução; II confunde tipo e segurança.",
      "II torna a alternativa incorreta: executáveis exigem cuidado com origem."
    ],
    "explanation": "I e III são verdadeiras, II é falsa; extensão é pista de formato, não certificação de segurança.",
    "concept": "Sistema operacional, aplicativo, arquivo e processo",
    "trap": "Tratar arquivo armazenado como processo em execução.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma planilha pode ser guardada em uma pasta e enviada por e-mail sem iniciar o editor.",
    "challenge": "Por que ver uma extensão conhecida não elimina a necessidade de avaliar a procedência do arquivo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-004-01",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-004",
    "topic": "Unidades digitais e conversões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Um byte corresponde a oito bits, e uma taxa expressa em Mb/s não é numericamente igual a uma taxa com a mesma cifra expressa em MB/s.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: B maiúsculo indica bytes, e oito bits equivalem a um byte.",
      "Incorreta: 8 Mb/s corresponde teoricamente a 1 MB/s, não a 8 MB/s."
    ],
    "explanation": "B e b são grandezas relacionadas por fator oito; é necessário converter antes de comparar.",
    "concept": "Unidades digitais e conversões",
    "trap": "Confundir bits com bytes ou prefixos binários e decimais.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma conexão de 80 Mb/s tem limite teórico de 10 MB/s de dados, ignorando overhead.",
    "challenge": "Como converter 24 Mb/s em MB/s teóricos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-004-02",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-004",
    "topic": "Unidades digitais e conversões",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um arquivo contém 3 MB decimais. Quantos megabits decimais isso representa, sem considerar compressão?",
    "options": [
      "3 Mb.",
      "8 Mb.",
      "24 Mb.",
      "30 Mb."
    ],
    "answer": 2,
    "optionComments": [
      "3 Mb equivale a apenas 0,375 MB, pois a relação é de oito bits por byte.",
      "8 Mb correspondem a apenas 1 MB, pois dividimos por oito; o arquivo tem 3 MB e exige 24 Mb.",
      "Correta: 3 milhões de bytes vezes 8 = 24 milhões de bits.",
      "30 Mb acrescenta um fator sem fundamento na conversão de unidades."
    ],
    "explanation": "3 MB × 8 = 24 Mb; manter prefixo decimal e trocar B por b exige multiplicar por oito.",
    "concept": "Unidades digitais e conversões",
    "trap": "Confundir bits com bytes ou prefixos binários e decimais.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma imagem de 5 MB possui 40 Mb de informação de tamanho, antes de overhead.",
    "challenge": "Em uma rede ideal de 12 Mb/s, qual seria o tempo mínimo para transportar 3 MB?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-004-03",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-004",
    "topic": "Unidades digitais e conversões",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: I. 1 GB (decimal); II. 1 GiB (binário); III. 1 byte. Quantidades: (1) 8 bits; (2) 1.000.000.000 bytes; (3) 1.073.741.824 bytes. Qual sequência I–II–III é correta?",
    "options": [
      "2–3–1.",
      "3–2–1.",
      "2–1–3.",
      "1–3–2."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: GB é decimal, GiB é binário e byte contém oito bits.",
      "Troca os valores decimal e binário; GiB é maior que GB em bytes.",
      "Um byte tem apenas oito bits; não contém mais de um bilhão de bytes, portanto a terceira unidade foi associada incorretamente.",
      "1 GB não é definido como oito bits; esta é a medida de um byte."
    ],
    "explanation": "Prefixos decimais/bínarios precisam ser lidos literalmente: giga 10^9; gibi 2^30.",
    "concept": "Unidades digitais e conversões",
    "trap": "Confundir bits com bytes ou prefixos binários e decimais.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Um SSD comercializado em 500 GB armazena uma quantidade inferior a 500 GiB.",
    "challenge": "Sem reservar espaço do sistema, por que 500 GB não se exibem como 500 GiB?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-004-04",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-004",
    "topic": "Unidades digitais e conversões",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue: I. 1 GB decimal possui 10^9 bytes. II. 1 GiB é menor que 1 GB quando ambos são expressos em bytes. III. Uma taxa de 16 Mb/s equivale teoricamente a 2 MB/s. Qual é a sequência?",
    "options": [
      "V–F–V.",
      "V–V–V.",
      "F–F–V.",
      "V–F–F."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: I e III verdadeiras; GiB é maior que GB em contagem de bytes.",
      "II é falsa: GiB contém 2^30 bytes, mais que um bilhão.",
      "I é verdadeira porque GB decimal significa 10^9 bytes; a alternativa erra ao classificá-la como falsa.",
      "III é verdadeira: 16 megabits divididos por oito resultam em 2 megabytes."
    ],
    "explanation": "Definições: 1 GB = 10^9 bytes; 1 GiB = 2^30 bytes; 16 Mb/s ÷ 8 = 2 MB/s.",
    "concept": "Unidades digitais e conversões",
    "trap": "Confundir bits com bytes ou prefixos binários e decimais.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma taxa de 48 Mb/s equivale teoricamente a 6 MB/s.",
    "challenge": "Uma conexão alcança sempre o limite teórico? Justifique fatores de rede.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-005-01",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-005",
    "topic": "Gargalos e desempenho do computador",
    "type": "ce",
    "difficulty": "media",
    "stem": "Aumentar a capacidade de armazenamento de um SSD de 256 GB para 1 TB garante que qualquer programa será executado mais rapidamente, mesmo sem outras mudanças.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: capacidade não determina sozinha a taxa de leitura/escrita nem desempenho de CPU e RAM.",
      "Correta: maior espaço não assegura execução mais rápida; o gargalo pode estar em outro recurso."
    ],
    "explanation": "Capacidade de armazenamento é quantidade possível de dados, distinta de velocidade e processamento.",
    "concept": "Gargalos e desempenho do computador",
    "trap": "Confundir capacidade de armazenamento com velocidade e desempenho geral.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Uma planilha pode ficar lenta por fórmulas complexas mesmo em disco com muito espaço livre.",
    "challenge": "Que medições seriam necessárias antes de concluir que o SSD é gargalo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-005-02",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-005",
    "topic": "Gargalos e desempenho do computador",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "Considere: I. RAM insuficiente pode prejudicar muitas tarefas simultâneas. II. Espaço livre em disco é igual à capacidade da memória RAM. III. Uma conexão de rede lenta pode afetar a abertura de serviços online. Quais são verdadeiras?",
    "options": [
      "Apenas I e III.",
      "Apenas I e II.",
      "Apenas II e III.",
      "I, II e III."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: RAM e rede podem limitar atividades; espaço em disco não é RAM.",
      "II confunde capacidade de armazenamento persistente com memória operacional.",
      "II é falsa: espaço livre de armazenamento não corresponde à memória RAM; I também é verdadeira e foi omitida.",
      "Inclui II, que define incorretamente dois recursos diferentes."
    ],
    "explanation": "I e III verdadeiras, II falsa; gargalos são dependentes da tarefa executada.",
    "concept": "Gargalos e desempenho do computador",
    "trap": "Confundir capacidade de armazenamento com velocidade e desempenho geral.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Um sistema de protocolos remoto responde lentamente quando a internet da unidade está instável.",
    "challenge": "Por que trocar a CPU não resolveria necessariamente a instabilidade do serviço remoto?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-005-03",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-005",
    "topic": "Gargalos e desempenho do computador",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Uma atividade executa fórmulas intensivas e consome muita memória temporária. Em geral, a ______ executa instruções, a ______ guarda temporariamente dados em uso e o ______ conserva arquivos persistentes.",
    "options": [
      "CPU – RAM – SSD.",
      "SSD – CPU – RAM.",
      "RAM – SSD – CPU.",
      "CPU – SSD – RAM."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: CPU processa instruções, RAM sustenta dados temporários e SSD armazena arquivos.",
      "SSD não executa instruções gerais como CPU, e RAM não é armazenamento persistente.",
      "RAM não substitui CPU, nem a CPU é o meio comum de armazenamento de arquivos.",
      "SSD e RAM foram invertidos: são tipos de memória com propriedades diferentes."
    ],
    "explanation": "A descrição de CPU, RAM e SSD está ligada às respectivas funções, não a preferências de marca.",
    "concept": "Gargalos e desempenho do computador",
    "trap": "Confundir capacidade de armazenamento com velocidade e desempenho geral.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Abrir um editor carrega partes dele do armazenamento para memória e utiliza a CPU para executar instruções.",
    "challenge": "Como mudaria o desempenho se a RAM estivesse constantemente esgotada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-01-005-04",
    "moduleId": "INF-01",
    "subtopicId": "INF-01-005",
    "topic": "Gargalos e desempenho do computador",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Uma equipe investiga lentidão ao recalcular uma planilha complexa. Todas as ações abaixo são diagnósticos coerentes, EXCETO:",
    "options": [
      "Verificar uso de CPU durante o recálculo.",
      "Observar consumo de RAM e processos simultâneos.",
      "Revisar fórmulas excessivamente complexas ou repetidas.",
      "Concluir, sem qualquer teste, que o problema será resolvido por aumentar apenas o espaço livre em disco."
    ],
    "answer": 3,
    "optionComments": [
      "Observar CPU ajuda a identificar carga de processamento.",
      "Uso de RAM e concorrência influenciam desempenho e estabilidade.",
      "Simplificar fórmulas pode reduzir trabalho desnecessário de cálculo.",
      "Correta para EXCETO: a conclusão não avalia o gargalo e confunde espaço disponível com desempenho."
    ],
    "explanation": "A hipótese de SSD com pouco espaço é possível, mas não pode ser elevada a solução garantida sem evidência.",
    "concept": "Gargalos e desempenho do computador",
    "trap": "Confundir capacidade de armazenamento com velocidade e desempenho geral.",
    "examTip": "Resolva pelo conteúdo, conferindo a distinção técnica presente no enunciado e nas alternativas.",
    "newExample": "Ao investigar um relatório lento, a equipe compara desempenho local e tempo de download antes de agir.",
    "challenge": "Que sintomas distinguem lentidão de cálculo local de lentidão da rede?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
