/** INFO-ESTUDO — lote INF-10 a INF-13: conteúdo autoral completo. */
export const INF_12_DIAGNOSTICS = Object.freeze({
  "INF-12": [
    {
      "subtopicId": "INF-12-001",
      "front": "Se dois sistemas são abertos em abas da mesma janela, isso significa que são duas sessões independentes do navegador?",
      "back": "Não necessariamente. Abas no mesmo perfil podem compartilhar dados de sessão/cookies, embora cada aba tenha histórico de navegação e estado de interface próprios."
    },
    {
      "subtopicId": "INF-12-002",
      "front": "Uma pessoa apagou cookies, mas não cache. Qual consequência provável pode ocorrer sem que os documentos remotos sejam removidos?",
      "back": "Ela pode perder sessões e preferências, precisando fazer login novamente; imagens e outros recursos cacheados podem permanecer, e os documentos do serviço remoto continuam sob as regras do servidor."
    },
    {
      "subtopicId": "INF-12-003",
      "front": "Um portal solicita localização e notificações, mas o formulário só exige digitação de dados. Qual critério você usaria para avaliar as permissões?",
      "back": "Verificar necessidade real de cada recurso, domínio correto e política institucional. Uma permissão não deve ser aceita apenas porque aparece uma caixa de diálogo no navegador."
    },
    {
      "subtopicId": "INF-12-004",
      "front": "Se alguém entra em uma conta de e-mail dentro da aba, isso ativa obrigatoriamente a sincronização de favoritos do navegador?",
      "back": "Não. A autenticação no serviço de e-mail e a habilitação de sincronização do perfil do navegador são processos diferentes; dependem das configurações do produto e da conta."
    },
    {
      "subtopicId": "INF-12-005",
      "front": "Se uma questão afirma que o modo privado se chama InPrivate em todos os navegadores, qual é o problema?",
      "back": "Ela universaliza a terminologia do Edge; outros navegadores utilizam nomes como anônimo/Incognito ou janela privativa. A finalidade pode ser semelhante, mas o rótulo não é idêntico."
    }
  ]
});
