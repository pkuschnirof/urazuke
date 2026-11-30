# Peldaño 4 — El esqueleto con sus compuertas (contrato del peldaño)

**Tramo:** arranque.
**Cuándo:** una vez, al cierre del arranque, después del dimensionamiento y antes de
cualquier funcionalidad. Es acá donde se hace toda la infraestructura inicial y la cadena de
integración y despliegue.
**Forma:** un solo tiro largo, con aprobación visual tuya al final.
**Tamaño:** obligatorio en todo proyecto que vaya a tener usuarios. En un prototipo descartable se
puede saltear; pero si el prototipo sobrevive (siempre sobreviven), este peldaño es lo primero que
hay que pagar.

## Para qué sirve

Hacé que el sistema arranque, se pruebe y se despliegue VACÍO antes de tener funcionalidad.
Descubrir el despliegue al final es carísimo: en uno de mis sistemas llegó un mes después del
arranque y costó cinco pendientes seguidos [Ref. 32](../REFERENCIAS.md#ref-32). Si el esqueleto se
despliega en el arranque, esos golpes se dan con cero funcionalidad en juego.

La idea general detrás: **el camino a producción es parte del producto**, no un trámite del final.
Un sistema que funciona en la máquina del programador y no se puede desplegar no es un sistema; es
una demo. Y la única forma de saber que el camino funciona es recorrerlo cuando todavía no hay
nada que perder. Por eso en este peldaño se monta todo lo que después va a usar el bucle: el
repositorio con su estructura, el entorno de prueba, la integración continua que corre la
batería en cada push, y el despliegue automático al entorno de prueba.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- `docs/SIZING.md` (peldaño 3): la opción elegida define el esqueleto.
- `docs/ARCHITECTURE.md` (peldaño 3): la forma del sistema elegida ahí —cuántos programas, en
  qué capas, la persistencia partida o no, con amortiguador o sin él— es la que el esqueleto
  tiene que respetar, eje por eje.
- Relevamiento de entornos: dónde va a correr (nube, servidor propio), si hay un entorno de prueba
  y uno de producción, quién tiene acceso, cómo se despliega hoy si hay algo.
- Las credenciales del lugar donde se va a desplegar, aunque sea un servicio gratuito.
- El tipo de proyecto: nuevo, corrección o evolución de algo existente.

## 2. Prompts

**Inicial:**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- `docs/ENVIRONMENTS_SURVEY.md`: el relevamiento de entornos, escrito por vos. Dónde va a correr
  el sistema (un servidor que ya tenés, un servicio en la nube, cuál); si va a haber un entorno de
  prueba y uno de producción, y si ya existen; quién tiene acceso a qué; cómo se despliega hoy si
  hay algo (a mano, un script, nada); el tipo de proyecto (nuevo, corrección o evolución de algo
  existente); y la URL o el dominio que va a tener el entorno de prueba, si ya se sabe. El prompt
  lo nombra como "the environments survey", sin ruta: guardalo con este nombre, o decile en el
  chat cómo se llama.
- Las credenciales del lugar donde se va a desplegar, aunque sea un servicio gratuito: creadas,
  probadas por vos una vez (entrar al panel), y guardadas fuera del repositorio (en un archivo de
  entorno de tu máquina o en el gestor de secretos de tu herramienta). Al agente se le dice dónde
  están; no se le pegan en el chat.
- `PROJECT.md` (peldaño 2), `docs/SIZING.md` y `docs/ARCHITECTURE.md` (peldaño 3), cerrados: el
  esqueleto se construye sobre la opción y la forma elegidas ahí, el agente las tiene que leer,
  y si al construir ve que alguna no se puede sostener, te lo tiene que pedir antes de
  desviarse.
- Estado mínimo aceptable: podés entrar vos al servicio donde se va a desplegar, y el relevamiento
  dice cuál es el entorno de prueba. Sin eso, el esqueleto se queda en tu máquina y el peldaño no
  se sube.

> We are going to build the skeleton of the system, with no functionality at all. Read
> `PROJECT.md`, `docs/SIZING.md`, `docs/ARCHITECTURE.md` and the environments survey. Evaluate
> whether you have what is needed for the skeleton to run in the test environment (access, URL,
> deployment method); if anything is missing, ask me before starting. Then build: the folder
> structure; the server and the UI starting up; the test structure with one smoke test that
> passes; continuous integration running that test suite on every push; and the deployment to the
> test environment. Declare the gates of the workflow (what must be green to move from one stage
> to the next) in `docs/GATES.md`. When done, take a screenshot of the empty UI running in the
> test environment and show it to me. Do not add any functionality "while you are at it".
>
> The skeleton and the continuous integration chain have to correspond to the shape
> `docs/ARCHITECTURE.md` declared, axis by axis: one program or several that talk to each other,
> one persistence or several, the layers it is split into and whether each one is deployed on its
> own, and with or without the buffer that absorbs the peaks. You are the one who builds the
> skeleton and the one who builds the chain, so holding to what was decided is the expectation and
> not a favour. If while building you find a better shape, or a prerequisite that record takes for
> granted turns out to be impossible, do not deviate on your own and do not deviate in silence:
> write the deviation in `docs/ARCHITECTURE.md` -- what the record says, what you would build
> instead, why, and whether it is an improvement you found or a prerequisite that cannot be met --
> and ask me to approve it before you build it. A deviation nobody wrote leaves a record that has
> stopped being true, and that record is what the steps after this one read.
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
> Vamos a construir el esqueleto del sistema, sin ninguna funcionalidad. Leé `PROJECT.md`,
> `docs/SIZING.md`, `docs/ARCHITECTURE.md` y el relevamiento de entornos. Evaluá si tenés lo
> necesario para que el esqueleto corra en el entorno de prueba (acceso, URL, forma de
> desplegar); si falta algo,
> pedímelo antes de empezar. Después construí: la estructura de carpetas; el servidor y la
> interfaz arrancando; la estructura de tests con un test de humo que pasa; la integración
> continua corriendo esa batería en cada push; y el despliegue al entorno de prueba. Declará las
> compuertas del flujo (qué tiene que estar en verde para pasar de una etapa a la siguiente) en
> `docs/GATES.md`. Cuando termines, sacá una captura de la interfaz vacía corriendo en el entorno
> de prueba y mostrámela. No agregues ninguna funcionalidad "ya que estás".
>
> El esqueleto y la cadena de integración continua tienen que corresponderse con la forma que
> declaró `docs/ARCHITECTURE.md`, eje por eje: un programa o varios que se hablan, una
> persistencia o varias, en qué capas se divide y si cada una se despliega sola, y con o sin el
> amortiguador que absorbe los picos. El esqueleto lo armás vos y la cadena también, así que
> adherir a lo decidido es lo esperable y no un favor. Si mientras construís encontrás una forma
> mejor, o un prerrequisito que ese registro da por sentado y resulta imposible, no te desvíes
> por tu cuenta ni en silencio: escribí el desvío en `docs/ARCHITECTURE.md` —qué dice el
> registro, qué construirías en su lugar, por qué, y si es una mejora que encontraste o un
> prerrequisito que no se puede cumplir— y pedime que lo apruebe antes de construirlo. Un desvío
> que nadie escribió deja un registro que dejó de ser cierto, y ese registro es lo que leen los
> peldaños que vienen.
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

Qué le estoy pidiendo: que verifique que tiene los accesos antes de empezar (sin eso el esqueleto
se queda en la máquina del agente); la lista exacta de lo que es un esqueleto (estructura,
arranque, un test, integración continua, despliegue a prueba); las compuertas escritas; una
captura real del entorno de prueba, que es la única evidencia válida de que se desplegó; y la
prohibición explícita de agregar funcionalidad, porque el modelo tiende a "ya que estoy" y eso
rompe el alcance exacto. Y la correspondencia con la forma que el peldaño 3 eligió: el esqueleto
lo arma el agente y la cadena también, así que adherir a lo decidido es lo esperable y no un
favor; un desvío —una mejora que vio al vuelo, o un prerrequisito que resultó imposible— se
escribe donde vive la forma y se pide aprobado antes de construirlo, porque una aprobación
después del hecho no es una aprobación: es un aviso.

**De cierre:**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- La captura del entorno de prueba que el agente te mostró, y tu propia visita a esa URL desde tu
  navegador: tiene que verse lo mismo. Es la primera vista humana del sistema, y es un hito.
- Un enlace a una corrida de integración continua en verde, pedido al agente y abierto por vos.
- `docs/GATES.md`, leído: cada compuerta tiene una condición verificable.
- Estado mínimo aceptable: viste la pantalla vacía en la URL real, con tus ojos. Si solo viste la
  captura, no aprobes.

> Skeleton approved. Record in `docs/STATUS.md` the test environment URL, the command to run
> the tests and the command to deploy, and mark this step as done. Then run the deployment a
> second time and show me that the second run changed nothing.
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
> Esqueleto aprobado. Registrá en `docs/STATUS.md` la URL del entorno de prueba, el comando para
> correr los tests y el comando para desplegar, y marcá este paso como hecho. Después corré el
> despliegue por segunda vez y mostrame que la segunda corrida no cambió nada.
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

Qué le estoy pidiendo: dejar los tres comandos donde la próxima sesión los encuentre, y probar
que el despliegue es repetible (correrlo dos veces sin romper nada). Esa segunda corrida es la
prueba de que el procedimiento es un procedimiento y no una suerte.

## 3. Resultado esperado

- El repositorio con la estructura, el servidor y la pantalla arrancando.
- Un test de humo en verde y la batería corriendo en integración continua (con el enlace a la
  corrida en verde).
- El despliegue al entorno de prueba funcionando, con la URL, y corrido dos veces.
- `docs/GATES.md`: la lista de compuertas, cada una con la condición para pasar.
- `docs/ARCHITECTURE.md` con los desvíos escritos, si hubo: qué decía, qué se construyó en su
  lugar, por qué, y tu aprobación.
- Una captura de pantalla del sistema vacío corriendo en el entorno de prueba.
- `docs/STATUS.md` actualizado con los tres comandos (correr, testear, desplegar).

## 4. Verificación de completitud

- ¿Podés abrir la URL del entorno de prueba y ver la pantalla vacía? (Lo hacés vos, no el agente.)
- ¿Hay un enlace a una corrida de integración continua en verde?
- ¿El despliegue se corrió dos veces y la segunda no rompió nada?
- ¿Las compuertas están escritas con una condición verificable cada una?
- ¿El esqueleto se corresponde con la forma que eligió el peldaño 3, eje por eje?
- ¿Cada desvío está escrito con su razón, y te lo pidió aprobado antes de construirlo y no
  después?
- ¿Hay alguna funcionalidad que no pediste? Si la hay, el agente violó el alcance exacto.

## 5. Señales de alarma

- El esqueleto "funciona en local" pero el despliegue "lo vemos después". No: el despliegue es el
  esqueleto.
- La captura de pantalla es de la máquina del agente, no del entorno de prueba. Pedí la URL.
- Las compuertas dicen cosas como "el código tiene buena calidad". Una compuerta es una condición
  verificable: "la batería está en verde", "el despliegue a prueba funcionó".
- El esqueleto tiene una forma que la arquitectura no dice, y nadie la nombró. Un desvío que no
  se escribió deja un registro que dejó de ser cierto, y ese registro es lo que leen los
  peldaños que vienen.
- El desvío apareció en el informe del final, ya construido. La aprobación va antes: después no
  es una aprobación, es un aviso.
