# Relatório de validação — INFO-ESTUDO, Lote 05

## Escopo

- TXT examinado: `Disciplina_informatica(6).txt` (extração documental).
- Questões recebidas: **19**; classificadas e preparadas: **16**; pendentes: **3**.
- Por origem: FAFIPA 9 recebidas / 6 aproveitadas; UNIFAP 5/5; UNIFAE 5/5.
- Imagens: **2 arquivos PNG**, vinculados às questões UNIFAE 19 e UNIFAE 20.
- Banco anterior: 562 (500 autorais e 62 reais). Banco após integração: **578** (500 autorais e **78 reais**).
- Resoluções independentes concordantes com as alternativas informadas no TXT: **16/16**.
- Divergências de gabarito: **nenhuma**. Nota tipográfica na questão UNIFAE 18 (Ʃ / Σ).
- Gabaritos: FAFIPA e UNIFAE declarados definitivos no TXT, não verificados nos PDFs; UNIFAP sem classificação declarada.

## Questões fora da matriz (pendentes)

- FAFIPA 13 — aprendizado não supervisionado / clusterização.
- FAFIPA 16 — aprendizado não supervisionado em agrupamentos.
- FAFIPA 18 — aprendizado supervisionado e dados rotulados.

A matriz atual não oferece subtópico apropriado para técnicas de aprendizagem de máquina. Nenhum módulo foi criado.

## Gabaritos conferidos por resolução independente

| Origem | Questões | Gabaritos |
| --- | --- | --- |
| FAFIPA 2026 | 11, 12, 14, 15, 17, 19 | E, C, D, D, B, E |
| UNIFAP 2026 | 11, 12, 13, 14, 15 | B, C, C, C, D |
| UNIFAE 2026 | 16, 17, 18, 19, 20 | B, C, A, D, B |

## Integração sem mudança estrutural

- Novo `js/data/informatica/questoes-reais-lote-05.js`.
- Registro no arquivo completo `js/data/questions.js`.
- Imagens em `assets/questoes-reais/lote-05/` consumidas pelo renderizador de imagens existente.
- Ajustes em testes automatizados com contagens históricas fixas. Os testes referentes aos lotes anteriores continuam executados.
- O motor do Banco, Simulados, Exercícios, Revisão, armazenamento e Google Drive não foi alterado.
- Não houve auditoria de duplicação de conteúdo; os IDs são novos, únicos e terminam em `-L05`.

## Observações pedagógicas

- UNIFAE 19: a figura mostra a região cinza da régua do Word, em que o duplo clique tradicionalmente abre a configuração da página (D).
- UNIFAE 20: painel lateral com usuário, mensagem e ações de resposta/resolução caracteriza novo comentário (B).
- UNIFAE 18: a grafia Ʃ no TXT não é exatamente o sigma maiúsculo Σ; a advertência pedagógica aparece apenas após a resposta.
- UNIFAP 11 e 12: valores do armazenamento gratuito Google e do limite de participantes do Meet foram conferidos na documentação do Google durante esta preparação, sujeitos a futuras mudanças.

## Limitações

Os PDFs citados não foram anexados neste lote; a versão de prova e a situação documental foram recebidas no TXT. Não foi possível verificar permissões de reprodução das capturas de prova. Homologação visual manual pelo usuário após atualização é recomendada.

## Testes automatizados da integração

Execução: `node --test tests/info*.mjs` sobre cópia completa do código publicado no commit base, com arquivos do Lote 05 sobrepostos.

- **155 testes aprovados; 0 falhas**.
- Foram corrigidas expectativas de total global e de tamanho de módulos nos testes legados; nenhum teste foi desativado.
- Testes específicos do Lote 05 cobrem classificação, gabaritos, imagem antes da resposta, observação técnica pós-resposta, simulado e preservação dos exercícios autorais.
- A execução não constitui verificação de licença dos materiais nem substitui a conferência visual no navegador.
