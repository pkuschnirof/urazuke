// La version que un proyecto fija, y lo que cuesta cambiarla (D-068, PND-055).
//
// Por que existe. El dato publica una version declarada y una huella, y el documento generado
// decia desde el primer dia que un proyecto empieza y termina en la misma version del metodo.
// Lo que no estaba escrito en ninguna parte era con QUE se fija, que subir de version en
// medio de un proyecto es una regresion del estado de completitud, y que esa decision es del
// dueno. Medido el 2026-10-27: cero menciones de la fijacion en la prosa del documento
// principal y de los veinticuatro contratos, en los ocho idiomas, mientras el dato se lo
// venia diciendo al consumidor. Lo trajo una pregunta del dueno, no una auditoria.
//
// Lo que exige:
//   A. simetria con la prosa: el documento principal y el contrato del peldano 2 nombran el
//      token `catalog_version`, en los ocho idiomas. Un texto que no se pudo leer es
//      hallazgo, no salteo.
//   B. procedencia completa: cada entrada que el metodo agrego despues del congelado dice en
//      que version publicada entro, y ninguna entrada de la base se atribuye una.
//   C. el diferencial de un upgrade es computable, y se ancla en la historia medida: lo que
//      entro despues de la primera version publicada son esas tres entradas y no otras.
//   D. una sola copia de cada texto: el enunciado de la fijacion viaja del dato al documento
//      generado por extraccion, no transcrito.
//   E. la cuenta no puede ser cero. Una comprobacion que reviso cero textos y dijo verde es
//      el defecto que este repositorio ya pago cuatro veces.
//
// Lo que NO guarda, dicho para que nadie le atribuya mas: no juzga si el parrafo dice algo
// verdadero, ni si una herramienta cumple la obligacion que el dato le declara. Lo primero lo
// juzga una persona; lo segundo se mide en el repositorio de esa herramienta.
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  IDIOMAS,
  prosaQueNoNombraLaFijacion,
  sinProcedencia,
  diferencial,
  compararVersiones,
  evaluadoresQueTraban,
  leerArbol,
} from '../build/version_fijada.mjs';
import { armarContenido, cargarFuentes, extraerAnexo, huellaDeContenido } from '../build/gates_lib.mjs';

const arbol = leerArbol();

test('A: la prosa nombra la fijacion en los ocho idiomas, en el documento principal y en el contrato', () => {
  assert.deepEqual(prosaQueNoNombraLaFijacion(arbol.textosPorIdioma), []);
});

test('A: y los ocho idiomas estan, no siete', () => {
  assert.deepEqual(Object.keys(arbol.textosPorIdioma).sort(), [...IDIOMAS].sort());
});

test('B: cada entrada agregada despues del congelado dice en que version entro', () => {
  assert.deepEqual(sinProcedencia(arbol.entradas), []);
});

test('B: toda procedencia es una version del registro, y ninguna es posterior a la declarada', () => {
  const actual = arbol.fuentes.catalog.catalog_version;
  for (const e of arbol.entradas) {
    assert.ok(arbol.versiones.includes(e.since_version), e.donde + ' dice ' + e.since_version);
    assert.ok(compararVersiones(e.since_version, actual) <= 0, e.donde + ' es posterior a ' + actual);
  }
});

test('B: ninguna entrada de la base se atribuye una procedencia', () => {
  const intrusas = [];
  const mirar = (nodo, etiqueta) => {
    for (const campo of ['inputs', 'artifacts', 'verify', 'evaluators']) {
      (nodo[campo] ?? []).forEach((x, i) => {
        if (x && typeof x === 'object' && !(x.since_schema >= 2) && 'since_version' in x) {
          intrusas.push(etiqueta + '.' + campo + '[' + i + ']');
        }
      });
    }
  };
  for (const p of arbol.pasos) mirar(p, 'step:' + p.num);
  for (const s of arbol.estaciones) mirar(s, 'station:' + s.id);
  assert.deepEqual(intrusas, []);
});

test('C: el diferencial desde la primera version publicada es la historia medida, y no otra', () => {
  const primera = arbol.versiones[0];
  const actual = arbol.fuentes.catalog.catalog_version;
  const dif = diferencial(arbol.entradas, primera, actual).map((e) => e.since_version + ' ' + e.que).sort();
  assert.deepEqual(dif, [
    // El orden es el del sort() lexico y no el cronologico: 2026.10.11 va antes que 2026.10.4.
    '2026.10.11 end_users_outside_the_organisation',
    '2026.10.12 CQ-19',
    '2026.10.12 CQ-19.1',
    '2026.10.12 CQ-19.2',
    '2026.10.12 CQ-19.3',
    '2026.10.12 CQ-19.4',
    '2026.10.12 CQ-20',
    '2026.10.12 CQ-20.1',
    '2026.10.12 CQ-20.2',
    '2026.10.12 Does every instrument this step decides with carry its receipt: which set it expected to walk next to how much of it it walked, what it depends on, and what it reports when it could not look (CQ-19)?',
    '2026.10.12 Does every verification declare the privilege it ran with, and does the probe that exercises a destructive operation run where its statement cannot land, with the state counted before and after (CQ-20)?',
    // Las diez de 2026.10.13 son D-079 y D-080: tres artefactos del informe de auditoria, uno
    // de la rutina del reporte, uno de la retrospectiva, y sus cinco preguntas. Tres entradas
    // comparten el mismo `que` porque son tres exigencias sobre el MISMO archivo, y el
    // diferencial cuenta entradas y no rutas: una ruta que ya existia con dos exigencias y hoy
    // tiene cinco le agrega trabajo a un upgrade, y una cuenta por ruta lo esconderia.
    '2026.10.13 Does every finding carry its destination, and was its pending item opened in the register of that destination?',
    "2026.10.13 Does every finding of the retrospective carry its destination, so that what belongs to the method and to the tool does not end up in the product's register?",
    '2026.10.13 Does every finding that is not about the product carry its destination, and was its pending item opened in the register of that destination?',
    '2026.10.13 Does the health of the register of the evidence come with the command that measured each figure, and does a figure that could not be measured say so instead of reading as zero?',
    '2026.10.13 Does the report declare, under auditor_choice, why this auditor and not another one, and does it say so with those words when a limit of the tool chose it?',
    '2026.10.13 docs/AUDIT_*.md',
    '2026.10.13 docs/AUDIT_*.md',
    '2026.10.13 docs/AUDIT_*.md',
    '2026.10.13 docs/RETROSPECTIVE_*.md',
    '2026.10.13 docs/WORKING_AGREEMENT.md',
    // Las once de 2026.10.14 son D-081 y D-082, y son las dos mitades del mismo hueco: un
    // peldano cuyo trabajo esta afuera. Cuatro exigencias mas sobre el informe de auditoria
    // (la completitud declarada con sus dos cifras, las notas por dimension, el veredicto de un
    // recibo reproducido, lo no auditado con su pendiente) y tres preguntas; y en el peldano 10,
    // la deuda de ejecucion sobre el archivo de casos, la recorrida agentica como artefacto
    // NUEVO -- la unica ruta nueva de este lote -- y sus dos preguntas.
    '2026.10.14 Do findings_announced and findings_written say the same figure, counted by hand against the findings the report actually wrote?',
    '2026.10.14 Does cases_executed_by_a_person come from the signed execution tables rather than from the reading of the agent, and does the debt name who owes it and since when?',
    '2026.10.14 Does every part the report names as not audited have its pending item open?',
    '2026.10.14 Does the walk count the screens it could not open inside the total, with their reason, instead of leaving them out of the denominator?',
    '2026.10.14 Is there at least one receipt with its verdict, with the command and the output, rather than a receipt that was only read?',
    '2026.10.14 docs/AUDIT_*.md',
    '2026.10.14 docs/AUDIT_*.md',
    '2026.10.14 docs/AUDIT_*.md',
    '2026.10.14 docs/AUDIT_*.md',
    '2026.10.14 docs/MANUAL_TESTS.md',
    '2026.10.14 docs/SCREEN_WALKTHROUGH.md',
    // Las siete de 2026.10.15 son D-083 y D-084, y las dos son la misma pregunta sobre un
    // peldano cuyo veredicto depende de una persona. Del peldano 10 entra UNA pregunta y nada
    // mas: el requisito ya estaba (el ancla 4), lo que faltaba era que el texto contestara lo
    // mismo que contesta la compuerta, y eso es prosa. Del peldano 9 entran cuatro exigencias
    // sobre los dos documentos de cumplimiento -- dos por documento: la cabeza con su
    // denominador y el verificador por criterio -- y sus dos preguntas. Son los DOS documentos
    // y no solo el que nombro el hallazgo, porque el dato dice que cuatro reglas de calidad de
    // codigo tambien las juzga un caso manual.
    '2026.10.15 Does criteria_total count the rules nobody has looked at yet, rather than only the ones that were verified?',
    '2026.10.15 If nobody has signed a single case yet, does the text of the step answer the same thing the gate answers -- that the step does not advance -- instead of leaving the reader to deduce it?',
    '2026.10.15 Take a criterion that reads as met and ask who said so: if its instrument is a manual case, is there a name and a date, instead of a criterion nobody judged reading as one that was verified?',
    '2026.10.15 docs/CODE_QUALITY.md',
    '2026.10.15 docs/CODE_QUALITY.md',
    '2026.10.15 docs/USABILITY.md',
    '2026.10.15 docs/USABILITY.md',
    // Las doce de 2026.10.16 son D-087, y son UNA regla con sus TRES caras: el alcance de una
    // corrida. Tres artefactos --el inventario de puertos con doble en el mapa, la vuelta a
    // correr en el archivo de casos, el alcance de los casos en la rutina del informe-- y cinco
    // preguntas sobre los peldanos 8, 10, 11 y 12. Ninguna ruta nueva: las tres exigencias caen
    // sobre archivos que el metodo ya pedia, que es la forma mas barata de agregar un requisito.
    '2026.10.16 CQ-21',
    '2026.10.16 CQ-21.1',
    '2026.10.16 CQ-21.2',
    '2026.10.16 CQ-21.3',
    '2026.10.16 Do ports_total and ports_with_a_crossing_run come from the same table they describe, so that a port with no crossing run is visible instead of being left out of the denominator?',
    '2026.10.16 Does every case that failed and was fixed have an execution row LATER than the fix covering all of its steps, instead of closing on the row that failed? A row reports how far the person got: the steps it did not reach neither passed nor failed (CQ-21.3).',
    '2026.10.16 Does every port that was doubled for testing carry the run that crosses it to the real other side, and does that other side name what the port is doubling -- a browser, an operating system, a database, the network -- instead of another double?',
    '2026.10.16 Does the report say how many manual cases this closing touches, how many of them a person signed and who, with all the letters when the answer is none? A figure somebody has to go and look for stops nobody (CQ-21.2).',
    '2026.10.16 For every port this item doubled, is there one run that crosses it to the real other side? A test that instantiates the real adapter against a fake environment went through the adapter and still never saw the event (CQ-21.1).',
    '2026.10.16 docs/MANUAL_TESTS.md',
    '2026.10.16 docs/PRODUCER_CONSUMER_MAP.md',
    '2026.10.16 docs/WORKING_AGREEMENT.md',
    // Las treinta y seis de 2026.10.17 son D-089, y son el lote mas grande hasta hoy: TRES
    // reglas con nueve caras --el contraste, la procedencia y el registro contestable--, mas la
    // CUARTA cara de CQ-21, que es la primera vez que una regla ya publicada gana una cara. Y
    // con ellas, las primeras DOS rutas nuevas desde 2026.10.14: el recibo del ensayo de
    // destruccion y restitucion del peldano 20 y el inventario del codigo de terceros que el
    // sistema EJECUTA del peldano 14. Cinco artefactos mas sobre archivos que ya existian, un
    // umbral nuevo que declara el dueno y doce preguntas de verificacion sobre los peldanos 5,
    // 8, 9, 11, 12, 14, 16, 19, 20, 22 y 23.
    '2026.10.17 CQ-21.4',
    '2026.10.17 CQ-22',
    '2026.10.17 CQ-22.1',
    '2026.10.17 CQ-22.2',
    '2026.10.17 CQ-22.3',
    '2026.10.17 CQ-22.4',
    '2026.10.17 CQ-23',
    '2026.10.17 CQ-23.1',
    '2026.10.17 CQ-23.2',
    '2026.10.17 CQ-23.3',
    '2026.10.17 CQ-24',
    '2026.10.17 CQ-24.1',
    '2026.10.17 CQ-24.2',
    '2026.10.17 Did the chain that produced this green run AFTER the last change that affects what it measures, and over the tree that stays? A green that is true and old reads exactly like a current one (CQ-23.1).',
    '2026.10.17 Did the owner declare the acceptable window of data loss, as data and not as prose, and is the cadence of the backup contrasted against it? If the owner says one hour, a daily backup does not pass (CQ-22.2).',
    '2026.10.17 Does every entry declare the privilege it runs with, and is there one that runs with more than it needs without a written decision saying why (CQ-20.1)?',
    '2026.10.17 Does every threshold say at what concurrency, at what volume and in which environment it holds, and did the owner answer that condition instead of the agent assuming it (CQ-22.2)?',
    '2026.10.17 Does the count of forced closes come from the FIELD the register declares, rather than from a word search over free prose? A recount by word cannot guarantee its own population: the list of overrides of a real retrospective omitted one because the prose of that item did not use the word (CQ-24.1, CQ-19.3).',
    '2026.10.17 Does the inventory cover the third-party code that RUNS and not the code that is imported, and does every entry carry its decision -- accepted, narrowed or rejected, with who and when -- rather than the list merely existing (CQ-22.4)?',
    '2026.10.17 Does the path by which the owner authorises a forced close WRITE the field the register declares mandatory for it, or does the project declare which record carries the fact and which field is not it? A forced close counted by reading prose is the count the field came in to avoid (CQ-24.1).',
    '2026.10.17 Does the register say at which step it was opened, and are the rows that describe earlier steps marked as written retroactively? Steps before the register reporting zero incidents means there was no register, not that nothing happened (CQ-24.2).',
    '2026.10.17 For every verdict the report cites: is it later than the last change that affects what it measures, and did its output land somewhere the next turn can read? A verification that can last longer than the turn that launched it is launched with a record (CQ-23.1, CQ-23.2).',
    '2026.10.17 Is every mutant declared caught backed by a failed assertion, rather than by a red the mutated code produced before the run reached the assertion (CQ-21.4)?',
    '2026.10.17 Is the red of every receipt a FAILED ASSERTION and not an exception -- code that does not compile, a file that does not parse, an environment that did not start? A red that never reached its assertion falsified nothing, because the assertion neither passed nor failed (CQ-21.4).',
    '2026.10.17 Is there a receipt of a run that destroyed and restored, with the rows counted before and after and the schema at the migration it was at -- rather than a manual that names the procedure? Restoring onto an empty database proves less, which is why the drill destroys first (CQ-22.3).',
    '2026.10.17 Of one error, what can be reconstructed? Not how many it counted: take a real failure, follow it to its line in the register, and check that the line says what it was instead of having been discarded for not having the expected shape (CQ-19.2).',
    '2026.10.17 Take ONE real error and follow it: does it leave a structured line that says what it was, with the same trace on both sides? Counting errors is not seeing them -- a counter can count over something the collector could not read (CQ-19.2).',
    '2026.10.17 Was every measured figure contrasted against its declared threshold, and is the one that does not pass RED rather than merely measured? A whole ladder can be closed with every non-functional requirement unmet while each gate is right about what it measures (CQ-22.1).',
    '2026.10.17 acceptable_data_loss_window',
    '2026.10.17 docs/CODE_QUALITY.md',
    '2026.10.17 docs/GOTCHAS.md',
    '2026.10.17 docs/MONITORING.md',
    '2026.10.17 docs/PERFORMANCE.md',
    '2026.10.17 docs/RESTORE_DRILL.md',
    '2026.10.17 docs/THIRD_PARTY_EXECUTION.md',
    '2026.10.17 docs/WORKING_AGREEMENT.md',
    // Las seis de 2026.10.18 son D-095: una regla con sus cuatro caras y la pregunta de
    // verificacion de su peldano. Es el primer lote que no sale de un sistema construido con el
    // metodo, sino de dos roturas del sitio donde el metodo se publica, y tampoco agrega una ruta
    // nueva: la exigencia cae sobre el inventario que el peldano 14 ya pedia.
    '2026.10.18 CQ-25',
    '2026.10.18 CQ-25.1',
    '2026.10.18 CQ-25.2',
    '2026.10.18 CQ-25.3',
    '2026.10.18 CQ-25.4',
    '2026.10.18 Is the inventory verified against WHAT IS SERVED, over the network, and not against the repository: are the pages a reader receives asked for over the network, do the bytes that come back match the ones the repository holds once the declared injections are subtracted, and does the contrast run on a schedule and not only on a commit (CQ-25)?',
    // Las seis de 2026.10.19 son D-096: una regla con sus cinco caras. No agrega ninguna ruta
    // ni ninguna pregunta de verificacion de peldano, porque lo que exige es sobre la
    // CONVERSACION y su unico lugar de obediencia es el prompt, que no es un artefacto que un
    // peldano deje escrito.
    '2026.10.19 UX-29',
    '2026.10.19 UX-29.1',
    '2026.10.19 UX-29.2',
    '2026.10.19 UX-29.3',
    '2026.10.19 UX-29.4',
    '2026.10.19 UX-29.5',
    // Las catorce de 2026.10.20 son D-097, y son el primer lote que entra DE A PAR: dos reglas con
    // cuatro caras cada una --la geometria de lo dibujado, que se mide y bloquea, y la mirada sobre
    // la pantalla, que se declara y avisa-- y cuatro umbrales, que es el lote que mas umbrales trae
    // hasta hoy. Tres los declara el dueno (el tamano minimo del texto, el del area que hay que
    // acertar y las medidas de pantalla) y el cuarto es el unico del adaptador que el anexo SUGIERE
    // en vez de preguntar: la proporcion de la distribucion. Ninguna ruta nueva y ninguna pregunta
    // de verificacion de peldano: las dos exigencias caen sobre la captura que UX-27 ya pedia.
    '2026.10.20 CQ-26',
    '2026.10.20 CQ-26.1',
    '2026.10.20 CQ-26.2',
    '2026.10.20 CQ-26.3',
    '2026.10.20 CQ-26.4',
    '2026.10.20 UX-30',
    '2026.10.20 UX-30.1',
    '2026.10.20 UX-30.2',
    '2026.10.20 UX-30.3',
    '2026.10.20 UX-30.4',
    '2026.10.20 layout_proportion',
    '2026.10.20 minimum_tap_target',
    '2026.10.20 minimum_text_size',
    '2026.10.20 screen_sizes',
    // Las cuarenta y siete de 2026.10.21 son los CINCO lotes que el 2026-11-29 se declararon como
    // 2026.10.21 a 2026.10.25 sobre el arbol de trabajo y que ninguno sirvio: D-103 las fundio en
    // una sola version publicada (PND-142), asi que todo lo que entro entre el 2026.10.20 servido
    // y esta publicacion declara la misma procedencia. Por decision: D-098 trae el tercer prompt
    // del peldano 3 --la forma del sistema, con su artefacto y sus cuatro preguntas--; D-099,
    // UX-31 con sus ocho caras; D-100, la forma como INSUMO del peldano 4 con las tres preguntas
    // del desvio; D-101, CQ-27 con sus cinco caras, su umbral y las dos preguntas del peldano 18;
    // y D-102, CQ-28 con seis caras y CQ-29 con tres, los dos artefactos del peldano 5 y las seis
    // preguntas repartidas en los peldanos 3, 5, 8, 9 y 19. Y el 2026-11-30, con la version
    // todavia sin servir --produccion seguia entregando 2026.10.20, preguntado por red ese dia--,
    // D-105 entro en ESTA MISMA entrada en vez de declarar otra, que es la norma corregida de
    // D-103: CQ-30 con sus cinco caras, la correspondencia entre lo que el agente construye y lo
    // que declaro el documento que lo contrato. Lo que la lista fija es el conjunto de
    // entradas, que el colapso no movio: lo unico que cambio es la etiqueta de version, y eso se
    // midio entrada por entrada antes de reescribirla.
    '2026.10.21 Before the block closes, did the agent walk what the project declared and say, affirmation by affirmation, which ones reached the table and which stayed in prose, and did the owner judge that list with his name and the date (CQ-29)?',
    // Las cinco de CQ-18 son PND-082: las caras que la regla de la accesibilidad basica no
    // tuvo el dia que el mecanismo existio, y entran con la forma de D-089 -- entradas nuevas
    // con su since_version, que es justo lo que este diferencial cuenta.
    '2026.10.21 CQ-18.1',
    '2026.10.21 CQ-18.2',
    '2026.10.21 CQ-18.3',
    '2026.10.21 CQ-18.4',
    '2026.10.21 CQ-18.5',
    '2026.10.21 CQ-27',
    '2026.10.21 CQ-27.1',
    '2026.10.21 CQ-27.2',
    '2026.10.21 CQ-27.3',
    '2026.10.21 CQ-27.4',
    '2026.10.21 CQ-27.5',
    '2026.10.21 CQ-28',
    '2026.10.21 CQ-28.1',
    '2026.10.21 CQ-28.2',
    '2026.10.21 CQ-28.3',
    '2026.10.21 CQ-28.4',
    '2026.10.21 CQ-28.5',
    '2026.10.21 CQ-28.6',
    '2026.10.21 CQ-29',
    '2026.10.21 CQ-29.1',
    '2026.10.21 CQ-29.2',
    '2026.10.21 CQ-29.3',
    '2026.10.21 CQ-30',
    '2026.10.21 CQ-30.1',
    '2026.10.21 CQ-30.2',
    '2026.10.21 CQ-30.3',
    '2026.10.21 CQ-30.4',
    '2026.10.21 CQ-30.5',
    '2026.10.21 Did every measured number land in the cell of the row of the affirmation it verifies -- the pretended response time, the volumetry the system holds -- so that which non-functional affirmations are covered is DERIVED from the table instead of being read out of a run report (CQ-28.4)?',
    '2026.10.21 Does every affirmation of what the system has to MEET have its row in the specification table, with its category, and not only the functionalities: the volumetry it holds, the pretended response time, the design conditions of the general case, of the particular cases and of the edge cases, and the pieces to build (CQ-28.1)?',
    '2026.10.21 Does every licence finding close with the decision of the owner -- accepted with its consequence, or replaced -- with who and when? The method inventories and warns: the acceptance is the owner, and an entry nobody resolved is reported as undecided and never as accepted (CQ-27, CQ-22.4).',
    '2026.10.21 Does the inventory of what the project drags in carry the LICENCE of every dependency, including the transitive ones, and is every licence outside the list the project declared reported with the obligation it imposes the day the product is distributed rather than with its name alone? A licence that could not be determined is reported as undetermined and never as permissive (CQ-27).',
    '2026.10.21 Does the record of the shape of the system exist, and does every axis of it name the magnitude that forces that choice? An axis chosen with no magnitude beside it is a preference, and the step measured the magnitudes so that it would not be one.',
    '2026.10.21 Does the record say what the system does under high demand so as not to saturate its own stack, or state that it does nothing? Stating that it does nothing is an answer; saying nothing is not.',
    '2026.10.21 Does the row of every affirmation name the mutant its test caught, so that a green nobody saw in red is not reported as coverage (CQ-28.3)?',
    '2026.10.21 Does the row of every affirmation this item covers name the test that covers it AND the red with which that test was seen failing, instead of the green alone (CQ-28.2, CQ-28.3)?',
    '2026.10.21 Does the skeleton correspond, axis by axis, to the shape the record of step 3 declared -- one program or several that talk to each other, one persistence or several, the layers it is split into and whether each one is deployed on its own, and with or without the buffer that absorbs the peaks? The agent builds the skeleton and the agent builds the chain, so holding to what was decided is the expectation and not a favour.',
    '2026.10.21 Is every deviation from that shape written down where the shape lives, saying what the record declared, what was built instead, why, and whether it is an improvement found while building or a prerequisite that turned out to be impossible? A deviation nobody wrote leaves a record that has stopped being true, and that record is what the steps after this one read.',
    '2026.10.21 Is every figure this step declared written as an affirmation that will become a ROW of the specification table when it is born at step 5 -- the volumetry, the hardware envelope, the pretended response time -- instead of staying in the prose of this record? An affirmation in prose can be neither counted nor contrasted (CQ-28.1).',
    '2026.10.21 Is the cost of migrating to the other options written, axis by axis? The decision is not only which shape, but how much being wrong about it costs.',
    '2026.10.21 Is the specification document written FROM the table and updated in the same pending item that moved it, with no affirmation that is in one and not in the other (CQ-28.5)?',
    '2026.10.21 Is there anything written outside the fixed axes, particular to this system? A set of axes covers what repeats, never what only this system has.',
    '2026.10.21 UX-31',
    '2026.10.21 UX-31.1',
    '2026.10.21 UX-31.2',
    '2026.10.21 UX-31.3',
    '2026.10.21 UX-31.4',
    '2026.10.21 UX-31.5',
    '2026.10.21 UX-31.6',
    '2026.10.21 UX-31.7',
    '2026.10.21 UX-31.8',
    '2026.10.21 Was each deviation approved by the owner BEFORE it was built? An approval after the fact is not an approval: it is a notice, and the decision it reports was taken by the agent in place of the owner.',
    '2026.10.21 accepted_licences',
    '2026.10.21 docs/ARCHITECTURE.md',
    '2026.10.21 docs/ARCHITECTURE.md',
    '2026.10.21 docs/PROFILE_MATRIX.md',
    '2026.10.21 docs/SPEC.md',
    // Las ocho de 2026.10.22 son D-109: CQ-31 con sus cinco caras, la ruta del registro de
    // riesgos aceptados y la pregunta de verificacion del peldano 6. Una regla que BLOQUEA con
    // una ruta nueva es el salto mas caro que un upgrade puede traer, y por eso el diferencial
    // la tiene que nombrar entrada por entrada.
    '2026.10.22 CQ-31',
    '2026.10.22 CQ-31.1',
    '2026.10.22 CQ-31.2',
    '2026.10.22 CQ-31.3',
    '2026.10.22 CQ-31.4',
    '2026.10.22 CQ-31.5',
    '2026.10.22 CQ-32',
    '2026.10.22 CQ-32.1',
    '2026.10.22 CQ-32.2',
    '2026.10.22 CQ-32.3',
    '2026.10.22 CQ-32.4',
    '2026.10.22 Does every accepted risk declare what will tell somebody the day the case happens, and where that is looked at? An acceptance with no mechanism does not close the decision: the owner chose to pay a price, not to be the last to know.',
    '2026.10.22 docs/ACCEPTED_RISKS.md',
    '2026.10.4 Does the recovery-manual run leave its record -- the measured end-to-end time, the exact point where the person got stuck and every word they did not understand, with a date and the name of whoever ran it -- and did every one of those words open a pending item?',
    '2026.10.5 docs/GLOSSARY.md',
    '2026.10.5 docs/PROFILES.md',
    '2026.10.8 UX-28',
  ]);
});

test('C: el diferencial de una version contra si misma esta vacio, y el borde no se cuenta dos veces', () => {
  const actual = arbol.fuentes.catalog.catalog_version;
  assert.deepEqual(diferencial(arbol.entradas, actual, actual), []);
  // Una entrada que entro EN la version fijada ya la tiene el proyecto: no entra en el
  // diferencial. Es el borde que un `>=` mal puesto convierte en trabajo inventado.
  assert.deepEqual(diferencial(arbol.entradas, '2026.10.5', '2026.10.5'), []);
  assert.equal(diferencial(arbol.entradas, '2026.10.4', '2026.10.5').length, 2);
});

test('C: los cinco evaluadores requeridos del anexo entraron con la primera version publicada', () => {
  // Medido, y es el dato que cambia como se lee un upgrade: ningun salto entre dos versiones
  // PUBLICADAS agrega hoy un evaluador requerido. El unico caso que traba un proyecto es el
  // de quien nunca fijo una version publicada y mide contra el congelado anterior a todas.
  const primera = arbol.versiones[0];
  const actual = arbol.fuentes.catalog.catalog_version;
  assert.deepEqual(evaluadoresQueTraban(arbol.pasos, primera, actual), []);
  const requeridos = arbol.pasos.flatMap((p) => (p.evaluators ?? [])
    .filter((e) => e.since_schema >= 2 && e.required)
    .map((e) => p.num + ':' + e.name + '@' + e.since_version));
  assert.deepEqual(requeridos.sort(), [
    '10:manual_cases_per_profile@2026.10.1',
    '12:heuristics@2026.10.1',
    '5:pendings_profiles@2026.10.1',
    '8:profile_matrix@2026.10.1',
    '9:heuristics@2026.10.1',
  ]);
});

test('el contrato de fijacion se publica, y la huella lo cubre', () => {
  const fuentes = cargarFuentes();
  const contenido = armarContenido(fuentes, extraerAnexo());
  assert.ok(contenido.pinning, 'el publicado no lleva el contrato de fijacion');
  assert.deepEqual(contenido.pinning.pinned_pair, ['catalog_version', 'content_hash']);
  assert.equal(contenido.pinning.upgrade.who_decides, 'owner');
  assert.ok(fuentes.schema.version_scheme.hash_covers.includes('pinning'));
  // Si estuviera fuera de la huella, una copia congelada alterada ahi cambiaria lo que el
  // proyecto cree que debe y la huella recalculada seguiria coincidiendo.
  const sinFijacion = { ...contenido, pinning: { ...contenido.pinning, upgrade: { ...contenido.pinning.upgrade, who_decides: 'tool' } } };
  assert.notEqual(
    huellaDeContenido(contenido, fuentes.schema.version_scheme.hash_covers),
    huellaDeContenido(sinFijacion, fuentes.schema.version_scheme.hash_covers),
  );
});

test('D: el documento generado trae el enunciado del dato, extraido y no transcrito', () => {
  const fij = armarContenido(cargarFuentes(), extraerAnexo()).pinning;
  // Afirmar que esta ANTES de desreferenciarlo: corrida contra un arbol sin contrato de
  // fijacion, esta prueba caia con un TypeError en vez de nombrar lo que falta, y un rojo que
  // no nombra lo que falta es la mitad de un rojo (herramienta PND-049).
  assert.ok(fij, 'el publicado no lleva el contrato de fijacion: no hay enunciado que extraer');
  for (const texto of [fij.what, fij.consumer_contract.must_record, fij.consumer_contract.forbidden, fij.upgrade.how_to_compute]) {
    assert.ok(arbol.documento.includes(texto), 'el documento no trae: ' + texto.slice(0, 60));
  }
});

test('E: la comprobacion reviso algo, y lo dice con su cuenta', () => {
  assert.equal(Object.keys(arbol.textosPorIdioma).length * 2, 16);
  // Treinta y cinco el 2026-10-27 por la manana; la trigesimo sexta es UX-28, la primera REGLA
  // que el metodo agrego despues de que esta maquinaria existiera (D-070); la trigesimo septima es
  // el primer UMBRAL, end_users_outside_the_organisation (D-076). Las diez que siguen son de
  // D-078: dos reglas, sus seis CARAS y las dos preguntas de verificacion de sus peldanos. Las
  // diez ultimas son de D-079 y D-080, y son las primeras que no tocan el Anexo H: cinco
  // artefactos y cinco preguntas sobre los peldanos 12, 13 y 23, que exigen lo que un control
  // tiene que DECLARAR al cerrar y no lo que el sistema tiene que ser. Las once de D-081 y
  // D-082 son las dos mitades de un peldano cuyo trabajo esta afuera; las siete que siguen son de
  // D-083 y D-084, y la asimetria entre ellas es el dato: del peldano 10 entra una sola
  // pregunta, porque lo que faltaba ahi era prosa y no un requisito. Las doce ultimas son de
  // D-087: una regla, sus tres caras, tres artefactos y cinco preguntas, y es el primer lote que
  // no agrega ninguna RUTA nueva -- las tres exigencias caen sobre archivos que el metodo ya pedia.
  // Las treinta y seis ultimas son de D-089, que es el lote mas grande hasta hoy: tres reglas con
  // nueve caras, la CUARTA cara de CQ-21 --la primera que una regla ya publicada gana despues de
  // entrar--, un umbral que declara el dueno, siete artefactos (dos de ellos sobre rutas NUEVAS:
  // el ensayo de restitucion del peldano 20 y el inventario del codigo de terceros que corre del
  // peldano 14) y doce preguntas de verificacion.
  // Las seis ultimas son de D-095: una regla, sus cuatro caras y una pregunta de verificacion.
  // Y las seis que siguen son de D-096: una regla con sus cinco caras, y ninguna pregunta de
  // peldano, porque lo que exige es sobre la conversacion y no sobre un artefacto.
  // Las catorce ultimas son de D-097, el primer lote que entra de a par: dos reglas con cuatro
  // caras cada una y CUATRO umbrales --tres que declara el dueno y uno que el anexo sugiere--, que
  // es el lote que mas umbrales trajo hasta hoy, y tampoco agrega ninguna ruta ni ninguna pregunta.
  // Las cinco que siguen son de D-098: el artefacto de la forma del sistema y sus cuatro
  // preguntas, que es trabajo de un peldano y no una exigencia del anexo. Y las nueve ultimas
  // son de D-099: una regla con sus OCHO caras, las mas de cualquier regla, y ninguna ruta ni
  // pregunta, por lo mismo que D-096 -- lo que exige es sobre la conversacion. Las cuatro de D-100
  // son el insumo del peldano 4 y las tres preguntas del desvio; las ocho de D-101, CQ-27 con sus
  // cinco caras, su umbral y las dos preguntas del peldano 18; y las veinticinco de D-102, que es
  // el lote que mas entradas agrego de una vez: CQ-28 con sus seis caras, CQ-29 con sus tres, los
  // dos artefactos del peldano 5 y seis preguntas repartidas en cinco peldanos. Y las seis de
  // D-105: CQ-30 con sus cinco caras, sin ruta y sin pregunta, porque lo que exige lo enuncia una
  // sola vez el anexo y el contrato que la necesita la ancla (D-044).
  // Y las cinco ultimas son PND-082, que no es una decision nueva sino la mitad que D-078 dejo
  // pendiente: las cinco caras de CQ-18, sin ruta, sin pregunta y sin umbral, porque el
  // enunciado de la regla no cambia y lo que entra es lo que se puede apagar de a uno.
  // Y las ocho de D-109: CQ-31 con sus cinco caras, la ruta del registro de riesgos aceptados y la
  // pregunta de verificacion del peldano 6. Es el primer lote desde D-089 que agrega una RUTA
  // nueva con una regla que BLOQUEA, que es el salto mas caro que un upgrade puede traer.
  // Y las cinco de D-110: CQ-32 con sus cuatro caras, sin ruta y sin pregunta, porque lo que exige
  // lo enuncia una sola vez el anexo y ninguna comprobacion puede recorrer la prosa buscando cifras.
  assert.equal(arbol.entradas.length, 220, 'las entradas agregadas despues del congelado, medidas el 2026-11-30');
  assert.deepEqual(arbol.entradas.filter((e) => e.donde.startsWith('catalog.rules')).map((e) => e.que), ['CQ-19', 'CQ-20', 'CQ-21', 'CQ-22', 'CQ-23', 'CQ-24', 'CQ-25', 'CQ-26', 'UX-28', 'UX-29', 'UX-30', 'UX-31', 'CQ-27', 'CQ-28', 'CQ-29', 'CQ-30', 'CQ-31', 'CQ-32'],
    'una regla agregada despues del congelado entra en el diferencial: sin esto un upgrade la omitia en silencio');
  // Y una cara, por el mismo argumento una capa adentro: se puede apagar sola, asi que un
  // diferencial que cuenta la regla y no sus caras dice que entra una cosa cuando entran cinco.
  assert.deepEqual(arbol.entradas.filter((e) => e.donde.startsWith('catalog.faces')).map((e) => e.que),
    ['CQ-18.1', 'CQ-18.2', 'CQ-18.3', 'CQ-18.4', 'CQ-18.5',
      'CQ-19.1', 'CQ-19.2', 'CQ-19.3', 'CQ-19.4', 'CQ-20.1', 'CQ-20.2', 'CQ-21.1', 'CQ-21.2', 'CQ-21.3', 'CQ-21.4',
      'CQ-22.1', 'CQ-22.2', 'CQ-22.3', 'CQ-22.4', 'CQ-23.1', 'CQ-23.2', 'CQ-23.3', 'CQ-24.1', 'CQ-24.2',
      'CQ-25.1', 'CQ-25.2', 'CQ-25.3', 'CQ-25.4', 'CQ-26.1', 'CQ-26.2', 'CQ-26.3', 'CQ-26.4',
      'UX-29.1', 'UX-29.2', 'UX-29.3', 'UX-29.4', 'UX-29.5', 'UX-30.1', 'UX-30.2', 'UX-30.3', 'UX-30.4',
      'UX-31.1', 'UX-31.2', 'UX-31.3', 'UX-31.4', 'UX-31.5', 'UX-31.6', 'UX-31.7', 'UX-31.8',
      'CQ-27.1', 'CQ-27.2', 'CQ-27.3', 'CQ-27.4', 'CQ-27.5',
      'CQ-28.1', 'CQ-28.2', 'CQ-28.3', 'CQ-28.4', 'CQ-28.5', 'CQ-28.6', 'CQ-29.1', 'CQ-29.2', 'CQ-29.3',
      'CQ-30.1', 'CQ-30.2', 'CQ-30.3', 'CQ-30.4', 'CQ-30.5',
      'CQ-31.1', 'CQ-31.2', 'CQ-31.3', 'CQ-31.4', 'CQ-31.5',
      'CQ-32.1', 'CQ-32.2', 'CQ-32.3', 'CQ-32.4'],
    'las caras entran en el diferencial con su procedencia (D-078, D-087, D-089, D-095, D-096, D-097, D-099, D-101, D-102, D-105, D-109, D-110). Las de CQ-18 abren la lista y son las ultimas que entraron: el dato las declara en el orden de su regla, no en el de su fecha (PND-082)');
  assert.deepEqual(arbol.entradas.filter((e) => e.donde.startsWith('catalog.thresholds')).map((e) => e.que), ['end_users_outside_the_organisation', 'acceptable_data_loss_window', 'minimum_text_size', 'minimum_tap_target', 'screen_sizes', 'layout_proportion', 'accepted_licences'],
    'un umbral agregado despues del congelado entra en el diferencial: declararlo o no cambia la severidad de su regla');
  assert.ok(arbol.versiones.length >= 7, 'el registro de versiones tiene al menos las siete publicadas');
});
