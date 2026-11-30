# INFO-ESTUDO — Correção Pedagógica 03 (INF-14 a INF-17)

**Data da auditoria:** 30/11/2026  
**Repositório-base:** `profeniclas-lab/info-estudo` · branch `nova-arquitetura`  
**Commit-base conferido:** `39c6053d21a53b74d6f6222a1d41af549595c746`  
**Natureza:** ZIP incremental, sem alteração remota do repositório e sem alterar progresso.

## Escopo

Revisão de 80 questões pedagógicas dos módulos: INF-14 (correio eletrônico), INF-15 (Google Workspace e colaboração), INF-16 (fundamentos de redes), INF-17 (equipamentos e protocolos). Há quatro arquivos JavaScript **completos**, para substituir os existentes nos caminhos originais.

Alterações realizadas:

- Reescritos **80 exemplos inéditos**, com situações concretas de rotina administrativa; não são cópias dos enunciados.
- Reescritos **80 desafios** de transferência/aplicação, sem a fórmula repetida “No tema ... compare ...”.
- Revisados os **280 comentários de alternativas**: retiradas terminações editoriais genéricas; em 20 questões de Certo/Errado, a justificativa da alternativa incorreta foi refeita com fundamentação específica; corrigida a gramática das justificativas de combinações V/F.
- Enxugadas 80 explicações retirando frase genérica, preservando o núcleo explicativo e o conceito; a menor explicação resultante tem pelo menos 130 caracteres.
- Reformulado o campo `trap` de cada questão com referência ao erro conceitual de um distrator efetivo.
- Esclarecido comando **EXCETO** em exatamente dois enunciados: `Q-INF-14-002-04` e `Q-INF-17-004-04`. O sentido da resposta não mudou.

**Preservação comprovada por comparação antes/depois:** IDs (80/80), área, vínculo ao módulo e subtópico, dificuldade, tipo, opções (inclusive ordem), índices de gabarito, `concept`, `examTip`, origem e natureza autoral (80/80). Os demais 420 itens permanecem sem modificações neste pacote.

## Resultados de validação

| Verificação | Resultado |
|---|---|
| Comando `node --test tests/info*.mjs` | **108 aprovados / 108 executados, 0 falhas** |
| `node --check` dos quatro arquivos modificados | **4/4 aprovados** |
| IDs, gabaritos, alternativas e campos imutáveis | **80/80 conferidos e preservados** |
| Exemplos novos distintos | **80/80 únicos** |
| Desafios novos distintos | **80/80 únicos** |
| Comentários alinhados ao gabarito | **280/280, uma alternativa correta por questão** |
| Tipos EXCETO com comando explícito | **17/17 neste grupo** |
| Suíte global `node --test tests/*.mjs` | **149 aprovados, 17 falhas em testes legados PT** |

A suíte global contém testes herdados de Português/Redação Oficial e não foi alterada neste pacote. Seus 17 resultados negativos **não foram corrigidos nem ocultados**. O workflow autorizado executa exclusivamente a suíte `info*.mjs`, preservando os legados para futura decisão.

## Verificação de fundamentos técnicos

Foram verificadas referências documentais públicas sobre arquivamento no Gmail, permissões do Drive, propriedade de arquivos e DHCP. Esta checagem reforça exemplos específicos, mas **não equivale à resolução semântica externa independente das 500 questões**; a homologação final continua condicionada à revisão dos demais grupos e à execução no navegador e no Google Drive real.

- Gmail — arquivamento e Todos os e-mails: https://support.google.com/mail/answer/6576
- Google Drive — compartilhar e alterar permissões: https://support.google.com/docs/answer/2494822
- Google Drive — transferência de propriedade: https://support.google.com/drive/answer/2494892
- Microsoft Learn — DHCP: https://learn.microsoft.com/pt-br/windows-server/troubleshoot/dynamic-host-configuration-protocol-basics

## Workflow GitHub Actions

O workflow `.github/workflows/info-ci.yml` foi autorizado na Correção 02, mas **não consta no GitHub no commit-base**. Por isso, foi incluído novamente, com o mesmo conteúdo e sem nenhuma alteração adicional no motor.

- Branches: `nova-arquitetura` e `main`; gatilhos: push, pull request e execução manual.
- Node.js 22, ação de checkout e `node --test tests/info*.mjs`.
- Sem permissões de escrita no repositório e sem publicação ou alteração de progresso.
- Sua efetiva execução no GitHub só poderá ser comprovada depois da instalação pelo usuário.

## Limitações e pendências

1. Este lote revisa **somente INF-14 a INF-17**; ainda restam avaliações das explicações curtas de **INF-01 a INF-13**, não devendo ser confundidas com erros certos.
2. A revisão semântica independente de todas as **500 questões** ainda não foi concluída. Os testes automatizados verificam contratos, coerência de objeto e dados, não substituem uma banca revisora.
3. A homologação visual do aplicativo, a persistência em navegadores reais e o ciclo Google Drive (autorizar, salvar, baixar, restaurar e comparar progresso) continuam pendentes.
4. As 17 falhas legadas permanecem registradas; não há autorização para remover ou reescrever esses testes.

## Arquivos efetivamente substituídos/criados

- `js/data/informatica/inf-14-questions.js` — substituir.
- `js/data/informatica/inf-15-questions.js` — substituir.
- `js/data/informatica/inf-16-questions.js` — substituir.
- `js/data/informatica/inf-17-questions.js` — substituir.
- `.github/workflows/info-ci.yml` — **criar**, pois permanece ausente no GitHub; já autorizado.

Os relatórios em `docs/` são documentação opcional e não interferem no aplicativo. **Não substitua os agregadores curriculares nem outros arquivos.**
