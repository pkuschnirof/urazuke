# Peldaño 7 — Medir antes de construir, con un instrumento que también se verifica (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** cada vez que un pendiente depende de un número o de una hipótesis de causa, ANTES de
construir. En el arranque, el dimensionamiento es el primer caso. En un proyecto chico, "medir"
es contar con un comando y anotar el número con la fecha.
**Forma:** un solo tiro por medición; a veces una conversación cuando la hipótesis es tuya.
**Tamaño:** proporcional. El trinquete y el presupuesto de consultas son para sistemas con
volumen. Lo que no cambia con el tamaño: ningún número que decide algo sale de una impresión.

## Para qué sirve

Hacé que todo número que alimenta una decisión salga de un programa con test, y no de una búsqueda
de texto, de una impresión, ni de "me parece que son como cien". Y hacé que el instrumento mismo
se audite, porque los medidores mienten: uno de los míos no veía 84 llamadas con el contador en
cero, y otro decía 27 cuando eran 44 [Ref. 35](../REFERENCIAS.md#ref-35),
[Ref. 36](../REFERENCIAS.md#ref-36). Las cinco reglas que escribí después de eso son: medidor con
guarda; si el instrumento no existe se construye; se audita en dos direcciones; lo aproximado se
marca; y el que ejecuta verifica los números del que planificó.

Este peldaño es el que más tardé en formalizar, y por una razón que vale la pena contar: daba por
sentado que un modelo aplicaría solo algo tan básico de la ingeniería como "medí antes de tocar".
No lo aplica. El modelo es muy bueno produciendo afirmaciones con número ("hay unos 120 bucles de
ese tipo") y esas afirmaciones suenan exactamente igual cuando están medidas y cuando están
estimadas. No tenés forma de distinguirlas por el tono. La única forma es exigir el instrumento:
"¿con qué lo mediste? mostrame el comando". Si no hay comando, es una impresión, por más decimales
que tenga. Las reglas las impuse yo en sesión, corrigiendo al agente, antes de que fueran doctrina
[Ref. 45](../REFERENCIAS.md#ref-45).

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- La hipótesis, tuya o del agente: "creo que el problema es X", "deben ser como cien".
- Acceso a lo que se quiere medir: el código, la base en solo lectura, el log.
- Los medidores que ya existen en el repositorio, si los hay.

## 2. Prompts

**Inicial:**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- La hipótesis, escrita en una frase, tuya o tomada del agente: "creo que la agenda hace una
  consulta a la base por cada turno", "deben ser como cien bucles". Va en el hueco [X] del prompt,
  y la cantidad a medir en el otro hueco.
- Acceso a lo que se va a medir: el código (ya lo tiene); la base en solo lectura, si la medida es
  sobre datos reales, con la cadena de conexión fuera del repositorio y el nombre de la variable
  dicho en el chat; el log, con su ruta.
- Los medidores que ya existen en el repositorio, si los hay, nombrados, para que el agente los
  reutilice en vez de hacer otro.
- Un caso conocido para el test del medidor: una situación en la que vos sabés la respuesta de
  antemano ("con cero turnos tiene que contar exactamente las dos consultas base"). Si no se te
  ocurre, pedile al agente que lo proponga, pero validalo vos: un medidor verificado contra un
  caso que el propio medidor inventó no está verificado.
- Estado mínimo aceptable: la hipótesis cabe en una frase y hay un caso conocido con el que
  verificar el instrumento.

> Before building anything, we are going to measure. The hypothesis is: [X]. Write a meter (a
> script that lives in the repository) that measures [the quantity], and a test for the meter
> that checks it against a known case where the answer is known in advance. If measuring
> requires access or data you lack, ask me; do not approximate silently. If some part can only
> be approximated, mark it as approximate and tell me the margin. Run the meter, show me the
> number together with the command that produces it, and audit it in both directions: from the
> code to the measurement (is everything that should be counted, counted?) and from the
> measurement to the code (does everything counted actually exist?). Only then propose what to
> build.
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
> Antes de construir nada, vamos a medir. La hipótesis es: [X]. Escribí un medidor (un script que
> vive en el repositorio) que mida [la cantidad], y un test para el medidor que lo verifique
> contra un caso conocido donde la respuesta se sabe de antemano. Si medir requiere acceso o datos
> que no tenés, pedímelos; no aproximes en silencio. Si alguna parte solo se puede aproximar,
> marcala como aproximada y decime el margen. Corré el medidor, mostrame el número junto con el
> comando que lo produce, y auditalo en las dos direcciones: del código a la medición (¿está
> contado todo lo que debería contarse?) y de la medición al código (¿existe de verdad todo lo
> contado?). Recién entonces proponé qué construir.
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

Qué le estoy pidiendo, cláusula por cláusula: el medidor **en el repositorio** (no un comando
suelto que se pierde); el **test del medidor** contra un caso conocido (la guarda); la cláusula de
completitud en su forma para medir (pedir el acceso, no aproximar en silencio); marcar lo
aproximado con su margen; el número **con el comando** que lo produce, para que vos puedas
correrlo; la auditoría en dos direcciones, que es lo que desenmascaró a mis dos medidores que
mentían; y el orden: primero medir, después proponer.

**Cuando hay un presupuesto:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- El número medido, que vos mismo corriste con el comando que el agente te dio, y que te dio lo
  mismo. Si no lo corriste, no fijes un presupuesto sobre él.
- El margen que estás dispuesto a dar, decidido por vos: un poco más que lo medido, no el doble
  "por las dudas".
- Estado mínimo aceptable: corriste el medidor vos.

> Set the budget for [queries / loops / time] on this path at the measured value plus a small
> margin, and protect it with a test that fails if it is exceeded. Tell me the number and the
> margin.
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
> Fijá el presupuesto de [consultas / bucles / tiempo] en este camino en el valor medido más un
> margen chico, y protegelo con un test que falle si se supera. Decime el número y el margen.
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

Qué le estoy pidiendo: que el presupuesto sea lo medido más poco, no un número redondo, y que
tenga un test que falle si se supera. Así una regresión de rendimiento aparece en la batería y no
en producción [Ref. 37](../REFERENCIAS.md#ref-37).

**Cuando el que planificó dio números (regla cinco):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- Un plan del agente con números adentro ("hay 121 bucles", "son 27 consultas"), a la vista en la
  conversación.
- El medidor que mide esa cantidad, ya existente (el prompt inicial de este peldaño). Si no hay
  medidor para ese número, primero el prompt inicial y después este.
- Estado mínimo aceptable: para cada número del plan sabés con qué medidor se verifica.

> Before executing the plan, verify every number the plan asserts with the meter. If any does
> not match, stop and tell me; do not execute on a wrong number.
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
> Antes de ejecutar el plan, verificá con el medidor cada número que el plan afirma. Si alguno no
> coincide, frená y decímelo; no ejecutes sobre un número equivocado.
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

Qué le estoy pidiendo: que el que ejecuta no confíe en los números del que planificó, aunque sea
el mismo modelo en otra sesión. En mi caso, tres de cuatro aseveraciones del plan estaban mal;
donde había instrumento, el número era exacto.

## 3. Resultado esperado

- El medidor en el repositorio (`tools/measure_*.py`, `scripts/meter-*.mjs` o similar), con su
  test.
- El número, con el comando que lo produce y la fecha.
- La auditoría en dos direcciones, escrita en dos o tres líneas.
- Lo aproximado marcado como tal, con su margen.
- Si hay presupuesto: el valor, el margen, y el test que lo protege.
- En el commit: "measured: [number] with [meter]".

## 4. Verificación de completitud

- ¿Podés correr vos el comando del medidor y te da el mismo número? (Lo corrés vos; no hace falta
  entenderlo, solo ejecutarlo.)
- ¿El medidor tiene test? ¿Contra qué caso conocido?
- ¿Hay algún número en el reporte sin medidor atrás? Preguntá de dónde salió.
- ¿Lo aproximado está marcado?
- Si el plan traía números, ¿el agente los verificó antes de ejecutar y te dijo cuáles no daban?

## 5. Señales de alarma

- Un número cambió entre dos reportes sin que el código cambiara. Uno de los dos no se midió.
- El medidor da cero. Casi nunca es cero; casi siempre el medidor no está viendo algo.
- El agente propone construir "mientras mide", para ganar tiempo. El orden es el método: primero
  el número, después el plan.
