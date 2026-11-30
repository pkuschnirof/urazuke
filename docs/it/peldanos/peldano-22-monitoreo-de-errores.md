# Passo 22 — Monitoraggio degli errori e rapporto ciclico: nessun errore senza voce in sospeso (contratto del gradino)

**Fase:** esercizio.
**Quando:** si monta nella fase di esercizio, con il primo deployment, insieme al 21, sui
registri del 16; da allora gira da solo, con allerte sul momento e un rapporto
ciclico che si legge con il proprietario. Ogni errore nuovo entra nel ciclo come voce in sospeso
correttiva e si chiude con il test che lo riproduce in rosso. In un legacy, la prima lettura è la
linea base: gli errori che esistevano già il primo giorno diventano voci in sospeso con la loro
marca di velocità, e nessuno resta come "noto" senza una voce in sospeso che dica perché si
tollera e fino a quando.
**Forma:** un solo invio per montare; poi, routine ciclica.
**Dimensione:** obbligatorio in ogni progetto con utenti: la cattura centralizzata e il rapporto
non si negoziano; le allerte sul momento, proporzionali.

## A cosa serve

Un sistema in produzione produce errori che nessun utente segnala: quello di chi ha visto la
schermata bianca ed è tornato a provare, quello del processo notturno che è fallito e nessuno
guarda, quello della chiamata esterna che ha restituito un errore e il codice si è ingoiato. Se
non li catturo, non esistono finché non esistono troppo. Questo gradino è la controparte del 21:
quello sorveglia il rendimento, questo sorveglia gli errori, e tutti e due finiscono nello stesso
posto, il ciclo, come voci in sospeso correttive. Le regole di fondo sono due. **Nessun errore
senza voce in sospeso**: un errore nuovo ne apre una, e si chiude con il test che lo riproduce in
rosso, come chiede la modalità correttiva del percorso evolutivo. E **non esiste l'"errore noto"**
senza una voce in sospeso che dica perché si tollera e fino a quando; "quell'errore c'è sempre
stato" è la frase con cui un sistema marcisce. L'errore di autenticazione riportato come successo
[Ref. 43](../REFERENCIAS.md#ref-43) e i quattro giri fino alla causa radice
[Ref. 22](../REFERENCIAS.md#ref-22) sono i due antecedenti: il primo, del fatto che gli errori si
nascondono se non li si cattura a macchina; il secondo, del fatto che un errore senza
riproduzione si sistema più volte.

**Se sei alle prime armi.** Un *errore* è qualunque cosa che il sistema ha provato a fare e non ha
potuto: una schermata che non si è caricata, un processo notturno che si è interrotto, una
chiamata a un altro servizio che è fallita. Un'*eccezione non gestita* è un errore che il codice
non aveva previsto e che interrompe ciò che stava facendo. *Catturare* un errore è salvarlo con
tutti i suoi dati (quando, in quale versione, con quale identificatore, lo *stack*, che è la
lista dei passi del programma fino al guasto) in un solo posto centrale, invece di lasciarlo
perdere nella schermata di un utente. *Raggruppare* è mettere insieme le mille volte in cui è
successo lo stesso errore in un'unica voce con un contatore. E il *tasso di errore per flusso* è,
su cento volte che qualcuno ha caricato un appuntamento, quante sono fallite.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni prompt,
con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- L'osservabilità (16): gli errori arrivano con identificatore di correlazione, versione e attore.
- La tabella dei lucchetti (14): gli errori nelle azioni con conseguenza sono allerta immediata.
- La produzione distribuita (15), con il browser dell'utente incluso nella cattura.
- Il canale delle allerte e il ciclo del rapporto, condivisi con il 21.

## 2. Prompt

**Iniziale (montare e dimostrare):**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/OBSERVABILITY.md` (16) chiuso: gli errori devono uscire con identificatore, versione,
  ambiente e attore.
- `docs/LOCKS.md` (14): la lista delle azioni con conseguenza, i cui errori sono allerta sul
  momento.
- Il canale e il ciclo del rapporto, gli stessi del gradino 21, decisi con il proprietario; e il
  numero di occorrenze all'ora di un errore noto a partire dal quale vuoi un'allerta, per il buco
  del prompt.
- Dove si conservano gli errori e per quanto tempo (lo stesso posto dei registri, o un servizio
  di cattura degli errori), deciso da te, con la regola che non contengono dati personali.
- Stato minimo accettabile: gli errori escono già con identificatore (16) e c'è un canale con una
  persona che lo legge.

> We are going to make sure that no error in production goes unseen. Using the records of step 16,
> set up: (1) centralized capture of every error and unhandled exception in the backend, in the jobs
> and in the user's browser, with the correlation id, the version, the environment, the actor (never
> personal data) and the stack; (2) grouping of errors by cause, so that one defect is one entry,
> with its count, first and last occurrence, versions affected and the flows it touches; (3) alerts
> to [channel] for every new error type, for a known error that crosses [N] occurrences per hour,
> and for any error inside a consequential action of `docs/LOCKS.md`; (4) a cyclic report, [weekly],
> generated automatically, with: new errors, recurring errors and their trend, the errors fixed in
> the period with their pending item, the error rate per flow against the previous period, and what
> you propose for each open one; (5) the rule that every new error type opens a corrective pending
> item, closed with the test that reproduces it in red, and that there is no "known error" without a
> pending item that says why it is tolerated and until when. Show me one error provoked on purpose
> in the test environment, in the browser, followed by its id to the backend record, the alert and
> the report. Tag every captured error with its source, and keep the errors of the tools that watch
> the system (the panel, the resident agent, the monitoring itself) apart from the errors of the
> system: the report lists them in a separate section, and only the system's errors open pending
> items. Document it in `docs/MONITORING.md`.
>
> And prove `error_reconstructed` in that same document: take ONE real error, follow it from
> where it was thrown to its line in the register, and show me the same trace on both sides.
> Counting errors is not seeing them: a counter of 5xx counts while the collector discards the
> line for not having the expected shape, and then the figure is a count over something nobody
> could look at.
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
> Ci assicureremo che nessun errore in produzione passi inosservato. Usando i record del gradino
> 16, predisponi: (1) la cattura centralizzata di ogni errore ed eccezione non gestita nel
> backend, nei processi e nel browser dell'utente, con l'identificatore di correlazione, la
> versione, l'ambiente, l'attore (mai dati personali) e lo stack; (2) il raggruppamento degli
> errori per causa, in modo che un difetto sia una voce, con il suo conteggio, la prima e
> l'ultima occorrenza, le versioni interessate e i flussi che tocca; (3) allerte a [canale] per
> ogni tipo di errore nuovo, per un errore noto che supera [N] occorrenze all'ora, e per qualunque
> errore dentro un'azione con conseguenza di `docs/LOCKS.md`; (4) un rapporto ciclico,
> [settimanale], generato automaticamente, con: errori nuovi, errori ricorrenti e la loro
> tendenza, gli errori sistemati nel periodo con la loro voce in sospeso, il tasso di errore per
> flusso rispetto al periodo precedente, e cosa proponi per ciascuno di quelli aperti; (5) la
> regola che ogni tipo di errore nuovo apre una voce in sospeso correttiva, chiusa con il test che
> lo riproduce in rosso, e che non esiste nessun "errore noto" senza una voce in sospeso che dica
> perché si tollera e fino a quando. Mostrami un errore provocato apposta nell'ambiente di test,
> nel browser, seguito dal suo identificatore fino al record del backend, all'allerta e al
> rapporto. Etichetta ogni errore catturato con la sua fonte, e tieni separati gli errori degli
> strumenti che osservano il sistema (il pannello, l'agente residente, il monitoraggio stesso)
> dagli errori del sistema: il report li elenca in una sezione a parte, e solo gli errori del
> sistema aprono elementi in sospeso. Documentalo in `docs/MONITORING.md`. Rispondi nella mia
> lingua.
>
> E prova l'`error_reconstructed` in quello stesso documento: prendi UN errore reale, seguilo da
> dove è stato lanciato fino alla sua riga nel registro, e mostrami la stessa traccia dai due lati.
> Contare errori non è vederli: un contatore di 5xx conta mentre il raccoglitore scarta la riga
> perché non ha la forma attesa, e allora la cifra è un conto su qualcosa che nessuno ha potuto
> guardare.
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

**Gli errori dello strumento non sono errori del sistema.** La cattura centralizzata separa per fonte: gli errori del sistema e quelli degli strumenti che lo osservano (il pannello, l'agente residente, il monitoraggio stesso) si conservano con fonte distinta, il report li elenca in sezioni separate, e solo quelli del sistema aprono elementi in sospeso. Nella pratica Turnera, il primo report ciclico aprì sei "bug" che erano il pannello di Forge che parlava con un server spento. (Decisione D-038.)

Cosa gli sto chiedendo: la cattura nei tre posti dove gli errori si nascondono (backend,
processi, browser), con l'identificatore del 16 per poterli seguire; il raggruppamento, senza il
quale il rapporto è una lista di diecimila righe; le tre allerte che contano (nuovo, ricorrente
che cresce, con conseguenza); il rapporto con il tasso per flusso, che è il numero che il
proprietario capisce; le due regole; e la dimostrazione da un capo all'altro, dal browser al
rapporto.

**Routine di ogni ciclo (va nel patto di convivenza):**

**Prima di inviare il prompt**, devi avere questo sottomano:

- Il rapporto ciclico degli errori appena generato, letto da te.
- `docs/PENDING.md` sottomano, per verificare che i ricorrenti abbiano la loro voce in sospeso.
- Stato minimo accettabile: hai letto il rapporto prima di incollare il prompt.

> With every cyclic error report: go through it with me; open the corrective pending items for
> the new errors, each with the way to reproduce it; confirm that every recurring error has a
> pending item or a written reason with a date; and tell me which errors disappeared and why,
> with the commit that fixed each one. An error that disappeared without a fix is not solved: it
> is hiding, and it stays in the report until its cause is known.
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
> Con ogni rapporto ciclico degli errori: percorrilo con me; apri le voci in sospeso correttive
> degli errori nuovi, ciascuna con il modo di riprodurlo; conferma che ogni errore ricorrente ha
> una voce in sospeso o una ragione scritta con una data; e dimmi quali errori sono spariti e
> perché, con il commit che ha sistemato ciascuno. Un errore sparito senza una correzione non è
> risolto: si sta nascondendo, e resta nel rapporto finché non se ne conosce la causa.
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

Cosa gli sto chiedendo: la disciplina del ciclo, e la regola dell'errore che sparisce, che è la
più controintuitiva e quella che vale di più: un errore che se n'è andato da solo torna da solo.

## 3. Risultato atteso

- Cattura centralizzata degli errori in backend, processi e browser, raggruppati per causa, senza
  dati personali.
- Allerte per errore nuovo, ricorrente che cresce, e con conseguenza.
- Il rapporto ciclico con il tasso di errore per flusso.
- `docs/MONITORING.md` completo (con il 21); la routine nel patto.
- Una voce in sospeso per ogni errore aperto; nessuno "noto" senza voce in sospeso.
- In `docs/MONITORING.md`: l'`error_reconstructed`, cioè un errore reale seguito da dove è stato
  lanciato fino alla sua riga nel registro, con la stessa traccia dai due lati. Contare errori non è
  vederli (CQ-19.2).

## 4. Verifica di completezza

- Provoca tu un errore nel browser in test (un'azione che sai che fallisce): è comparso nella
  cattura con il tuo identificatore, e ti è arrivata l'allerta?
- Leggi l'ultimo rapporto: c'è qualche errore ricorrente senza voce in sospeso né ragione?
- Prendi un errore "sistemato" del rapporto: la voce in sospeso ha il test che lo ha riprodotto in
  rosso?
- Il tasso di errore per flusso c'è, ed è sceso o salito rispetto al periodo precedente?
- Cerca un dato personale nella cattura degli errori: non ci deve essere.

## 5. Segnali d'allarme

- Zero errori in produzione per un mese con utenti reali. Non esiste un sistema così; la cattura
  non sta vedendo il browser o i processi.
- Un errore con mille occorrenze e un commento "noto, non influisce". Senza voce in sospeso, senza
  data.
- Gli errori si "sistemano" riavviando il servizio. Spariscono e tornano.
- Il rapporto degli errori e quello delle risorse li legge gente diversa e nessuno li incrocia: la
  query lenta del 21 è la causa del timeout del 22.
