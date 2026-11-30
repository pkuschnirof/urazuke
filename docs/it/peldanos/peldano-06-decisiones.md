# Passo 6 — Le decisioni si scrivono accanto al codice (contratto del gradino)

**Fase:** ciclo.
**Quando:** in ogni sessione del ciclo, ogni volta che l'agente si imbatte in una regola di
business non scritta o in una biforcazione che cambia ciò che l'utente vede. Di solito sono due o
tre per blocco. Anche nell'avvio (gradini 0 e 3) e nell'uscita in produzione (14 e 15).
**Forma:** conversazione breve: l'agente rileva che c'è una decisione, chiede, e la lascia
scritta.
**Dimensione:** obbligatorio in ogni progetto. In uno piccolo il registro può essere una tabella
di dieci righe; ciò che conta è che le regole di business abbiano un proprietario.

## A cosa serve

Fa' che ogni regola di business e ogni decisione strutturale abbia proprietario, data e luogo.
Altrimenti, in sei settimane nessuno sa se "approvata più saldo torna in coda" è stata una
decisione del cliente o un'idea dell'agente. Ed evita il peggio: l'agente che inventa regole di
dominio perché gli sono sembrate ragionevoli.

Questo ha una conseguenza che voglio dire ad alta voce: il modello, quando si trova davanti a un
buco nelle regole, **lo riempie**. Non si ferma; completa con ciò che gli sembra più probabile, e
lo fa con la stessa naturalezza con cui scrive il resto. Per questo la routine di questo gradino
non è "scrivi le decisioni" ma "fermati e chiedi quando ne manca una". La seconda è la parte
difficile, ed è ciò che bisogna esigere nel patto. La pratica di lasciare la regola scritta nel
commit, con le mie parole e la data, l'ho imposta alla Mutua [Ref. 29](../REFERENCIAS.md#ref-29),
e quella di congelare le decisioni prima di costruire viene dal mio strumento
[Ref. 5](../REFERENCIAS.md#ref-5).

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- La conversazione con il proprietario: è l'unico contesto. L'agente non può decidere regole di
  business.
- Un luogo concordato dove si scrivono le decisioni: il messaggio del commit, la specifica della
  voce in sospeso, e un registro `docs/DECISIONS.md`.
- E un secondo registro, `docs/ACCEPTED_RISKS.md`, per la classe di decisione che accetta un
  rischio: quello che si accetta, le tue parole, e con che cosa lo veniamo a sapere il giorno in
  cui accade.

## 2. Prompt

**Routine (va nel patto di convivenza):**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/WORKING_AGREEMENT.md` (gradino 1), dove va la routine.
- `docs/DECISIONS.md`, creato anche se vuoto, con il formato nell'intestazione: data, chi ha
  deciso, le parole testuali, la voce in sospeso che la richiedeva. Lo crei tu o lo chiedi
  all'agente nella stessa sessione; ciò che importa è che il luogo concordato esista prima della
  prima decisione.
- Tu, disponibile. Questa routine funziona solo se, quando l'agente si ferma e chiede, qualcuno
  risponde in ore e non in settimane. Se il proprietario del dominio è un'altra persona, concorda
  con lui il canale e il tempo di risposta prima di incollare il prompt.
- Stato minimo accettabile: il registro esiste e c'è qualcuno che decide.

> Whenever implementing something requires a business rule that is not written down, or you
> must choose between two approaches that change what the user sees, stop and ask me, in prose,
> with your recommendation and the alternative. Do not implement the one you prefer. When I
> decide, write the decision with my name and the date in the commit message, in the pending
> item's specification and in `docs/DECISIONS.md`, with the exact words I used. If I do not
> answer and you must move on, implement the most reversible option and mark it "decision by
> omission, pending confirmation", so that I can review it.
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
> Ogni volta che implementare qualcosa richiede una regola di business che non è scritta, o devi
> scegliere tra due approcci che cambiano ciò che l'utente vede, fermati e chiedimelo, in prosa,
> con la tua raccomandazione e l'alternativa. Non implementare quella che preferisci. Quando io
> decido, scrivi la decisione con il mio nome e la data nel messaggio del commit, nella specifica
> della voce in sospeso e in `docs/DECISIONS.md`, con le parole esatte che ho usato. Se non
> rispondo e devi proseguire, implementa l'opzione più reversibile e marcala come "decisione per
> omissione, in attesa di conferma", perché io la riveda.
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

Cosa gli sto chiedendo: che si **fermi** davanti a una regola non scritta o a una biforcazione
visibile; che chieda con raccomandazione e alternativa (perché tu decida in dieci secondi, non in
dieci minuti); che registri la decisione con le tue parole testuali nei tre posti (il commit, la
voce in sospeso, il registro), non con una parafrasi "migliorata"; e, per quando non rispondi,
l'opzione più reversibile marcata come "per omissione", che è ciò che permette di proseguire senza
che la decisione sparisca.

**Di chiusura (ogni decisione):**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- La domanda dell'agente, letta, con la sua raccomandazione e la sua alternativa.
- La tua decisione, consultata con il proprietario del dominio se non sei tu, formulata in una
  frase con le tue parole esatte, quelle che vuoi restino per sempre (saranno nel commit, nella
  voce in sospeso e nel registro), e la data.
- Stato minimo accettabile: la frase è scritta prima di incollare il prompt, non si improvvisa
  nella chat. Una regola parafrasata dopo è una regola diversa.

> Rule: [exact wording]. Decided by me, [date]. Write it down and continue. If what I am
> accepting is a risk -- that something can go wrong and we are going to live with it -- write it
> in `docs/ACCEPTED_RISKS.md` with my exact words and, beside it, what is going to tell somebody
> the day the case happens and where that is looked at. A line in a log somebody reads is enough;
> "we will see it" is not. If the project has accepted no risk yet, say so in that file instead of
> leaving it absent.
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
> Regola: [testo esatto]. Decisa da me, [data]. Annotala e prosegui. Se quello che sto
> accettando è un rischio —che qualcosa può andare male e ci conviveremo—, scrivilo in
> `docs/ACCEPTED_RISKS.md` con le mie parole esatte e, accanto, con che cosa qualcuno lo verrà a
> sapere il giorno in cui il caso accade e dove si guarda. Una riga in un registro che qualcuno
> legge basta; «lo vedremo» no. Se il progetto non ha ancora accettato nessun rischio, dillo in
> quel file invece di lasciarlo assente.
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

Cosa gli sto chiedendo: il formato minimo di una decisione: la regola testuale, chi, quando. Tre
cose; senza una delle tre non è una decisione registrata.

## 3. Risultato atteso

- `docs/ACCEPTED_RISKS.md`: una riga per rischio accettato, con quello che si accetta, le tue
  parole, chi e quando, e —questa è la parte nuova— il meccanismo che avvisa il giorno in cui il
  caso accade e il luogo dove quel meccanismo si guarda. Se non ne hai ancora accettato nessuno, il
  file lo dice: un registro vuoto e un registro che nessuno ha scritto si leggono uguale e sono
  cose opposte.
- `docs/DECISIONS.md`: una riga o un paragrafo per decisione, con data, chi ha deciso, la frase
  testuale, la voce in sospeso o il commit in cui è stata applicata, e se è stata "per omissione".
- Nella specifica di ogni voce in sospeso interessata: la regola con la sua decisione e data.
- In ogni commit che implementa una regola di business: la frase di origine.

## 4. Verifica di completezza

- Apri tre commit che toccano regole di business: ciascuno cita chi ha deciso e quando?
- Ci sono decisioni "per omissione" senza conferma? Confermale o annullale; non lasciarle.
- C'è qualche regola nel sistema che non riconosci come tua? Se c'è, l'agente l'ha inventata: è un
  fallimento del gradino, si scrive come voce in sospeso e si rivede.
- Le frasi sono testuali o "migliorate" dall'agente? Devono essere le tue.

## 5. Segnali d'allarme

- È passata una settimana di lavoro e il registro delle decisioni non è cresciuto. O il lavoro è
  stato puramente meccanico (raro) o l'agente ha deciso da solo.
- Le decisioni registrate sono tutte redatte con lo stesso stile levigato. Sono parafrasi
  dell'agente, non le tue parole.
- Un utente del sistema chiede "perché fa questo?" e nessuno trova la decisione.
