# INFO-ESTUDO — Fase C, Lote Pedagógico INF-06 a INF-09

**Repositório:** `profeniclas-lab/info-estudo` — `nova-arquitetura`  
**Commit de partida verificado:** `95c60561cd2c59e2b0709078ea14d1e3d6a7ebf4`  
**Tipo de entrega:** incremental, arquivos completos. **Nenhum commit foi executado.**

## Escopo e currículo

| Módulo | Conteúdo | Aulas | Diagnósticos | Médias | Difíceis | Questões |
|---|---|---:|---:|---:|---:|---:|
| INF-06 | Google Documentos — criação e edição | 5 | 5 | 10 | 10 | 20 |
| INF-07 | Google Documentos — revisão e colaboração | 5 | 5 | 10 | 10 | 20 |
| INF-08 | Google Planilhas — fundamentos | 5 | 5 | 10 | 10 | 20 |
| INF-09 | Google Planilhas — fórmulas e funções | 5 | 5 | 10 | 10 | 20 |
| **Novos** | | **20** | **20** | **40** | **40** | **80** |

### Tópicos INF-06
1. Interface, criação, abertura e nomes de documentos.
2. Texto, seleção, edição, copiar e colar.
3. Formatação de fonte, parágrafos e estilos.
4. Inserção de tabelas, listas, imagens e links.
5. Configuração de página, impressão e exportação.

### Tópicos INF-07
1. Comentários, sugestões e modo de edição.
2. Compartilhamento e níveis de permissão.
3. Histórico de versões e recuperação.
4. Localizar, substituir e ferramentas de revisão.
5. Documentos administrativos: padronização e revisão final.

### Tópicos INF-08
1. Planilhas, abas, linhas, colunas e células.
2. Endereços, intervalos e referências relativas.
3. Entrada e tipos de dados; edição e preenchimento.
4. Formatação de números, datas, moedas e percentuais.
5. Organização, compartilhamento e proteção básica.

### Tópicos INF-09
1. Fórmulas, operadores e ordem de precedência.
2. Referências relativas, absolutas e mistas.
3. SOMA, MÉDIA, MÍNIMO, MÁXIMO e contagens.
4. SE, condições lógicas, CONT.SE e SOMASE.
5. Erros de fórmula, diagnóstico e conferência.

## Contrato pedagógico atendido

- Uma aula completa por subtópico: `id`, `objective`, `concept`, `explanation`, `example`, `examTip`, `summary`, `reviewQuestion`, `reviewAnswer`.
- Um diagnóstico por subtópico com frente e verso, explicação contextualizada e autoavaliação pelo motor já existente.
- Quatro questões por subtópico: **duas médias** (a primeira C/E) e **duas difíceis**, com variedade entre os **sete formatos compatíveis**.
- Todas as questões classificadas `AUTORAL / AUTORAL_INEDITA` (nenhuma atribuída a prova ou banca).
- Comentários individualizados por alternativa, fundamento, conceito, armadilha, dica de concurso, exemplo autoral e desafio.
- As 20 questões C/E do lote se dividem em **10 CERTO e 10 ERRADO**; as posições não foram alteradas para inventar gabaritos, e os enunciados foram elaborados segundo as respostas corretas.
- Questões usam exemplos de processos administrativos, circulares, relatórios, almoxarifado, orçamento e controle de materiais.
- Nas fórmulas de Planilhas, os nomes localizados são apresentados para **português (Brasil)** quando configurados; idioma das funções e separador de argumentos dependem das configurações. Não atribuir comportamento a outras localidades sem verificação.

## Conferências técnicas e pedagógicas

O arquivo `FASE_C_INF06_09_GABARITOS.json` guarda **80 registros** com ID, formato, dificuldade, índice esperado, índice gravado, opção correspondente e justificativa da solução. São fundamentações autorais, revisadas internamente; **não representam revisão externa independente nem execução das 80 questões na interface Google real**.

O teste `tests/info-lote-inf06-09.test.mjs` confere quantidade, estrutura, tipos, identificação, comentários, respostas e sessões. Cálculos aritméticos concretos e contagens condicionais são conferidos por expressões independentes executadas em Node. As demais respostas passam por checagem estrutural, conferência textual de fundamento e revisão editorial interna. Ambiguidades residuais ainda podem ser encontradas por revisor humano; nenhuma garantia absoluta é declarada.

**Testes automatizados:** `node --experimental-default-type=module --test tests/info-*.test.mjs` — **49 aprovados, 0 falhas**. Execução local em checkout do aplicativo, usando dados de memória e sem gravar progresso real. `docs/FASE_C_INF06_09_TESTES.txt` inclui saída do teste; `docs/FASE_C_INF06_09_SINTAXE.json` guarda verificações de sintaxe.

## Compatibilidade e arquivos estruturais

Somente os quatro arquivos de registro de conteúdo, previamente autorizados na Fase C, são substituídos:
1. `js/data/modules.js`: publica INF-06 a INF-09, deixando INF-10 a INF-25 planejados.
2. `js/data/lessons.js`: acrescenta 20 aulas, total 45.
3. `js/data/diagnostics.js`: acrescenta 20 diagnósticos, total 45.
4. `js/data/questions.js`: acrescenta 80 questões, total 180.

Três arquivos de testes existentes são atualizados **somente em expectativas antigas** que mencionavam 5 módulos, 25 aulas ou 100 questões; nenhuma condição de isolamento foi relaxada. Um teste novo é adicionado. **O motor, a interface, pesos, filtros, esquema, appId, localStorage, backup, Drive e CSS não foram modificados.**

## Testes pendentes após instalação

- Verificar navegação e apresentação em navegador real via GitHub Pages, especialmente textos longos e referências de fórmula.
- Iniciar e concluir uma sessão de 16 exercícios em cada módulo; conferir nota e histórico após recarregar.
- Gerar simulado de 20 questões; conferir avaliação e ordem das alternativas.
- Verificar backup e restauração do **INFO-ESTUDO**, sem tocar em PT-ESTUDO/ADM-ESTUDO.
- Se desejado, conferir na interface do Google Planilhas real as fórmulas e a localidade da conta, pois o teste de Node não substitui o aplicativo online.

## Referências oficiais consultadas

- **Documentos: sugestões e revisão:** https://support.google.com/docs/answer/6033474?hl=pt-BR
- **Documentos: histórico de versões:** https://support.google.com/docs/answer/190843?hl=pt-BR
- **Documentos: página x sem páginas:** https://support.google.com/docs/answer/11528737?hl=pt-BR
- **Drive: compartilhamento e permissões:** https://support.google.com/docs/answer/16722399?hl=pt-BR
- **Documentos: localizar e substituir:** https://support.google.com/docs/answer/62754?hl=pt-BR
- **Planilhas: lista de funções:** https://support.google.com/docs/table/25273?hl=pt-BR
- **Planilhas: configurações regionais e idioma:** https://support.google.com/docs/answer/58515?hl=pt-BR
- **Planilhas: proteção de intervalos:** https://support.google.com/docs/answer/1218656?hl=pt-BR
- **Planilhas: CONT.NÚM:** https://support.google.com/docs/answer/3093620?hl=pt-BR
- **Planilhas: SOMASE:** https://support.google.com/docs/answer/3093583?hl=pt-BR

## Instalação

1. Abrir a branch `nova-arquitetura` de `https://github.com/profeniclas-lab/info-estudo`.
2. Extrair o ZIP e enviar os arquivos **descompactados**, preservando os caminhos `js/data/`, `js/data/informatica/`, `tests/` e `docs/`.
3. Substituir apenas os arquivos já existentes constantes do manifesto; adicionar os demais arquivos novos.
4. Não substituir a pasta inteira `js/` pela pasta parcial do ZIP. Não tocar em `pt-estudo` nem em `Dir-Adm`.
5. Executar testes opcionais com Node local, fazer o commit manual e aguardar publicação do GitHub Pages.
6. Conferir INF-06 a INF-09; os demais módulos permanecem preservados e INF-10 em diante seguem planejados.

## Nota sobre o filtro REAL/AUTORAL

O Banco de Questões ainda **não tem filtro de origem**; isso foi identificado anteriormente, mas a alteração não foi autorizada. Nenhum novo filtro por origem, subtópico ou formato foi implementado neste lote. Também não foram incluídas questões REAIS de provas.
