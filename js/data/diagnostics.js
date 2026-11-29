/** INFO-ESTUDO — diagnósticos ativos, um cartão por subtópico disponível.
 * INF-02 a INF-05 estão preparados, mas não são carregados até suas aulas/questões estarem completas.
 */
import { INF_01_DIAGNOSTICS } from './informatica/inf-01-diagnostics.js';

export const DIAGNOSTICS = Object.freeze({ ...INF_01_DIAGNOSTICS });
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
