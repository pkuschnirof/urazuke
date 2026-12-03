# Passo 1 — Il patto di convivenza (contratto del gradino)

**Fase:** avvio.
**Quando:** una sola volta, immediatamente dopo l'idoneità; si rivede quando un colpo lo
esige.
**Forma:** un solo invio, con un giro di aggiustamento tuo.
**Dimensione:** obbligatorio in ogni progetto. È il gradino più economico di tutti e quello che
evita più frustrazione.

## A cosa serve

Metti per iscritto, prima della prima riga di codice, come lavorerete tu e l'agente. Sembra una
formalità e non lo è: è ciò che evita che l'agente "aiuti" espandendo il perimetro, lasci debito
per dopo, o riporti come fatto ciò che crede di aver fatto. Nel mio strumento questo file si chiama
`SQ.md` (standard di qualità); il nome non conta, il contenuto sì.

Pensala così: l'agente è un collaboratore nuovo che arriva ogni mattina senza memoria di ieri. Il
patto è ciò che gli dici il primo giorno, e ciò che rileggerà ogni giorno. Se non lo scrivi,
dovrai dirglielo ogni volta, e lo dirai diverso ogni volta. Io l'ho scritto per la prima volta
quando erano due settimane che ripetevo la stessa cosa in ogni sessione
[Ref. 1](../REFERENCIAS.md#ref-1), e niente di quello che ci ho messo era nuovo nell'ingegneria dei
sistemi; la novità era doverlo scrivere per qualcuno senza memoria.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- Nessuno del progetto: è il primo file.
- Tuo: le tue preferenze di lavoro (lingua, come vuoi che ti si facciano le domande, cosa consideri
  una perdita del tuo tempo, che livello di autonomia dai all'agente).

## 2. Prompt

**Iniziale:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- Niente del progetto: è il primo file che si scrive. Se hai già fatto il gradino 0,
  `docs/ELIGIBILITY.md` esiste ed è giusto che l'agente lo veda, ma non serve.
- Le tue preferenze di lavoro, pensate prima di cominciare e annotate in una lista corta che hai a
  portata di mano (su un foglio, o in `docs/MY_PREFERENCES.md` se vuoi che resti nel repository):
  in che lingua vuoi la conversazione; quanto vuoi che ti chieda (poco e con raccomandazione, o
  molto); cosa consideri una perdita del tuo tempo; che livello di autonomia gli dai (può fare
  commit da solo?, può distribuire in test da solo?, in produzione mai?); cosa non tolleri.
  L'agente te lo chiederà; la lista serve perché tu risponda in una riga e non improvvisi.
- La cartella del progetto creata e l'agente aperto lì.
- Stato minimo accettabile: sai rispondere a ciascuna di quelle cinque domande. Il patto che ne
  uscirà sarà buono quanto le tue risposte.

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

> [it]
> Prima di scrivere codice, fisseremo il patto di convivenza tra te e me. Scrivi
> `docs/WORKING_AGREEMENT.md` con almeno queste regole, ciascuna con una riga che spieghi cosa
> evita: (1) Il mio tempo è sacro: non chiedermi ciò che puoi risolvere da solo, e quando chiedi,
> chiedi in prosa, con la tua raccomandazione. (2) Zero debito tecnico: ciò che si rompe si
> corregge alla radice, con il suo test di regressione, nella stessa sessione. (3) Perimetro
> esatto: né più né meno di ciò che è stato chiesto; se vedi qualcos'altro, annotalo come voce in
> sospeso, non farlo. (4) La documentazione si aggiorna nello stesso commit della modifica. (5)
> Non riportare mai come fatto qualcosa che non hai verificato, e separa ciò che hai verificato
> da ciò che credi in tre caselle e non in due: verificato da una macchina; verificato senza
> guardia, cioè una misurazione umana che chiunque può ripetere e che nessun cancello
> custodisce; e creduto. Quello che cade nella casella di mezzo nomina il cancello che lo
> renderebbe verde e dice chi l'ha misurato e quando; senza queste due cose è una credenza con
> un nome migliore. (6) Parla la mia lingua. (7) Ogni cifra che mi consegni e da cui
> dipende una decisione viene con la sua ricevuta: cosa ha contato, quanti si aspettava di
> contare, da che cosa è dipesa e cosa informa quando non hai potuto guardare; se si legge uguale
> quando non hai potuto guardare, non è una cifra. (8) Un comando che presenti come di sola
> lettura corre senza permesso di scrivere, e una verifica che esercita un'operazione distruttiva
> corre dove la sua istruzione non può atterrare: che non è cambiato niente si misura, non si
> promette. (9) Dopo aver scritto un file, rileggilo dal disco e riporta ciò che hai letto e non
> ciò che hai scritto: che esista, che abbia la dimensione che ti aspettavi, che inizi e finisca
> dove deve, e che non abbia byte che nessuno ha messo. È il meccanismo della regola (5) e non una
> regola accanto: lo strato che scrive non è il disco, e la sua risposta non è una lettura. (10) Il
> nome di un file che il metodo o una porta ti chiedono è protocollo e non si traduce: viaggia nella
> lingua che il dato dichiara, e quello che si traduce è ciò che sta dentro. Se ti chiedo la
> documentazione nella mia lingua, è sul contenuto: un file rinominato nella mia lingua lascia il
> gradino in rosso con il lavoro fatto e senza che nessuno possa vedere perché.
> Aggiungi le regole che ritieni che questo progetto richieda, marcate come proposte, e porta
> ognuna con il guasto misurato che l'ha resa necessaria: una regola senza il suo guasto non
> entra. Non c'è un budget di regole —quello che ha bisogno di un motivo scritto è una regola
> senza niente dietro, non la nona— e il totale in vigore lo conta un cancello e mai una riga
> scritta a mano. Se
> hai bisogno di sapere qualcosa su come lavoro per scrivere questo, chiedimelo.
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

Cosa gli sto chiedendo: le dieci regole minime, ciascuna con il fallimento che evita (è questo che
le rende regole e non consigli); che proponga regole proprie del progetto ma le marchi come
proposte, perché tu le accetti o le rifiuti; e che chieda ciò che ha bisogno di sapere su di te. Un
patto redatto senza una sola domanda è sospetto: l'agente non conosce la persona con cui lavorerà.

**Di chiusura:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- La bozza di `docs/WORKING_AGREEMENT.md` che l'agente ha scritto, letta per intero da te. Per
  ogni regola che lui ha proposto, il tuo verdetto: la accetti o la rifiuti, e se la rifiuti, una
  ragione di una riga. Va negli spazi [X, Y] e [Z] del prompt, e li riempi tu.
- Le risposte a ciò che ti ha chiesto su come lavori, già date nella chat.
- Stato minimo accettabile: non resta nessuna regola proposta senza verdetto. Una regola che non
  hai né accettato né rifiutato resta nel patto come se l'avessi accettata.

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

> [it]
> Accetto le regole da 1 a 10 e le tue proposte [X, Y]; rifiuto [Z] perché [ragione]. Ogni
> proposta che resta viene con il guasto misurato che l'ha resa necessaria, nella sua riga: una
> regola senza il suo guasto non resta, qualunque sia il conto, e il totale in vigore lo conta
> un cancello e non una riga scritta a mano. Chiudi il
> patto con la data di oggi e un numero di versione. Poi aggiungi al file di progetto l'istruzione
> di leggere questo patto all'inizio di ogni sessione.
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

Cosa gli sto chiedendo: che chiuda il patto con data e versione, e che lo agganci al file di
progetto perché venga letto in ogni sessione. Senza quell'aggancio il patto esiste ma non agisce.

## 3. Risultato atteso

Un file `docs/WORKING_AGREEMENT.md` (o `SQ.md`, o `CONTRATO.md`) con:

- Data e versione.
- Ogni regola numerata, in una o due frasi, con il fallimento che evita.
- Le regole proprie del progetto, marcate come tali.
- Una riga in fondo che dica che l'agente propone modifiche ma non modifica il patto da solo.

E una riga nel file di progetto (`PROJECT.md` o `CLAUDE.md`) che ordini di leggerlo all'inizio di
ogni sessione.

## 4. Verifica di completezza

- Ci sono le dieci regole minime, ciascuna con il fallimento che evita? Le regole (7) e (8) sono la
  versione di condotta delle due regole della ricevuta dell'Allegato H (CQ-19 e CQ-20) e non una
  copia del loro enunciato: l'allegato esige la ricevuta dagli strumenti del sistema, e il patto la
  esige dalle cifre che l'agente ti consegna nella conversazione e da cui dipende una decisione. E
  la (9) non è una regola in più: è il **meccanismo** della (5), perché tra «l'ho scritto» e «è
  scritto» c'è un disco che nessuno ha letto. E la (10) è la sola che non parla di condotta ma di
  **indirizzi**: il nome del file è l'indirizzo con cui un'altra parte lo cerca, quindi chiedere la
  documentazione nella tua lingua è chiedere il contenuto e mai il nome.
- La (5) ha le sue tre caselle, e quello che sta in quella di mezzo nomina il cancello che lo
  renderebbe verde e dice chi l'ha misurato e quando? Senza queste due cose, «verificato senza
  guardia» è una credenza con un nome migliore e la casella diventa una porta di fuga. Se una
  affermazione concreta sta nella casella giusta lo giudichi tu: questo non lo può vedere
  nessuna verifica.
- Il conto delle regole in vigore lo dice un cancello, o una riga scritta a mano? Chiedi il
  contatore e non il numero: l'unico patto reale che il metodo ha misurato diceva una cifra e ne
  aveva un'altra, finché un cancello non le ha contate.
- C'è qualche regola scritta come aspirazione ("cercare di…", "per quanto possibile…")? Se c'è,
  non serve: le regole si rispettano o no.
- Il file di progetto ordina di leggerlo in ogni sessione?
- L'agente ti ha fatto almeno una domanda su come lavori? Se ha redatto tutto senza chiedere
  niente, è sospetto: non ti conosce.

## 5. Segnali d'allarme

- Il patto ha una regola senza il guasto misurato che l'ha resa necessaria. **Quello** è il
  segnale, e non la quantità: ciò che rende irrispettabile un patto non è quante regole ha ma
  averne una che nessuno può giustificare. Una cifra messa come tetto metterebbe in infrazione
  il progetto che ha applicato il metodo con più cura, per aver fatto quello che il metodo gli
  ha chiesto, e il cammino di un sistema ereditato nascerebbe rosso il primo giorno. Il totale
  lo conta un cancello.
- Una regola dice "l'agente può modificare questo patto quando lo ritiene necessario". No.
- Due settimane dopo, l'agente fa qualcosa che il patto vieta e nessuno se ne accorge. Il patto
  non viene letto: controlla l'aggancio nel file di progetto.
