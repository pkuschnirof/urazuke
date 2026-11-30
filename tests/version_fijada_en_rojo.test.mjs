// Los rojos deliberados de la guarda de la version fijada (D-068, PND-055).
//
// Por que existe. Es la regla de este repositorio y la leccion que ya costo cuatro veces: una
// comprobacion que nadie vio caer no demuestra que guarde nada. Asi que cada comprobacion de
// build/version_fijada.mjs se alimenta aca con un arbol mutilado a proposito y tiene que caer
// nombrando lo suyo.
//
// Se muta el INSUMO, no el programa: las comprobaciones son puras, asi que la mutacion es una
// copia del arbol real con una cosa cambiada. Nada de esto toca el disco. Los rojos del
// VALIDADOR --procedencia ausente, procedencia inventada, contrato de fijacion mutilado--
// viven en tests/gates_validador_en_rojo.test.mjs, que es donde estan todos los suyos.
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TOKEN,
  prosaQueNoNombraLaFijacion,
  sinProcedencia,
  diferencial,
  compararVersiones,
  evaluadoresQueTraban,
  leerArbol,
} from '../build/version_fijada.mjs';

const arbol = leerArbol();

const conTextoCambiado = (textos, idioma, cual, f) => ({
  ...textos,
  [idioma]: { ...textos[idioma], [cual]: f === null ? undefined : f(textos[idioma][cual]) },
});

test('el token es el identificador del dato, en ingles, y viaja identico en los ocho', () => {
  assert.equal(TOKEN, 'catalog_version');
});

test('rojo 1: el documento principal de UN idioma deja de nombrar la fijacion', () => {
  // El japones a proposito: es el idioma donde una revision a ojo no ve el agujero.
  const mutado = conTextoCambiado(arbol.textosPorIdioma, 'ja', 'principal', (t) =>
    t.split(TOKEN).join('version_del_catalogo'),
  );
  assert.deepEqual(prosaQueNoNombraLaFijacion(mutado), ['ja/principal: no nombra catalog_version']);
});

test('rojo 2: el contrato del peldano 2 de UN idioma deja de nombrarla', () => {
  const mutado = conTextoCambiado(arbol.textosPorIdioma, 'zh', 'contrato', (t) => t.split(TOKEN).join('la version'));
  assert.deepEqual(prosaQueNoNombraLaFijacion(mutado), ['zh/contrato: no nombra catalog_version']);
});

test('rojo 3: un texto que no se pudo leer es hallazgo y no salteo', () => {
  const mutado = conTextoCambiado(arbol.textosPorIdioma, 'de', 'contrato', null);
  assert.deepEqual(prosaQueNoNombraLaFijacion(mutado), ['de/contrato (no se pudo leer)']);
});

test('rojo 4: el castellano tambien cuenta, que es donde ya paso lo contrario', () => {
  // Los siete README traducidos listaban el Anexo H y la fuente de verdad no (D-061). La
  // guarda no privilegia al castellano por ser la fuente: lo revisa igual que a los otros.
  const mutado = conTextoCambiado(arbol.textosPorIdioma, 'es', 'principal', (t) => t.split(TOKEN).join('la version'));
  assert.deepEqual(prosaQueNoNombraLaFijacion(mutado), ['es/principal: no nombra catalog_version']);
});

test('rojo 5: una entrada agregada a la que le falta la procedencia sale nombrada', () => {
  const mutadas = arbol.entradas.map((e) => (e.que === 'docs/PROFILES.md' ? { ...e, since_version: null } : e));
  const faltan = sinProcedencia(mutadas);
  assert.equal(faltan.length, 1);
  assert.match(faltan[0], /^step:2\.artifacts\[\d+\]$/);
});

test('rojo 6: la comparacion de versiones no es alfabetica', () => {
  // El rojo que importa: con comparacion de cadenas, "2026.10.9" > "2026.10.10" y el
  // diferencial de un upgrade saldria vacio justo cuando hay trabajo que mirar.
  assert.equal(compararVersiones('2026.10.10', '2026.10.9'), 1);
  assert.equal(compararVersiones('2026.10.9', '2026.10.10'), -1);
  assert.equal(compararVersiones('2026.10.7', '2026.10.7'), 0);
  assert.equal(compararVersiones('2027.1.1', '2026.12.9'), 1);
  const entradas = [{ donde: 'x', que: 'x', since_schema: 2, since_version: '2026.10.10' }];
  assert.equal(diferencial(entradas, '2026.10.9', '2026.10.10').length, 1);
});

test('rojo 7: el diferencial no incluye lo que entro EN la version fijada', () => {
  const entradas = [
    { donde: 'a', que: 'a', since_schema: 2, since_version: '2026.10.4' },
    { donde: 'b', que: 'b', since_schema: 2, since_version: '2026.10.5' },
  ];
  assert.deepEqual(diferencial(entradas, '2026.10.4', '2026.10.5').map((e) => e.que), ['b']);
  assert.deepEqual(diferencial(entradas, '2026.10.3', '2026.10.4').map((e) => e.que), ['a']);
});

test('rojo 8: un evaluador requerido nuevo sale nombrado con el peldano que traba', () => {
  // Es el caso que todavia no ocurrio entre dos versiones publicadas y va a ocurrir: la
  // guarda tiene que nombrar el peldano, no contar.
  const pasos = structuredClone(arbol.pasos);
  pasos.find((p) => p.num === 9).evaluators.push({ name: 'heuristics', since_schema: 2, since_version: '2026.10.7', required: true });
  assert.deepEqual(evaluadoresQueTraban(pasos, '2026.10.6', '2026.10.7'), [
    { peldano: 9, evaluador: 'heuristics', since_version: '2026.10.7' },
  ]);
  // Y uno que no es requerido avisa pero no traba: la distincion es del dato, no de la guarda.
  const sueltos = structuredClone(arbol.pasos);
  sueltos.find((p) => p.num === 9).evaluators.push({ name: 'heuristics', since_schema: 2, since_version: '2026.10.7', required: false });
  assert.deepEqual(evaluadoresQueTraban(sueltos, '2026.10.6', '2026.10.7'), []);
});

test('rojo 10: una REGLA agregada sin procedencia sale nombrada, y el diferencial la cuenta', () => {
  // UX-28 fue la primera regla que el metodo agrego despues de que existiera la maquinaria de la
  // fijacion, y el diferencial la omitia porque solo miraba pasos, estaciones y evaluadores. Este
  // rojo es el que impide que vuelva a omitirla: muta la regla y tiene que caer nombrandola.
  const sinVersion = arbol.entradas.map((e) => (e.que === 'UX-28' ? { ...e, since_version: null } : e));
  // El indice se DERIVA: una regla nueva antes de UX-28 lo mueve, y un numero a mano aca se
  // vuelve falso solo el dia que entra una regla, que es justo el dia que este rojo importa.
  const donde = arbol.entradas.find((e) => e.que === 'UX-28').donde;
  assert.deepEqual(sinProcedencia(sinVersion), [donde]);
  assert.match(donde, /^catalog\.rules\[\d+\]$/, 'y el lugar que nombra es la regla en el catalogo');
  const reglas = arbol.entradas.filter((e) => e.donde.startsWith('catalog.rules'));
  assert.deepEqual(reglas.map((e) => e.que + '@' + e.since_version),
    ['CQ-19@2026.10.12', 'CQ-20@2026.10.12', 'CQ-21@2026.10.16', 'CQ-22@2026.10.17', 'CQ-23@2026.10.17',
      'CQ-24@2026.10.17', 'CQ-25@2026.10.18', 'CQ-26@2026.10.20', 'UX-28@2026.10.8', 'UX-29@2026.10.19',
      'UX-30@2026.10.20', 'UX-31@2026.10.21', 'CQ-27@2026.10.21', 'CQ-28@2026.10.21', 'CQ-29@2026.10.21',
      'CQ-30@2026.10.21', 'CQ-31@2026.10.22', 'CQ-32@2026.10.22'],   // las cinco de la version colapsada (D-103, D-105), la del riesgo aceptado (D-109) y la de la cifra medida (D-110)
    'la regla esta en las entradas agregadas: si no estuviera, un upgrade no la contaria');
  assert.ok(diferencial(arbol.entradas, '2026.10.7', '2026.10.8').some((e) => e.que === 'UX-28'),
    'y el diferencial del salto que la trae la nombra');
});

test('rojo 9: con el arbol real todas las mutaciones de arriba caen de a una, no en bloque', () => {
  // Un verde del arbol real es la unica manera de saber que los rojos de arriba son rojos de
  // la mutacion y no del estado del repositorio.
  assert.deepEqual(prosaQueNoNombraLaFijacion(arbol.textosPorIdioma), []);
  assert.deepEqual(sinProcedencia(arbol.entradas), []);
});
