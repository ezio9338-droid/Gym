/**
 * Backend de la app Gym — pega este archivo en Extensiones › Apps Script
 * de tu hoja de Google. Puedes reemplazarlo entero cuando haya actualizaciones:
 * la clave NO está en el código.
 *
 * 1. Configuración del proyecto (engranaje) › Propiedades del script › Añadir propiedad
 *      Propiedad: CLAVE    Valor: una contraseña larga que solo sepas tú
 * 2. Implementar › Nueva implementación › Aplicación web
 *      Ejecutar como: Yo
 *      Quién tiene acceso: Cualquier usuario
 * 3. Copia la URL que termina en /exec y pégala en Ajustes de la app.
 */

const HOJAS = {
  Series: ['id', 'fecha', 'hora', 'dia', 'ejercicio', 'serie', 'peso', 'reps', 'nota'],
  Cardio: ['id', 'fecha', 'hora', 'tipo', 'minutos', 'inclinacion', 'velocidad', 'nota'],
};

function doGet() {
  return salida({ ok: true, msg: 'Gym API funcionando' });
}

function doPost(e) {
  let req;
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {
    return salida({ ok: false, error: 'Petición no válida' });
  }
  const clave = PropertiesService.getScriptProperties().getProperty('CLAVE');
  if (!clave) return salida({ ok: false, error: 'Falta la propiedad CLAVE en el Apps Script' });
  if (req.key !== clave) return salida({ ok: false, error: 'Clave incorrecta' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const hechas = aplicar(ss, req.ops || []);
    const res = { ok: true, hechas: hechas };
    if (req.pull) res.data = leer(ss);
    return salida(res);
  } catch (err) {
    return salida({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function aplicar(ss, ops) {
  const nuevas = {}; // hoja -> filas
  const ids = {};    // hoja -> Set de ids ya existentes
  let hechas = 0;

  ops.forEach(function (op) {
    if (op.op === 'add' && HOJAS[op.hoja]) {
      if (!ids[op.hoja]) ids[op.hoja] = idsDe(hoja(ss, op.hoja));
      if (!ids[op.hoja].has(String(op.row.id))) {
        ids[op.hoja].add(String(op.row.id));
        (nuevas[op.hoja] = nuevas[op.hoja] || []).push(
          HOJAS[op.hoja].map(function (c) { return op.row[c] === undefined ? '' : op.row[c]; })
        );
      }
      hechas++;
    }
  });

  Object.keys(nuevas).forEach(function (n) {
    const sh = hoja(ss, n);
    const filas = nuevas[n];
    sh.getRange(sh.getLastRow() + 1, 1, filas.length, filas[0].length).setValues(filas);
  });

  ops.forEach(function (op) {
    if (op.op === 'del' && HOJAS[op.hoja]) {
      const sh = hoja(ss, op.hoja);
      const col = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
      for (let i = col.length - 1; i >= 1; i--) {
        if (String(col[i][0]) === String(op.id)) { sh.deleteRow(i + 1); break; }
      }
      hechas++;
    } else if (op.op === 'config') {
      let sh = ss.getSheetByName('Config');
      if (!sh) sh = ss.insertSheet('Config');
      sh.getRange('A1').setNumberFormat('@').setValue(op.value);
      sh.getRange('A2').setValue('Rutinas de la app (no editar a mano)');
      hechas++;
    }
  });
  return hechas;
}

function leer(ss) {
  const tz = Session.getScriptTimeZone();
  const res = {};
  Object.keys(HOJAS).forEach(function (n) {
    const vals = hoja(ss, n).getDataRange().getValues();
    const cab = vals.shift();
    res[n] = vals.filter(function (r) { return r[0] !== ''; }).map(function (r) {
      const o = {};
      cab.forEach(function (c, i) {
        let v = r[i];
        if (v instanceof Date) v = Utilities.formatDate(v, tz, c === 'hora' ? 'HH:mm' : 'yyyy-MM-dd');
        o[c] = v;
      });
      return o;
    });
  });
  const cfg = ss.getSheetByName('Config');
  res.config = cfg ? String(cfg.getRange('A1').getValue() || '') : '';
  return res;
}

function hoja(ss, n) {
  let sh = ss.getSheetByName(n);
  if (!sh) {
    sh = ss.insertSheet(n);
    sh.getRange(1, 1, 1, HOJAS[n].length).setValues([HOJAS[n]]).setFontWeight('bold');
    sh.setFrozenRows(1);
    // id, fecha y hora como texto para que Sheets no los convierta
    sh.getRange('A:C').setNumberFormat('@');
  }
  return sh;
}

function idsDe(sh) {
  const n = sh.getLastRow();
  if (n < 2) return new Set();
  return new Set(sh.getRange(2, 1, n - 1, 1).getValues().map(function (r) { return String(r[0]); }));
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
