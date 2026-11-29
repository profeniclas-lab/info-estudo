/** INFO-ESTUDO — diagnósticos autorais de INF-04; ainda NÃO ativados no motor. */
export const INF_04_DIAGNOSTICS = Object.freeze({
  "INF-04": [
    {
      "subtopicId": "INF-04-001",
      "front": "Por que um caminho como C:\\Relatorios\\2026\\balanco.xlsx identifica algo diferente do nome isolado balanco.xlsx?",
      "back": "O caminho informa a localização hierárquica — unidade, pastas e nome do arquivo —, enquanto o nome isolado pode existir em várias pastas. O Explorador de Arquivos permite navegar por essa estrutura; endereços e separadores devem ser interpretados conforme o sistema operacional."
    },
    {
      "subtopicId": "INF-04-002",
      "front": "Ao arrastar um arquivo para outra pasta, quando é adequado escolher copiar em vez de mover?",
      "back": "Copiar cria uma segunda ocorrência dos dados, preservando o arquivo na origem. Mover altera a localização, normalmente sem manter uma segunda cópia. No Windows, o comportamento do arrastar pode variar por unidade e modificadores; a escolha explícita de Copiar ou Recortar/Colar evita ambiguidades."
    },
    {
      "subtopicId": "INF-04-003",
      "front": "Um arquivo chamado memorando.pdf contém um documento, mas outro chamado memorando.pdf.exe pode executar código. O que a extensão indica?",
      "back": "A extensão é parte do nome usada por sistemas e aplicativos para associar formatos e ações. Ela é uma pista, não uma prova de conteúdo ou segurança. No exemplo, .exe é uma extensão executável em Windows, mesmo que uma parte anterior do nome pareça .pdf; ocultar extensões aumenta o risco de confusão."
    },
    {
      "subtopicId": "INF-04-004",
      "front": "Uma pasta contém centenas de arquivos. Qual a diferença entre ordenar por data, pesquisar por nome e filtrar a exibição?",
      "back": "Ordenar altera a sequência visual segundo um critério; pesquisar procura itens que correspondam a uma consulta; filtrar restringe o conjunto exibido conforme condições. Nenhuma dessas operações, por si só, modifica o conteúdo interno dos arquivos."
    },
    {
      "subtopicId": "INF-04-005",
      "front": "Uma pessoa exclui um arquivo e tenta recuperá-lo pela Lixeira. Isso sempre será possível? Por quê?",
      "back": "Não. A Lixeira recebe muitos arquivos removidos de unidades locais, mas a exclusão permanente, algumas unidades ou políticas de armazenamento podem dispensá-la. Atalhos apontam para alvos e não equivalem ao arquivo original; compactação cria um contêiner, não uma cópia de segurança verificada automaticamente."
    }
  ]
});
