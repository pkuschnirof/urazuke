# Peldaño 11 — Simetría entre productor y consumidor, y el registro de anti-patrones (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** con cada pendiente que toca un contrato entre dos partes del sistema. El mapa de
contratos se construye al abrir el segundo bloque funcional, cuando ya hay pantalla y servidor. El
registro de anti-patrones crece cada vez que algo se rompe por segunda vez.
**Forma:** automática dentro del bucle; más un archivo que crece con cada golpe.
**Tamaño:** la simetría es obligatoria siempre; el mapa productor/consumidor es opcional en un
proyecto de un solo módulo, y obligatorio apenas hay una pantalla y un servidor separados.

## Para qué sirve

Cuando cambiás una punta (el servidor, el robot, el esquema de la base), hacé que la otra punta
(la pantalla, el contador, el consumidor) cambie en el mismo commit. Si no, tarde o temprano
divergen, y el usuario ve un número de un lado y otro número del otro
[Ref. 26](../REFERENCIAS.md#ref-26). Y los errores que ya pagaste una vez, anotalos para no
pagarlos dos veces [Ref. 2](../REFERENCIAS.md#ref-2).

El principio general detrás, que impuse en la Obra Social y que vale para todo sistema
[Ref. 27](../REFERENCIAS.md#ref-27): **toda lista tiene un solo dueño**. Las columnas de una
tabla, los estados posibles de una orden, las causas por las que algo espera: las define una sola
parte del sistema (el productor) y todas las demás las leen de ahí. En cuanto hay dos copias de la
misma lista, una está desactualizada; solo falta saber cuál. El árbol semántico del peldaño 2 es
el primer lugar donde esas listas se declaran: los estados de una entidad están ahí, y el código
tiene que leerlos de una sola fuente.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- Un mapa de qué partes del sistema consumen qué: qué pantallas leen qué servicios, qué procesos
  escriben qué tablas. Si no existe, el primer prompt lo construye.
- El registro de anti-patrones `docs/GOTCHAS.md`, aunque esté vacío.

## 2. Prompts

**Para construir el mapa (una vez):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- El sistema con al menos un bloque funcional construido: sin contratos entre partes no hay mapa
  que hacer.
- `docs/SEMANTIC_TREE.md` al día: las listas (estados, tipos, causas) están declaradas ahí, y el
  mapa tiene que coincidir con el árbol.
- Una lista escrita por vos de las partes que viven fuera del repositorio y que producen o
  consumen algo del sistema (un robot, una planilla que lee la base, un proceso de otro equipo),
  para que el agente las ponga en el mapa aunque no las vea. Si no hay ninguna, decilo.
- Estado mínimo aceptable: el agente puede leer todo el repositorio, y vos le dijiste qué hay
  afuera.

> Build `docs/PRODUCER_CONSUMER_MAP.md`: for every contract in the system (a service, a table,
> a file format, a list of values), who produces it and who consumes it. If there are parts of
> the system you cannot access or do not understand, tell me instead of leaving them out of the
> map.
>
> And the map carries one more family, which is the ports you doubled for testing:
> `ports_with_a_test_double`, with `ports_total`, how many ports of the system have a double, and
> `ports_with_a_crossing_run`, how many of those have at least one run that crosses them to the real
> other side; and then, per port, its adapter, its double, and `crossing_run`: the exact command,
> and what it reached on the other side, which is `browser`, `operating_system`, `database`,
> `network` or `none`. The other side is whatever the port is doubling, and another double is never
> the other side (Annex H, CQ-21.1). `none` is a declared hole and it is worth more than silence: a
> port whose double no run crosses is where four dead controls fit underneath a green suite. Do not
> write a crossing run you did not run, and count a port with no crossing run inside `ports_total`
> instead of leaving it out so the figure reads better.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.
>
> Reply in my language.

> [es]
> Construí `docs/PRODUCER_CONSUMER_MAP.md`: para cada contrato del sistema (un servicio, una
> tabla, un formato de archivo, una lista de valores), quién lo produce y quién lo consume. Si hay
> partes del sistema a las que no podés acceder o que no entendés, decímelo en vez de dejarlas
> fuera del mapa.
>
> Y el mapa lleva una familia más, que son los puertos que doblaste para probar:
> `ports_with_a_test_double`, con `ports_total`, cuántos puertos del sistema tienen doble, y
> `ports_with_a_crossing_run`, cuántos de ésos tienen al menos una corrida que los atraviesa hasta
> el otro lado de verdad; y después, por puerto, su adaptador, su doble, y `crossing_run`: el
> comando exacto, y qué alcanzó del otro lado, que es `browser`, `operating_system`, `database`,
> `network` o `none`. El otro lado es lo que el puerto está doblando, y otro doble nunca es el otro
> lado (Anexo H, CQ-21.1). `none` es un hueco declarado y vale más que el silencio: un puerto cuyo
> doble ninguna corrida atraviesa es donde caben cuatro controles muertos abajo de una batería en
> verde. No escribas una corrida que no corriste, y contá un puerto sin corrida que lo atraviese
> adentro de `ports_total` en vez de dejarlo afuera para que la cifra se lea mejor.
>
> Cuando necesites una decisión mía, pedila con las cuatro partes de la UX-28
> (`docs/ANEXO_HEURISTICAS.md`) y en este orden: los datos que hacen necesaria la pregunta,
> enumerados; un párrafo de no más de cinco líneas que los enlace y deje ver el interrogante; la
> pregunta con sus respuestas posibles enumeradas; y tu recomendación. Decilo a la profundidad
> técnica que el proyecto declaró en `communication_depth` —`beginner`, `decision_maker` o
> `technical`—; si el proyecto no declaró ninguna, usá `decision_maker`.
>
> Cuando lo que necesitás no es una decisión sino averiguar algo —qué les sirve a los usuarios, o
> qué forma tiene que tomar el diseño—, pedilo abierto, como charla, con las cuatro exigencias de
> la UX-29 (`docs/ANEXO_HEURISTICAS.md`): sin lista de respuestas numeradas, porque la lista la
> escribiría quien todavía no sabe; nombrando lo que no sabés y por qué importa, de a una cosa a la
> vez; dejando ese espacio abierto también en el diseño, antes de cualquier opción; y antes de
> completar una regla de diseño de bajo nivel que el diseño no dice, decime qué vas a inferir y de
> dónde lo sacás, y preguntame si tengo reglas propias para eso. En la duda entre decidir y
> averiguar, tratá la pregunta como de las que averiguan.
>
> Antes de proponer cómo se va a manejar algo, preguntame hasta dónde tiene que llegar la
> cobertura y escribilo en `coverage_depth` —`demo`, `production` o `enterprise`—: lo declara el
> proyecto, no hay valor por omisión y, si no está declarado, no supongas ninguno. Decime en esa
> misma pregunta que lo que se construye pide conocimiento profesional y que la diferencia entre
> una demostración y un producto profesional son justamente los casos que se dejan afuera. Después
> investigá el asunto en profundidad y traé, con las ocho exigencias de la UX-31
> (`docs/ANEXO_HEURISTICAS.md`): el caso general, el caso más complejo, las casuísticas menores
> que enriquecen la solución y los casos borde que salen del uso más complejo que el marco
> funcional vuelve predecible, enumerados en todas sus variantes; un marco que los resuelva a
> todos y no un parche por caso; de cada caso, dónde lo investigaste, tus alternativas y lo que
> cuesta; y la pregunta de si hay algún caso que yo agregaría y que vos no viste. El esfuerzo lo
> calificás vos; qué queda dentro y qué queda afuera lo elijo yo, y lo que queda afuera queda
> escrito como dejado afuera.
>
> Respondé en mi idioma.

Qué le estoy pidiendo: el inventario de contratos con sus dos lados, y la cláusula de completitud
en su forma para este peldaño: lo que no se ve se declara, no se omite. Un mapa con agujeros
escondidos es peor que ningún mapa.

Y lo que agrega D-087: la familia de los puertos con doble de prueba. Un puerto con su doble es
simetría productor/consumidor en su forma más pura —el adaptador produce los eventos que la vista
consume— y es también el lugar donde el método concentra el riesgo, porque empuja a doblar para que
la vista sea verificable y después no exigía ninguna corrida que mirara ese punto. La columna de la
corrida que lo atraviesa es lo que convierte el hueco en un hueco **declarado**: lo que un programa
puede mirar es que la columna esté y nombre qué hay del otro lado; si eso es cierto lo decide una
persona leyendo el comando, y eso está escrito en el Anexo H y no simulado acá.

**Rutina (va en el contrato de convivencia):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- `docs/PRODUCER_CONSUMER_MAP.md`, construido y revisado por vos: elegí un contrato y verificá que
  los dos lados sean los que vos conocés.
- `docs/WORKING_AGREEMENT.md`, donde va la rutina.
- Estado mínimo aceptable: el mapa existe y tiene al menos los contratos del primer bloque.

> Before closing any change that touches a contract, look up every consumer in the map and
> update them in the same commit. Always prefer that the producer defines the list (columns,
> causes, states) and the consumer reads it, rather than each keeping its own copy. If the map
> does not have that relationship, add it.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.

> [es]
> Antes de cerrar cualquier cambio que toque un contrato, buscá en el mapa a cada consumidor y
> actualizalos en el mismo commit. Preferí siempre que el productor defina la lista (columnas,
> causas, estados) y el consumidor la lea, en vez de que cada uno tenga su copia. Si el mapa no
> tiene esa relación, agregala.
>
> Cuando necesites una decisión mía, pedila con las cuatro partes de la UX-28
> (`docs/ANEXO_HEURISTICAS.md`) y en este orden: los datos que hacen necesaria la pregunta,
> enumerados; un párrafo de no más de cinco líneas que los enlace y deje ver el interrogante; la
> pregunta con sus respuestas posibles enumeradas; y tu recomendación. Decilo a la profundidad
> técnica que el proyecto declaró en `communication_depth` —`beginner`, `decision_maker` o
> `technical`—; si el proyecto no declaró ninguna, usá `decision_maker`.
>
> Cuando lo que necesitás no es una decisión sino averiguar algo —qué les sirve a los usuarios, o
> qué forma tiene que tomar el diseño—, pedilo abierto, como charla, con las cuatro exigencias de
> la UX-29 (`docs/ANEXO_HEURISTICAS.md`): sin lista de respuestas numeradas, porque la lista la
> escribiría quien todavía no sabe; nombrando lo que no sabés y por qué importa, de a una cosa a la
> vez; dejando ese espacio abierto también en el diseño, antes de cualquier opción; y antes de
> completar una regla de diseño de bajo nivel que el diseño no dice, decime qué vas a inferir y de
> dónde lo sacás, y preguntame si tengo reglas propias para eso. En la duda entre decidir y
> averiguar, tratá la pregunta como de las que averiguan.
>
> Antes de proponer cómo se va a manejar algo, preguntame hasta dónde tiene que llegar la
> cobertura y escribilo en `coverage_depth` —`demo`, `production` o `enterprise`—: lo declara el
> proyecto, no hay valor por omisión y, si no está declarado, no supongas ninguno. Decime en esa
> misma pregunta que lo que se construye pide conocimiento profesional y que la diferencia entre
> una demostración y un producto profesional son justamente los casos que se dejan afuera. Después
> investigá el asunto en profundidad y traé, con las ocho exigencias de la UX-31
> (`docs/ANEXO_HEURISTICAS.md`): el caso general, el caso más complejo, las casuísticas menores
> que enriquecen la solución y los casos borde que salen del uso más complejo que el marco
> funcional vuelve predecible, enumerados en todas sus variantes; un marco que los resuelva a
> todos y no un parche por caso; de cada caso, dónde lo investigaste, tus alternativas y lo que
> cuesta; y la pregunta de si hay algún caso que yo agregaría y que vos no viste. El esfuerzo lo
> calificás vos; qué queda dentro y qué queda afuera lo elijo yo, y lo que queda afuera queda
> escrito como dejado afuera.

Qué le estoy pidiendo: la simetría como reflejo (buscar el otro lado antes de cerrar), la regla de
la lista con un solo dueño, y que el mapa se mantenga solo a medida que se usa.

**Cuando algo se rompe por segunda vez:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- La evidencia de que es la segunda vez: el pendiente o el commit de la primera, ubicado por vos
  (buscá en los pendientes cerrados de `docs/PENDING.md`), para pegárselo junto con el prompt. Sin
  esa referencia, el agente va a registrar un anti-patrón genérico que no sirve para detectar
  nada.
- `docs/GOTCHAS.md`, creado aunque esté vacío, con el formato en el encabezado: olor, causa raíz,
  arreglo, cómo detectarlo antes.
- Estado mínimo aceptable: podés nombrar la primera vez con fecha o con número de pendiente.

> This has happened to us before. Record it in `docs/GOTCHAS.md` with: how it smells (the early
> sign), the root cause, the fix, and how to detect it next time before it hurts. And add, if
> possible, a test or an automatic check that detects it.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.

> [es]
> Esto ya nos pasó. Registralo en `docs/GOTCHAS.md` con: cómo huele (la señal temprana), la causa
> raíz, el arreglo, y cómo detectarlo la próxima vez antes de que duela. Y agregá, si se puede, un
> test o una verificación automática que lo detecte.
>
> Cuando necesites una decisión mía, pedila con las cuatro partes de la UX-28
> (`docs/ANEXO_HEURISTICAS.md`) y en este orden: los datos que hacen necesaria la pregunta,
> enumerados; un párrafo de no más de cinco líneas que los enlace y deje ver el interrogante; la
> pregunta con sus respuestas posibles enumeradas; y tu recomendación. Decilo a la profundidad
> técnica que el proyecto declaró en `communication_depth` —`beginner`, `decision_maker` o
> `technical`—; si el proyecto no declaró ninguna, usá `decision_maker`.
>
> Cuando lo que necesitás no es una decisión sino averiguar algo —qué les sirve a los usuarios, o
> qué forma tiene que tomar el diseño—, pedilo abierto, como charla, con las cuatro exigencias de
> la UX-29 (`docs/ANEXO_HEURISTICAS.md`): sin lista de respuestas numeradas, porque la lista la
> escribiría quien todavía no sabe; nombrando lo que no sabés y por qué importa, de a una cosa a la
> vez; dejando ese espacio abierto también en el diseño, antes de cualquier opción; y antes de
> completar una regla de diseño de bajo nivel que el diseño no dice, decime qué vas a inferir y de
> dónde lo sacás, y preguntame si tengo reglas propias para eso. En la duda entre decidir y
> averiguar, tratá la pregunta como de las que averiguan.
>
> Antes de proponer cómo se va a manejar algo, preguntame hasta dónde tiene que llegar la
> cobertura y escribilo en `coverage_depth` —`demo`, `production` o `enterprise`—: lo declara el
> proyecto, no hay valor por omisión y, si no está declarado, no supongas ninguno. Decime en esa
> misma pregunta que lo que se construye pide conocimiento profesional y que la diferencia entre
> una demostración y un producto profesional son justamente los casos que se dejan afuera. Después
> investigá el asunto en profundidad y traé, con las ocho exigencias de la UX-31
> (`docs/ANEXO_HEURISTICAS.md`): el caso general, el caso más complejo, las casuísticas menores
> que enriquecen la solución y los casos borde que salen del uso más complejo que el marco
> funcional vuelve predecible, enumerados en todas sus variantes; un marco que los resuelva a
> todos y no un parche por caso; de cada caso, dónde lo investigaste, tus alternativas y lo que
> cuesta; y la pregunta de si hay algún caso que yo agregaría y que vos no viste. El esfuerzo lo
> calificás vos; qué queda dentro y qué queda afuera lo elijo yo, y lo que queda afuera queda
> escrito como dejado afuera.

Qué le estoy pidiendo: el formato fijo de un anti-patrón (olor, causa raíz, arreglo, detección
temprana) y, sobre todo, la verificación automática: un anti-patrón anotado y no automatizado se
va a repetir cuando cambie la persona o la sesión.

## 3. Resultado esperado

- `docs/PRODUCER_CONSUMER_MAP.md`: la lista de contratos con productor y consumidores.
- En cada commit que toca un contrato: los consumidores actualizados, nombrados en el mensaje.
- `docs/GOTCHAS.md`: una entrada por anti-patrón, con las cuatro partes (olor, causa raíz,
  arreglo, cómo detectarlo antes), y la fecha de la primera vez.
- En el mapa, la familia de los puertos con doble de prueba: `ports_total`,
  `ports_with_a_crossing_run`, y por puerto su adaptador, su doble y la corrida que lo atraviesa
  con lo que alcanzó del otro lado.
## 4. Verificación de completitud

- Elegí un contrato del mapa y pedile al agente que te muestre dónde lo lee cada consumidor. Si
  alguno tiene su propia copia de la lista, hay deuda.
- ¿Hay un número que se muestre en dos pantallas distintas? Compará: ¿dan igual?
- ¿Cada entrada de GOTCHAS tiene las cuatro partes?
- ¿Se repitió un error que ya estaba en GOTCHAS? Si sí, falta la verificación automática.
- Tomá un puerto con doble y leé su corrida: ¿el comando atraviesa hasta un navegador, un sistema
  operativo, una base o la red, o se queda en otro doble? Un `crossing_run` en `none` es honesto;
  uno que nombra otro doble es un verde que miente.
## 5. Señales de alarma

- El mismo valor aparece escrito a mano en más de un archivo ("PENDIENTE", "APROBADA" en el
  servidor y en la pantalla). Dos copias; una va a divergir.
- Un cambio al servidor se cerró con el test del servidor en verde y nadie tocó la pantalla.
- GOTCHAS tiene entradas sin la parte "cómo detectarlo antes". Son anécdotas, no anti-patrones.
- El mapa no tiene la familia de los puertos y el proyecto tiene dobles de prueba. El puerto es
  donde el método concentra el riesgo: si no está en el mapa, nadie lo va a mirar.
