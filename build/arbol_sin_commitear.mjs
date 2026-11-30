// Cuantos archivos sin commitear tiene el arbol que la cadena acaba de verificar (D-104, PND-144).
//
// Por que existe, y es un incidente medido dos veces el mismo dia. La regla del trabajo
// colaborativo dice, en la misma oracion que define que una copia de trabajo es de un solo agente,
// que "cada etapa queda en un commit de una rama en el momento en que cierra y no al final, porque
// lo unico que vuelve a existir despues de un arbol limpiado es lo que ya estaba en un commit". Esa
// mitad no la miraba nada ni nadie, y entre el 2026-11-28 y el 2026-11-29 cinco lotes seguidos no
// la cumplieron. El precio: once versiones de tres recursos declaradas sobre un arbol de trabajo y
// pisadas una por la siguiente, irrecuperables (PND-142), y las entradas de registro de esos mismos
// lotes, que un `checkout` se llevo y hubo que reescribir desde sus decisiones (PND-144). Las dos
// perdidas tienen la misma causa y no es el comando: el lote no estaba en un commit.
//
// Lo que hace, y es lo unico que una maquina puede hacer aca: imprimir el dato que hoy no se
// imprime en ninguna parte. Cuantos archivos sin commitear hay, repartidos por area, y de cuando es
// el ultimo commit. El dueno lee la linea al final de la cadena y sabe si lo que acaba de verificar
// existe en algun lugar del que se pueda volver a sacar.
//
// Lo que NO hace, y va escrito aca y no cuando alguien se decepcione:
//   - NO BLOQUEA, y no es un descuido: lo que se protege es justamente lo que todavia no existe en
//     ningun commit, asi que no hay artefacto que mirar ni veredicto que emitir. Una compuerta
//     tampoco podria distinguir un lote a medias --donde el arbol sucio es lo correcto-- de un lote
//     terminado que nadie commiteo. Eso lo juzga una persona, y la pregunta que se la hace vive en
//     docs/TRABAJO_COLABORATIVO.md, en los ocho idiomas.
//   - NO DICE CERO CUANDO NO PUDO MIRAR. Sin git, o fuera de un repositorio, la linea dice que no
//     se pudo mirar y nombra el motivo. Informar "limpio" sin haber mirado es el defecto que D-057
//     dejo escrito, y aca seria peor que no imprimir nada: invita a confiar.
//   - LOS GENERADOS CUENTAN. La cadena reescribe las paginas de docs/html antes de llegar aca, asi
//     que aparecen en la cuenta. No es ruido: una pagina generada que no quedo en un commit no esta
//     publicada, y la reparticion por area lo dice de frente en vez de esconderlo en un total.
//
// Uso: node build/arbol_sin_commitear.mjs
import { execFileSync } from 'node:child_process';
import { raiz, esLineaDeComandos } from './gates_lib.mjs';

/** Cuantas areas se nombran en la linea antes de resumir el resto. */
const AREAS_EN_LA_LINEA = 6;

/**
 * Lo que git contesta sobre este arbol, o por que no se pudo preguntar. Es la unica funcion que
 * toca el proceso: todo lo que decide la linea se prueba con el texto que esto devuelve.
 */
export function leer(ruta = raiz) {
  const git = (args) => execFileSync('git', args, { cwd: ruta, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  let estado;
  try {
    // --untracked-files=all: sin eso git resume un directorio nuevo en una sola linea y la cuenta
    // de archivos sale mas chica que la realidad, que es el error que menos conviene en esta
    // direccion.
    estado = git(['status', '--porcelain', '--untracked-files=all']);
  } catch (e) {
    const motivo = (e.stderr || e.message || '').toString().trim().split('\n')[0] || 'git no contesto';
    return { ok: false, motivo };
  }
  let ultimo = null;
  try {
    const [sha, fecha] = git(['log', '-1', '--format=%h\t%cs']).trim().split('\t');
    if (sha) ultimo = { sha, fecha: fecha || null };
  } catch { /* un repositorio sin ningun commit: la cuenta igual vale */ }
  return { ok: true, estado, ultimo };
}

/**
 * La ruta que una linea de porcelain nombra: la de destino cuando hubo una movida, sin las comillas
 * con las que git encierra un nombre raro. Viene siempre con barras hacia adelante, tambien en
 * Windows, asi que el reparto por area no depende de la plataforma.
 */
function rutaDe(linea) {
  let r = linea.slice(3);
  const flecha = r.indexOf(' -> ');
  if (flecha !== -1) r = r.slice(flecha + 4);
  if (r.startsWith('"') && r.endsWith('"')) r = r.slice(1, -1);
  return r;
}

/** El area de un archivo: hasta dos tramos de su ruta, derivados y no clasificados a mano. */
function areaDe(camino) {
  const tramos = camino.split('/').filter(Boolean);
  if (tramos.length <= 1) return '(raiz)';
  return tramos.slice(0, Math.min(2, tramos.length - 1)).join('/');
}

export function analizar(r) {
  if (!r.ok) return { ok: false, motivo: r.motivo };
  const cuentaArea = new Map();
  let nuevos = 0, modificados = 0, total = 0;
  for (const linea of r.estado.split('\n')) {
    if (linea.trim() === '') continue;
    const codigo = linea.slice(0, 2);
    const camino = rutaDe(linea);
    if (!camino) continue;
    total++;
    if (codigo.includes('?') || codigo.startsWith('A')) nuevos++; else modificados++;
    const area = areaDe(camino);
    cuentaArea.set(area, (cuentaArea.get(area) ?? 0) + 1);
  }
  const areas = [...cuentaArea.entries()]
    .map(([area, n]) => ({ area, n }))
    .sort((a, b) => b.n - a.n || a.area.localeCompare(b.area));
  return { ok: true, total, nuevos, modificados, areas, ultimo: r.ultimo ?? null };
}

/** Hace cuantos dias, contado del dia calendario y no de las horas. */
function antiguedad(fecha, hoy = new Date()) {
  if (!fecha) return null;
  const dia = (d) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const [a, m, d] = fecha.split('-').map(Number);
  if (!a || !m || !d) return null;
  const dias = Math.round((dia(hoy) - Date.UTC(a, m - 1, d)) / 86400000);
  return dias < 0 ? null : dias;
}

function desdeCuando(ultimo, hoy) {
  if (!ultimo) return 'sin ningun commit todavia';
  const dias = antiguedad(ultimo.fecha, hoy);
  const cuando = dias === null ? '' : dias === 0 ? ' (hoy)' : dias === 1 ? ' (hace 1 dia)' : ' (hace ' + dias + ' dias)';
  return 'ultimo commit ' + ultimo.sha + (ultimo.fecha ? ' del ' + ultimo.fecha : '') + cuando;
}

export function informe(r, hoy = new Date()) {
  if (!r.ok) {
    return 'arbol sin commitear: no se pudo mirar -- ' + r.motivo
      + '. Eso no es un cero: lo que no se miro no se informa como limpio (D-057).';
  }
  if (r.total === 0) return 'arbol sin commitear: ninguno; ' + desdeCuando(r.ultimo, hoy);
  const nombradas = r.areas.slice(0, AREAS_EN_LA_LINEA);
  const resto = r.areas.slice(AREAS_EN_LA_LINEA);
  const reparto = nombradas.map((a) => a.area + ' ' + a.n).join(', ')
    + (resto.length ? ', y ' + resto.length + ' areas mas con ' + resto.reduce((s, a) => s + a.n, 0) : '');
  return 'arbol sin commitear: ' + r.total + (r.total === 1 ? ' archivo -- ' : ' archivos -- ') + r.modificados + ' modificados, '
    + r.nuevos + ' nuevos; ' + reparto + '; ' + desdeCuando(r.ultimo, hoy) + '\n'
    + '  La regla del trabajo colaborativo pide un commit en el momento en que la etapa cierra, no al'
    + ' final: lo unico que vuelve a existir despues de un arbol limpiado es lo que ya estaba en un commit.';
}

if (esLineaDeComandos(import.meta.url)) {
  console.log(informe(analizar(leer())));
  // Avisa y no bloquea, por lo que dice la cabecera: no hay artefacto que juzgar.
  process.exit(0);
}
