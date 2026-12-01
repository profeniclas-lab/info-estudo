# INFO-ESTUDO — Relatório pedagógico do Lote REAL 06

**Base:** branch `nova-arquitetura`, commit `38db2d3643b9eac71ed69e68532dc8d9290bde47`.

O pacote chamado anteriormente “Lotes 05 + 06” foi desconsiderado. O Lote 05, já publicado no repositório, permanece intacto.

## Triagem do material recebido

- `Disciplina_informatica(7).txt`: 22 questões.
- `Consolidado_Informatica(1).txt`: o mesmo conteúdo de 22 questões, exceto pela linha do título.
- `Disciplina_informatica_e_tecnologia.txt`: 5 das questões que já integram as 22 anteriores.
**Referências distintas entre os TXT: 22.**
**Questões novas classificadas neste lote: 15.**
**Pendentes de avaliação curricular ou imagem: 7.**

## Questões incluídas

| Prova | Número | Módulo / subtópico | Gabarito documental | Resolução independente |
|---|---:|---|---|---|
| UFRJ | 25 | `INF-25-004` | A | A |
| UFRJ | 27 | `INF-12-003` | E | E |
| UFRJ | 28 | `INF-03-002` | B | B |
| UFRJ | 29 | `INF-20-004` | D | D |
| UFRJ | 30 | `INF-05-004` | C | C |
| CRMV-RN | 31 | `INF-02-002` | CERTO | CERTO |
| CRMV-RN | 33 | `INF-05-004` | CERTO | CERTO |
| CRMV-RN | 36 | `INF-17-002` | ERRADO | ERRADO |
| CRMV-RN | 37 | `INF-19-003` | CERTO | CERTO |
| CRMV-RN | 38 | `INF-19-003` | ERRADO | ERRADO |
| PROCON-RJ | 16 | `INF-11-004` | E | E |
| PROCON-RJ | 17 | `INF-03-004` | C | C |
| PROCON-RJ | 18 | `INF-17-001` | D | D |
| PROCON-RJ | 19 | `INF-19-001` | B | B |
| PROCON-RJ | 41 | `INF-18-002` | B | B |

## Pendências — não importadas

| Referência | Motivo |
|---|---|
| UFRJ-026 | A imagem da operação escolhida na janela Elementos do LibreOffice Math está ausente; o texto não permite validar visualmente o símbolo. O conteúdo específico do Math também não está entre os 125 subtópicos. |
| CRMV-RN-032 | Edição/exclusão de mensagens no Microsoft Teams não corresponde diretamente aos subtópicos do módulo centrado em Google Workspace. |
| CRMV-RN-034 | Metadados AndroidManifest.xml do Android não têm subtópico próprio na matriz do INFO-ESTUDO. |
| CRMV-RN-035 | Isolamento de aplicativos Android em sandbox não está contemplado como tema curricular específico. |
| CRMV-RN-039 | Aprendizado supervisionado em inteligência artificial está fora dos subtópicos atuais. |
| CRMV-RN-040 | Deep learning e redes neurais artificiais não estão na matriz curricular atual. |
| PROCON-RJ-020 | Aprendizado supervisionado para classificação documental por IA não está contemplado na matriz atual. |

## Observações editoriais

- UFRJ 25: a extração TXT apresenta “eu” em alternativas; preservar transcrição e confirmar no PDF se necessário. A alternativa A foi resolvida independentemente como `ls -lRt`.
- UFRJ 26: figura indispensável do LibreOffice Math não fornecida; não foi inventada nem substituída.
- CRMV-RN 31–40: o contexto de Matemática sobre pescaria foi misturado ao TXT; foi desconsiderado por ser alheio às questões de Informática.
- CRMV-RN 37: retirada a palavra isolada “Prova”, decorrente de artefato da extração.
- PROCON-RJ 17: Copilot é o gabarito documental; funções dependem da versão. A Cortana foi descontinuada como aplicativo autônomo.
- PROCON-RJ 18: o encaminhamento unicast conhecido por endereço MAC não exclui broadcast ou flooding de destinos desconhecidos; explicação inclui ressalva.

## Contagem acumulada

| Categoria | Antes | Depois |
|---|---:|---:|
| Autorais | 500 | 500 |
| Reais | 78 | 93 |
| **Total** | **578** | **593** |

## Validação realizada

- `node --test tests/info-*.test.mjs`: **160 testes aprovados, 0 falhas**.
- 15 IDs novos com sufixo `-L06` e todos únicos.
- Gabaritos documentais mantidos, todos iguais às resoluções independentes neste conjunto.
- Metadados de fonte e situação do gabarito preservados conforme os TXT.
- A matriz permanece com 25 módulos; progresso e funcionamento dos exercícios autorais não foram alterados.
- Nenhuma comparação de enunciados repetidos com o banco anterior foi realizada.
- PDFs originais e licenças de publicação não foram verificados.

## Arquivos para upload

O ZIP contém apenas os arquivos novos/modificados nas pastas `js/`, `tests/` e `docs/`, todos completos, não trechos de substituição. Extraia e envie os arquivos mantendo suas pastas. Não apague o restante do repositório.
