# Peldaño 1 — El contrato de convivencia (contrato del peldaño)

**Tramo:** arranque.
**Cuándo:** una sola vez, inmediatamente después de la elegibilidad; se
revisa cuando un golpe lo exige.
**Forma:** un solo tiro, con una vuelta de ajuste tuya.
**Tamaño:** obligatorio en todo proyecto. Es el peldaño más barato de todos y el que más
frustración evita.

## Para qué sirve

Poné por escrito, antes de la primera línea de código, cómo van a trabajar vos y el agente. Parece
una formalidad y no lo es: es lo que evita que el agente "ayude" expandiendo el alcance, deje
deuda para después, o reporte como hecho lo que cree que hizo. En mi herramienta este archivo se
llama `SQ.md` (estándares de calidad); el nombre no importa, el contenido sí.

Pensalo así: el agente es un colaborador nuevo que llega cada mañana sin memoria de ayer. El
contrato es lo que le decís el primer día, y lo que va a releer cada día. Si no lo escribís, se lo
vas a tener que decir cada vez, y lo vas a decir distinto cada vez. Yo lo escribí por primera vez
cuando llevaba dos semanas repitiendo lo mismo en cada sesión [Ref. 1](../REFERENCIAS.md#ref-1), y
nada de lo que puse era nuevo en ingeniería de sistemas; lo nuevo era tener que escribirlo para
alguien sin memoria.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- Ninguno del proyecto: es el primer archivo.
- Tuyo: tus preferencias de trabajo (idioma, cómo querés que te pregunten, qué considerás una
  pérdida de tu tiempo, qué nivel de autonomía le das al agente).

## 2. Prompts

**Inicial:**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- Nada del proyecto: es el primer archivo que se escribe. Si ya hiciste el peldaño 0,
  `docs/ELIGIBILITY.md` existe y está bien que el agente lo vea, pero no hace falta.
- Tus preferencias de trabajo, pensadas antes de empezar y anotadas en una lista corta que tenés a
  mano (en un papel, o en `docs/MY_PREFERENCES.md` si querés que quede en el repositorio): en qué
  idioma querés la conversación; cuánto querés que te pregunte (poco y con recomendación, o
  mucho); qué considerás una pérdida de tu tiempo; qué nivel de autonomía le das (¿puede hacer
  commits solo?, ¿puede desplegar a prueba solo?, ¿a producción nunca?); qué no tolerás. El agente
  te va a preguntar sobre esto; la lista es para que contestes en una línea y no improvises.
- La carpeta del proyecto creada y el agente abierto ahí.
- Estado mínimo aceptable: sabés contestar cada una de esas cinco preguntas. El contrato que salga
  va a ser tan bueno como tus respuestas.

> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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
> Antes de escribir código, vamos a fijar el contrato de convivencia entre vos y yo. Escribí
> `docs/WORKING_AGREEMENT.md` con al menos estas reglas, cada una con una línea que explique qué
> evita: (1) Mi tiempo es sagrado: no me preguntes lo que podés resolver solo, y cuando preguntes,
> preguntá en prosa, con tu recomendación. (2) Cero deuda técnica: lo que se rompe se arregla de
> raíz, con su test de regresión, en la misma sesión. (3) Alcance exacto: ni más ni menos de lo
> pedido; si ves otra cosa, anotala como pendiente, no la hagas. (4) La documentación se actualiza
> en el mismo commit que el cambio. (5) Nunca reportes como hecho algo que no verificaste, y separá
> lo que verificaste de lo que creés en tres casilleros y no en dos: verificado por una máquina;
> verificado sin guarda, que es una medición humana que cualquiera puede repetir y que ninguna
> compuerta cuida; y creído. Lo que caiga en el casillero del medio nombra la compuerta que lo
> volvería verde y dice quién lo midió y cuándo; sin esas dos cosas es una creencia con mejor
> nombre. (6) Hablá mi idioma. (7) Todo número que me entregás
> y del que depende una decisión viene con su recibo: qué contó, cuántos esperaba contar, de qué
> dependió y qué informa cuando no pudiste mirar; si se lee igual cuando no pudiste mirar, no es
> un número. (8) Un comando que presentás como de sólo lectura corre sin permiso de escribir, y
> una comprobación que ejerce una operación destructiva corre donde su sentencia no puede
> aterrizar: que no cambió nada se mide, no se promete. (9) Después de escribir un archivo, volvé
> a leerlo del disco y reportá lo que leíste y no lo que escribiste: que exista, que tenga el
> tamaño que esperabas, que empiece y termine donde debe, y que no tenga bytes que nadie puso. Es
> el mecanismo de la regla (5) y no una regla al lado: la capa que escribe no es el disco, y su
> respuesta no es una lectura. (10) El nombre de un archivo que el método o una compuerta te piden
> es protocolo y no se traduce: viaja en el idioma que declara el dato, y lo que se traduce es lo que
> está adentro. Si te pido la documentación en mi idioma, eso es sobre el contenido: un archivo
> renombrado a mi idioma deja el peldaño en rojo con el trabajo hecho y sin que nadie pueda ver por
> qué. Agregá las reglas que creas que este
> proyecto necesita, marcadas como propuestas, y traé cada una con el fallo medido que la hizo
> necesaria: una regla sin su fallo no entra. No hay presupuesto de reglas —lo que necesita
> motivo escrito es una regla sin nada detrás, no la novena— y el total en vigencia lo cuenta
> una compuerta y nunca una línea escrita a mano. Si necesitás saber algo sobre cómo trabajo para
> escribir esto, preguntame.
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

Qué le estoy pidiendo: las diez reglas mínimas, cada una con el fallo que evita (eso es lo que las
vuelve reglas y no consejos); que proponga reglas propias del proyecto pero las marque como
propuestas, para que vos las aceptes o rechaces; y que pregunte lo que necesite saber sobre vos.
Un contrato redactado sin una sola pregunta es sospechoso: el agente no conoce a la persona con
la que va a trabajar.

**De cierre:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- El borrador de `docs/WORKING_AGREEMENT.md` que el agente escribió, leído entero por vos. Para
  cada regla que él propuso, tu veredicto: la aceptás o la rechazás, y si la rechazás, una razón
  de una línea. Eso va en los huecos [X, Y] y [Z] del prompt, y los llenás vos.
- Las respuestas a lo que te preguntó sobre cómo trabajás, ya dadas en el chat.
- Estado mínimo aceptable: no queda ninguna regla propuesta sin veredicto. Una regla que no
  aceptaste ni rechazaste queda en el contrato como si la hubieras aceptado.

> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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
> Acepto las reglas 1 a 10 y tus propuestas [X, Y]; rechazo [Z] porque [razón]. Cada propuesta
> que queda viene con el fallo medido que la hizo necesaria, en su línea: una regla sin su fallo
> no queda, sea la que sea la cuenta, y el total en vigencia lo cuenta una compuerta y no una
> línea escrita a mano. Cerrá el contrato
> con la fecha de hoy y un número de versión. Después agregá al archivo de proyecto la
> instrucción de leer este contrato al empezar cada sesión.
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

Qué le estoy pidiendo: que cierre el contrato con fecha y versión, y que lo enganche al archivo de
proyecto para que se lea en cada sesión. Sin ese enganche el contrato existe pero no actúa.

## 3. Resultado esperado

Un archivo `docs/WORKING_AGREEMENT.md` (o `SQ.md`, o `CONTRATO.md`) con:

- Fecha y versión.
- Cada regla numerada, en una o dos frases, con el fallo que evita.
- Las reglas propias del proyecto, marcadas como tales.
- Una línea al pie que diga que el agente propone cambios pero no edita el contrato solo.

Y una línea en el archivo de proyecto (`PROJECT.md` o `CLAUDE.md`) que ordene leerlo al empezar
cada sesión.

## 4. Verificación de completitud

- ¿Están las diez reglas mínimas, cada una con el fallo que evita? Las reglas (7) y (8) son la
  versión de conducta de las dos reglas del recibo del Anexo H (CQ-19 y CQ-20) y no una copia de su
  enunciado: el anexo exige el recibo a los instrumentos del sistema, y el contrato se lo exige a
  los números que el agente te entrega en la conversación y de los que depende una decisión. Y la
  (9) no es una regla más: es el **mecanismo** de la (5), porque entre «lo escribí» y «está
  escrito» hay un disco que nadie leyó. Y la (10) es la única que no habla de conducta sino de
  **direcciones**: el nombre del archivo es la dirección por la que otra pieza lo busca, así que
  pedir la documentación en tu idioma es pedir el contenido y nunca el nombre.
- ¿La (5) tiene sus tres casilleros, y lo que está en el del medio nombra la compuerta que lo
  volvería verde y dice quién lo midió y cuándo? Sin esas dos cosas, «verificado sin guarda» es
  una creencia con mejor nombre y el casillero se vuelve una puerta de escape. Si una afirmación
  concreta está en el casillero correcto lo juzgás vos: eso no lo puede ver ninguna
  comprobación.
- ¿La cuenta de las reglas en vigencia la dice una compuerta, o una línea escrita a mano?
  Preguntá por el contador y no por el número: el único contrato real que el método midió decía
  una cifra y tenía otra, hasta que una compuerta las contó.
- ¿Hay alguna regla escrita como aspiración ("tratar de…", "en lo posible…")? Si la hay, no
  sirve: las reglas se cumplen o no.
- ¿El archivo de proyecto ordena leerlo en cada sesión?
- ¿El agente te hizo al menos una pregunta sobre cómo trabajás? Si redactó todo sin preguntar
  nada, es sospechoso: no te conoce.

## 5. Señales de alarma

- El contrato tiene una regla sin el fallo medido que la hizo necesaria. **Ésa** es la señal, y
  no la cantidad: lo que vuelve irrespetable a un contrato no es cuántas reglas tiene sino tener
  alguna que nadie puede justificar. Una cifra puesta como techo dejaría en infracción al
  proyecto que aplicó el método con más cuidado, por haber hecho lo que el método le pidió, y el
  camino de un sistema heredado nacería en rojo el día uno. El total lo cuenta una compuerta.
- Una regla dice "el agente puede modificar este contrato cuando lo considere necesario". No.
- Dos semanas después, el agente hace algo que el contrato prohíbe y nadie lo nota. El contrato no
  se está leyendo: revisá el enganche en el archivo de proyecto.
