# INFO-ESTUDO — Correção pedagógica 01: INF-22 a INF-25

**Base verificada:** `315f7fe44ebc296d5b4247e8b2bf57b391a3d3a8` (`nova-arquitetura`, artefato do GitHub Pages).  
**Status:** correção editorial executada em cópia local, pronta para instalação; **homologação final não concluída**.

## Resultado concreto

- Revisadas as **80 questões** dos módulos `INF-22` a `INF-25` (20 por módulo).
- Reescritos **80 exemplos** e **80 desafios** para situações específicas da questão, com situações administrativas e cálculos quando pertinentes.
- Revistos os **comentários de todas as 80 questões**, eliminando a frase repetitiva identificada na auditoria e preservando as justificativas técnicas individuais. Nos casos curtos, incluí complementos específicos.
- Reformuladas **7 perguntas do tipo EXCETO** com comando mais claro. As demais 73 mantiveram literalmente o enunciado.
- Refatoradas as observações de pegadinha (`trap`) e eliminada a frase editorial de encerramento repetida em `explanation`.
- Nenhum ID, alternativa, índice de gabarito, dificuldade, origem ou vínculo módulo/subtópico foi alterado. Isso preserva o histórico de progresso associado aos IDs.
- Nenhum arquivo estrutural, teste, CSS, HTML, armazenamento, Google Drive ou agregador curricular foi modificado.

## Testes executados

| Teste | Resultado |
|---|---|
| Suíte automatizada específica do INFO | **108/108 aprovados** |
| Suíte global que inclui PT legado | **149 aprovados; 17 falhas preexistentes** |
| Sintaxe dos 4 arquivos | **4/4 aprovados** |
| Total do banco | **500 questões, 500 IDs distintos** |
| Exemplos e desafios no lote | **80 + 80 distintos** |
| Comandos EXCETO do lote sem a palavra EXCETO | **0** |
| Frase genérica identificada nos comentários do lote | **0 ocorrências** |

A análise independente de seis resultados objetivos foi concluída (intervalos Excel, fórmula relativa/mista, SE e SOMA). Isso **não garante que todos os 500 itens tenham passado por validação semântica independente**. A matriz completa e a conferência das questões restantes continuam exigindo trabalho editorial.

## Pendências reais no conteúdo total

- **160 desafios padronizados** permanecem nos módulos `INF-01` a `INF-21`.
- **237 explicações curtas (menos de 120 caracteres)** fora deste lote merecem avaliação caso a caso; não são erros por definição.
- **19 questões do tipo `exceto`** fora deste lote usam comandos equivalentes como “incorreta” ou “não”, que merecem uniformização com revisão semântica.
- Os itens de associação têm o mesmo padrão de mapeamento correto no lote; esse padrão merece diversificação em versões futuras, **sem reordenar gabaritos de questões que já possuem histórico**.
- A suíte global contém **17 falhas em testes legados PT**. Não houve alteração estrutural para corrigir os testes; é preciso aprovar previamente essa manutenção.
- Navegador real e Google Drive OAuth não foram homologados; dependem de uma execução autorizada e controlada. Não manipular dados reais sem backup testado.

## Instalação incremental

1. No GitHub, abra o repositório `profeniclas-lab/info-estudo`, branch `nova-arquitetura`.
2. Extraia o ZIP. **Substitua somente os quatro arquivos** em `js/data/informatica/inf-{22,23,24,25}-questions.js`.
3. Os arquivos em `docs/` são evidências opcionais, não necessários para a execução; caso desejado, envie-os mantendo os caminhos.
4. Faça o commit manual e teste uma questão EXCETO e uma questão C/E de cada módulo.
5. Antes de instalar, confira se a branch ainda corresponde à base; se houver atualização concorrente, compare as alterações para não sobrescrever conteúdo novo.

**Não houve commit automático nem mudança no repositório.**
