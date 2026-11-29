/** INFO-ESTUDO — identidade exclusiva do aplicativo (Fase B).
 * NÃO migrar automaticamente dados de outros aplicativos ou reutilizar seus destinos.
 * Esquema v3 conserva o contrato do motor; appId e storageKey distinguem os produtos.
 */
export const INFO_IDENTITY = Object.freeze({
  appId: 'info-estudo',
  appName: 'INFO-ESTUDO',
  subtitle: 'Informática para Concursos',
  appVersion: '2.0.0',
  schemaVersion: 3,
  storageKey: 'infoEstudo.v1.state',
  recoveryKey: 'infoEstudo.v1.state.preRestoreRecovery',
  themeKey: 'infoEstudo.ui.theme',
  backupFormat: 'info-estudo-progress-backup',
  driveFolder: 'INFO-ESTUDO',
  driveFile: 'INFO-ESTUDO-progresso.json'
});
