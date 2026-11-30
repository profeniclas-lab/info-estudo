# Resultado efetivo dos testes e limites

| Comando / verificação | Resultado |
|---|---|
| `node --check` para os 5 arquivos | 5 aprovados |
| `node --test tests/info*.mjs` | 108 aprovados, 0 falhas |
| `node --test tests/*.test.mjs` | 149 aprovados, 17 falhas herdadas de Português |
| Verificador diferencial sobre 100 questões | IDs/índices/alternativas/origens/comentários/formatos preservados |
| Gabaritos verificados por cálculos simples em casos de unidade e backup | Sem divergências nos casos testados |
| Testes interativos em navegador | Não executados |
| Login OAuth e backup/restauração na conta real do Google Drive | Não executados |

O arquivo `C04_INFO_TESTS.txt` contém a saída integral do comando de testes específicos. O arquivo `C04_GLOBAL_TESTS.txt` contém inclusive as mensagens das 17 falhas legadas. O JSON diferencial lista cada um dos arquivos, alterações e contagens.

Conforme a distinção pedagógica adotada pelo projeto, **a ausência de erro de sintaxe e a passagem nos testes não certificam, isoladamente, a correção semântica de todos os gabaritos**.
