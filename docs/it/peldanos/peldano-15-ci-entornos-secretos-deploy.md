# Passo 15 — Integrazione continua, ambienti, segreti e deployment come parte del prodotto (contratto del gradino)

**Fase:** uscita in produzione.
**Quando:** la catena di integrazione e il deployment all'ambiente di test si montano nel gradino
4. La chiusura verso la produzione —ambiente reale, segreti sul server, promozione, rollback
provato, lucchetto contro i segreti— si fa nella fase di uscita, dopo l'audit e dopo i lucchetti.
La routine di ogni deployment si applica per tutto l'esercizio.
**Forma:** un solo invio per montarlo; routine per ogni deployment.
**Dimensione:** obbligatorio in ogni progetto con utenti. In uno piccolo, "integrazione continua"
può essere una sola action di GitHub e "ambienti" possono essere due cartelle sullo stesso server;
ciò che non si negozia è che i test girino da soli, che la configurazione non stia nel repository,
e che ci sia un rollback.

## A cosa serve

Fai in modo che arrivare in produzione sia un pacchetto riproducibile: i test girano UNA volta, la
configurazione vive fuori dal repository, e i segreti non vanno in giro. Evita i test eseguiti tre
volte per commit e la quota bruciata [Ref. 39](../REFERENCIAS.md#ref-39), il deployment irrobustito
a colpi di voci in sospeso per averlo scoperto tardi [Ref. 32](../REFERENCIAS.md#ref-32), e i
segreti incollati nella chat [Ref. 42](../REFERENCIAS.md#ref-42).

Sui segreti c'è una regola che devi adottare come riflesso, senza eccezioni: **un segreto che è
stato visto in una chat, in un log o in un commit non è più un segreto**. Non importa se "nessuno
l'ha visto" o se "è stato cancellato dopo". Si ruota. La rotazione costa dieci minuti; scoprire se
qualcuno l'ha usato è impossibile.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- **Rilevazione di ambienti e accessi**, in forma generica: quali ambienti ci sono (test,
  produzione), dove girano, chi ha accesso, come si promuove qualcosa dall'uno all'altro, quali
  segreti esistono e dove vivono oggi, quanta quota di integrazione continua c'è. L'agente valuta
  se basta e chiede.
- Lo scheletro con la sua integrazione continua e il suo deployment in test (gradino 4).

## 2. Prompt

**Iniziale:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/ENVIRONMENTS_SURVEY.md` (gradino 4), completato con ciò che manca per la produzione: il
  dominio e chi lo amministra; dove vivranno i segreti sul server (file di ambiente, vault) e
  quali sono (il nome, mai il valore); come si promuove oggi qualcosa da test a produzione, se c'è
  qualcosa; chi può toccare la produzione; quanta quota di integrazione continua hai (il limite
  del piano del tuo fornitore) e quanta ne hai consumata; come si farebbe oggi un rollback. Il
  prompt la nomina "the environments and access survey": digli dov'è.
- L'accesso alla produzione per l'agente, deciso da te: quale, con quale credenziale, e la
  credenziale fuori dal repository e dalla chat.
- Lo scheletro con la sua integrazione continua e il suo deployment in test funzionanti (gradino
  4), e `docs/STATUS.md` con i comandi.
- Stato minimo accettabile: sai dove vivranno i segreti e quanta quota ti resta. Se non sai la
  quota, informati prima: questo gradino esiste in parte per questo.

> We are going to close the path to production. Read the environments and access survey.
> Evaluate whether you have what is needed to deploy to production safely (access, domain,
> where the secrets live, how to roll back); if anything is missing, ask me. Then set up: (1)
> continuous integration runs the full test suite exactly once per commit; (2) the deployment
> waits for that run's result and only packages and uploads, without running tests again; (3)
> each environment's configuration lives on the server (environment file or vault), never in the
> repository; (4) a written procedure to promote from the test environment to production, which
> can be run twice without breaking anything; (5) the rollback, tested — and if any change
> migrates schema or data, a written plan for undoing or compensating it, since reverting the code
> alone does not undo a migration that already ran; (6) an automatic check that prevents
> committing a secret. Document all of it in `docs/DEPLOYMENT.md` so that a person can do it by
> hand without you.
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
> Chiudiamo il percorso verso la produzione. Leggi la rilevazione di ambienti e accessi. Valuta se
> hai ciò che serve per distribuire in produzione in sicurezza (accesso, dominio, dove vivono i
> segreti, come tornare indietro); se manca qualcosa, chiedimelo. Poi predisponi: (1)
> l'integrazione continua esegue la batteria completa esattamente una volta per commit; (2) il
> deployment aspetta il risultato di quell'esecuzione e si limita a impacchettare e caricare, senza
> rieseguire i test; (3) la configurazione di ogni ambiente vive sul server (file di ambiente o
> cassaforte), mai nel repository; (4) una procedura scritta per promuovere dall'ambiente di test
> alla produzione, che si possa eseguire due volte senza rompere nulla; (5) il rollback, provato
> —e se qualche modifica migra schema o dati, un piano scritto per disfarla o compensarla, dato che
> ripristinare solo il codice non disfa una migrazione già eseguita—; (6) una verifica automatica
> che impedisca di committare un segreto. Documenta tutto in `docs/DEPLOYMENT.md` in modo che una
> persona possa farlo a mano senza di te.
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

Cosa gli sto chiedendo, clausola per clausola: gli accessi prima di cominciare; i test **una sola
volta** per commit (eseguirli tre volte è ciò che ha bruciato la quota); il deployment che si
limita a impacchettare; la configurazione fuori dal repository; la promozione come procedura
ripetibile; il rollback **provato**, **con il suo piano dei dati** (un rollback che non è mai stato
provato non esiste, e una migrazione di schema o di dati non si disfa ripristinando il commit); il
lucchetto contro i segreti nei commit; e la documentazione per una persona, che è il gradino 20
applicato all'infrastruttura.

**Routine di ogni deployment:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- `docs/WORKING_AGREEMENT.md`, dove va la routine.
- `docs/DEPLOYMENT.md` (il prompt iniziale di questo gradino), scritto e letto da te: lo potresti
  seguire da solo?
- Prima di ogni deployment reale, inoltre: la batteria completa end to end in verde con la
  versione esatta (gradino 8, chiusura di blocco), e l'audit fatto se è il primo deployment
  (gradino 13).
- Stato minimo accettabile: il rollback è stato provato almeno una volta prima che ci siano
  utenti.

> Before touching production: the test environment is green with the same version; the
> rollback is ready; and tell me what changes in the configuration. After deploying: show me
> the version running in production and an end-to-end check on production, read-only.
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
> Prima di toccare la produzione: l'ambiente di test è in verde con la stessa versione; il
> rollback è pronto; e dimmi cosa cambia nella configurazione. Dopo il deployment: mostrami la
> versione che gira in produzione e una verifica end to end sulla produzione, in sola lettura.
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

Cosa gli sto chiedendo: le tre condizioni preliminari (test in verde con la stessa versione,
rollback pronto, modifiche di configurazione annunciate) e le due prove successive (la versione in
esecuzione e una verifica end to end senza scrivere nulla).

**Se un segreto è comparso nella chat o in un commit:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- Il segreto identificato: qual è (il suo nome, mai il suo valore), dove è comparso (la chat, un
  commit, un log) e quando. Se è comparso in un commit, il commit.
- Il tuo accesso al posto in cui si genera (il pannello del fornitore), nel caso l'agente non
  possa ruotarlo da solo. La rotazione la fai tu o la fa lui con la tua credenziale, ma non si
  rimanda.
- Stato minimo accettabile: sai nominare il segreto e dove è stato visto. E la regola senza
  eccezioni: questo prompt non si manda "più tardi".

> That secret is compromised: rotate it now, tell me everywhere else it was used, and add the
> check that would have caught it.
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
> Quel segreto è compromesso: ruotalo adesso, dimmi in quali altri posti è stato usato, e aggiungi
> la verifica che l'avrebbe intercettato.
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

Cosa gli sto chiedendo: rotazione immediata, inventario di dove altro stava, e la verifica che lo
avrebbe rilevato, perché la prossima volta non arrivi alla chat.

## 3. Risultato atteso

- L'integrazione continua che gira una sola volta per commit, con il link a un'esecuzione.
- Il deployment che aspetta l'integrazione e si limita a impacchettare; misurato: quanto ci mette
  prima e dopo.
- La configurazione fuori dal repository; nel repo, solo un esempio senza valori.
- `docs/DEPLOYMENT.md`: come distribuire, promuovere e tornare indietro, passo per passo, per una
  persona.
- Il rollback provato almeno una volta, con la sua prova.
- La verifica anti-segreti attiva (un tentativo di caricarne uno, respinto).
- Un registro della quota di integrazione continua consumata per mese.

## 4. Verifica di completezza

- Quante volte gira la batteria per ogni commit? Deve essere una. Chiedi il link.
- C'è qualche valore reale di configurazione (una chiave, una password, una URL interna) nel
  repository? Chiedi all'agente di cercare e di mostrarti la ricerca vuota.
- Potresti seguire `docs/DEPLOYMENT.md` da solo, senza l'agente? Leggilo con quella domanda.
- Il rollback è stato provato? Quando? Che prova c'è?
- Se c'è stata una migrazione di schema o di dati: c'è un piano scritto per disfarla o compensarla,
  oltre al rollback del codice?
- È stato incollato qualche segreto nella chat durante il progetto? Se sì, è stato ruotato?
- Sai quanta quota di integrazione continua resta questo mese?

## 5. Segnali d'allarme

- Il deployment in produzione si fa "a mano, veloce, perché è una modifica piccola". Le modifiche
  piccole sono quelle che rompono la produzione, perché nessuno le prova.
- Il file di esempio della configurazione ha valori che sembrano reali. Probabilmente lo sono.
- Nessuno sa dire quando è stata l'ultima volta che si è provato il rollback.
- Una migrazione ha cambiato dati o schema e "il rollback" di cui si parla è solo quello del
  codice. Per quella migrazione non c'è rollback: c'è, nella migliore delle ipotesi, un piano per
  compensarla.
