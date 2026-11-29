/** INFO-ESTUDO — INF-16, conteúdo autoral; respeita o contrato original do motor. */
export const INF_16_DIAGNOSTICS = Object.freeze({
  "INF-16": [
    {
      "subtopicId": "INF-16-001",
      "front": "Uma sala acessa impressora interna, porém não abre páginas externas. Que diferença entre LAN e internet explica o cenário?",
      "back": "A LAN pode continuar funcionando localmente enquanto o acesso à internet, à rota externa ou aos serviços necessários falha. Wi-Fi e rede local não implicam conexão externa garantida."
    },
    {
      "subtopicId": "INF-16-002",
      "front": "Uma pasta é compartilhada diretamente por dois computadores sem servidor central exclusivo. Qual modelo descreve melhor a interação?",
      "back": "Ela tem características ponto a ponto, pois um participante compartilha recurso diretamente com outro. Isso não elimina a necessidade de autenticação, permissões ou infraestrutura de rede."
    },
    {
      "subtopicId": "INF-16-003",
      "front": "Por que dois usuários na mesma WLAN podem observar desempenho diferente sem haver diferenças de permissão?",
      "back": "A posição física, as interferências, o padrão suportado, a ocupação do canal e outros fatores de rádio podem gerar condições diferentes de enlace."
    },
    {
      "subtopicId": "INF-16-004",
      "front": "Uma chamada trava, mas o teste de download é rápido. Quais medidas ajudam a explicar o problema?",
      "back": "Verifique latência, variação do atraso, perda de pacotes e estabilidade, além da taxa. Boa capacidade de download não garante desempenho adequado de comunicação em tempo real."
    },
    {
      "subtopicId": "INF-16-005",
      "front": "Um setor conecta dez computadores a um switch central. Qual topologia física predomina e o que pode acontecer se esse switch parar?",
      "back": "Predomina estrela; a falha do ponto comum pode interromper a comunicação dos equipamentos ligados a ele, salvo existência de caminhos redundantes não descritos."
    }
  ]
});
