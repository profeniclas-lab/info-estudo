# INFO-ESTUDO — INF-26 | Instalação pelo GitHub, sem Python

**Base verificada:** `profeniclas-lab/info-estudo`, branch `nova-arquitetura`, commit `0b1c17678b5e3f3694fc46eca1163e019aa3598c` (01/12/2026).

**Atenção:** o ZIP é incremental. Ele contém apenas arquivos novos e modificados, **com seu conteúdo completo**. Não substitui o repositório inteiro. Não remova os demais arquivos existentes.

1. Faça backup de seu progresso pedagógico pelo botão já existente no aplicativo.
2. Baixe o pacote `INFO_ESTUDO_INF26_PRONTO_PARA_GITHUB.zip` e extraia normalmente no Windows.
3. Abra o repositório do INFO-ESTUDO no navegador, selecione `nova-arquitetura` e clique em **Add file → Upload files**.
4. Envie o conteúdo extraído **mantendo os caminhos `js/data/...`, `tests/...` e `docs/...`**, e aceite sobrescrever os arquivos de mesmo nome. Se o navegador não preservar a estrutura de pastas ao arrastar, faça o upload por pasta diretamente no caminho correspondente, sem criar uma pasta externa com o nome do ZIP.
5. Salve com **Commit changes** e verifique o fluxo `INFO-ESTUDO CI` na aba **Actions**.
6. Abra o aplicativo e verifique a presença de INF-26 no painel; teste cinco diagnósticos, cinco aulas, Exercícios, Banco e Simulado. Confira o conteúdo de Teams em INF-15 e Android em INF-20. Faça nova cópia de progresso quando terminar.

## Resultado esperado

- 26 módulos; 130 subtópicos; 130 aulas; 26 conjuntos de diagnósticos;
- 520 questões autorais (20 novas em INF-26), 93 reais preexistentes; 613 no total;
- Sem alteração dos IDs e do histórico das 593 questões anteriormente existentes;
- O novo módulo INF-26 usa 10 questões médias e sorteia 6 dentre 10 difíceis nas sessões de aprendizagem;
- LibreOffice Math permanece fora da atualização.

Os testes locais `node --test tests/info*.test.mjs` foram aprovados: **168 testes, 0 falhas**. Estes testes não substituem a homologação manual no navegador.

## As questões reais pendentes

As seis de IA e as de Teams/Android que agora podem ser classificadas permanecem no relatório `INF26_PENDENCIAS_E_CRITERIOS.md`, pois ainda dependem de conferência de fonte/gabarito e condições de reprodução antes de publicação no repositório público. Elas **não** foram contadas como importadas.
