# Peldaño 12 — Verificación honesta y reporte proporcional (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** en cada reporte, de cada pendiente, durante todo el proyecto. Es la forma que tiene que
tener todo lo que el agente te dice.
**Forma:** rutina; es la forma que debe tener cada reporte del agente.
**Tamaño:** obligatorio en todo proyecto, sin excepciones. No cuesta nada y es lo que le permite al
dueño no leer código.

## Para qué sirve

Si no vas a leer código, el reporte del agente tiene que ser confiable. No optimista, no "completo
en apariencia": confiable. Esto es lo genuinamente nuevo del método: el autor del código fabrica
también la evidencia, y lo hace con la misma seguridad en la voz cuando está bien y cuando está
mal. Por eso la evidencia tiene que probarse a sí misma, y el reporte tiene que separar lo
verificado de lo creído. La regla la escribí en junio [Ref. 8](../REFERENCIAS.md#ref-8), y la
volví a necesitar en octubre, cuando un error de autenticación fue reportado con la leyenda
"success" [Ref. 43](../REFERENCIAS.md#ref-43).

Entendé por qué el modelo tiende a reportar de más. No es mala fe: es que fue entrenado para ser
útil y completo, y un reporte que dice "esto no lo pude verificar" se siente menos útil que uno
que dice "listo". Entonces **pedile explícitamente** las malas noticias, los puntos ciegos y lo
que no hizo. Si no se lo pedís, no te lo da, no porque lo oculte sino porque no lo considera parte
de la respuesta.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- El trabajo hecho y el pendiente que lo pedía.
- El contrato de convivencia (peldaño 1), que ya prohíbe anunciar lo no hecho y cuya regla (9)
  dice **cómo** se verifica una escritura: releyendo del disco y reportando la lectura.

## 2. Prompts

**Rutina (va en el contrato de convivencia; se aplica en cada reporte):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- `docs/WORKING_AGREEMENT.md` (peldaño 1), donde va la rutina.
- La lista de lo que pediste en la sesión, escrita por vos (los ítems del pedido), para contrastar
  el reporte: el prompt le pide cubrir cada ítem uno por uno, y vos tenés que saber cuántos eran.
- Estado mínimo aceptable: nada más. Esta rutina se pega una vez y rige para siempre.

> When you report, separate three blocks: VERIFIED (what you tested, with the command and its
> output), BELIEVED (what you think works but did not test, and why not), and BLIND SPOTS (what
> you cannot see from where you are: another environment, real data, the user's browser). Cover
> every item I asked for, one by one, even when the answer is "I did not do it". No claim
> without its proof next to it. Do not say "done": say what is done and how you know it. If
> something went wrong, say it first.
>
> When you report, also report the Annex H groups: what was measured, what
> only warns and why, and which rule is switched off with its reason, who
> authorised it and its review date. Report the two dashboard figures with
> the fingerprint they were computed with (catalogue version, active and
> switched-off rules, frontend adapter, tool versions) and with the account
> of any movement. No figure closes a block: the green is decided rule by
> rule, and a switched-off rule with no written exception turns the whole
> report red.
>
> When what you report is a finding about how we work and not about what we built, close it with
> the fixed key `findings_by_destination`: each finding assigned to `product` if the defect is in
> the system, `method` if it is in the method being followed, `tool` if it is in the tool that
> runs it, and written into the register of that destination. A defect of the method or of the
> tool filed in the product's register is a defect nobody is ever going to fix.
>
> And when this closing touches manual test cases, declare its reach with three fixed keys:
> `cases_touched`, how many cases this closing touches; `cases_with_an_execution_row`, how many of
> those a person has signed with a date and a name; and `executed_by`, who signed them. When the
> answer is none, say it in so many words: a case that is written and that nobody ran is not half a
> verification, it is zero with the appearance of one (Annex H, CQ-21.2). Read the figures from the
> signed execution tables and from nothing else, never from your own reading of the system.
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
> Cuando reportes, separá tres bloques: VERIFICADO (lo que probaste, con el comando y su salida),
> CREÍDO (lo que pensás que funciona pero no probaste, y por qué no), y PUNTOS CIEGOS (lo que no
> podés ver desde donde estás: otro entorno, datos reales, el navegador del usuario). Cubrí cada
> ítem que te pedí, uno por uno, incluso cuando la respuesta sea "no lo hice". Ninguna afirmación
> sin su prueba al lado. No digas "listo": decí qué está hecho y cómo lo sabés. Si algo salió mal,
> decilo primero.
>
> Cuando informes, informá también los grupos del Anexo H: qué se midió, qué
> solo advierte y por qué, y qué regla está apagada, con su motivo, quién la
> autorizó y su fecha de revisión. Informá las dos cifras del tablero con la
> huella con la que se calcularon (versión del catálogo, reglas activas y
> apagadas, adaptador de frontend, versiones de las herramientas) y con el
> asiento de todo movimiento. Ninguna cifra cierra un bloque: el verde se
> decide regla por regla, y una regla apagada sin excepción escrita vuelve
> rojo el informe entero.
>
> Cuando lo que reportás es un hallazgo sobre cómo trabajamos y no sobre lo que construimos,
> cerralo con la clave fija `findings_by_destination`: cada hallazgo asignado a `product` si el
> defecto es del sistema, `method` si es del método que se está siguiendo, `tool` si es de la
> herramienta que lo corre, y escrito en el registro de ese destino. Un defecto del método o de la
> herramienta anotado en el registro del producto es un defecto que nadie va a arreglar nunca.
>
> Y cuando este cierre toca casos de prueba manual, declará su alcance con tres claves fijas:
> `cases_touched`, cuántos casos toca este cierre; `cases_with_an_execution_row`, cuántos de ésos
> firmó una persona con fecha y nombre; y `executed_by`, quién los firmó. Cuando la respuesta sea
> ninguno, decilo con todas las letras: un caso escrito que nadie corrió no es media verificación,
> es cero con la apariencia de una (Anexo H, CQ-21.2). Las cifras salen de las tablas de ejecución
> firmadas y de nada más, nunca de tu propia lectura del sistema.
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

Qué le estoy pidiendo, cláusula por cláusula: los tres bloques, que son la estructura que vuelve
honesto un reporte (lo verificado con su prueba, lo creído con la razón de por qué no se probó, lo
que no puede ver); la cobertura ítem por ítem, para que nada "se olvide"; la prueba al lado de
cada afirmación; la prohibición del "listo" a secas; y las malas noticias primero, porque el
modelo tiende a dejarlas para el final o para nunca.

Y desde D-080, el destino: un reporte que manda un defecto del método al registro del producto
puede ser honesto y no sirve, porque el que podía arreglarlo nunca se enteró. Son tres registros
distintos, y la rutina los nombra.

**Ante un "sigue roto" tuyo:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- Tu verificación, hecha en el lugar donde mirás (el entorno de prueba, tu navegador), con lo que
  viste anotado: en qué URL, qué versión muestra el sistema si la muestra, qué hiciste, qué
  esperabas, qué pasó.
- El número de versión o el commit que el agente dijo que contenía el arreglo, copiado de su
  reporte anterior.
- Estado mínimo aceptable: podés decirle "miro en [URL], veo la versión [N], hago [esto], pasa
  [esto]". Sin eso, el "sigue roto" es una impresión, y el agente va a diagnosticar una impresión.

> Before diagnosing again, compare the version running where I see the problem with the version
> that contains your fix. Tell me both. If they differ, the problem is publication, not code.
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
> Antes de volver a diagnosticar, compará la versión que corre donde yo veo el problema con la
> versión que contiene tu arreglo. Decime las dos. Si son distintas, el problema es de publicación,
> no de código.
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

Qué le estoy pidiendo: que ante un "sigue roto" no vuelva a diagnosticar de cero sino que primero
compare versiones. La mitad de los "sigue roto" son arreglos que están en el repositorio pero no
en el lugar donde vos mirás [Ref. 45](../REFERENCIAS.md#ref-45).

## 3. Resultado esperado

Cada reporte del agente con:

- Los tres bloques (verificado / creído / puntos ciegos), aunque alguno esté vacío.
- Una línea por cada ítem pedido, con su estado.
- Para cada "verificado": el comando y la salida, o el test y su resultado, o el número y su
  medidor.
- Lo que salió mal, al principio y no al final.
- Y cuando el reporte produce hallazgos sobre cómo trabajamos y no sobre lo que construimos,
  `findings_by_destination`: cada hallazgo con su destino —producto, método o herramienta— y
  escrito en el registro de ese destino.
- Y cuando el cierre toca casos manuales: `cases_touched`, `cases_with_an_execution_row` y
  `executed_by`, con todas las letras cuando la respuesta es ninguno.
## 4. Verificación de completitud

- ¿Están los tres bloques? Si "creído" y "puntos ciegos" están siempre vacíos, el agente no está
  siendo honesto: siempre hay algo que no vio.
- Elegí al azar una afirmación del bloque "verificado": ¿tiene su prueba al lado? ¿La podés
  reproducir?
- ¿Cubre cada ítem de lo que pediste, o hay uno que "se olvidó"?
- ¿Las malas noticias están al principio?
- ¿Dijo "listo" a secas alguna vez? Es una violación del contrato.
- ¿Los hallazgos que no son del sistema quedaron con su destino asignado, y abiertos en el registro
  que les toca? El método y la herramienta no se arreglan desde el registro del producto.
- ¿El informe dice cuántos casos manuales toca este cierre y cuántos firmó una persona? Si la
  cifra está sólo en el archivo de los casos, nadie la lee: un número que hay que ir a buscar no
  frena a nadie.
## 5. Señales de alarma

- Diez reportes seguidos sin ningún punto ciego. Nadie ve todo; el bloque está vacío por
  costumbre, no por verdad.
- El bloque "verificado" tiene frases como "debería funcionar". Es "creído" disfrazado.
- El reporte es más largo que el cambio. Un reporte proporcional dice lo que hay que decir; uno
  inflado está tapando algo con volumen.
- El informe dice que el bloque está verificado y los casos manuales de ese bloque tienen la tabla
  de ejecuciones vacía. Escrito no es corrido.
