# INFO-ESTUDO — Ativação de questões REAIS — Lote 01

## Origem e autorização
- Repositório: `profeniclas-lab/info-estudo`; branch `nova-arquitetura`; commit de referência `e30a4af`.
- Autorizada a modificação do catálogo de questões, dos exercícios pós-aula, do Banco Global e dos testes específicos de Informática.
- Questões transcritas de um TXT do usuário: CASAN/Instituto AOCP 2026 (5), EPTC/Objetiva 2026 (8).
- **Não foi feita auditoria de duplicações por conteúdo**, conforme solicitação expressa.
- PDFs originais e gabaritos oficiais não foram anexados nesta etapa; portanto não há alegação de conferência documental ou de definitividade.

## Mudanças técnicas
1. `js/data/informatica/questoes-reais-lote-01.js`: 13 objetos com `tipo: REAL`, `origem: REAL`, ID técnico próprio e campos pedagógicos.
2. `js/data/questions.js`: mantém as 500 questões AUTORAIS anteriores e agrega 13 REAL, total 513.
3. `js/features/exercises.js`: seleção de **novas sessões** limitada às 10 médias autorais e a 6 difíceis autorais; leitura de sessão antiga usa catálogo integral para preservar compatibilidade e histórico.
4. `js/features/banco-questoes.js`: acrescenta filtro `origem` (`ambas`, `real`, `autoral`) sem retirar área, módulo, dificuldade, situação ou limite. Novo valor padrão `ambas` evita quebrar filtros salvos. Metadados de banca/ano/prova são exibidos na pergunta real. Campo opcional `observacaoTecnicaGabarito`, se um futuro item vier a possuí-lo, só aparece na correção após resposta.
5. Oito arquivos legados de teste INFO tiveram suas expectativas de 500 **itens autorais** mantidas no núcleo original e a contagem **global** atualizada para 513. Dez novos testes foram adicionados em `tests/info-real-lote01.test.mjs`.

## Testes executados (Node.js 22)
- `node --test tests/info*.mjs`: **118 testes aprovados, zero falhas**.
- `node --test tests/*.mjs`: **176 testes, 159 aprovados e 17 falhas** — as 17 falhas são da suíte antiga de Português, já existentes antes desta integração.
- `node --check` nos quatro arquivos JS do pacote e no teste novo: todos aprovados.
- Foram exercitados automaticamente filtro REAL (13 itens), AUTORAL (500), AMBAS (513), sessões de 16 exercícios em cada um dos 25 módulos, simulado com uma questão real, registro da resposta, histórico e verificação de identidade do progresso.

## Gabaritos e limites
- 13 gabaritos foram preservados exatamente como informados pelo TXT.
- A revisão conceitual relatada na fase de preparação concordou com os 13 gabaritos. Não há observação de divergência neste lote.
- CASAN: situação definitivo/preliminar não confirmada para cinco itens. EPTC: oito itens com gabarito preliminar.
- Nenhuma comparação para detectar duplicidade semântica foi executada.
- A aplicação real em navegador e a restauração real via Google Drive não foram testadas nesta etapa.

## Pontos futuros que exigirão aprovação
- A tela de Simulados apresenta uma frase antiga que menciona apenas questões autorais, embora agora possa selecionar itens reais. Corrigir essa frase implicaria editar `js/features/simulados.js`, que não foi incluído entre os quatro arquivos aprovados; este pacote não o modifica.
- Exibir uma possível observação de divergência de gabarito nas correções de Simulados e outros modos demandará alterações próprias, caso um lote futuro contenha discordâncias.
- Questões de provas podem estar sujeitas a direitos de terceiros: conferir autorização antes de publicar integralmente os textos em repositório público.

## Resultado
Pacote técnico **pronto para instalação manual**; não foi enviado commit nem modificado o progresso do usuário.
