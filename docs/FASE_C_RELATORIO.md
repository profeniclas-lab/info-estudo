# INFO-ESTUDO — Fase C: matriz curricular e início da produção pedagógica

**Data:** 29/11/2026  
**Base prevista:** `profeniclas-lab/info-estudo` / `nova-arquitetura` / Fase B isolada  
**Observação crítica:** no momento da consulta, a branch remota ainda estava no commit `5b228f5734a93e5fbd7c93249266d96f81536a34` (antes do upload da Fase B).

## Escopo realizado nesta entrega

- Matriz independente com **25 módulos, 125 subtópicos**, uma área `INFO` e IDs de módulo `INF-01` a `INF-25`. Não há módulos marcados como disponíveis.
- **25 diagnósticos completos** (cinco para cada um de INF-01 a INF-05), com frente e verso explicativos.
- **INF-01: 5 aulas completas e 20 questões autorais**, quatro por subtópico (duas médias e duas difíceis); 7 formatos contemplados, comentários por alternativa e resoluções verificadas.
- **INF-02 a INF-05:** apenas os diagnósticos; aulas e questões ainda não foram elaboradas. Não se deve ativar nenhum desses módulos.
- Testes automatizados da matriz, diagnósticos, estrutura de aulas e questões: 10 aprovados, 0 falhas.
- Sem escrita no GitHub, sem leitura/gravação de localStorage e sem conexão com Google Drive.

## Identidade adotada / ajustes requeridos

**Identidade do aplicativo permanece:** `INFO-ESTUDO`, `appId=info-estudo`, `infoEstudo.v1.state`, formato de backup INFO.  
**IDs pedagógicos propostos no pedido atual:** `INF-01`, `INF-01-001`, `Q-INF-01-001-01`.  
**Área:** `INFO` para manter o contrato existente `AREAS.INFO = Informática`.  
Esta distinção é permitida tecnicamente, mas o motor da Fase B contém validadores que aceitam exclusivamente IDs `INFO-xx`; por isso a integração não pode ocorrer sem ajustes estruturais previamente aprovados.

## Matriz de 25 módulos

| Código | Título | Prioridade | Pré-requisitos | Subtópicos |
|---|---|---|---|---:|
| INF-01 | Fundamentos de informática e representação da informação | alta | — | 5 |
| INF-02 | Hardware e periféricos de computadores | alta | INF-01 | 5 |
| INF-03 | Windows 11 — ambiente e operações básicas | alta | INF-01 | 5 |
| INF-04 | Windows 11 — Explorador de Arquivos e organização | alta | INF-03 | 5 |
| INF-05 | Armazenamento, backup e serviços em nuvem | alta | INF-04 | 5 |
| INF-06 | Google Documentos — criação e edição | alta | INF-01 | 5 |
| INF-07 | Google Documentos — revisão e colaboração | alta | INF-06 | 5 |
| INF-08 | Google Planilhas — fundamentos | alta | INF-01 | 5 |
| INF-09 | Google Planilhas — fórmulas e funções | alta | INF-08 | 5 |
| INF-10 | Google Planilhas — análise, gráficos e impressão | alta | INF-09 | 5 |
| INF-11 | Internet, web e serviços digitais | alta | INF-01 | 5 |
| INF-12 | Navegadores: Chrome, Edge e Firefox | alta | INF-11 | 5 |
| INF-13 | Pesquisa avançada e avaliação de fontes | alta | INF-11 | 5 |
| INF-14 | Correio eletrônico e comunicação institucional | alta | INF-11 | 5 |
| INF-15 | Google Workspace e trabalho colaborativo | media | INF-05, INF-06, INF-08 | 5 |
| INF-16 | Redes de computadores — fundamentos | alta | INF-01 | 5 |
| INF-17 | Redes — equipamentos, endereçamento e serviços | media | INF-16 | 5 |
| INF-18 | Segurança da informação — princípios | alta | INF-01 | 5 |
| INF-19 | Ameaças digitais e engenharia social | alta | INF-18 | 5 |
| INF-20 | Higiene digital e proteção de dados | alta | INF-18, INF-19 | 5 |
| INF-21 | Microsoft Word — edição e formatação | media | INF-01 | 5 |
| INF-22 | Microsoft Excel — fundamentos e organização | media | INF-01 | 5 |
| INF-23 | Microsoft Excel — fórmulas e análise | media | INF-22 | 5 |
| INF-24 | Apresentações e ferramentas de escritório | media | INF-01 | 5 |
| INF-25 | LibreOffice, Linux e interoperabilidade | media | INF-01 | 5 |

**Total:** 25 × 5 = 125 subtópicos; previsão de 125 aulas, 125 diagnósticos e 500 questões (4/subtópico). São metas, não conteúdo já entregue.

## Lote pedagógico inicial INF-01 a INF-05

| Módulo | Diagnósticos | Aulas | Questões | Situação |
|---|---:|---:|---:|---|
| INF-01 | 5/5 | 5/5 | 20/20 | Conteúdo básico preparado; não integrado |
| INF-02 | 5/5 | 0/5 | 0/20 | Incompleto, não publicar |
| INF-03 | 5/5 | 0/5 | 0/20 | Incompleto, não publicar |
| INF-04 | 5/5 | 0/5 | 0/20 | Incompleto, não publicar |
| INF-05 | 5/5 | 0/5 | 0/20 | Incompleto, não publicar |

## Análise de compatibilidade / aprovação necessária

**Arquivos estruturais que deverão ser MODIFICADOS somente após aprovação expressa:**

1. `js/data/modules.js`: importar ou incorporar matriz e liberar exclusivamente módulos com aulas, diagnósticos e questões completos; trocar regra de ID de `INFO-` para `INF-`, sem alterar `AREAS.INFO`.
2. `js/data/lessons.js`, `js/data/diagnostics.js`, `js/data/questions.js`: conectar por import os conteúdos `js/data/informatica/inf-xx-*.js`; manter exports públicos `LESSONS`, `DIAGNOSTICS`, `QUESTIONS` e funções atuais.
3. `js/core/progress-identity.js`: tratar `INF-xx` e `Q-INF-xx` como IDs internos válidos; continuar recusando `POR`, `RED`, `ADM` e demais identidades externas.
4. `js/core/progress-backup-validator.js`: reconhecer IDs `INF-xx` nos resumos sem afrouxar `appId`, `storageKey`, `schemaVersion`, `backupFormat` nem as regras de restauração.
5. Ajustar casos de teste/diagnóstico que trazem `INFO-01` fixo (`js/core/backup-integrity-tests.js`, `js/core/persistence-diagnostics.js`, `js/core/storage-roundtrip-tests.js`, `tests/info-fase-b-isolamento.test.mjs`) para a nova nomenclatura e adicionar regressões cruzadas.
6. **Alteração de interface separada, opcional:** `js/features/module-detail.js` — mover indicadores complementares para as informações do final, deixando aproveitamento no topo, na ordem exigida pelo documento do usuário.
7. **Alteração de filtro separada, opcional:** `js/features/banco-questoes.js` — acrescentar filtro por subtópico e formato sem modificar os índices originais de gabarito. O banco atual filtra por área, módulo, dificuldade, situação e quantidade.

**Não se pretende alterar:** `js/core/info-identity.js` (appId, chaves, formato de backup, Drive), `js/core/progress.js` (pesos 20/30/30/20, meta 75%), arquivos do PT-ESTUDO, ou motor de correção e revisão.

## Contratos reais verificados na base da Fase B

- Um diagnóstico por subtópico via `{subtopicId, front, back}`.
- Aula por subtópico com `{id, objective, concept, explanation, example, examTip, summary, reviewQuestion, reviewAnswer}`.
- Questões com `{id, moduleId, subtopicId, topic, type, difficulty, stem, options, answer, optionComments, explanation, concept, trap, examTip, newExample, challenge, tipo, origem}`.
- `createExerciseSession`: seleciona **todas as médias do módulo** e seis difíceis, preferindo subtópicos diferentes, sem repetição de ID; permutação de alternativas preservada por sessão.
- `ce` fica na ordem `[CERTO, ERRADO]`; os demais tipos podem ter apresentação embaralhada pelo motor.
- Banco e Flashcards mantidos no menu lateral; simulados e revisão compartilham IDs.

## Relatório técnico das 20 questões INF-01

| ID | Tipo | Dificuldade | Índice conferido | Comentário da resolução |
|---|---|---|---:|---|
| Q-INF-01-001-01 | ce | media | 0 | Dados precisam ser interpretados para se tornarem informação útil; um número isolado pode não sustentar decisões. |
| Q-INF-01-001-02 | classica | media | 1 | No modelo entrada–processamento–saída, conferir registros duplicados é processamento. |
| Q-INF-01-001-03 | afirmacoes | dificil | 2 | I e III são verdadeiras. II é falsa porque a saída pode herdar erros da entrada. |
| Q-INF-01-001-04 | exceto | dificil | 3 | A questão pede a conduta que NÃO melhora a confiabilidade; a omissão deliberada distorce o resultado. |
| Q-INF-01-002-01 | ce | media | 1 | Firmware contém instruções; o fato de estar incorporado ao equipamento não o transforma em hardware. |
| Q-INF-01-002-02 | associacao | media | 0 | A correspondência é hardware→1, driver→2 e firmware→3. |
| Q-INF-01-002-03 | classica | dificil | 0 | Driver é software que viabiliza comunicação; problemas de driver podem impedir impressão mesmo com equipamento funcional. |
| Q-INF-01-002-04 | vf | dificil | 0 | I e III verdadeiras; II falsa. Software não é periférico, embora dependa de hardware para executar. |
| Q-INF-01-003-01 | ce | media | 0 | O sistema operacional administra recursos; aplicações oferecem funções voltadas a tarefas. |
| Q-INF-01-003-02 | lacunas | media | 0 | Arquivo, aplicativo e processo não são intercambiáveis: armazenamento e execução são estados distintos. |
| Q-INF-01-003-03 | exceto | dificil | 3 | A questão busca a tarefa que não pertence ao gerenciamento de recursos do sistema operacional. |
| Q-INF-01-003-04 | afirmacoes | dificil | 2 | I e III são verdadeiras, II é falsa; extensão é pista de formato, não certificação de segurança. |
| Q-INF-01-004-01 | ce | media | 0 | B e b são grandezas relacionadas por fator oito; é necessário converter antes de comparar. |
| Q-INF-01-004-02 | classica | media | 2 | 3 MB × 8 = 24 Mb; manter prefixo decimal e trocar B por b exige multiplicar por oito. |
| Q-INF-01-004-03 | associacao | dificil | 0 | Prefixos decimais/bínarios precisam ser lidos literalmente: giga 10^9; gibi 2^30. |
| Q-INF-01-004-04 | vf | dificil | 0 | Definições: 1 GB = 10^9 bytes; 1 GiB = 2^30 bytes; 16 Mb/s ÷ 8 = 2 MB/s. |
| Q-INF-01-005-01 | ce | media | 1 | Capacidade de armazenamento é quantidade possível de dados, distinta de velocidade e processamento. |
| Q-INF-01-005-02 | afirmacoes | media | 0 | I e III verdadeiras, II falsa; gargalos são dependentes da tarefa executada. |
| Q-INF-01-005-03 | lacunas | dificil | 0 | A descrição de CPU, RAM e SSD está ligada às respectivas funções, não a preferências de marca. |
| Q-INF-01-005-04 | exceto | dificil | 3 | A hipótese de SSD com pouco espaço é possível, mas não pode ser elevada a solução garantida sem evidência. |

**Critério de validação:** as soluções foram analisadas por significado e comparadas em segunda passagem com os índices armazenados. Os testes automáticos comprovam consistência estrutural, mas não dispensam revisão pedagógica adicional antes da publicação.

## Fontes e prioridades curriculares

- [COMPERVE/UFRN — Programa 2025, Assistente em Administração](https://comperve.ufrn.br/conteudo/concursos/ufrn_2025_22_23/documentos/programas_estudo/edital22-2025/PROGRAMA-V-B-C%C3%B3digo_101_%24%23_Assistente_em_Administra%C3%A7%C3%A3o.pdf): Windows 11, arquivos/pastas, backup, nuvem, Google Docs e Planilhas, navegadores, hardware, redes e malware. Este é o eixo prioritário.
- [IFRN — Edital 7/2023, materiais para Assistente em Administração](https://portal.ifrn.edu.br/campus/reitoria/processos-seletivos-trabalhe-no-ifrn/edital-72023/): referência de concursos de institutos federais; não se presumiu o conteúdo detalhado de cada cargo sem leitura do anexo específico.
- Temas de Office, LibreOffice e Linux são **ampliação de cobertura** para outros concursos, não afirmação de exigência de cada tema no edital UFRN/2025.

## Ordem de implantação segura

1. O usuário deve instalar a **Fase B** no repositório e confirmar o novo commit.
2. Obter aprovação explícita das alterações estruturais listadas acima.
3. Concluir e revisar aulas e questões de INF-02 a INF-05 antes de publicar esses módulos.
4. Integrar, com arquivos completos, o `INF-01` e os demais módulos somente quando completos, em ZIP incremental separado.
5. Testar zero leitura de chaves PT/ADM, backup incompatível recusado, recarga e conflitos, criação de exercícios, gabaritos, Banco, simulados e revisão.

**Este ZIP NÃO atualiza sozinho o aplicativo em execução.** Contém arquivos pedagógicos novos e planejamento, mas não substitui nenhum arquivo estrutural do repositório.
