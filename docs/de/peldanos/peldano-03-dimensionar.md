# Schritt 3 — Dimensionieren, bevor die Architektur entworfen wird (Schrittvertrag)

**Abschnitt:** Start.
**Wann:** einmal, nach der Definition und bevor das Skelett gebaut wird; wird
neu gemacht, wenn das Geschäft seine Größenordnung ändert.
**Form:** Gespräch: der Agent rechnet und legt Optionen vor; du wählst.
**Größe:** immer verpflichtend, aber proportional: in einem kleinen Projekt kann die Dimensionierung
eine halbe Seite und eine einzige Entscheidung sein („passt jahrelang in SQLite“). Was sie nicht
kann, ist nicht gemacht zu werden, denn die Frage „wie stark wird es wachsen?“ kostet fünf Minuten
und die falsche Antwort kostet Wochen.

## Wozu er dient

Triff die strukturellen Entscheidungen —welche Datenbank-Engine, ob die Schnittstelle synchron
oder asynchron ist, wie viel Nebenläufigkeit— mit Zahlen und nicht nach Geschmack. Es ist der
Schritt, dessen Überspringen am teuersten kommt, und ich sage das aus eigener Erfahrung: in einem
meiner Systeme habe ich mit JSON-Dateien angefangen, und als ich maß, stellte sich heraus, dass es
3,4 Millionen Zeilen pro Jahr erzeugen würde; die Schnittstelle danach zu ändern kostete eine ganze
Etappe der Neuentwicklung [Ref. 15](../REFERENCIAS.md#ref-15).

Es gibt einen Schlüsselpunkt, den du im Kopf behalten solltest: **es gibt Daten, die nur das
Geschäft hat** (wie viele Entitäten, wie viele Ereignisse pro Entität, wie viele Operatoren in der
Spitze, wie lange aufbewahrt werden muss), und das Modell kann sie nicht erschließen. Was es
erschließen kann, ist das Abgeleitete. Deshalb verlangt der Prompt von ihm, zu bewerten, ob die
Primärdaten vollständig sind, und die fehlenden zu erfragen, statt sie mit sicherer Miene zu
schätzen. Wer weiß, was ihm zum Rechnen fehlt, ist das Modell, nicht ein Formular.

Und eine zweite Idee, die du mitnehmen sollst: die **asymmetrischen Entscheidungen**. Es gibt
Entscheidungen, die sehr wenig kosten, wenn du sie triffst und sie sich als unnötig erweisen, und
sehr viel, wenn du sie nicht triffst und sie sich als nötig erweisen. Die Persistenzschnittstelle
asynchron ab der ersten Zeile ist das kanonische Beispiel: wenn die Engine am Ende synchron ist,
war ein `await` zu viel; wenn sie am Ende asynchron ist und du es nicht vorgesehen hast, muss alles
neu geschrieben werden. Diese Entscheidungen triff immer, wenn sie billig sind, auch wenn sie heute
nicht nötig sind.

Und es gibt eine zweite Hälfte, die der Name des Schritts seit dem ersten Tag ankündigt: **den
Entwurf**. Dimensionieren ist kein Zweck; es ist das, was dich die grobe Form des Systems wählen
lässt —ein Programm oder mehrere, die miteinander sprechen, eine Datenbank oder mehrere, mit oder
ohne einen Puffer zwischen den Teilen— mit den Zahlen vor Augen. Darum hat der Schritt einen dritten
Prompt, angekettet an die Aufzeichnung, die der zweite gerade geschrieben hat: dieselben Zahlen,
benutzt für die Entscheidung, die am teuersten später zu ändern ist.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- **Erhebung der Mengendaten** des Geschäfts, so generisch benannt: Hauptentitäten und ihr
  Wachstum, Ereignisse pro Entität, gleichzeitige Operatoren und Zeitpunkt der Spitze,
  Aufbewahrungsdauer der Daten, Ausnahmelasten (Kampagnen, Abschlüsse), erwartetes Wachstum. Die
  Erhebung ist von Natur aus unvollständig; der Agent bewertet und fragt.
- Wenn es ein Vorgängersystem gibt: Lesezugang zu seiner Datenbank, um echte Zahlen statt
  Schätzungen zu holen.
- `PROJECT.md` und der semantische Baum (Schritt 2): die Entitäten des Baums sind die, die
  dimensioniert werden müssen.

- **Die Größen, die die Form des Systems erzwingen**, generisch benannt: Benutzer, relevante Daten,
  Kunden und gespeicherte Daten, Transaktionen pro Tag pro Kunde und pro Benutzer, Schnittstellen zu
  anderen Systemen und Austausche pro Schnittstelle, Funktionen, die künstliche Intelligenz
  benutzen, und Aufrufe pro Tag, und alles, was dem System eigen und besonders ist und was keine
  dieser Zeilen nennt. Es sind Daten des Geschäfts: der Agent fragt danach, er schätzt sie nicht.

## 2. Prompts

**Zu Beginn:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- `docs/VOLUME_SURVEY.md`: die Erhebung der Mengendaten, geschrieben mit dem Eigentümer der Domäne
  (oder mit dir selbst, wenn das Projekt deines ist). Für jede Hauptentität des semantischen
  Baums: wie viele es heute gibt, wie viele pro Monat dazukommen, wie viele Ereignisse jede
  erzeugt (ein Termin erzeugt drei Nachrichten; eine Genehmigung erzeugt so und so viele
  Abfragen); wie viele Personen zur Spitzenzeit arbeiten und wann die Spitze ist; wie lange die
  Daten aufbewahrt werden; welche außergewöhnlichen Lasten es gibt (Kampagnen, Monatsabschlüsse,
  der Montag nach einem Feiertag); welches Wachstum sie erwarten und ob sich das System an andere
  verkaufen ließe. Und das Wichtigste: für jede Zahl, woher sie kommt („das hat die Leiterin
  gesagt“, „im Heft vom September gezählt“, „angenommen“). Annahmen werden als Annahmen markiert;
  sie werden nicht als Daten verkleidet.
- `PROJECT.md` und `docs/SEMANTIC_TREE.md` (Schritt 2), geschlossen: die Entitäten, die
  dimensioniert werden müssen, sind die des Baums.
- Wenn es ein Vorgängersystem mit Datenbank gibt: ein nur lesender Zugang, damit der Agent echte
  Zahlen zieht statt Schätzungen, mit der Verbindungszeichenfolge außerhalb des Repositorys und
  dem Namen der Variablen in der Erhebung notiert.
- Akzeptabler Mindestzustand: jede Entität des Baums hat mindestens eine Zahl mit ihrer Quelle,
  auch wenn mehrere „angenommen“ sagen. Der Agent wird dich nach den Annahmen fragen; diese
  Nachfrage ist der Schritt, der funktioniert.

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

> [de]
> Bevor wir irgendeine Architektur vorschlagen, dimensionieren wir das System. Lies `PROJECT.md`
> und die Mengenerhebung in `docs/VOLUME_SURVEY.md`. Unterscheide Primärdaten (Fakten, die nur
> das Geschäft kennt) von abgeleiteten Daten (was sich aus den Primärdaten berechnen lässt).
> Bewerte, ob die Primärdaten vollständig genug sind, um das Folgende zu berechnen; wenn eine
> Primärzahl fehlt oder als Annahme markiert ist, bitte mich um alle fehlenden Zahlen, bevor du
> weitermachst. Schätze nie eine Primärzahl. Wenn ein Vorgängersystem abgefragt werden kann,
> verwende seine echten Zahlen und gib an, woher jede stammt. Mit vollständigen Primärdaten
> berechne, mit sichtbarer Rechnung: Zeilen pro Jahr für die drei größten Tabellen,
> Nebenläufigkeit in der Spitze, Datenvolumen nach fünf Jahren, und was zuerst bricht, wenn alles
> mit zehn multipliziert wird. Lege dann drei Optionen für Persistenz und Nebenläufigkeit vor,
> jede mit den Kosten, später zu den anderen zu migrieren. Wähle nicht: ich wähle. Schreibe
> keinen Code.
>
> Wenn du eine Entscheidung von mir brauchst, stelle die Frage mit den vier Teilen von UX-28
> (`docs/ANEXO_HEURISTICAS.md`) und in dieser Reihenfolge: die Daten, die die Frage nötig machen,
> aufgelistet; ein Absatz von höchstens fünf Zeilen, der sie verbindet und die Frage sichtbar
> macht; die Frage selbst mit ihren möglichen Antworten durchnummeriert; und deine Empfehlung.
> Sage es in der technischen Tiefe, die das Projekt in `communication_depth` erklärt hat
> —`beginner`, `decision_maker` oder `technical`—; hat das Projekt keine erklärt, nimm
> `decision_maker`.
>
> Wenn du keine Entscheidung brauchst, sondern etwas herausfinden musst — was den Benutzern dient
> oder welche Form der Entwurf annehmen soll —, frag offen, als Gespräch, mit den vier Forderungen
> von UX-29 (`docs/ANEXO_HEURISTICAS.md`): ohne durchnummerierte Antwortliste, denn die Liste würde
> der schreiben, der es noch nicht weiß; benenne, was du nicht weißt und warum es wichtig ist, eine
> Sache auf einmal; lass diesen offenen Raum auch im Entwurf, vor jeder Option; und bevor du eine
> Entwurfsregel auf niedriger Ebene auffüllst, die der Entwurf nicht ausspricht, sag mir, was du
> schließen willst und woher du es nimmst, und frag mich, ob ich dafür eigene Regeln habe. Im
> Zweifel zwischen Entscheiden und Herausfinden behandle die Frage als eine, die herausfindet.
>
> Bevor du vorschlägst, wie etwas behandelt wird, frag mich, wie weit die Abdeckung reichen muss,
> und schreib es in `coverage_depth` — `demo`, `production` oder `enterprise`: das Projekt erklärt
> es, es gibt keinen Vorgabewert, und wenn es nicht erklärt ist, nimm keinen an. Sag mir in
> derselben Frage, dass das, was gebaut wird, professionelles Wissen verlangt, und dass der
> Unterschied zwischen einer Demonstration und einem professionellen Produkt genau die Fälle sind,
> die draußen bleiben. Dann untersuche die Sache in der Tiefe und bring, mit den acht Forderungen
> von UX-31 (`docs/ANEXO_HEURISTICAS.md`): den allgemeinen Fall, den komplexesten Fall, die
> kleineren Fallgruppen, die die Lösung bereichern, und die Randfälle, die aus der komplexesten
> Nutzung kommen, die der funktionale Rahmen vorhersehbar macht, in allen ihren Varianten
> aufgezählt; einen Rahmen, der sie alle löst, und nicht einen Flicken pro Fall; zu jedem Fall, wo
> du ihn recherchiert hast, deine Alternativen und was er kostet; und die Frage, ob es einen Fall
> gibt, den ich hinzufügen würde und den du nicht gesehen hast. Den Aufwand bewertest du; was drin
> bleibt und was draußen bleibt, wähle ich, und was draußen bleibt, wird als ausgelassen
> aufgeschrieben.
>
> Antworte in meiner Sprache.

Was ich hier verlange, Klausel für Klausel: Primärdaten von abgeleiteten unterscheiden (das ist
die Unterscheidung, die die Erfindung verhindert); **die fehlenden Primärdaten erfragen und sie
nie schätzen**; echte Zahlen des Vorgängersystems verwenden, wenn es eines gibt, mit ihrer Quelle;
das Abgeleitete mit sichtbarer Rechnung berechnen, damit du sie nachrechnen kannst; das Szenario
„mal zehn“, das zeigt, was zuerst bricht; drei Optionen mit den Kosten, zwischen ihnen zu
migrieren, denn die Entscheidung ist nicht nur „welche“, sondern „wie viel kostet es, sich zu
irren“; und dass er weder wählt noch Code schreibt, denn dieser Schritt ist einer der Entscheidung,
nicht des Bauens.

**Zum Abschluss:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Die drei Optionen, die der Agent vorgelegt hat, gelesen, und mindestens eine Rechnung von dir
  von Hand nachgerechnet (zum Beispiel Zeilen pro Jahr der größten Tabelle): sie muss dasselbe
  ergeben.
- Die Primärdaten, die er von dir verlangt hat, wirklich beschafft (im Heft gezählt, beim
  Eigentümer nachgefragt) und im Chat gegeben; keines von dir geschätzt, um aus der Sache
  herauszukommen.
- Deine Wahl, mit dem Buchstaben der Option und einer Begründung in einer Zeile, von dir
  entschieden und, wenn es einen Eigentümer gibt, mit ihm.
- Akzeptabler Mindestzustand: die nachgerechnete Rechnung stimmt überein, die Annahmen sind zu
  Daten mit Quelle geworden, und die Option ist gewählt. Wenn die Rechnung nicht übereinstimmt,
  schließ nicht ab: frag.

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

> [de]
> Ich wähle Option [B]. Halte in `docs/SIZING.md` fest: die Primärdaten mit ihrer Quelle, die
> abgeleiteten Daten mit ihrer Rechnung, die drei Optionen, die gewählte und warum, und die
> Entscheidungen, die wir „vorsichtshalber“ treffen, obwohl sie heute nicht nötig sind (zum
> Beispiel: die Persistenzschnittstelle ist ab der ersten Zeile asynchron, auch wenn die erste
> Engine synchron ist). Nimm die Fragen auf, die du gestellt hast, und meine Antworten.
>
> Wenn du eine Entscheidung von mir brauchst, stelle die Frage mit den vier Teilen von UX-28
> (`docs/ANEXO_HEURISTICAS.md`) und in dieser Reihenfolge: die Daten, die die Frage nötig machen,
> aufgelistet; ein Absatz von höchstens fünf Zeilen, der sie verbindet und die Frage sichtbar
> macht; die Frage selbst mit ihren möglichen Antworten durchnummeriert; und deine Empfehlung.
> Sage es in der technischen Tiefe, die das Projekt in `communication_depth` erklärt hat
> —`beginner`, `decision_maker` oder `technical`—; hat das Projekt keine erklärt, nimm
> `decision_maker`.
>
> Wenn du keine Entscheidung brauchst, sondern etwas herausfinden musst — was den Benutzern dient
> oder welche Form der Entwurf annehmen soll —, frag offen, als Gespräch, mit den vier Forderungen
> von UX-29 (`docs/ANEXO_HEURISTICAS.md`): ohne durchnummerierte Antwortliste, denn die Liste würde
> der schreiben, der es noch nicht weiß; benenne, was du nicht weißt und warum es wichtig ist, eine
> Sache auf einmal; lass diesen offenen Raum auch im Entwurf, vor jeder Option; und bevor du eine
> Entwurfsregel auf niedriger Ebene auffüllst, die der Entwurf nicht ausspricht, sag mir, was du
> schließen willst und woher du es nimmst, und frag mich, ob ich dafür eigene Regeln habe. Im
> Zweifel zwischen Entscheiden und Herausfinden behandle die Frage als eine, die herausfindet.
>
> Bevor du vorschlägst, wie etwas behandelt wird, frag mich, wie weit die Abdeckung reichen muss,
> und schreib es in `coverage_depth` — `demo`, `production` oder `enterprise`: das Projekt erklärt
> es, es gibt keinen Vorgabewert, und wenn es nicht erklärt ist, nimm keinen an. Sag mir in
> derselben Frage, dass das, was gebaut wird, professionelles Wissen verlangt, und dass der
> Unterschied zwischen einer Demonstration und einem professionellen Produkt genau die Fälle sind,
> die draußen bleiben. Dann untersuche die Sache in der Tiefe und bring, mit den acht Forderungen
> von UX-31 (`docs/ANEXO_HEURISTICAS.md`): den allgemeinen Fall, den komplexesten Fall, die
> kleineren Fallgruppen, die die Lösung bereichern, und die Randfälle, die aus der komplexesten
> Nutzung kommen, die der funktionale Rahmen vorhersehbar macht, in allen ihren Varianten
> aufgezählt; einen Rahmen, der sie alle löst, und nicht einen Flicken pro Fall; zu jedem Fall, wo
> du ihn recherchiert hast, deine Alternativen und was er kostet; und die Frage, ob es einen Fall
> gibt, den ich hinzufügen würde und den du nicht gesehen hast. Den Aufwand bewertest du; was drin
> bleibt und was draußen bleibt, wähle ich, und was draußen bleibt, wird als ausgelassen
> aufgeschrieben.

Was ich hier verlange: die vollständige Aufzeichnung, mit Quellen und Rechnungen; die gewählte
Option und den Grund; und die asymmetrischen Entscheidungen ausgeschrieben, denn wenn sie implizit
bleiben, werden sie nicht eingehalten.

**Zur Architektur:**

**Bevor du den Prompt schickst**, musst du das hier haben, und die Größen schreibst du, nicht der
Agent:

- `docs/SIZING.md`, vom vorigen Prompt abgeschlossen: die Primärdaten mit ihrer Quelle, die
  abgeleiteten mit ihrer Rechnung, die gewählte Option und die asymmetrischen Entscheidungen. Die
  Form des Systems wird gegen diese Zahlen gewählt; wenn sie nicht da sind, gibt es nichts, wogegen
  man sie wählen könnte.
- Die Größen des Systems, der Aufnahme (`docs/VOLUME_SURVEY.md`) hinzugefügt, jede mit ihrer Quelle:
  wie viele Benutzer; wie viele relevante Daten; wie viele Kunden und wie viele gespeicherte Daten;
  wie viele Transaktionen pro Tag, pro Kunde und pro Benutzer; wie viele Schnittstellen zu anderen
  Systemen und wie viele Austausche pro Schnittstelle und pro Tag; wie viele Funktionen künstliche
  Intelligenz benutzen werden und wie viele Aufrufe pro Tag; und alles, was deinem System eigen und
  besonders ist und was keine dieser Zeilen nennt. Diese letzte Zeile ist keine Füllung: sie
  verhindert, dass die Form des Systems gegen eine fremde Liste gewählt wird.
- Die Größe, die du nicht weißt, schreibe als „weiß ich nicht“ und nicht als Zahl. Der Agent wird
  dich danach fragen, und diese Frage ist der Schritt, der funktioniert: eine hier erfundene Zahl
  wird in der Form des Systems bezahlt, und das ist die teuerste Entscheidung, die man später ändert.
- Minimal akzeptabler Zustand: die Dimensionierung abgeschlossen, jede Größe mit einem Wert und ihrer
  Quelle oder mit einem geschriebenen „weiß ich nicht“, und du mit Zeit zu wählen, denn diese Wahl
  wird nicht delegiert.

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

> [de]
> Jetzt wählen wir die Form des Systems, gegen die Zahlen, die wir gerade gemessen haben, und
> nicht nach Geschmack. Lies `docs/SIZING.md`, `PROJECT.md` und die Volumenaufnahme in
> `docs/VOLUME_SURVEY.md`. Die Größen, die die Form erzwingen, sind diese, und sie sind
> Tatsachen meines Geschäfts, nie von dir zu schätzen: wie viele Benutzer; wie viele relevante
> Daten; wie viele Kunden und wie viele gespeicherte Daten; wie viele Transaktionen pro Tag, pro
> Kunde und pro Benutzer; wie viele Schnittstellen zu anderen Systemen und wie viele Austausche
> pro Schnittstelle und pro Tag; wie viele Funktionen künstliche Intelligenz benutzen werden und
> wie viele Aufrufe pro Tag; und alles, was diesem System eigen und besonders ist und was keine
> dieser Zeilen nennt. Bewerte, ob diese Größen vollständig sind; wenn eine fehlt oder als etwas
> geschrieben ist, das ich nicht weiß, bitte mich um alle fehlenden, bevor du weitermachst, und
> schätze keine. Wenn sie vollständig sind, lege die Form des Systems entlang dieser Achsen vor,
> und gib mir zu jeder Achse die Option, die du empfiehlst, die Größe, die sie erzwingt, und was
> es kosten würde, später auf die anderen Optionen zu migrieren: ein Programm oder mehrere, die
> miteinander sprechen; eine Persistenz oder eine geteilte; in welche Schichten sich das System
> teilt und ob jede allein ausgerollt werden kann; mit oder ohne einen Puffer zwischen den
> Teilen, der die Spitzen auffängt; und, wenn die Größen sagen, dass die Nachfrage hoch ist, was
> das System tut, um seinen eigenen Stapel nicht zu überlasten —wenn es nichts tut, sag es mit
> diesen Worten, statt es auszulassen—. Dann schreibe, außerhalb dieser Achsen, was diesem
> System eigen und besonders ist und was keine Achse abdeckt: dieser Raum ist Teil der Antwort
> und keine Zugabe. Wähle nicht: ich wähle. Wenn ich gewählt habe, halte es in
> `docs/ARCHITECTURE.md` fest: die Größen mit ihrer Quelle, die gewählte Form Achse für Achse
> mit der Größe, die sie erzwingt, und den Kosten der Migration, was diesem System eigen ist,
> was es bei hoher Nachfrage tut, und die Fragen, die du mir gestellt hast, mit meinen
> Antworten. Schreibe keinen Code.
>
> Wenn du eine Entscheidung von mir brauchst, stelle die Frage mit den vier Teilen von UX-28
> (`docs/ANEXO_HEURISTICAS.md`) und in dieser Reihenfolge: die Daten, die die Frage nötig machen,
> aufgelistet; ein Absatz von höchstens fünf Zeilen, der sie verbindet und die Frage sichtbar
> macht; die Frage selbst mit ihren möglichen Antworten durchnummeriert; und deine Empfehlung.
> Sage es in der technischen Tiefe, die das Projekt in `communication_depth` erklärt hat
> —`beginner`, `decision_maker` oder `technical`—; hat das Projekt keine erklärt, nimm
> `decision_maker`.
>
> Wenn du keine Entscheidung brauchst, sondern etwas herausfinden musst — was den Benutzern dient
> oder welche Form der Entwurf annehmen soll —, frag offen, als Gespräch, mit den vier Forderungen
> von UX-29 (`docs/ANEXO_HEURISTICAS.md`): ohne durchnummerierte Antwortliste, denn die Liste würde
> der schreiben, der es noch nicht weiß; benenne, was du nicht weißt und warum es wichtig ist, eine
> Sache auf einmal; lass diesen offenen Raum auch im Entwurf, vor jeder Option; und bevor du eine
> Entwurfsregel auf niedriger Ebene auffüllst, die der Entwurf nicht ausspricht, sag mir, was du
> schließen willst und woher du es nimmst, und frag mich, ob ich dafür eigene Regeln habe. Im
> Zweifel zwischen Entscheiden und Herausfinden behandle die Frage als eine, die herausfindet.
>
> Bevor du vorschlägst, wie etwas behandelt wird, frag mich, wie weit die Abdeckung reichen muss,
> und schreib es in `coverage_depth` — `demo`, `production` oder `enterprise`: das Projekt erklärt
> es, es gibt keinen Vorgabewert, und wenn es nicht erklärt ist, nimm keinen an. Sag mir in
> derselben Frage, dass das, was gebaut wird, professionelles Wissen verlangt, und dass der
> Unterschied zwischen einer Demonstration und einem professionellen Produkt genau die Fälle sind,
> die draußen bleiben. Dann untersuche die Sache in der Tiefe und bring, mit den acht Forderungen
> von UX-31 (`docs/ANEXO_HEURISTICAS.md`): den allgemeinen Fall, den komplexesten Fall, die
> kleineren Fallgruppen, die die Lösung bereichern, und die Randfälle, die aus der komplexesten
> Nutzung kommen, die der funktionale Rahmen vorhersehbar macht, in allen ihren Varianten
> aufgezählt; einen Rahmen, der sie alle löst, und nicht einen Flicken pro Fall; zu jedem Fall, wo
> du ihn recherchiert hast, deine Alternativen und was er kostet; und die Frage, ob es einen Fall
> gibt, den ich hinzufügen würde und den du nicht gesehen hast. Den Aufwand bewertest du; was drin
> bleibt und was draußen bleibt, wähle ich, und was draußen bleibt, wird als ausgelassen
> aufgeschrieben.
>
> Antworte in meiner Sprache.

Was ich hier verlange, Klausel für Klausel: dass die Form des Systems **gegen die Zahlen** gewählt
wird und nicht gegen eine Gewohnheit; dass die Größen meine sind und dass er mich um sie bittet,
statt sie zu schätzen, was dieselbe Forderung des ersten Prompts ist, angewandt auf die
Entscheidung, die am teuersten zurückzunehmen ist; feste Achsen, denn es gibt Dinge, die in jedem
System entschieden werden, und es ist besser, sie sichtbar zu entscheiden als durch Auslassung; dass
jede Achse **die Größe nennt, die sie erzwingt**, und das ist das Einzige, was eine gewählte
Architektur von einer unterscheidet, die aus der Gewohnheit des Modells geerbt wurde; die Kosten der
Migration, denn die Frage ist nicht nur „welche“, sondern „wie viel kostet es, sich zu irren“; den
offenen Raum außerhalb der Achsen, denn keine Liste von Achsen deckt ab, was einem System eigen ist,
und UX-29 verlangt diesen Raum auch im Entwurf; was es bei hoher Nachfrage tut, **erklärt auch dann,
wenn es nichts tut**, denn „es tut nichts“ ist eine Antwort und Schweigen nicht; und dass er weder
wählt noch Code schreibt, denn dieser Schritt ist weiter einer der Entscheidung und nicht des
Bauens.

## 3. Erwartetes Ergebnis

Eine Datei `docs/SIZING.md` mit:

- Datum und wer entschieden hat.
- Tabelle der Primärdaten: Wert, Quelle (vom Geschäft mitgeteilt / im Vorgängersystem gemessen),
  Datum. Keiner mit Quelle „Annahme“.
- Tabelle der abgeleiteten Daten: Wert, aus welchen Primärdaten er stammt, die Rechnung.
- Das Szenario „mal zehn“: was zuerst bricht.
- Die drei nummerierten Optionen, mit den Kosten, zwischen ihnen zu migrieren.
- Die gewählte und der Grund, in ein oder zwei Sätzen.
- Die asymmetrischen Entscheidungen, aufgelistet.
- Die Fragen, die der Agent gestellt hat, und die Antworten.

Und eine Datei `docs/ARCHITECTURE.md` mit:

- Datum und wer gewählt hat.
- Den Größen, mit ihrem Wert und ihrer Quelle. Keine mit der Quelle „Annahme“.
- Der gewählten Form, Achse für Achse: die Option, die Größe, die sie erzwingt, und die Kosten der
  Migration zu den anderen.
- Dem, was diesem System eigen und besonders ist, außerhalb der Achsen.
- Was das System bei hoher Nachfrage tut, um seinen eigenen Stapel nicht zu überlasten, oder dem
  Satz, der sagt, dass es nichts tut.
- Den Fragen, die der Agent gestellt hat, und den Antworten.

## 4. Vollständigkeitsprüfung

- Gibt es ein Primärdatum mit Quelle „Annahme“ oder ohne Quelle? Wenn ja, ist der Schritt nicht
  erklommen: der Agent hätte es erfragen müssen.
- Zeigt jedes abgeleitete Datum, aus welchen Primärdaten es stammt und mit welcher Rechnung? Kannst
  du eine Rechnung von Hand nachrechnen, und sie stimmt?
- Gibt es drei Optionen und eine gewählte mit schriftlichem Grund?
- Sagt es, was passiert, wenn die Menge mit zehn multipliziert wird?
- Sind die asymmetrischen Entscheidungen aufgeschrieben, oder blieben sie implizit?
- Hat der Agent gefragt? Wenn er Zahlen vorgelegt hat, ohne eine einzige Frage gestellt zu haben,
  sei misstrauisch.

- Gibt es `docs/ARCHITECTURE.md`, datiert und mit dem Namen dessen, der gewählt hat?
- Nennt jede Achse die Größe, die sie erzwingt? Eine Achse, die ohne Zahl daneben gewählt wurde, ist
  Geschmack in Form geschrieben.
- Stehen die Kosten der Migration zu den anderen Optionen da, Achse für Achse?
- Steht irgendetwas außerhalb der Achsen? Wenn nichts Eigenes da ist, wurde die Form gegen eine
  fremde Liste gewählt und nicht gegen dein System.
- Sagt es, was es bei hoher Nachfrage tut? „Es tut nichts“ zählt; nichts zu sagen, nicht.

## 5. Warnsignale

- Die drei Optionsszenarien führen zur selben Schlussfolgerung. Der Agent hatte schon gewählt und
  die anderen zwei der Form halber gebaut.
- Eine abgeleitete Zahl hat mehr Präzision als die Primärdaten, aus denen sie stammt („1.234.567
  Zeilen“ aus „etwa 5.000 Familien“). Die Präzision ist falsch.
- Das Szenario „mal zehn“ sagt „passiert nichts“. Es passiert immer etwas; wenn er es nicht
  gefunden hat, hat er nicht gesucht.
- Die gewählte Form ist die, die der Agent immer vorschlägt, und die Zahlen kommen in keiner Zeile
  vor. Er hat gewählt, bevor er gemessen hat, und danach gesucht, womit er es rechtfertigt.
- Die Größen der Architektur kamen vollständig und rund heraus, ohne dass der Agent etwas gefragt
  hätte. Entweder hat er sie geschätzt, oder er hat sie aus der Aufnahme kopiert, ohne nachzusehen,
  ob sie da waren.
