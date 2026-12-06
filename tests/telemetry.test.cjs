const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const receiverSource = fs.readFileSync(path.join(root, 'google-apps-script.gs'), 'utf8');
const oldHeaders = [
  'Fecha y hora', 'ID Partida', 'Nombre', 'Avatar', 'Duracion (seg)',
  'XP', 'Insignias', 'Acepto invitacion', 'Acepto bebida', 'Decision auto', 'Final'
];
const percentHeader = 'Porcentaje acumulado de decisiones';

// Simula solo las APIs de Google utilizadas; nunca realiza peticiones de red.
function receiver(options = {}) {
  const rows = (options.rows || []).map(row => [...row]);
  const formats = new Map();
  const events = [];
  const properties = new Map(options.unconfigured ? [] : [['SIN_ROCHE_SPREADSHEET_ID', 'sheet-test']]);
  let exists = options.exists !== false;
  let columns = 11;
  const sheet = {
    getLastRow: () => rows.length,
    getMaxColumns: () => columns,
    insertColumnsAfter: (after, count) => { columns += count; },
    appendRow: row => { rows.push([...row]); events.push('append'); },
    setFrozenRows: () => {},
    getRange(row, col, height = 1, width = 1) {
      return {
        getValue: () => rows[row - 1]?.[col - 1] ?? '',
        setValue(value) { rows[row - 1][col - 1] = value; },
        getValues: () => Array.from({ length: height }, (_, i) =>
          Array.from({ length: width }, (_, j) => rows[row - 1 + i]?.[col - 1 + j] ?? '')),
        setNumberFormat: format => { formats.set(`${row}:${col}`, format); }
      };
    }
  };
  const spreadsheet = {
    getId: () => 'sheet-test',
    getSheetByName: () => exists ? sheet : null,
    insertSheet: () => { exists = true; return sheet; }
  };
  const context = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({
      getProperty: key => properties.get(key) ?? null,
      setProperty: (key, value) => properties.set(key, value)
    }) },
    LockService: { getScriptLock: () => ({
      waitLock() {
        if (options.failLock) throw new Error('Lock timeout');
        events.push('lock');
      },
      releaseLock: () => events.push('release')
    }) },
    SpreadsheetApp: {
      getActiveSpreadsheet() {
        if (!options.editor) throw new Error('No active spreadsheet in web requests');
        return spreadsheet;
      },
      openById(id) { assert.equal(id, 'sheet-test'); return spreadsheet; },
      flush() {
        events.push('flush');
        if (options.failFlush) throw new Error('Flush failed');
      }
    },
    ContentService: { createTextOutput: value => value }
  });
  vm.runInContext(receiverSource, context);
  return {
    rows, formats, events, context,
    send(data) {
      return context.doPost({ postData: { contents: JSON.stringify({
        partidaId: 'P-A', nombre: 'ANA', avatar: 1, xp: 0, ...data
      }) } });
    }
  };
}

test('acumula 50%, 83.33% y 100%; repetir opciones no incrementa el porcentaje', () => {
  const app = receiver({ exists: false });
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'SI', decisionAuto: 'subir' });
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'NO', decisionAuto: 'noSubir' });
  app.send({ aceptoInvitacion: 'NO' });
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'SI', decisionAuto: 'subir' });
  assert.equal(app.rows[0][11], percentHeader);
  assert.deepEqual(app.rows.slice(1).map(row => row[11]), [0.5, 5 / 6, 1, 1]);
  assert.equal(app.formats.get('5:12'), '0.00%');
  assert.deepEqual(app.events.slice(-4), ['lock', 'append', 'flush', 'release']);
});

test('separa IDs aunque el nombre coincida e incluye filas intercaladas del mismo ID', () => {
  const app = receiver();
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'SI', decisionAuto: 'subir' });
  app.send({ partidaId: 'P-B', aceptoInvitacion: 'NO' });
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'NO', decisionAuto: 'noSubir' });
  assert.deepEqual(app.rows.slice(1).map(row => row[11]), [0.5, 1 / 6, 5 / 6]);
});

test('agrega L a la hoja existente sin cambiar registros anteriores', () => {
  const previous = ['', 'P-A', 'ANA', 1, 10, 0, '', 'SI', 'SI', 'subir', 'FINAL'];
  const app = receiver({ rows: [oldHeaders, previous] });
  app.send({ aceptoInvitacion: 'SI', aceptoBebida: 'NO', decisionAuto: 'noSubir' });
  assert.equal(app.rows[0][11], percentHeader);
  assert.deepEqual(app.rows[1], previous);
  assert.equal(app.rows[2][11], 5 / 6);
});

test('no cuenta fases no alcanzadas en registros antiguos ni datos desconocidos', () => {
  const previous = ['', 'P-A', 'ANA', 1, 10, 0, '', 'NO', 'SI', 'subir', 'ELEGI POR MI'];
  const app = receiver({ rows: [oldHeaders, previous] });
  app.send({ aceptoInvitacion: 'NO', aceptoBebida: 'NO', decisionAuto: 'noSubir' });
  assert.equal(app.rows[2][11], 1 / 6);
  app.send({ partidaId: 'P-B', aceptoInvitacion: null, aceptoBebida: 'SI', decisionAuto: 'subir' });
  assert.equal(app.rows[3][11], 0);
});

test('no sobrescribe una columna L ocupada por otro campo', () => {
  const app = receiver({ rows: [[...oldHeaders, 'Otro campo']] });
  assert.throws(() => app.send({ aceptoInvitacion: 'NO' }), /columna L/);
  assert.equal(app.rows.length, 1);
  assert.equal(app.rows[0][11], 'Otro campo');
  assert.equal(app.events.at(-1), 'release');
});

test('no escribe si no consigue el bloqueo', () => {
  const app = receiver({ failLock: true });
  assert.throws(() => app.send({ aceptoInvitacion: 'NO' }), /Lock timeout/);
  assert.equal(app.rows.length, 0);
});

test('libera el bloqueo aunque Google falle al confirmar las escrituras', () => {
  const app = receiver({ failFlush: true });
  assert.throws(() => app.send({ aceptoInvitacion: 'NO' }), /Flush failed/);
  assert.equal(app.events.at(-1), 'release');
});

test('configura la hoja en el editor y la abre por ID durante las peticiones web', () => {
  const app = receiver({ unconfigured: true, editor: true });
  assert.throws(() => app.send({ aceptoInvitacion: 'NO' }), /configurarHoja/);
  app.context.configurarHoja();
  assert.equal(app.send({ aceptoInvitacion: 'NO' }), 'OK');
  assert.equal(app.rows[1][11], 1 / 6);
});

test('rechaza un ID vacio para no agrupar personas sin identificador', () => {
  const app = receiver();
  assert.throws(() => app.send({ partidaId: '  ' }), /ID de partida/);
  assert.equal(app.rows.length, 0);
});

test('explorar limpia el recorrido, conserva el ID y guarda el estado; nueva partida reinicia el ID', () => {
  const memory = new Map();
  const context = vm.createContext({
    document: { addEventListener() {} },
    setTimeout() {},
    localStorage: {
      setItem: (key, value) => memory.set(key, value),
      getItem: key => memory.get(key) ?? null,
      removeItem: key => memory.delete(key)
    }
  });
  vm.runInContext(fs.readFileSync(path.join(root, 'js/engine.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.join(root, 'js/story.js'), 'utf8'), context);
  vm.runInContext(`
    UI.showPauseBtn = UI.setBg = UI.addChar = AudioMgr.playMusic = () => {};
    Object.assign(GS, {
      partidaId: 'P-EXISTENTE', inicioTimestamp: 1000, nombreJugadora: 'ANA',
      aceptoInvitacion: true, aceptoBebida: true, decisionAuto: 'subir',
      finalAlcanzado: 'CONSECUENCIAS IRREVERSIBLES',
      xpTotal: 25, insigniasDesbloqueadas: ['firme_decision']
    });
    startPhase1();
  `, context);
  const saved = JSON.parse(memory.get('sinroche_save_v2'));
  assert.equal(saved.partidaId, 'P-EXISTENTE');
  assert.equal(saved.inicioTimestamp, 1000);
  assert.equal(saved.xpTotal, 25);
  assert.deepEqual(saved.insigniasDesbloqueadas, ['firme_decision']);
  assert.equal(saved.aceptoInvitacion, null);
  assert.equal(saved.aceptoBebida, null);
  assert.equal(saved.decisionAuto, null);
  assert.equal(saved.finalAlcanzado, '');
  assert.equal(saved.escenaActual, 'fase1_inicio');
  vm.runInContext('resetGameState(); startPhase1();', context);
  const fresh = JSON.parse(memory.get('sinroche_save_v2'));
  assert.notEqual(fresh.partidaId, 'P-EXISTENTE');
  assert.equal(fresh.xpTotal, 0);
  assert.deepEqual(fresh.insigniasDesbloqueadas, []);
});
