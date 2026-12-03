# Schritt 1 — Die Arbeitsvereinbarung (Schrittvertrag)

**Abschnitt:** Start.
**Wann:** ein einziges Mal, unmittelbar nach der Eignung; wird überarbeitet,
wenn ein Rückschlag es verlangt.
**Form:** ein einziger Durchgang, mit einer Anpassungsrunde von dir.
**Größe:** verpflichtend in jedem Projekt. Es ist der billigste Schritt von allen und der, der am
meisten Frustration vermeidet.

## Wozu er dient

Leg vor der ersten Zeile Code schriftlich fest, wie du und der Agent arbeiten werden. Es sieht aus
wie eine Formalität und ist keine: es ist das, was verhindert, dass der Agent „hilft“, indem er den
Umfang ausweitet, Schulden für später liegen lässt oder als erledigt meldet, was er zu erledigt
glaubt. In meinem Werkzeug heißt diese Datei `SQ.md` (Qualitätsstandards); der Name ist egal, der
Inhalt nicht.

Denk es dir so: der Agent ist ein neuer Mitarbeiter, der jeden Morgen ohne Erinnerung an gestern
ankommt. Die Vereinbarung ist das, was du ihm am ersten Tag sagst, und das, was er jeden Tag
wieder lesen wird. Wenn du sie nicht aufschreibst, wirst du es ihm jedes Mal sagen müssen, und
jedes Mal ein bisschen anders. Ich habe sie zum ersten Mal geschrieben, als ich zwei Wochen lang in
jeder Sitzung dasselbe wiederholt hatte [Ref. 1](../REFERENCIAS.md#ref-1), und nichts von dem, was
ich hineinschrieb, war neu in der Systemtechnik; neu war, es für jemanden ohne Gedächtnis
aufschreiben zu müssen.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Keiner aus dem Projekt: es ist die erste Datei.
- Von dir: deine Arbeitsvorlieben (Sprache, wie du gefragt werden willst, was du als Verschwendung
  deiner Zeit betrachtest, welches Maß an Autonomie du dem Agenten gibst).

## 2. Prompts

**Zu Beginn:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- Nichts vom Projekt: es ist die erste Datei, die geschrieben wird. Wenn du Schritt 0 schon
  gemacht hast, existiert `docs/ELIGIBILITY.md`, und es ist gut, wenn der Agent sie sieht, aber
  nötig ist es nicht.
- Deine Arbeitsvorlieben, vor dem Anfangen durchdacht und in einer kurzen Liste notiert, die du
  zur Hand hast (auf einem Zettel oder in `docs/MY_PREFERENCES.md`, wenn du willst, dass sie im
  Repository bleibt): in welcher Sprache du das Gespräch willst; wie viel er dich fragen soll
  (wenig und mit Empfehlung, oder viel); was du als Verschwendung deiner Zeit ansiehst; wie viel
  Autonomie du ihm gibst (darf er allein committen? darf er allein in die Testumgebung deployen?
  in die Produktion nie?); was du nicht duldest. Der Agent wird dich danach fragen; die Liste ist
  dafür da, dass du in einer Zeile antwortest und nicht improvisierst.
- Der Projektordner angelegt und der Agent darin geöffnet.
- Akzeptabler Mindestzustand: du kannst jede einzelne dieser fünf Fragen beantworten. Die
  Vereinbarung, die dabei herauskommt, wird so gut sein wie deine Antworten.

> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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
> Bevor wir Code schreiben, legen wir die Arbeitsvereinbarung zwischen dir und mir fest. Schreibe
> `docs/WORKING_AGREEMENT.md` mit mindestens diesen Regeln, jede mit einer Zeile, die erklärt, was
> sie verhindert: (1) Meine Zeit ist heilig: frag mich nicht, was du allein lösen kannst, und wenn
> du fragst, frag in Prosa, mit deiner Empfehlung. (2) Null technische Schulden: was bricht, wird
> an der Wurzel behoben, mit seinem Regressionstest, in derselben Sitzung. (3) Exakter Umfang:
> nicht mehr und nicht weniger als verlangt; wenn du etwas anderes siehst, trag es als offenen
> Posten ein, tu es nicht. (4) Die Dokumentation wird im selben Commit wie die Änderung
> aktualisiert. (5) Melde nie als erledigt, was du nicht verifiziert hast, und trenne, was du
> verifiziert hast, von dem, was du glaubst, in drei Fächer und nicht in zwei: von einer
> Maschine verifiziert; ohne Wächter verifiziert, also eine menschliche Messung, die jeder
> wiederholen kann und die keine Schranke hütet; und geglaubt. Was in das mittlere Fach fällt,
> nennt die Schranke, die es grün machen würde, und sagt, wer es gemessen hat und wann; ohne
> diese zwei Dinge ist es ein Glaube mit besserem Namen. (6) Sprich meine Sprache. (7) Jede Zahl, die du mir
> gibst und von der eine Entscheidung abhängt, kommt mit ihrem Beleg: was sie gezählt hat, wie
> viele sie zu zählen erwartete, wovon sie abhing und was sie meldet, wenn du nicht hinsehen
> konntest; liest sie sich gleich, wenn du nicht hinsehen konntest, ist sie keine Zahl. (8) Ein
> Befehl, den du als nur lesend ausgibst, läuft ohne Schreibrecht, und eine Prüfung, die einen
> zerstörenden Vorgang ausführt, läuft dort, wo ihre Anweisung nicht landen kann: dass sich nichts
> geändert hat, wird gemessen und nicht versprochen. (9) Nachdem du eine Datei geschrieben hast,
> lies sie von der Platte zurück und berichte, was du gelesen hast, und nicht, was du geschrieben
> hast: dass sie existiert, dass sie die erwartete Größe hat, dass sie dort beginnt und endet, wo
> sie soll, und dass keine Bytes darin stehen, die niemand hineingeschrieben hat. Das ist der
> Mechanismus von Regel (5) und keine Regel daneben: die Schicht, die schreibt, ist nicht die
> Platte, und ihre Antwort ist keine Lesung. (10) Der Name einer Datei, die die Methode oder ein Tor
> von dir verlangt, ist Protokoll und wird nicht übersetzt: er reist in der Sprache, die die Daten
> erklären, und übersetzt wird, was darin steht. Wenn ich die Dokumentation in meiner Sprache
> verlange, geht es um den Inhalt: eine in meine Sprache umbenannte Datei lässt den Schritt rot
> stehen, mit der Arbeit getan und ohne dass jemand sehen kann, warum. Füge die Regeln hinzu, die dieses Projekt
> deiner Meinung nach braucht, als Vorschläge markiert, und bring jede mit dem gemessenen
> Fehler, der sie notwendig gemacht hat: eine Regel ohne ihren Fehler kommt nicht hinein. Es
> gibt kein Regelbudget — was eine geschriebene Begründung braucht, ist eine Regel mit nichts
> dahinter, nicht die neunte — und die geltende Gesamtzahl zählt eine Schranke und niemals eine
> von Hand geschriebene Zeile. Wenn du etwas darüber wissen musst, wie
> ich arbeite, um das zu schreiben, frag mich.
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

Was ich hier verlange: die zehn Mindestregeln, jede mit dem Fehler, den sie verhindert (das ist
es, was sie zu Regeln macht und nicht zu Ratschlägen); dass er projekteigene Regeln vorschlägt,
sie aber als Vorschläge markiert, damit du sie annimmst oder ablehnst; und dass er fragt, was er
über dich wissen muss. Eine Vereinbarung, die ohne eine einzige Frage verfasst wurde, ist
verdächtig: der Agent kennt die Person nicht, mit der er arbeiten wird.

**Zum Abschluss:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Der Entwurf von `docs/WORKING_AGREEMENT.md`, den der Agent geschrieben hat, von dir ganz
  gelesen. Für jede Regel, die er vorgeschlagen hat, dein Urteil: du nimmst sie an oder lehnst sie
  ab, und wenn du sie ablehnst, mit einer Begründung in einer Zeile. Das kommt in die Lücken [X,
  Y] und [Z] des Prompts, und die füllst du.
- Die Antworten auf das, was er dich darüber gefragt hat, wie du arbeitest, bereits im Chat
  gegeben.
- Akzeptabler Mindestzustand: keine vorgeschlagene Regel bleibt ohne Urteil. Eine Regel, die du
  weder angenommen noch abgelehnt hast, bleibt in der Vereinbarung, als hättest du sie angenommen.

> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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
> Ich akzeptiere die Regeln 1 bis 10 und deine Vorschläge [X, Y]; ich lehne [Z] ab, weil [Grund].
> Jeder Vorschlag, der bleibt, kommt mit dem gemessenen Fehler, der ihn notwendig gemacht hat,
> in seiner Zeile: eine Regel ohne ihren Fehler bleibt nicht, wie hoch die Zahl auch ist, und
> die geltende Gesamtzahl zählt eine Schranke und nicht eine von Hand geschriebene Zeile.
> Schließe die Vereinbarung mit dem heutigen Datum und einer Versionsnummer ab. Füge dann der
> Projektdatei die Anweisung hinzu, diese Vereinbarung zu Beginn jeder Sitzung zu lesen.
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

Was ich hier verlange: dass er die Vereinbarung mit Datum und Version abschließt und sie in die
Projektdatei einhängt, damit sie in jeder Sitzung gelesen wird. Ohne dieses Einhängen existiert die
Vereinbarung, aber sie wirkt nicht.

## 3. Erwartetes Ergebnis

Eine Datei `docs/WORKING_AGREEMENT.md` (oder `SQ.md`, oder `CONTRATO.md`) mit:

- Datum und Version.
- Jeder Regel nummeriert, in ein oder zwei Sätzen, mit dem Fehler, den sie verhindert.
- Den projekteigenen Regeln, als solche markiert.
- Einer Fußzeile, die sagt, dass der Agent Änderungen vorschlägt, die Vereinbarung aber nicht allein
  bearbeitet.

Und eine Zeile in der Projektdatei (`PROJECT.md` oder `CLAUDE.md`), die anordnet, sie zu Beginn
jeder Sitzung zu lesen.

## 4. Vollständigkeitsprüfung

- Sind die zehn Mindestregeln da, jede mit dem Fehler, den sie verhindert? Die Regeln (7) und (8)
  sind die Verhaltensfassung der zwei Belegregeln von Anhang H (CQ-19 und CQ-20) und keine Kopie
  ihres Wortlauts: der Anhang verlangt den Beleg von den Instrumenten des Systems, und die
  Vereinbarung verlangt ihn von den Zahlen, die der Agent dir im Gespräch gibt und von denen eine
  Entscheidung abhängt. Und die (9) ist keine weitere Regel: sie ist der **Mechanismus** der (5),
  denn zwischen «ich habe es geschrieben» und «es steht da» liegt eine Platte, die niemand gelesen
  hat. Und die (10) ist die einzige, die nicht vom Verhalten spricht, sondern von **Adressen**: der
  Name der Datei ist die Adresse, unter der ein anderes Stück sie sucht, also heißt die
  Dokumentation in deiner Sprache zu verlangen, den Inhalt zu verlangen und niemals den Namen.
- Hat die (5) ihre drei Fächer, und nennt das, was im mittleren liegt, die Schranke, die es grün
  machen würde, und sagt es, wer es gemessen hat und wann? Ohne diese zwei Dinge ist „ohne
  Wächter verifiziert“ ein Glaube mit besserem Namen und das Fach wird zur Notausgangstür. Ob
  eine konkrete Aussage im richtigen Fach liegt, beurteilst du: das kann keine Prüfung sehen.
- Wird die Zahl der geltenden Regeln von einer Schranke genannt oder von einer von Hand
  geschriebenen Zeile? Frag nach dem Zähler und nicht nach der Zahl: die einzige reale
  Vereinbarung, die die Methode gemessen hat, nannte eine Zahl und hatte eine andere, bis eine
  Schranke sie zählte.
- Ist irgendeine Regel als Absichtserklärung geschrieben („versuchen, …“, „nach Möglichkeit …“)?
  Wenn ja, taugt sie nichts: Regeln werden eingehalten oder nicht.
- Ordnet die Projektdatei an, sie in jeder Sitzung zu lesen?
- Hat dir der Agent mindestens eine Frage dazu gestellt, wie du arbeitest? Wenn er alles verfasst
  hat, ohne etwas zu fragen, ist das verdächtig: er kennt dich nicht.

## 5. Warnsignale

- Die Vereinbarung hat eine Regel ohne den gemessenen Fehler, der sie notwendig gemacht hat.
  **Das** ist das Signal, und nicht die Menge: was eine Vereinbarung unbefolgbar macht, ist
  nicht, wie viele Regeln sie hat, sondern eine zu haben, die niemand begründen kann. Eine als
  Decke gesetzte Zahl würde das Projekt, das die Methode am sorgfältigsten angewandt hat, in
  Verstoß setzen, dafür, dass es tat, was die Methode von ihm verlangte, und der Weg eines
  Altsystems käme am ersten Tag rot zur Welt. Die Gesamtzahl zählt eine Schranke.
- Eine Regel sagt „der Agent darf diese Vereinbarung ändern, wenn er es für nötig hält“. Nein.
- Zwei Wochen später tut der Agent etwas, das die Vereinbarung verbietet, und niemand merkt es. Die
  Vereinbarung wird nicht gelesen: prüf das Einhängen in der Projektdatei.
