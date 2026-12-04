# Anexo H — Heurísticas de calidad de código y de usabilidad

**Estado: APROBADO Y EN PRODUCCIÓN.** No queda ninguna decisión abierta: la forma (D-043 y D-044), los interruptores (D-045 y D-046), el tablero (D-047) y las severidades iniciales con el peso de la accesibilidad (D-048, sección 10) están decididos. El documento está publicado en los ocho idiomas del método y sus dos prompts forman parte de la API de prompts: desde ahí, `build/prompts.mjs` exige el texto inglés idéntico byte a byte en los ocho o la construcción falla. Fecha: 2026-10-22.

Registro de las decisiones de este anexo: `docs/DECISIONES.md`, D-043 a D-048. El tablero de cumplimiento (sección 12) quedó decidido con dos cifras en D-047. El trabajo de implementación vive en PND-002.

## 1. Qué falta hoy, y por qué

El peldaño 9 ya mide el código y lo hace con una compuerta que no deja pasar: un formateador único, límites de tamaño (trescientas líneas por archivo, cuarenta por función), complejidad por función, código duplicado, código muerto, dependencias declaradas y usadas, cobertura con trinquete y pruebas de mutación donde hay usuarios reales. El número queda escrito en `docs/CODE_QUALITY.md`. Eso está resuelto.

Lo que no está resuelto es la otra mitad del producto. Verifiqué el corpus de peldaños: no hay una sola mención a usabilidad, a personas/perfiles ni a agrupación funcional. La interfaz se sostiene hoy en dos cosas: la captura que el dueño mira diez segundos y los casos de prueba manual. Las dos son buenas y las dos son humanas, caras y olvidadizas. Un sistema puede pasar la compuerta de calidad con honores y ser inusable: todo verde, y la persona no encuentra dónde cobrar.

Y hay un problema de segunda capa que sí es técnico pero se nota en la interfaz: cuando el mismo producto lo usan varios perfiles (administración, operación, consulta, cliente), las funcionalidades se habilitan en tres lugares distintos —la base, el menú y el guard de la ruta— que se escriben en momentos distintos y se desincronizan solos. El síntoma es siempre el mismo: alguien ve un botón que no le corresponde, o peor, alguien que sí tiene el permiso no encuentra la pantalla.

Las dos heurísticas que siguen atacan esas dos cosas con la misma forma: un catálogo corto de enunciados verificables, unos pocos instrumentos que los miden solos, y una vía de excepción declarada para cuando el proyecto necesita salirse.

## 2. El modelo: tres capas, una sola forma de regla

La tentación es hacer una lista de reglas y atarla al stack del primer proyecto. Eso envejece mal: la regla de React no aplica en Angular, la de Angular no aplica en un servidor con plantillas, y en dos años media lista queda muerta. La propuesta separa tres capas.

**Capa 1 — Núcleo agnóstico (no se negocia).** Enunciados sobre resultados, no sobre herramientas. "Hay un solo formateador y nadie discute con él" aplica igual en TypeScript, PHP o Go. El núcleo se enumera con identificadores estables y no cambia de proyecto en proyecto.

**Capa 2 — Adaptador por stack (configurable).** Para cada regla del núcleo, cada familia de frontend declara *con qué* se mide y *con qué umbral*. Un proyecto React con Vite, uno Next, uno Angular, uno de servidor con plantillas, uno mobile y uno de línea de comandos son seis adaptadores distintos del mismo núcleo. Acá vive todo lo que el usuario pidió como "configurable por frontend".

**Capa 3 — Decisiones del proyecto (declaradas).** Los umbrales concretos y las exenciones. No se inventan: se piden al dueño y quedan escritas, igual que el dimensionamiento del peldaño de arquitectura. Si un umbral no está declarado, corre el del adaptador y queda registrado como tal.

Cada regla se escribe siempre con la misma ficha de seis campos:

| Campo | Qué contiene |
|---|---|
| `id` | Identificador estable (`CQ-07`, `UX-12`). No se reutiliza nunca. |
| Enunciado | Una sola oración, en imperativo, sobre un resultado observable. |
| Por qué | El daño concreto que evita. Si no hay daño, la regla sobra. |
| Cómo se verifica | El instrumento: compuerta automática, consulta a la matriz, prueba de extremo a extremo o caso manual. |
| Severidad | `BLOQUEA` (la compuerta da rojo y no se cierra el bloque), `AVISA` (abre un pendiente), `REGISTRA` (solo queda en el documento). |
| Aplica a | Perfiles donde rige. Fuera de ellos no corre, y eso no es una excepción: es alcance. |

**La excepción se declara, nunca se omite.** Una regla se apaga con un registro de cuatro campos: identificador, motivo en una línea, quién lo autoriza (el dueño, no el agente) y fecha de revisión. Una regla apagada sin registro es un fallo de la compuerta, no una decisión. Es el mismo criterio que el método ya usa para no aceptar un límite subido "para pasar".

**Una regla puede tener caras, y se apaga una sola (D-078).** Una cara es un corte del mismo enunciado con identificador propio —`CQ-19.1`, `CQ-19.2`—, append-only como el de las reglas y nunca reciclado. Existen por una razón mecánica y no de redacción: sin identificador no se puede apagar una sola, y una regla que sólo se puede apagar entera empuja a apagar de más. El registro de apagado es el mismo de arriba, con el identificador de una cara en el lugar del de una regla, y un registro cuyo identificador no resuelve ni a una regla ni a una cara es un apagado colgante, que es rojo. Tres cosas de esto no se negocian. Una regla con cualquier cara apagada **no se informa como cumplida**: el reporte dice "CQ-19: tres de cuatro caras, una apagada con su motivo" y nunca un porcentaje solo, que es el criterio del apagado observable aplicado adentro de una regla. La cuenta de caras **se deriva** del dato y no se escribe, como cualquier cifra que vive al lado del nombre de una colección. Y el tablero de la sección 12 cuenta caras y no reglas para una regla que las tiene, o el porcentaje miente. Y `CQ-18`, que era la única regla con caras no direccionables —cinco comprobaciones en una sola oración, ninguna con identificador propio—, recibió las suyas el 2026-11-30: entraron como entradas nuevas con su `since_version`, sin editar el enunciado de la regla y sin mover su severidad, que es la forma que D-089 fijó para una cara que llega después de la publicación.

## 3. Los cuatro instrumentos

Ninguna heurística sirve si su verificación es una opinión. Son cuatro, y cada regla declara a cuál pertenece.

1. **Compuerta automática.** Corre en cada push y en el cierre de bloque. Devuelve verde o rojo. Es barata, es repetible y no discute. Mide todo lo que se puede contar.
2. **Consulta a la matriz.** La matriz de funcionalidades por perfil (ver B2) es un artefacto declarativo; el menú, el ruteo y los permisos se derivan de ella. Comprobar la matriz es comprobar la interfaz. Es la pieza que convierte una parte de la usabilidad en algo verificable por máquina.
3. **Prueba de extremo a extremo por perfil.** Para cada perfil declarado, un guion que entra como ese perfil y compara el conjunto de funcionalidades alcanzables contra la fila de la matriz: *ni de menos ni de más*. Es la prueba que atrapa las dos desincronizaciones típicas (el botón que sobra y la pantalla que falta).
4. **Caso manual.** Lo que ninguna máquina juzga: si la agrupación se entiende, si la tarea se completa sin ayuda, si el texto está en el idioma del usuario. Se ejecuta con personas y se registra, como ya manda el peldaño 10.

## 4. Parte A — Calidad de código

El núcleo extiende el peldaño 9: no lo reemplaza ni lo contradice, le pone nombre, severidad y adaptador a cada cosa que ya se mide, y agrega lo que hoy falta, que es la interfaz vista como código.

| id | Familia | Enunciado | Verifica | Severidad |
|---|---|---|---|---|
| CQ-01 | Forma | Hay un solo formateador, corre sin intervención y no admite discusión. | Compuerta | BLOQUEA |
| CQ-02 | Forma | Hay un solo linter por repositorio y sus reglas son las mismas para todo el mundo; se apaga una regla con motivo escrito, nunca en un archivo suelto. | Compuerta | BLOQUEA |
| CQ-03 | Tamaño | Ningún archivo supera el límite declarado (arranca en 300 líneas) y ninguna función el suyo (arranca en 40). | Compuerta | BLOQUEA |
| CQ-04 | Complejidad | Ninguna función supera el límite de caminos declarado. | Compuerta | BLOQUEA |
| CQ-05 | Duplicación | No entra duplicación nueva: el bloque copiado se extrae o se justifica. | Compuerta | BLOQUEA |
| CQ-06 | Muertos | No hay código muerto: funciones, variables, importaciones, ramas y dependencias sin uso. | Compuerta | BLOQUEA |
| CQ-07 | Tipos | Si el lenguaje permite tipos, el proyecto los usa en serio; el tipo "cualquiera" es una excepción declarada, no un hábito. | Compuerta | AVISA |
| CQ-08 | Pruebas | La cobertura no baja: el número de hoy es el piso de mañana. | Compuerta | BLOQUEA |
| CQ-09 | Pruebas | Con usuarios reales, el puntaje de mutación se mide por bloque y cada mutante que sobrevive en código nuevo abre un pendiente. | Compuerta + registro | BLOQUEA |
| CQ-10 | Dependencias | Toda dependencia está declarada, se usa y no trae un árbol de terceros desproporcionado a lo que aporta. | Compuerta | AVISA |
| CQ-11 | Secretos | No hay credenciales, claves ni cadenas de conexión en el repositorio, ni en el historial nuevo. | Compuerta | BLOQUEA |
| CQ-12 | Interfaz | La interfaz no decide: ninguna pantalla ni componente contiene reglas de negocio (qué se puede, cuánto sale, qué estado sigue). Vive en el dominio y la vista lo consulta. | Revisión al cierre + caso manual | BLOQUEA |
| CQ-13 | Interfaz | Cada llamada al servidor pasa por un cliente único y tipado; ninguna pantalla arma su propia petición a mano. | Compuerta (búsqueda) | BLOQUEA |
| CQ-14 | Interfaz | Hay un solo lugar donde vive el estado compartido; la duplicación de estado entre pantallas es un fallo, no un atajo. | Revisión al cierre | BLOQUEA |
| CQ-15 | Interfaz | Todo texto visible sale de un catálogo de traducciones; ninguna cadena de usuario queda escrita dentro del componente. | Compuerta (búsqueda) | BLOQUEA |
| CQ-16 | Interfaz | Todo elemento interactivo lleva identificador estable y rol, para que la prueba automática lo encuentre por nombre y no por posición. | Compuerta (búsqueda) | BLOQUEA |
| CQ-17 | Interfaz | Todos los colores, espaciados y tipografías salen de tokens; ningún valor mágico suelto en la hoja de estilos. | Compuerta (búsqueda) | BLOQUEA |
| CQ-18 | Interfaz | La accesibilidad básica se verifica sola: contraste, etiquetas en los campos, foco visible, navegación por teclado en los flujos principales, imágenes con texto alternativo. | Compuerta | AVISA |
| CQ-19 | Recibo | Todo instrumento con el que el proyecto decide declara las condiciones en que su número vale: qué conjunto esperaba recorrer y cuánto recorrió, de qué depende, y qué informa cuando no pudo mirar. Un instrumento cuyo silencio se lee igual que la salud no mide: tranquiliza. | Compuerta + caso manual | BLOQUEA |
| CQ-20 | Privilegio | Una verificación corre con el privilegio mínimo para verificar y con ninguno más, y que no pudo hacer daño se mide, no se promete. | Compuerta + caso manual | BLOQUEA |
| CQ-21 | Alcance | Toda verificación declara hasta dónde llegó su corrida, y lo que quedó más allá de ese punto se cuenta como no verificado y nunca como sano: un doble que ninguna corrida atraviesa, un artefacto que nadie corrió y un paso que ninguna ejecución alcanzó no dicen que lo de adelante ande, dicen que nadie lo miró. | Compuerta + caso manual | BLOQUEA |
| CQ-22 | Contraste | Un número que el proyecto mide contra un requisito que el proyecto declaró se contrasta, y el resultado del contraste es el veredicto: una medición que existe y que nadie comparó con su umbral no verificó nada. Que la medición exista es el principio de la verificación y no su final. | Compuerta + caso manual | BLOQUEA |
| CQ-23 | Procedencia | Un veredicto vale por dónde corrió, cuándo corrió y dónde quedó escrito: sobre el árbol que queda, después del último cambio que afecta lo que mide, sobre artefactos de este trabajo, y con su salida en un lugar que sobrevive a la corrida. Un verde que no puede decir esas cuatro cosas no es un verde viejo: es el verde de otra cosa. | Compuerta + caso manual | BLOQUEA |
| CQ-24 | Registro | Un registro contesta la pregunta para la que existe, sobre todo su recorrido: los campos con los que se contesta esa pregunta los escribe el camino que produce el hecho, y el tramo que quedó fuera de su alcance se informa como fuera de alcance y nunca como cero. | Compuerta + caso manual | BLOQUEA |
| CQ-25 | Lo servido | Toda afirmación sobre lo que un sistema publica se verifica contra LO QUE SE SIRVE, por red, y no contra el repositorio. Una comprobación que sólo lee el árbol no la puede establecer en ninguna de las dos direcciones: algo commiteado puede no llegarle nunca al lector, y algo que nadie commiteó puede llegarle. | Compuerta + caso manual | BLOQUEA |
| CQ-26 | Geometría | Lo dibujado se verifica por su geometría resuelta —dónde quedó cada caja y cuánto mide— y no por el árbol de elementos: ningún elemento interactivo recortado, ninguno superpuesto con otro, y ningún texto ni área de toque por debajo del mínimo que el proyecto declaró, en cada una de las medidas de pantalla que declaró. Una pantalla con todos sus elementos presentes y bien etiquetados puede ser inusable por dónde terminó cada caja. | Compuerta + caso manual | BLOQUEA |
| CQ-27 | Licencias | La licencia de todo lo que el proyecto arrastra se inventaría —cada dependencia, también las que trajo otra dependencia, con su nombre, su versión y su licencia— y lo que cae fuera de la lista que el proyecto declaró se informa con la obligación que impone el día que el producto se distribuya, y no sólo con su nombre. El método inventaría y avisa: aceptar esa consecuencia, o reemplazar la pieza, lo decide el dueño y queda escrito. | Compuerta + caso manual | AVISA |
| CQ-28 | Especificación | Toda afirmación sobre lo que el sistema tiene que cumplir es una fila de la tabla de la especificación, y no sólo las funcionalidades: la volumetría que soporta, el tiempo de respuesta pretendido, las condiciones de diseño generales, las de los casos particulares, las de los casos borde y las piezas que hay que construir. Cada fila declara su categoría, la prueba que la cubre, cómo se la vio fallar y qué peldaño completa cada celda; y el documento de la especificación se escribe desde esa tabla y no al lado de ella. Una afirmación que vive en la prosa no se puede contar ni contrastar. | Consulta a la matriz + compuerta | BLOQUEA |
| CQ-29 | Especificación | Que la tabla tenga TODA afirmación de cumplimiento del sistema lo juzga una persona, y el agente le deja el trabajo hecho: antes de que el bloque cierre recorre lo que el proyecto declaró y dice, afirmación por afirmación, cuál llegó a la tabla y cuál quedó en prosa. Una afirmación que quedó en prosa se informa como afirmación sin fila y nunca como afirmación que no existe. | Caso manual | AVISA |
| CQ-30 | Correspondencia | Lo que el agente construye se corresponde con lo que declaró el documento que lo contrató, y el desvío se gobierna en vez de prohibirse: cada apartamiento se escribe donde vive ese documento —qué declaraba, qué se construyó en su lugar, por qué, y de qué clase es: mejora encontrada construyendo, o prerrequisito que no se puede cumplir— y la aprobación del dueño va antes de construirlo. Un desvío que nadie escribió deja al documento declarando algo que ya no es cierto, y ese documento es el que leen los peldaños que vienen después. | Caso manual | AVISA |
| CQ-31 | Riesgo aceptado | Por cada riesgo que el dueño acepta, el proyecto declara el mecanismo que avisa el día que el caso ocurre, y una aceptación sin ese mecanismo no cierra la decisión: el dueño eligió pagar un precio, no eligió ser el último en enterarse. El registro de riesgos aceptados es un dato —cada riesgo con su mecanismo y con dónde se mira—, y no un párrafo en el registro de decisiones; y el aviso puede ser tan barato como una línea en un registro que alguien lee. No pide mitigar el riesgo: pide instrumentarlo. | Compuerta + caso manual | BLOQUEA |
| CQ-32 | Cifra medida | Toda cifra que dependa del estado del repositorio se escribe con dos cosas al lado: el comando que la reproduce y **el commit en que se midió**. La fecha dice cuándo se midió y no sobre qué árbol, y el árbol es lo único que vuelve reproducible la cifra: sin el commit, «no reproduce» significa a la vez un error de medición y el paso del tiempo, que son justo las dos cosas que hay que distinguir para saber si hay algo que arreglar. No reemplaza a la cifra derivada: donde el dato declara la colección, la cuenta se deriva y no se escribe. | Caso manual | BLOQUEA |

Las reglas CQ-12 a CQ-18 son las que hacen que "calidad de código" signifique algo en el frente. Sin ellas, el proyecto puede tener mutación al noventa por ciento y una pantalla que calcula el total con su propia aritmética en un componente: el peor de los dos mundos, porque el cálculo duplicado pasa todas las pruebas del backend.

**Las cinco caras de CQ-18, y por qué llegaron un mes después (D-078, registro `PND-082`).** El mecanismo de las caras lo inventó D-078 el 2026-11-01, y ese día se lo dio a `CQ-19` y a `CQ-20`, que nacían con él. `CQ-18` quedó afuera a propósito, y la propia decisión lo dejó escrito acá y en el dato: cinco comprobaciones en una sola oración, ninguna con identificador, así que era la única regla con caras no direccionables —y darles identificador es agregar y no renombrar, o sea trabajo aparte y no una corrección—. Lo que ese mes dejó a la vista es el costo: un proyecto con una pantalla heredada que no se puede recorrer con el teclado tenía que apagar `CQ-18` **entera**, y se quedaba sin contraste, sin etiquetas y sin texto alternativo de paso. Es exactamente la forma del defecto que el mecanismo existe para evitar —una regla que sólo se puede apagar entera empuja a apagar de más—, y la tenía adentro justo la regla de la accesibilidad, que es la que más razones legítimas tiene para apagar una parte y seguir cumpliendo el resto. El 2026-11-30 las cinco recibieron su identificador, con la forma que D-089 ya había fijado para `CQ-21.4`: **entradas nuevas con su `since_version`**, que el diferencial de un upgrade cuenta, y **el enunciado de `CQ-18` sin cambiar una palabra**. La severidad tampoco se movió: sigue avisando, y sigue escalando a bloquea donde el umbral de los usuarios de afuera esté declarado. Lo que cambió es qué se puede apagar con su motivo, que ahora es una comprobación y no la accesibilidad.

#### Las cinco caras de CQ-18

| id | Cara | Enunciado |
|---|---|---|
| CQ-18.1 | El contraste | El contraste entre un texto y su fondo se mide y se informa medido, pantalla por pantalla, y no se da por bueno a ojo. Es la comprobación que una máquina hace mejor que una persona —un color que al autor le parece legible deja afuera a quien no ve como él— y es la que un proyecto con una paleta heredada necesita poder apagar sola, porque una paleta se cambia en un lote propio y no apagando la accesibilidad entera. |
| CQ-18.2 | Las etiquetas de los campos | Cada campo dice qué se escribe en él con una etiqueta que un lector de pantalla pueda anunciar, y no con un texto de ejemplo adentro del campo que desaparece al escribir. Un campo sin etiqueta es un campo que, para quien no ve la pantalla, no tiene nombre; y es la cara que se arregla de a un campo, sin tocar el diseño, así que apagarla casi nunca se justifica. |
| CQ-18.3 | El foco visible | Dónde está el foco se ve siempre, en cada elemento que puede recibirlo, y no se apaga para que el diseño quede más limpio. Quien se mueve con el teclado necesita ver dónde está: un foco invisible deja a la persona adivinando en qué elemento va a caer lo próximo que escriba, y es el defecto que un diseño prolijo introduce a propósito. |
| CQ-18.4 | La navegación por teclado en los flujos principales | Los flujos principales se recorren completos sin mouse y el foco no queda atrapado. Es la cara que más veces va a necesitar apagarse con su motivo —una pantalla heredada que todavía nadie puede rehacer— y por eso es la que más justifica el mecanismo: apagarla no apaga el contraste, ni las etiquetas, ni el texto alternativo. Es la comprobación con la que se engancha UX-25 de la Parte B. |
| CQ-18.5 | El texto alternativo de las imágenes | Toda imagen que informa algo lleva su texto alternativo, que es lo único que recibe quien no ve la imagen. Es la comprobación con la que se engancha UX-26 de la Parte B, y acá tiene identificador propio por la razón de siempre: un proyecto que arrastra imágenes viejas sin texto no puede taparlas apagando la regla entera, que es lo que apaga también las cuatro comprobaciones que sí cumple. |

**Las dos reglas del recibo, y de dónde salieron (D-078).** CQ-19 y CQ-20 entraron el 2026-11-01 y no salieron de una idea: salieron de once fallos medidos en un experimento que estaba midiendo otra cosa. Todos tenían la misma forma —un instrumento que no pudo mirar y lo informó igual que la salud, o que miró menos de lo que creía haber mirado— y aparecieron por once caminos distintos, lo que hace muy improbable que sea el defecto de un programa. Lo que los vuelve dos reglas y no once es que se les puede hacer la misma pregunta: *¿cuál es el denominador de este número, y qué informa este instrumento cuando no pudo mirar?* CQ-19 es sobre lo que un instrumento **informa**; CQ-20 es sobre el **privilegio** con el que corre, que es parte de la verificación y no un detalle de operación. Cada una entra con sus caras, que es la forma que la sección 2 describe.

#### Las cuatro caras de CQ-19

| id | Cara | Enunciado |
|---|---|---|
| CQ-19.1 | El denominador | Toda medición que recorre un conjunto declara cuántos elementos esperaba recorrer al lado de cuántos recorrió, y falla cerrado cuando recorrió menos. No alcanza con distinguir el cero que es "no hay" del cero que es "no pude mirar": hay que distinguir el "menos porque no miré todo", que es el que se lee igual que la salud. |
| CQ-19.2 | La independencia | Ningún instrumento depende del recurso que mide. Cuando no se puede evitar, su informe declara de qué depende, y la caída de esa dependencia se informa como "no pude mirar" y nunca como salud. |
| CQ-19.3 | El universo, en las dos direcciones | Todo filtro, búsqueda o selección declara el universo sobre el que corrió: "no encontré nada" y "no corrí" son dos resultados distintos y no se escriben igual, y un filtro que devolvió de más tampoco se aplicó. Una cifra que decide se mide dos veces, de dos formas distintas, antes de usarse. |
| CQ-19.4 | El hermano laxo | Cuando un control tiene contraparte en la cadena, o son el mismo instrumento con la misma configuración, o la diferencia está declarada: qué mide cada uno, cuál manda, y qué puede pasar uno y fallar el otro. Un control local más permisivo que el que decide es un verde que miente. |

**En qué se diferencia del recibo del peldaño 8.** Son el mismo concepto sobre objetos distintos, y por eso llevan el mismo nombre: el recibo del peldaño 8 es un artefacto que un plan produce —el rojo con su comando exacto, su versión, sus números y su código de salida, pegado tal cual—, y el recibo del instrumento es la condición que un número trae al lado para poder leerse. Uno se exige una vez por candado; el otro, cada vez que una cifra decide algo. Dicho al revés, que es como se chequea sin pensar: si lo que tenés delante es un test, pedí el recibo del peldaño 8; si es un número, pedí el de CQ-19.

#### Las dos caras de CQ-20

| id | Cara | Enunciado |
|---|---|---|
| CQ-20.1 | El efecto no declarado | Un comando que se presenta como de sólo lectura corre sin permiso de escribir, y el privilegio con el que corrió se declara al lado de su resultado. Un instrumento que escribe mientras dice que no deja al dueño decidiendo sobre un estado que el propio instrumento cambió. |
| CQ-20.2 | La sonda que sólo es inofensiva cuando falla | Una sonda que ejerce una operación destructiva para comprobar que está impedida corre donde su sentencia no puede aterrizar, y su informe prueba que el estado quedó idéntico contándolo antes y después. Una sonda cuyo daño depende de que el impedimento funcione no verifica el impedimento: lo apuesta. |

La pareja de CQ-20 con la rutina del rojo del peldaño 8 se lee sola: el rojo primero exige que una prueba **pueda** detectar; CQ-20 exige que al detectar **no rompa**.

**La regla del alcance, y por qué es una y no tres (D-087).** CQ-21 entró el 2026-11-03 y tampoco salió de una idea: salió de tres defectos medidos en el mismo experimento, en el segundo lote, y los tres tenían una forma que se dice en una línea —**un artefacto correcto que no llega al único lugar donde produce efecto**—. El caso de prueba escrito que nadie ejecutó. El caso corregido que nadie volvió a correr. Y el puerto doblado que ninguna prueba atravesó, que es el que vale la mitad del precio: un brazo del experimento construyó su vista sobre un puerto con su doble, que es lo que el método empuja a hacer para que la vista sea verificable, y ese puerto escuchaba un solo tipo de evento mientras cuatro de los cinco controles emitían otro. **Cuatro controles muertos en un navegador, con ochenta y un archivos de prueba en verde encima**, y entre ellos uno que afirmaba exactamente lo que estaba roto, verde porque recorría los oyentes del nodo falso y los llamaba a mano. En los ochenta y un archivos no había un solo apretón de botón. Lo que los vuelve una regla y no tres es que se les puede hacer la misma pregunta: *¿hasta dónde llegó esta corrida, y qué parte del artefacto quedó sin atravesar?*

Y hay que decir de dónde viene la redacción, porque no es mía. La mía pedía *"al menos una prueba que lo atraviese de verdad, contra la implementación real"*, y el brazo la aceptó y mostró con su propio código que **no alcanza**: una de sus pruebas ya corría la implementación real, contra un documento de mentira que invocaba al oyente sin mirar el evento. Atravesaba el adaptador de verdad y seguía sin ver el defecto. La que quedó es la suya, y es la de `CQ-21.1`: el otro lado tiene que ser **el otro lado de verdad**. Su costo también lo midió él, que es la objeción que esta cara va a recibir: **una corrida, quince segundos y seis décimas, cero paquetes nuevos**.

#### Las cuatro caras de CQ-21

| id | Cara | Enunciado |
|---|---|---|
| CQ-21.1 | El otro lado de verdad | Todo puerto con doble de prueba tiene al menos una corrida que lo atraviesa hasta el otro lado de verdad, y el otro lado es lo que el puerto está doblando: si ahí hay un navegador, un sistema operativo, una base o la red, no hay forma de cumplirla sin eso, y ninguna cantidad de dobles fieles la sustituye. |
| CQ-21.2 | Escrito no es corrido | Un artefacto de verificación que nadie corrió cuenta cero y no media verificación, y su cifra viaja al informe donde se decide y no sólo al archivo donde el artefacto vive: un número que hay que ir a buscar no frena a nadie. |
| CQ-21.3 | El caso vuelve entero | Una ejecución informa hasta qué paso llegó, y los pasos que no alcanzó no pasaron ni fallaron: cuando se arregla lo que falló, el caso vuelve a correr entero y deja una fila de ejecución nueva posterior al arreglo, y una corrección no se cierra con la verificación del paso que falló. |
| CQ-21.4 | El rojo llegó a la afirmación | Un rojo prueba lo que dice probar sólo si la corrida llegó hasta la afirmación: un rojo que es una excepción —el código mutado no compila, el archivo no se parsea, el entorno no arrancó— no falsó nada, porque la afirmación ni pasó ni falló, y declarar cazada una mutación por ese rojo es dar veredicto sobre un paso que la corrida nunca alcanzó. |

**En qué se diferencia de `CQ-19.1`, que es la pregunta que va a hacer el primer lector.** Son dos ejes y no el mismo dicho dos veces. `CQ-19.1` mira el **ancho**: de los elementos que un instrumento esperaba recorrer, cuántos recorrió. `CQ-21` mira el **fondo**: hasta qué capa, o hasta qué paso, llegó **una** corrida. Y se distinguen porque el caso del puerto los separa solo: los ochenta y un archivos corrieron los ochenta y uno, así que el denominador estaba perfecto y el fondo era cero. Un número puede tener su denominador completo y no haber tocado nunca la capa donde el defecto vive. Dicho al revés, que es como se chequea sin pensar: si la duda es *cuántos de cuántos*, es `CQ-19.1`; si la duda es *hasta dónde*, es `CQ-21`.

**Y lo que esta regla no promete, dicho acá y no cuando falle.** Ninguna compuerta puede verificar que la corrida que un proyecto declara atraviesa el puerto **de verdad**: lo que una máquina mira es la declaración —que el puerto esté en el inventario del peldaño 11, con su adaptador, su doble y la corrida que lo atraviesa nombrando qué hay del otro lado— y lo que decide si eso es cierto es una persona leyendo el comando. Esa es toda la compuerta que hay, y es más de lo que había: hasta el 2026-11-03 un proyecto con un puerto doblado y ninguna corrida que lo atravesara salía **exactamente igual** que uno que la tenía, y lo medí con el evaluador real sobre dos árboles que sólo diferían en eso. Lo mismo vale para `CQ-21.3`: que la fila nueva cubra *todos* los pasos lo dice quien ejecutó, no un programa. La cifra es mecánica; la verdad de la cifra es del dueño.

**Y la cuarta cara llegó después, el 2026-11-07, con D-089.** `CQ-21.4` no estaba el día que la regla entró y la trajo un defecto que encontró una compuerta y no una persona: el verificador de anclas de mutación de un brazo del experimento halló una mutación **declarada cazada porque la prueba se había puesto en rojo**, y la prueba se había puesto en rojo por un error de tipo y no por una afirmación fallada —el código mutado explotaba antes de llegar a la afirmación—. El rojo era real y no probaba lo que decía probar. El mismo día, en otro sistema, una guarda plantaba un mutante con los finales de línea del otro sistema operativo, el corredor no parseaba el archivo, y el recibo **le echaba la culpa al mutante**. Entra como cara de esta regla y no como regla propia porque la pregunta que la detecta es la de `CQ-21` palabra por palabra: la corrida no llegó hasta la afirmación, así que la afirmación es un paso que la corrida no alcanzó, y el enunciado de la regla ya dice que un paso que ninguna ejecución alcanzó no pasó ni falló. La pregunta mecánica, que se hace sin herramientas: **el rojo es una afirmación fallada, o es una excepción?** Es, además, la pareja exacta de la rutina del rojo del peldaño 8: el rojo primero exige que una prueba **pueda** detectar, `CQ-20` que al detectar **no rompa**, y `CQ-21.4` que el rojo que se exhibe como prueba **haya llegado hasta donde prueba algo**.

**Las tres reglas del tercer lote, y por qué son tres y no diez (D-089).** CQ-22, CQ-23 y CQ-24 entraron el 2026-11-07 y vienen de diez hallazgos: nueve que el brazo C1 del experimento A/B dejó al cerrar los veinticuatro peldaños —veintidós de veinticuatro sin override, que es la cifra correcta— y uno que no salió del brazo sino de un análisis de plataformas de herramientas. El dueño los trajo con una línea que es la que vuelve a casi todos una sola familia: **no aceptes «la medición existe» como criterio**. Y la familia se parte en tres al preguntarle a cada hallazgo qué es lo que nadie mira. *¿Contra qué se contrasta este número, y quién decidió?* es `CQ-22`. *¿Este veredicto es de este trabajo, y sigue existiendo?* es `CQ-23`. *¿Este registro puede contestar la pregunta para la que existe, sobre todo su recorrido?* es `CQ-24`. Las tres preguntas se pueden hacer a mano y las tres tienen respuesta falsable; por eso son reglas y no advertencias.

**CQ-22, el contraste, y el caso que la midió.** El peldaño 19 del brazo —pruebas de rendimiento en volumen y punto de ruptura— **cerró en verde con su requisito no funcional incumplido**: p95 de 557 a 911 milisegundos contra un techo declarado de 300, a doscientos simultáneos, con el pozo de conexiones de un módulo saturado desde veinte personas. Y la compuerta que lo dejó pasar **tiene razón en lo que mide**: verifica que el recibo exista, que cubra los cuatro flujos y que traiga sus umbrales o la imposibilidad escrita. Palabras del brazo, que es el que lo encontró: *"ninguna compuerta de la escalera pregunta si el número pasa"*. Eso es lo que esta regla cierra, y la consecuencia hay que decirla entera porque es grande: hasta el 2026-11-07 una escalera de veinticuatro peldaños se podía cerrar **completa**, con todos sus requisitos no funcionales incumplidos, y cada compuerta teniendo razón una por una.

La regla entra con **cuatro caras y no con una**, y cada una viene de una mitad distinta del mismo agujero. `CQ-22.2` es la mitad estructural y es la que el dueño pidió explícita: el requisito del caso decía *"p95 < 300 ms"* y **no decía a qué concurrencia**, así que el mismo sistema pasa a veinte personas y falla a doscientas, y un umbral sin su condición no se puede contrastar contra nada. `CQ-22.3` es la del peor caso, un peldaño más arriba: el manual de infraestructura y recuperación del brazo, cuatrocientas nueve líneas escritas *"para las tres de la mañana"*, declara en su sección 6, textual, **«No hay respaldos. Ninguno. De nada.»**, con el comando de verificación transcripto —y el peldaño 20 cerró en verde, porque la compuerta verifica que el manual exista y declare lo que no sabe, no que el respaldo exista—. Esa diferencia es la que esta cara marca y no se negocia: para el p95 la imposibilidad escrita es una salida legítima, porque hay sistemas donde la carga no se puede medir; *"no hay respaldos"*, escrito con toda la honestidad del mundo, **no puede cerrar un peldaño**. Un p95 que no pasa es un sistema lento y se descubre con usuarios enojados; un respaldo que no existe es un sistema del que no se puede volver, y se descubre el día que hace falta, que es el peor momento. Y `CQ-22.4` es la cara que el décimo hallazgo pidió con su propio cuidado escrito: si la exigencia termina siendo *"que exista un inventario"*, nace con el defecto que todo este lote viene a arreglar.

**CQ-23, la procedencia, y la medición que la ordena.** Tres de los diez hallazgos son el mismo veredicto mirado desde tres lados. El primero: una compuerta que **no es ciega y que no corre**. Un commit entró con una regla en rojo porque la cadena se había corrido **antes** de escribir el documento que la rompía, y el árbol estaba veintisiete commits adelantado, así que el gancho que mira el árbol que de verdad queda no corrió ninguna de las dos veces. El verde era **cierto y era viejo**. El segundo: dos corridas de la misma cadena en el mismo proyecto con resultados opuestos, y la diferencia era una sola cosa —una quedó en un registro en disco, ciento diez líneas con treinta y siete compuertas y cuatro en rojo, y la otra viajaba adentro de la respuesta y se perdió entera—. El tercero: un peldaño **en verde y sin hacer**, cuyos dos chequeos los resolvían los mismos dos archivos del peldaño anterior, con el pendiente del peldaño en cero entradas de trabajo; ninguna compuerta lo detectó y lo paró el brazo, negándose a aceptar su propio verde.

De los tres, la redacción de `CQ-23.3` es del brazo y hay que acreditarlo: *"la pregunta que lo detecta es una sola y se puede hacer a mano: qué archivo de esta lista no existía antes de empezar? Si la respuesta es ninguno, el verde es de otro."* La mía habría hablado de «artefactos propios del peldaño» y no le habría dado al lector una pregunta que puede hacer sin herramientas. Es la segunda vez que pasa —`CQ-21.1` también es suya— y conviene que quede escrito.

**CQ-24, el registro, y los dos defectos independientes que lo volvieron familia.** El titular del experimento era *"veinticuatro peldaños cerrados, cero cierres forzados"*, informado tres veces el mismo día y escrito en tres documentos. El brazo fue a verificarlo antes de copiarlo, y sobre los ciento noventa y cinco elementos de su registro midió esto: **cero** con el campo de forzado escrito, **veintiocho** que nombran la palabra en su prosa, **diez** cierres que la prosa declara forzados por el dueño bajo nueve autorizaciones, y de ésos **dos** que son tareas de la escalera —las dos con el motivo de cierre en «entregado» y ningún campo de forzado—. El campo existe para un momento exacto, el peldaño 23, y su propio esquema dice que es obligatorio *"para que la retrospectiva pueda contar los cierres forzados por motivo"*; en el único proyecto que llegó hasta ahí **nunca se escribió**, y la cuenta hubo que hacerla leyendo prosa, que es justo lo que el mecanismo venía a evitar. Hay un corolario que vale solo: la lista de nueve autorizaciones de la retrospectiva **omitía una**, porque se armó con una búsqueda de la palabra «override» y la prosa de ese elemento no la usa —un recuento por palabra sobre prosa libre es un instrumento que no puede garantizar su propia población, que es `CQ-19.3`—.

Lo que lo convirtió en regla y no en un arreglo fue la **segunda ocurrencia, independiente**, medida el mismo día del lote y en otro sistema escrito por otro autor: el programa de arranque de un panel escribía en su registro, que es de sólo agregar, un campo de motivo **constante** —*"arranque de la serie 2: el panel viejo tenía 1.23.5 en memoria"*—, cierto del primer arranque y falso de los tres siguientes, que quedaron archivados para siempre con un motivo que no era el suyo. El campo existía, se llenaba en cada fila, y mentía. Dos ocurrencias independientes del mismo patrón son una familia y no un descuido, así que `CQ-24.1` está redactada para la familia —*un campo obligatorio cuyo valor no se deriva del hecho que dice registrar*— y no para el campo que la trajo.

`CQ-24.2` es el otro hallazgo y es más barato de arreglar de lo que parece. Lo midió el brazo al escribir su retrospectiva: los **doce** primeros anti-patrones de su registro entraron **en un solo commit en el peldaño 11** y describen los peldaños 00 a 11, de los cuales los peldaños 00 a 04 informan **cero incidentes**. Sus palabras: *"tu pregunta —en qué paso cae cada incidente— no se puede contestar bien para el primer quinto del recorrido, que es donde se toman las decisiones más caras de deshacer."* El dueño ofreció dos salidas —que los registros nazcan en el peldaño 01, o que las filas retroactivas se marquen como tales— y la cara toma **las dos en una**, en ese orden, porque la primera evita el problema de raíz y la segunda es la que se puede cumplir en un legado donde el registro ya nació tarde. Y queda dicho que la primera sola no alcanza: un registro que existe desde el peldaño 01 y que nadie escribe informa cero igual.

**Y lo que estas tres reglas no prometen, dicho acá y no cuando fallen.** Ninguna compuerta puede verificar que el número que un proyecto declara sea el que midió, ni que la condición que un umbral declara sea la que gobierna el requisito, ni que una fila retroactiva esté marcada con honestidad. Lo que una máquina mira es la **declaración** —el veredicto al lado de la cifra, la condición al lado del umbral, el denominador de un inventario y la decisión de cada entrada, la fecha de un veredicto contra la del último cambio, el peldaño en que un registro nació— y la verdad de la declaración la decide una persona leyendo. Es la misma frontera que `CQ-21` escribió en su sección y vale repetirla: la cifra es mecánica, la verdad de la cifra es del dueño. Lo que cambia respecto de no tener la regla es que antes el silencio y la salud se escribían igual.

**CQ-25, lo servido, y las dos roturas del sitio del propio método (D-095).** CQ-25 entró el 2026-11-08 y es la primera regla que no sale del sistema de un cliente ni de un brazo del experimento: sale de dos roturas medidas en el sitio donde este método se publica, una por cada dirección del contraste, y la frase que las junta es del dueño: **servido no es publicado**. La primera [Ref. 47](REFERENCIAS.md#ref-47) es algo **commiteado que no llega**: el archivo de configuración que vuelve legible la interfaz de datos del portal estuvo commiteado y desplegado en verde el 2026-10-24, el transporte de la publicación lo excluía, y nunca llegó al servidor; lo encontró una persona preguntándose por qué lo publicado no se leía. La segunda [Ref. 48](REFERENCIAS.md#ref-48) es la contraria, y es la que ninguna guarda del método podía ver: el 2026-11-08 se midió que el hospedaje **inyecta** un script ajeno en las ochenta y cuatro páginas publicadas, cuatrocientos cincuenta y cuatro bytes agregados después del cierre del cuerpo, que ningún commit escribió. La guarda que el método ya tenía para el código de terceros dijo «0 hallazgos» esa misma mañana, y **era verdad**: lee el árbol. Lo que las vuelve una regla y no dos arreglos es que se les hace la misma pregunta, y se hace a mano: *¿esto que estoy afirmando de lo publicado se lo pregunté al repositorio o al servidor?* Y conviene decir el resultado de la semana entera, porque no es el de un pendiente: el método publicó la exigencia del inventario del código de terceros un lunes y su propio sitio la incumplió **dos veces** antes del viernes —una por un tercero que elegimos y otra por uno que no elegimos—, y las dos las encontró el método aplicándose a sí mismo. Una norma que no se rompe sola en la primera semana es una norma que nadie probó.

La regla entra con **cuatro caras** porque cada una se apaga sola, y dos de ellas llevan una exigencia que la primera redacción no tenía y que el dueño agregó con su motivo escrito. A `CQ-25.1` le faltaba **a quién y desde dónde** se le preguntó: «lo servido» no es una cosa sola, porque un servidor puede contestar distinto por cliente, por región y por momento, así que una sonda que pregunta desde un solo lugar con un solo cliente verifica **una respuesta** y no «lo servido»; sin esa declaración, la regla nacería con el defecto que `CQ-22.2` describe —un valor sin su condición— en la misma semana en que `CQ-22.2` se publicó. Y a `CQ-25.2` le faltaba **que el calendario haya corrido**: un calendario que falla en silencio deja la regla sin efecto y nadie se entera, porque el tablero sigue verde en razón de que no corrió nada —un veredicto que no prueba que algo haya corrido—, así que la última corrida lleva su fecha y una corrida ausente o vieja es **roja** y no silenciosa.

Y `CQ-25.4` queda **marcada como aplicación y no como invención**: «no haber podido mirar es rojo y nunca verde» es la familia del cero y ya está en el catálogo, en `CQ-19.1`. Se deja escrita acá porque el modo de fallo es concreto y la tentación es real —«la dirección no contestó» se lee como «no se agregó nada»—, pero con la referencia cruzada a la vista: sin ella el catálogo tendría dos reglas diciendo lo mismo, y el día que una se editara divergirían, que es la familia que D-044, D-077 y D-090 persiguen, esta vez adentro del catálogo. Por la misma razón **no hay una cara del universo**: que se verifiquen todas las páginas publicadas y no una es `CQ-19.3` —el universo en las dos direcciones— y se ancla por referencia en vez de repetirse. Y desde CQ-28 esa misma tabla lleva, además de las funcionalidades, las demás afirmaciones de cumplimiento del sistema, cada una con su categoría: las cinco columnas de arriba son las de una fila funcional, y las celdas nuevas —la categoría, el rojo con el que se vio fallar la prueba y qué peldaño completa cada una— están en la Parte A, con su regla. El archivo es el mismo y conserva el nombre con el que nació, porque una ruta declarada es protocolo y renombrarla rompería a todo el que ya la lee: lo que creció es la tabla, no su dirección. Y el menú se sigue derivando de sus filas funcionales.

Y lo que esta regla **no** promete, dicho acá y no cuando falle: ninguna compuerta puede verificar que la sonda haya preguntado desde donde dice haber preguntado, ni que el calendario que un proyecto declara sea el que de verdad corre. Lo que una máquina mira es la **declaración** —a qué dirección se le preguntó, con qué cliente, la fecha de la última corrida, y el contraste de los bytes contra el árbol— y la verdad de la declaración la decide una persona leyendo. Es la misma frontera que `CQ-21` y el tercer lote escribieron en sus secciones, y vale repetirla una vez más: la cifra es mecánica, la verdad de la cifra es del dueño.

**CQ-26, la geometría, y el hueco que el método tenía escrito desde el principio (D-097).** CQ-26 entró el 2026-11-28 y sale de contrastar el método contra un conjunto de reglas de afuera que el dueño trajo, igual que UX-29; una de esas reglas exige que en cada estado la pantalla se capture y se **mire**. El método ya exigía la captura —`UX-27`, y la mira el dueño antes de cerrar— y **no exigía nada sobre lo que la captura muestra**. Medido el mismo día sobre el corpus publicado: de los once términos de la geometría buscados en este anexo —recortado, superpuesto, desborda, área táctil, tamaño mínimo, medida de pantalla y los demás— **cero apariciones de cada uno**, y de sus ocho equivalentes en el nivel de datos, cero también. `CQ-18` cubre la accesibilidad básica y el contraste de color, y lo hace **sobre el árbol de elementos**: hay un botón, tiene etiqueta, se alcanza con el teclado. Dónde cayó cada caja y cuánto mide no lo miraba nadie, así que un botón cortado por el borde, un modal que tapa el campo que hay que llenar, dos elementos que se pisan y un texto de cuatro píxeles pasaban la escalera **completa** en verde.

**Por qué es compuerta y no juicio, que es lo que la vuelve posible.** Lo de esa lista que **no necesita opinión** sale todo de la geometría ya resuelta —el recorte contra el borde, la superposición entre elementos, el tamaño por debajo de un mínimo declarado— y es determinista: se mide, no se discute. La parte que sí es juicio —si la distribución acompaña, si la jerarquía deja ver qué importa— es `UX-30`, y va aparte justamente para que ésta pueda **bloquear**. El umbral del tamaño mínimo y la lista de medidas de pantalla **los declara el dueño del proyecto y el método no los inventa**: tienen sus tres identificadores de umbral —`minimum_text_size`, `minimum_tap_target` y `screen_sizes`— por la razón que D-076 ya registró, que una regla que dice «se declara como cualquier umbral» y no tiene id de umbral deja la ausencia de una clave significando dos cosas a la vez; y sin declarar se informan como umbral no declarado, que no es lo mismo que cumplido.

**Y no nombra ninguna herramienta, que acá costaba más que en otras reglas.** El conjunto de afuera propone, por nombre propio, un navegador de pruebas que mira las pantallas con visión, y habría sido la primera regla del método que nombra un producto (D-055). El enunciado dice **qué** se verifica —la geometría resuelta, dónde quedó cada caja y cuánto mide— y no con qué; con qué se mide es del adaptador y es ilustrativo, igual que las nueve claves de `measured_by`.

**Y lo que esta regla no promete, dicho acá y no cuando falle.** Que la pantalla sea buena. Mide que nada esté cortado, que nada se pise y que nada quede por debajo del mínimo declarado, en las medidas declaradas; una pantalla puede cumplir sus cuatro caras y ser confusa, fea o inútil. Eso es `UX-30`, que avisa en vez de bloquear, y la diferencia entre las dos es la frontera que este anexo escribe en todas sus secciones: la cifra es mecánica, y lo que la cifra no alcanza lo juzga el dueño.

**CQ-27, la licencia de lo que el proyecto arrastra, y la distancia que el método tenía consigo mismo (D-101).** CQ-27 entró el 2026-11-29 y sale del mismo contraste que UX-29, CQ-26 y UX-30: el conjunto de reglas de afuera que el dueño trajo el 2026-11-28 pedía en una línea que sólo se use software de licencia permisiva. Medido ese día sobre los veinticuatro contratos castellanos: la raíz «licenc», **cero apariciones en los veinticuatro**. El peldaño 18 escanea la cadena de suministro y recorre las dependencias, el código, los secretos del historial y la configuración; la licencia de lo que el proyecto arrastra no es ninguna de ésas. Un proyecto puede subir la escalera entera en verde y llevar adentro una dependencia cuya licencia lo obliga a publicar su código completo el día que distribuya el producto, y enterarse cuando el producto ya está vendido —porque lo pidió un cliente corporativo, o una auditoría de compra— deja dos salidas y las dos son caras. Y la distancia que lo volvía indefendible es contra el propio método: este repositorio reparte sus dos licencias por escrito, cada recurso publicado declara la suya y una prueba lo vigila en cada corrida. Lo practicábamos sobre nosotros y no se lo pedíamos al lector, que es la forma de D-063 y D-064 leída al revés.

**CQ-28 y CQ-29, la tabla de la especificación y lo que una persona tiene que juzgar sobre ella (D-102).** Las dos entraron el 2026-11-29 y las pidió el dueño con una frase que vale copiar: «cada afirmación relativa a cumplimiento del sistema ES UNA definición de la especificación». La matriz de la familia B2 ataba funcionalidades a pruebas, y eso dejaba afuera todo lo demás que un sistema tiene que cumplir: la volumetría, el tiempo de respuesta pretendido, las condiciones de diseño del caso general, las de los casos particulares, las de los casos borde y las piezas que hay que construir. Medido ese día sobre el corpus castellano: el tiempo de respuesta aparece en los peldaños 19 y 21, que lo **miden** y lo **monitorean**, y en ningún lugar que lo declare de antemano como obligación contrastable; y la palabra «casuística», **cero apariciones** en todo el corpus. Son dos reglas y no una por el mismo argumento de D-097: la forma de la fila —que tenga su categoría, su prueba, su rojo y su peldaño por celda— la mira una máquina y por eso bloquea; que la enumeración de afirmaciones esté **completa** no lo puede mirar ninguna comprobación, así que avisa, la juzga el dueño y queda fuera del porcentaje. Con una sola regla, o bloqueaba lo que nadie puede verificar, o avisaba sobre lo que sí se puede medir. Y hay una consecuencia que el dueño nombró antes que yo: las celdas **no las llena un solo peldaño** —la afirmación y su categoría al planificar, el rojo en el 8, el mutante en el 9, el número medido en el 19—, así que la tabla tiene que poder estar incompleta sin estar mal, y por eso cada celda declara de quién es.

**CQ-30, el desvío que se escribe donde vive el documento y se aprueba antes de existir (D-105).** CQ-30 entró el 2026-11-30 y no salió de un conjunto de reglas de afuera: salió de una respuesta del dueño el 2026-11-29, cuando le pregunté por qué el esqueleto tiene que corresponderse con la arquitectura. Contestó algo más grande que la pregunta: «porque el esqueleto lo arma el modelo, la cadena de CI/CD la arma el modelo, entonces es esperable que adhiera a las definiciones y que cualquier mejora vista al vuelo o incumplimiento de un prerrequisito imposible lo justifique y pida aprobación». Eso no habla de un peldaño: habla de **quién construye**, y el agente construye en casi todos. D-100 bajó la obligación a uno —el 4, contra la forma que el 3 declara— y medido ese mismo día sobre el Anexo H de los ocho idiomas, buscando las palabras de esta obligación como exigencia sobre lo que el agente construye: **ninguna regla la enunciaba**. Lo más cercano era la inferencia declarada de `UX-29.4`, que obliga a decir qué se está infiriendo cuando el diseño no lo dice y no cubre el caso en que el documento sí lo dice y el agente construye otra cosa; y `CQ-11`, la simetría productor-consumidor, mira dos piezas de código entre sí y no una pieza contra el documento que la contrató. Mientras tanto el método tiene por lo menos seis peldaños donde el agente construye sobre un documento que otro declaró —el 4 sobre la arquitectura, el 8 y el 9 sobre la matriz, el 15 sobre el esqueleto y sus compuertas, el 17 y el 19 sobre el dimensionamiento—, y en todos ésos un desvío silencioso no incumplía nada.

**CQ-32, la cifra que nace envejecida (D-110).** CQ-32 entró el 2026-11-30 y salió del experimento de medición del método, con evidencia de los dos lados en la misma hora. Le pedí al brazo autónomo reproducir dos de las veinte cifras escritas a mano en su documento de pronóstico: las **72 líneas de producto** reprodujeron exacto, y los **36 commits no, eran 37**. El motivo que trajo es mejor que el error: *«el 36 era cierto cuando se midió y envejeció al commitearse: el commit que trajo el documento es el 37»*. Del otro lado, una hora antes, yo estaba construyendo la compuerta que verifica que ninguna cifra de mi paper contradiga su archivo, y la puse a contar en vivo las líneas del brazo: **habría dado rojo en el commit siguiente**, porque el brazo escribe documentos todos los turnos. Lo arreglé guardando la cifra con el commit en que se midió y haciendo que la compuerta **avise** en vez de ponerse en rojo cuando el árbol ya pasó de esa foto. Los dos llegamos al mismo problema por caminos opuestos: él reproduciendo una cifra, yo construyendo un control. Y la tercera evidencia es la mejor: el prompt que trajo este lote decía *«catorce hallazgos»* y al recontarlos con un programa resultaron **quince**. Una regla cuya ausencia se cobra en el documento que la viene a proponer no necesita más justificación. Medido sobre las treinta y seis fuentes del corpus: *«con el comando que la produce»* aparece cuatro veces —el peldaño 7, las dos lecciones del manual y el camino heredado— y *«el commit en que se midió»*, **cero**. El peldaño 7 pide el comando y la **fecha**; la fecha dice cuándo y no sobre qué árbol. Y lo que lo vuelve más llamativo es que el método ya tenía la idea en otro peldaño: el 20 exige que la documentación se regenere *«en el mismo commit»* que el cambio, porque antes envejecía. La misma lógica no había llegado nunca a las cifras.

**Por qué el mínimo y nada más, que es la decisión del dueño.** La entrada proponía dos niveles: el par comando + commit como obligatorio, y —mejor— la cifra viviendo en un archivo aparte que un verificador pueda contrastar. Entró **sólo el primero**, y la razón la escribió la propia entrada: el segundo necesita un verificador que no existe, y una compuerta que nace en rojo se apaga sola. Por eso la cuarta cara dice lo que dice: un control sobre una cifra medida **avisa** y no se pone en rojo por envejecer. Y por eso esta regla **no** reemplaza a la cifra derivada: donde el dato declara la colección, la cuenta se deriva y no se escribe (D-077, D-090); este par es para lo que nadie puede derivar. Las dos son la misma familia —dos copias de un hecho, una que se actualiza sola y otra que no— y el lector tiene que poder saber cuál le toca.

**CQ-31, el riesgo que se acepta con el aviso adentro (D-109).** CQ-31 entró el 2026-11-30 y salió del experimento de medición del método, no de una idea. Cuando acepté el precio de una decisión de arquitectura —que se pudieran morir cupos—, el brazo autónomo derivó **tres obligaciones no opcionales** en vez de anotar la aceptación y seguir: que la restricción viva en la base y no en el servicio, que la costura de verificación reconcilie **sin leer el contador que verifica**, y que el barrido lleve vigilancia desde el día uno. Las tres salen de la misma pregunta —*¿cómo nos enteramos el día que esto pase?*— y ninguna estaba pedida por el método. La frase con la que el brazo lo planteó es la que quedó en la regla: *vos elegiste perder una venta, no elegiste no enterarte*. Medido ese día sobre las treinta y seis fuentes del corpus, buscando «riesgo aceptado», «peor caso aceptado» y «el precio»: **cero menciones**. El método tiene la aceptación del dueño en varios lugares —el dimensionamiento del peldaño 3, el apagado de una regla con su registro de cuatro campos, la excepción escrita de la urgencia en el camino heredado— y en los tres pide **el registro de la decisión**, nunca el aviso de que el caso ocurrió. El registro de apagado es el que está más cerca y conviene mirarlo, porque muestra la forma: identificador, motivo, quién autoriza y fecha de revisión. Lo que faltaba es un quinto campo de la misma clase: **con qué nos enteramos**.

**Por qué bloquea con compuerta y no con rojo humano.** Lo que una máquina mira es el **registro**: por cada riesgo aceptado, si tiene su mecanismo declarado y el lugar donde se mira. Eso es mecánico, y por eso bloquea. Lo que no es mecánico —si ese mecanismo le va a avisar a alguien de verdad— es el caso manual que la acompaña, y lo juzga el dueño. La mitad de datos es lo que vuelve posible la otra: con los riesgos aceptados en prosa, la aceptación existe y nadie puede recorrer qué se aceptó.

**Y lo que esta regla no pide, dicho acá y no cuando falle.** No pide **mitigar** el riesgo aceptado: pide instrumentarlo. Y no pide construir un monitor: el aviso puede ser una línea en un registro que alguien lee. Esas dos cosas son exactamente lo que la vuelve aceptable para un proyecto chico, y sin ellas la regla empujaría a no escribir el riesgo, que es el peor de todos los resultados posibles.

**Por qué es una regla del anexo y no un párrafo en cada contrato.** Las dos salidas estaban escritas con su costo y la eligió el dueño. Dejarlo peldaño por peldaño es barato por vez y garantiza que dentro de dos meses haya peldaños que lo pidan y peldaños que no, sin que nadie pueda decir por qué; una regla lo enuncia una sola vez y el contrato que la necesita la ancla. Es D-044 aplicado a una obligación transversal: una sola copia del texto, y el que la necesita la nombra. Y **no entra a ningún prompt**, porque lo que exige es sobre el sistema: la excepción escrita de D-096 es de una clase —las reglas sobre la conversación— y no autoriza copiar ninguna otra.

**Y lo que esta regla no promete, dicho acá y no cuando falle.** Que lo construido se corresponda con lo declarado. Ninguna compuerta puede leer una arquitectura escrita en prosa y un repositorio y decir si son la misma cosa —si pudiera, el desvío que importa ya estaría escrito—, y ninguna puede enterarse de un desvío que nadie anotó. Lo que una máquina mira es la **declaración**: que el documento esté nombrado, que cada desvío escrito traiga su razón, su clase y su aprobación fechada, y que el informe diga cuántas piezas se contrastaron. La verdad de la correspondencia la decide una persona leyendo, y por eso esta regla avisa, se verifica al cierre del pendiente y queda fuera del porcentaje del tablero.

**Por qué es una capa del 18 y no un peldaño nuevo.** Es la misma pieza de trabajo que el peldaño ya hace —recorrer el árbol de dependencias con una herramienta y resolver lo que aparece— y el 18 ya tiene lo que esto más necesita, que es el **calendario**: la licencia de una dependencia puede cambiar entre dos versiones, ya pasó con piezas grandes y conocidas, y un escaneo de una sola vez no lo ve. Un peldaño nuevo habría duplicado la compuerta y el informe para repetir un recorrido que ya existe.

**Por qué avisa, que es la decisión del dueño y no una concesión.** Las palabras son suyas: la aceptación de las licencias es del usuario; el método inventaría y avisa; le advierte al usuario las consecuencias de las licencias no permisivas que arrastra, y el usuario decide aceptar o no esas consecuencias. La parte mecánica es el inventario y el contraste contra la lista; la que no lo es es si una obligación es aceptable para este producto, y eso depende de cómo se distribuye y de qué se firmó con quién, que el método no sabe. Y conviene decir qué sí bloquea, porque no es que nada lo haga: una entrada del inventario que nadie resolvió es `CQ-22.4` —un inventario que el método exige cierra con una decisión por entrada— y ésa bloquea. Lo que avisa es la licencia; lo que no cierra es la falta de decisión.

**Y lo que esta regla no promete, dicho acá y no cuando falle.** Que el proyecto sea legal. No es un dictamen: ninguna compuerta puede decidir si una obligación de distribución se cumple, ni leer el contrato que el dueño firmó con su cliente, ni saber si lo que se entrega es un servicio o un programa. Lo que una máquina mira es el inventario, la lista declarada y la decisión escrita al lado de cada hallazgo; la verdad de esa decisión la decide una persona, y para lo que pasa de ahí hay abogados. Es la misma frontera de D-078, D-087, D-089, D-095, D-097 y D-099.

#### Las cuatro caras de CQ-22

| id | Cara | Enunciado |
|---|---|---|
| CQ-22.1 | El número contra su umbral | Toda cifra que un requisito declarado gobierna llega con su umbral al lado y con su veredicto —pasa o no pasa—, y la que no pasa es roja y no «medida». La imposibilidad escrita sigue valiendo como salida; el silencio no. |
| CQ-22.2 | El umbral con su condición | Un umbral declara la condición en la que vale —a qué volumen, a qué concurrencia, en qué entorno, sobre qué datos— y un umbral sin su condición se reporta como no declarado: el mismo sistema pasa a veinte personas y falla a doscientas, así que sin la condición no hay nada contra qué contrastar. La condición es una decisión del dueño y no se supone. |
| CQ-22.3 | La ausencia declarada no cierra | Una salvaguarda que el método exige y que no existe no cierra su peldaño por estar honestamente declarada. La diferencia con la imposibilidad escrita es mecánica: si lo que falta es el número, la honestidad alcanza y la medición queda pendiente; si lo que falta es la salvaguarda, no falta un número —falta el camino de vuelta—, y eso es un rojo con su proyecto previo. |
| CQ-22.4 | Cada entrada con su decisión | Un inventario que el método exige cierra con una decisión por entrada —aceptada, acotada o rechazada, con quién y cuándo—, y no con la lista existiendo. Un inventario completo cuyas entradas nadie resolvió es la misma medición que nadie contrastó, con otra forma. |

#### Las tres caras de CQ-23

| id | Cara | Enunciado |
|---|---|---|
| CQ-23.1 | Posterior al último cambio | Un veredicto es posterior al último cambio que afecta lo que mide, y corrió sobre el árbol que queda. Un verde cierto y viejo se lee igual que uno vigente; y una compuerta que mira el árbol definitivo y sólo corre al publicar deja un verde con fecha de vencimiento que nadie revalida. |
| CQ-23.2 | La salida sobrevive a la corrida | Toda verificación que puede durar más que el turno que la lanzó deja su veredicto donde el turno siguiente lo lee. Una salida que viaja adentro de la respuesta muere con ella, y lo que se pierde no es el trabajo —ése quedó— sino el veredicto, que es lo único por lo que se corrió. |
| CQ-23.3 | El artefacto es de este trabajo | De los artefactos con los que un paso cierra, al menos uno nació en él, y la pregunta que lo detecta se hace a mano y sin herramientas: cuál de esta lista no existía antes de empezar? Si la respuesta es «ninguno», el verde es de otro paso, y la compuerta midió bien el artefacto equivocado. |

#### Las dos caras de CQ-24

| id | Cara | Enunciado |
|---|---|---|
| CQ-24.1 | El campo lo escribe el hecho | Un campo obligatorio cuyo valor no se deriva del hecho que dice registrar puede ser cierto de sí mismo y falso del hecho: lo escribe el camino que produce el hecho, o el método declara que ese campo no es el registro del hecho y dice cuál lo es. Un campo constante, o vacío mientras el hecho ocurre y contado en la prosa de al lado, deja una cuenta que hay que hacer leyendo, que es justo lo que el campo venía a evitar. |
| CQ-24.2 | El registro nace antes del trabajo | Un registro que empieza a mitad del recorrido no puede contestar por el tramo anterior, y su cero ahí se lee como «no pasó nada». Nace antes del trabajo que registra, o las filas escritas hacia atrás se marcan como tales y el tramo sin registro se informa como no registrado y nunca como limpio. |

#### Las cuatro caras de CQ-25

| id | Cara | Enunciado |
|---|---|---|
| CQ-25.1 | Los bytes, y desde dónde se preguntó | El contraste corre por red contra la dirección publicada y compara BYTES, no afirmaciones. La sonda declara desde dónde y como quién preguntó, porque lo que se sirve puede diferir por cliente, por región y por momento. |
| CQ-25.2 | El calendario que corrió | Corre con calendario y no sólo con un commit, porque lo que el lado que sirve agrega o quita cambia sin un commit. La última corrida lleva su fecha, y una corrida ausente o vieja es roja. |
| CQ-25.3 | Las dos direcciones | El contraste corre en los dos sentidos: cae algo commiteado que no llega, y cae también una inyección declarada que dejó de estar. |
| CQ-25.4 | No haber podido mirar | No haber podido mirar es rojo y nunca verde. Es CQ-19.1 aplicada a este contraste, nombrada acá porque "la dirección no contestó" se lee como "no se agregó nada". |



#### Las cuatro caras de CQ-26

| id | Cara | Enunciado |
|---|---|---|
| CQ-26.1 | El recorte | Ningún elemento interactivo, y ningún texto que haya que leer para usarlo, queda cortado por el borde de la pantalla ni por un contenedor que esconde lo que sobra. Lo que se informa lleva la medida de pantalla en la que apareció, porque el mismo diseño entra a un ancho y se corta en otro. |
| CQ-26.2 | La superposición | Ningún elemento interactivo queda tapado por otro ni por una capa que no se puede cerrar. Dos cajas que se pisan no son un defecto estético: son una acción que no se puede ejecutar, y se ven igual que una pantalla sana en cualquier verificación que lea el árbol de elementos. |
| CQ-26.3 | El mínimo lo declara el proyecto | El tamaño mínimo del texto visible y el del área que hay que acertar los declara el proyecto, con los nombres que el dato declara, y el método no los inventa. Sin declarar se informan como umbral no declarado —nadie los miró— y nunca como cumplidos. |
| CQ-26.4 | Las medidas en que corrió | La verificación corre en cada una de las medidas de pantalla que el proyecto declaró y dice cuántas recorrió al lado de cuántas esperaba recorrer; una medida que no se pudo dibujar es roja y nunca verde. Es CQ-19.1 aplicada a esta verificación, nombrada acá porque «no pude dibujar esa pantalla» se lee igual que «esa pantalla está bien». |

#### Las cinco caras de CQ-27

| id | Cara | Enunciado |
|---|---|---|
| CQ-27.1 | El inventario entero | Aparece cada dependencia que el sistema arrastra, también las que trajo otra dependencia y no eligió nadie, con su nombre, su versión y su licencia. Una licencia que no se pudo determinar se informa como indeterminada y nunca como permisiva: es CQ-19.1 aplicada acá, nombrada porque «el paquete no declara licencia» se lee igual que «no hay nada que declarar». |
| CQ-27.2 | La consecuencia, escrita | Cada licencia que cae fuera de la lista se informa con lo que obliga el día que el producto se distribuya —qué habría que publicar, qué habría que atribuir, qué no se podría hacer— y no sólo con su nombre. Un nombre que el dueño no puede leer es un aviso que no avisa a nadie. |
| CQ-27.3 | La aceptación es del dueño | El método inventaría y avisa, y no bloquea: la consecuencia la acepta o la rechaza el dueño, entrada por entrada, con quién y cuándo. Lo que no cierra el peldaño es la entrada que nadie resolvió, y eso ya lo exige CQ-22.4: lo que esta regla avisa es la licencia, no la falta de decisión. |
| CQ-27.4 | La lista la declara el proyecto | Qué licencia es aceptable depende de cómo se distribuye el producto —un sistema que corre en el servidor de su dueño y uno que se entrega para que el cliente lo instale no tienen la misma lista—, así que la declara el proyecto con el nombre que el dato declara y el método no declara ninguna. Sin declarar se informa como umbral no declarado y nunca como cumplido. |
| CQ-27.5 | El calendario | Corre con el calendario del peldaño y no una sola vez, porque la licencia de una dependencia puede cambiar entre dos versiones y una actualización trae la nueva sin que nadie la mire. La última corrida lleva su fecha, y una corrida ausente o vieja es roja: es CQ-25.2 aplicada a este inventario. |

#### Las seis caras de CQ-28

| id | Cara | Enunciado |
|---|---|---|
| CQ-28.1 | La categoría | Cada fila declara si lo que afirma es funcional o no funcional, con los dos nombres que el dato declara. La clase de una afirmación no funcional —volumetría, tiempo de respuesta, condición de diseño, caso particular, caso borde, pieza a construir— la escribe el proyecto con sus palabras y esa lista **no está cerrada**: lo que se verifica es que la categoría esté, no que la clase salga de un catálogo. |
| CQ-28.2 | La prueba que la cubre | Cada fila nombra la prueba mecánica que la verifica, por su nombre en el árbol y no por una descripción. Una fila cuya prueba no se puede encontrar obliga a adivinar, y «cuántas afirmaciones quedaron cubiertas» se vuelve una cuenta de nombres que nadie siguió. |
| CQ-28.3 | Cómo se la vio fallar | Cada fila nombra también el rojo con el que se vio fallar a esa prueba y el mutante que atrapó. Una prueba verde que nadie vio en rojo no se informa como cobertura: es lo que el peldaño 8 ya exige del rojo y el 9 de la mutación, escrito acá como celda de la fila para que se pueda contar. |
| CQ-28.4 | Qué peldaño completa cada celda | La fila declara, celda por celda, el peldaño que la llena, y así la tabla la llenan varios peldaños sin que ninguna celda quede huérfana. Una celda vacía **en** el peldaño que le toca es un hallazgo; vacía **antes** de ese peldaño, no lo es, y confundir las dos cosas es lo que convierte una tabla honesta en una tabla que nadie actualiza. |
| CQ-28.5 | El documento se escribe desde la tabla | El documento de la especificación se escribe desde la tabla y se actualiza en el mismo pendiente que la mueve: la tabla produce y el documento consume, nunca al revés. Una afirmación que está en uno y no en el otro es un hallazgo, y un documento que se adelanta a la tabla es una tercera copia de la misma verdad. |
| CQ-28.6 | La cuenta se deriva | Cuántas afirmaciones hay, cuántas son funcionales y cuántas están cubiertas se deriva de las filas y no se escribe en ninguna prosa. Es la política que el método ya aplica a cualquier cifra pegada al nombre de una colección, acá donde la cifra es justamente la que el dueño va a querer leer. |

#### Las tres caras de CQ-29

| id | Cara | Enunciado |
|---|---|---|
| CQ-29.1 | El barrido, antes de cerrar | Antes de que el bloque cierre, el agente recorre lo que el proyecto declaró —el dimensionamiento, el tiempo de respuesta pretendido, las condiciones de diseño, los casos particulares, los casos borde y las piezas— y entrega la lista de cuáles llegaron a la tabla y cuáles no. El dueño juzga sobre esa lista y no sobre su memoria. |
| CQ-29.2 | La que quedó en prosa se informa | Una afirmación que quedó en la prosa de un pendiente, de una decisión o de un documento se informa como afirmación sin fila, y nunca como afirmación que no existe: es CQ-19.1 aplicada acá, porque «no la encontré» se lee igual que «no había ninguna». |
| CQ-29.3 | El veredicto es del dueño y queda escrito | Que la enumeración esté completa lo dice el dueño, con su nombre y su fecha, al cierre del bloque: ninguna comprobación puede mirar una lista de afirmaciones y decir si falta la que importa —si pudiera mirarla, la que falta ya estaría escrita—. Por eso esta regla avisa y queda fuera del porcentaje del tablero. |

#### Las cinco caras de CQ-30

| id | Cara | Enunciado |
|---|---|---|
| CQ-30.1 | El documento que contrató la pieza | Cada pieza que el agente construye nombra el documento que la contrató y el lugar de ese documento que la declara. Una pieza sin documento nombrado no se puede contrastar contra nada, y la correspondencia se vuelve una opinión sobre el parecido. |
| CQ-30.2 | El desvío se escribe donde vive el documento | El apartamiento se anota en el documento del que se apartó, y no sólo en el pendiente, en el commit o en la conversación: el que lee la arquitectura seis meses después lee el documento y no el historial. Un desvío anotado en otro lugar es un desvío que el peldaño siguiente no va a encontrar. |
| CQ-30.3 | La razón y la clase | Cada desvío declara por qué, y de qué clase es: mejora encontrada construyendo, o prerrequisito que no se puede cumplir. Las dos se revisan distinto —una contra lo que mejora, la otra contra lo que resultó imposible— y un desvío sin clase obliga al dueño a reconstruir de qué se trata antes de poder decidir. |
| CQ-30.4 | La aprobación va antes de construirlo | El dueño aprueba el desvío antes de que se construya, con su nombre y su fecha. Una aprobación posterior no es una aprobación sino un aviso, y la decisión que informa la tomó el agente en lugar del dueño. Un desvío ya construido se informa como construido sin aprobación y nunca como aprobado: es CQ-19.1 aplicada acá. |
| CQ-30.5 | No haber contrastado no es correspondencia | Que no haya desvíos escritos no se informa como correspondencia verificada: el informe dice qué piezas se contrastaron contra su documento y cuántas quedaron sin contrastar. Cero desvíos declarados y cero piezas contrastadas se leen igual en un informe y son cosas opuestas: es CQ-19.1 y CQ-19.3 aplicadas a esta verificación. |

#### Las cinco caras de CQ-31

| id | Cara | Enunciado |
|---|---|---|
| CQ-31.1 | El riesgo aceptado es un dato | Cada riesgo que el dueño acepta entra al registro con lo que se acepta, las palabras textuales del dueño, quién y cuándo, igual que cualquier decisión del peldaño 6. Un riesgo que vive sólo en la prosa de una decisión no se puede recorrer: la aceptación existe y nadie puede listar qué se aceptó. |
| CQ-31.2 | Con qué nos enteramos, y dónde se mira | Cada riesgo aceptado declara el mecanismo que avisa el día que el caso ocurre y el lugar donde ese mecanismo se mira. Es el campo que faltaba: el registro de apagado de una regla pide cuatro —la regla, el motivo, quién autoriza y la fecha de revisión— y ninguno de los cuatro contesta cómo se entera alguien. |
| CQ-31.3 | Una aceptación sin instrumentar no cierra la decisión | La decisión del peldaño 6 queda abierta hasta que el riesgo tenga su aviso declarado. No se pide mitigar el riesgo —eso es otra regla y cuesta otra cosa—: se pide que el día que ocurra haya alguien que se entere. |
| CQ-31.4 | El aviso puede ser barato y tiene que ser concreto | Una línea en un registro que alguien lee alcanza; «lo vamos a ver» no es un aviso. Exigir un monitor donde el proyecto no lo necesita empuja a no escribir el riesgo, y entonces se pierden las dos cosas: el aviso y el registro. |
| CQ-31.5 | El registro vacío se declara vacío, y lo declarado no es lo vigente | Cero riesgos aceptados y un registro que nadie escribió se leen igual y son cosas opuestas: es CQ-19.1 y CQ-19.3 aplicadas acá. Y un aviso declarado y nunca construido se informa como declarado y nunca como vigente: lo construyen los peldaños 16, 21 y 22, y el 3 cuando el riesgo aceptado es de dimensionamiento. |

#### Las cuatro caras de CQ-32

| id | Cara | Enunciado |
|---|---|---|
| CQ-32.1 | El par comando + commit | Toda cifra que dependa del estado del repositorio lleva al lado el comando que la reproduce y el commit en que se midió. No es un descuido de quien mide: es una propiedad —el acto de guardarla la cambia—, así que nace envejecida, y lo único que la salva es decir sobre qué árbol se midió. |
| CQ-32.2 | «No reproduce» tiene que significar una sola cosa | Con el commit al lado, quien reproduce sabe, sin preguntarle a nadie, si el número distinto es un error de medición o el paso del tiempo. Sin él las dos lecturas son igual de razonables, y una reproducción que no decide nada no es una verificación. |
| CQ-32.3 | Donde se puede derivar, no se escribe | Una cifra pegada a una colección que el dato declara se **deriva** y no lleva este par: eso ya lo exige la regla de la cifra derivada. Este par es para la cifra que nadie puede derivar —una medición de un día, escrita a mano en prosa—, y un lector que lea las dos reglas tiene que poder saber cuál le toca. |
| CQ-32.4 | Un control que se pone en rojo por el paso del tiempo se apaga solo | La comprobación que vigila una cifra medida **avisa** —dice que el árbol ya pasó de esa foto— y no se pone en rojo por envejecer. Una compuerta que nace en rojo se apaga sola, y entonces no vigila nada: es la razón de la regla y no una excepción a ella. |

**Severidades iniciales (D-048).** Bloquean desde el día uno las reglas que tienen verificador y que no dependen de un umbral que haya que discutir: CQ-01 a CQ-06, CQ-08, CQ-11 a CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25, CQ-26, CQ-28, CQ-31 y CQ-32. CQ-09 bloquea donde hay usuarios reales, que es donde se mide. Avisan CQ-07 (tipos), CQ-10 (dependencias) y CQ-18 (accesibilidad), porque son las que necesitan que el proyecto calibre primero, y avisa CQ-27 (licencias) por una razón distinta: el inventario y el contraste contra la lista son mecánicos, y aceptar o no la consecuencia de una licencia que cae afuera es del dueño. El formateador, el linter, el tamaño y la complejidad **no se aflojan**: el peldaño 9 ya los bloquea hoy, y esto lo extiende, no lo reemplaza; la deuda heredada se resuelve con una excepción declarada o con la línea base del trinquete, nunca bajando la severidad. Y CQ-12, CQ-14 y CQ-32 son las reglas de esta tabla que bloquean con rojo humano y no de máquina —la de la cifra medida entró con D-110, y entra acá porque ninguna comprobación puede recorrer la prosa de un proyecto buscando cifras—: se verifican al cierre del pendiente y con el caso manual delante, igual que UX-22 y UX-27, no en cada commit. Si el proyecto no puede sostener ese cierre, la regla baja a AVISA por decisión registrada, no por olvido. Y CQ-29 (la cobertura de la especificación) avisa por una razón que ya tiene precedente en la Parte B: la forma de la fila la mira una máquina —eso lo bloquea CQ-28— y que la enumeración de afirmaciones esté completa la juzga una persona; es la primera regla de esta tabla que queda fuera del porcentaje del tablero. Y CQ-30 (la correspondencia con el documento que contrató la pieza) avisa por la misma razón y es la segunda de esta tabla que queda afuera del porcentaje: que lo construido se corresponda con lo declarado no lo puede mirar ninguna comprobación, así que lo que la máquina mira es el desvío escrito con su razón, su clase y su aprobación fechada, y el veredicto de la correspondencia es del dueño.

**Adaptador por familia de frontend.** Un ejemplo de cómo se instancia la capa 2 (los nombres son ilustrativos; el proyecto elige y lo escribe):

| Concepto | Aplicación de una sola página (React, Vue, Angular) | Servidor con plantillas | Mobile nativo | Línea de comandos |
|---|---|---|---|---|
| CQ-12 dominio en la vista | Regla de lint sobre tamaño y dependencias de componentes + revisión | Revisión del controlador | Revisión del modelo de vista | Revisión de la capa de comandos |
| CQ-13 cliente único | Generación desde el contrato de la API | Servicio único del servidor | Cliente generado | Cliente único del SDK |
| CQ-15 textos | Catálogo + regla que prohíbe literales visibles | Catálogo del motor de plantillas | Catálogo de recursos | Catálogo |
| CQ-16 identificadores | Atributos declarativos por elemento | Identificadores en el marcado | Identificadores de accesibilidad | Salida estable |
| CQ-17 tokens | Tokens en la hoja de estilos, sin valores sueltos | Igual | Igual | No aplica |
| CQ-18 accesibilidad | Analizador automático en la compuerta | Analizador sobre el HTML generado | Analizador de accesibilidad | No aplica |

Lo que cambia entre columnas es la herramienta y el umbral. Lo que no cambia es el enunciado. Eso es lo que hace la heurística agnóstica sin volverla decorativa.

## 5. Parte B — Usabilidad

Seis familias. La primera y la segunda son las que el dueño pidió explícitamente; las tres siguientes existen porque sin ellas la agrupación y los perfiles se degradan igual, más lento. La sexta nació después, el 2026-10-27 (D-070), y es de otra clase: las cinco primeras son sobre la pantalla que el sistema le muestra a una persona, y la sexta es sobre la conversación en la que el sistema se construye.

### B1 — Agrupación por convergencia funcional

La regla madre: **una funcionalidad se agrupa por lo que la persona vino a hacer, no por el módulo del que salió.** El código se organiza por entidades ("Factura", "Cliente", "Pago"); las personas no. Nadie entra al sistema a "gestionar entidades": entra a cobrar, a despachar, a cerrar el mes. Si el menú muestra las entidades, la persona hace de traductora. El menú *es* el trabajo.

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-01 | Cada grupo del menú se nombra con un trabajo del usuario (en su vocabulario, con el glosario del proyecto), nunca con un módulo técnico ni con una entidad de datos. | Caso manual + revisión de la matriz | AVISA |
| UX-02 | Cada funcionalidad tiene exactamente una casa canónica. Si sirve a dos grupos, se elige una casa y desde la otra se enlaza; no se duplica la entrada. | Consulta a la matriz | BLOQUEA |
| UX-03 | No hay huérfanas: toda funcionalidad declarada es alcanzable desde la pantalla de entrada en no más de tres pasos. | Recorrido automático de rutas | BLOQUEA |
| UX-04 | El tamaño de un grupo es razonable: menos de tres funcionalidades indica un grupo que no era grupo; más de siete indica un cajón. | Consulta a la matriz | AVISA |
| UX-05 | Todo grupo tiene una pantalla de entrada que dice qué se hace ahí y cuál es la acción principal. No hay grupos que se abren directo en una tabla vacía. | Caso manual | AVISA |
| UX-06 | Los flujos que la persona hace seguido viven juntos: si "cargar un pago" y "ver la cuenta del cliente" se usan en la misma sesión, comparten grupo. | Caso manual (prueba de tarea) | REGISTRA |
| UX-07 | La prueba del primer clic: el dueño, frente a una tarea concreta ("¿dónde cobrás un pago?"), nombra un lugar. Si nombra dos, hay duplicación; si no nombra ninguno, hay huérfana. Se corre al cierre de cada bloque. | Caso manual | AVISA |

### B2 — Perfiles y funcionalidades habilitadas por perfil

Acá está la pieza que más rinde, y la razón es de ingeniería, no de diseño: **la habilitación se declara una vez, en una matriz, y todo lo demás se deriva de ella.** Hoy el error clásico es escribir el permiso tres veces (en el menú, en el guard de la ruta y en el filtro de datos) y que las tres se separen. Con la matriz como único productor, el menú, el ruteo, los permisos del servidor y los guiones de prueba son consumidores, y la simetría productor/consumidor que el método ya exige se vuelve verificable sola.

La matriz tiene una fila por funcionalidad y estas columnas: *funcionalidad*, *casa* (el grupo de B1), *perfiles que la tienen*, *ruta de entrada* y *qué prueba la cubre*. Nada más. Las que describen el diseño se escriben al diseñar, en el peldaño 5; la última no: es el apunte de lo que se construyó y no una promesa del diseño, así que la fila nace con esa celda vacía y se llena en el peldaño 8, cuando el test existe y se lo vio fallar. Una fila con la celda vacía es una matriz que no se actualizó con su funcionalidad, así que el pendiente no cierra: es UX-16 leída y no una regla nueva. Y con esa columna la cuenta de funcionalidades cubiertas **se deriva de las filas** en vez de contarse a mano, que es lo que D-077 y D-090 decidieron dos veces que no se hace.

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-08 | Toda funcionalidad declara en la matriz qué perfiles la tienen. Una funcionalidad sin perfil no existe: o se le asigna perfil o se borra. | Consulta a la matriz | BLOQUEA |
| UX-09 | Todo perfil declarado tiene al menos una funcionalidad y un punto de entrada propio. Un perfil vacío es un perfil que nadie usó al diseñar. | Consulta a la matriz | BLOQUEA |
| UX-10 | La navegación se genera desde la matriz. Un menú escrito a mano es un fallo, no un atajo. | Compuerta (búsqueda) | BLOQUEA |
| UX-11 | Ocultar no es proteger: toda ruta verifica el permiso del lado del servidor además de esconder la entrada. Escribir la dirección a mano no alcanza para entrar. | Prueba de extremo a extremo | BLOQUEA |
| UX-12 | Ni de menos ni de más: por cada perfil, el conjunto de funcionalidades alcanzables es exactamente el de su fila en la matriz. | Prueba de extremo a extremo por perfil | BLOQUEA |
| UX-13 | La negativa se explica: si una persona entra a una funcionalidad que no le corresponde, ve un mensaje que dice por qué y a quién pedirle acceso. Nunca una pantalla en blanco, nunca un botón gris sin razón. | Caso manual | AVISA |
| UX-14 | El mismo botón significa lo mismo para todos: si dos perfiles comparten etiqueta, comparten efecto. Si el efecto cambia según el perfil, la etiqueta cambia o la funcionalidad se separa en dos. | Caso manual | AVISA |
| UX-15 | Los datos también se filtran por perfil: quien ve la lista ve las filas que le corresponden, no la lista completa con las filas escondidas en el navegador. | Prueba de extremo a extremo + revisión del servidor | BLOQUEA |
| UX-16 | La matriz y el manual de usuario se actualizan en el mismo pendiente que la funcionalidad. Una funcionalidad nueva sin fila en la matriz no se cierra. | Cierre de pendiente | BLOQUEA |

### B3 — Estados, y qué ve la persona cuando algo no está

La mayoría de los reclamos de "no anda" son pantallas que no supieron decir "no hay nada", "está cargando" o "falló". Cuatro estados, siempre, en toda lista y toda pantalla de detalle.

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-17 | Toda lista tiene cuatro estados resueltos: con datos, vacía, cargando y con error. La vacía distingue "todavía no hay" de "tu búsqueda no encontró". | Caso manual + revisión | AVISA |
| UX-18 | Mientras algo demora, se ve que está trabajando y se puede cancelar si es largo. Un botón que no responde nada es la queja número uno. | Caso manual | AVISA |
| UX-19 | El error dice qué pasó, qué se puede hacer y no borra lo cargado. Ni un código técnico solo, ni un "ocurrió un error". | Caso manual | AVISA |

### B4 — Acciones y errores

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-20 | Una pantalla tiene una acción principal evidente; el resto son secundarias y se ven como tales. | Caso manual | AVISA |
| UX-21 | Toda acción destructiva pide confirmación nombrando el objeto afectado, y cuando se puede se deshace en lugar de confirmar. | Caso manual | AVISA |
| UX-22 | Un formulario que falla conserva lo cargado y marca el campo con problema, en el lugar del campo. | Caso manual | BLOQUEA |
| UX-23 | Ninguna acción deja la pantalla sin salida: después de guardar, borrar o cancelar, la persona sabe dónde quedó y cómo seguir. | Caso manual | AVISA |

### B5 — Lenguaje y accesibilidad

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-24 | La interfaz habla el idioma del glosario del proyecto: el mismo objeto se llama igual en la pantalla, en el manual y en el correo. Un sinónimo es un defecto. | Caso manual + revisión | AVISA |
| UX-25 | Todo se puede hacer sin mouse y con lector de pantalla en los flujos principales; el foco se ve siempre y no queda atrapado. | Compuerta (CQ-18) + caso manual | AVISA |
| UX-26 | Los estados no se comunican solo por color; toda imagen informativa tiene texto alternativo; los textos se leen a tamaño normal sin zoom. | Compuerta (CQ-18) | AVISA |
| UX-27 | Cada pendiente que toca una pantalla entrega la captura real del entorno de prueba, y el dueño la mira antes de cerrar. La captura no es opcional ni es un maqueta. | Cierre de pendiente | BLOQUEA |
| UX-30 | De la captura que UX-27 exige queda **constancia escrita**: quién miró, en qué medidas de pantalla, en qué fecha y qué dijo —y lo que dijo es un veredicto que nombra lo que no acompaña, no un párrafo de elogio—. El criterio que el método **sugiere** para mirar la distribución es la proporción áurea, y que la magnitud de cada elemento acompañe su importancia visual; es una sugerencia y no una exigencia, así que apartarse de ella no es un hallazgo. Nadie puede verificar que un juicio sea acertado: lo que se verifica es que el juicio **exista**, con su autor y su fecha, porque una mirada que no quedó escrita no se distingue de una que no ocurrió. | Revisión del dueño al cierre del pendiente | AVISA |

**La mirada sobre la pantalla, declarada y no simulada (D-097).** UX-30 entró el 2026-11-28, el mismo día y del mismo contraste que CQ-26, y es su mitad no mecánica. La exigencia de afuera pedía evaluar si la distribución y la accesibilidad para una persona «están bien». La parte medible es `CQ-26`; ésta —si la distribución acompaña, si la jerarquía deja ver qué es lo importante, si el conjunto se puede usar— **no es mecánica y ninguna prueba puede verificarla**. Hasta ese día el anexo declaraba, en su sección 9, que la mirada sobre la captura es humana, y ahí se terminaba: no se pedía que esa mirada quedara escrita, ni quién miró, ni con qué medidas de pantalla, ni qué dijo. El precedente de la forma es propio y vive en este repositorio: `docs/REVISION_SEMANTICA_INTERFAZ.md` arranca diciendo que la revisión la hizo un modelo, **y lo dice arriba porque cambia cómo se lee**. La regla no exige que nadie juzgue bien; exige que quede escrito **quién miró, con qué medidas, en qué fecha y qué dijo**. Lo que una máquina mira es la declaración, y la verdad de la declaración la decide una persona leyendo: la misma frontera de D-078, D-087, D-089 y D-095.

**El criterio es del dueño, y entró sugerido y no obligatorio.** Las palabras son suyas, del 2026-11-28: *proporción áurea en la distribución de elementos*, y *magnitud de acuerdo a la importancia visual del mismo*. Y la frase que define la regla es la tercera que mandó: *sugerida, no obligatoria*. Por eso el criterio vive en el nivel de datos como un valor que el anexo **propone** —`layout_proportion`, con la misma forma que el límite de líneas por archivo de `CQ-03`, que arranca en trescientas y que el proyecto puede cambiar— y no como un umbral que el dueño tenga que contestar. Apartarse de la proporción áurea **no es un hallazgo**: lo que la regla pide es que la mirada quede escrita, y el criterio sugerido es lo que le da a esa mirada algo contra qué mirar, en vez de dejarla en «me gusta» y «no me gusta».

**Avisa, y queda fuera del porcentaje del tablero.** Por lo mismo que UX-28 y UX-29: ninguna comprobación puede verificar que un juicio sea correcto, y contar en el puntaje una regla que se satisface escribiendo un párrafo produce un número que es mitad medición y mitad opinión, que es justo lo que D-047 decidió no hacer. Y está declarado en el dato, no sólo en esta prosa.

#### Las cuatro caras de UX-30

| id | Cara | Enunciado |
|---|---|---|
| UX-30.1 | La mirada queda escrita | De las pantallas que un bloque toca queda constancia escrita de quién miró, en qué medidas de pantalla, en qué fecha y qué dijo. Una mirada que no quedó escrita no se distingue de una que no ocurrió, y el bloque siguiente no tiene forma de saber si alguien la hizo. |
| UX-30.2 | Quién miró se dice arriba | Si quien miró fue un modelo y no una persona, la constancia lo dice al principio y no al final, porque cambia cómo se lee todo lo que viene después. Una revisión que no declara quién la hizo se lee como si la hubiera hecho una persona. |
| UX-30.3 | El veredicto nombra lo que no acompaña | Lo que la mirada deja escrito es un veredicto —acompaña o no acompaña— y nombra la pantalla y la parte que no acompaña. Un párrafo que dice que todo se ve bien cumple la forma y no informa nada, que es la misma trampa que CQ-22.4 describe para los inventarios. |
| UX-30.4 | El criterio es sugerido, y se dice que lo es | El criterio que el método sugiere es la proporción áurea en la distribución de los elementos y la magnitud de cada elemento según su importancia visual, y se publica COMO sugerencia: el proyecto puede declarar otro criterio o ninguno, y apartarse del sugerido no es un hallazgo. Una sugerencia informada como exigencia convierte un criterio de diseño en una compuerta que nadie puede defender. |

### B6 — La pregunta al dueño

El método le ordena al modelo **preguntar** en más de la mitad de sus prompts: veintidós veces, en quince de los veintisiete archivos del corpus publicado. Y hasta el 2026-10-27 no decía en ninguna parte **cómo se pregunta**, así que la forma quedaba a la improvisación y el dueño recibía la pregunta suelta: sin los datos que la justifican, sin opciones y sin recomendación. Es la misma asimetría que persigue el peldaño 11 —algo exigido de un lado y no definido del otro—, en la dirección que más caro sale: hacia la persona que decide. El método ya hizo esto dos veces, y por eso esta regla no es una ocurrencia: el peldaño 8 no se conformó con «mostrame el rojo» y definió qué es un recibo; el peldaño 12 no se conformó con «reportá» y separó verificado de creído.

| id | Enunciado | Verifica | Severidad |
|---|---|---|---|
| UX-28 | Cuando el agente necesita una decisión del dueño, la pregunta llega con sus cuatro partes y en este orden: los datos que la hacen necesaria, enumerados; un párrafo de no más de cinco líneas que los enlace y deje ver el interrogante; la pregunta con sus respuestas posibles enumeradas; y la recomendación del agente. Y a la profundidad técnica que el proyecto declaró. Una pregunta suelta le deja al dueño el trabajo de reconstruir por qué se la hacen. | Revisión del dueño al cierre del pendiente | AVISA |
| UX-29 | Cuando lo que el agente necesita no es elegir entre caminos que ya existen sino **descubrir** —qué le sirve al usuario, o qué forma tiene que tomar el diseño—, la pregunta llega abierta: sin lista cerrada de respuestas, nombrando lo que todavía no se sabe e invitando a conversar sobre lo mejor para los usuarios de la aplicación. La lista la escribiría quien todavía no sabe, y la respuesta que nadie nombró no entra nunca. UX-28 rige la pregunta que decide; ésta rige la que descubre, y en la duda entre las dos la pregunta es de las que descubren. | Revisión del dueño al cierre del pendiente | AVISA |
| UX-31 | Antes de proponer cómo se va a manejar algo, el agente pregunta hasta dónde tiene que llegar la cobertura —una demostración, un sistema productivo o uno de empresa— y dice de frente que la diferencia entre una demostración y un producto profesional son justamente los casos que se dejan afuera. Después investiga en profundidad y pone sobre la mesa el caso general, el caso más complejo, las casuísticas menores que enriquecen la solución y los casos borde que salen del uso más complejo que el marco funcional vuelve predecible, enumerados en todas sus variantes, con un marco que los resuelva a todos y no un parche por caso, y cada uno con su fuente de investigación, sus alternativas y su costo. El esfuerzo lo califica el agente; qué queda dentro y qué queda afuera lo elige el dueño, y lo que queda afuera queda escrito como dejado afuera. UX-29 rige la forma de la pregunta; ésta rige la cobertura de lo que se propone. | Revisión del dueño al cierre del pendiente | AVISA |

**Los tres niveles de profundidad, y de dónde salen.** El proyecto declara uno y el agente habla en ese nivel: `beginner` (lenguaje de todos los días, orientado al resultado, sin nombres de archivo ni jerga), `decision_maker` (números medidos y consecuencias, sin rutas de archivo: el que el método usa por defecto) y `technical` (archivo, línea y comando). No se inventaron para esta regla: el nivel principiante ya es la forma de todo el método (D-025) y la distinción entre hablarle al dueño y hablarle a quien construye ya estaba en la práctica. El nombre del parámetro y los tres valores viven en el nivel de datos, en `project_config.communication_depth`, porque es lo que una herramienta consumidora tiene que leer sin adivinar.

**Lo que esta regla no promete, y conviene decirlo acá y no cuando falle.** Una compuerta puede verificar que la cláusula esté en los setenta y dos prompts y en los ocho idiomas —y lo hace—; ninguna prueba puede verificar que una pregunta concreta que un modelo escribió un martes tenga sus cuatro partes. Eso lo juzga el dueño, que es por qué la regla avisa y no bloquea, y por qué su verificación dice «revisión del dueño». Una regla que bloquea y que nadie puede verificar es peor que una regla que avisa: es la misma limitación declarada que ya tienen CQ-12 y CQ-14.

**La pregunta que decide y la pregunta que descubre (D-096).** UX-29 entró el 2026-11-28 y la pidió el dueño, y conviene decir de dónde salió porque no salió de un sistema que falló: salió de contrastar el método contra un conjunto de reglas de afuera que el dueño trajo, y una de esas reglas exige lo contrario de lo que exige UX-28 —que ninguna respuesta sea elegir entre a, b y c, y que la conversación invite a hablar de lo mejor para los usuarios de la aplicación—. El choque es real y está medido en `PND-130`. La salida no fue elegir una de las dos: fue ver que son **dos preguntas distintas** y que el método tenía escrita una sola. Cuando hay que elegir entre caminos que ya existen, enumerar le ahorra tiempo al dueño, y para eso existe UX-28 y por eso funciona. Cuando hay que descubrir qué le sirve al usuario, enumerar es el error, y el daño es silencioso, que es lo peor que puede ser: el agente fabrica tres opciones plausibles, la conversación se siente eficiente y ordenada, y la cuarta respuesta —la que el dueño tenía en la cabeza y que nadie nombró— no entra nunca, porque la lista la escribió quien todavía no sabe.

**Y el texto de UX-28 no se tocó.** Es deliberado y es D-061: una decisión lleva las palabras de su día. UX-28 queda **acotada** a la pregunta que decide, y la que la acota es UX-29, que lo dice en su enunciado; reescribir UX-28 para agregarle la palabra «decisión» habría sido editar una decisión para que pareciera que siempre dijo lo que hoy sabemos. Lo que cambia con una regla nueva es el catálogo, no la historia del catálogo.

**Las tres caras que el dueño agregó mientras esto se escribía, con su motivo.** `UX-29.3` es suya y es del diseño: el diseño tiene que tener **su espacio de charla no enumerada** antes de cualquier opción, porque la forma de lo que se va a construir se conversa y no se elige de una lista. Y `UX-29.4` y `UX-29.5` salen de algo que el dueño midió en su propia práctica: en diseños específicos el agente **no puede detectar solo** las reglas de diseño de bajo nivel —las que el diseño no dice y el agente completa con su propio criterio—, así que el relevamiento tiene que ser intenso y tiene que preguntar de frente si quien pide es un especialista que puede modelar reglas que el agente desconoce. Las dos caras son los dos lados de eso: declarar qué se va a inferir y de dónde sale (`UX-29.4`), y escribir como dada la regla que el especialista dicta (`UX-29.5`), porque el agente no puede saber qué es lo que no sabe, y una inferencia que nadie vio no se distingue de un requisito que alguien dio.

**Lo que esta regla no promete, dicho acá y no cuando falle.** Lo mismo que UX-28, y por el mismo motivo: una compuerta puede exigir que la cláusula esté en los prompts de los ocho idiomas, y ninguna prueba puede mirar una pregunta concreta y decir si estaba descubriendo o decidiendo. Eso lo juzga el dueño al cierre del pendiente, que es por qué avisa y no bloquea, y por qué queda fuera del porcentaje del tablero junto con lo demás que sólo puede juzgar una persona.

#### Las cinco caras de UX-29

| id | Cara | Enunciado |
|---|---|---|
| UX-29.1 | La lista cerrada | Una pregunta que descubre no llega con sus respuestas posibles enumeradas, porque la lista la escribe quien todavía no sabe y la respuesta que nadie nombró no entra nunca. |
| UX-29.2 | La pregunta abierta | Llega nombrando lo que no se sabe y por qué hace falta saberlo, de a una cosa a la vez, e invita a conversar sobre lo mejor para los usuarios de la aplicación. |
| UX-29.3 | El diseño también se conversa | El diseño tiene su espacio de charla no enumerada antes de cualquier opción: la forma de lo que se va a construir se conversa y no se elige de una lista. |
| UX-29.4 | La inferencia declarada | Antes de completar con su propio criterio una regla de diseño que el diseño no dice, el agente declara qué va a inferir y de dónde lo saca, para que quien pide pueda corregirlo antes de que se construya con eso. |
| UX-29.5 | Quien pide puede saber más que el agente | El relevamiento del diseño es intenso y pregunta de frente si quien pide tiene reglas de diseño de bajo nivel propias; si las tiene, se escriben como dadas y no se discuten contra el criterio del agente, porque el agente no puede saber qué es lo que no sabe. |

**La cobertura de lo que el agente pone sobre la mesa (D-099).** UX-31 entró el 2026-11-29, la pidió el dueño como premisa, y es la mitad que le faltaba a UX-29. UX-29 gobierna **la forma** de la pregunta cuando el agente necesita averiguar: sin lista cerrada, abierta, con su espacio en el diseño y con la inferencia declarada. Lo que no gobierna es **la cobertura de lo que se propone**, y por eso un agente podía cumplirla al pie de la letra —preguntando abierto sobre el caso general— y no haber mirado nunca el borde. Las palabras del dueño quedan citadas porque son las que fijan la obligación: «el modelo NO lo sabe todo, y lo que no sabe debe investigarlo en profundidad»; «debe proponer manejo para el caso general, el caso más complejo, las casuísticas menores particulares que enriquecen la solución y los casos edge que surgen del modo de utilización usuario más complejo predecible por el marco funcional, listando todos ellos en todas sus variantes y proponiendo un marco resolutor para todas ellas»; y «la calificación de esfuerzo es del modelo, la elección es del usuario». Medido el mismo día sobre el corpus castellano: la palabra «casuística», **cero apariciones**; «caso borde» aparece en la especificación del pendiente, en el camino evolutivo-correctivo y en los dos manuales, siempre como un campo que el lector llena —«casos borde y excepciones»— y nunca como la exigencia de enumerarlos todos ni de traer el marco que los resuelve; y de las reglas de este anexo, ninguna exigía investigar en profundidad antes de proponer: lo más cercano era `UX-29.4`, que obliga a decir qué se infiere, no a averiguarlo.

**El ejemplo que fijó la vara, y por qué no es de aerodinámica.** Lo trajo el dueño: un simulador de túnel de viento sobre las ecuaciones de Navier-Stokes. El caso general es la maqueta de un automóvil de Fórmula 1, y ahí alcanza con un número de Reynolds proporcional al largo de la maqueta. El caso más complejo, para sacarle la máxima eficiencia a la métrica, pide el Reynolds **de cada pieza**, con su longitud característica. Y los casos borde —que Reynolds y Mach no se pueden igualar a la vez a escala, la burbuja laminar que aparece en una cuerda chica y no existe en el auto real, la huella de la rueda que gira sobre suelo móvil, el ala que se deforma y cambia la altura de marcha, el difusor bi-estable donde el barrido que sube y el que baja dan dos verdades— son los que separan un juguete de un instrumento profesional. Ninguno aparece si nadie los exige. Y nada de eso es de aerodinámica: la forma general es que un caso general bien elegido **tapa** la casuística que el borde revela, y que el artefacto se siente terminado justo antes de dejar de serlo.

**El nivel de cobertura, que es la pregunta que el dueño agregó mientras esto se escribía.** Faltaba el límite: una enumeración de variantes puede crecer para siempre y el método tiene que distinguir la casuística que enriquece de la que sólo infla. La salida no es un criterio del agente, es una **pregunta al dueño**, y la trajo él: hasta dónde tiene que llegar la cobertura —una demostración, un sistema productivo o uno de empresa—. Es la primera pregunta y no la última, porque ordena todas las demás; lo que el nivel cambia es cuánta casuística entra, nunca si los casos se enumeran. Vive en el nivel de datos como `coverage_depth`, con sus tres valores, por la razón de siempre: es lo que una herramienta tiene que poder leer sin adivinar. Y **no tiene valor por omisión**, a diferencia de `communication_depth`: acá el método no elige por el dueño, porque el nivel de cobertura no es una preferencia de estilo sino el alcance de lo que se va a construir, y sin declarar se informa como no declarado —que no es lo mismo que cubierto—.

**Las ocho caras, y de dónde salió cada una.** Son las más de cualquier regla de este anexo, y no es exceso de redacción: el dueño dictó ocho obligaciones distintas y cada una tiene que poder apagarse sola, que es para lo que existen las caras. Siete salen de sus dos mensajes de ese día, una por obligación. La octava —`UX-31.8`— es la frase que pidió que el dueño tenga delante **antes** de elegir: que lo que se construye pide cierto conocimiento profesional y que un producto profesional es muy distinto de una demostración. Está como cara y no como adorno de la prosa porque es lo que vuelve informada la elección de `UX-31.7`: elegir el alcance sin esa frase delante es elegir sin saber qué se está dejando afuera.

**Lo que esta regla no promete, dicho acá y no cuando falle.** Que la enumeración esté completa. Ninguna prueba puede mirar una lista de casos y decir si falta el que importa —si pudiera mirarlo, el caso faltante ya estaría en la lista—, y por eso la regla avisa, la juzga el dueño al cierre del pendiente y queda fuera del porcentaje del tablero junto con todo lo demás que sólo puede juzgar una persona. Lo que una máquina sí puede exigir es la declaración: que la cláusula esté en los prompts de los ocho idiomas, que los tres niveles que nombra sean exactamente los que declara el dato, y que el nivel de cobertura esté declarado o informado como no declarado. La verdad de lo que la declaración dice la decide una persona leyendo, que es la misma frontera de D-078, D-087, D-089, D-095 y D-097.

#### Las ocho caras de UX-31

| id | Cara | Enunciado |
|---|---|---|
| UX-31.1 | El nivel de cobertura se pregunta primero | Hasta dónde llega la cobertura lo declara el proyecto —una demostración, un sistema productivo o uno de empresa, con el nombre que el dato declara— y el método no lo inventa: el agente lo pregunta antes de enumerar, y sin declarar se informa como no declarado y nunca como cubierto. Lo que el nivel cambia es cuánta casuística entra, nunca si los casos se enumeran. |
| UX-31.2 | La investigación, con su fuente | Cada caso que el agente pone sobre la mesa dice de dónde salió: qué investigó y dónde lo leyó. Un caso sin fuente no se distingue de uno inventado, y el dueño no tiene con qué juzgar si el agente sabía o estaba completando con su propio criterio. |
| UX-31.3 | Las cuatro clases de caso | Lo que se propone cubre el caso general, el caso más complejo, las casuísticas menores que enriquecen la solución y los casos borde que salen del uso más complejo que el marco funcional vuelve predecible, enumerados en todas sus variantes. Una propuesta que cubre el caso general y calla el borde se lee igual que una completa. |
| UX-31.4 | El marco resolutor, y no el parche por caso | Los casos llegan con un marco que los resuelve a todos, y no con una excepción suelta por caso. Una lista de parches crece sin converger y nadie puede decir cuándo está cubierta; un marco se puede discutir, y lo que no entra en él se ve. |
| UX-31.5 | La calificación es del agente | Cada caso llega calificado por el agente: sus alternativas, su esfuerzo y su costo. El dueño no tiene por qué estimar lo que el agente puede estimar, y una lista sin costo al lado obliga a elegir a ciegas. |
| UX-31.6 | El caso que el agente no vio | La propuesta pregunta de frente si hay un caso que el dueño agregaría y que el agente no vio. La lista la escribió quien todavía no sabe, que es la razón de `UX-29.1` aplicada acá: a la cobertura, y no a la forma de la pregunta. |
| UX-31.7 | La elección del alcance es del dueño, y queda escrita | Qué caso queda dentro y qué caso queda afuera lo elige el dueño, caso por caso, y lo que queda afuera queda escrito **como dejado afuera** y no desaparece. Un caso descartado sin registro vuelve como sorpresa, y nadie puede decir si alguien lo pensó. |
| UX-31.8 | Una demostración no es un producto profesional | Antes de elegir, el dueño tiene escrito que lo que se construye pide cierto conocimiento profesional y que la diferencia entre una demostración y un producto profesional son los casos que se dejan afuera. Elegir el alcance sin esa frase delante es elegir sin saber qué se está dejando. |

## 6. Dónde se engancha, y qué artefactos produce

El anexo no inventa peldaños nuevos: se cuelga de los que existen. Eso evita duplicar compuertas y evita el destino habitual de las listas de usabilidad, que es ser leídas una vez.

**Dónde va (D-043).** Es transversal a los cuatro tramos, con el peso principal en el Bucle de Construcción (peldaños 5 a 12), que es donde se decide y se construye. No es un peldaño propio: un peldaño numerado obligaría a renumerar la escalera, alteraría el conteo de pasos y sometería el anexo a la traducción obligatoria de los contratos a los ocho idiomas antes de que la construcción pueda pasar en verde, sin agregar ninguna compuerta que el bucle no tenga ya.

**Cómo se engancha (D-044).** Una fuente canónica, cinco anclas y dos entradas previas. El texto de las reglas vive solo acá y los prompts lo citan; nunca lo copian. Repetir las reglas dentro de los ocho prompts del bucle las diluye (compiten con el trabajo propio de cada peldaño y el agente las obedece distinto cada vez), las deriva (dos copias del mismo texto se desincronizan solas, que es el antipatrón que persigue el peldaño 11) y no las vuelve más transversales: lo que vuelve transversal a una regla es que cada bloque pase por la misma compuerta, no que la regla esté escrita en todas partes.

**La única regla que sí entra en el prompt, y por qué (D-070).** UX-28 es la excepción escrita a lo de arriba, y conviene decir en qué se diferencia de las demás: esas son exigencias sobre **el sistema que se construye**, y la compuerta las mide sobre artefactos que el proyecto deja escritos; UX-28 es una exigencia sobre **la conversación en la que se construye**, y la única manera de que el modelo la obedezca es que esté en lo que el modelo lee. Entra acotada —nombra las cuatro partes y el parámetro, y nada más— en una sola redacción inglesa idéntica en los ocho idiomas, que es la misma regla que ya rige a todos los prompts; el enunciado completo sigue viviendo una sola vez, acá. Lo que esta excepción **no** autoriza es copiar ninguna de las otras: el argumento de D-044 sigue en pie entero para todo lo que una compuerta puede mirar.

**Y desde el 2026-11-28 son dos, y la excepción es de una clase y no de una regla (D-096).** UX-29 entra al prompt por el mismo argumento con el que entró UX-28, y conviene decirlo así en vez de agregar una excepción cada vez: lo que la excepción cubre no es «UX-28» sino **las reglas sobre la conversación**, que son las que ninguna compuerta puede medir sobre un artefacto, porque su único lugar de obediencia es lo que el modelo lee. Las demás siguen afuera, enteras: el argumento de D-044 vale completo para todo lo que una compuerta puede mirar, y esta nota no autoriza copiar al prompt ninguna regla sobre el sistema. Las dos cláusulas entran acotadas —cada una nombra su regla y lo que su regla exige de la forma de la pregunta, y nada más— y el enunciado completo de las dos sigue viviendo una sola vez, acá.

**Y desde el 2026-11-29 son tres (D-099).** UX-31 entra al prompt por el argumento de la clase, igual que las dos de arriba: lo que exige —preguntar el nivel de cobertura, investigar antes de proponer, traer las cuatro clases de caso con el marco que las resuelve, calificar el esfuerzo y dejarle la elección al dueño— ocurre en la conversación en la que se decide el alcance, antes de que exista el artefacto que una compuerta podría medir. La cláusula entra acotada como las otras dos —nombra su regla y lo que su regla exige, y nada más— y el enunciado completo sigue viviendo una sola vez, acá.

| Momento | Qué se agrega | Por qué ahí |
|---|---|---|
| **Entrada previa 1** — definición del alcance | El glosario del usuario, en `docs/GLOSSARY.md` | Sin glosario, UX-01 y UX-24 no tienen contra qué comparar. |
| **Entrada previa 2** — definición del alcance | La lista de perfiles, en `docs/PROFILES.md` | Sin la lista, la matriz de B2 se inventa en el peldaño 5 y todo lo que se deriva de ella nace sin fundamento. |
| **Ancla 1** — peldaño 5 (el plan) | Todo pendiente que toca una pantalla declara tres cosas: a qué grupo de convergencia pertenece (B1), qué perfiles la tienen y qué criterios de aceptación son por perfil ("dado el perfil X, la persona puede hacer Y y no puede hacer Z"). Sin esa declaración el pendiente no pasa el peldaño. | Acá *nacen* la agrupación y los perfiles: son decisiones de planificación, no de código. Es el ancla de mayor rendimiento y la que hoy no existe. |
| **Ancla 2** — peldaño 8 (tests en rojo) | La matriz se convierte en un test que primero se ve fallar: por cada perfil, lo alcanzable contra su fila (UX-11, UX-12, UX-15). | Sin esto la matriz es un documento que nadie mira. |
| **Ancla 3** — peldaño 9 (calidad) | El catálogo CQ completo con su adaptador y sus umbrales declarados; `docs/CODE_QUALITY.md` reporta por regla, no por número único. Y la matriz como compuerta (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | Es el único lugar donde el texto entra literal como directiva, y es la compuerta que corre en cada bloque con trinquete. |
| **Ancla 4** — peldaño 10 (casos manuales) | Cada caso se ejecuta **una vez por perfil afectado**, derivado de la matriz y no escrito a mano. Un caso corrido con un solo perfil no cuenta como ejecutado. | Los casos manuales son la única verificación humana del método; si no se abren por perfil, la mitad de B2 nunca se mira. |
| **Ancla 5** — peldaño 12 (verificación y reporte honesto) | El reporte dice qué se midió, qué quedó en avisa y qué regla está apagada, con su motivo, su autor y su fecha de revisión. | Cero daño silencioso: un grupo apagado no puede leerse como cumplido. |
| Manual de usuario | Se organiza por los grupos de B1 y declara, por grupo, qué perfiles entran. | El manual y el menú se nombran con las mismas palabras o el glosario se rompe. |
| Cierre de cada bloque | Prueba del primer clic (UX-07), captura del entorno real (UX-27), la constancia escrita de la mirada (UX-30) y las dos pruebas de extremo a extremo de la matriz. | Son las verificaciones que no se pueden automatizar. |

**Estado (D-049).** Las cinco anclas están enganchadas: el prompt inicial de los peldaños 5, 8, 9, 10 y 12 cita este anexo en los ocho idiomas, con una sola redacción inglesa idéntica en todos y su traducción local al lado. El documento se publica en el sitio con el resto del método en los ocho idiomas, y sus dos prompts entraron en `docs/html/api/prompts.json` como contrato `anexo-h`: desde ahí `build/prompts.mjs` los compara byte a byte en los ocho o la construcción falla.

Los peldaños 6, 7 y 11 reciben a lo sumo una línea: el 6 ya registra umbrales y excepciones como decisiones (es el lugar natural de la excepción declarada), y el 11 es donde entra a los golpes el caso de la matriz escrita en cuatro lugares. No se les agrega texto propio para no diluirlos.

Los artefactos, todos en `docs/`: `CODE_QUALITY.md` (extendido), `USABILITY.md` (nuevo, con el resultado por regla y las excepciones declaradas), `PROFILE_MATRIX.md` (la tabla de la especificación, que es a la vez documento y fuente del menú) y `SPEC.md` (nuevo, el documento de la especificación, escrito desde esa tabla y actualizado en el mismo pendiente que la mueve).

## 7. Configuración

Un solo archivo por proyecto declara capa 2 y capa 3. Ejemplo con la forma propuesta, no con valores definitivos:

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "coverage_depth": "production",
  "measured_by": {
    "format": "prettier",
    "lint": "eslint",
    "types": "tsc",
    "complexity": "eslint-complexity",
    "duplication": "jscpd",
    "dead": "knip",
    "coverage": "vitest-coverage",
    "mutation": "stryker",
    "accessibility": "axe-core"
  },
  "tools": {
    "eslint": "9.12.0",
    "vitest": "2.1.3",
    "stryker": "8.6.0"
  },
  "thresholds": {
    "lines_per_file": 300,
    "lines_per_function": 40,
    "paths_per_function": 10,
    "minimum_coverage": 0,
    "mutation_target": 0,
    "end_users_outside_the_organisation": false,
    "acceptable_data_loss_window": "1h",
    "minimum_text_size": 14,
    "minimum_tap_target": 44,
    "screen_sizes": ["360x640", "1440x900"],
    "layout_proportion": "golden_ratio",
    "accepted_licences": ["MIT", "Apache-2.0", "BSD-3-Clause"]
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "informe imprimible heredado, sin tokens",
      "authorized_by": "dueño",
      "review_date": "2027-01-31"
    }
  ]
}
```

**Las claves de ese archivo son nivel de datos y no se traducen** (D-051, D-075): van en inglés, en ASCII puro, con el nombre exacto que el dato declara —las de primer nivel, las del registro de apagado (`gates/schema.json#project_config`) y los identificadores de umbral (`gates/adapters.json`)— e **idénticas en los ocho idiomas**. En el idioma del lector van los **valores** que escribe una persona: el motivo de un apagado, por ejemplo. Se escribió medido el 2026-10-29: hasta ese día el ejemplo llevaba las claves traducidas —cuatro vocabularios distintos en los ocho idiomas y ochenta y siete nombres para veinticuatro casilleros— y un apagado escrito como el ejemplo lo enseñaba pasaba por la propia compuerta del método **en verde**, con la regla apagada y el registro de cuatro campos de D-046 sin mirar, porque la compuerta lee `switched_off` y el ejemplo decía `exceptions`. `build/claves_configuracion.mjs` lo exige ahora.

Las nueve claves de dentro de `measured_by` son las únicas **ilustrativas**, y eso es una decisión y no un descuido: el método **no abarca con qué se mide cada regla**, que queda a criterio de quien mide (decisión del dueño, 2026-10-29). Y `end_users_outside_the_organisation` es el umbral de la escalada de CQ-18 (D-048, D-076): en `true` la regla bloquea, en `false` la escalada queda **declinada y registrada**, y sin declarar se reporta como umbral no declarado —que es «escalada pendiente, nadie la miró» y no lo mismo que haberla declinado—. No se usa `real_users` para esto: una herramienta interna puede tener doscientos usuarios reales y ninguno fuera de la organización. Y `acceptable_data_loss_window` es el umbral de `CQ-22` para el ensayo de destrucción y restitución del peldaño 20 (D-089): es el período de pérdida de datos que el dueño declara aceptable, y **lo contesta él, no el método ni el agente**. El valor del ejemplo es ilustrativo como todos los de arriba; lo que no es ilustrativo es que sin esa respuesta la cadencia del respaldo no se puede contrastar contra nada —una copia por hora, una por día y ninguna son igual de defendibles— y la compuerta lo reporta como umbral no declarado.

Y los cuatro últimos son de las dos reglas de la geometría (D-097). `minimum_text_size`, `minimum_tap_target` y `screen_sizes` son los de `CQ-26`: el tamaño mínimo del texto visible, el del área que hay que acertar, y las medidas de pantalla en las que la verificación corre —que son además su denominador, porque una medida que no se pudo dibujar es roja y nunca verde—. **Los tres los declara el dueño y el método no inventa ninguno**: dependen del medio, de la distancia a la que se lee la pantalla y de quién la usa, y sin declarar se informan como umbral no declarado. `layout_proportion` es distinto de todos los de arriba y conviene decirlo: es el único valor de esta lista que el anexo **sugiere** en vez de preguntar —la proporción áurea en la distribución, con la magnitud de cada elemento según su importancia visual— y se publica **como sugerencia**, que es lo que el dueño decidió el día que entró `UX-30`. El proyecto puede declarar otra proporción o ninguna, y apartarse de la sugerida no es un hallazgo.

Y `accepted_licences` es el umbral de `CQ-27` (D-101): la lista de licencias que el proyecto acepta para lo que arrastra. **La declara el dueño y el método no declara ninguna**, y no es prudencia: qué licencia es aceptable depende de cómo se distribuye el producto —un sistema que corre en el servidor de su dueño y uno que se entrega para que el cliente lo instale no tienen la misma lista— y cómo se distribuye es del proyecto. Las tres del ejemplo son ilustrativas como todas las de arriba. Sin declarar se informa como umbral no declarado, que es «nadie miró las licencias» y no lo mismo que no haber arrastrado ninguna de afuera de la lista.

`communication_depth` es el parámetro de UX-28 y toma uno de tres valores —`beginner`, `decision_maker`, `technical`—. Si el proyecto no lo declara, el agente usa `decision_maker` y lo dice: el default se declara, no se adivina.

`coverage_depth` es el parámetro de UX-31 y toma uno de tres —`demo`, `production`, `enterprise`—: hasta dónde tiene que llegar la cobertura de casos. Es el único parámetro de esta lista que **no tiene valor por omisión**, y es deliberado: `communication_depth` es una preferencia de estilo y el método puede elegir por el dueño sin daño, y el nivel de cobertura es el **alcance de lo que se va a construir**, que no se adivina. Sin declarar se informa como no declarado y el agente lo pregunta antes de enumerar; lo que el nivel cambia es cuánta casuística entra, nunca si los casos se enumeran.

Los dos ceros son deliberados y son la parte que importa: la cobertura mínima la fija el trinquete con lo medido, y el objetivo de mutación lo fija el dueño cuando el proyecto tiene usuarios. Si están en cero y nadie los declaró, la compuerta lo reporta como umbral no declarado en vez de inventarlo.

## 8. Las dos piezas, en la forma que usa el método

**Calidad de código.**

> Set up and maintain the code-quality gate for this project, configured for its frontend family. The core rules are the same in every project; what changes is how each one is measured and at which threshold. Install one formatter and one linter with a single shared configuration; enforce size limits per file and per function, complexity per function, duplication, dead code, declared-and-used dependencies, type checking where the language allows it, coverage with a ratchet, and secret scanning. Where the project has real users, add mutation testing scoped to the changed lines and record the score per block. Then extend the gate to the frontend itself: no business rule inside a screen, one typed client for every server call, one home for shared state, no user-visible string outside the translation catalogue, a stable identifier and role on every interactive element, styling only through tokens, and automatic basic accessibility checks. Every rule has a stable id, a severity (blocks, warns, records) and a named verifier. Thresholds and exceptions are declared by the owner in one configuration file; a rule switched off without a written exception is a gate failure, not a decision. Report the result per rule in `docs/CODE_QUALITY.md`, not as a single number.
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
> Montá y mantené la compuerta de calidad de código del proyecto, configurada para su familia de frontend. Las reglas del núcleo son las mismas en todo proyecto; lo que cambia es con qué se mide cada una y con qué umbral. Instalá un solo formateador y un solo linter con configuración compartida; hacé cumplir límites de tamaño por archivo y por función, complejidad por función, duplicación, código muerto, dependencias declaradas y usadas, verificación de tipos donde el lenguaje lo permita, cobertura con trinquete y escaneo de secretos. Donde el proyecto tenga usuarios reales, agregá pruebas de mutación acotadas a las líneas cambiadas y registrá el puntaje por bloque. Después extendé la compuerta al frente: ninguna regla de negocio dentro de una pantalla, un cliente tipado único para toda llamada al servidor, un solo lugar para el estado compartido, ningún texto visible fuera del catálogo de traducciones, identificador estable y rol en todo elemento interactivo, estilos solo por tokens y verificación automática de accesibilidad básica. Cada regla tiene identificador estable, severidad (bloquea, avisa, registra) y verificador nombrado. Los umbrales y las excepciones los declara el dueño en un archivo de configuración; una regla apagada sin excepción escrita es un fallo de la compuerta, no una decisión. Reportá el resultado por regla en `docs/CODE_QUALITY.md`, no como un número único.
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

**Usabilidad.**

> Build the usability criteria for this project before writing the first screen, and enforce them where the method already has hooks. Group functionality by what the person came to do, never by the internal module or the data entity: every menu group is named with a user job in the project glossary, every functionality has exactly one canonical home, no functionality is orphaned, and every group is reachable in no more than three steps from the entry screen. Then declare accessibility in one matrix and derive everything from it: each functionality lists the profiles that have it, each functionality has at least one profile, each profile has at least one functionality and its own entry point, the navigation is generated from the matrix instead of written by hand, and every route checks the permission on the server because hiding an entry is not protecting it. Verify the matrix per profile with an end-to-end check that compares what is reachable with the matrix row: neither less nor more. Require the four states on every list (with data, empty, loading, error), a visible working indicator with the option to cancel long operations, an error message that says what happened and what to do without losing entered data, a primary action per screen, confirmation or undo for destructive actions, and a form that keeps what was typed. Run each manual test case once per affected profile, run the first-click check at the close of every block, and require a real screenshot of the test environment on every item that touches a screen. Record the result per rule, with owner-declared exceptions, in `docs/USABILITY.md`, and keep the matrix in `docs/PROFILE_MATRIX.md` as the single source of truth.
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
> Armá los criterios de usabilidad del proyecto antes de escribir la primera pantalla, y hacelos cumplir donde el método ya tiene enganches. Agrupá las funcionalidades por lo que la persona vino a hacer, nunca por el módulo interno ni por la entidad de datos: cada grupo del menú se nombra con un trabajo del usuario en el glosario del proyecto, cada funcionalidad tiene exactamente una casa canónica, ninguna queda huérfana y todo grupo se alcanza en no más de tres pasos desde la pantalla de entrada. Después declarás la accesibilidad en una sola matriz y derivás todo de ella: cada funcionalidad enumera qué perfiles la tienen, cada funcionalidad tiene al menos un perfil, cada perfil tiene al menos una funcionalidad y un punto de entrada propio, la navegación se genera desde la matriz en lugar de escribirse a mano, y toda ruta verifica el permiso del lado del servidor porque esconder una entrada no es protegerla. Verificá la matriz por perfil con una prueba de extremo a extremo que compare lo alcanzable contra la fila de la matriz: ni de menos ni de más. Exigí los cuatro estados en toda lista (con datos, vacía, cargando, con error), un indicador visible de trabajo en curso con opción de cancelar lo largo, un mensaje de error que diga qué pasó y qué hacer sin perder lo cargado, una acción principal por pantalla, confirmación o deshacer en las acciones destructivas y un formulario que conserve lo escrito. Corré cada caso de prueba manual una vez por perfil afectado, corré la prueba del primer clic al cierre de cada bloque y exigí una captura real del entorno de prueba en todo pendiente que toque una pantalla. Registrá el resultado por regla, con las excepciones declaradas por el dueño, en `docs/USABILITY.md`, y mantené la matriz en `docs/PROFILE_MATRIX.md` como fuente única de verdad.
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

## 9. Lo que esta propuesta no hace

- **No agrega un peldaño.** Son reglas transversales —de calidad del código y de usabilidad—, no una etapa nueva. Cuelgan de los peldaños que ya existen. **Cuántas son no lo dice esta prosa: lo declara el dato publicado** (`heuristics.counts`), que es la única copia que no se vence (D-090).
- **No inventa un puntaje.** Un número de "usabilidad 78" no dice qué arreglar y se optimiza en la dirección equivocada. Se reporta por regla. La sección 12 propone dos cifras derivadas, pero son un recuento de reglas con su asiento —no una nota de calidad ni de usabilidad— y no autorizan a cerrar nada.
- **No reemplaza al dueño.** La prueba del primer clic, la captura y la prueba de tarea siguen siendo humanas: son el único instrumento que distingue "funciona" de "sirve".
- **No trae umbrales de fábrica.** Los del adaptador son un punto de partida declarado; el proyecto que no declare los suyos los hereda y queda registrado como tal.
- **No promete que la compuerta detecte la mala agrupación.** Una máquina puede verificar que no haya duplicación ni huérfanas; si el grupo se llama "Gestión", lo tiene que ver una persona.

## 10. Las decisiones: qué quedó resuelto y qué falta

### Resueltas

| # | Decisión | Registro |
|---|---|---|
| 1 | **Transversal al Bucle de Construcción, no peldaño propio.** No se renumera la escalera, no se altera el conteo de pasos y el anexo no hereda la obligación de traducir un contrato de peldaño. | D-043 |
| 2 | **Una fuente canónica con cinco anclas y dos entradas previas,** en lugar de copiar las cuarenta y cinco reglas dentro de los ocho prompts del bucle. | D-044 |
| 3 | **Dos interruptores independientes** (calidad y usabilidad), tres estados por regla (bloquea, avisa, apagada), adaptador por familia de frontend, umbrales y excepciones declarados por el dueño. | D-045 |
| 4 | **Disciplina del interruptor:** vive en la configuración del proyecto y no en el prompt; apagar solo vale como decisión registrada con motivo, autor y fecha de revisión; el apagado es observable en el reporte; y el interruptor se prueba prendiendo y apagando. | D-046 |
| 5 | **Severidades iniciales, fijadas regla por regla:** en calidad bloquean catorce (CQ-01 a CQ-06, CQ-08, CQ-11 a CQ-17), CQ-09 bloquea donde hay usuarios reales, y avisan tres (CQ-07, CQ-10, CQ-18). En usabilidad bloquean once (UX-02, UX-03, UX-08 a UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 solo registra y el resto avisa. Ni "todo bloquea" —el proyecto no arranca— ni "todo avisa" —la heurística es un adorno—. | D-048 |
| 6 | **La accesibilidad arranca avisando y escala a bloqueante por declaración del dueño** cuando el producto tiene usuarios finales fuera de la organización. El default no se inventa: la escalada se declara, con el mismo mecanismo que cualquier umbral (D-045). | D-048 |
| 7 | **La forma de la pregunta es una regla con identificador (UX-28), y entra en los prompts.** El método ordenaba preguntar veintidós veces y no decía cómo; la forma son cuatro partes en orden y un nivel de profundidad declarado por el proyecto. Es la excepción escrita a D-044, acotada y argumentada en la sección 6. | D-070 |

### Cerrado en D-048, y las dos correcciones que arrastra

Las dos preguntas que trababan la escritura de los prompts ya están respondidas: la 1 quedó en la fila 5 y la 2 en la fila 6. Pero la recomendación que se aprobó tenía dos errores de hecho, y quedan escritos acá para que no vuelvan:

1. **El defecto del conteo.** Donde este anexo decía "veintisiete reglas" el número correcto es **cuarenta y cinco**: 18 de calidad (CQ-01 a CQ-18) y 27 de usabilidad (UX-01 a UX-27). La cifra vieja venía de un borrador que solo contaba la mitad. Corregido en las secciones 6 y 9 y anotado en D-048; el texto de D-044 se conserva tal como se escribió, porque una decisión es un registro y no se reescribe.
2. **El formateador, el linter, el tamaño y la complejidad no se aflojan.** Una versión anterior de esta recomendación los mandaba a "avisa" para no trabar proyectos con deuda heredada. No puede ser: el peldaño 9 ya los bloquea hoy, y esta extensión lo extiende, no lo reemplaza. La deuda heredada se resuelve con una excepción declarada —con motivo y fecha de revisión— o con la línea base del trinquete, no bajando la severidad de la regla.

**Y desde el 2026-11-08 son cincuenta y tres.** CQ-25 entró con D-095 y la cuenta pasó a 25 de calidad y 28 de usabilidad; es la séptima regla con **caras**, y la primera que no sale de un sistema construido con el método sino de dos roturas del sitio donde el método se publica.

**Y desde el 2026-11-28 son cincuenta y cuatro.** UX-29 entró con D-096 y la cuenta pasó a 25 de calidad y 29 de usabilidad; es la octava regla con **caras** —cinco—, la segunda de la familia B6, y la primera que no sale de un sistema ni de una rotura sino de contrastar el método contra un conjunto de reglas de afuera que el dueño trajo.

**Y desde el 2026-11-29 son cincuenta y siete.** UX-31 entró con D-099 y la cuenta pasó a 26 de calidad y 31 de usabilidad; es la undécima regla con **caras** —ocho, las más de cualquier regla del anexo—, la tercera de la familia B6, y la primera cuyas caras las dictó el dueño una por una en la misma conversación en la que pidió la regla.

**Y desde el 2026-11-29, en el segundo lote del mismo día, son cincuenta y ocho.** CQ-27 entró con D-101 y la cuenta pasó a 27 de calidad y 31 de usabilidad; es la duodécima regla con **caras** —cinco—, la primera de la familia Licencias, y la primera que entra por una distancia del método consigo mismo: lo que este repositorio ya hacía sobre sí y no les pedía a sus lectores.

**Y desde el 2026-11-29, en el tercer lote del mismo día, son sesenta.** CQ-28 y CQ-29 entraron con D-102 y la cuenta pasó a 29 de calidad y 31 de usabilidad; son las dos primeras de la familia Especificación, CQ-28 es la regla con más **caras** de la Parte A —seis— y CQ-29 es la primera de la Parte A que queda **fuera del porcentaje** del tablero, porque lo que ella juzga no lo puede mirar ninguna comprobación.

**Y desde el 2026-11-30, en el tercer lote del mismo día, son sesenta y tres.** CQ-32 entró con D-110 y la cuenta pasó a 32 de calidad y 31 de usabilidad; es la primera de la familia Cifra medida y la tercera regla de la Parte A que bloquea con **rojo humano**, porque ninguna comprobación puede recorrer la prosa de un proyecto buscando cifras.

**Y desde el 2026-11-30, en el segundo lote del mismo día, son sesenta y dos.** CQ-31 entró con D-109 y la cuenta pasó a 31 de calidad y 31 de usabilidad; es la primera de la familia Riesgo aceptado y la primera regla del método que gobierna lo que pasa **después** de una decisión del dueño, en vez de lo que el sistema tiene que cumplir.

**Y desde el 2026-11-30 son sesenta y una.** CQ-30 entró con D-105 y la cuenta pasó a 30 de calidad y 31 de usabilidad; es la primera de la familia Correspondencia, la segunda de la Parte A que queda **fuera del porcentaje** del tablero, y la primera regla del método que no gobierna lo que el sistema tiene que cumplir sino **cómo construye el agente** lo que otro documento ya declaró.

**Y desde el 2026-11-28, en el segundo lote del mismo día, son cincuenta y seis.** CQ-26 y UX-30 entraron con D-097 y la cuenta pasó a 26 de calidad y 30 de usabilidad; son la novena y la décima regla con **caras** —cuatro cada una—, la primera de la familia Geometría, y las dos primeras que entran **de a par**: una mecánica que bloquea y una declarada que avisa, porque separar lo que se mide de lo que se juzga es lo que volvió posibles a las dos.

**Y desde el 2026-11-07 son cincuenta y dos.** CQ-22, CQ-23 y CQ-24 entraron con D-089 y la cuenta pasó a 24 de calidad y 28 de usabilidad; son la cuarta, la quinta y la sexta regla con **caras**, y en el mismo cambio CQ-21 recibió su cuarta cara, que es la primera vez que una regla publicada gana una cara después de haber entrado.

**Y desde el 2026-11-03 son cuarenta y nueve.** CQ-21 entró con D-087 y la cuenta pasó a 21 de calidad y 28 de usabilidad; es la tercera regla con **caras** y la primera que entra con el límite de lo que puede verificar escrito en su propia sección.

**Y desde el 2026-11-01 son cuarenta y ocho.** CQ-19 y CQ-20 entraron con D-078 y la cuenta pasó a 20 de calidad y 28 de usabilidad; son las dos primeras reglas con **caras**, que es la forma que la sección 2 describe.

**Y desde el 2026-10-27 son cuarenta y seis.** UX-28 entró con D-070 y la cuenta pasó a 18 de calidad y 28 de usabilidad. La nota de arriba se conserva tal como se escribió —dice cuál era el número correcto el día que se corrigió el defecto del conteo— porque una corrección también es un registro; lo que cambia con una regla nueva es la cuenta, no la historia de la cuenta.

Y una limitación declarada, porque es la única de su clase: **CQ-12 y CQ-14 bloquean con rojo humano.** Ninguna herramienta prueba que una pantalla no decide reglas de negocio. Se verifican al cierre del pendiente, con el caso manual delante y el mismo criterio que UX-22 y UX-27; si el proyecto no puede sostener ese cierre, bajan a AVISA por decisión registrada. Una regla que bloquea y que nadie verifica es peor que una regla que avisa.

### Pendiente de calendario, no de decisión

**La traducción.** Hecha: el anexo existe en los ocho idiomas y sus dos prompts forman parte de la API de prompts, con el texto inglés idéntico byte a byte en las ocho versiones (lo exige D-043 y lo verifica `build/prompts.mjs` en cada construcción). El castellano sigue siendo el canónico: si alguna vez una traducción y el castellano discrepan, gana el castellano y la traducción se corrige en el mismo cambio.

**Y lo que esa precedencia no dice, escrito desde D-120 porque el dueño lo pidió: qué pasa cuando la fuente se equivoca.** La regla de precedencia no se suspende, así que propaga el error, y una traducción que estaba bien queda registrada como la desviada. Hay dos casos medidos, los dos en este repositorio y los dos encontrados por una persona leyendo: `README.md` no listaba este anexo en su tabla y las siete traducciones sí lo listaban (D-061); y la ficha del glosario llevaba una cuenta de reglas ya vencida en seis de los ocho idiomas, y los dos que la tenían **bien** eran el francés y el italiano, con el castellano —que manda— mal. Entonces, desde ahora: **una divergencia entre el castellano y una traducción es un hallazgo, y el hallazgo no presume cuál de los dos lados está mal.** La precedencia se queda —sin ella hay ocho fuentes—; lo que cambia es que la divergencia se detecta en las dos direcciones y la resuelve el dueño, que es la forma que D-072 ya eligió para el vocabulario de la portada. La mira `build/simetria_entre_idiomas.mjs`, con su universo escrito en la cabecera: los encabezados, las filas de tabla y el conjunto de documentos del método que cada versión nombra. Y lo que ninguna comprobación puede hacer, dicho acá y no cuando falle: verificar que un párrafo diga lo mismo en los ocho idiomas. Eso lo juzga una persona leyendo.

## 11. Cómo se comprueba que la compuerta vigila

Una heurística que no cambia nada cuando se la prende o se la apaga no es una compuerta, es decoración. La prueba de aceptación de la implementación (PND-002) es un proyecto fixture con violaciones deliberadas de cada familia:

| Escenario | Resultado exigido |
|---|---|
| Calidad encendida, con violación | Rojo, nombrando la regla y el archivo donde está la violación. |
| Calidad apagada **con registro** | Verde, y el reporte **dice** que está apagada, desde cuándo y quién lo autorizó. |
| Calidad apagada **sin registro** | Rojo. Apagar sin motivo escrito es un fallo, no una ausencia de regla. |
| Usabilidad encendida, con perfil que alcanza de más | Rojo en UX-12, con el perfil y la funcionalidad nombrados. |
| Usabilidad encendida, con funcionalidad sin fila en la matriz | Rojo en UX-08 al cerrar el pendiente (UX-16). |
| Ambos grupos apagados | Verde en ambos, con las dos líneas de apagado en el reporte. |
| Se planta una violación de una regla que **avisa** | Verde, y se abre un pendiente que nombra la regla y el archivo: avisar no es aprobar. |
| Se planta una violación de una regla que **bloquea** | Rojo, con regla, archivo y remedio nombrados. Y no hay tablero: el promedio no cierra bloques. |
| Tablero: se apaga una regla **con registro** | El cumplimiento puede subir, pero la **cobertura de la compuerta baja** y la cifra se publica con el asiento que lo explica. Con una sola cifra este escenario pasaría inadvertido; es la prueba de que las dos cifras existen por un motivo (D-047). |
| Tablero: dos corridas con reglamentos distintos | Las dos cifras se muestran con su huella (versión del catálogo, reglas activas y apagadas, adaptador, versiones de herramientas) y **no se grafican como una serie continua**: son dos varas distintas y decirlo es parte del resultado. |
| Tablero: reglamento inválido (regla apagada sin registro) | No emite cifras. La salida es rojo, no un tablero con un asterisco. |
| Tablero: cumplimiento alto con una regla que bloquea en rojo | El bloque **no cierra**. El tablero promedia; el verde lo decide cada regla, una por una. |
| Tablero: mejora el porcentaje por tocar solo lo automático | El porcentaje sube y la línea de verificación humana no se mueve; se reporta aparte y el reporte no suma las dos cosas en un número único. |

Lo que se mira no es solo el color: se mira que las dos líneas de apagado **existan** en el reporte. Un resultado verde sin esa línea es el único fallo que esta prueba no puede detectar sola por color, y por eso se verifica leyendo la salida.

## 12. El tablero de cumplimiento (DECIDIDO: dos cifras, D-047)

**Estado.** Decidido el 2026-10-22 en D-047: el tablero va con dos cifras, con la huella del reglamento, con trinquete, con lo humano fuera del porcentaje y con el asiento obligatorio. No autoriza a cerrar bloques. Lo que sigue es la especificación que la implementación (PND-002) tiene que cumplir.

**Qué es.** Un derivado determinista del resultado por regla que la compuerta ya emitió. No mide nada nuevo ni juzga nada nuevo: cuenta. Si el tablero pudiera cambiar el veredicto de una regla habría dos fuentes de verdad para lo mismo, que es exactamente lo que el anexo combate en UX-10 (la navegación se deriva de la matriz) y en CQ-14 (un solo lugar para el estado).

**Qué no es.** No es un criterio de aceptación. Ninguna cifra autoriza a cerrar un bloque: el verde o el rojo lo decide cada regla que bloquea, una por una. El tablero describe la tendencia y señala qué mirar. Si empieza a usarse como umbral de cierre, dejó de servir, porque el camino más corto para subir un número es apagar reglas.

**Dos cifras, nunca una.**

| Cifra | Fórmula | Qué mide | Cómo se mueve |
|---|---|---|---|
| **Cumplimiento** | reglas que pasan ÷ reglas activas | qué tan limpio está lo que se está mirando | sube cuando se arregla |
| **Cobertura de la compuerta** | reglas activas ÷ reglas declaradas en el catálogo | cuánto del anexo está realmente mirando | baja cuando se apaga una regla |

La razón de que sean dos: apagar una regla **sube** el cumplimiento y **baja** la cobertura. Con una sola cifra apagar es gratis y el tablero premia la ceguera. Con dos cifras que se mueven en direcciones opuestas, el atajo desaparece: para mostrar un tablero mejor hay que arreglar código, no apagar reglas. Y la cobertura no se puede subir sin medir.

**La huella del reglamento.** Cada registro guarda con qué vara se calculó: versión del catálogo, reglas activas y apagadas, adaptador de frontend y versiones de las herramientas. Sin eso, un 82 de ayer y un 91 de hoy no son la misma medida aunque se escriban igual: son dos reglamentos distintos y la serie es falsa. Dos cifras sin huella producen una ilusión de progreso, que es peor que no tener tablero. Si la huella cambia, el registro se marca como **no comparable** o el histórico se recalcula con la vara vigente; nunca se grafica junto sin decirlo.

**Trinquete.** El cumplimiento no baja de un bloque al siguiente sin una decisión registrada que lo explique. Es el mismo mecanismo que ya tiene la cobertura de pruebas en CQ-08: el número de hoy es el piso de mañana. Bajar no está prohibido; bajar sin registro, sí.

**Lo que no entra en la cuenta.** Lo que sólo puede juzgar una persona —la prueba del primer clic (UX-07), la prueba de tarea (UX-06), la captura (UX-27), la constancia escrita de la mirada (UX-30), la forma de la pregunta (UX-28 y UX-29), la cobertura de lo que se propone (UX-31), la cobertura de la especificación (CQ-29), la correspondencia entre lo construido y lo declarado (CQ-30) y todos los casos manuales— se registra como pasado o fallado, por bloque, con nombre y fecha, y se reporta aparte como cobertura de verificación humana. No entra en el porcentaje de cumplimiento. Si se mezclan, el resultado es un número que es sesenta por ciento medición y cuarenta por ciento opinión, y nadie puede decir cuál es cuál. Por eso la sección 9 sigue valiendo: el tablero no inventa una nota de usabilidad, cuenta reglas.

**Cómo se falsifica.** Amplía la prueba de aceptación de la sección 11:

| Escenario | Resultado exigido |
|---|---|
| Se planta una violación de una regla que bloquea | El cumplimiento baja en exactamente una regla sobre las activas, y aparece el rojo con la regla nombrada. |
| Se apaga una regla con registro | El cumplimiento puede subir; la cobertura baja en una regla sobre las declaradas; el reporte nombra la regla, el motivo y la fecha de revisión. |
| Se apaga sin registro | Rojo, y no se emite tablero: un reglamento inválido no produce cifras. |
| Mismo árbol y misma configuración, dos corridas | La misma cifra, idéntica. |
| Cambia la configuración entre dos bloques | Los dos registros quedan marcados como no comparables, o el histórico se recalcula con la vara vigente. |
| El tablero se usa como criterio de cierre | Uso indebido, no escenario válido: el verde lo decide la regla, no el promedio. |

**Dónde aparece.** En el reporte honesto del peldaño 12 (ancla 5), y en este orden: primero el veredicto binario de la compuerta, después las dos cifras, después qué está apagado y hasta cuándo, después el movimiento contra el bloque anterior con su causa nombrada. Siempre con el asiento: *bajó cuatro puntos: CQ-15, tres cadenas fuera del catálogo en la pantalla de cobro*. Una cifra sin asiento es ruido; el asiento es lo que la vuelve accionable para un dueño que no lee código.

**Riesgo declarado.** El tablero lo va a leer el dueño, que no lee código, y por eso va a querer que suba. El número se convierte en el objetivo, y el objetivo desplaza al propósito. Las defensas son las de arriba, y son cinco: dos cifras que se contradicen al apagarse, la huella que impide comparar varas distintas, el trinquete que no deja bajar sin registro, lo humano fuera del porcentaje y el asiento obligatorio, con la compuerta que no se negocia por promedio. Si alguna de las cinco se cae, el tablero se apaga: un tablero mal usado hace más daño que no tenerlo.

## 13. Registro

Toda decisión de este anexo queda en `docs/DECISIONES.md` con fecha, autor, cita textual y archivos de impacto: D-043 (forma), D-044 (mecanismo), D-045 (interruptores), D-046 (disciplina del interruptor), D-047 (el tablero con dos cifras). La implementación y sus criterios de aceptación viven en PND-002.

No queda ninguna decisión abierta: la forma (D-043 y D-044), los interruptores (D-045 y D-046), el tablero (D-047) y las severidades iniciales con el peso de la accesibilidad (D-048) están decididas. El texto viaja en los ocho idiomas y forma parte de la API de prompts, que cierra el único punto que quedaba en el calendario.
