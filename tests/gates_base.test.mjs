// La base: el catalogo valida, y lo que corresponde a lo que la herramienta ya hacia
// cumplir es identico a lo que tenia compilado el dia en que el metodo tomo la propiedad.
// Uso: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cargarFuentes, extraerAnexo, proyectarPasoABase } from '../build/gates_lib.mjs';
import { validar } from '../build/gates_validate.mjs';

const fuentes = cargarFuentes();
const anexo = extraerAnexo();

test('el catalogo del repositorio valida sin un solo error', () => {
  const errores = validar(fuentes, anexo);
  assert.deepEqual(errores, [], 'errores: ' + errores.map((e) => e.code + ' ' + e.que).join(' | '));
});

test('diferencia cero: los 24 peldanos proyectados a la base son identicos al congelado', () => {
  assert.equal(fuentes.steps.steps.length, 24);
  assert.equal(fuentes.baseline.steps.length, 24);
  for (const paso of fuentes.steps.steps) {
    const base = fuentes.baseline.steps.find((s) => s.num === paso.num);
    assert.ok(base, 'el peldano ' + paso.num + ' no esta en el congelado');
    assert.deepStrictEqual(proyectarPasoABase(paso), base, 'el peldano ' + paso.num + ' difiere de la base');
  }
});

test('diferencia cero: las 8 estaciones proyectadas a la base son identicas al congelado', () => {
  assert.equal(fuentes.stations.stations.length, 8);
  for (const est of fuentes.stations.stations) {
    const base = fuentes.baseline.stations.find((s) => s.num === est.num);
    assert.ok(base, 'la estacion N' + est.num + ' no esta en el congelado');
    assert.deepStrictEqual(proyectarPasoABase(est), base, 'la estacion N' + est.num + ' difiere de la base');
  }
});

test('la base no se edita: ninguna entrada sin since_schema cambio de contenido', () => {
  // Es el complemento del test anterior visto desde el otro lado: toda entrada de la
  // base sigue estando, tal cual, entre las entradas sin since_schema.
  for (const base of fuentes.baseline.steps) {
    const paso = fuentes.steps.steps.find((s) => s.num === base.num);
    const deLaBase = paso.artifacts.filter((a) => !a.since_schema);
    assert.deepStrictEqual(deLaBase, base.artifacts, 'cambiaron los artefactos de base del peldano ' + base.num);
    assert.deepStrictEqual(paso.verify.filter((v) => typeof v === 'string'), base.verify, 'cambiaron las verificaciones de base del peldano ' + base.num);
  }
});

test('lo nuevo entra declarado: todo agregado lleva since_schema 2 y nada mas', () => {
  const nuevos = [];
  for (const paso of [...fuentes.steps.steps, ...fuentes.stations.stations]) {
    for (const a of [...(paso.inputs ?? []), ...paso.artifacts]) if (a.since_schema) nuevos.push(a.since_schema);
    for (const v of paso.verify) if (typeof v !== 'string') nuevos.push(v.since_schema);
    for (const e of paso.evaluators) if (e.since_schema !== 1) nuevos.push(e.since_schema);
  }
  assert.ok(nuevos.length > 0, 'no hay ni un agregado: el Anexo H no entro');
  assert.deepEqual([...new Set(nuevos)], [2], 'hay agregados con un since_schema que no es 2');
});

test('las cinco anclas del Anexo H estan enganchadas en los peldanos 5, 8, 9, 10 y 12', () => {
  const esperado = { 1: [5, 'pendings_profiles'], 2: [8, 'profile_matrix'], 3: [9, 'heuristics'], 4: [10, 'manual_cases_per_profile'], 5: [12, 'heuristics'] };
  for (const [id, [num, evaluador]] of Object.entries(esperado)) {
    const ancla = fuentes.heuristics.anchors.find((a) => String(a.id) === id);
    assert.ok(ancla, 'falta el ancla ' + id);
    assert.equal(ancla.step, num);
    assert.equal(ancla.evaluator, evaluador);
    const paso = fuentes.steps.steps.find((s) => s.num === num);
    assert.ok(paso.evaluators.some((e) => e.name === evaluador && e.since_schema === 2),
      'el peldano ' + num + ' no declara el evaluador ' + evaluador);
  }
});

test('el camino heredado hereda las cinco anclas al entrar al bucle por el peldano 5', () => {
  assert.equal(fuentes.stations.loop_entry.step, 5);
  assert.deepEqual(fuentes.stations.loop_entry.inherits_anchors, [1, 2, 3, 4, 5]);
});

test('las severidades iniciales son las que fijo D-048, regla por regla', () => {
  const r = fuentes.heuristics.rules;
  const ids = (f) => r.filter(f).map((x) => x.id).sort();
  assert.deepEqual(
    ids((x) => x.group === 'code_quality' && x.initial_severity === 'blocks' && !x.applies_if),
    ['CQ-01', 'CQ-02', 'CQ-03', 'CQ-04', 'CQ-05', 'CQ-06', 'CQ-08', 'CQ-11', 'CQ-12', 'CQ-13', 'CQ-14', 'CQ-15', 'CQ-16', 'CQ-17', 'CQ-19', 'CQ-20', 'CQ-21', 'CQ-22', 'CQ-23', 'CQ-24', 'CQ-25', 'CQ-26', 'CQ-28', 'CQ-31', 'CQ-32'],
    'en calidad bloquean veinticinco desde el dia uno: catorce desde D-048, las dos del recibo desde D-078, la del alcance desde D-087, las tres de D-089, la de lo servido de D-095, la de la geometria de D-097, la de la tabla de la especificacion de D-102 la del riesgo aceptado de D-109 y la de la cifra medida de D-110');
  // CQ-27 (licencias, D-101), CQ-29 (la cobertura de la especificacion, D-102) y CQ-30 (la
  // correspondencia con el documento que contrato la pieza, D-105) avisan por razones distintas de
  // las tres primeras: el inventario, la forma de la fila y el desvio escrito son mecanicos, y lo
  // que queda --si una consecuencia es aceptable, si la enumeracion esta completa, si lo construido
  // se corresponde con lo declarado-- lo juzga el dueno leyendo.
  assert.deepEqual(ids((x) => x.group === 'code_quality' && x.initial_severity === 'warns'), ['CQ-07', 'CQ-10', 'CQ-18', 'CQ-27', 'CQ-29', 'CQ-30'], 'avisan seis, y solo seis');
  assert.equal(r.find((x) => x.id === 'CQ-09').applies_if, 'real_users', 'CQ-09 bloquea donde hay usuarios reales');
  assert.deepEqual(
    ids((x) => x.group === 'usability' && x.initial_severity === 'blocks'),
    ['UX-02', 'UX-03', 'UX-08', 'UX-09', 'UX-10', 'UX-11', 'UX-12', 'UX-15', 'UX-16', 'UX-22', 'UX-27'],
    'en usabilidad bloquean once');
  assert.deepEqual(ids((x) => x.group === 'usability' && x.initial_severity === 'records'), ['UX-06'], 'UX-06 solo registra');
  // UX-28 entro el 2026-10-27 (D-070) y es la quinta de rojo humano: la forma de la pregunta la
  // juzga el dueno al cierre del pendiente, por el mismo motivo que la captura de UX-27.
  // CQ-29 entro el 2026-11-29 (D-102) y es la primera de la Parte A con rojo humano que ademas
  // queda FUERA del porcentaje del tablero: que la tabla tenga toda afirmacion no lo puede mirar
  // ninguna comprobacion.
  assert.deepEqual(ids((x) => x.human_red), ['CQ-12', 'CQ-14', 'CQ-29', 'CQ-30', 'CQ-32', 'UX-22', 'UX-27', 'UX-28', 'UX-29', 'UX-30', 'UX-31'], 'once reglas se verifican con rojo humano');
  assert.deepEqual(ids((x) => x.group === 'usability' && x.initial_severity === 'warns' && x.human_red), ['UX-28', 'UX-29', 'UX-30', 'UX-31'],
    'las tres de la conversacion y la de la mirada avisan y se verifican a mano: ninguna prueba puede mirar una pregunta concreta, ni decidir si una pantalla acompana, ni decir si falta el caso que importa');
});

test('el conteo correcto es sesenta y tres: 32 de calidad y 31 de usabilidad', () => {
  // Era cuarenta y cinco hasta el 2026-10-27, cuando entro UX-28 (D-070); cuarenta y seis hasta
  // el 2026-11-01, cuando entraron CQ-19 y CQ-20 (D-078); cuarenta y ocho hasta el 2026-11-03,
  // cuando entro CQ-21 (D-087); y cuarenta y nueve hasta el 2026-11-07, cuando entraron CQ-22,
  // CQ-23 y CQ-24 (D-089); cincuenta y dos hasta el 2026-11-08, cuando entro CQ-25 (D-095); y
  // cincuenta y tres hasta el 2026-11-28, cuando entro UX-29, la pregunta que descubre (D-096); y
  // cincuenta y cuatro hasta ese mismo dia, en el segundo lote, cuando entraron CQ-26 y UX-30, las
  // dos mitades de la geometria de lo dibujado (D-097); cincuenta y siete hasta el 2026-11-29,
  // cuando entro UX-31, la cobertura de lo que se propone (D-099); cincuenta y ocho ese mismo dia
  // con CQ-27, la licencia de lo que el proyecto arrastra (D-101); y sesenta en el tercer lote del
  // mismo dia, con CQ-28 y CQ-29, las dos mitades de la tabla de la especificacion (D-102); y
  // sesenta y una desde el 2026-11-30, con CQ-30, la correspondencia entre lo que el agente
  // construye y lo que declaro el documento que lo contrato (D-105); sesenta y dos ese mismo dia,
  // en el segundo lote, con CQ-31, el riesgo aceptado que no cierra la decision sin su mecanismo
  // de aviso (D-109); y sesenta y tres en el tercero, con CQ-32, la cifra que nace envejecida y
  // se escribe con el comando y el commit en que se midio (D-110). La
  // cuenta se congela aca a proposito: es el unico lugar del arbol que cae si una regla entra o
  // sale sin decision. Y el 2026-11-29 se midio que cae de verdad: el lote de CQ-27 no la movio y
  // la suite quedo en rojo hasta que alguien corrio node --test (PND-143).
  assert.equal(fuentes.heuristics.rules.length, 63);
  assert.equal(fuentes.heuristics.rules.filter((r) => r.group === 'code_quality').length, 32);
  assert.equal(fuentes.heuristics.rules.filter((r) => r.group === 'usability').length, 31);
  assert.equal(fuentes.heuristics.counts.total, 63, 'la cuenta declarada es la real');
});

test('todo enunciado se resuelve contra el anexo, y ninguno esta transcrito en los datos', () => {
  for (const r of fuentes.heuristics.rules) {
    const a = anexo.reglas.get(r.id);
    assert.ok(a, 'la regla ' + r.id + ' no tiene fila en el anexo');
    assert.ok(a.enunciado.length > 20, 'el enunciado de ' + r.id + ' se extrajo vacio o truncado');
    assert.ok(!('text' in r.statement), 'la regla ' + r.id + ' trae el texto transcrito en los datos');
    assert.ok(!('document' in r.statement), 'la regla ' + r.id + ' repite la ruta del anexo');
  }
  assert.equal(anexo.reglas.size, 63, 'el anexo declara ' + anexo.reglas.size + ' reglas');
  assert.deepEqual(anexo.problemas, []);
});

// Las caras (D-078). Se congelan aca por la misma razon que la cuenta de reglas: una cara que
// entra o sale sin decision tiene que hacer caer algo, y lo que una cara habilita --apagar una
// sola comprobacion de una regla-- es justo lo que no se puede dejar aparecer en silencio.
test('las caras son setenta y siete, cuelgan de su regla y su enunciado se extrae del anexo', () => {
  const conCaras = fuentes.heuristics.rules.filter((r) => r.faces);
  assert.deepEqual(conCaras.map((r) => r.id), ['CQ-18', 'CQ-19', 'CQ-20', 'CQ-21', 'CQ-22', 'CQ-23', 'CQ-24', 'CQ-25', 'CQ-26', 'UX-29', 'UX-30', 'UX-31', 'CQ-27', 'CQ-28', 'CQ-29', 'CQ-30', 'CQ-31', 'CQ-32'], 'las dieciocho reglas con caras, en el orden en que el dato las declara: CQ-18 abre la lista porque es la primera por id, y llego un mes despues que el mecanismo (PND-082)');
  assert.deepEqual(conCaras.map((r) => r.faces.length), [5, 4, 2, 4, 4, 3, 2, 4, 4, 5, 4, 8, 5, 6, 3, 5, 5, 4], 'cinco, cuatro, dos, cuatro, cuatro, tres, dos, cuatro, cuatro, cinco, cuatro, ocho, cinco, seis, tres, cinco, cinco y cuatro caras');
  assert.equal(anexo.caras.size, 77, 'el anexo declara ' + anexo.caras.size + ' caras');
  for (const r of conCaras) {
    for (const c of r.faces) {
      assert.ok(c.id.startsWith(r.id + '.'), 'la cara ' + c.id + ' cuelga de ' + r.id);
      assert.ok(!('text' in c.statement), 'la cara ' + c.id + ' trae el texto transcrito en los datos');
      const fila = anexo.caras.get(c.id);
      assert.ok(fila, 'la cara ' + c.id + ' no tiene fila en el anexo');
      assert.ok(fila.nombre.length > 2, 'la cara ' + c.id + ' se extrajo sin nombre');
      assert.ok(fila.enunciado.length > 20, 'el enunciado de ' + c.id + ' se extrajo vacio o truncado');
    }
  }
  // Y la politica, que es lo que hace que una cara apagada no se pueda esconder.
  const p = fuentes.heuristics.faces;
  assert.ok(p.never_reported_as_fulfilled.includes('never reported as'), 'una regla con una cara apagada no se informa como cumplida');
  assert.ok(p.count_is_derived.includes('derived'), 'la cuenta de caras se deriva');
  assert.equal(fuentes.heuristics.switch_off.by_face, 'see heuristics.faces.switch_off_record');
});

test('ningun umbral esta inventado: valor nulo si y solo si no esta declarado', () => {
  for (const u of fuentes.adapters.thresholds) assert.equal(u.value === null, u.declared === false, 'el umbral ' + u.id);
  assert.deepEqual(
    fuentes.adapters.thresholds.filter((u) => u.declared).map((u) => [u.id, u.value]),
    [['lines_per_file', 300], ['lines_per_function', 40], ['layout_proportion', 'golden_ratio']],
    'los umbrales que el anexo declara son los dos del tamano y el criterio de la distribucion, que entro con UX-30 (D-097) y es el unico SUGERIDO: el proyecto puede declarar otra proporcion o ninguna, y apartarse de la sugerida no es un hallazgo');
});

test('las fuentes de gates/ son ASCII puro', () => {
  const errores = validar(fuentes, anexo).filter((e) => e.code === 'E_ASCII');
  assert.deepEqual(errores, []);
});

test('el registro de apagado es el mismo en el catalogo y en la configuracion que lo consume', () => {
  assert.deepEqual(fuentes.heuristics.switch_off.requires, fuentes.schema.project_config.switch_off_record);
  for (const campo of ['reason', 'authorized_by', 'review_date']) {
    assert.ok(fuentes.heuristics.switch_off.requires.includes(campo), 'D-046 exige ' + campo);
  }
});
