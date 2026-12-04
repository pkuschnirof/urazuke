// El guardian de linea de comandos de los programas de la cadena, y por que tiene una
// prueba propia.
//
// Los programas que se pueden invocar desde la linea de comandos (hoy cuatro) detectaban eso
// con un idiom que solo acierta en Windows: pegaban 'file:///' adelante de argv[1] y lo
// comparaban contra import.meta.url. En POSIX argv[1] ya empieza con una barra, asi que
// la comparacion era 'file:////home/...' contra 'file:///home/...' y nunca daba. El
// bloque no entraba: el programa definia sus exports y salia con exito, sin hacer nada.
//
// Lo que eso costaba, medido en la corrida 39956832685 de ubuntu-latest (main, verde):
// los pasos `node build/gates_validate.mjs` y `node build/gates_doc.mjs --check`
// imprimieron CERO lineas. O sea que la cadena NO estaba validando las fuentes contra el
// esquema ni exigiendo que docs/COMPUERTAS.md coincidiera con los datos: una edicion a
// mano del documento generado pasaba en verde. Dos de las cinco verificaciones eran
// ceremonia.
//
// Un verde en Windows no alcanza para cuidar esto, porque el defecto solo se ve en la
// otra plataforma. Por eso la prueba hace dos cosas distintas:
//   1. ejercita el guardian con las dos FORMAS de ruta -- la de POSIX y la de Windows --
//      corriendo en cualquiera de las dos, que es lo que se pone en rojo si alguien
//      vuelve a escribir una comparacion dependiente de la plataforma;
//   2. recorre build/ y rechaza el idiom viejo, para que no reaparezca en un archivo
//      nuevo que todavia no tiene prueba.
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, esLineaDeComandos } from '../build/gates_lib.mjs';

const POSIX = '/home/runner/work/urazuke/urazuke/build/gates_validate.mjs';
const URL_POSIX = 'file://' + POSIX;
const WIN = 'C:\\urazuke\\build\\gates_validate.mjs';
const URL_WIN = 'file:///C:/urazuke/build/gates_validate.mjs';

test('el guardian acierta con una ruta de POSIX (es el caso que estaba roto)', () => {
  assert.equal(esLineaDeComandos(URL_POSIX, POSIX), true);
});

test('el guardian acierta con una ruta de Windows', () => {
  assert.equal(esLineaDeComandos(URL_WIN, WIN), true);
});

test('el guardian no confunde un modulo con otro', () => {
  assert.equal(esLineaDeComandos(URL_POSIX, '/home/runner/work/urazuke/urazuke/build/gates_doc.mjs'), false);
  assert.equal(esLineaDeComandos(URL_WIN, 'C:\\urazuke\\build\\gates_doc.mjs'), false);
});

test('importado como modulo (sin argv[1]) el guardian no entra', () => {
  assert.equal(esLineaDeComandos(URL_POSIX, ''), false);
});

test('el guardian tolera una ruta con un espacio, que import.meta.url trae escapado', () => {
  assert.equal(esLineaDeComandos('file:///home/mi%20carpeta/build/gates_doc.mjs', '/home/mi carpeta/build/gates_doc.mjs'), true);
});

test('ningun programa de build/ vuelve a comparar a mano contra "file:///"', () => {
  const culpables = [];
  for (const nombre of readdirSync(join(raiz, 'build')).filter((n) => n.endsWith('.mjs'))) {
    const texto = readFileSync(join(raiz, 'build', nombre), 'utf8');
    for (const [i, linea] of texto.split('\n').entries()) {
      const limpia = linea.trimStart();
      if (limpia.startsWith('*') || limpia.startsWith('//')) continue;
      if (limpia.includes("'file:///' +") || limpia.includes('"file:///" +')) {
        culpables.push('build/' + nombre + ':' + (i + 1));
      }
    }
  }
  assert.deepEqual(culpables, [], 'usa esLineaDeComandos(import.meta.url) de gates_lib.mjs: pegar "file:///" adelante de argv[1] no acierta en POSIX');
});

// El registro de los programas con modo de linea de comandos. Se mantiene a mano porque "tener
// modo de linea de comandos" no se puede leer del disco sin mirar justo el idiom que esta prueba
// vigila. Lo que si se puede, y se hace abajo, es exigirlo en las DOS direcciones: medido el
// 2026-10-29, esta lista decia ocho y el disco tenia diez -- forma_de_la_pregunta.mjs y
// version_inmutable.mjs usaban el guardian y nadie los habia agregado. Una lista a mano que nada
// obliga a completar es la misma clase de defecto que el resumen del registro de pendientes.
const CON_LINEA_DE_COMANDOS = [
  'gates_validate.mjs', 'gates_doc.mjs', 'prompts_api.mjs', 'index_api.mjs',
  'portal_orphans.mjs', 'version_fijada.mjs', 'punteros_publicados.mjs', 'labels_api.mjs',
  'forma_de_la_pregunta.mjs', 'version_inmutable.mjs', 'claves_configuracion.mjs',
  'cifras_derivadas.mjs', 'prompts_didacticos.mjs', 'cuenta_de_reglas.mjs',
  'punteros_de_contrato.mjs', 'numeros_del_prompt.mjs', 'simetria_entre_idiomas.mjs',
  'terceros.mjs', 'terceros_doc.mjs', 'sonda_publicado.mjs',
  'arbol_sin_commitear.mjs',
];

test('los programas con modo de linea de comandos usan el guardian compartido', () => {
  for (const nombre of CON_LINEA_DE_COMANDOS) {
    const texto = readFileSync(join(raiz, 'build', nombre), 'utf8');
    assert.ok(texto.includes('esLineaDeComandos(import.meta.url)'),
      'build/' + nombre + ' tiene modo de linea de comandos y no usa el guardian compartido');
  }
});

test('ningun programa usa el guardian sin estar en el registro de arriba', () => {
  const sinRegistrar = readdirSync(join(raiz, 'build'))
    .filter((n) => n.endsWith('.mjs') && !CON_LINEA_DE_COMANDOS.includes(n))
    .filter((n) => readFileSync(join(raiz, 'build', n), 'utf8').includes('esLineaDeComandos(import.meta.url)'));
  assert.deepEqual(sinRegistrar, [], 'agregalos a CON_LINEA_DE_COMANDOS: un programa que la lista no nombra es uno que nadie exige que corra con su linea medida');
});

test('un programa nuevo no puede inventarse su propio guardian', () => {
  // La lista de arriba se escribe a mano y por eso se puede quedar atras. Esto cubre el
  // caso que la deja atras: un archivo nuevo que mira argv[1] por su cuenta. El
  // repositorio acepta DOS guardianes y los dos estan medidos como portables: el
  // compartido, y el endsWith de portal_verify.mjs, que fue el contraejemplo que mostro
  // que el idiom de 'file:///' era el roto.
  const propios = {
    // gates_lib.mjs ES el guardian compartido: es el unico que tiene derecho a mirar
    // argv[1] de frente.
    'gates_lib.mjs': 'export function esLineaDeComandos(',
    'portal_verify.mjs': "endsWith('portal_verify.mjs')",
  };
  const sospechosos = [];
  for (const nombre of readdirSync(join(raiz, 'build')).filter((n) => n.endsWith('.mjs'))) {
    const texto = readFileSync(join(raiz, 'build', nombre), 'utf8');
    if (!texto.includes('process.argv[1]')) continue;
    if (texto.includes('esLineaDeComandos(import.meta.url)')) continue;
    if (propios[nombre] && texto.includes(propios[nombre])) continue;
    sospechosos.push('build/' + nombre);
  }
  assert.deepEqual(sospechosos, [], 'usa esLineaDeComandos(import.meta.url): un guardian propio es como volvieron a correr en vacio dos pasos de la cadena');
});
