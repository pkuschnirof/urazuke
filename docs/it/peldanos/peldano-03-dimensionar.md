# Passo 3 — Dimensionare prima di progettare l'architettura (contratto del gradino)

**Fase:** avvio.
**Quando:** una volta, dopo la definizione e prima di montare lo scheletro; si rifà se il
business cambia di scala.
**Forma:** conversazione: l'agente calcola e presenta opzioni; tu scegli.
**Dimensione:** obbligatorio sempre, ma proporzionale: in un progetto piccolo il dimensionamento
può essere mezza pagina e una sola decisione ("sta in SQLite per anni"). Ciò che non può è non
farsi, perché la domanda "quanto crescerà?" costa cinque minuti e la risposta sbagliata costa
settimane.

## A cosa serve

Prendi le decisioni strutturali —quale motore di database, se l'interfaccia è sincrona o asincrona,
quanta concorrenza— con i numeri e non a gusto. È il gradino che costa più caro saltare, e lo dico
con cognizione di causa: in uno dei miei sistemi sono partito con file JSON e quando ho misurato è
risultato che avrebbe generato 3,4 milioni di righe all'anno; cambiare l'interfaccia dopo è
costato un'intera tappa di reingegnerizzazione [Ref. 15](../REFERENCIAS.md#ref-15).

C'è un punto chiave che vale la pena tenere presente: **ci sono dati che solo il business ha**
(quante entità, quanti eventi per entità, quanti operatori nel picco, quanto bisogna conservare) e
il modello non li può inferire. Ciò che può inferire è il derivato. Per questo il prompt gli esige
di valutare se i dati primari sono completi e di chiedere quelli che mancano, invece di stimarli
con la faccia sicura. Chi sa cosa gli manca per calcolare è il modello, non un modulo da compilare.

E una seconda idea che voglio che tu porti via: le **decisioni asimmetriche**. Ci sono decisioni
che costano pochissimo se le prendi e risultano inutili, e moltissimo se non le prendi e risultano
necessarie. L'interfaccia di persistenza asincrona dalla riga uno è l'esempio canonico: se il
motore finisce per essere sincrono, è avanzato un `await`; se finisce per essere asincrono e non
l'hai previsto, bisogna riscrivere tutto. Quelle decisioni prendile sempre quando sono economiche,
anche se oggi non servono.

E c'è una seconda metà che il nome del gradino annuncia dal primo giorno: **la progettazione**.
Dimensionare non è un fine; è quello che ti lascia scegliere la forma grossa del sistema —un
programma o parecchi che si parlano, una base o parecchie, con o senza un ammortizzatore tra le
parti— con i numeri in vista. Per questo il gradino ha un terzo prompt, incatenato al registro che
il secondo ha appena scritto: gli stessi numeri, usati per la decisione più cara da cambiare dopo.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- **Rilevazione dei dati di volumetria** del business, nominata così in forma generica: entità
  principali e loro crescita, eventi per entità, operatori simultanei e orario del picco, tempo di
  conservazione dei dati, carichi eccezionali (campagne, chiusure), crescita attesa. La rilevazione
  è per natura incompleta; l'agente valuta e chiede.
- Se c'è un sistema precedente: accesso in lettura al suo database per ricavare numeri reali
  invece di stime.
- `PROJECT.md` e l'albero semantico (gradino 2): le entità dell'albero sono quelle da
  dimensionare.

- **Le grandezze che forzano la forma del sistema**, nominate in forma generica: utenti, dati
  rilevanti, clienti e dati immagazzinati, transazioni al giorno per cliente e per utente,
  interfacce con altri sistemi e scambi per interfaccia, funzionalità che usano l'intelligenza
  artificiale e chiamate al giorno, e tutto quello che è proprio e particolare del sistema che
  nessuna di quelle righe nomina. Sono dati del business: l'agente li chiede, non li stima.

## 2. Prompt

**Iniziale:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/VOLUME_SURVEY.md`: la rilevazione di volumetria, scritta con il proprietario del dominio
  (o con te stesso, se il progetto è tuo). Per ogni entità principale dell'albero semantico:
  quante ce ne sono oggi, quante se ne aggiungono al mese, quanti eventi genera ciascuna (un
  appuntamento genera tre messaggi; un'autorizzazione genera tante consultazioni); quante persone
  operano nel picco e a che ora è il picco; quanto tempo si conservano i dati; quali carichi
  eccezionali ci sono (campagne, chiusure di mese, il lunedì dopo un festivo); quale crescita si
  aspettano e se il sistema si potrebbe vendere ad altri. E la cosa più importante: per ogni
  numero, da dove viene ("l'ha detto la responsabile", "contato nel quaderno di settembre",
  "supposto"). Le supposizioni si marcano come supposizioni; non si travestono da dato.
- `PROJECT.md` e `docs/SEMANTIC_TREE.md` (gradino 2), chiusi: le entità da dimensionare sono
  quelle dell'albero.
- Se c'è un sistema precedente con database: un accesso in sola lettura perché l'agente ricavi
  numeri reali invece di stime, con la stringa di connessione conservata fuori dal repository e il
  nome della variabile annotato nella rilevazione.
- Stato minimo accettabile: ogni entità dell'albero ha almeno un numero con la sua fonte, anche se
  diversi dicono "supposto". L'agente ti chiederà le supposizioni; quella richiesta è il gradino
  che funziona.

> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
> Prima di proporre qualunque architettura dimensioneremo il sistema. Leggi `PROJECT.md` e la
> rilevazione di volumetria in `docs/VOLUME_SURVEY.md`. Distingui i dati primari (fatti che solo
> il business conosce) dai derivati (ciò che si può calcolare a partire dai primari). Valuta se i
> dati primari sono abbastanza completi per calcolare ciò che segue; se manca qualche dato
> primario, o è marcato come supposizione, chiedimi tutti quelli che mancano prima di proseguire.
> Non stimare mai un dato primario. Se si può interrogare un sistema precedente, usa i suoi numeri
> reali e di' da dove viene ciascuno. Con i primari completi, calcola, mostrando il conto: righe
> all'anno delle tre tabelle più grandi, concorrenza nel picco, dimensione dei dati a cinque anni,
> e cosa si rompe per primo se tutto si moltiplica per dieci. Poi presenta tre opzioni di
> persistenza e concorrenza, ciascuna con il costo di migrare alle altre più avanti. Non scegliere:
> scelgo io. Non scrivere codice.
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

Cosa gli sto chiedendo, clausola per clausola: distinguere primari da derivati (è la distinzione
che evita l'invenzione); **chiedere i primari che mancano e non stimarli mai**; usare numeri reali
del sistema precedente quando esiste, con la loro fonte; calcolare il derivato con il conto in
vista, perché tu possa rifarlo; lo scenario "per dieci", che è ciò che rivela cosa si rompe per
primo; tre opzioni con il costo di migrare tra di esse, perché la decisione non è solo "quale" ma
"quanto costa sbagliare"; e che non scelga né scriva codice, perché questo gradino è di decisione,
non di costruzione.

**Di chiusura:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- Le tre opzioni che l'agente ha presentato, lette, e almeno un conto rifatto a mano da te (righe
  all'anno della tabella più grande, per esempio): ti deve dare lo stesso risultato.
- I dati primari che ti ha chiesto, procurati davvero (nel quaderno, chiedendolo al proprietario)
  e dati nella chat; nessuno stimato da te per cavartela.
- La tua scelta, con la lettera dell'opzione e una ragione di una riga, decisa da te e, se c'è un
  proprietario, con lui.
- Stato minimo accettabile: il conto rifatto coincide, le supposizioni si sono convertite in dati
  con fonte, e l'opzione è scelta. Se il conto non coincide, non chiudere: chiedi.

> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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
> Scelgo l'opzione [B]. Registra in `docs/SIZING.md`: i dati primari con la loro fonte, i derivati
> con il loro conto, le tre opzioni, quella scelta e perché, e le decisioni che prendiamo "per
> sicurezza" anche se oggi non servono (per esempio: l'interfaccia di persistenza è asincrona dalla
> riga uno, anche se il primo motore è sincrono). Includi le domande che hai fatto e le mie
> risposte.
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

Cosa gli sto chiedendo: il registro completo, con fonti e conti; quella scelta e la ragione; e le
decisioni asimmetriche scritte, perché se restano implicite non si rispettano.

**Di architettura:**

**Prima di inviare il prompt**, devi avere questo, e le grandezze le scrivi tu, non l'agente:

- `docs/SIZING.md` chiuso dal prompt precedente: i dati primari con la loro fonte, i derivati con il
  loro conto, l'opzione scelta e le decisioni asimmetriche. La forma del sistema si sceglie contro
  quei numeri; se non ci sono, non c'è niente contro cui scegliere.
- Le grandezze del sistema, aggiunte al rilevamento (`docs/VOLUME_SURVEY.md`) con la fonte di
  ognuna: quanti utenti; quanti dati rilevanti; quanti clienti e quanti dati immagazzinati; quante
  transazioni al giorno, per cliente e per utente; quante interfacce con altri sistemi e quanti
  scambi per interfaccia e al giorno; quante funzionalità useranno l'intelligenza artificiale e
  quante chiamate al giorno; e tutto quello che è proprio e particolare del tuo sistema che nessuna
  di quelle righe nomina. Quell'ultima riga non è riempitivo: è quella che evita che la forma del
  sistema venga scelta contro una lista di qualcun altro.
- La grandezza che non sai, scrivila "non lo so" e non con un numero. L'agente te la chiederà, e
  quella richiesta è il gradino che funziona: un numero inventato qui si paga nella forma del
  sistema, che è la decisione più cara da cambiare dopo.
- Stato minimo accettabile: il dimensionamento chiuso, ogni grandezza con un valore e la sua fonte o
  con un "non lo so" scritto, e tu con tempo per scegliere, perché questa scelta non si delega.

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
> Adesso scegliamo la forma del sistema, contro i numeri che abbiamo appena misurato e non per
> gusto. Leggi `docs/SIZING.md`, `PROJECT.md` e il rilevamento di volumetria in
> `docs/VOLUME_SURVEY.md`. Le grandezze che forzano la forma sono queste, e sono fatti del mio
> business, mai da stimare da parte tua: quanti utenti; quanti dati rilevanti; quanti clienti e
> quanti dati immagazzinati; quante transazioni al giorno, per cliente e per utente; quante
> interfacce con altri sistemi e quanti scambi per interfaccia e al giorno; quante funzionalità
> useranno l'intelligenza artificiale e quante chiamate al giorno; e tutto quello che è proprio
> e particolare di questo sistema che nessuna di quelle righe nomina. Valuta se quelle grandezze
> sono complete; se ne manca una, o è scritta come qualcosa che non so, chiedimi tutte quelle
> che mancano prima di andare avanti, e non stimarne nessuna. Con esse complete, presenta la
> forma del sistema su questi assi, e su ogni asse dammi l'opzione che raccomandi, la grandezza
> che la forza e quanto costerebbe migrare alle altre opzioni più avanti: un programma o
> parecchi che si parlano; una persistenza o una divisa; in quali strati si divide il sistema e
> se ognuno si può dispiegare da solo; con o senza un ammortizzatore tra le parti che assorba i
> picchi; e, quando le grandezze dicono che la domanda è alta, cosa fa il sistema per non
> saturare la propria pila —se non fa niente, dillo con quelle parole invece di lasciarlo
> fuori—. Poi, fuori da quegli assi, scrivi quello che è proprio e particolare di questo sistema
> e che nessun asse copre: quello spazio è parte della risposta e non un'aggiunta. Non
> scegliere: scelgo io. Quando avrò scelto, registralo in `docs/ARCHITECTURE.md`: le grandezze
> con la loro fonte, la forma scelta asse per asse con la grandezza che la forza e il costo di
> migrare, quello che è proprio di questo sistema, cosa fa con domanda alta, e le domande che mi
> hai fatto con le mie risposte. Non scrivere codice.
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

Cosa gli sto chiedendo, clausola per clausola: che la forma del sistema sia scelta **contro i
numeri** e non contro un'abitudine; che le grandezze siano mie e che me le chieda invece di
stimarle, che è la stessa esigenza del primo prompt applicata alla decisione più cara da invertire;
assi fissi, perché ci sono cose che si decidono in ogni sistema e conviene deciderle in vista e non
per omissione; che ogni asse nomini **la grandezza che lo forza**, che è l'unica cosa che distingue
un'architettura scelta da una ereditata dall'abitudine del modello; il costo di migrare, perché la
domanda non è solo "quale" ma "quanto costa sbagliarsi"; lo spazio aperto fuori dagli assi, perché
nessuna lista di assi copre quello che è proprio di un sistema e la UX-29 chiede quello spazio anche
nella progettazione; cosa fa con domanda alta **dichiarato anche quando non fa niente**, perché "non
fa niente" è una risposta e il silenzio no; e che non scelga né scriva codice, perché questo gradino
resta di decisione e non di costruzione.

## 3. Risultato atteso

Un file `docs/SIZING.md` con:

- Data e chi ha deciso.
- Tabella dei dati primari: valore, fonte (riferito dal business / misurato nel sistema
  precedente), data. Nessuno con fonte "supposizione".
- Tabella dei dati derivati: valore, da quali primari viene, il conto.
- Lo scenario "per dieci": cosa si rompe per primo.
- Le tre opzioni numerate, con il costo di migrare tra di esse.
- Quella scelta e la ragione, in una o due frasi.
- Le decisioni asimmetriche, elencate.
- Le domande che l'agente ha fatto e le risposte.

E un file `docs/ARCHITECTURE.md` con:

- Data e chi ha scelto.
- Le grandezze, con il loro valore e la loro fonte. Nessuna con fonte "supposto".
- La forma scelta, asse per asse: l'opzione, la grandezza che la forza e il costo di migrare alle
  altre.
- Quello che è proprio e particolare di questo sistema, fuori dagli assi.
- Cosa fa il sistema con domanda alta per non saturare la propria pila, o la frase che dice che non
  fa niente.
- Le domande che l'agente ha fatto e le risposte.

## 4. Verifica di completezza

- C'è qualche dato primario con fonte "supposizione" o senza fonte? Se c'è, il gradino non è
  salito: l'agente doveva chiederlo.
- Ogni dato derivato mostra da quali primari viene e con quale conto? Puoi rifare un conto a mano
  e ti torna?
- Ci sono tre opzioni e una scelta con ragione scritta?
- Dice cosa succede se la volumetria si moltiplica per dieci?
- Le decisioni asimmetriche sono scritte, o sono rimaste implicite?
- L'agente ha chiesto? Se ha presentato numeri senza aver fatto una sola domanda, diffida.

- Esiste `docs/ARCHITECTURE.md`, datato e con chi ha scelto?
- Ogni asse nomina la grandezza che lo forza? Un asse scelto senza numero accanto è gusto scritto
  con un formato.
- C'è il costo di migrare alle altre opzioni, asse per asse?
- C'è qualcosa scritto fuori dagli assi? Se non c'è niente di proprio, la forma è stata scelta
  contro una lista di qualcun altro e non contro il tuo sistema.
- Dice cosa fa con domanda alta? "Non fa niente" conta; non dire niente, no.

## 5. Segnali d'allarme

- I tre scenari delle opzioni portano alla stessa conclusione. L'agente aveva già scelto e ha
  montato le altre due per adempiere.
- Un numero derivato ha più precisione dei primari da cui viene ("1.234.567 righe" a partire da
  "circa 5.000 famiglie"). La precisione è falsa.
- Lo scenario "per dieci" dice "non succede niente". Succede sempre qualcosa; se non l'ha trovato,
  non l'ha cercato.
- La forma scelta è quella che l'agente propone sempre, e i numeri non appaiono in nessuna riga. Ha
  scelto prima di misurare e poi ha cercato con cosa giustificarlo.
- Le grandezze dell'architettura sono uscite complete e tonde senza che l'agente chiedesse niente. O
  le ha stimate, o le ha copiate dal rilevamento senza guardare se c'erano.
