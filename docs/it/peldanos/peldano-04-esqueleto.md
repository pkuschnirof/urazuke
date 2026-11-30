# Passo 4 — Lo scheletro con i suoi cancelli (contratto del gradino)

**Fase:** avvio.
**Quando:** una volta, alla chiusura dell'avvio, dopo il dimensionamento e prima di
qualunque funzionalità. È qui che si fa tutta l'infrastruttura iniziale e la catena di
integrazione e deployment.
**Forma:** un solo invio lungo, con approvazione visiva tua alla fine.
**Dimensione:** obbligatorio in ogni progetto che avrà utenti. In un prototipo usa e getta si può
saltare; ma se il prototipo sopravvive (sopravvivono sempre), questo gradino è la prima cosa da
pagare.

## A cosa serve

Fa' che il sistema parta, si provi e si distribuisca VUOTO prima di avere funzionalità. Scoprire il
deployment alla fine è carissimo: in uno dei miei sistemi è arrivato un mese dopo l'avvio ed è
costato cinque voci in sospeso di fila [Ref. 32](../REFERENCIAS.md#ref-32). Se lo scheletro si
distribuisce nell'avvio, quei colpi si prendono con zero funzionalità in gioco.

L'idea generale dietro: **la strada verso la produzione è parte del prodotto**, non una pratica
della fine. Un sistema che funziona sulla macchina del programmatore e non si può distribuire non
è un sistema; è una demo. E l'unico modo di sapere che la strada funziona è percorrerla quando
ancora non c'è niente da perdere. Per questo in questo gradino si monta tutto ciò che poi userà il
ciclo: il repository con la sua struttura, l'ambiente di test, l'integrazione continua che esegue
la batteria a ogni push, e il deployment automatico all'ambiente di test.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- `docs/SIZING.md` (gradino 3): l'opzione scelta definisce lo scheletro.
- `docs/ARCHITECTURE.md` (gradino 3): la forma del sistema scelta lì —quanti programmi, in quali
  strati, la persistenza divisa o no, con ammortizzatore o senza— è quella che lo scheletro deve
  rispettare, asse per asse.
- Rilevazione degli ambienti: dove girerà (cloud, server proprio), se c'è un ambiente di test e
  uno di produzione, chi ha accesso, come si distribuisce oggi se c'è qualcosa.
- Le credenziali del posto in cui si distribuirà, anche se è un servizio gratuito.
- Il tipo di progetto: nuovo, correzione o evoluzione di qualcosa di esistente.

## 2. Prompt

**Iniziale:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/ENVIRONMENTS_SURVEY.md`: la rilevazione degli ambienti, scritta da te. Dove girerà il
  sistema (un server che hai già, un servizio in cloud, quale); se ci sarà un ambiente di test e
  uno di produzione, e se esistono già; chi ha accesso a cosa; come si distribuisce oggi se c'è
  qualcosa (a mano, uno script, niente); il tipo di progetto (nuovo, correzione o evoluzione di
  qualcosa di esistente); e l'URL o il dominio che avrà l'ambiente di test, se già si sa. Il
  prompt lo nomina come "the environments survey", senza percorso: salvalo con questo nome, o
  digli nella chat come si chiama.
- Le credenziali del posto in cui si distribuirà, anche se è un servizio gratuito: create, provate
  da te una volta (entrando nel pannello), e conservate fuori dal repository (in un file di
  ambiente della tua macchina o nel gestore di segreti del tuo strumento). All'agente si dice dove
  sono; non gliele si incollano nella chat.
- `PROJECT.md` (gradino 2), `docs/SIZING.md` e `docs/ARCHITECTURE.md` (gradino 3), chiusi: lo
  scheletro si costruisce sull'opzione e sulla forma scelte lì, l'agente le deve leggere, e se
  costruendo vede che una delle due non regge, te lo deve chiedere prima di deviare.
- Stato minimo accettabile: puoi entrare tu nel servizio in cui si distribuirà, e la rilevazione
  dice qual è l'ambiente di test. Senza questo, lo scheletro resta sulla tua macchina e il gradino
  non si sale.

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

> [it]
> Costruiremo lo scheletro del sistema, senza nessuna funzionalità. Leggi `PROJECT.md`,
> `docs/SIZING.md`, `docs/ARCHITECTURE.md` e la rilevazione degli ambienti. Valuta se hai ciò che
> serve perché lo
> scheletro giri nell'ambiente di test (accesso, URL, modo di distribuire); se manca qualcosa,
> chiedimelo prima di cominciare. Poi costruisci: la struttura delle cartelle; il server e
> l'interfaccia che partono; la struttura dei test con un test di fumo che passa; l'integrazione
> continua che esegue quella batteria a ogni push; e il deployment all'ambiente di test. Dichiara i
> cancelli del flusso (cosa deve essere in verde per passare da una tappa alla successiva) in
> `docs/GATES.md`. Quando hai finito, fai uno screenshot dell'interfaccia vuota che gira
> nell'ambiente di test e mostramelo. Non aggiungere nessuna funzionalità "già che ci sei".
>
> Lo scheletro e la catena di integrazione continua devono corrispondere alla forma che
> `docs/ARCHITECTURE.md` ha dichiarato, asse per asse: un programma o diversi che si parlano, una
> persistenza o diverse, in quali strati si divide e se ognuno si distribuisce da solo, e con o
> senza l'ammortizzatore che assorbe i picchi. Lo scheletro lo monti tu e la catena anche, quindi
> attenersi a ciò che è stato deciso è l'atteso e non un favore. Se costruendo trovi una forma
> migliore, o un prerequisito che quel registro dà per scontato si rivela impossibile, non
> deviare per conto tuo né in silenzio: scrivi la deviazione in `docs/ARCHITECTURE.md` —cosa dice
> il registro, cosa costruiresti al suo posto, perché, e se è un miglioramento che hai trovato o
> un prerequisito che non si può soddisfare— e chiedimi di approvarla prima di costruirla. Una
> deviazione che nessuno ha scritto lascia un registro che ha smesso di essere vero, e quel
> registro è ciò che leggono i gradini che vengono dopo.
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

Cosa gli sto chiedendo: che verifichi di avere gli accessi prima di cominciare (senza quello lo
scheletro resta sulla macchina dell'agente); la lista esatta di ciò che è uno scheletro
(struttura, avvio, un test, integrazione continua, deployment in test); i cancelli scritti; uno
screenshot reale dell'ambiente di test, che è l'unica prova valida che è stato distribuito; e il
divieto esplicito di aggiungere funzionalità, perché il modello tende al "già che ci sono" e
quello rompe il perimetro esatto. E la corrispondenza con la forma che il gradino 3 ha scelto: lo
scheletro lo monta l'agente e la catena anche, quindi attenersi a ciò che è stato deciso è
l'atteso e non un favore; una deviazione —un miglioramento visto al volo, o un prerequisito che
si è rivelato impossibile— si scrive dove vive la forma e si chiede approvata prima di
costruirla, perché un'approvazione a cose fatte non è un'approvazione: è un avviso.

**Di chiusura:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- Lo screenshot dell'ambiente di test che l'agente ti ha mostrato, e la tua visita a quell'URL dal
  tuo browser: si deve vedere la stessa cosa. È la prima vista umana del sistema, ed è una pietra
  miliare.
- Un link a un'esecuzione dell'integrazione continua in verde, chiesto all'agente e aperto da te.
- `docs/GATES.md`, letto: ogni cancello ha una condizione verificabile.
- Stato minimo accettabile: hai visto la schermata vuota all'URL reale, con i tuoi occhi. Se hai
  visto solo lo screenshot, non approvare.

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

> [it]
> Scheletro approvato. Registra in `docs/STATUS.md` l'URL dell'ambiente di test, il comando per
> eseguire i test e il comando per distribuire, e marca questo passo come fatto. Poi esegui il
> deployment una seconda volta e mostrami che la seconda esecuzione non ha cambiato niente.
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

Cosa gli sto chiedendo: lasciare i tre comandi dove la prossima sessione li troverà, e provare che
il deployment è ripetibile (eseguirlo due volte senza rompere niente). Quella seconda esecuzione è
la prova che la procedura è una procedura e non una fortuna.

## 3. Risultato atteso

- Il repository con la struttura, il server e la schermata che partono.
- Un test di fumo in verde e la batteria che gira in integrazione continua (con il link
  all'esecuzione in verde).
- Il deployment all'ambiente di test funzionante, con l'URL, ed eseguito due volte.
- `docs/GATES.md`: la lista dei cancelli, ciascuno con la condizione per passare.
- `docs/ARCHITECTURE.md` con le deviazioni scritte, se ce ne sono state: cosa diceva, cosa si è
  costruito al suo posto, perché, e la tua approvazione.
- Uno screenshot del sistema vuoto che gira nell'ambiente di test.
- `docs/STATUS.md` aggiornato con i tre comandi (eseguire, testare, distribuire).

## 4. Verifica di completezza

- Puoi aprire l'URL dell'ambiente di test e vedere la schermata vuota? (Lo fai tu, non l'agente.)
- C'è un link a un'esecuzione di integrazione continua in verde?
- Il deployment è stato eseguito due volte e la seconda non ha rotto niente?
- I cancelli sono scritti con una condizione verificabile ciascuno?
- Lo scheletro corrisponde alla forma che il gradino 3 ha scelto, asse per asse?
- Ogni deviazione è scritta con la sua ragione, e te l'ha chiesta approvata prima di costruirla
  e non dopo?
- C'è qualche funzionalità che non hai chiesto? Se c'è, l'agente ha violato il perimetro esatto.

## 5. Segnali d'allarme

- Lo scheletro "funziona in locale" ma il deployment "lo vediamo dopo". No: il deployment è lo
  scheletro.
- Lo screenshot è della macchina dell'agente, non dell'ambiente di test. Chiedi l'URL.
- I cancelli dicono cose come "il codice ha buona qualità". Un cancello è una condizione
  verificabile: "la batteria è in verde", "il deployment in test ha funzionato".
- Lo scheletro ha una forma che l'architettura non dice, e nessuno l'ha nominata. Una deviazione
  che non è stata scritta lascia un registro che ha smesso di essere vero, e quel registro è
  ciò che leggono i gradini che vengono dopo.
- La deviazione è comparsa nel rapporto finale, già costruita. L'approvazione va prima: dopo
  non è un'approvazione, è un avviso.
