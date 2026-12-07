// Los rojos deliberados de la sonda de lo publicado: una produccion mentida por cada cara
// (D-094, PND-123).
//
// Una guarda que nadie vio caer no demuestra que guarde nada, y en este proyecto ya paso cinco
// veces. Aca se miente la produccion por cada comprobacion y se exige que el hallazgo salga, que
// sea UNO, y que nombre su cara: un rojo que dice "produccion no coincide" obliga a buscar donde,
// y eso es trabajo que la sonda ya hizo.
//
// Las dos mentiras que mas valen son las dos caras de "servido no es publicado", porque son las
// dos que el metodo ya pago en la vida real:
//   S2 con MAS bytes  -> algo que nadie commiteo y llega al lector (el 2026-11-08, el script del
//                        hospedaje en las ochenta y cuatro paginas).
//   S2 con MENOS bytes -> algo commiteado que no llega (el 2026-10-24, el .htaccess del portal
//                        que el rsync excluia).
// La segunda nunca habia tenido guarda. Esta es la primera.
//
// Uso: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comprobar, clasificarRondas } from '../build/sonda_publicado.mjs';

const BLOQUE = "<script>_trfd.push({'tccl.baseHost':'ajeno.example'})</script>"
  + "<script src='https://ajeno.example/traffic.js'></script>";
const INYECCIONES = [
  { id: 'inyeccion-del-hospedaje', host: 'ajeno.example', snippet: BLOQUE, pages: 'every_published_page' },
];
const ARBOL = '<html><body><p>hola</p><script src="vendor/x.js"></script></body></html>';
const servir = (arbol) => ({ status: 200, texto: arbol.replace('</body>', '</body>' + BLOQUE) });

/** El estado sano, del que cada prueba rompe UNA cosa. */
const sano = () => ({
  inyecciones: INYECCIONES,
  publicados: ['a.html', 'vendor/x.js'],
  paginas: [{ ruta: 'a.html', arbol: ARBOL, servido: servir(ARBOL) }],
  recursos: [{ ruta: 'vendor/x.js', arbol: { sha256: 'abc123', bytes: 7 }, servido: { status: 200, sha256: 'abc123', bytes: 7 } }],
});

/** Un hallazgo, y de la cara que se esperaba. */
function unico(estado, cara) {
  const h = comprobar(estado);
  assert.equal(h.length, 1, 'se esperaba un hallazgo y salieron ' + h.length + ':\n' + h.join('\n'));
  assert.ok(h[0].startsWith('[' + cara + ']'), 'el hallazgo no es de la cara ' + cara + ': ' + h[0]);
  return h[0];
}

test('ROJO [S1]: produccion no contesta -- no haber podido mirar es rojo y nunca verde', () => {
  const e = sano();
  e.paginas[0].servido = { error: 'TypeError / fetch failed / ETIMEDOUT' };
  // Y cae tambien S5, porque la pagina ilegible era la unica donde la inyeccion aparecia: eso
  // es correcto y es la razon de no exigir "uno" aca. Lo que se exige es que S1 salga primero.
  const h = comprobar(e);
  assert.ok(h[0].startsWith('[S1]'), h[0]);
  assert.match(h[0], /ETIMEDOUT/);
  assert.match(h[0], /rojo y nunca verde/);
});

test('ROJO [S1]: produccion contesta con un codigo que no es 200', () => {
  const e = sano();
  e.paginas[0].servido = { status: 503, texto: 'ups' };
  assert.ok(comprobar(e)[0].startsWith('[S1]'));
});

test('ROJO [S2]: lo servido trae bytes que nadie commiteo (la cara del 2026-11-08)', () => {
  const e = sano();
  e.paginas[0].servido.texto = e.paginas[0].servido.texto
    .replace('</html>', "<script src='https://otro.example/mas.js'></script></html>");
  const h = comprobar(e);
  const s2 = h.filter((x) => x.startsWith('[S2]'));
  assert.equal(s2.length, 1, h.join('\n'));
  assert.match(s2[0], /bytes que nadie commiteo/);
  // Y el otro hallazgo es el S3 del host nuevo: la misma mentira se ve por las dos caras, que es
  // lo que se queria -- una sola de las dos no habria visto el caso real.
  assert.equal(h.filter((x) => x.startsWith('[S3]')).length, 1, h.join('\n'));
});

test('ROJO [S2]: a lo servido le faltan bytes que si estan commiteados (la cara del 2026-10-24)', () => {
  const e = sano();
  e.paginas[0].servido.texto = e.paginas[0].servido.texto.replace('<p>hola</p>', '');
  const h = unico(e, 'S2');
  assert.match(h, /le faltan 11 bytes que si estan commiteados/);
});

test('ROJO [S2]: mismo tamano y contenido distinto', () => {
  const e = sano();
  e.paginas[0].servido.texto = e.paginas[0].servido.texto.replace('<p>hola</p>', '<p>chau</p>');
  assert.match(unico(e, 'S2'), /mismo tamano y contenido distinto/);
});

test('ROJO [S3]: la pagina servida ejecuta un host que el inventario no declara', () => {
  const e = sano();
  // El cambio esta en las DOS puntas, para que solo caiga S3: la pagina del arbol tambien lo
  // trae, asi que no hay diferencia de bytes. Es el caso de un tercero que entro por el arbol
  // sin pasar por el inventario.
  e.paginas[0].arbol = ARBOL.replace('</body>', "<script src='https://otro.example/x.js'></script></body>");
  e.paginas[0].servido = servir(e.paginas[0].arbol);
  const h = unico(e, 'S3');
  assert.match(h, /otro\.example/);
  assert.match(h, /un tercero sin declarar/);
});

test('ROJO [S4]: la pagina servida ejecuta un archivo que el arbol publicado no tiene', () => {
  const e = sano();
  e.publicados = ['a.html'];
  assert.match(unico(e, 'S4'), /vendor\/x\.js/);
});

test('ROJO [S5]: la inyeccion que el inventario declara ya no aparece -- la declaracion se vencio', () => {
  const e = sano();
  e.paginas[0].servido = { status: 200, texto: ARBOL };
  const h = unico(e, 'S5');
  assert.match(h, /la declaracion quedo vencida/);
});

test('ROJO [S5]: declara que esta en todas y aparece en algunas', () => {
  const e = sano();
  e.paginas.push({ ruta: 'b.html', arbol: ARBOL, servido: { status: 200, texto: ARBOL } });
  e.publicados.push('b.html');
  assert.match(unico(e, 'S5'), /aparecio en 1 de 2/);
});

test('ROJO [S6]: produccion sirve un recurso con otra huella que la del arbol', () => {
  const e = sano();
  e.recursos[0].servido = { status: 200, sha256: 'ffffff', bytes: 9 };
  assert.match(unico(e, 'S6'), /no es lo auditado/);
});

test('ROJO [S6]: el recurso publicado no se pudo leer', () => {
  const e = sano();
  e.recursos[0].servido = { error: 'TypeError / fetch failed / ENOTFOUND' };
  assert.match(unico(e, 'S6'), /ENOTFOUND/);
});

/* ------------------------------------------------------------------ *
 * S7: la version SERVIDA tiene su direccion inmutable (D-103, PND-142)
 * ------------------------------------------------------------------ *
 * Es la mitad por red de la norma que D-103 corrigio. La copia inmutable se debe por cada
 * version que se SIRVIO, y quien contesta que se sirvio es produccion y no el arbol (D-094):
 * una guarda que lee el arbol no puede saber si el espejo llego. Lo que se miente aca es
 * justo eso -- la direccion de la version que el lector esta recibiendo.
 */

/** El estado sano de S7, colgado del mismo estado sano de arriba. */
const conInmutable = () => {
  const e = sano();
  e.inmutables = [{
    recurso: 'gates.json',
    version: '2026.10.21',
    ruta: 'api/gates/2026.10.21.json',
    declarada: 'abc123',
    servido: { status: 200, huella: 'abc123' },
  }];
  return e;
};

test('VERDE: la version servida tiene su direccion y devuelve el contenido que su huella cubre', () => {
  assert.deepEqual(comprobar(conInmutable()), []);
});

test('ROJO [S7]: produccion sirve una version cuya direccion inmutable no esta', () => {
  const e = conInmutable();
  e.inmutables[0].servido = { status: 404, huella: null };
  const h = unico(e, 'S7');
  assert.match(h, /sirve la version 2026.10.21 y su direccion inmutable/);
  assert.match(h, /sin de donde releerla/);
});

test('ROJO [S7]: la direccion inmutable devuelve OTRO contenido que el de su version', () => {
  const e = conInmutable();
  e.inmutables[0].servido = { status: 200, huella: 'f0f0f0' };
  assert.match(unico(e, 'S7'), /devuelve la huella f0f0f0 y la version servida declara abc123/);
});

test('ROJO [S7]: no se pudo pedir la direccion inmutable -- rojo y nunca verde (D-057)', () => {
  const e = conInmutable();
  e.inmutables[0].servido = { error: 'TypeError / fetch failed / ENOTFOUND' };
  const h = unico(e, 'S7');
  assert.match(h, /ENOTFOUND/);
  assert.match(h, /rojo y nunca verde/);
});

test('VERDE que fija el limite: la sonda NO ve lo que un script agrega en tiempo de ejecucion', () => {
  // Esto no es un rojo: es la afirmacion del limite, verde a proposito, para que nadie lea
  // "0 hallazgos" como "el navegador del lector no baja nada mas". La sonda mira el HTML que el
  // servidor devuelve. Un script declarado que a su vez pida otro archivo pasa por aca sin que
  // esta guarda pueda verlo, y quien contesta eso es tests/e2e_produccion.mjs en un navegador
  // de verdad (CQ-21.1).
  const e = sano();
  e.paginas[0].arbol = ARBOL.replace('</body>',
    '<script>var s=document.createElement("script");s.src="https://invisible.example/x.js";document.head.appendChild(s)</script></body>');
  e.paginas[0].servido = servir(e.paginas[0].arbol);
  assert.deepEqual(comprobar(e), [],
    'si esto empieza a dar un hallazgo, la sonda gano una capacidad y su cabecera miente al decir que no la tiene');
});

/* ------------------------------------------------------------------ *
 * Los rojos del umbral de propagacion (D-122, PND-155)
 * ------------------------------------------------------------------ *
 * El umbral es lo unico de esta sonda que puede ABLANDAR un rojo, asi que es lo que mas
 * necesita verse caer. Las tres de abajo son las tres formas de ablandarlo mal.
 */

test('ROJO: un hallazgo que sigue en la ultima ronda es rojo igual -- el umbral no perdona nada', () => {
  const a = { cara: 'S2', clase: 'pagina', ruta: 'a.html', clave: 'S2 a.html', texto: '[S2] a.html: no es el arbol' };
  const v = clasificarRondas([[a], [a], [a]]);
  assert.equal(v.codigo, 1, 'tres rondas con el mismo hallazgo es divergencia, no propagacion');
  assert.equal(v.persistentes.length, 1);
  assert.deepEqual(v.propagadas, [], 'un hallazgo que no se fue no puede figurar como propagacion');
});

test('ROJO: un tercero sin declarar que persiste no se vuelve aviso por haber esperado', () => {
  // Ninguna cara se apaga: lo que el umbral cambia es cuantas veces se mira, no que se exige.
  const t = { cara: 'S3', clase: 'pagina', ruta: 'a.html', clave: 'S3 a.html', texto: '[S3] a.html ejecuta codigo de un host que el inventario no declara' };
  assert.equal(clasificarRondas([[t], [t]]).codigo, 1);
});

test('ROJO: una pagina que nunca contesto sigue siendo rojo y nunca verde (D-057 intacta)', () => {
  // Mirar quince veces antes de afirmar que no se pudo mirar no es lo mismo que informarlo como
  // demora de otro: si en la ultima ronda sigue ilegible, el codigo es 1.
  const i = { cara: 'S1', clase: 'pagina', ruta: 'a.html', clave: 'S1 a.html', texto: '[S1] a.html: no se pudo leer de produccion (ETIMEDOUT): no haber podido mirar es rojo y nunca verde' };
  const v = clasificarRondas([[i], [i], [i], [i]]);
  assert.equal(v.codigo, 1);
  assert.match(v.persistentes[0].texto, /rojo y nunca verde/);
});

test('ROJO: un hallazgo nuevo en la ultima ronda es rojo aunque el de la primera se haya ido', () => {
  // La trampa que la clasificacion por VIDA podria tener: contar "hubo propagacion" y mirar la
  // cuenta en vez de la ultima ronda. Lo que decide es quien quedo vivo.
  const viejo = { cara: 'S2', clase: 'pagina', ruta: 'a.html', clave: 'S2 a.html', texto: '[S2] a.html' };
  const nuevo = { cara: 'S3', clase: 'pagina', ruta: 'b.html', clave: 'S3 b.html', texto: '[S3] b.html' };
  const v = clasificarRondas([[viejo], [nuevo]]);
  assert.equal(v.codigo, 1);
  assert.equal(v.persistentes[0].clave, 'S3 b.html');
  assert.equal(v.propagadas.length, 1);
});
