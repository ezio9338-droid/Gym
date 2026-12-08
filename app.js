'use strict';

/* ============ Rutinas por defecto (editables desde la app) ============ */
const e = (nombre, series, reps, descanso, nota = '') => ({ id: uid(), nombre, series, reps, descanso, nota });

function rutinasPorDefecto() {
  return [
    { id: uid(), nombre: 'Leg 1', ejercicios: [
      e('Hack Squat', 4, 8, 90, 'Excéntrica lenta, concéntrica explosiva. Empuja con toda la planta. Baja a 90º y no bloquees la rodilla arriba.'),
      e('Squat Hammer', 4, 8, 90),
      e('Sóleo', 4, 10, 60, 'Pierna a 90º. Aguanta 1 s en máxima extensión abajo y aprieta 0,5 s arriba.'),
      e('Femoral tumbado', 4, 10, 60),
      e('Leg Extension', 4, 10, 60),
      e('Abductor', 4, 10, 60, 'Aguanta 1 s en contracción máxima. Excéntrica controlada.'),
      e('Adductor', 4, 10, 60, 'Aguanta 1 s en contracción máxima. Excéntrica controlada.'),
    ]},
    { id: uid(), nombre: 'Push', ejercicios: [
      e('Press inclinado Hammer', 4, 8, 90, 'Concéntrica potente con control y excéntrica lenta.'),
      e('Press plano Hammer', 4, 8, 90, 'Misma técnica que el inclinado.'),
      e('Pec-deck / cruce de poleas', 4, 8, 75, 'A la altura del pectoral. Termina con brazos extendidos como cerrando las axilas. Excéntrica lenta, codos algo flexionados al final.'),
      e('Press militar máquina', 4, 8, 90, 'Brazos siempre ligeramente por delante de la cara. Baja hasta algo más de 90º.'),
      e('Elevación lateral polea', 3, 10, 0, 'Superserie con la patada de tríceps. Polea por encima de la rodilla, aleja el peso del cuerpo. Excéntrica lenta.'),
      e('Patada tríceps polea', 3, 10, 75, 'Húmero fijo, extensión máxima y vuelta controlada hasta 90º.'),
      e('Elevación frontal polea cuerda', 3, 10, 0, 'Superserie con tríceps en polea alta. Polea abajo del todo, pies a la anchura de hombros, sube hasta la altura de los ojos.'),
      e('Tríceps polea alta cuerda', 3, 10, 75, 'Bloquea el húmero, extiende del todo y vuelve hasta 90º.'),
    ]},
    { id: uid(), nombre: 'Pull', ejercicios: [
      e('Remo unilateral', 4, 8, 90, 'Doble polea: lleva el codo al bolsillo, excéntrica lenta. Se puede alternar con remo Hammer.'),
      e('Jalón al pecho', 4, 8, 90, 'Manos a la anchura de hombros o algo más. Contrae escápulas y extiende del todo con excéntrica lenta. Se puede cambiar por remo en T.'),
      e('Pullover polea cuerda', 4, 10, 75, 'Polea por encima de la cabeza, torso a 45º, brazos casi extendidos. Manos hacia la cadera, axilas apretadas.'),
      e('Espalda baja', 4, 10, 75, 'Sin hiperextender. Banco a la altura de la cadera (un pelín por debajo).'),
      e('Curl barra Z', 4, 8, 75, 'Extiende todo lo que puedas. Bajada lenta, subida con potencia pero con control.'),
      e('Curl bayesian', 4, 10, 75, 'Polea casi a la altura del codo. Húmero bloqueado, cuerpo estable, excéntrica lenta hasta extender del todo.'),
    ]},
    { id: uid(), nombre: 'Leg 2', ejercicios: [
      e('Hack Squat', 4, 8, 90, 'Excéntrica lenta, concéntrica explosiva. Empuja con toda la planta. Baja a 90º y no bloquees la rodilla arriba.'),
      e('Prensa tumbado', 4, 8, 90, 'Cadera bien pegada al asiento, agárrate fuerte. Empuja con potencia y vuelve lento hasta 90º.'),
      e('Gemelo barra (pies en V)', 4, 10, 60, 'Pierna extendida sin bloquear. Aguanta 1 s abajo y aprieta 0,5 s arriba.'),
      e('Gemelo barra (pies de pato)', 4, 10, 60, 'Misma técnica, ahora con los pies hacia fuera.'),
      e('Hip thrust', 4, 10, 60, 'En máquina. Contrae el glúteo arriba, baja despacio y empuja con potencia y control.'),
      e('Femoral tumbado', 4, 10, 60),
      e('Leg Extension', 4, 10, 60),
    ]},
  ];
}

// Rotación: Push → Cardio → Pull → Leg, alternando Leg 1 y Leg 2 en cada vuelta
function cicloPorDefecto() { return ['Push', 'Cardio', 'Pull', 'Leg 1', 'Push', 'Cardio', 'Pull', 'Leg 2']; }
// Punto de partida del ciclo: el 1 de diciembre de 2026 tocaba Cardio (posición 1)
function planPorDefecto() { return { inicio: '2026-12-01', pos: 1 }; }
// Bloque: 8 ciclos de 8 sesiones (de Push a Leg 2). El 1-12-2026 ya iban 17 sesiones
// (ciclos 1 y 2 completos + el primer Push del 3º); ese día toca el primer Cardio/Pull del ciclo 3
function bloquePorDefecto() { return { inicio: '2026-12-01', previas: 17, ciclos: 8, porCiclo: 8, v: 2 }; }
// corrige el bloque de la primera versión (que contaba ciclos de 4 sesiones)
const migrarBloque = (b) => (!b || !b.v ? bloquePorDefecto() : b);

const CARDIO_TIPOS = ['Cinta inclinada', 'Carrera normal', 'Series escalera', 'Escaleras + bici', 'Otro'];

/* ============ Utilidades ============ */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const fechaStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const horaStr = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const num = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; };
const fmt = (n) => String(Math.round(num(n) * 100) / 100).replace('.', ',');
const fechaLarga = (f) => {
  const [y, m, d] = f.split('-').map(Number);
  const s = new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const fechaCorta = (f) => {
  const [y, m, d] = f.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
};
const mmss = (s) => `${Math.floor(s / 60)}:${pad(Math.max(0, Math.floor(s % 60)))}`;
const e1rm = (peso, reps) => peso * (1 + reps / 30);
const norm = (s) => String(s).trim().toLowerCase();

const pad2 = (n) => String(n).padStart(2, '0');
const fechaMono = (f) => {
  const [y, m, d] = f.split('-').map(Number);
  const dia = new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '').toUpperCase();
  return `${pad2(d)}.${pad2(m)} · ${dia}`;
};
const ICON = {
  heart: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M12 20 3.5 11.5a4.6 4.6 0 0 1 6.5-6.5L12 7l2-2a4.6 4.6 0 0 1 6.5 6.5Z"/></svg>',
  arrow: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
  back: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" aria-hidden="true" style="width:18px;height:18px"><path d="M15 5 8 12l7 7"/></svg>',
};

// Pila de placas de máquina: bloques de 5 kg alrededor del peso elegido
function pilaHtml(peso) {
  const p = num(peso);
  const sel = Math.floor(p / 5) * 5;
  const top = Math.max(60, Math.ceil((p + 20) / 5) * 5);
  let h = '';
  for (let v = top; v > top - 60 && v > 0; v -= 5) {
    const cls = v === sel ? 'cur' : v < sel ? 'sel' : '';
    h += `<i class="${cls}">${v}${v === sel && p !== sel ? '+' + fmt(p - sel) : ''}${v === sel ? ' ◀' : ''}</i>`;
  }
  return h;
}

/* ============ Estado ============ */
// Modo prueba: datos aparte, sin sincronizar; los datos reales no se tocan
const PRUEBA = (() => { try { return localStorage.getItem('gym-modo') === 'prueba'; } catch (_) { return false; } })();
const KEY = PRUEBA ? 'gym-prueba' : 'gym-v1';
let S = cargar();
let V = { view: 'hoy' }; // vista actual y parámetros
let draft = null;        // valores de los steppers del ejercicio abierto
let sincronizando = false;
let estadoSync = '';

function cargar() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { s = {}; }
  if (PRUEBA && !s.rutinas) {
    // primera vez en modo prueba: copia rutinas, rotación y bloque reales, sin entrenos ni conexión
    let real = {};
    try { real = JSON.parse(localStorage.getItem('gym-v1')) || {}; } catch (_) { real = {}; }
    s = { rutinas: real.rutinas, ciclo: real.ciclo, plan: real.plan, bloque: real.bloque, cfg: { paso: (real.cfg || {}).paso || 2.5, pantalla: true } };
  }
  if (PRUEBA) {
    // en prueba también se ven tus entrenos reales (para que las sugerencias de peso funcionen);
    // lo que registres en prueba se queda aparte y no toca los reales
    let real = {};
    try { real = JSON.parse(localStorage.getItem('gym-v1')) || {}; } catch (_) { real = {}; }
    const ids = new Set((s.series || []).map((r) => r.id));
    s.series = (real.series || []).filter((r) => !ids.has(r.id)).concat(s.series || []);
    const idsC = new Set((s.cardio || []).map((r) => r.id));
    s.cardio = (real.cardio || []).filter((r) => !idsC.has(r.id)).concat(s.cardio || []);
  }
  return {
    rutinas: migrarNombres(s.rutinas || rutinasPorDefecto()),
    rutinasAt: s.rutinasAt || 0,
    ciclo: s.ciclo || cicloPorDefecto(),
    plan: s.plan || planPorDefecto(),
    bloque: migrarBloque(s.bloque),
    series: s.series || [],
    cardio: s.cardio || [],
    cola: s.cola || [],
    cfg: Object.assign({ url: '', clave: '', paso: 2.5, pantalla: true, silencio: false }, s.cfg || {}),
    sesion: s.sesion || { fecha: '', diaId: '' },
    timer: s.timer || null,
  };
}
function migrarNombres(rutinas) {
  rutinas.forEach((r) => { if (r.nombre === 'Pierna 1') r.nombre = 'Leg 1'; if (r.nombre === 'Pierna 2') r.nombre = 'Leg 2'; });
  return rutinas;
}
function guardar() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { toast('No se pudo guardar en el móvil'); }
}

/* ============ Datos derivados ============ */
const hoy = () => fechaStr();
const seriesDe = (nombre, fecha) => S.series
  .filter((r) => norm(r.ejercicio) === norm(nombre) && (!fecha || r.fecha === fecha))
  .sort((a, b) => num(a.serie) - num(b.serie));

function ultimaSesion(nombre) {
  const h = hoy();
  const previas = S.series.filter((r) => norm(r.ejercicio) === norm(nombre) && r.fecha < h);
  if (!previas.length) return null;
  const f = previas.reduce((m, r) => (r.fecha > m ? r.fecha : m), '');
  return { fecha: f, series: seriesDe(nombre, f) };
}

function resumenSeries(series) {
  if (!series.length) return '';
  const pesos = new Set(series.map((r) => num(r.peso)));
  const reps = new Set(series.map((r) => num(r.reps)));
  if (pesos.size === 1 && reps.size === 1) return `${series.length}×${num(series[0].reps)} · ${fmt(series[0].peso)} kg`;
  return series.map((r) => `${fmt(r.peso)}×${num(r.reps)}`).join(' · ');
}

// Sugerencia serie a serie. Cada serie se hace con el máximo peso que permite llegar
// justo a las repeticiones objetivo (lo normal es que el peso baje de una serie a otra).
// Se compara con la MISMA serie de la última sesión:
//   hiciste más repes que el objetivo → sube; menos → baja; justo → repite.
function sugerenciaSerie(ex, n) {
  const u = ultimaSesion(ex.nombre);
  const ref = u && (u.series.find((r) => num(r.serie) === n) || u.series[n - 1]);
  if (!ref) return null;
  const p = num(ref.peso);
  const r = num(ref.reps);
  const paso = num(S.cfg.paso);
  if (r > ex.reps) return { peso: p + paso, ref, accion: 'sube' };
  if (r < ex.reps) return { peso: Math.max(0, p - paso), ref, accion: 'baja' };
  return { peso: p, ref, accion: 'repite' };
}

/* ---- Rotación ----
   El ciclo es una lista fija (Push, Cardio, Pull, Leg 1, Push, Cardio, Pull, Leg 2…).
   Cada día entrenado "tacha" la próxima aparición de esa sesión en el ciclo, aunque no
   fuera la que tocaba. Lo que se salta queda pendiente y pasa al día siguiente:
   si tocaba Cardio y haces Pull, mañana toca Cardio y después sigue Leg 1. */
const esCardio = (n) => norm(n) === 'cardio';
const idDeNombre = (n) => (esCardio(n) ? 'cardio' : (S.rutinas.find((r) => norm(r.nombre) === norm(n)) || {}).id);
const nombreDeId = (id) => (id === 'cardio' ? 'Cardio' : (S.rutinas.find((r) => r.id === id) || {}).nombre || '');

// Sesión hecha cada día (las pesas mandan sobre el cardio extra del mismo día)
function sesionesHechas(desde, hasta) {
  const m = {};
  S.cardio.forEach((c) => { if (c.fecha >= desde && c.fecha < hasta && !m[c.fecha]) m[c.fecha] = 'Cardio'; });
  S.series.forEach((r) => { if (r.fecha >= desde && r.fecha < hasta && (!m[r.fecha] || m[r.fecha] === 'Cardio')) m[r.fecha] = r.dia; });
  return Object.keys(m).sort().map((f) => m[f]);
}

// Próximas sesiones pendientes, teniendo en cuenta lo hecho antes de la fecha `hasta`
function proximas(n, hasta = hoy()) {
  const C = S.ciclo;
  if (!C.length) return [];
  const L = C.length;
  const usados = new Set();
  let p = num(S.plan.pos) % L;
  sesionesHechas(S.plan.inicio, hasta).forEach((nombre) => {
    for (let i = p; i < p + L; i++) {
      if (!usados.has(i) && norm(C[i % L]) === norm(nombre)) { usados.add(i); break; }
    }
    while (usados.has(p)) p++;
  });
  const out = [];
  for (let i = p; out.length < n && i < p + L * 3; i++) if (!usados.has(i)) out.push(C[i % L]);
  return out;
}

// Qué se ha hecho hoy (si se ha registrado algo)
function sesionDeHoy() {
  const h = hoy();
  const r = S.series.find((x) => x.fecha === h);
  if (r) return r.dia;
  if (S.cardio.some((c) => c.fecha === h)) return 'Cardio';
  return '';
}

function diaActual() {
  if (S.sesion.fecha === hoy()) {
    const d = S.rutinas.find((r) => r.id === S.sesion.diaId);
    if (d || S.sesion.diaId === 'cardio') return S.sesion.diaId;
  }
  const hecho = sesionDeHoy();
  if (hecho && idDeNombre(hecho)) return idDeNombre(hecho);
  return diaSugerido();
}

function diaSugerido() {
  const n = proximas(1)[0];
  return (n && idDeNombre(n)) || (S.rutinas[0] ? S.rutinas[0].id : 'cardio');
}

// Progreso del bloque de 8 ciclos: cada día entrenado cuenta como una sesión
const manana = () => fechaStr(new Date(Date.now() + 864e5));
function progresoBloque() {
  const B = S.bloque;
  const total = B.ciclos * B.porCiclo;
  const antesHoy = num(B.previas) + sesionesHechas(B.inicio, hoy()).length;
  const conHoy = num(B.previas) + sesionesHechas(B.inicio, manana()).length;
  return {
    total, ciclos: B.ciclos, antesHoy, hechas: conHoy,
    ciclo: Math.min(B.ciclos, Math.floor(antesHoy / B.porCiclo) + 1),
    restantes: Math.max(0, total - conHoy),
    terminado: conHoy >= total,
  };
}

function avisoBloque() {
  const b = progresoBloque();
  if (b.terminado) return `<div class="aviso"><b>Bloque terminado</b><span>Has completado los ${b.ciclos} ciclos. Toca cambiar de rutina: ajusta ejercicios, series y descansos en Rutinas y pulsa «Empezar nuevo bloque».</span></div>`;
  if (b.ciclo >= b.ciclos) return `<div class="aviso"><b>Último ciclo (${b.ciclo} de ${b.ciclos})</b><span>Quedan ${b.restantes} sesiones. Ve preparando la nueva rutina.</span></div>`;
  if (b.ciclo === b.ciclos - 1) return `<div class="aviso suave"><b>Ciclo ${b.ciclo} de ${b.ciclos}</b><span>El bloque termina en ${b.restantes} sesiones.</span></div>`;
  return '';
}

/* ============ Sincronización con Google Sheets ============ */
function encolar(op) { S.cola.push(op); guardar(); sincronizar(false); }

function encolarConfig() {
  S.rutinasAt = Date.now();
  S.cola = S.cola.filter((o) => o.op !== 'config');
  encolar({ op: 'config', value: JSON.stringify({ at: S.rutinasAt, rutinas: S.rutinas, ciclo: S.ciclo, plan: S.plan, bloque: S.bloque }) });
}

async function api(body) {
  const r = await fetch(S.cfg.url, { method: 'POST', body: JSON.stringify(Object.assign({ key: S.cfg.clave }, body)) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Error del servidor');
  return j;
}

async function sincronizar(pull = true) {
  if (PRUEBA) { estadoSync = 'Modo prueba: no se guarda en la hoja'; pintarSync(); return; }
  if (!S.cfg.url || !S.cfg.clave) { estadoSync = 'Sin conectar a la hoja (ver Ajustes)'; pintarSync(); return; }
  if (sincronizando) return;
  if (!pull && !S.cola.length) return;
  sincronizando = true;
  const enviadas = S.cola.slice();
  estadoSync = 'Sincronizando…'; pintarSync();
  try {
    const j = await api({ ops: enviadas, pull });
    S.cola = S.cola.slice(enviadas.length);
    if (pull && j.data) {
      S.series = (j.data.Series || []).map(limpiarFila);
      S.cardio = (j.data.Cardio || []).map(limpiarFila);
      // lo que se añadió mientras tanto sigue pendiente: aplícalo encima
      S.cola.forEach(aplicarLocal);
      if (j.data.config) {
        try {
          const c = JSON.parse(j.data.config);
          if (c.at > S.rutinasAt && Array.isArray(c.rutinas)) {
            S.rutinas = migrarNombres(c.rutinas); S.rutinasAt = c.at;
            if (Array.isArray(c.ciclo)) S.ciclo = c.ciclo;
            if (c.plan) S.plan = c.plan;
            if (c.bloque) S.bloque = migrarBloque(c.bloque);
          }
        } catch (_) { /* config dañada: se ignora */ }
      } else if (!S.cola.some((o) => o.op === 'config')) {
        encolarConfig(); // primera vez: sube las rutinas
      }
    }
    guardar();
    estadoSync = S.cola.length ? `${S.cola.length} cambios pendientes` : `Sincronizado ${horaStr()}`;
    // no repintar mientras editas una rutina o los ajustes (perderías el foco)
    if (pull && !['rutEdit', 'ajustes'].includes(V.view)) { leerDraft(); render(); }
    if (S.cola.length) setTimeout(() => sincronizar(false), 300);
  } catch (err) {
    estadoSync = `Sin conexión con la hoja: ${err.message}`;
  }
  sincronizando = false;
  pintarSync();
}

function limpiarFila(r) {
  const o = Object.assign({}, r);
  o.id = String(o.id);
  o.fecha = String(o.fecha).slice(0, 10);
  return o;
}

function aplicarLocal(op) {
  const lista = op.hoja === 'Cardio' ? S.cardio : S.series;
  if (op.op === 'add' && !lista.some((r) => r.id === op.row.id)) lista.push(op.row);
  if (op.op === 'del') {
    const i = lista.findIndex((r) => r.id === op.id);
    if (i >= 0) lista.splice(i, 1);
  }
}

function pintarSync() {
  const el = document.querySelector('.sync');
  if (el) { el.textContent = estadoSync; el.classList.toggle('err', /Sin /.test(estadoSync)); }
}

/* ============ Temporizador de descanso ============ */
let audioCtx = null;
let tick = null;

function desbloquearAudio() {
  try {
    // 'ambient': el pitido se mezcla con tu música sin pararla (pero respeta el modo silencio).
    // 'playback': suena aunque el móvil esté en silencio, pero pausa la música de otras apps.
    if (navigator.audioSession) navigator.audioSession.type = S.cfg.silencio ? 'playback' : 'ambient';
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch (_) { /* sin audio */ }
}

function pitido(tiempos = [0, 0.25, 0.5], frec = 880) {
  if (!audioCtx) return;
  tiempos.forEach((t) => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.frequency.value = frec;
    g.gain.setValueAtTime(0.25, audioCtx.currentTime + t);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + t + 0.18);
    o.connect(g).connect(audioCtx.destination);
    o.start(audioCtx.currentTime + t);
    o.stop(audioCtx.currentTime + t + 0.2);
  });
}

let finT = null;
function iniciarDescanso(seg, siguiente) {
  clearTimeout(finT);
  if (!seg) { S.timer = null; guardar(); pintarTimer(); return; }
  S.timer = { fin: Date.now() + seg * 1000, total: seg, siguiente: siguiente || '', avisado: false, bip: 4 };
  guardar();
  pintarTimer();
  programarFin();
}
function programarFin() {
  clearTimeout(finT);
  if (S.timer && !S.timer.avisado) finT = setTimeout(avisarFin, Math.max(0, S.timer.fin - Date.now()));
}

// Fin del descanso: pitido, vibración y, si la app está en segundo plano, notificación
function avisarFin() {
  if (!S.timer || S.timer.avisado) return;
  S.timer.avisado = true; guardar();
  pitido();
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
    navigator.serviceWorker.ready.then((r) => r.showNotification('Descanso terminado', {
      body: S.timer && S.timer.siguiente ? `Siguiente: ${S.timer.siguiente}` : '¡A por la siguiente serie!',
      tag: 'descanso', renotify: true, vibrate: [300, 150, 300], icon: 'icons/icon-192.png',
    })).catch(() => {});
  }
}

// Pantalla encendida mientras entrenas (así el temporizador siempre suena)
let wakeLock = null;
let soltarT = null;
async function mantenerPantalla() {
  if (!S.cfg.pantalla || !('wakeLock' in navigator) || document.hidden) return;
  try {
    if (!wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch (_) { /* no disponible */ }
  clearTimeout(soltarT);
  soltarT = setTimeout(soltarPantalla, 20 * 60 * 1000); // se apaga tras 20 min sin registrar nada
}
function soltarPantalla() { clearTimeout(soltarT); soltarT = null; if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; } }

function pintarTimer() {
  const bar = $('#restbar');
  clearInterval(tick);
  if (!S.timer) { bar.hidden = true; return; }
  bar.hidden = false;
  const paso = () => {
    if (!S.timer) { bar.hidden = true; clearInterval(tick); return; }
    const resta = (S.timer.fin - Date.now()) / 1000;
    if (resta > 0 && resta <= 3 && S.timer.bip > Math.ceil(resta)) {
      S.timer.bip = Math.ceil(resta);
      pitido([0], 660); // cuenta atrás 3-2-1
    }
    if (resta <= 0) {
      avisarFin();
      bar.className = 'fin';
      bar.innerHTML = `<div class="in"><span class="time">0:00</span><span class="lbl">¡A por la siguiente!${S.timer.siguiente ? ' · ' + esc(S.timer.siguiente) : ''}</span><button data-act="timerStop">OK</button></div>`;
      if (resta < -20) { S.timer = null; guardar(); bar.hidden = true; clearInterval(tick); }
      return;
    }
    bar.className = '';
    const p = 100 * (1 - resta / S.timer.total);
    bar.innerHTML = `<div class="in"><span class="time">${mmss(Math.ceil(resta))}</span><span class="lbl">Descanso</span>
      <button data-act="timerAdd" data-s="-15" aria-label="Quitar 15 segundos">−15</button>
      <button data-act="timerAdd" data-s="15" aria-label="Añadir 15 segundos">+15</button>
      <button data-act="timerStop">Saltar</button><span class="prog" style="width:${p}%"></span></div>`;
  };
  paso();
  tick = setInterval(paso, 250);
}

/* ============ Render ============ */
function render() {
  document.querySelectorAll('#nav button').forEach((b) => {
    const v = b.dataset.v;
    b.classList.toggle('on', V.view === v || (v === 'hoy' && (V.view === 'ej' || V.view === 'cardio')) || (v === 'rut' && V.view === 'rutEdit'));
  });
  const vistas = { hoy: vHoy, ej: vEjercicio, cardio: vCardio, hist: vHistorial, rut: vRutinas, rutEdit: vRutinaEdit, ajustes: vAjustes };
  $('#app').innerHTML = (PRUEBA ? `<div class="aviso"><b>Modo prueba</b><span>Nada de lo que hagas cuenta: ni se sube a la hoja ni afecta a la rotación real.</span><button class="btn dark sm" data-act="modoPrueba">Salir del modo prueba</button></div>` : '')
    + (vistas[V.view] || vHoy)();
  pintarSync();
  if (V.view === 'hist') pintarGrafica();
}

function vHoy() {
  const h = hoy();
  const diaId = diaActual();
  // chips en el orden del ciclo (y luego cualquier otra rutina)
  const ids = [];
  S.ciclo.forEach((n) => { const id = idDeNombre(n); if (id && !ids.includes(id)) ids.push(id); });
  S.rutinas.forEach((r) => { if (!ids.includes(r.id)) ids.push(r.id); });
  if (!ids.includes('cardio')) ids.push('cardio');
  const chips = ids.map((id) => `<button class="chip ${id === diaId ? 'on' : ''}" data-act="dia" data-id="${id}">${esc(nombreDeId(id))}</button>`).join('');

  // plan: qué tocaba hoy y qué viene después
  const pend = proximas(6);
  const pb = progresoBloque();
  const elegido = nombreDeId(diaId);
  const toca = pend[0] || '';
  const resto = pend.slice();
  const k = resto.findIndex((n) => norm(n) === norm(elegido));
  if (k >= 0) resto.splice(k, 1);
  const planHtml = toca ? `
      <div class="tags"><span class="on">Hoy ${esc(elegido)}</span>${resto.slice(0, 2).map((n, i) => `<span>${i === 0 ? 'Mañana ' : ''}${esc(n)}</span>`).join('')}</div>
      ${norm(toca) !== norm(elegido) ? `<span class="small muted">Tocaba ${esc(toca)}${k >= 0 ? ': pasa al siguiente día' : ''}</span>` : ''}` : '';

  const cardioHoy = S.cardio.filter((c) => c.fecha === h);
  const bloqueCardio = `
    <button class="ex" data-act="go" data-v="cardio">
      <span class="n">${ICON.heart}</span>
      <span class="grow"><span class="t">Cardio</span><br><span class="s">${cardioHoy.length ? cardioHoy.map((c) => `${esc(c.tipo)} · ${num(c.minutos)} min`).join(' · ') : 'Cinta inclinada · 45 min'}</span></span>
      <span class="cnt">${cardioHoy.length ? 'HECHO' : '+'}</span>
    </button>`;

  let cuerpo = '';
  const dia = S.rutinas.find((r) => r.id === diaId);
  if (dia) {
    const hechos = dia.ejercicios.map((ex) => seriesDe(ex.nombre, h).length);
    const actual = dia.ejercicios.findIndex((ex, i) => hechos[i] < ex.series);
    const nHechos = hechos.filter((n, i) => n >= dia.ejercicios[i].series).length;
    cuerpo = `
      <div class="col" style="gap:8px">
        <div class="bars">${dia.ejercicios.map((ex, i) => `<i class="${hechos[i] >= ex.series ? 'on' : ''}"></i>`).join('')}</div>
        <span class="label">${actual === -1 ? 'Rutina completada' : `${pad2(nHechos)}/${pad2(dia.ejercicios.length)} ejercicios hechos`}</span>
      </div>
      <div class="col">
        ${dia.ejercicios.map((ex, i) => {
          const u = ultimaSesion(ex.nombre);
          const est = hechos[i] >= ex.series ? 'done' : i === actual ? 'cur' : '';
          return `<button class="ex ${est}" data-act="ej" data-dia="${dia.id}" data-ej="${ex.id}">
            <span class="n">${hechos[i] >= ex.series ? ICON.check : pad2(i + 1)}</span>
            <span class="grow"><span class="t">${esc(ex.nombre)}</span>${ex.descanso === 0 ? '<span class="tag">SS</span>' : ''}<br>
              <span class="s">${ex.series}×${ex.reps}${ex.descanso ? ` · ${ex.descanso} S` : ''}${u ? ` · ÚLT ${fmt(Math.max(...u.series.map((r) => num(r.peso))))} KG` : ''}</span></span>
            <span class="cnt">${i === actual && !hechos[i] ? ICON.arrow : `${hechos[i]}/${ex.series}`}</span>
          </button>`;
        }).join('')}
      </div>
      <span class="label" style="margin-top:4px">Cardio</span>
      ${bloqueCardio}`;
  } else {
    cuerpo = bloqueCardio;
  }

  return `
    <header class="col" style="gap:8px">
      <div class="between mono small"><span>${fechaMono(h)}</span><span>C${pb.ciclo}/${pb.ciclos} · ${Math.min(pb.antesHoy + 1, pb.total)}/${pb.total}</span></div>
      <h1>${dia ? esc(dia.nombre) : 'Cardio'}</h1>
      ${planHtml}
    </header>
    ${avisoBloque()}
    <div class="chips">${chips}</div>
    ${cuerpo}
    <span class="sync"></span>`;
}

function vEjercicio() {
  const dia = S.rutinas.find((r) => r.id === V.dia);
  const ex = dia && dia.ejercicios.find((x) => x.id === V.ej);
  if (!ex) { V = { view: 'hoy' }; return vHoy(); }
  const h = hoy();
  const hechas = seriesDe(ex.nombre, h);
  const u = ultimaSesion(ex.nombre);
  const nSig = hechas.reduce((m, r) => Math.max(m, num(r.serie)), 0) + 1;
  const sug = sugerenciaSerie(ex, nSig);

  if (!draft || draft.ej !== ex.id) {
    // peso: el sugerido para esta serie; si no hay referencia, el de la serie anterior de hoy
    const prev = hechas[hechas.length - 1];
    draft = { ej: ex.id, peso: sug ? sug.peso : prev ? num(prev.peso) : 0, reps: ex.reps };
  }

  const idx = dia.ejercicios.indexOf(ex);
  const siguientes = dia.ejercicios.slice(idx + 1, idx + 3);
  const completo = hechas.length >= ex.series;

  const total = Math.max(ex.series, hechas.length + 1);
  const chipsSeries = Array.from({ length: total }, (_, i) => {
    const r = hechas[i];
    if (r) return `<span class="ok">S${num(r.serie)} ${fmt(r.peso)}×${num(r.reps)}</span>`;
    return `<span class="${i === hechas.length ? '' : 'fut'}">S${nSig + i - hechas.length}${i === hechas.length ? ' AHORA' : ''}</span>`;
  }).join('');
  const ultima = hechas[hechas.length - 1];
  const sig = dia.ejercicios[idx + 1];

  return `
    <div class="between">
      <button class="back" data-act="go" data-v="hoy">${ICON.back}${esc(dia.nombre)}</button>
      <span class="mono small">${pad2(idx + 1)}/${pad2(dia.ejercicios.length)} · SERIE ${nSig}/${ex.series}</span>
    </div>
    <div class="col" style="gap:6px">
      <h1 class="h-ej">${esc(ex.nombre)}</h1>
      <span class="mono small muted">${u ? `ÚLT ${fechaMono(u.fecha)}: ${resumenSeries(u.series).toUpperCase()}` : 'PRIMERA VEZ: APUNTA TU PESO DE REFERENCIA'}</span>
      ${sug ? `<span class="hint">S${nSig} ÚLT: ${fmt(sug.ref.peso)}×${num(sug.ref.reps)} → ${sug.accion === 'sube' ? `SUBE A ${fmt(sug.peso)} KG` : sug.accion === 'baja' ? `BAJA A ${fmt(sug.peso)} KG` : `REPITE ${fmt(sug.peso)} KG`}</span>` : ''}
    </div>
    ${ex.nota ? `<details class="tec"><summary>Técnica</summary><p>${esc(ex.nota)}</p></details>` : ''}
    <div class="hierro">
      <div class="stack" id="pila" role="img" aria-label="Pila de pesos: ${fmt(draft.peso)} kg">${pilaHtml(draft.peso)}</div>
      <div class="col grow" style="gap:10px">
        <div class="panel">
          <label class="label" for="inPeso">Kg</label>
          <input id="inPeso" type="number" inputmode="decimal" step="any" value="${draft.peso}">
          <div class="pm">
            <button data-act="step" data-f="peso" data-d="-1" aria-label="Restar ${fmt(S.cfg.paso)} kg">−</button>
            <button class="mas" data-act="step" data-f="peso" data-d="1" aria-label="Sumar ${fmt(S.cfg.paso)} kg">+</button>
          </div>
        </div>
        <div class="panel">
          <label class="label" for="inReps">Repes</label>
          <input id="inReps" type="number" inputmode="numeric" value="${draft.reps}">
          <div class="pm">
            <button data-act="step" data-f="reps" data-d="-1" aria-label="Restar una repetición">−</button>
            <button class="mas" data-act="step" data-f="reps" data-d="1" aria-label="Sumar una repetición">+</button>
          </div>
        </div>
      </div>
    </div>
    <div class="sets">${chipsSeries}</div>
    <span class="mono small muted" style="text-align:center">${ex.descanso ? `DESPUÉS: DESCANSO ${ex.descanso} S` : sig ? `SUPERSERIE → ${esc(sig.nombre).toUpperCase()}` : ''}</span>
    <button class="btn big ${completo ? 'ghost' : ''}" data-act="guardarSerie">${completo ? `SERIE EXTRA ${nSig}` : `SERIE ${nSig} HECHA`} ${ICON.check}</button>
    ${completo && siguientes[0] ? `<button class="btn dark" data-act="ej" data-dia="${dia.id}" data-ej="${siguientes[0].id}">${esc(siguientes[0].nombre)} ${ICON.arrow}</button>` : ''}
    ${ultima ? `<button class="link" data-act="delSerie" data-id="${ultima.id}">Borrar la última serie (S${num(ultima.serie)} · ${fmt(ultima.peso)} kg × ${num(ultima.reps)})</button>` : ''}
    ${siguientes.length ? `<div class="col" style="gap:6px"><span class="label">A continuación</span>
      ${siguientes.map((x) => `<button class="ex" data-act="ej" data-dia="${dia.id}" data-ej="${x.id}"><span class="grow"><span class="t">${esc(x.nombre)}</span></span><span class="cnt">${x.series}×${x.reps}</span></button>`).join('')}</div>` : ''}
    <span class="sync"></span>`;
}

function vCardio() {
  const h = hoy();
  const hoyC = S.cardio.filter((c) => c.fecha === h);
  const ultimo = S.cardio.slice().sort((a, b) => (a.fecha + a.hora < b.fecha + b.hora ? 1 : -1))[0];
  if (!draft || draft.ej !== 'cardio') {
    draft = {
      ej: 'cardio',
      tipo: ultimo ? ultimo.tipo : 'Cinta inclinada',
      minutos: ultimo ? num(ultimo.minutos) : 45,
      inclinacion: ultimo && ultimo.inclinacion !== '' ? num(ultimo.inclinacion) : 12,
      velocidad: ultimo && ultimo.velocidad !== '' ? num(ultimo.velocidad) : 5,
      nota: '',
    };
  }
  const cinta = /cinta|carrera/i.test(draft.tipo);
  return `
    <button class="back" data-act="go" data-v="hoy">${ICON.back}Hoy</button>
    <h1>Cardio</h1>
    <div class="chips">${CARDIO_TIPOS.map((t) => `<button class="chip ${t === draft.tipo ? 'on' : ''}" data-act="cardioTipo" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <div class="card">
      <div class="steppers">
        <div class="stepper"><span class="label">Minutos</span><div class="ctl">
          <button class="round" data-act="step" data-f="minutos" data-d="-5" aria-label="Restar 5 minutos">−</button>
          <input id="inMinutos" type="number" inputmode="numeric" value="${draft.minutos}" aria-label="Minutos">
          <button class="round" data-act="step" data-f="minutos" data-d="5" aria-label="Sumar 5 minutos">+</button></div></div>
      </div>
      ${cinta ? `<div class="steppers">
        <div class="stepper"><span class="label">Inclinación</span><div class="ctl">
          <button class="round" data-act="step" data-f="inclinacion" data-d="-0.5" aria-label="Bajar inclinación">−</button>
          <input id="inInclinacion" type="number" inputmode="decimal" step="any" value="${draft.inclinacion}" aria-label="Inclinación">
          <button class="round" data-act="step" data-f="inclinacion" data-d="0.5" aria-label="Subir inclinación">+</button></div></div>
        <div class="stepper"><span class="label">Velocidad</span><div class="ctl">
          <button class="round" data-act="step" data-f="velocidad" data-d="-0.1" aria-label="Bajar velocidad">−</button>
          <input id="inVelocidad" type="number" inputmode="decimal" step="any" value="${draft.velocidad}" aria-label="Velocidad">
          <button class="round" data-act="step" data-f="velocidad" data-d="0.1" aria-label="Subir velocidad">+</button></div></div>
      </div>` : ''}
      <label class="field"><span>Nota (opcional)</span><input id="inNota" class="input" value="${esc(draft.nota)}" placeholder="Zona FC, sensaciones…"></label>
      <button class="btn" data-act="guardarCardio">Guardar cardio</button>
    </div>
    ${hoyC.length ? `<div class="col"><span class="label">Hoy</span>${hoyC.map((c) => `
      <div class="set"><span>${esc(c.tipo)}</span><span>${num(c.minutos)} min${c.inclinacion !== '' && c.inclinacion != null ? ` · ${fmt(c.inclinacion)}%` : ''}${c.velocidad !== '' && c.velocidad != null ? ` · ${fmt(c.velocidad)} km/h` : ''}</span>
      <button class="x" data-act="delCardio" data-id="${c.id}" aria-label="Borrar cardio">×</button></div>`).join('')}</div>` : ''}
    <span class="sync"></span>`;
}

/* ============ Historial y estadísticas ============ */
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const volumen = (rs) => rs.reduce((a, r) => a + num(r.peso) * num(r.reps), 0);
const pct = (a, b) => (a > 0 ? ((b - a) / a) * 100 : null);
const fmtPct = (v) => (v == null ? '—' : `${v > 0 ? '+' : ''}${(Math.round(v * 10) / 10).toString().replace('.', ',')}%`);
const deltaHtml = (v, sufijo = '') => (v == null ? '' : `<span class="delta ${v > 0.05 ? 'up' : v < -0.05 ? 'down' : ''}">${fmtPct(v)}${sufijo}</span>`);
const fmtKg = (n) => Math.round(n).toLocaleString('es-ES');
const mesDe = (ym, d) => { const [y, m] = ym.split('-').map(Number); const x = new Date(y, m - 1 + d, 1); return `${x.getFullYear()}-${pad2(x.getMonth() + 1)}`; };
const abrevDia = (n) => {
  const t = String(n).trim();
  const m = t.match(/^(\D)\D*\s*(\d+)$/);
  if (m) return (m[1] + m[2]).toUpperCase();          // Leg 1 → L1
  if (/^pull/i.test(t)) return 'PL';
  if (/^push/i.test(t)) return 'PU';
  return t.slice(0, 2).toUpperCase();
};

// Mejor serie (1RM estimado) de cada día para un ejercicio
function mejoresPorFecha(nombre) {
  const m = {};
  S.series.filter((r) => norm(r.ejercicio) === norm(nombre)).forEach((r) => {
    const e = e1rm(num(r.peso), num(r.reps));
    if (!m[r.fecha] || e > m[r.fecha].e1) m[r.fecha] = { e1: e, peso: num(r.peso), reps: num(r.reps) };
  });
  return Object.keys(m).sort().map((f) => ({ f, ...m[f] }));
}

// Récords: días en los que un ejercicio superó su mejor marca anterior
function recordsEn(prefijoFecha) {
  const out = [];
  const nombres = [...new Map(S.series.map((r) => [norm(r.ejercicio), r.ejercicio])).values()];
  nombres.forEach((n) => {
    let mejor = 0;
    mejoresPorFecha(n).forEach((d, i) => {
      if (i > 0 && d.e1 > mejor + 0.01 && d.f.startsWith(prefijoFecha)) out.push({ nombre: n, ...d });
      mejor = Math.max(mejor, d.e1);
    });
  });
  return out;
}

// hastaDia: para comparar el mes en curso con el mismo periodo del mes anterior
function resumenMes(ym, hastaDia = 31) {
  const dentro = (f) => f.startsWith(ym) && num(f.slice(8, 10)) <= hastaDia;
  const ss = S.series.filter((r) => dentro(r.fecha));
  const cc = S.cardio.filter((r) => dentro(r.fecha));
  return {
    dias: new Set([...ss, ...cc].map((r) => r.fecha)).size,
    vol: volumen(ss),
    series: ss.length,
    cardio: cc.reduce((a, c) => a + num(c.minutos), 0),
  };
}

function vHistorial() {
  const h = hoy();
  if (!V.mes) V.mes = h.slice(0, 7);
  const ym = V.mes;
  const [Y, M] = ym.split('-').map(Number);

  // --- resumen del mes frente al anterior
  const r = resumenMes(ym);
  const enCurso = ym === h.slice(0, 7);
  const rAnt = resumenMes(mesDe(ym, -1), enCurso ? num(h.slice(8, 10)) : 31);
  const mAnt = MESES[(M + 10) % 12].slice(0, 3).toLowerCase();
  const vsTxt = `<span class="mono small muted">vs ${mAnt}${enCurso ? ` 1–${num(h.slice(8, 10))}` : ''}</span>`;
  const recs = recordsEn(ym);
  // media de días por semana en las últimas 4 semanas
  const hace28 = fechaStr(new Date(Date.now() - 27 * 864e5));
  const dias28 = new Set([...S.series, ...S.cardio].filter((x) => x.fecha >= hace28 && x.fecha <= h).map((x) => x.fecha)).size;

  // --- calendario
  const porFecha = {};
  S.series.forEach((x) => { const o = porFecha[x.fecha] || (porFecha[x.fecha] = { dias: new Set(), cardio: false }); o.dias.add(x.dia); });
  S.cardio.forEach((x) => { const o = porFecha[x.fecha] || (porFecha[x.fecha] = { dias: new Set(), cardio: false }); o.cardio = true; });
  const primero = new Date(Y, M - 1, 1);
  const huecos = (primero.getDay() + 6) % 7;
  const nDias = new Date(Y, M, 0).getDate();
  let celdas = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => `<b>${d}</b>`).join('') + '<i></i>'.repeat(huecos);
  for (let d = 1; d <= nDias; d++) {
    const f = `${ym}-${pad2(d)}`;
    const o = porFecha[f];
    const pesas = o && o.dias.size;
    const cls = [pesas ? 'p' : o && o.cardio ? 'c' : '', pesas && o.cardio ? 'pc' : '', f === h ? 'today' : '', f === V.diaSel ? 'sel' : '', f > h ? 'fut' : ''].join(' ');
    const et = pesas ? [...o.dias].map(abrevDia).join('+') : o && o.cardio ? 'CA' : '';
    celdas += `<button class="${cls}" data-act="calDia" data-f="${f}" aria-label="${d} de ${MESES[M - 1]}${et ? ': ' + et : ''}"><span>${d}</span>${et ? `<em>${et}</em>` : ''}</button>`;
  }

  // --- día seleccionado
  const sel = V.diaSel && V.diaSel.startsWith(ym) ? V.diaSel : '';
  const detalle = sel ? sesionHtml(sel, true) : '';

  // --- progreso por ejercicio: desde el primer registro y frente a la sesión anterior
  const nombres = [...new Map(S.series.map((x) => [norm(x.ejercicio), x.ejercicio])).values()];
  const progreso = nombres.map((n) => {
    const d = mejoresPorFecha(n);
    const ult = d[d.length - 1];
    return { n, ult, total: d.length > 1 ? pct(d[0].e1, ult.e1) : null, ant: d.length > 1 ? pct(d[d.length - 2].e1, ult.e1) : null, sesiones: d.length };
  }).sort((a, b) => (b.total ?? -999) - (a.total ?? -999));
  const conMejora = progreso.filter((p) => p.total != null);
  const media = conMejora.length ? conMejora.reduce((a, p) => a + p.total, 0) / conMejora.length : null;

  // --- volumen por rutina: última sesión frente a la anterior del mismo día
  const rutinasVol = S.rutinas.map((rt) => {
    const fechas = [...new Set(S.series.filter((x) => norm(x.dia) === norm(rt.nombre)).map((x) => x.fecha))].sort();
    if (!fechas.length) return null;
    const v = (f) => volumen(S.series.filter((x) => x.fecha === f && norm(x.dia) === norm(rt.nombre)));
    const u = fechas[fechas.length - 1];
    return { nombre: rt.nombre, fecha: u, vol: v(u), d: fechas.length > 1 ? pct(v(fechas[fechas.length - 2]), v(u)) : null };
  }).filter(Boolean);

  if (!V.graf || !nombres.some((n) => norm(n) === norm(V.graf))) {
    const dias = (n) => new Set(seriesDe(n).map((x) => x.fecha)).size;
    V.graf = nombres.slice().sort((a, b) => dias(b) - dias(a))[0] || '';
  }

  const recientes = [...new Set([...S.series, ...S.cardio].map((x) => x.fecha))].sort().reverse().slice(0, 10);

  return `
    <h1>Historial</h1>

    <div class="between">
      <button class="icon-btn" data-act="calMes" data-d="-1" aria-label="Mes anterior">‹</button>
      <h2>${MESES[M - 1]} ${Y}</h2>
      <button class="icon-btn" data-act="calMes" data-d="1" aria-label="Mes siguiente" ${ym >= h.slice(0, 7) ? 'disabled' : ''}>›</button>
    </div>
    <div class="stats4">
      <div class="stat"><div class="num"><span class="acc">${r.dias}</span></div><div class="small muted">días entrenados</div>${rAnt.dias ? `<div class="row" style="gap:6px"><span class="delta ${r.dias > rAnt.dias ? 'up' : r.dias < rAnt.dias ? 'down' : ''}">${r.dias - rAnt.dias >= 0 ? '+' : ''}${r.dias - rAnt.dias}</span>${vsTxt}</div>` : ''}</div>
      <div class="stat"><div class="num">${fmtKg(r.vol)}</div><div class="small muted">kg levantados</div>${rAnt.vol ? `<div class="row" style="gap:6px">${deltaHtml(pct(rAnt.vol, r.vol))}${vsTxt}</div>` : ''}</div>
      <div class="stat"><div class="num">${r.cardio}</div><div class="small muted">min de cardio</div>${rAnt.cardio ? `<div class="row" style="gap:6px">${deltaHtml(pct(rAnt.cardio, r.cardio))}${vsTxt}</div>` : ''}</div>
      <div class="stat"><div class="num">${recs.length}</div><div class="small muted">récords del mes</div></div>
    </div>

    <div class="card">
      <div class="cal">${celdas}</div>
      <div class="between mono small"><span><span class="sw p"></span>PESAS <span class="sw c"></span>CARDIO</span><span class="muted">${(dias28 / 4).toFixed(1).replace('.', ',')} días/sem (4 sem)</span></div>
    </div>
    ${detalle}

    ${recs.length ? `<div class="card"><span class="label">Récords de ${MESES[M - 1].toLowerCase()}</span>
      ${recs.slice(-8).reverse().map((x) => `<div class="between"><span><b>${esc(x.nombre)}</b><br><span class="mono small muted">${fechaMono(x.f)}</span></span><span class="mono">${fmt(x.peso)}×${x.reps}</span></div>`).join('')}</div>` : ''}

    ${progreso.length ? `<div class="card">
      <div class="between"><span class="label">Mejora por ejercicio</span>${media != null ? `<span class="mono small">MEDIA ${fmtPct(media)}</span>` : ''}</div>
      <span class="small muted">1RM estimado de tu mejor serie: desde el primer registro y frente a la sesión anterior.</span>
      ${progreso.slice(0, V.verTodos ? 999 : 6).map((p) => `<button class="prog" data-act="grafDe" data-n="${esc(p.n)}">
        <span class="grow"><b>${esc(p.n)}</b><br><span class="mono small muted">ÚLT ${fmt(p.ult.peso)}×${p.ult.reps} · ${p.sesiones} SES.</span></span>
        <span class="col" style="gap:2px;align-items:flex-end">${p.total != null ? deltaHtml(p.total) : '<span class="mono small muted">1ª VEZ</span>'}${p.ant != null ? `<span class="mono small muted">ant. ${fmtPct(p.ant)}</span>` : ''}</span>
      </button>`).join('')}
      ${progreso.length > 6 ? `<button class="btn ghost sm" data-act="verTodos">${V.verTodos ? 'Ver menos' : `Ver los ${progreso.length} ejercicios`}</button>` : ''}
    </div>` : ''}

    ${rutinasVol.length ? `<div class="card"><span class="label">Volumen por rutina (última vs anterior)</span>
      ${rutinasVol.map((x) => `<div class="between"><span><b>${esc(x.nombre)}</b><br><span class="mono small muted">${fechaMono(x.fecha)}</span></span><span class="col" style="gap:2px;align-items:flex-end"><span class="mono">${fmtKg(x.vol)} kg</span>${deltaHtml(x.d)}</span></div>`).join('')}</div>` : ''}

    <div class="card chart" id="cardGraf">
      <span class="label">Evolución por ejercicio</span>
      ${nombres.length ? `<select class="input" data-act="graf">${nombres.slice().sort((a, b) => a.localeCompare(b, 'es')).map((n) => `<option ${norm(n) === norm(V.graf) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
      <div id="grafica"></div>` : '<span class="muted small">Aún no hay datos. ¡A entrenar!</span>'}
    </div>

    ${recientes.length ? `<span class="label">Sesiones recientes</span><div class="col">${recientes.map((f) => sesionHtml(f, false)).join('')}</div>` : ''}
    <span class="sync"></span>`;
}

function sesionHtml(f, abierta) {
  const ss = S.series.filter((x) => x.fecha === f);
  const cc = S.cardio.filter((x) => x.fecha === f);
  if (!ss.length && !cc.length) return abierta ? `<div class="card tight"><span class="mono small">${fechaMono(f)}</span><span class="muted">Día sin entreno</span></div>` : '';
  const dias = [...new Set(ss.map((x) => x.dia))].join(' + ') || 'Cardio';
  const porEj = [...new Map(ss.map((x) => [norm(x.ejercicio), x.ejercicio])).values()];
  return `<details class="card tight sess" ${abierta ? 'open' : ''}><summary class="between"><span><b>${esc(dias)}</b><br><span class="mono small muted">${fechaMono(f)}</span></span>
    <span class="mono small muted">${ss.length ? `${ss.length} SERIES · ${fmtKg(volumen(ss))} KG` : ''}${cc.length ? `${ss.length ? ' · ' : ''}${cc.map((c) => `${num(c.minutos)}′`).join(' + ')} CARDIO` : ''}</span></summary>
    <div class="body">${porEj.map((n) => `<div class="between"><span>${esc(n)}</span><span class="mono small muted">${resumenSeries(seriesDe(n, f)).toUpperCase()}</span></div>`).join('')}
    ${cc.map((c) => `<div class="between"><span>${esc(c.tipo)}</span><span class="mono small muted">${num(c.minutos)} MIN${c.nota ? ' · ' + esc(c.nota) : ''}</span></div>`).join('')}</div></details>`;
}

function pintarGrafica() {
  const cont = $('#grafica');
  if (!cont || !V.graf) return;
  const porFecha = {};
  S.series.filter((r) => norm(r.ejercicio) === norm(V.graf)).forEach((r) => {
    const p = num(r.peso); const est = e1rm(p, num(r.reps));
    const o = porFecha[r.fecha] || (porFecha[r.fecha] = { max: 0, e1: 0 });
    o.max = Math.max(o.max, p); o.e1 = Math.max(o.e1, est);
  });
  const pts = Object.keys(porFecha).sort().slice(-20).map((f) => ({ f, ...porFecha[f] }));
  if (!pts.length) { cont.innerHTML = ''; return; }
  const W = 340, H = 180, pl = 34, pr = 10, pt = 12, pb = 26;
  const vals = pts.flatMap((p) => [p.max, p.e1]);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi - lo < 5) { hi += 2.5; lo -= 2.5; }
  lo = Math.max(0, lo - (hi - lo) * 0.1); hi += (hi - lo) * 0.1;
  const x = (i) => pl + (pts.length === 1 ? (W - pl - pr) / 2 : (i * (W - pl - pr)) / (pts.length - 1));
  const y = (v) => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb);
  const linea = (k) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p[k]).toFixed(1)}`).join(' ');
  const ticks = [lo, (lo + hi) / 2, hi];
  const record = Math.max(...pts.map((p) => p.max));
  cont.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del peso en ${esc(V.graf)}">
      ${ticks.map((t) => `<line x1="${pl}" x2="${W - pr}" y1="${y(t)}" y2="${y(t)}" stroke="#CFCBC3"/><text x="${pl - 6}" y="${y(t) + 4}" fill="#55524C" font-size="10" text-anchor="end">${Math.round(t)}</text>`).join('')}
      <path d="${linea('e1')}" fill="none" stroke="#8A867E" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="${linea('max')}" fill="none" stroke="#111111" stroke-width="3" stroke-linejoin="miter"/>
      ${pts.map((p, i) => `<rect x="${x(i) - (p.max === record ? 6 : 4)}" y="${y(p.max) - (p.max === record ? 6 : 4)}" width="${p.max === record ? 12 : 8}" height="${p.max === record ? 12 : 8}" fill="${p.max === record ? '#FFD60A' : '#111111'}" stroke="#111111" stroke-width="2"/>`).join('')}
      <text x="${pl}" y="${H - 6}" fill="#55524C" font-size="10">${fechaCorta(pts[0].f)}</text>
      <text x="${W - pr}" y="${H - 6}" fill="#55524C" font-size="10" text-anchor="end">${fechaCorta(pts[pts.length - 1].f)}</text>
    </svg>
    <div class="between mono small"><span>■ PESO MÁX · RÉCORD ${fmt(record)} KG</span><span class="muted">- - 1RM EST.</span></div>`;
}

function vRutinas() {
  return `
    <h1>Rutinas</h1>
    ${(() => { const b = progresoBloque(); return `<div class="card">
      <div class="between"><h3>Bloque</h3><span class="small muted">${b.hechas}/${b.total} sesiones</span></div>
      <span>Ciclo <b class="acc">${b.ciclo}</b> de ${b.ciclos}${b.terminado ? ' · terminado' : ''}</span>
      <div class="bars">${Array.from({ length: b.ciclos }, (_, i) => `<i class="${i < Math.floor(b.hechas / S.bloque.porCiclo) ? 'on' : ''}"></i>`).join('')}</div>
      <span class="small muted">Cuando entres en el último ciclo verás un aviso en Hoy para preparar la nueva rutina.</span>
      <div class="grid3" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <label class="field"><span>Ciclos del bloque</span><input class="input" type="number" inputmode="numeric" data-field="bloqueCiclos" value="${b.ciclos}"></label>
        <label class="field"><span>Sesiones hechas antes de hoy</span><input class="input" type="number" inputmode="numeric" data-field="bloquePrevias" value="${b.antesHoy}"></label>
      </div>
      <button class="btn ${b.terminado ? '' : 'ghost'} sm" data-act="nuevoBloque">${V.confirmarBloque ? 'Pulsa otra vez: empieza de cero en Push' : 'Empezar nuevo bloque'}</button>
    </div>`; })()}
    <div class="card">
      <h3>Rotación</h3>
      <div class="row" style="flex-wrap:wrap;gap:6px">${S.ciclo.map((n, i) => `<span class="chip" style="min-height:0;padding:5px 10px;font-size:13px">${i + 1}. ${esc(n)}</span>`).join('')}</div>
      <span class="small muted">Próximas: <b class="acc">${proximas(4, sesionDeHoy() ? fechaStr(new Date(Date.now() + 864e5)) : hoy()).map(esc).join(' → ')}</b></span>
      <span class="small muted">Si un día haces otra sesión, la que tocaba queda pendiente y pasa al día siguiente; el resto del ciclo sigue igual.</span>
      <label class="field"><span>Orden del ciclo (separado por comas)</span>
        <input class="input" data-field="ciclo" value="${esc(S.ciclo.join(', '))}"></label>
      <label class="field"><span>¿Se ha descuadrado? Indica qué toca hoy</span>
        <select class="input" data-field="planHoy"><option value="">Elegir…</option>${S.ciclo.map((n, i) => `<option value="${i}">${i + 1}. ${esc(n)}</option>`).join('')}</select></label>
    </div>
    <span class="label">Rutinas</span>
    <div class="col">
      ${S.rutinas.map((r, i) => `
        <div class="ex" style="padding:10px 10px 10px 16px">
          <button class="grow link" style="color:var(--text);padding:6px 0" data-act="rutEdit" data-id="${r.id}">
            <span class="t">${esc(r.nombre)}</span><br><span class="s">${r.ejercicios.length} ejercicios · ${r.ejercicios.reduce((a, x) => a + num(x.series), 0)} series</span>
          </button>
          <button class="icon-btn" data-act="rutMover" data-id="${r.id}" data-d="-1" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button class="icon-btn" data-act="rutMover" data-id="${r.id}" data-d="1" aria-label="Bajar" ${i === S.rutinas.length - 1 ? 'disabled' : ''}>↓</button>
        </div>`).join('')}
    </div>
    <button class="btn ghost" data-act="rutNueva">+ Nueva rutina</button>
    <span class="sync"></span>`;
}

function vRutinaEdit() {
  const r = S.rutinas.find((x) => x.id === V.id);
  if (!r) { V = { view: 'rut' }; return vRutinas(); }
  return `
    <button class="back" data-act="go" data-v="rut">${ICON.back}Rutinas</button>
    <label class="field"><span>Nombre del día</span><input class="input" data-field="rutNombre" value="${esc(r.nombre)}"></label>
    <div class="col">
      ${r.ejercicios.map((ex, i) => `
        <div class="rut-ex">
          <div class="row">
            <input class="input grow" data-field="exNombre" data-ex="${ex.id}" value="${esc(ex.nombre)}" aria-label="Nombre del ejercicio">
            <button class="icon-btn" data-act="exMover" data-ex="${ex.id}" data-d="-1" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button class="icon-btn" data-act="exMover" data-ex="${ex.id}" data-d="1" aria-label="Bajar" ${i === r.ejercicios.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
          <div class="grid3">
            <label class="field"><span>Series</span><input class="input" type="number" inputmode="numeric" data-field="exSeries" data-ex="${ex.id}" value="${ex.series}"></label>
            <label class="field"><span>Repes</span><input class="input" type="number" inputmode="numeric" data-field="exReps" data-ex="${ex.id}" value="${ex.reps}"></label>
            <label class="field"><span>Descanso (s)</span><input class="input" type="number" inputmode="numeric" data-field="exDescanso" data-ex="${ex.id}" value="${ex.descanso}"></label>
          </div>
          <label class="field"><span>Técnica / notas</span><textarea class="input" data-field="exNota" data-ex="${ex.id}" rows="2">${esc(ex.nota)}</textarea></label>
          <button class="link" style="color:var(--warn)" data-act="exBorrar" data-ex="${ex.id}">Quitar ejercicio</button>
        </div>`).join('')}
    </div>
    <span class="small muted">Descanso 0 = superserie: no salta el temporizador y pasas directo al siguiente.</span>
    <button class="btn ghost" data-act="exNuevo">+ Añadir ejercicio</button>
    <button class="btn danger sm" data-act="rutBorrar">${V.confirmar ? 'Pulsa otra vez para borrar la rutina' : 'Borrar rutina'}</button>
    <span class="sync"></span>`;
}

function vAjustes() {
  return `
    <h1>Ajustes</h1>
    <div class="card">
      <h3>Conexión con tu hoja de Google</h3>
      <span class="small muted">La URL y la clave se guardan solo en este dispositivo; nunca se suben al repositorio.</span>
      <label class="field"><span>URL del Apps Script (termina en /exec)</span><input class="input" id="cfgUrl" type="url" value="${esc(S.cfg.url)}" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"></label>
      <label class="field"><span>Clave secreta</span><input class="input" id="cfgClave" type="password" value="${esc(S.cfg.clave)}" autocomplete="off"></label>
      <button class="btn" data-act="cfgGuardar">Guardar y sincronizar</button>
      <span class="sync"></span>
    </div>
    <div class="card">
      <h3>Avisos del descanso</h3>
      <span class="small muted">Con la app abierta, el descanso hace cuenta atrás 3-2-1 y pita al terminar, mezclado con tu música sin pararla.</span>
      <button class="btn ghost sm" data-act="silencio">Pitar aunque el móvil esté en silencio: ${S.cfg.silencio ? 'Sí (pausa la música)' : 'No'}</button>
      <button class="btn ghost sm" data-act="pantalla">Mantener la pantalla encendida mientras entrenas: ${S.cfg.pantalla ? 'Sí' : 'No'}</button>
      ${'Notification' in window
        ? `<button class="btn ghost sm" data-act="notif" ${Notification.permission === 'granted' ? 'disabled' : ''}>${Notification.permission === 'granted' ? 'Notificaciones activadas ✓' : Notification.permission === 'denied' ? 'Notificaciones bloqueadas (actívalas en los ajustes del móvil)' : 'Activar notificaciones'}</button>`
        : `<span class="small muted">Este navegador no permite notificaciones. En iPhone, instala la app en la pantalla de inicio y ábrela desde ahí.</span>`}
    </div>
    <div class="card">
      <h3>Entreno</h3>
      <label class="field"><span>Incremento de peso de los botones +/− (kg)</span><input class="input" id="cfgPaso" type="number" inputmode="decimal" step="any" value="${S.cfg.paso}"></label>
      <button class="btn ghost sm" data-act="cfgPaso">Guardar incremento</button>
    </div>
    <div class="card">
      <h3>Modo prueba</h3>
      <span class="small muted">Para probar la app sin que cuente: usa datos aparte, no se sube nada a la hoja y tus entrenos reales no se tocan.</span>
      <button class="btn ${PRUEBA ? 'dark' : 'ghost'} sm" data-act="modoPrueba">${PRUEBA ? 'Salir del modo prueba' : 'Entrar en modo prueba'}</button>
      ${PRUEBA ? '<button class="btn danger sm" data-act="vaciarPrueba">Borrar los datos de prueba</button>' : ''}
    </div>
    <div class="card">
      <h3>Copia de seguridad</h3>
      <button class="btn ghost sm" data-act="exportar">Exportar todo (JSON)</button>
      <label class="btn ghost sm" style="display:grid;place-items:center;cursor:pointer">Importar JSON<input type="file" accept="application/json,.json" data-field="importar" hidden></label>
      <button class="btn danger sm" data-act="resetRutinas">${V.confirmar ? 'Pulsa otra vez para restaurar' : 'Restaurar rutinas por defecto'}</button>
    </div>
    <span class="small muted">${S.series.length} series y ${S.cardio.length} sesiones de cardio guardadas en este móvil.</span>`;
}

/* ============ Acciones ============ */
function leerDraft() {
  ['peso', 'reps', 'minutos', 'inclinacion', 'velocidad'].forEach((f) => {
    const el = document.getElementById('in' + f.charAt(0).toUpperCase() + f.slice(1));
    if (el && draft) draft[f] = num(el.value);
  });
  const n = $('#inNota');
  if (n && draft) draft.nota = n.value;
}

function pintarPila() {
  const p = $('#pila');
  if (p && draft) { p.innerHTML = pilaHtml(draft.peso); p.setAttribute('aria-label', `Pila de pesos: ${fmt(draft.peso)} kg`); }
}
document.addEventListener('input', (ev) => {
  if (ev.target.id === 'inPeso' && draft) { draft.peso = num(ev.target.value); pintarPila(); }
});

function rutina() { return S.rutinas.find((x) => x.id === V.id); }

const A = {
  go(d) { V = { view: d.v }; draft = null; render(); window.scrollTo(0, 0); },
  dia(d) { S.sesion = { fecha: hoy(), diaId: d.id }; guardar(); render(); },
  ej(d) { V = { view: 'ej', dia: d.dia, ej: d.ej }; draft = null; render(); window.scrollTo(0, 0); },
  step(d) {
    leerDraft();
    const f = d.f; const dir = num(d.d);
    const paso = f === 'peso' ? num(S.cfg.paso) * dir : dir;
    draft[f] = Math.max(0, Math.round((num(draft[f]) + paso) * 100) / 100);
    const el = document.getElementById('in' + f.charAt(0).toUpperCase() + f.slice(1));
    if (el) el.value = draft[f];
    if (f === 'peso') pintarPila();
  },
  guardarSerie() {
    desbloquearAudio();
    mantenerPantalla();
    leerDraft();
    const dia = S.rutinas.find((r) => r.id === V.dia);
    const ex = dia.ejercicios.find((x) => x.id === V.ej);
    if (!draft.reps) { toast('Pon las repeticiones'); return; }
    const n = seriesDe(ex.nombre, hoy()).reduce((m, r) => Math.max(m, num(r.serie)), 0) + 1;
    const ahora = new Date();
    const row = { id: uid(), fecha: fechaStr(ahora), hora: horaStr(ahora), dia: dia.nombre, ejercicio: ex.nombre, serie: n, peso: draft.peso, reps: draft.reps, nota: '' };
    S.series.push(row);
    S.sesion = { fecha: hoy(), diaId: dia.id };
    const i = dia.ejercicios.indexOf(ex);
    const sig = dia.ejercicios[i + 1];
    if (ex.descanso === 0 && sig) {
      // superserie: salta directamente al siguiente ejercicio
      encolar({ op: 'add', hoja: 'Series', row });
      V = { view: 'ej', dia: dia.id, ej: sig.id }; draft = null;
      toast(`Superserie → ${sig.nombre}`);
    } else {
      encolar({ op: 'add', hoja: 'Series', row });
      draft = null;
      const terminado = n >= ex.series;
      iniciarDescanso(ex.descanso, terminado && sig ? sig.nombre : '');
      // vuelve al primero de la superserie si lo hay
      const prev = dia.ejercicios[i - 1];
      if (prev && prev.descanso === 0 && seriesDe(prev.nombre, hoy()).length < prev.series) {
        V = { view: 'ej', dia: dia.id, ej: prev.id }; draft = null;
      }
    }
    render();
  },
  delSerie(d) { borrar('Series', d.id); render(); },
  delCardio(d) { borrar('Cardio', d.id); render(); },
  cardioTipo(d) { leerDraft(); draft.tipo = d.t; render(); },
  guardarCardio() {
    leerDraft();
    if (!draft.minutos) { toast('Pon los minutos'); return; }
    const cinta = /cinta|carrera/i.test(draft.tipo);
    const ahora = new Date();
    const row = { id: uid(), fecha: fechaStr(ahora), hora: horaStr(ahora), tipo: draft.tipo, minutos: draft.minutos,
      inclinacion: cinta ? draft.inclinacion : '', velocidad: cinta ? draft.velocidad : '', nota: draft.nota || '' };
    S.cardio.push(row);
    encolar({ op: 'add', hoja: 'Cardio', row });
    draft.nota = '';
    toast('Cardio guardado ✓');
    render();
  },
  timerAdd(d) {
    if (!S.timer) return;
    S.timer.fin += num(d.s) * 1000; S.timer.total = Math.max(1, S.timer.total + num(d.s));
    guardar(); pintarTimer(); programarFin();
  },
  timerStop() { S.timer = null; guardar(); pintarTimer(); },
  graf() { /* gestionado en change */ },
  calMes(d) { V.mes = mesDe(V.mes || hoy().slice(0, 7), num(d.d)); V.diaSel = ''; render(); },
  verTodos() { V.verTodos = !V.verTodos; render(); },
  calDia(d) { V.diaSel = V.diaSel === d.f ? '' : d.f; render(); },
  grafDe(d) { V.graf = d.n; render(); const c = $('#cardGraf'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  rutEdit(d) { V = { view: 'rutEdit', id: d.id }; render(); window.scrollTo(0, 0); },
  rutMover(d) { mover(S.rutinas, S.rutinas.findIndex((r) => r.id === d.id), num(d.d)); encolarConfig(); render(); },
  rutNueva() {
    const r = { id: uid(), nombre: 'Nueva rutina', ejercicios: [e('Ejercicio', 4, 10, 60)] };
    S.rutinas.push(r); encolarConfig();
    V = { view: 'rutEdit', id: r.id }; render();
  },
  rutBorrar() {
    if (!V.confirmar) { V.confirmar = true; render(); return; }
    const borrada = nombreDeId(V.id);
    S.rutinas = S.rutinas.filter((r) => r.id !== V.id);
    S.ciclo = S.ciclo.filter((n) => norm(n) !== norm(borrada));
    encolarConfig();
    V = { view: 'rut' }; render();
  },
  exMover(d) { const r = rutina(); mover(r.ejercicios, r.ejercicios.findIndex((x) => x.id === d.ex), num(d.d)); encolarConfig(); render(); },
  exNuevo() { rutina().ejercicios.push(e('Ejercicio nuevo', 4, 10, 60)); encolarConfig(); render(); },
  exBorrar(d) { const r = rutina(); r.ejercicios = r.ejercicios.filter((x) => x.id !== d.ex); encolarConfig(); render(); },
  cfgGuardar() {
    S.cfg.url = $('#cfgUrl').value.trim();
    S.cfg.clave = $('#cfgClave').value;
    guardar();
    sincronizar(true).then(() => toast(/Sin /.test(estadoSync) ? 'No se pudo conectar' : 'Conectado ✓'));
  },
  modoPrueba() {
    try { if (PRUEBA) localStorage.removeItem('gym-modo'); else localStorage.setItem('gym-modo', 'prueba'); } catch (_) { /* */ }
    location.reload();
  },
  vaciarPrueba() { try { localStorage.removeItem('gym-prueba'); } catch (_) { /* */ } location.reload(); },
  silencio() { S.cfg.silencio = !S.cfg.silencio; guardar(); desbloquearAudio(); render(); },
  pantalla() { S.cfg.pantalla = !S.cfg.pantalla; guardar(); if (!S.cfg.pantalla) soltarPantalla(); render(); },
  notif() {
    desbloquearAudio();
    Notification.requestPermission().then((p) => { toast(p === 'granted' ? 'Notificaciones activadas' : 'No se han activado'); render(); });
  },
  nuevoBloque() {
    if (!V.confirmarBloque) { V.confirmarBloque = true; render(); return; }
    const inicio = sesionDeHoy() ? manana() : hoy();
    S.bloque = Object.assign({}, S.bloque, { inicio, previas: 0, v: 2 });
    S.plan = { inicio, pos: 0 };
    S.sesion = { fecha: '', diaId: '' };
    V.confirmarBloque = false;
    encolarConfig(); toast('Nuevo bloque: ciclo 1'); render();
  },
  cfgPaso() { S.cfg.paso = num($('#cfgPaso').value) || 2.5; guardar(); toast('Guardado'); },
  exportar() {
    const blob = new Blob([JSON.stringify({ rutinas: S.rutinas, series: S.series, cardio: S.cardio }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `gym-${hoy()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  resetRutinas() {
    if (!V.confirmar) { V.confirmar = true; render(); return; }
    S.rutinas = rutinasPorDefecto(); encolarConfig(); V.confirmar = false; toast('Rutinas restauradas'); render();
  },
};

function mover(arr, i, d) {
  const j = i + d;
  if (i < 0 || j < 0 || j >= arr.length) return;
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

function borrar(hoja, id) {
  const lista = hoja === 'Cardio' ? S.cardio : S.series;
  const i = lista.findIndex((r) => r.id === id);
  if (i < 0) return;
  lista.splice(i, 1);
  const pend = S.cola.findIndex((o) => o.op === 'add' && o.row.id === id);
  if (pend >= 0) { S.cola.splice(pend, 1); guardar(); }
  else encolar({ op: 'del', hoja, id });
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

/* ============ Eventos ============ */
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-act]');
  if (!el || el.tagName === 'SELECT') return;
  const fn = A[el.dataset.act];
  if (fn) { ev.preventDefault(); fn(el.dataset); }
});

document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.dataset.act === 'graf') { V.graf = el.value; pintarGrafica(); return; }
  const f = el.dataset.field;
  if (!f) return;
  if (f === 'importar') { importar(el.files[0]); return; }
  if (f === 'ciclo') {
    const lista = el.value.split(',').map((x) => x.trim()).filter(Boolean);
    const malos = lista.filter((n) => !idDeNombre(n));
    if (!lista.length || malos.length) { toast(malos.length ? `No existe: ${malos.join(', ')}` : 'El ciclo está vacío'); el.value = S.ciclo.join(', '); return; }
    S.ciclo = lista.map((n) => nombreDeId(idDeNombre(n)));
    S.plan = { inicio: hoy(), pos: 0 };
    encolarConfig(); toast('Ciclo guardado'); render(); return;
  }
  if (f === 'bloqueCiclos') { S.bloque.ciclos = Math.max(1, Math.round(num(el.value))); encolarConfig(); render(); return; }
  if (f === 'bloquePrevias') {
    S.bloque = Object.assign({}, S.bloque, { inicio: hoy(), previas: Math.max(0, Math.round(num(el.value))) });
    encolarConfig(); render(); return;
  }
  if (f === 'planHoy') {
    if (el.value === '') return;
    // hoy, antes de lo registrado hoy, toca la posición elegida
    S.plan = { inicio: hoy(), pos: num(el.value) };
    S.sesion = { fecha: '', diaId: '' };
    encolarConfig(); toast(`Hoy toca ${S.ciclo[num(el.value)]}`); render(); return;
  }
  const r = rutina();
  if (!r) return;
  const ex = el.dataset.ex && r.ejercicios.find((x) => x.id === el.dataset.ex);
  if (f === 'rutNombre') {
    const viejo = r.nombre;
    r.nombre = el.value.trim() || r.nombre;
    S.ciclo = S.ciclo.map((n) => (norm(n) === norm(viejo) ? r.nombre : n));
  }
  if (ex && f === 'exNombre') ex.nombre = el.value.trim() || ex.nombre;
  if (ex && f === 'exSeries') ex.series = Math.max(1, Math.round(num(el.value)));
  if (ex && f === 'exReps') ex.reps = Math.max(1, Math.round(num(el.value)));
  if (ex && f === 'exDescanso') ex.descanso = Math.max(0, Math.round(num(el.value)));
  if (ex && f === 'exNota') ex.nota = el.value;
  encolarConfig();
});

function importar(file) {
  if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = JSON.parse(rd.result);
      if (Array.isArray(d.rutinas)) { S.rutinas = d.rutinas; encolarConfig(); }
      const ids = new Set(S.series.map((r) => r.id));
      (d.series || []).forEach((r) => { if (!ids.has(r.id)) { S.series.push(r); S.cola.push({ op: 'add', hoja: 'Series', row: r }); } });
      const idsC = new Set(S.cardio.map((r) => r.id));
      (d.cardio || []).forEach((r) => { if (!idsC.has(r.id)) { S.cardio.push(r); S.cola.push({ op: 'add', hoja: 'Cardio', row: r }); } });
      guardar(); sincronizar(false); toast('Importado ✓'); render();
    } catch (_) { toast('El archivo no es válido'); }
  };
  rd.readAsText(file);
}

// Sin zoom: iOS ignora user-scalable=no, así que se bloquea el pellizco
['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
// (el doble toque lo anula touch-action: manipulation en el CSS, sin bloquear toques rápidos en +/−)

window.addEventListener('online', () => sincronizar(false));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    pintarTimer(); programarFin(); sincronizar(true);
    if (wakeLock === null && soltarT) mantenerPantalla(); // el sistema la suelta al salir de la app
  }
});

/* ============ Arranque ============ */
render();
pintarTimer();
programarFin();
sincronizar(true);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
