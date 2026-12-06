// La sonda de lo publicado: le pregunta a PRODUCCION, por red, que recibe el lector, y lo
// contrasta contra el arbol (D-094, PND-123).
//
// Por que existe, y es la mitad que faltaba. Este repositorio tiene guardas que van del dato a
// la prosa, de la prosa al dato y del arbol a la red. No tenia ninguna que fuera DE LA RED AL
// ARBOL, y las dos veces que "servido no es publicado" se midio de verdad fue por esa puerta:
//
//   2026-10-24  algo COMMITEADO que no llegaba al lector. El .htaccess del portal estuvo
//               commiteado y desplegado en verde, y el rsync del portal lo excluia: nunca
//               llego al servidor. Lo encontro una persona preguntandose por que la interfaz
//               de datos no era legible.
//   2026-11-08  algo que NADIE COMMITEO y si llega. El hospedaje inyecta un bloque de script
//               ajeno en todas las paginas publicadas, despues de `</body>`, y las paginas del
//               arbol no lo nombran ni una vez. `build/terceros.mjs` dijo "0 hallazgos" la
//               misma manana, y era verdad: mira el arbol, que es el lado equivocado del cable.
//
// Las dos caras de la misma frase, y la unica forma de cerrarlas es pedirle los bytes al otro
// extremo y restarle lo que el metodo declara. De ahi la comprobacion central de esta sonda,
// que es una sola y es fuerte: QUITANDO LAS INYECCIONES QUE EL INVENTARIO DECLARA, lo que
// produccion sirve es byte a byte el archivo del arbol. Cualquier cosa agregada, quitada o
// cambiada en el camino cae, sin que haya que saber de antemano que buscar.
//
// Lo que exige, por paginas y por recursos:
//   S1. LEGIBLE. Cada pagina se pidio y contesto 200 con cuerpo. No haber podido mirar es rojo
//       y nunca verde (D-057): un fallo de red no se informa como "no hay hallazgos".
//   S2. SERVIDO MENOS LO DECLARADO = ARBOL. Byte a byte, y el hallazgo dice de que lado esta
//       la diferencia: mas bytes es algo que nadie commiteo llegando al lector, menos bytes es
//       algo commiteado que no llega.
//   S3. NINGUN HOST AJENO SIN DECLARAR en lo que la pagina servida EJECUTA. Se lee lo que
//       ejecuta con la misma funcion que usa la guarda del arbol (build/terceros.mjs), asi que
//       las dos miran lo mismo y lo unico que cambia es de donde salio el HTML.
//   S4. NINGUNA REFERENCIA RELATIVA QUE EL ARBOL NO TENGA.
//   S5. LA DECLARACION NO SE VENCE. Una inyeccion que el inventario declara y que ya no
//       aparece tambien es un hallazgo: el inventario quedo diciendo algo que dejo de ser
//       cierto, y eso es la copia vencida que este repositorio persigue desde D-077.
//   S6. LOS RECURSOS QUE EL INVENTARIO PUBLICA bajan de la red con la huella que declaran.
//   S7. LA VERSION QUE PRODUCCION SIRVE TIENE SU DIRECCION INMUTABLE, y lo que esa direccion
//       devuelve es el contenido que su huella cubre. Es la mitad por red de la norma que D-103
//       corrigio: la copia inmutable se debe por cada version SERVIDA, y quien decide que se
//       sirvio es produccion y no el arbol (D-094). Un proyecto que fijo la version que esta
//       servida y no puede releerla por direccion se queda sin la mitad de su obligacion.
//
// Lo que NO promete, dicho aca y no cuando falle:
//   - No ve lo que un script agrega en tiempo de ejecucion. Esto es el HTML que el servidor
//     devuelve; lo que el navegador de verdad termina bajando lo contesta
//     tests/e2e_produccion.mjs, en un navegador real, que es el otro lado de verdad que
//     CQ-21.1 exige.
//   - No opina sobre si un tercero es seguro, igual que build/terceros.mjs. Lo que exige es
//     que este DECLARADO; la verdad de la decision la decide una persona leyendo.
//   - No mira hojas de estilo ni imagenes: el inventario del metodo es del codigo que el
//     sistema EJECUTA.
//   - No corre en build/build.mjs y no va a correr: la construccion tiene que correr sin red.
//     Esta sonda vive en el paso de publicacion y en un flujo con calendario propio
//     (.github/workflows/sonda.yml), porque lo que vigila cambia SIN UN COMMIT: el dia que el
//     hospedaje agregue, cambie o apague su bloque no va a haber ningun cambio en el arbol que
//     dispare nada.
//
// La comprobacion es PURA --recibe lo servido y lo del arbol como dato-- para que los rojos
// deliberados puedan alimentarla con una produccion mentida. Una guarda que nadie vio caer no
// demuestra que guarde nada, y en este proyecto ya paso cinco veces.
//
// LAS RONDAS, Y POR QUE TIENE QUE TENERLAS (D-122, PND-155). Medido el 2026-12-06 publicando el
// lote de D-118 a D-121: esta sonda corrio CINCO SEGUNDOS despues de que el paso anterior
// empujara al portal, vio ocho paginas sirviendo la version de antes --el parrafo que ese mismo
// lote acababa de escribir-- y dijo "lo servido no es el arbol". Era falso: a los dos minutos
// quedaban 3 y a los tres minutos 0. Tres minutos de propagacion del hospedaje informados como
// divergencia, y un rojo que aparece cada vez que todo sale bien es la forma mas eficiente de
// enseñarle a una persona a ignorar los rojos.
//
// La salida ya estaba escrita dos pasos mas arriba: build/portal_verify.mjs resolvio esta misma
// clase el 2026-10-23 separando "otra_huella" --el despliegue del portal es otro flujo y puede
// estar corriendo-- de "ilegible". Esta sonda hace lo mismo con una diferencia: no clasifica el
// hallazgo por su cara, lo clasifica por SU VIDA. Se vuelve a preguntar hasta el umbral y:
//
//   desaparecio dentro del umbral  -> AVISO, nombrando el hallazgo y la ronda en que se fue.
//                                     Era propagacion, y queda escrito que la hubo.
//   sigue en la ultima ronda       -> ROJO igual. El umbral no perdona nada: lo unico que hace
//                                     es no llamar divergencia a lo que todavia esta viajando.
//
// Dos cosas que esto NO ablanda, y conviene decirlas aca y no cuando alguien las discuta. (1)
// Ninguna cara se apaga: un tercero sin declarar que sigue ahi a los cinco minutos es rojo como
// antes, y uno que desaparecio en tres minutos no era un tercero, era la pagina vieja. (2)
// D-057 queda intacta: no haber podido mirar sigue siendo rojo y nunca verde --si la pagina
// nunca contesto, el hallazgo esta en la ultima ronda y el codigo es 1--. Lo que el umbral
// cambia es que ahora se mira VARIAS VECES antes de afirmar que no se pudo.
//
// El umbral es el mismo que el del paso que vigila la misma propagacion (quince vueltas, veinte
// segundos entre una y otra), y no es una coincidencia: si el portal tarda mas que eso, los dos
// pasos tienen que caer juntos y no uno por su cuenta. Desde la segunda ronda se vuelve a pedir
// SOLO lo que fallo, asi que una corrida limpia --el caso normal-- cuesta exactamente lo mismo
// que antes: una vuelta y nada mas.
//
// Uso:
//   node build/sonda_publicado.mjs
//   node build/sonda_publicado.mjs --base https://otro/extremo/docs
//   node build/sonda_publicado.mjs --timeout 45
//   node build/sonda_publicado.mjs --rondas 1          <- una sola vuelta, para mirar rapido
//   node build/sonda_publicado.mjs --rondas 15 --espera 20
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { raiz, esLineaDeComandos, huellaDeContenido, caminoInmutable } from './gates_lib.mjs';
import { RECURSOS as RECURSOS_DEL_INDICE } from './index_api.mjs';
import { leerInventario, referenciasQueEjecuta, esAjena } from './terceros.mjs';

export const BASE = 'https://yujin.app/urazuke/docs';
export const RAIZ_PUBLICADA = 'docs/html';
export const VENTANA = 100;
// El umbral de propagacion, declarado como dato y no escrito en el medio del codigo: quince
// vueltas con veinte segundos entre una y otra. Son los mismos numeros que build/portal_verify.mjs
// porque las dos cosas esperan la misma propagacion del mismo hospedaje (D-122, PND-155), y un
// umbral que el dueño no declaro no se inventa: estos los declaro el paso 11 el 2026-10-23.
export const RONDAS = 15;
export const ESPERA = 20;

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

/**
 * Las inyecciones que el inventario declara: las entradas cuya procedencia es el hospedaje y
 * que traen el bloque transcripto. Es lo UNICO que la sonda le descuenta a lo servido; todo
 * lo demas que aparezca es un hallazgo.
 */
export function inyeccionesDeclaradas(inv) {
  return inv.entries
    .filter((e) => e.provenance === 'imposed_by_the_hosting' && e.injection?.snippet)
    .map((e) => ({ id: e.id, host: e.host, snippet: e.injection.snippet, pages: e.injection.pages }));
}

/** Los hosts ajenos que el inventario declara, de cualquier procedencia. */
export const hostsDeclarados = (inv) => inv.entries.map((e) => e.host).filter(Boolean);

/** El host de una direccion, o null si no se puede leer (una relativa, una basura). */
export function host(url) {
  try {
    return new URL(url.startsWith('//') ? 'https:' + url : url).hostname;
  } catch {
    return null;
  }
}

/** Le quita a un texto todas las apariciones de un bloque, y dice cuantas le quito. */
export function descontar(texto, snippet) {
  const partes = texto.split(snippet);
  return { texto: partes.join(''), veces: partes.length - 1 };
}

/**
 * En cuantas paginas servidas aparece cada inyeccion declarada. Vive en un solo lugar porque lo
 * usan la comprobacion y el informe, y dos cuentas del mismo hecho calculadas aparte es el
 * defecto que este repositorio persigue en todas las otras capas: la que informa se desincroniza
 * de la que decide y el log miente sin que nada caiga.
 */
export function vistasPorInyeccion(paginas, inyecciones) {
  const vistas = {};
  for (const iny of inyecciones) {
    vistas[iny.id] = paginas.filter((p) => p.servido.texto?.includes(iny.snippet)).length;
  }
  return vistas;
}

/** El primer byte en que dos textos difieren, con su ventana a cada lado. */
export function divergencia(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return { offset: i, a: a.slice(i, i + VENTANA), b: b.slice(i, i + VENTANA) };
}

/** La ruta a la que resuelve una referencia relativa, vista desde la pagina que la trae. */
export function resolver(rutaPagina, url) {
  const dir = rutaPagina.includes('/') ? rutaPagina.slice(0, rutaPagina.lastIndexOf('/') + 1) : '';
  const crudo = url.startsWith('/') ? url.slice(1) : dir + url.split('?')[0];
  return crudo.split('/').reduce((pila, parte) => {
    if (parte === '..') pila.pop();
    else if (parte !== '.' && parte !== '') pila.push(parte);
    return pila;
  }, []).join('/');
}

/**
 * La comprobacion. Pura: recibe lo que se pidio y lo que el arbol tiene, y devuelve la lista
 * de hallazgos; cada uno nombra la comprobacion que cayo, porque un rojo que dice "produccion
 * no coincide" obliga a buscar donde, y eso es trabajo que la sonda ya hizo.
 *   paginas:     [ { ruta, arbol: string|null, servido: { status, texto } | { error } } ]
 *   recursos:    [ { ruta, arbol: { sha256, bytes }|null, servido: { status, sha256, bytes } | { error } } ]
 *   inyecciones: inyeccionesDeclaradas(inv)
 *   publicados:  las rutas que el arbol publicado tiene, relativas a RAIZ_PUBLICADA
 *   inmutables:  [ { recurso, version, ruta, declarada, servido: { status, huella } | { error } } ]
 */
export function comprobar(estado) {
  return comprobarDetallado(estado).map((x) => x.texto);
}

/**
 * La misma comprobacion, con el hallazgo abierto en sus partes: su cara, QUE COSA hay que volver
 * a pedirle a produccion para saber si sigue ahi (`clase` y `ruta`) y el texto que se imprime.
 * Existe por las rondas: para no volver a pedir las ochenta y cuatro paginas cuando divergen
 * ocho hay que saber cuales fueron, y sacarlo del texto del hallazgo a fuerza de expresiones
 * regulares es la clase de atajo que este repositorio ya pago. `comprobar` es esto, aplanado.
 */
export function comprobarDetallado({ paginas, recursos = [], inyecciones = [], publicados = [], inmutables = [] }) {
  const d = [];
  // La identidad de un hallazgo para las rondas es su cara mas lo que mira, NO su texto: el
  // texto trae el byte en que divergen y ese byte se mueve mientras el portal propaga.
  const hallar = (cara, clase, ruta, texto) => d.push({ cara, clase, ruta, clave: cara + ' ' + ruta, texto: '[' + cara + '] ' + texto });
  const enElArbol = new Set(publicados);
  const vistas = vistasPorInyeccion(paginas, inyecciones);

  for (const p of paginas) {
    // S1. legible. Un fallo de red no es un verde ni un silencio.
    if (p.servido.error) {
      hallar('S1', 'pagina', p.ruta, p.ruta + ': no se pudo leer de produccion (' + p.servido.error
        + '): no haber podido mirar es rojo y nunca verde');
      continue;
    }
    if (p.servido.status !== 200) {
      hallar('S1', 'pagina', p.ruta, p.ruta + ': produccion contesto ' + p.servido.status + ' y no 200');
      continue;
    }
    if (!p.servido.texto) {
      hallar('S1', 'pagina', p.ruta, p.ruta + ': produccion contesto 200 con el cuerpo vacio');
      continue;
    }
    if (p.arbol == null) {
      hallar('S2', 'pagina', p.ruta, p.ruta + ': produccion lo sirve y el arbol publicado no lo tiene');
      continue;
    }

    // S2. lo servido, descontadas las inyecciones declaradas, es el arbol.
    let limpio = p.servido.texto;
    for (const iny of inyecciones) limpio = descontar(limpio, iny.snippet).texto;
    if (limpio !== p.arbol) {
      const dif = divergencia(limpio, p.arbol);
      const lado = limpio.length > p.arbol.length
        ? 'lo servido trae ' + (limpio.length - p.arbol.length) + ' bytes que nadie commiteo'
        : limpio.length < p.arbol.length
          ? 'a lo servido le faltan ' + (p.arbol.length - limpio.length) + ' bytes que si estan commiteados'
          : 'mismo tamano y contenido distinto';
      hallar('S2', 'pagina', p.ruta, p.ruta + ': descontado lo que el inventario declara, lo servido no es el arbol -- '
        + lado + ', divergen en el byte ' + dif.offset
        + '; servido ' + JSON.stringify(dif.a) + ' / arbol ' + JSON.stringify(dif.b));
    }

    // S3 y S4. lo que la pagina SERVIDA ejecuta.
    for (const r of referenciasQueEjecuta(p.servido.texto)) {
      if (esAjena(r.url)) {
        const quien = host(r.url);
        if (!inyecciones.some((i) => i.host && i.host === quien)) {
          hallar('S3', 'pagina', p.ruta, p.ruta + ' ejecuta codigo de un host que el inventario no declara ('
            + r.kind + ' ' + r.url + '): lo que el lector recibe tiene un tercero sin declarar');
        }
        continue;
      }
      const normal = resolver(p.ruta, r.url);
      if (!enElArbol.has(normal)) {
        hallar('S4', 'pagina', p.ruta, p.ruta + ' ejecuta ' + r.url + ' y el arbol publicado no tiene ese archivo ('
          + normal + ')');
      }
    }
  }

  // S5. la declaracion no se vence.
  for (const iny of inyecciones) {
    const cuantas = vistas[iny.id];
    if (cuantas === 0) {
      hallar('S5', 'inventario', iny.id, 'el inventario declara la inyeccion ' + iny.id + ' (' + iny.host
        + ') y no aparecio en ninguna pagina servida: la declaracion quedo vencida');
    } else if (iny.pages === 'every_published_page' && cuantas !== paginas.length) {
      hallar('S5', 'inventario', iny.id, 'el inventario declara que ' + iny.id + ' esta en todas las paginas publicadas y aparecio en '
        + cuantas + ' de ' + paginas.length + ': la declaracion quedo vencida');
    }
  }

  // S6. los recursos publicados, con su huella, pedidos por red.
  for (const r of recursos) {
    if (r.servido.error) {
      hallar('S6', 'recurso', r.ruta, r.ruta + ': no se pudo leer de produccion (' + r.servido.error + ')');
    } else if (r.servido.status !== 200) {
      hallar('S6', 'recurso', r.ruta, r.ruta + ': produccion contesto ' + r.servido.status + ' y no 200');
    } else if (!r.arbol) {
      hallar('S6', 'recurso', r.ruta, r.ruta + ': el arbol no tiene el archivo con el que comparar');
    } else if (r.servido.sha256 !== r.arbol.sha256) {
      hallar('S6', 'recurso', r.ruta, r.ruta + ': produccion sirve la huella ' + r.servido.sha256.slice(0, 12)
        + ' (' + r.servido.bytes + ' bytes) y el arbol declara ' + r.arbol.sha256.slice(0, 12)
        + ' (' + r.arbol.bytes + ' bytes): lo que el lector ejecuta no es lo auditado');
    }
  }

  // S7. la version SERVIDA tiene su direccion inmutable, y devuelve lo que su huella cubre.
  for (const x of inmutables) {
    if (x.servido.error) {
      hallar('S7', 'inmutable', x.ruta, x.ruta + ': no se pudo leer de produccion (' + x.servido.error
        + '): no haber podido mirar es rojo y nunca verde');
    } else if (x.servido.status !== 200) {
      hallar('S7', 'inmutable', x.ruta, x.recurso + ': produccion sirve la version ' + x.version + ' y su direccion inmutable ('
        + x.ruta + ') contesta ' + x.servido.status + ': una version servida sin direccion que la devuelva deja '
        + 'al proyecto que la fijo sin de donde releerla, que es la mitad de la obligacion de fijacion (D-103)');
    } else if (x.servido.huella !== x.declarada) {
      hallar('S7', 'inmutable', x.ruta, x.recurso + ': la direccion inmutable de ' + x.version + ' devuelve la huella '
        + String(x.servido.huella).slice(0, 12) + ' y la version servida declara ' + String(x.declarada).slice(0, 12)
        + ': la direccion promete el contenido que su version registro, no otro');
    }
  }

  return d;
}

/**
 * El veredicto de una corrida de varias rondas. Pura, como la comprobacion y por el mismo
 * motivo: los dos casos que importan --uno que se va dentro del umbral y uno que se queda-- no
 * se pueden pedir por red, porque pedirlos pide un hospedaje propagando a pedido.
 *   porRonda: [ hallazgosDetallados de la ronda 1, de la 2, ... ]
 * Devuelve:
 *   persistentes  los de la ULTIMA ronda. Son rojo: el umbral no perdona nada.
 *   propagadas    los que estuvieron y ya no estan, con la ronda en que se vieron por ultima
 *                 vez. Son aviso, y quedan nombrados: hubo propagacion y eso se registra.
 *   codigo        1 si algo persistio, 2 si solo hubo propagacion, 0 si nunca hubo nada.
 * Ilegible no tiene trato especial y es a proposito (D-057): si la pagina nunca contesto, su
 * hallazgo esta en la ultima ronda y el codigo es 1.
 */
export function clasificarRondas(porRonda) {
  const ultima = porRonda[porRonda.length - 1] ?? [];
  const vivas = new Set(ultima.map((x) => x.clave));
  const propagadas = [];
  const ya = new Set();
  for (let i = 0; i < porRonda.length - 1; i++) {
    for (const x of porRonda[i]) {
      if (vivas.has(x.clave) || ya.has(x.clave)) continue;
      // La ultima ronda en que se vio, que es la que dice cuanto tardo en irse.
      let ultimaVez = i + 1;
      for (let j = i + 1; j < porRonda.length - 1; j++) {
        if (porRonda[j].some((y) => y.clave === x.clave)) ultimaVez = j + 1;
      }
      ya.add(x.clave);
      propagadas.push({ ...x, visto_hasta: ultimaVez, desaparecio_en: ultimaVez + 1 });
    }
  }
  return {
    persistentes: ultima,
    propagadas,
    codigo: ultima.length ? 1 : propagadas.length ? 2 : 0,
  };
}

/**
 * Que hay que volver a pedirle a produccion en la ronda siguiente: SOLO lo que fallo. Una
 * corrida limpia --el caso normal-- no pide nada de nuevo y cuesta lo mismo que antes de las
 * rondas. Un hallazgo del inventario (S5) no tiene una direccion propia: se cuenta sobre todas
 * las paginas servidas, asi que la unica forma de volver a mirarlo es volver a pedirlas.
 */
export function objetivos(hallazgos) {
  const o = { paginas: new Set(), recursos: new Set(), inmutables: false, todasLasPaginas: false };
  for (const x of hallazgos) {
    if (x.clase === 'pagina') o.paginas.add(x.ruta);
    else if (x.clase === 'recurso') o.recursos.add(x.ruta);
    else if (x.clase === 'inmutable') o.inmutables = true;
    else if (x.clase === 'inventario') o.todasLasPaginas = true;
  }
  return o;
}

/** Los archivos del arbol publicado, relativos a docs/html. */
export function archivosDelArbol(base = raiz) {
  const dir = join(base, RAIZ_PUBLICADA);
  const encontrados = [];
  const caminar = (rel) => {
    for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
      const hijo = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) caminar(hijo);
      else encontrados.push(hijo);
    }
  };
  if (existsSync(dir)) caminar('');
  return encontrados;
}

/** Una pedida al otro extremo, con el motivo legible cuando falla (la leccion de D-058). */
export async function pedir(url, timeoutMs) {
  try {
    const r = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { 'cache-control': 'no-cache' },
    });
    const buf = Buffer.from(await r.arrayBuffer());
    return { status: r.status, buf };
  } catch (e) {
    // El mensaje de fetch es siempre "fetch failed": el motivo esta en la causa, y es justo lo
    // que hay que poder leer (ECONNREFUSED, ETIMEDOUT, un timeout propio).
    const causa = e?.cause?.code ?? e?.cause?.message ?? '';
    return { error: [e?.name, e?.message, causa].filter(Boolean).join(' / ') };
  }
}

export function informe(estado, hallazgos, propagadas = []) {
  const l = propagadas.map((x) => '  [propagacion] ' + x.texto
    + ' -- SE FUE SOLO: visto hasta la ronda ' + x.visto_hasta + ', ya no estaba en la ronda '
    + x.desaparecio_en + ', dentro del umbral declarado; era el portal propagando y no una divergencia');
  for (const x of hallazgos) l.push('  ' + x);
  const encontradas = estado.inyecciones.map((i) => i.id + ' en ' + estado.vistas[i.id] + ' paginas');
  l.push('sonda de lo publicado: comprobado -- ' + estado.paginas.length + ' paginas pedidas por red a '
    + estado.base + ', ' + estado.legibles + ' legibles, ' + estado.bytes + ' bytes leidos, '
    + estado.inyecciones.length + ' inyecciones declaradas (' + (encontradas.join('; ') || 'ninguna')
    + '), ' + estado.recursos.length + ' recursos con su huella recalculada, '
    + (estado.inmutables ?? []).length + ' direcciones inmutables de la version servida pedidas por red ('
    + ((estado.inmutables ?? []).map((x) => x.recurso + ' ' + x.version).join(', ') || 'ninguna') + '), '
    + (estado.rondas ?? 1) + ' rondas de un umbral de ' + (estado.umbral ?? RONDAS) + ' cada '
    + (estado.espera ?? ESPERA) + ' s, ' + propagadas.length + ' avisos de propagacion, '
    + hallazgos.length + ' hallazgos');
  return l.join('\n');
}

const argumento = (bandera, defecto) => {
  const i = process.argv.indexOf(bandera);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : defecto;
};

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/** Una pagina del arbol publicado, pedida a produccion. */
async function sondearPagina(base, timeout, ruta) {
  const s = await pedir(base + '/' + ruta, timeout);
  return {
    ruta,
    arbol: readFileSync(join(raiz, RAIZ_PUBLICADA, ruta), 'utf8'),
    servido: s.error ? { error: s.error } : { status: s.status, texto: s.buf.toString('utf8') },
    bytes: s.buf ? s.buf.length : 0,
  };
}

/** Un recurso que el inventario publica, pedido a produccion con su huella recalculada. */
async function sondearRecurso(base, timeout, publicado) {
  const ruta = publicado.replace(/^docs\/html\//, '');
  const s = await pedir(base + '/' + ruta, timeout);
  const abs = join(raiz, publicado);
  const propio = existsSync(abs) ? readFileSync(abs) : null;
  return {
    ruta,
    arbol: propio ? { sha256: sha256(propio), bytes: propio.length } : null,
    servido: s.error ? { error: s.error } : { status: s.status, sha256: sha256(s.buf), bytes: s.buf.length },
    cuerpo: s.buf ?? null,   // lo usa S7: la version servida se lee de lo servido
    bytes: s.buf ? s.buf.length : 0,
  };
}

/**
 * S7. A la version que produccion sirve se le pide su direccion inmutable. La version y la
 * huella salen de lo SERVIDO y no del arbol: preguntarle al arbol que version esta servida es
 * justo el lado equivocado del cable (D-094).
 */
async function sondearInmutables(base, timeout, recursos) {
  const inmutables = [];
  for (const r of RECURSOS_DEL_INDICE) {
    const ruta = 'api/' + r.name;
    const servidoVivo = recursos.find((x) => x.ruta === ruta);
    if (!servidoVivo || servidoVivo.servido.error || servidoVivo.servido.status !== 200) continue;
    let json = null;
    try { json = JSON.parse(servidoVivo.cuerpo.toString('utf8')); } catch { /* lo dice S6 */ }
    const version = json?.[r.version_field];
    const declarada = json?.content_hash?.value;
    if (!version || !declarada) continue;
    const rutaInmutable = 'api/' + caminoInmutable(r.name, version);
    const s = await pedir(base + '/' + rutaInmutable, timeout);
    let huella = null;
    if (s.buf) {
      try {
        const copia = JSON.parse(s.buf.toString('utf8'));
        huella = huellaDeContenido(copia, copia.content_hash?.covers ?? []);
      } catch { huella = 'no es JSON legible'; }
    }
    inmutables.push({
      recurso: r.name, version, ruta: rutaInmutable, declarada,
      servido: s.error ? { error: s.error } : { status: s.status, huella },
      bytes: s.buf ? s.buf.length : 0,
    });
  }
  return inmutables;
}

async function principal() {
  const base = argumento('--base', BASE).replace(/\/$/, '');
  const timeout = Number(argumento('--timeout', '30')) * 1000;
  const rondas = Math.max(1, Number(argumento('--rondas', String(RONDAS))));
  const espera = Number(argumento('--espera', String(ESPERA))) * 1000;
  const inv = leerInventario();
  const inyecciones = inyeccionesDeclaradas(inv);
  const publicados = archivosDelArbol();
  const publicadosDeRecursos = inv.entries.filter((x) => x.published_as).map((x) => x.published_as);

  const paginas = [];
  for (const ruta of publicados.filter((r) => r.endsWith('.html'))) paginas.push(await sondearPagina(base, timeout, ruta));
  const recursos = [];
  for (const p of publicadosDeRecursos) recursos.push(await sondearRecurso(base, timeout, p));
  let inmutables = await sondearInmutables(base, timeout, recursos);

  // Los bytes leidos se acumulan a lo largo de TODAS las rondas: todas se pidieron por red, y
  // una cuenta que solo informara la primera estaria diciendo menos de lo que se midio.
  let bytes = [...paginas, ...recursos, ...inmutables].reduce((a, x) => a + x.bytes, 0);

  const porRonda = [];
  for (let ronda = 1; ; ronda++) {
    porRonda.push(comprobarDetallado({ paginas, recursos, inyecciones, publicados, inmutables }));
    const ultimos = porRonda[porRonda.length - 1];
    if (!ultimos.length || ronda >= rondas) break;
    const o = objetivos(ultimos);
    console.log('ronda ' + ronda + ': ' + ultimos.length + ' hallazgos; se vuelve a preguntar en '
      + (espera / 1000) + ' s por ' + (o.todasLasPaginas ? paginas.length : o.paginas.size) + ' paginas, '
      + o.recursos.size + ' recursos' + (o.inmutables ? ' y las direcciones inmutables' : ''));
    await dormir(espera);
    for (let i = 0; i < paginas.length; i++) {
      if (!o.todasLasPaginas && !o.paginas.has(paginas[i].ruta)) continue;
      paginas[i] = await sondearPagina(base, timeout, paginas[i].ruta);
      bytes += paginas[i].bytes;
    }
    for (let i = 0; i < recursos.length; i++) {
      if (!o.recursos.has(recursos[i].ruta)) continue;
      recursos[i] = await sondearRecurso(base, timeout, publicadosDeRecursos[i]);
      bytes += recursos[i].bytes;
    }
    if (o.inmutables || o.recursos.size) {
      inmutables = await sondearInmutables(base, timeout, recursos);
      bytes += inmutables.reduce((a, x) => a + x.bytes, 0);
    }
  }

  const v = clasificarRondas(porRonda);
  console.log(informe({
    base, paginas, recursos, inmutables, inyecciones,
    vistas: vistasPorInyeccion(paginas, inyecciones),
    bytes,
    rondas: porRonda.length,
    umbral: rondas,
    espera: espera / 1000,
    legibles: paginas.filter((p) => p.servido.status === 200 && p.servido.texto).length,
  }, v.persistentes.map((x) => x.texto), v.propagadas));
  process.exit(v.codigo);
}

if (esLineaDeComandos(import.meta.url)) await principal();
