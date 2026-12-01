/** Fase B — segurança entre INFO, PT e ADM. Somente dados simulados em memória. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { INFO_IDENTITY as I } from '../js/core/info-identity.js';
import { createInitialState, APP_ID, STATE_SCHEMA_VERSION } from '../js/core/state.js';
import { STORAGE_KEY, loadState, saveState } from '../js/core/storage.js';
import { inspectStoredProgress, validateStateForSaving } from '../js/core/storage-safety.js';
import { BACKUP_FORMAT, validateProgressBackup, summarizeRecordedActivity } from '../js/core/progress-backup-validator.js';
import { normalizeRecoveryInput, RECOVERY_KEY } from '../js/core/progress-recovery-guard.js';
import { prepareProgressRestore, restoreProgressBackup } from '../js/core/progress-restore.js';
import { executeProgressReset } from '../js/core/reset-progress.js';
import { inspectProgressIdentity } from '../js/core/progress-identity.js';
import { buildDriveBackup } from '../js/core/google-drive-backup.js';
import { DRIVE_OAUTH_CONFIG } from '../js/config/google-drive-oauth.js';
import { MODULES, PENDING_MODULES, AREAS, validateCatalog } from '../js/data/modules.js';
import { QUESTIONS } from '../js/data/questions.js';
import { LESSONS } from '../js/data/lessons.js';
import { DIAGNOSTICS } from '../js/data/diagnostics.js';

const protectedKeys = ['ptEstudo.v1.state','ptEstudo.ui.theme','admEstudo.v2.state','admDireitoAdm.state'];
const original = Object.fromEntries(protectedKeys.map((k,i)=>[k,`ORIGINAL-${i}-NAO-ALTERAR`]));
class TrackedStorage {
  constructor(values={}) {this.items = new Map(Object.entries(values));this.touched=[];}
  getItem(key) {this.touched.push(['get',key]); return this.items.has(key)?this.items.get(key):null;}
  setItem(key,value) {this.touched.push(['set',key]);this.items.set(key,String(value));}
  removeItem(key) {this.touched.push(['remove',key]);this.items.delete(key);}
  assertProtectedUnchanged() {
    for (const [key,raw] of Object.entries(original))assert.equal(this.items.get(key),raw,`Alterou ${key}`);
    assert.deepEqual(this.touched.filter(([,key])=>protectedKeys.includes(key)),[], 'Operação acessou chave PT/ADM');
  }
}
const envelope=s=>({format:BACKUP_FORMAT,backupVersion:1,createdAt:new Date().toISOString(),storageKey:STORAGE_KEY,schemaVersion:s.schemaVersion,state:s});
const root = resolve(dirname(fileURLToPath(import.meta.url)),'..');

test('Constantes de identidade são exclusivas de Informática',()=>{
  assert.equal(APP_ID,'info-estudo');
  assert.equal(STORAGE_KEY,'infoEstudo.v1.state');
  assert.equal(RECOVERY_KEY,I.recoveryKey);
  assert.equal(STATE_SCHEMA_VERSION,3);
  assert.equal(I.themeKey,'infoEstudo.ui.theme');
  assert.equal(BACKUP_FORMAT,'info-estudo-progress-backup');
  assert.equal(DRIVE_OAUTH_CONFIG.folderName,I.driveFolder);
  assert.equal(DRIVE_OAUTH_CONFIG.fileName,I.driveFile);
  assert.equal(DRIVE_OAUTH_CONFIG.folderName,'INFO-ESTUDO');
  assert.equal(DRIVE_OAUTH_CONFIG.fileName,'INFO-ESTUDO-progresso.json');
});

test('Carregar, salvar e reiniciar não leem nem sobrescrevem PT/ADM',()=>{
  const storage=new TrackedStorage(original);
  globalThis.window={localStorage:storage,addEventListener:()=>{}};
  const state=loadState();
  assert.equal(state.appId,APP_ID);
  assert.deepEqual(state.progress.modules,{});
  storage.assertProtectedUnchanged();
  state.progress.modules['INF-01']={percent:75};
  assert.equal(saveState(state).ok,true);
  storage.assertProtectedUnchanged();
  assert.equal(inspectStoredProgress(storage).state.progress.modules['INF-01'].percent,75);
  const reset=executeProgressReset({scope:'total',confirmed:true},storage);
  assert.equal(reset.ok,true);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)).progress.modules,{});
  storage.assertProtectedUnchanged();
});

test('Backups INFO são válidos; PT e ADM são rejeitados sem escrita',()=>{
  const s=createInitialState();
  s.progress.modules['INF-01']={started:true};
  s.progress.questionHistory['Q-INF-01-001-01']={attempts:[]};
  assert.ok(validateStateForSaving(s));
  const result=validateProgressBackup(envelope(s));
  assert.equal(result.valid,true,result.errors.join(' / '));
  assert.equal(result.summary.modules,1);
  const drive=buildDriveBackup(JSON.stringify(s));
  assert.equal(drive.payload.state.appId,APP_ID);
  assert.equal(drive.validation.valid,true);
  assert.equal(validateProgressBackup({...envelope(s),format:'pt-estudo-progress-backup'}).valid,false);
  assert.equal(validateProgressBackup({...envelope(s),storageKey:'ptEstudo.v1.state'}).valid,false);
  assert.equal(validateProgressBackup(envelope({...s,appId:'pt-estudo'})).valid,false);
  assert.equal(validateProgressBackup(envelope({...s,appId:'adm-estudo'})).valid,false);
  assert.equal(normalizeRecoveryInput({...s,appId:'pt-estudo'}).ok,false);
  assert.equal(normalizeRecoveryInput({...s,appId:'adm-estudo'}).ok,false);
});

test('Validação profunda bloqueia referências cruzadas e aceita texto livre',()=>{
  const mutations=[
    s=>s.progress.modules['POR-01']={},
    s=>s.progress.modules['INFO-01']={},
    s=>s.progress.diagnostics['RED-02']={answers:{}},
    s=>s.progress.errors.push({questionId:'Q-REAL-POR-02-001'}),
    s=>s.progress.questionHistory['Q-ADM-01-001-01']={},
    s=>s.progress.reviewQueue.push({moduleId:'ADM-01'}),
    s=>s.progress.questionBank={session:{ids:['Q-DA-17-001-01']}},
    s=>s.progress.simulados={active:null,history:[{area:'POR'}]},
    s=>s.progress.flashcards['RED-01-001']={},
    s=>s.progress.journey={events:[{id:'question:2026-11-29:Q-POR-01-001'}]},
    s=>s.navigation.selectedModuleId='POR-01',
    s=>s.progress.moduleId='MAT-01',
    s=>s.progress.errors.push({appId:'pt-estudo'})
  ];
  for (const mutate of mutations){
    const s=createInitialState();mutate(s);
    assert.equal(validateStateForSaving(s),false,'Aceitou registro de outro aplicativo');
    assert.equal(validateProgressBackup(envelope(s)).valid,false,'Aceitou backup misto');
  }
  const s=createInitialState();
  s.progress.questionHistory['Q-INF-01-001-01']={note:'Texto explicativo: ADM-01 e POR-01 são antigos.'};
  assert.equal(inspectProgressIdentity(s).ok,true);
  assert.equal(validateProgressBackup(envelope(s)).valid,true);
});

test('Restauração INFO não acessa chaves PT/ADM; restauração PT é recusada',async()=>{
  const storage=new TrackedStorage(original);
  globalThis.window={localStorage:storage,addEventListener:()=>{}};
  loadState(); // baseline vazia inicial
  const s=createInitialState();s.progress.modules['INF-01']={started:true};
  const content=JSON.stringify(envelope(s));
  const fakeFile={name:'info-estudo-backup.json',size:new TextEncoder().encode(content).length,text:async()=>content};
  const prepared=await prepareProgressRestore(fakeFile);
  assert.equal(prepared.ok,true);
  const result=restoreProgressBackup(prepared,true,storage);
  assert.equal(result.ok,true,result.message);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)).progress.modules['INF-01'],{started:true});
  const ptFile={...fakeFile,text:async()=>JSON.stringify({...envelope(s),format:'pt-estudo-progress-backup'})};
  assert.equal((await prepareProgressRestore(ptFile)).ok,false);
  storage.assertProtectedUnchanged();
});

test('Catálogo INF: 26 módulos disponíveis, nenhum planejado pendente e nenhum dado PT/ADM carregado',()=>{
  assert.deepEqual(Object.keys(AREAS),['INFO']);
  assert.deepEqual(MODULES.map(x=>x.id),['INF-01','INF-02','INF-03','INF-04','INF-05','INF-06','INF-07','INF-08','INF-09','INF-10','INF-11','INF-12','INF-13','INF-14','INF-15','INF-16','INF-17','INF-18','INF-19','INF-20','INF-21','INF-22','INF-23','INF-24','INF-25','INF-26']);
  assert.equal(PENDING_MODULES.length,0);
  assert.equal(QUESTIONS.length,621);
  assert.equal(Object.keys(LESSONS).length,130);
  assert.deepEqual(Object.keys(DIAGNOSTICS),['INF-01','INF-02','INF-03','INF-04','INF-05','INF-06','INF-07','INF-08','INF-09','INF-10','INF-11','INF-12','INF-13','INF-14','INF-15','INF-16','INF-17','INF-18','INF-19','INF-20','INF-21','INF-22','INF-23','INF-24','INF-25','INF-26']);
  assert.deepEqual(validateCatalog(),[]);
});

test('Primeira pintura e botão de tema usam exclusivamente a chave INFO',async()=>{
  const html=await readFile(resolve(root,'index.html'),'utf8');
  const theme=await readFile(resolve(root,'js/core/theme-toggle.js'),'utf8');
  assert.match(html,/INFO-ESTUDO/);
  assert.match(html,/infoEstudo\.ui\.theme/);
  assert.match(theme,/infoEstudo\.ui\.theme/);
  assert.doesNotMatch(html,/ptEstudo\.ui\.theme/);
  assert.doesNotMatch(theme,/ptEstudo\.ui\.theme/);
});
