# INFO-ESTUDO — Correção Pedagógica 04 (INF-01 a INF-05)

**Base conferida no GitHub:** `profeniclas-lab/info-estudo`, branch `nova-arquitetura`, commit `05e6b26fbea350f9781a08c4f76145487accd6e7`.

## Escopo

Revisão de 100 questões originais, 20 para cada módulo:

- INF-01: fundamentos de informática, dados/informação, software, sistemas, bits/bytes e desempenho;
- INF-02: hardware, CPU, RAM, armazenamento, periféricos e interfaces;
- INF-03: Windows 11, janelas, atalhos, contas, processos e segurança;
- INF-04: Explorador de Arquivos, hierarquia, cópia, extensões, pesquisa e exclusão;
- INF-05: meios de armazenamento, modalidades de backup, restauração e nuvem.

## Alterações pedagógicas efetivamente realizadas

1. **100 explicações conceituais ampliadas** com um argumento específico para cada enunciado, incluindo distinções e condições de validade. Antes 92/100 tinham menos de 120 caracteres; depois 0/100. A mediana depois é 318 caracteres. A métrica de comprimento não equivale a qualidade comprovada; cada acréscimo foi escrito em torno do conceito particular da questão.
2. **100 campos `trap` aprimorados** para distinguir claramente a alternativa errada ou o comando EXCETO. Antes, parte desses campos repetia comentários de alternativa ou não indicava uma armadilha propriamente dita.
3. **INF-01:** substituídas as 20 dicas genéricas de prova por orientações por subtópico e tipo de questão.
4. **Um enunciado ajustado sem mudança de sentido:** `Q-INF-03-004-04`, esclarecendo a palavra EXCETO. A resposta e as alternativas permanecem idênticas.
5. **100 exemplos inéditos e 100 desafios preservados** porque já eram distintos e contextualizados na versão anterior. Não foram reescritos artificialmente.
6. **Comentários das alternativas preservados:** foram revisados em verificações textuais de coerência (quantidade e indicação da correta); não havia necessidade técnica de alterar os arrays `optionComments` neste lote.

## Garantias de compatibilidade com o progresso

Comparação diferencial entre a versão publicada e a versão revisada: 100/100 IDs, índices de gabarito, alternativas, comentários, tipos, dificuldade, módulo/subtópico, origem, exemplos e desafios preservados. Não há alterações no motor, módulos, interface, armazenamento, Google Drive, testes do repositório ou estrutura de dados das questões. Só mudam `explanation`, `trap`, `examTip` quando cabível e o enunciado equivalente da única questão EXCETO.

## Verificações automatizadas efetivamente executadas

- `node --check` em 5 arquivos: **5/5**.
- `node --test tests/info*.mjs`: **108 testes aprovados, 0 falhas**.
- `node --test tests/*.test.mjs`: **149 aprovados, 17 falhas** de testes herdados do PT-ESTUDO. Essas 17 falhas já existiam antes desta correção; não foram corrigidas porque testes estruturais exigem nova aprovação específica.
- Verificador diferencial próprio: 100 questões, identidade e gabaritos preservados; 0 IDs duplicados; 7 formatos; 15 comandos EXCETO explícitos; 25 questões CE com opções CERTO/ERRADO estáveis; 100 armadilhas distintas.
- Testes reprodutíveis específicos: `3 MB × 8 = 24 Mb`; `16 Mb/s ÷ 8 = 2 MB/s`; `1 GiB = 1.073.741.824 bytes`; restauração incremental depende de completo mais cadeia intermediária; RPO ≠ RTO.

**Limite importante:** testes estruturais e as justificativas editoriais não constituem prova automática de unicidade semântica para todas as alternativas; não foi feita auditoria externa por professor/banca. A homologação visual no navegador real e a sincronização OAuth real do Google Drive também não foram executadas neste lote. Portanto, **não declarar homologação definitiva**.

## Pontos pedagógicos a acompanhar em revisão posterior

- `Q-INF-02-003-02`: o distrator que menciona HDMI é fácil de descartar pela falta de relação com SSD/HDD; se houver reformulação semântica, recomenda-se criar nova versão da questão/ID.
- `Q-INF-02-004-04`: a alternativa que propõe substituir o sistema operacional do computador por uma multifuncional é demasiadamente óbvia para uma questão difícil. A reautoria deveria usar nova versão/ID para não invalidar o histórico.
- Gabaritos de origem aparecem com A=36, B=32, C=17, D=15 entre estas 100 questões. Não foram reordenados para evitar mudanças no registro histórico; o motor embaralha a apresentação nas atividades compatíveis.
- A etapa de revisão das explicações curtas dos módulos INF-06 a INF-13 permanece pendente (Correções Pedagógicas 05 e 06).
- O workflow `.github/workflows/info-ci.yml` autorizado anteriormente **ainda não aparecia no repositório no início desta rodada**. Ele não foi modificado nem reenviado aqui, pois esta entrega contém exclusivamente alterações pedagógicas.

## Fontes oficiais consultadas para pontos dependentes de produto/padrão

- Microsoft, Atalhos do Windows: https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows
- Microsoft, OneDrive Files On-Demand: https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows?frmapp=yes
- Microsoft, Arquitetura de backups (full, incremental, differential): https://learn.microsoft.com/en-us/azure/backup/backup-architecture
- Microsoft, Contas locais e privilégio mínimo: https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/local-accounts
- Microsoft, Layouts de Ajuste: https://learn.microsoft.com/en-us/windows/apps/desktop/modernize/ui/apply-snap-layout-menu
- Microsoft, Unidades de bits e bytes: https://learn.microsoft.com/en-us/style-guide/a-z-word-list-term-collections/term-collections/bits-bytes-terms

## Arquivos alterados

Somente:

```
js/data/informatica/inf-01-questions.js
js/data/informatica/inf-02-questions.js
js/data/informatica/inf-03-questions.js
js/data/informatica/inf-04-questions.js
js/data/informatica/inf-05-questions.js
```

Os documentos e arquivos JSON de evidências não precisam ser copiados para a raiz da aplicação, podendo ser guardados para auditoria.
