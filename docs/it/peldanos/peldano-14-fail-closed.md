# Passo 14 — Fail-closed, lucchetti e zero danno silenzioso (contratto del gradino)

**Fase:** uscita in produzione.
**Quando:** nella fase di uscita in produzione, PRIMA di costruire qualunque funzionalità che
addebiti, invii, approvi o cancelli; si rivede con ogni nuova azione con conseguenze. Le
automazioni nuove partono in modalità di prova e si abilitano dopo averne guardato il registro per
qualche giorno.
**Forma:** conversazione: l'agente elenca le azioni con conseguenze, tu confermi quali portano un
lucchetto e di che tipo.
**Dimensione:** obbligatorio appena il sistema fa qualcosa di irreversibile (addebitare, inviare,
cancellare, approvare). Un sistema di sola lettura può saltarlo; nel momento in cui guadagna il suo
primo pulsante che agisce sul mondo, questo gradino diventa il più importante.

## A cosa serve

Fai in modo che il sistema, davanti a un dubbio o a un guasto, NON agisca, e che lo dica. Suona
ovvio ed è il contrario di ciò che il software fa per default, che davanti al dubbio va avanti.
Evita il doppio addebito, l'approvazione automatica senza passare da un umano, il `git add -A` che
carica una credenziale, e la cancellazione dei dati del cliente. I lucchetti che ho messo alla
Mutua sono il modello: il pulsante di emergenza con doppia sicura, l'approvatore automatico in
modalità di prova, la sentinella con guardie [Ref. 28](../REFERENCIAS.md#ref-28); e il riflesso
per cui un guasto lascia una riga senza il suo pulsante invece di rompere l'intero elenco
[Ref. 25](../REFERENCIAS.md#ref-25).

Il principio ha un nome, "fail-closed", e viene dalla sicurezza fisica: una porta di sicurezza che
resta chiusa quando va via la luce. Il contrario, "fail-open", è la porta che si apre. Nel
software la maggior parte delle cose sono fail-open per default: se la validazione fallisce, il
codice prosegue; se il servizio non risponde, si assume che vada tutto bene. Il metodo inverte il
default: **nel dubbio, no**. E si applica tanto al sistema quanto all'agente che lo opera.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- **Rilevazione delle azioni con conseguenze**, nominata così in forma generica: cosa fa il
  sistema che addebita, invia, approva, cancella, o avvisa qualcuno all'esterno; cosa succede se si
  fa due volte; cosa succede se si fa male; come si annulla. Lo sa il business; l'agente valuta se
  la lista è completa e chiede. L'albero semantico aiuta: ogni processo con conseguenze sta lì.
- Quali azioni può fare l'agente stesso sul sistema (se è incorporato).

## 2. Prompt

**Iniziale:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md`: la rilevazione delle azioni con conseguenze, scritta con
  il proprietario del dominio. Cosa fa o farà il sistema che addebita, invia, approva, cancella, o
  avvisa qualcuno all'esterno; e per ogni azione: cosa succede se si fa due volte, cosa succede se
  si fa male, come si annulla, e chi dovrebbe poterla fare. I processi dell'albero semantico ti
  danno la lista di partenza: percorrili uno per uno. Il prompt la nomina "the survey of
  consequential actions", senza percorso: salvala con questo nome o digli nella chat dov'è.
- Se l'agente sarà incorporato o residente: quali azioni può fare lui stesso sul sistema, in una
  sezione a parte della stessa rilevazione.
- `docs/SEMANTIC_TREE.md`, aggiornato.
- Stato minimo accettabile: ogni processo dell'albero che agisce sul mondo è nella lista con il
  suo "cosa succede se si fa due volte".

> We are going to decide which actions of the system need a lock. Read the survey of
> consequential actions, and go through the code looking for everything that charges, sends,
> approves, deletes or notifies outwards. Compare the two lists: if the code has actions the
> survey does not mention, or the other way round, ask me before going on. For every action
> propose: whether it is reversible, which lock it gets (explicit confirmation, double safety,
> dry-run mode, daily limit, a human in the loop), and what the way back is if it goes wrong.
> General rule: on any doubt or failure along the way, the action is NOT executed and the reason
> is logged. Present me the table; I confirm lock by lock.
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
> Decidiamo quali azioni del sistema hanno bisogno di un lucchetto. Leggi la rilevazione delle
> azioni con conseguenze, e percorri il codice cercando tutto ciò che addebita, invia, approva,
> cancella o avvisa verso l'esterno. Confronta le due liste: se il codice ha azioni che la
> rilevazione non menziona, o viceversa, chiedimi prima di proseguire. Per ogni azione proponi: se
> è reversibile, quale lucchetto le spetta (conferma esplicita, doppia sicura, modalità di prova,
> limite giornaliero, un umano nel circuito), e qual è la via del ritorno se va male. Regola
> generale: davanti a qualunque dubbio o guasto lungo il percorso, l'azione NON si esegue e si
> registra il motivo. Presentami la tabella; io confermo lucchetto per lucchetto. Rispondi nella
> mia lingua.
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

Cosa gli sto chiedendo: l'incrocio tra ciò che il business ha detto e ciò che il codice fa (lì
compaiono le azioni che nessuno ricordava); la clausola di completezza nella sua forma per questo
gradino: le differenze tra le due liste si chiedono, non si risolvono; per ogni azione,
reversibilità, lucchetto e via del ritorno; e la regola generale del fail-closed scritta nel
prompt, perché resti nella tabella e nel codice.

**Di chiusura:**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- La tabella che l'agente ha presentato, letta lucchetto per lucchetto con il proprietario; per
  ogni riga, la tua conferma o il tuo cambiamento, scritti per gli spazi [list], [X] e [Y] del
  prompt.
- Stato minimo accettabile: non c'è riga senza verdetto. Un lucchetto non confermato è un
  lucchetto che non si implementerà.

> I confirm locks [list]; change [X] to [Y]. Implement them with one test per lock that proves
> that, under the doubt condition, the action does NOT happen (proved red against the version
> without the lock). Record the final table in `docs/LOCKS.md`. And for any new automation:
> dry-run mode first, logging what it would have done, until I enable it.
>
> Then write `docs/THIRD_PARTY_EXECUTION.md`: the inventory of the third-party code this
> system EXECUTES -- not the code it imports: install scripts that run when a dependency is
> installed, binaries put on the path, permanent background processes, and hooks that run a
> command on an event. For each entry: what it runs, when it runs, the privilege it `runs_as`,
> and MY decision -- accepted, narrowed or rejected, with who and when. Carry `entries_total`
> and `entries_with_a_decision` at the head: an inventory whose entries nobody resolved
> verifies nothing. If an entry runs with more privilege than it needs, say so and ask me.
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
> Confermo i lucchetti [lista]; cambia [X] in [Y]. Implementali con un test per lucchetto che
> provi che, nella condizione di dubbio, l'azione NON avviene (provato in rosso contro la versione
> senza il lucchetto). Registra la tabella finale in `docs/LOCKS.md`. E per ogni automazione nuova:
> prima la modalità di prova, registrando ciò che avrebbe fatto, finché non la abilito io.
>
> Poi scrivi `docs/THIRD_PARTY_EXECUTION.md`: l'inventario del codice di terzi che questo sistema
> ESEGUE —non quello che importa: gli script di installazione che girano installando una dipendenza,
> i binari messi nel PATH, i processi di fondo permanenti e i gancini che eseguono un comando a un
> evento—. Per ogni voce: cosa gira, quando gira, con quale privilegio (`runs_as`) e LA MIA
> decisione: accettata, ristretta o rifiutata, con chi e quando. Porta `entries_total` e
> `entries_with_a_decision` in testa: un inventario le cui voci nessuno ha risolto non verifica
> nulla. Se una voce gira con più privilegio di quello che le serve, dillo e chiedimelo.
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

Cosa gli sto chiedendo: il test per lucchetto **provato in rosso** (senza il lucchetto, l'azione
avveniva; con il lucchetto, no), che è il gradino 8 applicato alla sicurezza; la tabella finale; e
la regola della modalità di prova per ogni automazione nuova, che è ciò che permette di vedere cosa
avrebbe fatto prima di lasciarla fare.

## 3. Risultato atteso

- `docs/LOCKS.md`: una riga per azione con conseguenze: cosa fa, se è reversibile, il lucchetto,
  la via del ritorno, chi l'ha approvato e quando.
- Un test per lucchetto, provato in rosso, che verifica che nel dubbio l'azione non avviene.
- Le automazioni nuove che partono in modalità di prova, con il registro di "avrebbe fatto".
- Se l'agente è incorporato: i suoi permessi scritti (cosa può leggere, cosa può cambiare, cosa
  richiede approvazione).
- `docs/THIRD_PARTY_EXECUTION.md`: l'inventario del codice di terzi che il sistema **esegue**, con
  `entries_total`, `entries_with_a_decision`, il privilegio di ogni voce e la tua decisione per
  voce. Che l'inventario esista non basta: quello che chiude il gradino è che ogni voce abbia la sua
  decisione (CQ-22.4).
- La verifica di quell'inventario **contro quello che viene servito**: le pagine che il lettore
  riceve chieste per rete, i byte contrastati contro quelli del repository una volta sottratte le
  iniezioni che l'inventario dichiara, e la data dell'ultima corsa. Una verifica che legge soltanto
  il repository non può stabilire quello che il lettore esegue (CQ-25).

## 4. Verifica di completezza

- Ogni azione che addebita, invia, approva o cancella sta nella tabella? Pensane una che non c'è
  e chiedi.
- Ogni lucchetto ha il suo test in rosso? ("Senza il lucchetto, l'azione avveniva; con il
  lucchetto, no.")
- Ogni azione irreversibile ha una via del ritorno scritta? Se non ce l'ha, ha bisogno di una
  doppia sicura.
- Le automazioni nuove sono partite in modalità di prova? Hai visto il registro di "avrebbe
  fatto" prima di abilitarle?
- Cosa succede se l'agente incorporato tenta qualcosa fuori dai suoi permessi? Chiedigli di
  provarci e di mostrarti il rifiuto nel log.
- Con quale privilegio è corsa ogni verifica? Il comando che si presenta come di sola lettura,
  senza permesso di scrivere; e la sonda che esercita l'azione impedita, correndo dove la sua
  istruzione non può atterrare, con lo stato contato prima e dopo (CQ-20).
- Quello che affermi dell'inventario, l'hai chiesto al server o al repository? Chiedi le pagine per
  rete, sottrai loro le iniezioni che l'inventario dichiara ed esigi che quello che resta sia byte
  per byte quello del repository. E il contrasto gira con calendario e non soltanto con un commit?
  Quello che il lato che serve aggiunge o toglie cambia senza un commit, quindi una corsa assente o
  vecchia è rossa (CQ-25).

## 5. Segnali d'allarme

- Un'automazione è passata da "non esiste" a "gira da sola" senza un periodo di modalità di prova.
- Il log non ha nessuna voce di "azione non eseguita per dubbio". O il sistema non dubita mai
  (impossibile) o quando dubita va avanti.
- Un lucchetto si può saltare con un parametro "per i test". Quel parametro resterà impostato in
  produzione.
