# Schritt 4 — Das Skelett mit seinen Toren (Schrittvertrag)

**Abschnitt:** Start.
**Wann:** einmal, zum Abschluss des Starts, nach der Dimensionierung und vor jeder
Funktionalität. Hier wird die gesamte anfängliche Infrastruktur und die Integrations- und
Deployment-Kette aufgebaut.
**Form:** ein einziger langer Durchgang, mit deiner visuellen Freigabe am Ende.
**Größe:** verpflichtend in jedem Projekt, das Nutzer haben wird. Bei einem wegwerfbaren Prototyp
kann man ihn überspringen; aber wenn der Prototyp überlebt (sie überleben immer), ist dieser
Schritt das Erste, was bezahlt werden muss.

## Wozu er dient

Sorg dafür, dass das System LEER startet, getestet und deployt wird, bevor es Funktionalität hat.
Das Deployment am Ende zu entdecken ist sündhaft teuer: in einem meiner Systeme kam es einen Monat
nach dem Start und kostete fünf offene Posten in Folge [Ref. 32](../REFERENCIAS.md#ref-32). Wenn
das Skelett im Start deployt wird, treffen diese Schläge, wenn null Funktionalität auf
dem Spiel steht.

Die allgemeine Idee dahinter: **der Weg in die Produktion ist Teil des Produkts**, keine Formalität
am Ende. Ein System, das auf der Maschine des Programmierers läuft und sich nicht deployen lässt,
ist kein System; es ist eine Demo. Und die einzige Art zu wissen, dass der Weg funktioniert, ist,
ihn zu gehen, solange es noch nichts zu verlieren gibt. Deshalb wird in diesem Schritt alles
aufgebaut, was die Schleife später benutzen wird: das Repository mit seiner Struktur, die
Testumgebung, die Continuous Integration, die die Batterie bei jedem Push laufen lässt, und das
automatische Deployment in die Testumgebung.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- `docs/SIZING.md` (Schritt 3): die gewählte Option definiert das Skelett.
- `docs/ARCHITECTURE.md` (Schritt 3): die dort gewählte Form des Systems —wie viele Programme,
  in welchen Schichten, die Persistenz geteilt oder nicht, mit Puffer oder ohne— ist die, an die
  sich das Skelett halten muss, Achse für Achse.
- Erhebung der Umgebungen: wo es laufen wird (Cloud, eigener Server), ob es eine Testumgebung und
  eine Produktionsumgebung gibt, wer Zugang hat, wie heute deployt wird, falls es etwas gibt.
- Die Zugangsdaten des Ortes, an den deployt wird, und sei es ein kostenloser Dienst.
- Die Projektart: neu, Korrektur oder Weiterentwicklung von etwas Bestehendem.

## 2. Prompts

**Zu Beginn:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- `docs/ENVIRONMENTS_SURVEY.md`: die Erhebung der Umgebungen, von dir geschrieben. Wo das System
  laufen wird (ein Server, den du schon hast, ein Dienst in der Cloud, welcher); ob es eine
  Testumgebung und eine Produktion geben wird und ob sie schon existieren; wer worauf Zugang hat;
  wie heute deployt wird, falls es etwas gibt (von Hand, ein Skript, gar nicht); die Art des
  Projekts (neu, Korrektur oder Weiterentwicklung von etwas Bestehendem); und die URL oder die
  Domäne, die die Testumgebung haben wird, falls sie schon bekannt ist. Der Prompt nennt sie „the
  environments survey“, ohne Pfad: speichere sie unter diesem Namen oder sag ihm im Chat, wie sie
  heißt.
- Die Zugangsdaten für den Ort, an dem deployt wird, und sei es ein kostenloser Dienst: angelegt,
  von dir einmal getestet (ins Panel einloggen) und außerhalb des Repositorys aufbewahrt (in einer
  Umgebungsdatei auf deiner Maschine oder im Geheimnisverwalter deines Werkzeugs). Dem Agenten
  sagt man, wo sie liegen; man fügt sie ihm nicht in den Chat ein.
- `PROJECT.md` (Schritt 2), `docs/SIZING.md` und `docs/ARCHITECTURE.md` (Schritt 3),
  geschlossen: das Skelett wird auf der dort gewählten Option und Form gebaut, der Agent muss
  sie lesen, und wenn er beim Bauen sieht, dass eine von beiden nicht hält, muss er dich
  fragen, bevor er abweicht.
- Akzeptabler Mindestzustand: du kommst selbst in den Dienst hinein, in dem deployt wird, und die
  Erhebung sagt, welches die Testumgebung ist. Ohne das bleibt das Skelett auf deiner Maschine,
  und der Schritt wird nicht erklommen.

> We are going to build the skeleton of the system, with no functionality at all. Read
> `PROJECT.md`, `docs/SIZING.md`, `docs/ARCHITECTURE.md` and the environments survey. Evaluate
> whether you have what is needed for the skeleton to run in the test environment (access, URL,
> deployment method); if anything is missing, ask me before starting. Then build: the folder
> structure; the server and the UI starting up; the test structure with one smoke test that
> passes; continuous integration running that test suite on every push; and the deployment to the
> test environment. Declare the gates of the workflow (what must be green to move from one stage
> to the next) in `docs/GATES.md`. When done, take a screenshot of the empty UI running in the
> test environment and show it to me. Do not add any functionality "while you are at it".
>
> The skeleton and the continuous integration chain have to correspond to the shape
> `docs/ARCHITECTURE.md` declared, axis by axis: one program or several that talk to each other,
> one persistence or several, the layers it is split into and whether each one is deployed on its
> own, and with or without the buffer that absorbs the peaks. You are the one who builds the
> skeleton and the one who builds the chain, so holding to what was decided is the expectation and
> not a favour. If while building you find a better shape, or a prerequisite that record takes for
> granted turns out to be impossible, do not deviate on your own and do not deviate in silence:
> write the deviation in `docs/ARCHITECTURE.md` -- what the record says, what you would build
> instead, why, and whether it is an improvement you found or a prerequisite that cannot be met --
> and ask me to approve it before you build it. A deviation nobody wrote leaves a record that has
> stopped being true, and that record is what the steps after this one read.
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
> Wir werden das Skelett des Systems bauen, ganz ohne Funktionalität. Lies `PROJECT.md`,
> `docs/SIZING.md`, `docs/ARCHITECTURE.md` und die Umgebungserhebung. Bewerte, ob du hast, was
> nötig ist, damit das
> Skelett in der Testumgebung läuft (Zugang, URL, Deployment-Methode); wenn etwas fehlt, frag
> mich, bevor du anfängst. Baue dann: die Ordnerstruktur; den Server und die Oberfläche, die
> starten; die Teststruktur mit einem Smoke-Test, der besteht; Continuous Integration, die diese
> Testbatterie bei jedem Push ausführt; und das Deployment in die Testumgebung. Deklariere die
> Tore des Arbeitsablaufs (was grün sein muss, um von einer Etappe zur nächsten zu kommen) in
> `docs/GATES.md`. Wenn du fertig bist, mach einen Screenshot der leeren Oberfläche, die in der
> Testumgebung läuft, und zeig ihn mir. Füge keine Funktionalität „wo du schon dabei bist“ hinzu.
>
> Das Skelett und die Kette der Continuous Integration müssen der Form entsprechen, die
> `docs/ARCHITECTURE.md` deklariert hat, Achse für Achse: ein Programm oder mehrere, die
> miteinander sprechen, eine Persistenz oder mehrere, in welche Schichten es sich teilt und ob
> jede allein deployt wird, und mit oder ohne den Puffer, der die Spitzen abfedert. Du baust das
> Skelett, und du baust auch die Kette, also ist es das Erwartete und kein Gefallen, sich an das
> Entschiedene zu halten. Wenn du beim Bauen eine bessere Form findest, oder wenn eine
> Voraussetzung, die diese Aufzeichnung als gegeben annimmt, sich als unmöglich erweist, weiche
> nicht auf eigene Faust ab und nicht im Stillen: schreib die Abweichung in
> `docs/ARCHITECTURE.md` —was die Aufzeichnung sagt, was du stattdessen bauen würdest, warum, und
> ob es eine Verbesserung ist, die du gefunden hast, oder eine Voraussetzung, die nicht erfüllt
> werden kann— und bitte mich, sie freizugeben, bevor du sie baust. Eine Abweichung, die niemand
> aufgeschrieben hat, hinterlässt eine Aufzeichnung, die nicht mehr wahr ist, und diese
> Aufzeichnung ist das, was die folgenden Schritte lesen.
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

Was ich hier verlange: dass er prüft, ob er die Zugänge hat, bevor er anfängt (ohne das bleibt
das Skelett auf der Maschine des Agenten); die exakte Liste dessen, was ein Skelett ist (Struktur,
Start, ein Test, Continuous Integration, Deployment in die Testumgebung); die Tore schriftlich;
einen echten Screenshot der Testumgebung, der der einzige gültige Beleg dafür ist, dass deployt
wurde; und das ausdrückliche Verbot, Funktionalität hinzuzufügen, denn das Modell neigt zum „wo ich
schon dabei bin“, und das bricht den exakten Umfang. Und die Entsprechung mit der Form, die
Schritt 3 gewählt hat: das Skelett baut der Agent, und die Kette auch, also ist es das
Erwartete und kein Gefallen, sich an das Entschiedene zu halten; eine Abweichung —eine
Verbesserung, die er unterwegs gesehen hat, oder eine Voraussetzung, die sich als unmöglich
erwies— wird dort aufgeschrieben, wo die Form wohnt, und wird genehmigt erbeten, bevor sie
gebaut wird, denn eine Genehmigung im Nachhinein ist keine Genehmigung: sie ist eine
Mitteilung.

**Zum Abschluss:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Der Screenshot der Testumgebung, den der Agent dir gezeigt hat, und dein eigener Besuch dieser
  URL aus deinem Browser: es muss dasselbe zu sehen sein. Es ist der erste menschliche Blick auf
  das System, und das ist ein Meilenstein.
- Ein Link auf einen grünen Lauf der kontinuierlichen Integration, beim Agenten angefordert und
  von dir geöffnet.
- `docs/GATES.md`, gelesen: jedes Tor hat eine prüfbare Bedingung.
- Akzeptabler Mindestzustand: du hast den leeren Bildschirm unter der echten URL gesehen, mit
  deinen eigenen Augen. Wenn du nur den Screenshot gesehen hast, genehmige nicht.

> Skeleton approved. Record in `docs/STATUS.md` the test environment URL, the command to run
> the tests and the command to deploy, and mark this step as done. Then run the deployment a
> second time and show me that the second run changed nothing.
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
> Skelett freigegeben. Halte in `docs/STATUS.md` die URL der Testumgebung, den Befehl zum
> Ausführen der Tests und den Befehl zum Deployen fest, und markiere diesen Schritt als erledigt.
> Führe dann das Deployment ein zweites Mal aus und zeig mir, dass der zweite Lauf nichts geändert
> hat.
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

Was ich hier verlange: die drei Befehle dort hinterlassen, wo die nächste Sitzung sie findet, und
beweisen, dass das Deployment wiederholbar ist (es zweimal laufen lassen, ohne etwas zu brechen).
Dieser zweite Lauf ist der Beweis, dass das Verfahren ein Verfahren ist und kein Glück.

## 3. Erwartetes Ergebnis

- Das Repository mit der Struktur, dem Server und dem Bildschirm, die starten.
- Ein grüner Smoke-Test und die Batterie, die in Continuous Integration läuft (mit dem Link zum
  grünen Lauf).
- Das Deployment in die Testumgebung, das funktioniert, mit der URL, und zweimal ausgeführt.
- `docs/GATES.md`: die Liste der Tore, jedes mit der Bedingung zum Passieren.
- `docs/ARCHITECTURE.md` mit den aufgeschriebenen Abweichungen, falls es welche gab: was darin
  stand, was stattdessen gebaut wurde, warum, und deine Freigabe.
- Ein Screenshot des leeren Systems, das in der Testumgebung läuft.
- `docs/STATUS.md` aktualisiert mit den drei Befehlen (ausführen, testen, deployen).

## 4. Vollständigkeitsprüfung

- Kannst du die URL der Testumgebung öffnen und den leeren Bildschirm sehen? (Das machst du, nicht
  der Agent.)
- Gibt es einen Link zu einem grünen Lauf der Continuous Integration?
- Wurde das Deployment zweimal ausgeführt, und der zweite Lauf hat nichts gebrochen?
- Sind die Tore mit je einer prüfbaren Bedingung aufgeschrieben?
- Entspricht das Skelett der Form, die Schritt 3 gewählt hat, Achse für Achse?
- Ist jede Abweichung mit ihrem Grund aufgeschrieben, und wurde sie dir zur Freigabe vorgelegt,
  bevor sie gebaut wurde, und nicht danach?
- Gibt es irgendeine Funktionalität, die du nicht verlangt hast? Wenn ja, hat der Agent den
  exakten Umfang verletzt.

## 5. Warnsignale

- Das Skelett „läuft lokal“, aber das Deployment „sehen wir später“. Nein: das Deployment ist das
  Skelett.
- Der Screenshot stammt von der Maschine des Agenten, nicht aus der Testumgebung. Verlang die URL.
- Die Tore sagen Dinge wie „der Code hat gute Qualität“. Ein Tor ist eine prüfbare Bedingung: „die
  Batterie ist grün“, „das Deployment in die Testumgebung hat funktioniert“.
- Das Skelett hat eine Form, die die Architektur nicht nennt, und niemand hat sie benannt. Eine
  Abweichung, die nicht aufgeschrieben wurde, hinterlässt eine Aufzeichnung, die nicht mehr
  wahr ist, und diese Aufzeichnung ist das, was die folgenden Schritte lesen.
- Die Abweichung tauchte im Abschlussbericht auf, schon gebaut. Die Freigabe kommt vorher:
  hinterher ist sie keine Freigabe, sie ist eine Mitteilung.
