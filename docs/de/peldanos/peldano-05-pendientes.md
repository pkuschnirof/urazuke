# Schritt 5 — Der Plan sind die offenen Posten: die detaillierte Spezifikation lebt in jedem einzelnen (Schrittvertrag)

**Abschnitt:** Schleife.
**Wann:** das Register wird beim Öffnen des ersten Funktionsblocks angelegt, sobald der Start
abgeschlossen ist; jeder neue Block beginnt damit, die Anfrage des Kunden in spezifizierte offene
Posten zu verwandeln; die Routine wird in jeder Sitzung während des ganzen Projekts verwendet; die
Dokumentation des erledigten Postens wird beim Schließen geschrieben, in derselben Sitzung.
**Form:** ein einziger Durchgang beim Öffnen jedes Blocks; danach Routine jeder Sitzung.
**Größe:** verpflichtend in jedem Projekt. Es ist der Schritt, der alle anderen nachvollziehbar
macht: ohne nummerierte und spezifizierte offene Posten gibt es keinen Ort, an dem die
Spezifikation oder der Beleg hängen kann.

## Wozu er dient

Hab eine einzige Arbeitswarteschlange, geordnet und mit Tor, die die Wahrheit des Projekts ist. Es
gibt keinen „Plan“ auf der einen und „Aufgaben“ auf der anderen Seite: die Liste der offenen Posten
IST der Plan. Das verhindert die lange Spezifikation, die nach zwei Wochen überholt ist und
veraltet [Ref. 17](../REFERENCIAS.md#ref-17), und die Arbeit, von der niemand weiß, warum sie
gemacht wurde [Ref. 7](../REFERENCIAS.md#ref-7).

Aber da ist mehr, und es ist das, was diesen Schritt von einer beliebigen Aufgabenliste
unterscheidet. In der klassischen Methode gab es ein Anforderungsspezifikationsdokument, lang, das
alles beschrieb, was das System tun sollte, und das alterte, bevor es fertig war. Hier wird dieses
Dokument zerlegt: **die detaillierte Spezifikation lebt in jedem offenen Posten**. Ein gut
geschriebener offener Posten bringt mit: den Knoten des semantischen Baums, an dem er hängt; die
User Story oder den Anwendungsfall, der ihn auslöst, mit den Worten des Kunden; die detaillierte
Beschreibung; die anwendbaren Geschäftsregeln, mit ihrer Entscheidung und ihrem Datum; die Daten,
die hinein- und hinausgehen; die betroffenen Bildschirme, mit dem Prototyp, falls es einen gibt;
die Randfälle und die Ausnahmen; die Abnahmekriterien in der Form „gegeben, wenn, dann“; und wie
geprüft wird. Die Summe der offenen Posten ist die Spezifikation des Systems, und die
Nachverfolgbarkeit (Anforderung → offener Posten → Test → Commit) ist keine separate Matrix: sie
ist der offene Posten selbst.

Und das Dritte, das den Kreis schließt: **die geschlossenen Posten sind Dokumentation**. Wenn ein
offener Posten geschlossen wird, wird er nicht gelöscht und nicht leer archiviert: er bleibt mit
seiner Spezifikation, der Entscheidung, die ihn ausgelöst hat, dem Beleg, mit dem er geschlossen
wurde (die Zahlen des Rot und des Grün, der Screenshot, die gemessene Zahl), dem Commit und dem
Datum. Die Warteschlange der geschlossenen Posten ist die funktionale Historie des Systems: was
gebaut wurde, warum, wann und wie es getestet wurde. Daraus entstehen das Änderungsprotokoll, die
neuen Abschnitte des Handbuchs und die Antwort auf „warum tut das System das?“ sechs Monate
später.

Und seit dem 2026-11-29 schreibt diese Stufe ein Stück mehr, und zwar das, welches alles
Vorhergehende zählbar macht: **die Tabelle der Spezifikation**. Sie ist keine Liste von
Funktionalitäten. Jede Aussage darüber, was das System erfüllen muss — die Volumetrie, die es
trägt, die beabsichtigte Antwortzeit, die Entwurfsbedingungen des allgemeinen Falls, die der
besonderen Fälle, die der Randfälle, die Teile, die gebaut werden müssen — kommt als Zeile herein,
mit ihrer Kategorie, funktional oder nicht funktional, mit der Prüfung, die sie abdeckt, und mit
dem Rot, mit dem man sie scheitern gesehen hat. Sie lebt in `docs/PROFILE_MATRIX.md`, der
groß gewordenen Matrix von Anhang H, und das Dokument der Spezifikation — `docs/SPEC.md` — **wird
AUS dieser Tabelle geschrieben und niemals neben ihr**: so gibt es keine dritte Kopie derselben
Wahrheit, was genau das ist, wofür diese Stufe existiert. Die Zellen füllt nicht eine einzige
Stufe, und jede sagt, wem sie gehört: die Aussage und ihre Kategorie hier, das Rot in der 8, der
Mutant in der 9, die gemessene Zahl in der 19 (Anhang H, CQ-28 und CQ-29).

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Die Anfrage des Kunden für den Block, in Prosa, so wie er sie sagen würde, mit ihren
  Mehrdeutigkeiten. Wenn du in der Aufnahme Anwendungsfälle oder User Stories gemacht hast, umso
  besser: sie sind die natürliche Einheit eines Blocks.
- Der semantische Baum (Schritt 2), um jeden offenen Posten an seinen Knoten zu hängen.
- Die Audits und die Befunde der menschlichen Tests, falls es schon welche gab.
- `PROJECT.md` und `docs/STATUS.md`.
- Die Aussagen, die du in Stufe 3 schon erklärt hast — die Volumetrie, die Hardware-Hülle, die
  beabsichtigte Antwortzeit —, denn sie kommen als Zeilen der Tabelle der Spezifikation herein,
  sobald die Tabelle hier geboren wird.

## 2. Prompts

**Zum Öffnen eines Blocks:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- Die Anfrage des Kunden für diesen Block, in Prosa geschrieben, so wie er sie sagen würde, mit
  ihren Mehrdeutigkeiten. Sie kommt in `docs/INITIAL_SURVEY.md` unter eine Überschrift mit dem
  Namen des Blocks oder in eine eigene Datei (zum Beispiel `docs/blocks/BLOCK_01_REQUEST.md`); der
  Prompt sagt „the client's request for this block“ ohne Pfad, also sag ihm im Chat, wo sie liegt.
  Wenn du in der Aufnahme Anwendungsfälle oder User Stories geschrieben hast, gehören sie dorthin:
  sie sind die natürliche Einheit des Blocks. Wenn der Eigentümer dir eine Priorität genannt hat,
  auch. „Verbessere“ sie nicht selbst: die Mehrdeutigkeiten sind genau das, wonach der Agent
  fragen muss.
- `docs/SEMANTIC_TREE.md` (Schritt 2), aktuell: jeder offene Posten wird an einem Knoten von dort
  hängen.
- `PROJECT.md` und `docs/STATUS.md` (Schritt 2), aktuell.
- Wenn es Audits (Schritt 13) oder menschliche Tests gab (der menschliche Blick beim Abschluss des
  vorigen Blocks): ihre Befunde, in `docs/AUDIT_[Datum].md` oder im lebendigen Stand notiert, denn
  sie sind Kandidaten für offene Posten dieses Blocks.
- Wenn Stufe 3 schon gelaufen ist: `docs/SIZING.md` und `docs/ARCHITECTURE.md` zur Hand, denn was
  sie erklären, wird zu Zeilen der Tabelle der Spezifikation und wird nicht zweimal gefragt.
- Akzeptabler Mindestzustand: die Anfrage des Blocks ist mit den Worten des Kunden geschrieben,
  und der Baum hat die Knoten dieses Blocks, oder die Anfrage lässt erkennen, welche fehlen.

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

> [de]
> Wir werden alles, was in diesem Block zu tun ist, in nummerierte offene Posten verwandeln,
> jeder mit seiner vollständigen Spezifikation. Lies `PROJECT.md`, `docs/SEMANTIC_TREE.md`, die
> Anfrage des Kunden für diesen Block und was in `docs/STATUS.md` steht. Wenn die Anfrage in
> irgendeinem Punkt so mehrdeutig ist, dass du keinen prüfbaren offenen Posten dafür schreiben
> kannst, frag mich; löse es nicht durch Annahmen. Lege dann `docs/PENDING.md` an oder erweitere
> es mit einem Eintrag pro Sache, die zu tun ist, jeder mit: Nummer (ab PND-001); einzeiligem
> Titel; dem Knoten des semantischen Baums, an dem er hängt; der User Story oder dem
> Anwendungsfall, der ihn auslöst, in den Worten des Kunden; der detaillierten Beschreibung; den
> anwendbaren Geschäftsregeln, jede mit ihrer Entscheidung und ihrem Datum, oder markiert als
> „Regel fehlt, nachgefragt“; den Daten, die hinein- und hinausgehen; den betroffenen
> Bildschirmen; den Randfällen und Ausnahmen; den Abnahmekriterien in der Form „gegeben, wenn,
> dann“; wie geprüft wird, dass er erledigt ist; und dem Status. Wenn ein Knoten, den der Eintrag
> braucht, im Baum nicht existiert, schlag ihn vor und markiere ihn. Ordne die Einträge nach der
> Priorität, die ich dir gegeben habe; wenn ich keine gegeben habe, schlag eine Reihenfolge vor
> und sag mir, warum.
>
> Dieser Block trägt auch die Haken von Anhang H. Jeder offene Posten, der
> einen Bildschirm berührt, deklariert in `docs/PENDING.md`: die
> Konvergenzgruppe, zu der er gehört (Anhang H, B1), die Profile, die ihn
> haben, und ein Abnahmekriterium pro betroffenem Profil, formuliert als
> „gegeben Profil X, diese Person kann Y tun und kann Z nicht tun“. Außerdem
> fügt er seine Zeile in `docs/PROFILE_MATRIX.md` hinzu oder aktualisiert
> sie: die Funktionalität, ihre Gruppe, ihre Profile und ihren
> Einstiegspfad. Die Spalte, die sagt, welcher Test sie abdeckt, bleibt hier
> leer und wird in Stufe 8 gefüllt, wenn der Test existiert. Ein offener Posten,
> der einen Bildschirm berührt und diese
> Zeile nicht hat, ist nicht geplant: die Zeile wird hier geschrieben und
> nicht später im Code erfunden. Der Katalog steht in
> `docs/ANEXO_HEURISTICAS.md`: zitiere ihn, wiederhole ihn nicht.
>
> Und `docs/PROFILE_MATRIX.md` trägt mehr als die Funktionalitäten. Jede Aussage darüber, was das
> System ERFÜLLEN muss, bekommt dort ihre Zeile, mit ihrer Kategorie — `functional` oder
> `non_functional` —: die Volumetrie, die es trägt, die beabsichtigte Antwortzeit, die
> Entwurfsbedingungen des allgemeinen Falls, die der besonderen Fälle und die der Randfälle, und
> die Teile, die gebaut werden müssen. Die, die ich in Stufe 3 erklärt habe, kommen hier herein,
> denn vorher gab es die Tabelle nicht. Jede Zeile sagt, welche Prüfung sie abdeckt, wie man diese
> Prüfung scheitern gesehen hat und welche Stufe jede Zelle füllt: die Aussage und ihre Kategorie
> hier, das Rot in der 8, der Mutant in der 9, die gemessene Zahl in der 19. Eine Zelle, die in
> der Stufe leer ist, die sie füllt, schließt den offenen Punkt nicht; vor jener Stufe leer, ist
> sie in Ordnung. Schreibe `docs/SPEC.md` AUS jener Tabelle und niemals neben ihr, aktualisiert in
> demselben offenen Punkt, der die Tabelle bewegt, und schreibe nicht, wie viele Aussagen es gibt:
> leite es aus den Zeilen ab. Und bevor der Block schließt, sage mir, Aussage für Aussage, welche
> in der Tabelle angekommen sind und welche in der Prosa geblieben sind (Anhang H, CQ-28, CQ-29).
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

Was ich hier verlange: dass er die Anfrage in prüfbare Einträge verwandelt und **fragt, wenn die
Anfrage nicht ausreicht, um einen prüfbaren zu schreiben** (Mehrdeutigkeit wird durch Fragen
gelöst, nicht durch Wählen); die vollständige Spezifikation jedes offenen Postens, Feld für Feld,
die die klassische Anforderungstechnik ist, in kleine Einheiten zerlegt; den Knoten des Baums, an
dem er hängt, der es dir erlaubt, einen offenen Posten außerhalb des Umfangs zu erkennen; die
Geschäftsregeln mit ihrer Entscheidung oder als fehlend markiert, was die Verbindung zu Schritt 6
ist; die Abnahmekriterien in der klassischen Form, die das Drehbuch des Ende-zu-Ende-Tests von
Schritt 8 sind; und eine vorgeschlagene Reihenfolge mit ihrem Grund, damit du sie bestätigst oder
änderst.

**Routine jeder Sitzung (gehört in die Arbeitsvereinbarung):**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- `docs/PENDING.md` mit dem spezifizierten Block, von dir gelesen, offener Posten für offener
  Posten, als wärst du der Kunde, mit deinen Korrekturen schon gemacht (das ist die wichtigste
  Aufgabe des Schritts und die, bei der die Versuchung, sie zu überspringen, am größten ist).
- `docs/WORKING_AGREEMENT.md` (Schritt 1), wo diese Routine hinzugefügt wird.
- Akzeptabler Mindestzustand: kein offener Posten hat eine Spezifikation von einer Zeile. Wenn er
  eine hat, fang nicht an zu bauen: lass sie zuerst vervollständigen.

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

> [de]
> Bevor du Code anfasst, öffne `docs/PENDING.md`, sag mir, welchen Posten du nimmst und warum,
> und lies seine Spezifikation noch einmal. Jeder Commit zitiert seinen offenen Posten. Ein
> offener Posten wird mit schriftlichem Beleg geschlossen (die Testzahlen in Rot und Grün, der
> Screenshot, die gemessene Zahl), nie mit „erledigt“. Wenn du ihn schließt, lass ihn mit seiner
> vollständigen Spezifikation im Register und füge hinzu: den Beleg, den Commit, das Datum und
> jede Entscheidung, die unterwegs getroffen wurde; dieser Eintrag ist die Dokumentation dessen,
> was gebaut wurde. Wenn du unterwegs etwas siehst, das nicht auf der Liste steht, füge es als
> neuen offenen Posten mit seiner Spezifikation hinzu; tu es nicht.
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

Was ich hier verlange: die Disziplin jeder Sitzung: ankündigen, was genommen wird, und die
Spezifikation noch einmal lesen (der Agent startet ohne Gedächtnis, und die Spezifikation ist sein
Gedächtnis des offenen Postens), den Posten in jedem Commit zitieren, mit Beleg schließen, **den
erledigten Posten dokumentieren** im selben Register, und **notieren statt tun**, was außerhalb
der Liste auftaucht. Diese letzte Klausel ist die, die den exakten Umfang schützt, wenn das Modell
„noch etwas sieht“.

## 3. Erwartetes Ergebnis

`docs/PENDING.md` (oder das Werkzeug, das dein Projekt nutzt) mit, pro offenem Posten:

- Nummer, Titel, Status (offen / in Arbeit / geschlossen), Öffnungs- und Schließdatum.
- Dem Knoten des semantischen Baums.
- Der User Story oder dem Anwendungsfall des Ursprungs, mit den Worten des Kunden.
- Der detaillierten Spezifikation: Beschreibung, Geschäftsregeln mit Entscheidung und Datum,
  Daten, Bildschirme, Randfälle, Abnahmekriterien, wie geprüft wird.
- Beim Schließen: der Beleg, der Commit, das Datum, die unterwegs getroffenen Entscheidungen.
- `docs/PROFILE_MATRIX.md`: eine Zeile pro Aussage über die Erfüllung, mit ihrer Kategorie, der
  Prüfung, die sie abdeckt, wie man sie scheitern gesehen hat und welche Stufe jede Zelle füllt.
- `docs/SPEC.md`: das Dokument der Spezifikation, aus jener Tabelle geschrieben und in demselben
  offenen Punkt aktualisiert, der sie bewegt.

Und die Routine in der Arbeitsvereinbarung.

## 4. Vollständigkeitsprüfung

- Lies die Spezifikation eines zufälligen offenen Postens, als wärst du der Kunde: beschreibt sie,
  was du verlangt hast, mit deinen ursprünglichen Worten? Sind die Abnahmekriterien die, die du
  verwenden würdest, um „so ist es richtig“ zu sagen? Gibt es einen Randfall, den du kennst und
  der nicht drin ist?
- Hängt jeder offene Posten an einem Knoten des Baums? Hängt einer an einem Knoten, den du nicht
  erkennst?
- Sagt jeder offene Posten, wie er geprüft wird? Ein Posten ohne Prüfung kann nicht geschlossen
  werden.
- Gibt es Geschäftsregeln, die als „fehlt, nachgefragt“ markiert sind, nach denen du nicht gefragt
  wurdest?
- Gibt es „geschlossene“ Posten ohne Beleg und Commit? Wenn ja, öffne sie wieder. Behalten die
  geschlossenen ihre Spezifikation und ihre Abschlussdokumentation?
- Nimm drei Commits nach Zufall: zitieren sie ihren Posten?
- Ist im Code etwas aufgetaucht, das keinen offenen Posten hat? Dort hat der Agent den Umfang
  verlassen.
- Nimm eine Aussage, die keine Funktionalität ist — die Antwortzeit, die Volumetrie: hat sie ihre
  Zeile, mit ihrer Kategorie? Wenn sie in der Prosa eines offenen Punktes lebt und nicht in der
  Tabelle, lässt sie sich weder zählen noch kontrastieren.
- Sagt `docs/SPEC.md` dasselbe wie die Tabelle? Eine Aussage, die in einem steht und im anderen
  nicht, ist ein Befund, und die Zählung, wie viele es sind, wird nicht geschrieben: sie wird aus
  den Zeilen abgeleitet.

## 5. Warnsignale

- Ein offener Posten ist seit mehr als drei Sitzungen „in Arbeit“. Entweder sind es drei Posten,
  oder er ist durch eine Entscheidung blockiert, die niemand getroffen hat (Schritt 6).
- An einem Tag werden mehr Posten geschlossen als Commits gemacht. Sie werden ohne Beleg
  geschlossen.
- Die Spezifikationen sind einzeilig. Der Agent hat sie der Form halber geschrieben, nicht um
  darauf zu bauen; er wird beim Bauen erfinden, was fehlt.
- Die Liste hat mehr als fünfzig offene Posten. Das ist kein Plan, das ist ein Inventar von
  Ängsten: priorisieren und archivieren.
- Jemand fragt, warum das System etwas tut, und die Antwort steht in keinem geschlossenen Posten.
  Die Dokumentation des Erledigten wird nicht geschrieben.
