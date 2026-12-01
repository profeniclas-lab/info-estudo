# INFO-ESTUDO — Lote 07: instalação pelo navegador

**Destino:** `https://github.com/profeniclas-lab/info-estudo`, branch `nova-arquitetura`.

**Base de preparação:** commit `a20defbc553a6bb87b0cec1d8ec14f86abe1ddd4` (INF-26 já incorporado). Não contém um instalador e não precisa de Python.

## Antes do envio

1. Faça backup do progresso pelo próprio INFO-ESTUDO, por precaução.
2. Confirme se a branch atual permanece a base indicada. Se houver alterações posteriores em `js/data/questions.js` ou nos testes, revise os conflitos antes de sobrescrever esses arquivos.
3. **Atenção à publicação:** os enunciados e alternativas foram transcritos de arquivos TXT fornecidos pelo usuário, mas os PDFs originais e a autorização de republicação das provas não foram conferidos. Verifique as permissões antes de publicar em repositório público; se necessário, use versões adaptadas devidamente identificadas.

## Upload

1. Extraia `INFO_ESTUDO_LOTE07_PENDENCIAS_PRONTO_PARA_GITHUB.zip` utilizando o Windows.
2. Acesse a branch `nova-arquitetura` no repositório.
3. Use **Add file → Upload files**.
4. Arraste os **arquivos e pastas extraídos**, não o ZIP, preservando os caminhos `js/`, `tests/`, `docs/`.
5. Faça o commit e confira a aba **Actions**.
6. No INFO-ESTUDO, filtre o Banco por **Reais** e confira o total **101**; o total geral será **621**. No módulo INF-26 haverá 6 questões reais e 20 autorais.

**Não remova arquivos anteriores que não estejam neste ZIP.** Os 520 IDs autorais e os 93 IDs reais existentes não foram alterados.

## Arquivos novos

- `js/data/informatica/questoes-reais-lote-07.js` — 8 questões reais; sem imagens.
- `tests/info-real-lote07.test.mjs` — 5 testes novos.
- `docs/INFO_REAL_LOTE07_RELATORIO.md` — análise de gabaritos, fontes e conteúdo.
- Este arquivo de instruções.

## Arquivos modificados

- `js/data/questions.js` — importa o Lote 07 e acrescenta seus oito IDs ao Banco.
- `docs/INF26_PENDENCIAS_E_CRITERIOS.md` — atualiza inventário para oito incorporadas e duas pendentes.
- Testes legados `tests/info*.mjs` — atualizam expectativas de 613/93 para 621/101, preservando a lógica e os demais testes.

## Questões que permanecem pendentes

- UFRJ/Selecon 2026, questão 26 — LibreOffice Math, não incluído por decisão curricular, e figura original ausente.
- CRMV-RN/Quadrix 2026, questão 34 — AndroidManifest.xml e desenvolvimento, fora do escopo aprovado.

## Validação

Comando de CI: `node --test tests/info*.mjs`. Executado sobre a base do commit indicado, com todos os testes aprovados. Nenhum arquivo de persistência, backup, estado, CSS ou HTML foi alterado.
