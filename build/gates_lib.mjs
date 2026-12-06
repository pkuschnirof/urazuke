// Pieza compartida de las compuertas: lee las fuentes de gates/, extrae del Anexo H
// el enunciado de cada regla (una sola copia del texto, D-044), arma el payload
// publicable y calcula su huella de contenido.
//
// El enunciado publicado sale de la version INGLESA del anexo (D-051: el nivel de
// datos es ingles, porque no es parte del corpus traducido y traducir para el usuario
// final es trabajo del consumidor). La version castellana sigue siendo la fuente de
// verdad del metodo, y el validador exige que las dos lleven las mismas reglas con las
// mismas severidades.
//
// La usan build/gates_validate.mjs, build/gates_api.mjs, build/gates_doc.mjs,
// build/gates_reference.mjs y las pruebas de tests/.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';

export const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

const leer = (rel) => JSON.parse(readFileSync(join(raiz, rel), 'utf8'));

/** Las siete fuentes de gates/, mas el congelado de la base. */
export function cargarFuentes() {
  return {
    catalog: leer('gates/catalog.json'),
    schema: leer('gates/schema.json'),
    evaluators: leer('gates/evaluators.json'),
    steps: leer('gates/steps.json'),
    stations: leer('gates/stations.json'),
    heuristics: leer('gates/heuristics.json'),
    adapters: leer('gates/adapters.json'),
    baseline: leer('gates/baseline.json'),
  };
}

/* ------------------------------------------------------------------ *
 * Extraccion del Anexo H
 * ------------------------------------------------------------------ */

const sinTildes = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
export const idFamilia = (etiqueta) => sinTildes(etiqueta).trim().toLowerCase().replace(/\s+/g, '_');

/** Las dos versiones del anexo: la publicada (en) y la fuente de verdad (es). */
export const ANEXOS = { en: 'docs/en/ANEXO_HEURISTICAS.md', es: 'docs/ANEXO_HEURISTICAS.md' };

// La interfaz de datos: la base canonica y, bajo ella, UNA CARPETA POR RECURSO con un
// archivo por version publicada. La direccion viva sirve siempre lo vigente, asi que quien
// la apunta se actualiza en silencio y la huella le cambia abajo de los pies (PND-008); la
// direccion inmutable devuelve una version y solo esa, para siempre, sin purga.
//
// Es una carpeta por RECURSO y no una por version, y la razon es que cada recurso declara
// su propia linea de version: hoy el catalogo va en 2026.10.10 y el corpus de prompts en
// 2026.10.6, asi que una carpeta /api/2026.10.10/ con los dos adentro nombraria con la
// version de uno el contenido del otro. Una sola copia de la forma, aca.
export const BASE_API = 'https://yujin.app/urazuke/api/';
export const CARPETA_INMUTABLE = { 'gates.json': 'gates', 'prompts.json': 'prompts', 'labels.json': 'labels' };

/**
 * El camino de esa version de ese recurso, RELATIVO a la base canonica: `gates/2026.10.10.json`.
 * Relativo y no absoluto porque esto viaja adentro del recurso, y el nivel de datos del
 * metodo no nombra ningun alojamiento: el metodo publica un comando que cuenta las
 * ocurrencias en el archivo servido y tiene que dar cero (README, en los ocho idiomas).
 */
export function caminoInmutable(recurso, version) {
  const carpeta = CARPETA_INMUTABLE[recurso];
  if (!carpeta) throw new Error('recurso sin carpeta inmutable declarada: ' + recurso);
  return carpeta + '/' + version + '.json';
}

/** La direccion absoluta. Solo la declara el INDICE, que es el directorio de la interfaz. */
export function urlInmutable(recurso, version) {
  return BASE_API + caminoInmutable(recurso, version);
}

// Heuristica deliberada, y por eso escrita: palabras castellanas frecuentes como palabra
// entera. No detecta idioma, detecta descuido, que es lo que hace falta en el nivel de
// datos (D-051). Una sola copia, usada por la prueba de idioma y por el verificador del
// indice de la API.
export const CASTELLANO = /\b(que|el|la|los|las|del|para|con|una|por|como|cada|sin|esta|tiene|hay|nunca|siempre|todo|toda|su|al|lo|ni|mas|pero|donde|cuando|porque|regla|reglas|motivo|autoriza|revisar|dueno|anexo|peldano|peldanos|compuerta|rojo|verde|archivo|perfil)\b/i;

// El alcance de lo que la huella protege, en UNA SOLA COPIA (PND-009, D-056). Viaja en el
// `what` de los dos recursos y en el del indice, y el `what` de los dos recursos esta
// CUBIERTO por la huella desde 2026.10.6 (PND-010), que era la condicion que faltaba: una
// declaracion de seguridad que vive en un campo sin proteger es una declaracion que un
// atacante puede editar para que diga lo contrario. En el indice viaja sin huella por
// definicion -- el indice no tiene identidad propia (D-056) --, y por eso tiene que estar
// tambien en los recursos, que es donde se puede comprobar.
//
// Se escribe asi, sin maquillaje, porque es lo que la huella hace de verdad: decir mas
// seria vender una proteccion que no existe, y decir menos deja al consumidor deduciendo.
export const ALCANCE_DE_LA_HUELLA = 'And about the content hash, said plainly: a content hash is self-consistent, so whoever can edit a file can recompute it. It detects truncation, a bad merge and hand editing, which is exactly what its own note promises; it does not protect against an adversary who controls the host that served the file. The anchors that do not live on that host are the version ledger of each resource, which lives in the method repository and records the pair (version -> hash) append-only, and the transport security of the connection. There is no cryptographic signature: that is a written decision with its cost on the table, not an oversight.';

/**
 * Lee UNA version del anexo y devuelve, por id de regla, lo que declara: el enunciado,
 * la familia, el instrumento tal como lo escribe la tabla y el token de severidad. Es la
 * UNICA fuente del texto; nadie lo transcribe.
 *
 * Las tablas tienen tres formas:
 *   calidad     | id | Familia | Enunciado | Verifica | Severidad |
 *   usabilidad  | id | Enunciado | Verifica | Severidad |     (la familia es el titulo B1..B5)
 *   caras       | id | Cara | Enunciado |                  (id = CQ-19.1: regla, punto, ordinal)
 *
 * Las caras se leen con el MISMO lector y por la misma razon que las reglas (D-044): su
 * enunciado vive una sola vez, en el anexo, y el dato lleva el puntero. No colisionan con
 * las filas de regla porque el id de una regla termina en la barra y el de una cara no.
 */
export function leerAnexo(texto) {
  const reglas = new Map();
  const caras = new Map();
  const problemas = [];
  let familiaUX = null;
  for (const linea of texto.split(/\r?\n/)) {
    const titulo = /^###\s+(B\d)\s/.exec(linea);
    if (titulo) { familiaUX = titulo[1]; continue; }
    if (/^\|\s*(CQ|UX)-\d\d\.\d+\s*\|/.test(linea)) {
      const celdas = linea.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
      const id = celdas[0];
      if (caras.has(id)) { problemas.push(id + ': la cara aparece dos veces en el anexo'); continue; }
      if (celdas.length !== 3) { problemas.push(id + ': la fila de la cara tiene ' + celdas.length + ' celdas, se esperaban 3'); continue; }
      if (!celdas[1] || !celdas[2]) { problemas.push(id + ': la fila de la cara no trae nombre o no trae enunciado'); continue; }
      caras.set(id, { id, nombre: celdas[1], enunciado: celdas[2] });
      continue;
    }
    if (!/^\|\s*(CQ|UX)-\d\d\s*\|/.test(linea)) continue;
    const celdas = linea.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
    const id = celdas[0];
    if (reglas.has(id)) { problemas.push(id + ': aparece dos veces en el anexo'); continue; }
    if (id.startsWith('CQ-')) {
      if (celdas.length !== 5) { problemas.push(id + ': la fila de calidad tiene ' + celdas.length + ' celdas, se esperaban 5'); continue; }
      reglas.set(id, { id, familia: idFamilia(celdas[1]), familia_label: celdas[1], enunciado: celdas[2], verifica: celdas[3], severidad_token: celdas[4] });
    } else {
      if (celdas.length !== 4) { problemas.push(id + ': la fila de usabilidad tiene ' + celdas.length + ' celdas, se esperaban 4'); continue; }
      if (!familiaUX) { problemas.push(id + ': no hay titulo B1..B5 antes de la fila'); continue; }
      reglas.set(id, { id, familia: idFamilia(familiaUX), familia_label: familiaUX, enunciado: celdas[1], verifica: celdas[2], severidad_token: celdas[3] });
    }
  }
  return { reglas, caras, problemas };
}

/**
 * Las dos versiones juntas. `reglas` es la inglesa (la que se publica) y `canonico` la
 * castellana (la fuente de verdad, contra la que el validador contrasta).
 */
export function extraerAnexo(textoEn, textoEs) {
  const en = leerAnexo(textoEn ?? readFileSync(join(raiz, ANEXOS.en), 'utf8'));
  const es = leerAnexo(textoEs ?? readFileSync(join(raiz, ANEXOS.es), 'utf8'));
  return { reglas: en.reglas, caras: en.caras, problemas: en.problemas, idioma: 'en', canonico: { ...es, idioma: 'es' } };
}

/* ------------------------------------------------------------------ *
 * El payload publicable
 * ------------------------------------------------------------------ */

/** Las reglas con su enunciado ya resuelto contra el anexo, y sus caras con el suyo. */
export function reglasConEnunciado(fuentes, anexo) {
  const idioma = fuentes.heuristics.statement_source.published_language;
  return fuentes.heuristics.rules.map((r) => {
    const a = anexo.reglas.get(r.id);
    const salida = {
      ...r,
      statement: {
        ...r.statement,
        language: idioma,
        text: a ? a.enunciado : null,
        extracted: Boolean(a),
        family_label: a ? a.familia_label : null,
        verification_label: a ? a.verifica : null,
      },
    };
    if (r.faces) {
      salida.faces = r.faces.map((c) => {
        const t = anexo.caras.get(c.id);
        return {
          ...c,
          statement: {
            ...c.statement,
            language: idioma,
            text: t ? t.enunciado : null,
            extracted: Boolean(t),
            face_label: t ? t.nombre : null,
          },
        };
      });
    }
    return salida;
  });
}

/* ------------------------------------------------------------------ *
 * Los enums que la configuracion de proyecto nombra
 * ------------------------------------------------------------------ *
 * Un campo de la configuracion de proyecto que dice "uno de <enum>" tiene que poder
 * resolverse CONTRA EL PUBLICADO, porque el consumidor no tiene las fuentes delante. Y la
 * lista no se transcribe: vive una sola vez en gates/schema.json#enums y el bloque
 * publicado se DERIVA de ahi, para que no haya dos copias que puedan divergir (la misma
 * regla que el enunciado de las reglas del anexo, D-044).
 * Nacio medido el 2026-10-27: el campo decia "One of communication_depth" y ninguna clave
 * del publicado llevaba ese nombre (PND-059).
 */
export const RE_ENUM_DE_CONFIGURACION = /`project_config\.enums\.([a-z][a-z0-9_]*)`/g;

/** Los nombres de enum que los campos de la configuracion de proyecto nombran, en orden. */
export function enumsNombradosPorLaConfiguracion(schema) {
  const nombres = [];
  for (const texto of Object.values(schema.project_config.fields)) {
    if (typeof texto !== 'string') continue;
    for (const m of texto.matchAll(RE_ENUM_DE_CONFIGURACION)) {
      if (!nombres.includes(m[1])) nombres.push(m[1]);
    }
  }
  return nombres;
}

/** El bloque publicado: cada enum nombrado, con su lista sacada de schema.enums. */
export function enumsDeLaConfiguracion(schema) {
  const out = {};
  for (const nombre of enumsNombradosPorLaConfiguracion(schema)) {
    if (nombre in (schema.enums ?? {})) out[nombre] = schema.enums[nombre];
  }
  return out;
}

/** Lo que se publica, sin la metadata de publicacion (eso lo pone gates_api). */
export function armarContenido(fuentes = cargarFuentes(), anexo = extraerAnexo()) {
  const reglas = reglasConEnunciado(fuentes, anexo);
  return {
    // `what` y `counts` viven ACA y no en el armado del archivo porque desde la version
    // 2026.10.6 los cubre la huella (PND-010): un resumen de cantidades que puede mentir es peor
    // que no tener resumen --una herramienta que lo usa para comprobar que termino de leer
    // aceptaria en silencio un archivo truncado-- y `what` es justo donde el archivo declara el
    // alcance de su propia proteccion. Lo que la huella cubre tiene que estar en el contenido
    // que se canonicaliza, no agregado despues.
    what: 'The mechanical definition of the gates of the Urazuke method, published as data. The method owns it; a tool consumes it. Whatever an installation cannot measure is reported as declared and not measured, never as green. ' + ALCANCE_DE_LA_HUELLA,
    counts: {
      steps: fuentes.steps.steps.length,
      stations: fuentes.stations.stations.length,
      rules: reglas.length,
      // La cuenta de caras se deriva, que es lo que la propia politica de caras exige de
      // cualquier cifra pegada al nombre de una coleccion (D-077, D-078).
      faces: reglas.reduce((n, r) => n + (r.faces ? r.faces.length : 0), 0),
      evaluators: fuentes.evaluators.evaluators.length,
    },
    schema_version: fuentes.catalog.schema_version,
    catalog_version: fuentes.catalog.catalog_version,
    languages: fuentes.catalog.languages,
    evaluators: fuentes.evaluators.evaluators,
    evaluator_semantics: fuentes.evaluators.semantics,
    compatibility: fuentes.schema.compatibility,
    tramos: fuentes.steps.tramos,
    steps: fuentes.steps.steps,
    stations: fuentes.stations.stations,
    loop_entry: fuentes.stations.loop_entry,
    heuristics: { ...fuentes.heuristics, rules: reglas },
    adapters: fuentes.adapters,
    // Los enums que los campos nombran viajan RESUELTOS en el publicado (PND-059): el
    // consumidor no tiene las fuentes, y un campo que dice "uno de X" sin X publicada obliga
    // a adivinar la lista. Se derivan de schema.enums, que sigue siendo la unica copia.
    project_config: { ...fuentes.schema.project_config, enums: enumsDeLaConfiguracion(fuentes.schema) },
    // El contrato de fijacion (D-068): que version congela un proyecto, con que par la congela,
    // que le exige al consumidor y como se computa el diferencial de un upgrade. Va cubierto por
    // la huella porque lleva requisitos: una copia congelada alterada ahi cambiaria lo que el
    // proyecto cree que debe.
    // El camino de ESTA version se DERIVA (PND-008): en las fuentes viaja en null a
    // proposito, porque la forma vive una sola vez en caminoInmutable() y transcribirla en
    // el dato dejaria dos copias que pueden divergir. El validador exige las dos mitades:
    // null en la fuente, el camino calculado en el publicado. Es RELATIVO: la absoluta la
    // declara el indice, porque lleva el nombre del alojamiento y el nivel de datos no lo
    // nombra (D-055, y el comando que lo mide esta publicado en el README).
    pinning: {
      ...fuentes.schema.pinning,
      prior_version_content: {
        ...fuentes.schema.pinning.prior_version_content,
        immutable_path: caminoInmutable('gates.json', fuentes.catalog.catalog_version),
      },
    },
  };
}

/* ------------------------------------------------------------------ *
 * La huella de contenido
 * ------------------------------------------------------------------ *
 * Receta, para que cualquier implementacion llegue al mismo numero:
 *   1. tomar SOLO los campos de hash_covers (gates/schema.json)
 *   2. ordenar las claves de todo objeto por punto de codigo, recursivamente
 *      (los arreglos conservan su orden declarado)
 *   3. serializar a JSON sin espacios opcionales, en UTF-8
 *   4. sha256, hexadecimal minuscula
 * Lo que queda afuera es metadata de publicacion: si entrara, cada regeneracion
 * cambiaria la huella sin que cambie una sola regla.
 */
export function canonicalizar(valor) {
  if (Array.isArray(valor)) return valor.map(canonicalizar);
  if (valor && typeof valor === 'object') {
    const salida = {};
    for (const clave of Object.keys(valor).sort()) salida[clave] = canonicalizar(valor[clave]);
    return salida;
  }
  return valor;
}

export function huellaDeContenido(contenido, cubre) {
  const recortado = {};
  for (const clave of cubre) if (clave in contenido) recortado[clave] = contenido[clave];
  const faltan = cubre.filter((c) => !(c in contenido));
  if (faltan.length) throw new Error('la huella no puede calcularse: faltan campos cubiertos: ' + faltan.join(', '));
  return createHash('sha256').update(JSON.stringify(canonicalizar(recortado)), 'utf8').digest('hex');
}

/* ------------------------------------------------------------------ *
 * La proyeccion a la base (para el test de diferencia cero)
 * ------------------------------------------------------------------ */

const esDeLaBase = (x) => !(x && typeof x === 'object' && 'since_schema' in x && x.since_schema > 1);

function artefactoBase(a) {
  const { since_schema, ...resto } = a;
  return resto;
}

/** Devuelve el paso tal como lo tenia la base (schema 1), para comparar byte a byte. */
export function proyectarPasoABase(paso) {
  const base = paso.evaluators.filter((e) => e.since_schema === 1);
  if (base.length !== 1) throw new Error(paso.id + ': la base tenia exactamente un evaluador, hay ' + base.length);
  const salida = {
    num: paso.num, id: paso.id,
  };
  if ('tramo' in paso) salida.tramo = paso.tramo;
  salida.title = paso.title;
  salida.summary = paso.summary;
  if ('form' in paso) { salida.form = paso.form; salida.mandatory = paso.mandatory; }
  salida.prompt_key = paso.prompt_key;
  if ('prompt_indexes' in paso) salida.prompt_indexes = paso.prompt_indexes;
  if ('inputs' in paso) salida.inputs = paso.inputs.filter(esDeLaBase).map(artefactoBase);
  salida.artifacts = paso.artifacts.filter(esDeLaBase).map(artefactoBase);
  salida.verify = paso.verify.filter((v) => typeof v === 'string');
  salida.evaluator = base[0].name;
  return salida;
}

/* ------------------------------------------------------------------ *
 * Las cifras del nivel de datos se DERIVAN
 * ------------------------------------------------------------------ *
 * Una cuenta escrita a mano adentro de un artefacto que se genera es la misma forma del
 * defecto que el metodo persigue en otra capa: dos copias del mismo hecho, una que se
 * actualiza sola y otra que no. Medido el 2026-10-30 (PND-064): el documento generado
 * decia "The four that block with a human red" y listaba CINCO ids, porque la lista sale
 * del dato y el numero estaba escrito; y de esos cinco, uno avisa y no bloquea. La frase
 * era cierta el dia que se escribio y dejo de serlo cuando UX-28 entro (D-070), sin que
 * nada cayera.
 *
 * Se detiene en 99 a proposito, con el error a la vista: un deletreador que improvisa
 * arriba de su alcance publicaria una cifra inventada, que es justo lo que esto viene a
 * impedir. El dia que una coleccion del metodo pase de 99, la frase se piensa de nuevo.
 */
const UNIDADES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
  'eighteen', 'nineteen'];
const DECENAS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** El cardinal ingles de un entero de 0 a 99, en minuscula y ASCII puro. */
export function cardinal(n) {
  if (!Number.isInteger(n) || n < 0 || n > 99) {
    throw new Error('cardinal(' + n + '): el deletreador llega hasta 99 y no improvisa arriba de su alcance');
  }
  if (n < 20) return UNIDADES[n];
  const unidad = n % 10;
  return DECENAS[Math.floor(n / 10)] + (unidad ? '-' + UNIDADES[unidad] : '');
}

/** El mismo cardinal con la primera letra en mayuscula, para cuando abre la oracion. */
export function Cardinal(n) {
  const s = cardinal(n);
  return s[0].toUpperCase() + s.slice(1);
}

export function gitCommitCorto() {
  try { return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: raiz, encoding: 'utf8' }).trim(); }
  catch { return null; }
}

/**
 * La nota del sha informativo, en UNA sola copia (D-044). La llevan los tres recursos que
 * publican el campo -- gates.json, labels.json y prompts.json --, y hasta el 2026-12-03 estaba
 * escrita tres veces, que es el defecto que el metodo persigue en todas las otras capas.
 *
 * La segunda oracion entro con D-118 (PND-091) y es lo que la nota no decia. El campo nunca
 * mintio: decia la verdad y menos de lo que el lector necesita, asi que el lector completaba solo
 * la parte que no estaba escrita, que es que el identificador EXISTE. Medido el 2026-11-01: de
 * los veinticuatro recursos que llevaban sha, TRECE nombraban un cambio que ningun puntero del
 * remoto contenia, y entre esos trece estaban los tres vivos. La causa era la forma de doblar una
 * linea de trabajo sobre la publicada: la que estaba en uso dejaba huerfano justo al cambio
 * anterior al que contiene el archivo. Desde D-114 la linea se dobla conservando cada cambio, asi
 * que hoy los tres resuelven --medido el 2026-12-03, los tres alcanzables desde el remoto--, y la
 * clausula entra IGUAL: la salud de un dato publicado no se apoya en una decision de proceso que
 * se puede cambiar manana sin mirar este campo.
 *
 * Lo que la clausula NO promete, y por eso lo dice en vez de prometerlo: que el sha resuelva. Eso
 * depende del remoto y de que punteros existan el dia que alguien mire, y desde aca no se puede
 * verificar. Lo que se puede exigir es que la clausula ESTE, y eso lo exige una prueba.
 */
export const NOTA_DEL_SHA_INFORMATIVO = 'It is the sha of the change BEFORE the one that contains '
  + 'this file, because it is computed before saving. It may also name a change that the published '
  + 'repository does not contain at all: nothing guarantees that this sha survives the way a line '
  + 'of work is folded into the published one, so do not treat it as a pointer that resolves.';

/**
 * ?Se llamo a este modulo desde la linea de comandos?
 *
 * Existe porque el idiom que habia antes en los tres programas que tienen modo de
 * linea de comandos -- comparar import.meta.url contra 'file:///' pegado adelante de
 * argv[1] con las barras invertidas dadas vuelta -- SOLO acierta en Windows. En POSIX
 * argv[1] ya empieza con una barra, asi que la concatenacion da 'file:////home/...'
 * (cuatro barras) contra 'file:///home/...' y nunca es igual: el bloque no entra, el
 * programa define sus exports y sale con exito. Medido en la corrida 39956832685 de
 * ubuntu-latest: dos pasos de la cadena imprimieron CERO lineas y devolvieron verde.
 * Un verde vacuo, en el mismo repositorio que ya tiene escrito que un verde con cero
 * pruebas no es un verde.
 *
 * `ruta` se recibe por argumento, y no se lee process.argv adentro, para que la prueba
 * pueda ejercitar las dos plataformas corriendo en cualquiera de las dos: un verde en
 * Windows no vuelve a tapar un no-op en Linux.
 */
export function esLineaDeComandos(urlDelModulo, ruta = process.argv[1] ?? '') {
  if (!ruta) return false;
  const cola = (s) => s.replace(/^file:[/]+/, '').replace(/\\/g, '/').replace(/^[/]+/, '');
  const url = cola(urlDelModulo);
  // La ruta viene como la escribio el sistema operativo; import.meta.url viene con los
  // caracteres raros escapados (un espacio es %20). Se compara contra las dos formas.
  let suelta = url;
  try { suelta = decodeURIComponent(url); } catch { /* un '%' literal: queda como esta */ }
  const suya = cola(ruta);
  return suya === url || suya === suelta;
}
