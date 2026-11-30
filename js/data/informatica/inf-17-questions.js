/** INFO-ESTUDO — INF-17, conteúdo autoral; respeita o contrato original do motor. */
export const INF_17_QUESTIONS = Object.freeze([
  {
    "id": "Q-INF-17-001-01",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-001",
    "topic": "Modem, roteador, switch e ponto de acesso",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Um único equipamento físico pode reunir funções de switch, roteador e ponto de acesso sem que esses conceitos tenham a mesma finalidade.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Aparelhos integrados podem exercer comutação local, roteamento entre redes e associação Wi-Fi, que continuam funções distintas.",
      "Incorreta: Um único aparelho comercial pode combinar comutação, roteamento e Wi-Fi sem tornar essas operações equivalentes; negá-lo confunde integração física com identidade funcional."
    ],
    "explanation": "CERTO: Aparelhos integrados podem exercer comutação local, roteamento entre redes e associação Wi-Fi, que continuam funções distintas. Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "concept": "Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "trap": "Atenção à armadilha: Um único aparelho comercial pode combinar comutação, roteamento e Wi-Fi sem tornar essas operações equivalentes; negá-lo confunde integração física com identidade funcional.",
    "examTip": "As bancas trocam dispositivo e função: roteador entre redes; switch na LAN; AP para Wi-Fi; modem/terminal para o acesso do provedor.",
    "newExample": "O equipamento da pequena unidade tem portas para computadores, distribui Wi-Fi e encaminha tráfego para outra rede. Embora estejam na mesma caixa, suas funções de comutação, acesso sem fio e roteamento são distintas.",
    "challenge": "Uma etiqueta comercial diz “roteador Wi-Fi com quatro portas”. Que funções diferentes podem existir nesse aparelho e por que não devem ser definidas apenas pelo seu nome de venda?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-001-02",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-001",
    "topic": "Modem, roteador, switch e ponto de acesso",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe equipamento à função típica: Coluna I: 1. Switch; 2. Roteador; 3. Ponto de acesso; 4. Modem ou terminal de acesso. Coluna II: A. Interliga redes IP e encaminha tráfego entre elas; B. Faz interface com determinada tecnologia do provedor; C. Conecta portas e encaminha quadros em LAN típica; D. Oferece associação de clientes sem fio. Escolha a associação correta.",
    "options": [
      "1–C; 2–A; 3–B; 4–D.",
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–A; 2–C; 3–D; 4–B."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Ponto de acesso corresponde a Oferece associação de clientes sem fio, não à definição designada pela letra B.",
      "Correta: Cada dispositivo tem função principal distinta, embora equipamentos integrados possam reuni-las.",
      "Incorreta: Roteador corresponde a Interliga redes IP e encaminha tráfego entre elas, não à definição designada pela letra D.",
      "Incorreta: Switch corresponde a Conecta portas e encaminha quadros em LAN típica, não à definição designada pela letra A."
    ],
    "explanation": "Cada dispositivo tem função principal distinta, embora equipamentos integrados possam reuni-las. Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "concept": "Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "trap": "Atenção à armadilha: Ponto de acesso corresponde a Oferece associação de clientes sem fio, não à definição designada pela letra B.",
    "examTip": "As bancas trocam dispositivo e função: roteador entre redes; switch na LAN; AP para Wi-Fi; modem/terminal para o acesso do provedor.",
    "newExample": "No novo prédio, um switch conecta desktops, o ponto de acesso atende tablets, o roteador liga sub-redes e o terminal do provedor faz a interface com o serviço contratado.",
    "challenge": "Se o Wi-Fi funciona, mas a saída para a rede externa falha, por que é útil reconhecer separadamente os papéis de ponto de acesso, roteador e terminal do provedor?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-001-03",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-001",
    "topic": "Modem, roteador, switch e ponto de acesso",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Julgue dispositivos de uma rede: I. Roteador pode estabelecer comunicação entre sub-redes. II. Ponto de acesso sempre realiza tradução de endereços e substitui qualquer roteador. III. Um único aparelho comercial pode integrar switch, AP e roteador. Assinale a sequência V/F correta.",
    "options": [
      "V – F – F.",
      "V – F – V.",
      "F – F – V.",
      "V – V – V."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: Equipamentos combinados são comuns em redes pequenas.",
      "Correta: O nome da caixa não substitui análise das funções de rede.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Roteamento encaminha tráfego entre redes IP.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: AP puro oferece acesso sem fio sem precisar realizar funções de roteamento e NAT."
    ],
    "explanation": "Sequência V – F – V. O nome da caixa não substitui análise das funções de rede. Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "concept": "Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: Equipamentos combinados são comuns em redes pequenas.",
    "examTip": "As bancas trocam dispositivo e função: roteador entre redes; switch na LAN; AP para Wi-Fi; modem/terminal para o acesso do provedor.",
    "newExample": "Uma unidade usa aparelho integrado que oferece Wi-Fi e roteamento entre redes; outra usa ponto de acesso dedicado apenas para associar clientes sem fio. A integração física não torna os serviços equivalentes.",
    "challenge": "Como avaliar a frase “todo ponto de acesso substitui qualquer roteador” considerando redes que usam AP dedicado sem tradução de endereços?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-001-04",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-001",
    "topic": "Modem, roteador, switch e ponto de acesso",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Sobre funções de equipamentos, está correta a associação, EXCETO:",
    "options": [
      "Switch típico — comunicação entre dispositivos da LAN.",
      "Ponto de acesso — associação de clientes por Wi-Fi.",
      "Roteador — encaminhamento entre redes IP.",
      "Switch comum — roteia obrigatoriamente pacotes entre sub-redes IP sem qualquer função adicional."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: O switch oferece comutação local de quadros.",
      "Incorreta: AP oferece infraestrutura de conexão sem fio.",
      "Incorreta: Roteadores conectam redes ou sub-redes diferentes.",
      "Correta: Switch de camada 2 encaminha quadros locais; roteamento entre sub-redes depende de dispositivo ou função de camada 3."
    ],
    "explanation": "É incorreto atribuir funções de aplicação e gestão documental a um modem. Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "concept": "Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
    "trap": "Atenção à armadilha: O switch oferece comutação local de quadros.",
    "examTip": "As bancas trocam dispositivo e função: roteador entre redes; switch na LAN; AP para Wi-Fi; modem/terminal para o acesso do provedor.",
    "newExample": "Uma sala dispõe de switch Ethernet convencional para conectar estações da mesma LAN e de roteador para encaminhar pacotes entre redes. O switch comum não assume obrigatoriamente o roteamento de camada 3.",
    "challenge": "Ao desenhar a rede, qual equívoco pode ocorrer se alguém atribuir a todo switch a função de gateway, sem verificar as capacidades específicas do equipamento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-002-01",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-002",
    "topic": "Endereço IP, endereço MAC e gateway",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: O endereço MAC de uma interface é o mesmo conceito que o endereço IP utilizado para comunicação entre redes.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: MAC identifica uma interface no contexto de enlace, enquanto IP participa do endereçamento lógico e do roteamento; aceitar que são o mesmo conceito apaga essa distinção.",
      "Correta: MAC atua no endereçamento de enlace; IP fornece endereçamento lógico para comunicação e roteamento entre redes."
    ],
    "explanation": "ERRADO: MAC atua no endereçamento de enlace; IP fornece endereçamento lógico para comunicação e roteamento entre redes. IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "concept": "IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "trap": "Atenção à armadilha: MAC identifica uma interface no contexto de enlace, enquanto IP participa do endereçamento lógico e do roteamento; aceitar que são o mesmo conceito apaga essa distinção.",
    "examTip": "Separe identificador de enlace (MAC), endereço lógico para redes (IP), limite de sub-rede (prefixo) e saída para outras redes (gateway).",
    "newExample": "Um computador apresenta um endereço IP para comunicação lógica e um endereço MAC de sua interface de rede. Eles cumprem papéis diferentes, ainda que ambos apareçam nos dados de configuração do dispositivo.",
    "challenge": "Por que registrar apenas o MAC de uma estação não basta, em uma situação comum, para determinar por qual endereço IP ela alcançará um servidor em outra sub-rede?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-002-02",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-002",
    "topic": "Endereço IP, endereço MAC e gateway",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um computador alcança impressora da mesma sub-rede, mas não consegue acessar servidor em outra rede. Qual configuração deve ser investigada?",
    "options": [
      "A configuração de atalho do Explorador de Arquivos.",
      "Exclusivamente a resolução do servidor DNS local.",
      "Somente a permissão de uso da impressora local.",
      "Gateway padrão e rotas utilizadas."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: Atalhos de arquivos não constituem rota IP para destinos externos à sub-rede.",
      "Incorreta: DNS resolve nomes, mas o cenário de acesso a redes distintas também exige investigar o roteamento e o gateway.",
      "Incorreta: Permissão de impressão não substitui encaminhamento de pacotes a redes diferentes.",
      "Correta: O gateway fornece caminho para destinos fora da sub-rede local."
    ],
    "explanation": "Acesso local preservado e falha externa tornam gateway e rotas hipóteses relevantes. IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "concept": "IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "trap": "Atenção à armadilha: Atalhos de arquivos não constituem rota IP para destinos externos à sub-rede.",
    "examTip": "Separe identificador de enlace (MAC), endereço lógico para redes (IP), limite de sub-rede (prefixo) e saída para outras redes (gateway).",
    "newExample": "A recepção imprime em equipamento da própria rede, mas não abre o sistema de patrimônio de outra sub-rede. A equipe examina gateway e rotas antes de atribuir o problema à impressora ou à placa de rede.",
    "challenge": "Que evidência diferencia uma falha de acesso a destinos externos da falha de comunicação com dispositivos locais, e qual configuração lógica merece prioridade na investigação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-002-03",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-002",
    "topic": "Endereço IP, endereço MAC e gateway",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Analise endereçamento e encaminhamento: I. Prefixo ou máscara ajuda a identificar o alcance lógico da sub-rede. II. MAC substitui endereçamento IP no encaminhamento usual entre redes distintas. III. Gateway padrão pode ser utilizado para enviar pacotes a destinos externos à sub-rede. Qual combinação é correta?",
    "options": [
      "Apenas III.",
      "Apenas I e III.",
      "Apenas I.",
      "I, II e III."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: A máscara delimita parte de rede do endereço.",
      "Correta: I e III são verdadeiras; IP e MAC têm funções diferentes.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A saída para outra rede costuma passar por roteador designado.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: MAC é associado ao enlace local e não equivale a IP entre redes."
    ],
    "explanation": "I e III são verdadeiras; IP e MAC têm funções diferentes. IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "concept": "IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva I: A máscara delimita parte de rede do endereço.",
    "examTip": "Separe identificador de enlace (MAC), endereço lógico para redes (IP), limite de sub-rede (prefixo) e saída para outras redes (gateway).",
    "newExample": "A máscara de sub-rede define quais endereços são tratados como locais; para alcançar uma rede externa, a estação pode usar o gateway configurado. O MAC não substitui o endereçamento IP inter-redes.",
    "challenge": "Se dois computadores têm endereços IP aparentemente semelhantes, como o prefixo da rede ajuda a determinar se precisam recorrer ao roteador para comunicar-se?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-002-04",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-002",
    "topic": "Endereço IP, endereço MAC e gateway",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Complete: o identificador lógico usado no roteamento entre redes é o endereço ______; a saída típica para uma rede externa é o ______.",
    "options": [
      "URL; switch de acesso.",
      "IP; gateway padrão.",
      "DNS; máscara de sub-rede.",
      "MAC; servidor DNS."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: URL identifica recurso, e switch de acesso não é necessariamente saída roteada entre sub-redes.",
      "Correta: IP participa do roteamento e o gateway encaminha tráfego destinado a outras redes.",
      "Incorreta: DNS resolve nomes e máscara delimita sub-rede, sem funcionar como gateway.",
      "Incorreta: MAC endereça enlaces locais e DNS resolve nomes; nenhum deles substitui o gateway de outra rede."
    ],
    "explanation": "IP e gateway ocupam papéis diferentes: identificação lógica e encaminhamento para outras redes. IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "concept": "IP participa do endereçamento e roteamento em redes; MAC identifica interface em enlace local; gateway é saída para outras redes.",
    "trap": "Atenção à armadilha: URL identifica recurso, e switch de acesso não é necessariamente saída roteada entre sub-redes.",
    "examTip": "Separe identificador de enlace (MAC), endereço lógico para redes (IP), limite de sub-rede (prefixo) e saída para outras redes (gateway).",
    "newExample": "Um notebook recebe endereço IP e máscara de rede e utiliza um gateway padrão para alcançar serviços externos ao segmento local. A interface pode ter MAC sem que ele determine sozinho a rota entre redes.",
    "challenge": "Uma estação conecta-se à rede local, mas não alcança outro campus. Que papel têm o endereço IP e o gateway na explicação desse comportamento?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-003-01",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-003",
    "topic": "DNS, DHCP e atribuição de endereços",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: O DHCP tem como função principal traduzir nomes de domínio para endereços IP, enquanto o DNS distribui endereços aos dispositivos.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A proposição inverte as funções: DHCP entrega configuração de rede, e DNS auxilia na resolução de nomes; aceitá-la trocaria atribuição de IP por resolução de domínio.",
      "Correta: A atribuição de configuração de rede é papel do DHCP; DNS realiza resolução de nomes e registros."
    ],
    "explanation": "ERRADO: A atribuição de configuração de rede é papel do DHCP; DNS realiza resolução de nomes e registros. DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "concept": "DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "trap": "Atenção à armadilha: A proposição inverte as funções: DHCP entrega configuração de rede, e DNS auxilia na resolução de nomes; aceitá-la trocaria atribuição de IP por resolução de domínio.",
    "examTip": "DHCP pode entregar configuração; DNS resolve nomes. Ambos podem coexistir no mesmo aparelho sem serem equivalentes.",
    "newExample": "Ao iniciar, uma estação recebe IP, máscara e gateway de um serviço DHCP. Depois, quando o usuário informa o nome de um portal, um resolvedor DNS ajuda a obter o endereço correspondente.",
    "challenge": "Um colega afirma que a falta de DNS impede necessariamente a atribuição automática de IP. Como distinguir as funções e identificar o que pode continuar funcionando?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-003-02",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-003",
    "topic": "DNS, DHCP e atribuição de endereços",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Complete: ao receber endereço IP e gateway automaticamente, o cliente geralmente usa ______; para descobrir endereço associado a nome de host, usa ______.",
    "options": [
      "HTTP; FTP.",
      "DNS; DHCP.",
      "DHCP; DNS.",
      "SMTP; IMAP."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: HTTP e FTP não correspondem a atribuição de IP e resolução de nomes.",
      "Incorreta: A opção troca as funções: DNS não é o serviço usual de concessão de IP.",
      "Correta: DHCP atribui parâmetros de rede e DNS resolve nomes para registros apropriados.",
      "Incorreta: São protocolos de correio, não as funções solicitadas de rede."
    ],
    "explanation": "A atribuição automática pode usar DHCP, enquanto a consulta de nome pode usar DNS. DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "concept": "DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "trap": "Atenção à armadilha: HTTP e FTP não correspondem a atribuição de IP e resolução de nomes.",
    "examTip": "DHCP pode entregar configuração; DNS resolve nomes. Ambos podem coexistir no mesmo aparelho sem serem equivalentes.",
    "newExample": "No laboratório, o cliente recebe configuração de rede automaticamente por DHCP e consulta DNS para localizar o serviço de biblioteca pelo nome. A disponibilidade de uma função não garante a outra.",
    "challenge": "Uma estação tem IP válido e abre um serviço pelo endereço numérico, mas não pelo nome. Qual serviço se torna suspeito e por quê?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-003-03",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-003",
    "topic": "DNS, DHCP e atribuição de endereços",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Considere problemas de configuração e resolução: I. DNS pode resolver um nome de host para registro contendo endereço IP. II. DHCP e DNS são o mesmo serviço porque às vezes funcionam no mesmo equipamento. III. Um cliente pode ter IP válido e ainda enfrentar falha de resolução de nomes. Assinale a sequência V/F correta.",
    "options": [
      "V – V – V.",
      "F – F – V.",
      "V – F – F.",
      "V – F – V."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Coexistir fisicamente não elimina distinção entre protocolos.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Resolução de nomes é função importante do DNS.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: Conectividade IP e disponibilidade DNS podem divergir.",
      "Correta: DNS e DHCP são serviços distintos e podem falhar de modo independente."
    ],
    "explanation": "Sequência V – F – V. DNS e DHCP são serviços distintos e podem falhar de modo independente. DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "concept": "DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Coexistir fisicamente não elimina distinção entre protocolos.",
    "examTip": "DHCP pode entregar configuração; DNS resolve nomes. Ambos podem coexistir no mesmo aparelho sem serem equivalentes.",
    "newExample": "Um computador continua com a configuração de endereço correta, embora não consiga resolver o nome do portal interno. O mesmo equipamento do prédio pode hospedar DHCP e DNS, mas isso não os transforma no mesmo serviço.",
    "challenge": "Se DHCP e DNS estiverem instalados no mesmo servidor físico, como você demonstraria que uma falha de resolução de nomes pode ocorrer sem anular o IP já atribuído?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-003-04",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-003",
    "topic": "DNS, DHCP e atribuição de endereços",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Em uma situação de organização do trabalho administrativo: São associações corretas entre sintoma e hipótese, EXCETO:",
    "options": [
      "IP obtido automaticamente — verificar concessão DHCP conforme configuração.",
      "DNS indisponível — comprovação definitiva de que todos os cabos Ethernet estão rompidos.",
      "Nome de portal não resolve — investigar DNS.",
      "Gateway incorreto — possível falha de acesso a redes externas."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: DHCP pode fornecer endereço e parâmetros em redes configuradas para isso.",
      "Correta: Falha de nomes não demonstra necessariamente rompimento físico ou perda total da LAN.",
      "Incorreta: DNS é uma hipótese relevante quando o acesso por nome falha.",
      "Incorreta: O gateway pode orientar pacotes destinados a outras redes."
    ],
    "explanation": "A exceção deduz falha física global a partir de sintoma de DNS. DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "concept": "DNS resolve nomes e fornece registros associados; DHCP pode atribuir IP, máscara, gateway e servidores DNS automaticamente.",
    "trap": "Atenção à armadilha: DHCP pode fornecer endereço e parâmetros em redes configuradas para isso.",
    "examTip": "DHCP pode entregar configuração; DNS resolve nomes. Ambos podem coexistir no mesmo aparelho sem serem equivalentes.",
    "newExample": "Um usuário consegue acessar serviço por IP, mas não por nome. Isso sugere investigar resolução DNS, não concluir que todos os cabos de rede foram rompidos; outras conexões podem seguir funcionando.",
    "challenge": "O diagnóstico informa DNS indisponível, mas a impressão na LAN permanece normal. Qual parte da afirmação “todos os cabos estão rompidos” é logicamente incompatível com as evidências?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-004-01",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-004",
    "topic": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: O IMAP é o protocolo principal usado para transportar mensagens de correio entre servidores, enquanto SMTP é usado para sincronizar pastas remotas.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: A proposição troca os papéis: SMTP atua no envio/transporte de mensagens, e IMAP no acesso e sincronização da caixa; considerá-la correta inverteria os serviços.",
      "Correta: SMTP é usado no envio e transporte de e-mail; IMAP permite acesso e sincronização de mensagens mantidas no servidor."
    ],
    "explanation": "ERRADO: SMTP é usado no envio e transporte de e-mail; IMAP permite acesso e sincronização de mensagens mantidas no servidor. SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "concept": "SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "trap": "Atenção à armadilha: A proposição troca os papéis: SMTP atua no envio/transporte de mensagens, e IMAP no acesso e sincronização da caixa; considerá-la correta inverteria os serviços.",
    "examTip": "Questões pedem função: SMTP envia, IMAP acessa/sincroniza, FTP transfere, HTTPS protege HTTP com TLS; segurança depende da configuração real.",
    "newExample": "Na configuração de correio eletrônico, o cliente usa IMAP para consultar pastas da caixa e SMTP para enviar a mensagem. Trocar seus papéis causa interpretação incorreta do fluxo de e-mail.",
    "challenge": "Se alguém consegue ler mensagens antigas no cliente, mas falha ao enviar novas, por que é necessário investigar o serviço de envio separadamente do acesso IMAP?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-004-02",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-004",
    "topic": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Relacione protocolo à função mais comum: Coluna I: 1. SMTP; 2. IMAP; 3. FTP tradicional; 4. HTTPS. Coluna II: A. Acesso e sincronização de mensagens; B. HTTP protegido por TLS; C. Envio e transporte de e-mail; D. Transferência de arquivos sem proteção criptográfica nativa. Escolha a associação correta.",
    "options": [
      "1–C; 2–A; 3–D; 4–B.",
      "1–C; 2–D; 3–A; 4–B.",
      "1–A; 2–C; 3–D; 4–B.",
      "1–C; 2–A; 3–B; 4–D."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Cada protocolo está ligado a uma função; HTTPS não é sinônimo de serviço de correio nem de FTP.",
      "Incorreta: IMAP corresponde a Acesso e sincronização de mensagens, não à definição designada pela letra D.",
      "Incorreta: SMTP corresponde a Envio e transporte de e-mail, não à definição designada pela letra A.",
      "Incorreta: FTP tradicional corresponde a Transferência de arquivos sem proteção criptográfica nativa, não à definição designada pela letra B."
    ],
    "explanation": "Cada protocolo está ligado a uma função; HTTPS não é sinônimo de serviço de correio nem de FTP. SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "concept": "SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "trap": "Atenção à armadilha: IMAP corresponde a Acesso e sincronização de mensagens, não à definição designada pela letra D.",
    "examTip": "Questões pedem função: SMTP envia, IMAP acessa/sincroniza, FTP transfere, HTTPS protege HTTP com TLS; segurança depende da configuração real.",
    "newExample": "Um setor envia avisos por SMTP, acessa mensagens com IMAP, consulta páginas via HTTPS e reconhece que FTP tradicional não fornece criptografia nativa. Os protocolos respondem a necessidades diferentes.",
    "challenge": "Uma pessoa confunde transferência de arquivos, sincronização de e-mail e navegação protegida. Como associaria cada tarefa ao protocolo correspondente sem assumir que toda comunicação é cifrada?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-004-03",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-004",
    "topic": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Avalie a finalidade de serviços de rede: I. SMTP participa do envio de mensagens de e-mail. II. FTP tradicional oferece, por definição, criptografia de todos os dados transmitidos. III. HTTPS corresponde a HTTP protegido por TLS, segundo configuração do serviço. Qual combinação é correta?",
    "options": [
      "Apenas I.",
      "Apenas III.",
      "Apenas I e III.",
      "I, II e III."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A conexão emprega TLS para proteger tráfego HTTP.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: O protocolo suporta submissão e transporte de correio.",
      "Correta: I e III são corretas; FTP tradicional não oferece criptografia nativa.",
      "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: FTP sem proteção adicional não fornece criptografia nativa."
    ],
    "explanation": "I e III são corretas; FTP tradicional não oferece criptografia nativa. SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "concept": "SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "trap": "Atenção à armadilha: A combinação inclui ou exclui indevidamente a assertiva III: A conexão emprega TLS para proteger tráfego HTTP.",
    "examTip": "Questões pedem função: SMTP envia, IMAP acessa/sincroniza, FTP transfere, HTTPS protege HTTP com TLS; segurança depende da configuração real.",
    "newExample": "Uma página do órgão utiliza HTTPS com TLS, enquanto o envio de e-mail depende de SMTP. Em contrapartida, uma conexão FTP tradicional não é criptografada apenas por receber esse nome.",
    "challenge": "Se um edital exigir transferência segura de arquivos, que suposição sobre FTP tradicional seria incorreta e qual propriedade de HTTPS precisa ser analisada separadamente?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-004-04",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-004",
    "topic": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Ao relacionar protocolos às suas funções, as correspondências a seguir são corretas, EXCETO:",
    "options": [
      "SFTP — o mesmo protocolo que FTP tradicional, bastando adicionar prefixo HTTP.",
      "SMTP — envio ou retransmissão de mensagens de correio.",
      "HTTPS — acesso a recursos HTTP com proteção da conexão via TLS.",
      "IMAP — acesso e sincronização de e-mail mantido no servidor."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: SFTP é protocolo distinto associado a SSH; não é FTP com HTTP ou HTTPS.",
      "Incorreta: SMTP participa do transporte de e-mail.",
      "Incorreta: A sigla indica HTTP transportado sob TLS.",
      "Incorreta: IMAP permite consultar e organizar mensagens do servidor."
    ],
    "explanation": "A exceção confunde SFTP com FTP/HTTPS; SFTP tem arquitetura distinta. SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "concept": "SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
    "trap": "Atenção à armadilha: SMTP participa do transporte de e-mail.",
    "examTip": "Questões pedem função: SMTP envia, IMAP acessa/sincroniza, FTP transfere, HTTPS protege HTTP com TLS; segurança depende da configuração real.",
    "newExample": "Ao escolher tecnologia para mover arquivos, a equipe diferencia FTP tradicional de SFTP, que opera sobre SSH. Acrescentar a sigla HTTP ao nome de um protocolo não transforma seu funcionamento.",
    "challenge": "Um fornecedor afirma que SFTP é simplesmente FTP com um prefixo de nome diferente. Qual diferença conceitual e de protocolo permite contestar a afirmação?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-005-01",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-005",
    "topic": "Diagnóstico básico e situações de conectividade",
    "type": "ce",
    "difficulty": "media",
    "stem": "Em um contexto de trabalho administrativo, julgue o item como CERTO ou ERRADO: Um servidor pode deixar de responder a ping por filtragem de ICMP e ainda oferecer outros serviços de rede.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Correta: A ausência isolada de resposta ICMP não prova desligamento do destino; é necessário combinar indícios de diferentes serviços.",
      "Incorreta: Uma regra de filtragem pode bloquear respostas ICMP sem impedir HTTP ou outros serviços; negar a afirmação atribui ao ping capacidade universal de indicar indisponibilidade."
    ],
    "explanation": "CERTO: A ausência isolada de resposta ICMP não prova desligamento do destino; é necessário combinar indícios de diferentes serviços. Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "concept": "Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "trap": "Atenção à armadilha: Uma regra de filtragem pode bloquear respostas ICMP sem impedir HTTP ou outros serviços; negar a afirmação atribui ao ping capacidade universal de indicar indisponibilidade.",
    "examTip": "Diagnostique por escopo: enlace, IP/gateway, DNS, aplicação e autorização; um único teste raramente confirma causa definitiva.",
    "newExample": "Um serviço web atende normalmente às requisições, mesmo quando seu administrador bloqueia respostas ICMP a ping. A ausência de resposta ao teste não prova, isoladamente, que o servidor está desligado.",
    "challenge": "Um computador não responde a ping, mas sua página institucional continua acessível. Que conclusão deve ser evitada e que evidência é mais diretamente ligada ao serviço que se deseja usar?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-005-02",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-005",
    "topic": "Diagnóstico básico e situações de conectividade",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um funcionário abre outros portais normalmente, mas o sistema de protocolo retorna mensagem de acesso negado. Qual hipótese é mais pertinente?",
    "options": [
      "Alterar imediatamente o endereço DNS de toda a rede institucional.",
      "Verificar autenticação, autorização e disponibilidade específica do sistema.",
      "Remover políticas de acesso e autenticação de usuários para liberar a aplicação.",
      "Reiniciar todos os switches da LAN antes de conferir o serviço específico."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: O erro de autorização específica não sustenta uma mudança global de resolução de nomes.",
      "Correta: Acesso negado aponta possível questão de permissões ou serviço específico, não necessariamente queda geral da rede.",
      "Incorreta: O acesso negado exige conferir as permissões válidas, não eliminar o controle de acesso.",
      "Incorreta: Outros recursos de rede estão funcionando, e a indisponibilidade da aplicação pode ter causa própria."
    ],
    "explanation": "Diagnóstico começa pelo escopo do problema e pelo erro concreto da aplicação. Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "concept": "Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "trap": "Atenção à armadilha: O erro de autorização específica não sustenta uma mudança global de resolução de nomes.",
    "examTip": "Diagnostique por escopo: enlace, IP/gateway, DNS, aplicação e autorização; um único teste raramente confirma causa definitiva.",
    "newExample": "A servidora consegue acessar outros portais e recebe “acesso negado” apenas no sistema de protocolo. O setor verifica sua conta e as permissões do sistema antes de atribuir o problema ao link de internet.",
    "challenge": "Que dados você reuniria para distinguir falha de autenticação ou autorização de um problema geral de conectividade, sem tentar contornar permissões do sistema?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-005-03",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-005",
    "topic": "Diagnóstico básico e situações de conectividade",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Sobre interpretação de sintomas de rede: I. Acesso à impressora local não comprova, sozinho, acesso à internet. II. Falha de ping é prova suficiente de que o destino está desligado. III. Comparar falhas de um usuário com as de vários ajuda a delimitar o problema. Assinale a sequência V/F correta.",
    "options": [
      "V – F – V.",
      "F – F – V.",
      "V – F – F.",
      "V – V – V."
    ],
    "answer": 0,
    "optionComments": [
      "Correta: Diagnosticar requer combinar indícios; ping sozinho não é prova conclusiva.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: LAN e saída externa são dependências diferentes.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: Diferenças de escopo orientam o diagnóstico.",
      "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Bloqueios de ICMP podem impedir resposta sem desligar servidor."
    ],
    "explanation": "Sequência V – F – V. Diagnosticar requer combinar indícios; ping sozinho não é prova conclusiva. Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "concept": "Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: LAN e saída externa são dependências diferentes.",
    "examTip": "Diagnostique por escopo: enlace, IP/gateway, DNS, aplicação e autorização; um único teste raramente confirma causa definitiva.",
    "newExample": "Uma unidade imprime localmente, mas não acessa portal externo. Em outra situação, só um usuário falha na autenticação, enquanto os colegas conseguem entrar. Comparar a extensão do sintoma orienta o diagnóstico.",
    "challenge": "Por que saber se a falha ocorre em uma pessoa, em uma sala ou em todos os setores é mais informativo do que declarar indisponibilidade total após um único teste malsucedido?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-17-005-04",
    "moduleId": "INF-17",
    "subtopicId": "INF-17-005",
    "topic": "Diagnóstico básico e situações de conectividade",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "São etapas prudentes de um diagnóstico básico em órgão público, EXCETO:",
    "options": [
      "Registrar mensagem de erro, horário e alcance da falha.",
      "Alterar simultaneamente roteador, firewall e DNS sem autorização para acelerar testes.",
      "Comparar funcionamento de rede local e serviços externos.",
      "Consultar avisos da TI antes de modificar configurações."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta: Evidências permitem diferenciar problema local de incidente abrangente.",
      "Correta: Mudanças indiscriminadas podem causar novos problemas e violar políticas institucionais.",
      "Incorreta: A comparação ajuda a localizar a dependência afetada.",
      "Incorreta: Políticas e comunicados podem explicar indisponibilidade temporária."
    ],
    "explanation": "A exceção é mudar vários componentes críticos sem análise, autorização e registro. Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "concept": "Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
    "trap": "Atenção à armadilha: Evidências permitem diferenciar problema local de incidente abrangente.",
    "examTip": "Diagnostique por escopo: enlace, IP/gateway, DNS, aplicação e autorização; um único teste raramente confirma causa definitiva.",
    "newExample": "Diante de queda intermitente de um sistema, a equipe registra horários, verifica o alcance da falha e encaminha informações ao suporte. Evita modificar roteador, DNS e firewall ao mesmo tempo sem autorização.",
    "challenge": "Uma pessoa propõe mudar três configurações críticas simultaneamente para descobrir a causa de uma instabilidade. Por que a prática prejudica a rastreabilidade e qual procedimento institucional é mais seguro?",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
]);
