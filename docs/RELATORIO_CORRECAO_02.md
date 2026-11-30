# INFO-ESTUDO — Correção Pedagógica 02 e CI autorizado

Data: 29/11/2026, fim da tarde/noite no horário do Brasil.  
Repositório: `profeniclas-lab/info-estudo` · branch: `nova-arquitetura`  
**Base:** `89709af08e6ed0887faa65b02187eda363205e9d`.  
**Escopo:** melhorar a qualidade textual de INF-18, INF-19, INF-20 e INF-21, sem modificar respostas ou estruturas pedagógicas, e criar apenas o workflow de CI aprovado pelo usuário.

## 1. Correção pedagógica

| Métrica | Resultado |
|---|---:|
| Módulos revisados neste lote | 4 |
| Questões cujos comentários foram revisados | 80 |
| Novos exemplos de aplicação contextualizados | 80 |
| Novos desafios específicos (sem o molde repetitivo) | 80 |
| Comandos de tipo EXCETO esclarecidos | 16 |
| Explicações com trecho final redundante removido | 80 |
| Campos `trap` com trechos redundantes removidos | 80 |
| IDs alterados | 0 |
| Alternativas / posições dos gabaritos alteradas | 0 |
| Dificuldade, tipo e origem alterados | 0 |

As alternativas mantiveram os fundamentos já escritos, mas perderam terminações editoriais automáticas que não distinguiam por que a alternativa estava certa/errada. Dois comentários muito concisos receberam aprofundamento específico (dados pessoais e acessibilidade do Word). Os comandos EXCETO passaram a utilizar uma formulação positiva seguida da exceção, sem dupla negação.

**Exemplo de revisão — `Q-INF-18-002-04`:** antes, o comando era “Qual conduta NÃO segue o menor privilégio?”; depois, “Todas as condutas seguintes respeitam o princípio do menor privilégio, EXCETO:”. A resposta segue sendo a atribuição indiscriminada de perfil administrador. A nova aplicação discute a revisão de permissões após transferência de setor, e o desafio avalia o risco de dar perfil administrativo quando a tarefa exige apenas cadastrar solicitações.

**Exemplo — `Q-INF-21-003-04`:** ao comparar apenas negrito com a aplicação de estilos de título, a nova aplicação explica por que o sumário automático precisa de estrutura de títulos, e o desafio pede um procedimento para manter o documento atualizável.

## 2. Controle de compatibilidade

Foi comparada cada uma das 80 questões modificadas contra o artefato publicado exatamente na base indicada. Foram verificados os campos `id`, `moduleId`, `subtopicId`, `topic`, `type`, `difficulty`, `options`, `answer`, `concept`, `examTip`, `tipo` e `origem`: todos preservados. As 500 questões mantiveram IDs únicos, e a distribuição obrigatória de duas questões médias, duas difíceis e uma média de Certo/Errado por subtópico continuou válida.

O registro `VERIFICACAO_DIFERENCIAL.json` contém os campos alterados por questão, o índice e o conteúdo da alternativa correta. Ele é uma **checagem de estabilidade e consistência**, não uma nova resolução independente dos 500 gabaritos.

## 3. Workflow GitHub Actions (mudança estrutural autorizada)

Novo arquivo `.github/workflows/info-ci.yml`. Dispara em push, pull request ou acionamento manual na branch `nova-arquitetura` (e em `main`, caso seja usada). Instala Node.js 22 e executa `node --test tests/info*.mjs`. Não altera testes antigos nem substitui o workflow de publicação GitHub Pages.

O YAML foi analisado em parser local e o mesmo comando foi executado na cópia publicada. A execução real do novo workflow no serviço GitHub Actions depende do upload e commit manual.

## 4. Testes reais nesta cópia

- `node --test tests/info*.mjs`: **108 aprovados, 0 falhas**;
- `node --test tests/*.mjs`: **149 aprovados, 17 falhas**, todas preexistentes nos testes legados de Português;
- Verificação sintática dos quatro arquivos JavaScript: **4 aprovados**;
- Comparação diferencial das 80 questões: campos de identidade, alternativas e gabaritos **preservados**;
- 80 exemplos únicos, 80 desafios únicos; nenhum dos desafios do lote contém a abertura editorial repetitiva; nenhum `exceto` do lote omite EXCETO;
- Não foi realizado teste OAuth real nem homologação visual do navegador.

## 5. Pendências exatas após a correção

| Categoria | Quantidade |
|---|---:|
| Desafios ainda padronizados em INF-14 a INF-17 | 80 |
| Explicações com menos de 120 caracteres em INF-01 a INF-13, para avaliação individual | 237 |
| Comandos tipo EXCETO sem a palavra literal em INF-01 a INF-17 | 3 |
| Falhas de testes PT herdados na suíte global (não removidos) | 17 |

**Etapa seguinte recomendada:** correção dos 80 desafios e comentários de INF-14 a INF-17, seguida de leitura e aprofundamento seletivo das 237 explicações concisas dos módulos INF-01 a INF-13. O encerramento da homologação depende da prova funcional no navegador e dos testes reais de backup/Google Drive, que devem ser executados em sessão autorizada do usuário.

## 6. Referências técnicas de conferência

- ANPD, orientações sobre tratamento pelo Poder Público e necessidade: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_tratamento_de_dados_pessoais_pelo_poder_publico
- Microsoft, inserir sumário usando estilos de título: https://support.microsoft.com/pt-br/word/training/insert-a-table-of-contents
- Microsoft, adicionar um título no Word: https://support.microsoft.com/pt-br/word/add-a-heading-in-a-word-document

A referência à documentação externa complementa a conferência editorial e não demonstra certificação externa de todos os itens.
