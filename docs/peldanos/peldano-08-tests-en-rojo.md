# Peldaño 8 — Tests como candados, probados en rojo (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** con cada pendiente, al cerrarlo: el test en rojo y en verde, la regresión de los
vecinos y la prueba de punta a punta del flujo tocado. La batería completa de punta a punta de
todos los flujos, al cierre de cada bloque y antes de cada despliegue a producción.
**Forma:** un solo tiro; el agente ejecuta y reporta, vos leés el reporte.
**Tamaño:** obligatorio en todo proyecto. Es el corazón del método: si hay un peldaño que no se
puede negociar, es este.

## Para qué sirve

Un test que nunca viste fallar no sabés si prueba algo. La regla acá no es "escribí tests": es
"demostrá que el test se pone en rojo contra el código viejo, y después en verde con el nuevo".
Evita los tests que pasan porque no prueban nada, y el verde que esconde un bug
[Ref. 44](../REFERENCIAS.md#ref-44).

Por qué esto es más importante con un modelo que con un programador humano: el modelo escribe el
código y el test **en la misma sesión, con el mismo entendimiento**. Si entendió mal el pedido, el
test va a probar lo que entendió, y va a pasar. El rojo contra el código viejo es la única forma
barata de comprobar que el test está mirando lo que importa: si el código viejo lo pasa, el test
no distingue el antes del después, y entonces no sirve. El caso que mejor lo muestra es el de los
contadores que no coincidían [Ref. 26](../REFERENCIAS.md#ref-26).

Hay una objeción seria a este peldaño, y la quiero dejar escrita porque la van a usar en contra:
el mismo agente que escribe el test y el código puede **fingir el rojo**. Un estudio publicado en
agosto de 2026 midió que, cuando a un agente se le pide el ciclo de test primero, a veces se
saltea el rojo, lo cuenta sin haberlo corrido, o implementa antes del test para que pase de
entrada (está en la Parte F del documento principal, la de los trabajos relacionados). Mi
respuesta tiene tres piezas, y las tres están en la escalera. La primera, acá: el rojo no es un
relato, es un **recibo**: el comando exacto, el identificador de la versión contra la que corrió,
la cantidad de tests que fallan y el código de salida, todo pegado tal como salió, de manera que
vos puedas volver a correrlo con un solo comando sin entender lo que hace. La segunda, en el
peldaño 13: la auditoría por otra sesión vuelve a correr una muestra de esos recibos. La tercera,
en el peldaño 9: las pruebas de mutación, que plantan errores a propósito y cuentan cuántos
atrapan los tests; es la única medida que, en ese mismo estudio, distinguió a los tests que
vigilan de los que decoran.

Y la segunda mitad: las pruebas de punta a punta. Un test que verifica desde la pantalla (hace
clic, tipea, lee) y comprueba el efecto en el backend (la fila quedó, el estado cambió) es el que
reemplaza tu lectura del código. Los criterios de aceptación del pendiente ("dado, cuando,
entonces") son su guion. Y se corren tres veces en tres escalas: el flujo tocado con cada
pendiente, todos los flujos al cierre de cada bloque, y todos los flujos con la versión exacta
antes de producción.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- El cambio ya implementado (por defecto los tests van después de implementar; "primero el test"
  queda como opción para alcances chicos y bien definidos).
- El pendiente que origina el cambio, con sus criterios de aceptación y su "cómo se verifica".
- La batería existente y el comando para correrla (peldaño 4).

## 2. Prompts

**Rutina (va en el contrato de convivencia; se aplica en cada cambio):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- El pendiente que se está cerrando, con su especificación completa en `docs/PENDING.md`; en
  particular, sus criterios de aceptación en la forma "dado, cuando, entonces" y su "cómo se
  verifica", que son el guion del test. Si el pendiente no los tiene, volvé al peldaño 5 antes de
  pedir el test.
- El cambio ya implementado por el agente (el método prueba después de implementar, salvo que vos
  elijas "primero el test" para un alcance chico y bien definido).
- La batería existente y el comando para correrla, anotados en `docs/STATUS.md` (peldaño 4).
- El entorno de prueba corriendo y accesible para el agente, con datos de prueba suficientes para
  el flujo que se toca. Si el flujo necesita datos que no existen (un paciente, un turno de ayer),
  cargalos vos o pedile que los cree como parte del test; lo que no puede hacer es simularlos.
- `docs/WORKING_AGREEMENT.md`, donde va la rutina la primera vez.
- Estado mínimo aceptable: la especificación tiene criterios de aceptación, y la batería corre con
  un comando conocido.

> To close this pending item I need evidence, not your word. (1) Write the test that proves what the
> item asks for, following its acceptance criteria. (2) Demonstrate that this test fails against the
> previous code: you may temporarily revert the change, or run the test against the old version, but
> show me the red output as a receipt, not a summary: the exact command, the identifier of the
> version it ran against, the count of failing tests and the exit code, pasted as they came out, so
> that I can rerun it myself with one command. (3) Show me the green output with the change. (4) Run
> the regression suite for the neighbouring items and show me it is still green. (5) Run the
> end-to-end test of the flow this item touches, from the screen to the backend, and show me the
> backend effect. (6) Do not replace with mocks the very part you are trying to test. If testing end
> to end requires something you lack (data, access, an environment), ask me for it; do not simulate
> what you do not have. If the previous version does not have the module at all (the first block of
> a new project), a failure to load is not a red: prove the red by planting one deliberate defect in
> the function you just wrote (an inverted condition, a deleted line), show me the test failing
> against that defect as the same kind of receipt, with the diff of the defect, and then revert it.
> Finally, the commit message says "proved red against [what]" and the test counts.
>
> The same pending item also carries the Annex H test. Write it, and see it
> fail first: for every declared profile, what that profile can reach is
> exactly its row in `docs/PROFILE_MATRIX.md`, neither less nor more, and
> every route checks the permission on the server, because hiding the entry
> point protects nothing (Annex H, UX-11, UX-12, UX-15). A matrix that
> nothing exercises is a document nobody reads. And write in that same row
> which test covers the functionality, with the exact name it shows when the
> tests run: that cell is born empty at step 5 and is filled here, a pending
> item does not close with that cell empty (Annex H, UX-16), and with the cell
> filled how many functionalities are covered is derived from the matrix
> instead of being counted by hand.
>
> And for every port you doubled for testing in this item, show me one run that crosses it to the
> real other side -- the browser, the operating system, the database, the network -- and record it
> in `docs/PRODUCER_CONSUMER_MAP.md` under `crossing_run`. A test that instantiates the real adapter
> against a fake environment crossed the real code and still never saw the event, so it does not
> count: no quantity of faithful doubles replaces the other side (Annex H, CQ-21.1). If you cannot
> run it, tell me which port is left with no crossing run and write `none` there, which is a
> declared hole and not a green.
>
> And in the row of every affirmation this item covers, beside the test, write
> the red you just saw: the receipt of that test failing. A green nobody saw in
> red is not coverage, and that holds for the rows that are not functionalities
> too -- the volumetry, the pretended response time (Annex H, CQ-28.3).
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
> Para cerrar este pendiente necesito evidencia, no tu palabra. (1) Escribí el test que prueba lo
> que el pendiente pide, siguiendo sus criterios de aceptación. (2) Demostrá que ese test falla
> contra el código anterior: podés revertir temporalmente el cambio, o correr el test contra la
> versión vieja, pero mostrame la salida en rojo como un recibo, no como un resumen: el comando
> exacto, el identificador de la versión contra la que corrió, la cantidad de tests que fallan y el
> código de salida, pegados tal como salieron, para que yo pueda volver a correrlo con un solo
> comando. (3) Mostrame la salida en verde con el cambio. (4) Corré la regresión de los pendientes
> vecinos y mostrame que sigue en verde. (5) Corré la prueba de punta a punta del flujo que este
> pendiente toca, desde la pantalla hasta el backend, y mostrame el efecto en el backend. (6) No
> reemplaces con simulaciones justamente la parte que estás probando. Si probar de punta a punta
> requiere algo que no tenés (datos, acceso, un entorno), pedímelo; no simules lo que no tenés. Si
> la versión anterior no tiene el módulo (el primer bloque de un proyecto nuevo), un archivo que no
> carga no es un rojo: probá el rojo plantando un defecto a propósito en la función que acabás de
> escribir (una condición invertida, una línea borrada), mostrame el test fallando contra ese
> defecto como el mismo tipo de recibo, con el diff del defecto, y después revertilo. Por último,
> el mensaje del commit dice "probado en rojo contra [qué]" y los números de los tests.
>
> El mismo pendiente también carga el test del Anexo H. Escribilo y vello
> fallar primero: para cada perfil declarado, lo que ese perfil puede
> alcanzar es exactamente su fila en `docs/PROFILE_MATRIX.md`, ni menos ni
> más, y cada ruta verifica el permiso en el servidor, porque esconder el
> botón no protege nada (Anexo H, UX-11, UX-12, UX-15). Una matriz que nada
> ejercita es un documento que nadie lee. Y anotá en esa misma fila qué test
> cubre la funcionalidad, con el nombre exacto con el que aparece al correr
> las pruebas: esa celda nace vacía en el peldaño 5 y se llena acá, un
> pendiente no cierra con esa celda vacía (Anexo H, UX-16), y con la celda
> llena la cuenta de funcionalidades cubiertas se deriva de la matriz en vez
> de contarse a mano.
>
> Y por cada puerto que doblaste para probar en este pendiente, mostrame una corrida que lo
> atraviese hasta el otro lado de verdad —el navegador, el sistema operativo, la base, la red— y
> anotala en `docs/PRODUCER_CONSUMER_MAP.md` bajo `crossing_run`. Una prueba que instancia el
> adaptador real contra un entorno de mentira atravesó el código real y siguió sin ver el evento,
> así que no cuenta: ninguna cantidad de dobles fieles sustituye al otro lado (Anexo H, CQ-21.1).
> Si no la podés correr, decime qué puerto queda sin corrida que lo atraviese y escribí `none`, que
> es un hueco declarado y no un verde.
>
> Y en la fila de cada afirmación que este pendiente cubre, al lado de la prueba, anotá el rojo
> que acabás de ver: el recibo de esa prueba fallando. Un verde que nadie vio en rojo no es
> cobertura, y eso vale también para las filas que no son funcionalidades —la volumetría, el
> tiempo de respuesta pretendido— (Anexo H, CQ-28.3).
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

**El rojo del primer bloque.** En el primer bloque de un proyecto nuevo no hay código anterior: el test nuevo falla porque el módulo no existe, y ese fallo no demuestra que el test distinga comportamiento. Por eso, cuando la versión anterior no tiene el módulo, el rojo se prueba **por mutación**: el agente planta un defecto a propósito en la función que acaba de escribir, muestra el test en rojo contra ese defecto (el recibo lleva el diff del defecto, para que vos veas que no fue trivial), lo revierte y muestra el verde. Es un solo mutante por pendiente, ejecutado y registrado como cualquier otro recibo; las pruebas de mutación sobre toda la base siguen siendo el refuerzo opcional del peldaño 9. (Decisión D-037, a partir de la práctica Turnera: seis recibos de rojo que solo decían "el archivo no carga".)

Qué le estoy pidiendo, cláusula por cláusula: (1) el test, guiado por los criterios de aceptación
del pendiente; (2) **el rojo demostrado como recibo** (comando, versión, números, código de
salida), que es la cláusula que distingue este método de "escribí tests" y la que impide que el
rojo sea un relato; (3) el verde; (4) la regresión de los vecinos en la
misma sesión, porque un cambio rompe cosas al lado; (5) la prueba de punta a punta del flujo
tocado, con el efecto en el backend a la vista; (6) no simular justamente lo que se prueba; y la
cláusula de completitud adaptada a este peldaño: si falta algo para probar de punta a punta,
**pedirlo, no simularlo**. El mensaje de commit con los números deja la evidencia donde vive el
código.

**Cada recibo se direcciona por el objeto del que es un hecho, y los tres no se direccionan
igual.** El rojo y el verde son hechos **sobre el pendiente**: ese test falló y después pasó. La
regresión no: es un hecho **sobre un estado del árbol**, y el mismo estado es el mismo hecho para
todos los pendientes que cierran en él. Si le das la dirección del pendiente, un lote que cierra
tres te deja dos caminos y los dos son malos: correr tres veces la misma batería sobre el mismo
árbol, caro y sin información nueva, o dejar dos pendientes sin recibo de regresión, que es el peor
porque **no avisa** —el pendiente cierra, el resumen no muestra regresión y nada dice «falta»: dice
nada—. Así que la regresión se entrega **direccionada por el estado del árbol** —el commit, o lo que
identifique ese estado— y **declarando a cuáles pendientes respalda**, porque un conjunto que no se
declara se lee como «cubre todo». Y el estado del recibo tiene que ser **el que se entrega**: una
regresión de ayer sobre un árbol de hoy no es una regresión, es una foto. (Decisión D-113.)

**Al cierre de cada bloque y antes de cada despliegue a producción:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- Todos los pendientes del bloque cerrados con la rutina (rojo, verde, regresión, punta a punta
  del flujo).
- La versión exacta que se va a promover, identificada (número de versión o commit) y desplegada
  en el entorno de prueba; decísela en el chat si no está en `docs/STATUS.md`.
- La lista de flujos que existen hasta ahora, escrita por vos a partir de los casos de uso del
  árbol semántico, para contrastarla con lo que el agente diga que cubrió. Sin tu lista, "todos
  los flujos" es lo que el agente recuerde.
- Estado mínimo aceptable: sabés cuántos flujos tiene que recorrer la batería antes de preguntarle
  cuántos recorrió.

> Run the complete end-to-end suite of every flow that exists so far, in the test environment,
> with the exact version that will be promoted. Show me the counts, and for each flow the
> backend check that proves it. If any flow has no end-to-end test, say so and open a pending
> item for it; do not pass it as covered.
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
> Corré la batería completa de punta a punta de todos los flujos que existen hasta ahora, en el
> entorno de prueba, con la versión exacta que se va a promover. Mostrame los números y, para cada
> flujo, la verificación en el backend que lo prueba. Si algún flujo no tiene prueba de punta a
> punta, decilo y abrí un pendiente; no lo pases como cubierto.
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

Qué le estoy pidiendo: la segunda y la tercera escala de las pruebas de punta a punta, con la
versión exacta (no "la última"), con el efecto en el backend por flujo, y con la cláusula de
completitud: lo que no está cubierto se declara y se vuelve pendiente, no se pasa por cubierto.

**Cuando el agente dice que no se puede probar:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- El mensaje del agente diciendo que no se puede probar, leído con atención: ¿no se puede, o le
  falta algo? Si lo que falta es un insumo que vos tenés (datos, un acceso, un entorno), dáselo y
  no mandes este prompt. Este prompt es para cuando de verdad falta algo en el sistema
  (identificadores en los elementos de la pantalla, un modo de prueba del proveedor externo).
- Estado mínimo aceptable: distinguiste entre "me falta un insumo" (lo das) y "el sistema no es
  testeable acá" (este prompt).

> Explain why it cannot be tested, what would have to be added so that it can, and open a
> pending item for that. The change is not closed until it can be tested.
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
> Explicá por qué no se puede probar, qué habría que agregar para que se pueda, y abrí un
> pendiente para eso. El cambio no está cerrado hasta que se pueda probar.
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

Qué le estoy pidiendo: que "no se puede probar" no sea el final de la conversación sino el
principio de un pendiente. La no-testeabilidad es deuda, y la deuda se registra.

## 3. Resultado esperado

- El test nuevo en el repositorio, nombrado con el pendiente que cierra.
- En el reporte del agente y en el mensaje del commit: la salida en rojo como recibo (el comando,
  la versión contra la que corrió, cuántos fallan, el código de salida), la salida en verde, y la
  regresión en verde con sus números, el estado del árbol sobre el que corrió y los
  pendientes que respalda, enumerados.
- La prueba de punta a punta del flujo tocado, con la evidencia de que el backend cambió (la
  fila, el registro, el estado).
- Al cierre de cada bloque y antes de producción: la batería completa de punta a punta en verde,
  por flujo, con la versión exacta.

## 4. Verificación de completitud

- ¿El reporte muestra el rojo? Con números: "4 de 8 fallan contra el criterio viejo". Si solo
  muestra verde, el peldaño no está subido.
- ¿El rojo es un recibo o un relato? Tiene que tener el comando exacto, la versión contra la que
  corrió, los números y el código de salida. Una vez por bloque, elegí un pendiente al azar y
  corré vos ese comando: el rojo tiene que volver a aparecer.
- ¿La regresión dice sobre qué estado del árbol corrió y a cuáles pendientes respalda? Si el
  lote cierra tres, la regresión es **una** y tiene que nombrar los tres; si nombra uno solo,
  los otros dos quedaron sin recibo y eso no se ve. Y ese estado tiene que ser el que se
  entrega: si no es el que se promueve, es una foto de otro árbol.
- ¿Hay alguna parte "simulada" (mock) justo donde está el cambio? Preguntale al agente qué simuló
  y por qué.
- ¿El commit cita el pendiente y dice "probado en rojo"?
- ¿La prueba de pantalla verifica también el efecto en el backend?
- Al cierre del bloque: ¿están todos los flujos en la batería de punta a punta, o hay alguno que
  "se cubre con los unitarios"?
- ¿Cada puerto que este pendiente dobló tiene su corrida que lo atraviesa, y el otro lado es el
  de verdad? Una prueba que instancia el adaptador real contra un entorno de mentira atravesó el
  código real y no vio el evento.
## 5. Señales de alarma

- Todos los tests nuevos de la semana pasaron en verde a la primera, y nunca se mostró un rojo. O
  el agente está omitiendo el paso o los tests no prueban nada.
- La batería tarda cada vez más y nadie sabe por qué. Suele ser que los tests de punta a punta se
  fueron reemplazando por simulaciones "para que corra rápido".
- El agente reporta "los tests pasan" sin decir cuántos. Siempre con números.
- El rojo viene contado en prosa ("el test falló como se esperaba") sin comando, sin versión y sin
  números. Un rojo sin recibo vale lo mismo que ninguno.
- Llegás a la salida a producción y la batería completa de punta a punta se corre por primera vez.
  Faltaron los cierres de bloque.
- El pendiente tocó una vista con un puerto doblado y la batería no tiene una sola corrida que
  apriete un control de verdad. Ochenta y un archivos en verde pueden tapar cuatro controles
  muertos.
