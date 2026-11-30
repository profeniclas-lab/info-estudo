/** INFO-ESTUDO — lote INF-10 a INF-13: conteúdo autoral completo. */
export const INF_13_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-13-001-01",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-001",
    "topic": "Operadores de busca e expressões exatas",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: No Google Search, pesquisar uma expressão entre aspas pode restringir os resultados à sequência exata de palavras informada.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As aspas são operador de correspondência exata e têm efeito diferente de uma consulta ampla sem elas.",
      "Incorreta: Julgar ERRADO negaria o efeito de precisão das aspas, que restringem a consulta para uma expressão determinada."
    ],
    "explanation": "O item está CERTO. Aspas solicitam ao Google Search uma correspondência mais exata para a sequência de palavras indicada, o que reduz resultados que apenas combinam termos separados. Ainda pode ser necessário testar uma busca mais ampla se o documento tiver título alternativo.",
    "concept": "Aspas podem restringir buscas a uma sequência exata de palavras; sinal de menos antes do termo exclui correspondências, conforme o mecanismo utilizado.",
    "trap": "Julgar ERRADO negaria o efeito de precisão das aspas, que restringem a consulta para uma expressão determinada.",
    "examTip": "Não confunda operador de precisão com prova de legitimidade da página localizada.",
    "newExample": "A pesquisadora consulta `\"manual de gestão documental\"` para localizar documentos que usam essa expressão.",
    "challenge": "Em que caso retirar as aspas poderia melhorar a busca sem abandonar o tema?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-001-02",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-001",
    "topic": "Operadores de busca e expressões exatas",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um pesquisador quer encontrar a expressão exata “gestão de documentos” em mecanismos que suportam esse operador. Qual consulta é adequada no Google Search?",
    "options": [
      "\"gestão de documentos\"",
      "filetype:gestão documentos",
      "gestão documentos sem operador",
      "gestão -documentos"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: As aspas delimitam a sequência de palavras para correspondência exata conforme a pesquisa.",
      "Incorreta: O operador filetype serve para restringir formato de arquivo, não frases de conteúdo.",
      "Incorreta: A busca livre pode combinar termos de modo mais amplo, sem exigir a sequência exata.",
      "Incorreta: O sinal de menos tende a excluir a palavra documentos, contrariando a intenção."
    ],
    "explanation": "A consulta com a expressão entre aspas é a adequada para buscar “gestão de documentos” na ordem delimitada. filetype restringe tipos de arquivo e o sinal de menos exclui termos; nenhum deles substitui o operador de correspondência exata.",
    "concept": "Aspas podem restringir buscas a uma sequência exata de palavras; sinal de menos antes do termo exclui correspondências, conforme o mecanismo utilizado.",
    "trap": "O operador filetype serve para restringir formato de arquivo, não frases de conteúdo.",
    "examTip": "Em consultas sintáticas, repare onde estão aspas, dois-pontos e sinais de exclusão; sua posição muda o resultado.",
    "newExample": "Uma assistente busca o título exato de um manual e compara com resultados mais amplos quando não há correspondências.",
    "challenge": "Qual desvantagem pode haver em usar aspas quando o órgão adotou título alternativo para o mesmo manual?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-001-03",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-001",
    "topic": "Operadores de busca e expressões exatas",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue: I. Aspas podem delimitar expressão exata na busca. II. O sinal de menos antes de termo pode excluir ocorrências. III. Os operadores comprovam automaticamente a legitimidade das páginas retornadas. Qual a sequência?",
    "options": [
      "V – F – V.",
      "V – V – V.",
      "F – V – V.",
      "V – V – F."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O sinal de menos é recurso de exclusão em mecanismo compatível, e a terceira ideia é falsa.",
      "Incorreta: O terceiro item confunde refinamento de resultados com autenticação das fontes encontradas.",
      "Incorreta: Aspas têm função real e operadores não tornam o conteúdo de qualquer página autêntico.",
      "Correta: Aspas e exclusão refinam resultados, mas nenhum operador verifica sozinho legitimidade documental."
    ],
    "explanation": "A sequência é V–V–F: aspas refinam uma frase, o sinal negativo pode excluir termos e nenhum operador garante a autoria ou a legitimidade dos resultados. A qualidade da pesquisa depende da consulta e da avaliação posterior da fonte.",
    "concept": "Aspas podem restringir buscas a uma sequência exata de palavras; sinal de menos antes do termo exclui correspondências, conforme o mecanismo utilizado.",
    "trap": "O sinal de menos é recurso de exclusão em mecanismo compatível, e a terceira ideia é falsa.",
    "examTip": "Separe duas tarefas: encontrar resultados com operadores e validar sua procedência em fontes confiáveis.",
    "newExample": "Uma busca por frase exata encontra minuta antiga; o pesquisador confere o documento oficial vigente antes de citar.",
    "challenge": "Por que uma pesquisa tecnicamente refinada ainda pode trazer um texto ultrapassado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-001-04",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-001",
    "topic": "Operadores de busca e expressões exatas",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São estratégias adequadas de pesquisa com operadores no Google Search, EXCETO:",
    "options": [
      "Usar aspas quando se busca uma expressão literal.",
      "Remover aspas e testar sinônimos quando a busca estiver restrita demais.",
      "Usar exclusão com cautela para separar assuntos homônimos.",
      "Presumir que o primeiro resultado é oficial apenas por atender aos operadores."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A correspondência exata ajuda a localizar textos que utilizam a mesma frase.",
      "Incorreta: Termos alternativos podem localizar documentos com título ou vocabulário diferente.",
      "Incorreta: A exclusão pode refinar resultados, mas também remover páginas relevantes acidentalmente.",
      "Correta: Correspondência com a consulta não é prova de autoria, vigência ou autenticidade."
    ],
    "explanation": "A exceção é presumir que o primeiro resultado seja oficial apenas porque corresponde aos operadores. O ranqueamento de um mecanismo de busca não é atestado de competência institucional, publicação oficial ou vigência do conteúdo.",
    "concept": "Aspas podem restringir buscas a uma sequência exata de palavras; sinal de menos antes do termo exclui correspondências, conforme o mecanismo utilizado.",
    "trap": "A correspondência exata ajuda a localizar textos que utilizam a mesma frase.",
    "examTip": "Após refinar a busca, confirme o domínio e o documento na página da instituição responsável.",
    "newExample": "Um documento aparece primeiro na busca, mas a equipe verifica a versão publicada pela secretaria responsável.",
    "challenge": "Como registrar a fonte primária que fundamenta uma informação depois de encontrá-la pelo buscador?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-002-01",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-002",
    "topic": "Pesquisa por site, tipo de arquivo e exclusões",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Uma busca `site:orgao.gov.br filetype:pdf` sem resultados prova, de maneira definitiva, que o órgão nunca publicou PDFs nesse domínio.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Julgar CERTO transformaria ausência de resultados indexados em prova absoluta de que um PDF nunca foi publicado.",
      "Correta: Resultados dependem de indexação e acesso, podendo omitir arquivos existentes ou protegidos."
    ],
    "explanation": "O item está ERRADO. A combinação site: e filetype: restringe os resultados que o mecanismo localiza e indexa; ausência de resultados não demonstra que nenhum PDF foi publicado. Arquivos podem estar fora do índice, inacessíveis ou com formato não reconhecido.",
    "concept": "Operadores como site: e filetype: podem refinar o conjunto de resultados em mecanismos que os suportam; a ausência de resultado não prova inexistência do arquivo.",
    "trap": "Julgar CERTO transformaria ausência de resultados indexados em prova absoluta de que um PDF nunca foi publicado.",
    "examTip": "Resultados vazios justificam refinar a consulta e consultar o repositório oficial, não declarar inexistência definitiva.",
    "newExample": "Um edital publicado ontem ainda não aparece na busca externa, mas está disponível no menu do portal oficial.",
    "challenge": "Qual caminho adicional deve ser utilizado quando a busca externa não encontra o documento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-002-02",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-002",
    "topic": "Pesquisa por site, tipo de arquivo e exclusões",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Para procurar PDFs do domínio `ufrn.br` no Google Search, pode-se combinar ______ e ______ com palavras-chave.",
    "options": [
      "https:ufrn.br; cookie:pdf.",
      "site:pdf; filetype:ufrn.br.",
      "site:ufrn.br; filetype:pdf.",
      "filetype:site; url:documento."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Esses termos não correspondem à sintaxe dos operadores de restrição de domínio e formato descrita.",
      "Incorreta: Os valores estão invertidos: site indica domínio, e filetype recebe uma extensão ou tipo de arquivo.",
      "Correta: O primeiro operador restringe domínio e o segundo procura formato PDF entre resultados indexados.",
      "Incorreta: Essa combinação não expressa adequadamente o domínio e o formato PDF pretendidos."
    ],
    "explanation": "Os operadores são site:ufrn.br para limitar o domínio e filetype:pdf para procurar arquivos desse tipo. Eles podem ser combinados com palavras-chave e devem ser digitados sem espaço entre o operador e seu valor.",
    "concept": "Operadores como site: e filetype: podem refinar o conjunto de resultados em mecanismos que os suportam; a ausência de resultado não prova inexistência do arquivo.",
    "trap": "Essa combinação não expressa adequadamente o domínio e o formato PDF pretendidos.",
    "examTip": "Em questões práticas, diferencie “domínio onde procurar” de “tipo de arquivo que desejo encontrar”.",
    "newExample": "A equipe pesquisa `edital 2026 site:ufrn.br filetype:pdf` e depois valida o ato no portal da universidade.",
    "challenge": "Por que essa consulta não substitui a verificação direta da página oficial de editais?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-002-03",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-002",
    "topic": "Pesquisa por site, tipo de arquivo e exclusões",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. O operador site: pode restringir resultados por domínio. II. O operador filetype: pode restringir o formato encontrado. III. Nenhum resultado significa que o órgão nunca publicou o arquivo. Qual alternativa é correta?",
    "options": [
      "Apenas II e III.",
      "Apenas I e III.",
      "I, II e III.",
      "Apenas I e II."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A função do operador site também é verdadeira, e III é falsa por ignorar limites de indexação.",
      "Incorreta: O operador filetype é válido e a ausência de resultados não demonstra inexistência do documento.",
      "Incorreta: A terceira afirmação tira conclusão definitiva de uma busca que pode não indexar todos os arquivos.",
      "Correta: Os operadores têm essas finalidades; ausência de resultados pode decorrer de indexação incompleta."
    ],
    "explanation": "Somente I e II são verdadeiras: site: pode limitar o domínio e filetype: o formato. A afirmativa III é falsa porque a indexação não representa catálogo exaustivo de tudo o que uma instituição já publicou.",
    "concept": "Operadores como site: e filetype: podem refinar o conjunto de resultados em mecanismos que os suportam; a ausência de resultado não prova inexistência do arquivo.",
    "trap": "A função do operador site também é verdadeira, e III é falsa por ignorar limites de indexação.",
    "examTip": "Uma busca é evidência de localização, não uma certidão negativa sobre todo o histórico documental.",
    "newExample": "Um regulamento aparece no portal oficial depois de revisão de menus, embora não esteja no mecanismo de busca.",
    "challenge": "Que fatores poderiam explicar um PDF existente não aparecer em resultados do buscador?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-002-04",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-002",
    "topic": "Pesquisa por site, tipo de arquivo e exclusões",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. site:; 2. filetype:; 3. -termo; 4. Aspas. A. Exclui expressão; B. Domínio; C. Frase exata; D. Formato de arquivo.",
    "options": [
      "1–C; 2–D; 3–A; 4–B.",
      "1–B; 2–D; 3–A; 4–C.",
      "1–B; 2–A; 3–D; 4–C.",
      "1–D; 2–B; 3–A; 4–C."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Aspas delimitam frase, não são recurso de restrição de domínio por si só.",
      "Correta: Site restringe domínio, filetype busca tipo, menos exclui termo e aspas solicitam frase exata.",
      "Incorreta: O menos é operador de exclusão, enquanto filetype procura formato de arquivo.",
      "Incorreta: Troca restrições de domínio e formato; esses operadores não são equivalentes."
    ],
    "explanation": "A sequência 1–B; 2–D; 3–A; 4–C corresponde a domínio, tipo de arquivo, exclusão de termo e frase exata. Esses comandos ajustam a seleção de resultados; não modificam o conteúdo nem validam as páginas encontradas.",
    "concept": "Operadores como site: e filetype: podem refinar o conjunto de resultados em mecanismos que os suportam; a ausência de resultado não prova inexistência do arquivo.",
    "trap": "O menos é operador de exclusão, enquanto filetype procura formato de arquivo.",
    "examTip": "Associe cada operador ao efeito da busca antes de interpretar se o documento encontrado é confiável.",
    "newExample": "Uma busca combina assunto em aspas, domínio institucional e extensão PDF para reduzir resultados.",
    "challenge": "Qual é a diferença entre usar site: na busca e filtrar registros dentro de uma planilha?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-003-01",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-003",
    "topic": "Filtros de resultados e pesquisa acadêmica/institucional",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Aplicar um filtro de data nos resultados de busca não dispensa verificar na fonte oficial se um ato normativo está vigente.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Filtrar por data seleciona resultados, mas não valida revogações, versões nem competência da fonte.",
      "Incorreta: Julgar ERRADO confundiria filtrar resultados recentes com verificar se o ato oficial foi retificado ou revogado."
    ],
    "explanation": "O item está CERTO. Filtrar resultados por data pode melhorar a localização de páginas recentes, mas não confirma que um ato continue vigente, tenha sido retificado ou se aplique ao caso. Essas informações precisam ser verificadas na fonte oficial competente.",
    "concept": "Filtros de buscadores restringem tipos ou períodos de resultados; bases oficiais e acadêmicas têm finalidades e critérios de cobertura diferentes.",
    "trap": "Julgar ERRADO confundiria filtrar resultados recentes com verificar se o ato oficial foi retificado ou revogado.",
    "examTip": "Não confunda data de publicação ou atualização do resultado com situação jurídica atual do ato.",
    "newExample": "Um regulamento revogado aparece em resultado recente porque uma página antiga foi atualizada.",
    "challenge": "Qual documento ou informação deve ser consultado para verificar se um ato foi substituído?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-003-02",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-003",
    "topic": "Filtros de resultados e pesquisa acadêmica/institucional",
    "type": "classica",
    "difficulty": "media",
    "stem": "Para confirmar a data de uma retificação de edital, qual fonte deve receber prioridade?",
    "options": [
      "A publicação oficial do órgão responsável e seu histórico de retificações.",
      "A página com maior quantidade de compartilhamentos.",
      "O primeiro comentário de fórum que aparece no buscador.",
      "Um resumo sem autoria nem endereço de origem."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A fonte primária é a referência para confirmar conteúdo, data e alcance das mudanças oficiais.",
      "Incorreta: Popularidade não substitui competência institucional nem documento oficial publicado.",
      "Incorreta: Comentários podem orientar a investigação, mas não comprovam alteração de prazo.",
      "Incorreta: A ausência de procedência dificulta confirmar a informação e sua versão vigente."
    ],
    "explanation": "A prioridade é a publicação do órgão responsável, com seu histórico de retificações. Notícias, resumos e reproduções podem ajudar a encontrar o edital, mas não substituem o documento oficialmente publicado quando se trata de prazo ou regra do concurso.",
    "concept": "Filtros de buscadores restringem tipos ou períodos de resultados; bases oficiais e acadêmicas têm finalidades e critérios de cobertura diferentes.",
    "trap": "Popularidade não substitui competência institucional nem documento oficial publicado.",
    "examTip": "Para edital retificado, confira versão, data e arquivo oficial antes de estudar a redação anterior.",
    "newExample": "Uma candidata lê notícias sobre nova prova e confere diretamente a retificação assinada e publicada.",
    "challenge": "Que evidências permitiriam diferenciar uma notícia sobre o edital do próprio ato de alteração?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-003-03",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-003",
    "topic": "Filtros de resultados e pesquisa acadêmica/institucional",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São práticas adequadas de pesquisa em bases acadêmicas e institucionais, EXCETO:",
    "options": [
      "Identificar a natureza do texto antes de citá-lo.",
      "Verificar autoria, instituição e data da publicação.",
      "Comparar resumos com documentos primários quando a decisão exigir precisão.",
      "Tratar o filtro “último mês” como prova absoluta de vigência da norma."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Um artigo explicativo e uma norma oficial têm funções e autoridade distintas.",
      "Incorreta: A procedência e o contexto temporal ajudam a avaliar a pertinência da fonte.",
      "Incorreta: A fonte primária permite conferir trechos, condicionantes e atualizações omitidas em resumos.",
      "Correta: O filtro não substitui análise de revogações, retificações e atos oficiais."
    ],
    "explanation": "A alternativa EXCETO é tratar o filtro “último mês” como prova de vigência. O mecanismo filtra resultados exibidos segundo critérios de data, mas não verifica revogações, substituições ou interpretações jurídicas posteriores.",
    "concept": "Filtros de buscadores restringem tipos ou períodos de resultados; bases oficiais e acadêmicas têm finalidades e critérios de cobertura diferentes.",
    "trap": "Um artigo explicativo e uma norma oficial têm funções e autoridade distintas.",
    "examTip": "Em questões sobre vigência, a data do mecanismo de busca é apenas pista; a confirmação é documental.",
    "newExample": "Uma pessoa localiza texto sobre procedimentos de 2024 e consulta a norma de 2026 antes de orientar a equipe.",
    "challenge": "Por que o ano do artigo científico não define a versão vigente de um procedimento administrativo?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-003-04",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-003",
    "topic": "Filtros de resultados e pesquisa acadêmica/institucional",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe: 1. Portal oficial; 2. Base acadêmica; 3. Filtro por período; 4. Notícia/resumo. A. Resultado limitado no tempo exibido; B. Interpretação secundária; C. Publicações da instituição; D. Estudos científicos.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–D; 2–C; 3–B; 4–A.",
      "1–B; 2–D; 3–A; 4–C.",
      "1–C; 2–D; 3–A; 4–B."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Base acadêmica não equivale ao filtro temporal; este não é repositório de artigos.",
      "Incorreta: Artigos acadêmicos e atos oficiais não são a mesma fonte, e filtro não é notícia.",
      "Incorreta: O portal oficial não se reduz a comentário secundário, e notícia não substitui documento do órgão.",
      "Correta: Portais publicam atos e conteúdos do órgão, bases reúnem estudos, filtros selecionam resultados, resumos interpretam."
    ],
    "explanation": "O mapeamento 1–C; 2–D; 3–A; 4–B distingue a origem institucional de documentos, os estudos científicos, a limitação temporal de resultados e os textos secundários de interpretação. Cada fonte serve a uma finalidade e deve ser avaliada conforme essa finalidade.",
    "concept": "Filtros de buscadores restringem tipos ou períodos de resultados; bases oficiais e acadêmicas têm finalidades e critérios de cobertura diferentes.",
    "trap": "Base acadêmica não equivale ao filtro temporal; este não é repositório de artigos.",
    "examTip": "Para confirmar edital, priorize o portal oficial; para estudar uma hipótese, uma base acadêmica pode oferecer pesquisa pertinente.",
    "newExample": "A secretaria consulta norma no portal oficial e estudos sobre o tema em repositório acadêmico.",
    "challenge": "Qual fonte escolher para verificar a redação literal de uma portaria em vigor?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-004-01",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-004",
    "topic": "Verificação de autoria, data e credibilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Cinco sites que repetem a mesma notícia sem checagem própria equivalem necessariamente a cinco confirmações independentes da informação.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Julgar CERTO contaria cópias da mesma notícia como verificações independentes, sem investigar a fonte original.",
      "Correta: Reproduções podem copiar uma única fonte; independência exige verificação própria e procedência identificável."
    ],
    "explanation": "O item está ERRADO. Cinco páginas podem simplesmente reproduzir uma única notícia sem verificação independente. O número de cópias não multiplica automaticamente a evidência; é necessário identificar origem, documentos e eventuais confirmações autônomas.",
    "concept": "Credibilidade exige verificar procedência, competência da fonte, atualidade, evidências e coerência com outros registros confiáveis.",
    "trap": "Julgar CERTO contaria cópias da mesma notícia como verificações independentes, sem investigar a fonte original.",
    "examTip": "Ao comparar fontes, rastreie a publicação original antes de contar republicações como evidência separada.",
    "newExample": "Uma mensagem sobre prorrogação é replicada por perfis distintos, todos citando a mesma captura sem fonte.",
    "challenge": "Como localizar evidência independente antes de mudar o prazo de uma atividade?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-004-02",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-004",
    "topic": "Verificação de autoria, data e credibilidade",
    "type": "vf",
    "difficulty": "media",
    "stem": "Julgue: I. Domínio real e autoria podem ajudar a conferir origem de informação. II. Uma imagem com brasão substitui a publicação oficial. III. Fontes que apenas copiam a mesma mensagem podem não ser independentes. Qual sequência está correta?",
    "options": [
      "F – V – V.",
      "V – F – V.",
      "V – V – F.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A procedência do domínio e a autoria são sinais úteis, e brasão não substitui fonte primária.",
      "Correta: Verificação de domínio/autoria e independência importa; brasão reproduzido não autentica publicação.",
      "Incorreta: Um brasão pode ser copiado, enquanto reprodução de notícia não comprova checagem independente.",
      "Incorreta: A segunda proposição atribui a elemento visual autenticidade documental que ele não garante."
    ],
    "explanation": "A sequência é V–F–V. Domínio e autoria ajudam a examinar procedência; um brasão pode ser copiado e não substitui documento oficial; fontes replicadas podem depender de uma única informação. A checagem deve ser independente da aparência do site.",
    "concept": "Credibilidade exige verificar procedência, competência da fonte, atualidade, evidências e coerência com outros registros confiáveis.",
    "trap": "Um brasão pode ser copiado, enquanto reprodução de notícia não comprova checagem independente.",
    "examTip": "Diferencie identidade visual de autenticidade institucional: confira o endereço e a publicação primária.",
    "newExample": "Uma postagem parece institucional, mas a checagem no site oficial mostra que não há retificação do edital.",
    "challenge": "Por que a ausência de número do ato e URL oficial enfraquece a credibilidade de um aviso?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-004-03",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-004",
    "topic": "Verificação de autoria, data e credibilidade",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "I. Uma página pode indicar atualização recente e trazer norma antiga. II. A competência de quem publicou deve ser examinada. III. Alta popularidade comprova veracidade da informação. Qual alternativa é correta?",
    "options": [
      "Apenas II e III.",
      "Apenas I e III.",
      "I, II e III.",
      "Apenas I e II."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A III é falsa por confundir popularidade com evidência, e I representa possibilidade real.",
      "Incorreta: A autoria competente importa e III continua falsa pelo mesmo problema de falta de validação.",
      "Incorreta: Uma informação muito compartilhada pode ser falsa, logo a terceira proposição não se sustenta.",
      "Correta: Data exibida e competência exigem análise; popularidade isolada não valida o conteúdo."
    ],
    "explanation": "Apenas I e II são verdadeiras. Uma página recém-atualizada pode reproduzir norma antiga, e a competência da fonte precisa ser verificada. Popularidade não comprova correção factual, existência de retificação ou validade jurídica.",
    "concept": "Credibilidade exige verificar procedência, competência da fonte, atualidade, evidências e coerência com outros registros confiáveis.",
    "trap": "A III é falsa por confundir popularidade com evidência, e I representa possibilidade real.",
    "examTip": "Avalie documento, órgão emissor e versão, não apenas número de compartilhamentos ou data da página.",
    "newExample": "Uma portaria revogada aparece em site de grande audiência, mas a publicação oficial mostra norma posterior.",
    "challenge": "Como a data de atualização de página difere da data de vigência de um regulamento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-004-04",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-004",
    "topic": "Verificação de autoria, data e credibilidade",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Ao conferir um comunicado, deve-se verificar ______ e ______; quantidade de republicações não substitui ______.",
    "options": [
      "tamanho do arquivo; tipo de navegador; formatação de cores.",
      "número de curtidas; cor do título; um logotipo bonito.",
      "autoria; data; fonte primária verificável.",
      "posição na busca; resolução da imagem; velocidade de conexão."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: São características técnicas ou visuais que não confirmam a competência de quem anunciou.",
      "Incorreta: Popularidade e aparência não demonstram procedência institucional ou validade normativa.",
      "Correta: Autor, período e documento original permitem avaliar o conteúdo além da repercussão.",
      "Incorreta: A primeira posição e a qualidade da imagem não autenticam a origem do comunicado."
    ],
    "explanation": "As lacunas são autoria, data e fonte primária verificável. Identificar quem publicou e quando ajuda a reconstruir a origem da informação, mas a confirmação deve alcançar o documento ou registro oficial, sem depender do número de reproduções.",
    "concept": "Credibilidade exige verificar procedência, competência da fonte, atualidade, evidências e coerência com outros registros confiáveis.",
    "trap": "A primeira posição e a qualidade da imagem não autenticam a origem do comunicado.",
    "examTip": "Para uma notícia sobre novo procedimento, procure o ato ou comunicado original da instituição.",
    "newExample": "A equipe confere assinatura, data e publicação de uma alteração no portal oficial em vez de repassar uma montagem.",
    "challenge": "Quais elementos permitiriam demonstrar depois como se chegou à conclusão sobre a autenticidade?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-005-01",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-005",
    "topic": "Boas práticas de pesquisa em documentos públicos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em uma situação de rotina administrativa, julgue o item: Registrar a data em que uma página foi consultada é suficiente para comprovar, sem outras verificações, a vigência e a aplicabilidade jurídica de todo o conteúdo nela publicado.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Julgar CERTO concluiria que registrar a consulta estabelece vigência jurídica, quando é preciso verificar o ato e sua versão.",
      "Correta: Data de acesso documenta consulta, mas vigência e competência exigem análise dos atos e atualizações."
    ],
    "explanation": "O item está ERRADO. A data de acesso registra quando o pesquisador consultou a página, mas não determina vigência nem competência jurídica. É necessário identificar o ato, sua versão, eventuais revogações e o alcance aplicável ao contexto.",
    "concept": "Pesquisa administrativa confiável registra fontes, datas de consulta, versões e critérios de seleção sem expor dados pessoais desnecessários.",
    "trap": "Julgar CERTO concluiria que registrar a consulta estabelece vigência jurídica, quando é preciso verificar o ato e sua versão.",
    "examTip": "Rastreabilidade da consulta é necessária, mas não substitui uma verificação jurídica de versão e validade.",
    "newExample": "Uma servidora acessa hoje um manual antigo e descobre norma posterior que alterou o procedimento.",
    "challenge": "Como registrar a referência correta e evitar usar instrução já superada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-005-02",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-005",
    "topic": "Boas práticas de pesquisa em documentos públicos",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe elementos da pesquisa documental: 1. Fonte primária; 2. Data de acesso; 3. Versão do ato; 4. Critério de seleção. A. Quando foi consultado; B. Por que foi escolhido; C. Publicação de referência; D. Qual redação foi analisada.",
    "options": [
      "1–A; 2–C; 3–D; 4–B.",
      "1–D; 2–A; 3–C; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–B; 3–A; 4–D."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Data de acesso não é publicação primária, e fonte oficial não é somente a hora da consulta.",
      "Incorreta: A fonte primária não equivale à versão da redação, embora se relacionem na conferência.",
      "Correta: Fonte primária sustenta conclusão; data registra consulta; versão identifica redação; critério explica escolha.",
      "Incorreta: A versão identifica redação, e o critério de seleção explica por que o documento foi escolhido."
    ],
    "explanation": "A associação 1–C; 2–A; 3–D; 4–B distingue documento de origem, momento da consulta, redação efetivamente analisada e razão da seleção. Esses metadados permitem a outra pessoa reproduzir a pesquisa e entender por que o registro foi utilizado.",
    "concept": "Pesquisa administrativa confiável registra fontes, datas de consulta, versões e critérios de seleção sem expor dados pessoais desnecessários.",
    "trap": "A versão identifica redação, e o critério de seleção explica por que o documento foi escolhido.",
    "examTip": "Ao montar relatório, guarde a fonte oficial e indique se há versão retificada em vez de citar apenas “encontrado na internet”.",
    "newExample": "O setor mantém planilha com assunto, URL, ato, data consultada e observação de eventuais alterações.",
    "challenge": "Que informação adicional documentaria o vínculo entre uma conclusão e um artigo específico da norma?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-005-03",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-005",
    "topic": "Boas práticas de pesquisa em documentos públicos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Uma equipe precisa elaborar orientação interna com base em norma institucional. Qual procedimento produz resultado mais rastreável?",
    "options": [
      "Reproduzir todas as informações pessoais encontradas na busca.",
      "Indicar apenas que o conteúdo foi acessado “recentemente”.",
      "Registrar link oficial, data do ato, versão e trecho utilizado, verificando alterações.",
      "Copiar somente o resumo de uma rede social sem referência."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: Divulgação irrestrita de dados pessoais não é necessária à fundamentação de orientação normativa.",
      "Incorreta: A data vaga não identifica publicação, redação ou competência do documento usado.",
      "Correta: Esses elementos permitem conferir a fonte e revisar a orientação quando houver nova redação.",
      "Incorreta: Resumo sem origem verificável impede controle de versão e conferência do texto normativo."
    ],
    "explanation": "A resposta reúne link oficial, identificação e data do ato, versão ou retificação relevante e trecho utilizado. Essa documentação permite reconstituir o fundamento da orientação e avaliar alterações posteriores sem depender de uma cópia informal.",
    "concept": "Pesquisa administrativa confiável registra fontes, datas de consulta, versões e critérios de seleção sem expor dados pessoais desnecessários.",
    "trap": "Resumo sem origem verificável impede controle de versão e conferência do texto normativo.",
    "examTip": "Em trabalhos administrativos, priorize referências que permitam localizar exatamente a redação usada na decisão.",
    "newExample": "Uma nota técnica cita portaria e artigo, inclui URL oficial e registra a data da consulta à versão vigente.",
    "challenge": "Como atualizar a nota se o órgão publicar retificação posterior?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-13-005-04",
    "moduleId": "INF-13",
    "subtopicId": "INF-13-005",
    "topic": "Boas práticas de pesquisa em documentos públicos",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre pesquisa responsável de documentos administrativos, são boas práticas, EXCETO:",
    "options": [
      "Distinguir norma oficial de comentário explicativo.",
      "Conferir se o documento foi alterado ou substituído.",
      "Registrar data e origem de documentos usados.",
      "Compartilhar dados pessoais desnecessários porque foram encontrados publicamente."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A diferença de natureza das fontes evita tratar interpretação secundária como regra vinculante.",
      "Incorreta: A análise de versões e vigência reduz o risco de aplicar orientação desatualizada.",
      "Incorreta: A anotação permite reconstruir o caminho de verificação e identificar versões.",
      "Correta: Localizar informação não autoriza divulgação indiscriminada de dados sem finalidade legítima."
    ],
    "explanation": "A alternativa EXCETO é compartilhar dados pessoais desnecessários apenas porque estão disponíveis publicamente. A publicidade de um documento não elimina deveres de finalidade e minimização ao reutilizar informações; a equipe deve limitar o compartilhamento ao necessário.",
    "concept": "Pesquisa administrativa confiável registra fontes, datas de consulta, versões e critérios de seleção sem expor dados pessoais desnecessários.",
    "trap": "A diferença de natureza das fontes evita tratar interpretação secundária como regra vinculante.",
    "examTip": "Em pesquisa documental, diferencie acesso legítimo ao dado de republicação indiscriminada em outro contexto.",
    "newExample": "A equipe registra apenas referências essenciais de uma norma, evitando anexar informações pessoais de servidores.",
    "challenge": "Que critérios permitem decidir quais dados são necessários para fundamentar a resposta do setor?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
