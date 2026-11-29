/** INFO-ESTUDO — banco ativo vazio até a implantação dos módulos de Informática.
 * Nenhuma questão herdada de Português ou Administração é importada.
 */
export const QUESTIONS = [];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
