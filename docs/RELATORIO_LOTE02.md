# INFO-ESTUDO — Inclusão de questões REAL — Lote 02

**Fonte:** dois arquivos TXT fornecidos pelo usuário em 30/11/2026; repositório INFO-ESTUDO branch `nova-arquitetura`, commit-base `b44c8efff6fdf047624ab66d37fc247ebaf25cb3`.

## Triagem

- Arquivos recebidos: `lote2_ufpr_questoes(1).txt` (40 questões) e `lote2_cra_pr_questoes(1).txt` (50 questões).
- Total recebido: **90** itens. Examinados como Informática: **10** (UFPR 21–25 e CRA-PR 16–20).
- Itens de outros conteúdos não foram exportados para o pacote.
- Por instrução do usuário, **não foi realizada auditoria de duplicação de enunciados**, nem comparação cruzada com outros lotes. Apenas IDs técnicos foram validados para evitar conflitos de armazenamento.

## Catálogo após a instalação

- Autorais originais preservadas, inclusive texto e posição: **500**.
- Questões REAL do Lote 01 preservadas, inclusive texto e posição: **13**.
- Questões REAL do Lote 02 adicionadas: **10**.
- Total previsto: **523 questões**.
- Os 25 módulos, as 125 aulas e os 125 diagnósticos não foram alterados.

## Registro de gabaritos, classificação e conferência

| Origem | Módulo e subtópico | Gabarito informado | Situação documental | Divergência técnica |
|---|---|---|---|---|
| UFPR-2026-21 | INF-23 / INF-23-002 | A | MARCADO_NA_PROVA_NAO_CONFIRMADO | Não |
| UFPR-2026-22 | INF-04 / INF-04-002 | B | MARCADO_NA_PROVA_NAO_CONFIRMADO | Não |
| UFPR-2026-23 | INF-21 / INF-21-005 | C | MARCADO_NA_PROVA_NAO_CONFIRMADO | Não |
| UFPR-2026-24 | INF-12 / INF-12-001 | D | MARCADO_NA_PROVA_NAO_CONFIRMADO | SIM |
| UFPR-2026-25 | INF-02 / INF-02-004 | C | MARCADO_NA_PROVA_NAO_CONFIRMADO | Não |
| CRA-PR-2026-16 | INF-03 / INF-03-002 | C | PRELIMINAR | Não |
| CRA-PR-2026-17 | INF-08 / INF-08-005 | C | PRELIMINAR | Não |
| CRA-PR-2026-18 | INF-07 / INF-07-001 | A | PRELIMINAR | Não |
| CRA-PR-2026-19 | INF-02 / INF-02-005 | A | PRELIMINAR | Não |
| CRA-PR-2026-20 | INF-11 / INF-11-001 | B | PRELIMINAR | Não |

**Questão UFPR-2026-24:** A alternativa D permanece como gabarito, conforme regra aprovada. Minha avaliação independente entende que nenhuma alternativa é literalmente exata: pesquisar 'Curitiba' na barra de endereços pode gerar resultados de busca, não o redirecionamento obrigatório a um site e a **todas** as notícias. O campo `observacaoTecnicaGabarito` foi preenchido. O Banco Global já oculta o campo até que o usuário responda e o mostra antes do fundamento; esse comportamento foi testado. No Simulado, a ressalva também consta do campo de explicação, visto somente após finalizar a prova.

**Questão UFPR-2026-21:** O TXT não continha a figura. Verifiquei a página 6 do PDF oficial da UFPR (https://servicos.nc.ufpr.br/documentos/progepe2026/provas/provisorio/501.pdf) e transcrevi a tabela no enunciado, de modo que ele fique inteligível sem exibir uma imagem. C3=10, D3=20, E3=30, F3=100, portanto `=SOMA(C3:F3)/4` retorna 40.

**Situação dos documentos:** na prova UFPR, as alternativas estão marcadas no caderno, mas não foi comprovada a publicação de gabarito definitivo. O arquivo CRA-PR declara gabarito **preliminar**; o PDF de origem CRA-PR não foi anexado e não foi conferido visualmente. Não alterar a situação desses gabaritos para definitivo até confirmação documental.

## Validação da integração

- As 10 questões novas possuem `tipo='REAL'` e `origem='REAL'`, enunciados, opções, gabaritos, comentários por alternativa e todos os campos pedagógicos.
- São cinco questões UFPR com cinco alternativas e cinco CRA-PR com quatro alternativas; o motor aceita ambas as quantidades.
- Todos os 513 registros anteriores foram comparados com o catálogo-base e permaneceram **idênticos, campo por campo e na ordem**.
- Suíte específica INFO-ESTUDO: **128 testes aprovados, 0 falhas**, sendo 118 já existentes e 10 testes novos.
- Validação sintática: **245 arquivos JavaScript**, sem erros.
- Suíte global (inclui testes PT legados): **169 aprovados e 17 falhas preexistentes**. Não foram corrigidos testes de Português que estão fora do escopo.
- Em 25 módulos, sessões de aprendizagem continuam com **10 médias e 6 difíceis autorais**.
- Banco Global: filtro de origem permite **23 reais / 500 autorais / 523 ambas**.
- Simulados podem incluir questões reais. Os testes de exibição da observação técnica são válidos para o Banco Global.

## Modificações realizadas

Foram alterados somente os arquivos do catálogo e testes pedagógicos previamente autorizados:

- Novo `js/data/informatica/questoes-reais-lote-02.js`.
- Atualizado `js/data/questions.js`: novo import e adição de 10 itens ao final da lista, sem mudar os 513 primeiros.
- Atualizados 9 arquivos `tests/info*.mjs` com quantidades acumuladas; uma verificação de ID do simulado foi substituída por verificação explícita de vínculo ao módulo (aceita prefixos estáveis de questões reais).
- Novo `tests/info-real-lote02.test.mjs` com 10 casos.

**Não foram alterados** banco de questões, visualização, motor de exercícios, simulados, backup, OAuth, progresso ou arquivos de aulas.

## Aviso editorial e documental

A origem como questão REAL representa a procedência declarada pelo usuário. A reprodução pública integral dos textos de prova no GitHub deve respeitar as permissões aplicáveis; isto é separado da classificação pedagógica. A verificação dos gabaritos foi feita com base nos textos recebidos, no caderno oficial consultado para UFPR e no conhecimento técnico indicado no registro. Não se afirma que o gabarito preliminar do CRA-PR seja definitivo.
