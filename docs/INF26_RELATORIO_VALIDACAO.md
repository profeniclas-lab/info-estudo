# Relatório — Ampliação curricular INF-26

- **Data:** 1º de dezembro de 2026
- **Base:** `0b1c17678b5e3f3694fc46eca1163e019aa3598c` na branch `nova-arquitetura`.
- **Alterações:** módulo INF-26 publicado, cinco aulas, cinco diagnósticos, vinte questões autorais; complemento Teams em INF-15-003 e INF-15-004; complemento Android em INF-20-002.
- **Total:** 26 módulos, 130 subtópicos, 520 autorais, 93 reais, 613 questões.
- **Preservação:** nenhuma alteração nos IDs, objetos das 593 questões anteriores, backup ou estruturas de progresso; não há migração nem reinicialização.
- **Exceção expressa:** LibreOffice Math não incorporado. Os arquivos `inf-25-lessons.js`, `inf-25-diagnostics.js`, `inf-25-questions.js` permaneceram byte a byte idênticos aos arquivos da base.
- **Questões pendentes:** seis IA, uma Teams e uma Android agora possuem classificação curricular possível, mas continuam fora do banco até validação documental e licença para reprodução; AndroidManifest avançado e LibreOffice Math permanecem fora.
- **Testes:** `node --test tests/info*.test.mjs` -> **168 aprovados, 0 falhas**. Abrange os testes legados de isolamento, validação curricular, Banco, Simulados, Exercícios, histórico e os oito novos testes do INF-26.
- **Teste manual ainda necessário:** visualização e navegação em navegador real após GitHub Pages.

A auditoria textual de duplicações do Banco permanece suspensa. Foi verificada a unicidade técnica dos IDs de questões no catálogo.
