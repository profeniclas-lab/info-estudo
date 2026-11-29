/** INFO-ESTUDO — questões apenas dos módulos publicados de Informática.
 * A origem AUTORAL/REAL está identificada em cada item; o Banco atual ainda não filtra origem.
 */
import { INF_01_QUESTIONS } from './informatica/inf-01-questions.js';

export const QUESTIONS = Object.freeze([...INF_01_QUESTIONS]);
export const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);
