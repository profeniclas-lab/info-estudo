# INFO-ESTUDO — Correção Pedagógica 05 (INF-06 a INF-09)

**Base auditada:** `profeniclas-lab/info-estudo`, branch `nova-arquitetura`, commit `d4ae62392631e54ec53e656630dbad5a1b202b77`.

## Escopo e método

- INF-06: Google Documentos — edição, formatação e exportação (20 questões).
- INF-07: Google Documentos — colaboração, permissões e revisão (20 questões).
- INF-08: Google Planilhas — organização, referências, tipos de dados e formatação (20 questões).
- INF-09: Google Planilhas — operadores, referências, funções e erros (20 questões).
- **80 questões**, 20 subtópicos. Nenhuma aula, diagnóstico, catálogo, função do motor ou armazenamento foi alterado.
- Foram **aprofundadas 80 explicações**, sendo **70 originalmente abaixo de 120 caracteres**, e elaboradas **80 dicas de prova específicas**. Os 80 exemplos e 80 desafios originais eram distintos e foram mantidos.
- As explicações novas explicitam o fundamento da resposta, diferenciam operações confundidas por concursos e incluem verificações numéricas quando pertinentes.
- Nenhum enunciado precisou de reformulação: os 12 itens do tipo `exceto` já apresentavam **EXCETO** no comando.
- Os 80 campos `trap`, os conceitos e os comentários individuais existentes foram inspecionados e conservados; não houve evidência estrutural suficiente para mudá-los sem modificar a substância dos itens.

## Métricas verificadas

| Métrica | Antes | Depois |
|---|---:|---:|
| Questões presentes | 80 | 80 |
| Explicações abaixo de 120 caracteres | 70 | 0 |
| Comprimento médio das explicações | 105.7 caracteres | 292.3 caracteres |
| Dicas de prova distintas | 20 | 80 |
| IDs/gabaritos/alternativas/enunciados preservados | — | 80/80 |
| Comentários por alternativa preservados | — | 80/80 |
| C/E com gabarito CERTO/ERRADO | 10/10 | 10/10 |

Distribuição dos sete formatos: `afirmacoes`: 12, `associacao`: 8, `ce`: 20, `classica`: 12, `exceto`: 12, `lacunas`: 8, `vf`: 8.

## Resoluções e rastreabilidade

- `docs/C05_REGISTRO_80_QUESTOES.json` contém ID, módulo, subtópico, formato, dificuldade, gabarito gravado, comentário que fundamenta a resposta, explicação anterior, argumento novo, orientação individualizada e verificação dos campos imutáveis.
- `docs/C05_CALCULOS_CONFERIDOS.json`: **22 cálculos ou transformações reproduzíveis** foram executados e conferidos; cobrem intervalos, porcentagens, precedência, funções de contagem, soma, média, condições e cópia de referências.
- Os casos que dependem de versões, permissões e interface do Google Documentos/Planilhas foram cotejados editorialmente com as fontes oficiais abaixo, mas **não foram executados em conta real**.
- **Limitação relevante:** a preservação do gabarito e a validação automatizada não são equivalentes à resolução independente integral das 80 questões por um segundo examinador. Sem evidência sólida de erro de gabarito, a correção preservou as respostas para proteger o histórico de estudos.

## Testes executados

- **108/108**: `node --test tests/info*.mjs`, sem falhas.
- **4/4**: `node --check` nos quatro arquivos modificados.
- **22/22**: operações de cálculo/referência avaliadas independentemente em Python.
- **80/80**: identidade, resposta, enunciado, alternativas, comentários, formato, dificuldade, origem e demais campos preservados; apenas `explanation` e `examTip` foram alterados.
- Suíte global: `node --test tests/*.mjs` → **149 aprovados / 17 falhas** em testes legados associados a Português; as mesmas contagens já existiam na versão-base antes da correção.
- **Não executado:** navegador real, Google OAuth/Drive com usuário, testes visuais e navegação assistiva.

## Instalação incremental

Substituir somente:

1. `js/data/informatica/inf-06-questions.js`
2. `js/data/informatica/inf-07-questions.js`
3. `js/data/informatica/inf-08-questions.js`
4. `js/data/informatica/inf-09-questions.js`

Não substituir o restante do repositório. Após commit e publicação, testar uma sessão de cada módulo, correção/embaralhamento e continuidade do progresso.

**Nenhum commit foi executado.** Não há alterações estruturais neste pacote.

## Fontes oficiais de conferência

- Funções do Google Planilhas: https://support.google.com/docs/table/25273
- Como adicionar fórmulas: https://support.google.com/docs/answer/46977
- Histórico de versões: https://support.google.com/docs/answer/190843
- Acesso a arquivos: https://support.google.com/docs/answer/16722399
- Sugestões em Documentos: https://support.google.com/docs/answer/6033474
- Proteção de intervalos: https://support.google.com/docs/answer/1218656

## Pendências gerais (fora deste lote)

- **Correção Pedagógica 06 — INF-10 a INF-13**.
- Decidir tratamento dos testes de Português herdados; mudança de testes é estrutural e requer autorização específica.
- O workflow `.github/workflows/info-ci.yml` anteriormente autorizado ainda não constava do GitHub na verificação deste lote; não foi incluído para preservar o escopo pedagógico aqui solicitado.
- Homologação funcional em navegador e restauração real via Google Drive.
