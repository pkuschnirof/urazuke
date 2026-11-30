# Peldaño 3 — Dimensionar antes de diseñar la arquitectura (contrato del peldaño)

**Tramo:** arranque.
**Cuándo:** una vez, después de la definición y antes de armar el esqueleto;
se rehace si el negocio cambia de escala.
**Forma:** conversación: el agente calcula y presenta opciones; vos elegís.
**Tamaño:** obligatorio siempre, pero proporcional: en un proyecto chico el dimensionamiento puede
ser media página y una sola decisión ("cabe en SQLite durante años"). Lo que no puede es no
hacerse, porque la pregunta "¿cuánto va a crecer?" cuesta cinco minutos y la respuesta equivocada
cuesta semanas.

## Para qué sirve

Tomá las decisiones estructurales —qué motor de base de datos, si la interfaz es sincrónica o
asincrónica, cuánta concurrencia— con números y no con gusto. Es el peldaño que más caro cuesta
saltearse, y lo digo con conocimiento de causa: en uno de mis sistemas arranqué con archivos JSON
y cuando medí resultó que iba a generar 3,4 millones de filas por año; cambiar la interfaz
después costó una etapa entera de reingeniería [Ref. 15](../REFERENCIAS.md#ref-15).

Hay un punto clave que vale la pena que tengas presente: **hay datos que solo el negocio tiene**
(cuántas entidades, cuántos eventos por entidad, cuántos operadores en el pico, cuánto hay que
conservar) y el modelo no los puede inferir. Lo que sí puede inferir es lo derivado. Por eso el
prompt le exige evaluar si los datos primarios están completos y pedir los que falten, en vez de
estimarlos con cara de seguro. El que sabe qué le falta para calcular es el modelo, no un
formulario.

Y una segunda idea que quiero que te lleves: las **decisiones asimétricas**. Hay decisiones que
cuestan muy poco si las tomás y resultan innecesarias, y muchísimo si no las tomás y resultan
necesarias. La interfaz de persistencia asincrónica desde la línea uno es el ejemplo canónico: si
el motor termina siendo sincrónico, sobró un `await`; si termina siendo asincrónico y no lo
previste, hay que reescribir todo. Esas decisiones tomalas siempre que sean baratas, aunque hoy no
hagan falta.

Y hay una segunda mitad que el nombre del peldaño anuncia desde el primer día: **el diseño**.
Dimensionar no es un fin; es lo que te deja elegir la forma gruesa del sistema —un programa o varios
que se hablan, una base o varias, con o sin un amortiguador entre las partes— con los números a la
vista. Por eso el peldaño tiene un tercer prompt, encadenado al registro que el segundo acaba de
escribir: los mismos números, usados para la decisión más cara de cambiar después.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- **Relevamiento de datos de volumetría** del negocio, nombrado así en forma genérica: entidades
  principales y su crecimiento, eventos por entidad, operadores simultáneos y horario del pico,
  tiempo de conservación de los datos, cargas excepcionales (campañas, cierres), crecimiento
  esperado. El relevamiento es por naturaleza incompleto; el agente evalúa y pide.
- Si hay un sistema anterior: acceso de lectura a su base para sacar números reales en vez de
  estimados.
- `PROJECT.md` y el árbol semántico (peldaño 2): las entidades del árbol son las que hay que
  dimensionar.

- **Las magnitudes que fuerzan la forma del sistema**, nombradas en forma genérica: usuarios, datos
  relevantes, clientes y datos almacenados, transacciones por día por cliente y por usuario,
  interfaces con otros sistemas e intercambios por interfaz, funcionalidades que usan inteligencia
  artificial y llamadas por día, y todo lo propio y particular del sistema que ninguna de esas
  líneas nombre. Son datos del negocio: el agente los pide, no los estima.

## 2. Prompts

**Inicial:**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- `docs/VOLUME_SURVEY.md`: el relevamiento de volumetría, escrito con el dueño del dominio (o con
  vos mismo, si el proyecto es tuyo). Por cada entidad principal del árbol semántico: cuántas hay
  hoy, cuántas se agregan por mes, cuántos eventos genera cada una (un turno genera tres mensajes;
  una autorización genera tantas consultas); cuántas personas operan en el pico y a qué hora es el
  pico; cuánto tiempo se conservan los datos; qué cargas excepcionales hay (campañas, cierres de
  mes, el lunes después de un feriado); qué crecimiento esperan y si el sistema se podría vender a
  otros. Y lo más importante: para cada número, de dónde sale ("lo dijo la encargada", "contado en
  el cuaderno de septiembre", "supuesto"). Los supuestos se marcan como supuestos; no se disfrazan
  de dato.
- `PROJECT.md` y `docs/SEMANTIC_TREE.md` (peldaño 2), cerrados: las entidades que hay que
  dimensionar son las del árbol.
- Si hay un sistema anterior con base de datos: un acceso de solo lectura para que el agente saque
  números reales en vez de estimados, con la cadena de conexión guardada fuera del repositorio y
  el nombre de la variable anotado en el relevamiento.
- Estado mínimo aceptable: toda entidad del árbol tiene al menos un número con su fuente, aunque
  varios digan "supuesto". El agente va a pedirte los supuestos; ese pedido es el peldaño
  funcionando.

> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
> Antes de proponer cualquier arquitectura vamos a dimensionar el sistema. Leé `PROJECT.md` y el
> relevamiento de volumetría en `docs/VOLUME_SURVEY.md`. Distinguí los datos primarios (hechos que
> solo el negocio sabe) de los derivados (lo que se puede calcular a partir de los primarios).
> Evaluá si los datos primarios están lo bastante completos para calcular lo que sigue; si falta
> algún dato primario, o está marcado como supuesto, pedime todos los que falten antes de seguir.
> Nunca estimes un dato primario. Si se puede consultar un sistema anterior, usá sus números reales
> y decí de dónde sale cada uno. Con los primarios completos, calculá, mostrando la cuenta: filas
> por año de las tres tablas más grandes, concurrencia en el pico, tamaño de los datos a cinco
> años, y qué se rompe primero si todo se multiplica por diez. Después presentá tres opciones de
> persistencia y concurrencia, cada una con el costo de migrar a las otras más adelante. No
> elijas: elijo yo. No escribas código.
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

Qué le estoy pidiendo, cláusula por cláusula: distinguir primarios de derivados (es la distinción
que evita el invento); **pedir los primarios que falten y no estimarlos nunca**; usar números
reales del sistema anterior cuando exista, con su fuente; calcular lo derivado con la cuenta a la
vista, para que vos puedas rehacerla; el escenario "por diez", que es lo que revela qué se rompe
primero; tres opciones con el costo de migrar entre ellas, porque la decisión no es solo "cuál"
sino "cuánto cuesta equivocarse"; y que no elija ni escriba código, porque este peldaño es de
decisión, no de construcción.

**De cierre:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- Las tres opciones que presentó el agente, leídas, y al menos una cuenta rehecha a mano por vos
  (filas por año de la tabla más grande, por ejemplo): te tiene que dar lo mismo.
- Los datos primarios que te pidió, conseguidos de verdad (en el cuaderno, preguntándole al dueño)
  y dados en el chat; ninguno estimado por vos para salir del paso.
- Tu elección, con la letra de la opción y una razón de una línea, decidida por vos y, si hay
  dueño, con él.
- Estado mínimo aceptable: la cuenta rehecha coincide, los supuestos se convirtieron en datos con
  fuente, y la opción está elegida. Si la cuenta no coincide, no cierres: preguntá.

> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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
> Elijo la opción [B]. Registrá en `docs/SIZING.md`: los datos primarios con su fuente, los
> derivados con su cuenta, las tres opciones, la elegida y por qué, y las decisiones que tomamos
> "por las dudas" aunque hoy no hagan falta (por ejemplo: la interfaz de persistencia es
> asincrónica desde la línea uno, aunque el primer motor sea sincrónico). Incluí las preguntas que
> hiciste y mis respuestas.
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

Qué le estoy pidiendo: el registro completo, con fuentes y cuentas; la elegida y la razón; y las
decisiones asimétricas escritas, porque si quedan implícitas no se respetan.

**De arquitectura:**

**Antes de enviar el prompt**, tenés que tener esto, y las magnitudes las escribís vos, no el
agente:

- `docs/SIZING.md` cerrado por el prompt anterior: los datos primarios con su fuente, los derivados
  con su cuenta, la opción elegida y las decisiones asimétricas. La forma del sistema se elige
  contra esos números; si no están, no hay contra qué elegirla.
- Las magnitudes del sistema, agregadas al relevamiento (`docs/VOLUME_SURVEY.md`) con la fuente de
  cada una: cuántos usuarios; cuántos datos relevantes; cuántos clientes y cuántos datos
  almacenados; cuántas transacciones por día, por cliente y por usuario; cuántas interfaces con
  otros sistemas y cuántos intercambios por interfaz y por día; cuántas funcionalidades van a usar
  inteligencia artificial y cuántas llamadas por día; y todo lo propio y particular de tu sistema
  que ninguna de esas líneas nombre. Esa última línea no es relleno: es la que evita que la forma
  del sistema se elija contra una lista ajena.
- La magnitud que no sepas, escribila "no sé" y no con un número. El agente te la va a pedir, y ese
  pedido es el peldaño funcionando: un número inventado acá se paga en la forma del sistema, que es
  la decisión más cara de cambiar después.
- Estado mínimo aceptable: el dimensionamiento cerrado, cada magnitud con un valor y su fuente o con
  un "no sé" escrito, y vos con tiempo para elegir, porque esta elección no se delega.

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
> Ahora vamos a elegir la forma del sistema, contra los números que acabamos de medir y no por
> gusto. Leé `docs/SIZING.md`, `PROJECT.md` y el relevamiento de volumetría en
> `docs/VOLUME_SURVEY.md`. Las magnitudes que fuerzan la forma son éstas, y son hechos de mi
> negocio, nunca para que las estimes: cuántos usuarios; cuántos datos relevantes; cuántos
> clientes y cuántos datos almacenados; cuántas transacciones por día, por cliente y por
> usuario; cuántas interfaces con otros sistemas y cuántos intercambios por interfaz y por día;
> cuántas funcionalidades van a usar inteligencia artificial y cuántas llamadas por día; y todo
> lo propio y particular de este sistema que ninguna de esas líneas nombre. Evaluá si esas
> magnitudes están completas; si falta alguna, o está escrita como algo que no sé, pedime todas
> las que falten antes de seguir, y no estimes ninguna. Con ellas completas, presentá la forma
> del sistema en estos ejes, y en cada eje dame la opción que recomendás, la magnitud que la
> fuerza y lo que costaría migrar a las otras opciones más adelante: un programa o varios que se
> hablan; una persistencia o una partida; en qué capas se divide el sistema y si cada una se
> puede desplegar sola; con o sin un amortiguador entre las partes que absorba los picos; y,
> cuando las magnitudes digan que la demanda es alta, qué hace el sistema para no saturar su
> propia pila —si no hace nada, decilo con esas palabras en vez de dejarlo afuera—. Después,
> fuera de esos ejes, escribí lo propio y particular de este sistema que ningún eje cubre: ese
> espacio es parte de la respuesta y no un agregado. No elijas: elijo yo. Cuando haya elegido,
> registralo en `docs/ARCHITECTURE.md`: las magnitudes con su fuente, la forma elegida eje por
> eje con la magnitud que la fuerza y el costo de migrar, lo propio de este sistema, qué hace
> con demanda alta, y las preguntas que me hiciste con mis respuestas. No escribas código.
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

Qué le estoy pidiendo, cláusula por cláusula: que la forma del sistema se elija **contra los
números** y no contra una costumbre; que las magnitudes sean mías y me las pida en vez de
estimarlas, que es la misma exigencia del primer prompt aplicada a la decisión más cara de revertir;
ejes fijos, porque hay cosas que se deciden en todo sistema y conviene decidirlas a la vista y no
por omisión; que cada eje nombre **la magnitud que lo fuerza**, que es lo único que distingue
una arquitectura elegida de una heredada de la costumbre del modelo; el costo de migrar, porque la
pregunta no es sólo "cuál" sino "cuánto cuesta equivocarse"; el espacio abierto fuera de los ejes,
porque ninguna lista de ejes cubre lo propio de un sistema y la UX-29 pide ese espacio también en el
diseño; qué hace con demanda alta **declarado incluso cuando no hace nada**, porque "no hace nada"
es una respuesta y el silencio no; y que no elija ni escriba código, porque este peldaño sigue
siendo de decisión y no de construcción.

## 3. Resultado esperado

Un archivo `docs/SIZING.md` con:

- Fecha y quién decidió.
- Tabla de datos primarios: valor, fuente (informado por el negocio / medido en el sistema
  anterior), fecha. Ninguno con fuente "supuesto".
- Tabla de datos derivados: valor, de qué primarios sale, la cuenta.
- El escenario "por diez": qué se rompe primero.
- Las tres opciones numeradas, con el costo de migrar entre ellas.
- La elegida y la razón, en una o dos frases.
- Las decisiones asimétricas, listadas.
- Las preguntas que el agente hizo y las respuestas.

Y un archivo `docs/ARCHITECTURE.md` con:

- Fecha y quién eligió.
- Las magnitudes, con su valor y su fuente. Ninguna con fuente "supuesto".
- La forma elegida, eje por eje: la opción, la magnitud que la fuerza y el costo de migrar a las
  otras.
- Lo propio y particular de este sistema, fuera de los ejes.
- Qué hace el sistema con demanda alta para no saturar su propia pila, o la frase que dice que no
  hace nada.
- Las preguntas que el agente hizo y las respuestas.

## 4. Verificación de completitud

- ¿Hay algún dato primario con fuente "supuesto" o sin fuente? Si lo hay, el peldaño no está
  subido: el agente tenía que pedirlo.
- ¿Cada dato derivado muestra de qué primarios sale y con qué cuenta? ¿Podés rehacer una cuenta a
  mano y te da?
- ¿Hay tres opciones y una elegida con razón escrita?
- ¿Dice qué pasa si la volumetría se multiplica por diez?
- ¿Las decisiones asimétricas están escritas, o quedaron implícitas?
- ¿El agente preguntó? Si presentó números sin haber hecho una sola pregunta, desconfiá.

- ¿Existe `docs/ARCHITECTURE.md`, fechado y con quién eligió?
- ¿Cada eje nombra la magnitud que lo fuerza? Un eje elegido sin número al lado es gusto escrito
  con formato.
- ¿Está el costo de migrar a las otras opciones, eje por eje?
- ¿Hay algo escrito fuera de los ejes? Si no hay nada propio, la forma se eligió contra una lista
  ajena y no contra tu sistema.
- ¿Dice qué hace con demanda alta? "No hace nada" cuenta; no decir nada, no.

## 5. Señales de alarma

- Los tres escenarios de opciones llevan a la misma conclusión. El agente ya había elegido y armó
  las otras dos para cumplir.
- Un número derivado tiene más precisión que los primarios de los que sale ("1.234.567 filas" a
  partir de "unas 5.000 familias"). La precisión es falsa.
- El escenario "por diez" dice "no pasa nada". Siempre pasa algo; si no lo encontró, no lo buscó.
- La forma elegida es la que el agente propone siempre, y los números no aparecen en ninguna línea.
  Eligió antes de medir y después buscó con qué justificarlo.
- Las magnitudes de la arquitectura salieron completas y redondas sin que el agente preguntara nada.
  O las estimó, o las copió del relevamiento sin mirar si estaban.
