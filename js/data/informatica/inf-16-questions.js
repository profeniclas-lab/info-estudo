/** INFO-ESTUDO — INF-16, conteúdo autoral; respeita o contrato original do motor. */
export const INF_16_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-16-001-01",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-001",
    "topic": "Redes LAN, WAN, WLAN e internet",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma LAN pode continuar permitindo acesso a uma impressora local mesmo quando o acesso à internet está indisponível.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A conectividade entre dispositivos de uma rede local pode funcionar independentemente do caminho de saída à internet.",
      "Incorreta: A LAN pode manter serviços internos mesmo sem conexão com redes externas; negar a assertiva confunde disponibilidade de internet com funcionamento da rede local."
    ],
    "explanation": "CERTO: A conectividade entre dispositivos de uma rede local pode funcionar independentemente do caminho de saída à internet. LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "concept": "LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "trap": "Atenção à armadilha: A LAN pode manter serviços internos mesmo sem conexão com redes externas; negar a assertiva confunde disponibilidade de internet com funcionamento da rede local.",
    "examTip": "LAN/WLAN/WAN indicam escopo e meio de conexão; internet é interligação global, não qualquer conexão por Wi-Fi.",
    "newExample": "Durante uma interrupção no link do provedor, os computadores da biblioteca continuam imprimindo em equipamento conectado à rede interna. O serviço local não depende necessariamente da conectividade externa.",
    "challenge": "Se o portal público estiver inacessível, mas as pastas internas abrirem normalmente, o que essa diferença permite concluir sobre LAN e acesso à internet?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-001-02",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-001",
    "topic": "Redes LAN, WAN, WLAN e internet",
    "type": "classica",
    "difficulty": "media",
    "stem": "Computadores de uma escola conseguem acessar arquivos locais, mas nenhum site externo. Qual interpretação é mais adequada?",
    "options": [
      "O Wi-Fi deixa de existir sem acesso à internet.",
      "A rede local pode estar funcional enquanto o serviço de acesso externo apresenta falha.",
      "A comunicação entre todos os equipamentos da LAN necessariamente parou.",
      "A rede virou WAN automaticamente por estar sem acesso a páginas."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Wi-Fi descreve comunicação de rede sem fio, não garantia de conectividade externa.",
      "Correta: A LAN e a conexão à internet são componentes e dependências diferentes.",
      "Incorreta: O acesso a recursos locais demonstra que há conectividade interna.",
      "Incorreta: WAN descreve interligação de redes amplas, não uma condição de falha."
    ],
    "explanation": "Conectividade local e saída para a internet devem ser diagnosticadas separadamente. LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "concept": "LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "trap": "Atenção à armadilha: Wi-Fi descreve comunicação de rede sem fio, não garantia de conectividade externa.",
    "examTip": "LAN/WLAN/WAN indicam escopo e meio de conexão; internet é interligação global, não qualquer conexão por Wi-Fi.",
    "newExample": "Um laboratório usa o servidor interno para consultar arquivos mesmo quando o equipamento de borda perde conexão com o provedor. A equipe separa a verificação da rede local da verificação da saída para redes externas.",
    "challenge": "Como investigar uma falha de acesso a sites sem afirmar que toda a rede da escola está inoperante? Cite um serviço local que ajudaria a delimitar o problema.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-001-03",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-001",
    "topic": "Redes LAN, WAN, WLAN e internet",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Quanto às categorias de rede, julgue: I. WLAN é uma rede local que utiliza comunicação sem fio. II. Toda WAN deve ser pública e irrestrita. III. Internet corresponde a uma interligação global de redes. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "V – F – V.",
      "F – F – V.",
      "V – F – F."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: WAN pode operar em infraestrutura privada ou com controles de acesso.",
      "Correta: WLAN, WAN e internet descrevem atributos diferentes; WAN não exige acesso público.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Wireless LAN é uma forma de LAN com transmissão sem fio.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: A internet é composta de redes interconectadas."
    ],
    "explanation": "Sequência V – F – V. WLAN, WAN e internet descrevem atributos diferentes; WAN não exige acesso público. LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "concept": "LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: WAN pode operar em infraestrutura privada ou com controles de acesso.",
    "examTip": "LAN/WLAN/WAN indicam escopo e meio de conexão; internet é interligação global, não qualquer conexão por Wi-Fi.",
    "newExample": "Uma unidade tem rede sem fio interna para tablets, uma rede institucional entre cidades e acesso à internet. A rede ampla pode ter acesso restrito, e a rede local sem fio continua sendo uma LAN.",
    "challenge": "Uma rede liga exclusivamente três unidades administrativas por conexão contratada e fechada. Por que seu alcance geográfico não implica que seja uma rede pública?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-001-04",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-001",
    "topic": "Redes LAN, WAN, WLAN e internet",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre classificação e funcionamento de redes, as afirmações são corretas, EXCETO:",
    "options": [
      "Wi-Fi conectado comprova que qualquer serviço da internet está acessível.",
      "LAN pode atender computadores no mesmo prédio.",
      "WLAN oferece conexão local sem fio.",
      "WAN pode interligar unidades em cidades distintas."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A associação Wi-Fi pode existir sem saída externa ou sem disponibilidade do serviço remoto.",
      "Incorreta: É um exemplo frequente de abrangência local.",
      "Incorreta: O termo identifica uma LAN baseada em tecnologia sem fio.",
      "Incorreta: Redes de longa distância atendem áreas geográficas maiores."
    ],
    "explanation": "É incorreto igualar associação Wi-Fi à disponibilidade da internet. LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "concept": "LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
    "trap": "Atenção à armadilha: É um exemplo frequente de abrangência local.",
    "examTip": "LAN/WLAN/WAN indicam escopo e meio de conexão; internet é interligação global, não qualquer conexão por Wi-Fi.",
    "newExample": "O notebook mostra que está associado ao Wi-Fi do prédio, mas o site de matrícula permanece fora do ar. A associação à rede sem fio não informa se o DNS, a rota externa ou o serviço de destino funcionam.",
    "challenge": "Que testes conceituais ajudariam a distinguir estar conectado ao ponto de acesso de conseguir utilizar um serviço externo específico?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-002-01",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-002",
    "topic": "Modelos cliente-servidor e ponto a ponto",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: No modelo cliente-servidor, um mesmo computador pode desempenhar papel de cliente em uma operação e de servidor em outra.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cliente e servidor são papéis de comunicação definidos por solicitar ou disponibilizar serviços, não identidades físicas permanentes.",
      "Incorreta: Cliente e servidor descrevem papéis no uso de um serviço; negar que a mesma máquina possa exercer ambos transformaria papéis lógicos em categorias físicas fixas."
    ],
    "explanation": "CERTO: Cliente e servidor são papéis de comunicação definidos por solicitar ou disponibilizar serviços, não identidades físicas permanentes. No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "concept": "No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "trap": "Atenção à armadilha: Cliente e servidor descrevem papéis no uso de um serviço; negar que a mesma máquina possa exercer ambos transformaria papéis lógicos em categorias físicas fixas.",
    "examTip": "Cliente é papel na comunicação, não necessariamente tipo físico; P2P permite papéis distribuídos e cliente-servidor reúne serviços em componentes definidos.",
    "newExample": "Uma estação solicita arquivo a um servidor central e, em outro momento, disponibiliza uma pasta autorizada a outro computador. O papel cliente ou servidor depende da operação analisada, não do nome da máquina.",
    "challenge": "Em uma rede pequena, por que chamar uma estação de “cliente” não prova que ela seja incapaz de oferecer algum recurso autorizado?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-002-02",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-002",
    "topic": "Modelos cliente-servidor e ponto a ponto",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe o papel ou modelo à descrição pertinente: Coluna I: 1. Cliente; 2. Servidor; 3. Ponto a ponto; 4. Cliente-servidor. Coluna II: A. Disponibiliza serviço a solicitantes; B. Organiza requisições a serviços definidos; C. Solicita serviço ou recurso; D. Permite participantes oferecerem recursos diretamente. Escolha a associação correta.",
    "options": [
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–D; 3–A; 4–B."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Cliente corresponde a Solicita serviço ou recurso, não à definição designada pela letra A.",
      "Correta: Os papéis e a arquitetura descrevem relações de prestação e consumo de serviços.",
      "Incorreta: Ponto a ponto corresponde a Permite participantes oferecerem recursos diretamente, não à definição designada pela letra B.",
      "Incorreta: Servidor corresponde a Disponibiliza serviço a solicitantes, não à definição designada pela letra D."
    ],
    "explanation": "Os papéis e a arquitetura descrevem relações de prestação e consumo de serviços. No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "concept": "No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "trap": "Atenção à armadilha: Cliente corresponde a Solicita serviço ou recurso, não à definição designada pela letra A.",
    "examTip": "Cliente é papel na comunicação, não necessariamente tipo físico; P2P permite papéis distribuídos e cliente-servidor reúne serviços em componentes definidos.",
    "newExample": "No atendimento interno, um programa solicita documentos ao servidor; outro aplicativo central recebe os pedidos. Em uma troca direta de arquivos entre participantes, a organização se aproxima do modelo ponto a ponto.",
    "challenge": "Uma equipe pretende compartilhar arquivos sem servidor central e outra quer autenticação uniforme em serviço único. Que características dos modelos P2P e cliente-servidor interessam a cada caso?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-002-03",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-002",
    "topic": "Modelos cliente-servidor e ponto a ponto",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Considere duas formas de compartilhar arquivos: I. Um servidor central pode atender requisições de múltiplos clientes. II. P2P impede que participantes ofereçam arquivos uns aos outros. III. A falha de servidor central pode tornar indisponível um serviço mesmo com a LAN funcionando. Qual combinação é correta?",
    "options": [
      "I, II e III.",
      "Apenas III.",
      "Apenas I.",
      "Apenas I e III."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: No P2P, os participantes podem atuar como fornecedores e consumidores.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O serviço central é característico de arquitetura cliente-servidor.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Disponibilidade do serviço e conectividade local não são idênticas.",
      "Correta: I e III são corretas; P2P admite compartilhamento direto."
    ],
    "explanation": "I e III são corretas; P2P admite compartilhamento direto. No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "concept": "No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva II: No P2P, os participantes podem atuar como fornecedores e consumidores.",
    "examTip": "Cliente é papel na comunicação, não necessariamente tipo físico; P2P permite papéis distribuídos e cliente-servidor reúne serviços em componentes definidos.",
    "newExample": "Um sistema de protocolo roda em servidor central acessado por dezenas de estações. Se o serviço desse servidor falhar, as impressoras locais podem continuar funcionando, embora o sistema de protocolo fique indisponível.",
    "challenge": "Um serviço central parou, mas a rede física continua ativa. Explique por que a falha do serviço não prova a perda de comunicação entre todos os computadores.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-002-04",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-002",
    "topic": "Modelos cliente-servidor e ponto a ponto",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre modelos de rede, são descrições conceitualmente corretas, EXCETO:",
    "options": [
      "Cliente pode ser aplicativo que solicita uma página.",
      "Servidor pode disponibilizar arquivos a usuários autorizados.",
      "Todo cliente é obrigatoriamente computador incapaz de fornecer qualquer serviço.",
      "P2P pode permitir compartilhamento direto entre computadores."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: O papel de cliente depende da operação solicitada.",
      "Incorreta: Servir recursos a clientes é função típica de servidor.",
      "Correta: Um equipamento pode desempenhar diferentes papéis conforme o aplicativo e a operação.",
      "Incorreta: Os pares podem oferecer e consumir recursos."
    ],
    "explanation": "A exceção fixa papel de cliente à máquina de forma absoluta, o que não é correto. No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "concept": "No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
    "trap": "Atenção à armadilha: O papel de cliente depende da operação solicitada.",
    "examTip": "Cliente é papel na comunicação, não necessariamente tipo físico; P2P permite papéis distribuídos e cliente-servidor reúne serviços em componentes definidos.",
    "newExample": "Um computador solicita relatórios a um servidor e também disponibiliza uma impressora compartilhada para a equipe. A mesma máquina alterna papéis de acordo com a aplicação usada.",
    "challenge": "Se uma estação de trabalho disponibilizar uma pasta com permissão de leitura, como isso afeta a afirmação de que clientes nunca oferecem serviços?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-003-01",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-003",
    "topic": "Transmissão cabeada e Wi-Fi",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: A autenticação Wi-Fi por senha elimina interferência e perda de intensidade de sinal provocadas por paredes.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Senha de acesso não elimina atenuação do sinal por paredes nem interferência de rádio; aceitar a afirmação confunde segurança da associação com propriedades físicas do meio.",
      "Correta: A autenticação controla acesso; obstáculos e interferências continuam afetando a propagação de rádio."
    ],
    "explanation": "ERRADO: A autenticação controla acesso; obstáculos e interferências continuam afetando a propagação de rádio. Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "concept": "Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "trap": "Atenção à armadilha: Senha de acesso não elimina atenuação do sinal por paredes nem interferência de rádio; aceitar a afirmação confunde segurança da associação com propriedades físicas do meio.",
    "examTip": "Uma rede Wi-Fi pode estar conectada e lenta por interferências; comunicação cabeada e sem fio diferem no meio e no comportamento físico.",
    "newExample": "Em uma sala separada por paredes espessas, os dispositivos conseguem autenticar-se na rede Wi-Fi, mas a intensidade do sinal diminui. Senha e criptografia não eliminam obstáculos físicos.",
    "challenge": "Uma rede apresenta boa autenticação e cobertura irregular entre salas. Por que trocar a senha não seria, por si só, uma resposta ao problema de propagação do sinal?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-003-02",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-003",
    "topic": "Transmissão cabeada e Wi-Fi",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: em redes Ethernet cabeadas, é comum transmitir dados por ______; nas redes Wi-Fi, o meio empregado é ______.",
    "options": [
      "ondas de rádio; par trançado exclusivo.",
      "fibra óptica obrigatória; cabo coaxial.",
      "ondas de rádio; cabo de fibra exclusivamente.",
      "cabo de par trançado; ondas de rádio."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A opção inverte os meios de transmissão e atribui cabo obrigatório à conexão Wi-Fi.",
      "Incorreta: Ethernet também pode usar par trançado, e Wi-Fi emprega radiofrequência em vez de coaxial até o cliente.",
      "Incorreta: A primeira parte descreve outro meio e Wi-Fi não exige cabo até cada cliente.",
      "Correta: O Ethernet cabeado pode usar pares metálicos e Wi-Fi utiliza sinais de rádio."
    ],
    "explanation": "Cabeamento e transmissão sem fio diferem no meio físico usado para transportar sinais. Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "concept": "Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "trap": "Atenção à armadilha: A opção inverte os meios de transmissão e atribui cabo obrigatório à conexão Wi-Fi.",
    "examTip": "Uma rede Wi-Fi pode estar conectada e lenta por interferências; comunicação cabeada e sem fio diferem no meio e no comportamento físico.",
    "newExample": "A secretaria usa cabeamento de par trançado para conectar desktops ao switch e ondas de rádio para dar acesso aos notebooks por Wi-Fi. São meios de transmissão diferentes que podem coexistir na mesma rede.",
    "challenge": "Em uma mudança de sala, que diferenças de meio físico e de interferência você consideraria ao decidir entre conectar uma estação por cabo ou por Wi-Fi?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-003-03",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-003",
    "topic": "Transmissão cabeada e Wi-Fi",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Sobre meios físicos e qualidade de conexão: I. Distância e paredes podem afetar o sinal Wi-Fi. II. Uso de Wi-Fi elimina toda possibilidade de interferência. III. Má qualidade de cabo e conector pode afetar rede Ethernet cabeada. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "V – F – V.",
      "F – F – V.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: A integridade física do enlace influencia seu funcionamento.",
      "Correta: A qualidade dos enlaces depende do meio e da instalação, tanto no cabo quanto no rádio.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Obstáculos e propagação influenciam a recepção de rádio.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Rádio pode sofrer interferência e disputa de canal."
    ],
    "explanation": "Sequência V – F – V. A qualidade dos enlaces depende do meio e da instalação, tanto no cabo quanto no rádio. Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "concept": "Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: A integridade física do enlace influencia seu funcionamento.",
    "examTip": "Uma rede Wi-Fi pode estar conectada e lenta por interferências; comunicação cabeada e sem fio diferem no meio e no comportamento físico.",
    "newExample": "Uma mesa perto do roteador mantém Wi-Fi estável, enquanto outra, atrás de divisória, perde sinal; em paralelo, um cabo danificado prejudica uma estação conectada por Ethernet.",
    "challenge": "Por que a comparação entre sinal fraco e conector com mau contato ajuda a evitar a conclusão de que toda lentidão decorre do provedor de internet?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-003-04",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-003",
    "topic": "Transmissão cabeada e Wi-Fi",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São conclusões prudentes ao comparar redes cabeadas e sem fio, EXCETO:",
    "options": [
      "Criptografia do Wi-Fi elimina interferência física de outros equipamentos.",
      "Um equipamento fixo pode usar conexão Ethernet cabeada.",
      "A qualidade de sinal Wi-Fi pode variar conforme posição física.",
      "Taxa nominal do Wi-Fi não assegura desempenho constante dos aplicativos."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Criptografia protege dados; não impede fenômenos de rádio como interferência.",
      "Incorreta: A conectividade por cabo é uma opção frequente para estações fixas.",
      "Incorreta: Distância e obstáculos podem modificar as condições do enlace.",
      "Incorreta: O tráfego real depende de condições de rádio e outros fatores."
    ],
    "explanation": "A exceção confunde propriedade de segurança da informação com qualidade física do sinal. Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "concept": "Cabos e rádio transportam dados por meios diferentes; desempenho depende de ambiente, tecnologia, distância e equipamentos.",
    "trap": "Atenção à armadilha: A conectividade por cabo é uma opção frequente para estações fixas.",
    "examTip": "Uma rede Wi-Fi pode estar conectada e lenta por interferências; comunicação cabeada e sem fio diferem no meio e no comportamento físico.",
    "newExample": "Um departamento ativa proteção da rede sem fio, mas continua sofrendo interferência em ambiente com muitos equipamentos eletrônicos. A criptografia protege a comunicação, não a propagação do rádio.",
    "challenge": "Que problemas uma configuração criptográfica adequada pode reduzir e quais aspectos físicos do enlace ainda precisam de avaliação separada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-004-01",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-004",
    "topic": "Taxas de transferência, latência e estabilidade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Uma taxa nominal de 80 Mb/s corresponde a 80 MB/s porque bit e byte são unidades equivalentes.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Um byte equivale a oito bits; aceitar a equivalência de 80 Mb/s com 80 MB/s multiplicaria a taxa em bytes por oito e invalidaria estimativas de transferência.",
      "Correta: Oito bits formam um byte; o teto nominal básico de 80 megabits por segundo é cerca de 10 megabytes por segundo, sem considerar sobrecarga."
    ],
    "explanation": "ERRADO: Oito bits formam um byte; o teto nominal básico de 80 megabits por segundo é cerca de 10 megabytes por segundo, sem considerar sobrecarga. Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "concept": "Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "trap": "Atenção à armadilha: Um byte equivale a oito bits; aceitar a equivalência de 80 Mb/s com 80 MB/s multiplicaria a taxa em bytes por oito e invalidaria estimativas de transferência.",
    "examTip": "Questões costumam cobrar 8 bits por byte e diferenciação entre taxa, latência, perda e instabilidade; declare as unidades usadas.",
    "newExample": "Ao receber oferta de 80 megabits por segundo, o setor confere a unidade antes de comparar com o tamanho de arquivos em megabytes. O valor teórico equivale a 10 megabytes por segundo, antes das sobrecargas.",
    "challenge": "Um arquivo tem 100 MB e a conexão nominal é 80 Mb/s. Qual é o menor tempo teórico para transmitir o arquivo, ignorando overhead, e por que não pode ser calculado usando 80 MB/s?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-004-02",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-004",
    "topic": "Taxas de transferência, latência e estabilidade",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um enlace anuncia 40 Mb/s. Desconsiderando sobrecarga e assumindo unidades decimais, qual é o limite teórico equivalente em MB/s?",
    "options": [
      "5 MB/s.",
      "40 MB/s.",
      "0,5 MB/s.",
      "320 MB/s."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A divisão de 40 megabits por 8 bits por byte resulta em 5 megabytes por segundo.",
      "Incorreta: A resposta confunde megabits e megabytes, omitindo divisão por oito.",
      "Incorreta: O valor não corresponde à relação de oito bits para cada byte.",
      "Incorreta: A multiplicação por oito é inversa à conversão pedida, que vai de bits a bytes."
    ],
    "explanation": "40 ÷ 8 = 5 MB/s é o teto nominal básico, não a taxa real garantida. Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "concept": "Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "trap": "Atenção à armadilha: A resposta confunde megabits e megabytes, omitindo divisão por oito.",
    "examTip": "Questões costumam cobrar 8 bits por byte e diferenciação entre taxa, latência, perda e instabilidade; declare as unidades usadas.",
    "newExample": "Na estimativa para transferir arquivos de um setor, 40 Mb/s são divididos por oito, resultando em 5 MB/s antes das perdas e da sobrecarga dos protocolos.",
    "challenge": "Se um arquivo de 50 MB for transmitido numa taxa constante de 40 Mb/s sem overhead, qual duração teórica você esperaria e o que pode torná-la maior na prática?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-004-03",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-004",
    "topic": "Taxas de transferência, latência e estabilidade",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie medidas de desempenho em redes: I. Latência descreve atraso e costuma ser medida em milissegundos. II. Perda de pacotes é indiferente para aplicações em tempo real. III. Taxa nominal elevada não garante estabilidade da videoconferência. Qual combinação é correta?",
    "options": [
      "Apenas I.",
      "Apenas III.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: Variação de atraso e perdas podem comprometer comunicação.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O tempo de resposta é medida distinta de volume transferido.",
      "Correta: I e III são verdadeiras; perda de pacotes pode comprometer serviços.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Perdas podem prejudicar chamadas e outros serviços sensíveis."
    ],
    "explanation": "I e III são verdadeiras; perda de pacotes pode comprometer serviços. Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "concept": "Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva III: Variação de atraso e perdas podem comprometer comunicação.",
    "examTip": "Questões costumam cobrar 8 bits por byte e diferenciação entre taxa, latência, perda e instabilidade; declare as unidades usadas.",
    "newExample": "Uma reunião por vídeo apresenta atrasos e interrupções, embora o teste de velocidade mostre boa taxa de download. A equipe investiga latência, variação do atraso e perdas, não somente capacidade nominal.",
    "challenge": "Duas conexões têm a mesma taxa em Mb/s, mas só uma suporta chamadas estáveis. Que indicadores além da taxa ajudariam a explicar a diferença?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-004-04",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-004",
    "topic": "Taxas de transferência, latência e estabilidade",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São interpretações corretas sobre indicadores de rede, EXCETO:",
    "options": [
      "Alta latência pode prejudicar chamada mesmo em enlace de boa capacidade.",
      "Perda de pacotes pode gerar interrupções em aplicações.",
      "Mb/s e MB/s representam grandezas por tempo com unidades diferentes.",
      "Latência é o número total de bytes armazenados no disco do servidor."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Atraso afeta interatividade independentemente de parte da capacidade nominal.",
      "Incorreta: Perda e retransmissão podem degradar serviços.",
      "Incorreta: Megabit e megabyte não são equivalentes; 8 bits compõem 1 byte.",
      "Correta: Latência representa atraso de comunicação, não capacidade de armazenamento."
    ],
    "explanation": "A exceção define latência erroneamente como capacidade de armazenamento. Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "concept": "Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
    "trap": "Atenção à armadilha: Atraso afeta interatividade independentemente de parte da capacidade nominal.",
    "examTip": "Questões costumam cobrar 8 bits por byte e diferenciação entre taxa, latência, perda e instabilidade; declare as unidades usadas.",
    "newExample": "Um painel de monitoramento mostra latência de 35 ms; isso indica atraso de comunicação, não a quantidade de arquivos gravados no disco do servidor.",
    "challenge": "Um relatório informa 150 ms de latência e 500 GB de armazenamento. Como distinguir as unidades e a função de cada indicador antes de avaliar o desempenho da rede?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-005-01",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-005",
    "topic": "Topologias e compartilhamento de recursos",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Em topologia física estrela, diversos dispositivos podem estar conectados a um equipamento central como um switch.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: O arranjo em estrela caracteriza ligações dos nós a um ponto comum, sujeito a efeitos de falha desse ponto.",
      "Incorreta: Na estrela física, cada estação pode ligar-se ao switch central por conexão própria; negar essa possibilidade ignora a característica que define a topologia."
    ],
    "explanation": "CERTO: O arranjo em estrela caracteriza ligações dos nós a um ponto comum, sujeito a efeitos de falha desse ponto. Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "concept": "Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "trap": "Atenção à armadilha: Na estrela física, cada estação pode ligar-se ao switch central por conexão própria; negar essa possibilidade ignora a característica que define a topologia.",
    "examTip": "Identifique o elemento central em estrela, as interligações redundantes em malha e a necessidade de permissões no compartilhamento.",
    "newExample": "Computadores do setor de licitações ligam-se por cabos individuais a um switch central, formando uma estrela física. A falha do switch pode atingir diversos pontos, mesmo com cabos de cada estação íntegros.",
    "challenge": "Em uma sala com estações ligadas a equipamento central, qual consequência você esperaria caso apenas um cabo individual falhasse, em comparação com a falha do equipamento central?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-005-02",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-005",
    "topic": "Topologias e compartilhamento de recursos",
    "type": "classica",
    "difficulty": "media",
    "stem": "Dez computadores estão conectados individualmente às portas de um switch comum. Qual topologia física é descrita?",
    "options": [
      "Estrela.",
      "Malha completa.",
      "Anel simples.",
      "Barramento único."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A ligação de cada estação a um ponto central caracteriza topologia em estrela.",
      "Incorreta: Malha completa exigiria interligações entre todos os pares de dispositivos.",
      "Incorreta: Em anel, os dispositivos seguem organização circular, não cada qual ao mesmo ponto central.",
      "Incorreta: Um barramento compartilha meio linear, diferente das ligações individuais descritas."
    ],
    "explanation": "Ligações individuais a elemento central caracterizam estrela na descrição apresentada. Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "concept": "Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "trap": "Atenção à armadilha: Malha completa exigiria interligações entre todos os pares de dispositivos.",
    "examTip": "Identifique o elemento central em estrela, as interligações redundantes em malha e a necessidade de permissões no compartilhamento.",
    "newExample": "Uma planta da rede representa doze mesas, cada uma com conexão própria a um switch no armário. O desenho descreve uma topologia física em estrela, independentemente do aplicativo usado.",
    "challenge": "Um colega chama de barramento uma instalação com várias portas no switch central. Que característica do caminho físico dos cabos refuta essa classificação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-005-03",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-005",
    "topic": "Topologias e compartilhamento de recursos",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Quanto à topologia e ao compartilhamento: I. Uma malha pode apresentar caminhos alternativos de comunicação. II. Compartilhar uma impressora elimina qualquer necessidade de permissões. III. Uma falha no equipamento central de uma estrela pode atingir vários nós. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "V – F – F.",
      "F – F – V.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Serviço e usuários precisam respeitar configuração e acesso.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: Dispositivos dependentes do ponto central podem perder comunicação.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Múltiplas interligações podem criar rotas redundantes.",
      "Correta: Compartilhamento requer configuração e topologia afeta pontos de falha."
    ],
    "explanation": "Sequência V – F – V. Compartilhamento requer configuração e topologia afeta pontos de falha. Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "concept": "Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Serviço e usuários precisam respeitar configuração e acesso.",
    "examTip": "Identifique o elemento central em estrela, as interligações redundantes em malha e a necessidade de permissões no compartilhamento.",
    "newExample": "A rede do campus tem trajetos redundantes entre alguns prédios, enquanto a pequena sala administrativa usa estrela. Compartilhar impressora exige permissões, e a indisponibilidade do nó central impacta a sala.",
    "challenge": "Em uma rede com alternativas de percurso, como a falha de um enlace pode ter efeito diferente daquela ocorrida em uma estrela simples com um único equipamento central?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-16-005-04",
    "moduleId": "INF-16",
    "subtopicId": "INF-16-005",
    "topic": "Topologias e compartilhamento de recursos",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe topologias a descrições: Coluna I: 1. Estrela; 2. Anel; 3. Barramento; 4. Malha. Coluna II: A. Conexões em percurso circular; B. Nós com múltiplas interligações; C. Nós ligados a elemento central; D. Meio compartilhado em linha típica. Escolha a associação correta.",
    "options": [
      "1–C; 2–D; 3–A; 4–B.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D.",
      "1–A; 2–C; 3–D; 4–B."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Anel corresponde a Conexões em percurso circular, não à definição designada pela letra D.",
      "Correta: Os desenhos distinguem ligações centralizadas, circulares, lineares e interligadas.",
      "Incorreta: Barramento corresponde a Meio compartilhado em linha típica, não à definição designada pela letra B.",
      "Incorreta: Estrela corresponde a Nós ligados a elemento central, não à definição designada pela letra A."
    ],
    "explanation": "Os desenhos distinguem ligações centralizadas, circulares, lineares e interligadas. Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "concept": "Topologia descreve organização das ligações; compartilhar recursos exige conectividade e controle de acesso.",
    "trap": "Atenção à armadilha: Anel corresponde a Conexões em percurso circular, não à definição designada pela letra D.",
    "examTip": "Identifique o elemento central em estrela, as interligações redundantes em malha e a necessidade de permissões no compartilhamento.",
    "newExample": "Em um esquema comparativo, barramento tem meio compartilhado, anel forma percurso circular, estrela possui elemento central e malha prevê múltiplas interligações. Os nomes descrevem organização das conexões.",
    "challenge": "Uma equipe recebe diagramas de quatro redes sem identificação. Quais indícios visuais permitem distinguir estrela, anel, barramento e malha sem depender da marca dos equipamentos?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
