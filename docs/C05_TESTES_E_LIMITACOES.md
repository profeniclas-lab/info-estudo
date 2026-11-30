# Evidências e limites de testes — Correção 05

## Resultado na base antes de editar

- `node --test tests/info*.mjs`: 108 aprovados, 0 falhas.
- `node --test tests/*.mjs`: 149 aprovados, 17 falhas legadas.

## Resultado após substituir INF-06 a INF-09

- `node --check` nos quatro módulos: sem erros.
- `node --test tests/info*.mjs`: 108 aprovados, 0 falhas; consulte `C05_INFO_TESTS.txt`.
- `node --test tests/*.mjs`: 149 aprovados, 17 falhas; consulte `C05_GLOBAL_TESTS.txt`.
- 22 verificações matemáticas de base e referências: 22 aprovadas; consulte `C05_CALCULOS_CONFERIDOS.json`.
- Comparação de 80 questões antes/depois: somente campos `explanation` e `examTip` mudaram; consulte `C05_VERIFICACAO_DIFERENCIAL.json`.

## Interpretação

Os testes de software são regressivos e estruturais; **não garantem que uma nova explicação esteja correta do ponto de vista pedagógico**. A revisão editorial considerou cada enunciado, a resposta marcada, os comentários existentes e a relevância da fundamentação adicional. O conjunto completo ainda precisa de revisão externa ou validação pedagógica independente, especialmente nos casos de comportamento de ferramentas dependente da versão/configuração.

A suíte global contém arquivos de testes herdados do PT-ESTUDO, cujos pressupostos não representam o currículo atual de Informática. Os testes não foram excluídos nem modificados.

A execução do site no navegador e o Google Drive real não foram testados neste ambiente.
