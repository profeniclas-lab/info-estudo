# INFO-ESTUDO — Lote INF-22 a INF-25 (encerramento da matriz de 25 módulos)

**Base GitHub:** branch `nova-arquitetura`, commit `11298a990c9f4436c7522a42edbc086e37b2de52`. Os módulos INF-01 a INF-21 já constam da base. Não houve alteração remota.

## Conteúdo pedagógico

| Módulo | Título | Aulas | Diagnósticos | Questões médias | Questões difíceis | Total |
|---|---|---:|---:|---:|---:|---:|
| INF-22 | Microsoft Excel — fundamentos e organização | 5 | 5 | 10 | 10 | 20 |
| INF-23 | Microsoft Excel — fórmulas e análise | 5 | 5 | 10 | 10 | 20 |
| INF-24 | Apresentações e ferramentas de escritório | 5 | 5 | 10 | 10 | 20 |
| INF-25 | LibreOffice, Linux e interoperabilidade | 5 | 5 | 10 | 10 | 20 |
| **Total do lote** | | **20** | **20** | **40** | **40** | **80** |

Depois de instalado: **25 módulos**, **125 subtópicos/aulas**, **125 flashcards de diagnóstico** e **500 questões autorais** (20 por módulo). Cada módulo contém os sete formatos: Certo/Errado, V/F, assertivas, associação, lacunas, múltipla escolha e EXCETO.

**Frequência de formatos no lote:** afirmacoes: 8, associacao: 8, ce: 20, classica: 12, exceto: 16, lacunas: 8, vf: 8. **Certo/Errado:** 10 CERTO e 10 ERRADO.

As aulas incluem objetivo, teoria em quatro unidades, distinções, exemplo inédito, orientação de prova, resumo e pergunta de recuperação ativa. Há um diagnóstico por subtópico. Cada questão possui explicação, comentários fundamentados por alternativa, exemplo adicional e desafio. A revisão de cada gabarito está documentada em `docs/FASE_C_INF22_25_GABARITOS.json`. Esse registro demonstra consistência editorial interna, **não uma revisão externa independente**.

## Compatibilidade e segurança

Apenas 12 arquivos de conteúdo novos, os quatro agregadores `js/data/{modules,lessons,diagnostics,questions}.js` (autorizados) e testes adaptados foram entregues. Identidade `info-estudo`, chaves `localStorage`, backups, Google Drive, pesos de módulo, motor e interface não foram modificados. Os filtros do Banco de Questões permanecem os existentes; não foi acrescentado filtro por subtópico/formato/origem.

## Testes e limites

Resultados exatos: ver arquivo `docs/FASE_C_INF22_25_TESTES.txt`, gerado após executar a suíte. Há validações de sintaxe JS, importações, IDs, comentários, sessões de exercícios, simulados e backup com registros simulados. Não foram realizadas operações reais no Google Drive nem testes interativos em navegador. Questões de Excel são fundamentadas em resultados verificáveis e exemplos pequenos; a verificação em uma instalação específica do Excel/Calc permanece recomendada.

## Referências de documentação técnica consultada

- Microsoft Excel — referências absolutas e mistas: https://support.microsoft.com/pt-br/excel/switch-between-relative-absolute-and-mixed-references
- Microsoft Excel — visão geral de fórmulas: https://support.microsoft.com/pt-br/excel/get-started/overview-of-formulas-in-excel
- Microsoft Excel — SOMASE: https://support.microsoft.com/pt-br/excel/functions/sumif-function
- Microsoft Excel — validação de dados: https://support.microsoft.com/pt-br/excel/get-started/apply-data-validation-to-cells
- Microsoft Excel — detectar erros de fórmulas: https://support.microsoft.com/pt-br/excel/detect-formula-errors-in-excel
- Microsoft PowerPoint — animações vs transições: https://support.microsoft.com/pt-br/powerpoint/the-difference-between-animations-and-transitions
- Microsoft PowerPoint — design e temas: https://support.microsoft.com/pt-br/powerpoint/training/design-in-powerpoint
- LibreOffice — formatos Microsoft Office: https://help.libreoffice.org/latest/pt-BR/text/shared/guide/ms_user.html
- LibreOffice — formatos XML / ODF: https://help.libreoffice.org/latest/pt-BR/text/shared/00/00000021.html
- LibreOffice Calc — calcular com fórmulas: https://help.libreoffice.org/latest/pt-BR/text/scalc/guide/formulas.html

## Instalação

Extraia o ZIP e envie os arquivos completos ao repositório `profeniclas-lab/info-estudo` na branch `nova-arquitetura`, preservando o caminho. Faça o commit manualmente. Recomendação: teste um diagnóstico, uma aula e um exercício de cada novo módulo; confira o Banco, simulados e backup local antes de usar em estudo contínuo. Não apague pastas antigas.
