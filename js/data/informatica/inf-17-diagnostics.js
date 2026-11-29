/** INFO-ESTUDO — INF-17, conteúdo autoral; respeita o contrato original do motor. */
export const INF_17_DIAGNOSTICS = Object.freeze({
  "INF-17": [
    {
      "subtopicId": "INF-17-001",
      "front": "Uma repartição precisa conectar mais computadores por cabo e oferecer Wi-Fi na sala. Que funções de equipamentos deveriam existir?",
      "back": "São necessárias portas de comutação Ethernet para conexões cabeadas e ponto de acesso para Wi-Fi, possivelmente integrados a outros aparelhos; o roteamento entre redes é função distinta."
    },
    {
      "subtopicId": "INF-17-002",
      "front": "Por que um endereço MAC não substitui o endereço IP no encaminhamento usual entre redes distintas?",
      "back": "MAC opera no contexto do enlace local, enquanto IP fornece endereçamento usado para encaminhamento entre redes; roteadores fazem a transição entre enlaces."
    },
    {
      "subtopicId": "INF-17-003",
      "front": "Um notebook não recebe IP configurado automaticamente. É correto afirmar que o DNS é necessariamente responsável?",
      "back": "Não. DHCP e configuração da interface devem ser verificados para atribuição automática de endereços. DNS resolve nomes; não é responsável pelo processo típico de concessão de IP ao cliente."
    },
    {
      "subtopicId": "INF-17-004",
      "front": "Uma questão afirma que SFTP é simplesmente “FTP com HTTPS”. Qual é o problema conceitual?",
      "back": "SFTP é protocolo de transferência de arquivos associado ao SSH, distinto de FTP/FTPS; HTTPS protege tráfego HTTP com TLS e não redefine o FTP como SFTP."
    },
    {
      "subtopicId": "INF-17-005",
      "front": "A impressora local funciona, mas o sistema remoto está indisponível. Que hipóteses ainda precisam ser avaliadas?",
      "back": "É necessário distinguir acesso externo, gateway, DNS, disponibilidade da aplicação e autenticação. O funcionamento local não comprova todas as etapas da comunicação com o servidor remoto."
    }
  ]
});
