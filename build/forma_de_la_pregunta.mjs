// La forma de la pregunta esta en todos los prompts, y en los ocho idiomas (UX-28, D-070;
// UX-29, D-096; UX-31, D-099).
//
// Por que existe. El metodo les ordena a sus prompts PREGUNTAR: veintidos veces, en quince de
// los veintisiete archivos del corpus publicado. Y hasta el 2026-10-27 no decia en ninguna parte
// COMO se pregunta, asi que la forma quedaba a la improvisacion y el dueno recibia la pregunta
// suelta: sin los datos que la justifican, sin opciones y sin recomendacion. La regla ahora
// existe (UX-28) y la clausula entra en los prompts, que es lo unico que el modelo lee como
// instruccion. Esta guarda exige que siga ahi.
//
// Y desde el 2026-11-28 son DOS clausulas y no una (D-096). UX-28 rige la pregunta que decide
// --sus cuatro partes, con las respuestas enumeradas-- y UX-29 rige la pregunta que DESCUBRE:
// sin lista cerrada, abierta, con su espacio en el diseno y con la inferencia declarada. Las dos
// son reglas sobre la conversacion, que es la clase que la excepcion escrita cubre, y por eso las
// dos viven en el prompt y las dos se vigilan igual.
//
// Y desde el 2026-11-29 son TRES (D-099). UX-31 rige la COBERTURA de lo que el agente pone
// sobre la mesa antes de preguntar: el nivel de cobertura preguntado primero, la investigacion
// con su fuente, las cuatro clases de caso, el marco que las resuelve, la calificacion del
// esfuerzo, el caso que el agente no vio, la eleccion del dueno y la frase que la vuelve
// informada. Es una regla sobre la conversacion como las otras dos --lo que exige ocurre antes
// de que exista el artefacto que una compuerta podria medir-- y por eso vive en el prompt.
//
// Lo que exige, y es lo unico que una maquina puede exigir de esto:
//   A. cada prompt del corpus lleva las TRES clausulas inglesas, BYTE A BYTE las mismas, en los
//      ocho idiomas. Es la misma regla que ya rige a los prompts (D-013): una sola pieza inglesa.
//   B. cada bloque de traduccion `> [xx]` lleva las tres clausulas traducidas de SU idioma.
//   C. simetria productor/consumidor con el dato, UNA VEZ POR CLAUSULA QUE NOMBRA UN CAMPO: los
//      niveles que la clausula de UX-28 nombra son exactamente los que declara
//      `enums.communication_depth`, los que nombra la de UX-31 son los de `enums.coverage_depth`,
//      y el contrato de configuracion de proyecto declara los dos campos. Si el dato cambiara un
//      valor y la clausula no, el modelo escribiria un nivel que la herramienta no sabe leer.
//   D. simetria con el catalogo: cada clausula nombra una regla, y el Anexo H como dato la
//      declara --misma familia, misma severidad-- con sus caras. Una clausula que nombra una
//      regla que el catalogo no tiene le pide al modelo obedecer algo que no existe.
//
// Lo que NO exige, dicho aca y no cuando falle: que una pregunta concreta que un modelo escribio
// un martes tenga sus cuatro partes. Eso no lo puede mirar ninguna prueba y lo juzga el dueno al
// cierre del pendiente, que es por que UX-28 avisa y no bloquea. Una guarda que promete mas de
// lo que mide es la sexta guarda dormida de este proyecto.
//
// Uso: node build/forma_de_la_pregunta.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, cargarFuentes, esLineaDeComandos } from './gates_lib.mjs';

/** Los ocho idiomas de la prosa. El castellano es la fuente y tambien se revisa. */
export const IDIOMAS = ['es', 'en', 'pt', 'fr', 'de', 'it', 'ja', 'zh'];

/** Las paginas con prompts propios, ademas de los veinticuatro contratos. */
export const PAGINAS = ['EVOLUTIVO_CORRECTIVO.md', 'TRABAJO_COLABORATIVO.md', 'ANEXO_HEURISTICAS.md'];

/** La pieza inglesa, una sola, identica en los ocho idiomas. */
export const CLAUSULA_EN = 'When you need a decision from me, ask it with the four parts of UX-28 '
  + '(`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary, '
  + 'listed; one paragraph of at most five lines that links that data and lets the question be '
  + 'seen; the question itself with its possible answers numbered; and your recommendation. Say it '
  + 'at the technical depth the project declared in `communication_depth` -- `beginner`, '
  + '`decision_maker` or `technical`; if the project declared none, use `decision_maker`.';

/**
 * Un trozo de la clausula traducida, por idioma: lo que tiene que aparecer en el bloque `[xx]`.
 * Es un trozo y no el texto entero a proposito, para que un reajuste de lineas de la traduccion
 * no se reporte como una clausula que falta; lo que se exige byte a byte es la pieza INGLESA,
 * que es la que el modelo obedece.
 */
export const TRADUCCIONES = {
  es: 'las cuatro partes de la UX-28',
  pt: 'as quatro partes da UX-28',
  fr: "les quatre parties de l'UX-28",
  de: 'den vier Teilen von UX-28',
  it: 'le quattro parti della UX-28',
  ja: 'UX-28（`docs/ANEXO_HEURISTICAS.md`）の四つの部分',
  zh: 'UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分',
};

/** La pieza inglesa de UX-29: la pregunta que descubre (D-096). Tambien una sola. */
export const CLAUSULA_DESCUBRIR_EN = 'When what you need is not a decision but to learn '
  + 'something -- what serves the users, or what shape the design should take -- ask it open, as '
  + 'talk, with the four demands of UX-29 (`docs/ANEXO_HEURISTICAS.md`): no numbered list of '
  + 'answers, because the list would be written by whoever does not know yet; name what you do '
  + 'not know and why it matters, one thing at a time; leave that open space in the design too, '
  + 'before any option; and before you fill in a low-level design rule the design does not state, '
  + 'say what you are about to infer and where you take it from, and ask me whether I have my own '
  + 'rules for it. When in doubt between deciding and learning, treat the question as one that '
  + 'learns.';

/** El trozo traducido de la clausula de UX-29, por idioma. Mismo criterio que arriba. */
export const TRADUCCIONES_DESCUBRIR = {
  es: 'las cuatro exigencias de la UX-29',
  pt: 'as quatro exigências da UX-29',
  fr: "les quatre exigences de l'UX-29",
  de: 'den vier Forderungen von UX-29',
  it: 'le quattro esigenze della UX-29',
  ja: 'UX-29（`docs/ANEXO_HEURISTICAS.md`）の四つの要求',
  zh: 'UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求',
};

/** La pieza inglesa de UX-31: la cobertura de lo que se propone (D-099). Tambien una sola. */
export const CLAUSULA_COBERTURA_EN = 'Before you propose how something will be handled, ask me '
  + 'how deep the coverage has to go and write it in `coverage_depth` -- `demo`, `production` or '
  + '`enterprise`; the project declares it, there is no default, and if it is not declared do not '
  + 'assume one. Say in that same question that what gets built asks for professional knowledge '
  + 'and that the difference between a demonstration and a professional product is exactly which '
  + 'cases are left out. Then research the matter in depth and bring, with the eight demands of '
  + 'UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general case, the most complex case, the minor '
  + 'casuistics that enrich the solution, and the edge cases that come out of the most complex '
  + 'use the functional frame makes predictable, enumerated in all their variants; one framework '
  + 'that resolves all of them and not a patch per case; for each case, where you researched it, '
  + 'your alternatives and what it costs; and the question of whether there is a case I would add '
  + 'that you did not see. You rate the effort; I choose what stays in and what stays out, and '
  + 'what stays out gets written down as left out.';

/** El trozo traducido de la clausula de UX-31, por idioma. Mismo criterio que arriba. */
export const TRADUCCIONES_COBERTURA = {
  es: 'las ocho exigencias de la UX-31',
  pt: 'as oito exig\u00eancias da UX-31',
  fr: "les huit exigences de l'UX-31",
  de: 'den acht Forderungen von UX-31',
  it: 'le otto esigenze della UX-31',
  ja: 'UX-31\uff08`docs/ANEXO_HEURISTICAS.md`\uff09\u306e\u516b\u3064\u306e\u8981\u6c42',
  zh: 'UX-31\uff08`docs/ANEXO_HEURISTICAS.md`\uff09\u7684\u516b\u9879\u8981\u6c42',
};

/**
 * Las tres clausulas, con la regla que cada una nombra y, si nombra uno, el campo de
 * configuracion cuyos valores tiene que repetir. El orden es el de la lectura: primero la que
 * decide, despues la que descubre, despues la que cubre.
 */
export const CLAUSULAS = [
  { regla: 'UX-28', en: CLAUSULA_EN, traducciones: TRADUCCIONES, campo: 'communication_depth' },
  { regla: 'UX-29', en: CLAUSULA_DESCUBRIR_EN, traducciones: TRADUCCIONES_DESCUBRIR },
  { regla: 'UX-31', en: CLAUSULA_COBERTURA_EN, traducciones: TRADUCCIONES_COBERTURA, campo: 'coverage_depth' },
];

/**
 * El nombre del campo de configuracion de UX-28. Se conserva exportado porque era la unica
 * forma de nombrarlo antes de que las clausulas llevaran su campo adentro.
 */
export const CAMPO = 'communication_depth';

/** El nombre del campo de configuracion de UX-31 (D-099). */
export const CAMPO_COBERTURA = 'coverage_depth';

const normalizar = (s) => s.replace(/\s+/g, ' ').trim();

/**
 * Los bloques de cita de un documento. Un bloque cuya primera linea es una etiqueta de idioma
 * (`[es]`, `[it]`...) es la traduccion del prompt anterior, para lectura, y no es un prompt.
 * Una sola copia de esta lectura: `build/prompts.mjs` la importa de aca.
 */
export function bloquesDeCita(md) {
  const bloques = [];
  let actual = [];
  const cerrar = () => {
    if (!actual.length) return;
    const etiqueta = /^\[([a-z]{2})\]\s*$/.exec(actual[0]);
    bloques.push({ etiqueta: etiqueta ? etiqueta[1] : null, texto: normalizar(actual.join(' ')) });
    actual = [];
  };
  for (const linea of md.split(/\r?\n/)) {
    if (/^> ?/.test(linea)) actual.push(linea.replace(/^> ?/, ''));
    else cerrar();
  }
  cerrar();
  return bloques;
}

/** Los archivos con prompts de un idioma, en orden. */
export function archivosDe(idioma, leerDir = readdirSync, hay = existsSync) {
  const dir = idioma === 'es' ? join(raiz, 'docs') : join(raiz, 'docs', idioma);
  const pel = join(dir, 'peldanos');
  const contratos = hay(pel)
    ? leerDir(pel).filter((f) => /^peldano-\d\d-.*\.md$/.test(f)).sort().map((f) => join(pel, f))
    : [];
  return [...contratos, ...PAGINAS.map((f) => join(dir, f)).filter(hay)];
}

/**
 * La comprobacion A y B sobre un arbol ya leido. `arbol` es { idioma: [{ ruta, texto }] }.
 * Devuelve la lista de hallazgos: vacia es coherente.
 */
export function clausulasQueFaltan(arbol) {
  const hallazgos = [];
  for (const [idioma, archivos] of Object.entries(arbol)) {
    for (const { ruta, texto } of archivos) {
      bloquesDeCita(texto).forEach((b, i) => {
        const donde = idioma + ' ' + ruta + ' bloque ' + (i + 1);
        if (!b.etiqueta) {
          for (const c of CLAUSULAS) {
            if (!b.texto.includes(normalizar(c.en))) {
              hallazgos.push(donde + ': el prompt no lleva la clausula inglesa de ' + c.regla);
            }
          }
          return;
        }
        if (!(b.etiqueta in TRADUCCIONES)) {
          hallazgos.push(donde + ': etiqueta de idioma "' + b.etiqueta + '" que no esta declarada');
          return;
        }
        for (const c of CLAUSULAS) {
          const trozo = c.traducciones[b.etiqueta];
          if (!trozo) { hallazgos.push(donde + ': la traduccion [' + b.etiqueta + '] no tiene trozo declarado para ' + c.regla); continue; }
          if (!b.texto.includes(trozo)) hallazgos.push(donde + ': la traduccion [' + b.etiqueta + '] no lleva la clausula de ' + c.regla);
        }
      });
    }
  }
  return hallazgos;
}

/**
 * La comprobacion D: cada clausula nombra una regla que el Anexo H como dato declara, en la
 * familia de la pregunta al dueno y con la severidad que su propia seccion dice. Nace medida:
 * una clausula puede quedar nombrando una regla que nunca entro al catalogo, y el modelo
 * obedeceria un identificador que no existe.
 */
export function simetriaConElCatalogo(heuristics, clausulas = CLAUSULAS) {
  const hallazgos = [];
  for (const c of clausulas) {
    if (!c.en.includes(c.regla)) { hallazgos.push('la clausula de ' + c.regla + ' no nombra su propia regla'); continue; }
    const r = (heuristics.rules ?? []).find((x) => x.id === c.regla);
    if (!r) { hallazgos.push('la clausula nombra ' + c.regla + ', que el catalogo del anexo no declara'); continue; }
    if (r.family !== 'B6') hallazgos.push(c.regla + ' no esta en la familia de la pregunta al dueno (B6), sino en ' + r.family);
    if (r.initial_severity !== 'warns') hallazgos.push(c.regla + ' entro con severidad "' + r.initial_severity + '": una regla que ninguna prueba puede mirar no bloquea');
    if (r.human_red !== true) hallazgos.push(c.regla + ' no declara rojo humano, y la juzga una persona');
  }
  return hallazgos;
}

/**
 * La comprobacion C, para UNA clausula y el campo que nombra: los niveles que la clausula
 * escribe son exactamente los que el dato declara, en los dos sentidos, y el contrato de
 * configuracion de proyecto declara el campo. Las clausulas que no nombran ningun campo --hoy
 * la de UX-29-- no pasan por aca: no hay nada que contrastar.
 */
export function simetriaDeUnaClausula(schema, campo, clausula) {
  const hallazgos = [];
  const niveles = schema.enums?.[campo];
  if (!Array.isArray(niveles) || !niveles.length) {
    hallazgos.push('gates/schema.json no declara el enum ' + campo + ': la clausula nombra niveles que el dato no tiene');
    return hallazgos;
  }
  for (const n of niveles) {
    if (!clausula.includes('`' + n + '`')) hallazgos.push('la clausula de ' + campo + ' no nombra el nivel "' + n + '", que el dato declara');
  }
  const enLaClausula = [...clausula.matchAll(/`([a-z_]+)`/g)].map((m) => m[1]);
  for (const n of enLaClausula) {
    if (n === campo) continue;
    if (!niveles.includes(n)) hallazgos.push('la clausula de ' + campo + ' nombra "' + n + '", que el dato no declara como nivel');
  }
  if (!clausula.includes('`' + campo + '`')) hallazgos.push('la clausula no nombra el campo ' + campo);
  if (!(campo in (schema.project_config?.fields ?? {}))) {
    hallazgos.push('el contrato de configuracion de proyecto no declara el campo ' + campo + ': una herramienta tendria que adivinarlo');
  }
  return hallazgos;
}

/** La comprobacion C sobre todas las clausulas que nombran un campo del dato. */
export function simetriaConElDato(schema, clausulas = CLAUSULAS) {
  const lista = Array.isArray(clausulas) ? clausulas : [clausulas];
  return lista.filter((c) => c.campo).flatMap((c) => simetriaDeUnaClausula(schema, c.campo, c.en));
}

/** El arbol de este repositorio, leido del disco. */
export function leerArbol() {
  const arbol = {};
  for (const idioma of IDIOMAS) {
    arbol[idioma] = archivosDe(idioma).map((ruta) => ({
      ruta: ruta.slice(raiz.length + 1).replace(/\\/g, '/'),
      texto: readFileSync(ruta, 'utf8'),
    }));
  }
  return arbol;
}

export function contar(arbol) {
  let prompts = 0, traducciones = 0;
  for (const archivos of Object.values(arbol)) {
    for (const { texto } of archivos) {
      for (const b of bloquesDeCita(texto)) (b.etiqueta ? traducciones++ : prompts++);
    }
  }
  return { prompts, traducciones };
}

if (esLineaDeComandos(import.meta.url)) {
  const arbol = leerArbol();
  const fuentes = cargarFuentes();
  const hallazgos = [
    ...clausulasQueFaltan(arbol),
    ...simetriaConElDato(fuentes.schema),
    ...simetriaConElCatalogo(fuentes.heuristics),
  ];
  const { prompts, traducciones } = contar(arbol);
  const resumen = IDIOMAS.length + ' idiomas, ' + CLAUSULAS.length + ' clausulas, ' + prompts
    + ' prompts, ' + traducciones + ' traducciones';
  if (!hallazgos.length) {
    console.log('forma de la pregunta: comprobado -- ' + resumen + ', 0 hallazgos');
    process.exit(0);
  }
  console.log('forma de la pregunta: ' + hallazgos.length + ' HALLAZGO(S) -- ' + resumen);
  for (const h of hallazgos) console.log('  ' + h);
  process.exit(1);
}
