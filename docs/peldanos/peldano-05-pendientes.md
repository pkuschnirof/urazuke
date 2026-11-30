# Peldaño 5 — El plan son los pendientes: la especificación detallada vive en cada uno (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** el registro se crea al abrir el primer bloque funcional, apenas termina el arranque;
cada bloque nuevo arranca convirtiendo el pedido del cliente en pendientes especificados; la
rutina se usa en cada sesión durante todo el proyecto; la documentación del pendiente hecho se
escribe al cerrarlo, en la misma sesión.
**Forma:** un solo tiro al abrir cada bloque; después, rutina de cada sesión.
**Tamaño:** obligatorio en todo proyecto. Es el peldaño que hace que todos los demás se puedan
seguir: sin pendientes numerados y especificados no hay dónde colgar ni la especificación ni la
evidencia.

## Para qué sirve

Tené una sola cola de trabajo, con orden y con compuerta, que sea la verdad del proyecto. No hay
"plan" por un lado y "tareas" por otro: la lista de pendientes ES el plan. Evita la especificación
larga que se supera a las dos semanas y queda obsoleta [Ref. 17](../REFERENCIAS.md#ref-17), y el
trabajo del que nadie sabe por qué se hizo [Ref. 7](../REFERENCIAS.md#ref-7).

Pero hay más, y es lo que distingue a este peldaño de una lista de tareas cualquiera. En el
método clásico existía un documento de especificación de requerimientos, largo, que describía todo
lo que el sistema tenía que hacer y que envejecía antes de terminarse. Acá ese documento se
descompone: **la especificación detallada vive en cada pendiente**. Un pendiente bien escrito
trae: el nodo del árbol semántico del que cuelga; la historia de usuario o caso de uso que lo
origina, con las palabras del cliente; la descripción detallada; las reglas de negocio
aplicables, con su decisión y su fecha; los datos que entran y salen; las pantallas afectadas,
con el prototipo si lo hay; los casos borde y las excepciones; los criterios de aceptación en la
forma "dado, cuando, entonces"; y cómo se verifica. La suma de los pendientes es la especificación
del sistema, y la trazabilidad (requerimiento → pendiente → test → commit) no es una matriz
aparte: es el pendiente mismo.

Y lo tercero, que cierra el círculo: **los pendientes cerrados son documentación**. Cuando un
pendiente se cierra, no se borra ni se archiva vacío: queda con su especificación, la decisión que
lo originó, la evidencia con la que se cerró (los números del rojo y del verde, la captura, el
número medido), el commit y la fecha. La cola de pendientes cerrados es el historial funcional del
sistema: qué se construyó, por qué, cuándo y cómo se probó. De ahí salen el diario de cambios, las
secciones nuevas del manual, y la respuesta a "¿por qué el sistema hace esto?" seis meses después.

Y desde el 2026-11-29 este peldaño escribe una pieza más, que es la que vuelve contable todo lo
anterior: **la tabla de la especificación**. No es una lista de funcionalidades. Cada afirmación
sobre lo que el sistema tiene que cumplir —la volumetría que soporta, el tiempo de respuesta
pretendido, las condiciones de diseño del caso general, las de los casos particulares, las de los
casos borde, las piezas que hay que construir— entra como una fila con su categoría, funcional o
no funcional, con la prueba que la cubre y con el rojo con el que se la vio fallar. Vive en
`docs/PROFILE_MATRIX.md`, que es la matriz del Anexo H crecida, y el documento de la
especificación —`docs/SPEC.md`— **se escribe desde esa tabla y nunca al lado de ella**: así no hay
una tercera copia de la misma verdad, que es justo lo que este peldaño existe para evitar. Las
celdas no las llena un solo peldaño, y cada una dice de quién es: la afirmación y su categoría
acá, el rojo en el 8, el mutante en el 9, el número medido en el 19 (Anexo H, CQ-28 y CQ-29).

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- El pedido del cliente para el bloque, en prosa, tal como lo diría él, con sus ambigüedades. Si
  hiciste casos de uso o historias de usuario en la ingesta, mejor: son la unidad natural de un
  bloque.
- El árbol semántico (peldaño 2), para colgar cada pendiente de su nodo.
- Las auditorías y los hallazgos de las pruebas humanas, si ya hubo.
- `PROJECT.md` y `docs/STATUS.md`.
- Las afirmaciones que ya declaraste en el peldaño 3 —la volumetría, el envoltorio de hardware, el
  tiempo de respuesta pretendido—, porque entran como filas de la tabla de la especificación en
  cuanto la tabla nace acá.

## 2. Prompts

**Para abrir un bloque:**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- El pedido del cliente para este bloque, escrito en prosa, tal como lo diría él, con sus
  ambigüedades. Va en `docs/INITIAL_SURVEY.md` bajo un título con el nombre del bloque, o en un
  archivo propio (por ejemplo `docs/blocks/BLOCK_01_REQUEST.md`); el prompt dice "the client's
  request for this block" sin ruta, así que decile en el chat dónde está. Si en la ingesta
  escribiste casos de uso o historias de usuario, van ahí: son la unidad natural del bloque. Si el
  dueño te dio una prioridad, también. No lo "mejores" vos: las ambigüedades son lo que el agente
  tiene que preguntar.
- `docs/SEMANTIC_TREE.md` (peldaño 2), al día: cada pendiente va a colgar de un nodo de ahí.
- `PROJECT.md` y `docs/STATUS.md` (peldaño 2), al día.
- Si hubo auditorías (peldaño 13) o pruebas humanas (la vista humana al cierre del bloque
  anterior): sus hallazgos, en `docs/AUDIT_[fecha].md` o anotados en el estado vivo, porque son
  pendientes candidatos para este bloque.
- Si el peldaño 3 ya corrió: `docs/SIZING.md` y `docs/ARCHITECTURE.md` a mano, porque lo que
  declaran se convierte en filas de la tabla de la especificación y no se vuelve a preguntar.
- Estado mínimo aceptable: el pedido del bloque está escrito con las palabras del cliente, y el
  árbol tiene los nodos de ese bloque, o el pedido deja ver cuáles faltan.

> We are going to turn everything that must be done in this block into numbered pending items,
> each one carrying its full specification. Read `PROJECT.md`, `docs/SEMANTIC_TREE.md`, the
> client's request for this block, and whatever is in `docs/STATUS.md`. If the request is
> ambiguous on any point such that you cannot write a verifiable pending item for it, ask me; do
> not resolve it by assuming. Then create or extend `docs/PENDING.md` with one item per thing to
> do, each with: number (PND-001 onwards); one-line title; the node of the semantic tree it hangs
> from; the user story or use case that originates it, in the client's words; the detailed
> description; the business rules that apply, each with its decision and date, or marked as
> "rule missing, asked"; the data in and out; the screens affected; the edge cases and
> exceptions; the acceptance criteria in the form "given, when, then"; how it will be verified
> as done; and status. If a node the item needs does not exist in the tree, propose it and mark
> it. Order the items by the priority I gave you; if I gave none, propose an order and tell me
> why.
>
> This block also carries the hooks of Annex H. Every pending item that
> touches a screen declares, in `docs/PENDING.md`: the group of convergence
> it belongs to (Annex H, B1), the profiles that have it, and one acceptance
> criterion per affected profile, written as "given profile X, this person
> can do Y and cannot do Z". It also adds or updates its row in
> `docs/PROFILE_MATRIX.md`: the functionality, its group, its profiles and
> its entry route. The column that says which test covers it stays empty here
> and is filled at step 8, when the test exists. A pending item that touches a
> screen without that row is not planned: the row is written here, not invented
> later in the code. The
> catalogue lives in `docs/ANEXO_HEURISTICAS.md`: cite it, do not restate
> it.
>
> And `docs/PROFILE_MATRIX.md` carries more than the functionalities. Every
> affirmation of what the system has to MEET gets its row there, with its
> category -- `functional` or `non_functional`: the volumetry it holds, the
> pretended response time, the design conditions of the general case, of the
> particular cases and of the edge cases, and the pieces to be built. The ones
> I declared at step 3 come in here, because the table did not exist before.
> Every row says which test covers it, how that test was seen failing, and
> which step fills each cell: the affirmation and its category here, the red at
> step 8, the mutant at step 9, the measured number at step 19. A cell empty at
> the step that fills it does not close the pending item; empty before that
> step, it is fine. Write `docs/SPEC.md` FROM that table and never beside it,
> updated in the same pending item that moves the table, and do not write how
> many affirmations there are: derive it from the rows. And before the block
> closes, tell me, affirmation by affirmation, which ones reached the table and
> which stayed in prose (Annex H, CQ-28, CQ-29).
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
> Vamos a convertir todo lo que hay que hacer en este bloque en pendientes numerados, cada uno
> con su especificación completa. Leé `PROJECT.md`, `docs/SEMANTIC_TREE.md`, el pedido del
> cliente para este bloque, y lo que haya en `docs/STATUS.md`. Si el pedido es ambiguo en algún
> punto de modo que no puedas escribir un pendiente verificable, preguntame; no lo resuelvas
> suponiendo. Después creá o extendé `docs/PENDING.md` con un ítem por cosa a hacer, cada uno
> con: número (PND-001 en adelante); título de una línea; el nodo del árbol semántico del que
> cuelga; la historia de usuario o caso de uso que lo origina, con las palabras del cliente; la
> descripción detallada; las reglas de negocio que aplican, cada una con su decisión y fecha, o
> marcada como "regla faltante, preguntada"; los datos que entran y salen; las pantallas
> afectadas; los casos borde y las excepciones; los criterios de aceptación en la forma "dado,
> cuando, entonces"; cómo se va a verificar que está hecho; y el estado. Si un nodo que el ítem
> necesita no existe en el árbol, proponelo y marcalo. Ordenalos por la prioridad que te di; si
> no te di ninguna, proponé un orden y decime por qué.
>
> Este bloque también carga los ganchos del Anexo H. Todo pendiente que toca
> una pantalla declara, en `docs/PENDING.md`: el grupo de convergencia al
> que pertenece (Anexo H, B1), los perfiles que la tienen y un criterio de
> aceptación por perfil afectado, escrito como «dado el perfil X, esta
> persona puede hacer Y y no puede hacer Z». Además agrega o actualiza su
> fila en `docs/PROFILE_MATRIX.md`: la funcionalidad, su grupo, sus perfiles
> y su ruta de entrada. La columna que dice qué prueba la cubre queda vacía
> acá y se llena en el peldaño 8, cuando el test existe. Un pendiente que toca
> una pantalla sin esa fila no
> está planificado: la fila se escribe acá y no se inventa después en el
> código. El catálogo vive en `docs/ANEXO_HEURISTICAS.md`: citalo, no lo
> repitas.
>
> Y `docs/PROFILE_MATRIX.md` lleva más que las funcionalidades. Toda afirmación sobre lo que el
> sistema tiene que CUMPLIR consigue su fila ahí, con su categoría —`functional` o
> `non_functional`—: la volumetría que soporta, el tiempo de respuesta pretendido, las condiciones
> de diseño del caso general, las de los casos particulares y las de los casos borde, y las piezas
> que hay que construir. Las que declaré en el peldaño 3 entran acá, porque antes la tabla no
> existía. Cada fila dice qué prueba la cubre, cómo se vio fallar esa prueba y qué peldaño
> completa cada celda: la afirmación y su categoría acá, el rojo en el 8, el mutante en el 9, el
> número medido en el 19. Una celda vacía en el peldaño que la llena no cierra el pendiente; vacía
> antes de ese peldaño, está bien. Escribí `docs/SPEC.md` DESDE esa tabla y nunca al lado de ella,
> actualizado en el mismo pendiente que mueve la tabla, y no escribas cuántas afirmaciones hay:
> derivalo de las filas. Y antes de que el bloque cierre, decime, afirmación por afirmación,
> cuáles llegaron a la tabla y cuáles quedaron en prosa (Anexo H, CQ-28, CQ-29).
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

Qué le estoy pidiendo: que convierta el pedido en ítems verificables y que **pregunte cuando el
pedido no da para escribir uno verificable** (la ambigüedad se resuelve preguntando, no
eligiendo); la especificación completa de cada pendiente, campo por campo, que es la ingeniería de
requerimientos clásica descompuesta en unidades chicas; el nodo del árbol del que cuelga, que es
lo que te permite detectar un pendiente fuera de alcance; las reglas de negocio con su decisión o
marcadas como faltantes, que es el enganche con el peldaño 6; los criterios de aceptación en la
forma clásica, que son el guion del test de punta a punta del peldaño 8; y un orden propuesto con
su razón, para que vos lo confirmes o lo cambies.

**Rutina de cada sesión (va en el contrato de convivencia):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- `docs/PENDING.md` con el bloque especificado y leído por vos, pendiente por pendiente, como si
  fueras el cliente, con tus correcciones ya hechas (es la tarea más importante del peldaño, y la
  que más tentación da de saltear).
- `docs/WORKING_AGREEMENT.md` (peldaño 1), donde esta rutina se agrega.
- Estado mínimo aceptable: ningún pendiente tiene una especificación de una línea. Si la tiene, no
  empieces a construir: hacela completar primero.

> Before touching any code, open `docs/PENDING.md`, tell me which item you are taking and why,
> and re-read its specification. Every commit cites its pending item. A pending item is closed
> with written evidence (the test counts red and green, the screenshot, the measured number),
> never with "done". When you close it, keep it in the register with its full specification and
> add: the evidence, the commit, the date, and any decision that was taken along the way; that
> record is the documentation of what was built. If along the way you see something that is not
> on the list, add it as a new pending item with its specification; do not do it.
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
> Antes de tocar código, abrí `docs/PENDING.md`, decime qué pendiente tomás y por qué, y releé su
> especificación. Cada commit cita su pendiente. Un pendiente se cierra con evidencia escrita (los
> números del test en rojo y en verde, la captura, el número medido), nunca con "listo". Cuando lo
> cierres, dejalo en el registro con su especificación completa y agregá: la evidencia, el commit,
> la fecha, y cualquier decisión que se haya tomado en el camino; ese registro es la documentación
> de lo que se construyó. Si en el camino ves algo que no está en la lista, agregalo como pendiente
> nuevo con su especificación; no lo hagas.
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

Qué le estoy pidiendo: la disciplina de cada sesión: anunciar qué se toma y releer la
especificación (el agente arranca sin memoria, y la especificación es su memoria del pendiente),
citar el pendiente en cada commit, cerrar con evidencia, **documentar el pendiente hecho** en el
mismo registro, y **anotar en vez de hacer** lo que aparezca fuera de la lista. Esa última cláusula
es la que protege el alcance exacto cuando el modelo "ve algo más".

## 3. Resultado esperado

`docs/PENDING.md` (o la herramienta que use tu proyecto) con, por pendiente:

- Número, título, estado (abierto / en curso / cerrado), fecha de apertura y de cierre.
- El nodo del árbol semántico.
- La historia o caso de uso de origen, con las palabras del cliente.
- La especificación detallada: descripción, reglas de negocio con decisión y fecha, datos,
  pantallas, casos borde, criterios de aceptación, cómo se verifica.
- Al cerrarse: la evidencia, el commit, la fecha, las decisiones tomadas en el camino.
- `docs/PROFILE_MATRIX.md`: una fila por afirmación de cumplimiento, con su categoría, la prueba
  que la cubre, cómo se la vio fallar y qué peldaño completa cada celda.
- `docs/SPEC.md`: el documento de la especificación, escrito desde esa tabla y actualizado en el
  mismo pendiente que la mueve.

Y la rutina en el contrato de convivencia.

## 4. Verificación de completitud

- Leé la especificación de un pendiente al azar como si fueras el cliente: ¿describe lo que
  pediste, con tus palabras de origen? ¿Los criterios de aceptación son los que vos usarías para
  decir "está bien"? ¿Hay un caso borde que vos conocés y no está?
- ¿Cada pendiente cuelga de un nodo del árbol? ¿Hay alguno colgado de un nodo que no reconocés?
- ¿Cada pendiente dice cómo se verifica? Un pendiente sin verificación no se puede cerrar.
- ¿Hay reglas de negocio marcadas como "faltante, preguntada" que no te preguntaron?
- ¿Hay pendientes "cerrados" sin evidencia ni commit? Si los hay, reabrilos. ¿Los cerrados
  conservan su especificación y su documentación de cierre?
- Tomá tres commits al azar: ¿citan su pendiente?
- ¿Apareció en el código algo que no tiene pendiente? Ahí el agente se salió del alcance.
- Tomá una afirmación que no sea una funcionalidad —el tiempo de respuesta, la volumetría—:
  ¿tiene su fila, con su categoría? Si vive en la prosa de un pendiente y no en la tabla, no se
  puede contar ni contrastar.
- ¿`docs/SPEC.md` dice lo mismo que la tabla? Una afirmación que está en uno y no en el otro es un
  hallazgo, y la cuenta de cuántas hay no se escribe: se deriva de las filas.

## 5. Señales de alarma

- Un pendiente lleva más de tres sesiones "en curso". O es tres pendientes, o está trabado por
  una decisión que nadie tomó (peldaño 6).
- Hay más pendientes cerrados en un día que commits ese día. Se están cerrando sin evidencia.
- Las especificaciones son de una línea. El agente las escribió para cumplir, no para construir
  sobre ellas; va a inventar lo que falta en el momento de construir.
- La lista tiene más de cincuenta pendientes abiertos. No es un plan, es un inventario de
  ansiedades: hay que priorizar y archivar.
- Alguien pregunta por qué el sistema hace algo y la respuesta no está en ningún pendiente
  cerrado. La documentación del hecho no se está escribiendo.
