/** INFO-ESTUDO — lote INF-10 a INF-13: conteúdo autoral completo. */
export const INF_11_DIAGNOSTICS = Object.freeze({
  "INF-11": [
    {
      "subtopicId": "INF-11-001",
      "front": "Uma empresa parceira recebe acesso restrito para acompanhar contratos em sistema institucional. Isso se aproxima de intranet pública ou extranet?",
      "back": "De extranet: o ambiente permite a usuários externos selecionados alcançar serviços delimitados. Isso não implica autorização para todas as áreas da intranet nem acesso público sem autenticação."
    },
    {
      "subtopicId": "INF-11-002",
      "front": "Por que digitar corretamente o nome de domínio não elimina a necessidade de verificar se a página e a solicitação são legítimas?",
      "back": "Porque DNS e endereçamento resolvem a localização de serviços, mas não validam por si sós a finalidade do conteúdo. A pessoa deve observar origem institucional, certificado, contexto e dados solicitados."
    },
    {
      "subtopicId": "INF-11-003",
      "front": "Um servidor percebe HTTPS em endereço semelhante ao oficial, mas com domínio diferente. Qual procedimento de avaliação é mais importante?",
      "back": "Comparar o nome real do domínio com canais oficiais e não fornecer dados até confirmar a legitimidade. HTTPS por si só não torna um domínio parecido equivalente ao endereço institucional."
    },
    {
      "subtopicId": "INF-11-004",
      "front": "Um funcionário vê um documento na tela do navegador. Isso prova que uma cópia foi salva em Downloads?",
      "back": "Não. Ele pode estar sendo visualizado no navegador ou em uma aplicação web; é preciso distinguir visualização remota, cache e download explícito para uma pasta local."
    },
    {
      "subtopicId": "INF-11-005",
      "front": "Por que limpar apenas o cache não é garantia de que um computador compartilhado deixou de estar conectado a uma conta?",
      "back": "Porque cookies e outros mecanismos de sessão podem continuar ativos. É necessário encerrar a sessão e verificar dados de autenticação separadamente do cache de recursos."
    }
  ]
});
