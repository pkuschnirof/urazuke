# Passo 20 — Documentazione viva e manuali che una persona può seguire senza IA (contratto del gradino)

**Fase:** uscita in produzione.
**Quando:** il manuale utente cresce con ogni blocco funzionale, alla chiusura, con le schermate
nuove; alimentato dalle voci in sospeso chiuse, che sono la documentazione di ciò che è stato
fatto. I tre manuali completi si generano nella fase di uscita in produzione, dopo il 15, e la
prova con una persona che non programma si fa prima del primo deployment. La routine dello stesso
commit vale per tutto l'esercizio.
**Forma:** routine; più un invio lungo quando si generano i manuali.
**Dimensione:** proporzionale. Un sistema piccolo ha bisogno, come minimo, del manuale di
infrastruttura e ripristino; quello utente può essere una pagina. Ciò che non cambia: se la
persona che l'ha costruito sparisce, un'altra deve poter andare avanti.

## A cosa serve

Fai in modo che il sistema si possa usare, mantenere e ripristinare senza l'agente e senza di te.
Se il giorno in cui non c'è l'agente non si può distribuire, non è finito. Nel metodo classico la
documentazione era cara e invecchiava; qui rigenerarla è gratis, quindi la regola diventa "nello
stesso commit" e "riproducibile a mano". I manuali che ho scritto per la Mutua con quel criterio
sono il modello [Ref. 24](../REFERENCIAS.md#ref-24); e il file di progetto che è diventato uno
storico di migliaia di righe è il controesempio [Ref. 41](../REFERENCIAS.md#ref-41).

Un criterio di qualità per il manuale di ripristino, che serve a giudicarlo senza essere tecnici:
**deve poterlo seguire una persona di fiducia che non programma, alle tre del mattino, con il
sistema giù e l'agente senza connessione**. Se in qualche passo dice "consultare lo sviluppatore"
o "a seconda del caso", quel passo è incompleto.

E quella prova **lascia tre cose scritte**, perché se non lascia niente, la paratia è soddisfatta
senza misurare niente — che è il modo più economico di avere una paratia decorativa. Le tre sono: il
**tempo misurato** da punta a punta (quando la persona ha cominciato, quando il sistema è tornato a
funzionare), il **punto esatto dove si è bloccata** (il passo del manuale, con le sue parole, non con
le tue), e **ogni parola che non ha capito**. Le tre vanno con data e con il nome di chi ha fatto la
prova. E ogni parola che non ha capito **apre una voce in sospeso**: o si spiega nel manuale, o si
cambia il nome alla cosa in tutto il sistema. Quella lista di parole è, inoltre, il miglior ingresso
del glossario dell'utente del gradino 2, e la retrospettiva del gradino 23 la usa come proposta di
cambiamento.

Senza questi manuali, detto in una parola che non ha bisogno di spiegazione: **il proprietario non è
proprietario, è inquilino**. Ha il sistema, lo paga, e non può entrare senza chiedere il permesso a
chi lo ha costruito.

E una fonte da non sprecare: le voci in sospeso chiuse. Ognuna porta la sua specifica, la sua
decisione, la sua prova e la sua data. Il manuale utente non si scrive da zero alla fine: si
compone, blocco per blocco, a partire dalle voci in sospeso che si sono chiuse, e il diario delle
modifiche esce direttamente da loro.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- Chi sono i lettori di ogni manuale: l'utente finale, chi mantiene, chi opera l'infrastruttura.
  Lo sa il business; l'agente chiede se non è chiaro.
- Il sistema in esecuzione nell'ambiente di test, per fare schermate reali.
- Le voci in sospeso chiuse del blocco, con la loro documentazione di chiusura (gradino 5).
- `docs/DEPLOYMENT.md` (gradino 15) e `docs/LOCKS.md` (gradino 14), che sono input.

## 2. Prompt

**Routine (va nel patto di convivenza):**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/WORKING_AGREEMENT.md`, dove va la routine.
- La decisione di quali manuali avrà il sistema e per chi è ciascuno (l'utente finale, chi
  mantiene, chi opera l'infrastruttura), scritta in `PROJECT.md` o detta nella chat, perché "il
  manuale corrispondente" abbia senso.
- Stato minimo accettabile: c'è una lista di manuali, ciascuno con il suo lettore.

> Every change that modifies what the user sees, what the operator does, or how the system is
> deployed, updates the corresponding manual in the same commit. At the close of every
> functional block, add to the user manual the screens and flows of the pending items closed
> in that block, with real screenshots from the test environment, and add their entries to the
> changelog. If you do not know which manual, ask.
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
> Ogni modifica che cambia ciò che l'utente vede, ciò che l'operatore fa, o come si distribuisce
> il sistema, aggiorna il manuale corrispondente nello stesso commit. Alla chiusura di ogni blocco
> funzionale, aggiungi al manuale utente le schermate e i flussi delle voci in sospeso chiuse in
> quel blocco, con schermate reali dell'ambiente di test, e aggiungi le loro voci al diario delle
> modifiche. Se non sai a quale manuale va, chiedi.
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

Cosa gli sto chiedendo: la regola dello stesso commit, che è l'unica che mantiene un manuale
aggiornato; la chiusura del blocco come momento in cui le voci in sospeso chiuse diventano manuale
e diario delle modifiche; e la domanda quando non è chiaro a quale manuale va.

**Per generare i manuali:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- Il sistema in esecuzione nell'ambiente di test con dati realistici, non vuoto: gli screenshot
  escono da lì.
- Le voci in sospeso chiuse con la loro documentazione di chiusura (gradino 5), che sono la fonte
  del manuale utente e del diario delle modifiche.
- `docs/DEPLOYMENT.md` (gradino 15) e `docs/LOCKS.md` (gradino 14), che sono l'input del manuale
  di infrastruttura e ripristino.
- Ciò che solo il business sa, preparato per quando l'agente lo chiederà: chi è responsabile di
  cosa, a che numero si telefona quando va giù, chi fa la copia di backup, in che lingua legge
  l'utente.
- Stato minimo accettabile: ci sono dati nell'ambiente di test, e sai chi chiamare alle tre del
  mattino.

> Generate three manuals from the system as it is today in the test environment: the user
> manual (screen by screen, with real screenshots, in the user's language, no jargon); the
> maintenance manual (how it is built, where everything is, how to run the test suite, how to
> add a module); and the infrastructure and recovery manual (how to deploy, how to roll back,
> how to restore a backup, what to do if it goes down; written for a person who has to do it by
> hand, without AI, at three in the morning). If for any section you need something only the
> business knows (who is responsible for what, which phone number to call), ask me; do not leave
> a gap and do not invent. Each manual carries a date and the system version.
>
> Then run a real restore drill and write it to `docs/RESTORE_DRILL.md`. First ask me the
> `acceptable_data_loss_window` -- how much data loss I accept; I decide it, you do not assume
> it -- and contrast the `backup_cadence` against it. Then, on a copy of the system and never
> on production, record `destroyed_and_restored`: DESTROY the database, restore it from the
> backup, and write the `rows_before` and `rows_after` counted per table and the `schema_after`
> migration the schema was left at. Restoring onto an empty database proves less, which is why
> the drill destroys first. A manual that names the procedure is not a restore that happened,
> and if there is no backup to restore from, tell me so as a red instead of closing the step.
>
> Reply in my language.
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
> Genera tre manuali a partire dal sistema così com'è oggi nell'ambiente di test: il manuale
> utente (schermata per schermata, con schermate reali, nella lingua dell'utente, senza gergo); il
> manuale di manutenzione (come è costruito, dove sta ogni cosa, come eseguire la batteria, come
> aggiungere un modulo); e il manuale di infrastruttura e ripristino (come distribuire, come
> tornare indietro, come ripristinare un backup, cosa fare se va giù; scritto per una persona che
> deve farlo a mano, senza IA, alle tre del mattino). Se per qualche sezione ti serve qualcosa che
> solo il business sa (chi è responsabile di cosa, a quale telefono chiamare), chiedimelo; non
> lasciare un buco e non inventare. Ogni manuale porta una data e la versione del sistema.
>
> Poi fai una prova di ripristino vera e scrivila in `docs/RESTORE_DRILL.md`. Prima chiedimi
> l'`acceptable_data_loss_window`: quanta perdita di dati accetto; lo decido io, non supporlo. E
> contrasta la `backup_cadence` contro quello. Poi, su una copia del sistema e mai sulla produzione,
> registra `destroyed_and_restored`: DISTRUGGI la base, ripristinala dalla copia di sicurezza e
> scrivi i `rows_before` e i `rows_after` contati per tabella e la migrazione `schema_after` in cui
> è rimasto lo schema. Ripristinare su una base vuota prova meno, e per questo la prova distrugge
> prima. Un manuale che nomina la procedura non è un ripristino che è avvenuto, e se non c'è copia
> da cui ripristinare, dimmelo come un rosso invece di chiudere il gradino.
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

Cosa gli sto chiedendo: i tre manuali con i loro lettori; schermate **reali** dell'ambiente di
test (non disegni né descrizioni); il criterio delle tre del mattino per quello di ripristino; la
clausola di completezza nella sua forma per documentare: ciò che solo il business sa si chiede, e
**non si lascia un buco né si inventa**; e data e versione, perché si sappia a quale sistema
corrisponde ogni manuale.

## 3. Risultato atteso

- `docs/USER_MANUAL.md` (o HTML), con schermate reali e incorporate, cresciuto blocco per blocco.
- `docs/MAINTENANCE_MANUAL.md`.
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md`: passo per passo, per una persona.
- `docs/CHANGELOG.md`, alimentato dalle voci in sospeso chiuse.
- Ciascuno con la data e la versione del sistema che documenta.
- Nei commit che cambiano schermate, esercizio o deployment: il manuale aggiornato.
- **Il registro della prova del manuale di ripristino**, con quattro cose: la data e il nome di chi
  l'ha fatta; il tempo misurato da punta a punta; il passo esatto dove si è bloccata, con le sue
  parole; e la lista di parole che non ha capito. Più una voce in sospeso aperta per ciascuna di
  quelle parole. Dove si scrive è una tua scelta — alla fine del manuale di ripristino stesso basta
  —; quello che non è opzionale è che esista.
- `docs/RESTORE_DRILL.md`: la ricevuta di una prova di ripristino vera, con
  l'`acceptable_data_loss_window` che hai dichiarato, la `backup_cadence` contrastata contro di
  essa, e una corsa che ha **distrutto e ripristinato** con i `rows_before` e `rows_after` contati e
  lo `schema_after`. Che non ci sia copia di sicurezza, scritto con onestà, non chiude questo
  gradino (CQ-22.3).

## 4. Verifica di completezza

- Apri il manuale utente su una schermata a caso: la schermata coincide con ciò che c'è oggi
  nell'ambiente di test?
- Il manuale di ripristino lo potresti seguire tu, o qualcuno di fiducia che non programma? Leggi
  la sezione "è andato giù": dice cosa fare, in ordine, con i comandi?
- Scegli un commit recente che ha cambiato una schermata: ha toccato il manuale?
- Il diario delle modifiche ha una voce per ogni voce in sospeso chiusa dell'ultimo blocco?
- C'è un buco tipo "[completare]" o "consultare il responsabile"? Lì l'agente doveva chiedere.
- Ogni manuale dice per quale versione del sistema vale?
- La prova del manuale di ripristino ha lasciato il suo registro: quanto ha impiegato, dove si è
  bloccata la persona e quali parole non ha capito, con data e nome? E di quelle parole, ognuna ha
  aperto una voce in sospeso? Se il registro dice "la prova è stata fatta" e niente più, la prova non
  si può ripetere né confrontare: la paratia è soddisfatta sulla carta.

## 5. Segnali d'allarme

- Il manuale utente ha schermate di una versione che non esiste più. È stato generato una volta e
  non mantenuto: la regola dello stesso commit non è nel patto o non si sta applicando.
- Il manuale di ripristino comincia con "apri una sessione con l'agente". Se l'agente è un
  prerequisito, non è un manuale per una persona.
- Nessuno fuori dal costruttore ha mai letto il manuale di ripristino. Chiedi a qualcuno di
  seguirlo nell'ambiente di test; ciò che lo blocca è ciò che va corretto.
- La prova è stata fatta e non è stata registrata, o è stata registrata come "è andata bene". Allora
  nessuno può dire quanto ha impiegato né dove è stata vicina a non riuscire, e la prossima volta si
  comincia da zero.
- Il registro non ha neanche una parola nella lista di quelle che non si sono capite. Succede di
  tanto in tanto ed è vero; succede sempre e significa che nessuno ha chiesto.
