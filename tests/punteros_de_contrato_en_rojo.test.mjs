// Los rojos deliberados de la guarda de los punteros de contrato (D-069, D-108, PND-149).
//
// Por el mismo motivo que los del validador, los del inventario y los de la cuenta de reglas: una
// comprobacion que nadie vio caer no demuestra que guarde nada, y en este proyecto ya paso cuatro
// veces. Cada mutacion de abajo tiene que caer Y nombrar lo suyo -- la comprobacion, el archivo y
// el idioma --; si cae por otra razon, la guarda estaria pasando por buena una razon equivocada.
//
// Las dos primeras son el riesgo que esta guarda existe para cubrir, y que la salida de PND-149
// creo a proposito: el prompt del camino heredado dejo de copiar las reglas minimas y ahora manda
// al contrato del peldano 1 por su nombre. Una cifra vieja se lee mal; un puntero roto deja al
// lector sin las reglas.
//
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  comprobar, leerArbol, CONTRATO_DEL_PELDANO_1, CAMINO_HEREDADO,
} from '../build/punteros_de_contrato.mjs';

const { arbol, contratos } = leerArbol();

const correr = (mutarArbol, mutarContratos) => {
  const copiaA = { ...arbol };
  const copiaC = JSON.parse(JSON.stringify(contratos));
  const antes = JSON.stringify(copiaA) + JSON.stringify(copiaC);
  if (mutarArbol) mutarArbol(copiaA);
  if (mutarContratos) mutarContratos(copiaC);
  assert.notEqual(JSON.stringify(copiaA) + JSON.stringify(copiaC), antes,
    'la mutacion no cambio nada: el texto que buscaba ya no esta');
  return comprobar(copiaA, copiaC);
};

const sinEl = (lista, nombre) => lista.filter((f) => f !== nombre);

test('rojo 1: el contrato del peldano 1 renombrado en UN idioma, que es el defecto que D-108 nombra', () => {
  const r = correr(null, (c) => { c.ja = sinEl(c.ja, CONTRATO_DEL_PELDANO_1); });
  const suyos = r.hallazgos.filter((h) => h.comprobacion === 'A' && h.idioma === 'ja' && h.nombre === CONTRATO_DEL_PELDANO_1);
  assert.ok(suyos.length > 0, 'la guarda no vio el renombre del contrato del peldano 1 en japones');
  assert.ok(suyos.some((h) => h.archivo === 'docs/ja/EVOLUTIVO_CORRECTIVO.md'),
    'no nombro el documento cuyo prompt se queda sin las reglas minimas');
  assert.ok(r.hallazgos.every((h) => h.idioma === 'ja'), 'cayo por otra razon: hay hallazgos de otro idioma');
});

test('rojo 2: el contrato renombrado en los ocho arboles cae en los ocho', () => {
  const r = correr(null, (c) => { for (const i of Object.keys(c)) c[i] = sinEl(c[i], CONTRATO_DEL_PELDANO_1); });
  const idiomas = new Set(r.hallazgos.filter((h) => h.nombre === CONTRATO_DEL_PELDANO_1).map((h) => h.idioma));
  assert.equal(idiomas.size, 8, 'se esperaban los ocho idiomas, cayeron ' + [...idiomas].join(', '));
});

test('rojo 3: el puntero borrado del prompt del camino heredado', () => {
  for (const ruta of [CAMINO_HEREDADO[0], CAMINO_HEREDADO[6]]) {
    const r = correr((a) => { a[ruta] = a[ruta].replaceAll(CONTRATO_DEL_PELDANO_1, 'nada.md'); });
    const suyo = r.hallazgos.find((h) => h.comprobacion === 'B' && h.archivo === ruta);
    assert.ok(suyo, 'nadie vio que ' + ruta + ' se quedara sin el puntero: el prompt ya no copia '
      + 'las reglas, asi que sin el puntero el lector no tiene de donde sacarlas');
  }
});

test('rojo 4: un contrato que no existe en ningun idioma, nombrado por la prosa', () => {
  const r = correr((a) => { a['docs/ESCALERA_METODOLOGICA.md'] += '\nVer `peldano-25-inexistente.md`.\n'; });
  const suyo = r.hallazgos.find((h) => h.comprobacion === 'A' && h.nombre === 'peldano-25-inexistente.md');
  assert.ok(suyo, 'la guarda no vio un puntero a un contrato que no existe');
  assert.equal(suyo.archivo, 'docs/ESCALERA_METODOLOGICA.md');
  assert.equal(suyo.idioma, 'es');
});

test('rojo 5: la exencion que deja de saltear algo real tiene que caer sola (D-086)', () => {
  const r = correr((a) => {
    for (const f of Object.keys(a)) if (f.startsWith('prompts/')) a[f] = 'sin punteros';
  });
  assert.deepEqual(r.sinUso, ['prompts-generados'],
    'una exencion que ya no saltea nada es una guarda apagada que sigue dando verde');
});
