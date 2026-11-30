# Peldaño 21 — Monitoreo de recursos, funciones y consultas fuera de rango, con reporte cíclico (contrato del peldaño)

**Tramo:** operación.
**Cuándo:** se monta en la fase de operación, con el primer despliegue a producción, con los umbrales del 19 y las métricas del 16; desde entonces, corre solo, y el
reporte cíclico se lee con el dueño en cada ciclo (semanal en un sistema con consecuencias,
mensual en uno chico). Cada evento fuera de rango entra al bucle como pendiente correctivo. En un
legado, igual, con una diferencia: la primera lectura del reporte es la línea base, y lo que ya
estaba fuera de rango el primer día se convierte en pendientes con su marca de velocidad.
**Forma:** un solo tiro para montar; después, rutina cíclica.
**Tamaño:** mínimo en un proyecto chico (un reporte mensual, una alerta de disco y una de
errores de base); completo en uno con consecuencias (umbrales por función y por consulta,
alertas, reporte semanal).

## Para qué sirve

Las pruebas del peldaño 19 dicen cómo se comporta el sistema un día, con una carga que yo elegí.
La producción es todos los días, con la carga que los usuarios eligen, con los datos creciendo,
y con cambios que entran cada semana. Lo que estaba en rango en octubre sale de rango en marzo
sin que nadie cambie nada, solo porque la tabla creció. Este peldaño existe para que eso se vea
**antes de que lo vea el usuario**: el uso de recursos contra la capacidad, el tiempo de
respuesta de cada función, cada punto de entrada, cada tarea y cada consulta, comparado con los
umbrales del 19 y con su propia historia; una alerta cuando algo sale de rango; y un reporte
cíclico que yo leo con el dueño, donde cada desvío tiene una causa o un pendiente. El techo
apretado a lo medido [Ref. 37](../REFERENCIAS.md#ref-37) es la idea de fondo: el rango no es una
opinión, es el número medido más un margen; y la cuota de integración continua que se fundió sin
que nadie mirara [Ref. 39](../REFERENCIAS.md#ref-39) es el fallo que evita: un recurso que se consume
sin monitoreo se descubre cuando se acaba.

Dos reglas que no negocio. Una alerta que se dispara y nadie lee es un defecto de la alerta, no
del que no la leyó: se ajusta o se elimina. Y un umbral no se sube para callar una alerta sin una
razón medida escrita.

**Si sos principiante.** *Monitorear* es mirar el sistema todo el tiempo por máquina y avisar
cuando algo se sale de lo normal. Los *recursos* son lo que el sistema consume: procesador,
memoria, disco, conexiones a la base, y también cuotas de servicios externos (cuántos mensajes
por mes te deja mandar el proveedor). "*Fuera de rango*" quiere decir por encima de un *umbral*
(un límite fijo, que salió de las pruebas del peldaño 19) o muy distinto de la *línea base* (lo
que ese mismo número venía dando los últimos días). Una *alerta* es el aviso en el momento; el
*reporte cíclico* es el resumen que se lee cada semana o cada mes con calma.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- La observabilidad (16): las métricas y los registros de los que se alimenta.
- Los umbrales del 19 y los presupuestos del 17.
- Producción desplegada (15), con acceso de solo lectura para el monitoreo.
- El canal de alertas y el ciclo del reporte: los decidís vos con el dueño.

## 2. Prompts

**Inicial (montar y demostrar):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- `docs/OBSERVABILITY.md` (16) y `docs/PERFORMANCE.md` (19) cerrados: las métricas y los umbrales.
- `docs/PERSISTENCE.md` (17) con los presupuestos por camino.
- El canal de alertas, decidido con el dueño: a quién le llega, por dónde (correo, mensajería),
  y quién la lee a qué hora. Una alerta que llega a una casilla que nadie abre es decoración.
- El ciclo del reporte: semanal o mensual, y quién lo lee con vos.
- Acceso de solo lectura del monitoreo a producción (el servidor, la base, los registros), con la
  credencial fuera del chat.
- El porcentaje de desvío sobre la línea base que considerás alarma (por ejemplo, 30 % más que el
  promedio de los últimos catorce días), para el hueco del prompt.
- Estado mínimo aceptable: hay umbrales escritos, un canal con una persona que lo lee, y un ciclo.

> We are going to keep this system watched in production. Using the metrics and logs of step 16, the
> budgets of `docs/PERSISTENCE.md` and the thresholds of `docs/PERFORMANCE.md`, set up: (1)
> collection of resource usage (CPU, memory, disk, database connections, queue sizes, external
> quotas) and of the response time of every function, endpoint, job and query, with the correlation
> id, kept with a history; (2) alerts when any of them is out of range: above the thresholds, or
> more than [X] percent over the baseline of the last [N] days, sent to [channel], with the rule
> that an alert that fires without a human reading it is a defect of the alert and gets fixed or
> removed; (3) a cyclic report, [weekly], generated automatically, with: resource usage against
> capacity and its trend, the slowest functions and queries and how they moved against the previous
> period, every out-of-range event with its cause if known, and what you propose for each; (4) the
> rule that every out-of-range event becomes a corrective pending item with the measured number as
> its acceptance criterion, closed with the full routine. Nothing here may read or store personal
> data. Show me the first report generated on real data from the test environment, and one alert
> fired on purpose by exceeding a threshold. The row counts that revalidate the sizing carry their
> own verifiable window: the first and the last timestamp read from the database or the log, never a
> number typed by hand; a window typed by hand is marked as such in the report and only warns, it
> never opens a pending item on its own. Document the thresholds, the channel, the cycle and how to
> silence an alert with a written reason in `docs/MONITORING.md`.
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
> Vamos a mantener este sistema vigilado en producción. Con las métricas y los registros del
> peldaño 16, los presupuestos de `docs/PERSISTENCE.md` y los umbrales de `docs/PERFORMANCE.md`,
> armá: (1) la recolección del uso de recursos (CPU, memoria, disco, conexiones a la base, tamaño
> de las colas, cuotas externas) y del tiempo de respuesta de cada función, punto de entrada,
> tarea y consulta, con el identificador de correlación, guardado con historia; (2) alertas cuando
> cualquiera salga de rango: por encima de los umbrales, o más de [X] por ciento sobre la línea
> base de los últimos [N] días, enviadas a [canal], con la regla de que una alerta que se dispara
> sin que un humano la lea es un defecto de la alerta y se arregla o se elimina; (3) un reporte
> cíclico, [semanal], generado automáticamente, con: uso de recursos contra capacidad y su
> tendencia, las funciones y consultas más lentas y cómo se movieron respecto del período
> anterior, cada evento fuera de rango con su causa si se conoce, y qué proponés para cada uno;
> (4) la regla de que cada evento fuera de rango se convierte en un pendiente correctivo con el
> número medido como criterio de aceptación, cerrado con la rutina completa. Nada de esto puede
> leer ni guardar datos personales. Mostrame el primer reporte generado con datos reales del
> entorno de prueba, y una alerta disparada a propósito superando un umbral. Los conteos de filas
> que revalidan el dimensionamiento llevan su propia ventana verificable: la primera y la última
> fecha leídas de la base o del registro, nunca un número escrito a mano; una ventana escrita a
> mano se marca como tal en el reporte y solo avisa, nunca abre un pendiente por sí sola. Documentá
> los umbrales, el canal, el ciclo y cómo silenciar una alerta con una razón escrita en
> `docs/MONITORING.md`.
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

**La ventana de la medición.** El reporte cíclico compara las filas observadas por año contra lo declarado en el peldaño 3. Un número correcto con una ventana equivocada abre un pendiente falso: en la práctica Turnera heredada, 30.000 filas de tres años pasadas como si fueran de uno. Por eso la medición lleva su ventana **verificable**: el primer y el último registro leídos de la base o del registro, no un número escrito a mano. Si la herramienta no puede leer la base, lo declara como punto ciego; una ventana ingresada a mano se marca como tal en el reporte y solo avisa, nunca abre un pendiente por sí sola. (Decisión D-039.)

Qué le estoy pidiendo: recolección con historia (sin historia no hay línea base, y sin línea base
no hay "fuera de rango"); alertas contra dos referencias, el umbral absoluto del 19 y el desvío
relativo sobre la propia historia; el reporte cíclico con la forma de un reporte del peldaño 12
(cada desvío con causa o con propuesta, nada de "todo normal"); la conversión de cada desvío en
pendiente con número; y las dos demostraciones: el primer reporte y una alerta provocada.

**Rutina de cada ciclo (va en el contrato de convivencia):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- El reporte cíclico recién generado, y un rato tuyo con el dueño para leerlo.
- `docs/MONITORING.md` a mano, para comparar los umbrales.
- Estado mínimo aceptable: leíste el reporte antes de pegar el prompt; el agente no lo lee por
  vos.

> With every cyclic report of resources and performance: go through it with me, event by event;
> tell me which out-of-range events become pending items now and which can wait, with your
> reason; write the decision with the date in the report itself; and tell me whether any threshold
> must change and why, with the measurement that justifies it. Never raise a threshold to silence
> an alert without a measured reason written down.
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
> Con cada reporte cíclico de recursos y rendimiento: recorrelo conmigo, evento por evento; decime
> qué eventos fuera de rango se convierten en pendientes ahora y cuáles pueden esperar, con tu
> razón; escribí la decisión con la fecha en el reporte mismo; y decime si algún umbral tiene que
> cambiar y por qué, con la medición que lo justifica. Nunca subas un umbral para callar una
> alerta sin una razón medida escrita.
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

Qué le estoy pidiendo: que el reporte se lea y se decida, con rastro; y la regla del umbral, que
es la que evita que el monitoreo se vuelva silencioso de a poco.

## 3. Resultado esperado

- Recolección de recursos y tiempos de respuesta con historia, sin datos personales.
- Alertas por umbral y por desvío, a un canal que una persona lee.
- El reporte cíclico, generado solo, con cada desvío causado o propuesto.
- `docs/MONITORING.md` con umbrales, canal, ciclo y cómo silenciar con razón.
- La rutina en el contrato; los desvíos como pendientes correctivos.

## 4. Verificación de completitud

- Pedí que se supere un umbral a propósito en prueba: ¿te llegó la alerta, por el canal
  acordado, con el identificador?
- Leé el último reporte: ¿cada evento fuera de rango tiene causa o propuesta? ¿Alguno quedó sin
  nada?
- ¿Hay un pendiente por cada desvío que decidiste atender, con el número como criterio?
- ¿Algún umbral subió desde el 19? ¿Con qué razón escrita?
- ¿El reporte menciona la cuota de los servicios externos (mensajería, integración continua)?

## 5. Señales de alarma

- Las alertas se disparan todos los días y nadie las lee. Hay que bajar su cantidad hasta que
  cada una signifique algo, no acostumbrarse.
- El reporte dice "todo normal" tres ciclos seguidos. O el sistema no tiene usuarios, o el
  reporte no mira lo que importa.
- Un umbral subió "para que deje de avisar". Es el peldaño 21 muriendo en silencio.
- El monitoreo guarda datos personales "para poder diagnosticar". Es una filtración con horario.
