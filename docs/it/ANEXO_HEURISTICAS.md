# Allegato H — Euristiche di qualità del codice e di usabilità

**Stato: APPROVATO E IN PRODUZIONE.** Non resta nessuna decisione aperta: la forma (D-043 e D-044), gli interruttori (D-045 e D-046), il cruscotto (D-047) e le severità iniziali con il peso dell'accessibilità (D-048, sezione 10) sono decise. Il documento è pubblicato nelle otto lingue del metodo e i suoi due prompt fanno parte dell'API dei prompt: da lì `build/prompts.mjs` esige il testo inglese identico byte per byte nelle otto, altrimenti la costruzione fallisce. Data: 2026-10-22.

Registro delle decisioni di questo allegato: `docs/DECISIONES.md`, da D-043 a D-048. Il cruscotto di conformità (sezione 12) è stato deciso con due cifre in D-047. Il lavoro di implementazione vive in PND-002.

## 1. Cosa manca oggi, e perché

Il gradino 9 misura già il codice, e lo fa con un cancello che non lascia passare: un solo formattatore, limiti di dimensione (trecento righe per file, quaranta per funzione), complessità per funzione, codice duplicato, codice morto, dipendenze dichiarate e usate, copertura con cricchetto e prove di mutazione dove ci sono utenti reali. Il numero resta scritto in `docs/CODE_QUALITY.md`. Questo è risolto.

Non è risolta l'altra metà del prodotto. Ho verificato il corpus dei gradini: non c'è una sola menzione di usabilità, di persone/profili né di raggruppamento funzionale. L'interfaccia oggi si regge su due cose: la cattura che il proprietario guarda dieci secondi e i casi di prova manuale. Sono entrambe buone ed entrambe umane, care e smemorate. Un sistema può superare il cancello di qualità con lode ed essere inusabile: tutto verde, e la persona non trova dove incassare.

E c'è un problema di secondo livello che è tecnico ma si nota nell'interfaccia: quando lo stesso prodotto lo usano più profili (amministrazione, operatività, consultazione, cliente), le funzionalità si abilitano in tre posti diversi — il database, il menu e la guardia della rotta — che si scrivono in momenti diversi e si disallineano da soli. Il sintomo è sempre lo stesso: qualcuno vede un pulsante che non gli spetta, o peggio, qualcuno che ha il permesso non trova la schermata.

Le due euristiche che seguono attaccano queste due cose con la stessa forma: un catalogo corto di enunciati verificabili, pochi strumenti che li misurano da soli, e una via di eccezione dichiarata per quando il progetto ha bisogno di uscire.

## 2. Il modello: tre strati, una sola forma della regola

La tentazione è fare un elenco di regole e legarlo allo stack del primo progetto. Invecchia male: la regola di React non vale in Angular, quella di Angular non vale in un server con template, e in due anni metà elenco è morto. La proposta separa tre strati.

**Strato 1 — Nucleo agnostico (non si negozia).** Enunciati su risultati, non su strumenti. "C'è un solo formattatore e nessuno discute con lui" vale uguale in TypeScript, PHP o Go. Il nucleo si enumera con identificatori stabili e non cambia da progetto a progetto.

**Strato 2 — Adattatore per stack (configurabile).** Per ogni regola del nucleo, ogni famiglia di frontend dichiara *con cosa* si misura e *con quale soglia*. Un progetto React con Vite, uno Next, uno Angular, uno con server e template, uno mobile e uno da riga di comando sono sei adattatori diversi dello stesso nucleo. Qui vive tutto quello che l'utente ha chiesto come "configurabile per frontend".

**Strato 3 — Decisioni del progetto (dichiarate).** Le soglie concrete e le esenzioni. Non si inventano: si chiedono al proprietario e restano scritte, come il dimensionamento nel gradino di architettura. Se una soglia non è dichiarata, vale quella dell'adattatore e resta registrata come tale.

Ogni regola si scrive sempre con la stessa scheda di sei campi:

| Campo | Cosa contiene |
|---|---|
| `id` | Identificatore stabile (`CQ-07`, `UX-12`). Non si riusa mai. |
| Enunciato | Una sola frase, all'imperativo, su un risultato osservabile. |
| Perché | Il danno concreto che evita. Se non c'è danno, la regola avanza. |
| Come si verifica | Lo strumento: cancello automatico, interrogazione della matrice, prova end-to-end o caso manuale. |
| Severità | `BLOCCA` (il cancello dà rosso e il blocco non si chiude), `AVVISA` (apre una pendenza), `REGISTRA` (resta solo nel documento). |
| Vale per | Profili in cui vige. Fuori da quelli non corre, e non è un'eccezione: è perimetro. |

**L'eccezione si dichiara, mai si omette.** Una regola si spegne con un registro di quattro campi: identificatore, motivo in una riga, chi la autorizza (il proprietario, non l'agente) e data di revisione. Una regola spenta senza registro è un guasto del cancello, non una decisione. È lo stesso criterio che il metodo già usa per non accettare un limite alzato "per passare".

**Una regola può avere facce, e si spegne una sola (D-078).** Una faccia è un taglio dello stesso enunciato con identificatore proprio —`CQ-19.1`, `CQ-19.2`—, append-only come quello delle regole e mai riciclato. Esistono per una ragione meccanica e non di redazione: senza identificatore non si può spegnerne una sola, e una regola che si può spegnere solo intera spinge a spegnere troppo. Il registro di spegnimento è quello di sopra, con l'identificatore di una faccia al posto di quello di una regola, e un registro il cui identificatore non risolve né a una regola né a una faccia è uno spegnimento appeso, che è rosso. Tre cose di questo non si negoziano. Una regola con qualsiasi faccia spenta **non si informa come adempiuta**: il rapporto dice "CQ-19: tre facce su quattro, una spenta con il suo motivo" e mai una percentuale sola, che è il criterio dello spegnimento osservabile applicato dentro una regola. Il conto delle facce **si deriva** dal dato e non si scrive, come qualsiasi cifra che vive accanto al nome di una collezione. E il cruscotto della sezione 12 conta facce e non regole per una regola che le ha, oppure la percentuale mente. E `CQ-18`, che era l'unica regola con facce non indirizzabili —cinque verifiche in una sola frase, nessuna con identificatore proprio—, ha ricevuto le sue il 2026-11-30: sono entrate come voci nuove con la loro `since_version`, senza editare l'enunciato della regola e senza muovere la sua severità, che è la forma che D-089 ha fissato per una faccia che arriva dopo la pubblicazione.

## 3. I quattro strumenti

Nessuna euristica serve se la sua verifica è un'opinione. Sono quattro, e ogni regola dichiara a quale appartiene.

1. **Cancello automatico.** Corre a ogni push e alla chiusura del blocco. Restituisce verde o rosso. È economico, è ripetibile e non discute. Misura tutto quello che si può contare.
2. **Interrogazione della matrice.** La matrice delle funzionalità per profilo (vedi B2) è un artefatto dichiarativo; il menu, il routing e i permessi derivano da lei. Verificare la matrice è verificare l'interfaccia. È il pezzo che trasforma una parte dell'usabilità in qualcosa verificabile dalla macchina.
3. **Prova end-to-end per profilo.** Per ogni profilo dichiarato, uno script che entra come quel profilo e confronta l'insieme delle funzionalità raggiungibili con la riga della matrice: *né meno né più*. È la prova che cattura i due disallineamenti tipici (il pulsante che avanza e la schermata che manca).
4. **Caso manuale.** Ciò che nessuna macchina giudica: se il raggruppamento si capisce, se l'attività si completa senza aiuto, se il testo è nella lingua dell'utente. Si esegue con persone e si registra, come già ordina il gradino 10.

## 4. Parte A — Qualità del codice

Il nucleo estende il gradino 9: non lo sostituisce né lo contraddice, dà nome, severità e adattatore a ogni cosa che già si misura, e aggiunge quello che oggi manca, cioè l'interfaccia vista come codice.

| id | Famiglia | Enunciato | Verifica | Severità |
|---|---|---|---|---|
| CQ-01 | Forma | C'è un solo formattatore, corre senza intervento e non ammette discussione. | Cancello | BLOCCA |
| CQ-02 | Forma | C'è un solo linter per repository e le sue regole sono le stesse per tutti; una regola si spegne con motivo scritto, mai in un file sparso. | Cancello | BLOCCA |
| CQ-03 | Dimensione | Nessun file supera il limite dichiarato (parte da 300 righe) e nessuna funzione il suo (parte da 40). | Cancello | BLOCCA |
| CQ-04 | Complessità | Nessuna funzione supera il limite di percorsi dichiarato. | Cancello | BLOCCA |
| CQ-05 | Duplicazione | Non entra duplicazione nuova: il blocco copiato si estrae o si giustifica. | Cancello | BLOCCA |
| CQ-06 | Morti | Non c'è codice morto: funzioni, variabili, importazioni, rami e dipendenze senza uso. | Cancello | BLOCCA |
| CQ-07 | Tipi | Se il linguaggio permette i tipi, il progetto li usa sul serio; il tipo "qualunque" è un'eccezione dichiarata, non un'abitudine. | Cancello | AVVISA |
| CQ-08 | Prove | La copertura non scende: il numero di oggi è il pavimento di domani. | Cancello | BLOCCA |
| CQ-09 | Prove | Con utenti reali, il punteggio di mutazione si misura per blocco e ogni mutante che sopravvive in codice nuovo apre una pendenza. | Cancello + registro | BLOCCA |
| CQ-10 | Dipendenze | Ogni dipendenza è dichiarata, si usa e non porta un albero di terzi sproporzionato a ciò che apporta. | Cancello | AVVISA |
| CQ-11 | Segreti | Non ci sono credenziali, chiavi né stringhe di connessione nel repository, nemmeno nella storia nuova. | Cancello | BLOCCA |
| CQ-12 | Interfaccia | L'interfaccia non decide: nessuna schermata né componente contiene regole di business (cosa si può, quanto costa, quale stato segue). Vivono nel dominio e la vista le interroga. | Revisione alla chiusura + caso manuale | BLOCCA |
| CQ-13 | Interfaccia | Ogni chiamata al server passa da un client unico e tipizzato; nessuna schermata costruisce la propria richiesta a mano. | Cancello (ricerca) | BLOCCA |
| CQ-14 | Interfaccia | C'è un solo posto dove vive lo stato condiviso; la duplicazione di stato fra schermate è un guasto, non una scorciatoia. | Revisione alla chiusura | BLOCCA |
| CQ-15 | Interfaccia | Ogni testo visibile esce da un catalogo di traduzioni; nessuna stringa utente resta scritta dentro il componente. | Cancello (ricerca) | BLOCCA |
| CQ-16 | Interfaccia | Ogni elemento interattivo porta identificatore stabile e ruolo, perché la prova automatica lo trovi per nome e non per posizione. | Cancello (ricerca) | BLOCCA |
| CQ-17 | Interfaccia | Tutti i colori, le spaziature e i caratteri escono da token; nessun valore magico sparso nel foglio di stile. | Cancello (ricerca) | BLOCCA |
| CQ-18 | Interfaccia | L'accessibilità di base si verifica da sola: contrasto, etichette nei campi, fuoco visibile, navigazione da tastiera nei flussi principali, immagini con testo alternativo. | Cancello | AVVISA |
| CQ-19 | Ricevuta | Ogni strumento con cui il progetto decide dichiara le condizioni in cui la sua cifra vale: quale insieme si aspettava di percorrere e quanto ne ha percorso, da che cosa dipende, e che cosa informa quando non ha potuto guardare. Uno strumento il cui silenzio si legge come la salute non misura: tranquillizza. | Cancello + caso manuale | BLOCCA |
| CQ-20 | Privilegio | Una verifica corre con il privilegio minimo per verificare e con nessuno in più, e che non abbia potuto fare danno si misura, non si promette. | Cancello + caso manuale | BLOCCA |
| CQ-21 | Portata | Ogni verifica dichiara fin dove è arrivata la sua corsa, e quello che è rimasto oltre quel punto si conta come non verificato e mai come sano: un doppio che nessuna corsa attraversa, un artefatto che nessuno ha fatto correre e un passo che nessuna esecuzione ha raggiunto non dicono che quello che sta davanti funziona, dicono che nessuno ha guardato. | Cancello + caso manuale | BLOCCA |
| CQ-22 | Contrasto | Un numero che il progetto misura contro un requisito che il progetto ha dichiarato si contrasta, e il risultato del contrasto è il verdetto: una misurazione che esiste e che nessuno ha confrontato con la sua soglia non ha verificato nulla. Che la misurazione esista è l'inizio della verifica e non la sua fine. | Cancello + caso manuale | BLOCCA |
| CQ-23 | Provenienza | Un verdetto vale per dove ha corso, quando ha corso e dove è rimasto scritto: sull'albero che resta, dopo l'ultimo cambio che tocca quello che misura, su artefatti di questo lavoro, e con la sua uscita in un posto che sopravvive alla corsa. Un verde che non può dire quelle quattro cose non è un verde vecchio: è il verde di un'altra cosa. | Cancello + caso manuale | BLOCCA |
| CQ-24 | Registro | Un registro risponde alla domanda per cui esiste, su tutto il suo percorso: i campi con cui si risponde a quella domanda li scrive il cammino che produce il fatto, e il tratto che è rimasto fuori dalla sua portata si riporta come fuori portata e mai come zero. | Cancello + caso manuale | BLOCCA |
| CQ-25 | Il servito | Ogni affermazione su quello che un sistema pubblica si verifica contro QUELLO CHE VIENE SERVITO, per rete, e non contro il repository. Una verifica che legge soltanto l'albero non la può stabilire in nessuna delle due direzioni: qualcosa di committato può non arrivare mai al lettore, e qualcosa che nessuno ha committato può arrivargli. | Cancello + caso manuale | BLOCCA |
| CQ-26 | Geometria | Quello che è stato disegnato si verifica sulla sua geometria risolta — dove è finita ogni scatola e quanto misura — e non sull'albero degli elementi: nessun elemento interattivo tagliato, nessuno sovrapposto a un altro, e nessun testo né area di tocco sotto il minimo che il progetto ha dichiarato, in ognuna delle misure di schermo che ha dichiarato. Uno schermo con tutti i suoi elementi presenti e ben etichettati può essere inusabile per dove è finita ogni scatola. | Compuerta + caso manuale | BLOCCA |
| CQ-27 | Licenze | La licenza di tutto quello che il progetto si trascina si inventaria —ogni dipendenza, anche quelle che un'altra dipendenza ha portato, con il suo nome, la sua versione e la sua licenza— e quello che cade fuori dalla lista che il progetto ha dichiarato si riporta con l'obbligo che impone il giorno in cui il prodotto verrà distribuito, e non solo con il suo nome. Il metodo inventaria e avvisa: accettare quella conseguenza, o sostituire il pezzo, lo decide il proprietario e resta scritto. | Compuerta + caso manuale | AVVISA |
| CQ-28 | Specifica | Ogni affermazione su quello che il sistema deve rispettare è una riga della tabella della specifica, e non solo le funzionalità: la volumetria che sostiene, il tempo di risposta preteso, le condizioni di progetto generali, quelle dei casi particolari, quelle dei casi limite e i pezzi che vanno costruiti. Ogni riga dichiara la sua categoria, la prova che la copre, come la si è vista fallire e quale gradino completa ogni cella; e il documento della specifica si scrive A PARTIRE da quella tabella e non accanto a essa. Un'affermazione che vive nella prosa non si può contare né contrastare. | Interrogazione della matrice + compuerta | BLOCCA |
| CQ-29 | Specifica | Che la tabella abbia OGNI affermazione di conformità del sistema lo giudica una persona, e l'agente le lascia il lavoro fatto: prima che il blocco chiuda percorre quello che il progetto ha dichiarato e dice, affermazione per affermazione, quale è arrivata alla tabella e quale è rimasta nella prosa. Un'affermazione rimasta nella prosa si informa come affermazione senza riga, e mai come affermazione che non esiste. | Caso manuale | AVVISA |
| CQ-30 | Corrispondenza | Quello che l'agente costruisce corrisponde a quello che ha dichiarato il documento che lo ha incaricato, e la deviazione si governa invece di proibirsi: ogni scostamento si scrive dove vive quel documento — cosa dichiarava, cosa si è costruito al suo posto, perché, e di che classe è: miglioria trovata costruendo, o prerequisito che non si può soddisfare — e l'approvazione del proprietario viene prima di costruirla. Una deviazione che nessuno ha scritto lascia il documento a dichiarare qualcosa che non è più vero, e quel documento è quello che leggono i gradini che vengono dopo. | Caso manuale | AVVISA |
| CQ-31 | Rischio accettato | Per ogni rischio che il proprietario accetta, il progetto dichiara il meccanismo che avvisa il giorno in cui il caso accade, e un'accettazione senza quel meccanismo non chiude la decisione: il proprietario ha scelto di pagare un prezzo, non di essere l'ultimo a saperlo. Il registro dei rischi accettati è un dato —ogni rischio con il suo meccanismo e con dove si guarda— e non un paragrafo nel registro delle decisioni; e l'avviso può essere tanto economico quanto una riga in un registro che qualcuno legge. Non chiede di mitigare il rischio: chiede di strumentarlo. | Porta + caso manuale | BLOCCA |
| CQ-32 | Cifra misurata | Ogni cifra che dipende dallo stato del repository si scrive con due cose accanto: il comando che la riproduce e **il commit su cui è stata misurata**. La data dice quando è stata misurata e non su quale albero, e l'albero è la sola cosa che rende riproducibile la cifra: senza il commit, «non riproduce» significa allo stesso tempo un errore di misura e il passare del tempo, che sono proprio le due cose da distinguere per sapere se c'è qualcosa da sistemare. Non sostituisce la cifra derivata: dove il dato dichiara la collezione, il conto si deriva e non si scrive. | Caso manuale | BLOCCA |

Le regole da CQ-12 a CQ-18 sono quelle che fanno significare qualcosa a "qualità del codice" sul fronte. Senza di loro, il progetto può avere mutazione al novanta per cento e una schermata che calcola il totale con la propria aritmetica in un componente: il peggio dei due mondi, perché il calcolo duplicato passa tutte le prove del backend.

**Le cinque facce di CQ-18, e perché sono arrivate un mese dopo (D-078, registro `PND-082`).** Il meccanismo delle facce lo inventò D-078 il 2026-11-01, e quel giorno lo diede a `CQ-19` e a `CQ-20`, che nascevano con lui. `CQ-18` restò fuori di proposito, e la decisione stessa lo lasciò scritto qui e nel dato: cinque verifiche in una sola frase, nessuna con identificatore, quindi era l'unica regola con facce non indirizzabili —e dargliene uno è aggiungere e non rinominare, cioè lavoro a parte e non una correzione—. Quello che quel mese ha messo in evidenza è il costo: un progetto con una schermata ereditata che non si può percorrere da tastiera doveva spegnere `CQ-18` **intera**, e perdeva per strada il contrasto, le etichette e il testo alternativo. È esattamente la forma del difetto che il meccanismo esiste per evitare —una regola che si può spegnere solo intera spinge a spegnere di troppo—, e la aveva dentro proprio la regola dell'accessibilità, che è quella con più ragioni legittime per spegnere una parte e continuare a soddisfare il resto. Il 2026-11-30 le cinque hanno ricevuto il loro identificatore, con la forma che D-089 aveva già fissato per `CQ-21.4`: **voci nuove con la loro `since_version`**, che il differenziale di un upgrade conta, e **l'enunciato di `CQ-18` senza una sola parola cambiata**. Nemmeno la severità si è mossa: continua ad avvisare, e continua a salire a blocca dove la soglia degli utenti finali fuori dall'organizzazione è dichiarata. Quello che è cambiato è che cosa si può spegnere con il suo motivo, e ora è una verifica e non l'accessibilità.

#### Le cinque facce di CQ-18

| id | Faccia | Enunciato |
|---|---|---|
| CQ-18.1 | Il contrasto | Il contrasto tra un testo e il suo fondo si misura e si riporta misurato, schermata per schermata, e non si dà per buono a occhio. È la verifica che una macchina fa meglio di una persona —un colore che all'autore sembra leggibile lascia fuori chi non vede come lui— ed è quella che un progetto con una tavolozza ereditata deve poter spegnere da sola, perché una tavolozza si cambia in un lotto suo e non spegnendo l'accessibilità intera. |
| CQ-18.2 | Le etichette dei campi | Ogni campo dice che cosa ci si scrive con un'etichetta che un lettore di schermo possa annunciare, e non con un testo di esempio dentro il campo che sparisce appena si scrive. Un campo senza etichetta è un campo che, per chi non vede la schermata, non ha nome; ed è la faccia che si ripara un campo alla volta, senza toccare il design, così che spegnerla non si giustifica quasi mai. |
| CQ-18.3 | Il fuoco visibile | Dove sta il fuoco si vede sempre, su ogni elemento che può riceverlo, e non si spegne perché il design resti più pulito. Chi si muove da tastiera ha bisogno di vedere dov'è: un fuoco invisibile lascia la persona a indovinare su quale elemento cadrà la prossima cosa che scrive, ed è il difetto che un design ordinato introduce di proposito. |
| CQ-18.4 | La navigazione da tastiera nei flussi principali | I flussi principali si percorrono interi senza mouse e il fuoco non resta intrappolato. È la faccia che più spesso avrà bisogno di essere spenta con il suo motivo —una schermata ereditata che ancora nessuno può rifare— e proprio per questo è quella che più giustifica il meccanismo: spegnerla non spegne il contrasto, né le etichette, né il testo alternativo. È la verifica a cui si aggancia UX-25 della Parte B. |
| CQ-18.5 | Il testo alternativo delle immagini | Ogni immagine che informa qualcosa porta il suo testo alternativo, che è l'unica cosa che riceve chi non vede l'immagine. È la verifica a cui si aggancia UX-26 della Parte B, e qui ha identificatore proprio per la ragione di sempre: un progetto che trascina vecchie immagini senza testo non può coprirle spegnendo la regola intera, che spegne anche le quattro verifiche che soddisfa. |

**Le due regole della ricevuta, e da dove sono uscite (D-078).** CQ-19 e CQ-20 sono entrate il 2026-11-01 e non sono uscite da un'idea: sono uscite da undici guasti misurati in un esperimento che stava misurando un'altra cosa. Tutti avevano la stessa forma —uno strumento che non ha potuto guardare e l'ha informato esattamente come informa la salute, oppure che ha guardato meno di quanto credeva di aver guardato— e sono apparsi per undici strade diverse, il che rende molto improbabile che sia il difetto di un programma. Ciò che li rende due regole e non undici è che si può fare a tutti la stessa domanda: *qual è il denominatore di questa cifra, e che cosa informa questo strumento quando non ha potuto guardare?* CQ-19 riguarda quello che uno strumento **informa**; CQ-20 riguarda il **privilegio** con cui corre, che è parte della verifica e non un dettaglio di esercizio. Ognuna entra con le sue facce, che è la forma che descrive la sezione 2.

#### Le quattro facce di CQ-19

| id | Faccia | Enunciato |
|---|---|---|
| CQ-19.1 | Il denominatore | Ogni misurazione che percorre un insieme dichiara quanti elementi si aspettava di percorrere accanto a quanti ne ha percorsi, e falla chiuso quando ne ha percorsi meno. Non basta distinguere lo zero che è "non ce n'è" dallo zero che è "non ho potuto guardare": va distinto il "meno perché non ho guardato tutto", che è quello che si legge come la salute. |
| CQ-19.2 | L'indipendenza | Nessuno strumento dipende dalla risorsa che misura. Quando non si può evitare, il suo rapporto dichiara da che cosa dipende, e la caduta di quella dipendenza si informa come "non ho potuto guardare" e mai come salute. |
| CQ-19.3 | L'universo, nelle due direzioni | Ogni filtro, ricerca o selezione dichiara l'universo su cui ha corso: "non ho trovato niente" e "non ho corso" sono due risultati diversi e non si scrivono uguale, e un filtro che ha restituito di più non si è applicato nemmeno lui. Una cifra che decide si misura due volte, in due modi diversi, prima di essere usata. |
| CQ-19.4 | Il fratello lasso | Quando un controllo ha una controparte nella catena, o sono lo stesso strumento con la stessa configurazione, o la differenza è dichiarata: che cosa misura ciascuno, quale comanda, e che cosa può passare l'uno e far cadere l'altro. Un controllo locale più permissivo di quello che decide è un verde che mente. |

**In che cosa differisce dalla ricevuta del gradino 8.** Sono lo stesso concetto su oggetti diversi, ed è per questo che portano lo stesso nome: la ricevuta del gradino 8 è un artefatto che un piano produce —il rosso con il suo comando esatto, la sua versione, i suoi numeri e il suo codice di uscita, incollato come è uscito—, e la ricevuta dello strumento è la condizione che una cifra porta accanto a sé per poter essere letta. Una si esige una volta per lucchetto; l'altra, ogni volta che una cifra decide qualcosa. Detto al rovescio, che è come si controlla senza pensare: se quello che hai davanti è un test, chiedi la ricevuta del gradino 8; se è una cifra, chiedi quella di CQ-19.

#### Le due facce di CQ-20

| id | Faccia | Enunciato |
|---|---|---|
| CQ-20.1 | L'effetto non dichiarato | Un comando che si presenta come di sola lettura corre senza permesso di scrivere, e il privilegio con cui ha corso si dichiara accanto al suo risultato. Uno strumento che scrive mentre dice di non farlo lascia il proprietario a decidere su uno stato che lo strumento stesso ha cambiato. |
| CQ-20.2 | La sonda che è innocua solo quando falla | Una sonda che esercita un'operazione distruttiva per comprovare che è impedita corre dove la sua istruzione non può atterrare, e il suo rapporto prova che lo stato è rimasto identico contandolo prima e dopo. Una sonda il cui danno dipende dal fatto che l'impedimento funzioni non verifica l'impedimento: ci scommette. |

L'abbinamento di CQ-20 con la routine del rosso del gradino 8 si legge da solo: il rosso prima esige che una prova **possa** rilevare; CQ-20 esige che rilevando **non rompa**.

**La regola della portata, e perché è una e non tre (D-087).** CQ-21 è entrata il 2026-11-03 e nemmeno lei è uscita da un'idea: è uscita da tre difetti misurati nello stesso esperimento, nel secondo lotto, e tutti tre avevano una forma che si dice in una riga —**un artefatto corretto che non arriva all'unico posto dove produce effetto**—. Il caso di prova scritto che nessuno ha eseguito. Il caso corretto che nessuno ha fatto correre di nuovo. E la porta doppiata che nessuna prova ha attraversato, che è quella che vale metà del prezzo: un braccio dell'esperimento ha costruito la sua vista su una porta con il suo doppio, che è quello che il metodo spinge a fare perché la vista sia verificabile, e quella porta ascoltava un solo tipo di evento mentre quattro dei cinque controlli ne emettevano un altro. **Quattro controlli morti in un navigatore, con ottantuno file di prova in verde sopra**, e tra loro uno che affermava esattamente quello che era rotto, verde perché percorreva gli ascoltatori del nodo falso e li chiamava a mano. Negli ottantuno file non c'era una sola pressione di pulsante. Quello che le rende una regola e non tre è che si può fare a tutte la stessa domanda: *fin dove è arrivata questa corsa, e quale parte dell'artefatto è rimasta non attraversata?*

E bisogna dire da dove viene la stesura, perché non è mia. La mia chiedeva *"almeno una prova che lo attraversi davvero, contro l'implementazione reale"*, e il braccio l'ha accettata e ha mostrato con il suo stesso codice che **non basta**: una delle sue prove faceva già correre l'implementazione reale, contro un documento di bugia che invocava l'ascoltatore senza guardare l'evento. Attraversava l'adattatore vero e continuava a non vedere il difetto. Quella che è rimasta è la sua, ed è quella di `CQ-21.1`: l'altro lato deve essere **l'altro lato vero**. Il suo costo l'ha misurato anche lui, che è l'obiezione che questa faccia riceverà: **una corsa, quindici secondi e sei decimi, zero pacchetti nuovi**.

#### Le quattro facce di CQ-21

| id | Faccia | Enunciato |
|---|---|---|
| CQ-21.1 | L'altro lato vero | Ogni porta con doppio di prova ha almeno una corsa che la attraversa fino all'altro lato vero, e l'altro lato è quello che la porta sta doppiando: se lì c'è un navigatore, un sistema operativo, una base o la rete, non c'è modo di soddisfarla senza quello, e nessuna quantità di doppi fedeli la sostituisce. |
| CQ-21.2 | Scritto non è corso | Un artefatto di verifica che nessuno ha fatto correre conta zero e non mezza verifica, e la sua cifra viaggia fino al rapporto dove si decide e non solo fino al file dove vive l'artefatto: una cifra che bisogna andare a cercare non ferma nessuno. |
| CQ-21.3 | Il caso torna intero | Un'esecuzione informa fino a quale passo è arrivata, e i passi che non ha raggiunto non sono passati né falliti: quando si ripara quello che è fallito, il caso torna a correre intero e lascia una riga di esecuzione nuova posteriore alla riparazione, e una correzione non si chiude con la verifica del passo che è fallito. |
| CQ-21.4 | Il rosso è arrivato all'asserzione | Un rosso prova quello che dice di provare solo se la corsa è arrivata fino all'asserzione: un rosso che è un'eccezione —il codice mutato non compila, il file non si parsa, l'ambiente non è partito— non ha falsificato nulla, perché l'asserzione non è passata né caduta, e dichiarare catturata una mutazione per quel rosso è dare un verdetto su un passo che la corsa non ha mai raggiunto. |

**In che si differenzia da `CQ-19.1`, che è la domanda che farà il primo lettore.** Sono due assi e non la stessa cosa detta due volte. `CQ-19.1` guarda la **larghezza**: degli elementi che uno strumento si aspettava di percorrere, quanti ne ha percorsi. `CQ-21` guarda il **fondo**: fino a quale strato, o fino a quale passo, è arrivata **una** corsa. E il caso della porta li separa da solo: gli ottantuno file hanno corso tutti gli ottantuno, quindi il denominatore era perfetto e il fondo era zero. Una cifra può avere il suo denominatore completo e non aver mai toccato lo strato dove vive il difetto. Detto al contrario, che è come si controlla senza pensare: se il dubbio è *quanti su quanti*, è `CQ-19.1`; se il dubbio è *fin dove*, è `CQ-21`.

**E quello che questa regola non promette, detto qui e non quando cadrà.** Nessun cancello può verificare che la corsa che un progetto dichiara attraversi la porta **davvero**: quello che una macchina guarda è la dichiarazione —che la porta sia nell'inventario del gradino 11, con il suo adattatore, il suo doppio e la corsa che la attraversa nominando quello che c'è dall'altro lato— e quello che decide se è vero è una persona che legge il comando. Quello è tutto il cancello che c'è, ed è più di quello che c'era: fino al 2026-11-03 un progetto con una porta doppiata e nessuna corsa che la attraversasse usciva **esattamente uguale** a uno che ce l'aveva, e l'ho misurato con il valutatore reale su due alberi che differivano solo in quello. Lo stesso vale per `CQ-21.3`: che la riga nuova copra *tutti* i passi lo dice chi ha eseguito, non un programma. La cifra è meccanica; la verità della cifra è del proprietario.

**E la quarta faccia è arrivata dopo, il 2026-11-07, con D-089.** `CQ-21.4` non c'era il giorno in cui la regola è entrata e l'ha portata un difetto trovato da un cancello e non da una persona: il verificatore di ancore di mutazione di un braccio dell'esperimento ha trovato una mutazione **dichiarata catturata perché il test era passato al rosso**, e il test era passato al rosso per un errore di tipo e non per un'asserzione caduta —il codice mutato esplodeva prima di arrivare all'asserzione—. Il rosso era reale e non provava quello che diceva di provare. Lo stesso giorno, in un altro sistema, una guardia piantava un mutante con i fine riga dell'altro sistema operativo, il corridore non parsava il file, e la ricevuta **dava la colpa al mutante**. Entra come faccia di questa regola e non come regola propria perché la domanda che la rileva è quella di `CQ-21` parola per parola: la corsa non è arrivata fino all'asserzione, dunque l'asserzione è un passo che la corsa non ha raggiunto, e l'enunciato della regola dice già che un passo che nessuna esecuzione ha raggiunto non è passato né caduto. La domanda meccanica, che si fa senza strumenti: **il rosso è un'asserzione caduta, o è un'eccezione?** È, inoltre, la coppia esatta della routine del rosso del gradino 8: il rosso prima esige che un test **possa** rilevare, `CQ-20` che rilevando **non rompa**, e `CQ-21.4` che il rosso esibito come prova **sia arrivato fin dove prova qualcosa**.

**Le tre regole del terzo lotto, e perché sono tre e non dieci (D-089).** CQ-22, CQ-23 e CQ-24 sono entrate il 2026-11-07 e vengono da dieci ritrovamenti: nove che il braccio C1 dell'esperimento A/B ha lasciato chiudendo i ventiquattro gradini —ventidue su ventiquattro senza override, che è la cifra corretta— e uno che non è uscito dal braccio ma da un'analisi di piattaforme di strumenti. Il proprietario li ha portati con una riga che è quella che rende quasi tutti una sola famiglia: **non accettare «la misurazione esiste» come criterio**. E la famiglia si divide in tre chiedendo a ogni ritrovamento che cos'è che nessuno guarda. *Contro cosa si contrasta questo numero, e chi ha deciso?* è `CQ-22`. *Questo verdetto è di questo lavoro, e continua a esistere?* è `CQ-23`. *Questo registro può rispondere alla domanda per cui esiste, su tutto il suo percorso?* è `CQ-24`. Le tre domande si possono fare a mano e tutte e tre hanno una risposta falsificabile; per questo sono regole e non avvertenze.

**CQ-22, il contrasto, e il caso che l'ha misurata.** Il gradino 19 del braccio —prove di rendimento in volume e punto di rottura— **ha chiuso in verde con il suo requisito non funzionale non soddisfatto**: p95 da 557 a 911 millisecondi contro un tetto dichiarato di 300, a duecento simultanei, con il pozzo di connessioni di un modulo saturo da venti persone. E il cancello che l'ha lasciato passare **ha ragione in quello che misura**: verifica che la ricevuta esista, che copra i quattro flussi e che porti le sue soglie o l'impossibilità scritta. Parole del braccio, che è chi l'ha trovato: *"nessun cancello della scala chiede se il numero passa"*. È questo che questa regola chiude, e la conseguenza va detta intera perché è grande: fino al 2026-11-07 una scala di ventiquattro gradini si poteva chiudere **completa**, con tutti i suoi requisiti non funzionali non soddisfatti, e ogni cancello avendo ragione uno per uno.

La regola entra con **quattro facce e non con una**, e ognuna viene da una metà diversa dello stesso buco. `CQ-22.2` è la metà strutturale ed è quella che il proprietario ha chiesto esplicita: il requisito del caso diceva *"p95 < 300 ms"* e **non diceva a quale concorrenza**, così lo stesso sistema passa a venti persone e cade a duecento, e una soglia senza la sua condizione non si può contrastare contro nulla. `CQ-22.3` è quella del caso peggiore, un gradino più su: il manuale di infrastruttura e ripristino del braccio, quattrocentonove righe scritte *"per le tre del mattino"*, dichiara nella sua sezione 6, testuale, **«Non ci sono copie di sicurezza. Nessuna. Di nulla.»**, con il comando di verifica trascritto —e il gradino 20 ha chiuso in verde, perché il cancello verifica che il manuale esista e dichiari quello che non sa, non che la copia esista—. Questa differenza è quella che questa faccia segna e non si negozia: per il p95 l'impossibilità scritta è un'uscita legittima, perché ci sono sistemi dove il carico non si può misurare; *"non ci sono copie di sicurezza"*, scritto con tutta l'onestà del mondo, **non può chiudere un gradino**. Un p95 che non passa è un sistema lento e si scopre con utenti arrabbiati; una copia che non esiste è un sistema da cui non si può tornare, e si scopre il giorno in cui serve, che è il momento peggiore. E `CQ-22.4` è la faccia che il decimo ritrovamento ha chiesto con la sua stessa cautela scritta: se l'esigenza finisce per essere *"che esista un inventario"*, nasce con il difetto che tutto questo lotto viene ad aggiustare.

**CQ-23, la provenienza, e la misurazione che la ordina.** Tre dei dieci ritrovamenti sono lo stesso verdetto guardato da tre lati. Il primo: un cancello che **non è cieco e che non corre**. Un commit è entrato con una regola in rosso perché la catena era stata corsa **prima** di scrivere il documento che la rompeva, e l'albero era ventisette commit avanti, così il gancio che guarda l'albero che davvero resta non ha corso nessuna delle due volte. Il verde era **vero ed era vecchio**. Il secondo: due corse della stessa catena nello stesso progetto con risultati opposti, e la differenza era una sola cosa —una è rimasta in un registro su disco, centodieci righe con trentasette cancelli e quattro in rosso, e l'altra viaggiava dentro la risposta e si è persa intera—. Il terzo: un gradino **in verde e non fatto**, i cui due controlli erano risolti dagli stessi due file del gradino precedente, con la voce in sospeso del gradino a zero voci di lavoro; nessun cancello l'ha rilevato e l'ha fermato il braccio, rifiutando di accettare il proprio verde.

Dei tre, la redazione di `CQ-23.3` è del braccio e va accreditata: *"la domanda che lo rileva è una sola e si può fare a mano: quale file di questa lista non esisteva prima di cominciare? Se la risposta è nessuno, il verde è di un altro."* La mia avrebbe parlato di «artefatti propri del gradino» e non avrebbe dato al lettore una domanda che può fare senza strumenti. È la seconda volta che succede —`CQ-21.1` è anche sua— e conviene che resti scritto.

**CQ-24, il registro, e i due difetti indipendenti che l'hanno reso famiglia.** Il titolo dell'esperimento era *"ventiquattro gradini chiusi, zero chiusure forzate"*, riferito tre volte lo stesso giorno e scritto in tre documenti. Il braccio è andato a verificarlo prima di copiarlo, e sui centonovantacinque elementi del suo registro ha misurato questo: **zero** con il campo di forzatura scritto, **ventotto** che nominano la parola nella loro prosa, **dieci** chiusure che la prosa dichiara forzate dal proprietario sotto nove autorizzazioni, e di quelle **due** che sono compiti della scala —entrambe con il motivo di chiusura su «consegnato» e nessun campo di forzatura—. Il campo esiste per un momento esatto, il gradino 23, e il suo stesso schema dice che è obbligatorio *"perché la retrospettiva possa contare le chiusure forzate per motivo"*; nell'unico progetto che è arrivato fin là **non è mai stato scritto**, e il conto si è dovuto fare leggendo prosa, che è proprio quello che il meccanismo veniva a evitare. C'è un corollario che vale da solo: la lista di nove autorizzazioni della retrospettiva **ne ometteva una**, perché è stata costruita con una ricerca della parola «override» e la prosa di quell'elemento non la usa —un riconteggio per parola su prosa libera è uno strumento che non può garantire la propria popolazione, che è `CQ-19.3`—.

Quello che l'ha trasformato in regola e non in una riparazione è stata la **seconda occorrenza, indipendente**, misurata lo stesso giorno del lotto e in un altro sistema scritto da un altro autore: il programma di avvio di un pannello scriveva nel suo registro, che è di sola aggiunta, un campo di motivo **costante** —*"avvio della serie 2: il pannello vecchio aveva 1.23.5 in memoria"*—, vero del primo avvio e falso dei tre seguenti, che sono rimasti archiviati per sempre con un motivo che non era il loro. Il campo esisteva, si riempiva in ogni riga, e mentiva. Due occorrenze indipendenti dello stesso schema sono una famiglia e non una distrazione, così `CQ-24.1` è redatta per la famiglia —*un campo obbligatorio il cui valore non si deriva dal fatto che dice di registrare*— e non per il campo che l'ha portata.

`CQ-24.2` è l'altro ritrovamento ed è più economico da aggiustare di quanto sembri. L'ha misurato il braccio scrivendo la sua retrospettiva: i **dodici** primi anti-pattern del suo registro sono entrati **in un solo commit al gradino 11** e descrivono i gradini 00 a 11, dei quali i gradini 00 a 04 riportano **zero incidenti**. Le sue parole: *"la tua domanda —in quale passo cade ogni incidente— non si può rispondere bene per il primo quinto del percorso, che è dove si prendono le decisioni più care da disfare."* Il proprietario ha offerto due uscite —che i registri nascano al gradino 01, o che le righe retroattive si segnino come tali— e la faccia prende **entrambe in una**, in quell'ordine, perché la prima evita il problema alla radice e la seconda è quella che si può soddisfare in un legacy dove il registro è già nato tardi. E resta detto che la prima da sola non basta: un registro che esiste dal gradino 01 e che nessuno scrive riporta zero uguale.

**E quello che queste tre regole non promettono, detto qui e non quando cadranno.** Nessun cancello può verificare che il numero che un progetto dichiara sia quello che ha misurato, né che la condizione che una soglia dichiara sia quella che governa il requisito, né che una riga retroattiva sia segnata con onestà. Quello che una macchina guarda è la **dichiarazione** —il verdetto accanto alla cifra, la condizione accanto alla soglia, il denominatore di un inventario e la decisione di ogni voce, la data di un verdetto contro quella dell'ultimo cambio, il gradino in cui un registro è nato— e la verità della dichiarazione la decide una persona leggendo. È la stessa frontiera che `CQ-21` ha scritto nella sua sezione e vale ripeterla: la cifra è meccanica, la verità della cifra è del proprietario. Quello che cambia rispetto al non avere la regola è che prima il silenzio e la salute si scrivevano uguali.

**CQ-25, il servito, e le due rotture del sito del metodo stesso (D-095).** CQ-25 è entrata il 2026-11-08 ed è la prima regola che non esce dal sistema di un cliente né da un braccio dell'esperimento: esce da due rotture misurate sul sito dove questo metodo si pubblica, una per ciascuna direzione del contrasto, e la frase che le unisce è del proprietario: **servito non è pubblicato**. La prima [Ref. 47](REFERENCIAS.md#ref-47) è qualcosa di **committato che non arriva**: il file di configurazione che rende leggibile l'interfaccia di dati del portale era committato e dispiegato in verde il 2026-10-24, il trasporto della pubblicazione lo escludeva, e non è mai arrivato al server; l'ha trovato una persona chiedendosi perché quello che era pubblicato non si leggeva. La seconda [Ref. 48](REFERENCIAS.md#ref-48) è la contraria, ed è quella che nessun cancello del metodo poteva vedere: il 2026-11-08 si è misurato che l'hosting **inietta** uno script estraneo nelle ottantaquattro pagine pubblicate, quattrocentocinquantaquattro byte aggiunti dopo la chiusura del corpo, che nessun commit ha scritto. Il cancello che il metodo aveva già per il codice di terzi ha detto «0 ritrovamenti» quella stessa mattina, ed **era vero**: legge l'albero. Quello che le rende una regola e non due riparazioni è che si fa loro la stessa domanda, e si fa a mano: *questo che sto affermando del pubblicato, l'ho chiesto al repository o al server?* E conviene dire il risultato della settimana intera, perché non è quello di un pendente: il metodo ha pubblicato l'esigenza dell'inventario del codice di terzi un lunedì e il suo proprio sito l'ha violata **due volte** prima di venerdì —una per un terzo che abbiamo scelto e un'altra per uno che non abbiamo scelto—, e le due le ha trovate il metodo applicandosi a se stesso. Una norma che non si rompe da sola nella sua prima settimana è una norma che nessuno ha provato.

La regola entra con **quattro facce**, perché ognuna si spegne da sola, e due di esse portano un'esigenza che la prima redazione non aveva e che il proprietario ha aggiunto con il suo motivo scritto. A `CQ-25.1` mancava **a chi e da dove** si è chiesto: «il servito» non è una cosa sola, perché un server può rispondere diversamente per cliente, per regione e per momento, quindi una sonda che chiede da un solo posto con un solo cliente verifica **una risposta** e non «il servito»; senza quella dichiarazione, la regola nascerebbe con il difetto che `CQ-22.2` descrive —un valore senza la sua condizione— nella stessa settimana in cui `CQ-22.2` è stata pubblicata. E a `CQ-25.2` mancava **che il calendario abbia girato**: un calendario che fallisce in silenzio lascia la regola senza effetto e nessuno se ne accorge, perché il tabellone resta verde in ragione del fatto che non ha girato nulla —un verdetto che non prova che qualcosa abbia girato—, quindi l'ultima corsa porta la sua data e una corsa assente o vecchia è **rossa** e non silenziosa.

E `CQ-25.4` resta **marcata come applicazione e non come invenzione**: «non aver potuto guardare è rosso e mai verde» è la famiglia dello zero ed è già nel catalogo, in `CQ-19.1`. Si lascia scritta qui perché il modo di guasto è concreto e la tentazione è reale —«l'indirizzo non ha risposto» si legge come «non è stato aggiunto nulla»—, ma con il rimando incrociato bene in vista: senza di esso il catalogo avrebbe due regole che dicono la stessa cosa, e il giorno in cui una venisse modificata divergerebbero, che è la famiglia che D-044, D-077 e D-090 perseguono, questa volta dentro il catalogo. Per la stessa ragione **non c'è una faccia dell'universo**: che si verifichino tutte le pagine pubblicate e non una è `CQ-19.3` —l'universo nelle due direzioni— e si ancora per rimando invece di ripetersi. E da CQ-28 quella stessa tabella porta, oltre alle funzionalità, le altre affermazioni di conformità del sistema, ognuna con la sua categoria: le cinque colonne di sopra sono quelle di una riga funzionale, e le celle nuove — la categoria, il rosso con cui la sua prova è stata vista fallire e quale gradino completa ognuna — stanno nella Parte A, con la loro regola. Il file è lo stesso e conserva il nome con cui è nato, perché un percorso dichiarato è protocollo e rinominarlo romperebbe tutti quelli che già lo leggono: quello che è cresciuto è la tabella, non il suo indirizzo. E il menu si deriva ancora dalle sue righe funzionali.

E quello che questa regola **non** promette, detto qui e non quando fallirà: nessun cancello può verificare che la sonda abbia chiesto da dove dice di aver chiesto, né che il calendario che un progetto dichiara sia quello che gira davvero. Quello che una macchina guarda è la **dichiarazione** —a quale indirizzo si è chiesto, con quale cliente, la data dell'ultima corsa, e il contrasto dei byte contro l'albero— e la verità della dichiarazione la decide una persona leggendo. È la stessa frontiera che `CQ-21` e il terzo lotto hanno scritto nelle loro sezioni, e vale la pena ripeterla un'altra volta: la cifra è meccanica, la verità della cifra è del proprietario.

**CQ-26, la geometria, e il buco che il metodo aveva scritto dal principio (D-097).** CQ-26 è entrata il 2026-11-28 ed esce dal contrasto del metodo contro un insieme di regole di fuori che il proprietario ha portato, come UX-29; una di quelle regole esige che in ogni stato lo schermo si catturi e si **guardi**. Il metodo esigeva già la cattura — `UX-27`, e il proprietario la guarda prima di chiudere — e **non esigeva niente su quello che la cattura mostra**. Misurato lo stesso giorno sul corpus pubblicato: degli undici termini della geometria cercati in questo allegato — tagliato, sovrapposto, sborda, area di tocco, dimensione minima, misura di schermo e gli altri — **zero apparizioni di ognuno**, e dei loro otto equivalenti nel livello dei dati, zero anche. `CQ-18` copre l'accessibilità di base e il contrasto di colore, e lo fa **sull'albero degli elementi**: c'è un bottone, ha un'etichetta, si raggiunge con la tastiera. Dove è caduta ogni scatola e quanto misura non lo guardava nessuno, così che un bottone tagliato dal bordo, una finestra modale che copre il campo da riempire, due elementi che si pestano e un testo di quattro pixel passavano la scala **intera** in verde.

**Perché è compuerta e non giudizio, che è quello che la rende possibile.** Tutto quello di quella lista che **non ha bisogno di opinione** esce dalla geometria già risolta — il taglio contro il bordo, la sovrapposizione fra elementi, la dimensione sotto un minimo dichiarato — ed è deterministico: si misura, non si discute. La parte che invece è giudizio — se la distribuzione accompagna, se la gerarchia lascia vedere quello che importa — è `UX-30`, e va a parte proprio perché questa possa **bloccare**. La soglia della dimensione minima e la lista di misure di schermo **le dichiara il proprietario del progetto e il metodo non ne inventa nessuna**: hanno i loro tre identificatori di soglia — `minimum_text_size`, `minimum_tap_target` e `screen_sizes` — per la ragione che D-076 ha già registrato, che una regola che dice «si dichiara come qualsiasi soglia» e non ha un id di soglia lascia l'assenza di una chiave a significare due cose insieme; e senza dichiarare si riportano come soglia non dichiarata, che non è lo stesso che adempiuta.

**E non nomina nessuno strumento, cosa che qui costava più che in altre regole.** L'insieme di fuori propone, per nome proprio, un browser di prova che guarda gli schermi con la visione, e sarebbe stata la prima regola del metodo a nominare un prodotto (D-055). L'enunciato dice **che cosa** si verifica — la geometria risolta, dove è finita ogni scatola e quanto misura — e non con che cosa; con che cosa si misura è dell'adattatore ed è illustrativo, come le nove chiavi di `measured_by`.

**E quello che questa regola non promette, detto qui e non quando fallirà.** Che lo schermo sia buono. Misura che niente sia tagliato, che niente si pesti e che niente resti sotto il minimo dichiarato, nelle misure dichiarate; uno schermo può adempiere le sue quattro facce ed essere confuso, brutto o inutile. Quello è `UX-30`, che avvisa invece di bloccare, e la differenza fra le due è la frontiera che questo allegato scrive in tutte le sue sezioni: la cifra è meccanica, e quello che la cifra non raggiunge lo giudica il proprietario.

**CQ-27, la licenza di quello che il progetto si trascina, e la distanza che il metodo aveva con se stesso (D-101).** CQ-27 è entrata il 2026-11-29 ed esce dallo stesso contrasto di UX-29, CQ-26 e UX-30: l'insieme di regole di fuori che il proprietario ha portato il 2026-11-28 chiedeva in una riga che si usi solo software con licenza permissiva. Misurato quel giorno sui contratti castigliani: la radice «licenc», **zero apparizioni in tutti**. Il gradino 18 scansiona la catena di fornitura e percorre le dipendenze, il codice, i segreti della storia e la configurazione; la licenza di quello che il progetto si trascina non è nessuna di quelle. Un progetto può salire la scala intera in verde e portare dentro una dipendenza la cui licenza lo obbliga a pubblicare il suo codice completo il giorno in cui distribuisce il prodotto, e scoprirlo quando il prodotto è già venduto —perché un cliente aziendale ha chiesto l'inventario, o una verifica d'acquisto— lascia due uscite e le due sono care. E la distanza che lo rendeva indifendibile è con il metodo stesso: questo repository ripartisce le sue due licenze per scritto, ogni risorsa pubblicata dichiara la sua, e un test lo vigila a ogni corsa. Lo praticavamo su noi stessi e non lo chiedevamo al lettore, che è la forma di D-063 e D-064 letta al rovescio.

**CQ-28 e CQ-29, la tabella della specifica e quello che una persona deve giudicare su di essa (D-102).** Le due sono entrate il 2026-11-29 e il proprietario le ha chieste con una frase che vale la pena copiare: ogni affermazione relativa alla conformità del sistema È UNA definizione della specifica. La matrice della famiglia B2 legava funzionalità a prove, e questo lasciava fuori tutto il resto di quello che un sistema deve rispettare: la volumetria, il tempo di risposta preteso, le condizioni di progetto del caso generale, quelle dei casi particolari, quelle dei casi limite e i pezzi che vanno costruiti. Misurato quel giorno sul corpus castigliano: il tempo di risposta appare nei gradini 19 e 21, che lo **misurano** e lo **monitorano**, e in nessun luogo che lo dichiari in anticipo come obbligo contrastabile; e la parola casistica, **zero apparizioni** in tutto il corpus. Sono due regole e non una per lo stesso argomento di D-097: la forma della riga — che abbia la sua categoria, la sua prova, il suo rosso e il suo gradino per cella — la guarda una macchina e per questo blocca; che l'enumerazione delle affermazioni sia **completa** non lo può guardare nessuna verifica, quindi avvisa, la giudica il proprietario e resta fuori dalla percentuale. Con una sola regola, o bloccava quello che nessuno può verificare, o avvisava su quello che invece si può misurare. E c'è una conseguenza che il proprietario ha nominato prima di me: le celle **non le riempie un solo gradino** — l'affermazione e la sua categoria quando si pianifica, il rosso nell'8, il mutante nel 9, il numero misurato nel 19 —, quindi la tabella deve poter essere incompleta senza essere sbagliata, e per questo ogni cella dichiara di chi è.

**CQ-30, la deviazione che si scrive dove vive il documento e si approva prima di esistere (D-105).** CQ-30 è entrata il 2026-11-30 e non è uscita da un insieme di regole di fuori: è uscita da una risposta del proprietario il 2026-11-29, quando gli ho chiesto perché lo scheletro deve corrispondere all'architettura. Ha risposto qualcosa di più grande della domanda: perché lo scheletro lo monta il modello, la catena di CI/CD la monta il modello, quindi è prevedibile che aderisca alle definizioni e che qualsiasi miglioria vista al volo o inadempimento di un prerequisito impossibile lo giustifichi e chieda approvazione. Quello non parla di un gradino: parla di **chi costruisce**, e l'agente costruisce in quasi tutti. D-100 ha abbassato l'obbligo a uno — il 4, contro la forma che il 3 dichiara — e misurato quello stesso giorno sull'Allegato H degli otto idiomi, cercando le parole di questo obbligo come esigenza su quello che l'agente costruisce: **nessuna regola lo enunciava**. Il più vicino era l'inferenza dichiarata di `UX-29.4`, che obbliga a dire cosa si sta inferendo quando il progetto non lo dice e non copre il caso in cui il documento sì lo dice e l'agente costruisce un'altra cosa; e `CQ-11`, la simmetria produttore-consumatore, guarda due pezzi di codice tra loro e non un pezzo contro il documento che lo ha incaricato. Nel frattempo il metodo ha almeno sei gradini dove l'agente costruisce su un documento che un altro ha dichiarato — il 4 sull'architettura, l'8 e il 9 sulla matrice, il 15 sullo scheletro e le sue paratie, il 17 e il 19 sul dimensionamento — e in tutti quelli una deviazione silenziosa non infrangeva niente.

**CQ-32, la cifra che nasce invecchiata (D-110).** CQ-32 è entrata il 2026-11-30 ed è uscita dall'esperimento di misura del metodo, con prove dai due lati nella stessa ora. Il conduttore ha chiesto al braccio autonomo di riprodurre due delle venti cifre scritte a mano nel suo documento di pronostico: le **72 righe di prodotto** hanno riprodotto esatto, e i **36 commit no, erano 37**. Il motivo che ha portato è migliore dell'errore: *«il 36 era vero quando è stato misurato e è invecchiato nel commit: il commit che ha portato il documento è il 37»*. Dall'altro lato, un'ora prima, il conduttore stava costruendo la porta che verifica che nessuna cifra del suo paper contraddica il suo file, e l'ha messa a contare in diretta le righe del braccio: **sarebbe diventata rossa al commit successivo**, perché il braccio scrive documenti ogni turno. L'ha sistemato salvando la cifra con il commit su cui è stata misurata e facendo che la porta **avvisi** invece di diventare rossa quando l'albero è già oltre quella fotografia. Entrambi sono arrivati allo stesso problema da strade opposte: uno riproducendo una cifra, l'altro costruendo un controllo. E la terza prova è la migliore: il prompt che ha portato questo lotto diceva *«quattordici riscontri»* e ricontandoli con un programma sono risultati **quindici**. Una regola la cui assenza si paga nel documento stesso che viene a proporla non ha bisogno di altra giustificazione. Misurato sulle trentasei fonti del corpus: *«con il comando che la produce»* appare quattro volte —il gradino 7, le due lezioni del manuale e il cammino eredato— e *«il commit su cui è stata misurata»*, **zero**. Il gradino 7 chiede il comando e la **data**; la data dice quando e non su quale albero. E quello che lo rende più vistoso è che il metodo aveva già l'idea in un altro gradino: il 20 esige che la documentazione si rigeneri *«nello stesso commit»* del cambio, perché prima invecchiava. La stessa logica non era mai arrivata alle cifre.

**Perché il minimo e nulla di più, che è la decisione del proprietario.** La voce proponeva due livelli: la coppia comando + commit come obbligatoria, e —meglio— la cifra che vive in un file a parte che un verificatore potesse contrastare. È entrato **solo il primo**, e la ragione l'ha scritta la voce stessa: il secondo ha bisogno di un verificatore che non esiste, e una porta che nasce rossa si spegne da sola. Per questo la quarta faccia dice quello che dice: un controllo su una cifra misurata **avvisa** e non diventa rosso per essere invecchiato. E per questo questa regola **non** sostituisce la cifra derivata: dove il dato dichiara la collezione, il conto si deriva e non si scrive (D-077, D-090); questa coppia è per quello che nessuno può derivare. Le due sono la stessa famiglia —due copie di un fatto, una che si aggiorna da sola e una che no— e il lettore deve poter sapere quale gli tocca.

**CQ-31, il rischio che si accetta con l'avviso dentro (D-109).** CQ-31 è entrata il 2026-11-30 ed è uscita dall'esperimento di misura del metodo, non da un'idea. Quando il conduttore ha accettato il prezzo di una decisione di architettura —che potessero morire dei posti—, il braccio autonomo ha derivato **tre obblighi non opzionali** invece di annotare l'accettazione e andare avanti: che il vincolo viva nella base e non nel servizio, che la cucitura di verifica riconcili **senza leggere il contatore che verifica**, e che la scansione porti vigilanza dal primo giorno. Tutti tre escono dalla stessa domanda —*come lo veniamo a sapere il giorno in cui questo accade?*— e nessuno era chiesto dal metodo. La frase con cui il braccio l'ha posto è quella che è rimasta nella regola: *tu hai scelto di perdere una vendita, non hai scelto di non venirlo a sapere*. Misurato quel giorno sulle trentasei fonti del corpus, cercando «rischio accettato», «peggior caso accettato» e «il prezzo»: **zero menzioni**. Il metodo ha l'accettazione del proprietario in vari posti —il dimensionamento del gradino 3, lo spegnimento di una regola con il suo registro di quattro campi, l'eccezione scritta dell'urgenza nel cammino eredato— e in tutti tre quello che chiede è **il registro della decisione**, mai l'avviso che il caso è accaduto. Il registro di spegnimento è quello più vicino e conviene guardarlo, perché mostra la forma: identificatore, motivo, chi autorizza e data di revisione. Quello che mancava è un quinto campo della stessa classe: **con che cosa lo veniamo a sapere**.

**Perché blocca con una porta e non con un rosso umano.** Quello che una macchina guarda è il **registro**: per ogni rischio accettato, se ha il suo meccanismo dichiarato e il luogo dove si guarda. Questo è meccanico, ed è per questo che blocca. Quello che non è meccanico —se quel meccanismo avviserà davvero qualcuno— è il caso manuale che l'accompagna, e lo giudica il proprietario. La metà di dati è quello che rende possibile l'altra: con i rischi accettati in prosa, l'accettazione esiste e nessuno può percorrere che cosa è stato accettato.

**E quello che questa regola non chiede, detto qui e non quando fallisce.** Non chiede di **mitigare** il rischio accettato: chiede di strumentarlo. E non chiede di costruire un monitor: l'avviso può essere una riga in un registro che qualcuno legge. Quelle due cose sono esattamente quello che la rende accettabile per un progetto piccolo, e senza di esse la regola spingerebbe a non scrivere il rischio, che è il peggiore di tutti i risultati possibili.

**Perché è una regola dell'allegato e non un paragrafo in ogni contratto.** Le due uscite erano scritte con il loro costo e l'ha scelta il proprietario. Lasciarlo gradino per gradino è economico per volta e garantisce che fra due mesi ci siano gradini che lo chiedono e gradini che no, senza che nessuno possa dire perché; una regola lo enuncia una sola volta e il contratto che la necessita la ancora. È D-044 applicato a un obbligo trasversale: una sola copia del testo, e chi la necessita la nomina. E **non entra in nessun prompt**, perché quello che esige è sul sistema: l'eccezione scritta di D-096 è di una classe — le regole sulla conversazione — e non autorizza a copiarne nessun'altra.

**E quello che questa regola non promette, detto qui e non quando falli.** Che il costruito corrisponda al dichiarato. Nessuna paratia può leggere un'architettura scritta in prosa e un repository e dire se sono la stessa cosa — se potesse, la deviazione che importa sarebbe già scritta — e nessuna può venire a sapere di una deviazione che nessuno ha annotato. Quello che una macchina guarda è la **dichiarazione**: che il documento sia nominato, che ogni deviazione scritta porti la sua ragione, la sua classe e la sua approvazione datata, e che il rapporto dica quanti pezzi si sono contrastati. La verità della corrispondenza la decide una persona leggendo, e per questo questa regola avvisa, si verifica alla chiusura del pendente e resta fuori dalla percentuale del pannello.

**Perché è uno strato del 18 e non un gradino nuovo.** È lo stesso pezzo di lavoro che il gradino già fa —percorrere l'albero delle dipendenze con uno strumento e risolvere quello che appare— e il 18 ha già quello che questo più necessita, che è il **calendario**: la licenza di una dipendenza può cambiare tra due versioni, è già successo con pezzi grandi e conosciuti, e una scansione di una sola volta non lo vede. Un gradino nuovo avrebbe duplicato la compuerta e il rapporto per ripetere un percorso che già esiste.

**Perché avvisa, che è la decisione del proprietario e non una concessione.** Le parole sono sue: l'accettazione delle licenze è dell'utente; il metodo inventaria e avvisa; avverte l'utente delle conseguenze delle licenze non permissive che si trascina, e l'utente decide se accettare o no quelle conseguenze. La parte meccanica è l'inventario e il contrasto contro la lista; quella che non lo è è se un obbligo è accettabile per questo prodotto, e questo dipende da come si distribuisce e da cosa si è firmato con chi, che il metodo non sa. E conviene dire cosa invece blocca, perché non è che niente lo faccia: una voce dell'inventario che nessuno ha risolto è `CQ-22.4` —un inventario che il metodo esige chiude con una decisione per voce— e quella blocca. Quello che avvisa è la licenza; quello che non chiude è la mancanza di decisione.

**E quello che questa regola non promette, detto qui e non quando fallirà.** Che il progetto sia legale. Non è un parere legale: nessuna compuerta può decidere se un obbligo di distribuzione è adempiuto, né leggere il contratto che il proprietario ha firmato con il suo cliente, né sapere se quello che si consegna è un servizio o un programma. Quello che una macchina guarda è l'inventario, la lista dichiarata e la decisione scritta accanto a ogni ritrovamento; la verità di quella decisione la decide una persona, e per quello che va oltre ci sono gli avvocati. È la stessa frontiera di D-078, D-087, D-089, D-095, D-097 e D-099.

#### Le quattro facce di CQ-22

| id | Faccia | Enunciato |
|---|---|---|
| CQ-22.1 | Il numero contro la sua soglia | Ogni cifra che un requisito dichiarato governa arriva con la sua soglia accanto e con il suo verdetto —passa o non passa—, e quella che non passa è rossa e non «misurata». L'impossibilità scritta continua a valere come uscita; il silenzio no. |
| CQ-22.2 | La soglia con la sua condizione | Una soglia dichiara la condizione in cui vale —a quale volume, a quale concorrenza, in quale ambiente, su quali dati— e una soglia senza la sua condizione si riporta come non dichiarata: lo stesso sistema passa a venti persone e cade a duecento, così senza la condizione non c'è nulla contro cui contrastare. La condizione è una decisione del proprietario e non si suppone. |
| CQ-22.3 | L'assenza dichiarata non chiude | Una salvaguardia che il metodo esige e che non esiste non chiude il suo gradino per essere onestamente dichiarata. La differenza con l'impossibilità scritta è meccanica: se quello che manca è il numero, l'onestà basta e la misurazione resta in sospeso; se quello che manca è la salvaguardia, non manca un numero —manca il cammino di ritorno—, e quello è un rosso con il suo progetto previo. |
| CQ-22.4 | Ogni voce con la sua decisione | Un inventario che il metodo esige chiude con una decisione per voce —accettata, ristretta o rifiutata, con chi e quando—, e non con la lista che esiste. Un inventario completo le cui voci nessuno ha risolto è la stessa misurazione che nessuno ha contrastato, in un'altra forma. |

#### Le tre facce di CQ-23

| id | Faccia | Enunciato |
|---|---|---|
| CQ-23.1 | Posteriore all'ultimo cambio | Un verdetto è posteriore all'ultimo cambio che tocca quello che misura, e ha corso sull'albero che resta. Un verde vero e vecchio si legge uguale a uno vigente; e un cancello che guarda l'albero definitivo e corre solo al pubblicare lascia un verde con data di scadenza che nessuno riconvalida. |
| CQ-23.2 | L'uscita sopravvive alla corsa | Ogni verifica che può durare più del turno che l'ha lanciata lascia il suo verdetto dove il turno seguente lo legge. Un'uscita che viaggia dentro la risposta muore con lei, e quello che si perde non è il lavoro —quello è rimasto— ma il verdetto, che è l'unica cosa per cui si è corso. |
| CQ-23.3 | L'artefatto è di questo lavoro | Degli artefatti con cui un passo chiude, almeno uno è nato in esso, e la domanda che lo rileva si fa a mano e senza strumenti: quale file di questa lista non esisteva prima di cominciare? Se la risposta è «nessuno», il verde è di un altro passo, e il cancello ha misurato bene l'artefatto sbagliato. |

#### Le due facce di CQ-24

| id | Faccia | Enunciato |
|---|---|---|
| CQ-24.1 | Il campo lo scrive il fatto | Un campo obbligatorio il cui valore non si deriva dal fatto che dice di registrare può essere vero di sé stesso e falso del fatto: lo scrive il cammino che produce il fatto, o il metodo dichiara che quel campo non è il registro del fatto e dice quale lo è. Un campo costante, o vuoto mentre il fatto accade e contato nella prosa accanto, lascia un conto che bisogna fare leggendo, che è proprio quello che il campo veniva a evitare. |
| CQ-24.2 | Il registro nasce prima del lavoro | Un registro che comincia a metà del percorso non può rispondere per il tratto anteriore, e il suo zero lì si legge come «non è passato nulla». Nasce prima del lavoro che registra, oppure le righe scritte all'indietro si segnano come tali e il tratto senza registro si riporta come non registrato e mai come pulito. |

#### Le quattro facce di CQ-25

| id | Faccia | Enunciato |
|---|---|---|
| CQ-25.1 | I byte, e da dove si è chiesto | Il contrasto gira per rete contro l'indirizzo pubblicato e confronta BYTE, non affermazioni. La sonda dichiara da dove e come chi ha chiesto, perché quello che viene servito può differire per cliente, per regione e per momento. |
| CQ-25.2 | Il calendario che ha girato | Gira con calendario e non soltanto con un commit, perché quello che il lato che serve aggiunge o toglie cambia senza un commit. L'ultima corsa porta la sua data, e una corsa assente o vecchia è rossa. |
| CQ-25.3 | Le due direzioni | Il contrasto gira nei due sensi: cade qualcosa di committato che non arriva, e cade anche un'iniezione dichiarata che ha smesso di esserci. |
| CQ-25.4 | Non aver potuto guardare | Non aver potuto guardare è rosso e mai verde. È CQ-19.1 applicata a questo contrasto, nominata qui perché "l'indirizzo non ha risposto" si legge come "non è stato aggiunto nulla". |


#### Le quattro facce di CQ-26

| id | Faccia | Enunciato |
|---|---|---|
| CQ-26.1 | Il taglio | Nessun elemento interattivo, e nessun testo che si debba leggere per usarlo, resta tagliato dal bordo dello schermo né da un contenitore che nasconde quello che sborda. Quello che si riporta porta la misura di schermo in cui è apparso, perché lo stesso disegno entra a una larghezza e si taglia a un'altra. |
| CQ-26.2 | La sovrapposizione | Nessun elemento interattivo resta coperto da un altro né da uno strato che non si può chiudere. Due scatole che si pestano non sono un difetto estetico: sono un'azione che non si può eseguire, e si vedono come uno schermo sano per qualsiasi verifica che legga l'albero degli elementi. |
| CQ-26.3 | Il minimo lo dichiara il progetto | La dimensione minima del testo visibile e quella dell'area da centrare le dichiara il progetto, con i nomi che il dato dichiara, e il metodo non ne inventa nessuna. Senza dichiarare si riportano come soglia non dichiarata — nessuno le ha guardate — e mai come adempiute. |
| CQ-26.4 | Le misure in cui ha girato | La verifica gira in ognuna delle misure di schermo che il progetto ha dichiarato e dice quante ne ha percorse accanto a quante si aspettava di percorrerne; una misura che non si è potuta disegnare è rossa e mai verde. È CQ-19.1 applicata a questa verifica, nominata qui perché «non ho potuto disegnare quello schermo» si legge come «quello schermo va bene». |

#### Le cinque facce di CQ-27

| id | Faccia | Enunciato |
|---|---|---|
| CQ-27.1 | L'inventario intero | Appare ogni dipendenza che il sistema si trascina, anche quelle che un'altra dipendenza ha portato e nessuno ha scelto, con il suo nome, la sua versione e la sua licenza. Una licenza che non si è potuta determinare si riporta come indeterminata e mai come permissiva: è CQ-19.1 applicata qui, nominata perché «il pacchetto non dichiara licenza» si legge come «non c'è niente da dichiarare». |
| CQ-27.2 | La conseguenza, scritta | Ogni licenza che cade fuori dalla lista si riporta con quello che obbliga il giorno in cui il prodotto verrà distribuito —cosa si dovrebbe pubblicare, cosa si dovrebbe attribuire, cosa non si potrebbe fare— e non solo con il suo nome. Un nome che il proprietario non può leggere è un avviso che non avvisa nessuno. |
| CQ-27.3 | L'accettazione è del proprietario | Il metodo inventaria e avvisa, e non blocca: la conseguenza l'accetta o la rifiuta il proprietario, voce per voce, con chi e quando. Quello che non chiude il gradino è la voce che nessuno ha risolto, e questo lo esige già CQ-22.4: quello che questa regola avvisa è la licenza, non la mancanza di decisione. |
| CQ-27.4 | La lista la dichiara il progetto | Quale licenza è accettabile dipende da come si distribuisce il prodotto —un sistema che gira sul server del suo proprietario e uno che si consegna perché il cliente lo installi non hanno la stessa lista—, quindi la dichiara il progetto con il nome che il dato dichiara e il metodo non ne dichiara nessuna. Senza dichiarare si riporta come soglia non dichiarata e mai come adempiuta. |
| CQ-27.5 | Il calendario | Gira con il calendario del gradino e non una sola volta, perché la licenza di una dipendenza può cambiare tra due versioni e un aggiornamento porta la nuova senza che nessuno la guardi. L'ultima corsa porta la sua data, e una corsa assente o vecchia è rossa: è CQ-25.2 applicata a questo inventario. |

#### Le sei facce di CQ-28

| id | Faccia | Enunciato |
|---|---|---|
| CQ-28.1 | La categoria | Ogni riga dichiara se quello che afferma è funzionale o non funzionale, con i due nomi che il dato dichiara. La CLASSE di un'affermazione non funzionale — volumetria, tempo di risposta, condizione di progetto, caso particolare, caso limite, pezzo da costruire — la scrive il progetto con le sue parole e quella lista **non è chiusa**: quello che si verifica è che la categoria ci sia, non che la classe esca da un catalogo. |
| CQ-28.2 | La prova che la copre | Ogni riga nomina la prova meccanica che la verifica, con il suo nome nell'albero e non con una descrizione. Una riga la cui prova non si può trovare obbliga a indovinare, e quante affermazioni sono rimaste coperte diventa un conto di nomi che nessuno ha seguito. |
| CQ-28.3 | Come la si è vista fallire | Ogni riga nomina anche il rosso con cui quella prova è stata vista fallire e il mutante che ha preso. Una prova verde che nessuno ha visto in rosso non si informa come copertura: è quello che il gradino 8 già esige dal rosso e il 9 dalla mutazione, scritto qui come cella della riga perché si possa contare. |
| CQ-28.4 | Quale gradino completa ogni cella | La riga dichiara, cella per cella, il gradino che la riempie, e così la tabella la riempiono vari gradini senza che nessuna cella resti orfana. Una cella vuota **nel** gradino che le tocca è un rilievo; vuota **prima** di quel gradino, non lo è, e confondere le due cose è quello che trasforma una tabella onesta in una tabella che nessuno aggiorna. |
| CQ-28.5 | Il documento si scrive dalla tabella | Il documento della specifica si scrive a partire dalla tabella e si aggiorna nella stessa pendenza che la muove: la tabella produce e il documento consuma, mai al contrario. Un'affermazione che è in uno e non nell'altro è un rilievo, e un documento che si porta avanti rispetto alla tabella è una terza copia della stessa verità. |
| CQ-28.6 | Il conto si deriva | Quante affermazioni ci sono, quante sono funzionali e quante sono coperte si deriva dalle righe e non si scrive in nessuna prosa. È la politica che il metodo applica già a qualsiasi cifra attaccata al nome di una collezione, qui dove la cifra è proprio quella che il proprietario vorrà leggere. |

#### Le tre facce di CQ-29

| id | Faccia | Enunciato |
|---|---|---|
| CQ-29.1 | La passata, prima di chiudere | Prima che il blocco chiuda, l'agente percorre quello che il progetto ha dichiarato — il dimensionamento, il tempo di risposta preteso, le condizioni di progetto, i casi particolari, i casi limite e i pezzi — e consegna la lista di quali sono arrivate alla tabella e quali no. Il proprietario giudica su quella lista e non sulla sua memoria. |
| CQ-29.2 | Quella rimasta nella prosa si informa | Un'affermazione rimasta nella prosa di una pendenza, di una decisione o di un documento si informa come affermazione senza riga, e mai come affermazione che non esiste: è CQ-19.1 applicata qui, perché non l'ho trovata si legge uguale a non ce n'era nessuna. |
| CQ-29.3 | Il verdetto è del proprietario e resta scritto | Che l'enumerazione sia completa lo dice il proprietario, con il suo nome e la sua data, alla chiusura del blocco: nessuna verifica può guardare una lista di affermazioni e dire se manca quella che conta — se potesse guardarla, quella che manca sarebbe già scritta. Per questo questa regola avvisa e resta fuori dalla percentuale del pannello. |

#### Le cinque facce di CQ-30

| id | Faccia | Enunciato |
|---|---|---|
| CQ-30.1 | Il documento che ha incaricato il pezzo | Ogni pezzo che l'agente costruisce nomina il documento che lo ha incaricato e il luogo di quel documento che lo dichiara. Un pezzo senza documento nominato non si può contrastare contro niente, e la corrispondenza diventa un'opinione sulla somiglianza. |
| CQ-30.2 | La deviazione si scrive dove vive il documento | Lo scostamento si annota nel documento da cui si è scostato, e non solo nel pendente, nel commit o nella conversazione: chi legge l'architettura sei mesi dopo legge il documento e non la cronologia. Una deviazione annotata altrove è una deviazione che il gradino seguente non troverà. |
| CQ-30.3 | La ragione e la classe | Ogni deviazione dichiara perché, e di che classe è: miglioria trovata costruendo, o prerequisito che non si può soddisfare. Le due si rivedono in modo diverso — una contro quello che migliora, l'altra contro quello che è risultato impossibile — e una deviazione senza classe obbliga il proprietario a ricostruire di cosa si tratta prima di poter decidere. |
| CQ-30.4 | L'approvazione viene prima di costruirla | Il proprietario approva la deviazione prima che si costruisca, con il suo nome e la sua data. Un'approvazione posteriore non è un'approvazione ma un avviso, e la decisione che riporta l'ha presa l'agente al posto del proprietario. Una deviazione già costruita si riporta come costruita senza approvazione e mai come approvata: è CQ-19.1 applicata qui. |
| CQ-30.5 | Non avere contrastato non è corrispondenza | Che non ci siano deviazioni scritte non si riporta come corrispondenza verificata: il rapporto dice quali pezzi si sono contrastati contro il loro documento e quanti sono rimasti senza contrasto. Zero deviazioni dichiarate e zero pezzi contrastati si leggono uguale in un rapporto e sono cose opposte: è CQ-19.1 e CQ-19.3 applicate a questa verifica. |

#### Le cinque facce di CQ-31

| id | Faccia | Enunciato |
|---|---|---|
| CQ-31.1 | Il rischio accettato è un dato | Ogni rischio che il proprietario accetta entra nel registro con quello che si accetta, le parole testuali del proprietario, chi e quando, come qualunque decisione del gradino 6. Un rischio che vive solo nella prosa di una decisione non si può percorrere: l'accettazione esiste e nessuno può elencare che cosa è stato accettato. |
| CQ-31.2 | Con che cosa lo veniamo a sapere, e dove si guarda | Ogni rischio accettato dichiara il meccanismo che avvisa il giorno in cui il caso accade e il luogo dove quel meccanismo si guarda. È il campo che mancava: il registro di spegnimento di una regola ne chiede quattro —la regola, il motivo, chi autorizza e la data di revisione— e nessuno dei quattro risponde come qualcuno lo viene a sapere. |
| CQ-31.3 | Un'accettazione senza strumento non chiude la decisione | La decisione del gradino 6 resta aperta finché il rischio non ha il suo avviso dichiarato. Non si chiede di mitigare il rischio —quella è un'altra regola e costa un'altra cosa—: si chiede che il giorno in cui accade ci sia qualcuno che lo venga a sapere. |
| CQ-31.4 | L'avviso può essere economico e deve essere concreto | Una riga in un registro che qualcuno legge basta; «lo vedremo» non è un avviso. Esigere un monitor dove il progetto non ne ha bisogno spinge a non scrivere il rischio, e allora si perdono entrambe le cose: l'avviso e il registro. |
| CQ-31.5 | Il registro vuoto si dichiara vuoto, e il dichiarato non è il vigente | Zero rischi accettati e un registro che nessuno ha scritto si leggono uguale e sono cose opposte: è CQ-19.1 e CQ-19.3 applicate qui. E un avviso dichiarato e mai costruito si riporta come dichiarato e mai come vigente: lo costruiscono i gradini 16, 21 e 22, e il 3 quando il rischio accettato è di dimensionamento. |

#### Le quattro facce di CQ-32

| id | Faccia | Enunciato |
|---|---|---|
| CQ-32.1 | La coppia comando + commit | Ogni cifra che dipende dallo stato del repository porta accanto il comando che la riproduce e il commit su cui è stata misurata. Non è una distrazione di chi misura: è una proprietà —l'atto di salvarla la cambia—, quindi nasce invecchiata, e la sola cosa che la salva è dire su quale albero è stata misurata. |
| CQ-32.2 | «Non riproduce» deve significare una sola cosa | Con il commit accanto, chi riproduce sa, senza chiedere a nessuno, se il numero diverso è un errore di misura o il passare del tempo. Senza di esso le due letture sono ugualmente ragionevoli, e una riproduzione che non decide niente non è una verifica. |
| CQ-32.3 | Dove si può derivare, non si scrive | Una cifra accanto a una collezione che il dato dichiara si **deriva** e non porta questa coppia: quello lo esige già la regola della cifra derivata. Questa coppia è per la cifra che nessuno può derivare —una misura di un giorno, scritta a mano in prosa— e un lettore che legge le due regole deve poter sapere quale gli tocca. |
| CQ-32.4 | Un controllo che diventa rosso per il passare del tempo si spegne da solo | La verifica che vigila una cifra misurata **avvisa** —dice che l'albero è già oltre quella fotografia— e non diventa rossa per essere invecchiata. Una porta che nasce rossa si spegne da sola, e allora non vigila niente: è la ragione della regola e non un'eccezione a essa. |

**Severità iniziali (D-048).** Bloccano dal primo giorno le regole che hanno un verificatore e che non dipendono da una soglia da discutere: da CQ-01 a CQ-06, CQ-08, da CQ-11 a CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25, CQ-26, CQ-28, CQ-31 e CQ-32. CQ-09 blocca dove ci sono utenti reali, che è dove si misura. Avvisano CQ-07 (tipi), CQ-10 (dipendenze) e CQ-18 (accessibilità), perché sono quelle che hanno bisogno che il progetto prima calibri, e avvisa CQ-27 (licenze) per una ragione distinta: l'inventario e il contrasto contro la lista sono meccanici, e accettare o no la conseguenza di una licenza che cade fuori è del proprietario. Il formattatore, il linter, la dimensione e la complessità **non si allentano**: il gradino 9 già li blocca oggi, e questo lo estende, non lo sostituisce; il debito ereditato si risolve con un'eccezione dichiarata o con la linea base del cricchetto, mai abbassando la severità. E CQ-12, CQ-14 e CQ-32 sono le regole di questa tabella che bloccano con rosso umano e non di macchina —quella della cifra misurata è entrata con D-110, ed entra qui perché nessuna verifica può percorrere la prosa di un progetto in cerca di cifre—: si verificano alla chiusura della pendenza e con il caso manuale davanti, come UX-22 e UX-27, non a ogni commit. Se il progetto non può sostenere quella chiusura, la regola scende ad AVVISA per decisione registrata, non per dimenticanza. E CQ-29 (la copertura della specifica) avvisa per una ragione che ha già un precedente nella Parte B: la forma della riga la guarda una macchina — quello lo blocca CQ-28 — e che l'enumerazione delle affermazioni sia completa la giudica una persona; è la prima regola di questa tabella che resta fuori dalla percentuale del pannello. E CQ-30 (la corrispondenza con il documento che ha incaricato il pezzo) avvisa per la stessa ragione ed è la seconda di questa tabella che resta fuori dalla percentuale: che il costruito corrisponda al dichiarato non lo può guardare nessuna verifica, quindi quello che la macchina guarda è la deviazione scritta con la sua ragione, la sua classe e la sua approvazione datata, e il verdetto della corrispondenza è del proprietario.

**Adattatore per famiglia di frontend.** Un esempio di come si istanzia lo strato 2 (i nomi sono illustrativi; il progetto sceglie e lo scrive):

| Concetto | Applicazione a pagina singola (React, Vue, Angular) | Server con template | Mobile nativo | Riga di comando |
|---|---|---|---|---|
| CQ-12 dominio nella vista | Regola di lint su dimensione e dipendenze dei componenti + revisione | Revisione del controller | Revisione del modello di vista | Revisione dello strato dei comandi |
| CQ-13 client unico | Generazione dal contratto dell'API | Servizio unico del server | Client generato | Client unico dell'SDK |
| CQ-15 testi | Catalogo + regola che vieta i letterali visibili | Catalogo del motore di template | Catalogo di risorse | Catalogo |
| CQ-16 identificatori | Attributi dichiarativi per elemento | Identificatori nel markup | Identificatori di accessibilità | Uscita stabile |
| CQ-17 token | Token nel foglio di stile, senza valori sparsi | Uguale | Uguale | Non applicabile |
| CQ-18 accessibilità | Analizzatore automatico nel cancello | Analizzatore sull'HTML generato | Analizzatore di accessibilità | Non applicabile |

Quello che cambia fra le colonne è lo strumento e la soglia. Quello che non cambia è l'enunciato. È questo che rende l'euristica agnostica senza farla diventare decorativa.

## 5. Parte B — Usabilità

Sei famiglie. La prima e la seconda sono quelle che il proprietario ha chiesto esplicitamente; le altre tre esistono perché senza di loro il raggruppamento e i profili si degradano uguale, più lentamente. La sesta è nata dopo, il 2026-10-27 (D-070), ed è di un'altra classe: le prime cinque riguardano la schermata che il sistema mostra a una persona, e la sesta la conversazione in cui il sistema si costruisce.

### B1 — Raggruppamento per convergenza funzionale

La regola madre: **una funzionalità si raggruppa per quello che la persona è venuta a fare, non per il modulo da cui è uscita.** Il codice si organizza per entità ("Fattura", "Cliente", "Pagamento"); le persone no. Nessuno entra nel sistema per "gestire entità": entra per incassare, per spedire, per chiudere il mese. Se il menu mostra le entità, la persona fa da traduttrice. Il menu *è* il lavoro.

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-01 | Ogni gruppo del menu si nomina con un lavoro dell'utente (nel suo vocabolario, con il glossario del progetto), mai con un modulo tecnico né con un'entità di dati. | Caso manuale + revisione della matrice | AVVISA |
| UX-02 | Ogni funzionalità ha esattamente una casa canonica. Se serve a due gruppi, si sceglie una casa e dall'altra si collega; la voce non si duplica. | Interrogazione della matrice | BLOCCA |
| UX-03 | Non ci sono orfane: ogni funzionalità dichiarata è raggiungibile dalla schermata d'ingresso in non più di tre passi. | Percorso automatico delle rotte | BLOCCA |
| UX-04 | La dimensione di un gruppo è ragionevole: meno di tre funzionalità indica un gruppo che non era un gruppo; più di sette indica un cassetto. | Interrogazione della matrice | AVVISA |
| UX-05 | Ogni gruppo ha una schermata d'ingresso che dice cosa si fa lì e qual è l'azione principale. Non ci sono gruppi che si aprono direttamente su una tabella vuota. | Caso manuale | AVVISA |
| UX-06 | I flussi che la persona fa spesso vivono insieme: se "caricare un pagamento" e "vedere il conto del cliente" si usano nella stessa sessione, condividono il gruppo. | Caso manuale (prova di attività) | REGISTRA |
| UX-07 | La prova del primo clic: il proprietario, davanti a un'attività concreta ("dove incassi un pagamento?"), nomina un posto. Se ne nomina due, c'è duplicazione; se non ne nomina nessuno, c'è un'orfana. Si corre alla chiusura di ogni blocco. | Caso manuale | AVVISA |

### B2 — Profili e funzionalità abilitate per profilo

Qui c'è il pezzo che rende di più, e la ragione è di ingegneria, non di disegno: **l'abilitazione si dichiara una volta, in una matrice, e tutto il resto deriva da lei.** Oggi l'errore classico è scrivere il permesso tre volte (nel menu, nella guardia della rotta e nel filtro dei dati) e che le tre si separino. Con la matrice come unico produttore, il menu, il routing, i permessi del server e gli script di prova sono consumatori, e la simmetria produttore/consumatore che il metodo già esige diventa verificabile da sola.

La matrice ha una riga per funzionalità e queste colonne: *funzionalità*, *casa* (il gruppo di B1), *profili che la hanno*, *rotta d'ingresso* e *quale test la copre*. Nient'altro. Quelle che descrivono il progetto si scrivono progettando, al gradino 5; l'ultima no: è l'appunto di ciò che è stato costruito e non una promessa del progetto, così la riga nasce con quella cella vuota e si riempie al gradino 8, quando il test esiste e si è visto fallire. Una riga con la cella vuota è una matrice che non si è aggiornata con la sua funzionalità, così la pendenza non si chiude: è UX-16 letta, e non una regola nuova. E con quella colonna il conto delle funzionalità coperte **si deriva dalle righe** invece di contarsi a mano, che è quello che D-077 e D-090 hanno deciso due volte che non si fa.

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-08 | Ogni funzionalità dichiara nella matrice quali profili la hanno. Una funzionalità senza profilo non esiste: o le si assegna un profilo o si cancella. | Interrogazione della matrice | BLOCCA |
| UX-09 | Ogni profilo dichiarato ha almeno una funzionalità e un punto d'ingresso proprio. Un profilo vuoto è un profilo che nessuno ha usato progettando. | Interrogazione della matrice | BLOCCA |
| UX-10 | La navigazione si genera dalla matrice. Un menu scritto a mano è un guasto, non una scorciatoia. | Cancello (ricerca) | BLOCCA |
| UX-11 | Nascondere non è proteggere: ogni rotta verifica il permesso lato server oltre a nascondere la voce. Scrivere l'indirizzo a mano non basta per entrare. | Prova end-to-end | BLOCCA |
| UX-12 | Né meno né più: per ogni profilo, l'insieme delle funzionalità raggiungibili è esattamente quello della sua riga nella matrice. | Prova end-to-end per profilo | BLOCCA |
| UX-13 | Il rifiuto si spiega: se una persona entra in una funzionalità che non le spetta, vede un messaggio che dice perché e a chi chiedere l'accesso. Mai una schermata bianca, mai un pulsante grigio senza ragione. | Caso manuale | AVVISA |
| UX-14 | Lo stesso pulsante significa la stessa cosa per tutti: se due profili condividono l'etichetta, condividono l'effetto. Se l'effetto cambia secondo il profilo, l'etichetta cambia o la funzionalità si separa in due. | Caso manuale | AVVISA |
| UX-15 | Anche i dati si filtrano per profilo: chi vede l'elenco vede le righe che gli spettano, non l'elenco completo con le righe nascoste nel browser. | Prova end-to-end + revisione del server | BLOCCA |
| UX-16 | La matrice e il manuale utente si aggiornano nella stessa pendenza della funzionalità. Una funzionalità nuova senza riga nella matrice non si chiude. | Chiusura della pendenza | BLOCCA |

### B3 — Stati, e cosa vede la persona quando qualcosa manca

La maggior parte dei reclami di "non funziona" sono schermate che non hanno saputo dire "non c'è niente", "sta caricando" o "è fallito". Quattro stati, sempre, in ogni elenco e in ogni schermata di dettaglio.

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-17 | Ogni elenco ha quattro stati risolti: con dati, vuoto, in caricamento e con errore. Il vuoto distingue "non c'è ancora" da "la tua ricerca non ha trovato". | Caso manuale + revisione | AVVISA |
| UX-18 | Mentre qualcosa tarda, si vede che sta lavorando e si può annullare se è lungo. Un pulsante che non risponde niente è la lamentela numero uno. | Caso manuale | AVVISA |
| UX-19 | L'errore dice cosa è successo, cosa si può fare e non cancella quello che è stato caricato. Né un codice tecnico da solo, né un "si è verificato un errore". | Caso manuale | AVVISA |

### B4 — Azioni ed errori

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-20 | Una schermata ha un'azione principale evidente; le altre sono secondarie e si vedono come tali. | Caso manuale | AVVISA |
| UX-21 | Ogni azione distruttiva chiede conferma nominando l'oggetto colpito, e quando si può si annulla invece di confermare. | Caso manuale | AVVISA |
| UX-22 | Un modulo che fallisce conserva quello che è stato caricato e segna il campo con problema, nel posto del campo. | Caso manuale | BLOCCA |
| UX-23 | Nessuna azione lascia la schermata senza uscita: dopo aver salvato, cancellato o annullato, la persona sa dove è rimasta e come proseguire. | Caso manuale | AVVISA |

### B5 — Linguaggio e accessibilità

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-24 | L'interfaccia parla la lingua del glossario del progetto: lo stesso oggetto si chiama uguale nella schermata, nel manuale e nell'email. Un sinonimo è un difetto. | Caso manuale + revisione | AVVISA |
| UX-25 | Tutto si può fare senza mouse e con lettore di schermo nei flussi principali; il fuoco si vede sempre e non resta intrappolato. | Cancello (CQ-18) + caso manuale | AVVISA |
| UX-26 | Gli stati non si comunicano solo con il colore; ogni immagine informativa ha testo alternativo; i testi si leggono a dimensione normale senza zoom. | Cancello (CQ-18) | AVVISA |
| UX-27 | Ogni pendenza che tocca una schermata consegna la cattura reale dell'ambiente di prova, e il proprietario la guarda prima di chiudere. La cattura non è opzionale né è una bozza. | Chiusura della pendenza | BLOCCA |
| UX-30 | Della cattura che UX-27 esige resta una **constatazione scritta**: chi ha guardato, in che misure di schermo, in che data e che cosa ha detto — e quello che ha detto è un verdetto che nomina quello che non accompagna, non un paragrafo di elogio. Il criterio che il metodo **suggerisce** per guardare la distribuzione è la proporzione aurea, e che la magnitudine di ogni elemento accompagni la sua importanza visiva; è un suggerimento e non un'esigenza, quindi allontanarsene non è un rilievo. Nessuno può verificare che un giudizio sia azzeccato: quello che si verifica è che il giudizio **esista**, con il suo autore e la sua data, perché uno sguardo che non è restato scritto non si distingue da uno che non è avvenuto. | Revisione del proprietario alla chiusura del pendente | AVVISA |

**Lo sguardo sullo schermo, dichiarato e non simulato (D-097).** UX-30 è entrata il 2026-11-28, lo stesso giorno e dallo stesso contrasto di CQ-26, ed è la sua metà non meccanica. L'esigenza di fuori chiedeva di valutare se la distribuzione e l'accessibilità per una persona «vanno bene». La parte misurabile è `CQ-26`; questa — se la distribuzione accompagna, se la gerarchia visiva lascia vedere quello che è importante, se l'insieme si può usare — **non è meccanica e nessuna prova può verificarla**. Fino a quel giorno l'allegato dichiarava, nella sua sezione 9, che lo sguardo sulla cattura è umano, e lì finiva: non si chiedeva che quello sguardo restasse scritto, né chi avesse guardato, né con che misure di schermo, né che cosa avesse detto. Il precedente della forma è proprio e vive in questo repositorio: `docs/REVISION_SEMANTICA_INTERFAZ.md` comincia dicendo che la revisione l'ha fatta un modello, **e lo dice in cima perché cambia come si legge**. La regola non esige che nessuno giudichi bene; esige che resti scritto **chi ha guardato, con che misure, in che data e che cosa ha detto**. Quello che una macchina guarda è la dichiarazione, e la verità della dichiarazione la decide una persona leggendo: la stessa frontiera di D-078, D-087, D-089 e D-095.

**Il criterio è del proprietario, ed è entrato suggerito e non obbligatorio.** Le parole sono sue, del 2026-11-28: *proporzione aurea nella distribuzione degli elementi*, e *magnitudine secondo la sua importanza visiva*. E la frase che definisce la regola è la terza che ha mandato: *suggerita, non obbligatoria*. Per questo il criterio vive nel livello dei dati come un valore che l'allegato **propone** — `layout_proportion`, con la stessa forma del limite di righe per file di `CQ-03`, che parte da trecento e che il progetto può cambiare — e non come una soglia a cui il proprietario debba rispondere. Allontanarsi dalla proporzione aurea **non è un rilievo**: quello che la regola chiede è che lo sguardo resti scritto, e il criterio suggerito è quello che dà a quello sguardo qualcosa contro cui guardare, invece di lasciarlo a «mi piace» e «non mi piace».

**Avvisa, e resta fuori dalla percentuale del tabellone.** Per lo stesso motivo di UX-28 e UX-29: nessun controllo può verificare che un giudizio sia corretto, e contare nel punteggio una regola che si soddisfa scrivendo un paragrafo produce un numero che è metà misura e metà opinione, che è proprio quello che D-047 ha deciso di non fare. Ed è dichiarato nel dato, non solo in questa prosa.

#### Le quattro facce di UX-30

| id | Faccia | Enunciato |
|---|---|---|
| UX-30.1 | Lo sguardo resta scritto | Degli schermi che un blocco tocca resta una constatazione scritta di chi ha guardato, in che misure di schermo, in che data e che cosa ha detto. Uno sguardo che non è restato scritto non si distingue da uno che non è avvenuto, e il blocco seguente non ha modo di sapere se qualcuno l'ha fatto. |
| UX-30.2 | Chi ha guardato si dice in cima | Se chi ha guardato è stato un modello e non una persona, la constatazione lo dice all'inizio e non alla fine, perché cambia come si legge tutto quello che viene dopo. Una revisione che non dichiara chi l'ha fatta si legge come se l'avesse fatta una persona. |
| UX-30.3 | Il verdetto nomina quello che non accompagna | Quello che lo sguardo lascia scritto è un verdetto — accompagna o non accompagna — e nomina lo schermo e la parte che non accompagna. Un paragrafo che dice che tutto si vede bene adempie la forma e non riporta niente, che è la stessa trappola che CQ-22.4 descrive per gli inventari. |
| UX-30.4 | Il criterio è suggerito, e si dice che lo è | Il criterio che il metodo suggerisce è la proporzione aurea nella distribuzione degli elementi e la magnitudine di ogni elemento secondo la sua importanza visiva, e si pubblica COME suggerimento: il progetto può dichiarare un altro criterio o nessuno, e allontanarsi da quello suggerito non è un rilievo. Un suggerimento riportato come esigenza trasforma un criterio di disegno in una compuerta che nessuno può difendere. |

### B6 — La domanda al proprietario

Il metodo ordina al modello di **chiedere** in più della metà dei suoi prompt: ventidue volte, in quindici dei ventisette file del corpus pubblicato. E fino al 2026-10-27 non diceva da nessuna parte **come si chiede**, così la forma restava all'improvvisazione e il proprietario riceveva la domanda sciolta: senza i dati che la giustificano, senza opzioni e senza raccomandazione. È la stessa asimmetria che il gradino 11 persegue -- qualcosa di esigito da un lato e non definito dall'altro -- nella direzione che costa di più: verso la persona che decide. Il metodo lo ha già fatto due volte: il gradino 8 non si è accontentato di "mostrami il rosso" e ha definito cosa è una ricevuta; il gradino 12 non si è accontentato di "riporta" e ha separato il verificato dal creduto.

| id | Enunciato | Verifica | Severità |
|---|---|---|---|
| UX-28 | Quando l'agente ha bisogno di una decisione del proprietario, la domanda arriva con le sue quattro parti e in questo ordine: i dati che la rendono necessaria, elencati; un paragrafo di non più di cinque righe che li colleghi e lasci vedere l'interrogativo; la domanda con le sue possibili risposte numerate; e la raccomandazione dell'agente. E alla profondità tecnica che il progetto ha dichiarato. Una domanda sciolta lascia al proprietario il lavoro di ricostruire perché gliela fanno. | Revisione del proprietario alla chiusura della pendenza | AVVISA |
| UX-29 | Quando quello di cui l'agente ha bisogno non è scegliere fra strade che esistono già ma **scoprire** — cosa serve all'utente, o che forma deve prendere la progettazione —, la domanda arriva aperta: senza lista chiusa di risposte, nominando quello che ancora non si sa e invitando a conversare su quello che è meglio per gli utenti dell'applicazione. La lista la scriverebbe chi ancora non sa, e la risposta che nessuno ha nominato non entra mai. UX-28 regge la domanda che decide; questa regge quella che scopre, e nel dubbio fra le due la domanda è di quelle che scoprono. | Revisione del proprietario alla chiusura della pendenza | AVVISA |
| UX-31 | Prima di proporre come una cosa verrà gestita, l'agente chiede fin dove deve arrivare la copertura —una dimostrazione, un sistema produttivo o uno d'impresa— e dice in faccia che la differenza tra una dimostrazione e un prodotto professionale sono proprio i casi che restano fuori. Poi indaga a fondo e mette sul tavolo il caso generale, il caso più complesso, le casistiche minori che arricchiscono la soluzione e i casi limite che escono dall'uso più complesso che il quadro funzionale rende prevedibile, elencati in tutte le loro varianti, con un quadro che li risolva tutti e non una pezza per caso, e ognuno con la sua fonte d'indagine, le sue alternative e il suo costo. Lo sforzo lo valuta l'agente; cosa resta dentro e cosa resta fuori lo sceglie il proprietario, e quello che resta fuori resta scritto come lasciato fuori. UX-29 regge la forma della domanda; questa regge la copertura di quello che si propone. | Revisione del proprietario alla chiusura del pendente | AVVISA |

**I tre livelli di profondità, e da dove vengono.** Il progetto ne dichiara uno e l'agente parla a quel livello: `beginner` (linguaggio di tutti i giorni, orientato al risultato, senza nomi di file né gergo), `decision_maker` (numeri misurati e conseguenze, senza percorsi di file: quello che il metodo usa per default) e `technical` (file, riga e comando). Non sono stati inventati per questa regola: il livello principiante è già la forma di tutto il metodo (D-025). Il nome del parametro e i tre valori vivono nel livello dei dati, in `project_config.communication_depth`, perché è quello che uno strumento consumatore deve leggere senza indovinare.

**Cosa questa regola non promette.** Un cancello può verificare che la clausola sia nei settantadue prompt e negli otto idiomi -- e lo fa; nessun test può verificare che una domanda concreta che un modello ha scritto un martedì abbia le sue quattro parti. Quello lo giudica il proprietario, ed è per questo che la regola avvisa e non blocca. Una regola che blocca e che nessuno può verificare è peggio di una regola che avvisa: è la stessa limitazione dichiarata che CQ-12 e CQ-14 hanno già.


**La domanda che decide e la domanda che scopre (D-096).** UX-29 è entrata il 2026-11-28 e l'ha chiesta il proprietario, e conviene dire da dove è uscita, perché non è uscita da un sistema che ha fallito: è uscita dal contrasto del metodo contro un insieme di regole di fuori che il proprietario ha portato, e una di quelle regole esige il contrario di quello che esige UX-28 — che nessuna risposta sia scegliere fra a, b e c, e che la conversazione inviti a parlare di quello che è meglio per gli utenti dell'applicazione. Lo scontro è reale ed è misurato in `PND-130`. L'uscita non è stata scegliere una delle due: è stata vedere che sono **due domande diverse** e che il metodo ne aveva scritta una sola. Quando si deve scegliere fra strade che esistono già, enumerare fa risparmiare tempo al proprietario, ed è per questo che UX-28 esiste e per questo funziona. Quando si deve scoprire cosa serve all'utente, enumerare è l'errore, e il danno è silenzioso, che è il peggio che possa essere: l'agente fabbrica tre opzioni plausibili, la conversazione sembra efficiente e ordinata, e la quarta risposta — quella che il proprietario aveva in testa e che nessuno ha nominato — non entra mai, perché la lista l'ha scritta chi ancora non sa.

**E il testo di UX-28 non si è toccato.** È deliberato ed è D-061: una decisione porta le parole del suo giorno. UX-28 resta **circoscritta** alla domanda che decide, e quella che la circoscrive è UX-29, che lo dice nel suo enunciato; riscrivere UX-28 per aggiungerle la parola «decisione» sarebbe stato editare una decisione perché sembrasse che ha sempre detto quello che oggi sappiamo. Quello che cambia con una regola nuova è il catalogo, non la storia del catalogo.

**Le tre facce che il proprietario ha aggiunto mentre questo si scriveva, con il suo motivo.** `UX-29.3` è sua ed è della progettazione: la progettazione deve avere **il suo spazio di chiacchiera non enumerata** prima di qualsiasi opzione, perché la forma di quello che si va a costruire si conversa e non si sceglie da una lista. E `UX-29.4` e `UX-29.5` escono da qualcosa che il proprietario ha misurato nella sua pratica: in progettazioni specifiche l'agente **non può rilevare da solo** le regole di progettazione di basso livello — quelle che la progettazione non dice e che l'agente completa con il suo criterio —, quindi il rilevamento deve essere intenso e deve chiedere in faccia se chi chiede è uno specialista che può modellare regole che l'agente non conosce. Le due facce sono i due lati di questo: dichiarare cosa si va a inferire e da dove esce (`UX-29.4`), e scrivere come data la regola che lo specialista detta (`UX-29.5`), perché l'agente non può sapere qual è quello che non sa, e un'inferenza che nessuno ha visto non si distingue da un requisito che qualcuno ha dato.

**Quello che questa regola non promette, detto qui e non quando fallirà.** Lo stesso che UX-28, e per lo stesso motivo: una porta può esigere che la clausola sia nei prompt degli otto idiomi, e nessuna prova può guardare una domanda concreta e dire se stava scoprendo o decidendo. Questo lo giudica il proprietario alla chiusura della pendenza, che è per cui avvisa e non blocca, e per cui resta fuori dalla percentuale del tabellone insieme al resto di quello che solo una persona può giudicare.

#### Le cinque facce di UX-29

| id | Faccia | Enunciato |
|---|---|---|
| UX-29.1 | La lista chiusa | Una domanda che scopre non arriva con le sue possibili risposte numerate, perché la lista la scrive chi ancora non sa e la risposta che nessuno ha nominato non entra mai. |
| UX-29.2 | La domanda aperta | Arriva nominando quello che non si sa e perché serve saperlo, una cosa alla volta, e invita a conversare su quello che è meglio per gli utenti dell'applicazione. |
| UX-29.3 | Anche la progettazione si conversa | La progettazione ha il suo spazio di chiacchiera non enumerata prima di qualsiasi opzione: la forma di quello che si va a costruire si conversa e non si sceglie da una lista. |
| UX-29.4 | L'inferenza dichiarata | Prima di completare con il suo criterio una regola di progettazione che la progettazione non dice, l'agente dichiara cosa va a inferire e da dove lo prende, perché chi chiede possa correggerlo prima che si costruisca con quello. |
| UX-29.5 | Chi chiede può sapere più dell'agente | Il rilevamento della progettazione è intenso e chiede in faccia se chi chiede ha regole di progettazione di basso livello proprie; se le ha, si scrivono come date e non si discutono contro il criterio dell'agente, perché l'agente non può sapere qual è quello che non sa. |

**La copertura di quello che l'agente mette sul tavolo (D-099).** UX-31 è entrata il 2026-11-29, il proprietario l'ha chiesta come premessa, ed è la metà che mancava a UX-29. UX-29 regge **la forma** della domanda quando l'agente ha bisogno di scoprire: senza lista chiusa, aperta, con il suo spazio nel disegno e con l'inferenza dichiarata. Quello che non regge è **la copertura di quello che si propone**, e per questo un agente poteva rispettarla alla lettera —chiedendo aperto sul caso generale— e non aver mai guardato il limite. Le parole del proprietario restano citate perché sono quelle che fissano l'obbligo: «il modello NON sa tutto, e quello che non sa deve indagarlo a fondo»; «deve proporre una gestione per il caso generale, il caso più complesso, le casistiche minori particolari che arricchiscono la soluzione e i casi limite che nascono dal modo d'uso più complesso prevedibile dal quadro funzionale, elencandoli tutti in tutte le loro varianti e proponendo un quadro risolutore per tutte»; e «la valutazione dello sforzo è del modello, la scelta è dell'utente». Misurato lo stesso giorno sul corpus castigliano: la parola «casistica», **zero apparizioni**; «caso limite» appare nella specifica del pendente, nel cammino evolutivo-correttivo e nei due manuali, sempre come un campo che il lettore riempie —«casi limite ed eccezioni»— e mai come l'esigenza di elencarli tutti né di portare il quadro che li risolve; e delle regole di questo allegato, nessuna esigeva indagare a fondo prima di proporre: la più vicina era `UX-29.4`, che obbliga a dire cosa si inferisce, non a scoprirlo.

**L'esempio che ha fissato l'asticella, e perché non è di aerodinamica.** L'ha portato il proprietario: un simulatore di galleria del vento sulle equazioni di Navier-Stokes. Il caso generale è il modellino di un'automobile di Formula 1, e lì basta un numero di Reynolds proporzionale alla lunghezza del modellino. Il caso più complesso, per tirare la massima efficienza dalla metrica, chiede il Reynolds **di ogni pezzo**, con la sua lunghezza caratteristica. E i casi limite —che Reynolds e Mach non si possono pareggiare allo stesso tempo in scala, la bolla laminare che appare su una corda piccola e non esiste sull'auto reale, l'impronta della ruota che gira su suolo mobile, l'ala che si deforma e cambia l'altezza di marcia, il diffusore bi-stabile dove la scansione che sale e quella che scende danno due verità— sono quelli che separano un giocattolo da uno strumento professionale. Nessuno appare se nessuno lo esige. E niente di tutto questo è di aerodinamica: la forma generale è che un caso generale scelto bene **copre** la casistica che il limite rivela, e che l'artefatto si sente finito giusto prima di smettere di esserlo.

**Il livello di copertura, che è la domanda che il proprietario ha aggiunto mentre questo si scriveva.** Mancava il limite: un elenco di varianti può crescere per sempre e il metodo deve distinguere la casistica che arricchisce da quella che solo gonfia. L'uscita non è un criterio dell'agente, è una **domanda al proprietario**, e l'ha portata lui: fin dove deve arrivare la copertura —una dimostrazione, un sistema produttivo o uno d'impresa—. È la prima domanda e non l'ultima, perché ordina tutte le altre; quello che il livello cambia è quanta casistica entra, mai se i casi si elencano. Vive nel livello dei dati come `coverage_depth`, con i suoi tre valori, per la ragione di sempre: è quello che uno strumento deve poter leggere senza indovinare. E **non ha valore predefinito**, a differenza di `communication_depth`: qui il metodo non sceglie per il proprietario, perché il livello di copertura non è una preferenza di stile ma la portata di quello che si costruirà, e senza dichiarare si riporta come non dichiarato —che non è lo stesso che coperto—.

**Le otto facce, e da dove è uscita ognuna.** Sono le più di qualsiasi regola di questo allegato, e non è eccesso di redazione: il proprietario ha dettato otto obblighi distinti e ognuno deve potersi spegnere da solo, che è per quello che esistono le facce. Sette escono dai suoi due messaggi di quel giorno, una per obbligo. L'ottava —`UX-31.8`— è la frase che ha chiesto che il proprietario abbia davanti **prima** di scegliere: che quello che si costruisce chiede una certa conoscenza professionale e che un prodotto professionale è molto diverso da una dimostrazione. Sta come faccia e non come ornamento della prosa perché è quello che rende informata la scelta di `UX-31.7`: scegliere la portata senza quella frase davanti è scegliere senza sapere cosa si sta lasciando fuori.

**Quello che questa regola non promette, detto qui e non quando fallirà.** Che l'elenco sia completo. Nessuna prova può guardare una lista di casi e dire se manca quello che conta —se potesse guardarlo, il caso mancante sarebbe già nella lista—, e per questo la regola avvisa, la giudica il proprietario alla chiusura del pendente e resta fuori dalla percentuale del cruscotto insieme a tutto il resto che solo una persona può giudicare. Quello che una macchina sì può esigere è la dichiarazione: che la clausola stia nei prompt degli otto idiomi, che i tre livelli che nomina siano esattamente quelli che il dato dichiara, e che il livello di copertura sia dichiarato o riportato come non dichiarato. La verità di quello che la dichiarazione dice la decide una persona leggendo, che è la stessa frontiera di D-078, D-087, D-089, D-095 e D-097.

#### Le otto facce di UX-31

| id | Faccia | Enunciato |
|---|---|---|
| UX-31.1 | Il livello di copertura si chiede per primo | Fin dove arriva la copertura lo dichiara il progetto —una dimostrazione, un sistema produttivo o uno d'impresa, con il nome che il dato dichiara— e il metodo non lo inventa: l'agente lo chiede prima di elencare, e senza dichiarare si riporta come non dichiarato e mai come coperto. Quello che il livello cambia è quanta casistica entra, mai se i casi si elencano. |
| UX-31.2 | L'indagine, con la sua fonte | Ogni caso che l'agente mette sul tavolo dice da dove è uscito: cosa ha indagato e dove l'ha letto. Un caso senza fonte non si distingue da uno inventato, e il proprietario non ha con cosa giudicare se l'agente sapeva o stava completando con il proprio criterio. |
| UX-31.3 | Le quattro classi di caso | Quello che si propone copre il caso generale, il caso più complesso, le casistiche minori che arricchiscono la soluzione e i casi limite che escono dall'uso più complesso che il quadro funzionale rende prevedibile, elencati in tutte le loro varianti. Una proposta che copre il caso generale e tace il limite si legge uguale a una completa. |
| UX-31.4 | Il quadro risolutore, e non la pezza per caso | I casi arrivano con un quadro che li risolve tutti, e non con un'eccezione sciolta per caso. Una lista di pezze cresce senza convergere e nessuno può dire quando è coperta; un quadro si può discutere, e quello che non entra in esso si vede. |
| UX-31.5 | La valutazione è dell'agente | Ogni caso arriva valutato dall'agente: le sue alternative, il suo sforzo e il suo costo. Il proprietario non deve stimare quello che l'agente può stimare, e una lista senza costo accanto obbliga a scegliere alla cieca. |
| UX-31.6 | Il caso che l'agente non ha visto | La proposta chiede in faccia se c'è un caso che il proprietario aggiungerebbe e che l'agente non ha visto. La lista l'ha scritta chi ancora non sa, che è la ragione di `UX-29.1` applicata qui: alla copertura, e non alla forma della domanda. |
| UX-31.7 | La scelta della portata è del proprietario, e resta scritta | Quale caso resta dentro e quale caso resta fuori lo sceglie il proprietario, caso per caso, e quello che resta fuori resta scritto **come lasciato fuori** e non scompare. Un caso scartato senza registro torna come sorpresa, e nessuno può dire se qualcuno l'ha pensato. |
| UX-31.8 | Una dimostrazione non è un prodotto professionale | Prima di scegliere, il proprietario ha scritto che quello che si costruisce chiede una certa conoscenza professionale e che la differenza tra una dimostrazione e un prodotto professionale sono i casi che restano fuori. Scegliere la portata senza quella frase davanti è scegliere senza sapere cosa si sta lasciando. |

## 6. Dove si aggancia, e quali artefatti produce

L'allegato non inventa gradini nuovi: si appende a quelli che esistono. Questo evita di duplicare cancelli ed evita il destino abituale degli elenchi di usabilità, che è essere letti una volta.

**Dove va (D-043).** È trasversale ai quattro tratti, con il peso principale nel Ciclo di Costruzione (gradini da 5 a 12), che è dove si decide e si costruisce. Non è un gradino proprio: un gradino numerato obbligherebbe a rinumerare la scala, altererebbe il conteggio dei passi e sottoporrebbe l'allegato alla traduzione obbligatoria dei contratti nelle otto lingue prima che la costruzione possa passare in verde, senza aggiungere nessun cancello che il ciclo non abbia già.

**Come si aggancia (D-044).** Una fonte canonica, cinque ancore e due ingressi precedenti. Il testo delle regole vive solo qui e i prompt lo citano; non lo copiano mai. Ripetere le regole dentro gli otto prompt del ciclo le diluisce (competono con il lavoro proprio di ogni gradino e l'agente le obbedisce diversamente ogni volta), le deriva (due copie dello stesso testo si disallineano da sole, che è l'antipattern che persegue il gradino 11) e non le rende più trasversali: quello che rende trasversale una regola è che ogni blocco passi per lo stesso cancello, non che la regola sia scritta dappertutto.

**L'unica regola che entra nel prompt, e perché (D-070).** UX-28 è l'eccezione scritta a quanto sopra, e conviene dire in cosa differisce dalle altre: quelle sono esigenze sul **sistema che si costruisce**, e il cancello le misura su artefatti che il progetto lascia scritti; UX-28 è un'esigenza sulla **conversazione in cui si costruisce**, e il solo modo perché il modello la obbedisca è che stia in ciò che il modello legge. Entra ristretta -- nomina le quattro parti e il parametro, e nient'altro -- in una sola redazione inglese identica negli otto idiomi. Ciò che questa eccezione **non** autorizza è copiare nessuna delle altre: l'argomento di D-044 resta intero per tutto ciò che un cancello può guardare.

**E dal 2026-11-28 sono due, e l'eccezione è di una classe e non di una regola (D-096).** UX-29 entra nel prompt per lo stesso argomento con cui entrò UX-28, e conviene dirlo così invece di aggiungere un'eccezione ogni volta: quello che l'eccezione copre non è «UX-28» ma **le regole sulla conversazione**, che sono quelle che nessuna porta può misurare su un artefatto, perché il loro unico luogo di obbedienza è quello che il modello legge. Le altre restano fuori, intere: l'argomento di D-044 vale completo per tutto quello che una porta può guardare, e questa nota non autorizza a copiare nel prompt nessuna regola sul sistema. Le due clausole entrano circoscritte — ognuna nomina la sua regola e quello che la sua regola esige della forma della domanda, e nulla di più — e l'enunciato completo delle due continua a vivere una sola volta, qui.

**E dal 2026-11-29 sono tre (D-099).** UX-31 entra nel prompt per l'argomento della classe, uguale alle due di sopra: quello che esige —chiedere il livello di copertura, indagare prima di proporre, portare le quattro classi di caso con il quadro che le risolve, valutare lo sforzo e lasciare la scelta al proprietario— avviene nella conversazione in cui si decide la portata, prima che esista l'artefatto che una porta potrebbe misurare. La clausola entra delimitata come le altre due —nomina la sua regola e quello che la sua regola esige, e niente più— e l'enunciato completo continua a vivere una sola volta, qui.

| Momento | Cosa si aggiunge | Perché lì |
|---|---|---|
| **Ingresso precedente 1** — definizione del perimetro | Il glossario dell'utente, in `docs/GLOSSARY.md` | Senza glossario, UX-01 e UX-24 non hanno con cosa confrontarsi. |
| **Ingresso precedente 2** — definizione del perimetro | L'elenco dei profili, in `docs/PROFILES.md` | Senza l'elenco, la matrice di B2 si inventa al gradino 5 e tutto ciò che ne deriva nasce senza fondamento. |
| **Ancora 1** — gradino 5 (il piano) | Ogni pendenza che tocca una schermata dichiara tre cose: a quale gruppo di convergenza appartiene (B1), quali profili la hanno e quali criteri di accettazione sono per profilo ("dato il profilo X, la persona può fare Y e non può fare Z"). Senza quella dichiarazione la pendenza non supera il gradino. | Qui *nascono* il raggruppamento e i profili: sono decisioni di pianificazione, non di codice. È l'ancora di maggior resa e quella che oggi non esiste. |
| **Ancora 2** — gradino 8 (prove in rosso) | La matrice diventa una prova che prima si vede fallire: per ogni profilo, il raggiungibile contro la sua riga (UX-11, UX-12, UX-15). | Senza questo la matrice è un documento che nessuno guarda. |
| **Ancora 3** — gradino 9 (qualità) | Il catalogo CQ completo con il suo adattatore e le sue soglie dichiarate; `docs/CODE_QUALITY.md` riporta per regola, non per numero unico. E la matrice come cancello (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | È l'unico posto dove il testo entra letterale come direttiva, ed è il cancello che corre in ogni blocco con cricchetto. |
| **Ancora 4** — gradino 10 (casi manuali) | Ogni caso si esegue **una volta per profilo colpito**, derivato dalla matrice e non scritto a mano. Un caso corso con un solo profilo non conta come eseguito. | I casi manuali sono l'unica verifica umana del metodo; se non si aprono per profilo, metà di B2 non si guarda mai. |
| **Ancora 5** — gradino 12 (verifica e resoconto onesto) | Il resoconto dice cosa si è misurato, cosa è rimasto in avvisa e quale regola è spenta, con il suo motivo, il suo autore e la sua data di revisione. | Zero danno silenzioso: un gruppo spento non può leggersi come adempiuto. |
| Manuale utente | Si organizza per i gruppi di B1 e dichiara, per gruppo, quali profili entrano. | Manuale e menu si nominano con le stesse parole o il glossario si rompe. |
| Chiusura di ogni blocco | Prova del primo clic (UX-07), cattura dell'ambiente reale (UX-27), la constatazione scritta dello sguardo (UX-30) e le due prove end-to-end della matrice. | Sono le verifiche che non si possono automatizzare. |

**Stato (D-049).** Le cinque ancore sono agganciate: il prompt iniziale dei gradini 5, 8, 9, 10 e 12 cita questa appendice nelle otto lingue, con un'unica formulazione inglese identica in tutte e la sua traduzione locale accanto. Il documento è pubblicato sul sito con il resto del metodo nelle otto lingue, e i suoi due prompt sono entrati in `docs/html/api/prompts.json` come contratto `anexo-h`: da lì `build/prompts.mjs` li confronta byte per byte nelle otto, altrimenti la costruzione fallisce.

I gradini 6, 7 e 11 ricevono al massimo una riga: il 6 già registra soglie ed eccezioni come decisioni (è il posto naturale dell'eccezione dichiarata), e l'11 è dove entra a colpi il caso della matrice scritta in quattro posti. Non si aggiunge loro testo proprio per non diluirli.

Gli artefatti, tutti in `docs/`: `CODE_QUALITY.md` (esteso), `USABILITY.md` (nuovo, con il risultato per regola e le eccezioni dichiarate), `PROFILE_MATRIX.md` (la tabella della specifica, che è al tempo stesso documento e fonte del menu) e `SPEC.md` (nuovo, il documento della specifica, scritto a partire da quella tabella e aggiornato nella stessa pendenza che la muove).

## 7. Configurazione

Un solo file per progetto dichiara strato 2 e strato 3. Esempio con la forma proposta, non con valori definitivi:

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "coverage_depth": "production",
  "measured_by": {
    "format": "prettier",
    "lint": "eslint",
    "types": "tsc",
    "complexity": "eslint-complexity",
    "duplication": "jscpd",
    "dead": "knip",
    "coverage": "vitest-coverage",
    "mutation": "stryker",
    "accessibility": "axe-core"
  },
  "tools": {
    "eslint": "9.12.0",
    "vitest": "2.1.3",
    "stryker": "8.6.0"
  },
  "thresholds": {
    "lines_per_file": 300,
    "lines_per_function": 40,
    "paths_per_function": 10,
    "minimum_coverage": 0,
    "mutation_target": 0,
    "end_users_outside_the_organisation": false,
    "acceptable_data_loss_window": "1h",
    "minimum_text_size": 14,
    "minimum_tap_target": 44,
    "screen_sizes": ["360x640", "1440x900"],
    "layout_proportion": "golden_ratio",
    "accepted_licences": ["MIT", "Apache-2.0", "BSD-3-Clause"]
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "report stampabile ereditato, senza token",
      "authorized_by": "proprietario",
      "review_date": "2027-01-31"
    }
  ]
}
```

**Le chiavi di quel file sono livello di dati e non si traducono** (D-051, D-075): in inglese, in ASCII puro, con il nome esatto che il dato dichiara —quelle di primo livello, quelle del registro di spegnimento (`gates/schema.json#project_config`) e gli identificatori di soglia (`gates/adapters.json`)— e **identiche negli otto idiomi**. Nella lingua del lettore vanno i **valori** che scrive una persona: il motivo di uno spegnimento, per esempio. Scritto misurato il 2026-10-29: fino a quel giorno l'esempio portava le chiavi tradotte —quattro vocabolari distinti negli otto idiomi e ottantasette nomi per ventiquattro caselle— e uno spegnimento scritto come l'esempio lo insegnava passava il cancello del metodo stesso **in verde**, con la regola spenta e il registro di quattro campi di D-046 mai guardato, perché il cancello legge `switched_off` e l'esempio diceva `exceptions`. `build/claves_configuracion.mjs` ora lo esige.

Le nove chiavi dentro `measured_by` sono le uniche **illustrative**, e questa è una decisione e non una distrazione: il metodo **non copre con che cosa si misura ogni regola**, che resta a giudizio di chi misura (decisione del proprietario, 2026-10-29). E `end_users_outside_the_organisation` è la soglia dell'escalation di CQ-18 (D-048, D-076): a `true` la regola blocca, a `false` l'escalation resta **declinata e registrata**, e non dichiarata viene riportata come soglia non dichiarata —cioè «escalation in attesa, nessuno l'ha guardata» e non la stessa cosa di averla declinata—. Non si usa `real_users` per questo: uno strumento interno può avere duecento utenti reali e nessuno fuori dall'organizzazione. E `acceptable_data_loss_window` è la soglia di `CQ-22` per la prova di distruzione e restituzione del gradino 20 (D-089): è il periodo di perdita di dati che il proprietario dichiara accettabile, e **risponde lui, non il metodo né l'agente**. Il valore dell'esempio è illustrativo come tutti quelli di sopra; quello che non è illustrativo è che senza quella risposta la cadenza della copia di sicurezza non si può contrastare contro nulla —una copia all'ora, una al giorno e nessuna sono ugualmente difendibili— e il cancello lo riporta come soglia non dichiarata.

E gli ultimi quattro sono delle due regole della geometria (D-097). `minimum_text_size`, `minimum_tap_target` e `screen_sizes` sono quelli di `CQ-26`: la dimensione minima del testo visibile, quella dell'area da centrare, e le misure di schermo in cui la verifica gira — che sono inoltre il suo denominatore, perché una misura che non si è potuta disegnare è rossa e mai verde. **Tutte tre le dichiara il proprietario e il metodo non ne inventa nessuna**: dipendono dal mezzo, dalla distanza a cui si legge lo schermo e da chi lo usa, e senza dichiarare si riportano come soglia non dichiarata. `layout_proportion` è diverso da tutti quelli di sopra e conviene dirlo: è l'unico valore di questa lista che l'allegato **suggerisce** invece di chiedere — la proporzione aurea nella distribuzione, con la magnitudine di ogni elemento secondo la sua importanza visiva — e si pubblica **come suggerimento**, che è quello che il proprietario ha deciso il giorno in cui è entrata `UX-30`. Il progetto può dichiarare un'altra proporzione o nessuna, e allontanarsi da quella suggerita non è un rilievo.

E `accepted_licences` è la soglia di `CQ-27` (D-101): la lista di licenze che il progetto accetta per quello che si trascina. **La dichiara il proprietario e il metodo non ne dichiara nessuna**, e non è prudenza: quale licenza è accettabile dipende da come si distribuisce il prodotto —un sistema che gira sul server del suo proprietario e uno che si consegna perché il cliente lo installi non hanno la stessa lista— e come si distribuisce è del progetto. Le tre dell'esempio sono illustrative come tutte quelle di sopra. Senza dichiarare si riporta come soglia non dichiarata, che è «nessuno ha guardato le licenze» e non lo stesso che non aver trascinato nessuna licenza di fuori dalla lista.

`communication_depth` è il parametro di UX-28 e prende uno di tre valori -- `beginner`, `decision_maker`, `technical`. Se il progetto non lo dichiara, l'agente usa `decision_maker` e lo dice: il default si dichiara, non si indovina.

`coverage_depth` è il parametro di UX-31 e prende uno di tre —`demo`, `production`, `enterprise`—: fin dove deve arrivare la copertura dei casi. È l'unico parametro di questa lista che **non ha valore predefinito**, ed è deliberato: `communication_depth` è una preferenza di stile e il metodo può scegliere per il proprietario senza danno, e il livello di copertura è la **portata di quello che si costruirà**, che non si indovina. Senza dichiarare si riporta come non dichiarato e l'agente lo chiede prima di elencare; quello che il livello cambia è quanta casistica entra, mai se i casi si elencano.

Gli due zeri sono deliberati e sono la parte che conta: la copertura minima la fissa il cricchetto con il misurato, e l'obiettivo di mutazione lo fissa il proprietario quando il progetto ha utenti. Se stanno a zero e nessuno li ha dichiarati, il cancello lo riporta come soglia non dichiarata invece di inventarla.

## 8. I due pezzi, nella forma che usa il metodo

**Qualità del codice.**

> Set up and maintain the code-quality gate for this project, configured for its frontend family. The core rules are the same in every project; what changes is how each one is measured and at which threshold. Install one formatter and one linter with a single shared configuration; enforce size limits per file and per function, complexity per function, duplication, dead code, declared-and-used dependencies, type checking where the language allows it, coverage with a ratchet, and secret scanning. Where the project has real users, add mutation testing scoped to the changed lines and record the score per block. Then extend the gate to the frontend itself: no business rule inside a screen, one typed client for every server call, one home for shared state, no user-visible string outside the translation catalogue, a stable identifier and role on every interactive element, styling only through tokens, and automatic basic accessibility checks. Every rule has a stable id, a severity (blocks, warns, records) and a named verifier. Thresholds and exceptions are declared by the owner in one configuration file; a rule switched off without a written exception is a gate failure, not a decision. Report the result per rule in `docs/CODE_QUALITY.md`, not as a single number.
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
> Prepara e mantieni il cancello di qualità del codice del progetto, configurato per la sua famiglia di frontend. Le regole del nucleo sono le stesse in ogni progetto; quello che cambia è con cosa si misura ciascuna e con quale soglia. Installa un solo formattatore e un solo linter con configurazione condivisa; fai rispettare limiti di dimensione per file e per funzione, complessità per funzione, duplicazione, codice morto, dipendenze dichiarate e usate, verifica dei tipi dove il linguaggio lo permette, copertura con cricchetto e scansione dei segreti. Dove il progetto ha utenti reali, aggiungi prove di mutazione limitate alle righe cambiate e registra il punteggio per blocco. Poi estendi il cancello al fronte: nessuna regola di business dentro una schermata, un client tipizzato unico per ogni chiamata al server, un solo posto per lo stato condiviso, nessun testo visibile fuori dal catalogo delle traduzioni, identificatore stabile e ruolo su ogni elemento interattivo, stili solo tramite token e verifica automatica dell'accessibilità di base. Ogni regola ha identificatore stabile, severità (blocca, avvisa, registra) e verificatore nominato. Le soglie e le eccezioni le dichiara il proprietario in un file di configurazione; una regola spenta senza eccezione scritta è un guasto del cancello, non una decisione. Riporta il risultato per regola in `docs/CODE_QUALITY.md`, non come numero unico.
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

**Usabilità.**

> Build the usability criteria for this project before writing the first screen, and enforce them where the method already has hooks. Group functionality by what the person came to do, never by the internal module or the data entity: every menu group is named with a user job in the project glossary, every functionality has exactly one canonical home, no functionality is orphaned, and every group is reachable in no more than three steps from the entry screen. Then declare accessibility in one matrix and derive everything from it: each functionality lists the profiles that have it, each functionality has at least one profile, each profile has at least one functionality and its own entry point, the navigation is generated from the matrix instead of written by hand, and every route checks the permission on the server because hiding an entry is not protecting it. Verify the matrix per profile with an end-to-end check that compares what is reachable with the matrix row: neither less nor more. Require the four states on every list (with data, empty, loading, error), a visible working indicator with the option to cancel long operations, an error message that says what happened and what to do without losing entered data, a primary action per screen, confirmation or undo for destructive actions, and a form that keeps what was typed. Run each manual test case once per affected profile, run the first-click check at the close of every block, and require a real screenshot of the test environment on every item that touches a screen. Record the result per rule, with owner-declared exceptions, in `docs/USABILITY.md`, and keep the matrix in `docs/PROFILE_MATRIX.md` as the single source of truth.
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
> Costruisci i criteri di usabilità del progetto prima di scrivere la prima schermata, e falli rispettare dove il metodo ha già agganci. Raggruppa le funzionalità per quello che la persona è venuta a fare, mai per il modulo interno né per l'entità di dati: ogni gruppo del menu si nomina con un lavoro dell'utente nel glossario del progetto, ogni funzionalità ha esattamente una casa canonica, nessuna resta orfana e ogni gruppo si raggiunge in non più di tre passi dalla schermata d'ingresso. Poi dichiari l'accessibilità in una sola matrice e ne derivi tutto: ogni funzionalità elenca quali profili la hanno, ogni funzionalità ha almeno un profilo, ogni profilo ha almeno una funzionalità e un punto d'ingresso proprio, la navigazione si genera dalla matrice invece di scriverla a mano, e ogni rotta verifica il permesso lato server perché nascondere una voce non è proteggerla. Verifica la matrice per profilo con una prova end-to-end che confronti il raggiungibile con la riga della matrice: né meno né più. Esigi i quattro stati in ogni elenco (con dati, vuoto, in caricamento, con errore), un indicatore visibile di lavoro in corso con possibilità di annullare quello lungo, un messaggio di errore che dica cosa è successo e cosa fare senza perdere il caricato, un'azione principale per schermata, conferma o annulla nelle azioni distruttive e un modulo che conservi lo scritto. Esegui ogni caso di prova manuale una volta per profilo colpito, esegui la prova del primo clic alla chiusura di ogni blocco ed esigi una cattura reale dell'ambiente di prova in ogni pendenza che tocchi una schermata. Registra il risultato per regola, con le eccezioni dichiarate dal proprietario, in `docs/USABILITY.md`, e mantieni la matrice in `docs/PROFILE_MATRIX.md` come fonte unica di verità.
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

## 9. Cosa questa proposta non fa

- **Non aggiunge un gradino.** Sono regole trasversali — di qualità del codice e di usabilità —, non una tappa nuova. Si appendono ai gradini che già esistono. **Quante sono non lo dice questa prosa: lo dichiara il dato pubblicato** (`heuristics.counts`), l'unica copia che non scade (D-090).
- **Non inventa un punteggio.** Un numero di "usabilità 78" non dice cosa aggiustare e si ottimizza nella direzione sbagliata. Si riporta per regola. La sezione 12 propone due cifre derivate, ma sono un conteggio di regole con la sua motivazione — non un voto di qualità né di usabilità — e non autorizzano a chiudere niente.
- **Non sostituisce il proprietario.** La prova del primo clic, la cattura e la prova di attività restano umane: sono l'unico strumento che distingue "funziona" da "serve".
- **Non porta soglie di fabbrica.** Quelle dell'adattatore sono un punto di partenza dichiarato; il progetto che non dichiara le sue eredita quelle e resta registrato come tale.
- **Non promette che il cancello rilevi il raggruppamento sbagliato.** Una macchina può verificare che non ci sia duplicazione né orfane; se il gruppo si chiama "Gestione", lo deve vedere una persona.

## 10. Le decisioni: cosa è rimasto risolto e cosa manca

### Risolte

| # | Decisione | Registro |
|---|---|---|
| 1 | **Trasversale al Ciclo di Costruzione, non gradino proprio.** La scala non si rinumera, il conteggio dei passi non si altera e l'allegato non eredita l'obbligo di tradurre un contratto di gradino. | D-043 |
| 2 | **Una fonte canonica con cinque ancore e due ingressi precedenti,** invece di copiare le quarantacinque regole dentro gli otto prompt del ciclo. | D-044 |
| 3 | **Due interruttori indipendenti** (qualità e usabilità), tre stati per regola (blocca, avvisa, spenta), adattatore per famiglia di frontend, soglie ed eccezioni dichiarate dal proprietario. | D-045 |
| 4 | **Disciplina dell'interruttore:** vive nella configurazione del progetto e non nel prompt; spegnere vale solo come decisione registrata con motivo, autore e data di revisione; lo spegnimento è osservabile nel resoconto; e l'interruttore si prova accendendo e spegnendo. | D-046 |
| 5 | **Severità iniziali, fissate regola per regola:** in qualità bloccano quattordici (da CQ-01 a CQ-06, CQ-08, da CQ-11 a CQ-17), CQ-09 blocca dove ci sono utenti reali e avvisano tre (CQ-07, CQ-10, CQ-18). In usabilità bloccano undici (UX-02, UX-03, da UX-08 a UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 solo registra e il resto avvisa. Né "tutto blocca" — il progetto non parte — né "tutto avvisa" — l'euristica è un ornamento. | D-048 |
| 6 | **L'accessibilità parte avvisando e sale a bloccante per dichiarazione del proprietario** quando il prodotto ha utenti finali fuori dell'organizzazione. Il default non si inventa: la salita si dichiara, con lo stesso meccanismo di ogni soglia (D-045). | D-048 |
| 7 | **La forma della domanda è una regola con identificatore (UX-28), ed entra nei prompt.** Il metodo ordinava di chiedere ventidue volte e non diceva mai come; la forma sono quattro parti in ordine e un livello di profondità dichiarato dal progetto. È l'eccezione scritta a D-044, ristretta e argomentata nella sezione 6. | D-070 |

### Chiuso in D-048, e le due correzioni che porta con sé

Le due domande che bloccavano la scrittura dei prompt hanno già risposta: la 1 nella riga 5 e la 2 nella riga 6. Ma la raccomandazione approvata aveva due errori di fatto, e restano scritti qui perché non tornino:

1. **Il difetto del conteggio.** Dove questo allegato diceva "ventisette regole" il numero corretto è **quarantacinque**: 18 di qualità (da CQ-01 a CQ-18) e 27 di usabilità (da UX-01 a UX-27). La cifra vecchia veniva da una bozza che ne contava solo metà. Corretto nelle sezioni 6 e 9 e annotato in D-048; il testo di D-044 si conserva come è stato scritto, perché una decisione è un registro e non si riscrive.
2. **Il formattatore, il linter, la dimensione e la complessità non si allentano.** Una versione precedente di questa raccomandazione li mandava ad "avvisa" per non bloccare progetti con debito ereditato. Non può essere: il gradino 9 già li blocca oggi, e questa estensione lo estende, non lo sostituisce. Il debito ereditato si risolve con un'eccezione dichiarata — con motivo e data di revisione — o con la linea base del cricchetto, non abbassando la severità della regola.

**E dal 2026-11-08 sono cinquantatré.** CQ-25 è entrata con D-095 e il conto è passato a 25 di qualità e 28 di usabilità; è la settima regola con **facce**, e la prima che non esce da un sistema costruito con il metodo ma da due rotture del sito dove il metodo si pubblica.

**E dal 2026-11-28 sono cinquantaquattro.** UX-29 è entrata con D-096 e il conto è passato a 25 di qualità e 29 di usabilità; è l’ottava regola con **facce** — cinque —, la seconda della famiglia B6, e la prima che non esce da un sistema né da una rottura ma dal contrasto del metodo contro un insieme di regole di fuori che il proprietario ha portato.

**E dal 2026-11-29 sono cinquantasette.** UX-31 è entrata con D-099 e il conto è passato a 26 di qualità e 31 di usabilità; è l'undicesima regola con **facce** —otto, le più di qualsiasi regola dell'allegato—, la terza della famiglia B6, e la prima le cui facce il proprietario ha dettato una per una nella stessa conversazione in cui ha chiesto la regola.

**E dal 2026-11-29, nel secondo lotto dello stesso giorno, sono cinquantotto.** CQ-27 è entrata con D-101 e il conto è passato a 27 di qualità e 31 di usabilità; è la dodicesima regola con **facce** —cinque—, la prima della famiglia Licenze, e la prima che entra per una distanza del metodo con se stesso: quello che questo repository già faceva su di sé e non chiedeva ai suoi lettori.

**E dal 2026-11-29, nel terzo lotto dello stesso giorno, sono sessanta.** CQ-28 e CQ-29 sono entrate con D-102 e il conto è passato a 29 di qualità e 31 di usabilità; sono le due prime della famiglia Specifica, CQ-28 è la regola con più **facce** della Parte A — sei — e CQ-29 è la prima della Parte A che resta **fuori dalla percentuale** del pannello, perché quello che giudica non lo può guardare nessuna verifica.

**E dal 2026-11-30, nel terzo lotto dello stesso giorno, sono sessantatre.** CQ-32 è entrata con D-110 e il conto è passato a 32 di qualità e 31 di usabilità; è la prima della famiglia Cifra misurata e la terza regola della Parte A che blocca con **rosso umano**, perché nessuna verifica può percorrere la prosa di un progetto in cerca di cifre.

**E dal 2026-11-30, nel secondo lotto dello stesso giorno, sono sessantadue.** CQ-31 è entrata con D-109 e il conto è passato a 31 di qualità e 31 di usabilità; è la prima della famiglia Rischio accettato e la prima regola del metodo che governa quello che accade **dopo** una decisione del proprietario, invece di quello che il sistema deve soddisfare.

**E dal 2026-11-30 sono sessantuno.** CQ-30 è entrata con D-105 e il conto è passato a 30 di qualità e 31 di usabilità; è la prima della famiglia Corrispondenza, la seconda della Parte A che resta **fuori dalla percentuale** del pannello, e la prima regola del metodo che non governa quello che il sistema deve soddisfare ma **come costruisce l'agente** quello che un altro documento ha già dichiarato.

**E dal 2026-11-28, nel secondo lotto dello stesso giorno, sono cinquantasei.** CQ-26 e UX-30 sono entrate con D-097 e il conto è passato a 26 di qualità e 30 di usabilità; sono la nona e la decima regola con **facce** — quattro ciascuna —, la prima della famiglia Geometria, e le prime due che entrano **in coppia**: una meccanica che blocca e una dichiarata che avvisa, perché separare quello che si misura da quello che si giudica è ciò che ha reso possibili entrambe.

**E dal 2026-11-07 sono cinquantadue.** CQ-22, CQ-23 e CQ-24 sono entrate con D-089 e il conto è passato a 24 di qualità e 28 di usabilità; sono la quarta, la quinta e la sesta regola con **facce**, e nello stesso cambio CQ-21 ha ricevuto la sua quarta faccia, che è la prima volta che una regola pubblicata guadagna una faccia dopo essere entrata.

**E dal 2026-11-03 sono quarantanove.** CQ-21 è entrata con D-087 e il conto è passato a 21 di qualità e 28 di usabilità; è la terza regola con **facce** e la prima che entra con il limite di quello che può verificare scritto nella sua propria sezione.

**E dal 2026-11-01 sono quarantotto.** CQ-19 e CQ-20 sono entrate con D-078 e il conto è passato a 20 di qualità e 28 di usabilità; sono le prime due regole con **facce**, che è la forma che descrive la sezione 2.

**E dal 2026-10-27 sono quarantasei.** UX-28 è entrata con D-070 e il conto è passato a 18 di qualità e 28 di usabilità. La nota di sopra si conserva così come è stata scritta, perché anche una correzione è un registro; ciò che una regola nuova cambia è il conto, non la storia del conto.

E una limitazione dichiarata, perché è l'unica della sua classe: **CQ-12 e CQ-14 bloccano con rosso umano.** Nessuno strumento prova che una schermata non decida regole di business. Si verificano alla chiusura della pendenza, con il caso manuale davanti e lo stesso criterio di UX-22 e UX-27; se il progetto non può sostenere quella chiusura, scendono ad AVVISA per decisione registrata. Una regola che blocca e che nessuno verifica è peggio di una regola che avvisa.

### Pendente di calendario, non di decisione

**La traduzione.** Fatta: l'appendice esiste nelle otto lingue e i suoi due prompt fanno parte dell'API dei prompt, con il testo inglese identico byte per byte nelle otto versioni (lo esige D-043 e lo verifica `build/prompts.mjs` a ogni costruzione). Il castigliano resta il canonico: se mai una traduzione e il castigliano discordano, vince il castigliano e la traduzione si corregge nello stesso cambiamento.

**E ciò che quella precedenza non dice, scritto da D-120 perché il proprietario lo ha chiesto: cosa succede quando è la fonte a sbagliarsi.** La regola di precedenza non si sospende, dunque propaga l'errore, e una traduzione che era giusta resta registrata come quella deviata. Ci sono due casi misurati, entrambi in questo repository ed entrambi trovati da una persona che leggeva: `README.md` non elencava questa appendice nella sua tabella e le sette traduzioni la elencavano (D-061); e la scheda del glossario portava un conteggio di regole già scaduto in sei delle otto lingue, e le due che lo avevano **giusto** erano il francese e l'italiano, con il castigliano — quello che comanda — sbagliato. Quindi, da ora: **una divergenza fra il castigliano e una traduzione è un rilievo, e il rilievo non presume quale dei due lati sia sbagliato.** La precedenza resta — senza di essa ci sono otto fonti —; ciò che cambia è che la divergenza si rileva nelle due direzioni e la risolve il proprietario, che è la forma che D-072 ha già scelto per il vocabolario della pagina iniziale. La guarda `build/simetria_entre_idiomas.mjs`, con il suo universo scritto nella sua intestazione: le intestazioni, le righe di tabella e l'insieme dei documenti del metodo che ogni versione nomina. E ciò che nessuna verifica può fare, detto qui e non quando fallisce: verificare che un paragrafo dica la stessa cosa nelle otto lingue. Quello lo giudica una persona leggendo.

## 11. Come si verifica che il cancello vigili

Un'euristica che non cambia niente quando la si accende o la si spegne non è un cancello, è decorazione. La prova di accettazione dell'implementazione (PND-002) è un progetto fixture con violazioni deliberate di ogni famiglia:

| Scenario | Risultato esatto |
|---|---|
| Qualità accesa, con violazione | Rosso, nominando la regola e il file dove sta la violazione. |
| Qualità spenta **con registro** | Verde, e il resoconto **dice** che è spenta, da quando e chi l'ha autorizzata. |
| Qualità spenta **senza registro** | Rosso. Spegnere senza motivo scritto è un guasto, non un'assenza di regola. |
| Usabilità accesa, con profilo che raggiunge troppo | Rosso in UX-12, con il profilo e la funzionalità nominati. |
| Usabilità accesa, con funzionalità senza riga nella matrice | Rosso in UX-08 alla chiusura della pendenza (UX-16). |
| Entrambi i gruppi spenti | Verde in entrambi, con le due righe di spegnimento nel resoconto. |
| Si pianta una violazione di una regola che **avvisa** | Verde, e si apre una pendenza che nomina la regola e il file: avvisare non è approvare. |
| Si pianta una violazione di una regola che **blocca** | Rosso, con regola, file e rimedio nominati. E non c'è cruscotto: la media non chiude blocchi. |
| Cruscotto: si spegne una regola **con registro** | La conformità può salire, ma la **copertura del cancello scende** e la cifra si pubblica con la motivazione che lo spiega. Con una sola cifra questo scenario passerebbe inosservato; è la prova che le due cifre esistono per un motivo (D-047). |
| Cruscotto: due corse con regolamenti diversi | Le due cifre si mostrano con la loro impronta (versione del catalogo, regole attive e spente, adattatore, versioni degli strumenti) e **non si graficano come serie continua**: sono due metri diversi e dirlo fa parte del risultato. |
| Cruscotto: regolamento non valido (regola spenta senza registro) | Non emette cifre. L'uscita è rossa, non un cruscotto con un asterisco. |
| Cruscotto: conformità alta con una regola che blocca in rosso | Il blocco **non si chiude**. Il cruscotto fa la media; il verde lo decide ogni regola, una per una. |
| Cruscotto: la percentuale migliora toccando solo l'automatico | La percentuale sale e la linea di verifica umana non si muove; si riporta a parte e il resoconto non somma le due cose in un numero unico. |

Quello che si guarda non è solo il colore: si guarda che le due righe di spegnimento **esistano** nel resoconto. Un risultato verde senza quella riga è l'unico guasto che questa prova non può rilevare da sola per colore, e per questo si verifica leggendo l'uscita.

## 12. Il cruscotto di conformità (DECISO: due cifre, D-047)

**Stato.** Deciso il 2026-10-22 in D-047: il cruscotto va con due cifre, con l'impronta del regolamento, con cricchetto, con l'umano fuori dalla percentuale e con la motivazione obbligatoria. Non autorizza a chiudere blocchi. Quello che segue è la specifica che l'implementazione (PND-002) deve rispettare.

**Cos'è.** Un derivato deterministico del risultato per regola che il cancello ha già emesso. Non misura niente di nuovo né giudica niente di nuovo: conta. Se il cruscotto potesse cambiare il verdetto di una regola ci sarebbero due fonti di verità per la stessa cosa, che è esattamente quello che l'allegato combatte in UX-10 (la navigazione deriva dalla matrice) e in CQ-14 (un solo posto per lo stato).

**Cosa non è.** Non è un criterio di accettazione. Nessuna cifra autorizza a chiudere un blocco: il verde o il rosso lo decide ogni regola che blocca, una per una. Il cruscotto descrive la tendenza e segnala cosa guardare. Se si comincia a usarlo come soglia di chiusura, ha smesso di servire, perché la via più corta per alzare un numero è spegnere regole.

**Due cifre, mai una.**

| Cifra | Formula | Cosa misura | Come si muove |
|---|---|---|---|
| **Conformità** | regole che passano ÷ regole attive | quanto è pulito quello che si sta guardando | sale quando si aggiusta |
| **Copertura del cancello** | regole attive ÷ regole dichiarate nel catalogo | quanto dell'allegato sta davvero guardando | scende quando si spegne una regola |

La ragione per cui sono due: spegnere una regola **alza** la conformità e **abbassa** la copertura. Con una sola cifra spegnere è gratis e il cruscotto premia la cecità. Con due cifre che si muovono in direzioni opposte, la scorciatoia sparisce: per mostrare un cruscotto migliore bisogna aggiustare codice, non spegnere regole. E la copertura non si può alzare senza misurare.

**L'impronta del regolamento.** Ogni registrazione conserva con quale metro è stata calcolata: versione del catalogo, regole attive e spente, adattatore di frontend e versioni degli strumenti. Senza questo, un 82 di ieri e un 91 di oggi non sono la stessa misura anche se si scrivono uguale: sono due regolamenti diversi e la serie è falsa. Due cifre senza impronta producono un'illusione di progresso, che è peggio di non avere cruscotto. Se l'impronta cambia, la registrazione si marca come **non confrontabile** o lo storico si ricalcola con il metro vigente; mai si grafica accanto senza dirlo.

**Cricchetto.** La conformità non scende da un blocco al successivo senza una decisione registrata che lo spieghi. È lo stesso meccanismo che la copertura delle prove ha già in CQ-08: il numero di oggi è il pavimento di domani. Scendere non è proibito; scendere senza registro, sì.

**Cosa non entra nel conto.** Quello che solo una persona può giudicare — la prova del primo clic (UX-07), la prova di attività (UX-06), la cattura (UX-27), la constatazione scritta dello sguardo (UX-30), UX-28, UX-29, la copertura di quello che si propone (UX-31), la copertura della specifica (CQ-29), la corrispondenza tra il costruito e il dichiarato (CQ-30) e tutti i casi manuali — si registra come passato o fallito, per blocco, con nome e data, e si riporta a parte come copertura di verifica umana. Non entra nella percentuale di conformità. Se si mescolano, il risultato è un numero che è sessanta per cento misurazione e quaranta per cento opinione, e nessuno può dire quale sia quale. Per questo la sezione 9 vale ancora: il cruscotto non inventa un voto di usabilità, conta regole.

**Come si falsifica.** Amplia la prova di accettazione della sezione 11:

| Scenario | Risultato esatto |
|---|---|
| Si pianta una violazione di una regola che blocca | La conformità scende esattamente di una regola sulle attive, e appare il rosso con la regola nominata. |
| Si spegne una regola con registro | La conformità può salire; la copertura scende di una regola sulle dichiarate; il resoconto nomina la regola, il motivo e la data di revisione. |
| Si spegne senza registro | Rosso, e non si emette cruscotto: un regolamento non valido non produce cifre. |
| Stesso albero e stessa configurazione, due corse | La stessa cifra, identica. |
| Cambia la configurazione fra due blocchi | Le due registrazioni restano marcate come non confrontabili, o lo storico si ricalcola con il metro vigente. |
| Il cruscotto si usa come criterio di chiusura | Uso indebito, non scenario valido: il verde lo decide la regola, non la media. |

**Dove appare.** Nel resoconto onesto del gradino 12 (ancora 5), e in questo ordine: prima il verdetto binario del cancello, poi le due cifre, poi cosa è spento e fino a quando, poi il movimento contro il blocco precedente con la sua causa nominata. Sempre con la motivazione: *è scesa di quattro punti: CQ-15, tre stringhe fuori dal catalogo nella schermata di incasso*. Una cifra senza motivazione è rumore; la motivazione è quello che la rende azionabile per un proprietario che non legge codice.

**Rischio dichiarato.** Il cruscotto lo leggerà il proprietario, che non legge codice, e per questo vorrà che salga. Il numero diventa l'obiettivo, e l'obiettivo sposta lo scopo. Le difese sono quelle sopra, e sono cinque: due cifre che si contraddicono quando si spegne, l'impronta che impedisce di confrontare metri diversi, il cricchetto che non lascia scendere senza registro, l'umano fuori dalla percentuale e la motivazione obbligatoria, con il cancello che non si negozia per media. Se una delle cinque cade, il cruscotto si spegne: un cruscotto usato male fa più danno che non averlo.

## 13. Registro

Ogni decisione di questo allegato resta in `docs/DECISIONES.md` con data, autore, citazione testuale e file di impatto: D-043 (forma), D-044 (meccanismo), D-045 (interruttori), D-046 (disciplina dell'interruttore), D-047 (il cruscotto con due cifre). L'implementazione e i suoi criteri di accettazione vivono in PND-002.

Non resta nessuna decisione aperta: la forma (D-043 e D-044), gli interruttori (D-045 e D-046), il cruscotto (D-047) e le severità iniziali con il peso dell'accessibilità (D-048) sono decise. Il testo viaggia nelle otto lingue e fa parte dell'API dei prompt, il che chiude l'unico punto che restava in calendario.
