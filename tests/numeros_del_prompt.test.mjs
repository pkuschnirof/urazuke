// La secuencia de numeros de un prompt traducido es la del ingles (D-119, PND-081).
//
// El verde sobre el arbol real y el ROJO DELIBERADO que PND-081 pedia: el bloque chino tal como
// estaba commiteado el 2026-11-01, que tiene que volver a caer si alguien lo reintroduce. El par
// no se transcribe aca: se guarda entero en tests/fixture/numeros_del_prompt_2026-11-01.json,
// extraido de deb06ce, porque un rojo escrito a mano prueba que la guarda ve lo que yo escribi y
// no lo que el repositorio tuvo.
// Uso: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { raiz } from '../build/gates_lib.mjs';
import { analizar, comprobar, secuenciaDe, normalizarAnchos, EXENTOS, IDIOMAS } from '../build/numeros_del_prompt.mjs';

const caso = JSON.parse(readFileSync(join(raiz, 'tests', 'fixture', 'numeros_del_prompt_2026-11-01.json'), 'utf8'));

/** Un arbol de un solo archivo, con el prompt y su bloque de traduccion pegados como en el .md. */
const arbolDe = (en, trad, etiqueta = 'zh') => ({
  zh: [{ ruta: 'docs/zh/EVOLUTIVO_CORRECTIVO.md', texto: en.split('\n').map((l) => '> ' + l).join('\n') + '\n\n'
    + '> [' + etiqueta + ']\n' + trad.split('\n').map((l) => '> ' + l).join('\n') + '\n' }],
});

/* ------------------------------------------------------------------ *
 * El verde sobre el arbol real
 * ------------------------------------------------------------------ */

test('verde: los ocho arboles llevan la misma secuencia de numeros en cada prompt', () => {
  const r = analizar();
  assert.deepEqual(r.hallazgos, [], 'hay un bloque traducido con otra numeracion');
  assert.deepEqual(r.sinUso, [], 'una exencion que ya no saltea nada es una guarda apagada');
  assert.ok(r.pares > 400, 'el universo se encogio: ' + r.pares + ' pares');
  assert.equal(EXENTOS.length, 0, 'el registro arranca vacio y la primera entrada trae su par');
});

test('el universo son los ocho idiomas, enumerados', () => {
  assert.deepEqual(IDIOMAS, ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh']);
  const r = analizar();
  assert.ok(r.archivos > 200, 'el universo se encogio: ' + r.archivos + ' archivos');
});

/* ------------------------------------------------------------------ *
 * El rojo deliberado: el bloque chino del 2026-11-01
 * ------------------------------------------------------------------ */

test('rojo: el bloque chino tal como estaba commiteado el 2026-11-01 vuelve a caer', () => {
  const r = comprobar(arbolDe(caso.prompt_en, caso.traduccion_zh));
  assert.equal(r.hallazgos.length, 1, 'la guarda no vio el desorden que PND-081 midio');
  const h = r.hallazgos[0];
  assert.deepEqual(h.original, caso.secuencia_esperada);
  assert.deepEqual(h.copia, caso.secuencia_commiteada);
  // Lo que el lector chino perdia: la regla 9 y la 10 no existian en su contrato.
  assert.deepEqual(h.faltan, ['9', '10']);
  assert.deepEqual(h.sobran, ['12', '13']);
});

test('rojo: el mismo bloque con la numeracion derecha pasa, que es como quedo', () => {
  // El arreglo de D-078 renumero por orden de aparicion: la secuencia del bloque pasa a ser la
  // del ingles. Si esto no pasara, el rojo de arriba estaria cayendo por otra cosa.
  // Los digitos del bloque chino son ASCII; lo ancho son los parentesis. Medido, no supuesto.
  const esperada = ['7', '8', '9', '10', '11'];
  let k = 0;
  const derecho = caso.traduccion_zh.replace(/（\d+）/g, () => '（' + esperada[k++] + '）');
  assert.equal(k, esperada.length, 'el bloque tiene cinco numeros entre parentesis y se renumeran los cinco');
  const r = comprobar(arbolDe(caso.prompt_en, derecho));
  assert.deepEqual(r.hallazgos, [], 'con la numeracion derecha no tiene que haber hallazgo: ' + JSON.stringify(r.hallazgos));
});

/* ------------------------------------------------------------------ *
 * Los rojos de la lectura: sin ellos la guarda daria verde sobre nada
 * ------------------------------------------------------------------ */

test('un digito en forma ancha se lee, y hoy eso guarda CERO casos del arbol', () => {
  // El caso es SINTETICO y se dice: medido el 2026-12-03, el universo tiene 66 numeros entre
  // parentesis anchos y ningun digito ancho. Lo que esto fija es que el dia que aparezca, la
  // guarda lo vea: `\d` de JavaScript es ASCII y solo ASCII, asi que una guarda sin normalizar
  // informaria que las secuencias coinciden sobre un bloque del que no leyo ningun numero.
  assert.deepEqual(secuenciaDe('（１０） y （７）'), ['10', '7']);
  assert.equal(normalizarAnchos('（８）'), '(8)');
  assert.deepEqual(secuenciaDe('（１０）'.replace(/[０-９]/g, (c) => c)), ['10']);
  // Y el rojo de la lectura: el mismo par, con los digitos de la traduccion escritos anchos.
  const ancho = (s) => s.replace(/\d/g, (d) => String.fromCodePoint(0xff10 + Number(d)));
  const r = comprobar(arbolDe('Write rules (7) and (8).', 'Escribi las reglas ' + ancho('(8)') + ' y ' + ancho('(7)') + '.', 'es'));
  assert.equal(r.hallazgos.length, 1, 'con los digitos anchos la guarda tiene que ver el desorden igual');
  assert.deepEqual(r.hallazgos[0].copia, ['8', '7']);
});

test('un numero de mas, uno de menos y un orden distinto son los tres hallazgos', () => {
  const en = 'Write rules (7) and (8).';
  for (const [nombre, trad, faltan, sobran] of [
    ['uno de menos', 'Escribi las reglas (7).', ['8'], []],
    ['uno de mas', 'Escribi las reglas (7), (8) y (9).', [], ['9']],
    ['otro orden', 'Escribi las reglas (8) y (7).', [], []],
  ]) {
    const r = comprobar(arbolDe(en, trad, 'es'));
    assert.equal(r.hallazgos.length, 1, nombre + ': la guarda no vio nada');
    assert.deepEqual(r.hallazgos[0].faltan, faltan, nombre);
    assert.deepEqual(r.hallazgos[0].sobran, sobran, nombre);
  }
});

test('un prompt sin bloque de traduccion al lado no es un hallazgo: se cuenta y se informa', () => {
  const r = comprobar({ en: [{ ruta: 'docs/en/x.md', texto: '> Write rules (7) and (8).\n' }] });
  assert.deepEqual(r.hallazgos, []);
  assert.equal(r.pares, 0);
  assert.equal(r.sinTraduccion, 1, 'lo que no se compara se cuenta, para que el informe no mienta');
});
