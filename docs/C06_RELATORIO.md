# INFO-ESTUDO — Correção Pedagógica 06 (INF-10 a INF-13)

**Base auditada:** `profeniclas-lab/info-estudo`, branch `nova-arquitetura`, commit `b61870f4604bc65b96e02ca8850abe27e5d28b40`.

## Escopo

Quatro módulos, 80 questões autorais, sem mudança de código do motor:

| Módulo | Área | Questões |
| --- | --- | ---: |
| INF-10 | Google Planilhas: filtros, validação, gráficos, CSV e impressão | 20 |
| INF-11 | Internet, URL/DNS, HTTPS, transferência e dados do navegador | 20 |
| INF-12 | Navegadores, histórico, privacidade, perfis e compatibilidade | 20 |
| INF-13 | Operadores de busca, fontes, vigência e pesquisa documental | 20 |

## Intervenções efetuadas

- 80 explicações receberam fundamentação individualizada. Originalmente, 75 possuíam menos de 120 caracteres; após a revisão, nenhuma permaneceu abaixo de 120 caracteres. O critério de tamanho é um indicador editorial, **não** uma prova isolada de qualidade.
- 80 orientações de prova foram reescritas, cada uma ligada à operação ou ao erro conceitual exigido pela questão.
- Foram removidas 280 ocorrências de frases finais genéricas de comentários de alternativas, preservando o trecho fundamentado que já explicava a alternativa.
- Nos 20 itens de Certo/Errado, o comentário referente ao julgamento incorreto foi reescrito separadamente, para não ser mera reprodução do comentário correto.
- As 80 descrições de armadilha foram limpas de introduções repetitivas ou individualizadas.
- Foram mantidos os 80 enunciados, as 80 listas de alternativas, os 80 índices de gabarito, os 80 exemplos e os 80 desafios, assim como IDs, vinculações, tipos, dificuldades e origem.
- Todos os 12 itens `exceto` desses módulos já apresentavam a exceção no comando; nenhum enunciado precisou ser modificado.

### Distribuição de formatos

| Formato | Quantidade |
| --- | ---: |
| Certo ou Errado (`ce`) | 20 |
| Múltipla escolha (`classica`) | 12 |
| Sequência V/F (`vf`) | 8 |
| EXCETO (`exceto`) | 12 |
| Lacunas (`lacunas`) | 8 |
| Assertivas (`afirmacoes`) | 8 |
| Associação (`associacao`) | 12 |

### Exemplos de melhorias

- **INF-10:** separação explícita entre filtrar, classificar e excluir; preservação de códigos com zeros iniciais; escolha de gráficos e conferência da saída em PDF.
- **INF-11:** HTTPS e certificado não validam a veracidade do site; a verificação do host de uma URL é diferente de encontrar palavras no caminho.
- **INF-12:** limpar uma lista de downloads não significa excluir o arquivo do disco; navegação privada não equivale a anonimato na rede.
- **INF-13:** ausência de resultados no buscador não é certidão de inexistência; filtros de data não determinam vigência de atos oficiais.

## Integridade de dados de aprendizagem

A comparação diferencial por ID confirmou que os seguintes campos não mudaram em nenhuma das 80 questões: `id`, `moduleId`, `subtopicId`, `topic`, `type`, `difficulty`, `stem`, `options`, `answer`, `concept`, `newExample`, `challenge`, `tipo` e `origem`.

Alterações pedagógicas restritas a: `explanation`, `examTip`, `optionComments` e `trap`. Não houve remoção de questão nem migração de progresso.

O registro detalhado de cada ID e seus campos preservados está em `docs/C06_REGISTRO_80_QUESTOES.json`.

## Testes executados

| Suíte / verificação | Resultado |
| --- | --- |
| `node --test tests/info*.mjs` | **108/108 aprovados**, 0 falhas |
| `node --test tests/*.mjs` | **149/166 aprovados**, 17 falhas em testes legados de Português |
| `node --check` nos 4 arquivos alterados | **4/4 aprovados** |
| Importação do catálogo da aplicação | **25 módulos, 125 aulas, 125 diagnósticos, 500 questões** |
| Comparação de enunciados, alternativas e gabaritos | **80/80 preservados** |
| Comentário correto na alternativa de gabarito | **80/80 válidos** |
| Ausência de frases genéricas mapeadas nos 280 comentários | **280/280** |

As 17 falhas da execução geral pertencem a suítes do PT-ESTUDO herdadas, que ainda esperam módulos `POR`/`RED` ou antigas regras de backup. Isso não demonstra uma regressão neste lote, mas impede declarar aprovação geral irrestrita. Os logs executados estão no pacote.

## Conferência conceitual e limites

Foi realizada revisão editorial de todas as 80 explicações junto aos enunciados, alternativas e conceitos. Para aspectos sujeitos a versão ou configuração, foram consultadas referências oficiais (ver `C06_REFERENCIAS.md`). **Não houve correção de gabarito, nem certificação semântica independente por um segundo examinador**; testes estruturais não garantem ausência de ambiguidades em todos os itens. A revisão semântica externa das 500 questões continua pendente.

O conteúdo gerado **não foi testado em navegador com interações reais** e não fez acesso à conta Google do estudante. Resta homologar salvamento/restauração Google Drive e navegação na implantação após o upload. O workflow CI anteriormente autorizado ainda não aparece no GitHub; não foi adicionado neste lote, pois o escopo aqui é apenas pedagógico.

## Observação editorial remanescente

O enunciado de `Q-INF-11-003-03` emprega a formulação pouco elegante “INCORRETA (EXCETO às demais)”. Ela deixa evidente a intenção, mas recomenda-se simplificar em correção futura, com controle de versão do item se a alteração vier a impactar seu significado. Este pacote optou por **não modificar nenhum enunciado**, priorizando a estabilidade de progresso.

## Instalação

Adicionar ou substituir exclusivamente os quatro arquivos em `js/data/informatica/`, conforme `LEIA-ME-INSTALACAO.md`. Nenhum commit foi realizado pelo assistente.
