# Schritt 11 — Symmetrie zwischen Produzent und Konsument, und das Register der Anti-Muster (Schrittvertrag)

**Abschnitt:** Schleife.
**Wann:** mit jedem offenen Posten, der einen Vertrag zwischen zwei Teilen des Systems berührt. Die
Vertragskarte wird beim Öffnen des zweiten Funktionsblocks gebaut, wenn es schon Bildschirm und
Server gibt. Das Register der Anti-Muster wächst jedes Mal, wenn etwas zum zweiten Mal bricht.
**Form:** automatisch innerhalb der Schleife; plus eine Datei, die mit jedem Rückschlag wächst.
**Größe:** die Symmetrie ist immer verpflichtend; die Produzent/Konsument-Karte ist in einem
Projekt mit einem einzigen Modul optional und verpflichtend, sobald es einen Bildschirm und einen
Server getrennt gibt.

## Wozu er dient

Wenn du ein Ende änderst (den Server, den Roboter, das Datenbankschema), sorg dafür, dass das
andere Ende (der Bildschirm, der Zähler, der Konsument) sich im selben Commit ändert. Sonst
driften sie früher oder später auseinander, und der Nutzer sieht auf der einen Seite eine Zahl und
auf der anderen eine andere [Ref. 26](../REFERENCIAS.md#ref-26). Und die Fehler, die du schon
einmal bezahlt hast, schreib auf, um sie nicht zweimal zu bezahlen
[Ref. 2](../REFERENCIAS.md#ref-2).

Das allgemeine Prinzip dahinter, das ich bei der Krankenkasse durchgesetzt habe und das für jedes
System gilt [Ref. 27](../REFERENCIAS.md#ref-27): **jede Liste hat einen einzigen Eigentümer**. Die
Spalten einer Tabelle, die möglichen Zustände eines Auftrags, die Gründe, warum etwas wartet: ein
einziger Teil des Systems (der Produzent) definiert sie, und alle anderen lesen sie von dort.
Sobald es zwei Kopien derselben Liste gibt, ist eine veraltet; man weiß nur noch nicht, welche.
Der semantische Baum von Schritt 2 ist der erste Ort, an dem diese Listen deklariert werden: die
Zustände einer Entität stehen dort, und der Code muss sie aus einer einzigen Quelle lesen.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Eine Karte, welche Teile des Systems was konsumieren: welche Bildschirme welche Dienste lesen,
  welche Prozesse welche Tabellen schreiben. Wenn sie nicht existiert, baut der erste Prompt sie.
- Das Register der Anti-Muster `docs/GOTCHAS.md`, auch wenn es leer ist.

## 2. Prompts

**Zum Bauen der Karte (einmal):**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- Das System mit mindestens einem gebauten Funktionsblock: ohne Verträge zwischen Teilen gibt es
  keine Karte zu machen.
- `docs/SEMANTIC_TREE.md` aktuell: die Listen (Zustände, Typen, Ursachen) sind dort deklariert,
  und die Karte muss mit dem Baum übereinstimmen.
- Eine von dir geschriebene Liste der Teile, die außerhalb des Repositorys leben und etwas vom
  System erzeugen oder verbrauchen (ein Roboter, eine Tabelle, die die Datenbank liest, ein
  Prozess eines anderen Teams), damit der Agent sie in die Karte aufnimmt, auch wenn er sie nicht
  sieht. Wenn es keine gibt, sag es.
- Akzeptabler Mindestzustand: der Agent kann das ganze Repository lesen, und du hast ihm gesagt,
  was es draußen gibt.

> Build `docs/PRODUCER_CONSUMER_MAP.md`: for every contract in the system (a service, a table,
> a file format, a list of values), who produces it and who consumes it. If there are parts of
> the system you cannot access or do not understand, tell me instead of leaving them out of the
> map.
>
> And the map carries one more family, which is the ports you doubled for testing:
> `ports_with_a_test_double`, with `ports_total`, how many ports of the system have a double, and
> `ports_with_a_crossing_run`, how many of those have at least one run that crosses them to the real
> other side; and then, per port, its adapter, its double, and `crossing_run`: the exact command,
> and what it reached on the other side, which is `browser`, `operating_system`, `database`,
> `network` or `none`. The other side is whatever the port is doubling, and another double is never
> the other side (Annex H, CQ-21.1). `none` is a declared hole and it is worth more than silence: a
> port whose double no run crosses is where four dead controls fit underneath a green suite. Do not
> write a crossing run you did not run, and count a port with no crossing run inside `ports_total`
> instead of leaving it out so the figure reads better.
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
> Baue `docs/PRODUCER_CONSUMER_MAP.md`: für jeden Vertrag im System (einen Dienst, eine Tabelle,
> ein Dateiformat, eine Werteliste), wer ihn produziert und wer ihn konsumiert. Wenn es Teile des
> Systems gibt, auf die du nicht zugreifen kannst oder die du nicht verstehst, sag es mir, statt
> sie aus der Karte wegzulassen.
>
> Und die Karte trägt eine Familie mehr, nämlich die Ports, die du zum Testen gedoppelt hast:
> `ports_with_a_test_double`, mit `ports_total`, wie viele Ports des Systems ein Double haben, und
> `ports_with_a_crossing_run`, wie viele davon mindestens einen Lauf haben, der sie bis zur echten
> anderen Seite durchquert; und dann, pro Port, sein Adapter, sein Double und `crossing_run`: der
> genaue Befehl und was er auf der anderen Seite erreicht hat, also `browser`, `operating_system`,
> `database`, `network` oder `none`. Die andere Seite ist das, was der Port doppelt, und ein
> weiteres Double ist niemals die andere Seite (Anhang H, CQ-21.1). `none` ist ein erklärtes Loch
> und mehr wert als Schweigen: ein Port, dessen Double kein Lauf durchquert, ist die Stelle, unter
> die vier tote Steuerelemente unter eine grüne Suite passen. Schreibe keinen Durchquerungslauf, den
> du nicht gelaufen bist, und zähle einen Port ohne solchen Lauf innerhalb von `ports_total`, statt
> ihn herauszulassen, damit die Zahl besser aussieht.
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

Was ich hier verlange: das Inventar der Verträge mit ihren zwei Seiten, und die
Vollständigkeitsklausel in ihrer Form für diesen Schritt: was nicht gesehen wird, wird erklärt,
nicht weggelassen. Eine Karte mit versteckten Löchern ist schlimmer als keine Karte.

Und was D-087 hinzufügt: die Familie der Ports mit Test-Double. Ein Port mit seinem Double ist
Produzent/Konsument-Symmetrie in reinster Form —der Adapter produziert die Ereignisse, die die
Ansicht konsumiert— und er ist auch die Stelle, an der die Methode das Risiko bündelt, denn sie
drängt zum Doppeln, damit die Ansicht überprüfbar ist, und verlangte danach keinen Lauf, der auf
diese Stelle sieht. Die Spalte des Laufs, der ihn durchquert, macht aus dem Loch ein **erklärtes**
Loch: was ein Programm ansehen kann, ist, dass die Spalte da ist und benennt, was auf der anderen
Seite liegt; ob das stimmt, entscheidet ein Mensch, der den Befehl liest, und das steht im Anhang H
und wird hier nicht simuliert.

**Routine (gehört in die Arbeitsvereinbarung):**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- `docs/PRODUCER_CONSUMER_MAP.md`, gebaut und von dir geprüft: such dir einen Vertrag aus und
  prüfe, dass die beiden Seiten die sind, die du kennst.
- `docs/WORKING_AGREEMENT.md`, wo die Routine hinkommt.
- Akzeptabler Mindestzustand: die Karte existiert und hat mindestens die Verträge des ersten
  Blocks.

> Before closing any change that touches a contract, look up every consumer in the map and
> update them in the same commit. Always prefer that the producer defines the list (columns,
> causes, states) and the consumer reads it, rather than each keeping its own copy. If the map
> does not have that relationship, add it.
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
> Bevor du eine Änderung schließt, die einen Vertrag berührt, such in der Karte jeden Konsumenten
> und aktualisiere sie im selben Commit. Bevorzuge immer, dass der Produzent die Liste definiert
> (Spalten, Gründe, Zustände) und der Konsument sie liest, statt dass jeder seine eigene Kopie
> hält. Wenn die Karte diese Beziehung nicht hat, füge sie hinzu.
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

Was ich hier verlange: die Symmetrie als Reflex (die andere Seite suchen, bevor geschlossen
wird), die Regel der Liste mit einem einzigen Eigentümer, und dass die Karte sich von selbst
pflegt, während sie benutzt wird.

**Wenn etwas zum zweiten Mal bricht:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Der Beleg, dass es das zweite Mal ist: der offene Posten oder der Commit vom ersten Mal, von dir
  aufgespürt (such in den geschlossenen offenen Posten von `docs/PENDING.md`), um ihn zusammen mit
  dem Prompt einzufügen. Ohne diesen Verweis wird der Agent ein generisches Anti-Muster
  festhalten, das zum Erkennen von gar nichts taugt.
- `docs/GOTCHAS.md`, angelegt, und sei sie leer, mit dem Format in der Kopfzeile: Geruch,
  Grundursache, Behebung, wie man es vorher erkennt.
- Akzeptabler Mindestzustand: du kannst das erste Mal mit Datum oder mit der Nummer des offenen
  Postens benennen.

> This has happened to us before. Record it in `docs/GOTCHAS.md` with: how it smells (the early
> sign), the root cause, the fix, and how to detect it next time before it hurts. And add, if
> possible, a test or an automatic check that detects it.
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
> Das ist uns schon einmal passiert. Halte es in `docs/GOTCHAS.md` fest mit: wie es riecht (das
> frühe Zeichen), der Grundursache, der Behebung, und wie man es nächstes Mal erkennt, bevor es
> wehtut. Und füge, wenn möglich, einen Test oder eine automatische Prüfung hinzu, die es erkennt.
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

Was ich hier verlange: das feste Format eines Anti-Musters (Geruch, Grundursache, Behebung,
Früherkennung) und vor allem die automatische Prüfung: ein notiertes, aber nicht automatisiertes
Anti-Muster wird sich wiederholen, wenn die Person oder die Sitzung wechselt.

## 3. Erwartetes Ergebnis

- `docs/PRODUCER_CONSUMER_MAP.md`: die Liste der Verträge mit Produzent und Konsumenten.
- In jedem Commit, der einen Vertrag berührt: die Konsumenten aktualisiert, in der Nachricht
  benannt.
- `docs/GOTCHAS.md`: ein Eintrag pro Anti-Muster, mit den vier Teilen (Geruch, Grundursache,
  Behebung, wie man es vorher erkennt), und dem Datum des ersten Mals.
- In der Karte die Familie der Ports mit Test-Double: `ports_total`,
  `ports_with_a_crossing_run`, und pro Port sein Adapter, sein Double und der Lauf, der ihn
  durchquert, mit dem, was er auf der anderen Seite erreicht hat.
## 4. Vollständigkeitsprüfung

- Wähl einen Vertrag aus der Karte und bitte den Agenten, dir zu zeigen, wo jeder Konsument ihn
  liest. Wenn einer seine eigene Kopie der Liste hat, gibt es Schulden.
- Gibt es eine Zahl, die auf zwei verschiedenen Bildschirmen gezeigt wird? Vergleich: stimmen sie
  überein?
- Hat jeder Eintrag in GOTCHAS die vier Teile?
- Hat sich ein Fehler wiederholt, der schon in GOTCHAS stand? Wenn ja, fehlt die automatische
  Prüfung.
- Nimm einen Port mit Double und lies seinen Lauf: durchquert der Befehl bis zu einem Browser,
  einem Betriebssystem, einer Datenbank oder dem Netz, oder bleibt er bei einem anderen Double? Ein
  `crossing_run` auf `none` ist ehrlich; einer, der ein anderes Double nennt, ist ein Grün, das
  lügt.
## 5. Warnsignale

- Derselbe Wert steht von Hand geschrieben in mehr als einer Datei („AUSSTEHEND“, „GENEHMIGT“ im
  Server und im Bildschirm). Zwei Kopien; eine wird abweichen.
- Eine Änderung am Server wurde mit grünem Servertest geschlossen und niemand hat den Bildschirm
  angefasst.
- GOTCHAS hat Einträge ohne den Teil „wie man es vorher erkennt“. Das sind Anekdoten, keine
  Anti-Muster.
- Die Karte hat die Familie der Ports nicht, und das Projekt hat Test-Doubles. Der Port ist die
  Stelle, an der die Methode das Risiko bündelt: steht er nicht in der Karte, sieht ihn niemand an.
