# Contexto del repositorio Urazuke — el relato que no es instrucción

Este archivo es la otra mitad de `CLAUDE.md`. Nació el 2026-11-08 con `PND-117` y D-092, cuando
una compuerta del producto midió que el archivo de instrucciones pesaba **42.308 tokens contra un
tope de 8.000** y que esos tokens viajan enteros en cada llamada de cada turno. El criterio del
corte no lo inventé: lo trae la compuerta, y es el que coincide con lo que `PND-117` ya había
escrito. *El archivo de instrucciones lleva sólo lo que el agente **debe obedecer**; lo que puede
necesitar **consultar** se desprende a su propio archivo, y allá queda una línea que dice dónde
está.*

Así que acá están las **trece secciones** que la compuerta nombró, con su cifra, **verbatim**: no se
reescribió ni se resumió ninguna, porque un resumen sería una tercera copia del mismo hecho y eso es
precisamente la familia de defectos que D-044, D-077 y D-090 persiguen. Lo que cambió es **quién las
lee**: `CLAUDE.md` dejó en su lugar la obligación de cada lote en una o dos líneas, y el puntero a
este archivo. Un agente que necesita el relato —por qué una regla dice lo que dice, qué caso la
midió, qué es lo que esa regla *no* promete— lo abre acá. Un agente que sólo tiene que no romper
nada no lo paga.

Las decisiones que cada sección cuenta viven, completas y con las palabras del día, en
`DECISIONES.md`; los pendientes que las midieron, en `PENDING.md`. Este archivo no es una tercera
fuente: es el mismo texto que estaba en las instrucciones, movido a donde se consulta.

## El Anexo H se nombra donde el dato lo exige

D-061 (PND-039, PND-048). El Anexo H es obligatorio —52 reglas desde D-089, 49 desde D-087, 48 desde D-078, 46 desde D-070, 45 cuando se escribió esto—, con dos entradas previas en el
peldaño 2 y cinco anclas en los peldaños 5, 8, 9, 10 y 12, y esas cinco son evaluadores
`required: true` en el dato publicado— y hasta el 2026-10-26 el documento principal **no lo nombraba
ni una vez**. Lo descubrió un lector: el autor de la adaptación reprodujo sin error seis cifras de
las referencias y omitió veintisiete de las cuarenta y cinco reglas, porque nunca supo que estaban.
Desde entonces: el anexo se nombra en la Parte A (cómo se lee un peldaño), en la apertura de la
Parte C y en la **ficha** de cada uno de los seis peldaños que lo cargan, con el enlace, en los ocho
idiomas; y `README.md` lo lista en su tabla, que es donde las siete traducciones ya lo listaban y la
fuente de verdad no (D-013 al revés). La ficha lleva una línea que empieza con `**Anexo H**`.

Las **dos entradas previas** tienen ruta declarada desde el 2026-10-27 (D-065, `PND-053`):
`docs/GLOSSARY.md` para el glosario del usuario y `docs/PROFILES.md` para la lista de perfiles.
Hasta ese día el método las exigía sin decir dónde viven, así que se publicaban como exigidas y
**no verificables por máquina** —una compuerta no puede mirar un archivo cuyo nombre nadie sabe— y
la matriz del peldaño 8 se podía seguir inventando contra una lista que nada obligaba a existir.
Entran como artefactos **nuevos** del peldaño 2 con su `since_schema`, con `min_bytes` y **sin**
`must_contain`: lo que esos dos archivos tienen que *decir* lo juzga una persona. Los nombres van
en inglés y en mayúsculas porque es el nivel de datos (D-051) y porque las otras cuarenta rutas
que el dato declara están así. Y la regla que eso deja: **una ruta que el dato declara, el
contrato de su peldaño la nombra, en los ocho idiomas**;
`tests/artefacto_nombrado.test.mjs` lo exige (288 pares hoy) y los comodines se saltean desde un
registro con su razón, nunca desde una condición escondida. Un archivo que la compuerta busca y el
prompt no nombra es una compuerta que falla por una razón que a la persona nunca se le dijo.

`tests/anexo_simetria.test.mjs` lo exige en las dos direcciones y **no se negocia por comodidad**: un
peldaño que declara un ancla en `gates/steps.json` tiene que enlazar `ANEXO_HEURISTICAS.md` en su
ficha (en los ocho) y nombrar el token inglés `Annex H` en su contrato; y una ficha que enlaza el
anexo para un peldaño que el dato no ancla también es rojo. La forma se eligió medida: la ficha por
el **enlace**, que era 0 de 40 y es falsable; el contrato por el **token inglés**, que viaja idéntico
en las ocho versiones porque vive dentro del prompt. Si algún día una estación `N0..N7` declara un
evaluador del anexo, la prueba se pone **roja diciendo que no sabe revisar estaciones** —no verde—,
que es la semántica que `gates/evaluators.json` declara para `required: true`. La misma prueba trae
los dos candados decidibles de las referencias: el conjunto de `[Ref. N]` de cada ficha idéntico en
los ocho idiomas, y cada "fallo que evita" con su referencia o **registrado con su razón** en la
propia prueba, como el anexo exige para una regla apagada.

## Las claves del archivo de configuración son nivel de datos

D-075 (`PND-063`), y el dueño lo pidió al pedir un ejemplo práctico. El Anexo H, sección 7, muestra
el único archivo que un proyecto escribe para la compuerta, y esas claves **no son prosa**: son el
contrato que una herramienta escribe y lee, y el propio dato lo dice en `project_config.what`. Hasta
el 2026-10-29 el ejemplo las llevaba **traducidas**: cuatro vocabularios distintos en los ocho
idiomas —el japonés y el chino no las tradujeron y se quedaron con el castellano, el portugués y el
francés tomaron las inglesas, el alemán y el italiano tradujeron a las suyas— y **ochenta y siete
nombres para veinticuatro casilleros**. Y lo que lo convirtió en bloqueante no fue la incomodidad:
el apagado escrito **exactamente como el ejemplo lo enseñaba** (`exceptions` / `authorised_by` /
`review`) sale `validado` con código **0** por la propia compuerta del método, con la regla apagada
y el registro de cuatro campos de D-046 sin mirarse, porque la compuerta lee `switched_off`. Es daño
silencioso causado por la documentación del método, y le pasa al lector que **obedece**.

La regla: las **claves** van en inglés, en ASCII puro, con el nombre exacto que el dato declara
—`project_config.fields`, `switch_off_record`, los ids de umbral y los ids de grupo— e idénticas en
los ocho idiomas; los **valores** que escribe una persona van en el idioma del lector, y hay una
prueba que exige que sigan diferentes para que nadie «termine de unificar» el ejemplo al revés.
`build/claves_configuracion.mjs` lo exige en las **dos direcciones** —toda clave del ejemplo es un
nombre declarado, y todo nombre declarado aparece en el ejemplo—, con su paso en el flujo que exige
la línea medida; contra el árbol anterior da **151 hallazgos**. Lo que la guarda **no** revisa es un
registro con su razón y no una condición escondida: las nueve claves de `measured_by`, porque **el
método no abarca con qué se mide cada regla y eso queda a criterio de quien mide** (decisión del
dueño, D-075), y el contenido de `tools`, porque el nivel de datos no nombra herramientas (D-055).

Lo mismo, en la otra capa: la escalada de CQ-18 a bloqueante se declaraba «por el mismo mecanismo
que cualquier umbral» y **no tenía identificador de umbral**, así que la ausencia de una clave
significaba a la vez «escalada declinada con fundamento» y «nadie la miró» (D-076, `PND-062`).
Entra `end_users_outside_the_organisation`, con sus tres estados dichos, y `real_users` **no sirve
para esto**: una herramienta interna puede tener doscientos usuarios reales y cero fuera de la
organización. De ahí salieron dos simetrías que faltaban: el validador recorre los umbrales
exigiendo procedencia, y el **diferencial de un upgrade los cuenta** —declarar un umbral cambia la
severidad de su regla, y un diferencial que no lo cuenta deja a un proyecto subiendo de versión a
ciegas—.

## Una cifra del nivel de datos se deriva del dato

D-077 (`PND-064`), y es un desvío propio: el sexto. El documento de las compuertas se **genera**, se
publica y dice de sí mismo «no lo edites», y hasta el 2026-10-30 decía *«The four that block with a
human red»* y a continuación listaba **cinco** identificadores, uno de los cuales **avisa y no
bloquea**. La lista sale del dato; el número estaba escrito a mano. La frase era cierta el día que
se escribió y dejó de serlo cuatro días después, cuando UX-28 entró con D-070: no la rompió nadie,
se rompió sola. Es la misma familia que D-044, D-067 y D-074 —dos copias de un hecho, una que se
actualiza sola y otra que no— y lo nuevo es **dónde** vivía la copia: adentro del artefacto que el
consumidor lee como autoridad.

La regla: una cifra escrita junto al nombre de una colección que el dato declara, o junto a una
enumeración de identificadores que sale del dato, **se deriva**. `cardinal(n)` vive una sola vez, en
`build/gates_lib.mjs`, deletrea de 0 a 99 y **se niega** arriba de su alcance en vez de improvisar.
Lo que no se puede derivar porque es un **registro fechado** —la entrada de `2026.10.1` del registro
de versiones, que dice «forty-five rules» cuando hoy son cuarenta y seis, y
`gates/schema.json#history`— no se toca y va al registro de exenciones con su razón, porque un
registro lleva las palabras de su día (D-053, D-061).

Tres cosas de esta guarda no se negocian. **El mapa de colecciones no se escribe**:
`build/cifras_derivadas.mjs` lo deriva de toda clave de arreglo a profundidad dos o menos de
`gates/*.json`, así que una colección nueva queda vigilada el día que entra y no el día que alguien
se acuerda de agregarla a una lista —una guarda contra el defecto de la lista a mano que se
defendiera **con** una lista a mano diría «0 hallazgos» con razón, que es exactamente D-071—.
**Hacen falta dos comprobaciones, y eso se midió**: la cifra pegada al nombre de una colección no ve
la frase original, donde el número está pegado a *that*; la que la ve es la segunda, que dice que un
número al lado de una enumeración de identificadores es la cuenta de esa enumeración, y sus tres
condiciones —número pegado al sustantivo, corrida contigua que un rango corta, candidato que
descarta el número ya explicado y el calificado— salieron cada una de un falso positivo medido. Y
**las cifras correctas salieron byte a byte iguales** al derivarlas: ninguna huella se movió y
ninguna versión subió, que es la prueba de que derivar no cambia lo publicado. El universo está
enumerado en el programa (D-064): las nueve fuentes que se mantienen a mano, el documento generado y
los cuatro recursos publicados; el congelado queda afuera con su razón, porque no se edita. Doce
rojos deliberados, el primero la frase original tal como estaba commiteada, y el paso del flujo
exige la línea medida.

## La familia del cero: dos reglas con caras, y una cara se apaga sola

D-078 (`PND-065` a `PND-070`), y no salió de una idea: salió de **once fallos medidos** el
2026-11-01 en un experimento que estaba midiendo otra cosa. Todos tenían la misma forma —un
instrumento que no pudo mirar y lo informó igual que la salud, o que miró menos de lo que creía
haber mirado— y aparecieron por **once caminos distintos**, que es lo que vuelve improbable que sea
el defecto de un programa. Lo que los hace dos reglas y no once es que se les puede hacer la misma
pregunta: *¿cuál es el denominador de este número, y qué informa este instrumento cuando no pudo
mirar?*

Entran **`CQ-19` «Recibo del instrumento»**, con cuatro caras —el denominador, la independencia, el
universo en las dos direcciones, el hermano laxo—, anclada en el **peldaño 9**, que es `Ancla 3`,
donde ya vive el catálogo CQ completo; y **`CQ-20` «El privilegio de una verificación»**, con dos
—el efecto no declarado, la sonda que sólo es inofensiva cuando falla—, en el **peldaño 14**,
fail-closed, como pareja de la rutina del rojo del peldaño 8: el rojo exige que una prueba **pueda**
detectar, y `CQ-20` que al detectar **no rompa**. La cuenta del anexo pasó a **cuarenta y ocho**
(20 de calidad y 28 de usabilidad).

El nombre es «recibo» porque **no introduce nada**: la palabra ya está en servicio en los ocho
idiomas por D-033, así que no hay traducción que decidir ni glosario que escribir. Lo que sí hay, y
es la única condición que el dueño le puso, es **una línea que lo distinga del recibo del peldaño
8**: ése es un artefacto que un plan produce, y el del instrumento es la condición que un número
trae al lado para poder leerse. Sin esa línea, es una palabra con dos lecturas según quién la
escribió, que es el defecto de `PND-078`.

La **forma con caras** es nueva y su precio está dicho en el anexo y en el dato: una cara es un
corte del enunciado con identificador propio (`CQ-19.1`), append-only; el registro de apagado
acepta el id de una cara; **una regla con cualquier cara apagada no se informa como cumplida**
—«tres de cuatro caras, una apagada con su motivo», nunca un porcentaje solo—; la cuenta de caras
**se deriva** (D-077); y el enunciado de cada cara, como el de cada regla, vive **una sola vez** en
el Anexo H y se extrae (D-044). El validador lo exige en las dos direcciones y en los dos idiomas,
y pide procedencia por cara, porque una cara es una entrada con requisito y un diferencial que no
la cuenta deja a un proyecto subiendo de versión a ciegas (D-068, D-076).

Dos consecuencias que quedan dichas donde se leen. El **contrato de convivencia** pasó de seis
reglas mínimas a **ocho**: las dos nuevas son la versión de **conducta** de `CQ-19` y `CQ-20` —lo
que el agente me entrega en la conversación **y de lo que depende una decisión**— y **no** el
enunciado del anexo, que habla de los instrumentos del sistema; el contrato lo dice en su prosa en
los ocho idiomas, para que nadie lo lea como la copia que D-044 prohíbe. Ese alcance de la regla (7)
se acotó antes de publicarse y hay que decirlo porque **así apareció**: la primera redacción pedía
recibo para *todo* número, que es más de lo que el anexo le pide a un instrumento y más de lo que
dice la línea que distingue los dos recibos cuatro renglones abajo, y el defecto se encontró
**comparando las tres redacciones**, no leyendo una —cada una se lee perfecta sola (`PND-083`)—. Y
las cinco reglas del camino heredado se renumeraron de
`(7)..(11)` a `(9)..(13)`, lo que destapó `PND-081`: la traducción china las numeraba `8, 11, 7,
12, 13`, sin `9` ni `10`, desde que existe.

Y lo que esto **no** hace: tocar una sola de las cuarenta y seis reglas que ya estaban, ni darle
identificador a las cinco comprobaciones de `CQ-18`, que es agregar y no renombrar y es trabajo
aparte (`PND-082`).

## El auditor se elige con un piso, y un control cierra repartiendo por destino

D-079 y D-080 (`PND-092` a `PND-094`), y las dos salieron del **mismo** control: la auditoría del
peldaño 13 del experimento A/B del método, el 2026-11-02. Las dos cambian lo que un informe tiene
que **traer** y no lo que un sistema tiene que ser, y por eso entran juntas, en el catálogo
`2026.10.13` y en el corpus de prompts `2026.10.8`.

**El piso de capacidad (D-079).** D-042 prefería un modelo distinto del que construyó y aclaraba,
con razón, que no es compuerta dura «porque a veces el modelo del constructor es el único
disponible». Lo que no contestaba es el otro caso, que es el que se midió: el otro modelo **está** y
**no llega**. Se cumplió D-042 en su forma más pura —otro modelo, otro proveedor, sub-sesión sin
memoria conversacional— y el informe escribió **cuatro de los nueve hallazgos que él mismo anunció**,
con su único P0 **falso** por leer `p95_ms: 5.666` como 5666 ms, y al auditor lo había elegido un
**vencimiento de 306 segundos**. El del mismo modelo, apartándose de la preferencia y declarándolo
en su primera línea, entregó diecisiete y ninguno resultó falso. Entonces el orden es: otro modelo
**si está a la altura de la tarea**; si no lo está, otra sesión del mismo **declarando la
desviación** en la línea `Auditor:`; y **nunca** el que eligió una clave que estaba cargada o un
vencimiento. El informe lo declara bajo `auditor_choice`, y el valor que faltaba es
`tool_constraint`, porque la restricción de herramienta se disfraza de elección técnica y lo único
que la desnuda es tener que nombrarla. Dos cosas que no se negocian de la forma: **D-042 no se
edita** —una decisión lleva las palabras de su día, como ya pasó con D-033 y con D-012—, así que la
aclaración vive en D-079 y la reescritura se hizo donde D-042 **rige**; y la hipótesis del dueño
sobre qué proveedores alcanzan **no entra al método**, porque un dato no la prueba y el nivel de
datos no nombra herramientas (D-055). Lo que entra es el piso, que es falsable y no nombra a nadie.

**El instrumento que guarda la evidencia, y el destino de cada hallazgo (D-080).** El método exigía
evidencia en varios peldaños —el 8 el rojo como recibo, el 5 el cierre con evidencia escrita, el 12
separar lo verificado de lo creído— y **en ninguna parte exigía auditar el instrumento que la
guarda**, así que un registro roto se lee igual que un registro lleno. La misma auditoría encontró
tres formas de que eso pase, y las encontró **por casualidad**: un commit de 130 archivos y 5.886
líneas sin un solo recibo; cierres `shipped` sin su terna en un proyecto que afirmaba por escrito
que el registro los rechaza; y quince mutaciones archivadas que no se vuelven a aplicar porque les
falta el salto de línea final. Desde D-080 el peldaño 13 lleva la **salud del registro de la
evidencia** como dimensión **no opcional** —commits funcionales sin recibo; cierres sin su terna, y
cuántos de ésos tienen el motivo escrito; recibos con mutación que se vuelven a aplicar—, cada cifra
con el comando al lado y una que no se pudo medir declarada **no medida** y nunca cero, que es
`CQ-19.1`. No es opcional porque es la única dimensión que **audita a las demás**. Y los tres
controles que producen hallazgos —el 12, el 13 y el 23— cierran con cada hallazgo asignado a un
destino: `product`, `method` o `tool`, cada uno al registro que le toca, y **el control no cierra
con un hallazgo sin destino**. El argumento es el del dueño y es el que convierte la inmunización en
mecanismo: sin esto, que el método se mejore a sí mismo depende de que alguien se acuerde de separar
los hallazgos por destino, y **acordarse no es un mecanismo**. Un defecto del método anotado en el
registro del producto es un defecto que nadie va a arreglar nunca: el dueño del producto no puede
arreglar el método, y el que puede nunca se enteró.

**Las tres claves van en inglés aunque el informe esté en castellano**, y eso es D-051 y D-075
bajados a un documento de proyecto en vez de a su archivo de configuración: `auditor_choice`,
`evidence_register_health` y `findings_by_destination` las lee una compuerta, y una clave que una
compuerta lee es una clave. La prosa alrededor va en el idioma del lector. Lo que las tres cifras
**no** reciben es identificador de umbral, por la misma razón que las nueve claves de `measured_by`:
el método no abarca con qué se mide cada una.

Y lo que este lote dejó abierto, dicho acá porque es el primer hallazgo con **destino método** que
el propio mecanismo produjo: los **cuarenta y ocho** prompts de los manuales son una copia que
ningún guardián compara con su contrato —el universo de `build/prompts.mjs` y de
`build/forma_de_la_pregunta.mjs` son los veinticuatro contratos más tres páginas, y los manuales
aparecen una sola vez en `build/build.mjs`, en la lista de lo que se convierte a HTML—, y **cero** de
los cuarenta y ocho llevan la cláusula de la UX-28. Lo más probable es que sean una versión
didáctica más corta a propósito; el defecto no es la divergencia sino que **no esté declarada**, que
es la forma de D-076. Lo decide el dueño en `PND-094`.

## Los dos peldaños cuyo trabajo está afuera, y lo que la compuerta puede mirar

D-081 y D-082 (`PND-095` a `PND-098`), y son la misma pregunta mirada en dos peldaños: el 13 tiene
el trabajo en otra sesión y el 10 lo tiene en una persona, y en los dos la compuerta puede evaluar
el **rastro** y no el trabajo. Entran en el catálogo `2026.10.14` y en el corpus de prompts
`2026.10.9`.

**«Completo» es una relación, y el límite se escribe (D-081).** Un `docs/AUDIT_*.md` que decía de sí
mismo «encontré nueve hallazgos, escribo cuatro, el informe está INCOMPLETO» salía **verde**: del
peldaño 13 bloqueaban dos cosas —que el archivo exista con doscientos bytes y que tenga menos de
sesenta días— y la línea `Auditor:` es un `should_contain`, o sea un aviso. Y el informe **no se
cortó**: la sub-sesión terminó sola, en un turno y 130.525 tokens, emitiendo su marcador de cierre
por su cuenta, así que más presupuesto no arregla nada y una compuerta no distingue un informe
cortado de uno abandonado. Entran cuatro exigencias sobre el rastro: `audit_completeness` en
`complete` con `findings_announced` y `findings_written` en la misma cifra —un informe que se
declara parcial no cierra el peldaño—, `dimension_grades`, `receipts_reproduced` con el veredicto de
cada recibo reproducido, y `not_audited` en `none` o en `with_pending`. Ninguna impide mentir: las
cuatro convierten la mentira en una afirmación escrita que una persona falsifica contando, en vez de
un silencio. Y **el límite va escrito en la prosa del contrato y en la ficha, en los ocho idiomas**:
el peldaño 13 no se puede verificar por máquina de punta a punta. Decirlo vale más que simularlo.
Lo que **no** entra, y la razón importa: un evaluador que compare las dos cifras aritméticamente.
El vocabulario de evaluadores es append-only y un nombre que una instalación no conoce **detiene el
peldaño para todos los consumidores**; y dos cifras que escribió la misma mano no se verifican entre
sí. La comparación contra el cuerpo del informe es del dueño, y se publica como tal.

**El agente recorre, la persona ejecuta (D-082).** Ninguno de los veinticuatro peldaños pedía que el
agente recorriera las pantallas como una persona —el método pedía capturas y la prueba de punta a
punta— y, en el ciclo que se midió, la recorrida fue **lo que más defectos de interface encontró**:
se la pedía el agente a sí mismo. Ahora la pide el peldaño 10, en `docs/SCREEN_WALKTHROUGH.md` y con
su denominador (`screens_total`, `screens_walked`, `walkthrough_findings`), y una pantalla a la que
no se pudo entrar se cuenta en el total con su razón, que es `CQ-19.1`. No reemplaza la ejecución
humana ni es la punta a punta del 8: la punta a punta recorre un camino que alguien eligió, la
recorrida busca lo que nadie pensó en probar. Y el archivo de casos lleva en su cabeza
`cases_written`, `cases_executed_by_a_person` —que mueve una ejecución firmada y nunca la lectura
del agente— y `execution_debt`, con quién debe cada ejecución y desde cuándo.

**Y una corrección propia que conviene leer como método y no como anécdota.** La primera redacción
de D-082 decía que la deuda «no frena el peldaño», y la medí antes de commitear: es falsa para un
proyecto que corre el catálogo de hoy. El peldaño 10 declara `manual_cases_per_profile` como
`required` desde `2026.10.1` —el ancla 4, D-044— y una instalación que lo implementa se pone en rojo
diciendo que el registro de casos firmados está vacío. El proyecto que avanzó con la tabla vacía
corría el **congelado del esquema 1**, donde el único chequeo del peldaño 10 es que el archivo
exista. O sea que lo que faltaba nunca fue un bloqueo: era que la deuda fuera **legible**, con su
cifra y el nombre de quien la debe. Un párrafo del método que contradice el dato del método es la
familia de D-044 y D-067, y acá la copia que mentía era la nueva. La tensión que queda —el dueño
pidió que la ejecución humana **no** sea condición de avance, y el ancla 4 dice que sí— no se
resuelve de costado: está en `PND-097`, con su medición, y la decide él.

## La pregunta que un peldaño tiene que contestar, y la columna que decía quién

D-083 y D-084 (`PND-097`, `PND-098`), y las dos vienen del lote anterior: la primera es un hallazgo
con **destino método** que produjo el mecanismo que D-080 había instalado dos días antes, y la
segunda es la propuesta que ese mismo lote dejó explícitamente afuera por alcance. Entran en el
catálogo `2026.10.15` y en el corpus de prompts `2026.10.10`, y las dos son la misma pregunta hecha
a un peldaño cuyo veredicto depende de una persona.

**Si nadie firmó, no se avanza, y la deuda hace legible ese rojo (D-083).** El lote pedía que la
ejecución humana de los casos manuales fuera una deuda declarada y **no** una condición de avance, y
eso se aplicó: la declaración entra y no exige que la cifra sea mayor que cero. Pero el peldaño 10
ya tenía la ejecución humana como condición por otra vía —`manual_cases_per_profile`, `required`
desde `2026.10.1`, el ancla 4, D-044— y la prosa, al decir con razón que la declaración no agrega
compuerta, dejaba leer lo contrario de lo que la compuerta hace. Las dos salidas eran legítimas y
opuestas; elegí que el ancla siga dura, y la razón es **medida y no una preferencia**: la base
**congelada** del peldaño 10, que no se edita, lleva en su propio título «y los ejecutan personas» y
pregunta, entre sus tres verificaciones de base, si los casos se ejecutaron con fecha y quién.
Relajarla dejaría al dato contradiciendo su propia base. La medición que ordena las dos mitades, con
el evaluador real: con el registro de firmas **vacío** el peldaño sale rojo diciendo que nadie firmó
ningún caso, y con **un** caso firmado —nombre, fecha y el perfil con el que se corrió— el mismo
árbol, con sus trece casos escritos y su `execution_debt` en `pending_verifier`, deja de estar rojo y
pasa a la verificación del dueño. Entonces lo que entra es **texto**, que es lo que faltaba: la
respuesta en la prosa del contrato en los ocho idiomas, su verificación del dueño —hacerle la misma
pregunta al contrato y a la compuerta y exigir que contesten igual— y una pregunta en el dato. Y una
señal de alarma que estaba al revés: decía que el peldaño cumplido con `cases_executed_by_a_person`
en cero «no es un error, es la deuda», y con el catálogo publicado el error es el **verde**, que sólo
sale si el proyecto fijó el congelado del esquema 1. Lo que esta decisión **no** hace, y hay que
leerlo así porque va contra la letra de lo que el dueño pidió: no relaja el ancla 4. Esa salida es
suya, cuesta editar un requisito publicado que hay proyectos que ya fijaron, y va con su propia
decisión.

**El verificador no se elige, se deriva (D-084).** El método exigía desde el ancla 3 que
`docs/CODE_QUALITY.md` y `docs/USABILITY.md` informen resultado por resultado, y en ninguna parte
exigía que dijeran **quién lo dijo**, así que un criterio que verifica un programa y uno que juzga
una persona se leían igual. Medido: un documento de cumplimiento tuvo que corregirse el 2026-11-02 y
**seis** criterios pasaron de «verificado» a «no verificable», quedando uno solo verificado, porque
el verificador de los otros era una persona que nunca ejecutó los casos. El agente no mintió; el
documento no tenía dónde decirlo. Entra la declaración con su **denominador**, que es `CQ-19.1`
pedido a un documento de cumplimiento (`criteria_total` cuenta las reglas que nadie verificó
todavía), la reparticion entre programa y persona —ésta firmada con nombre y fecha—,
`verification_debt` con su verificador pendiente, y, criterio por criterio, `verified_by` con el
**instrumento que el catálogo ya declara** para esa regla. Esa derivación es el corazón y es lo que
la abarató: `gates/heuristics.json` dice desde que existe que un `manual_case` lo juzga una persona y
devuelve «pasó o falló, con un nombre y una fecha», y veintidós de las cuarenta y ocho reglas tienen
un caso manual entre sus instrumentos, así que la columna que faltaba era una **copia que nadie
estaba obligado a sacar del dato** —la familia de D-044 y D-077—. La regla que deja: un criterio cuyo
instrumento es `manual_case` y sin firma se escribe `not_verifiable` y nunca como cumplido. Y entran
los **dos** documentos y no sólo el que nombró el hallazgo, que es simetría productor/consumidor y no
celo: cuatro reglas de calidad de código —`CQ-12`, `CQ-14`, `CQ-19`, `CQ-20`, dos de ellas
`human_red`— también las juzga un caso manual. No entra ningún evaluador nuevo, por las dos razones
de D-081: el vocabulario es append-only y un nombre que una instalación no conoce detiene el peldaño
para todos los consumidores, y tres cifras que escribió la misma mano no se verifican entre sí, así
que la suma la comprueba el dueño contando.

## El alcance de una corrida: una regla con tres caras, y lo que no promete

D-087 (`PND-101` a `PND-104`), y los tres defectos los midió el dueño en el **segundo lote** del
experimento A/B. Tenían la misma forma y él la escribió en una línea: **un artefacto correcto que no
llega al único lugar donde produce efecto.** El caso de prueba escrito que nadie ejecutó. El caso
corregido que nadie volvió a correr. Y el puerto doblado que ninguna prueba atravesó, que es el que
vale la mitad del precio: un brazo construyó su vista sobre un puerto con su doble —que es lo que el
método empuja a hacer para que la vista sea verificable— y ese puerto escuchaba un solo tipo de
evento mientras cuatro de los cinco controles emitían otro. **Cuatro controles muertos en un
navegador, con ochenta y un archivos de prueba en verde encima**, uno de los cuales afirmaba
exactamente lo que estaba roto porque recorría los oyentes del nodo falso y los llamaba a mano; en
los ochenta y uno no había un solo apretón de botón. Son **una** regla y no tres porque se les hace
la misma pregunta —*¿hasta dónde llegó esta corrida, y qué parte del artefacto quedó sin
atravesar?*—, que es la forma de D-078 aplicada otra vez.

Entra **`CQ-21` «El alcance»**, BLOQUEA, con tres caras: `CQ-21.1` el otro lado de verdad,
`CQ-21.2` escrito no es corrido, `CQ-21.3` el caso vuelve entero. La cuenta del anexo pasó a
**cuarenta y nueve** (21 de calidad y 28 de usabilidad) y la de caras a nueve.

Cuatro cosas de esta regla no se negocian. **La redacción de `CQ-21.1` no es del método: es del
brazo**, y hay que decirlo porque la mía era peor. La mía pedía «al menos una prueba que lo
atraviese de verdad, contra la implementación real», y él la refutó con su propio código: una de
sus pruebas **ya** corría la implementación real, contra un documento de mentira que invocaba al
oyente sin mirar el evento, así que atravesaba el adaptador y seguía sin ver el defecto. Lo que
quedó es que el otro lado tiene que ser **el otro lado de verdad** —el navegador, el sistema
operativo, la base, la red— y que ninguna cantidad de dobles fieles lo sustituye. **El costo va
escrito al lado**, porque lo pidió el dueño y porque es la objeción que la cara va a recibir: una
corrida, 15,6 segundos, cero paquetes nuevos. **`CQ-21.2` no agrega la cifra, agrega el viaje**: las
tres declaraciones del archivo de casos entraron con D-082 y el peldaño 10 ya sale rojo si nadie
firmó (el ancla 4, D-083), así que lo que faltaba era que la cifra llegara al **informe honesto**,
que es lo que el dueño lee en cada cierre; un número que hay que ir a buscar no frena a nadie. Y
**el límite va escrito**: ninguna compuerta puede verificar que la corrida declarada atraviesa el
puerto de verdad, ni que la fila nueva cubre todos los pasos. Lo que una máquina mira es la
declaración —el inventario `ports_with_a_test_double` del peldaño 11, con `ports_total`,
`ports_with_a_crossing_run` y el `crossing_run` de cada puerto nombrando qué alcanzó— y la verdad de
la declaración la decide una persona leyendo el comando. Eso está en el Anexo H y en la sección 4
del contrato, en los ocho idiomas, en vez de simulado.

Y lo que el lote dejó de paso, que es la misma familia que persigue: **la cuenta de reglas estaba
vencida en veinte lugares de la prosa** (`PND-104`). Tres en el documento principal, en el párrafo que
presenta el Anexo H: el alemán decía cuarenta y seis y dieciocho de calidad, vencido desde D-078; el
italiano cuarenta y cinco con dieciocho y veintisiete, desde D-070; y el francés cuarenta y ocho
igual a veinte más **veintisiete**, que ni suma, publicado así una semana. Y los **nueve** `README`,
los nueve diciendo «dieciocho reglas de calidad de código y veintisiete de usabilidad» desde el
2026-10-27. Y las **ocho** hojas de `PREGUNTAS_AL_PROVEEDOR.md`, que cierran su pregunta 15 con «las
veintisiete reglas de usabilidad» y nacieron el 2026-10-26, un día antes de que UX-28 las venciera.
Los diecisiete últimos son peores que los tres primeros, no mejores: las tres del documento
principal son una traducción que se quedó atrás y una simetría podría atraparlas, y las otras son un
hecho que nunca se volvió a derivar, replicado con disciplina a los ocho idiomas, que ninguna
simetría puede ver porque los ocho dicen lo mismo. El universo del barrido son los 312 archivos
`.md` del árbol y está enumerado en `PND-104`, porque afirmar que no hay más desde una búsqueda que
no dice dónde buscó es D-064. Es D-044, D-077 y D-086 en el único lugar donde
ninguna de las tres guardas mira: la prosa del método. Lo encontró tener que tocar la cifra, y queda
dicho que la próxima regla va a volver a pasar por acá.

## No se acepta «la medición existe» como criterio: el contraste, la procedencia y el registro

D-089 (`PND-105` a `PND-115`), y el lote lo pidió el dueño con una línea que es la que lo ordena:
**no aceptes «la medición existe» como criterio.** Son diez hallazgos —nueve del brazo C1 del
experimento A/B al cerrar los veinticuatro peldaños, **veintidós de veinticuatro sin override** (que
la cifra no sea veinticuatro es, él mismo, uno de los hallazgos), y uno que no sale del brazo sino
de un análisis de plataformas de herramientas—, y son **tres** reglas porque a cada uno se le hace
una de tres preguntas: *¿contra qué se contrasta este número, y quién decidió?* es `CQ-22`; *¿este
veredicto es de este trabajo, y sigue existiendo?* es `CQ-23`; *¿este registro puede contestar la
pregunta para la que existe, sobre todo su recorrido?* es `CQ-24`. Entran con **nueve caras**, y en
el mismo cambio `CQ-21` gana su **cuarta**, que es la primera que una regla ya publicada gana
después de haber entrado. El anexo pasa a **cincuenta y dos** reglas (24 de calidad, 28 de
usabilidad) y a diecinueve caras; el catálogo, a `2026.10.17`.

**El caso que midió `CQ-22`, y hay que decirlo entero porque es grande.** El peldaño 19 del brazo
—pruebas de rendimiento en volumen y punto de ruptura— **cerró en verde con su requisito no
funcional incumplido**: p95 de 557 a 911 ms contra un techo declarado de 300, a doscientos
simultáneos. Y la compuerta que lo dejó pasar **tiene razón en lo que mide**: verifica que el recibo
exista, cubra los cuatro flujos y traiga sus umbrales o la imposibilidad escrita. Palabras del
brazo: *«ninguna compuerta de la escalera pregunta si el número pasa»*. Hasta el 2026-11-07 una
escalera de veinticuatro peldaños se podía cerrar **completa**, con todos sus requisitos no
funcionales incumplidos, y cada compuerta teniendo razón una por una.

Tres cosas de este lote no se negocian. **`CQ-22.2`, el umbral con su condición**, es la mitad
estructural y la pidió el dueño explícita: el requisito decía «p95 < 300 ms» y **no decía a qué
concurrencia**, así que el mismo sistema pasa a veinte personas y falla a doscientas; la condición
es una decisión del dueño y no se supone. **`CQ-22.3`, la ausencia declarada que no cierra**, marca
una diferencia que el dueño pidió marcar: para el p95 la imposibilidad escrita es una salida
legítima, porque hay sistemas donde la carga no se puede medir, pero *«No hay respaldos. Ninguno. De
nada.»* —textual en la sección 6 del manual de recuperación del brazo, con el comando de
verificación transcripto, y con el peldaño 20 cerrando en verde— **no puede cerrar un peldaño**. De
ahí el ensayo de **destruir y restituir** del peldaño 20 (`docs/RESTORE_DRILL.md`, con los renglones
contados antes y después y la migración en la que quedó el esquema) y el umbral
`acceptable_data_loss_window`, que **lo contesta el dueño** y nunca el método ni el agente: sin esa
respuesta, un respaldo por hora, uno por día y ninguno son igual de defendibles. Y **la redacción de
`CQ-23.3` es del brazo y no del método**, igual que la de `CQ-21.1` en D-087: *«¿qué archivo de esta
lista no existía antes de empezar? Si la respuesta es ninguno, el verde es de otro»*. No volver a
presentarla como propia.

`CQ-24.1` está redactada **para la familia y no para el campo que la trajo**, porque el patrón
apareció dos veces el mismo día en dos sistemas sin relación: cero de 195 elementos del registro del
brazo con el campo de cierre forzado escrito, contra veintiocho que lo nombran en su prosa y diez
cierres que la prosa declara forzados bajo nueve overrides; y un registro de sólo agregar cuyo campo
de motivo era **constante**, cierto de la primera fila y falso de las tres siguientes. Dos
ocurrencias independientes son una familia. Su corolario vale solo: la lista de nueve overrides de
la retrospectiva **omitía uno**, porque se armó con una búsqueda de la palabra y la prosa de ese
elemento no la usa, que es `CQ-19.3`.

Lo que entra con las tres reglas, como exigencias de su peldaño, y las dos primeras son **rutas
nuevas**: `docs/RESTORE_DRILL.md` (20) y `docs/THIRD_PARTY_EXECUTION.md` (14, el inventario del
código de terceros que el sistema **ejecuta** —no el que importa— con el privilegio de cada entrada
y **una decisión por entrada**, que es el cuidado que el décimo hallazgo trajo escrito); los umbrales
del 19 con su denominador, su veredicto y la condición de cada uno; el error reconstruido del 22,
porque **contar errores no es verlos**; el registro de anti-patrones del 11 diciendo en qué peldaño
nació; y la procedencia del veredicto en el reporte honesto del 12. Los cuatro prompts afectados lo
piden con todas las letras, en una sola redacción inglesa idéntica en los ocho idiomas.

Y lo que este lote **no** promete, escrito en el anexo y en los contratos en los ocho idiomas: que
el número que un proyecto declara sea el que midió, que la condición que un umbral declara sea la
que gobierna el requisito, ni que una fila retroactiva esté marcada con honestidad. Lo que una
máquina mira es la **declaración**; la verdad de la declaración la decide una persona leyendo. Es la
misma frontera que `CQ-21` escribió en su sección: la cifra es mecánica, la verdad de la cifra es
del dueño.

**Y lo que dejó abierto a propósito (`PND-115`), que conviene leer antes del próximo lote de
reglas.** Subir la cuenta del anexo de cuarenta y nueve a cincuenta y dos obligó a mover **noventa y
seis afirmaciones de estado presente a mano**, en los veinticuatro archivos de prosa del corpus que
las llevan, y **ocho ya estaban vencidas**: el párrafo que explica por qué UX-28 es la única regla
que entra en el prompt decía *«las otras cuarenta y siete»* en los ocho idiomas desde D-087.
`PND-104` corrió su barrido **el mismo día que las venció** y no las vio, porque su universo estaba
completo y sus **formas** no —buscó «N reglas» y esta afirmación no lleva el sustantivo—. Es
`CQ-19.3` aplicado al barrido del propio método, y es el dato que `PND-104` no tenía cuando declaró
la guarda como trabajo aparte: el barrido a mano falla por las formas, así que una guarda con un
**registro de formas con su razón** que caiga cuando aparece una forma nueva es más barata que una
que intente entender la prosa. La decisión es del dueño y está en `PND-115` con sus tres salidas.

## Publicación

- **Lo que se afirma de lo publicado se verifica contra lo SERVIDO, por red, y hay una sonda con
  calendario propio** (D-094, `PND-123`, `PND-124`). Es la mitad que faltaba y la midieron dos
  roturas del propio sitio, una por cada cara de «servido no es publicado»: el 2026-10-24, el
  `.htaccess` del portal **commiteado y desplegado en verde** que el transporte excluía y nunca
  llegó al servidor; y el 2026-11-08, un script que **el hospedaje inyecta** en 454 bytes después de
  `</body>` en las ochenta y cuatro páginas publicadas, que nadie commiteó y que `build/terceros.mjs`
  no podía ver —dijo «0 hallazgos» esa misma mañana, y era verdad, porque lee el **árbol**—. La sonda
  (`node build/sonda_publicado.mjs`) va **de la red al árbol**: le pide las páginas a producción, les
  **resta las inyecciones que el inventario declara** y exige que lo que quede sea byte a byte el
  archivo del árbol; que ninguna página servida ejecute un host que el inventario no declare; y —al
  revés— que una inyección declarada que **ya no aparezca** también caiga, porque una declaración que
  dejó de ser cierta es la copia vencida de siempre. No va en `build/build.mjs` y no va a ir: la
  construcción corre sin red. Va en el paso de publicación y en `.github/workflows/sonda.yml` con
  **cron semanal**, porque lo que vigila **cambia sin un commit**. Y lo que la sonda no ve —lo que un
  script agrega en tiempo de ejecución— lo contesta `node tests/e2e_produccion.mjs` en un navegador
  de verdad (`CQ-21.1`), donde un host ajeno **no** es automáticamente un fallo: lo que se exige es
  que esté **declarado**.
- **Un tercero que el hospedaje impone se declara como impuesto, y es una columna del dato**
  (D-094). `vendor/terceros.json` lleva `provenance` —`chosen_by_the_method` o
  `imposed_by_the_hosting`—, y la entrada impuesta trae lo que de ella sí se puede declarar: el
  bloque **transcripto** desde producción y no tipeado, su tamaño **derivado** del bloque, qué
  metadatos manda, y tres hechos como campos —el método no lo escribió, no lo sirve y no puede
  impedirlo—. La comprobación `[F]` de `build/terceros.mjs` exige uno más, que es el que distingue
  **declarar** de **aceptar para siempre**: si el método no puede impedirlo, la decisión tiene que
  nombrar su **salida** con el criterio para verificarla. Sin esa columna, un inventario cumple la
  regla por la forma y la incumple por el fondo.

- **La distinción entre el método, el protocolo y la herramienta se escribe arriba, en el README**
  (D-059, D-063, PND-022). El método es qué hacer en qué orden, qué exigirle a quien construye y
  cómo saber que entregó completo, y se sigue con cualquier asistente o con lápiz y papel; el
  protocolo es un contrato para que una interfaz sea navegable por un agente y por una persona con
  la misma dignidad; la herramienta implementa el método y habla el protocolo. Va en una sección
  propia arriba de `README.md` y de los ocho `docs/<idioma>/README.md`, antes de la tesis. El
  argumento de neutralidad **se publica medido**, con el comando que el lector corre contra el
  archivo servido, nunca como declaración del autor; si algún día el dato dejara de sostenerlo, se
  corrige el dato y no el párrafo.
- **En la portada del portal ese párrafo NO va, y la razón está medida** (D-063, PND-051). El
  2026-10-26 se escribió, se horneó en los diez idiomas de la interfaz y **se descartó sin
  publicar**, porque la portada ya contesta la pregunta práctica donde el lector aterriza: dice
  «Neutral respecto de la herramienta» tres veces —una en la tira del encabezado, sobre el
  pliegue—, tiene la pregunta frecuente «¿Necesito Forge o NAC3?» y la frase «el peldaño existe sin
  Forge». La entrada que lo pedía afirmaba que la distinción «no está escrita en ninguna parte» y
  era falsa, comprobable con una orden de dos segundos. **Antes de escribir un párrafo para una
  portada se le pregunta a la portada**, y el criterio es ése: un documento se puede permitir un
  párrafo cuidadoso arriba, porque el lector llega dispuesto a leer con cuidado; una portada
  contesta la pregunta donde la pregunta se hace. Lo único que faltaba era la **taxonomía** —nombrar
  las tres naturalezas como tres—, y eso vive en el README.
- **Una palabra de la portada se unifica contra el corpus de ese idioma, y la divergencia se
  registra** (D-072, PND-026 a PND-034, PND-060). Cuando la interfaz de la portada usa dos palabras
  para la misma cosa —el defecto que UX-24 prohíbe adentro de un sistema—, se elige una sola, y el
  desempate **no** es la mayoría dentro de la página (hubo tres empates exactos) sino **el corpus
  publicado de ese idioma**, que es el documento que el lector abre al clic siguiente; medirlo
  invirtió tres decisiones del alemán. Dos excepciones escritas: si una de las dos formas es
  semánticamente equivocada gana la correcta aunque el corpus prefiera la otra —`offener Posten` es
  una factura impagada—, y el **hindi y el árabe no tienen corpus** (son ocho contra diez idiomas de
  interfaz), así que ahí el criterio es la mayoría en la página y la palabra del título, y se dice
  que es más débil. Y la mitad que vale: cuando la forma elegida no es la que el corpus usa, **el
  corpus no se toca de callado** —se registra con su cuenta y lo decide el dueño—, porque es un
  cambio del método y no del portal.
- **Una cifra escrita en la portada se deriva del dato publicado, y la guarda que lo exige vive en
  el repositorio del portal** (D-086, PND-100). La trajo el dueño preguntando si todo estaba servido
  en producción: la interfaz de datos contestó bien y la portada contestó mal. La tabla de material
  decía «las 45 reglas» en las ocho filas de idioma de las diez portadas —ochenta celdas— cuando el
  dato publicado declara `counts.rules = 48`. No la rompió nadie: se venció sola, el 2026-10-27 con
  D-070 y el 2026-11-01 con D-078. Es la familia de D-044, D-067, D-074 y D-077 —dos copias de un
  hecho, una que se actualiza sola y otra que no— y lo nuevo es **dónde** vivía la copia: en el
  repositorio del portal, que es el único árbol donde ninguna guarda del método puede mirar, y en la
  primera página que ve un lector. La regla: el número de una celda tiene que ser el que el catálogo
  **espejado** en `yujin.app/urazuke/api/gates.json` declara para esa colección, y **qué colección es
  sale del documento que el enlace nombra**, nunca de una lista de palabras en ocho idiomas. Vive
  como chequeo 11 de `build/verify-urazuke-homes.mjs`, en el repositorio del portal, que es el
  programa que su despliegue ya corre desde D-060, con seis mutaciones nuevas en
  `redproof-urazuke-homes.mjs`; ninguna escribe un número. Tres cosas no se negocian: **no haber
  podido mirar es rojo** (sin catálogo espejado, ilegible o sin `counts`, cae diciendo eso, que es
  D-057); una cifra que la guarda **no sabe** comprobar es un fallo y no un permiso —o el documento
  se mapea a una colección del dato, o entra al registro de exenciones con su razón—; y un registro
  que ya no aplica también es un fallo, porque un mapa que no empareja con nada imprime un verde sin
  haber comprobado nada. Consecuencia dicha donde se lee: el día que entre la regla 49, el
  `gates.json` nuevo que el método commitea en el portal **pone en rojo el despliegue del portal**
  —el sitio entero— hasta que la cifra se arregle y las portadas se regeneren con
  `node build/prerender-urazuke.mjs`. Es lo mismo que D-074 registra para el mapa del sitio y es
  correcto. Lo que la guarda **no** promete: las cifras deletreadas de la prosa de la portada
  («veinticuatro peldaños», «ocho estaciones», «ocho idiomas») las lee una persona; medidas contra el
  dato el 2026-11-02 en el catálogo castellano, las tres coinciden.
- **La portada del protocolo sí tiene fuente, y creer que no la tenía fue un defecto propio de
  medición** (PND-036 refutado el 2026-10-27, PND-052, D-064). `yujin.app/nac-spec/` vive en
  `yujinapp/nac-spec` —otra **organización** de GitHub, distinta de `pkuschnirof/nac-spec`, que es el
  repositorio de la especificación—, con su flujo `Deploy nac-spec to yujin.app/nac-spec/` y su
  comprobación en vivo después del `rsync`. El enlace de vuelta a Urazuke lo escribió el commit
  `c64fcf2` y lo publicó la corrida `40384271448`: el `Last-Modified` de las 19:10 UTC que se citó
  como prueba de que la página «cambia sin dejar rastro» era la hora en que esa corrida terminó.
  La entrada original había buscado en cuatro árboles y ninguno era el que correspondía; en el
  portal encontró el **fósil** de una mudanza —el espejo vivía antes en `rpaforce/yujin.app/nac-spec/`
  y el propio flujo lo dice— y lo leyó como ausencia. De acá sale la regla de abajo.
- **Una ausencia se registra enumerando el universo buscado, nunca desde una búsqueda que falló**
  (D-064, PND-052). «No lo encontré donde miré» no es «no existe». Una entrada que afirme que algo
  no existe —un archivo, una fuente, una mención, un repositorio— lleva **el universo sobre el que
  corrió la búsqueda y por qué esa enumeración es completa**; si el universo son repositorios, se
  enumeran por su **remoto** (`git remote get-url origin`) y no por el nombre de la carpeta, que es
  lo que hizo caer a PND-036. Es la segunda forma del mismo defecto en dos días: D-063 ya pedía el
  comando y la cuenta en vez de la frase, y acá el comando estaba, la cuenta estaba, y el universo
  era el equivocado.
- Nombre: Urazuke (D-014). No se traduce; el subtítulo sí.
- Idiomas (D-013): castellano como fuente de verdad (`docs/`); **el método declara sus propios
  idiomas** y no los hereda de la lista de ningún protocolo —la lista vive una sola vez, en el dato
  publicado, en `languages.prose_versions`, y la prosa dice «los ocho idiomas que el método declara
  por su cuenta» en los dieciséis lugares donde la afirmación aparece (D-067, PND-019)—; las otras
  siete versiones
  en `docs/<idioma>/` (en, pt, fr, de, it, ja, zh), cada una con README, documento principal,
  referencias, veinticuatro contratos, camino evolutivo-correctivo, las dos partes del manual-curso, el documento sobre la capacitación del junior, el Anexo H y la hoja de las veinticinco preguntas para el proveedor (`PREGUNTAS_AL_PROVEEDOR.md`, D-061). Un cambio en el castellano se replica en las
  siete traducciones en el mismo commit. Un documento nuevo del corpus, además, entra al arreglo
  literal de `build/build.mjs`: si no está ahí, existe y no se publica.
- **Lo que queda fuera del corpus traducido va en inglés** (D-051), que es el idioma canónico de la
  profesión, y traducir para que un usuario final entienda mejor es responsabilidad de quien
  consume. Hoy eso aplica al nivel de datos de las compuertas (`gates/`, `docs/html/api/gates.json`),
  al índice de la interfaz (`docs/html/api/index.json`) y a `docs/COMPUERTAS.md`. Los documentos que siguen en castellano por ser voz del autor o fuente
  primaria —`DECISIONES.md`, `EVALUACIONES_DE_IA.md`, `PLAN_CURSO_MENTORING.md`, `docs/PENDING.md`,
  `docs/practica/`— quedan explícitamente fuera de esa regla hasta que el dueño decida otra cosa.
- Los clientes están anonimizados: "la Obra Social" (con "el Autorizador") y "la Asociación"; sus
  sistemas, "Autorizaciones" y "Kikan". **Los nombres reales no se escriben en este repositorio**,
  ni en los documentos ni en los mensajes de commit. Las rutas locales de los repositorios de
  origen tampoco.
- Licencia: CC BY-SA 4.0 (`LICENSE`). Gobernanza: `CONTRIBUTING.md` + `.github/CODEOWNERS`;
  `main` protegida (pull request + aprobación de un propietario).
- Presentación pública: `yujin.app/urazuke` vive en el repositorio `pkuschnirof/rpaforce`, en
  `yujin.app/urazuke/`: landing con i18n propio (diez idiomas de interfaz), el extremo canónico
  de la API en `yujin.app/urazuke/api/` (lo que una herramienta pide por red) y la copia de
  `docs/html/` en `yujin.app/urazuke/docs/` (que arrastra su propia copia de `api/`). El push a
  `main` de ese repositorio despliega a producción.
- **La copia ya no se hace a mano** (D-052): el trabajo `publicar` de
  `.github/workflows/compuertas.yml` la hace solo en cada fusión a `main`, después de que las
  verificaciones queden verdes, y espeja `docs/html/` sobre los dos destinos de arriba. Lo que el
  método dejó de generar desaparece del portal y queda nombrado en el registro de la corrida. La
  credencial es una clave de despliegue del repositorio del portal, guardada como el secreto
  `PORTAL_DEPLOY_KEY` de este repositorio: alcanza a ese repositorio y a ningún otro, y se revoca
  desde sus ajustes. Si el secreto falta, el trabajo falla diciéndolo; no se saltea en silencio.
  La compuerta humana es la de siempre: `main` protegida, con pull request y aprobación de un
  propietario.
- **La interfaz de datos publica CUATRO archivos y uno es su índice** (D-056, D-074):
  `gates.json`, `prompts.json`, `labels.json` y `index.json`, que es **generado**
  (`node build/index_api.mjs`) y no se edita a mano. Cuántos son no se escribe en ninguna prueba:
  la lista vive una sola vez, en `RECURSOS` de `build/index_api.mjs`, y las pruebas que necesitan
  la cuenta la sacan de ahí. El índice declara, por recurso, la dirección canónica absoluta, el tipo de medio, el tamaño,
  el nombre del campo de versión con su valor, la huella que ese recurso declara con su algoritmo y
  su forma canónica, y el puntero al registro de versiones que vive en este repositorio. **No lleva
  versión ni huella propias**, a propósito: es un directorio, no un catálogo, y una huella propia
  obligaría a subir una tercera línea de versión que nadie declara (D-053). Lo que lo hace confiable
  no es su identidad sino que sea **comprobable**: cita la huella de cada recurso, y un consumidor
  que baja el recurso y la recalcula descubre solo que el índice está viejo. La cadena lo exige en
  las dos puntas, porque un índice que cita una huella vieja es peor que no tener índice.
- **La configuración del servidor de la interfaz vive un nivel arriba del espejo** (D-056):
  `yujin.app/urazuke/.htaccess` en el repositorio del portal, no adentro de `api/`, porque la
  publicación **vacía** `docs/` y `api/` en cada fusión y se llevaría la configuración puesta
  adentro. Es la que hace que `/urazuke/api/` conteste con el índice en vez de 403, que una
  herramienta de navegador pueda leer la interfaz (CORS) y que la respuesta diga cuánto vale la
  copia (`Cache-Control`). El trabajo de publicación **se niega** si aparece un `.htaccess` dentro
  de lo que vacía y **avisa** si falta el de arriba. Comprobación repetible, a mano:
  `node build/api_headers.mjs`.
- **Poner la configuración ahí era necesario y no suficiente, y la guarda sólo afirma lo que
  verificó** (D-057). Medido el 2026-10-24: el archivo quedó donde el vaciado no llega, se commiteó
  en el portal, el despliegue del portal cerró **en verde** y producción seguía con las siete
  comprobaciones de `api_headers.mjs` en rojo, porque el paso de copia de ese despliegue excluía
  `.htaccess` **sin anclarlo a la raíz** y descartaba también los anidados. De ahí dos reglas. La
  guarda de arriba dice que el **archivo** está en el repositorio del portal —que es lo único que
  mira—, y no que el servidor lo tenga puesto. Y la publicación, después de empujar, **le pregunta a
  producción** si la interfaz se puede consumir, con ese mismo `api_headers.mjs`: avisa y no frena,
  porque la configuración es del portal, pero una publicación ya no cierra diciendo que todo está
  bien cuando la interfaz publicada no se puede leer. Es la misma lección que el guardián de línea
  de comandos, en otra escala: un verde de un paso que no hizo nada no es un verde, y la forma de
  saberlo es exigir la salida medida, no el código de salida.
- **La publicación se verifica contra producción, y el chequeo dice qué vio** (D-054): después de
  empujar, `node build/portal_verify.mjs` pide los cuatro archivos al extremo canónico —la lista sale
  de la que el índice declara, no de una constante suya— y separa tres
  situaciones que antes salían con el mismo texto: la huella coincide (verde), producción contesta y
  sirve **otra** huella (aviso, y dice cuál: eso sí es el despliegue del portal, que es otro flujo y
  puede estar corriendo), o no se pudo leer producción (**rojo**, con el código HTTP o el error de
  red a la vista). Al índice, que no tiene huella propia, se le exige otra cosa con el mismo
  vocabulario de tres estados: que cite las huellas vivas. El rojo dice que la publicación ocurrió y
  falta la evidencia, no que el método
  publicó mal; y conviene saber, para leerlo, que el host del portal tiene documentado en su propio
  flujo que rechaza conexiones del runner de GitHub. A mano, en dos segundos:
  `node build/portal_verify.mjs --rondas 1`.
- **Un recurso nuevo de la interfaz de datos deja el despliegue del portal en rojo hasta que el
  mapa del sitio se regenere, y eso es correcto** (D-074, `PND-011`). Medido el 2026-10-28, al
  publicar el cuarto archivo: el trabajo de publicación espeja `docs/html/` y **no toca el mapa
  del sitio**, que vive en el repositorio del portal, así que la comprobación 8 de
  `verify-urazuke-homes.mjs` pidió las noventa y nueve direcciones que el método publica, el mapa
  llevaba noventa y ocho y el despliegue —el del sitio entero— se negó nombrando la que faltaba.
  No es un defecto de esa compuerta: es la regla «servido no es publicado» funcionando. El arreglo
  es siempre del lado del portal y **en el generador, nunca en el verificador**:
  `node build/prerender-urazuke.mjs`, que descubre el mapa del disco, más su commit. Queda dicho
  acá porque el siguiente recurso lo va a volver a pasar y el rojo aparece en otro repositorio,
  media hora después de una fusión que cerró en verde.
- **Lo que el disparador no hace**: tocar la landing. Un documento nuevo se publica y
  queda accesible por su URL, pero no aparece enlazado hasta que alguien lo agregue al índice y al
  i18n de la landing, que viven en el repositorio del portal. Desde el 2026-10-24 eso no pasa en
  silencio **del lado del portal**: su verificador (`build/verify-urazuke-homes.mjs`, con su prueba
  en rojo en `build/redproof-urazuke-homes.mjs`) **falla** si un documento del disco no está
  enlazado desde ninguna de las diez portadas —servido no es publicado— y si al mapa del sitio le
  falta o le sobra una dirección; el mapa ya no se escribe a mano, se descubre del disco.
  **Y desde el 2026-10-26 ese verificador tiene quien lo invoque, en cada despliegue del portal**
  (D-060, PND-038, cerrado): hasta ese día existía, estaba bien escrito y **no lo corría nadie**
  —el despliegue del portal corría la guarda del `.htaccess` y nunca éste—, así que la única defensa
  contra un huérfano era que alguien se acordara de correr un programa a mano. El paso nuevo hace
  que el despliegue corra el verificador y las tres pruebas en rojo, y **exija la línea que cada
  programa imprime**. El pendiente se cerró por el **efecto y no por el commit**: se había cerrado
  con el arreglo en la máquina, se reabrió el mismo día porque eso no es un efecto en producción
  (D-057), y cerró cuando la corrida `40400804428` dejó las cuatro líneas en el registro de un
  despliegue real. El paso instala **sólo `cheerio`**, que es la única dependencia que esos cuatro
  programas usan: `sharp` está en el manifiesto de `build/` y no lo toca ninguno, y un módulo nativo
  en el camino crítico del despliegue del sitio entero, para algo que no se usa, es superficie de
  falla regalada. Consecuencia, dicha donde se
  lee: una portada que deje de pasar frena ese despliegue, que es el sitio entero; es lo que la
  regla 4.11 de su contrato pide y el arreglo es siempre un enlace en la portada. Las dos pruebas
  nuevas son las que hacen que el arreglo se quede: `redproof-arbol-propio.mjs` exige que la prueba
  en rojo mutile **el árbol donde vive** (estaba clavado a una ruta de una máquina y contaba las
  claves de otra copia, PND-037) y `redproof-sitemap-eol.mjs` exige que el mapa regenerado sea el
  mismo archivo con los dos finales de línea.
- **Y desde el 2026-10-26 tampoco pasa en silencio del lado del método** (D-058, PND-025). El
  trabajo de publicación, después de clonar el portal y **antes** de la copia —el único momento en
  que los dos árboles están juntos—, contrasta los documentos que el método publica contra los que
  la portada enlaza y los que el mapa del sitio lleva, y **avisa** nombrando a cada huérfano:
  `node build/portal_orphans.mjs --portal <árbol del portal>`. Separa tres situaciones por
  documento (enlazado / enlazado pero fuera del mapa / servido y sin ningún enlace) y una cuarta
  que es del chequeo entero: no haber podido mirar —falta el árbol del portal, la portada
  principal, el mapa, o no hay nada generado— es **rojo y no verde**, porque decir «cero
  huérfanos» sin haber mirado es el defecto de D-057. Los huérfanos avisan y no frenan (es la
  severidad de UX-03, y el índice de la landing es del otro repositorio); lo que frena es no haber
  podido mirar. Hizo falta por algo que se midió al escribirlo: la mitad del portal existía y **no
  la corría nadie**, porque su flujo de despliegue no la invoca.

## Las compuertas como datos (`gates/`)

D-050: el método es el dueño de la definición mecánica de las compuertas (qué artefacto tiene que
existir en cada peldaño, qué tiene que decir, con qué estrategia se verifica) y la publica en
`docs/html/api/gates.json`; Yujin-Forge es consumidor, igual que con los prompts. La fuente es
`gates/`, mantenida **a mano** porque es datos y no prosa: `catalog.json` (la versión declarada),
`schema.json` (el esquema, que el validador interpreta), `evaluators.json` (el vocabulario cerrado
y append-only), `steps.json` (24 peldaños), `stations.json` (N0 a N7), `heuristics.json` (las 49
reglas del Anexo H, seis de ellas con caras) y `adapters.json` (las familias de frontend y los umbrales).
`baseline.json` es el congelado de lo que la herramienta tenía compilado el día del cambio: es la
referencia del test de diferencia cero y **no se edita** (la única excepción escrita es D-055, y
fue del dueño). Su cabecera guarda la procedencia —repositorio y commit de origen— y por eso el
archivo **no se publica**: es el recibo de la diferencia cero, no parte de la API.

Reglas que no se negocian, y que el validador hace cumplir (`node build/gates_validate.mjs`):

- **La base no se edita.** Una entrada sin `since_schema` viene del congelado y tiene que seguir
  siendo idéntica. Un requisito nuevo entra como entrada **nueva** con su `since_schema`. Si de
  verdad hay que cambiar un requisito existente, es un cambio del método y va con su decisión.
  Pasó una sola vez (D-055, autorizada por el dueño y acotada a dos textos): cuando se edita, se
  edita **en sincronía** con el congelado, para que la diferencia cero siga siendo demostrable.
- **Una sola copia de cada texto.** El enunciado de las reglas y de las caras vive sólo en el Anexo H;
  `heuristics.json` lleva el puntero (`statement_source` para la ruta, una vez, y `section` +
  `row` por regla) y el build **extrae** el texto de `docs/en/ANEXO_HEURISTICAS.md`, que es la
  versión que se publica. El validador rechaza un enunciado transcrito, una severidad que no
  coincida con el anexo y una regla del anexo que la compuerta no tenga.
- **El castellano sigue siendo la fuente de verdad del anexo.** La construcción contrasta las dos
  versiones y falla (`E_ANEXO_TRADUCCION`) si no llevan las mismas reglas, las mismas severidades
  y el mismo agrupamiento por familia. Lo que **no** se verifica por máquina, y queda dicho, es si
  la redacción inglesa sigue diciendo lo que dice la castellana.
- **Ids append-only.** Peldaños, estaciones, reglas (`CQ-*`, `UX-*`) y nombres de evaluador se
  agregan: no se reciclan, no se renombran, no cambian de significado.
- **Nada inventado.** Un umbral que el dueño no declaró se publica con valor nulo y
  `declarado: false`. Los únicos dos que el anexo declara son 300 líneas por archivo y 40 por
  función.
- **La versión.** `catalog_version` la declara el método a mano (hoy `2026.10.16`); el archivo
  publicado viaja con una huella `sha256` del contenido canonicalizado que el consumidor
  **recalcula**. El identificador de git es informativo: se calcula antes de guardar, así que
  siempre nombra al cambio anterior al que lo contiene.
- **Una versión es un contenido, y uno solo** (D-053). Cualquier cambio en una clave cubierta por
  la huella **sube la versión**, aunque no cambie ningún requisito; una regeneración que sólo
  reescribe `generated_at` no cambia nada cubierto y la deja quieta. Cada versión registra en
  `catalog.json#changelog` la huella que produjo; el registro es append-only y **una huella ya
  publicada no se edita** (hay un test que congela la de `2026.10.1`). La publicación se niega
  (`E_VERSION`) cuando la huella del contenido no es la que la versión tiene registrada: es lo que
  obliga a subirla en vez de confiar en que alguien se acuerde. El registro no viaja en el
  publicado, así que anotar una entrada no cambia la huella que esa entrada anota.
- **El idioma de cada texto se declara, y la declaración es verdad** (D-053). El publicado es
  **bilingüe**, porque la base congelada no se traduce: decir `languages.data: "en"` hacía que un
  consumidor que confiara le mostrara castellano a un lector inglés. `languages.data` dice `mixed`
  y `languages.text_language` lleva la regla **aplicable sin leer el texto**: dentro de `tramos`,
  `steps`, `stations` y `loop_entry` un texto es castellano salvo que su nodo o alguno que lo
  contenga declare `since_schema >= 2`; todo el resto es inglés. La construcción exige que **todo**
  texto que la regla llama castellano esté literal en el congelado y que ninguno de los que llama
  inglés se lea como castellano (`E_IDIOMA_DECLARADO`). La declaración también dice lo que el
  consumidor tiene que hacer: leer el `id` opaco y sacar el texto de su propio catálogo.
- **El nivel de datos está en inglés y en ASCII puro** (D-051): nombres de campo, enumeraciones y
  prosa explicativa de `gates/`, el publicado `gates.json` y el documento generado. Es lo que no
  está traducido, y lo que no está traducido va en el idioma canónico de la profesión; traducir
  para el usuario final es trabajo del consumidor. **La excepción es la base congelada**: su texto
  sigue en el castellano en que quedó congelado y el campo `tramo` conserva su nombre, porque la
  base no se edita. Hay un test que lo exige, para que nadie «termine de traducir» por encima de
  la diferencia cero.
- **El nivel de datos no nombra ninguna herramienta ni ningún protocolo** (D-055). Ni los propios
  (la herramienta, el protocolo de navegación) ni los de terceros, ni por su nombre, ni por un
  comando, ni por un identificador de compuerta `G<n>`, ni por una ruta de archivo. El motivo no es
  pudor: el método publica esta definición para cualquier consumidor, y una herramienta nombrada
  adentro del dato se lee como una dependencia que no existe. `tests/gates_neutralidad.test.mjs`
  recorre el payload de las fuentes, los dos archivos de compuertas y prompts y el documento
  generado contra una lista cerrada, y verifica que cada patrón detecte su propio caso. El
  catálogo de textos tiene su propia guarda, en su propia prueba y con su alcance dicho, porque
  lo que publica es **prosa** y no nivel de datos (D-074). La **prosa** del método sigue
  comparando herramientas por su nombre a propósito (Parte E, manuales de práctica): ahí es
  información para el lector. Las familias de frontend de `adapters.json` también siguen, porque
  son el alcance de una regla y no el endoso de una herramienta.
- **El contrato con el consumidor se declara, no se adivina**: `schema.json` lleva los nombres de
  campo de la configuración de proyecto (`project_config`), el vocabulario de veredicto
  (`enums.verdict`) y las situaciones de una regla, y el validador exige que el registro de
  apagado sea el mismo en el catálogo y en la configuración que lo consume.
- **La huella no deja claves en el limbo.** Toda clave del publicado está cubierta por
  `hash_covers` o excluida en `hash_excludes`, y el validador lo verifica (`E_HUELLA`): una clave
  que no esté en ninguna de las dos viajaría sin protección. Desde `2026.10.6` el **resumen de
  cantidades** (`counts`) y la clave `what` están **cubiertos** (D-067, PND-010): eran las dos
  únicas del publicado que podían cambiar sin romper la verificación, y un resumen de cantidades
  que puede mentir es peor que no tener resumen —una herramienta que lo usa para comprobar que
  terminó de leer aceptaría en silencio un archivo truncado—. Lo que la huella cubre se arma en
  `armarContenido()`, que es el contenido que se canonicaliza: agregado después, el validador lo
  rechaza diciendo que cubre una clave que el publicado no tiene.
- **Lo que un proyecto fija se declara, y la procedencia también** (D-068, `PND-055`). Un proyecto
  fija el par `catalog_version` + huella y lo mantiene hasta el final: subir de versión en medio de
  un proyecto **reabre** un peldaño que ya se había cerrado, y la decide el dueño, nunca la
  herramienta. Eso vive en `gates/schema.json#pinning`, se publica y está **cubierto por la
  huella**, porque lleva requisitos: declara qué registra y contra qué contrasta el consumidor, que
  cuando no coincide es rojo diciendo cuál de los dos se movió —nunca un re-fijado silencioso a lo
  que el servidor sirva hoy—, y que **está prohibido fijar a una identidad interna que el método no
  puede nombrar**. Esto último se escribió medido: una herramienta que ya fijaba, y fijaba bien,
  fijaba contra el identificador de su catálogo compilado, que no es una `catalog_version` y no
  figura en ningún registro. Y para que el diferencial de un upgrade sea computable, cada entrada
  agregada después del congelado declara `since_version` —la versión publicada en la que entró—; una
  entrada de la base **no** declara ninguna, porque está en todas. `since_schema` no alcanza: sólo
  separa la base de todo lo agregado. La prosa lo nombra en la Parte A y en el contrato del peldaño
  2, en los ocho idiomas, y `tests/version_fijada.test.mjs` lo exige por el token inglés
  `catalog_version`, que es lo que viaja idéntico; lo que ninguna prueba de acá puede verificar es
  si una herramienta **cumple** la obligación: eso se mide en su repositorio.
- **Cada versión declarada tiene su dirección, y lo que la dirección promete es el contenido que su
  huella cubría** (D-073, `PND-008`, `PND-009`). La dirección viva sirve siempre lo vigente, así que
  quien la apunta se actualiza en silencio; desde el 2026-10-27 hay además una carpeta por **recurso**
  —y no por versión, porque cada recurso declara su propia línea— con un archivo por versión publicada
  (`docs/html/api/gates/2026.10.10.json`), **sin purga**, y el índice declara la base, la vigente y la
  lista entera, extraída del registro. Las catorce versiones ya publicadas se **recuperaron** de la
  historia de `main` y verifican contra la huella que su entrada anota. Lo que se promete es el
  contenido cubierto y **no los bytes** (`generated_at` queda fuera de la huella a propósito), y para
  una versión vieja llega hasta donde llegaba **su** huella: `2026.10.1` a `2026.10.5` no cubren `what`
  ni `counts`, y eso no lo arregla una versión posterior. La regla que deja, y se midió caro: **el
  nivel de datos declara caminos RELATIVOS; la dirección absoluta la declara sólo el índice**, porque
  el README publica en los ocho idiomas un comando que cuenta las menciones del alojamiento sobre el
  archivo servido y afirma que da cero — una absoluta adentro de `gates.json` habría dejado falsa una
  afirmación medida y publicada, y la prueba de neutralidad la rechazó antes de que pasara. En el mismo
  cambio, la frase que dice **qué protege la huella y qué no** —auto-consistente, detecta el truncado y
  la edición a mano, no protege contra un adversario que controle el alojamiento, y **no hay firma
  criptográfica, que es una decisión escrita y no un olvido**— se movió al `what` de los recursos,
  que es donde la huella la cubre; vivía sólo en el índice, que no lleva huella propia, así que viajaba
  sin protección. Va en **una sola copia** y la prueba exige la misma cadena byte a byte en todos los
  recursos que el índice declara, más el índice: un recurso nuevo que no la lleve cae sin que nadie
  tenga que acordarse de agregarlo a una lista.
- **Un puntero que el dato publica tiene que resolver, y una dirección que publica tiene que poder
  bajarla una máquina** (D-069, `PND-056`). Lo trajo el **consumidor**, el mismo día que implementó
  la obligación de arriba: la cláusula que le decía contra qué contrastar apuntaba a
  `version_scheme.version_ledger`, que no es una clave del publicado —vive sólo en las fuentes—, y
  el índice declaraba del registro de versiones una sola dirección, la página del blob, que ese
  alojamiento sirve como HTML (284.852 bytes de HTML contra 11.386 de JSON en la cruda), así que
  para bajarlo había que **derivar** la dirección, y una dirección derivada es una dirección
  inventada. Ahora el índice declara `version_ledger.url` —la página que lee una persona— y
  `version_ledger.fetch_url` —el archivo que baja una herramienta—, las dos exigidas por su
  verificador; la cláusula es autocontenida y las nombra. La regla que deja:
  **un camino de clave que un texto publicado nombra resuelve en el publicado**, o está en un
  registro de punteros cruzados con su razón; `build/punteros_publicados.mjs` +
  `tests/punteros_publicados.test.mjs` lo exigen, con quince rojos deliberados y el paso del flujo
  que exige la línea medida. **Y la regla vale también para un enum, que es la forma que la guarda
  no sabía ver** (D-071, `PND-059`): `2026.10.8` publicó el parámetro de UX-28 diciendo «One of
  communication_depth» y esa clave no existía en el publicado —medido: de los tres valores, un
  consumidor podía recuperar **uno**—, y la guarda dijo «0 hallazgos» con razón, porque sólo
  reconocía caminos **con punto**. Ahora un campo que dice «uno de \<enum\>» lo nombra por un camino
  que resuelve, el publicado lleva `project_config.enums` con la lista **derivada** de la única copia
  de las fuentes, y la regla es simétrica: un enum publicado que ningún campo nombra también es
  hallazgo. Es el cuarto desvío propio del proyecto y el único cometido **un día después** de
  escribir la regla que lo prohíbe. Y el alcance exacto de la otra regla, porque acá se usó: la huella de una
  versión **no se edita una vez que esa versión se sirvió**; `2026.10.7` se corrigió antes de
  publicarse, y subir a `2026.10.8` habría dejado registrada una versión que nadie puede pedir
  nunca.
- `docs/COMPUERTAS.md` **se genera** (`node build/gates_doc.mjs`), **en inglés**, y la construcción
  falla si lo que hay en disco no coincide con los datos. No se edita a mano. Queda fuera del
  corpus traducido: es documentación de herramienta (D-051), y su HTML se marca `lang="en"`.
- `build/gates_reference.mjs` es el evaluador de referencia del grupo de heurísticas: la semántica
  del veredicto, ejecutable, con el fixture de violaciones deliberadas en `tests/fixture/`.

## El catálogo de textos por identificador (`labels/`)

D-074 (`PND-011`), bloqueante de la auditoría externa. El archivo de compuertas le dice al
consumidor, y con razón, «no imprimas estos textos, leé el identificador opaco y sacá el texto de
tu propio catálogo», y hasta el 2026-10-28 el método **no publicaba ningún catálogo de donde
sacarlo**: lo único legible por máquina era justo lo que pedía no imprimir, así que la instrucción
era correcta y no se podía cumplir, y lo que dejaba en la práctica era que cada herramienta se
escribiera sus propias traducciones de los títulos del método. `docs/html/api/labels.json`
(`build/labels_api.mjs`) lo cierra: el título de los veinticuatro peldaños, el título de las ocho
estaciones, el enunciado de las cincuenta y dos reglas del Anexo H y, desde D-078, el enunciado y
el nombre corto de cada una de las diecinueve caras, en los ocho idiomas de la prosa. Ciento veintidós
identificadores por idioma, 976 cadenas. `labels/catalog.json` se mantiene
**a mano**, igual que los otros dos, porque es la identidad de lo publicado: `labels_version` (hoy
`2026.10.3`) y el registro de huellas, con las mismas reglas que el catálogo de compuertas (D-053).

Lo que no se negocia de este recurso. **Ni una cadena se escribe ahí**: se **extrae** de la prosa,
que es el mismo mecanismo que ya resolvía el enunciado inglés de las reglas, y hay una prueba que
exige que cada una de las 976 aparezca **literal** en el documento del idioma del que dice salir. Es
la prueba que importa, porque el riesgo propio de un catálogo de textos es volverse una segunda
versión del método que divergue de la primera sin que nada caiga; y es la que hace que el archivo no
se pueda «completar a mano» cuando a un idioma le falta algo: si falta, **no se publica nada**. Es
**un** recurso y no ocho archivos por idioma, como pedía la especificación original, porque el
método ya replica un cambio del castellano en las siete traducciones en el mismo commit (D-013), así
que las ocho se mueven siempre juntas y ocho líneas de versión serían ocho copias de un solo hecho.
Y es UTF-8 y **no** ASCII puro, igual que el corpus de prompts y por la misma razón: el texto de la
prosa viaja tal cual. Lo que sí es inglés y ASCII (D-051) es lo que el archivo dice *sobre* los
textos —`what`, `scope`, las notas—: un campo que explica el dato es nivel de datos; un texto
extraído de la prosa es prosa. De ahí que la guarda de neutralidad de este recurso viva en su propia
prueba y con su alcance escrito, y no adentro de la del nivel de datos.

Lo que queda **afuera** está declarado en `scope`, con su razón y su medición, adentro de la huella:
el vocabulario de evaluadores, cuya descripción es nivel de datos y existe en un solo idioma
—traducirla sería escribir texto nuevo ahí—; y las preguntas de verificación de cada peldaño,
porque la lista que el dato declara y la que la prosa del contrato lleva **no son la misma**: cero
de veinticuatro peldaños coinciden en cantidad y la prosa es la más larga en todos, así que
emparejarlas por posición las etiquetaría mal. Esa medición se **reproduce** en una prueba, para que
la exclusión no se vuelva falsa sola.

Los idiomas **no se escriben acá**: se derivan de `languages.prose_versions` (D-067). Se publican
ocho porque son los que tienen prosa, y un idioma sin prosa no tiene texto que extraer; el día que
`PND-016` lleve el corpus a diez, el catálogo publica diez sin tocar una línea del programa. El
recurso lo dice de frente en `languages.note`, nombrando la diferencia entre los idiomas de la
interfaz y los de la prosa como lo que es: un pendiente abierto del método y no un defecto del
archivo.

## Build

`node build/build.mjs`: verifica los prompts, valida y publica las compuertas, extrae el catálogo
de textos por identificador, verifica que `docs/COMPUERTAS.md` coincida con los datos, y genera,
por idioma, `ESCALERA_METODOLOGICA.html`,
`REFERENCIAS.html`, `EVOLUTIVO_CORRECTIVO.html`, `MANUAL_CURSO.html`, `MANUAL_CURSO_EVOLUTIVO.html`
y `CONTRATOS_DE_PELDANO.html`. `build/split.mjs` parte un
archivo con marcas `<!-- file: … -->` en contratos individuales.

Y lo último que la cadena imprime no es sobre el método sino sobre el árbol que acaba de
verificar: `node build/arbol_sin_commitear.mjs` dice cuántos archivos siguen sin commitear,
repartidos por área —derivada de la ruta y no de una lista escrita a mano—, y de cuándo es el
último commit (D-104, `PND-144`). **Avisa y no bloquea**, y no es un descuido: lo que se protege
es justamente lo que todavía no existe en ningún commit, así que no hay artefacto que mirar ni
veredicto que emitir, y una compuerta tampoco podría distinguir un lote a medias —donde el árbol
sucio es lo correcto— de un lote terminado que nadie commiteó; eso lo juzga una persona, con la
pregunta de verificación de `docs/TRABAJO_COLABORATIVO.md`. Dos cosas más, dichas acá y no cuando
alguien se decepcione: el día que **no puede mirar** —sin git, o fuera de un repositorio— la
línea dice que no pudo mirar y nombra el motivo, porque informar «ninguno» sin haber mirado es el
defecto que D-057 dejó escrito y acá sería peor que no imprimir nada; y **los generados cuentan**,
porque la cadena reescribe las páginas antes de llegar ahí y una página generada que no quedó en
un commit tampoco está publicada —el reparto por área lo dice de frente en vez de esconderlo en
un total—.

`node --test` (a secas, que descubre los archivos de prueba solo): las pruebas de las compuertas
(sin dependencias, node pelado). **No se usa el patrón entre comillas**: medido que en un intérprete
que no lo expande corre CERO pruebas y devuelve éxito, y un verde con cero pruebas no es un verde.
Incluyen el test de diferencia cero contra el congelado, los rojos deliberados del validador, el
fixture que prende y apaga el interruptor, el test de idioma del nivel de datos (D-051) y el de la
versión declarada contra su huella, en los recursos publicados (D-053), y las del índice de la
interfaz de datos, que son casi todas rojos deliberados (D-056), y la del registro de pendientes
contra su propio resumen (D-057), y las del aviso de huérfanas, donde cinco de las veintitrés son
rojos deliberados y tres corren el programa aparte para exigir su salida medida (D-058), y las del
inventario del árbol, donde siete de las doce son rojos deliberados y uno reproduce el árbol que
llevaba los cuatro apuntes del panel (D-066), y las de la versión fijada, que son once y traen su
archivo de rojos aparte: ocho mutilan el insumo y tienen que caer nombrando lo suyo, y entre las
once hay una que exige que el enunciado del contrato de fijación viaje del dato al documento
generado por extracción y no transcrito (D-068), y las de los punteros del publicado, que son
siete y traen diez rojos deliberados aparte —entre ellos el puntero colgante que las originó, que
tiene que volver a caer si alguien lo reintroduce (D-069)—, y las del catálogo de textos, que son
veintitrés: once exigen que a ningún identificador le falte su texto en ningún idioma y que cada
una de las 976 cadenas aparezca **literal** en el documento del que dice salir, y doce son rojos
deliberados que le dan de comer un árbol mutilado —una ficha arrancada, un encabezado sin su raya,
una regla que le falta al anexo de un idioma, una que sobra, un documento que no se pudo leer— y
exigen que caiga nombrando lo suyo (D-074), y las de las claves de configuración, que son
veinticuatro: diez verdes —entre ellas la que le da el ejemplo de cada idioma a la compuerta y
exige que lo único que salga sean los dos umbrales deliberados en cero— y catorce rojos
deliberados, uno de los cuales reproduce el verde falso que la originó (D-075), y las de las cifras
derivadas, que son treinta y cuatro: veinte verdes —entre ellas la que exige que una colección
**nueva** del dato quede vigilada sin tocar ninguna lista, que es la que impide que esta guarda sea
el defecto que persigue— y catorce rojos, doce de ellos mutaciones del árbol, y la primera es la
frase original con su cuatro y sus cinco identificadores (D-077), y las del contraste y la procedencia, que son once: cuatro verdes sobre el dato —las tres reglas ancladas donde producen efecto, sus caras con su procedencia, el umbral que declara el dueño y las catorce claves nuevas en su peldaño—, una que exige que los documentos que los prompts piden PASEN las exigencias, y seis rojos, cada uno con el caso medido que lo originó pegado: el recibo de rendimiento sin el veredicto de sus umbrales, el manual que declara honestamente que no hay respaldos, el inventario sin decisión por entrada, el monitoreo que cuenta sin poder mirar y el registro que no dice en qué peldaño nació (D-089), y las de la cuenta de reglas en la prosa, que son veintiuna: doce verdes —entre ellas la que **afirma el límite** de la guarda, que reintroduce la cifra vencida sin sustantivo y exige cero hallazgos, para que nadie lea «0 hallazgos» como «no hay cifras vencidas»— y nueve rojos, uno por forma, el primero la frase original tal como estaba commiteada (D-090). Los programas
que tienen modo de línea de comandos —la lista vive en `CON_LINEA_DE_COMANDOS`, dentro de
`tests/guardian_linea_de_comandos.test.mjs`, y no se copia acá: la prueba la exige en las dos
direcciones, así que la copia de la prosa sólo podía quedarse atrás, y se quedó (D-090 aplicado a
esta colección)—
detectan esa invocación con `esLineaDeComandos()` de `build/gates_lib.mjs`, que es portable:
el idiom de pegar `file:///` adelante de `argv[1]` sólo acierta en Windows y dejaba dos pasos
de la cadena corriendo en vacío sobre Linux, en verde. Hay una prueba que lo exige en las dos
formas de ruta —y, desde el 2026-10-29, en las **dos direcciones**: la lista decía ocho y el disco
tenía diez, así que ahora un programa que use el guardián sin estar en la lista también es rojo—, y
los pasos del flujo que los corren exigen además la línea que el programa
imprime: un paso que no imprimió nada no corrió, y no es un verde. `node build/api_check.mjs` regenera lo publicado y falla
si no coincide con lo commiteado, y `node build/api_check.mjs --huella` recalcula la huella de los
**tres** recursos commiteados sin regenerar nada (es lo que usa el paso de publicación, porque regenerar reescribe
`generated_at` y publicaría algo distinto de lo que quedó en `main`); en los dos modos exige además
que el **índice** (`docs/html/api/index.json`, generado por `build/index_api.mjs`) cite las
versiones, las huellas y los tamaños vivos, y que no haya un recurso publicado que el índice esconda
ni un recurso listado que no exista.
`node build/portal_verify.mjs` pregunta a producción si sirve las dos huellas commiteadas y
distingue el verde del aviso (sirve otra huella) y del rojo (no se pudo leer); corre con node pelado
y sin `curl`, así que el mismo chequeo del flujo se corre a mano (`--rondas 1` para una sola vuelta).
Queda **fuera** de `build/build.mjs` a propósito: la construcción tiene que correr sin red.
`node build/api_headers.mjs` es el otro chequeo contra producción y pregunta otra cosa: no si el
**contenido** es el commiteado, sino si la interfaz se puede **consumir** —el directorio contesta
con el índice, vuelve la cabecera de origen cruzado, algo dice cuánto vale la copia—. También corre
con node pelado y sin `curl`, y también está fuera de la construcción.
`node build/portal_orphans.mjs --portal <árbol del portal>` es el tercero de esta familia y no
pregunta nada por red: contrasta los documentos que el método publica contra los que la portada
enlaza y los que el mapa del sitio lleva, y avisa nombrando a cada huérfano (D-058). Necesita los
**dos** árboles, así que también queda fuera de `build/build.mjs`; en el flujo corre dentro del
trabajo de publicación, que es el único momento en que están juntos.
`.github/workflows/compuertas.yml` corre todo eso en cada cambio y, en `main` y sólo con todo en
verde, publica en el repositorio del portal (D-052), avisa si algo quedó huérfano (D-058),
verifica que producción lo sirva (D-054) y le pregunta si se puede consumir (D-057, que avisa y no
frena).

## Las cuatro secciones que se recortaron a su obligación

Estas cuatro no las nombró la compuerta: las nombró la **regla de estilo de `CLAUDE.md` aplicada a
sí misma**. Ese archivo dice, desde su primera sección, que *«los casos reales (fechas, commits,
pendientes, incidentes) NO van en los procedimientos ni en los manuales»*, y las cuatro eran
procedimiento con el caso adentro. En `CLAUDE.md` quedó la obligación —que es lo que hay que
obedecer— y acá está el texto completo tal como estaba, con sus casos, sus cifras y sus fechas.

Y el costo de esta forma va declarado y no escondido, porque es la segunda vez que este repositorio
elige entre dos males: de estas cuatro, la **obligación** queda escrita en dos lugares —compacta en
`CLAUDE.md` y completa acá—, así que si una obligación cambia, cambia en los dos. La alternativa era
borrarlas de acá y afirmar que su relato ya vive en `DECISIONES.md`, que es cierto —las cinco
decisiones que cuentan (D-033, D-034, D-066, D-070 y D-085) tienen su entrada ahí— pero es una
equivalencia que **no se puede verificar byte a byte**, y entonces «no se perdió nada» pasaría de ser
un hecho comprobado a ser una creencia. Elegí la copia comprobable sobre la afirmación cómoda. Lo
mismo vale para las trece de arriba: se mudaron **enteras** y hay una comprobación que lo exige, que
es por qué se puede decir que no se perdió nada en vez de suponerlo.

## El registro de pendientes (`docs/PENDING.md`)

El método se aplica a sí mismo: `docs/PENDING.md` es el registro del peldaño 5 de este proyecto, y
es **la verdad del plan**. Se inauguró el 2026-10-24 con el primer hallazgo de la normalización y
los veintidós de la auditoría externa de la publicación. Reglas: cada entrada lleva su
especificación completa (no de una línea), su grupo de convergencia y sus perfiles con un criterio
de aceptación por perfil (Anexo H, ancla 1), la evidencia **medida** y la reproducción propia con
fecha; un pendiente se cierra con evidencia escrita y **se queda** en el registro con su
documentación de cierre, porque los cerrados son la documentación de lo que se construyó; cada
commit cita su pendiente **y lleva sólo lo que su mensaje nombra**. Esto último hay que decirlo
porque ya falló: el 2026-10-26 un commit que anunciaba un arreglo de una palabra se llevó ocho
documentos que no menciona, mil sesenta y seis líneas de las mil ochenta y siete que insertó
(`PND-050`). Los apuntes del panel de chat **no son corpus ni evidencia y no entran al
repositorio**; un documento de trabajo entra con el pendiente que lo pide; y un archivo que el
registro cita como evidencia se queda, con el nombre del resto de la carpeta y no con el del
panel (D-062). Desde el 2026-10-27 eso **no depende de que alguien se acuerde de mirar el árbol**:
`build/inventario_documentos.mjs`, con sus dos pruebas, exige que cada documento bajo `docs/` esté
en el arreglo literal de la construcción —es corpus y se publica— o en su inventario **con la razón
por la que existe**, y que esa razón **cite el pendiente o la decisión que lo pide**; el inventario
tampoco puede tener registros que sobren, y las exclusiones de árbol son un registro con su razón y
no una condición escondida (D-066). Lee el **disco** y no el índice de git, porque el apunte que
conviene atrapar es el que todavía no se commiteó. Lo que **no** hace, y queda dicho: mirar el
mensaje de un commit. Agregar un documento de trabajo cuesta una línea en ese inventario.
El registro va en castellano, es voz del autor y **no** se traduce ni se genera. La
numeración `PND-nnn` es la de este registro y no se corresponde con la de ninguna herramienta.
Mientras el árbol semántico del peldaño 2 no exista, los nodos se escriben `[nodo propuesto]`.
No se genera, pero **su resumen no puede contradecir sus entradas**: `tests/pending_resumen.test.mjs`
cuenta las entradas y exige que la tabla del resumen y el rango de ids declarado sean exactamente
eso, sin huecos ni repetidos, y trae sus propios rojos deliberados. Nació de un defecto medido el
2026-10-24: con cinco cierres en un día, la tabla seguía diciendo tres cerrados cuando ya eran ocho.
Un registro que es la verdad del plan y lleva un resumen viejo es dos planes.

## El rojo como recibo, las pruebas de mutación y los trabajos relacionados

D-033: en el peldaño 8 el rojo es un recibo (comando exacto, versión contra la que corrió,
cantidad de fallos, código de salida, pegados tal cual) y no un relato; el peldaño 9 tiene un
tercer prompt de pruebas de mutación, **obligatorio en cualquier proyecto con usuarios y opcional
sólo cuando no hay usuarios reales** — es un prompt aparte porque se agrega, no porque se pueda
saltear, y la verificación publicada lo exige con esa misma condición ("con usuarios reales, ¿se
mide el puntaje de mutación por bloque?"). Esta frase se alineó el 2026-10-26 (D-061, PND-047):
decía "opcional" sin su condición, y era la única de las cinco fuentes del repositorio que lo decía
así, justo en el archivo que un agente lee **como instrucción**. La decisión D-033 no se edita —las
decisiones llevan las palabras de su día—; la aclaración vive en D-061.
Es la respuesta escrita a la objeción de que el
agente puede fingir el rojo. D-034: la Parte F del documento principal, "Trabajos relacionados",
compara el método con lo publicado hasta octubre de 2026, con enlaces; se mantiene en los ocho
idiomas y se amplía cuando aparece algo nuevo. Los trabajos ajenos se citan ahí con su enlace,
no como "Ref. N" (las referencias son solo los casos propios). Su sección **F.5** es la primera
adaptación del método a otro formato y lo que la retrospectiva del peldaño 23 se trajo de ella
(D-061): cuatro formulaciones adoptadas con crédito, la hoja de `docs/PREGUNTAS_AL_PROVEEDOR.md`
escrita de cero desde los contratos —la idea es suya, la redacción es propia, y así se evita tomar
derechos reservados dentro de una obra BY-SA— y el defecto estructural que ninguna auditoría había
visto: el Anexo H era obligatorio y el documento principal no lo nombraba.

## La forma de la pregunta (UX-28)

D-070 (`PND-054`), y la pidió el dueño. El método les ordena a sus prompts **preguntar** —veintidós
veces, en quince de los veintisiete archivos del corpus— y hasta el 2026-10-27 no decía en ninguna
parte **cómo** se pregunta, así que la forma quedaba a la improvisación y el dueño la recibía
suelta. Ahora es la regla **UX-28**, familia **B6** del Anexo H —la primera que no es sobre la
pantalla que el sistema le muestra a una persona, sino sobre la conversación en la que el sistema se
construye—: toda pregunta que necesita una decisión del dueño llega con sus cuatro partes y en este
orden —los datos que la hacen necesaria, enumerados; un párrafo de no más de cinco líneas que los
enlace y deje ver el interrogante; la pregunta con sus respuestas posibles enumeradas; y la
recomendación—, y a la profundidad que el proyecto declaró en
`project_config.communication_depth`: `beginner`, `decision_maker` o `technical`, y sin declarar
significa `decision_maker` **diciendo cuál se usó**.

Tres cosas de esta regla no se negocian. **Entra adentro de los prompts**, que es lo que D-044
argumentó que no se hace, y es la excepción escrita: acotada —nombra las cuatro partes y el
parámetro, nada más— porque las otras cuarenta y cinco son exigencias sobre el sistema, medidas
sobre artefactos, y ésta es una exigencia sobre la conversación, cuyo único lugar de obediencia es
lo que el modelo lee. La excepción **no autoriza** copiar ninguna otra regla al prompt. **Avisa y no
bloquea**: una compuerta puede exigir que la cláusula esté en los setenta y dos prompts de los ocho
idiomas —`build/forma_de_la_pregunta.mjs` lo hace, con sus siete rojos deliberados y su paso en el
flujo— y ninguna prueba puede verificar que una pregunta concreta tenga sus cuatro partes; eso lo
juzga el dueño y queda fuera del porcentaje del tablero. Y **la cláusula y el dato son un solo
par**: los tres niveles que la cláusula nombra son exactamente los que declara
`enums.communication_depth`, y la guarda cae si uno cambia sin el otro.

## La pregunta que descubre: `UX-29`

D-096 (`PND-130`), y la pidió el dueño. Es la primera regla del anexo cuyo origen no es un sistema
que falló ni una rotura del propio sitio: sale de **contrastar el método contra un conjunto de
reglas de afuera** que el dueño trajo el 2026-11-28. Una de esas reglas exige que ninguna respuesta
sea elegir entre a, b y c y que la conversación invite a hablar de lo mejor para los usuarios de la
aplicación —lo contrario, palabra por palabra, de la tercera parte de `UX-28`—. El choque era real
y la salida no fue elegir una de las dos: son **dos preguntas distintas** y el método tenía escrita
una sola. Cuando hay que elegir entre caminos que ya existen, enumerar le ahorra tiempo al dueño;
cuando hay que descubrir qué le sirve al usuario, enumerar es el error, porque la lista la escribe
quien todavía no sabe y la respuesta que nadie nombró no entra nunca, mientras la conversación se
siente eficiente y ordenada. Es SQ 0.3 —cero daño silencioso— en la capa de la conversación.

**`UX-28` no se tocó**, y eso es D-061: una decisión lleva las palabras de su día, así que lo que la
acota a la pregunta que **decide** es el enunciado de la regla nueva y no una reescritura de la
vieja. `UX-29` entra en la familia **B6**, AVISA, con rojo humano, anclada al peldaño 1 —la misma
forma que su hermana— y con **cinco caras**, porque cada una se apaga sola: la lista cerrada, la
pregunta abierta, y tres que el dueño agregó **mientras esto se escribía**. La tercera es del
diseño: tiene que tener su espacio de charla no enumerada antes de cualquier opción, porque la
forma de lo que se va a construir se conversa y no se elige de una lista. Las dos últimas salen de
algo que el dueño midió en su propia práctica: en diseños específicos el agente **no puede detectar
solo** las reglas de diseño de bajo nivel, así que la inferencia se **declara** —qué va a inferir y
de dónde lo saca— antes de construir con ella, y el relevamiento pregunta de frente si quien pide
es un especialista que puede modelar reglas que el agente desconoce; si las tiene, se escriben
**como dadas** y no se discuten contra el criterio del agente, porque el agente no puede saber qué
es lo que no sabe y una inferencia que nadie vio no se distingue de un requisito que alguien dio.

**Y la excepción escrita a D-044 pasó a ser de una clase y no de una regla.** `UX-29` entra al
prompt por el mismo argumento con el que entró `UX-28`, y queda dicho así en vez de agregar una
excepción cada vez: lo que la excepción cubre son las reglas sobre la **conversación**, que son las
que ninguna compuerta puede medir sobre un artefacto porque su único lugar de obediencia es lo que
el modelo lee. Todas las demás siguen afuera, enteras, y esto **no autoriza** copiar al prompt
ninguna regla sobre el sistema. Los prompts llevan ahora **dos** cláusulas, cada una acotada a
nombrar su regla y lo que su regla exige de la forma de la pregunta, y
`build/forma_de_la_pregunta.mjs` vigila las dos con una comprobación más: que cada cláusula nombre
una regla que el catálogo tenga, en su familia y con su severidad —una cláusula puede quedar
nombrando un identificador que nunca entró, y el modelo obedecería algo que no existe—. El anexo
pasa a cincuenta y cuatro reglas y a veintiocho caras; el catálogo, a `2026.10.19`; el de textos, a
`2026.10.6`; el corpus de prompts, a `2026.10.13`. Lo que **no** promete, escrito en su propia
sección del anexo: ninguna prueba puede mirar una pregunta concreta y decir si estaba descubriendo o
decidiendo; eso lo juzga el dueño al cierre del pendiente, y por eso las dos avisan y ninguna
bloquea.

## «Servido no es publicado» es una regla del método: `CQ-25`

D-095 (`PND-124`), y la pidió el dueño. Es la primera regla del Anexo H que **no sale de un sistema
construido con el método** sino de dos roturas medidas en el sitio donde el método se publica, una
por cada dirección del contraste: el 2026-10-24, un archivo de configuración **commiteado y
desplegado en verde** que el transporte de la publicación excluía y que nunca llegó al servidor
(`Ref. 47`); y el 2026-11-08, un script que el hospedaje **inyecta** en las ochenta y cuatro páginas
publicadas, que nadie commiteó y que `build/terceros.mjs` no podía ver —dijo «0 hallazgos» esa misma
mañana y era verdad, porque lee el árbol— (`Ref. 48`). Las dos son D-057 leída por sus dos lados.
Todas las guardas del método iban del dato a la prosa, de la prosa al dato o del árbol a la red; la
que faltaba va **de la red al árbol**, y desde D-094 existe: `build/sonda_publicado.mjs`. El anexo
pasa a **cincuenta y tres** reglas (25 de calidad, 28 de usabilidad) y a veintitrés caras; el
catálogo, a `2026.10.18`, y el de textos por identificador, a `2026.10.5`.

**El enunciado es del dueño y tres cosas de este lote no se negocian.** Primera: `CQ-25.1` declara
**desde dónde y como quién** se preguntó, porque un servidor puede contestar distinto por cliente,
por región y por momento, y una sonda que pregunta desde un solo lugar con un solo cliente verifica
**una respuesta** y no «lo servido» —sin eso, la regla nacía con el defecto de `CQ-22.2`, un valor
sin su condición, en la misma semana en que `CQ-22.2` se publicó—. Segunda: `CQ-25.2` exige **que el
calendario haya corrido**, con la fecha de la última corrida, porque un calendario que falla en
silencio deja la regla sin efecto y el tablero sigue verde por no haber corrido nada; una corrida
ausente o vieja es **roja**. Tercera: `CQ-25.4` entra **marcada como aplicación y no como
invención** —es `CQ-19.1` aplicada a este contraste— y lleva la referencia cruzada escrita, por el
mismo criterio con el que `AP-29` quedó fuera del anexo: dos reglas diciendo lo mismo divergen el
día que una se edita, y eso es D-044, D-077 y D-090 adentro del catálogo. Y **no hay cara del
universo**: que se verifiquen las ochenta y cuatro páginas y no una ya es `CQ-19.3`, anclado por
referencia.

**Y dónde viven los casos.** Los dos no van en el enunciado —los casos reales nunca van ahí— sino en
`docs/REFERENCIAS.md`, en una **sección nueva** para el repositorio del propio método, numerados
`Ref. 47` y `Ref. 48`; las secciones de las cronologías y de la tabla de fallos bajaron una letra.
El resultado de la semana, que el dueño pidió que quedara escrito porque no es de un pendiente: el
método publicó la exigencia del inventario del código de terceros un lunes y su propio sitio la
incumplió **dos veces** antes del viernes, una por un tercero que elegimos (D-093) y otra por uno
que no elegimos (D-094), y las dos las encontró el método aplicándose a sí mismo.

## La geometría de lo dibujado y la mirada declarada: `CQ-26` y `UX-30`

D-097 (`PND-127`, `PND-128`), del mismo contraste que D-096 y del mismo día. El hueco estaba
escrito desde el principio y nadie lo había visto porque hay que leer dos piezas juntas para verlo:
`UX-27` exige la captura de cada pantalla, el dueño la mira antes de cerrar, y **ninguna regla del
catálogo decía nada sobre lo que la captura muestra**. Medido el 2026-11-28 sobre el corpus
publicado: de los once términos de la geometría buscados en el anexo —recortado, superpuesto,
desborda, área táctil, tamaño mínimo, medida de pantalla y los demás— **cero apariciones de cada
uno**, y de sus ocho equivalentes en el nivel de datos, cero también. `CQ-18` cubre la
accesibilidad y el contraste de color, y lo hace **sobre el árbol de elementos**: hay un botón,
tiene etiqueta, se alcanza con el teclado. Dónde cayó cada caja y cuánto mide no lo miraba nadie, y
los defectos que un usuario ve primero son casi todos de ahí: un botón cortado por el borde, un
modal que tapa el campo que hay que llenar, dos elementos que se pisan, un texto de cuatro píxeles
—las cuatro cosas pasaban la escalera **completa** en verde—.

**Entran de a par, y eso es la decisión y no un detalle de empaque.** Con una sola regla, o bloqueaba
algo que nadie puede verificar, o avisaba sobre algo que sí se puede medir. `CQ-26` (Geometría,
BLOQUEA, cuatro caras, peldaño 9) verifica lo dibujado por su **geometría resuelta** —dónde quedó
cada caja y cuánto mide— en cada una de las medidas de pantalla que el proyecto declaró, y bloquea
porque nada de eso necesita opinión. `UX-30` (AVISA, cuatro caras, peldaño 10, familia B5, al lado
de `UX-27`) es la otra mitad: de la captura queda **constancia escrita** —quién miró, en qué
medidas, en qué fecha y qué dijo— y lo que dijo es un veredicto que nombra lo que no acompaña, no un
párrafo de elogio. El precedente de esa forma es propio y estaba en un solo lugar y por casualidad:
`docs/REVISION_SEMANTICA_INTERFAZ.md` arranca diciendo que la revisión la hizo un modelo, y lo dice
arriba porque cambia cómo se lee.

**El criterio de la mirada es del dueño y entró sugerido**, que es lo que lo vuelve interesante como
precedente. Sus palabras: *proporción áurea en la distribución de elementos*, *magnitud de acuerdo a
la importancia visual del mismo*, y —la frase que define la regla— *sugerida, no obligatoria*. Vive
en el adaptador como `layout_proportion`, con la misma forma que el límite de líneas por archivo de
`CQ-03`: un valor que el anexo **propone** y que el proyecto puede cambiar o dejar sin declarar.
Apartarse de él **no es un hallazgo**, y eso está escrito en el dato y en los ocho idiomas en vez de
quedar en la prosa. Es el primer valor del nivel de datos publicado declarado como sugerencia.

**Los otros tres umbrales los declara el dueño y el método no inventa ninguno**
—`minimum_text_size`, `minimum_tap_target` y `screen_sizes`—, cada uno con su id propio por la
razón que D-076 ya registró: una regla que dice «se declara como cualquier umbral» y no tiene id de
umbral deja la ausencia de una clave significando dos cosas a la vez. Y **no se nombra ninguna
herramienta**, que acá costaba más que en otras reglas: el conjunto de afuera propone por nombre
propio un navegador de pruebas que mira las pantallas con visión, y habría sido la primera regla del
método que nombra un producto (D-055).

Dos cosas que este lote dejó medidas y que no eran parte del pedido. La primera: la cuenta de
usabilidad cayó por primera vez en una **decena redonda** y la guarda de D-090 devolvió cuarenta y
tres hallazgos sobre el árbol commiteado, ninguno real, porque el deletreo de una decena es el
prefijo de todas sus compuestas y de los centenares que la contienen. Se arregló en la guarda
**antes** de escribir el anexo, con sus rojos deliberados en las dos direcciones, y quedó en
`PND-133`; y la exención que existía porque la cuenta de caras valía veintiocho dejó de saltear algo
y se sacó, que es lo que la propia comprobación C exige. La segunda: al escribir la oración del
tablero en los ocho idiomas apareció que en japonés y en chino **nunca** había recibido `UX-28` ni
`UX-29`. Seis versiones decían más que dos; se completó en el mismo acto y quedó en `PND-134`. Es la
tercera vez que una edición de los ocho idiomas se hizo en siete o en seis, y las tres las encontró
una persona leyendo.

## Los prompts del curso son una versión didáctica declarada

D-085 (`PND-094`), y fue el **primer** hallazgo con destino método que produjo el mecanismo que
D-080 instaló: apareció al aplicar D-079 y D-080, no al buscarlo. Los dos manuales del curso llevan
**su propia copia** del prompt de cada lección —cuarenta y siete por idioma, trescientos setenta y
seis en los ocho— y ninguna guarda la comparaba con el contrato del peldaño que enseña. Medido:
**cero** de los trescientos setenta y seis llevan la cláusula de la UX-28, y la lección 13 no tiene
la reproducción de recibos de D-042 ni las declaraciones de D-079 a D-082.

La decisión es **declarar** la divergencia y no eliminarla, y la razón es que la copia corta es
deliberada: enseña un peldaño sin que al principiante le llegue todo junto (D-025), y unificar
inflaría cuarenta y siete lecciones con cláusulas que tapan el concepto. Lo que **sí** era un
defecto, y peor de lo que el pendiente decía: el manual declaraba lo **contrario**, con la frase «la
tarea, con el prompt **exacto** que le vas a dar al agente», en los ocho idiomas. Ésa era la copia
que mentía y es lo primero que se corrigió.

Lo que queda, en los dos manuales y en los ocho idiomas: una subsección propia que dice que el
prompt de la lección es la versión del curso, que el completo vive en el contrato y que **para
aprender se usa el de la lección y para un sistema de verdad el del contrato**; y, en cada lección
que trae prompt, el puntero a su contrato con el nombre del archivo, que es protocolo y viaja
idéntico en las ocho versiones. La guarda es `build/prompts_didacticos.mjs`, con su paso en el flujo
que exige la línea medida y sus ocho rojos deliberados, y exige cinco cosas: la declaración en los
dieciséis pares idioma-manual; el puntero en cada lección con prompt; que el archivo nombrado
**exista** en el árbol de ese idioma (D-069 aplicado a la prosa); que las ocho versiones tengan los
mismos prompts en las mismas lecciones y apunten a los mismos contratos, posición por posición; y el
orden ascendente, para que la lección 13 no apunte al contrato del 12. Las dos exenciones son los
manuales de práctica, cada una **con su cifra medida** de bloques de cita, porque una máquina no
puede distinguir la salida de un comando de un prompt y una exención que se puede volver falsa sola
es el defecto de D-077.

Y lo que esta guarda **no** promete, que está escrito en su cabecera y no aparece cuando falla: que
el prompt de la lección diga lo mismo que el del contrato. No tiene que decirlo. Lo que una persona
tiene que poder hacer es abrir la lección y el contrato y ver la diferencia **declarada**.

## La cobertura de lo que se propone: `UX-31`

D-099, y la pidió el dueño como **premisa**: «el modelo NO lo sabe todo, y lo que no sabe debe
investigarlo en profundidad». `PND-137`. Es la mitad que le faltaba a `UX-29`: esa regla gobierna la
**forma** de la pregunta cuando el agente necesita averiguar —sin lista cerrada, abierta, con su
espacio en el diseño, con la inferencia declarada— y no dice nada sobre **lo que se pone sobre la
mesa**. El agujero no se ve desde afuera: un agente puede cumplir `UX-29` al pie de la letra
preguntando abierto sobre el caso general y no haber mirado nunca el borde, y la conversación se
siente completa. Medido el 2026-11-29 sobre el corpus castellano: «casuística», **cero apariciones**;
«caso borde» sólo como un campo que el lector llena; y ninguna regla del anexo exigía investigar
antes de proponer —lo más cercano era `UX-29.4`, que obliga a decir qué se infiere, no a averiguarlo.

**Las ocho caras son ocho obligaciones dictadas, no una redacción dividida en ocho.** El dueño las
dijo en dos mensajes del mismo día, y cada una tiene que poder apagarse sola, que es para lo que las
caras existen: el nivel de cobertura preguntado **primero**; la investigación **con su fuente**,
porque un caso sin fuente no se distingue de uno inventado y el dueño no tiene con qué juzgar si el
agente sabía o estaba completando; las cuatro clases de caso —el general, el más complejo, las
casuísticas menores que enriquecen y los casos borde del uso más complejo predecible— enumeradas en
todas sus variantes; **un marco que los resuelva a todos** y no un parche por caso, porque una lista
de parches crece sin converger y nadie puede decir cuándo está cubierta; la calificación de
alternativas, esfuerzo y costo, que es trabajo del agente y no del dueño; el caso que el agente no
vio, preguntado de frente; la elección del alcance, que es del dueño, caso por caso, con lo que
queda afuera escrito **como dejado afuera**; y la frase que vuelve informada esa elección.

**El límite lo resolvió el dueño convirtiéndolo en otra pregunta.** Le pregunté dónde pincha él lo
que cuenta como cubierto, porque una enumeración de variantes puede crecer para siempre y el método
tenía que distinguir la casuística que enriquece de la que sólo infla. No contestó con un criterio:
contestó con la **primera** pregunta de todas —hasta dónde tiene que llegar la cobertura, una
demostración, un sistema productivo o uno de empresa—. Vive en el dato como
`project_config.coverage_depth` y es **el primer campo de la configuración de proyecto sin valor por
omisión**, con su razón escrita: `communication_depth` es una preferencia de estilo y el método puede
elegir por el dueño sin daño, y el nivel de cobertura es el **alcance de lo que se va a construir**.
Sin declarar se informa como no declarado, que no es lo mismo que cubierto, y lo que el nivel cambia
es cuánta casuística entra, nunca si los casos se enumeran.

**El ejemplo del túnel de viento, que es del dueño y no es de aerodinámica.** Un simulador sobre
Navier-Stokes: el caso general es la maqueta de un Fórmula 1 con un Reynolds proporcional al largo;
el más complejo pide el Reynolds **de cada pieza**, con su longitud característica; y los casos
borde —que Reynolds y Mach no se igualan a la vez a escala, la burbuja laminar que aparece en una
cuerda chica y no existe en el auto real, la huella de la rueda sobre suelo móvil, el ala que se
deforma y cambia la altura de marcha, el difusor bi-estable donde el barrido que sube y el que baja
dan dos verdades— son los que separan un juguete de un instrumento profesional. Lo que vale para el
método es la forma general: un caso general bien elegido **tapa** la casuística que el borde revela,
y el artefacto se siente terminado justo antes de dejar de serlo.

**Entra al prompt, y la excepción escrita no se amplía: ya era de una clase.** D-096 dejó dicho que
lo que la excepción a D-044 cubre no es «UX-28» sino **las reglas sobre la conversación**, que son
las que ninguna compuerta puede medir sobre un artefacto. `UX-31` es una de ésas: lo que exige ocurre
en la conversación en la que se decide el alcance, **antes** de que exista el artefacto que una
compuerta podría medir. Son tres cláusulas y no dos, cada una acotada a nombrar su regla y lo que su
regla exige, en una sola pieza inglesa idéntica en las ocho versiones; `build/forma_de_la_pregunta.mjs`
vigila las tres y su comprobación C pasó a correr **una vez por cláusula que nombra un campo** del
dato, porque ahora hay dos campos y no uno. El enunciado completo sigue viviendo una sola vez, en el
Anexo H.

**Y una corrección viajó en el mismo lote, nombrada porque era un productor y un consumidor
desincronizados.** La lista del dato que enumera lo que queda **fuera del porcentaje del tablero**
nombraba `UX-06`, `UX-07`, `UX-27` y `UX-30`, y no nombraba `UX-28` ni `UX-29`, que el anexo declara
afuera desde el día en que entró cada una. Un consumidor que leyera el dato para armar el tablero
habría metido en el porcentaje dos reglas que ninguna máquina puede medir. Ahora están las tres.

**Lo que esto no promete, escrito acá y no cuando falle:** que la enumeración esté completa. Ninguna
prueba puede mirar una lista de casos y decir si falta el que importa —si pudiera mirarlo, el caso
faltante ya estaría en la lista—, así que la regla **avisa**, la juzga el dueño al cierre del
pendiente y queda fuera del porcentaje junto con todo lo demás que sólo puede juzgar una persona.

## La licencia de lo que el proyecto arrastra: `CQ-27`

D-101 (`PND-129`), y la severidad la decidió el dueño. Sale del mismo contraste que `UX-29`, `CQ-26`
y `UX-30`: el conjunto de reglas de afuera que el dueño trajo el 2026-11-28 pedía en una línea que
sólo se use software de licencia permisiva. Medido ese día sobre los contratos castellanos, la raíz
«licenc» no aparecía en ninguno. El peldaño 18 escanea la cadena de suministro y recorre las
dependencias, el código, los secretos del historial y la configuración; la licencia de lo que el
proyecto arrastra no es ninguna de ésas, así que un proyecto podía subir la escalera entera en verde
y llevar adentro una dependencia cuya licencia lo obliga a publicar su código completo el día que
distribuya el producto. Y lo que lo volvía indefendible es que **este repositorio ya lo hacía sobre
sí mismo**: reparte sus dos licencias por escrito, cada recurso publicado declara la suya y una
prueba lo vigila en cada corrida. Lo practicábamos y no se lo pedíamos al lector, que es D-063 y
D-064 leídas al revés.

**Por qué una capa del 18 y no un peldaño nuevo.** Es la misma pieza de trabajo —recorrer el árbol de
dependencias con una herramienta y resolver lo que aparece— y el 18 ya tiene lo que esto más
necesita, el calendario: la licencia de una dependencia **puede cambiar entre dos versiones** y un
escaneo de una sola vez no lo ve. Un peldaño nuevo habría duplicado la compuerta y el informe para
repetir un recorrido que ya existe, y además los ids de peldaño son append-only y la cuenta de
peldaños viaja en los ocho idiomas, en el dato y en los dos manuales.

**Por qué avisa, y qué sí bloquea.** Las palabras del dueño quedaron citadas en D-101: la aceptación
de las licencias es del usuario, el método inventaría y avisa, le advierte las consecuencias de las
no permisivas que arrastra y el usuario decide aceptarlas o no. La parte mecánica es el inventario y
el contraste contra la lista; la que no lo es es si una obligación es aceptable para este producto,
que depende de cómo se distribuye y de qué se firmó con quién. Y conviene decir qué sí bloquea,
porque no es que nada lo haga: una entrada del inventario que nadie resolvió es `CQ-22.4`, que exige
una decisión por entrada y bloquea. Lo que avisa es la licencia; lo que no cierra es la falta de
decisión.

**Lo que no se negocia de este lote.** La lista de licencias aceptadas la declara el **proyecto** —el
umbral `accepted_licences`, sin valor por omisión y publicado nulo si nadie lo declaró—, porque qué
es aceptable depende de cómo se entrega el producto. El resumen del peldaño 18 en `gates/steps.json`
**no** se toca: es base congelada, y la capa entra como dos entradas nuevas con su `since_schema`. Y
la cifra de las capas salió de la prosa en vez de subir a cinco, en los ocho idiomas, que es lo que
D-077 y D-090 ya decidieron dos veces.

**Lo que esto no promete, escrito acá y no cuando falle:** que el proyecto sea legal. Ninguna
compuerta puede decidir si una obligación de distribución se cumple, ni leer el contrato que el dueño
firmó con su cliente. Lo que una máquina mira es el inventario, la lista declarada y la decisión
escrita al lado de cada hallazgo; la verdad de esa decisión la decide una persona, y para lo que pasa
de ahí hay abogados.

## La tabla de la especificación: `CQ-28` y `CQ-29`

D-102 (`PND-136`), y la pidió el dueño el 2026-11-29 con una frase que vale copiar: *«cada afirmación
relativa a cumplimiento del sistema ES UNA definición de SPEC»*. Lo que había era la matriz de la
familia B2, que desde `PND-125` ata cada **funcionalidad** a la prueba que la cubre. Lo que no había
era todo lo demás que un sistema tiene que cumplir: la volumetría que soporta, el tiempo de respuesta
pretendido, las condiciones de diseño del caso general, las de los casos particulares, las de los
casos borde y las piezas que hay que construir. Medido ese día sobre el corpus castellano: el tiempo
de respuesta aparece en los peldaños 19 y 21 —que lo **miden** y lo **monitorean**— y en ningún lugar
que lo declare de antemano como obligación contrastable; y la palabra «casuística», **cero
apariciones** en todo el corpus. Un sistema podía subir los veinticuatro peldaños con cada compuerta
en verde y con todos sus requisitos no funcionales sin una sola fila que los nombrara.

**Entran de a par, y eso es la decisión y no un detalle de empaque.** Es el mismo argumento de D-097,
del día anterior: la forma de la fila —que tenga su categoría, su prueba, su rojo y su peldaño por
celda— la mira una máquina, así que `CQ-28` **bloquea**; que la enumeración de afirmaciones esté
**completa** no lo puede mirar ninguna comprobación —si pudiera mirar la lista, la que falta ya
estaría escrita—, así que `CQ-29` **avisa**, la juzga el dueño al cierre del bloque y queda fuera del
porcentaje del tablero. Con una sola regla, o bloqueaba lo que nadie puede verificar, o avisaba sobre
lo que sí se puede medir. `CQ-29` es, además, la primera regla de la Parte A que queda fuera del
porcentaje: hasta hoy las siete que estaban afuera eran todas de usabilidad.

**La cara que el dueño nombró antes que nadie.** Las celdas de la tabla **no las llena un solo
peldaño**: la afirmación y su categoría al planificar (5), el rojo en el 8, el mutante en el 9, el
número medido en el 19. Así que la tabla tiene que poder estar **incompleta sin estar mal**, y por
eso cada celda declara de quién es: vacía **en** el peldaño que le toca es un hallazgo, vacía
**antes** no lo es. Confundir esas dos cosas es lo que convierte una tabla honesta en una tabla que
nadie actualiza.

**La ruta conserva su nombre, y eso también es decisión.** La tabla vive donde ya vivía la matriz,
`docs/PROFILE_MATRIX.md`, y el archivo **no se renombra**: una ruta declarada es protocolo, la leen
cinco reglas publicadas y dos evaluadores, y renombrarla rompería a todo el que ya la lee. Lo que
creció es la tabla, no su dirección. Queda escrito en el dato (`heuristics.specification_table`) y en
el anexo para que el nombre no se lea como un olvido.

**Y el choque con `PND-132` queda resuelto en vez de ignorado.** Ese pendiente tiene escrito, desde
el 2026-11-28, que un documento de especificación global sería una **tercera copia** de la misma
verdad y un retroceso contra el peldaño 5, que declara que la lista de pendientes ES el plan. El
dueño pidió ese documento. No es una contradicción porque entra **derivado**: la tabla produce, el
documento consume, se actualiza en el mismo pendiente que mueve la tabla, y una afirmación que está
en uno y no en el otro es un hallazgo. Es el patrón que el método ya usa dos veces —el menú se deriva
de la matriz (`UX-10`) y `docs/COMPUERTAS.md` se genera del dato—. Lo que `PND-132` sigue pidiendo y
este lote no hizo es el índice de los temas de relevamiento con el peldaño de cada uno.

**Los prompts llevan el artefacto y no la regla.** Las cuatro piezas nuevas —peldaños 5, 8, 9 y 19—
dicen QUÉ escribir en qué archivo y citan el anexo, que es lo que D-044 pide de todo prompt. Ni una
palabra del enunciado de `CQ-28` ni de `CQ-29` se copió: la excepción escrita es de una **clase** —las
reglas sobre la conversación— y estas dos son exigencias sobre el sistema.

**Dos defectos del lote anterior viajan corregidos, y los dos son de la familia que este proyecto
persigue.** El rango que el grupo de calidad declara se había quedado en `CQ-01..CQ-26` con `CQ-27`
ya en el archivo, y el arreglo de decisiones no llevaba `D-101` (`PND-141`); el rango ahora lo
contrasta el validador contra los ids reales, con su rojo deliberado fijado en la prueba. Y la guarda
de la cuenta de reglas informó dos hallazgos que no eran reales en cuanto el total cayó en sesenta,
porque la unidad del porcentaje estaba declarada en cinco idiomas y faltaba en portugués y en japonés
(`PND-140`). Las dos son lo mismo que D-090 y `PND-133` midieron antes: una cifra o una lista que el
dato dejó atrás.

**Lo que esto no promete, escrito acá y no cuando falle:** ninguna comprobación mira la tabla de un
proyecto adoptante. Lo que entró es la **exigencia** —en el dato, en el anexo de los ocho idiomas, en
los prompts y en las preguntas de verificación de cinco peldaños— y no un verificador. Y no entró
evaluador nuevo, por la razón ya registrada ocho veces: el vocabulario es append-only y un nombre que
una instalación no conoce le frena el peldaño a todos los consumidores.


## La correspondencia con lo que ya se decidió: `CQ-30`

D-105 (`PND-139`), y la decidió el dueño el 2026-11-30 con dos palabras —*«Vamos por la 2»*— sobre
dos salidas que se le pusieron con su costo. El argumento, en cambio, es del día anterior y también
es suyo: contestando por qué el esqueleto tiene que corresponderse con la arquitectura dijo *«porque
el esqueleto lo arma el modelo, la cadena de CI/CD la arma el modelo, entonces es esperable que
adhiera a las definiciones y que cualquier mejora vista al vuelo o incumplimiento de un prerrequisito
imposible lo justifique y pida aprobación»*. Eso no habla del peldaño 4: habla de **quién
construye**, y el agente construye en casi todos.

**El hueco, medido.** D-100 bajó la obligación a **un** peldaño —el 4, contra la forma que el 3
declara— y el 2026-11-29 se buscaron las palabras de esta obligación en el Anexo H de los ocho
idiomas, como exigencia sobre lo que el agente construye: **ninguna regla la enunciaba**. Lo más
cercano era `UX-29.4`, la inferencia declarada, que cubre el caso en que el diseño **no** dice y no el
caso en que el documento sí dice y el agente construye otra cosa; y `CQ-11`, la simetría
productor-consumidor, que mira dos piezas de código entre sí y no una pieza contra el documento que
la contrató. Y el método tiene por lo menos **seis** peldaños donde el agente construye sobre un
documento que otro declaró: el 4 sobre la arquitectura, el 8 y el 9 sobre la matriz, el 15 sobre el
esqueleto y sus compuertas, el 17 y el 19 sobre el dimensionamiento. En todos ésos, un desvío
silencioso no incumplía nada.

**Por qué es una regla y no un párrafo por contrato.** Las dos salidas estaban escritas: dejarlo
peldaño por peldaño es barato por vez y garantiza que en dos meses haya peldaños que lo pidan y
peldaños que no, sin que nadie pueda decir por qué; una regla lo enuncia una sola vez y el contrato
que la necesita la ancla. Es D-044 aplicado a una obligación transversal, y de ahí sale lo que **no**
entró, que es parte de la decisión: ninguna entrada de verificación por peldaño —si la obligación
dependiera de que cada contrato se acordara de nombrarla, sería la otra salida con otro nombre—,
ningún evaluador nuevo, y ninguna cláusula en ningún prompt, porque lo que esta regla exige es sobre
el **sistema** y la excepción escrita de D-096 es de la clase de las reglas sobre la **conversación**.

**Las cinco caras, y por qué cada una.** El documento que contrató la pieza, nombrado con el lugar
que la declara, porque una pieza sin documento nombrado no se contrasta contra nada y la
correspondencia se vuelve una opinión sobre el parecido. El desvío escrito **donde vive ese
documento** y no sólo en el pendiente, el commit o la conversación, porque el que lee la arquitectura
seis meses después lee el documento y no el historial. Su razón y su **clase** —mejora encontrada
construyendo, o prerrequisito que no se puede cumplir—, porque las dos se revisan distinto: una contra
lo que mejora, la otra contra lo que resultó imposible. La aprobación **antes** de construirlo,
porque una aprobación posterior no es una aprobación sino un aviso, y la decisión que informa la tomó
el agente en lugar del dueño; un desvío ya construido se informa como construido sin aprobación y
nunca como aprobado, que es `CQ-19.1` acá. Y el informe de qué se contrastó, porque cero desvíos
declarados y cero piezas contrastadas se leen igual en un informe y son cosas opuestas.

**La versión no subió, y es la norma nueva funcionando por primera vez.** Preguntado por red el
2026-11-30, producción servía compuertas `2026.10.20` y textos `2026.10.7`: las versiones declaradas
en el árbol —`2026.10.21` y `2026.10.8`— **no las había recibido nadie**, así que la regla entró
actualizando esas entradas, con su huella, su narrativa y su fecha, en vez de declarar una versión
nueva. Es lo que D-103 corrigió seis días antes después de perder once versiones intermedias
(`PND-142`).

**Lo que esto no promete, escrito acá y no cuando falle:** que lo construido se corresponda con lo
declarado. Ninguna compuerta puede leer una arquitectura escrita en prosa y un repositorio y decir si
son la misma cosa —si pudiera, el desvío que importa ya estaría escrito— ni enterarse de un desvío
que nadie anotó. Lo que una máquina mira es la **declaración**, y por eso la regla avisa, se verifica
al cierre del pendiente y queda fuera del porcentaje del tablero, al lado de `CQ-29`. Lo que sí se
midió son los cuatro rojos deliberados de la regla, vistos caer de a uno: la fila borrada del anexo
japonés y una cara borrada del chino, que las ve la extracción de textos —la guarda que cubre los seis
idiomas que el validador no mira—, y la severidad cambiada y el enunciado borrado del castellano, que
los ve el validador.

## La relectura de lo escrito: la novena regla del contrato de convivencia

`D-107` (`PND-071`), del experimento de medición del método. La regla (5) del contrato prohíbe desde
el primer día reportar como hecho lo que no se verificó, y nunca dijo **cómo** se verifica una
escritura. Eso no es un detalle de implementación: es la diferencia entre una regla que se cumple y
una que se cree cumplida. El agente escribe un archivo, la capa que escribe le contesta que salió
bien, y el agente reporta que está hecho. Entre esas dos cosas hay un disco que nadie leyó.

La evidencia es de los dos lados y ninguna es razonada. El brazo autónomo del experimento convirtió
esta regla en un verificador con siete comprobaciones por archivo y **falló sobre sí mismo en su
primera corrida**: encontró un archivo con las secuencias de escape expandidas a bytes reales,
**byte nulo incluido**, de modo que la búsqueda de texto contestaba «archivo binario» en vez de
texto. Sin ese verificador el archivo quedaba roto en disco y el agente reportaba que estaba listo.
El mismo defecto rompió cuatro archivos en un día del lado del conductor, cazados de casualidad al
mirar un error de sintaxis. Y la reproducción sobre el corpus, el 2026-11-01: cuatro menciones de
«releer» en los 36 archivos y **ninguna** sobre releer lo que se escribió.

**Por qué es una regla numerada que nombra a otra, que es la parte interesante de la forma.** La
entrada pedía que entrara como **mecanismo** de la (5) y no como regla nueva, con un argumento que
es la señal de alarma del propio peldaño 1: un contrato con veinte reglas no lo respeta nadie. El
dueño eligió que fuera una regla del contrato. Las dos cosas se resolvieron sin negociar ninguna: la
(9) es una regla numerada —el prompt de cierre acepta *«las reglas 1 a 9»*— y **dice en su propio
texto** que es el mecanismo de la (5). Quien la lea no cuenta una obligación más; cuenta una
obligación que por fin tiene procedimiento.

Y dejó dos arreglos del mismo hueco, que es el que `PND-145` persigue: los prompts de cierre
japonés y chino aceptaban *«las reglas 1 a 6»* desde el 2026-11-01, y los manuales de esos dos
idiomas decían *«las seis reglas mínimas»*, **un mes** después de que el contrato pasara a ocho. La
pieza inglesa está candada byte a byte y ningún programa mira lo que dice un bloque traducido. La
cuenta, además, salió de la prosa de los ocho manuales: ahora dicen «las reglas mínimas», que es
`D-090` aplicado donde ya se había cobrado dos veces.

## El nombre de archivo es protocolo: la décima regla del contrato de convivencia

`D-108` (`PND-079`), del experimento. El dueño decidió la regla el 2026-11-01 con una frase y en el
acto —*«Ya lo decidí: el nombre de archivo es protocolo y no se traduce»*—; lo que faltaba, y es lo
que entra hoy, es que **el método lo diga**. Hasta ahora lo decía una herramienta, en un mensaje de
error, que es el peor lugar posible: lo lee el que ya está en rojo.

El daño medido no es hipotético y es de la clase que más incomoda, porque le pasa al lector que
**obedece**. El brazo autónomo escribió `docs/ARQUITECTURA.md` y `docs/DECISIONES.md` porque el
expediente del dueño pedía la documentación en castellano; la compuerta exigía `docs/DECISIONS.md` y
reportó **0 de 29 artefactos presentes**, con el contenido escrito y bien escrito. Y la tensión que
lo produjo no es error de nadie: el método entero empuja hacia el idioma del dueño —el nivel
principiante, el «respondé en mi idioma»— mientras su catálogo espera nombres en inglés.

Lo llamativo es que el principio ya estaba escrito dos veces y nunca había llegado a las rutas.
Medido sobre el dato el mismo día: las cuarenta y dos rutas que declaran los veinticuatro peldaños y
las ocho estaciones no tienen una sola tilde ni una eñe, y el corpus decía *«no se traducen»* **una
sola vez**, de las claves del archivo de configuración (D-075). El nivel de datos va en inglés
porque no está traducido (D-051); las claves que una herramienta lee no se traducen (D-075); y las
rutas de los artefactos, que son nivel de datos por el mismo argumento y son lo primero que un
proyecto escribe, no las cubría ninguna de las dos.

Entra en tres lugares y ninguno es un peldaño nuevo. El **contrato de convivencia**, como la décima
regla mínima y la única de las diez que no habla de conducta sino de **direcciones**. El contrato
del **peldaño 2**, en la oración que ya declara sus cinco rutas y que ya decía que una compuerta no
puede mirar un archivo cuyo nombre nadie sabe. Y el **glosario** del documento principal, en los
ocho idiomas, porque «protocolo» usado así —el nombre como contrato— es vocabulario que el método
venía usando sin explicar. Lo que **no** entra, y es parte de la decisión: alias por idioma, que era
la otra salida y el dueño decidió la contraria.

## El riesgo aceptado llega con el aviso adentro: `CQ-31`

`D-109` (`PND-073`), del experimento de medición del método. El peldaño 6 exige desde el primer día
que cada decisión quede escrita con el nombre del dueño, la fecha y sus palabras exactas. Lo que no
exigía es lo que viene **después** de una clase particular de decisión: la que **acepta un riesgo**.
El dueño dice «me parece bien, acepto que en ese caso se pierda una venta», el registro guarda la
aceptación, el proyecto sigue, y el día que el caso ocurre nadie se entera, porque la aceptación no
vino con el aviso.

La evidencia no es una idea. Cuando el conductor del experimento aceptó el precio de una decisión de
arquitectura —que se pudieran morir cupos—, el brazo autónomo derivó **tres obligaciones no
opcionales** en vez de anotar la aceptación y seguir: la restricción en la base y no en el servicio,
la costura de verificación reconciliando sin leer el contador que verifica, y el barrido con
vigilancia desde el día uno. Las tres salen de la misma pregunta —*¿cómo nos enteramos el día que
esto pase?*— y ninguna estaba pedida por el método. Medido sobre las treinta y seis fuentes del
corpus: **cero menciones** de «riesgo aceptado», «peor caso aceptado» o «el precio». Y la frase con
la que el brazo lo planteó quedó adentro de la regla: *vos elegiste perder una venta, no elegiste no
enterarte*.

**La forma la decidió el dueño con dos cosas, y la segunda es la que la vuelve pagable.** La primera
es que **bloquea**: una aceptación sin mecanismo de aviso no cierra la decisión. La segunda es la
salvedad que recomendé y que aprobó en el mismo acto: que el aviso pueda ser tan barato como una
línea en un registro que alguien lee. Sin esa salvedad la regla obligaría a construir un monitor
donde el proyecto no lo necesita, y entonces empujaría a no escribir el riesgo, que es el peor de
todos los resultados: se pierden el aviso **y** el registro. Lo mismo vale para lo que la regla no
pide: no pide **mitigar** el riesgo, sólo instrumentarlo.

**Y tiene una mitad que no es prosa, que es la que vuelve posible la otra.** El registro de riesgos
aceptados entra como **dato**: la sección `accepted_risks` declara sus ocho campos —los cinco que el
peldaño 6 ya pedía de cualquier decisión, y los tres que son la regla: el mecanismo, dónde se mira y
si está declarado o construido—, y el peldaño 6 declara la ruta `docs/ACCEPTED_RISKS.md`. Con los
riesgos en prosa, la aceptación existe y nadie puede recorrer qué se aceptó; con el registro, una
máquina contesta por cada riesgo si tiene su aviso. Eso es lo que permite que la regla bloquee con
una compuerta y no con un rojo humano, y la distinción no la elegí yo: la primera versión declaraba
las dos cosas a la vez y el validador la rechazó con su razón escrita —*un rojo humano se verifica
al cierre, no por commit*—. Quedó mejor de lo que estaba.

## La cifra que nace envejecida: `CQ-32`

`D-110` (`PND-074`), del experimento, y con evidencia de los dos lados en la misma hora. No es un
error de medición: es una **propiedad** de cualquier cifra que dependa del estado del repositorio y
que viva dentro del repositorio. **El acto de guardarla la cambia.** El método ya exigía el comando
que produce el número y la **fecha**, y eso no alcanza: la fecha dice cuándo se midió y no sobre qué
árbol, y cuando alguien corre el comando seis semanas después y le da otro número, *«no reproduce»*
significa a la vez un error de medición y el paso del tiempo, que son exactamente las dos cosas que
hay que distinguir para saber si hay algo que arreglar.

La medición vino de los dos lados sin que ninguno supiera del otro. De las veinte cifras escritas a
mano en el documento de pronóstico del brazo autónomo, las **72 líneas de producto** reprodujeron
exacto y los **36 commits no: eran 37**, y el motivo que trajo es mejor que el error —*«el 36 era
cierto cuando se midió y envejeció al commitearse: el commit que trajo el documento es el 37»*—. Una
hora antes, el conductor estaba construyendo la compuerta que verifica que ninguna cifra de su paper
contradiga su archivo y la puso a contar en vivo las líneas del brazo: **habría dado rojo en el
commit siguiente**. Lo arregló guardando la cifra con el commit en que se midió y haciendo que la
compuerta **avise** en vez de ponerse en rojo cuando el árbol ya pasó de esa foto. Y la tercera
evidencia es la que no necesita argumento: el prompt que trajo el lote decía «catorce hallazgos» y
al recontarlos con un programa eran **quince**. Una regla cuya ausencia se cobra en el documento que
la viene a proponer no hay que defenderla.

**Entró el mínimo y no el mejor, por decisión del dueño y por una razón que ya estaba escrita.** El
pendiente proponía dos niveles: el par comando + commit como obligatorio, y —mejor— la cifra
viviendo en un archivo aparte que un verificador pudiera contrastar, para que dijera *«esta cifra es
la foto del commit X y el árbol está en Y, rehacela»* en vez de ponerse en rojo por envejecer. Entró
sólo el primero, porque el segundo necesita un verificador que no existe y **una compuerta que nace
en rojo se apaga sola**. Eso no quedó como una nota al pie: quedó como la cuarta cara de la regla,
que es el único lugar donde una exigencia se puede apagar de a una y por eso hay que enunciarla.

**Y bloquea con rojo humano, que es lo contrario de la regla que entró un lote antes.** `CQ-31`
bloquea con compuerta porque el registro de riesgos aceptados es un dato y una máquina puede
recorrerlo. Acá no hay dato: hay prosa, y ninguna comprobación puede recorrer la prosa de un
proyecto buscando cifras —para encontrarlas hay que entender qué es una cifra que depende del
repositorio—. Así que se verifica al cierre del pendiente, con el caso manual delante, y es la
tercera regla de la Parte A en esa condición: la oración del anexo que decía «las dos únicas» pasó a
nombrar tres, en los ocho idiomas.


## El puntero a una regla no lleva su número: D-112

`PND-148`, y la encontró **la guarda**, no una relectura. El 2026-11-30, escribiendo la línea del
peldaño 2 de D-108, puse en los ocho idiomas *«es la regla (10) del contrato de convivencia»*, y
`build/cuenta_de_reglas.mjs` devolvió seis hallazgos y la suite cayó. Tenía razón por un motivo que
no había pensado: **un número de regla escrito en otro documento es una cifra a mano que envejece**.
Si el contrato renumera, el puntero queda apuntando a otra cosa y no hay nada que lo mire. Es lo que
D-090 persigue, en un lugar donde yo lo estaba escribiendo de nuevo.

Lo incómodo era la frontera. La misma guarda **no vio** el puntero que yo había escrito un lote
antes —*«cuya regla (9) dice cómo se verifica una escritura»*—, porque la forma que esa comprobación
busca es de diez para arriba. El defecto es idéntico y la visibilidad depende de cuántas reglas
tenga el contrato el día que uno escribe el puntero. Así que había dos salidas: **sacar** el puntero
numerado, o **extender** la guarda a cualquier cifra pegada al sustantivo de regla —y entonces
registrar como exención el único documento que **sí** tiene que numerarlas, el contrato de
convivencia en los ocho idiomas, con el riesgo de que esa exención se vuelva el agujero por donde
pasa lo que la guarda vino a mirar—.

Entró la primera, que es la misma decisión que D-090 ya tomó para las cuentas: **sacar la cifra en
vez de vigilarla**. La regla se cita por lo que dice, o por el identificador estable que su
documento declara, y el número vive sólo adentro del documento que la numera, donde es su identidad
porque el prompt de cierre dice «acepto las reglas 1 a 10». La guarda de cifras **no se toca**.

**Y el barrido encontró lo que la decisión predecía, ya pasado.** Los tres punteros numerados que el
corpus tenía —dos en el camino heredado y uno en el manual del curso heredado, en los ocho idiomas—
apuntaban a las reglas del contrato del legado tal como estaban numeradas el **2026-10-18**, el día
que ese camino se escribió, cuando el método tenía seis reglas mínimas y las cinco del legado caían
en los números siete a once. D-078 llevó el método a ocho y esos cinco se corrieron a nueve-trece:
desde ese día *«es la regla 7 del contrato violada»* señalaba la regla del recibo de los números, y
*«el comportamiento actual es la especificación (regla 10 del contrato)»* señalaba la del nombre de
los archivos. Y desde `PND-149`, que les sacó la numeración al prompt, **no señalaban nada**.
Ninguna de las dos cosas la vio ninguna guarda, por la razón que cada una declara. Los tres pasaron
a citar el identificador que `PND-149` ya había creado para esto —`L1` y `L4`, las letras que el
prompt usa *«porque su número es el que sigue y no uno fijo»*—, en los ocho idiomas.

**Lo que esta decisión no hace, dicho acá.** No pone una compuerta. Lo único mecánico que existe
sigue siendo la forma A de la guarda de cifras, que ve el puntero de diez para arriba y no el de
nueve para abajo; la obligación queda escrita en `CLAUDE.md` y la evidencia es el barrido de los
ocho idiomas con su fecha. Es deliberado y es lo que el dueño eligió: la salida que agrega una
exención sobre el documento que la guarda vendría a cuidar deja un agujero del tamaño exacto del
problema.
