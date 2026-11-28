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

Qué le estoy pidiendo: el registro completo, con fuentes y cuentas; la elegida y la razón; y las
decisiones asimétricas escritas, porque si quedan implícitas no se respetan.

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

## 4. Verificación de completitud

- ¿Hay algún dato primario con fuente "supuesto" o sin fuente? Si lo hay, el peldaño no está
  subido: el agente tenía que pedirlo.
- ¿Cada dato derivado muestra de qué primarios sale y con qué cuenta? ¿Podés rehacer una cuenta a
  mano y te da?
- ¿Hay tres opciones y una elegida con razón escrita?
- ¿Dice qué pasa si la volumetría se multiplica por diez?
- ¿Las decisiones asimétricas están escritas, o quedaron implícitas?
- ¿El agente preguntó? Si presentó números sin haber hecho una sola pregunta, desconfiá.

## 5. Señales de alarma

- Los tres escenarios de opciones llevan a la misma conclusión. El agente ya había elegido y armó
  las otras dos para cumplir.
- Un número derivado tiene más precisión que los primarios de los que sale ("1.234.567 filas" a
  partir de "unas 5.000 familias"). La precisión es falsa.
- El escenario "por diez" dice "no pasa nada". Siempre pasa algo; si no lo encontró, no lo buscó.
