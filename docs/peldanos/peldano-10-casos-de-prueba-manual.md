# Peldaño 10 — Los casos de prueba manual se escriben junto con la funcionalidad, y los ejecutan personas (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** con cada pendiente, al cerrarlo, después del test en rojo (8) y de la calidad (9): el
agente escribe los casos de prueba manual del flujo que tocó. Se ejecutan por personas en tres
momentos: al cierre de cada bloque (las pruebas humanas), antes del primer despliegue a producción
(las pruebas de aceptación con el dueño), y después de cada despliegue, en una pasada de solo
lectura. Cada ejecución que falla reinyecta un requerimiento al bucle como pendiente correctivo.
**Forma:** rutina de cada pendiente; después, ejecución humana por ciclo.
**Tamaño:** obligatorio en todo proyecto con usuarios: el caso de prueba manual es la única
prueba que no escribe ni corre el modelo.

## Para qué sirve

El método tiene pruebas automáticas de sobra: el test en rojo, la regresión, la punta a punta en
tres escalas. Todas las escribe y las corre el modelo, y todas prueban lo que el modelo entendió.
Falta la prueba que hace una persona con sus propios ojos y sus propias manos, siguiendo un guion
escrito, y que encuentra lo que ningún test encuentra: el botón que está donde no debe, el mensaje
que no se entiende, el flujo que técnicamente anda y humanamente no sirve. La vista humana y las
pruebas humanas ya estaban en la línea de tiempo; lo que faltaba era que tuvieran **guion**, y que
el guion lo escribiera el mismo que construyó la funcionalidad, en el mismo momento, a partir de
los criterios de aceptación del pendiente. Sin guion, la prueba humana es "jugá un rato con el
sistema", y lo que se encuentra depende del humor del día. Con guion, se ejecuta igual cada vez,
se registra qué pasó, y lo que falla vuelve al bucle como requerimiento. Es el cierre del circuito
que el gráfico del proceso muestra: la ejecución manual de los casos de prueba reinyecta
requerimientos al desarrollo.

Un caso de prueba manual tiene siempre la misma forma: un identificador; el pendiente que lo
origina; la precondición (qué tiene que existir antes: un paciente, un turno de ayer); los pasos,
numerados, cada uno con lo que la persona hace y lo que tiene que ver; el resultado esperado al
final, incluido el efecto en el backend que una persona puede verificar (un registro que aparece,
un mensaje en la bandeja falsa); los datos de prueba a usar; y el espacio para el resultado de
cada ejecución: fecha, quién, pasó o falló, observación.

**Si sos principiante.** Un *caso de prueba manual* es una receta para que una persona pruebe
una funcionalidad: qué preparar, qué hacer paso por paso, y qué tiene que pasar en cada paso. Se
escribe para que cualquiera la siga igual, sin saber cómo está hecho el sistema. *Ejecutar* un
caso es seguir la receta y anotar si pasó o falló. *Precondición* es lo que tiene que existir
antes de empezar. Y *reinyectar* quiere decir que lo que la persona encontró mal vuelve a la lista
de pendientes como un pedido nuevo, con sus palabras.

Dos cosas más entraron con D-082, y son dos y no una. La primera: **la persona ejecuta para
aceptar y el agente recorre para encontrar defectos**, y el método pide las dos. La recorrida
agéntica —que el agente abra cada pantalla, mire lo que hay en ella, la use y siga el flujo de una
a la siguiente, como lo haría una persona— no reemplaza a la ejecución humana y tampoco es la
prueba de punta a punta del peldaño 8: la de punta a punta recorre un camino que alguien eligió, y
la recorrida busca lo que nadie pensó en probar. La pido porque lo medí: de todo lo que un agente
hizo en un ciclo completo, la recorrida fue **lo que más defectos de interface encontró**, y el
método no la pedía; se la pedía el agente a sí mismo. Queda en `docs/SCREEN_WALKTHROUGH.md`, con su
denominador: cuántas pantallas tiene el sistema, cuántas recorrió y cuántos defectos encontró. Una
pantalla a la que no pudo entrar se cuenta en el total y se nombra con su razón; sacarla del
denominador para que el número quede lindo es exactamente lo que prohíbe `CQ-19.1` del Anexo H.

Y la segunda, que es el límite de este peldaño dicho de frente: **escribir los casos y que una
persona los ejecute son dos estados distintos, y el segundo el método no lo puede obligar.** Ningún
programa puede verificar que una persona siguió un guion con sus propias manos, y una compuerta que
lo exigiera sólo se podría satisfacer mintiendo. Entonces el peldaño exige lo que sí se puede
verificar —la declaración— y la deuda queda a la vista: `cases_written`,
`cases_executed_by_a_person` y `execution_debt` en la cabeza de `docs/MANUAL_TESTS.md`, y la segunda
cifra la mueve una ejecución firmada y nunca la lectura del agente. La declaración **no agrega una compuerta
nueva**: lo que el peldaño exige de más es que la deuda esté escrita, no que la cifra sea mayor que
cero, porque obligar a una persona es lo que el método no puede hacer. Lo que **sí** frena, y ya
estaba desde el ancla 4 del Anexo H, es que un caso que nadie corrió por perfil no es un caso
ejecutado: lo medí el 2026-11-02 con el evaluador real y una instalación que implementa esa ancla se
pone en rojo diciendo que el registro de casos firmados está vacío. Así que lo que faltaba no era un
bloqueo: era que la deuda fuera **legible** —su cifra y el nombre de quien la debe— en vez de un
registro vacío que dice «nadie firmó» sin decir quién tenía que firmar ni desde cuándo. Y conviene
saber, para leer el peldaño, de dónde salió la medición que lo abrió: el proyecto que avanzó con la
tabla vacía corría el **congelado** del esquema 1, donde el único chequeo del peldaño 10 es que el
archivo exista. Lo medí el 2026-11-02 en un proyecto real: los
trece casos escritos, la tabla de ejecuciones vacía, el peldaño en verde, y un documento de
cumplimiento que afirmaba seis criterios como verificados cuyo verificador era una persona que
nunca los ejecutó. El agente había hecho exactamente lo que el peldaño decía. El hueco era del
peldaño.

**Y la pregunta que todo esto deja, contestada sin vueltas: si nadie firmó ni un caso, ¿avanzo?**
No. Lo medí el 2026-11-02 con el evaluador real, y las dos mitades son de la misma pieza: con el
registro de firmas vacío el peldaño 10 sale **rojo** diciendo que nadie firmó ningún caso, y con un
solo caso firmado por una persona —con su nombre, su fecha y el perfil con el que lo corrió— el
mismo árbol, con sus trece casos escritos y su `execution_debt` en `pending_verifier`, deja de estar
rojo y pasa a la verificación del dueño. Así que lo que frena no es la deuda, y nunca lo fue: lo que
frena es que **nadie haya firmado nada**, y eso está en el ancla 4 del Anexo H desde `2026.10.1`,
desde antes de que esta declaración existiera. La deuda no abre ni cierra la compuerta: la hace
**legible**, que es otra cosa y es la que faltaba.

Lo escribo porque hacía falta decirlo acá y no dejarlo para que cada uno lo deduzca. Un proyecto que
avanzó el peldaño 10 con el registro de firmas vacío no lo hizo porque el método lo permita: fijó el
**congelado** del esquema 1, donde el único chequeo del peldaño 10 es que el archivo exista, y eso es
exactamente lo que `PND-055` y D-068 dicen sobre fijar contra una identidad interna que el método no
puede nombrar. Si te pasó, lo primero que hay que mirar no es el peldaño: es contra qué versión está
fijado el proyecto.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- El pendiente que se está cerrando, con sus criterios de aceptación "dado, cuando, entonces"
  (peldaño 5): son la materia prima del caso.
- El entorno de prueba con datos, para que los pasos se puedan seguir de verdad.
- Quién va a ejecutar los casos (el dueño, un usuario de confianza) y cuándo (cierre de bloque,
  aceptación, después de cada despliegue).

## 2. Prompts

**Rutina de cada pendiente (va en el contrato de convivencia):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- El pendiente con sus criterios de aceptación en `docs/PENDING.md` (peldaño 5), ya construido y
  con el test en rojo y la calidad en verde (peldaños 8 y 9).
- `docs/MANUAL_TESTS.md` creado, aunque esté vacío, con el formato del caso en el encabezado:
  identificador, pendiente, precondición, pasos (acción y resultado visible), resultado esperado
  con el efecto en el backend verificable por una persona, datos de prueba, y la tabla de
  ejecuciones (fecha, quién, pasó o falló, observación).
- La decisión de quién ejecuta y cuándo, escrita en `PROJECT.md` o en el contrato: para un
  proyecto chico, el dueño al cierre de cada bloque y antes del primer despliegue.
- `docs/WORKING_AGREEMENT.md`, donde va la rutina.
- Estado mínimo aceptable: el archivo existe con su formato y el pendiente tiene criterios de
  aceptación.

> Every pending item that changes what a user sees or does is closed with its manual test cases
> written in `docs/MANUAL_TESTS.md`, derived from its acceptance criteria: one case per flow the
> item touches, with an id, the pending item, the precondition, the numbered steps (what the
> person does and what they must see), the expected result including a backend effect a person
> can verify without tools, the test data to use, and an empty execution table (date, who,
> passed or failed, observation). Write them for a person who does not know how the system is
> built. Keep the cases of closed items up to date: when a flow changes, its cases change in the
> same commit. Never mark a case as executed yourself: execution is human.
>
> Every manual case also runs once per affected profile, and it is derived
> from `docs/PROFILE_MATRIX.md` instead of being written by hand: a case run
> with a single profile is not an executed case (Annex H, anchor 4). At the
> close of each block add the two human checks no machine replaces: the
> first-click check, where I name the place I would look for a task and you
> compare that with the menu, and the real screenshot of the test
> environment.
>
> `docs/MANUAL_TESTS.md` carries at its head three declarations that a gate reads, each one under
> its fixed key in English even when the file is in my language, because what this step owes is not
> the same as what it can prove. `cases_written`: how many cases are written.
> `cases_executed_by_a_person`: how many of those a person signed in their execution table, with a
> date and a name; you keep the first figure, and the second one moves only when a person executes
> -- never from your own reading of the system. `execution_debt`: `none` when the two figures are
> the same, or `pending_verifier` and then the cases nobody has executed yet, with who owes each
> execution and since when. That debt is not a gate of its own: what this step asks you for is the
> declaration and not a figure above zero, because the method cannot make a person execute. But it
> is never silent either, and a step that advances with its debt declared is honest in a way that a
> step advancing while it looks complete is not.
>
> And walk the screens yourself, which is a different thing from the execution a person owes and
> never a replacement for it: you walk to find defects, a person executes to accept. Go through
> every screen the system has as a person would -- open it, look at what is on it, use it, and
> follow the flow from one screen to the next -- and write `docs/SCREEN_WALKTHROUGH.md` with
> `screens_total`, how many screens the system has; `screens_walked`, how many of them you actually
> walked; and `walkthrough_findings`, how many defects the walk found. A screen you could not reach
> is counted in the total and named with its reason: taking it out of the denominator so that the
> figure reads better is the one thing this file must never do. For every defect: the screen, what
> you saw, what you expected instead, and the pending item you opened for it.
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
> Todo pendiente que cambie lo que un usuario ve o hace se cierra con sus casos de prueba manual
> escritos en `docs/MANUAL_TESTS.md`, derivados de sus criterios de aceptación: un caso por flujo
> que el pendiente toca, con un identificador, el pendiente, la precondición, los pasos numerados
> (qué hace la persona y qué tiene que ver), el resultado esperado incluido un efecto en el
> backend que una persona pueda verificar sin herramientas, los datos de prueba a usar, y una tabla
> de ejecuciones vacía (fecha, quién, pasó o falló, observación). Escribilos para una persona que
> no sabe cómo está hecho el sistema. Mantené al día los casos de los pendientes cerrados: cuando
> un flujo cambia, sus casos cambian en el mismo commit. Nunca marques un caso como ejecutado vos:
> la ejecución es humana.
>
> Todo caso manual se ejecuta además una vez por perfil afectado, y se
> deriva de `docs/PROFILE_MATRIX.md` en lugar de escribirse a mano: un caso
> corrido con un solo perfil no es un caso ejecutado (Anexo H, ancla 4). Al
> cierre de cada bloque agregá las dos comprobaciones humanas que ninguna
> máquina reemplaza: la del primer clic, donde yo nombro el lugar donde
> buscaría una tarea y vos comparás eso con el menú, y la captura real del
> entorno de prueba.
>
> `docs/MANUAL_TESTS.md` lleva en su cabeza tres declaraciones que una compuerta lee, cada una con su
> clave fija en inglés aunque el archivo esté en mi idioma, porque lo que este peldaño debe no es lo
> mismo que lo que puede probar. `cases_written`: cuántos casos están escritos.
> `cases_executed_by_a_person`: cuántos de ésos firmó una persona en su tabla de ejecuciones, con
> fecha y con nombre; la primera cifra la mantenés vos, y la segunda se mueve sólo cuando una persona
> ejecuta —nunca desde tu propia lectura del sistema—. `execution_debt`: `none` cuando las dos cifras
> son la misma, o `pending_verifier` y entonces los casos que nadie ejecutó todavía, con quién debe
> cada ejecución y desde cuándo. Esa deuda no es una compuerta propia: lo que este peldaño te pide
> es la declaración y no una cifra mayor que cero, porque el método no puede obligar a una persona a
> ejecutar. Pero tampoco es nunca silenciosa, y un peldaño que avanza con su deuda declarada es
> honesto de una manera en que no lo es uno que avanza pareciendo completo.
>
> Y recordé las pantallas vos mismo, que es otra cosa distinta de la ejecución que le debemos a una
> persona y nunca un reemplazo de ella: vos recorrés para encontrar defectos, una persona ejecuta
> para aceptar. Pasá por cada pantalla que el sistema tiene como lo haría una persona —abrila, mirá
> lo que hay en ella, usala, y seguí el flujo de una pantalla a la siguiente— y escribí
> `docs/SCREEN_WALKTHROUGH.md` con `screens_total`, cuántas pantallas tiene el sistema;
> `screens_walked`, cuántas de ésas recorriste de verdad; y `walkthrough_findings`, cuántos defectos
> encontró la recorrida. Una pantalla a la que no pudiste entrar se cuenta en el total y se nombra
> con su razón: sacarla del denominador para que la cifra se lea mejor es la única cosa que este
> archivo no puede hacer nunca. Por cada defecto: la pantalla, qué viste, qué esperabas en cambio, y
> el pendiente que abriste por eso.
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

Qué le estoy pidiendo: que el caso salga de los criterios de aceptación (así prueba lo que se
pidió, no lo que el modelo entendió); que esté escrito para alguien que no sabe cómo funciona el
sistema, que es la diferencia entre un caso de prueba y una nota técnica; que incluya el efecto
en el backend verificable por una persona, para que la prueba manual también mire del otro lado
de la pantalla; que los casos se mantengan en el mismo commit, igual que la documentación; y
**que el modelo nunca los ejecute**, porque ejecutados por el modelo son un test más, y la gracia
es que los ejecute una persona.

Y lo que agrega D-082: que el agente **recorra las pantallas por su cuenta**, que es lo que más
defectos de interface encuentra y lo que el método no pedía; y que el archivo de casos lleve en su
cabeza la diferencia entre lo escrito y lo ejecutado, para que un peldaño que avanza con deuda
avance **diciéndolo**. La recorrida no reemplaza la ejecución humana: la hace más corta, porque la
persona ya no se encuentra con los defectos que el agente podía haber visto mirando.

**Para una ejecución (cierre de bloque, aceptación, después de un despliegue):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- La ejecución hecha: una persona siguió los casos de `docs/MANUAL_TESTS.md` en el entorno de
  prueba (o en producción, en solo lectura, después de un despliegue) y anotó en la tabla de cada
  caso la fecha, quién, pasó o falló, y la observación. Esto lo hace la persona, a mano, antes de
  pegar el prompt; el agente no lo hace.
- Las observaciones sueltas que no caben en ningún caso (lo que molestó, lo que no se entendió),
  anotadas al final del archivo con fecha.
- Estado mínimo aceptable: todos los casos del alcance tienen resultado de hoy, aunque sea
  "no se pudo ejecutar" con la razón.

> Read the executions of today in `docs/MANUAL_TESTS.md`. For every case that failed, and for
> every loose observation at the end of the file, open a corrective pending item in
> `docs/PENDING.md` with the person's words as the way to reproduce it, hanging from the node of
> the semantic tree it touches; do not fix anything now. For every case that passed, nothing. Then
> tell me, flow by flow, how many cases passed and how many failed, compared with the previous
> execution, and which failures repeat. If a case could not be executed, tell me why and whether
> the case or the system is the problem.
>
> Then refresh the three declarations at the head of the file: `cases_written`,
> `cases_executed_by_a_person` counted from the signed execution tables and from nothing else, and
> `execution_debt` with who still owes which execution and since when.
>
> And for every case that failed and whose failure was then fixed, the case does not count as
> verified again until a person runs it WHOLE and signs a new execution row later than the fix,
> written `rerun_after_a_fix` with the pending item that caused it. An execution row reports how far
> the person got: the steps it did not reach neither passed nor failed, so closing on the row that
> failed confuses not having seen it fail with having seen it work (Annex H, CQ-21.3). List the
> cases that owe a re-run, with the correction that fixed them and since when.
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
> Leé las ejecuciones de hoy en `docs/MANUAL_TESTS.md`. Por cada caso que falló, y por cada
> observación suelta al final del archivo, abrí un pendiente correctivo en `docs/PENDING.md` con
> las palabras de la persona como forma de reproducirlo, colgado del nodo del árbol semántico que
> toca; no arregles nada ahora. Por cada caso que pasó, nada. Después decime, flujo por flujo,
> cuántos casos pasaron y cuántos fallaron, comparado con la ejecución anterior, y qué fallos se
> repiten. Si un caso no se pudo ejecutar, decime por qué y si el problema es el caso o el sistema.
>
> Después refrescá las tres declaraciones de la cabeza del archivo: `cases_written`,
> `cases_executed_by_a_person` contada desde las tablas de ejecución firmadas y desde nada más, y
> `execution_debt` con quién sigue debiendo qué ejecución y desde cuándo.
>
> Y por cada caso que falló y cuyo fallo después se arregló, el caso no vuelve a contar como
> verificado hasta que una persona lo corra ENTERO y firme una fila de ejecución nueva posterior al
> arreglo, escrita `rerun_after_a_fix` con el pendiente que lo causó. Una fila de ejecución informa
> hasta dónde llegó la persona: los pasos que no alcanzó no pasaron ni fallaron, así que cerrar
> sobre la fila que falló es confundir no lo vi fallar con lo vi andar (Anexo H, CQ-21.3). Listame
> los casos que deben una vuelta a correr, con la corrección que los arregló y desde cuándo.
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

Qué le estoy pidiendo: la reinyección hecha operativa: cada fallo humano es un pendiente
correctivo, con las palabras de la persona (no las del modelo) como reproducción, y colgado del
árbol; la comparación con la ejecución anterior, que es lo que te dice si el sistema mejora o se
degrada entre bloques; y la distinción entre "el caso está mal escrito" y "el sistema está mal",
que son dos pendientes distintos.

## 3. Resultado esperado

- `docs/MANUAL_TESTS.md` con un caso por flujo tocado por cada pendiente cerrado, en el formato,
  escrito para una persona.
- Las ejecuciones registradas, con fecha y quién, en cada ciclo.
- Un pendiente correctivo por cada fallo y por cada observación.
- La rutina en el contrato.
- `docs/SCREEN_WALKTHROUGH.md` con la recorrida del agente: `screens_total`, `screens_walked` y
  `walkthrough_findings`, y cada defecto con su pantalla, lo que se vio, lo que se esperaba y su
  pendiente.
- En la cabeza de `docs/MANUAL_TESTS.md`, las tres declaraciones que una compuerta lee:
  `cases_written`, `cases_executed_by_a_person` —que sólo mueve una ejecución firmada— y
  `execution_debt` en `none` o en `pending_verifier`, con quién debe cada ejecución y desde cuándo.
- Por cada caso que falló y se arregló: su fila de ejecución nueva, posterior al arreglo y sobre
  todos los pasos, escrita `rerun_after_a_fix` con el pendiente que la causó.
## 4. Verificación de completitud (la hacés vos, sin leer código)

- Tomá un caso al azar y seguilo vos en el entorno de prueba sin preguntarle nada al agente:
  ¿pudiste? Si tuviste que preguntar, el caso no está escrito para una persona.
- ¿Cada pendiente cerrado que toca una pantalla tiene su caso? Pedile la lista de pendientes sin
  caso.
- ¿El caso dice qué efecto verificar del otro lado de la pantalla, y cómo lo verifica una persona?
- ¿La última ejecución tiene fecha y nombre en cada caso? ¿Hay alguno "pasó" sin fecha?
- ¿Cada fallo de la última ejecución tiene su pendiente, con las palabras de la persona?
- ¿`cases_executed_by_a_person` sale de las tablas firmadas y no de la lectura del agente? Tomá un
  caso contado como ejecutado y buscá la fecha y el nombre en su tabla.
- Si hay deuda, ¿`execution_debt` dice quién la debe y desde cuándo? Una deuda sin nombre no es una
  deuda: es un olvido con formato.
- ¿La recorrida cuenta las pantallas que no pudo abrir dentro del total, con su razón? Un
  `screens_walked` igual al total en un sistema con pantallas detrás de un perfil que el agente no
  tiene es una cifra inventada.
- ¿Los defectos de la recorrida tienen su pendiente, igual que los fallos humanos?

- Si todavía nadie firmó ni un caso, ¿el texto te dice que no avanzás? Hacele la pregunta al
  contrato y a la compuerta —«si nadie ejecutó, ¿avanzo?»— y exigí que contesten lo mismo. Si el
  contrato dice que sí y la compuerta dice que no, el que está mal es el contrato.
- ¿Cada caso que falló y se arregló tiene una fila posterior al arreglo que cubre todos sus pasos?
  Si la última fila es la que falló, el arreglo se cerró sobre un paso y los demás no dicen nada.
## 5. Señales de alarma

- El agente marcó los casos como ejecutados. Los ejecutó él, que es lo mismo que no ejecutarlos.
- Los casos son copias del test automático en prosa. Un caso manual tiene que mirar lo que el
  test no mira: lo que se ve, lo que se entiende, lo que molesta.
- Todos los casos pasan en todas las ejecuciones. Las personas encuentran cosas siempre; si no
  encuentran nada, no están siguiendo el guion o el guion no pide mirar.
- Los fallos se "arreglan" en el momento, sin pendiente. Se pierden las palabras de la persona y
  el rastro de qué se repitió.
- El peldaño figura cumplido, `cases_executed_by_a_person` está en cero **y la compuerta te dio
  verde**. La cifra en cero no es el problema: una deuda declarada es honesta. El problema es el
  verde: con el catálogo publicado, un peldaño 10 sin ninguna firma sale rojo por el ancla 4. Si
  salió verde, no lo festejes: mirá contra qué `catalog_version` está fijado el proyecto.
- La recorrida del agente no encontró nada y el sistema tiene pantallas nuevas. Recorrer no es
  abrir: si no hay hallazgos, lo más probable es que haya mirado la pantalla y no la haya usado.
- La recorrida se empieza a usar como excusa para no ejecutar los casos. Son dos cosas con dos
  propósitos, y la que acepta es la de la persona.
- Un correctivo cerrado y el caso que lo originó sin fila nueva. Todo el aparato funcionó —el caso
  estaba escrito, se ejecutó, falló, se arregló— y la segunda exigencia de ese paso nunca se
  verificó.
