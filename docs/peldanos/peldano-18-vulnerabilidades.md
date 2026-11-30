# Peldaño 18 — Escaneo y solución de vulnerabilidades, en la cadena y con calendario (contrato del peldaño)

**Tramo:** salida a producción.
**Cuándo:** en la fase de salida a producción, después del 15 (el escaneo corre en la
integración continua) y antes del primer despliegue: ningún P0 abierto se promueve. Después, en
cada push, y con un calendario propio (semanal) aunque no haya pushes, porque las
vulnerabilidades nuevas aparecen sin que vos cambies nada. En un legado, la primera corrida es
parte de N3 (la dimensión de seguridad de la auditoría) y los hallazgos entran al backlog con su
marca de velocidad.
**Forma:** un solo tiro para montar y correr; después, automático, con un reporte que vos leés.
**Tamaño:** obligatorio en todo proyecto que vaya a tener usuarios: el escaneo de dependencias y
de secretos no se negocia; el análisis estático y la línea base de configuración, proporcionales.

## Para qué sirve

La auditoría del peldaño 13 mira el sistema con ojos frescos cada tanto; este peldaño mira una
sola cosa, la seguridad, todo el tiempo y por máquina. Son complementarios: la auditoría encuentra
lo que requiere criterio (una puerta de administrador que nadie debería tener
[Ref. 40](../REFERENCIAS.md#ref-40)); el escaneo encuentra lo que requiere constancia (la dependencia
que ayer no tenía una vulnerabilidad conocida y hoy sí [Ref. 41](../REFERENCIAS.md#ref-41)). La
primera auditoría de seguridad formal me convenció de que la seguridad es una rutina periódica y
no una lista que se tilda una vez [Ref. 23](../REFERENCIAS.md#ref-23); este peldaño es esa rutina
hecha máquina.

Y una regla que quiero escrita: **una actualización de dependencia es un cambio**, y entra por el
bucle como cualquier otro. "Subí la versión para cerrar la vulnerabilidad" sin regresión ni punta
a punta es la forma más común de romper producción un viernes.

**Si sos principiante.** Una *vulnerabilidad* es un defecto que alguien puede usar para entrar,
robar datos o hacer que el sistema haga algo que no debería. Las hay de cuatro tipos que este
peldaño busca por máquina. En las *dependencias*: las piezas de software de otros que tu sistema
usa (hay bases públicas que listan cuáles tienen defectos conocidos, identificados con un número
CVE). En el *código*: el *análisis estático* lee el código sin ejecutarlo buscando patrones
peligrosos, como una *inyección* (que un usuario escriba en un formulario algo que la base
interprete como una orden). En el *historial*: un secreto (una contraseña, una clave) que alguna
vez se guardó en el repositorio sigue ahí aunque después se haya borrado. Y en la
*configuración*: puertos abiertos que no hacían falta, contraseñas por defecto, *cabeceras de
seguridad* (instrucciones que el servidor le manda al navegador para protegerlo) que faltan.

**Y la licencia, que no es una vulnerabilidad y viaja en la misma pasada.** Toda pieza de software
de otros que tu sistema usa viene con un permiso que dice qué podés hacer con ella. Algunos son
anchos —usala, vendela, no nos reclames—; otros piden que digas que la usaste; y el más exigente
pide que, si distribuís tu programa, publiques tu código entero. Esa pieza no viene con un cartel
rojo: suele estar tres niveles abajo en el árbol de dependencias, la trajo otra pieza, y nadie la
eligió. El método la **inventaría y te avisa** —te dice qué licencias no permisivas tenés adentro y
qué te obligan el día que distribuyas—, y aceptar esa consecuencia o reemplazar la pieza **lo
decidís vos**. La lista de licencias que aceptás la declarás vos, porque qué es aceptable depende de
cómo entregás el producto: un sistema que corre en tu servidor y uno que el cliente instala en su
casa no tienen la misma lista.

## 1. Contexto requerido

Lo que sigue es la lista genérica. Los archivos concretos que tenés que tener hechos antes de cada
prompt, con su contenido y su estado mínimo, están en la sección 2, en el bloque "Antes de enviar
el prompt" que precede a cada uno.

- La integración continua (peldaño 4 y 15), donde corre el escaneo.
- El relevamiento de entornos: qué servidor, qué contenedor, qué puertos, para la línea base de
  configuración.
- La auditoría anterior (13, o N3), para no reportar lo ya conocido.
- Tu criterio sobre qué es P0: lo que permite entrar, lo que expone datos personales, lo que
  permite cobrar o enviar sin control.
- La lista de licencias que aceptás, y cómo distribuís el producto, porque el inventario de
  licencias se contrasta contra esa lista y el método no la inventa.

## 2. Prompts

**Inicial (montar, correr, proponer):**

**Antes de enviar el prompt**, esto tiene que existir, y lo hacés vos (o el negocio con vos), no
el agente:

- La integración continua corriendo en cada push (peldaño 4 y 15), con cuota suficiente: el
  escaneo agrega minutos por corrida; averiguá cuántos te quedan.
- `docs/ENVIRONMENTS_SURVEY.md` con el servidor, el contenedor si hay, los puertos expuestos y
  quién administra el dominio, para que el agente sepa qué línea base aplicar.
- `docs/AUDIT_[fecha].md` (peldaño 13 o N3), para que no reporte lo conocido.
- Tu criterio de P0 en dos líneas, para el hueco del prompt. Para la mayoría de los sistemas: lo
  que permite entrar sin credencial, lo que expone datos personales, lo que permite cobrar,
  enviar o borrar sin control.
- Acceso de lectura del agente al servidor para la línea base de configuración; si no se lo das,
  esa parte queda como no escaneada, y lo tiene que decir.
- La lista de licencias que aceptás, escrita, aunque sea en tres renglones. Si todavía no la
  decidiste, decilo: el informe la va a marcar como no declarada, que es «nadie miró las licencias»,
  y no la va a inventar.
- Estado mínimo aceptable: la integración continua corre, sabés la cuota, y escribiste qué es P0.

> We are going to scan this system for vulnerabilities and fix what matters before production.
> Set up, in continuous integration, on every push and also on a weekly schedule: (1) a scan of
> every dependency against the known vulnerability databases; (2) static analysis of the code for
> the common classes of defect (injection, insecure deserialization, path traversal, weak
> cryptography, hard-coded secrets, insecure defaults); (3) a secrets scan over the whole
> repository history; (4) a check of the server and container configuration against a baseline
> (exposed ports, default credentials, permissions, security headers, transport encryption). Run
> all of it now and write `docs/SECURITY_[date].md` with every finding: where, the risk, the
> evidence, the priority (P0 must be fixed now by my criteria: [criteria]; P1 before production;
> P2 when possible), and whether a fix exists (an upgrade, a patch, a configuration change). If a
> part cannot be scanned from where you are, say so and mark it as not scanned; do not pass it as
> clean. Then propose the fixes for every P0 and P1, one pending item each. Do not apply any
> upgrade yet: an upgrade is a change and goes through the full routine.
>
> And in the same pass, inventory the LICENCE of everything this project drags in: every
> dependency, the transitive ones included, with its name, its version and its licence,
> contrasted against the list of licences I accept: [accepted licences]. For every licence
> outside that list, say what it obliges the day I distribute the product -- what would have to
> be published, what would have to be credited, what could not be done -- and not its name
> alone; a licence you could not determine is reported as undetermined and never as permissive.
> If I have not declared the list, report it as not declared instead of assuming one. The
> licences do not block: you inventory and warn, I accept the consequence or replace the piece,
> and whichever I choose gets written down beside its entry with the date.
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
> Vamos a escanear este sistema en busca de vulnerabilidades y a arreglar lo que importa antes de
> producción. Armá, en la integración continua, en cada push y también con un calendario semanal:
> (1) un escaneo de cada dependencia contra las bases de vulnerabilidades conocidas; (2) análisis
> estático del código para las clases comunes de defecto (inyección, deserialización insegura,
> recorrido de rutas, criptografía débil, secretos escritos en el código, valores por defecto
> inseguros); (3) un escaneo de secretos sobre todo el historial del repositorio; (4) una
> verificación de la configuración del servidor y del contenedor contra una línea base (puertos
> expuestos, credenciales por defecto, permisos, cabeceras de seguridad, cifrado del transporte).
> Corré todo ahora y escribí `docs/SECURITY_[fecha].md` con cada hallazgo: dónde, el riesgo, la
> evidencia, la prioridad (P0 hay que arreglarlo ya según mi criterio: [criterio]; P1 antes de
> producción; P2 cuando se pueda), y si existe un arreglo (una actualización, un parche, un
> cambio de configuración). Si alguna parte no se puede escanear desde donde estás, decilo y
> marcala como no escaneada; no la des por limpia. Después proponé los arreglos para cada P0 y
> P1, un pendiente cada uno. No apliques ninguna actualización todavía: una actualización es un
> cambio y pasa por la rutina completa.
>
> Y en la misma pasada, inventariá la LICENCIA de todo lo que este proyecto arrastra: cada
> dependencia, también las que trajo otra dependencia, con su nombre, su versión y su licencia,
> contrastadas contra la lista de licencias que acepto: [licencias aceptadas]. De cada licencia
> que caiga fuera de esa lista, decime qué me obliga el día que distribuya el producto —qué
> habría que publicar, qué habría que atribuir, qué no se podría hacer— y no sólo su nombre;
> una licencia que no hayas podido determinar se informa como indeterminada y nunca como
> permisiva. Si no declaré la lista, informala como no declarada en vez de suponer una. Las
> licencias no bloquean: vos inventariás y avisás, yo acepto la consecuencia o reemplazo la
> pieza, y lo que elija queda escrito al lado de su entrada con la fecha.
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

Qué le estoy pidiendo: las capas del escaneo (dependencias, código, secretos en el
historial, configuración, y la licencia de cada dependencia), en la cadena **y con calendario**, porque las vulnerabilidades nuevas
no esperan a tu próximo push; el informe con la forma del peldaño 13, con la cláusula de "no
escaneado" en vez de "limpio"; el criterio de P0 dado por mí; y la prohibición de actualizar sin
pasar por el bucle, que es la que evita el viernes roto.

**De cierre (arreglar y convertir en compuerta):**

**Antes de enviar el prompt**, tenés que tener esto a mano:

- `docs/SECURITY_[fecha].md` leído por vos, con dos hallazgos verificados (pedile la evidencia).
- La lista de arreglos aprobados para el hueco del prompt; para cada actualización de
  dependencia, la conciencia de que es un cambio y va a correr la regresión y la punta a punta.
- Estado mínimo aceptable: ningún P0 sin veredicto.

> Fix [list], each as its own pending item, with its test proved red where a test applies (an
> injection that no longer passes, a header that is now present, a secret that is now refused),
> and with the regression suite and the end-to-end suite green after every upgrade. Run the scan
> again and show me it is clean of P0 and P1. Make the scan a gate in `docs/GATES.md`: nothing is
> promoted to production with an open P0, and a new P1 opens a pending item automatically. Record
> the policy, the schedule and what is not covered in `docs/SECURITY.md`.
>
> And write the licence inventory in that same `docs/SECURITY.md`, with my decision beside every
> entry outside my list -- accepted with its consequence, or to be replaced -- with who decided
> and when, and with the schedule on which it is refreshed, because the licence of a dependency
> can change between two versions and an upgrade brings the new one in without anybody looking.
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
> Arreglá [lista], cada uno como pendiente propio, con su test probado en rojo donde un test
> aplique (una inyección que ya no pasa, una cabecera que ahora está, un secreto que ahora se
> rechaza), y con la regresión y la batería de punta a punta en verde después de cada
> actualización. Volvé a correr el escaneo y mostrame que está limpio de P0 y P1. Hacé del escaneo
> una compuerta en `docs/GATES.md`: nada se promueve a producción con un P0 abierto, y un P1
> nuevo abre un pendiente automáticamente. Registrá la política, el calendario y lo que no está
> cubierto en `docs/SECURITY.md`.
>
> Y escribí el inventario de licencias en ese mismo `docs/SECURITY.md`, con mi decisión al lado
> de cada entrada que cae fuera de mi lista —aceptada con su consecuencia, o a reemplazar—, con
> quién decidió y cuándo, y con el calendario con el que se repasa, porque la licencia de una
> dependencia puede cambiar entre dos versiones y una actualización trae la nueva sin que nadie
> la mire.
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

Qué le estoy pidiendo: un pendiente por arreglo, con el rojo del peldaño 8 donde se puede (una
vulnerabilidad arreglada sin test vuelve con el próximo refactor); el escaneo repetido como
evidencia; y la conversión en compuerta, que es lo que hace que este peldaño siga vivo cuando
nadie lo mira.

## 3. Resultado esperado

- El escaneo corriendo en cada push y semanalmente, con todas sus capas.
- El inventario de licencias, con la obligación de cada una que cae fuera de tu lista y tu
  decisión escrita al lado.
- `docs/SECURITY_[fecha].md` con los hallazgos y lo no escaneado; `docs/SECURITY.md` con la
  política, el calendario, la compuerta y la cobertura.
- Los P0 y P1 arreglados, cada uno con su pendiente y su test donde aplica.
- La compuerta en `docs/GATES.md`.

## 4. Verificación de completitud

- Pedile el enlace a la última corrida del escaneo: ¿está en verde, y de qué fecha es?
- ¿El informe dice qué NO escaneó?
- ¿Cada P0 tiene su pendiente cerrado con evidencia, o abierto con fecha?
- Pedile que introduzca a propósito una dependencia con vulnerabilidad conocida en una rama: ¿la
  cadena se pone en rojo?
- ¿Sabés cuándo corre el próximo escaneo programado?
- ¿El inventario trae la licencia de cada dependencia, también las que trajo otra dependencia?
  ¿Y una que no se pudo determinar aparece como indeterminada, en vez de como permisiva?
- ¿Cada licencia que cae fuera de tu lista aparece con lo que te obliga el día que distribuyas, y
  con tu decisión al lado —aceptada con su consecuencia, o a reemplazar—, con quién y cuándo?

## 5. Señales de alarma

- El escaneo pasó limpio a la primera en un sistema con más de un mes. Casi nunca es verdad: falta
  una capa, o se escaneó solo la rama y no el historial.
- Se actualizaron diez dependencias en un commit "para cerrar los hallazgos". Ese commit no
  tiene antes ni después; es el viernes roto esperando.
- El escaneo está pero no es compuerta: produce informes que nadie lee.
- Hay un P0 "aceptado" sin pendiente ni fecha ni firma.
- El informe dice que todas las licencias son permisivas y no nombra ninguna. Casi nunca es
  verdad en un árbol real: o no se recorrieron las transitivas, o las indeterminadas se contaron
  como limpias.
- Hay una licencia fuera de tu lista marcada como «aceptada» y vos no la aceptaste por escrito.
