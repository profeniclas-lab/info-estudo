# INFO-ESTUDO — Fase C: integração curricular autorizada

**Base conferida:** `profeniclas-lab/info-estudo`, branch `nova-arquitetura`, commit `86c68a8b53769da24b94ec51fdab5919f528f40c` (Fases B e C preliminar já instaladas).
**Destino exclusivo:** `info-estudo`. **Não alterar `pt-estudo` nem `Dir-Adm`.**

## Alterações aprovadas

1. `js/data/modules.js` — integra os 25 módulos da matriz INF; publica **somente `INF-01`**, que já possui aula, diagnóstico e questões completos; 24 módulos permanecem planejados. Área continua `INFO`.
2. `js/data/lessons.js`, `diagnostics.js` e `questions.js` — ligam exclusivamente dados de INF-01. Os diagnósticos dos módulos INF-02 a INF-05 ficam em arquivos prontos, porém não importados até a conclusão desses módulos.
3. `js/core/progress-identity.js` — substitui o prefixo permitido `INFO-` por `INF-` nos identificadores pedagógicos. O `appId` continua `info-estudo`; outros apps são rejeitados, inclusive dados legados com prefixo `INFO-` se surgirem.
4. `js/core/progress-backup-validator.js` — reconhece IDs de módulos, subtópicos e questões INF nos resumos; mantém o esquema, a chave e o formato de backup da Fase B.
5. Verificações relacionadas a identidade em `js/core/backup-integrity-tests.js`, `persistence-diagnostics.js`, `storage-roundtrip-tests.js` e `tests/info-fase-b-isolamento.test.mjs` — substituem exemplos curriculares INFO por INF e conservam testes de bloqueio de dados PT/ADM.
6. `js/features/module-detail.js` — exibe **apenas o índice de aproveitamento no topo**; mantém diagnóstico, aulas e exercícios na sequência; transfere detalhamento, indicadores de questão, cobertura e domínio para a seção Informações ao final.

## O que NÃO foi alterado

- `js/features/banco-questoes.js` **não foi modificado**.
- Não foi adicionado filtro por subtópico, por formato ou por origem.
- **Filtro por origem REAL / AUTORAL / AMBAS:** não existe na versão examinada. A identificação `tipo` e `origem` continua nos objetos das questões; o filtro, se desejado, exigirá aprovação separada.
- `js/core/info-identity.js`, `js/core/state.js`, `js/core/storage.js`, `js/config/google-drive-oauth.js`, `js/core/theme-toggle.js` e as chaves da Fase B não foram alterados.
- Os arquivos originais em `js/data/portugues/` e o repositório `pt-estudo` permanecem intactos e fora do grafo ativo de imports.

## Estado do currículo

- Matriz: **25 módulos / 125 subtópicos**, todos preservados como plano no arquivo `js/data/informatica/matriz-curricular.js`.
- Publicado: **INF-01** com 5 aulas, 5 flashcards diagnósticos, 20 questões autorais. Quatro questões por subtópico (duas médias e duas difíceis). Sessão de exercícios: 10 médias + 6 difíceis.
- Planejados, sem publicação: **INF-02 a INF-25**. INF-02 a INF-05 possuem 20 diagnósticos em arquivos separados, mas ainda faltam aulas e questões.
- O material de INF-01 já estava produzido no ZIP preliminar da Fase C; esta integração não representa uma nova auditoria independente dos respectivos conceitos e gabaritos.

## Verificações executadas

Com Node.js 22.16, usando estado em memória e sem acessar o progresso real:

- `node --experimental-default-type=module --test tests/info-fase-b-isolamento.test.mjs tests/info-fase-c-matriz.test.mjs tests/info-fase-c-integracao.test.mjs`: **25 testes aprovados, 0 falhas**.
- `runPedagogicalFlowTests`: **9/9**.
- `runBackupIntegrityChecks`: **24/24**.
- `runPersistenceDiagnostics`: **15/15**.
- `runStorageRoundtripTests`: **11/11**.
- Grafo de importações a partir de `js/app.js`: **74 arquivos, nenhuma dependência ausente, nenhum arquivo de conteúdo de Português importado**.
- Verificação Chromium em navegador real: **não concluída**, pois o ambiente bloqueou acesso HTTP local e interceptação de rotas. Necessária homologação manual no GitHub Pages após a instalação.
- Sem teste real de conta Google Drive, pois não foi acessada a conta de ninguém.

## Instalação

1. Instalar **apenas** em `profeniclas-lab/info-estudo`, branch `nova-arquitetura`.
2. Descompactar e enviar **os arquivos dentro das pastas**, com caminhos idênticos aos do ZIP. Substituir os 11 arquivos listados no manifesto e adicionar o teste de integração e três documentos. Os 8 arquivos pedagógicos já estão no GitHub; não precisam ser copiados novamente.
3. Não apagar `js/data/portugues/` e não importar `js/data/questions-f25-lote*.js` (arquivos legados administrativos).
4. Aguardar a publicação do GitHub Pages. Conferir INF-01 em Módulos; diagnóstico (5 cartões); aulas (5); exercícios (16); Banco (20), simulados; indicadores do módulo; tema e backup.
5. Verificar com uma conta de teste, antes de dados importantes: salvar, atualizar, exportar/importar backup INFO e confirmar que PT/ADM permanecem preservados.
6. Se houver alteração no commit base antes do upload, conferir diferenças para evitar sobrescrever trabalho posterior.

## Arquivos

A lista completa está em `docs/FASE_C_INTEGRACAO_MANIFESTO.json`.

**Atualização importante (29/11/2026):** o commit `86c68a8` instalou no GitHub os oito arquivos `js/data/informatica/*.js`, a matriz e o teste curricular do ZIP preliminar. Os SHAs desses arquivos coincidem integralmente com os arquivos preparados anteriormente. **Este ZIP não os reenvia.** É um complemento incremental para ligar esses conteúdos ao motor.

No GitHub, o manifesto e o relatório antigos da Fase C preliminar podem continuar como registros históricos; este documento descreve a integração atualmente autorizada. A instalação deve ser efetuada sobre o commit `86c68a8` ou sobre uma versão posterior conferida.

**Resultado:** Fase C integrada para INF-01, pronta para upload/homologação manual. Conteúdo INF-02 a INF-05 permanece para lotes posteriores. Não foi realizado commit no GitHub.
