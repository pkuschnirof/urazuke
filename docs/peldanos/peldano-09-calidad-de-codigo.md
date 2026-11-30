# Peldaño 9 — Calidad del código verificada por máquina, con compuerta (contrato del peldaño)

**Tramo:** bucle.
**Cuándo:** se monta una vez, al abrir el primer bloque funcional (apenas termina el arranque), y
desde entonces corre solo en cada commit, como compuerta de la integración continua; cada
pendiente se cierra con la calidad en verde, después del test en rojo (8) y antes del caso de
prueba manual (10). Al cierre de cada bloque y antes de cada despliegue, el reporte de calidad se
lee con el dueño. En un legado, la primera corrida es la línea base y los hallazgos entran al
backlog con su marca de velocidad.
**Forma:** un solo tiro para montar; después, rutina de cada cambio y lectura por bloque.
**Tamaño:** obligatorio en su nivel mínimo en todo proyecto (un linter y un límite de tamaño en
la cadena); completo, con pruebas de mutación incluidas, en cualquier proyecto con usuarios. Las
pruebas de mutación quedan como refuerzo opcional solo cuando no hay usuarios reales (una
herramienta interna, un prototipo que nadie más corre).

## Para qué sirve

El dueño no lee el código, y ese es el punto del método. Pero el código existe, lo va a mantener
alguien (el próximo agente, el próximo desarrollador), y un código que funciona hoy y es ilegible
mañana es deuda que se cobra en el mes tres. Si nadie lo lee, **lo tiene que mirar una máquina**:
herramientas que, en cada commit, miden lo que un revisor humano miraría y lo convierten en un
número con un límite. Yo lo hice en todos mis proyectos, sin nombrarlo como peldaño, y una
auditoría de calidad me devolvió un componente de más de dos mil líneas y un archivo de proyecto
de casi diez mil [Ref. 41](../REFERENCIAS.md#ref-41): ninguno de los dos habría pasado un límite de
tamaño escrito. El trinquete estático, que impide que un número de calidad empeore
[Ref. 35](../REFERENCIAS.md#ref-35), es la forma que le doy a este peldaño.

Lo que se mide por máquina, en orden de importancia: que el código respete un estilo único (el
*linter* y el *formateador*); que ninguna función ni ningún archivo pase de un tamaño; que la
*complejidad* de cada función quede bajo un límite; que no haya código duplicado ni código
muerto; que las dependencias estén declaradas y usadas; que la *cobertura* de los tests no baje
nunca (el trinquete); y, si el lenguaje lo permite, que los tipos cierren. Nada de esto reemplaza
el test en rojo: un código impecable puede estar equivocado. Lo que evita es el código correcto
que nadie puede volver a tocar.

Y la pieza que dejo de tratar como refuerzo opcional en cualquier proyecto con usuarios: las
**pruebas de mutación**. Las dejé como "opcional, recomendado" en una versión anterior de este
documento, y una evaluación externa del método me hizo notar la contradicción: si la Parte F dice
que la mutación es, hasta donde sé, la única medida que distinguió en los estudios de 2026 los
tests que vigilan de los que decoran, no tiene sentido dejarla afuera de "completo" justo en los
proyectos donde un test decorativo más le hace daño a alguien. Una herramienta planta errores a
propósito en el código (cambia un "mayor" por "mayor
o igual", borra una línea, invierte una condición) y corre los tests; cada error que los tests no
atrapan es un *mutante que sobrevive*, y la proporción de atrapados es el puntaje. Es la medida
que complementa al rojo demostrado del peldaño 8: el rojo prueba que un test vigila el cambio de
hoy; la mutación mide cuánto vigila la batería entera. Y es, hasta donde sé, la única que en los
estudios de 2026 distinguió los tests que prueban de los que decoran (Parte F del documento
principal).

**Si sos principiante.** Un *linter* es un programa que lee el código y marca lo que está mal
escrito o es peligroso (una variable que no se usa, una comparación que siempre da lo mismo), como
el corrector ortográfico de un procesador de texto. Un *formateador* lo acomoda con un estilo
único (sangrías, espacios) para que todo el código parezca escrito por la misma mano. La
*complejidad* de una función es cuántos caminos distintos puede tomar (cada "si" la aumenta);
una función con cuarenta caminos no la entiende nadie. *Código duplicado* es el mismo bloque
copiado en dos lugares: el día que se arregla uno, el otro queda mal. La *cobertura* es qué
porcentaje del código es ejecutado por algún test. Y un *trinquete* es un mecanismo que solo
deja mejorar: el número de hoy es el piso de mañana. Las *pruebas de mutación* son un programa
que rompe el código a propósito, de a un cambio chico por vez, y mira si algún test se da cuenta;
si ninguno se da cuenta, ese pedazo de código no está vigilado.

**Y una columna que faltaba, que entra con D-084: el documento de cumplimiento dice quién verificó
cada criterio.** `docs/CODE_QUALITY.md` y `docs/USABILITY.md` informan resultado por resultado desde
el ancla 3, y hasta el 2026-11-02 no decían **quién lo dijo**, así que un criterio que verifica un
programa y un criterio que juzga una persona se leían igual. No es una hipótesis: en el ciclo que
medí, un documento de cumplimiento tuvo que corregirse y **seis** criterios pasaron de «verificado» a
«no verificable», quedando uno solo verificado, porque el verificador de los otros era una persona
que nunca ejecutó los casos. El agente no mintió: el documento no tenía dónde decir de quién era el
criterio.

Lo que entra es la declaración con su denominador, que es la misma pieza que `CQ-19.1` le pide a
cualquier instrumento: `criteria_total` —cuántas reglas del catálogo aplican al proyecto, contando
las que nadie verificó—, `criteria_verified_by_a_program`, `criteria_verified_by_a_person` —firmadas,
con nombre y fecha— y `verification_debt`. Y, criterio por criterio, `verified_by` con el
**instrumento que el catálogo ya declara** para esa regla: no lo elige el agente, sale del dato, que
desde que existe dice que un `manual_case` lo juzga una persona y devuelve «pasó o falló, con un
nombre y una fecha». La regla que esto deja: un criterio cuyo instrumento es `manual_case` y no tiene
firma se escribe `not_verifiable` y nunca como cumplido. Un criterio que tiene que juzgar una persona
y que nadie juzgó no es un criterio en regla: es un criterio esperando a su persona, y tiene que
leerse así.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- La integración continua corriendo en cada push (peldaño 4).
- El primer bloque funcional abierto, con al menos un pendiente construido: sin código no hay
  calidad que medir.
- Tu decisión sobre los límites, o la disposición a aceptar los que el agente proponga, con razón.
- La auditoría anterior (13, o N3 en un legado), si hubo.

## 2. Prompts

**Inicial (montar la compuerta):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- La integración continua corriendo en cada push (peldaño 4), y cuánta cuota te queda: las
  verificaciones de calidad agregan minutos.
- Al menos un pendiente del primer bloque construido y cerrado con el peldaño 8, para que haya
  código real que medir y no el esqueleto vacío.
- Tu decisión sobre dos límites, escrita en una línea: el tamaño máximo de un archivo y de una
  función (para empezar, trescientas líneas y cuarenta), y si la cobertura solo puede subir. Lo
  demás lo propone el agente y lo aprobás.
- En un legado: `docs/AUDIT_[fecha].md` (N3), para que el agente no reporte lo conocido y la
  primera corrida sea la línea base.
- Estado mínimo aceptable: la cadena corre, hay código de un pendiente cerrado, y escribiste los
  dos límites.

> We are going to make the code quality verified by machine, because nobody is going to read the
> code. Set up, in continuous integration, on every push: (1) a linter and a formatter with one
> configuration for the whole repository, failing the build on any violation; (2) limits on the
> size of every file and every function ([file lines] and [function lines]) and on the complexity
> of every function, failing the build when exceeded; (3) detection of duplicated code and of dead
> code (unused functions, variables, imports, dependencies); (4) a test coverage report with a
> ratchet: the measured coverage of today becomes the floor, and the build fails if it drops; (5)
> type checking if the language allows it. Run all of it now on the current code and write
> `docs/CODE_QUALITY.md` with: the tools, the configuration, every limit with its current measured
> value, and the list of what fails today with where it is. Do not fix anything yet: what fails
> today becomes pending items, and I decide which limits apply now and which are raised with a
> date. Make the whole set a gate in `docs/GATES.md`: nothing is merged with quality red.
>
> Extend this gate to the screen frontier, as Annex H section 4 declares: no
> business rule inside a screen, one typed client for every server call, one
> home for shared state, no user-visible string outside the translation
> catalogue, a stable identifier and role on every interactive element,
> styling only through tokens, and automatic basic accessibility checks.
> Every rule carries its stable id, its severity and its named verifier; the
> thresholds and the exceptions are declared by me in the project
> configuration file, and a rule switched off with no written exception is a
> failure of the gate, not a decision. `docs/CODE_QUALITY.md` and
> `docs/USABILITY.md` report result by result, never as a single number. The
> catalogue is `docs/ANEXO_HEURISTICAS.md`: cite it, do not copy it.
>
> And the compliance documents say who verified, which is not the same thing as what was verified.
> `docs/CODE_QUALITY.md` and `docs/USABILITY.md` carry at their head four declarations, each one under
> its fixed key in English even when the file is in my language: `criteria_total`, how many rules of
> the catalogue apply to this project, counting the ones nobody has verified yet;
> `criteria_verified_by_a_program`, how many of those a program verified, with the command next to the
> figure; `criteria_verified_by_a_person`, how many a person signed, with a name and a date; and
> `verification_debt`, `none` when every criterion has its verifier, or `pending_verifier` and then the
> criteria nobody has verified yet, with who owes each verification and since when. Then, criterion by
> criterion, `verified_by` with the instrument the catalogue declares for that rule -- `auto_gate`,
> `matrix_query`, `e2e_per_profile` or `manual_case` -- read from the data and never chosen by you. And
> the rule this exists for: a criterion whose instrument is `manual_case` and carries no signature is
> written `not_verifiable`, never as met. A criterion a person has to judge and nobody judged is not a
> criterion in good standing: it is a criterion waiting for its person, and it has to read that way.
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
> Vamos a hacer que la calidad del código se verifique por máquina, porque nadie va a leer el
> código. Armá, en la integración continua, en cada push: (1) un linter y un formateador con una
> sola configuración para todo el repositorio, que hagan fallar la construcción ante cualquier
> violación; (2) límites al tamaño de cada archivo y de cada función ([líneas por archivo] y
> [líneas por función]) y a la complejidad de cada función, que hagan fallar la construcción al
> superarse; (3) detección de código duplicado y de código muerto (funciones, variables,
> importaciones y dependencias sin uso); (4) un reporte de cobertura de tests con trinquete: la
> cobertura medida hoy pasa a ser el piso, y la construcción falla si baja; (5) verificación de
> tipos si el lenguaje lo permite. Corré todo ahora sobre el código actual y escribí
> `docs/CODE_QUALITY.md` con: las herramientas, la configuración, cada límite con su valor medido
> actual, y la lista de lo que hoy falla con dónde está. No arregles nada todavía: lo que hoy falla
> se convierte en pendientes, y yo decido qué límites aplican ya y cuáles se suben con fecha. Hacé
> del conjunto una compuerta en `docs/GATES.md`: nada se fusiona con la calidad en rojo.
>
> Extendé esta compuerta al frente de pantalla, como declara el Anexo H en
> su sección 4: ninguna regla de negocio dentro de una pantalla, un solo
> cliente tipado para cada llamada al servidor, un solo lugar para el estado
> compartido, ningún texto visible fuera del catálogo de traducciones,
> identificador y rol estables en todo elemento interactivo, estilos solo
> por tokens y controles automáticos básicos de accesibilidad. Cada regla
> lleva su identificador estable, su severidad y su verificador con nombre;
> los umbrales y las excepciones los declaro yo en el archivo de
> configuración del proyecto, y una regla apagada sin excepción escrita es
> un fallo de la compuerta, no una decisión. `docs/CODE_QUALITY.md` y
> `docs/USABILITY.md` informan resultado por resultado, nunca como un solo
> número. El catálogo es `docs/ANEXO_HEURISTICAS.md`: citalo, no lo copies.
>
> Y los documentos de cumplimiento dicen quién verificó, que no es lo mismo que qué se verificó.
> `docs/CODE_QUALITY.md` y `docs/USABILITY.md` llevan en su cabeza cuatro declaraciones, cada una con
> su clave fija en inglés aunque el archivo esté en mi idioma: `criteria_total`, cuántas reglas del
> catálogo aplican a este proyecto, contando las que nadie verificó todavía;
> `criteria_verified_by_a_program`, cuántas de ésas verificó un programa, con el comando al lado de la
> cifra; `criteria_verified_by_a_person`, cuántas firmó una persona, con nombre y fecha; y
> `verification_debt`, `none` cuando cada criterio tiene su verificador, o `pending_verifier` y
> entonces los criterios que nadie verificó todavía, con quién debe cada verificación y desde cuándo.
> Después, criterio por criterio, `verified_by` con el instrumento que el catálogo declara para esa
> regla —`auto_gate`, `matrix_query`, `e2e_per_profile` o `manual_case`—, leído del dato y nunca
> elegido por vos. Y la regla por la que esto existe: un criterio cuyo instrumento es `manual_case` y
> no tiene firma se escribe `not_verifiable`, nunca como cumplido. Un criterio que tiene que juzgar una
> persona y que nadie juzgó no es un criterio en regla: es un criterio esperando a su persona, y tiene
> que leerse así.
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

Qué le estoy pidiendo: las cinco verificaciones que un revisor humano haría, hechas por máquina y
con la construcción en rojo como consecuencia, porque una verificación que no bloquea es un
consejo; los límites con su valor medido, para que el límite salga del número y no de una
opinión; el trinquete de cobertura, que es la pieza que hace que la calidad no se degrade sola;
y **no arreglar nada todavía**, porque en un sistema con código ya escrito la primera corrida
siempre da rojo y la decisión de qué se arregla ahora y qué se tolera con fecha es mía.

**Rutina (va en el contrato de convivencia):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- `docs/CODE_QUALITY.md` leído por vos: ¿entendés cada límite y por qué está?
- Tu decisión sobre la lista de lo que hoy falla: qué se arregla ahora (un pendiente cada uno) y
  qué se tolera con fecha, escrita en el mismo archivo.
- `docs/WORKING_AGREEMENT.md`, donde va la rutina.
- Estado mínimo aceptable: la compuerta está en verde o cada rojo tiene pendiente o fecha.

> Every pending item is closed with the quality gate green: linter, formatter, size and
> complexity limits, no new duplication, no dead code, coverage at or above the ratchet. A quality
> failure is fixed in the same commit, never silenced with an exception, and a limit is never
> raised to pass; if a limit must change, say so with the reason and I decide. At the close of
> every block, show me `docs/CODE_QUALITY.md` with the numbers of the block against the previous
> one.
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
> Todo pendiente se cierra con la compuerta de calidad en verde: linter, formateador, límites de
> tamaño y complejidad, sin duplicación nueva, sin código muerto, cobertura igual o mayor que el
> trinquete. Un fallo de calidad se arregla en el mismo commit, nunca se silencia con una
> excepción, y un límite nunca se sube para pasar; si un límite tiene que cambiar, decilo con la
> razón y decido yo. Al cierre de cada bloque, mostrame `docs/CODE_QUALITY.md` con los números del
> bloque contra el anterior.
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

Qué le estoy pidiendo: que la calidad sea parte del cierre de cada pendiente y no una tarea
aparte; la prohibición de silenciar (un modelo frente a un linter en rojo tiende a agregar la
excepción en vez de arreglar, porque es más rápido) y de subir el límite; y la lectura por bloque,
que es el único momento en que vos mirás los números.

**Obligatorio en cualquier proyecto con usuarios (opcional solo sin usuarios reales): pruebas de
mutación.**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- La compuerta de calidad montada y en verde, con la cobertura medida en `docs/CODE_QUALITY.md`.
- Al menos un bloque funcional cerrado con el peldaño 8, para que haya tests que mutar.
- Tu decisión sobre el alcance, escrita en una línea: todo el código (caro, y solo tiene sentido
  una vez, como línea base) o solo las líneas cambiadas por cada pendiente (lo normal).
- Estado mínimo aceptable: hay cobertura medida y hay un bloque cerrado.

> Add mutation testing to the quality gate, [on the whole codebase | only on the lines changed by
> each pending item]: a tool that plants small deliberate bugs in the code (a flipped condition, a
> deleted line, a changed operator) and runs the tests. Run it now and write in
> `docs/CODE_QUALITY.md`: the tool, the scope, the number of mutants planted, how many the tests
> killed, how many survived and where. Do not fix anything yet: every surviving mutant in code
> that matters becomes a pending item for a test that catches it, and I decide which ones matter.
> From now on, report the mutation score at the close of every block next to the coverage, and
> treat a drop as a quality failure.
>
> And in the row of every affirmation whose test you just mutated, write in
> `docs/PROFILE_MATRIX.md` the mutant that test caught: the row is where the
> coverage of an affirmation can be counted, and a mutant that survived leaves
> that cell empty (Annex H, CQ-28.3).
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
> Agregá pruebas de mutación a la compuerta de calidad, [en todo el código | solo en las líneas
> cambiadas por cada pendiente]: una herramienta que planta errores chicos a propósito en el
> código (una condición invertida, una línea borrada, un operador cambiado) y corre los tests.
> Corrélo ahora y escribí en `docs/CODE_QUALITY.md`: la herramienta, el alcance, la cantidad de
> mutantes plantados, cuántos mataron los tests, cuántos sobrevivieron y dónde. No arregles nada
> todavía: cada mutante que sobrevive en código que importa se convierte en un pendiente para un
> test que lo atrape, y yo decido cuáles importan. De acá en adelante, reportá el puntaje de
> mutación al cierre de cada bloque junto a la cobertura, y tratá una baja como un fallo de
> calidad.
>
> Y en la fila de cada afirmación cuya prueba acabás de mutar, anotá en `docs/PROFILE_MATRIX.md`
> el mutante que esa prueba atrapó: la fila es donde la cobertura de una afirmación se puede
> contar, y un mutante que sobrevivió deja esa celda vacía (Anexo H, CQ-28.3).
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

Qué le estoy pidiendo: la medida que la cobertura no da (la cobertura dice qué código se ejecutó;
la mutación dice qué código está vigilado); el alcance acotado a las líneas cambiadas, que es lo
que hace que el costo se pueda pagar en cada pendiente; **no arreglar nada todavía**, porque
decidir qué mutante importa es mío; y el puntaje al cierre de cada bloque, junto a la cobertura,
con una baja tratada como rojo.

## 3. Resultado esperado

- El linter, el formateador, los límites, la detección de duplicación y código muerto, la
  cobertura con trinquete y los tipos, corriendo en cada push y en rojo cuando corresponde.
- `docs/CODE_QUALITY.md` con herramientas, configuración, límites con valor medido, y la lista de
  lo que falla con su pendiente o su fecha.
- La compuerta en `docs/GATES.md` y la rutina en el contrato.
- En cualquier proyecto con usuarios: el puntaje de mutación en `docs/CODE_QUALITY.md`, por
  bloque, junto a la cobertura, y un pendiente por cada mutante que sobrevive en código que
  importa.

- En la cabeza de `docs/CODE_QUALITY.md` y de `docs/USABILITY.md`: `criteria_total`,
  `criteria_verified_by_a_program`, `criteria_verified_by_a_person` y `verification_debt`; y,
  criterio por criterio, `verified_by` con el instrumento que el catálogo declara para esa regla.

## 4. Verificación de completitud (la hacés vos, sin leer código)

- Pedile el enlace a la última corrida de la cadena: ¿la calidad está en verde?
- Pedile que meta a propósito, en una rama, una función de cien líneas y una variable sin usar:
  ¿la cadena se pone en rojo por las dos cosas?
- ¿La cobertura de hoy es mayor o igual que la del cierre del bloque anterior? Pedí los dos
  números.
- ¿Hay alguna excepción al linter en el código? Pedile la lista; cada una tiene que tener razón
  escrita.
- ¿Subió algún límite desde la primera corrida? ¿Con qué razón y quién lo decidió?
- Si el proyecto tiene usuarios reales: ¿están corriendo las pruebas de mutación? Si no, ¿qué razón
  escrita justifica no tenerlas?
- Si hay pruebas de mutación: ¿cuántos mutantes sobrevivieron en el último bloque, y cada uno
  tiene pendiente o razón escrita?
- ¿Cada instrumento de la cadena viene con su recibo: cuántos elementos esperaba recorrer al lado
  de cuántos recorrió, de qué depende, y qué informa cuando no pudo mirar? Pedí una corrida en la
  que el instrumento no haya podido mirar: si ese resultado se lee igual que el verde, CQ-19 no
  está cumplida, y no importa lo que diga el porcentaje.

- Tomá un criterio que diga «cumplido» y preguntá quién lo dijo: si su instrumento es
  `manual_case`, tiene que haber un nombre y una fecha. Si no están, ese criterio no está cumplido:
  está esperando a su persona, y el documento tiene que decir `not_verifiable`.
- ¿`criteria_total` cuenta también las reglas que nadie miró todavía? Un total igual a la suma de lo
  verificado es el denominador acomodado que prohíbe `CQ-19.1`.

## 5. Señales de alarma

- La calidad pasó en verde a la primera sobre código ya escrito. Casi nunca es verdad: los límites
  están demasiado flojos.
- El agente propone "desactivar esta regla porque es muy estricta". A veces tiene razón; siempre
  tiene que pasar por vos con la razón escrita.
- La cobertura sube porque se agregaron tests que no prueban nada (el verde que esconde un bug,
  peldaño 8). El trinquete mide cantidad; el rojo demostrado mide calidad. Van juntos.
- Un archivo creció hasta el límite y se partió en dos archivos con el mismo contenido. Es la
  duplicación disfrazada de cumplimiento.
- La cobertura es alta y el puntaje de mutación es bajo. Son tests que ejecutan el código sin
  verificar nada: el caso exacto que el rojo demostrado del peldaño 8 intenta evitar.
- El proyecto tiene usuarios reales y nadie corrió las pruebas de mutación ni escribió por qué no.
  "Es opcional" dejó de ser una razón válida para un proyecto con usuarios.
- El documento de cumplimiento tiene todos sus criterios en «cumplido» y ninguna firma. Lo más
  probable no es que el sistema esté impecable: es que se contó como verificado lo que nadie
  verificó. Pedí los nombres y las fechas, criterio por criterio.
