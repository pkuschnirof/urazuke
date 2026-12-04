// Una divergencia entre el castellano y una traduccion es un hallazgo, y el hallazgo no presume
// cual de los dos lados esta mal (D-120, PND-083).
//
// El verde sobre el arbol real y el ROJO DELIBERADO que PND-083 pedia: el README.md tal como
// estaba commiteado ANTES de D-061 -- castellano sin el Anexo H en su tabla y las siete
// traducciones con el --, que es el caso donde la fuente de verdad era la unica equivocada. Los dos
// archivos no se transcriben: se guardan tal cual en tests/fixture/, extraidos de 1a02cd3^, porque
// un rojo escrito a mano prueba que la guarda ve lo que yo escribi y no lo que el repositorio tuvo.
//
// El segundo caso que la entrada nombra --la ficha del glosario con "cuarenta y cinco reglas" en
// seis de los ocho idiomas, con el frances y el italiano BIEN y el castellano mal-- no se prueba
// aca: lo cubre build/cuenta_de_reglas.mjs desde D-090 y su rojo vive en su propia prueba. Hay un
// test al final que lo FIJA, para que esa cobertura no se pueda perder en silencio.
// Uso: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { raiz } from '../build/gates_lib.mjs';
import { analizar, comprobar, medir, informe, filasDeTabla, documentosNombrados, EXENTOS, IDIOMAS } from '../build/simetria_entre_idiomas.mjs';

/** El Anexo H esta en los ocho arboles, que es lo que vuelve a su ausencia un hallazgo. */
const esDeLosOcho = (d) => d === 'ANEXO_HEURISTICAS.md';

const leerFixture = (f) => readFileSync(join(raiz, 'tests', 'fixture', f), 'utf8').replace(/\r/g, '');
const ANTES_ES = leerFixture('readme_antes_de_D-061.md');
const ANTES_EN = leerFixture('readme_en_antes_de_D-061.md');

/** Ningun documento del metodo queda afuera de los ocho arboles: el caso base de la comprobacion B. */
const enLosOcho = () => false;

/* ------------------------------------------------------------------ *
 * El verde sobre el arbol real
 * ------------------------------------------------------------------ */

test('verde: los 35 documentos que estan en los ocho arboles son simetricos', () => {
  const r = analizar();
  assert.deepEqual(r.hallazgos, [], 'hay una divergencia estructural entre las ocho versiones');
  assert.deepEqual(r.sinUso, [], 'una exencion que ya no saltea nada es una guarda apagada');
  assert.ok(r.comparados >= 35, 'el universo se encogio: ' + r.comparados + ' documentos');
  assert.equal(EXENTOS.length, 0, 'el registro arranca vacio y la primera entrada trae su grupo');
});

test('lo que NO se compara se cuenta, para que el verde no se lea mas grande de lo que es', () => {
  const r = analizar();
  assert.ok(r.incompletos > 0, 'hay documentos que no estan en los ocho arboles y el informe los cuenta');
  assert.ok(r.descontadas > 0, 'la explicacion de la comprobacion B se usa y se informa');
});

/* ------------------------------------------------------------------ *
 * El rojo deliberado: el README antes de D-061
 * ------------------------------------------------------------------ */

const arbolDelRojo = () => {
  const arbol = { 'README.md': {} };
  for (const i of IDIOMAS) arbol['README.md'][i] = i === 'es' ? ANTES_ES : ANTES_EN;
  return arbol;
};

test('rojo: el README castellano sin el Anexo H, con las traducciones con el, vuelve a caer', () => {
  const r = comprobar(arbolDelRojo(), enLosOcho, esDeLosOcho);
  assert.equal(r.hallazgos.length, 1, 'la guarda no vio el caso que D-061 encontro leyendo');
  const h = r.hallazgos[0];
  assert.equal(h.dimension, 'documentos nombrados');
  assert.deepEqual(h.reparto.es, ['ANEXO_HEURISTICAS.md'], 'la fuente de verdad era la unica que no lo nombraba');
  for (const i of IDIOMAS.filter((x) => x !== 'es')) assert.deepEqual(h.reparto[i], [], i + ' si lo nombraba');
});

test('y la cuenta de filas NO lo habria visto, que es por que la tercera dimension existe', () => {
  // Medido sobre 1a02cd3^: las dos tablas tienen DIECISEIS filas. El castellano llevaba una para
  // docs/EVALUACIONES_DE_IA.md donde el ingles llevaba la del Anexo H, asi que las dos cuentas
  // coinciden y la divergencia esta en CUAL documento nombra cada fila.
  assert.equal(medir(ANTES_ES, enLosOcho).filas, 16);
  assert.equal(medir(ANTES_EN, enLosOcho).filas, 16);
  assert.equal(medir(ANTES_ES, enLosOcho).encabezados, medir(ANTES_EN, enLosOcho).encabezados);
  // Con las dos primeras dimensiones solas, cero hallazgos sobre el caso que justifica la guarda.
  assert.deepEqual(comprobar(arbolDelRojo(), enLosOcho).hallazgos, []);
});

test('el rojo es el del anexo y no otra diferencia: el castellano no lo nombraba', () => {
  assert.ok(!/ANEXO_HEURISTICAS/.test(ANTES_ES), 'la fuente de verdad era la unica que no lo listaba');
  assert.ok(/ANEXO_HEURISTICAS/.test(ANTES_EN), 'la traduccion si lo listaba');
  // Y hoy esta en los ocho, que es lo que vuelve al hallazgo un hallazgo y no una fila descontada.
  assert.ok(/ANEXO_HEURISTICAS/.test(readFileSync(join(raiz, 'README.md'), 'utf8')));
});

test('el informe no presume cual lado esta mal: publica el reparto de las ocho', () => {
  const h = comprobar(arbolDelRojo(), enLosOcho, esDeLosOcho).hallazgos[0];
  assert.deepEqual(Object.keys(h.reparto), IDIOMAS, 'el hallazgo trae las ocho y no "es contra la traduccion"');
  assert.ok(!('patron' in h) && !('esperado' in h), 'ningun campo nombra un lado como el correcto');
  // La referencia contra la que se informa es la UNION de las ocho, no el castellano.
  assert.deepEqual(h.union, ['ANEXO_HEURISTICAS.md']);
  assert.ok(informe({ hallazgos: [h], sinUso: [], comparados: 1, incompletos: 0, descontadas: 0 })
    .includes('NO dice cual de los lados esta mal'), 'la frase del informe lo dice en voz alta');
});

/* ------------------------------------------------------------------ *
 * La explicacion de la comprobacion B, en las dos formas que descarto
 * ------------------------------------------------------------------ */

test('una fila sobre un documento que no esta en los ocho se descuenta DONDE ESTE', () => {
  const fila = '| `docs/EVALUACIONES_DE_IA.md` | Cuatro IAs evaluaron el metodo. |';
  const tabla = '| a | b |\n| --- | --- |\n' + fila + '\n| `docs/DECISIONES.md` | Las decisiones. |\n';
  assert.equal(medir(tabla, (d) => d === 'EVALUACIONES_DE_IA.md').filas, 2,
    'la fila del documento sin traducir se descuenta y queda la otra, mas la del encabezado');
  assert.equal(medir(tabla, enLosOcho).filas, 3, 'sin la explicacion se cuentan las tres');
});

test('un artefacto que el LECTOR escribe no se descuenta nunca', () => {
  // La forma suelta --"el documento no esta"-- descontaba 156 filas del arbol real por esto.
  const fila = '| `docs/PROJECT.md`, `docs/STATUS.md` | Peldano 2. |';
  assert.deepEqual(documentosNombrados(fila), ['PROJECT.md', 'STATUS.md']);
  assert.equal(medir('| a | b |\n| --- | --- |\n' + fila + '\n', enLosOcho).filas, 2,
    'un artefacto del lector no esta en el castellano, asi que no es un documento del metodo');
});

test('la explicacion no puede ser asimetrica: si lo fuera, inventaria hallazgos', () => {
  // Medido el 2026-12-03: la escalera y el camino heredado llevan la MISMA cantidad de filas en los
  // ocho. Con un descuento que solo se aplicara a las traducciones, las dos salian divergentes.
  const r = analizar();
  for (const grupo of ['docs/ESCALERA_METODOLOGICA.md', 'docs/EVOLUTIVO_CORRECTIVO.md']) {
    assert.ok(!r.hallazgos.some((h) => h.grupo === grupo), grupo + ' no es divergente y no tiene que aparecer');
  }
});

/* ------------------------------------------------------------------ *
 * Lo que esta guarda NO cubre, FIJADO para que no se pierda en silencio
 * ------------------------------------------------------------------ */

test('el segundo caso de PND-083 lo cubre la guarda de la cuenta de reglas, en los ocho idiomas', () => {
  // "cuarenta y cinco reglas" en la ficha del glosario, con el castellano mal y el frances y el
  // italiano bien. Esta guarda no compara prosa; la de D-090 prohibe la cifra pegada al sustantivo
  // de regla en el idioma del archivo, sin importar la direccion. Si alguien apaga eso, este test
  // cae y el hueco vuelve a estar cubierto por nadie.
  const cuenta = readFileSync(join(raiz, 'build', 'cuenta_de_reglas.mjs'), 'utf8');
  assert.match(cuenta, /A\. LA FORMA CON SUSTANTIVO/, 'la comprobacion que cubre el segundo caso');
  assert.match(cuenta, /export const SUSTANTIVO|const SUSTANTIVO/, 'y lo hace por idioma');
  for (const idioma of ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh']) {
    assert.match(cuenta, new RegExp("\\b" + idioma + ":"), 'el idioma ' + idioma + ' salio del deletreo o del sustantivo');
  }
});

test('el universo son los ocho idiomas, enumerados', () => {
  assert.deepEqual(IDIOMAS, ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh']);
  assert.ok(filasDeTabla('| a |\n| --- |\n| b |\n').length === 2, 'la linea de guiones no es una fila');
});
