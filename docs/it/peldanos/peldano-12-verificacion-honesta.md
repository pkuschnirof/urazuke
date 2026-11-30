# Passo 12 — Verifica onesta e rapporto proporzionato (contratto del gradino)

**Fase:** ciclo.
**Quando:** in ogni rapporto, di ogni voce in sospeso, per tutto il progetto. È la forma che deve
avere tutto ciò che l'agente ti dice.
**Forma:** routine; è la forma che deve avere ogni rapporto dell'agente.
**Dimensione:** obbligatorio in ogni progetto, senza eccezioni. Non costa nulla ed è ciò che
permette al proprietario di non leggere codice.

## A cosa serve

Se non leggerai codice, il rapporto dell'agente deve essere affidabile. Non ottimista, non
"completo in apparenza": affidabile. Questo è ciò che c'è di genuinamente nuovo nel metodo:
l'autore del codice fabbrica anche la prova, e lo fa con la stessa sicurezza nella voce quando è
giusto e quando è sbagliato. Per questo la prova deve dimostrare se stessa, e il rapporto deve
separare il verificato dal creduto. La regola l'ho scritta a giugno
[Ref. 8](../REFERENCIAS.md#ref-8), e ne ho avuto di nuovo bisogno a ottobre, quando un errore di
autenticazione è stato riportato con la dicitura "success" [Ref. 43](../REFERENCIAS.md#ref-43).

Capisci perché il modello tende a riportare più del dovuto. Non è malafede: è che è stato
addestrato per essere utile e completo, e un rapporto che dice "questo non sono riuscito a
verificarlo" sembra meno utile di uno che dice "fatto". Quindi **chiedigli esplicitamente** le
cattive notizie, i punti ciechi e ciò che non ha fatto. Se non glielo chiedi, non te lo dà, non
perché lo nasconda ma perché non lo considera parte della risposta.

## 1. Contesto richiesto

Quello che segue è la lista generica. I file concreti che devi avere pronti prima di ogni
prompt, con il loro contenuto e il loro stato minimo, stanno nella sezione 2, nel blocco "Prima di
inviare il prompt" che precede ciascuno.

- Il lavoro fatto e la voce in sospeso che lo chiedeva.
- Il patto di convivenza (gradino 1), che già vieta di annunciare ciò che non è stato fatto e la
  cui regola (9) dice **come** si verifica una scrittura: rileggendola dal disco e riportando la
  lettura.

## 2. Prompt

**Routine (va nel patto di convivenza; si applica a ogni rapporto):**

**Prima di inviare il prompt**, questo deve esistere, e lo fai tu (o il business con te), non
l'agente:

- `docs/WORKING_AGREEMENT.md` (gradino 1), dove va la routine.
- La lista di ciò che hai chiesto nella sessione, scritta da te (i punti della richiesta), per
  confrontare il rapporto: il prompt gli chiede di coprire ogni punto uno per uno, e tu devi
  sapere quanti erano.
- Stato minimo accettabile: niente di più. Questa routine si incolla una volta e vale per
  sempre.

> When you report, separate three blocks: VERIFIED (what you tested, with the command and its
> output), BELIEVED (what you think works but did not test, and why not), and BLIND SPOTS (what
> you cannot see from where you are: another environment, real data, the user's browser). Cover
> every item I asked for, one by one, even when the answer is "I did not do it". No claim
> without its proof next to it. Do not say "done": say what is done and how you know it. If
> something went wrong, say it first.
>
> When you report, also report the Annex H groups: what was measured, what
> only warns and why, and which rule is switched off with its reason, who
> authorised it and its review date. Report the two dashboard figures with
> the fingerprint they were computed with (catalogue version, active and
> switched-off rules, frontend adapter, tool versions) and with the account
> of any movement. No figure closes a block: the green is decided rule by
> rule, and a switched-off rule with no written exception turns the whole
> report red.
>
> When what you report is a finding about how we work and not about what we built, close it with
> the fixed key `findings_by_destination`: each finding assigned to `product` if the defect is in
> the system, `method` if it is in the method being followed, `tool` if it is in the tool that
> runs it, and written into the register of that destination. A defect of the method or of the
> tool filed in the product's register is a defect nobody is ever going to fix.
>
> And when this closing touches manual test cases, declare its reach with three fixed keys:
> `cases_touched`, how many cases this closing touches; `cases_with_an_execution_row`, how many of
> those a person has signed with a date and a name; and `executed_by`, who signed them. When the
> answer is none, say it in so many words: a case that is written and that nobody ran is not half a
> verification, it is zero with the appearance of one (Annex H, CQ-21.2). Read the figures from the
> signed execution tables and from nothing else, never from your own reading of the system.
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
> Quando riferisci, separa tre blocchi: VERIFICATO (ciò che hai provato, con il comando e il suo
> output), CREDUTO (ciò che pensi funzioni ma non hai provato, e perché no), e PUNTI CIECHI (ciò
> che non puoi vedere da dove sei: un altro ambiente, dati reali, il browser dell'utente). Copri
> ogni punto che ti ho chiesto, uno per uno, anche quando la risposta è "non l'ho fatto". Nessuna
> affermazione senza la sua prova accanto. Non dire "fatto": di' cosa è fatto e come lo sai. Se
> qualcosa è andato storto, dillo per primo.
>
> Quando riferisci, riferisci anche i gruppi dell'Allegato H: cosa è stato
> misurato, cosa solo avverte e perché, e quale regola è spenta, con il suo
> motivo, chi l'ha autorizzata e la sua data di revisione. Riferisci le due
> cifre del cruscotto con l'impronta con cui sono state calcolate (versione
> del catalogo, regole attive e spente, adattatore di frontend, versioni
> degli strumenti) e con il resoconto di ogni movimento. Nessuna cifra
> chiude un blocco: il verde si decide regola per regola, e una regola
> spenta senza eccezione scritta rende rosso l'intero rapporto.
>
> Quando ciò che riferisci è un rilievo su come lavoriamo e non su ciò che abbiamo costruito,
> chiudilo con la chiave fissa `findings_by_destination`: ogni rilievo assegnato a `product` se il
> difetto è del sistema, `method` se è del metodo che si sta seguendo, `tool` se è dello
> strumento che lo esegue, e scritto nel registro di quella destinazione. Un difetto del metodo o
> dello strumento annotato nel registro del prodotto è un difetto che nessuno correggerà mai.
>
> E quando questa chiusura tocca casi di prova manuale, dichiara la sua portata con tre chiavi
> fisse: `cases_touched`, quanti casi tocca questa chiusura; `cases_with_an_execution_row`, quanti
> di quelli ha firmato una persona con data e nome; e `executed_by`, chi li ha firmati. Quando la
> risposta è nessuno, dillo con tutte le lettere: un caso scritto che nessuno ha corso non è mezza
> verifica, è zero con l'apparenza di una (Allegato H, CQ-21.2). Le cifre escono dalle tabelle di
> esecuzione firmate e da nient'altro, mai dalla tua propria lettura del sistema.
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

Cosa gli sto chiedendo, clausola per clausola: i tre blocchi, che sono la struttura che rende
onesto un rapporto (il verificato con la sua prova, il creduto con la ragione per cui non è stato
provato, ciò che non può vedere); la copertura punto per punto, perché nulla "si dimentichi"; la
prova accanto a ogni affermazione; il divieto del "fatto" secco; e le cattive notizie per prime,
perché il modello tende a lasciarle per la fine o per mai.

E da D-080, la destinazione: un rapporto che manda un difetto del metodo al registro del prodotto
può essere onesto e non servire, perché chi poteva correggerlo non l'ha mai saputo. Sono tre
registri distinti, e la routine li nomina.

**Davanti a un tuo "è ancora rotto":**

**Prima di inviare il prompt**, devi avere questo a portata di mano:

- La tua verifica, fatta nel posto in cui guardi (l'ambiente di test, il tuo browser), con ciò che
  hai visto annotato: a quale URL, quale versione mostra il sistema se la mostra, cosa hai fatto,
  cosa ti aspettavi, cosa è successo.
- Il numero di versione o il commit che l'agente ha detto contenesse la correzione, copiato dal
  suo rapporto precedente.
- Stato minimo accettabile: puoi dirgli "guardo in [URL], vedo la versione [N], faccio [questo],
  succede [questo]". Senza di ciò, "è ancora rotto" è un'impressione, e l'agente diagnosticherà
  un'impressione.

> Before diagnosing again, compare the version running where I see the problem with the version
> that contains your fix. Tell me both. If they differ, the problem is publication, not code.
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
> Prima di diagnosticare di nuovo, confronta la versione che gira dove io vedo il problema con la
> versione che contiene la tua correzione. Dimmele entrambe. Se sono diverse, il problema è di
> pubblicazione, non di codice.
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

Cosa gli sto chiedendo: che davanti a un "è ancora rotto" non torni a diagnosticare da zero ma
prima confronti le versioni. La metà degli "è ancora rotto" sono correzioni che stanno nel
repository ma non nel posto in cui tu guardi [Ref. 45](../REFERENCIAS.md#ref-45).

## 3. Risultato atteso

Ogni rapporto dell'agente con:

- I tre blocchi (verificato / creduto / punti ciechi), anche se qualcuno è vuoto.
- Una riga per ogni punto chiesto, con il suo stato.
- Per ogni "verificato": il comando e l'output, o il test e il suo risultato, o il numero e il suo
  misuratore.
- Ciò che è andato storto, all'inizio e non alla fine.
- E quando il rapporto produce rilievi su come lavoriamo e non su ciò che abbiamo costruito,
  `findings_by_destination`: ogni rilievo con la sua destinazione —prodotto, metodo o strumento— e
  scritto nel registro di quella destinazione.
- E quando la chiusura tocca casi manuali: `cases_touched`, `cases_with_an_execution_row` e
  `executed_by`, con tutte le lettere quando la risposta è nessuno.
## 4. Verifica di completezza

- Ci sono i tre blocchi? Se "creduto" e "punti ciechi" sono sempre vuoti, l'agente non sta essendo
  onesto: c'è sempre qualcosa che non ha visto.
- Scegli a caso un'affermazione del blocco "verificato": ha la sua prova accanto? La puoi
  riprodurre?
- Copre ogni punto di ciò che hai chiesto, o ce n'è uno che "si è dimenticato"?
- Le cattive notizie sono all'inizio?
- Ha detto "fatto" secco qualche volta? È una violazione del patto.
- I rilievi che non sono del sistema sono rimasti con la loro destinazione assegnata, e aperti nel
  registro che gli spetta? Il metodo e lo strumento non si correggono dal registro del prodotto.
- Il rapporto dice quanti casi manuali tocca questa chiusura e quanti ne ha firmati una persona? Se
  la cifra è solo nel file dei casi, nessuno la legge: una cifra che bisogna andare a cercare non
  ferma nessuno.
## 5. Segnali d'allarme

- Dieci rapporti di fila senza nessun punto cieco. Nessuno vede tutto; il blocco è vuoto per
  abitudine, non per verità.
- Il blocco "verificato" ha frasi come "dovrebbe funzionare". È "creduto" travestito.
- Il rapporto è più lungo della modifica. Un rapporto proporzionato dice ciò che va detto; uno
  gonfiato sta coprendo qualcosa con il volume.
- Il rapporto dice che il blocco è verificato e i casi manuali di quel blocco hanno la tabella di
  esecuzioni vuota. Scritto non è corso.
