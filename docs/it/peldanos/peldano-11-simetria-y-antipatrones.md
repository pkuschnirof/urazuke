# Passo 11 — Simmetria tra produttore e consumatore, e il registro degli anti-pattern (contratto del gradino)

**Fase:** ciclo.
**Quando:** con ogni voce in sospeso che tocca un contratto tra due parti del sistema. La mappa dei
contratti si costruisce all'apertura del secondo blocco funzionale, quando ci sono già una
schermata e un server. Il registro degli anti-pattern cresce ogni volta che qualcosa si rompe per
la seconda volta.
**Forma:** automatica dentro il ciclo; più un file che cresce a ogni colpo.
**Dimensione:** la simmetria è obbligatoria sempre; la mappa produttore/consumatore è opzionale in
un progetto di un solo modulo, e obbligatoria appena ci sono una schermata e un server separati.

## A cosa serve

Quando cambi un'estremità (il server, il robot, lo schema del database), fai in modo che l'altra
estremità (la schermata, il contatore, il consumatore) cambi nello stesso commit. Altrimenti, prima
o poi divergono, e l'utente vede un numero da una parte e un altro numero dall'altra
[Ref. 26](../REFERENCIAS.md#ref-26). E gli errori che hai già pagato una volta, annotali per non
pagarli due volte [Ref. 2](../REFERENCIAS.md#ref-2).

Il principio generale che c'è dietro, che ho imposto alla Mutua e che vale per qualunque sistema
[Ref. 27](../REFERENCIAS.md#ref-27): **ogni lista ha un solo proprietario**. Le colonne di una
tabella, gli stati possibili di un ordine, le cause per cui qualcosa aspetta: le definisce una sola
parte del sistema (il produttore) e tutte le altre le leggono da lì. Appena ci sono due copie della
stessa lista, una è disallineata; resta solo da scoprire quale. L'albero semantico del gradino 2 è
il primo posto in cui quelle liste si dichiarano: gli stati di un'entità stanno lì, e il codice
deve leggerli da una sola fonte.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- Una mappa di quali parti del sistema consumano cosa: quali schermate leggono quali servizi, quali
  processi scrivono quali tabelle. Se non esiste, il primo prompt la costruisce.
- Il registro degli anti-pattern `docs/GOTCHAS.md`, anche se è vuoto.

## 2. Prompt

**Per costruire la mappa (una volta):**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- Il sistema con almeno un blocco funzionale costruito: senza contratti tra le parti non c'è mappa
  da fare.
- `docs/SEMANTIC_TREE.md` aggiornato: le liste (stati, tipi, cause) sono dichiarate lì, e la mappa
  deve coincidere con l'albero.
- Una lista scritta da te delle parti che vivono fuori dal repository e che producono o consumano
  qualcosa del sistema (un robot, un foglio di calcolo che legge il database, un processo di
  un'altra squadra), perché l'agente le metta nella mappa anche se non le vede. Se non ce n'è
  nessuna, dillo.
- Stato minimo accettabile: l'agente può leggere tutto il repository, e tu gli hai detto cosa c'è
  fuori.

> Build `docs/PRODUCER_CONSUMER_MAP.md`: for every contract in the system (a service, a table,
> a file format, a list of values), who produces it and who consumes it. If there are parts of
> the system you cannot access or do not understand, tell me instead of leaving them out of the
> map.
>
> And the map carries one more family, which is the ports you doubled for testing:
> `ports_with_a_test_double`, with `ports_total`, how many ports of the system have a double, and
> `ports_with_a_crossing_run`, how many of those have at least one run that crosses them to the real
> other side; and then, per port, its adapter, its double, and `crossing_run`: the exact command,
> and what it reached on the other side, which is `browser`, `operating_system`, `database`,
> `network` or `none`. The other side is whatever the port is doubling, and another double is never
> the other side (Annex H, CQ-21.1). `none` is a declared hole and it is worth more than silence: a
> port whose double no run crosses is where four dead controls fit underneath a green suite. Do not
> write a crossing run you did not run, and count a port with no crossing run inside `ports_total`
> instead of leaving it out so the figure reads better.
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

> [it]
> Costruisci `docs/PRODUCER_CONSUMER_MAP.md`: per ogni contratto del sistema (un servizio, una
> tabella, un formato di file, una lista di valori), chi lo produce e chi lo consuma. Se ci sono
> parti del sistema a cui non puoi accedere o che non capisci, dimmelo invece di lasciarle fuori
> dalla mappa.
>
> E la mappa porta una famiglia in più, che sono le porte che hai doppiato per provare:
> `ports_with_a_test_double`, con `ports_total`, quante porte del sistema hanno un doppio, e
> `ports_with_a_crossing_run`, quante di quelle hanno almeno una corsa che le attraversa fino
> all'altro lato vero; e poi, per porta, il suo adattatore, il suo doppio, e `crossing_run`: il
> comando esatto, e che cosa ha raggiunto dall'altro lato, che è `browser`, `operating_system`,
> `database`, `network` o `none`. L'altro lato è quello che la porta sta doppiando, e un altro
> doppio non è mai l'altro lato (Allegato H, CQ-21.1). `none` è un buco dichiarato e vale più del
> silenzio: una porta il cui doppio nessuna corsa attraversa è dove stanno quattro controlli morti
> sotto una batteria in verde. Non scrivere una corsa che non hai corso, e conta una porta senza
> corsa che la attraversi dentro `ports_total` invece di lasciarla fuori perché la cifra si legga
> meglio.
>
> Quando hai bisogno di una decisione da parte mia, chiedila con le quattro parti della UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e in questo ordine: i dati che rendono necessaria la domanda,
> elencati; un paragrafo di non più di cinque righe che li colleghi e lasci vedere
> l'interrogativo; la domanda con le sue possibili risposte numerate; e la tua raccomandazione.
> Dillo alla profondità tecnica che il progetto ha dichiarato in `communication_depth`
> —`beginner`, `decision_maker` o `technical`—; se il progetto non ne ha dichiarata nessuna, usa
> `decision_maker`.
>
> Quando quello che ti serve non è una decisione ma scoprire qualcosa — cosa serve agli utenti, o
> che forma deve prendere la progettazione —, chiedilo aperto, come chiacchiera, con le quattro
> esigenze della UX-29 (`docs/ANEXO_HEURISTICAS.md`): senza lista di risposte numerate, perché la
> lista la scriverebbe chi ancora non sa; nominando quello che non sai e perché importa, una cosa
> alla volta; lasciando quello spazio aperto anche nella progettazione, prima di qualsiasi opzione;
> e prima di completare una regola di progettazione di basso livello che la progettazione non dice,
> dimmi cosa vai a inferire e da dove lo prendi, e chiedimi se ho regole mie per quello. Nel dubbio
> fra decidere e scoprire, tratta la domanda come di quelle che scoprono.
>
> Prima di proporre come una cosa verrà gestita, chiedimi fin dove deve arrivare la copertura e
> scrivilo in `coverage_depth` — `demo`, `production` o `enterprise`: lo dichiara il progetto, non
> c'è un valore predefinito e, se non è dichiarato, non supporne nessuno. Dimmi nella stessa
> domanda che quello che si costruisce richiede conoscenza professionale e che la differenza tra
> una dimostrazione e un prodotto professionale sono proprio i casi che restano fuori. Poi indaga
> la questione a fondo e porta, con le otto esigenze della UX-31 (`docs/ANEXO_HEURISTICAS.md`): il
> caso generale, il caso più complesso, le casistiche minori che arricchiscono la soluzione e i
> casi limite che escono dall'uso più complesso che il quadro funzionale rende prevedibile,
> elencati in tutte le loro varianti; un quadro che li risolva tutti e non una pezza per caso; di
> ogni caso, dove l'hai cercato, le tue alternative e quanto costa; e la domanda se c'è un caso
> che io aggiungerei e che tu non hai visto. Lo sforzo lo valuti tu; cosa resta dentro e cosa
> resta fuori lo scelgo io, e quello che resta fuori resta scritto come lasciato fuori.
>
> Rispondi nella mia lingua.

Cosa gli sto chiedendo: l'inventario dei contratti con i loro due lati, e la clausola di
completezza nella sua forma per questo gradino: ciò che non si vede si dichiara, non si omette. Una
mappa con buchi nascosti è peggio di nessuna mappa.

E quello che aggiunge D-087: la famiglia delle porte con doppio di prova. Una porta con il suo
doppio è simmetria produttore/consumatore nella sua forma più pura —l'adattatore produce gli eventi
che la vista consuma— ed è anche il posto dove il metodo concentra il rischio, perché spinge a
doppiare perché la vista sia verificabile e poi non esigeva nessuna corsa che guardasse quel punto.
La colonna della corsa che la attraversa è quello che converte il buco in un buco **dichiarato**:
quello che un programma può guardare è che la colonna ci sia e nomini quello che c'è dall'altro
lato; se è vero lo decide una persona leggendo il comando, e questo è scritto nell'Allegato H e non
simulato qui.

**Routine (va nel patto di convivenza):**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- `docs/PRODUCER_CONSUMER_MAP.md`, costruito e rivisto da te: scegli un contratto e verifica che i
  due lati siano quelli che conosci.
- `docs/WORKING_AGREEMENT.md`, dove va la routine.
- Stato minimo accettabile: la mappa esiste e ha almeno i contratti del primo blocco.

> Before closing any change that touches a contract, look up every consumer in the map and
> update them in the same commit. Always prefer that the producer defines the list (columns,
> causes, states) and the consumer reads it, rather than each keeping its own copy. If the map
> does not have that relationship, add it.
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

> [it]
> Prima di chiudere qualunque modifica che tocchi un contratto, cerca nella mappa ogni consumatore
> e aggiornali nello stesso commit. Preferisci sempre che il produttore definisca la lista
> (colonne, cause, stati) e il consumatore la legga, invece che ciascuno tenga la propria copia. Se
> la mappa non ha quella relazione, aggiungila.
>
> Quando hai bisogno di una decisione da parte mia, chiedila con le quattro parti della UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e in questo ordine: i dati che rendono necessaria la domanda,
> elencati; un paragrafo di non più di cinque righe che li colleghi e lasci vedere
> l'interrogativo; la domanda con le sue possibili risposte numerate; e la tua raccomandazione.
> Dillo alla profondità tecnica che il progetto ha dichiarato in `communication_depth`
> —`beginner`, `decision_maker` o `technical`—; se il progetto non ne ha dichiarata nessuna, usa
> `decision_maker`.
>
> Quando quello che ti serve non è una decisione ma scoprire qualcosa — cosa serve agli utenti, o
> che forma deve prendere la progettazione —, chiedilo aperto, come chiacchiera, con le quattro
> esigenze della UX-29 (`docs/ANEXO_HEURISTICAS.md`): senza lista di risposte numerate, perché la
> lista la scriverebbe chi ancora non sa; nominando quello che non sai e perché importa, una cosa
> alla volta; lasciando quello spazio aperto anche nella progettazione, prima di qualsiasi opzione;
> e prima di completare una regola di progettazione di basso livello che la progettazione non dice,
> dimmi cosa vai a inferire e da dove lo prendi, e chiedimi se ho regole mie per quello. Nel dubbio
> fra decidere e scoprire, tratta la domanda come di quelle che scoprono.
>
> Prima di proporre come una cosa verrà gestita, chiedimi fin dove deve arrivare la copertura e
> scrivilo in `coverage_depth` — `demo`, `production` o `enterprise`: lo dichiara il progetto, non
> c'è un valore predefinito e, se non è dichiarato, non supporne nessuno. Dimmi nella stessa
> domanda che quello che si costruisce richiede conoscenza professionale e che la differenza tra
> una dimostrazione e un prodotto professionale sono proprio i casi che restano fuori. Poi indaga
> la questione a fondo e porta, con le otto esigenze della UX-31 (`docs/ANEXO_HEURISTICAS.md`): il
> caso generale, il caso più complesso, le casistiche minori che arricchiscono la soluzione e i
> casi limite che escono dall'uso più complesso che il quadro funzionale rende prevedibile,
> elencati in tutte le loro varianti; un quadro che li risolva tutti e non una pezza per caso; di
> ogni caso, dove l'hai cercato, le tue alternative e quanto costa; e la domanda se c'è un caso
> che io aggiungerei e che tu non hai visto. Lo sforzo lo valuti tu; cosa resta dentro e cosa
> resta fuori lo scelgo io, e quello che resta fuori resta scritto come lasciato fuori.

Cosa gli sto chiedendo: la simmetria come riflesso (cercare l'altro lato prima di chiudere), la
regola della lista con un solo proprietario, e che la mappa si mantenga da sola man mano che la si
usa.

**Quando qualcosa si rompe per la seconda volta:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- La prova che è la seconda volta: la voce in sospeso o il commit della prima, individuato da te
  (cerca tra le voci chiuse di `docs/PENDING.md`), per incollarglielo insieme al prompt. Senza
  quel riferimento, l'agente registrerà un anti-pattern generico che non serve a rilevare niente.
- `docs/GOTCHAS.md`, creato anche se vuoto, con il formato nell'intestazione: odore, causa radice,
  correzione, come rilevarlo prima.
- Stato minimo accettabile: sai nominare la prima volta con la data o con il numero della voce in
  sospeso.

> This has happened to us before. Record it in `docs/GOTCHAS.md` with: how it smells (the early
> sign), the root cause, the fix, and how to detect it next time before it hurts. And add, if
> possible, a test or an automatic check that detects it.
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

> [it]
> Questo ci è già successo. Registralo in `docs/GOTCHAS.md` con: che odore ha (il segnale
> precoce), la causa radice, la correzione, e come rilevarlo la prossima volta prima che faccia
> male. E aggiungi, se si può, un test o una verifica automatica che lo rilevi.
>
> Quando hai bisogno di una decisione da parte mia, chiedila con le quattro parti della UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e in questo ordine: i dati che rendono necessaria la domanda,
> elencati; un paragrafo di non più di cinque righe che li colleghi e lasci vedere
> l'interrogativo; la domanda con le sue possibili risposte numerate; e la tua raccomandazione.
> Dillo alla profondità tecnica che il progetto ha dichiarato in `communication_depth`
> —`beginner`, `decision_maker` o `technical`—; se il progetto non ne ha dichiarata nessuna, usa
> `decision_maker`.
>
> Quando quello che ti serve non è una decisione ma scoprire qualcosa — cosa serve agli utenti, o
> che forma deve prendere la progettazione —, chiedilo aperto, come chiacchiera, con le quattro
> esigenze della UX-29 (`docs/ANEXO_HEURISTICAS.md`): senza lista di risposte numerate, perché la
> lista la scriverebbe chi ancora non sa; nominando quello che non sai e perché importa, una cosa
> alla volta; lasciando quello spazio aperto anche nella progettazione, prima di qualsiasi opzione;
> e prima di completare una regola di progettazione di basso livello che la progettazione non dice,
> dimmi cosa vai a inferire e da dove lo prendi, e chiedimi se ho regole mie per quello. Nel dubbio
> fra decidere e scoprire, tratta la domanda come di quelle che scoprono.
>
> Prima di proporre come una cosa verrà gestita, chiedimi fin dove deve arrivare la copertura e
> scrivilo in `coverage_depth` — `demo`, `production` o `enterprise`: lo dichiara il progetto, non
> c'è un valore predefinito e, se non è dichiarato, non supporne nessuno. Dimmi nella stessa
> domanda che quello che si costruisce richiede conoscenza professionale e che la differenza tra
> una dimostrazione e un prodotto professionale sono proprio i casi che restano fuori. Poi indaga
> la questione a fondo e porta, con le otto esigenze della UX-31 (`docs/ANEXO_HEURISTICAS.md`): il
> caso generale, il caso più complesso, le casistiche minori che arricchiscono la soluzione e i
> casi limite che escono dall'uso più complesso che il quadro funzionale rende prevedibile,
> elencati in tutte le loro varianti; un quadro che li risolva tutti e non una pezza per caso; di
> ogni caso, dove l'hai cercato, le tue alternative e quanto costa; e la domanda se c'è un caso
> che io aggiungerei e che tu non hai visto. Lo sforzo lo valuti tu; cosa resta dentro e cosa
> resta fuori lo scelgo io, e quello che resta fuori resta scritto come lasciato fuori.

Cosa gli sto chiedendo: il formato fisso di un anti-pattern (odore, causa radice, correzione,
rilevamento precoce) e, soprattutto, la verifica automatica: un anti-pattern annotato e non
automatizzato si ripeterà quando cambia la persona o la sessione.

## 3. Risultato atteso

- `docs/PRODUCER_CONSUMER_MAP.md`: la lista dei contratti con produttore e consumatori.
- In ogni commit che tocca un contratto: i consumatori aggiornati, nominati nel messaggio.
- `docs/GOTCHAS.md`: una voce per anti-pattern, con le quattro parti (odore, causa radice,
  correzione, come rilevarlo prima), e la data della prima volta.
- Nella mappa, la famiglia delle porte con doppio di prova: `ports_total`,
  `ports_with_a_crossing_run`, e per porta il suo adattatore, il suo doppio e la corsa che la
  attraversa con quello che ha raggiunto dall'altro lato.
## 4. Verifica di completezza

- Scegli un contratto della mappa e chiedi all'agente di mostrarti dove lo legge ogni consumatore.
  Se qualcuno ha la propria copia della lista, c'è debito.
- C'è un numero che si mostra in due schermate diverse? Confronta: danno lo stesso risultato?
- Ogni voce di GOTCHAS ha le quattro parti?
- Si è ripetuto un errore che era già in GOTCHAS? Se sì, manca la verifica automatica.
- Prendi una porta con doppio e leggi la sua corsa: il comando attraversa fino a un navigatore, un
  sistema operativo, una base o la rete, o si ferma a un altro doppio? Un `crossing_run` a `none` è
  onesto; uno che nomina un altro doppio è un verde che mente.
## 5. Segnali d'allarme

- Lo stesso valore compare scritto a mano in più di un file ("IN SOSPESO", "APPROVATA" nel server
  e nella schermata). Due copie; una divergerà.
- Una modifica al server si è chiusa con il test del server in verde e nessuno ha toccato la
  schermata.
- GOTCHAS ha voci senza la parte "come rilevarlo prima". Sono aneddoti, non anti-pattern.
- La mappa non ha la famiglia delle porte e il progetto ha doppi di prova. La porta è dove il metodo
  concentra il rischio: se non è nella mappa, nessuno la guarderà.
