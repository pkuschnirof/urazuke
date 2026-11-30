// La cuenta de reglas no vive en la prosa: los verdes de la guarda (D-090, PND-115).
//
// Lo que estas pruebas afirman es lo que la guarda puede afirmar, y nada mas. La que importa es la
// ultima: pone por escrito, ejecutable, el limite que la guarda declara en su cabecera, para que
// nadie lea "0 hallazgos" como "no hay cifras vencidas en la prosa".
//
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  leerArbol, comprobar, deletreos, cuentasDeclaradas, documentos, idiomaDe,
  EXENTOS, EXENTOS_DE_ARBOL,
} from '../build/cuenta_de_reglas.mjs';
import { raiz } from '../build/gates_lib.mjs';

const { arbol, cuentas } = leerArbol();

test('el arbol commiteado no lleva ninguna cuenta de reglas en su prosa', () => {
  const r = comprobar(arbol, cuentas);
  assert.deepEqual(r.hallazgos.map((h) => h.archivo + ': ' + h.fragmento), []);
});

test('toda exencion del registro sigue salteando algo real (comprobacion C)', () => {
  assert.deepEqual(comprobar(arbol, cuentas).sinUso, []);
});

test('toda exencion de arbol sigue excluyendo algun documento que existe', () => {
  const todos = execFileSync('git', ['ls-files', '*.md'], { cwd: raiz, encoding: 'utf8' }).trim().split('\n');
  for (const e of EXENTOS_DE_ARBOL) {
    assert.ok(todos.some((f) => e.que.test(f)), 'la exencion de arbol "' + e.id + '" ya no excluye ningun documento del indice de git');
  }
});

test('cada exencion lleva su razon escrita, y la razon no es una linea sola', () => {
  for (const e of [...EXENTOS, ...EXENTOS_DE_ARBOL]) {
    assert.ok(typeof e.razon === 'string' && e.razon.length > 80, 'la exencion "' + e.id + '" no tiene una razon escrita');
  }
});

// Las cuentas se derivan del dato: la unica forma de probarlo es alimentar al derivador con un
// dato DISTINTO y exigir que devuelva los numeros de ese dato. Hasta el 2026-11-29 esta prueba
// comparaba el arbol de trabajo contra `git show HEAD:gates/heuristics.json`, y eso tenia un
// defecto que la volvia roja por algo que no estaba comprobando: cualquier lote que agrega una
// regla y todavia no se commiteo deja el arbol y HEAD con cuentas distintas, que es exactamente
// el estado en el que se escribe una regla nueva. Cayo asi durante cinco lotes seguidos
// (PND-143). Ahora el dato distinto se arma en un directorio temporal, que es independiente de
// verdad y no depende de lo que este commiteado.
test('las cuentas se derivan del dato y no estan escritas en el programa', () => {
  const c = cuentasDeclaradas();
  const real = JSON.parse(readFileSync(join(raiz, 'gates/heuristics.json'), 'utf8'));
  assert.equal(c.total, real.counts.total);
  assert.equal(c.total_menos_uno, real.counts.total - 1);
  assert.equal(c.usabilidad, real.counts.usability);
  assert.equal(c.caras, real.rules.reduce((n, r) => n + (r.faces?.length ?? 0), 0));

  // Y el dato mutado: si alguna de las cuatro estuviera escrita en el programa, esta mitad cae.
  const dir = mkdtempSync(join(tmpdir(), 'urazuke-cuenta-'));
  mkdirSync(join(dir, 'gates'));
  const mutado = structuredClone(real);
  mutado.counts = { code_quality: 7, usability: 9, total: 16 };
  mutado.rules = [{ id: 'CQ-01', group: 'code_quality', faces: [{ id: 'CQ-01.1' }, { id: 'CQ-01.2' }] }];
  writeFileSync(join(dir, 'gates/heuristics.json'), JSON.stringify(mutado));
  const m = cuentasDeclaradas(dir);
  assert.deepEqual(m, { total: 16, total_menos_uno: 15, calidad: 7, usabilidad: 9, caras: 2 },
    'el derivador devolvio algo que no sale del dato que se le dio');
  rmSync(dir, { recursive: true, force: true });
});

test('el universo es el indice de git y no un recorrido del disco', () => {
  const docs = documentos();
  assert.ok(docs.length > 200, 'el universo tiene ' + docs.length + ' documentos y eso es menos de lo que el corpus tiene');
  assert.ok(!docs.some((f) => f.includes('.forge/')), 'el universo se metio en el clon del propio repositorio que vive en el arbol de trabajo');
  assert.ok(docs.includes('docs/ANEXO_HEURISTICAS.md') && docs.includes('docs/zh/README.md'));
});

test('el deletreador da las formas que la prosa usa, en los ocho idiomas', () => {
  // Medidas contra el arbol anterior al 2026-11-07: son las que la prosa llevaba escritas.
  assert.deepEqual(deletreos(52, 'es'), ['cincuenta y dos']);
  assert.deepEqual(deletreos(51, 'es'), ['cincuenta y uno', 'cincuenta y una']);
  assert.deepEqual(deletreos(52, 'en'), ['fifty-two']);
  assert.deepEqual(deletreos(52, 'pt'), ['cinquenta e dois', 'cinquenta e duas']);
  assert.deepEqual(deletreos(52, 'fr'), ['cinquante-deux']);
  assert.deepEqual(deletreos(51, 'fr'), ['cinquante et un', 'cinquante et une']);
  assert.deepEqual(deletreos(52, 'de'), ['zweiundfünfzig']);
  assert.deepEqual(deletreos(52, 'it'), ['cinquantadue']);
  assert.deepEqual(deletreos(28, 'it'), ['ventotto']);
  assert.deepEqual(deletreos(51, 'it'), ['cinquantuno']);
  assert.deepEqual(deletreos(19, 'es'), ['diecinueve']);
  assert.deepEqual(deletreos(24, 'ja'), ['二十四']);
  assert.deepEqual(deletreos(52, 'zh'), ['五十二']);
  assert.deepEqual(deletreos(19, 'zh'), ['十九']);
});

test('el deletreador se niega arriba de su alcance en vez de improvisar', () => {
  assert.throws(() => deletreos(100, 'es'), /no improvisa/);
  assert.throws(() => deletreos(9, 'es'), /no improvisa/);
});

test('el idioma sale de la carpeta y el castellano es el default', () => {
  assert.equal(idiomaDe('docs/ANEXO_HEURISTICAS.md'), 'es');
  assert.equal(idiomaDe('README.md'), 'es');
  assert.equal(idiomaDe('docs/zh/peldanos/peldano-01-contrato-de-convivencia.md'), 'zh');
});

// EL LIMITE DECLARADO, PUESTO POR ESCRITO Y EJECUTABLE. La guarda no lee la prosa: ve la cifra el
// dia que se escribe (comprobacion B, que busca los valores que el dato declara) y la ve cuando la
// coleccion se mueve de uno (la forma "las otras N-1"). Una copia que el dato dejo atras por TRES
// --que es lo que paso entre el 2026-11-01 y el 2026-11-07-- y que no lleva el sustantivo al lado
// NO la ve ninguna de las dos. Esta prueba lo fija: si alguien un dia la hace caer, la guarda
// mejoro y esta prueba se cambia a proposito, no por accidente.
test('la guarda NO ve una cifra que el dato dejo atras por mas de uno y sin sustantivo al lado', () => {
  const copia = { ...arbol };
  copia['docs/ANEXO_HEURISTICAS.md'] = copia['docs/ANEXO_HEURISTICAS.md']
    .replace('se diferencia de las demás:', 'se diferencia de las otras cuarenta y siete:');
  assert.notEqual(copia['docs/ANEXO_HEURISTICAS.md'], arbol['docs/ANEXO_HEURISTICAS.md'], 'la mutacion no se aplico');
  const r = comprobar(copia, cuentas);
  assert.deepEqual(r.hallazgos, [], 'la guarda vio la cifra vencida: el limite de su cabecera quedo viejo y hay que reescribirlo');
});

test('y SI la ve el dia que se escribe, que es la forma en que esa frase nacio', () => {
  const copia = { ...arbol };
  copia['docs/ANEXO_HEURISTICAS.md'] = copia['docs/ANEXO_HEURISTICAS.md']
    .replace('se diferencia de las demás:', 'se diferencia de las otras cincuenta y nueve:');
  const r = comprobar(copia, cuentas);
  assert.equal(r.hallazgos.length, 1);
  assert.equal(r.hallazgos[0].comprobacion, 'B');
  assert.equal(r.hallazgos[0].cuenta, 'total_menos_uno');
});

// LA FRONTERA DE LA CIFRA MAS GRANDE (PND-092, medido el 2026-11-28). El deletreo de una decena
// redonda es el prefijo de todas sus compuestas y de los centenares y millares que la contienen,
// y hasta este cambio la comprobacion B solo llevaba fronteras de letra: con la cuenta de
// usabilidad en treinta, el arbol commiteado daba cuarenta y tres hallazgos en los ocho idiomas y
// ninguno era real --"treinta y dos contratos", "ciento treinta mil tokens", 三十七--. Las dos
// pruebas van juntas a proposito: la primera dice que no los ve, y la segunda que lo que se saco
// no fue la comprobacion, porque cuando la cuenta ES la compuesta la sigue viendo escrita.
test('una decena que es prefijo de una compuesta, o que vive adentro de un centenar, no es la cuenta', () => {
  const r = comprobar(arbol, { ...cuentas, usabilidad: 30 });
  assert.deepEqual(r.hallazgos.map((h) => h.archivo + ': ' + h.fragmento), []);
});

test('y cuando la cuenta ES la compuesta, la guarda la sigue viendo en la prosa', () => {
  const r = comprobar(arbol, { ...cuentas, usabilidad: 32 });
  assert.ok(r.hallazgos.length > 0, 'la guarda dejo de ver "treinta y dos" escrito en el corpus');
  assert.ok(r.hallazgos.every((h) => h.comprobacion === 'B' && h.cuenta === 'usabilidad'),
    'cayo por otra razon: ' + JSON.stringify(r.hallazgos.map((h) => [h.archivo, h.comprobacion, h.cuenta])));
  for (const idioma of ['es', 'en', 'de', 'ja', 'zh']) {
    assert.ok(r.hallazgos.some((h) => h.idioma === idioma), 'no la vio en ' + idioma);
  }
});

test('en escritura ideografica, el numeral de una cifra mas grande tampoco es la cuenta', () => {
  const c = { ...cuentas, usabilidad: 30 };
  assert.deepEqual(comprobar({ 'docs/zh/ANEXO_HEURISTICAS.md': '一百一十行，三十七道闸门里四道红。\n' }, c).hallazgos, []);
  const visto = comprobar({ 'docs/zh/ANEXO_HEURISTICAS.md': '横向的有三十个。\n' }, c).hallazgos;
  assert.equal(visto.length, 1);
  assert.equal(visto[0].comprobacion, 'B');
  assert.equal(visto[0].cuenta, 'usabilidad');
});
