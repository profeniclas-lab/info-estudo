# INFO-ESTUDO — Fase B: isolamento de identidade e progresso

**Destino:** `profeniclas-lab/info-estudo` — branch `nova-arquitetura`  
**Base auditada:** commit `5b228f5734a93e5fbd7c93249266d96f81536a34` (29/11/2026).  
**Origem protegida:** `profeniclas-lab/pt-estudo`.  
**Operações no GitHub:** nenhuma — pacote local com arquivos completos para upload manual.

## 1. Alterações estruturais aprovadas nesta fase

1. Criado `js/core/info-identity.js` com identidade única e destinos INFO.
2. Atualizados `js/core/state.js` e `storage.js`: `appId = info-estudo`, `schemaVersion = 3`, chave `infoEstudo.v1.state`, sem migração automática de dados PT/ADM.
3. Atualizados `storage-safety.js` e `progress-identity.js`: recusa IDs de outras disciplinas também em estruturas aninhadas, sem interpretar textos explicativos; gravação falha fechada.
4. Atualizados validadores de backup, exportação, recuperação, restauração e reinício, inclusive nomes de arquivos e chave de recuperação.
5. Atualizados `js/config/google-drive-oauth.js` e o motor de backup do Drive: pasta `INFO-ESTUDO`, arquivo `INFO-ESTUDO-progresso.json`, formato de envelope INFO; permanece ação manual por botão.
6. Atualizados `index.html` e `theme-toggle.js`: título, marca, subtítulo e chave exclusiva do tema.
7. Adaptados textos de interface, verificações internas e diagnósticos que ainda exibiam nomes de outra matéria.
8. Alterados apenas os agregadores `js/data/modules.js`, `questions.js`, `lessons.js` e `diagnostics.js` para **não carregar conteúdo de Português**. Os arquivos originais de Português **permanecem intocados** em `js/data/portugues/` e no repositório original.
9. Mantido o motor pedagógico, interfaces, CSS e diretórios de trabalho. O `app.js` da raiz é legado **não carregado**; o motor ativo continua em `js/app.js`.

## 2. Contratos e novos identificadores

| Campo | INFO-ESTUDO |
|---|---|
| `appId` | `info-estudo` |
| `schemaVersion` | `3` |
| `storageKey` | `infoEstudo.v1.state` |
| Chave de recuperação | `infoEstudo.v1.state.preRestoreRecovery` |
| Chave do tema | `infoEstudo.ui.theme` |
| Formato do backup | `info-estudo-progress-backup` |
| Pasta Drive | `INFO-ESTUDO` |
| Arquivo Drive | `INFO-ESTUDO-progresso.json` |
| Prefixo de módulo | `INFO-XX` |
| Prefixo de questão autoral | `Q-INFO-XX-...` |

**Nota OAuth:** o Client ID público foi mantido para evitar refazer a autenticação Google. Isso permite reutilizar o mesmo projeto Google Cloud; a separação é garantida **pelo código e pelos destinos de arquivos**, não por credenciais Google separadas. Se for exigido isolamento de permissões ao nível do provedor, será necessário configurar um projeto/aplicação OAuth independente, mediante autorização específica.

## 3. Situação pedagógica transitória

Na Fase B, `MODULES`, `QUESTIONS`, `LESSONS` e `DIAGNOSTICS` ficam vazios. Por isso, a tela de módulos informa que a matéria será inserida nos próximos lotes. O motor continua funcionando, mas ainda **não é possível realizar atividades de Informática**. Esta decisão evita pontuar conteúdo de Português como se fosse Informática.

Nenhum conteúdo antigo foi apagado por este ZIP. A Fase C definirá o catálogo INFO; a Fase D iniciará o conteúdo completo dos primeiros módulos. Não reative os imports `./portugues/*` nos agregadores INFO.

## 4. Testes automáticos realizados

Comando:

```bash
node --experimental-default-type=module --test tests/info-fase-b-isolamento.test.mjs
```

Cenários: identidade, leitura/gravação/reinício isolados, formato e validade de backup, rejeição de IDs PT/ADM em níveis aninhados, restauração INFO, recusa de restauração PT, catálogo antigo desativado, tema isolado. Os testes usam armazenamento simulado em memória: **não acessam os dados do usuário**.

Os verificadores integrados de backup, persistência, roundtrip e fluxos pedagógicos foram testados com armazenamento simulado. A verificação pedagógica adia exercícios reais até existir catálogo INFO.

## 5. Homologação manual pendente após instalar

1. Abra `https://profeniclas-lab.github.io/info-estudo/` e confirme INFO-ESTUDO no cabeçalho.
2. Abra Módulos: a lista deve estar vazia e informar que o conteúdo será publicado mais adiante.
3. Alterne tema claro/escuro e confirme que não afeta o tema do PT-ESTUDO.
4. Abra Configurações: verifique o nome `INFO-ESTUDO/INFO-ESTUDO-progresso.json` e os controles de backup.
5. Teste exportação/restauração exclusivamente com backups INFO de teste, **sem usar seus backups reais de Português/ADM**.
6. Antes de testar Google Drive, confira a autenticação na conta certa. Faça o primeiro backup INFO, verifique que criou pasta e arquivo novos e que os arquivos PT e ADM continuam intactos. **Não use dados reais para testes destrutivos.**

Não foi possível completar aqui os testes reais de navegador ou autorização OAuth; eles dependem do ambiente do usuário após o upload. A execução do GitHub Pages não substitui esses testes.

## 6. Instalação e reversão

- Confira que o repositório `info-estudo` continua na branch `nova-arquitetura` e no commit-base citado antes de aplicar este ZIP. Se houver mudanças novas, reconcilie antes de substituir.
- Descompacte o ZIP e faça upload dos arquivos nos **mesmos caminhos**, incluindo `js/core/info-identity.js` e o arquivo de testes. **Não substitua o repositório inteiro** e não faça upload no `pt-estudo`.
- Não exclua arquivos antigos: o pacote é incremental.
- Se precisar desfazer, restaure os arquivos da versão anterior **somente no repositório `info-estudo`**. As chaves INFO e os arquivos Drive INFO devem ser preservados até haver backup seguro; nunca migre para chaves PT/ADM.

## 7. Próxima fase e aprovação estrutural

**Fase B concluída no pacote técnico, aguardando homologação manual.** A próxima fase é **C — matriz de conteúdos e catálogo INFO**. Como determinado, alterações estruturais não previstas nesta Fase B serão descritas para aprovação antes da implementação; alterações estritamente pedagógicas poderão ser realizadas livremente.
