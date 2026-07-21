/* ============================================================
   SIN ROCHE - Receptor de telemetria para Google Sheets
   Pegar este codigo en Apps Script (Extensiones > Apps Script)
   de la hoja de calculo donde quieres guardar las partidas.
   ============================================================ */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(5000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Partidas');
    if (!sheet) sheet = ss.insertSheet('Partidas');

    // Crea los encabezados la primera vez
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha y hora', 'ID Partida', 'Nombre', 'Avatar',
        'Duracion (seg)', 'XP', 'Insignias',
        'Acepto invitacion', 'Acepto bebida', 'Decision auto', 'Final'
      ]);
      sheet.setFrozenRows(1);
    }

    var d = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      d.partidaId || '',
      d.nombre || '',
      d.avatar || '',
      d.duracionSegundos || '',
      d.xp || 0,
      d.insignias || '',
      d.aceptoInvitacion || '',
      d.aceptoBebida || '',
      d.decisionAuto || '',
      d.final || ''
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('OK');
}
