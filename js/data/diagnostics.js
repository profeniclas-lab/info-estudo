/** INFO-ESTUDO — diagnósticos ativos, um cartão por subtópico disponível.
 * INF-01 a INF-05 publicados com aulas e questões completas.
 */
import { INF_01_DIAGNOSTICS } from './informatica/inf-01-diagnostics.js';
import { INF_02_DIAGNOSTICS } from './informatica/inf-02-diagnostics.js';
import { INF_03_DIAGNOSTICS } from './informatica/inf-03-diagnostics.js';
import { INF_04_DIAGNOSTICS } from './informatica/inf-04-diagnostics.js';
import { INF_05_DIAGNOSTICS } from './informatica/inf-05-diagnostics.js';
import { INF_06_DIAGNOSTICS } from './informatica/inf-06-diagnostics.js';
import { INF_07_DIAGNOSTICS } from './informatica/inf-07-diagnostics.js';
import { INF_08_DIAGNOSTICS } from './informatica/inf-08-diagnostics.js';
import { INF_09_DIAGNOSTICS } from './informatica/inf-09-diagnostics.js';

import { INF_10_DIAGNOSTICS } from './informatica/inf-10-diagnostics.js';
import { INF_11_DIAGNOSTICS } from './informatica/inf-11-diagnostics.js';
import { INF_12_DIAGNOSTICS } from './informatica/inf-12-diagnostics.js';
import { INF_13_DIAGNOSTICS } from './informatica/inf-13-diagnostics.js';

import { INF_14_DIAGNOSTICS } from './informatica/inf-14-diagnostics.js';
import { INF_15_DIAGNOSTICS } from './informatica/inf-15-diagnostics.js';
import { INF_16_DIAGNOSTICS } from './informatica/inf-16-diagnostics.js';
import { INF_17_DIAGNOSTICS } from './informatica/inf-17-diagnostics.js';
import { INF_18_DIAGNOSTICS } from './informatica/inf-18-diagnostics.js';
import { INF_19_DIAGNOSTICS } from './informatica/inf-19-diagnostics.js';
import { INF_20_DIAGNOSTICS } from './informatica/inf-20-diagnostics.js';
import { INF_21_DIAGNOSTICS } from './informatica/inf-21-diagnostics.js';
import { INF_22_DIAGNOSTICS } from './informatica/inf-22-diagnostics.js';
import { INF_23_DIAGNOSTICS } from './informatica/inf-23-diagnostics.js';
import { INF_24_DIAGNOSTICS } from './informatica/inf-24-diagnostics.js';
import { INF_25_DIAGNOSTICS } from './informatica/inf-25-diagnostics.js';
import { INF_26_DIAGNOSTICS } from './informatica/inf-26-diagnostics.js';

export const DIAGNOSTICS = Object.freeze({ ...INF_01_DIAGNOSTICS, ...INF_02_DIAGNOSTICS, ...INF_03_DIAGNOSTICS, ...INF_04_DIAGNOSTICS, ...INF_05_DIAGNOSTICS, ...INF_06_DIAGNOSTICS, ...INF_07_DIAGNOSTICS, ...INF_08_DIAGNOSTICS, ...INF_09_DIAGNOSTICS, ...INF_10_DIAGNOSTICS, ...INF_11_DIAGNOSTICS, ...INF_12_DIAGNOSTICS, ...INF_13_DIAGNOSTICS, ...INF_14_DIAGNOSTICS, ...INF_15_DIAGNOSTICS, ...INF_16_DIAGNOSTICS, ...INF_17_DIAGNOSTICS, ...INF_18_DIAGNOSTICS, ...INF_19_DIAGNOSTICS, ...INF_20_DIAGNOSTICS, ...INF_21_DIAGNOSTICS, ...INF_22_DIAGNOSTICS, ...INF_23_DIAGNOSTICS, ...INF_24_DIAGNOSTICS, ...INF_25_DIAGNOSTICS, ...INF_26_DIAGNOSTICS });
export function getDiagnosticCards(module) {
  const entries = DIAGNOSTICS[module?.id];
  if (!entries || entries.length !== module.subtopics.length) return null;
  const byId = new Map(entries.map(item => [item.subtopicId, item]));
  if (byId.size !== module.subtopics.length || !module.subtopics.every(t => byId.has(t.id))) return null;
  return module.subtopics.map(t => ({
    id: `${t.id}-DIAG`, subtopicId: t.id, subtopicTitle: t.title,
    question: byId.get(t.id).front, answer: byId.get(t.id).back
  }));
}
