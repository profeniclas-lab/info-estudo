/** INFO-ESTUDO — questões apenas dos módulos publicados de Informática.
 * A origem AUTORAL/REAL está identificada em cada item; o Banco atual ainda não filtra origem.
 */
import { INF_01_QUESTIONS } from './informatica/inf-01-questions.js';
import { INF_02_QUESTIONS } from './informatica/inf-02-questions.js';
import { INF_03_QUESTIONS } from './informatica/inf-03-questions.js';
import { INF_04_QUESTIONS } from './informatica/inf-04-questions.js';
import { INF_05_QUESTIONS } from './informatica/inf-05-questions.js';
import { INF_06_QUESTIONS } from './informatica/inf-06-questions.js';
import { INF_07_QUESTIONS } from './informatica/inf-07-questions.js';
import { INF_08_QUESTIONS } from './informatica/inf-08-questions.js';
import { INF_09_QUESTIONS } from './informatica/inf-09-questions.js';

export const QUESTIONS = Object.freeze([...INF_01_QUESTIONS, ...INF_02_QUESTIONS, ...INF_03_QUESTIONS, ...INF_04_QUESTIONS, ...INF_05_QUESTIONS, ...INF_06_QUESTIONS, ...INF_07_QUESTIONS, ...INF_08_QUESTIONS, ...INF_09_QUESTIONS]);
export const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);
