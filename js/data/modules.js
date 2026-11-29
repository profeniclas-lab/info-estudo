/** INFO-ESTUDO — catálogo isolado, ainda vazio na Fase B.
 * Conteúdos herdados continuam intactos em js/data/portugues/ e no repositório PT-ESTUDO.
 * A Fase C preencherá o catálogo com módulos INFO-xx. Nada de POR/RED fica ativo.
 */
export const AREAS = Object.freeze({ INFO: 'Informática' });
export const ALL_PLANNED_MODULES = Object.freeze([]);
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status==='disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status!=='disponivel'));
export function getModuleById(id) { return MODULES.find(m=>m.id===id)||null; }
export function getSubtopicById(id) {
  for (const module of MODULES) {
    const subtopic=module.subtopics.find(t=>t.id===id);
    if (subtopic) return {module,subtopic};
  }
  return null;
}
export function validateCatalog() {
  const errors=[],ids=new Set();
  for(const m of ALL_PLANNED_MODULES){
    if(ids.has(m.id))errors.push(`ID duplicado: ${m.id}`);
    ids.add(m.id);
    if(!/^INFO-\d+$/.test(m.id))errors.push(`ID de módulo incompatível: ${m.id}`);
    if(!AREAS[m.area])errors.push(`Área inválida: ${m.id}`);
    if(!Array.isArray(m.subtopics)||!m.subtopics.length)errors.push(`Sem subtópicos: ${m.id}`);
    for(const t of m.subtopics||[]) {
      if(ids.has(t.id))errors.push(`ID duplicado: ${t.id}`);
      ids.add(t.id);
      if(!t.id.startsWith(m.id+'-'))errors.push(`Vínculo inválido: ${t.id}`);
    }
  }
  return errors;
}
