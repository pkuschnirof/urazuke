// El puntero al contrato de un peldano resuelve: los verdes de la guarda (D-069, D-108, PND-149).
//
// Lo que estas pruebas afirman es lo que la guarda puede afirmar y nada mas. La ultima pone por
// escrito, ejecutable, el limite que la cabecera declara: la guarda comprueba que el archivo este,
// no que diga lo que el texto que lo nombra dice que dice. Nadie puede leer "0 hallazgos" como
// "el contrato del peldano 1 trae las reglas minimas"; eso lo juzga una persona leyendo.
//
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  analizar, comprobar, leerArbol, contratosDelArbol, documentos,
  CAMINO_HEREDADO, CONTRATO_DEL_PELDANO_1, EXENTOS,
} from '../build/punteros_de_contrato.mjs';

const IDIOMAS = ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh'];

test('el arbol commiteado no tiene ningun puntero de contrato colgante', () => {
  const r = analizar();
  assert.deepEqual(r.hallazgos, [], 'hay punteros a contratos que no existen');
  assert.deepEqual(r.sinUso, [], 'hay exenciones que ya no saltean nada');
  assert.ok(r.punteros > 500, 'se esperaban mas de 500 punteros en el universo, hay ' + r.punteros);
});

test('los ocho documentos del camino heredado nombran el contrato del peldano 1', () => {
  const { arbol } = leerArbol();
  assert.equal(CAMINO_HEREDADO.length, IDIOMAS.length);
  for (const ruta of CAMINO_HEREDADO) {
    assert.ok(arbol[ruta] !== undefined, 'falta del universo: ' + ruta);
    assert.ok(arbol[ruta].includes(CONTRATO_DEL_PELDANO_1),
      ruta + ' no nombra el contrato del peldano 1, que es de donde su prompt saca las reglas minimas');
  }
});

test('el contrato que ese puntero nombra existe en los ocho arboles, con el mismo nombre', () => {
  const contratos = contratosDelArbol();
  for (const idioma of IDIOMAS) {
    assert.ok(contratos[idioma].includes(CONTRATO_DEL_PELDANO_1),
      'el contrato del peldano 1 no esta en los contratos de ' + idioma
      + ': el nombre es protocolo y viaja igual en los ocho (D-108)');
  }
});

test('el universo es el indice de git y no el disco, e incluye los registros fechados', () => {
  const u = documentos();
  assert.ok(u.includes('docs/PENDING.md'), 'el registro de pendientes tiene que estar: un puntero '
    + 'de un cierre tiene que resolver igual que uno de un contrato');
  assert.ok(u.includes('docs/DECISIONES.md'));
  const generados = u.filter((f) => f.startsWith('docs/html/'));
  assert.ok(generados.length > 0, 'bajo docs/html hay .md publicados (la evidencia de practica) y entran');
  const { arbol } = leerArbol();
  assert.ok(generados.every((f) => !/peldano-\d\d-[a-z0-9-]+\.md/.test(arbol[f])),
    'una copia generada nombra un contrato: ahora si hace falta su entrada en el registro, '
    + 'y el arreglo va en la fuente y no en la copia');
  assert.equal(EXENTOS.length, 1, 'el registro de exenciones cambio sin que nadie lo mire');
});

test('la guarda NO promete nada sobre lo que el contrato dice: un contrato vacio sigue en verde', () => {
  const { arbol, contratos } = leerArbol();
  const copia = { ...arbol };
  copia['docs/peldanos/' + CONTRATO_DEL_PELDANO_1] = '';
  const r = comprobar(copia, contratos);
  assert.deepEqual(r.hallazgos, [], 'esta guarda mira que el archivo este, no que diga algo');
});
