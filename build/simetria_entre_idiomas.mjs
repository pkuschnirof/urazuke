// Una divergencia entre el castellano y una traduccion es un HALLAZGO, y el hallazgo no presume
// cual de los dos lados esta mal (D-120, PND-083).
//
// Por que existe, y lo pidio el dueno el 2026-11-01: "si eso no esta escrito en algun lado,
// escribilo". D-013 dice que el castellano es la fuente de verdad y que las siete traducciones lo
// siguen en el mismo commit, y toda la doctrina de las traducciones esta escrita en esa direccion.
// Lo que ninguna parte del metodo decia es que pasa CUANDO LA FUENTE SE EQUIVOCA: la regla de
// precedencia no se suspende, asi que propaga el error, y una traduccion que estaba bien queda
// registrada como la desviada. Mientras la verificacion sea "la traduccion coincide con el
// castellano", un error del castellano sale VERDE OCHO VECES.
//
// Los dos casos medidos, los dos de este repositorio y los dos encontrados por una persona
// leyendo:
//   1. README.md no listaba el Anexo H en su tabla y las SIETE traducciones si lo listaban, asi
//      que la fuente de verdad era la unica equivocada y las siete copias correctas parecian las
//      divergentes (D-061). Medido el 2026-12-03 sobre el arbol de 1a02cd3^: el README castellano
//      tenia 16 filas y no nombraba el anexo; los traducidos, 17 y si. Ese es el rojo deliberado
//      de esta guarda y vive en tests/simetria_entre_idiomas.test.mjs.
//   2. La ficha del glosario del Anexo H decia "cuarenta y cinco reglas" en seis de los ocho
//      idiomas, y los dos que la tenian BIEN eran el frances y el italiano -- el castellano, que
//      manda, la tenia mal. Ese caso NO se cubre aca y no es un olvido: lo cubre
//      build/cuenta_de_reglas.mjs desde D-090, cuya comprobacion A prohibe cualquier cifra de diez
//      o mas pegada al sustantivo de regla en los ocho idiomas, sin importar la direccion. Medirlo
//      dos veces seria una segunda copia de la misma guarda.
//
// Lo que exige:
//   A. LA SIMETRIA ESTRUCTURAL, EN LAS DOS DIRECCIONES, en tres dimensiones: la cantidad de
//      encabezados, la cantidad de filas de tabla y el CONJUNTO de documentos del metodo que cada
//      version nombra. La comparacion NO toma al castellano como patron: informa el reparto de las
//      ocho y deja la resolucion al dueno, que es la unica forma de que un error de la fuente no
//      salga verde. Es la forma que D-072 ya eligio para el vocabulario de la portada: cuando la
//      forma elegida no es la que el corpus usa, el corpus no se toca de callado.
//
//      La tercera dimension esta porque las dos primeras NO ALCANZAN, y esto se midio: en 1a02cd3^
//      las dos tablas tenian DIECISEIS filas, las mismas, y lo que difería era CUAL documento
//      nombraba cada fila -- el castellano tenia una para docs/EVALUACIONES_DE_IA.md donde el ingles
//      tenia la del Anexo H --. Una guarda de cuentas sola habria dado verde sobre el caso que la
//      justifica. El conjunto se restringe a los documentos del metodo que estan en los OCHO
//      arboles, y eso tambien se midio: asi salen cero divergencias sobre el arbol real, y sin la
//      restriccion aparecen dos, las dos legitimas -- la fila del README que la comprobacion B
//      explica, y el contraejemplo del contrato del peldano 2, donde cada idioma ilustra con SU
//      palabra el nombre que el metodo NO acepta ("un docs/GLOSARIO.md es, para la compuerta, un
//      archivo que no existe") mientras el nombre real, docs/GLOSSARY.md, es identico en los ocho.
//   B. LA EXPLICACION SE DERIVA, no se registra, y es SIMETRICA. Una fila que habla de un documento
//      del metodo que no esta en los ocho arboles esta legitimamente ausente de las versiones que
//      no lo tienen --ponerla seria publicar un puntero colgante (D-069)-- y por lo tanto se
//      descuenta DONDE ESTE. Medido el 2026-12-03: es el unico caso del arbol real, la fila del
//      README castellano para docs/EVALUACIONES_DE_IA.md, que no esta traducido. Derivarlo en vez
//      de registrarlo es lo que impide que la exencion tape el caso de D-061, que es la MISMA forma
//      con el documento existiendo en los ocho.
//   C. SIMETRIA DEL REGISTRO. Toda exencion tiene que seguir salteando algo real (D-086).
//
// Lo que NO promete, dicho aca y no cuando falle:
//   - No compara PROSA. Que un parrafo diga lo mismo en los ocho idiomas no lo puede verificar
//     ningun programa, y pretenderlo seria el defecto que CQ-19.3 persigue. Lo que se compara es
//     la forma: los encabezados y las filas, que es donde cayeron los dos casos medidos.
//   - No compara los nombres de archivo que NO son documentos del metodo: los artefactos que el
//     lector escribe (docs/PROJECT.md, docs/CODE_QUALITY.md) no existen en ningun arbol a
//     proposito, asi que exigirles simetria seria pedir lo contrario de lo que son.
//   - No mira los documentos que no estan en los ocho arboles. Lo que no se compara se CUENTA y el
//     informe lo dice, para que un verde no se lea como un universo mas grande del que es.
//
// Uso: node build/simetria_entre_idiomas.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, esLineaDeComandos } from './gates_lib.mjs';

export const IDIOMAS = ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh'];

/** El encabezado de seccion de un documento: de dos a cuatro almohadillas. */
export const encabezados = (texto) => texto.split('\n').filter((l) => /^#{2,4}\s/.test(l)).length;

/** Las filas de tabla, sin la linea de guiones que separa el encabezado del cuerpo. */
export const filasDeTabla = (texto) => texto.split('\n')
  .filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l));

/** Los documentos del metodo que una fila nombra. En mayusculas, que es como los nombra el corpus. */
export const documentosNombrados = (linea) => [...new Set([...linea.matchAll(/([A-Z][A-Z0-9_]+\.md)/g)].map((m) => m[1]))];

/**
 * Lo que esta guarda NO compara, con su razon escrita. Arranca vacio, y eso se midio: con la
 * explicacion de la comprobacion B derivada, los 35 grupos del arbol salen en cero hallazgos sin
 * una sola exencion. Una exencion escrita por si las dudas es lo que D-086 dejo prohibido.
 */
export const EXENTOS = [];

/**
 * Los grupos: cada documento con las ocho rutas donde su version vive. ENUMERADO por recorrido
 * del arbol castellano (D-064), que es la fuente, y no por una lista a mano que se queda atras.
 */
export function gruposDe(ruta = raiz) {
  const grupos = [];
  const agregar = (nombre, rutaDe) => grupos.push({ nombre, rutaDe });
  for (const f of readdirSync(join(ruta, 'docs')).filter((x) => x.endsWith('.md'))) {
    agregar('docs/' + f, (i) => (i === 'es' ? join('docs', f) : join('docs', i, f)));
  }
  agregar('README.md', (i) => (i === 'es' ? 'README.md' : join('docs', i, 'README.md')));
  const pel = join(ruta, 'docs', 'peldanos');
  if (existsSync(pel)) {
    for (const f of readdirSync(pel).filter((x) => x.endsWith('.md'))) {
      agregar('docs/peldanos/' + f, (i) => (i === 'es' ? join('docs', 'peldanos', f) : join('docs', i, 'peldanos', f)));
    }
  }
  return grupos;
}

/**
 * La medida de una version. `sobreUnDocumentoQueNoEstaEnLosOcho` dice si una fila habla de un
 * documento DEL METODO -- existe en el arbol castellano, que es la fuente -- que NO existe en los
 * ocho arboles. Esa fila esta legitimamente ausente de las versiones que no tienen el documento,
 * porque ponerla seria publicar un puntero colgante (D-069), y por eso se descuenta DONDE ESTE: el
 * descuento es simetrico o no sirve.
 *
 * Las dos formas que esta condicion tuvo que descartar, medidas el 2026-12-03 y escritas para que
 * nadie las reintroduzca:
 *   - "el documento no esta en ESTE arbol" descontaba 156 filas, porque los contratos nombran los
 *     artefactos que el LECTOR escribe (docs/PROJECT.md, docs/CODE_QUALITY.md) y esos no existen en
 *     NINGUN arbol a proposito. De ahi la exigencia de que el documento este en el castellano.
 *   - "el documento no esta en el arbol de este idioma" descontaba solo del lado de las
 *     traducciones --en el castellano la condicion es falsa por construccion-- y eso INVENTABA dos
 *     hallazgos: la escalera y el camino heredado tienen 77 y 28 filas en los ocho, iguales, y
 *     salian como divergentes porque el descuento le sacaba filas a siete de las ocho versiones.
 *     Una explicacion que no es simetrica no explica: desplaza.
 */
export function medir(texto, fueraDeLosOcho, esDeLosOcho = () => false) {
  const filas = filasDeTabla(texto);
  const descontadas = filas.filter((l) => {
    const nombrados = documentosNombrados(l);
    return nombrados.length > 0 && nombrados.some((d) => fueraDeLosOcho(d));
  });
  return {
    encabezados: encabezados(texto),
    filas: filas.length - descontadas.length,
    descontadas: descontadas.length,
    nombrados: [...new Set(documentosNombrados(texto).filter(esDeLosOcho))].sort(),
  };
}

/**
 * Funcion PURA. `arbol` es { grupo: { idioma: texto } } y `fueraDeLosOcho` es (documento) -> bool.
 */
export function comprobar(arbol, fueraDeLosOcho, esDeLosOcho = () => false) {
  const hallazgos = [];
  const usada = new Set();
  let comparados = 0, incompletos = 0, descontadas = 0;
  for (const [grupo, versiones] of Object.entries(arbol)) {
    if (IDIOMAS.some((i) => versiones[i] === undefined)) { incompletos += 1; continue; }
    const exenta = EXENTOS.find((e) => e.cuando({ grupo }));
    if (exenta) { usada.add(exenta.id); continue; }
    comparados += 1;
    const medidas = {};
    for (const i of IDIOMAS) {
      medidas[i] = medir(versiones[i], fueraDeLosOcho, esDeLosOcho);
      descontadas += medidas[i].descontadas;
    }
    for (const dimension of ['encabezados', 'filas']) {
      const valores = IDIOMAS.map((i) => medidas[i][dimension]);
      if (new Set(valores).size === 1) continue;
      hallazgos.push({
        grupo,
        dimension,
        reparto: Object.fromEntries(IDIOMAS.map((i, n) => [i, valores[n]])),
      });
    }
    // La tercera dimension: el conjunto de documentos del metodo que cada version nombra. Se
    // informa contra la UNION de las ocho, que es lo que permite leer el hallazgo sin que ninguna
    // de las ocho quede puesta de patron.
    const conjuntos = IDIOMAS.map((i) => medidas[i].nombrados.join(','));
    if (new Set(conjuntos).size > 1) {
      const union = [...new Set(IDIOMAS.flatMap((i) => medidas[i].nombrados))].sort();
      hallazgos.push({
        grupo,
        dimension: 'documentos nombrados',
        union,
        reparto: Object.fromEntries(IDIOMAS.map((i) => [i,
          union.filter((d) => !medidas[i].nombrados.includes(d))])),
      });
    }
  }
  const sinUso = EXENTOS.filter((e) => !usada.has(e.id)).map((e) => e.id);
  return { hallazgos, sinUso, comparados, incompletos, descontadas };
}

/**
 * documento -> ?es un documento DEL METODO que NO esta en los ocho arboles? Derivado del arbol: del
 * castellano, que es la fuente, sale que el documento es del metodo; de los otros siete, que
 * alguno no lo tiene. Un artefacto que el lector escribe no esta en el castellano y por lo tanto
 * no es ninguno de los dos.
 */
export function arbolesDe(ruta = raiz) {
  const por = {};
  for (const i of IDIOMAS) {
    const dir = i === 'es' ? join(ruta, 'docs') : join(ruta, 'docs', i);
    por[i] = new Set(existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : []);
  }
  return por;
}

export const fueraDeLosOcho = (por) => (documento) => por.es.has(documento)
  && IDIOMAS.some((i) => !(por[i] ?? new Set()).has(documento));

/**
 * documento -> ?es un documento del metodo que esta en los OCHO arboles? Es el universo de la
 * tercera dimension, y la restriccion no es comodidad: sin ella la dimension encuentra dos
 * divergencias legitimas y pide una exencion por cada una, que es lo que D-086 dejo prohibido.
 */
export const esDeLosOcho = (por) => (documento) => IDIOMAS.every((i) => (por[i] ?? new Set()).has(documento));

export function leerArbol(ruta = raiz) {
  const arbol = {};
  for (const { nombre, rutaDe } of gruposDe(ruta)) {
    arbol[nombre] = {};
    for (const i of IDIOMAS) {
      const p = join(ruta, rutaDe(i));
      if (existsSync(p)) arbol[nombre][i] = readFileSync(p, 'utf8').replace(/\r/g, '');
    }
  }
  return arbol;
}

export const analizar = (ruta = raiz) => {
  const por = arbolesDe(ruta);
  return comprobar(leerArbol(ruta), fueraDeLosOcho(por), esDeLosOcho(por));
};

export function informe(r) {
  const l = [];
  const sinPresumir = '. Es un hallazgo y NO dice cual de los lados esta mal: puede ser la '
    + 'traduccion la que se desvio o el castellano el que se equivoco, y lo resuelve el dueno (D-120).';
  for (const h of r.hallazgos) {
    if (h.dimension === 'documentos nombrados') {
      l.push('  [A] ' + h.grupo + ': las ocho versiones no nombran los mismos documentos del metodo -- '
        + IDIOMAS.filter((i) => h.reparto[i].length).map((i) => i + ' no nombra ' + h.reparto[i].join(' ')).join('; ')
        + ' (de los ' + h.union.length + ' que la union de las ocho nombra)' + sinPresumir);
      continue;
    }
    l.push('  [A] ' + h.grupo + ': las ocho versiones no llevan la misma cantidad de ' + h.dimension
      + ' -- ' + IDIOMAS.map((i) => i + ' ' + h.reparto[i]).join(', ') + sinPresumir);
  }
  for (const id of r.sinUso) {
    l.push('  [C] la exencion "' + id + '" ya no saltea ningun grupo: o sobra, o el texto que la justificaba cambio de forma.');
  }
  l.push('simetria entre idiomas: comprobado -- ' + r.comparados + ' documentos con sus ocho versiones, '
    + r.incompletos + ' sin las ocho y por lo tanto no comparados, ' + r.descontadas
    + ' filas descontadas por hablar de un documento del metodo que no esta en los ocho arboles, '
    + EXENTOS.length + ' exenciones con su razon, '
    + (r.sinUso.length ? r.sinUso.length + ' sin uso, ' : '') + r.hallazgos.length + ' hallazgos');
  return l.join('\n');
}

if (esLineaDeComandos(import.meta.url)) {
  const r = analizar();
  console.log(informe(r));
  process.exit(r.hallazgos.length + r.sinUso.length === 0 ? 0 : 1);
}
