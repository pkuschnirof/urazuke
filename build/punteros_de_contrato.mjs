// El nombre de un contrato de peldano que un texto nombra tiene que RESOLVER (D-069, D-108,
// PND-149).
//
// Por que existe, medido el 2026-11-30. El prompt del camino heredado pedia el contrato de
// convivencia "con las ocho reglas del metodo" y las enumeraba, con el contrato ya en diez: el
// lector que lo pegaba escribia un contrato al que le faltaban dos reglas, y numeraba las cinco
// del legado de la (9) a la (13), asi que (9) y (10) significaban una cosa en el contrato del
// peldano 1 y otra en el archivo del lector. La salida que el dueno eligio es la que D-090 ya
// habia medido para el Anexo H: que la cifra no viva en la prosa. El prompt dejo de copiar las
// reglas y ahora manda al contrato del peldano 1 POR SU NOMBRE, que por D-108 es protocolo y no
// se traduce.
//
// Y eso cambia el riesgo de lugar: un puntero no se vence, pero se puede romper. El dia que un
// contrato se renombre, el prompt de los ocho idiomas va a mandar a un archivo que no existe y el
// lector se queda sin las reglas, que es peor que la cifra vieja. build/punteros_publicados.mjs
// VE el nombre --lo registro como sufijo que no es una clave-- y no puede comprobarlo, porque mira
// el publicado y no el arbol. Esta guarda es la contraparte de esa entrada.
//
// Lo que exige:
//   A. cada nombre de contrato de peldano (peldano-NN-<slug>.md) que un documento del universo
//      nombra existe en el arbol de contratos DE SU IDIOMA. El nombre es uno solo en los ocho
//      (D-108), asi que un renombre que la traduccion no siguio cae aca igual que un renombre que
//      nadie siguio.
//   B. el puntero de PND-149 sigue puesto: los ocho EVOLUTIVO_CORRECTIVO.md nombran el contrato
//      del peldano 1. Si alguien borra el puntero, el prompt se queda sin la unica fuente de las
//      reglas minimas y no lo nota nadie, porque A solo mira los punteros que estan.
//   C. las exenciones vuelven a medirse: cada una tiene que seguir salteando algo real. Una
//      exencion que ya no selecciona nada es una guarda apagada que sigue dando verde (D-086).
//
// Y su relacion con la otra guarda que mira punteros, dicha y no supuesta:
// build/prompts_didacticos.mjs ya exige en su comprobacion B que cada LECCION con prompt nombre su
// contrato y que ese archivo exista en el arbol de su idioma. No se duplica ni se saca de ahi: esa
// es por SECCION de los dos manuales --que el puntero ESTE donde el manual promete-- y esta es por
// NOMBRE sobre todo el universo. La que faltaba es esta: un nombre nombrado adentro de un prompt,
// en un documento que no es un manual.
//
// Lo que NO promete, dicho aca y no cuando falle:
//   - No lee lo que el contrato DICE. Que el contrato del peldano 1 siga trayendo las reglas
//      minimas lo exige su propio contrato y lo juzga una persona leyendo; aca solo se comprueba
//      que el archivo que el puntero nombra este.
//   - No mira los otros nombres de archivo de la prosa (ANEXO_HEURISTICAS.md, los artefactos que
//      el lector escribe como docs/WORKING_AGREEMENT.md). Los artefactos del lector NO existen en
//      este arbol a proposito, asi que exigirles que resuelvan seria pedir lo contrario de lo que
//      son. El universo de aca son los contratos, que son los archivos del metodo a los que un
//      prompt manda.
//
// Uso: node build/punteros_de_contrato.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { raiz, esLineaDeComandos } from './gates_lib.mjs';
import { idiomaDe } from './cuenta_de_reglas.mjs';

/**
 * El universo, ENUMERADO: todo .md versionado menos lo registrado aca con su razon (D-066). Se
 * lee del indice de git y NO se reusa el universo de build/cuenta_de_reglas.mjs, que es mas
 * chico a proposito: ahi los registros fechados estan exentos porque una cifra lleva las palabras
 * de su dia, y un PUNTERO de un registro fechado tiene que resolver igual -- si un contrato se
 * renombra, el cierre de un pendiente que lo nombra deja de llevar a ninguna parte. La lectura
 * del idioma de una ruta si se importa de ahi: es la misma y dos copias se desincronizan solas.
 * El HTML generado NO tiene entrada en el registro y no es un olvido: bajo docs/html hay 17 .md
 * --las copias publicadas de la evidencia de las dos corridas de practica-- y NINGUNO nombra un
 * contrato, asi que una exencion para ellos no saltearia nada y la comprobacion C la rechazo
 * cuando se escribio, que es el unico modo honesto de saber que una exencion sobra. Si algun dia
 * una de esas copias nombra un contrato, el hallazgo va a apuntar a la copia y el arreglo es en la
 * fuente, que es lo que dice la entrada de los prompts generados.
 */
export const EXENTOS = [
  { id: 'prompts-generados', que: /^prompts\//, razon: 'el corpus de prompts se extrae de los contratos (build/prompts.mjs): un puntero de ahi es el del contrato, y el arreglo es en el contrato.' },
];

const RE_CONTRATO = /peldano-\d\d-[a-z0-9-]+\.md/g;
/** Los ocho documentos del camino heredado, que son los que llevan el puntero de PND-149. */
export const CAMINO_HEREDADO = ['docs/EVOLUTIVO_CORRECTIVO.md', 'docs/en/EVOLUTIVO_CORRECTIVO.md',
  'docs/pt/EVOLUTIVO_CORRECTIVO.md', 'docs/fr/EVOLUTIVO_CORRECTIVO.md', 'docs/de/EVOLUTIVO_CORRECTIVO.md',
  'docs/it/EVOLUTIVO_CORRECTIVO.md', 'docs/ja/EVOLUTIVO_CORRECTIVO.md', 'docs/zh/EVOLUTIVO_CORRECTIVO.md'];
export const CONTRATO_DEL_PELDANO_1 = 'peldano-01-contrato-de-convivencia.md';

/** Funcion PURA: recibe el arbol leido y los contratos que hay por idioma. */
export function comprobar(arbol, contratos) {
  const hallazgos = [];
  const usada = new Set();
  let punteros = 0, revisados = 0;
  for (const [ruta, texto] of Object.entries(arbol)) {
    const exenta = EXENTOS.find((e) => e.que.test(ruta));
    if (exenta) { if (RE_CONTRATO.test(texto)) usada.add(exenta.id); RE_CONTRATO.lastIndex = 0; continue; }
    revisados++;
    const idioma = idiomaDe(ruta);
    for (const nombre of new Set(texto.match(RE_CONTRATO) ?? [])) {
      punteros++;
      if (!(contratos[idioma] ?? []).includes(nombre)) {
        hallazgos.push({ comprobacion: 'A', archivo: ruta, idioma, nombre });
      }
    }
  }
  for (const ruta of CAMINO_HEREDADO) {
    if (arbol[ruta] === undefined) continue;
    if (!arbol[ruta].includes(CONTRATO_DEL_PELDANO_1)) {
      hallazgos.push({ comprobacion: 'B', archivo: ruta, idioma: idiomaDe(ruta), nombre: CONTRATO_DEL_PELDANO_1 });
    }
  }
  const sinUso = EXENTOS.filter((e) => !usada.has(e.id)).map((e) => e.id);
  return { hallazgos, sinUso, punteros, documentos: revisados };
}

export function contratosDelArbol(ruta = raiz) {
  const por = {};
  for (const idioma of ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh']) {
    const dir = idioma === 'es' ? join(ruta, 'docs', 'peldanos') : join(ruta, 'docs', idioma, 'peldanos');
    por[idioma] = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
  }
  return por;
}

export function documentos(ruta = raiz) {
  return execFileSync('git', ['ls-files', '*.md'], { cwd: ruta, encoding: 'utf8' }).trim().split(/\r?\n/).filter(Boolean);
}

export function leerArbol(ruta = raiz) {
  const arbol = {};
  for (const f of documentos(ruta)) arbol[f] = readFileSync(join(ruta, f), 'utf8').replace(/\r/g, '');
  return { arbol, contratos: contratosDelArbol(ruta) };
}

export function analizar(ruta = raiz) {
  const { arbol, contratos } = leerArbol(ruta);
  return comprobar(arbol, contratos);
}

export function informe(r) {
  const l = [];
  for (const h of r.hallazgos) {
    l.push(h.comprobacion === 'A'
      ? '  [A] ' + h.archivo + ': nombra "' + h.nombre + '" y no existe en los contratos de ' + h.idioma
      : '  [B] ' + h.archivo + ': perdio el puntero al contrato del peldano 1 ("' + h.nombre + '"), que es de donde el prompt saca las reglas minimas');
  }
  for (const id of r.sinUso) l.push('  [C] la exencion "' + id + '" ya no saltea nada: o sobra, o el texto que la justificaba cambio de forma.');
  l.push('punteros de contrato: comprobado -- ' + r.punteros + ' punteros en ' + r.documentos + ' documentos del universo, '
    + CAMINO_HEREDADO.length + ' del camino heredado con su puntero exigido, ' + EXENTOS.length + ' exenciones con su razon, '
    + (r.sinUso.length ? r.sinUso.length + ' sin uso, ' : '') + r.hallazgos.length + ' hallazgos');
  return l.join('\n');
}

if (esLineaDeComandos(import.meta.url)) {
  const r = analizar();
  console.log(informe(r));
  process.exit(r.hallazgos.length + r.sinUso.length === 0 ? 0 : 1);
}
