// El dato del arbol sin commitear, y las dos cosas que tiene que decir sin equivocarse.
//
// Por que existe. La linea que esta guarda imprime es la unica defensa mecanica contra el incidente
// de PND-144 --cinco lotes seguidos de trabajo fuera de todo commit, dos perdidas irrecuperables el
// mismo dia-- y no bloquea nada: todo su valor esta en que el numero sea el correcto y en que, el
// dia que no pueda mirar, lo diga en vez de informar un cero. Esas dos cosas son las que se prueban
// aca, y la segunda es la que de verdad importa: un "ninguno" falso no se nota nunca, porque se lee
// igual que un arbol limpio.
//
// Lo que exige:
//   A. la cuenta, el reparto entre modificado y nuevo, y el reparto por area, derivado de la ruta;
//   B. las formas raras de porcelain: la movida (cuenta el destino), el nombre entre comillas, el
//      archivo nuevo adentro de un directorio nuevo;
//   C. que con el arbol limpio no aparezca el aviso, y con el arbol sucio si;
//   D. ROJO DELIBERADO: que cuando no se pudo mirar la linea NO diga ninguno ni cero, que es la
//      mentira que D-057 dejo escrita como prohibida;
//   E. que el programa de verdad imprima su linea medida y salga con CERO aunque el arbol este
//      sucio, porque avisa y no bloquea (un paso que no imprimio nada no corrio).
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { raiz } from '../build/gates_lib.mjs';
import { analizar, informe } from '../build/arbol_sin_commitear.mjs';

const ULTIMO = { sha: 'abc1234', fecha: '2026-11-29' };
const HOY = new Date('2026-11-30T12:00:00Z');
const leido = (estado, ultimo = ULTIMO) => ({ ok: true, estado, ultimo });

test('[A] la cuenta, el reparto y las areas salen del estado que git contesto', () => {
  const r = analizar(leido([
    ' M docs/peldanos/peldano-05-pendientes.md',
    ' M docs/en/peldanos/peldano-05-pendientes.md',
    '?? build/arbol_sin_commitear.mjs',
    'M  gates/heuristics.json',
    '?? tests/arbol_sin_commitear.test.mjs',
    '?? README.md',
  ].join('\n')));
  assert.equal(r.total, 6);
  assert.equal(r.modificados, 3);
  assert.equal(r.nuevos, 3);
  assert.deepEqual(r.areas, [
    { area: 'docs/en', n: 1 },
    { area: 'docs/peldanos', n: 1 },
    { area: '(raiz)', n: 1 },
    { area: 'build', n: 1 },
    { area: 'gates', n: 1 },
    { area: 'tests', n: 1 },
  ].sort((a, b) => b.n - a.n || a.area.localeCompare(b.area)));
});

test('[A] el area se deriva de la ruta y no de una lista escrita a mano', () => {
  // Dos archivos de la misma area suman en una sola entrada, y un arbol nuevo que nadie previo
  // --un idioma que todavia no existe-- aparece con su nombre sin tocar el programa.
  const r = analizar(leido([' M docs/zz/ANEXO.md', '?? docs/zz/peldanos/peldano-01.md'].join('\n')));
  assert.deepEqual(r.areas, [{ area: 'docs/zz', n: 2 }]);
});

test('[B] una movida cuenta su destino, y un nombre entre comillas pierde las comillas', () => {
  // La movida cruza de area a proposito: si el programa se quedara con el origen, el reparto
  // diria `docs 2` y la prueba pasaria igual. Asi cae.
  const r = analizar(leido([
    'R  docs/VIEJO.md -> build/NUEVO.mjs',
    '?? "docs/con espacio.md"',
  ].join('\n')));
  assert.equal(r.total, 2);
  assert.deepEqual(r.areas, [{ area: 'build', n: 1 }, { area: 'docs', n: 1 }]);
});

test('[B] lo agregado al indice es nuevo y no modificado', () => {
  const r = analizar(leido(['A  build/x.mjs', 'AM build/y.mjs', ' M build/z.mjs'].join('\n')));
  assert.equal(r.nuevos, 2);
  assert.equal(r.modificados, 1);
});

test('[C] el arbol limpio dice ninguno, nombra el ultimo commit y NO trae el aviso', () => {
  const linea = informe(analizar(leido('')), HOY);
  assert.match(linea, /^arbol sin commitear: ninguno; ultimo commit abc1234 del 2026-11-29 \(hace 1 dia\)$/);
  assert.ok(!linea.includes('La regla del trabajo colaborativo'), 'un arbol limpio no necesita el aviso');
});

test('[C] el arbol sucio trae la cuenta, el reparto y el aviso de la regla', () => {
  const linea = informe(analizar(leido([' M a.md', '?? build/b.mjs'].join('\n'))), HOY);
  assert.match(linea, /^arbol sin commitear: 2 archivos -- 1 modificados, 1 nuevos; /);
  assert.match(linea, /\(raiz\) 1/);
  assert.ok(linea.includes('La regla del trabajo colaborativo pide un commit en el momento en que la etapa cierra'));
});

test('[C] un solo archivo se dice en singular', () => {
  assert.match(informe(analizar(leido(' M a.md')), HOY), /^arbol sin commitear: 1 archivo -- /);
});

test('[C] con muchas areas se nombran las mas pobladas y el resto se resume con su cuenta', () => {
  const estado = [];
  // Ocho areas: seis con dos archivos cada una y dos con uno, para que el resumen tenga que
  // nombrar cuantas areas quedaron afuera Y cuantos archivos se llevaron.
  for (const a of ['a', 'b', 'c', 'd', 'e', 'f']) estado.push(' M ' + a + '/1.md', ' M ' + a + '/2.md');
  estado.push(' M g/1.md', ' M h/1.md');
  const linea = informe(analizar(leido(estado.join('\n'))), HOY);
  assert.match(linea, /y 2 areas mas con 2;/);
  assert.ok(!linea.includes('g 1'), 'las areas que no entran en la linea se resumen, no se nombran a medias');
});

test('[C] la antiguedad del ultimo commit se cuenta en dias de calendario', () => {
  const hoy = (e) => informe(analizar(leido('', { sha: 'f00', fecha: e })), HOY);
  assert.match(hoy('2026-11-30'), /\(hoy\)$/);
  assert.match(hoy('2026-11-29'), /\(hace 1 dia\)$/);
  assert.match(hoy('2026-11-20'), /\(hace 10 dias\)$/);
});

test('[C] un repositorio sin ningun commit lo dice, en vez de inventar uno', () => {
  assert.match(informe(analizar(leido('?? a.md', null)), HOY), /sin ningun commit todavia/);
});

test('[D] ROJO DELIBERADO: no haber podido mirar no se informa como un arbol limpio', () => {
  const linea = informe({ ok: false, motivo: 'fatal: not a git repository' }, HOY);
  assert.ok(linea.startsWith('arbol sin commitear: no se pudo mirar'));
  assert.ok(linea.includes('fatal: not a git repository'), 'la linea nombra el motivo y no lo esconde');
  assert.ok(!linea.includes('ninguno'), 'esta es la mentira que no se puede imprimir');
  assert.ok(!/: 0 archivo/.test(linea));
});

test('[E] el programa imprime su linea medida y sale con cero aunque el arbol este sucio', () => {
  // Corre el programa de verdad contra este arbol: lo que se exige es la linea --un paso que no
  // imprimio nada no corrio-- y el codigo cero, porque avisa y no bloquea.
  const salida = execFileSync(process.execPath, [join(raiz, 'build', 'arbol_sin_commitear.mjs')], { encoding: 'utf8' });
  assert.match(salida, /^arbol sin commitear: /);
  assert.ok(!salida.includes('no se pudo mirar'), 'este arbol ES un repositorio de git: si dice que no pudo mirar, el que esta roto es el programa');
});
