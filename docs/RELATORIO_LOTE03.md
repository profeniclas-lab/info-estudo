# INFO-ESTUDO — Questões Reais — Lote 03 (2026)

**Base:** branch `nova-arquitetura`, commit `65308a5` do repositório `profeniclas-lab/info-estudo`. O lote anterior de 523 questões está integrado nessa base.

## Resumo

- **29 itens recebidos:** UFT 5; UFAC 5; FAFIPA 9; UNIFAP 5; UNIFAE 5.
- **24 questões reais integradas:** 500 questões autorais mantidas + 23 reais anteriores + 24 reais deste lote = **547**.
- **5 pendentes**: três de aprendizado de máquina sem encaixe explícito na matriz curricular existente; duas dependentes de imagens não enviadas.
- Sem auditoria de duplicações textuais, por orientação do usuário. IDs técnicos únicos são necessários para não corromper o progresso.
- **Gabaritos documentais mantidos** na correção; revisão explicativa redigida independentemente; sem divergências numéricas de gabarito identificadas neste lote.
- O campo de ressalva documental sobre o caractere AutoSoma da UNIFAE 18 está oculto até a resposta, antes do fundamento.
- O XLS/Excel pode usar separadores diferentes conforme configuração regional, observação contextual registrada na UFT 19.
- Enunciado da UNIFAE 18 contextualizado para uso isolado: o original referenciava a questão anterior sobre o botão AutoSoma.

## Triagem por prova

| Prova | Itens recebidos | Incluídos | Pendentes |
|---|---:|---:|---:|
| UFT — COPESE/UFT | 5 | 5 | 0 |
| UFAC — Instituto ACCESS | 5 | 5 | 0 |
| Foz do Iguaçu — Fundação FAFIPA | 9 | 6 | 3 |
| UNIFAP — DEPSEC/UNIFAP | 5 | 5 | 0 |
| UNIFAE — IPEFAE | 5 | 3 | 2 |
| **Total** | **29** | **24** | **5** |

## Classificação e gabaritos

| Identificador da prova | Currículo INFO-ESTUDO | Gabarito | Resultado |
|---|---|---|---|
| UFT-2026-016 | INF-03 / INF-03-005 | A | Incluída |
| UFT-2026-017 | INF-12 / INF-12-002 | E | Incluída |
| UFT-2026-018 | INF-05 / INF-05-002 | A | Incluída |
| UFT-2026-019 | INF-23 / INF-23-001 | C | Incluída |
| UFT-2026-020 | INF-22 / INF-22-004 | B | Incluída |
| UFAC-2026-011 | INF-02 / INF-02-002 | C | Incluída |
| UFAC-2026-012 | INF-24 / INF-24-001 | C | Incluída |
| UFAC-2026-013 | INF-16 / INF-16-003 | C | Incluída |
| UFAC-2026-014 | INF-16 / INF-16-003 | D | Incluída |
| UFAC-2026-015 | INF-18 / INF-18-003 | D | Incluída |
| FAFIPA-2026-11 | INF-03 / INF-03-002 | E | Incluída |
| FAFIPA-2026-12 | INF-12 / INF-12-001 | C | Incluída |
| FAFIPA-2026-13 | — | A | Pendente |
| FAFIPA-2026-14 | INF-23 / INF-23-001 | D | Incluída |
| FAFIPA-2026-15 | INF-14 / INF-14-002 | D | Incluída |
| FAFIPA-2026-16 | — | B | Pendente |
| FAFIPA-2026-17 | INF-03 / INF-03-005 | B | Incluída |
| FAFIPA-2026-18 | — | B | Pendente |
| FAFIPA-2026-19 | INF-03 / INF-03-002 | E | Incluída |
| UNIFAP-2026-11 | INF-05 / INF-05-004 | B | Incluída |
| UNIFAP-2026-12 | INF-15 / INF-15-001 | C | Incluída |
| UNIFAP-2026-13 | INF-23 / INF-23-002 | C | Incluída |
| UNIFAP-2026-14 | INF-12 / INF-12-001 | C | Incluída |
| UNIFAP-2026-15 | INF-04 / INF-04-002 | D | Incluída |
| UNIFAE-2026-16 | INF-03 / INF-03-002 | B | Incluída |
| UNIFAE-2026-17 | INF-23 / INF-23-002 | C | Incluída |
| UNIFAE-2026-18 | INF-23 / INF-23-002 | A | Incluída |
| UNIFAE-2026-19 | — | D | Pendente |
| UNIFAE-2026-20 | — | B | Pendente |

## Pendências

1. **FAFIPA-2026-13:** inteligência artificial / agrupamento não supervisionado — fora dos 125 subtópicos existentes.
2. **FAFIPA-2026-16:** aprendizado não supervisionado e agrupamento — fora da matriz atual.
3. **FAFIPA-2026-18:** aprendizado supervisionado — fora da matriz atual.
4. **UNIFAE-2026-19:** não veio o arquivo `imagens_questoes/UNIFAE_Q19_WORD_INTERFACE.png`; essencial para localizar o cursor/ponteiro na tela do Word.
5. **UNIFAE-2026-20:** não veio o arquivo `imagens_questoes/UNIFAE_Q20_WORD_COMENTARIOS.png`; essencial para identificar visualmente o recurso inserido.

> **Atenção documental:** o material recebido cita PDFs, mas os PDFs não foram enviados neste lote. Registrei *provisório*, *preliminar*, *definitivo segundo o TXT* ou *não identificado*, sem homologação externa dos arquivos originais. As imagens mencionadas não foram inventadas nem incluídas.

## Testes e limitações

- `node --test tests/info*.mjs`: **139/139 aprovados** (128 anteriores + 11 novos).
- `node --test tests/*.test.mjs`: **180 aprovados, 17 falhas de legado de Português** (197 no total), mesmo número de falhas herdadas das últimas auditorias.
- `node --check`: passou nos arquivos do catálogo e novo arquivo real.
- Testes confirmam 500 autorais, 47 reais, filtro Real/Autoral/Ambas, 10 médias + 6 difíceis autorais em cada módulo, simulados com questões reais e salvamento com IDs compatíveis.
- **Não** houve verificação de duplicidade semântica/textual nem homologação real no navegador/Google Drive.
- A exibição do texto integral das questões em GitHub público depende das permissões aplicáveis ao material das bancas; adaptar o TXT tecnicamente não concede licença de publicação.

## Referências técnicas externas consultadas

- [Microsoft — operadores de cálculo do Excel](https://support.microsoft.com/pt-br/excel/using-calculation-operators-in-excel-formulas)
- [Microsoft — atalhos Windows / Snap Layouts](https://support.microsoft.com/pt-br/accessibility/windows/keyboard-shortcuts-in-windows)
- [Google — armazenamento compartilhado](https://support.google.com/accounts/answer/9312312?hl=en)
- [Google Meet — limites de participantes](https://support.google.com/meet/answer/7317473?hl=en)

As fontes acima apoiam esclarecimentos conceituais, mas não substituem os PDFs originais para homologar a transcrição de prova.
