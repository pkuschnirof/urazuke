// La forma de la pregunta, contra el arbol y contra el dato (UX-28, D-070).
//
// Por que existe. El metodo ordenaba preguntar veintidos veces y no decia como. Ahora la forma
// es una regla con identificador y una clausula en los prompts; esta prueba es lo que impide que
// la clausula se caiga de un idioma sin que nadie se entere, que es lo unico de esto que una
// maquina puede vigilar.
//
// Y trae sus rojos deliberados, por el mismo motivo que los del validador: una comprobacion que
// nadie vio caer no demuestra que guarde nada. En este proyecto ya pasaron cinco guardas
// dormidas; esta nace con las dos direcciones ejercitadas.
//
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cargarFuentes } from '../build/gates_lib.mjs';
import {
  IDIOMAS, CLAUSULA_EN, TRADUCCIONES, CAMPO,
  CLAUSULA_DESCUBRIR_EN, TRADUCCIONES_DESCUBRIR, CLAUSULAS,
  CLAUSULA_COBERTURA_EN, TRADUCCIONES_COBERTURA, CAMPO_COBERTURA,
  bloquesDeCita, clausulasQueFaltan, simetriaConElDato, simetriaDeUnaClausula, simetriaConElCatalogo,
  leerArbol, contar,
} from '../build/forma_de_la_pregunta.mjs';

const arbol = leerArbol();
const fuentes = cargarFuentes();

test('A: las tres clausulas inglesas estan en todos los prompts de los ocho idiomas', () => {
  const hallazgos = clausulasQueFaltan(arbol).filter((h) => h.includes('clausula inglesa'));
  assert.deepEqual(hallazgos, [], 'cada pieza inglesa es una sola y esta en todos');
  const { prompts } = contar(arbol);
  assert.equal(prompts, 584, 'setenta y tres prompts por ocho idiomas');
  assert.deepEqual(CLAUSULAS.map((c) => c.regla), ['UX-28', 'UX-29', 'UX-31'],
    'la que decide, la que descubre y la que cubre: tres reglas sobre la conversacion (D-096, D-099)');
});

test('B: cada bloque de traduccion lleva las tres clausulas de su idioma', () => {
  const hallazgos = clausulasQueFaltan(arbol).filter((h) => h.includes('la traduccion ['));
  assert.deepEqual(hallazgos, []);
  const { traducciones } = contar(arbol);
  assert.equal(traducciones, 511, 'setenta y tres por los siete idiomas que traducen la pieza');
  for (const c of CLAUSULAS) {
    assert.deepEqual(Object.keys(c.traducciones).sort(), IDIOMAS.filter((i) => i !== 'en').sort(),
      'el ingles no traduce su propia pieza: el prompt ya esta en ingles (' + c.regla + ')');
  }
});

test('C: los niveles de cada clausula son los que declara el dato, campo por campo', () => {
  assert.deepEqual(simetriaConElDato(fuentes.schema), []);
  assert.deepEqual(fuentes.schema.enums[CAMPO], ['beginner', 'decision_maker', 'technical']);
  assert.deepEqual(fuentes.schema.enums[CAMPO_COBERTURA], ['demo', 'production', 'enterprise']);
  for (const campo of [CAMPO, CAMPO_COBERTURA]) {
    assert.ok(campo in fuentes.schema.project_config.fields,
      'el contrato de configuracion declara ' + campo + ': una herramienta no lo adivina');
  }
  // La de UX-29 no nombra ningun campo y no tiene que nombrarlo: la comprobacion C solo
  // recorre las clausulas que declaran uno, que es lo que la vuelve generica y no una lista.
  assert.deepEqual(CLAUSULAS.filter((c) => c.campo).map((c) => c.regla), ['UX-28', 'UX-31']);
});

test('la regla que cubre existe en el dato con sus ocho caras (D-099)', () => {
  const r = fuentes.heuristics.rules.find((x) => x.id === 'UX-31');
  assert.ok(r, 'UX-31 no esta en el dato');
  assert.equal(r.family, 'B6', 'vive con la pregunta al dueno');
  assert.equal(r.initial_severity, 'warns');
  assert.equal(r.human_red, true);
  assert.deepEqual(r.anchor.steps, [2], 'se engancha en la definicion, que es donde se propone');
  assert.equal(r.faces.length, 8, 'las ocho obligaciones que el dueno dicto, una por cara');
  assert.deepEqual(r.faces.map((c) => c.id), [
    'UX-31.1', 'UX-31.2', 'UX-31.3', 'UX-31.4', 'UX-31.5', 'UX-31.6', 'UX-31.7', 'UX-31.8']);
  assert.ok(fuentes.heuristics.scoreboard.human_outside_the_percentage.includes('UX-31'),
    'queda fuera del porcentaje, como las otras dos de la conversacion');
  for (const id of ['UX-28', 'UX-29']) {
    assert.ok(fuentes.heuristics.scoreboard.human_outside_the_percentage.includes(id),
      id + ' tambien: el anexo la declara afuera desde el dia que entro, y el dato no la nombraba (D-099)');
  }
});

test('la clausula que cubre dice las ocho cosas que su regla exige', () => {
  assert.ok(CLAUSULA_COBERTURA_EN.includes('how deep the coverage has to go'), 'el nivel, primero');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('there is no default'), 'y sin valor por omision');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('research the matter in depth'), 'la investigacion');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('where you researched it'), 'con su fuente');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('the minor casuistics'), 'las clases de caso');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('one framework that resolves all of them'), 'el marco');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('what it costs'), 'la calificacion');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('a case I would add that you did not see'), 'el caso que no vio');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('I choose what stays in'), 'la eleccion es del dueno');
  assert.ok(CLAUSULA_COBERTURA_EN.includes('professional product'), 'y la demostracion no lo es');
  assert.deepEqual(Object.keys(TRADUCCIONES_COBERTURA).sort(), IDIOMAS.filter((i) => i !== 'en').sort());
});

test('la regla existe en el dato con la severidad y el instrumento que el anexo declara', () => {
  const r = fuentes.heuristics.rules.find((x) => x.id === 'UX-28');
  assert.ok(r, 'UX-28 esta en gates/heuristics.json');
  assert.equal(r.group, 'usability');
  assert.equal(r.family, 'B6');
  assert.equal(r.initial_severity, 'warns', 'avisa: ninguna prueba puede mirar una pregunta concreta');
  assert.equal(r.human_red, true);
  assert.equal(r.timing.value, 'pending_close');
  assert.equal(r.checker_declared_by, 'owner');
  assert.deepEqual(r.anchor.steps, [1], 'se ancla donde nace el contrato de convivencia');
});

test('D: cada clausula nombra una regla que el catalogo declara, en B6 y avisando', () => {
  assert.deepEqual(simetriaConElCatalogo(fuentes.heuristics), []);
});

test('la regla que descubre existe en el dato con sus cinco caras (D-096)', () => {
  const r = fuentes.heuristics.rules.find((x) => x.id === 'UX-29');
  assert.ok(r, 'UX-29 esta en gates/heuristics.json');
  assert.equal(r.group, 'usability');
  assert.equal(r.family, 'B6', 'la misma familia que UX-28: la pregunta al dueno');
  assert.equal(r.initial_severity, 'warns', 'avisa: ninguna prueba puede mirar una pregunta concreta');
  assert.equal(r.human_red, true);
  assert.equal(r.timing.value, 'pending_close');
  assert.equal(r.checker_declared_by, 'owner');
  assert.deepEqual(r.anchor.steps, [1], 'se ancla donde nace el contrato de convivencia, como UX-28');
  assert.deepEqual(r.faces.map((c) => c.id),
    ['UX-29.1', 'UX-29.2', 'UX-29.3', 'UX-29.4', 'UX-29.5']);
  for (const c of r.faces) {
    assert.equal(c.since_version, r.since_version, 'las cinco entraron con la regla');
    assert.equal(c.statement.section, '5', 'el enunciado vive en el anexo y el dato lleva el puntero');
  }
});

test('el texto de UX-28 no se toco: la clausula que decide sigue byte a byte (D-061)', () => {
  assert.ok(CLAUSULA_EN.startsWith('When you need a decision from me, ask it with the four parts of UX-28'));
  assert.ok(CLAUSULA_EN.includes('the question itself with its possible answers numbered'),
    'UX-28 sigue pidiendo las respuestas enumeradas: lo que cambio es su alcance, no su texto');
  assert.ok(CLAUSULA_DESCUBRIR_EN.includes('no numbered list of answers'),
    'y la que descubre pide lo contrario, para la pregunta que descubre');
  assert.ok(CLAUSULA_DESCUBRIR_EN.includes('in the design too'),
    'el espacio de charla no enumerada tambien en el diseno (UX-29.3)');
  assert.ok(CLAUSULA_DESCUBRIR_EN.includes('say what you are about to infer'),
    'la inferencia declarada (UX-29.4)');
  assert.ok(CLAUSULA_DESCUBRIR_EN.includes('ask me whether I have my own rules'),
    'y quien pide puede saber mas que el agente (UX-29.5)');
});

/* ---------- los rojos deliberados ---------- */

test('rojo deliberado: a un prompt le falta la clausula', () => {
  const roto = JSON.parse(JSON.stringify(arbol));
  roto.es[0].texto = roto.es[0].texto.replace(CLAUSULA_EN.slice(0, 40), 'When you need a decision from me, just ask');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('no lleva la clausula inglesa')),
    'tiene que caer nombrando el archivo y el bloque: ' + JSON.stringify(hallazgos.slice(0, 2)));
});

test('rojo deliberado: a un prompt le falta la clausula que descubre', () => {
  const roto = JSON.parse(JSON.stringify(arbol));
  roto.en[0].texto = roto.en[0].texto.replace(CLAUSULA_DESCUBRIR_EN.slice(0, 40),
    'When what you need is not a decision, improvise');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('no lleva la clausula inglesa de UX-29')),
    JSON.stringify(hallazgos.slice(0, 2)));
  assert.ok(!hallazgos.some((h) => h.includes('de UX-28')), 'y la de UX-28 sigue en su lugar');
});

test('rojo deliberado: una traduccion perdio la clausula que descubre', () => {
  const roto = JSON.parse(JSON.stringify(arbol));
  // El trozo declarado se mide sobre el bloque ya normalizado, asi que la mutacion se hace
  // sobre una pieza que si esta literal en el arbol: la linea viene cortada en el markdown.
  roto.de[0].texto = roto.de[0].texto.replaceAll('vier Forderungen', 'vier Bedingungen');
  assert.ok(!roto.de[0].texto.includes('vier Forderungen'), 'la mutacion entro');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('la traduccion [de] no lleva la clausula de UX-29')),
    JSON.stringify(hallazgos.slice(0, 2)));
});

test('rojo deliberado: una clausula nombra una regla que el catalogo no tiene', () => {
  const hallazgos = simetriaConElCatalogo({ rules: [] }, CLAUSULAS);
  assert.ok(hallazgos.some((h) => h.includes('nombra UX-28, que el catalogo del anexo no declara')),
    JSON.stringify(hallazgos));
  assert.ok(hallazgos.some((h) => h.includes('nombra UX-29, que el catalogo del anexo no declara')));
});

test('rojo deliberado: la regla de la conversacion entro bloqueando', () => {
  const heuristics = {
    rules: [{ id: 'UX-29', family: 'B6', initial_severity: 'blocks', human_red: true }],
  };
  const hallazgos = simetriaConElCatalogo(heuristics, [CLAUSULAS[1]]);
  assert.ok(hallazgos.some((h) => h.includes('severidad "blocks"')), JSON.stringify(hallazgos));
});

test('rojo deliberado: una traduccion perdio la clausula', () => {
  const roto = JSON.parse(JSON.stringify(arbol));
  roto.it[0].texto = roto.it[0].texto.replace(TRADUCCIONES.it, 'le quattro parti');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('la traduccion [it] no lleva la clausula')), JSON.stringify(hallazgos.slice(0, 2)));
});

// Los tres rojos del dato se alimentan de un esquema LITERAL y no del vivo, por dos motivos:
// el rojo tiene que ser el de la mutacion y no el del estado del arbol, y un recibo de rojo que
// corre esta prueba contra un arbol anterior no tiene que explotar por un campo que ahi no
// existia. Es el defecto que el rojo de la version fijada tuvo hasta hoy (herramienta PND-049).
const ESQUEMA_MINIMO = {
  enums: {
    [CAMPO]: ['beginner', 'decision_maker', 'technical'],
    [CAMPO_COBERTURA]: ['demo', 'production', 'enterprise'],
  },
  project_config: { fields: { [CAMPO]: 'declarado', [CAMPO_COBERTURA]: 'declarado' } },
};

test('rojo deliberado: el dato declara un nivel que la clausula no nombra', () => {
  const schema = { ...ESQUEMA_MINIMO, enums: { [CAMPO]: [...ESQUEMA_MINIMO.enums[CAMPO], 'auditor'] } };
  const hallazgos = simetriaConElDato(schema);
  assert.ok(hallazgos.some((h) => h.includes('no nombra el nivel "auditor"')), JSON.stringify(hallazgos));
});

test('rojo deliberado: la clausula nombra un nivel que el dato no declara', () => {
  const hallazgos = simetriaDeUnaClausula(ESQUEMA_MINIMO, CAMPO, CLAUSULA_EN.replace('`technical`', '`expert`'));
  assert.ok(hallazgos.some((h) => h.includes('nombra "expert"')), JSON.stringify(hallazgos));
  assert.ok(hallazgos.some((h) => h.includes('no nombra el nivel "technical"')), 'y el que falta');
});

test('rojo deliberado: el contrato de configuracion no declara el campo', () => {
  const schema = { ...ESQUEMA_MINIMO, project_config: { fields: {} } };
  const hallazgos = simetriaConElDato(schema);
  assert.ok(hallazgos.some((h) => h.includes('no declara el campo')), JSON.stringify(hallazgos));
});

test('rojo deliberado: el dato no declara el enum', () => {
  const hallazgos = simetriaDeUnaClausula({ ...ESQUEMA_MINIMO, enums: {} }, CAMPO, CLAUSULA_EN);
  assert.ok(hallazgos.length === 1 && hallazgos[0].includes('no declara el enum'),
    'un solo hallazgo, y dice que el dato no tiene los niveles: ' + JSON.stringify(hallazgos));
});

test('rojo deliberado: el dato le cambia un nivel a la cobertura y la clausula se queda', () => {
  const schema = {
    ...ESQUEMA_MINIMO,
    enums: { ...ESQUEMA_MINIMO.enums, [CAMPO_COBERTURA]: ['demo', 'production', 'corporate'] },
  };
  const hallazgos = simetriaConElDato(schema);
  assert.ok(hallazgos.some((h) => h.includes('no nombra el nivel "corporate"')), JSON.stringify(hallazgos));
  assert.ok(hallazgos.some((h) => h.includes('nombra "enterprise"')), 'y el que sobro');
});

test('rojo deliberado: a un prompt le falta la clausula que cubre', () => {
  const roto = { en: [{ ...arbol.en[0] }] };
  roto.en[0].texto = roto.en[0].texto.replace(CLAUSULA_COBERTURA_EN.slice(0, 40),
    'Before you propose how something will be handled, go ahead');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('no lleva la clausula inglesa de UX-31')), JSON.stringify(hallazgos));
});

test('rojo deliberado: una traduccion perdio la clausula que cubre', () => {
  const roto = { it: [{ ...arbol.it[1] }] };
  roto.it[0].texto = roto.it[0].texto.replace(TRADUCCIONES_COBERTURA.it, 'le esigenze della regola');
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('[it] no lleva la clausula de UX-31')), JSON.stringify(hallazgos));
});

test('rojo deliberado: un bloque con una etiqueta de idioma que nadie declaro', () => {
  const roto = { es: [{ ruta: 'inventado.md', texto: '> [xx]\n> algo en un idioma que el metodo no declara.\n' }] };
  const hallazgos = clausulasQueFaltan(roto);
  assert.ok(hallazgos.some((h) => h.includes('etiqueta de idioma "xx"')), JSON.stringify(hallazgos));
});

test('la lectura de bloques distingue el prompt de su traduccion', () => {
  const md = '> el prompt.\n\n> [es]\n> la traduccion.\n\ntexto suelto\n';
  assert.deepEqual(bloquesDeCita(md), [
    { etiqueta: null, texto: 'el prompt.' },
    { etiqueta: 'es', texto: '[es] la traduccion.' },
  ]);
});
