/** INFO-ESTUDO — validação somente leitura da identidade pedagógica.
 * Rejeita IDs de disciplinas externas em estruturas aninhadas. Não interpreta
 * texto livre nem acessa localStorage, arquivos ou Google Drive.
 */
import { INFO_IDENTITY } from './info-identity.js';
const object = value => value !== null && typeof value === 'object';
const ID_FIELDS = /(?:^id$|^ids$|^qid$|^key$|^module$|^scope$|Id$|Ids$)/i;
const ID_ARRAYS = /(?:^ids$|Ids$|^questions$|^reviewQueue$)/i;
const MAX_NODES = 500000;
const MAX_DEPTH = 64;
const MAX_ISSUES = 12;

// Um identificador de estudo com prefixo diferente de INFO é incompatível.
// SIM-<timestamp> é um identificador interno de tentativa, não uma matéria.
// Exemplos rejeitados: POR-01, RED-02, ADM-01, DA-17, Q-REAL-POR-01-..., MAT-01.
const OTHER_ID = /(?:^|[:|/])(?:Q-(?:(?:REAL|AUT|AUTORAL)-)?(?!INFO-)[A-Z]{2,8}-\d+|(?!(?:INFO|SIM)-)[A-Z]{2,8}-\d+)(?=$|[-:|/])/i;
const OTHER_AREA = /^(?:POR|RED|ADM|AP|DA|MAT|RL|CONST|DCO)$/i;
const badIdentifier = value => typeof value === 'string' && OTHER_ID.test(value.trim());
const badArea = value => typeof value === 'string' && OTHER_AREA.test(value.trim());
const pathPart = key => /^[a-z_$][\w$]*$/i.test(key)
  ? '.' + key : '[' + JSON.stringify(key.slice(0, 70)) + ']';

/** @returns {{ok:boolean, issues:string[], inspected:number, truncated:boolean}} */
export function inspectProgressIdentity(state) {
  const issues = [];
  const push = path => { if (issues.length < MAX_ISSUES) issues.push(path.slice(0, 220)); };
  const stack = [];
  if (object(state?.progress)) stack.push({value:state.progress,path:'state.progress',depth:0,idArray:false});
  if (object(state?.navigation)) stack.push({value:state.navigation,path:'state.navigation',depth:0,idArray:false});
  const visited = new WeakSet();
  let inspected = 0, truncated = false;
  while (stack.length && issues.length < MAX_ISSUES) {
    const node = stack.pop();
    if (++inspected > MAX_NODES || node.depth > MAX_DEPTH) {truncated = true;break;}
    const value = node.value;
    if (typeof value === 'string') {
      if (node.idArray && badIdentifier(value)) push(node.path);
      continue;
    }
    if (!object(value)) continue;
    if (visited.has(value)) continue;
    visited.add(value);
    if (Array.isArray(value)) {
      for (let index = value.length-1; index>=0; index--) {
        stack.push({value:value[index],path:node.path+'['+index+']',depth:node.depth+1,
          idArray:node.idArray});
      }
      continue;
    }
    for (const [key, child] of Object.entries(value)) {
      const path=node.path+pathPart(key);
      if (badIdentifier(key)) push(path);
      if (typeof child === 'string') {
        if ((ID_FIELDS.test(key) || node.idArray) && badIdentifier(child)) push(path);
        if (key === 'area' && badArea(child)) push(path);
        if (key === 'appId' && child.trim() !== INFO_IDENTITY.appId) push(path);
      }
      if (object(child)) stack.push({value:child,path,depth:node.depth+1,
        idArray:Array.isArray(child) && ID_ARRAYS.test(key)});
    }
  }
  if (truncated) push('state.progress: limite de verificação atingido');
  return {ok:issues.length===0 && !truncated,issues,inspected,truncated};
}
