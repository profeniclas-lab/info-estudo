/** INFO-ESTUDO — catálogo curricular INF (Fase C).
 * A identidade do aplicativo continua INFO-ESTUDO; os IDs pedagógicos usam INF.
 * Apenas módulos que têm aulas, diagnósticos e questões conferidos ficam disponíveis.
 * Demais módulos estão no plano, mas não entram nos cálculos, no Banco nem em simulados.
 */
import { MATRIZ_CURRICULAR_INFO } from './informatica/matriz-curricular.js';

export const AREAS = Object.freeze({ INFO: 'Informática' });
const PUBLISHED_IDS = Object.freeze(new Set(['INF-01', 'INF-02', 'INF-03', 'INF-04', 'INF-05', 'INF-06', 'INF-07', 'INF-08', 'INF-09', 'INF-10', 'INF-11', 'INF-12', 'INF-13', 'INF-14', 'INF-15', 'INF-16', 'INF-17', 'INF-18', 'INF-19', 'INF-20', 'INF-21', 'INF-22', 'INF-23', 'INF-24', 'INF-25', 'INF-26']));
export const ALL_PLANNED_MODULES = Object.freeze(MATRIZ_CURRICULAR_INFO.map(m => Object.freeze({
  ...m, status: PUBLISHED_IDS.has(m.id) ? 'disponivel' : 'planejado'
})));
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m => m.status === 'disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m => m.status !== 'disponivel'));
export function getModuleById(id) { return MODULES.find(m => m.id === id) || null; }
export function getSubtopicById(id) {
  for (const module of MODULES) {
    const subtopic = module.subtopics.find(t => t.id === id);
    if (subtopic) return { module, subtopic };
  }
  return null;
}
export function validateCatalog() {
  const errors = [], ids = new Set(), moduleIds = new Set(ALL_PLANNED_MODULES.map(m => m.id));
  for (const m of ALL_PLANNED_MODULES) {
    if (ids.has(m.id)) errors.push(`ID duplicado: ${m.id}`);
    ids.add(m.id);
    if (!/^INF-\d{2}$/.test(m.id)) errors.push(`ID de módulo incompatível: ${m.id}`);
    if (!AREAS[m.area]) errors.push(`Área inválida: ${m.id}`);
    if (!Array.isArray(m.subtopics) || !m.subtopics.length) errors.push(`Sem subtópicos: ${m.id}`);
    if (!['disponivel', 'planejado'].includes(m.status)) errors.push(`Status inválido: ${m.id}`);
    for (const dep of m.prerequisites || []) if (!moduleIds.has(dep)) errors.push(`Pré-requisito ausente: ${m.id} -> ${dep}`);
    for (const t of m.subtopics || []) {
      if (ids.has(t.id)) errors.push(`ID duplicado: ${t.id}`);
      ids.add(t.id);
      if (!/^INF-\d{2}-\d{3}$/.test(t.id) || !t.id.startsWith(m.id + '-'))
        errors.push(`Vínculo inválido: ${t.id}`);
    }
  }
  return errors;
}
