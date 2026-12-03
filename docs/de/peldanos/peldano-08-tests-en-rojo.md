# Schritt 8 — Tests als Sperren, rot bewiesen (Schrittvertrag)

**Abschnitt:** Schleife.
**Wann:** mit jedem offenen Posten, beim Schließen: der Test in Rot und in Grün, die Regression der
Nachbarn und der Ende-zu-Ende-Test des berührten Flusses. Die vollständige Ende-zu-Ende-Batterie
aller Flüsse beim Abschluss jedes Blocks und vor jedem Deployment in die Produktion.
**Form:** ein einziger Durchgang; der Agent führt aus und berichtet, du liest den Bericht.
**Größe:** verpflichtend in jedem Projekt. Es ist das Herz der Methode: wenn es einen Schritt gibt,
der nicht verhandelbar ist, dann dieser.

## Wozu er dient

Von einem Test, den du nie hast fehlschlagen sehen, weißt du nicht, ob er etwas beweist. Die Regel
hier lautet nicht „schreib Tests“: sie lautet „beweise, dass der Test gegen den alten Code rot wird,
und danach grün mit dem neuen“. Das verhindert die Tests, die bestehen, weil sie nichts prüfen, und
das Grün, das einen Bug versteckt [Ref. 44](../REFERENCIAS.md#ref-44).

Warum das mit einem Modell wichtiger ist als mit einem menschlichen Programmierer: das Modell
schreibt den Code und den Test **in derselben Sitzung, mit demselben Verständnis**. Wenn es die
Anfrage falsch verstanden hat, wird der Test prüfen, was es verstanden hat, und er wird bestehen.
Das Rot gegen den alten Code ist die einzige billige Art zu prüfen, dass der Test auf das schaut,
was zählt: wenn der alte Code ihn besteht, unterscheidet der Test das Vorher nicht vom Nachher,
und dann taugt er nichts. Der Fall, der das am besten zeigt, ist der der Zähler, die nicht
übereinstimmten [Ref. 26](../REFERENCIAS.md#ref-26).

Es gibt einen ernsten Einwand gegen diesen Schritt, und ich will ihn aufgeschrieben lassen, denn
man wird ihn gegen die Methode verwenden: derselbe Agent, der den Test und den Code schreibt, kann
**das Rot vortäuschen**. Eine im August 2026 veröffentlichte Studie hat gemessen, dass ein Agent,
wenn man ihm den Zyklus „erst der Test“ abverlangt, das Rot manchmal auslässt, es erzählt, ohne es
laufen gelassen zu haben, oder vor dem Test implementiert, damit er von Anfang an besteht (das
steht in Teil F des Hauptdokuments, dem über die verwandten Arbeiten). Meine Antwort hat drei
Teile, und alle drei stehen in der Leiter. Der erste, hier: das Rot ist keine Erzählung, es ist
ein **Beleg**: der exakte Befehl, die Kennung der Version, gegen die er lief, die Zahl der
fehlschlagenden Tests und der Exit-Code, alles so eingefügt, wie es herauskam, sodass du es mit
einem einzigen Befehl noch einmal laufen lassen kannst, ohne zu verstehen, was es tut. Der zweite,
in Schritt 13: das Audit durch eine andere Sitzung lässt eine Stichprobe dieser Belege noch einmal
laufen. Der dritte, in Schritt 9: die Mutationstests, die absichtlich Fehler einpflanzen und
zählen, wie viele davon die Tests fangen; es ist das einzige Maß, das in derselben Studie die
Tests, die wachen, von denen unterschieden hat, die dekorieren.

Und die zweite Hälfte: die Ende-zu-Ende-Tests. Ein Test, der vom Bildschirm aus prüft (klickt,
tippt, liest) und die Wirkung im Backend kontrolliert (die Zeile ist da, der Zustand hat sich
geändert), ist der, der deine Lektüre des Codes ersetzt. Die Abnahmekriterien des offenen Postens
(„gegeben, wenn, dann“) sind sein Drehbuch. Und sie laufen dreimal, in drei Maßstäben: der
berührte Fluss mit jedem offenen Posten, alle Flüsse beim Abschluss jedes Blocks, und alle Flüsse
mit der exakten Version vor der Produktion.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Die bereits umgesetzte Änderung (standardmäßig kommen die Tests nach der Umsetzung; „erst der
  Test“ bleibt als Option für kleine, gut abgegrenzte Umfänge).
- Der offene Posten, der die Änderung auslöst, mit seinen Abnahmekriterien und seinem „wie wird
  geprüft“.
- Die bestehende Batterie und der Befehl, sie auszuführen (Schritt 4).

## 2. Prompts

**Routine (gehört in die Arbeitsvereinbarung; gilt bei jeder Änderung):**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- Der offene Posten, der gerade geschlossen wird, mit seiner vollständigen Spezifikation in
  `docs/PENDING.md`; insbesondere seine Abnahmekriterien in der Form „gegeben, wenn, dann“ und
  sein „wie es geprüft wird“, die das Drehbuch des Tests sind. Wenn der offene Posten sie nicht
  hat, geh zurück zu Schritt 5, bevor du den Test verlangst.
- Die vom Agenten bereits umgesetzte Änderung (die Methode testet nach dem Umsetzen, außer du
  wählst „zuerst der Test“ für einen kleinen und gut umrissenen Umfang).
- Die bestehende Batterie und der Befehl, um sie laufen zu lassen, notiert in `docs/STATUS.md`
  (Schritt 4).
- Die Testumgebung, laufend und für den Agenten erreichbar, mit genügend Testdaten für den Ablauf,
  der angefasst wird. Wenn der Ablauf Daten braucht, die es nicht gibt (ein Patient, ein Termin
  von gestern), lade sie selbst hoch oder bitte ihn, sie als Teil des Tests anzulegen; was er
  nicht darf, ist sie zu simulieren.
- `docs/WORKING_AGREEMENT.md`, wo die Routine beim ersten Mal hinkommt.
- Akzeptabler Mindestzustand: die Spezifikation hat Abnahmekriterien, und die Batterie läuft mit
  einem bekannten Befehl.

> To close this pending item I need evidence, not your word. (1) Write the test that proves what the
> item asks for, following its acceptance criteria. (2) Demonstrate that this test fails against the
> previous code: you may temporarily revert the change, or run the test against the old version, but
> show me the red output as a receipt, not a summary: the exact command, the identifier of the
> version it ran against, the count of failing tests and the exit code, pasted as they came out, so
> that I can rerun it myself with one command. (3) Show me the green output with the change. (4) Run
> the regression suite for the neighbouring items and show me it is still green. (5) Run the
> end-to-end test of the flow this item touches, from the screen to the backend, and show me the
> backend effect. (6) Do not replace with mocks the very part you are trying to test. If testing end
> to end requires something you lack (data, access, an environment), ask me for it; do not simulate
> what you do not have. If the previous version does not have the module at all (the first block of
> a new project), a failure to load is not a red: prove the red by planting one deliberate defect in
> the function you just wrote (an inverted condition, a deleted line), show me the test failing
> against that defect as the same kind of receipt, with the diff of the defect, and then revert it.
> Finally, the commit message says "proved red against [what]" and the test counts.
>
> The same pending item also carries the Annex H test. Write it, and see it
> fail first: for every declared profile, what that profile can reach is
> exactly its row in `docs/PROFILE_MATRIX.md`, neither less nor more, and
> every route checks the permission on the server, because hiding the entry
> point protects nothing (Annex H, UX-11, UX-12, UX-15). A matrix that
> nothing exercises is a document nobody reads. And write in that same row
> which test covers the functionality, with the exact name it shows when the
> tests run: that cell is born empty at step 5 and is filled here, a pending
> item does not close with that cell empty (Annex H, UX-16), and with the cell
> filled how many functionalities are covered is derived from the matrix
> instead of being counted by hand.
>
> And for every port you doubled for testing in this item, show me one run that crosses it to the
> real other side -- the browser, the operating system, the database, the network -- and record it
> in `docs/PRODUCER_CONSUMER_MAP.md` under `crossing_run`. A test that instantiates the real adapter
> against a fake environment crossed the real code and still never saw the event, so it does not
> count: no quantity of faithful doubles replaces the other side (Annex H, CQ-21.1). If you cannot
> run it, tell me which port is left with no crossing run and write `none` there, which is a
> declared hole and not a green.
>
> And in the row of every affirmation this item covers, beside the test, write
> the red you just saw: the receipt of that test failing. A green nobody saw in
> red is not coverage, and that holds for the rows that are not functionalities
> too -- the volumetry, the pretended response time (Annex H, CQ-28.3).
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
> Um diesen offenen Posten zu schließen, brauche ich Belege, nicht dein Wort. (1) Schreib den
> Test, der beweist, was der Posten verlangt, nach seinen Abnahmekriterien. (2) Zeige, dass
> dieser Test gegen den vorherigen Code fehlschlägt: du kannst die Änderung vorübergehend
> zurücknehmen oder den Test gegen die alte Version laufen lassen, aber zeig mir die rote Ausgabe
> als Beleg, nicht als Zusammenfassung: den exakten Befehl, die Kennung der Version, gegen die er
> lief, die Zahl der fehlschlagenden Tests und den Exit-Code, so eingefügt, wie sie herauskamen,
> damit ich es selbst mit einem einzigen Befehl noch einmal laufen lassen kann. (3) Zeig mir die
> grüne Ausgabe mit der Änderung. (4) Lass die Regression der benachbarten Posten laufen und zeig
> mir, dass sie weiter grün ist. (5) Lass den Ende-zu-Ende-Test des Flusses laufen, den dieser
> Posten berührt, vom Bildschirm bis zum Backend, und zeig mir die Wirkung im Backend. (6) Ersetze
> nicht ausgerechnet den Teil durch Mocks, den du prüfen willst. Wenn das Ende-zu-Ende-Testen
> etwas erfordert, das dir fehlt (Daten, Zugang, eine Umgebung), bitte mich darum; simuliere
> nicht, was du nicht hast. Wenn die vorherige Version das Modul gar nicht hat (der erste Block
> eines neuen Projekts), ist eine Datei, die nicht lädt, kein Rot: beweise das Rot, indem du
> absichtlich einen Fehler in die gerade geschriebene Funktion pflanzt (eine umgekehrte Bedingung,
> eine gelöschte Zeile), zeige mir den Test, der gegen diesen Fehler fehlschlägt, als dieselbe Art
> von Beleg, mit dem Diff des Fehlers, und mache ihn dann rückgängig. Zum Schluss sagt die
> Commit-Nachricht „rot bewiesen gegen [was]“ und die Testzahlen.
>
> Derselbe offene Posten trägt auch den Test von Anhang H. Schreibe ihn und
> sieh ihn zuerst scheitern: Für jedes deklarierte Profil ist das, was
> dieses Profil erreichen kann, genau seine Zeile in
> `docs/PROFILE_MATRIX.md`, nicht weniger und nicht mehr, und jede Route
> prüft die Berechtigung auf dem Server, denn den Einstiegspunkt zu
> verstecken schützt nichts (Anhang H, UX-11, UX-12, UX-15). Eine Matrix,
> die nichts ausübt, ist ein Dokument, das niemand liest. Und trag in dieselbe
> Zeile ein, welcher Test die Funktionalität abdeckt, mit dem genauen Namen,
> unter dem er beim Lauf der Tests erscheint: diese Zelle entsteht leer in
> Stufe 5 und wird hier gefüllt, ein offener Posten wird mit leerer Zelle
> nicht geschlossen (Anhang H, UX-16), und mit gefüllter Zelle wird die Zahl
> der abgedeckten Funktionalitäten aus der Matrix abgeleitet, statt von Hand
> gezählt zu werden.
>
> Und für jeden Port, den du in diesem Punkt zum Testen gedoppelt hast, zeig mir einen Lauf, der
> ihn bis zur echten anderen Seite durchquert —den Browser, das Betriebssystem, die Datenbank, das
> Netz— und trag ihn in `docs/PRODUCER_CONSUMER_MAP.md` unter `crossing_run` ein. Ein Test, der den
> echten Adapter gegen eine erlogene Umgebung instanziiert, hat den echten Code durchquert und das
> Ereignis weiterhin nicht gesehen, also zählt er nicht: keine Menge treuer Doubles ersetzt die
> andere Seite (Anhang H, CQ-21.1). Kannst du ihn nicht laufen lassen, sag mir, welcher Port ohne
> durchquerenden Lauf bleibt, und schreib dort `none`, was ein erklärtes Loch ist und kein Grün.
>
> Und in die Zeile jeder Aussage, die dieser Punkt abdeckt, schreibe neben die Prüfung das Rot,
> das du eben gesehen hast: den Beleg dieser scheiternden Prüfung. Ein Grün, das niemand rot
> gesehen hat, ist keine Abdeckung, und das gilt auch für die Zeilen, die keine Funktionalitäten
> sind — die Volumetrie, die beabsichtigte Antwortzeit — (Anhang H, CQ-28.3).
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

**Das Rot des ersten Blocks.** Im ersten Block eines neuen Projekts gibt es keinen vorherigen Code: der neue Test schlägt fehl, weil das Modul nicht existiert, und dieser Fehlschlag beweist nicht, dass der Test Verhalten unterscheidet. Deshalb wird, wenn die vorherige Version das Modul nicht hat, das Rot **durch Mutation** bewiesen: der Agent pflanzt absichtlich einen Fehler in die gerade geschriebene Funktion, zeigt den Test rot gegen diesen Fehler (der Beleg trägt den Diff des Fehlers, damit du siehst, dass er nicht trivial war), macht ihn rückgängig und zeigt das Grün. Ein Mutant pro offenem Punkt, ausgeführt und aufgezeichnet wie jeder andere Beleg; Mutationstests über die ganze Codebasis bleiben die optionale Verstärkung der Stufe 9. (Entscheidung D-037, aus der Übung Turnera: sechs rote Belege, die nur "die Datei lädt nicht" sagten.)

Was ich hier verlange, Klausel für Klausel: (1) den Test, geführt von den Abnahmekriterien des
offenen Postens; (2) **das bewiesene Rot als Beleg** (Befehl, Version, Zahlen, Exit-Code), die
Klausel, die diese Methode von „schreib Tests“ unterscheidet und die verhindert, dass das Rot
eine Erzählung bleibt; (3) das Grün; (4) die Regression der Nachbarn in
derselben Sitzung, denn eine Änderung bricht Dinge nebenan; (5) den Ende-zu-Ende-Test des
berührten Flusses, mit der Wirkung im Backend vor Augen; (6) nicht ausgerechnet das simulieren, was
geprüft wird; und die Vollständigkeitsklausel, angepasst an diesen Schritt: wenn etwas fehlt, um
Ende zu Ende zu testen, **darum bitten, nicht simulieren**. Die Commit-Nachricht mit den Zahlen
hinterlässt den Beleg dort, wo der Code lebt.

**Jeder Beleg wird über das Objekt adressiert, von dem er eine Tatsache ist, und die drei
werden nicht gleich adressiert.** Das Rot und das Grün sind Tatsachen **über den offenen Posten**:
dieser Test schlug fehl und ging dann durch. Die Regression nicht: sie ist eine Tatsache **über
einen Zustand des Baums**, und derselbe Zustand ist dieselbe Tatsache für alle offenen Posten, die
darin schließen. Gibst du ihr die Adresse des Postens, lässt ein Bündel, das drei schließt, zwei
Wege offen und beide sind schlecht: dieselbe Suite dreimal über denselben Baum laufen lassen, teuer
und ohne neue Information, oder zwei Posten ohne Regressionsbeleg lassen, was der schlimmere ist,
weil er **nicht warnt** — der Posten schließt, die Zusammenfassung zeigt keine Regression und
nichts sagt „fehlt“: sie sagt nichts —. Also wird die Regression **über den Zustand des Baums
adressiert** übergeben — den Commit, oder was diesen Zustand identifiziert — und **erklärt, welche
offenen Posten sie deckt**, denn eine Menge, die nicht erklärt wird, liest sich als „deckt alles“.
Und der Zustand des Belegs muss **der übergebene** sein: eine Regression von gestern über einen
Baum von heute ist keine Regression, sie ist eine Fotografie. (Entscheidung D-113.)

**Beim Abschluss jedes Blocks und vor jedem Deployment in die Produktion:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Alle offenen Posten des Blocks mit der Routine geschlossen (rot, grün, Regression, Ende zu Ende
  des Ablaufs).
- Die exakte Version, die befördert wird, identifiziert (Versionsnummer oder Commit) und in der
  Testumgebung deployt; sag sie ihm im Chat, wenn sie nicht in `docs/STATUS.md` steht.
- Die Liste der Abläufe, die es bis jetzt gibt, von dir aus den Anwendungsfällen des semantischen
  Baums geschrieben, um sie mit dem zu vergleichen, was der Agent abgedeckt zu haben sagt. Ohne
  deine Liste ist „alle Abläufe“ das, woran sich der Agent erinnert.
- Akzeptabler Mindestzustand: du weißt, wie viele Abläufe die Batterie durchlaufen muss, bevor du
  ihn fragst, wie viele er durchlaufen hat.

> Run the complete end-to-end suite of every flow that exists so far, in the test environment,
> with the exact version that will be promoted. Show me the counts, and for each flow the
> backend check that proves it. If any flow has no end-to-end test, say so and open a pending
> item for it; do not pass it as covered.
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
> Lass die vollständige Ende-zu-Ende-Batterie aller bisher existierenden Flüsse laufen, in der
> Testumgebung, mit der exakten Version, die befördert werden soll. Zeig mir die Zahlen und für
> jeden Fluss die Backend-Prüfung, die ihn beweist. Wenn ein Fluss keinen Ende-zu-Ende-Test hat,
> sag es und öffne einen offenen Posten dafür; lass ihn nicht als abgedeckt durchgehen.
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

Was ich hier verlange: den zweiten und dritten Maßstab der Ende-zu-Ende-Tests, mit der exakten
Version (nicht „der neuesten“), mit der Wirkung im Backend pro Fluss, und mit der
Vollständigkeitsklausel: was nicht abgedeckt ist, wird erklärt und wird zum offenen Posten, es
geht nicht als abgedeckt durch.

**Wenn der Agent sagt, dass sich etwas nicht testen lässt:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Die Nachricht des Agenten, dass sich etwas nicht testen lässt, aufmerksam gelesen: geht es
  nicht, oder fehlt ihm etwas? Wenn das Fehlende eine Eingabe ist, die du hast (Daten, ein Zugang,
  eine Umgebung), gib sie ihm und schick diesen Prompt nicht. Dieser Prompt ist für den Fall, dass
  wirklich etwas im System fehlt (Bezeichner an den Elementen des Bildschirms, ein Testmodus des
  externen Anbieters).
- Akzeptabler Mindestzustand: du hast zwischen „mir fehlt eine Eingabe“ (die gibst du) und „das
  System ist hier nicht testbar“ (dieser Prompt) unterschieden.

> Explain why it cannot be tested, what would have to be added so that it can, and open a
> pending item for that. The change is not closed until it can be tested.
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
> Erkläre, warum es sich nicht testen lässt, was hinzugefügt werden müsste, damit es geht, und
> öffne einen offenen Posten dafür. Die Änderung ist nicht geschlossen, bis sie sich testen lässt.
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

Was ich hier verlange: dass „lässt sich nicht testen“ nicht das Ende des Gesprächs ist, sondern
der Anfang eines offenen Postens. Nicht-Testbarkeit ist Schuld, und Schulden werden registriert.

## 3. Erwartetes Ergebnis

- Der neue Test im Repository, benannt nach dem offenen Posten, den er schließt.
- Im Bericht des Agenten und in der Commit-Nachricht: die rote Ausgabe als Beleg (der Befehl, die
  Version, gegen die er lief, wie viele fehlschlagen, der Exit-Code), die grüne Ausgabe und die
  grüne Regression mit ihren Zahlen, der Zustand des Baums, über den sie lief, und die
  offenen Posten, die sie deckt, aufgezählt.
- Der Ende-zu-Ende-Test des berührten Flusses, mit dem Beleg, dass sich das Backend geändert hat
  (die Zeile, der Eintrag, der Zustand).
- Beim Abschluss jedes Blocks und vor der Produktion: die vollständige Ende-zu-Ende-Batterie in
  Grün, pro Fluss, mit der exakten Version.

## 4. Vollständigkeitsprüfung

- Zeigt der Bericht das Rot? Mit Zahlen: „4 von 8 schlagen gegen das alte Kriterium fehl“. Wenn
  er nur Grün zeigt, ist der Schritt nicht erklommen.
- Ist das Rot ein Beleg oder eine Erzählung? Es muss den exakten Befehl, die Version, gegen die er
  lief, die Zahlen und den Exit-Code enthalten. Einmal pro Block wähl einen offenen Posten
  zufällig aus und lass diesen Befehl selbst laufen: das Rot muss wieder erscheinen.
- Sagt die Regression, über welchen Zustand des Baums sie lief und welche offenen Posten sie
  deckt? Schließt das Bündel drei, ist die Regression **eine** und muss die drei nennen; nennt
  sie nur einen, blieben die anderen zwei ohne Beleg, und das sieht man nicht. Und dieser
  Zustand muss der übergebene sein: ist es nicht der beförderte, ist es eine Fotografie eines
  anderen Baums.
- Gibt es einen „simulierten“ Teil (Mock) genau dort, wo die Änderung ist? Frag den Agenten, was
  er simuliert hat und warum.
- Zitiert der Commit den offenen Posten und sagt „rot bewiesen“?
- Prüft der Bildschirmtest auch die Wirkung im Backend?
- Beim Abschluss des Blocks: sind alle Flüsse in der Ende-zu-Ende-Batterie, oder gibt es einen,
  der „durch die Unit-Tests abgedeckt wird“?
- Hat jeder Port, den dieser Punkt gedoppelt hat, seinen durchquerenden Lauf, und ist die andere
  Seite die echte? Ein Test, der den echten Adapter gegen eine erlogene Umgebung instanziiert, hat
  den echten Code durchquert und das Ereignis nicht gesehen.
## 5. Warnsignale

- Alle neuen Tests der Woche waren auf Anhieb grün, und nie wurde ein Rot gezeigt. Entweder lässt
  der Agent den Schritt aus oder die Tests prüfen nichts.
- Die Batterie dauert immer länger und niemand weiß, warum. Meist wurden die Ende-zu-Ende-Tests
  nach und nach durch Simulationen ersetzt, „damit es schnell läuft“.
- Der Agent berichtet „die Tests bestehen“, ohne zu sagen, wie viele. Immer mit Zahlen.
- Das Rot kommt in Prosa erzählt („der Test ist wie erwartet fehlgeschlagen“), ohne Befehl, ohne
  Version und ohne Zahlen. Ein Rot ohne Beleg ist so viel wert wie keines.
- Du kommst zur Produktionsfreigabe und die vollständige Ende-zu-Ende-Batterie läuft zum ersten
  Mal. Die Blockabschlüsse haben gefehlt.
- Der Punkt berührte eine Ansicht mit einem gedoppelten Port, und die Suite hat keinen einzigen
  Lauf, der ein Steuerelement wirklich drückt. Einundachtzig grüne Dateien können vier tote
  Steuerelemente verdecken.
