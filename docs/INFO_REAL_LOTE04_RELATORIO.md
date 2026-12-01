# INFO-ESTUDO — Lote real 04 — Relatório de preparação

**Estado:** Integrado e validado em cópia local do aplicativo; publicação no GitHub ainda não realizada.
**Base:** branch `nova-arquitetura`, commit `15802b17a30cb37cc5a2d606f25a9842316fb1f9`, consultado em 01/12/2026.

## Quantitativos
- Recebidas: 15; de Informática: 15; objetos preparados: 15; pendentes de análise pedagógica: 0.
- Arquivos visuais recebidos: 2; aproveitados: 2; vínculos: 3.
- Antes da integração: 500 autorais + 47 reais = 547.
- Após a integração local e testes automatizados: 500 autorais + 62 reais = **562**.
- Sem auditoria temática/textual de duplicações; apenas IDs técnicos distintos neste lote.
- Divergências entre resolução independente e gabarito documental: 0.
- Ressalva contextual importante: CEFET-MG Q25, ícone de cadeado do Chrome alterado desde 2023.
- PDFs originais não foram analisados diretamente neste lote; classificação documental é derivada exclusivamente dos TXT.

## Questões e classificação

| Identificador | Módulo | Subtópico | Gabarito TXT | Resolução independente | Imagem |
|---|---|---|---|---|---|
| CRT-RS-2026-036 | INF-19 | INF-19-002 | E | E | Não |
| CRT-RS-2026-037 | INF-13 | INF-13-004 | C | C | Não |
| CRT-RS-2026-038 | INF-03 | INF-03-004 | B | B | Não |
| CRT-RS-2026-039 | INF-21 | INF-21-005 | A | A | Não |
| CRT-RS-2026-040 | INF-23 | INF-23-001 | D | D | Sim |
| CEFET-MG-2026-021 | INF-25 | INF-25-002 | B | B | Sim |
| CEFET-MG-2026-022 | INF-25 | INF-25-002 | A | A | Sim |
| CEFET-MG-2026-023 | INF-25 | INF-25-004 | C | C | Não |
| CEFET-MG-2026-024 | INF-25 | INF-25-003 | E | E | Não |
| CEFET-MG-2026-025 | INF-12 | INF-12-005 | B | B | Não |
| CRA-MG-2026-016 | INF-03 | INF-03-002 | C | C | Não |
| CRA-MG-2026-017 | INF-03 | INF-03-001 | A | A | Não |
| CRA-MG-2026-018 | INF-23 | INF-23-002 | D | D | Não |
| CRA-MG-2026-019 | INF-21 | INF-21-003 | D | D | Não |
| CRA-MG-2026-020 | INF-12 | INF-12-002 | A | A | Não |

## Figuras e referência
- CRT-RS Q40: `assets/questoes-reais/lote-04/crt-rs-2026-q40.png`.
- CEFET-MG Q21 e Q22: **mesmo arquivo** `assets/questoes-reais/lote-04/cefet-mg-2026-q21-q22.png`.
- As figuras são cópias das imagens fornecidas pelo usuário e incluem descrições acessíveis. Antes de publicá-las em repositório GitHub público, verificar se a reprodução é autorizada.

## Alterações implementadas e verificações de publicação
1. Implementada renderização opcional das imagens nas telas Banco, Simulados, Revisão/Meus Erros e compatibilidade de Exercícios.
2. Implementada a inclusão no catálogo com preservação dos IDs e da ordem dos lotes anteriores.
3. Atualizados testes legados de contagem e posição, preservando verificações dos gabaritos e módulos.
4. Exibição pós-resposta da observação técnica; dicas e desafios adicionados aos modos compatíveis.
5. `node --test tests/info*.mjs`: **148 testes aprovados; 0 falhas**. Homologação visual manual permanece recomendada.
6. Antes da publicação, verificar permissões de reprodução das duas imagens originais da prova.

## Notas de fidelidade
- A transcrição foi normalizada apenas quanto a quebras de linha, espaçamento e hifenização de palavras.
- Os gabaritos foram mantidos conforme os TXT, independentemente de o PDF original estar disponível.
- A questão CRT-RS Q37 (IA) foi classificada em `INF-13-004` por aferição de credibilidade de fontes, sem criar novo módulo.
- A questão CRA-MG Q17, embora mencione Windows 10, foi classificada em `INF-03-001`, pois o recurso também existe no Windows 11.
- A questão CEFET-MG Q25 mantém B e apresenta observação de versão da interface do Chrome, sem divergência de gabarito.
- CEFET-MG Q21: somatório correto de B2:B9 = 333; B:B no próprio B10 seria referência circular.
- CRT-RS Q40: `=SOMA(A4:C4)*$A$1` = 36, mantendo a referência absoluta A1.

## Fontes externas usadas apenas para ressalva/verificação
- Chromium Blog: https://blog.chromium.org/2023/05/an-update-on-lock-icon.html
- Suporte Microsoft: https://support.microsoft.com/en-us/excel/move-or-copy-a-formula-in-excel
