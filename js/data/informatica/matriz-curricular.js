// INFO-ESTUDO · Fase C: matriz curricular planejada; não altera os registros ativos do motor.
// A ativação em js/data/modules.js e ajustes de validadores requerem autorização do usuário.
export const MATRIZ_CURRICULAR_INFO = Object.freeze([
  {
    "id": "INF-01",
    "area": "INFO",
    "title": "Fundamentos de informática e representação da informação",
    "priority": "alta",
    "objective": "Distinguir dados, informação, processamento, programas e unidades digitais em situações de trabalho administrativo.",
    "prerequisites": [],
    "subtopics": [
      {
        "id": "INF-01-001",
        "title": "Informática, dados, informação e processamento",
        "priority": "alta"
      },
      {
        "id": "INF-01-002",
        "title": "Hardware, software e firmware: funções e diferenças",
        "priority": "alta"
      },
      {
        "id": "INF-01-003",
        "title": "Programas, aplicativos, arquivos e sistemas operacionais",
        "priority": "alta"
      },
      {
        "id": "INF-01-004",
        "title": "Bits, bytes, unidades de medida e conversões",
        "priority": "alta"
      },
      {
        "id": "INF-01-005",
        "title": "Desempenho: capacidade, velocidade e gargalos",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-02",
    "area": "INFO",
    "title": "Hardware e periféricos de computadores",
    "priority": "alta",
    "objective": "Reconhecer componentes físicos e sua função na entrada, processamento, armazenamento e saída de dados.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-02-001",
        "title": "Processadores, núcleos e execução de instruções",
        "priority": "alta"
      },
      {
        "id": "INF-02-002",
        "title": "Memórias RAM, ROM e cache",
        "priority": "alta"
      },
      {
        "id": "INF-02-003",
        "title": "HDD, SSD, armazenamento interno e externo",
        "priority": "alta"
      },
      {
        "id": "INF-02-004",
        "title": "Periféricos de entrada, saída e dispositivos híbridos",
        "priority": "alta"
      },
      {
        "id": "INF-02-005",
        "title": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-03",
    "area": "INFO",
    "title": "Windows 11 — ambiente e operações básicas",
    "priority": "alta",
    "objective": "Usar corretamente os recursos mais cobrados do Windows 11 e distinguir suas funções.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-03-001",
        "title": "Área de trabalho, janelas, barra de tarefas e menu Iniciar",
        "priority": "alta"
      },
      {
        "id": "INF-03-002",
        "title": "Pesquisa, atalhos, área de transferência e janelas",
        "priority": "alta"
      },
      {
        "id": "INF-03-003",
        "title": "Configurações, contas de usuário e acessibilidade",
        "priority": "alta"
      },
      {
        "id": "INF-03-004",
        "title": "Instalação, aplicativos, processos e Gerenciador de Tarefas",
        "priority": "alta"
      },
      {
        "id": "INF-03-005",
        "title": "Atualizações, notificações e recursos de segurança do Windows 11",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-04",
    "area": "INFO",
    "title": "Windows 11 — Explorador de Arquivos e organização",
    "priority": "alta",
    "objective": "Manipular arquivos, pastas e extensões com segurança no Explorador de Arquivos.",
    "prerequisites": [
      "INF-03"
    ],
    "subtopics": [
      {
        "id": "INF-04-001",
        "title": "Explorador de Arquivos: navegação, caminhos e pastas",
        "priority": "alta"
      },
      {
        "id": "INF-04-002",
        "title": "Criar, renomear, selecionar, copiar, mover e excluir",
        "priority": "alta"
      },
      {
        "id": "INF-04-003",
        "title": "Extensões, formatos, propriedades e associações de arquivos",
        "priority": "alta"
      },
      {
        "id": "INF-04-004",
        "title": "Pesquisa, classificação, visualização e organização",
        "priority": "alta"
      },
      {
        "id": "INF-04-005",
        "title": "Lixeira, atalhos, compactação e restauração de arquivos",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-05",
    "area": "INFO",
    "title": "Armazenamento, backup e serviços em nuvem",
    "priority": "alta",
    "objective": "Distinguir armazenamento, sincronização, backup e compartilhamento e escolher procedimentos seguros.",
    "prerequisites": [
      "INF-04"
    ],
    "subtopics": [
      {
        "id": "INF-05-001",
        "title": "Armazenamento local, removível e virtual",
        "priority": "alta"
      },
      {
        "id": "INF-05-002",
        "title": "Cópias de segurança: tipos, periodicidade e retenção",
        "priority": "alta"
      },
      {
        "id": "INF-05-003",
        "title": "Restauração, versões, verificação e perda de dados",
        "priority": "alta"
      },
      {
        "id": "INF-05-004",
        "title": "Nuvem: armazenamento, sincronização e disponibilidade",
        "priority": "alta"
      },
      {
        "id": "INF-05-005",
        "title": "Compartilhamento: links, permissões e colaboração segura",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-06",
    "area": "INFO",
    "title": "Google Documentos — criação e edição",
    "priority": "alta",
    "objective": "Produzir documentos no Google Documentos com edição estruturada.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-06-001",
        "title": "Interface, criação, abertura e nomes de documentos",
        "priority": "alta"
      },
      {
        "id": "INF-06-002",
        "title": "Texto, seleção, edição, copiar e colar",
        "priority": "alta"
      },
      {
        "id": "INF-06-003",
        "title": "Formatação de fonte, parágrafos e estilos",
        "priority": "alta"
      },
      {
        "id": "INF-06-004",
        "title": "Inserção de tabelas, listas, imagens e links",
        "priority": "alta"
      },
      {
        "id": "INF-06-005",
        "title": "Configuração de página, impressão e exportação",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-07",
    "area": "INFO",
    "title": "Google Documentos — revisão e colaboração",
    "priority": "alta",
    "objective": "Revisar documentos e colaborar preservando permissões e histórico.",
    "prerequisites": [
      "INF-06"
    ],
    "subtopics": [
      {
        "id": "INF-07-001",
        "title": "Comentários, sugestões e modo de edição",
        "priority": "alta"
      },
      {
        "id": "INF-07-002",
        "title": "Compartilhamento e níveis de permissão",
        "priority": "alta"
      },
      {
        "id": "INF-07-003",
        "title": "Histórico de versões e recuperação",
        "priority": "alta"
      },
      {
        "id": "INF-07-004",
        "title": "Localizar, substituir e ferramentas de revisão",
        "priority": "alta"
      },
      {
        "id": "INF-07-005",
        "title": "Documentos administrativos: padronização e revisão final",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-08",
    "area": "INFO",
    "title": "Google Planilhas — fundamentos",
    "priority": "alta",
    "objective": "Criar planilhas e compreender células, intervalos e tipos de dados.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-08-001",
        "title": "Planilhas, abas, linhas, colunas e células",
        "priority": "alta"
      },
      {
        "id": "INF-08-002",
        "title": "Endereços, intervalos e referências relativas",
        "priority": "alta"
      },
      {
        "id": "INF-08-003",
        "title": "Entrada e tipos de dados; edição e preenchimento",
        "priority": "alta"
      },
      {
        "id": "INF-08-004",
        "title": "Formatação de números, datas, moedas e percentuais",
        "priority": "alta"
      },
      {
        "id": "INF-08-005",
        "title": "Organização, compartilhamento e proteção básica",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-09",
    "area": "INFO",
    "title": "Google Planilhas — fórmulas e funções",
    "priority": "alta",
    "objective": "Empregar fórmulas e funções frequentes em situações administrativas e verificar resultados.",
    "prerequisites": [
      "INF-08"
    ],
    "subtopics": [
      {
        "id": "INF-09-001",
        "title": "Fórmulas, operadores e ordem de precedência",
        "priority": "alta"
      },
      {
        "id": "INF-09-002",
        "title": "Referências relativas, absolutas e mistas",
        "priority": "alta"
      },
      {
        "id": "INF-09-003",
        "title": "SOMA, MÉDIA, MÍNIMO, MÁXIMO e CONTAGEM",
        "priority": "alta"
      },
      {
        "id": "INF-09-004",
        "title": "SE e condições lógicas; CONT.SE e SOMASE",
        "priority": "alta"
      },
      {
        "id": "INF-09-005",
        "title": "Erros de fórmula, diagnóstico e conferência",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-10",
    "area": "INFO",
    "title": "Google Planilhas — análise, gráficos e impressão",
    "priority": "alta",
    "objective": "Organizar e apresentar dados por filtros, gráficos e configurações de página.",
    "prerequisites": [
      "INF-09"
    ],
    "subtopics": [
      {
        "id": "INF-10-001",
        "title": "Classificação e filtros de dados",
        "priority": "alta"
      },
      {
        "id": "INF-10-002",
        "title": "Validação de dados e formatação condicional",
        "priority": "alta"
      },
      {
        "id": "INF-10-003",
        "title": "Gráficos: seleção do tipo e leitura",
        "priority": "alta"
      },
      {
        "id": "INF-10-004",
        "title": "Importação e obtenção de dados externos",
        "priority": "alta"
      },
      {
        "id": "INF-10-005",
        "title": "Layout, impressão, exportação e revisão dos resultados",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-11",
    "area": "INFO",
    "title": "Internet, web e serviços digitais",
    "priority": "alta",
    "objective": "Distinguir internet, web, serviços, endereços e protocolos.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-11-001",
        "title": "Internet, intranet, extranet e World Wide Web",
        "priority": "alta"
      },
      {
        "id": "INF-11-002",
        "title": "URLs, domínios, DNS e endereços IP",
        "priority": "alta"
      },
      {
        "id": "INF-11-003",
        "title": "HTTP, HTTPS, conexões e certificados",
        "priority": "alta"
      },
      {
        "id": "INF-11-004",
        "title": "Downloads, uploads e serviços online",
        "priority": "alta"
      },
      {
        "id": "INF-11-005",
        "title": "Cookies, cache, sessões e privacidade na web",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-12",
    "area": "INFO",
    "title": "Navegadores: Chrome, Edge e Firefox",
    "priority": "alta",
    "objective": "Usar recursos comuns de navegadores, com atenção a versões e segurança.",
    "prerequisites": [
      "INF-11"
    ],
    "subtopics": [
      {
        "id": "INF-12-001",
        "title": "Interface: abas, janelas, barra de endereços e favoritos",
        "priority": "alta"
      },
      {
        "id": "INF-12-002",
        "title": "Histórico, downloads, cache e cookies",
        "priority": "alta"
      },
      {
        "id": "INF-12-003",
        "title": "Configurações de privacidade e permissões do site",
        "priority": "alta"
      },
      {
        "id": "INF-12-004",
        "title": "Extensões, perfis e sincronização entre dispositivos",
        "priority": "alta"
      },
      {
        "id": "INF-12-005",
        "title": "Recursos e diferenças por navegador e versão",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-13",
    "area": "INFO",
    "title": "Pesquisa avançada e avaliação de fontes",
    "priority": "alta",
    "objective": "Pesquisar com eficiência, identificar fontes confiáveis e refinar resultados.",
    "prerequisites": [
      "INF-11"
    ],
    "subtopics": [
      {
        "id": "INF-13-001",
        "title": "Operadores de busca e expressões exatas",
        "priority": "alta"
      },
      {
        "id": "INF-13-002",
        "title": "Pesquisa por site, tipo de arquivo e exclusões",
        "priority": "alta"
      },
      {
        "id": "INF-13-003",
        "title": "Filtros de resultados e pesquisa acadêmica/institucional",
        "priority": "alta"
      },
      {
        "id": "INF-13-004",
        "title": "Verificação de autoria, data e credibilidade",
        "priority": "alta"
      },
      {
        "id": "INF-13-005",
        "title": "Boas práticas de pesquisa em documentos públicos",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-14",
    "area": "INFO",
    "title": "Correio eletrônico e comunicação institucional",
    "priority": "alta",
    "objective": "Organizar e-mails com segurança e agir adequadamente em comunicações formais.",
    "prerequisites": [
      "INF-11"
    ],
    "subtopics": [
      {
        "id": "INF-14-001",
        "title": "Endereços de e-mail, mensagens e cabeçalhos",
        "priority": "alta"
      },
      {
        "id": "INF-14-002",
        "title": "Destinatários: Para, Cc e Cco",
        "priority": "alta"
      },
      {
        "id": "INF-14-003",
        "title": "Anexos, links e formatos de arquivos",
        "priority": "alta"
      },
      {
        "id": "INF-14-004",
        "title": "Organização por pastas, marcadores e busca",
        "priority": "alta"
      },
      {
        "id": "INF-14-005",
        "title": "Golpes por e-mail e boas práticas institucionais",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-15",
    "area": "INFO",
    "title": "Google Workspace e trabalho colaborativo",
    "priority": "media",
    "objective": "Integrar Docs, Planilhas, Drive e ferramentas de colaboração em fluxos de trabalho.",
    "prerequisites": [
      "INF-05",
      "INF-06",
      "INF-08"
    ],
    "subtopics": [
      {
        "id": "INF-15-001",
        "title": "Ferramentas do Google Workspace e suas funções",
        "priority": "media"
      },
      {
        "id": "INF-15-002",
        "title": "Permissões, compartilhamento e transferência de propriedade",
        "priority": "media"
      },
      {
        "id": "INF-15-003",
        "title": "Comentários, sugestões e edição simultânea",
        "priority": "media"
      },
      {
        "id": "INF-15-004",
        "title": "Organização de equipes e arquivos comuns",
        "priority": "media"
      },
      {
        "id": "INF-15-005",
        "title": "Versionamento, atividades e resolução de conflitos",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-16",
    "area": "INFO",
    "title": "Redes de computadores — fundamentos",
    "priority": "alta",
    "objective": "Compreender a comunicação de dados e os tipos mais comuns de redes.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-16-001",
        "title": "Redes LAN, WAN, WLAN e internet",
        "priority": "alta"
      },
      {
        "id": "INF-16-002",
        "title": "Modelos cliente-servidor e ponto a ponto",
        "priority": "alta"
      },
      {
        "id": "INF-16-003",
        "title": "Transmissão cabeada e Wi-Fi",
        "priority": "alta"
      },
      {
        "id": "INF-16-004",
        "title": "Taxas de transferência, latência e estabilidade",
        "priority": "alta"
      },
      {
        "id": "INF-16-005",
        "title": "Topologias e compartilhamento de recursos",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-17",
    "area": "INFO",
    "title": "Redes — equipamentos, endereçamento e serviços",
    "priority": "media",
    "objective": "Reconhecer dispositivos e serviços de rede em situações práticas.",
    "prerequisites": [
      "INF-16"
    ],
    "subtopics": [
      {
        "id": "INF-17-001",
        "title": "Modem, roteador, switch e ponto de acesso",
        "priority": "media"
      },
      {
        "id": "INF-17-002",
        "title": "Endereço IP, endereço MAC e gateway",
        "priority": "media"
      },
      {
        "id": "INF-17-003",
        "title": "DNS, DHCP e atribuição de endereços",
        "priority": "media"
      },
      {
        "id": "INF-17-004",
        "title": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
        "priority": "media"
      },
      {
        "id": "INF-17-005",
        "title": "Diagnóstico básico e situações de conectividade",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-18",
    "area": "INFO",
    "title": "Segurança da informação — princípios",
    "priority": "alta",
    "objective": "Aplicar confidencialidade, integridade, disponibilidade e controles de acesso.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-18-001",
        "title": "Confidencialidade, integridade e disponibilidade",
        "priority": "alta"
      },
      {
        "id": "INF-18-002",
        "title": "Autenticação, autorização e princípio do menor privilégio",
        "priority": "alta"
      },
      {
        "id": "INF-18-003",
        "title": "Senhas, gerenciadores e autenticação multifator",
        "priority": "alta"
      },
      {
        "id": "INF-18-004",
        "title": "Atualizações, cópias de segurança e proteção de dados",
        "priority": "alta"
      },
      {
        "id": "INF-18-005",
        "title": "Privacidade e proteção de informações institucionais",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-19",
    "area": "INFO",
    "title": "Ameaças digitais e engenharia social",
    "priority": "alta",
    "objective": "Reconhecer ameaças e compreender meios de prevenção sem reproduzir procedimentos nocivos.",
    "prerequisites": [
      "INF-18"
    ],
    "subtopics": [
      {
        "id": "INF-19-001",
        "title": "Malware, vírus, worm, trojan e ransomware",
        "priority": "alta"
      },
      {
        "id": "INF-19-002",
        "title": "Phishing, engenharia social e mensagens suspeitas",
        "priority": "alta"
      },
      {
        "id": "INF-19-003",
        "title": "Antivírus, antimalware e firewall: funções",
        "priority": "alta"
      },
      {
        "id": "INF-19-004",
        "title": "Links, anexos, downloads e permissões suspeitas",
        "priority": "alta"
      },
      {
        "id": "INF-19-005",
        "title": "Resposta inicial e comunicação de incidentes",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-20",
    "area": "INFO",
    "title": "Higiene digital e proteção de dados",
    "priority": "alta",
    "objective": "Escolher práticas de segurança em dispositivos, contas e arquivos de trabalho.",
    "prerequisites": [
      "INF-18",
      "INF-19"
    ],
    "subtopics": [
      {
        "id": "INF-20-001",
        "title": "Controles de acesso e bloqueio de sessão",
        "priority": "alta"
      },
      {
        "id": "INF-20-002",
        "title": "Atualizações, instalação confiável e permissões",
        "priority": "alta"
      },
      {
        "id": "INF-20-003",
        "title": "Criptografia, HTTPS e armazenamento protegido",
        "priority": "alta"
      },
      {
        "id": "INF-20-004",
        "title": "Backup, restauração e continuidade do trabalho",
        "priority": "alta"
      },
      {
        "id": "INF-20-005",
        "title": "Dados pessoais, compartilhamento e boas práticas",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-21",
    "area": "INFO",
    "title": "Microsoft Word — edição e formatação",
    "priority": "media",
    "objective": "Usar recursos centrais de processamento de textos conforme a versão indicada.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-21-001",
        "title": "Interface, criação e edição de documentos",
        "priority": "media"
      },
      {
        "id": "INF-21-002",
        "title": "Formatação de fontes e parágrafos",
        "priority": "media"
      },
      {
        "id": "INF-21-003",
        "title": "Estilos, títulos, cabeçalhos e rodapés",
        "priority": "media"
      },
      {
        "id": "INF-21-004",
        "title": "Tabelas, listas e inserção de objetos",
        "priority": "media"
      },
      {
        "id": "INF-21-005",
        "title": "Configuração de páginas, impressão e PDF",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-22",
    "area": "INFO",
    "title": "Microsoft Excel — fundamentos e organização",
    "priority": "media",
    "objective": "Criar planilhas e trabalhar com referências e formatação.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-22-001",
        "title": "Pasta de trabalho, planilhas, células e intervalos",
        "priority": "media"
      },
      {
        "id": "INF-22-002",
        "title": "Referências, preenchimento e edição",
        "priority": "media"
      },
      {
        "id": "INF-22-003",
        "title": "Tipos de dados e formatações numéricas",
        "priority": "media"
      },
      {
        "id": "INF-22-004",
        "title": "Classificação, filtros e tabelas",
        "priority": "media"
      },
      {
        "id": "INF-22-005",
        "title": "Impressão, exportação e conferência",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-23",
    "area": "INFO",
    "title": "Microsoft Excel — fórmulas e análise",
    "priority": "media",
    "objective": "Resolver tarefas com fórmulas, funções e gráficos, delimitando versão e idioma.",
    "prerequisites": [
      "INF-22"
    ],
    "subtopics": [
      {
        "id": "INF-23-001",
        "title": "Operadores e referências absolutas/mistas",
        "priority": "media"
      },
      {
        "id": "INF-23-002",
        "title": "SOMA, MÉDIA, CONT.SE e SOMASE",
        "priority": "media"
      },
      {
        "id": "INF-23-003",
        "title": "SE, E, OU e tratamento de condições",
        "priority": "media"
      },
      {
        "id": "INF-23-004",
        "title": "Gráficos, formatação condicional e validação",
        "priority": "media"
      },
      {
        "id": "INF-23-005",
        "title": "Mensagens de erro e auditoria básica de fórmulas",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-24",
    "area": "INFO",
    "title": "Apresentações e ferramentas de escritório",
    "priority": "media",
    "objective": "Construir, revisar e exportar apresentações em diferentes suítes.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-24-001",
        "title": "Microsoft PowerPoint: slides, layouts e temas",
        "priority": "media"
      },
      {
        "id": "INF-24-002",
        "title": "Inserção de tabelas, imagens e gráficos",
        "priority": "media"
      },
      {
        "id": "INF-24-003",
        "title": "Transições, animações e apresentação",
        "priority": "media"
      },
      {
        "id": "INF-24-004",
        "title": "LibreOffice Impress e compatibilidade de arquivos",
        "priority": "media"
      },
      {
        "id": "INF-24-005",
        "title": "Compartilhamento, exportação e acessibilidade básica",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-25",
    "area": "INFO",
    "title": "LibreOffice, Linux e interoperabilidade",
    "priority": "media",
    "objective": "Distinguir recursos de suítes livres e noções de Linux relevantes para concursos.",
    "prerequisites": [
      "INF-01"
    ],
    "subtopics": [
      {
        "id": "INF-25-001",
        "title": "LibreOffice Writer: edição, estilos e formatos",
        "priority": "media"
      },
      {
        "id": "INF-25-002",
        "title": "LibreOffice Calc: células, referências e funções",
        "priority": "media"
      },
      {
        "id": "INF-25-003",
        "title": "Compatibilidade ODF, DOCX, XLSX e PDF",
        "priority": "media"
      },
      {
        "id": "INF-25-004",
        "title": "Linux: arquivos, diretórios, permissões e interface",
        "priority": "media"
      },
      {
        "id": "INF-25-005",
        "title": "Interoperabilidade e escolha da ferramenta adequada",
        "priority": "media"
      }
    ],
    "status": "planejado"
  },
  {
    "id": "INF-26",
    "area": "INFO",
    "title": "Inteligência Artificial e aplicações no serviço público",
    "priority": "alta",
    "objective": "Compreender conceitos de IA, uso de ferramentas, aprendizagem de máquina e riscos em rotinas administrativas de nível médio.",
    "prerequisites": [
      "INF-01",
      "INF-20"
    ],
    "subtopics": [
      {
        "id": "INF-26-001",
        "title": "Fundamentos de IA e aplicações administrativas",
        "priority": "alta"
      },
      {
        "id": "INF-26-002",
        "title": "Aprendizado de máquina, redes neurais e deep learning",
        "priority": "alta"
      },
      {
        "id": "INF-26-003",
        "title": "IA generativa, modelos de linguagem e prompts",
        "priority": "alta"
      },
      {
        "id": "INF-26-004",
        "title": "Confiabilidade, vieses, alucinações e desinformação",
        "priority": "alta"
      },
      {
        "id": "INF-26-005",
        "title": "Ética, privacidade e uso responsável no serviço público",
        "priority": "alta"
      }
    ],
    "status": "planejado"
  }
]);
