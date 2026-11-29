# INFO-ESTUDO — Fase C, lote INF-02 a INF-05

**Data:** 29/11/2026  
**Repositório de destino:** `profeniclas-lab/info-estudo` / `nova-arquitetura`  
**Commit de referência:** `cc424ca75c1099441430fdf777f5b8bb0ed220d1`  
**Tipo:** pacote incremental completo; nenhum arquivo foi alterado diretamente no GitHub.

## Escopo pedagógico entregue

| Módulo | Título | Subtópicos | Aulas | Diagnósticos | Questões autorais |
|---|---|---:|---:|---:|---:|
| INF-02 | Hardware e periféricos de computadores | 5 | 5 | 5 | 20 |
| INF-03 | Windows 11 — ambiente e operações básicas | 5 | 5 | 5 | 20 |
| INF-04 | Windows 11 — Explorador de Arquivos e organização | 5 | 5 | 5 | 20 |
| INF-05 | Armazenamento, backup e serviços em nuvem | 5 | 5 | 5 | 20 |
| **Total novo** | | **20** | **20** | **20** | **80** |

As 20 perguntas diagnósticas são as mesmas preparadas na entrega da matriz da Fase C; estão incluídas novamente **sem alterar o texto**, para que o pacote seja instalável de forma completa. As 20 aulas e 80 questões são novas. Cada aula usa o contrato existente: `id`, `objective`, `concept`, `explanation`, `example`, `examTip`, `summary`, `reviewQuestion`, `reviewAnswer`.

Cada subtópico apresenta exatamente **uma média C/E, uma média de outro formato e duas difíceis**. Cada módulo contém os sete tipos existentes: `ce`, `vf`, `afirmacoes`, `associacao`, `lacunas`, `classica` e `exceto`. A distribuição das 80 questões por formato é:

| Formato | Quantidade |
|---|---:|
| Certo/Errado | 20 |
| Sequência V/F | 8 |
| Assertivas | 12 |
| Associação | 11 |
| Lacunas | 6 |
| Múltipla escolha clássica | 11 |
| EXCETO | 12 |
| **Total** | **80** |

## Qualidade editorial e ressalvas

- As questões são inéditas no âmbito deste pacote, classificadas `AUTORAL` / `AUTORAL_INEDITA`. **Nenhuma questão é rotulada como REAL**; provas e bancas não foram atribuídas artificialmente.
- Há comentários individuais para todas as alternativas, um exemplo novo e um desafio novo por questão; não há duplicação textual dos 80 exemplos e desafios.
- Foram verificadas duas respostas por regra de C/E, 10 questões médias e 10 difíceis por módulo, alternativas corretas dentro de seus limites e coerência do gabarito com o comentário da alternativa marcada.
- O registro `FASE_C_INF02_05_REVISAO_GABARITOS.json` contém 80 entradas com ID, formato, dificuldade, gabarito conferido, alternativa e justificativa. Trata-se de **revisão interna do autor**, comparada com um gabarito de conferência separado; não representa auditoria independente externa nem garante inexistência de toda ambiguidade sem revisão humana adicional.
- Conceitos que variam por instalação ou versão foram delimitados para **Windows 11**, com ressalvas para mudanças de menus, políticas institucionais, cabos e implementações de USB-C, uso de nuvem e acessibilidade.
- Não foram modificados pesos de aproveitamento, armazenamento, schema, identidade, Drive, filtros, lógica de exercícios, revisão espaçada, nem CSS.

## Integração estrutural autorizada anteriormente

Os seguintes **quatro arquivos já incluídos na lista de alterações estruturais aprovada para a Fase C** recebem apenas ampliação do catálogo/imports:

1. `js/data/modules.js`: adiciona `INF-02` a `INF-05` à lista publicada; `INF-06` a `INF-25` continuam planejados.
2. `js/data/lessons.js`: agrega 20 aulas aos cinco já existentes.
3. `js/data/diagnostics.js`: agrega os diagnósticos já preparados dos quatro módulos.
4. `js/data/questions.js`: agrega as 80 questões ao banco, que passa de 20 para 100.

Dois testes existentes (`tests/info-fase-b-isolamento.test.mjs` e `tests/info-fase-c-integracao.test.mjs`) tiveram **somente as expectativas que dependiam de contagens antigas** atualizadas; nenhuma proteção de segurança foi retirada. Um novo arquivo de testes é acrescentado.

## Testes e limitações

Os quatro conjuntos de testes INFO executados localmente registraram **36 testes aprovados, zero falhas**. Eles verificam módulo, diagnóstico, aula, formato, correção em memória, sessão de aprendizagem, simulado, integridade de índices de embaralhamento, progresso/backup, não mistura com PT/ADM e ordem dos indicadores. Foram feitas **80 sessões de prática simuladas** (20 por módulo), cada uma com 16 questões e IDs únicos.

Os testes incluem integração com o motor real importado nos módulos JS, mas **não substituem inspeção manual de UI em navegador, Google Drive real ou validação pedagógica por revisor independente**. Não houve operação com conta Google nem alteração de qualquer progresso real. A publicação deve ser homologada após o upload, com teste de sessão e recarga.

## Documentação técnica consultada

As fontes a seguir foram consultadas como referência para conferir pontos específicos de funcionalidade e segurança, sem reproduzir material protegido:

- [Microsoft — Explorador de Arquivos](https://support.microsoft.com/pt-br/windows/experience/fileexplorer/file-explorer-in-windows)
- [Microsoft — Atalhos de teclado do Windows](https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows)
- [Microsoft — Configurações e acessibilidade](https://support.microsoft.com/en-us/accessibility/windows/understand-and-explore-windows-settings)
- [Microsoft — Ferramentas do sistema/Task Manager](https://support.microsoft.com/pt-br/windows/experience/system-configuration-tools-in-windows)
- [Microsoft — Tipos de arquivos e extensões](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows)
- [Microsoft — Backup e restauração](https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows)
- [Microsoft — Histórico de versões do OneDrive](https://support.microsoft.com/en-us/onedrive/restore-a-previous-version-of-a-file-stored-in-onedrive)
- [Microsoft — Gerenciamento de permissões de compartilhamento](https://support.microsoft.com/en-us/onedrive/sharepoint/manage-sharing-and-permissions-in-onedrive-and-sharepoint)
- [Microsoft Learn — USB Type-C](https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/faq--usb-type-c-connector-on-a-windows-system)
- [CISA — StopRansomware Guide](https://www.cisa.gov/sites/default/files/2023-10/StopRansomware-Guide-508C-v3_1.pdf)

## Instalação

1. Conferir que a branch é `nova-arquitetura` e parte do commit de referência ou de evolução sem conflitos.
2. Extrair o ZIP preservando a hierarquia. **Enviar arquivos descompactados**, não o ZIP como arquivo dentro do repositório.
3. Adicionar `js/data/informatica/inf-02-lessons.js` a `inf-05-lessons.js`, `inf-02-questions.js` a `inf-05-questions.js` e os diagnósticos correspondentes; substituir os quatro arquivos de registro/importação em `js/data/`.
4. Atualizar os dois testes existentes em `tests/`, acrescentar `tests/info-lote-inf02-05.test.mjs` e os documentos de auditoria em `docs/`.
5. Não remover nenhuma pasta de Português ou do aplicativo original; os arquivos antigos continuam inativos. Nenhum arquivo do PT-ESTUDO ou ADM-ESTUDO é alvo.
6. Opcional: executar `node --experimental-default-type=module --test tests/info-*.test.mjs`. A aplicação no GitHub Pages continua funcionando sem Node.js.
7. Após a publicação, testar INF-02 a INF-05: abrir diagnóstico, ver cinco aulas, iniciar 16 exercícios, acessar Banco e gerar simulado de 20 questões. Conferir recarga e backups **do INFO-ESTUDO**, sem importar backup de Português ou Administração.

## Pendências futuras

INF-06 a INF-25 continuam não publicados. A inclusão de questões REAIS com fonte comprovada e um eventual filtro por origem REAL/AUTORAL/AMBAS continuam pendentes de nova autorização e implementação; **o filtro não foi alterado**. O texto do módulo não foi reescrito para adicionar filtros por subtópico ou formato.
