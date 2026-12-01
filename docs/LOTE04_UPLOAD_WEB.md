# INFO-ESTUDO — Lote 04: upload pelo navegador, sem instalar programas

Este pacote incremental contém **somente arquivos novos ou atualizados** do INFO-ESTUDO. Todos os arquivos de código estão completos; não é necessário aplicar patches ou executar Python.

**Origem:** branch `nova-arquitetura`, commit `15802b17a30cb37cc5a2d606f25a9842316fb1f9` (1º de dezembro de 2026).

## Procedimento pelo GitHub

1. Faça, se possível, um backup do seu progresso em **Configurações** no aplicativo.
2. Abra o ZIP recebido usando o recurso integrado de extração de arquivos do Windows (não exige instalação).
3. Acesse `https://github.com/profeniclas-lab/info-estudo` e selecione **nova-arquitetura**.
4. Clique em **Add file → Upload files**. Arraste **as pastas e arquivos extraídos**, mantendo seus caminhos (`js/`, `css/`, `assets/`, `tests/`, `docs/`, `index.html`, `README.md`). **Não envie apenas o ZIP como arquivo**, pois isso não atualiza o aplicativo.
5. Confira se o GitHub reconheceu substituições dos arquivos existentes e criação dos novos, e conclua em **Commit changes**.
6. Confira o workflow **INFO-ESTUDO CI** na guia **Actions** e abra o app no GitHub Pages; examine uma questão com imagem no Banco e no Simulado.

## Cuidados

- Antes de publicar os PNG originais da prova em repositório público, verifique se sua reprodução é permitida; se necessário, substitua as figuras por reconstruções próprias autorizadas antes do upload.
- Não apague arquivos do repositório que não estejam no pacote. Não substitua o conteúdo completo do repositório pelo ZIP incremental.
- O progresso é armazenado separadamente dos arquivos do aplicativo; os identificadores anteriores foram preservados. Mesmo assim, exportar um backup é recomendado.
- O total previsto passa a **562 questões**, sendo **500 autorais e 62 reais**.
- O código e os testes foram validados localmente: **148 aprovados, 0 falhas**. Homologação visual manual no navegador é recomendada.
