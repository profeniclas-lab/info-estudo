# INFO-ESTUDO — Fase C · Lote de conteúdo INF-10 a INF-13

**Repositório:** `profeniclas-lab/info-estudo` · branch `nova-arquitetura`  
**Base de desenvolvimento confirmada no GitHub:** `8e7dcd4fb0b85a2cf0966a4ec5691eb2f8a88309`  
**Entrega:** ZIP incremental com arquivos completos. Não foi feito commit remoto.

## Escopo

| Módulo | Conteúdo | Aulas | Diagnósticos | Questões médias | Difíceis | Total |
|---|---|---:|---:|---:|---:|---:|
| INF-10 | Google Planilhas — análise, gráficos e impressão | 5 | 5 | 10 | 10 | 20 |
| INF-11 | Internet, web e serviços digitais | 5 | 5 | 10 | 10 | 20 |
| INF-12 | Navegadores Chrome, Edge e Firefox | 5 | 5 | 10 | 10 | 20 |
| INF-13 | Pesquisa avançada e avaliação de fontes | 5 | 5 | 10 | 10 | 20 |
| **Novos** | | **20** | **20** | **40** | **40** | **80** |

Após instalar: **13/25 módulos disponíveis**, **65 aulas**, **65 diagnósticos**, **260 questões autorais**. INF-14 a INF-25 permanecem planejados.

## Contrato aplicado

- Um diagnóstico conceitual frente/verso por subtópico, sem correção textual automática.
- Aula desenvolvida por subtópico (`id`, `objective`, `concept`, `explanation`, `example`, `examTip`, `summary`, `reviewQuestion`, `reviewAnswer`).
- Quatro questões por subtópico: primeira média de C/E, segunda média de outro formato, duas difíceis com formatos variados.
- Sete formatos por módulo: `ce`, `vf`, `afirmacoes`, `associacao`, `lacunas`, `classica`, `exceto`.
- Comentário específico por alternativa, explicação, conceito, armadilha, exemplo inédito e desafio.
- C/E em ordem fixa: CERTO/ERRADO; demais posições de resposta distribuídas por permutação determinística **preservando comentários e gabarito**.
- Todos os 80 itens são **AUTORAIS**; nenhuma questão foi apresentada como prova real.
- A explicação de HTTPS enfatiza proteção da conexão, não confiabilidade automática; navegação privada não significa anonimato; datas de busca não garantem vigência.

## Registro de gabaritos

`docs/FASE_C_INF10_13_GABARITOS.json` apresenta 80 linhas com ID, formato, subtópico, dificuldade, opção e justificativa da resposta, índice calculado a partir do comentário marcado como correto e índice gravado. É uma **conferência editorial interna**, com comparação estrutural; não representa revisão externa independente. Na seção de testes há casos de coerência conceitual e casos de funcionamento reais do motor em Node. A solução editorial pode conter erro residual, apesar das verificações.

## Alterações em arquivos previamente autorizados

Somente os quatro agregadores curriculares foram atualizados:

1. `js/data/modules.js`: publica INF-10 a INF-13 e mantém os demais módulos planejados.
2. `js/data/lessons.js`: importa as 20 aulas novas.
3. `js/data/diagnostics.js`: importa os 20 diagnósticos novos.
4. `js/data/questions.js`: importa as 80 questões novas.

Foram atualizadas **apenas contagens e limites obsoletos dos testes anteriores**, sem remover verificações pedagógicas ou de isolamento; e criado um novo teste do lote. Nenhum arquivo de `js/core/`, `js/features/`, `js/config/` ou `css/` foi modificado. **Não foram adicionados filtros** ao Banco de Questões.

## Limitações e homologação

- Os testes locais usam Node e simulações em memória; navegação visual e Google Drive real **não foram homologados**.
- Menus e recursos de navegadores podem mudar por versão ou plataforma, e opções de Planilhas podem depender da localidade.
- Conferir após publicar: INF-10 a INF-13 em Módulos; aulas/diagnósticos; sessão de 16 exercícios com 10 médias e 6 difíceis; simulado com 20 itens; filtro “Não respondidas”; persistência e backup exclusivos INFO.
- Não executar “Reiniciar progresso” para testar, nem importar backups PT/ADM no INFO.

## Fontes oficiais consultadas

- **Google Planilhas — classificação e filtros:** https://support.google.com/docs/answer/3540681
- **Google Planilhas — formatação condicional:** https://support.google.com/docs/answer/78413
- **Google Planilhas — gráficos:** https://support.google.com/docs/answer/63824
- **Google Planilhas — impressão:** https://support.google.com/docs/answer/7663148?hl=pt-BR
- **Google Planilhas — separação de campos:** https://support.google.com/docs/answer/6325535
- **MDN — visão geral do HTTP:** https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview
- **MDN — cookies:** https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Cookies
- **Chrome — janela anônima:** https://support.google.com/chrome/answer/95464
- **Edge — InPrivate:** https://support.microsoft.com/pt-br/edge/browse-inprivate-in-microsoft-edge
- **Firefox — navegação privativa:** https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history
- **Google Search — refinamento de buscas:** https://support.google.com/websearch/answer/2466433

## Instalação

1. Confira se a branch `nova-arquitetura` contém os arquivos de INF-01 a INF-09.
2. Extraia este ZIP e **envie arquivos descompactados**, preservando caminhos `js/data/informatica/`, `js/data/`, `tests/` e `docs/`.
3. **Substitua apenas os arquivos presentes no ZIP**; não remova a pasta `js` inteira nem aplique o ZIP em PT-ESTUDO ou ADM-ESTUDO.
4. Faça o commit manual, aguarde a publicação do GitHub Pages e confira os módulos INF-10 a INF-13.
5. Opcional: `node --experimental-default-type=module --test tests/info-*.test.mjs` numa cópia completa do repo.
