# Passo 5 — Il piano sono le voci in sospeso: la specifica dettagliata vive in ciascuna (contratto del gradino)

**Fase:** ciclo.
**Quando:** il registro si crea all'apertura del primo blocco funzionale, appena finisce l'avvio;
ogni blocco nuovo parte convertendo la richiesta del cliente in voci in sospeso specificate; la
routine si usa in ogni sessione per tutto il progetto; la documentazione della voce fatta si
scrive alla sua chiusura, nella stessa sessione.
**Forma:** un solo invio all'apertura di ogni blocco; poi, routine di ogni sessione.
**Dimensione:** obbligatorio in ogni progetto. È il gradino che rende seguibili tutti gli altri:
senza voci in sospeso numerate e specificate non c'è dove appendere né la specifica né la prova.

## A cosa serve

Abbi una sola coda di lavoro, con ordine e con cancello, che sia la verità del progetto. Non c'è
"piano" da una parte e "compiti" dall'altra: la lista delle voci in sospeso È il piano. Evita la
specifica lunga che viene superata in due settimane e resta obsoleta
[Ref. 17](../REFERENCIAS.md#ref-17), e il lavoro di cui nessuno sa perché è stato fatto
[Ref. 7](../REFERENCIAS.md#ref-7).

Ma c'è di più, ed è ciò che distingue questo gradino da una lista di compiti qualunque. Nel metodo
classico esisteva un documento di specifica dei requisiti, lungo, che descriveva tutto ciò che il
sistema doveva fare e che invecchiava prima di essere finito. Qui quel documento si scompone: **la
specifica dettagliata vive in ogni voce in sospeso**. Una voce ben scritta porta: il nodo
dell'albero semantico da cui pende; la storia utente o il caso d'uso che la origina, con le parole
del cliente; la descrizione dettagliata; le regole di business applicabili, con la loro decisione e
la loro data; i dati che entrano ed escono; le schermate interessate, con il prototipo se c'è; i
casi limite e le eccezioni; i criteri di accettazione nella forma "dato, quando, allora"; e come si
verifica. La somma delle voci in sospeso è la specifica del sistema, e la tracciabilità (requisito
→ voce → test → commit) non è una matrice a parte: è la voce stessa.

E la terza cosa, che chiude il cerchio: **le voci in sospeso chiuse sono documentazione**. Quando
una voce si chiude, non si cancella né si archivia vuota: resta con la sua specifica, la decisione
che l'ha originata, la prova con cui è stata chiusa (i numeri del rosso e del verde, lo screenshot,
il numero misurato), il commit e la data. La coda delle voci chiuse è lo storico funzionale del
sistema: cosa è stato costruito, perché, quando e come è stato provato. Da lì escono il diario
delle modifiche, le sezioni nuove del manuale, e la risposta a "perché il sistema fa questo?" sei
mesi dopo.

E dal 2026-11-29 questo gradino scrive un pezzo in più, che è quello che rende contabile tutto
quello che precede: **la tabella della specifica**. Non è un elenco di funzionalità. Ogni
affermazione su quello che il sistema deve rispettare — la volumetria che sostiene, il tempo di
risposta preteso, le condizioni di progetto del caso generale, quelle dei casi particolari, quelle
dei casi limite, i pezzi che vanno costruiti — entra come una riga con la sua categoria,
funzionale o non funzionale, con la prova che la copre e con il rosso con cui la si è vista
fallire. Vive in `docs/PROFILE_MATRIX.md`, che è la matrice dell'Allegato H cresciuta, e il
documento della specifica — `docs/SPEC.md` — **si scrive A PARTIRE da quella tabella e mai
accanto a essa**: così non c'è una terza copia della stessa verità, che è proprio quello che
questo gradino esiste per evitare. Le celle non le riempie un solo gradino, e ognuna dice di chi
è: l'affermazione e la sua categoria qui, il rosso nell'8, il mutante nel 9, il numero misurato
nel 19 (Allegato H, CQ-28 e CQ-29).

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- La richiesta del cliente per il blocco, in prosa, così come la direbbe lui, con le sue
  ambiguità. Se nell'acquisizione hai fatto casi d'uso o storie utente, meglio: sono l'unità
  naturale di un blocco.
- L'albero semantico (gradino 2), per appendere ogni voce al suo nodo.
- Gli audit e i rilievi delle prove umane, se ce ne sono già stati.
- `PROJECT.md` e `docs/STATUS.md`.
- Le affermazioni che hai già dichiarato nel gradino 3 — la volumetria, l'involucro hardware, il
  tempo di risposta preteso —, perché entrano come righe della tabella della specifica appena la
  tabella nasce qui.

## 2. Prompt

**Per aprire un blocco:**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- La richiesta del cliente per questo blocco, scritta in prosa, così come la direbbe lui, con le
  sue ambiguità. Va in `docs/INITIAL_SURVEY.md` sotto un titolo con il nome del blocco, o in un
  file proprio (per esempio `docs/blocks/BLOCK_01_REQUEST.md`); il prompt dice "the client's
  request for this block" senza percorso, quindi digli nella chat dov'è. Se nell'acquisizione hai
  scritto casi d'uso o storie utente, vanno lì: sono l'unità naturale del blocco. Se il
  proprietario ti ha dato una priorità, anche quella. Non "migliorarla" tu: le ambiguità sono ciò
  che l'agente deve chiedere.
- `docs/SEMANTIC_TREE.md` (gradino 2), aggiornato: ogni voce in sospeso penderà da un nodo di lì.
- `PROJECT.md` e `docs/STATUS.md` (gradino 2), aggiornati.
- Se ci sono stati audit (gradino 13) o prove umane (la vista umana alla chiusura del blocco
  precedente): i loro rilievi, in `docs/AUDIT_[data].md` o annotati nello stato vivo, perché sono
  voci candidate per questo blocco.
- Se il gradino 3 è già corso: `docs/SIZING.md` e `docs/ARCHITECTURE.md` a portata di mano,
  perché quello che dichiarano diventa righe della tabella della specifica e non si richiede due
  volte.
- Stato minimo accettabile: la richiesta del blocco è scritta con le parole del cliente, e
  l'albero ha i nodi di quel blocco, o la richiesta lascia vedere quali mancano.

> We are going to turn everything that must be done in this block into numbered pending items,
> each one carrying its full specification. Read `PROJECT.md`, `docs/SEMANTIC_TREE.md`, the
> client's request for this block, and whatever is in `docs/STATUS.md`. If the request is
> ambiguous on any point such that you cannot write a verifiable pending item for it, ask me; do
> not resolve it by assuming. Then create or extend `docs/PENDING.md` with one item per thing to
> do, each with: number (PND-001 onwards); one-line title; the node of the semantic tree it hangs
> from; the user story or use case that originates it, in the client's words; the detailed
> description; the business rules that apply, each with its decision and date, or marked as
> "rule missing, asked"; the data in and out; the screens affected; the edge cases and
> exceptions; the acceptance criteria in the form "given, when, then"; how it will be verified
> as done; and status. If a node the item needs does not exist in the tree, propose it and mark
> it. Order the items by the priority I gave you; if I gave none, propose an order and tell me
> why.
>
> This block also carries the hooks of Annex H. Every pending item that
> touches a screen declares, in `docs/PENDING.md`: the group of convergence
> it belongs to (Annex H, B1), the profiles that have it, and one acceptance
> criterion per affected profile, written as "given profile X, this person
> can do Y and cannot do Z". It also adds or updates its row in
> `docs/PROFILE_MATRIX.md`: the functionality, its group, its profiles and
> its entry route. The column that says which test covers it stays empty here
> and is filled at step 8, when the test exists. A pending item that touches a
> screen without that row is not planned: the row is written here, not invented
> later in the code. The
> catalogue lives in `docs/ANEXO_HEURISTICAS.md`: cite it, do not restate
> it.
>
> And `docs/PROFILE_MATRIX.md` carries more than the functionalities. Every
> affirmation of what the system has to MEET gets its row there, with its
> category -- `functional` or `non_functional`: the volumetry it holds, the
> pretended response time, the design conditions of the general case, of the
> particular cases and of the edge cases, and the pieces to be built. The ones
> I declared at step 3 come in here, because the table did not exist before.
> Every row says which test covers it, how that test was seen failing, and
> which step fills each cell: the affirmation and its category here, the red at
> step 8, the mutant at step 9, the measured number at step 19. A cell empty at
> the step that fills it does not close the pending item; empty before that
> step, it is fine. Write `docs/SPEC.md` FROM that table and never beside it,
> updated in the same pending item that moves the table, and do not write how
> many affirmations there are: derive it from the rows. And before the block
> closes, tell me, affirmation by affirmation, which ones reached the table and
> which stayed in prose (Annex H, CQ-28, CQ-29).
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
> Convertiremo tutto ciò che c'è da fare in questo blocco in voci in sospeso numerate, ciascuna
> con la sua specifica completa. Leggi `PROJECT.md`, `docs/SEMANTIC_TREE.md`, la richiesta del
> cliente per questo blocco, e ciò che c'è in `docs/STATUS.md`. Se la richiesta è ambigua su
> qualche punto al punto che non puoi scrivere una voce verificabile, chiedimelo; non risolverlo
> supponendo. Poi crea o estendi `docs/PENDING.md` con una voce per cosa da fare, ciascuna con:
> numero (da PND-001 in poi); titolo di una riga; il nodo dell'albero semantico da cui pende; la
> storia utente o il caso d'uso che la origina, con le parole del cliente; la descrizione
> dettagliata; le regole di business che si applicano, ciascuna con la sua decisione e data, o
> marcata come "regola mancante, chiesta"; i dati che entrano ed escono; le schermate
> interessate; i casi limite e le eccezioni; i criteri di accettazione nella forma "dato, quando,
> allora"; come si verificherà che è fatta; e lo stato. Se un nodo di cui la voce ha bisogno non
> esiste nell'albero, proponilo e marcalo. Ordinale per la priorità che ti ho dato; se non te ne
> ho data nessuna, proponi un ordine e dimmi perché.
>
> Questo blocco porta anche gli agganci dell'Allegato H. Ogni voce in
> sospeso che tocca una schermata dichiara, in `docs/PENDING.md`: il gruppo
> di convergenza a cui appartiene (Allegato H, B1), i profili che la hanno e
> un criterio di accettazione per profilo interessato, scritto come «dato il
> profilo X, questa persona può fare Y e non può fare Z». Inoltre aggiunge o
> aggiorna la sua riga in `docs/PROFILE_MATRIX.md`: la funzionalità, il suo
> gruppo, i suoi profili e la sua rotta di ingresso. La colonna che dice quale
> test la copre resta vuota qui e si riempie al gradino 8, quando il test
> esiste. Una voce che tocca una
> schermata senza quella riga non è pianificata: la riga si scrive qui e non
> si inventa dopo nel codice. Il catalogo è in `docs/ANEXO_HEURISTICAS.md`:
> citalo, non ripeterlo.
>
> E `docs/PROFILE_MATRIX.md` porta più delle funzionalità. Ogni affermazione su quello che il
> sistema deve RISPETTARE ottiene la sua riga lì, con la sua categoria — `functional` o
> `non_functional` —: la volumetria che sostiene, il tempo di risposta preteso, le condizioni di
> progetto del caso generale, quelle dei casi particolari e quelle dei casi limite, e i pezzi che
> vanno costruiti. Quelle che ho dichiarato nel gradino 3 entrano qui, perché prima la tabella non
> esisteva. Ogni riga dice quale prova la copre, come si è vista fallire quella prova e quale
> gradino completa ogni cella: l'affermazione e la sua categoria qui, il rosso nell'8, il mutante
> nel 9, il numero misurato nel 19. Una cella vuota nel gradino che la riempie non chiude la
> pendenza; vuota prima di quel gradino, va bene. Scrivi `docs/SPEC.md` A PARTIRE da quella
> tabella e mai accanto a essa, aggiornato nella stessa pendenza che muove la tabella, e non
> scrivere quante affermazioni ci sono: derivalo dalle righe. E prima che il blocco chiuda, dimmi,
> affermazione per affermazione, quali sono arrivate alla tabella e quali sono rimaste nella prosa
> (Allegato H, CQ-28, CQ-29).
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

Cosa gli sto chiedendo: che converta la richiesta in voci verificabili e che **chieda quando la
richiesta non permette di scriverne una verificabile** (l'ambiguità si risolve chiedendo, non
scegliendo); la specifica completa di ogni voce, campo per campo, che è l'ingegneria dei requisiti
classica scomposta in unità piccole; il nodo dell'albero da cui pende, che è ciò che ti permette di
rilevare una voce fuori perimetro; le regole di business con la loro decisione o marcate come
mancanti, che è l'aggancio con il gradino 6; i criteri di accettazione nella forma classica, che
sono il copione del test end to end del gradino 8; e un ordine proposto con la sua ragione, perché
tu lo confermi o lo cambi.

**Routine di ogni sessione (va nel patto di convivenza):**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- `docs/PENDING.md` con il blocco specificato e letto da te, voce per voce, come se fossi il
  cliente, con le tue correzioni già fatte (è il compito più importante del gradino, e quello che
  dà più tentazione di saltare).
- `docs/WORKING_AGREEMENT.md` (gradino 1), dove questa routine si aggiunge.
- Stato minimo accettabile: nessuna voce in sospeso ha una specifica di una riga. Se ce l'ha, non
  cominciare a costruire: falla completare prima.

> Before touching any code, open `docs/PENDING.md`, tell me which item you are taking and why,
> and re-read its specification. Every commit cites its pending item. A pending item is closed
> with written evidence (the test counts red and green, the screenshot, the measured number),
> never with "done". When you close it, keep it in the register with its full specification and
> add: the evidence, the commit, the date, and any decision that was taken along the way; that
> record is the documentation of what was built. If along the way you see something that is not
> on the list, add it as a new pending item with its specification; do not do it.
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
> Prima di toccare codice, apri `docs/PENDING.md`, dimmi quale voce prendi e perché, e rileggi la
> sua specifica. Ogni commit cita la sua voce in sospeso. Una voce si chiude con prova scritta (i
> numeri del test in rosso e in verde, lo screenshot, il numero misurato), mai con "fatto".
> Quando la chiudi, lasciala nel registro con la sua specifica completa e aggiungi: la prova, il
> commit, la data, e qualunque decisione sia stata presa lungo la strada; quel registro è la
> documentazione di ciò che è stato costruito. Se lungo la strada vedi qualcosa che non è nella
> lista, aggiungilo come voce nuova con la sua specifica; non farlo.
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

Cosa gli sto chiedendo: la disciplina di ogni sessione: annunciare cosa si prende e rileggere la
specifica (l'agente parte senza memoria, e la specifica è la sua memoria della voce), citare la
voce in ogni commit, chiudere con prova, **documentare la voce fatta** nello stesso registro, e
**annotare invece di fare** ciò che compare fuori dalla lista. Quest'ultima clausola è quella che
protegge il perimetro esatto quando il modello "vede qualcos'altro".

## 3. Risultato atteso

`docs/PENDING.md` (o lo strumento che usa il tuo progetto) con, per voce:

- Numero, titolo, stato (aperta / in corso / chiusa), data di apertura e di chiusura.
- Il nodo dell'albero semantico.
- La storia o il caso d'uso di origine, con le parole del cliente.
- La specifica dettagliata: descrizione, regole di business con decisione e data, dati,
  schermate, casi limite, criteri di accettazione, come si verifica.
- Alla chiusura: la prova, il commit, la data, le decisioni prese lungo la strada.
- `docs/PROFILE_MATRIX.md`: una riga per affermazione di conformità, con la sua categoria, la
  prova che la copre, come la si è vista fallire e quale gradino completa ogni cella.
- `docs/SPEC.md`: il documento della specifica, scritto a partire da quella tabella e aggiornato
  nella stessa pendenza che la muove.

E la routine nel patto di convivenza.

## 4. Verifica di completezza

- Leggi la specifica di una voce a caso come se fossi il cliente: descrive ciò che hai chiesto,
  con le tue parole di origine? I criteri di accettazione sono quelli che useresti tu per dire "va
  bene"? C'è un caso limite che conosci e non c'è?
- Ogni voce pende da un nodo dell'albero? Ce n'è qualcuna appesa a un nodo che non riconosci?
- Ogni voce dice come si verifica? Una voce senza verifica non si può chiudere.
- Ci sono regole di business marcate come "mancante, chiesta" che non ti hanno chiesto?
- Ci sono voci "chiuse" senza prova né commit? Se ci sono, riaprile. Quelle chiuse conservano la
  loro specifica e la loro documentazione di chiusura?
- Prendi tre commit a caso: citano la loro voce?
- È comparso nel codice qualcosa che non ha una voce? Lì l'agente è uscito dal perimetro.
- Prendi un'affermazione che non sia una funzionalità — il tempo di risposta, la volumetria: ha la
  sua riga, con la sua categoria? Se vive nella prosa di una pendenza e non nella tabella, non si
  può contare né contrastare.
- `docs/SPEC.md` dice la stessa cosa della tabella? Un'affermazione che è in uno e non nell'altro
  è un rilievo, e il conto di quante ce ne sono non si scrive: si deriva dalle righe.

## 5. Segnali d'allarme

- Una voce è "in corso" da più di tre sessioni. O sono tre voci, o è bloccata da una decisione che
  nessuno ha preso (gradino 6).
- Ci sono più voci chiuse in un giorno che commit quel giorno. Si stanno chiudendo senza prova.
- Le specifiche sono di una riga. L'agente le ha scritte per adempiere, non per costruirci sopra;
  inventerà ciò che manca nel momento di costruire.
- La lista ha più di cinquanta voci aperte. Non è un piano, è un inventario di ansie: bisogna dare
  priorità e archiviare.
- Qualcuno chiede perché il sistema fa una certa cosa e la risposta non è in nessuna voce chiusa.
  La documentazione del fatto non si sta scrivendo.
