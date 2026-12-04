// La secuencia de numeros de un prompt traducido es la del ingles (D-119, PND-081).
//
// Por que existe, medido el 2026-11-01. El prompt inicial de la estacion del contrato de
// convivencia heredado enumera las cinco reglas que existen porque un modelo frente a codigo
// ajeno reescribe: en ingles y en seis traducciones van (7) a (11). El bloque CHINO las numeraba
// (8), (11), (7), (12) y (13) -- desordenadas, con dos numeros que ningun otro idioma tenia y con
// el 9 y el 10 ausentes. Estaba asi desde que la traduccion existe. Un lector chino que obedece el
// prompt escribe un contrato cuyas reglas se llaman 7, 8, 11, 12 y 13 y le pide al dueno que
// acepte "las reglas 1 a 13" cuando hay once; y si pregunta por la regla 9, no existe. Es dano
// silencioso causado por la traduccion, y le pasa al lector que OBEDECE (D-075, mismo patron).
//
// Por que ninguna guarda lo veia. build/prompts.mjs exige que la pieza INGLESA sea identica byte a
// byte en las ocho versiones, que es lo que la vuelve una sola pieza, y no mira la numeracion de
// los bloques traducidos, que son prosa de cada idioma. La compuerta no mentia: hacia exactamente
// lo que dice y estuvo verde con razon. La que mentia es la frase con la que la citamos -- "las
// ocho versiones dicen lo mismo" --, que afirma sobre los bloques traducidos una propiedad que
// ningun instrumento miraba. Es CQ-19.3 en su forma mas incomoda, porque el universo declarado y
// el universo citado se separaron en el repositorio que escribio la regla.
//
// Lo que exige:
//   A. LA SECUENCIA. Para cada prompt del universo, el bloque de traduccion que lo sigue lleva los
//      MISMOS numeros, en el MISMO orden, que la pieza inglesa. No "los mismos numeros": el mismo
//      orden, porque el desorden chino tenia cuatro de los cinco valores y el lector igual se
//      quedaba sin la regla 9.
//   B. LA LECTURA DE LOS ANCHOS, y lo que hoy guarda esta MEDIDO y no supuesto. El chino y el
//      japones escriben los parentesis en forma ancha, y los digitos pueden escribirse anchos
//      tambien. Medido el 2026-12-03 sobre el universo entero: 66 numeros entre parentesis anchos
//      en 17 archivos y CERO digitos anchos. O sea que esta mitad de la lectura no atrapa nada hoy
//      y entra igual, porque `\d` de JavaScript es ASCII y solo ASCII: el dia que una traduccion
//      escriba un digito ancho, una guarda sin normalizar no veria ese numero y daria VERDE
//      informando que las secuencias coinciden. Un verde sobre un universo que se vacio en
//      silencio es el defecto de D-086, y es mas barato cubrirlo ahora que medirlo despues.
//   C. SIMETRIA DEL REGISTRO. Toda exencion tiene que seguir salteando algo real. Una exencion que
//      ya no selecciona nada es una guarda apagada sobre un texto que cambio de forma, y no se
//      nota nunca porque sigue dando verde.
//
// Lo que NO promete, dicho aca y no cuando falle:
//   - No ve un desfase que esta en las OCHO versiones. Medido el 2026-11-30 y es la razon por la
//     que PND-081 siguio abierta un mes: el prompt del camino heredado quedo pidiendo "las ocho
//     reglas del metodo" con el contrato ya en diez, identico en los ocho archivos. Cuando la
//     pieza inglesa es la que esta mal, la traduccion la sigue y esta guarda informa que coinciden,
//     que es la verdad. Eso lo cubre build/punteros_de_contrato.mjs, que saco la cifra del prompt.
//   - No lee lo que el numero SIGNIFICA. Un bloque que lleva los mismos numeros en el mismo orden
//     y les atribuye otra regla pasa, y lo juzga una persona leyendo.
//   - No mira los numeros de la prosa que rodea al prompt: el universo son los bloques de cita,
//     que es donde vive la pieza que viaja a los ocho idiomas.
//   - No compara nada en el arbol INGLES, y no es un hueco: ahi el prompt ya esta en el idioma del
//     lector y no lleva bloque de traduccion al lado. Es la cuenta que el informe publica como
//     "prompts sin bloque traducido", y el 2026-12-03 son 73, los 73 del ingles y ninguno de los
//     otros siete arboles. Se dice porque una cuenta de pares que no cierra con la de prompts se
//     lee como una guarda que dejo algo afuera.
//
// Uso: node build/numeros_del_prompt.mjs
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { raiz, esLineaDeComandos } from './gates_lib.mjs';
import { bloquesDeCita, archivosDe } from './forma_de_la_pregunta.mjs';

export const IDIOMAS = ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh'];

/**
 * Las formas anchas que el chino y el japones usan donde el latino usa ASCII. Es un mapa y no un
 * rango de codepoints a proposito: lo que se normaliza queda enumerado, que es lo que permite
 * leer de un vistazo que no se esta tocando nada mas que la puntuacion y los digitos.
 */
export const ANCHOS = {
  '（': '(', '）': ')', '［': '[', '］': ']', '　': ' ',
  '０': '0', '１': '1', '２': '2', '３': '3', '４': '4',
  '５': '5', '６': '6', '７': '7', '８': '8', '９': '9',
};

export const normalizarAnchos = (s) => s.replace(/[（）［］　０-９]/g, (c) => ANCHOS[c] ?? c);

/** La secuencia de numeros de un texto, en orden de aparicion. Los digitos, no los deletreos. */
export const secuenciaDe = (texto) => [...normalizarAnchos(texto).matchAll(/\d+/g)].map((m) => m[0]);

/**
 * Lo que esta guarda NO compara, con su razon escrita. Es un registro y no una condicion
 * escondida (D-066), y la comprobacion C exige que cada entrada siga salteando algo real.
 *
 * Esta vacio, y eso se midio antes de escribirlo: los 511 pares prompt/traduccion de los ocho
 * idiomas comparan sin un solo acierto falso el 2026-12-03. Una exencion escrita por si las dudas
 * es exactamente lo que D-086 dejo prohibido, asi que el registro arranca vacio y la primera
 * entrada va a tener que traer el par que la justifica.
 */
export const EXENTOS = [];

/** Funcion PURA: recibe { idioma: [{ ruta, texto }] } y devuelve los hallazgos. */
export function comprobar(arbol) {
  const hallazgos = [];
  const usada = new Set();
  let pares = 0, sinTraduccion = 0, archivos = 0;
  for (const [idioma, lista] of Object.entries(arbol)) {
    for (const { ruta, texto } of lista) {
      archivos += 1;
      const bloques = bloquesDeCita(texto);
      for (let i = 0; i < bloques.length; i += 1) {
        if (bloques[i].etiqueta) continue;
        const traduccion = bloques[i + 1];
        if (!traduccion || !traduccion.etiqueta) { sinTraduccion += 1; continue; }
        const exenta = EXENTOS.find((e) => e.cuando({ idioma, ruta, bloque: i + 1 }));
        if (exenta) { usada.add(exenta.id); continue; }
        pares += 1;
        const original = secuenciaDe(bloques[i].texto);
        const copia = secuenciaDe(traduccion.texto);
        if (original.join(',') === copia.join(',')) continue;
        hallazgos.push({
          idioma, ruta, bloque: i + 1, etiqueta: traduccion.etiqueta,
          original, copia,
          faltan: original.filter((n) => !copia.includes(n)),
          sobran: copia.filter((n) => !original.includes(n)),
        });
      }
    }
  }
  const sinUso = EXENTOS.filter((e) => !usada.has(e.id)).map((e) => e.id);
  return { hallazgos, sinUso, pares, sinTraduccion, archivos };
}

export function leerArbol(ruta = raiz) {
  const arbol = {};
  for (const idioma of IDIOMAS) {
    arbol[idioma] = archivosDe(idioma).map((f) => ({
      ruta: relative(ruta, f).replace(/\\/g, '/'),
      texto: readFileSync(f, 'utf8').replace(/\r/g, ''),
    }));
  }
  return arbol;
}

export const analizar = (ruta = raiz) => comprobar(leerArbol(ruta));

export function informe(r) {
  const l = [];
  for (const h of r.hallazgos) {
    l.push('  [A] ' + h.ruta + ' bloque ' + h.bloque + ' (traduccion [' + h.etiqueta + ']): el prompt lleva '
      + h.original.join(' ') + ' y la traduccion lleva ' + h.copia.join(' ')
      + (h.faltan.length ? '; le faltan ' + h.faltan.join(' ') : '')
      + (h.sobran.length ? '; tiene de mas ' + h.sobran.join(' ') : '')
      + (!h.faltan.length && !h.sobran.length ? '; son los mismos numeros en otro orden' : ''));
  }
  for (const id of r.sinUso) {
    l.push('  [C] la exencion "' + id + '" ya no saltea ningun par: o sobra, o el texto que la justificaba cambio de forma.');
  }
  l.push('numeros del prompt: comprobado -- ' + r.pares + ' pares prompt/traduccion en ' + r.archivos
    + ' archivos de ' + IDIOMAS.length + ' idiomas, ' + r.sinTraduccion + ' prompts sin bloque traducido al lado, '
    + EXENTOS.length + ' exenciones con su razon, '
    + (r.sinUso.length ? r.sinUso.length + ' sin uso, ' : '') + r.hallazgos.length + ' hallazgos');
  return l.join('\n');
}

if (esLineaDeComandos(import.meta.url)) {
  const r = analizar();
  console.log(informe(r));
  process.exit(r.hallazgos.length + r.sinUso.length === 0 ? 0 : 1);
}
