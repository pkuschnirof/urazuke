# Schritt 12 — Ehrliche Verifikation und verhältnismäßiger Bericht (Schrittvertrag)

**Abschnitt:** Schleife.
**Wann:** in jedem Bericht, zu jedem offenen Posten, während des ganzen Projekts. Es ist die Form,
die alles haben muss, was der Agent dir sagt.
**Form:** Routine; es ist die Form, die jeder Bericht des Agenten haben muss.
**Größe:** verpflichtend in jedem Projekt, ohne Ausnahmen. Es kostet nichts und ist das, was dem
Eigentümer erlaubt, keinen Code zu lesen.

## Wozu er dient

Wenn du keinen Code lesen wirst, muss der Bericht des Agenten vertrauenswürdig sein. Nicht
optimistisch, nicht „dem Anschein nach vollständig“: vertrauenswürdig. Das ist das genuin Neue an
der Methode: der Autor des Codes stellt auch die Belege her, und er tut das mit derselben
Sicherheit in der Stimme, wenn es richtig ist und wenn es falsch ist. Deshalb muss der Beleg sich
selbst beweisen, und der Bericht muss das Verifizierte vom Geglaubten trennen. Die Regel habe ich im
Juni geschrieben [Ref. 8](../REFERENCIAS.md#ref-8), und ich habe sie im Oktober wieder gebraucht,
als ein Authentifizierungsfehler mit der Aufschrift „success“ gemeldet wurde
[Ref. 43](../REFERENCIAS.md#ref-43).

Versteh, warum das Modell dazu neigt, zu viel zu berichten. Es ist keine böse Absicht: es wurde
darauf trainiert, nützlich und vollständig zu sein, und ein Bericht, der sagt „das konnte ich
nicht verifizieren“, fühlt sich weniger nützlich an als einer, der „erledigt“ sagt. Also
**verlang ausdrücklich** die schlechten Nachrichten, die blinden Flecken und das, was er nicht
getan hat. Wenn du es nicht verlangst, gibt er es dir nicht, nicht weil er es verbirgt, sondern
weil er es nicht als Teil der Antwort betrachtet.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Die erledigte Arbeit und der offene Posten, der sie verlangt hat.
- Die Arbeitsvereinbarung (Schritt 1), die schon verbietet, Nicht-Erledigtes anzukündigen, und
  deren Regel (9) sagt, **wie** ein Schreibvorgang geprüft wird: indem man die Datei von der
  Platte zurückliest und die Lesung berichtet.

## 2. Prompts

**Routine (gehört in die Arbeitsvereinbarung; gilt bei jedem Bericht):**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- `docs/WORKING_AGREEMENT.md` (Schritt 1), wo die Routine hinkommt.
- Die Liste dessen, was du in der Sitzung verlangt hast, von dir geschrieben (die Punkte der
  Anfrage), um den Bericht damit zu vergleichen: der Prompt verlangt von ihm, jeden Punkt einzeln
  abzudecken, und du musst wissen, wie viele es waren.
- Akzeptabler Mindestzustand: nichts weiter. Diese Routine wird einmal eingefügt und gilt für
  immer.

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

> [de]
> Wenn du berichtest, trenne drei Blöcke: VERIFIZIERT (was du getestet hast, mit dem Befehl und
> seiner Ausgabe), GEGLAUBT (was du für funktionierend hältst, aber nicht getestet hast, und
> warum nicht), und BLINDE FLECKEN (was du von dort, wo du bist, nicht sehen kannst: eine andere
> Umgebung, echte Daten, der Browser des Nutzers). Decke jeden Punkt ab, den ich verlangt habe,
> einen nach dem anderen, auch wenn die Antwort „ich habe es nicht getan“ lautet. Keine
> Behauptung ohne ihren Beweis daneben. Sag nicht „erledigt“: sag, was erledigt ist und woher du
> es weißt. Wenn etwas schiefgegangen ist, sag es zuerst.
>
> Wenn du berichtest, berichte auch die Gruppen von Anhang H: was gemessen
> wurde, was nur warnt und warum, und welche Regel abgeschaltet ist, mit
> ihrem Grund, wer sie autorisiert hat und ihrem Überprüfungsdatum. Berichte
> die zwei Kennzahlen des Bords mit dem Fingerabdruck, mit dem sie berechnet
> wurden (Katalogversion, aktive und abgeschaltete Regeln, Frontend-Adapter,
> Werkzeugversionen) und mit dem Eintrag jeder Bewegung. Keine Kennzahl
> schließt einen Block: das Grün entscheidet sich Regel für Regel, und eine
> abgeschaltete Regel ohne schriftliche Ausnahme macht den ganzen Bericht
> rot.
>
> Wenn das, was du berichtest, ein Befund darüber ist, wie wir arbeiten, und nicht darüber, was
> wir gebaut haben, schließe ihn mit dem festen Schlüssel `findings_by_destination` ab: jeder
> Befund zugeordnet zu `product`, wenn der Defekt im System liegt, `method`, wenn er in der
> befolgten Methode liegt, `tool`, wenn er im Werkzeug liegt, das sie ausführt, und geschrieben
> in das Register dieses Ziels. Ein Defekt der Methode oder des Werkzeugs, der im Register des
> Produkts eingetragen wird, ist ein Defekt, den niemals jemand behebt.
>
> Und wenn dieser Abschluss manuelle Testfälle berührt, erkläre seine Reichweite mit drei festen
> Schlüsseln: `cases_touched`, wie viele Fälle dieser Abschluss berührt; `cases_with_an_execution_row`,
> wie viele davon ein Mensch mit Datum und Namen unterschrieben hat; und `executed_by`, wer sie
> unterschrieben hat. Ist die Antwort keiner, sag es in aller Deutlichkeit: ein geschriebener Fall,
> den niemand laufen ließ, ist keine halbe Überprüfung, er ist null mit dem Aussehen einer (Anhang
> H, CQ-21.2). Die Zahlen kommen aus den unterschriebenen Ausführungstabellen und aus nichts
> anderem, niemals aus deiner eigenen Lesung des Systems.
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

Was ich hier verlange, Klausel für Klausel: die drei Blöcke, die die Struktur sind, die einen
Bericht ehrlich macht (das Verifizierte mit seinem Beweis, das Geglaubte mit dem Grund, warum es
nicht getestet wurde, das, was er nicht sehen kann); die Abdeckung Punkt für Punkt, damit nichts
„vergessen“ wird; den Beweis neben jeder Behauptung; das Verbot des bloßen „erledigt“; und die
schlechten Nachrichten zuerst, denn das Modell neigt dazu, sie für den Schluss oder für nie
aufzuheben.

Und seit D-080 das Ziel: ein Bericht, der einen Defekt der Methode ins Register des Produkts
schickt, kann ehrlich sein und nützt nichts, weil wer ihn hätte beheben können, davon nie erfahren
hat. Es sind drei verschiedene Register, und die Routine nennt sie.

**Bei einem „ist immer noch kaputt“ von dir:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Deine Prüfung, gemacht an dem Ort, an dem du hinschaust (die Testumgebung, dein Browser), mit
  dem Notierten, was du gesehen hast: unter welcher URL, welche Version das System anzeigt, falls
  es sie anzeigt, was du gemacht hast, was du erwartet hast, was passiert ist.
- Die Versionsnummer oder der Commit, von dem der Agent gesagt hat, dass er die Behebung enthält,
  aus seinem vorigen Bericht kopiert.
- Akzeptabler Mindestzustand: du kannst ihm sagen „ich schaue unter [URL], ich sehe die Version
  [N], ich mache [das], es passiert [das]“. Ohne das ist das „ist immer noch kaputt“ ein Eindruck,
  und der Agent wird einen Eindruck diagnostizieren.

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

> [de]
> Bevor du erneut diagnostizierst, vergleiche die Version, die dort läuft, wo ich das Problem
> sehe, mit der Version, die deine Behebung enthält. Nenn mir beide. Wenn sie sich unterscheiden,
> ist das Problem die Veröffentlichung, nicht der Code.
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

Was ich hier verlange: dass er bei einem „ist immer noch kaputt“ nicht von null neu diagnostiziert,
sondern zuerst Versionen vergleicht. Die Hälfte der „ist immer noch kaputt“ sind Behebungen, die
im Repository sind, aber nicht an dem Ort, wo du hinschaust [Ref. 45](../REFERENCIAS.md#ref-45).

## 3. Erwartetes Ergebnis

Jeder Bericht des Agenten mit:

- Den drei Blöcken (verifiziert / geglaubt / blinde Flecken), auch wenn einer leer ist.
- Einer Zeile pro verlangtem Punkt, mit seinem Status.
- Für jedes „verifiziert“: der Befehl und die Ausgabe, oder der Test und sein Ergebnis, oder die
  Zahl und ihr Messgerät.
- Dem, was schiefgegangen ist, am Anfang und nicht am Ende.
- Und wenn der Bericht Befunde darüber erzeugt, wie wir arbeiten, und nicht darüber, was wir gebaut
  haben, `findings_by_destination`: jeder Befund mit seinem Ziel —Produkt, Methode oder Werkzeug—
  und geschrieben in das Register dieses Ziels.
- Und wenn der Abschluss manuelle Fälle berührt: `cases_touched`, `cases_with_an_execution_row` und
  `executed_by`, in aller Deutlichkeit, wenn die Antwort keiner ist.
## 4. Vollständigkeitsprüfung

- Sind die drei Blöcke da? Wenn „geglaubt“ und „blinde Flecken“ immer leer sind, ist der Agent
  nicht ehrlich: es gibt immer etwas, das er nicht gesehen hat.
- Wähl nach Zufall eine Behauptung aus dem Block „verifiziert“: hat sie ihren Beweis daneben?
  Kannst du ihn reproduzieren?
- Deckt er jeden Punkt dessen ab, was du verlangt hast, oder gibt es einen, der „vergessen“
  wurde?
- Stehen die schlechten Nachrichten am Anfang?
- Hat er irgendwann einfach nur „erledigt“ gesagt? Das ist ein Verstoß gegen die Vereinbarung.
- Haben die Befunde, die nicht vom System sind, ihr Ziel zugeordnet bekommen und wurden sie im
  Register eröffnet, in das sie gehören? Die Methode und das Werkzeug werden nicht aus dem Register
  des Produkts heraus repariert.
- Sagt der Bericht, wie viele manuelle Fälle dieser Abschluss berührt und wie viele ein Mensch
  unterschrieben hat? Steht die Zahl nur in der Datei der Fälle, liest sie niemand: eine Zahl, die
  man suchen gehen muss, hält niemanden auf.
## 5. Warnsignale

- Zehn Berichte in Folge ohne einen einzigen blinden Fleck. Niemand sieht alles; der Block ist aus
  Gewohnheit leer, nicht aus Wahrheit.
- Der Block „verifiziert“ enthält Sätze wie „sollte funktionieren“. Das ist verkleidetes
  „geglaubt“.
- Der Bericht ist länger als die Änderung. Ein verhältnismäßiger Bericht sagt, was zu sagen ist;
  ein aufgeblähter verdeckt etwas mit Volumen.
- Der Bericht sagt, der Block sei überprüft, und die manuellen Fälle dieses Blocks haben eine leere
  Ausführungstabelle. Geschrieben ist nicht gelaufen.
