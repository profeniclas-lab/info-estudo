# INFO-ESTUDO
# https://profeniclas-lab.github.io/info-estudo/

Aplicativo modular para estudar **Informática em concursos públicos de nível médio**.

- Repositório de destino: `profeniclas-lab/info-estudo`, branch `nova-arquitetura`.
- Motor original de navegação, simulados, revisão, estatísticas, backup e interface preservado.
- **Fase B — isolamento da identidade**, com chaves, backup, Google Drive, tema e validações próprios.
- **O catálogo de Informática está temporariamente vazio** até a Fase C. Os materiais originais de Português continuam preservados na pasta `js/data/portugues/`, mas não são importados pelos catálogos ativos.

## Segurança do progresso

O progresso INFO utiliza somente `infoEstudo.v1.state`, diferente de `ptEstudo.v1.state` e `admEstudo.v2.state`. Os arquivos de backup `info-estudo-progress-backup` não são intercambiáveis com os dos outros aplicativos. A restauração de dados incompatíveis é bloqueada. A configuração Google Drive procura apenas a pasta `INFO-ESTUDO` e o arquivo `INFO-ESTUDO-progresso.json`, por botão e confirmação, sem sincronização automática.

**Nunca copie, migre ou renomeie backups de PT/ADM para os destinos INFO.** Antes de operar sobre progresso importante, exporte seu backup original no aplicativo de origem.

## Teste automático da Fase B

Com Node.js instalado apenas para testes (não necessário para usar o aplicativo):

```bash
node --experimental-default-type=module --test tests/info-fase-b-isolamento.test.mjs
```

Os testes antigos `tests/pt-*` e `tests/c03-*` se referem ao conteúdo de Português e não devem ser usados como validação do catálogo INFO nesta fase. Serão adaptados quando os módulos de Informática forem incorporados.

## Como abrir

Use o GitHub Pages ou um servidor HTTP local; não abra `index.html` via `file://` porque há módulos JavaScript ES.

Para detalhes técnicos e critérios de aceite, leia `docs/FASE_B_ISOLAMENTO.md`.
