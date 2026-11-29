/** INFO-ESTUDO — diagnósticos autorais de INF-05; ainda NÃO ativados no motor. */
export const INF_05_DIAGNOSTICS = Object.freeze({
  "INF-05": [
    {
      "subtopicId": "INF-05-001",
      "front": "Qual diferença existe entre salvar uma planilha no disco interno, copiá-la para um SSD externo e acessá-la em um serviço de nuvem?",
      "back": "Disco interno e SSD externo são exemplos de armazenamento físico sob controle local. Nuvem é um serviço acessado por rede cujos dados ficam em infraestrutura remota. Local do arquivo e possibilidade de acessá-lo remotamente são conceitos diferentes: estar na nuvem não garante que a última versão já tenha sido sincronizada."
    },
    {
      "subtopicId": "INF-05-002",
      "front": "Uma equipe faz backup uma vez por mês de documentos alterados diariamente. Qual risco existe e como periodicidade, retenção e tipos de backup se relacionam?",
      "back": "Alterações desde a última cópia podem ser perdidas. O backup completo copia o conjunto previsto; o incremental registra alterações desde o último backup adequado e pode exigir cadeia de restauração; o diferencial registra alterações desde um backup completo. Periodicidade e retenção devem refletir quanto dado a equipe aceita perder e por quanto tempo precisa recuperá-lo."
    },
    {
      "subtopicId": "INF-05-003",
      "front": "Se uma cópia de segurança foi criada com sucesso, por que ainda é necessário testar a restauração?",
      "back": "Criar um arquivo de backup não prova que ele está íntegro, completo ou que pode ser restaurado no prazo necessário. Um teste controlado verifica consistência, acessibilidade, credenciais e recuperação de versões. A restauração deve ser planejada para não sobrescrever a única cópia de dados importantes."
    },
    {
      "subtopicId": "INF-05-004",
      "front": "Uma pessoa exclui um documento da pasta sincronizada e a exclusão aparece em outro aparelho. Isso prova que a sincronização é um backup?",
      "back": "Não. Sincronização replica alterações, inclusive exclusões e erros, entre dispositivos. Backup busca conservar versões recuperáveis com proteção contra perdas. Alguns serviços em nuvem oferecem histórico ou lixeira, mas esses recursos dependem das configurações e políticas; não devem ser presumidos como substitutos universais de backup."
    },
    {
      "subtopicId": "INF-05-005",
      "front": "Um servidor compartilha uma pasta da repartição com acesso de edição quando o destinatário só precisa consultar. Qual o risco?",
      "back": "Permissão de edição pode permitir alterar ou excluir informações, enquanto acesso de leitura restringe mudanças. A boa prática é conceder apenas o acesso necessário, conferir destinatário e escopo do link e revisar permissões quando o trabalho termina. Um link de acesso público exige cuidado especial com dados institucionais."
    }
  ]
});
