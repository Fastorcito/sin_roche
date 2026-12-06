/* ============================================================
   SIN ROCHE - Receptor de telemetria para Google Sheets
   Pegar este codigo en Apps Script (Extensiones > Apps Script)
   de la hoja de calculo donde quieres guardar las partidas.
   Ejecutar configurarHoja una vez desde el editor y autorizar.
   Luego actualizar la implementacion web a una nueva version.
   ============================================================ */

// Guarda el destino explicitamente: las peticiones web no tienen
// el contexto de una hoja activa como el editor de Apps Script.
function configurarHoja() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Abre Apps Script desde la hoja de calculo de destino.');
  PropertiesService.getScriptProperties().setProperty('SIN_ROCHE_SPREADSHEET_ID', ss.getId());
}

// Solo cuenta opciones validas de fases que realmente se alcanzaron.
// Tambien evita contar decisiones arrastradas en filas antiguas
// donde se rechazo la invitacion pero quedaron valores de otra ruta.
function registrarOpciones_(opciones, invitacion, bebida, auto) {
  if (invitacion === 'NO') {
    opciones.invitacionNo = true;
    return;
  }
  if (invitacion !== 'SI') return;
  opciones.invitacionSi = true;

  if (bebida === 'SI') opciones.bebidaSi = true;
  else if (bebida === 'NO') opciones.bebidaNo = true;
  else return;

  if (auto === 'subir') opciones.autoSubir = true;
  else if (auto === 'noSubir') opciones.autoNoSubir = true;
}

function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  if (typeof d.partidaId !== 'string' || !d.partidaId.trim()) {
    throw new Error('Falta el ID de partida para acumular las decisiones.');
  }
  var spreadsheetId = PropertiesService.getScriptProperties().getProperty('SIN_ROCHE_SPREADSHEET_ID');
  if (!spreadsheetId) throw new Error('Ejecuta configurarHoja antes de usar la implementacion web.');

  var lock = LockService.getScriptLock();
  // Si no se obtiene el bloqueo, no se lee ni se escribe sin proteccion.
  lock.waitLock(30000);
  try {
    var ss = SpreadsheetApp.openById(spreadsheetId);
    var sheet = ss.getSheetByName('Partidas');
    if (!sheet) sheet = ss.insertSheet('Partidas');
    if (sheet.getMaxColumns() < 12) sheet.insertColumnsAfter(sheet.getMaxColumns(), 12 - sheet.getMaxColumns());
    var porcentajeHeader = 'Porcentaje acumulado de decisiones';

    // Crea los encabezados la primera vez
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha y hora', 'ID Partida', 'Nombre', 'Avatar',
        'Duracion (seg)', 'XP', 'Insignias',
        'Acepto invitacion', 'Acepto bebida', 'Decision auto', 'Final',
        porcentajeHeader
      ]);
      sheet.setFrozenRows(1);
    } else {
      // Agrega la columna a una hoja existente sin recalcular filas anteriores.
      var header = sheet.getRange(1, 12);
      var existingHeader = header.getValue();
      if (existingHeader && existingHeader !== porcentajeHeader) {
        throw new Error('La columna L ya esta ocupada. Revisa la estructura de Partidas.');
      }
      if (!existingHeader) header.setValue(porcentajeHeader);
    }

    var opciones = {};
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      // B:J: ID en [0] y las tres decisiones en [6], [7] y [8].
      // El historial se lee en bloque y se agrupa por ID, no por nombre.
      var historial = sheet.getRange(2, 2, lastRow - 1, 9).getValues();
      historial.forEach(function(row) {
        if (row[0] === d.partidaId) registrarOpciones_(opciones, row[6], row[7], row[8]);
      });
    }
    registrarOpciones_(opciones, d.aceptoInvitacion, d.aceptoBebida, d.decisionAuto);
    var porcentaje = Object.keys(opciones).length / 6;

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
      d.final || '',
      porcentaje
    ]);
    // Un numero entre 0 y 1 permite calcular y filtrar porcentajes en Sheets.
    sheet.getRange(sheet.getLastRow(), 12).setNumberFormat('0.00%');
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('OK');
}
