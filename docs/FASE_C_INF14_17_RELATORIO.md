# INFO-ESTUDO — Fase C · Lote INF-14 a INF-17

**Branch:** `nova-arquitetura` · **commit-base conferido:** `7234fcb70379527d3907d9361e85284b4ffc65e9`. Arquivos gerados localmente, sem commits remotos.

## Produção

| Módulo | Tópico | Aulas | Diagnósticos | Médias | Difíceis | Questões |
|---|---|---:|---:|---:|---:|---:|
| INF-14 | Correio eletrônico e comunicação institucional | 5 | 5 | 10 | 10 | 20 |
| INF-15 | Google Workspace e trabalho colaborativo | 5 | 5 | 10 | 10 | 20 |
| INF-16 | Redes de computadores — fundamentos | 5 | 5 | 10 | 10 | 20 |
| INF-17 | Redes — equipamentos, endereçamento e serviços | 5 | 5 | 10 | 10 | 20 |
| **Novos** | | **20** | **20** | **40** | **40** | **80** |

**Depois da instalação:** 17/25 módulos disponíveis, 85 aulas, 85 flashcards diagnósticos e 340 questões autorais. Os oito módulos INF-18 a INF-25 seguem indisponíveis.

Aulas: campos `id`, `objective`, `concept`, `explanation`, `example`, `examTip`, `summary`, `reviewQuestion`, `reviewAnswer`; textos teóricos próprios por subtópico, casos de trabalho e recuperação ativa. Diagnósticos: um cartão frente/verso para cada subtópico.

Questões: quatro por subtópico, sendo primeira média Certo/Errado, segunda média em outro formato, duas difíceis em formatos variados. Todos os sete formatos são contemplados em cada módulo. Há comentários por alternativa, gabaritos, fundamentos, armadilha, dica de prova, exemplo contextual e desafio; `tipo='AUTORAL'` e `origem='AUTORAL_INEDITA'`. Não foi usada atribuição fictícia a bancas/provas.

**Distribuição de formatos:** afirmacoes: 9, associacao: 6, ce: 20, classica: 11, exceto: 17, lacunas: 6, vf: 11. **Certo/Errado:** 10 CERTO e 10 ERRADO. Os demais gabaritos são embaralhados com os respectivos comentários e índices originais.

## Registro de gabaritos

`docs/FASE_C_INF14_17_GABARITOS.json` contém 80 entradas com ID, subtópico, dificuldade, formato, alternativa correta, índice e fundamento. **Tipo de verificação: conferência editorial interna**; a comparação de índice com comentário não é prova de revisão técnica independente. Não houve auditoria de banca externa.

## Arquivos estruturais que receberam exclusivamente inclusão de dados

- `js/data/modules.js`: a lista de módulos completos passa a incluir INF-14, INF-15, INF-16 e INF-17.
- `js/data/lessons.js`: importa e agrega 20 aulas novas.
- `js/data/diagnostics.js`: importa e agrega 20 diagnósticos.
- `js/data/questions.js`: importa e agrega 80 questões novas.

Esses quatro agregadores curriculares já estavam autorizados nas fases anteriores. Somente testes existentes que possuíam contagens fixas obsoletas foram atualizados, mantendo as demais verificações. Novo teste `tests/info-lote-inf14-17.test.mjs`. Nenhuma alteração em motor (`js/core/`, `js/features/`), CSS, filtros ou Google Drive.

## Testes automatizados executados

**78 testes aprovados / 0 falhas** com `node --experimental-default-type=module --test tests/info-*.test.mjs`, executados sobre uma cópia integral do projeto. Verificações separadas de sintaxe JavaScript: **22 arquivos aprovados / 0 erros** com Node `--check`.

Os testes exercitam os contratos de aulas, diagnóstico, questões, embaralhamento e preservação dos índices, simulados e revisão, filtros existentes, isolamento de backups e renderização do `module-detail`. Também validam resultados explícitos de conversão Mb/s para MB/s, campos Cc/Cco e correspondência DNS/DHCP, entre outros. A conferência editorial dos gabaritos está documentada por item, sem alegar revisão externa.

Registro integral do comando de teste: `docs/FASE_C_INF14_17_TESTES.txt`.

## Homologação pendente

Os testes Node e as simulações de memória não substituem testes em navegador real, nem transferência real com o Google Drive. Conferir após publicar: INF-14 a INF-17 disponíveis e suas 20 aulas; diagnóstico de 5 cards; exercícios com 10 médias mais 6 difíceis; simulado sem repetição; Banco de Questões com filtros originais; persistência, exportação, reimportação e isolamento dos dados.

## Fontes oficiais utilizadas

- Gmail: escrever/enviar e Cc/Cco: https://support.google.com/mail/answer/9259768
- Gmail: organizar e arquivar: https://support.google.com/mail/answer/9259770
- Gmail: pesquisa e filtros: https://support.google.com/mail/answer/7190
- Google Workspace: compartilhamento de arquivos: https://support.google.com/drive/answer/7166529
- Google Workspace: unidades compartilhadas: https://support.google.com/a/users/answer/7212025
- Google Workspace: acesso em unidades compartilhadas: https://support.google.com/a/users/answer/12380484
- Google Workspace: colaboração e histórico: https://support.google.com/a/users/answer/13004165
- Cloudflare: redes LAN e WAN: https://www.cloudflare.com/learning/network-layer/what-is-a-lan/
- Cloudflare: roteadores: https://www.cloudflare.com/learning/network-layer/what-is-a-router/
- Cloudflare: endereçamento IP: https://www.cloudflare.com/learning/network-layer/internet-protocol/
- Cloudflare: DNS: https://developers.cloudflare.com/learning-paths/cybersafe/concepts/what-is-dns/
- MDN: HTTP/HTTPS: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview
- MDN: portas padrões de protocolos: https://developer.mozilla.org/pt-BR/docs/Glossary/Port

## Instalação

1. Confirme os lotes anteriores INF-01 a INF-13 instalados na branch `nova-arquitetura`.
2. Descompacte o ZIP e envie os arquivos **individualmente preservando a estrutura das pastas**. Substitua apenas os caminhos incluídos neste pacote incremental. Não substitua a pasta completa `js` nem apague arquivos antigos.
3. Faça commit manual no GitHub e aguarde a publicação de Pages.
4. Verifique a navegação de cada novo módulo e a persistência do progresso; não use a opção de reiniciar progresso para testar.
