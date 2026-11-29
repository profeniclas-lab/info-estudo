# INFO-ESTUDO · Fase C · Lote INF-18 a INF-21

**Produção incremental local:** versão do GitHub verificada `7234fcb70379527d3907d9361e85284b4ffc65e9` (branch `nova-arquitetura`), que contém apenas INF-01 a INF-13. Este pacote parte dos arquivos do lote INF-14 a INF-17, ainda não publicados no GitHub na verificação. **Instale INF-14..17 antes de INF-18..21.** Nenhuma alteração foi gravada diretamente no GitHub.

## Entrega pedagógica

| Módulo | Conteúdo | Aulas | Diagnósticos | Médias | Difíceis | Questões |
|---|---|---:|---:|---:|---:|---:|
| INF-18 | Segurança da informação — princípios | 5 | 5 | 10 | 10 | 20 |
| INF-19 | Ameaças digitais e engenharia social | 5 | 5 | 10 | 10 | 20 |
| INF-20 | Higiene digital e proteção de dados | 5 | 5 | 10 | 10 | 20 |
| INF-21 | Microsoft Word — edição e formatação | 5 | 5 | 10 | 10 | 20 |
| **Total** | | **20** | **20** | **40** | **40** | **80** |

**Total previsto após instalar os dois lotes em sequência:** 21 de 25 módulos disponíveis, 105 aulas, 105 cartões diagnósticos, 420 questões autorais; INF-22 a INF-25 permanecem planejados.

Cada aula possui objetivo, conceito, explicação teórica com distinções, aplicação prática, erros comuns, exemplo, dica de prova, resumo e recuperação ativa. As 20 aulas possuem explicações distintas de mais de 1900 caracteres, em quatro unidades de leitura. Diagnósticos possuem uma pergunta de compreensão e resposta fundamentada por subtópico. Questões: quatro por subtópico, duas médias (primeira sempre Certo/Errado) e duas difíceis. Formatos presentes: afirmacoes=9, associacao=5, ce=20, classica=8, exceto=20, lacunas=7, vf=11. Gabaritos C/E: 10 CERTO / 10 ERRADO. Os demais gabaritos tiveram ordem embaralhada com manutenção simultânea dos comentários e índices.

As questões foram criadas como autorais (`tipo=AUTORAL`, `origem=AUTORAL_INEDITA`), com comentários diferentes para cada opção, explicação, conceito, armadilha, dica de prova, novo exemplo e desafio. Não foram atribuídas bancas, provas nem gabaritos externos inventados. O módulo INF-19 é **exclusivamente defensivo**: prevenção e comunicação de incidentes, sem passos de execução de ameaças.

**Auditoria dos gabaritos:** `docs/FASE_C_INF18_21_GABARITOS.json` contém 80 entradas com ID, formato, nível, alternativa correta, índice do gabarito, justificação e comparação com comentário da opção. Revisão editorial interna; não é revisão externa independente por especialista ou banca. Os testes de software não demonstram, sozinhos, que a resposta técnica está correta.

## Alterações autorizadas

- `js/data/modules.js`: marca INF-18 a INF-21 como disponíveis após conteúdo completo;
- `js/data/lessons.js`: importa e agrega 20 aulas;
- `js/data/diagnostics.js`: importa e agrega 20 flashcards;
- `js/data/questions.js`: importa e agrega 80 questões;
- `tests/info-*.test.mjs`: atualiza as contagens globais, preserva os testes anteriores e inclui teste próprio do lote.

Não houve alteração em `js/core/`, `js/features/`, CSS, localStorage, Google Drive, `module-detail`, sistema de simulados ou filtros do Banco de Questões. As mudanças nos agregadores curriculares já foram autorizadas anteriormente.

## Fontes de consulta

- NIST: Confidencialidade, integridade e disponibilidade: https://csrc.nist.gov/glossary/term/information_security
- NIST: Glossário para conceitos de autenticação e incidentes: https://www.nist.gov/itl/smallbusinesscyber/training/glossary
- ANPD: Guia orientativo de segurança da informação: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte
- Microsoft: Tarefas básicas no Word: https://support.microsoft.com/pt-br/word/basic-tasks-in-word
- Microsoft: Projetar e editar no Word: https://support.microsoft.com/pt-br/word/training/design-and-edit-in-word
- Microsoft: Personalizar e criar estilos no Word: https://support.microsoft.com/pt-br/word/customize-or-create-new-styles
- Microsoft: Cabeçalhos e rodapés: https://support.microsoft.com/pt-br/word/training/insert-a-header-or-footer
- Microsoft: Inserir uma tabela: https://support.microsoft.com/pt-br/word/training/insert-a-table

## Testes e limitação de homologação

O arquivo `docs/FASE_C_INF18_21_TESTES.txt` registra os resultados executados localmente. Os testes simulam estruturas e fluxo de estudo; **não comprovam o funcionamento no navegador real nem transferências efetivas com o Google Drive**. Após instalação, verificar um diagnóstico, aula, sessão de exercícios e simulado em cada novo módulo; conferir preservação de progresso ao recarregar a página sem reiniciar estado.

## Instalação em ordem

1. Confirme o conteúdo INF-01 a INF-13 na branch `nova-arquitetura`.
2. **Instale o lote INF-14 a INF-17 entregue anteriormente e faça commit.**
3. Extraia este ZIP; envie arquivos novos e substitua apenas os caminhos listados no manifesto, preservando o restante do repositório. Não substitua a pasta inteira.
4. Faça commit manual, acompanhe a publicação e execute a homologação. Não use “reiniciar progresso” para testar armazenamento.
