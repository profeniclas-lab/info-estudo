/** INFO-ESTUDO — questões apenas dos módulos publicados de Informática.
 * Origem REAL/AUTORAL permanece vinculada ao item, com IDs estáveis e metadados.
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

import { INF_10_QUESTIONS } from './informatica/inf-10-questions.js';
import { INF_11_QUESTIONS } from './informatica/inf-11-questions.js';
import { INF_12_QUESTIONS } from './informatica/inf-12-questions.js';
import { INF_13_QUESTIONS } from './informatica/inf-13-questions.js';

import { INF_14_QUESTIONS } from './informatica/inf-14-questions.js';
import { INF_15_QUESTIONS } from './informatica/inf-15-questions.js';
import { INF_16_QUESTIONS } from './informatica/inf-16-questions.js';
import { INF_17_QUESTIONS } from './informatica/inf-17-questions.js';
import { INF_18_QUESTIONS } from './informatica/inf-18-questions.js';
import { INF_19_QUESTIONS } from './informatica/inf-19-questions.js';
import { INF_20_QUESTIONS } from './informatica/inf-20-questions.js';
import { INF_21_QUESTIONS } from './informatica/inf-21-questions.js';
import { INF_22_QUESTIONS } from './informatica/inf-22-questions.js';
import { INF_23_QUESTIONS } from './informatica/inf-23-questions.js';
import { INF_24_QUESTIONS } from './informatica/inf-24-questions.js';
import { INF_25_QUESTIONS } from './informatica/inf-25-questions.js';
import { INF_26_QUESTIONS } from './informatica/inf-26-questions.js';

import { INF_REAL_LOTE_01_QUESTIONS } from './informatica/questoes-reais-lote-01.js';
import { INF_REAL_LOTE_02_QUESTIONS } from './informatica/questoes-reais-lote-02.js';
import { INF_REAL_LOTE_03_QUESTIONS } from './informatica/questoes-reais-lote-03.js';
import { INF_REAL_LOTE_04_QUESTIONS } from './informatica/questoes-reais-lote-04.js';
import { INF_REAL_LOTE_05_QUESTIONS } from './informatica/questoes-reais-lote-05.js';
import { INF_REAL_LOTE_06_QUESTIONS } from './informatica/questoes-reais-lote-06.js';
import { INF_REAL_LOTE_07_QUESTIONS } from './informatica/questoes-reais-lote-07.js';
import { INF_REAL_LOTE_08_QUESTIONS } from './informatica/questoes-reais-lote-08.js';
import { INF_REAL_LOTE_09_QUESTIONS } from './informatica/questoes-reais-lote-09.js';

export const QUESTIONS = Object.freeze([...INF_01_QUESTIONS, ...INF_02_QUESTIONS, ...INF_03_QUESTIONS, ...INF_04_QUESTIONS, ...INF_05_QUESTIONS, ...INF_06_QUESTIONS, ...INF_07_QUESTIONS, ...INF_08_QUESTIONS, ...INF_09_QUESTIONS, ...INF_10_QUESTIONS, ...INF_11_QUESTIONS, ...INF_12_QUESTIONS, ...INF_13_QUESTIONS, ...INF_14_QUESTIONS, ...INF_15_QUESTIONS, ...INF_16_QUESTIONS, ...INF_17_QUESTIONS, ...INF_18_QUESTIONS, ...INF_19_QUESTIONS, ...INF_20_QUESTIONS, ...INF_21_QUESTIONS, ...INF_22_QUESTIONS, ...INF_23_QUESTIONS, ...INF_24_QUESTIONS, ...INF_25_QUESTIONS, ...INF_26_QUESTIONS, ...INF_REAL_LOTE_01_QUESTIONS, ...INF_REAL_LOTE_02_QUESTIONS, ...INF_REAL_LOTE_03_QUESTIONS, ...INF_REAL_LOTE_04_QUESTIONS, ...INF_REAL_LOTE_05_QUESTIONS, ...INF_REAL_LOTE_06_QUESTIONS, ...INF_REAL_LOTE_07_QUESTIONS, ...INF_REAL_LOTE_08_QUESTIONS, ...INF_REAL_LOTE_09_QUESTIONS]);
export const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);
