// Arma los HTML de lectura a partir del markdown. Uso: node build/build.mjs
// Para el castellano (docs/) y para cada traducción (docs/<idioma>/):
// - ESCALERA_METODOLOGICA.html  <- ESCALERA_METODOLOGICA.md
// - REFERENCIAS.html            <- REFERENCIAS.md
// - MANUAL_CURSO.html           <- MANUAL_CURSO.md
// - EVOLUTIVO_CORRECTIVO.html   <- EVOLUTIVO_CORRECTIVO.md (el camino para sistemas heredados)
// - MANUAL_CURSO_EVOLUTIVO.html <- MANUAL_CURSO_EVOLUTIVO.md (parte 2 del curso)
// - CONTRATOS_DE_PELDANO.html   <- peldanos/README.md + los 16 contratos, en orden
// - EVALUACIONES_DE_IA.html     <- EVALUACIONES_DE_IA.md (solo castellano: cita textual de cada IA)
// - PREGUNTAS_AL_PROVEEDOR.html <- PREGUNTAS_AL_PROVEEDOR.md (la hoja que el dueno se lleva a una
//                                  reunion con un proveedor; en los ocho idiomas del corpus)
// - COMPUERTAS.html             <- COMPUERTAS.md (generado desde gates/; en INGLES, D-051: es
//                                  documentacion de herramienta y queda fuera del corpus traducido)
// Antes verifica que los prompts en inglés sean idénticos en todas las versiones.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, unlinkSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(process.execPath, [join(raiz, 'build', 'prompts.mjs')], { stdio: 'inherit' });
// La forma de la pregunta (UX-28, D-070): la clausula esta en los setenta y dos prompts de los
// ocho idiomas, y los tres niveles que nombra son los que declara el dato. Va DESPUES de
// prompts.mjs, que es el que ya exige que la pieza inglesa sea una sola.
execFileSync(process.execPath, [join(raiz, 'build', 'forma_de_la_pregunta.mjs')], { stdio: 'inherit' });
// Los prompts de las lecciones son una version didactica DECLARADA (D-085): cada leccion con
// prompt nombra su contrato, el archivo que nombra existe, y las ocho versiones tienen los mismos
// prompts en las mismas lecciones. Lo que NO exige es que la leccion diga lo mismo que el
// contrato: no tiene que decirlo, tiene que declarar que es mas corta.
execFileSync(process.execPath, [join(raiz, 'build', 'prompts_didacticos.mjs')], { stdio: 'inherit' });
// El nombre de un contrato que un texto nombra tiene que RESOLVER (D-069, D-108, PND-149). Va
// DESPUES de prompts_didacticos, que mira los punteros de las lecciones: esta mira los nombres de
// contrato de TODO el universo .md, que es lo que hace falta desde que el prompt del camino
// heredado dejo de copiar las reglas minimas y manda al contrato del peldano 1 por su nombre.
execFileSync(process.execPath, [join(raiz, 'build', 'punteros_de_contrato.mjs')], { stdio: 'inherit' });
// La secuencia de numeros de un prompt traducido es la del ingles (D-119, PND-081). Va al lado de
// las otras dos de prompts y DESPUES de prompts.mjs por la misma razon: esa es la que canda la
// pieza inglesa byte a byte en las ocho versiones, y lo que esta agrega es lo que esa no mira --la
// numeracion de los bloques TRADUCIDOS, que son prosa de cada idioma--. El bloque chino que
// numeraba las cinco reglas del legado (8), (11), (7), (12) y (13) paso un mes por la cadena
// entera en verde, y lo encontro una persona leyendo.
execFileSync(process.execPath, [join(raiz, 'build', 'numeros_del_prompt.mjs')], { stdio: 'inherit' });
// La API estatica de prompts (docs/html/api/prompts.json), para Forge y cualquier herramienta.
execFileSync(process.execPath, [join(raiz, 'build', 'prompts_api.mjs')], { stdio: 'inherit' });
// Las compuertas como datos (docs/html/api/gates.json): valida gates/ contra su esquema
// y contra el Anexo H, y no publica nada si hay un solo error. Despues verifica que
// docs/COMPUERTAS.md siga coincidiendo con los datos de los que sale.
execFileSync(process.execPath, [join(raiz, 'build', 'gates_api.mjs')], { stdio: 'inherit' });
// El catalogo de textos por identificador (docs/html/api/labels.json): los titulos de los
// peldanos y de las estaciones y los enunciados del Anexo H, EXTRAIDOS de la prosa de los
// ocho idiomas. Si a un identificador le falta su texto en un idioma, no publica nada: el
// texto se extrae y no se escribe, que es lo que impide que esto sea una segunda copia del
// metodo (D-074).
execFileSync(process.execPath, [join(raiz, 'build', 'labels_api.mjs')], { stdio: 'inherit' });
// El indice de la API (docs/html/api/index.json): va DESPUES de los recursos, porque
// cita la version y la huella que cada uno declara. Si citara una vieja no se publica.
execFileSync(process.execPath, [join(raiz, 'build', 'index_api.mjs')], { stdio: 'inherit' });
// Las copias por version de la direccion inmutable (PND-008). Corre VERIFICANDO y no
// congelando: congelar una version anterior necesita la historia de git y la cadena clona a
// profundidad 1, asi que es una operacion local y deliberada (--congelar). Lo que esto
// exige es que ninguna version del registro se quede sin su copia y que cada copia tenga la
// huella que su registro anota. La construccion sigue corriendo sin red.
execFileSync(process.execPath, [join(raiz, 'build', 'version_inmutable.mjs'), '--vigente'], { stdio: 'inherit' });
execFileSync(process.execPath, [join(raiz, 'build', 'gates_doc.mjs'), '--check'], { stdio: 'inherit' });
// Las cifras del nivel de datos contra las cuentas reales (D-077). Va ULTIMO de la cadena de
// datos, porque mira los artefactos ya escritos: el documento generado y los cuatro recursos
// publicados. Una cuenta escrita a mano adentro de algo que se genera se desincroniza sola, y
// la que lo demostro vivia en un archivo que dice de si mismo "no lo edites".
execFileSync(process.execPath, [join(raiz, 'build', 'cifras_derivadas.mjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [join(raiz, 'build', 'cuenta_de_reglas.mjs')], { stdio: 'inherit' });
// La simetria entre los ocho idiomas, en las DOS direcciones (D-120, PND-083). Va DESPUES de la
// cuenta de reglas porque las dos miran el corpus y aquella cubre el segundo caso de esa entrada
// --la cifra pegada al sustantivo, sin importar la direccion--; lo que esta agrega es la forma: los
// encabezados, las filas y el conjunto de documentos que cada version nombra. Un error del
// castellano salia VERDE OCHO VECES, porque la unica verificacion era "la traduccion coincide con
// la fuente".
execFileSync(process.execPath, [join(raiz, 'build', 'simetria_entre_idiomas.mjs')], { stdio: 'inherit' });
// El codigo de terceros que el sitio EJECUTA (D-093). Va ANTES de convertir las paginas, porque
// la copia que el sitio sirve tiene que estar en su lugar cuando el conversor escribe la etiqueta
// que la carga, y DESPUES se vuelve a mirar: la comprobacion de que ninguna pagina publicada
// ejecuta un tercero sin declarar necesita las paginas ya escritas.
mkdirSync(join(raiz, 'docs', 'html', 'vendor'), { recursive: true });
// Solo las entradas que el metodo ELIGIO tienen archivo congelado que copiar. Un tercero que el
// hospedaje inyecta esta en el inventario y no en el arbol --el metodo no lo sirve-- y copiar su
// `published_as` seria copiar `undefined` (D-094, PND-123).
for (const entrada of JSON.parse(readFileSync(join(raiz, 'vendor', 'terceros.json'), 'utf8')).entries) {
  if (entrada.file && entrada.published_as) cpSync(join(raiz, entrada.file), join(raiz, entrada.published_as));
}
execFileSync(process.execPath, [join(raiz, 'build', 'terceros_doc.mjs'), '--check'], { stdio: 'inherit' });
const conv = join(raiz, 'build', 'md2html.mjs');

function armar(dirMd, dirHtml, idioma) {
  mkdirSync(dirHtml, { recursive: true });
  for (const nombre of ['ESCALERA_METODOLOGICA', 'REFERENCIAS', 'EVOLUTIVO_CORRECTIVO', 'MANUAL_CURSO', 'MANUAL_CURSO_EVOLUTIVO', 'CAPACITACION_JUNIOR', 'TRABAJO_COLABORATIVO', 'EVALUACIONES_DE_IA', 'ANEXO_HEURISTICAS', 'PREGUNTAS_AL_PROVEEDOR', 'COMPUERTAS']) {
    const src = join(dirMd, nombre + '.md');
    // COMPUERTAS es documentacion de herramienta y se genera en ingles (D-051), asi que
    // el HTML se marca en ingles aunque viva en el arbol del castellano.
    const idiomaDoc = nombre === 'COMPUERTAS' ? 'en' : idioma;
    if (existsSync(src)) execFileSync(process.execPath, [conv, src, join(dirHtml, nombre + '.html'), idiomaDoc], { stdio: 'inherit' });
  }
  const dirP = join(dirMd, 'peldanos');
  if (!existsSync(dirP)) return 0;
  const archivos = readdirSync(dirP).filter(f => /^peldano-\d\d-.*\.md$/.test(f)).sort();
  if (!archivos.length) return 0;
  let md = '';
  const idx = join(dirP, 'README.md');
  if (existsSync(idx)) md += readFileSync(idx, 'utf8') + '\n\n---\n\n';
  else md += '# Urazuke — step contracts\n\n';
  // cada contrato pasa de h1 a h2 y sus h2 a h3, para que el índice del HTML los agrupe.
  for (const f of archivos) md += readFileSync(join(dirP, f), 'utf8').replace(/^## /gm, '### ').replace(/^# /m, '## ') + '\n\n---\n\n';
  const tmp = join(dirHtml, '.contratos.tmp.md');
  writeFileSync(tmp, md, 'utf8');
  execFileSync(process.execPath, [conv, tmp, join(dirHtml, 'CONTRATOS_DE_PELDANO.html'), idioma], { stdio: 'inherit' });
  unlinkSync(tmp);
  return archivos.length;
}

const n = armar(join(raiz, 'docs'), join(raiz, 'docs', 'html'), 'es');
console.log('contratos incluidos (es):', n);
for (const idioma of ['en', 'pt', 'fr', 'de', 'it', 'ja', 'zh']) {
  const dirIdioma = join(raiz, 'docs', idioma);
  if (!existsSync(dirIdioma)) continue;
  const k = armar(dirIdioma, join(raiz, 'docs', 'html', idioma), idioma);
  console.log(`contratos incluidos (${idioma}):`, k);
}

// Los manuales de practica (docs/practica/*.md) con sus capturas y la evidencia: solo castellano por ahora.
const dirPr = join(raiz, 'docs', 'practica');
if (existsSync(dirPr)) {
  const outPr = join(raiz, 'docs', 'html', 'practica');
  mkdirSync(outPr, { recursive: true });
  let m = 0;
  for (const f of readdirSync(dirPr).filter(f => f.endsWith('.md')).sort()) {
    execFileSync(process.execPath, [conv, join(dirPr, f), join(outPr, f.replace(/\.md$/, '.html')), 'es'], { stdio: 'inherit' });
    m++;
  }
  for (const sub of ['img', 'evidencia']) {
    if (existsSync(join(dirPr, sub))) cpSync(join(dirPr, sub), join(outPr, sub), { recursive: true });
  }
  console.log('manuales de practica:', m);
}

// La otra mitad de los terceros: con las paginas ya escritas, se recalcula la huella de cada
// archivo congelado y se recorre TODO lo publicado juntando lo que ejecuta. Va al final porque es
// lo unico que puede contestar sobre las paginas que esta misma corrida acaba de generar.
execFileSync(process.execPath, [join(raiz, 'build', 'terceros.mjs')], { stdio: 'inherit' });

// Y el ultimo dato de la corrida, que no es sobre el metodo sino sobre el arbol que acaba de
// verificarse: cuantos archivos siguen sin commitear y de cuando es el ultimo commit (D-104,
// PND-144). Avisa y no bloquea --no hay artefacto que juzgar, y un arbol sucio es lo correcto en
// la mitad de un lote--, pero el numero se imprime: las dos perdidas del 2026-11-29 ocurrieron
// con cinco lotes de trabajo fuera de todo commit y nadie lo vio escrito en ninguna parte.
execFileSync(process.execPath, [join(raiz, 'build', 'arbol_sin_commitear.mjs')], { stdio: 'inherit' });


