# INFO-ESTUDO — Autoavaliação no Banco de Questões

## Objetivo

Adicionar ao **Banco de Questões** a mesma pergunta dos Exercícios de Aprendizagem: **"Como foi seu desempenho nesta questão?"**.

## Alterações funcionais

1. Após escolher uma alternativa, a correção continua a aparecer imediatamente.
2. Após a correção, o estudante escolhe **uma** autoavaliação:
   - Acerto: `Acertei com segurança`, `Acertei com dúvida`, `Acertei chutando`.
   - Erro: `Errei por desconhecimento`, `Errei por pegadinha`, `Errei por interpretação`, `Errei por desatenção`.
3. A próxima questão — ou o encerramento normal da sessão concluída — fica disponível após a escolha. Ainda é possível encerrar manualmente, mediante confirmação, deixando a revisão provisória das respostas não avaliadas.
4. A classificação é gravada no histórico individual da questão, na tentativa do Banco de Questões, na agenda da revisão espaçada e no histórico adaptativo; o banco de erros continua marcando respostas erradas.
5. A revisão provisória do Banco é substituída pela avaliação escolhida, **sem criar duas tentativas adaptativas**. Também há recuperação compatível para sessões anteriores à atualização.
6. A avaliação é salva com o mesmo estado usado pelo backup manual do Google Drive. A estrutura de IDs e o `schemaVersion` não foram alterados.

## Instalação (sem Python, Node, terminal ou instalação de softwares)

Base conferida: branch `nova-arquitetura`, commit `674f4110228c2e68dbe735a1084a752f9c560417` do repositório `profeniclas-lab/info-estudo`.

1. Faça o backup do progresso pelo botão de backup do próprio INFO-ESTUDO.
2. Extraia o ZIP incremental em uma pasta.
3. Abra `https://github.com/profeniclas-lab/info-estudo` e selecione a branch `nova-arquitetura`.
4. Clique em **Add file > Upload files** na raiz do repositório.
5. Arraste **as pastas `js`, `css`, `tests` e `docs`** extraídas (não envie somente o ZIP). Confirme substituição de arquivos com os mesmos caminhos.
6. Faça commit e confira a aba **Actions** e depois o GitHub Pages.

## Arquivos do pacote

- `js/features/banco-questoes.js`: seleção, validação e interface das autoavaliações; bloqueio da navegação até classificar.
- `js/core/review-events.js`: substituição segura do agendamento provisório e atualização do histórico/revisão.
- `js/app.js`: tratamento do clique e registro da avaliação na última tentativa do Banco.
- `css/banco-questoes.css`: interface responsiva e modo escuro.
- `tests/info-banco-autoavaliacao.test.mjs`: testes de integração/regressão para a nova funcionalidade.
- `docs/INFO_BANCO_AUTOAVALIACAO_INSTALACAO.md`: este documento.

## Verificação manual depois do upload

1. Entre no **Banco de Questões**, selecione um módulo e inicie uma sessão com 10 questões.
2. Responda corretamente a uma questão: devem aparecer as três opções de acerto; a próxima questão não deve estar acessível até escolher uma.
3. Escolha **Acertei com dúvida**; confira a confirmação do motivo e o botão **Próxima questão**.
4. Responda outra questão incorretamente: devem aparecer quatro opções de erro; escolha **Errei por pegadinha**.
5. Confira o resultado em **Meus Erros**, **Revisão** e no histórico de tentativas, se disponíveis para essa questão.
6. Recarregue a página antes de classificar outra questão e confirme que a pergunta continua disponível.
7. Confira o modo escuro e o uso em celular.

## Escopo e limites

- **Somente o INFO-ESTUDO** foi alterado; os repositórios de Administração e Português ficaram intactos.
- Nenhum enunciado, gabarito, ID de questão, módulo ou filtro foi modificado.
- O projeto continua sendo HTML, CSS e JavaScript estático, sem necessidade de instalar Node para utilizar o aplicativo no GitHub Pages. Os testes locais foram executados com Node apenas pelo responsável pela preparação do pacote.
- A alteração não foi enviada diretamente ao GitHub. A publicação depende do upload manual acima.
