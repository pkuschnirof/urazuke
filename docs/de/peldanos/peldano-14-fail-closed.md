# Schritt 14 — Fail-closed, Sperren und null stiller Schaden (Schrittvertrag)

**Abschnitt:** Produktionsfreigabe.
**Wann:** im Abschnitt der Produktionsfreigabe, BEVOR irgendeine Funktionalität gebaut wird, die
abbucht, sendet, genehmigt oder löscht; wird mit jeder neuen Aktion mit Konsequenzen überprüft.
Neue Automatisierungen starten im Trockenlauf und werden freigeschaltet, nachdem man ihr Protokoll
ein paar Tage angesehen hat.
**Form:** Gespräch: der Agent listet die Aktionen mit Konsequenz auf, du bestätigst, welche eine
Sperre bekommen und welcher Art.
**Größe:** verpflichtend, sobald das System etwas Unumkehrbares tut (abbuchen, senden, löschen,
genehmigen). Ein reines Lesesystem kann ihn überspringen; in dem Moment, in dem es seinen ersten
Knopf bekommt, der auf die Welt wirkt, wird dieser Schritt zum wichtigsten.

## Wozu er dient

Sorg dafür, dass das System bei Zweifel oder Fehler NICHT handelt, und dass es das sagt. Das
klingt offensichtlich und ist das Gegenteil von dem, was Software standardmäßig tut, nämlich im
Zweifel weiterzumachen. Es verhindert die doppelte Abbuchung, die automatische Genehmigung ohne
einen Menschen, das `git add -A`, das ein Zugangsgeheimnis hochlädt, und das Löschen von
Kundendaten. Die Sperren, die ich bei der Krankenkasse eingebaut habe, sind das Vorbild: der
Panikknopf mit doppelter Sicherung, der automatische Genehmiger im Trockenlauf, der Wächter mit
Schutzvorrichtungen [Ref. 28](../REFERENCIAS.md#ref-28); und der Reflex, dass ein Fehler eine Zeile
ohne ihren Knopf lässt, statt die ganze Liste zu brechen [Ref. 25](../REFERENCIAS.md#ref-25).

Das Prinzip hat einen Namen, „fail-closed“, und stammt aus der physischen Sicherheit: eine
Sicherheitstür, die geschlossen bleibt, wenn der Strom ausfällt. Das Gegenteil, „fail-open“, ist
die Tür, die aufgeht. In Software sind die meisten Dinge standardmäßig fail-open: wenn die
Validierung fehlschlägt, läuft der Code weiter; wenn der Dienst nicht antwortet, wird angenommen,
alles sei in Ordnung. Die Methode kehrt den Standard um: **im Zweifel nein**. Und das gilt sowohl
für das System als auch für den Agenten, der es betreibt.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- **Erhebung der Aktionen mit Konsequenz**, so generisch benannt: was das System tut, das
  abbucht, sendet, genehmigt, löscht oder jemanden außerhalb benachrichtigt; was passiert, wenn
  es zweimal getan wird; was passiert, wenn es falsch getan wird; wie es rückgängig gemacht wird.
  Das weiß das Geschäft; der Agent bewertet, ob die Liste vollständig ist, und fragt. Der
  semantische Baum hilft: jeder Prozess mit Konsequenz steht dort.
- Welche Aktionen der Agent selbst am System ausführen kann (wenn er eingebettet ist).

## 2. Prompts

**Zu Beginn:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md`: die Erhebung der Aktionen mit Konsequenz, geschrieben
  mit dem Eigentümer der Domäne. Was das System tut oder tun wird, das kassiert, verschickt,
  genehmigt, löscht oder jemandem draußen Bescheid gibt; und für jede Aktion: was passiert, wenn
  sie zweimal gemacht wird, was passiert, wenn sie falsch gemacht wird, wie man sie rückgängig
  macht, und wer sie machen können sollte. Die Prozesse des semantischen Baums geben dir die
  Ausgangsliste: geh sie einen nach dem anderen durch. Der Prompt nennt sie „the survey of
  consequential actions“, ohne Pfad: speichere sie unter diesem Namen oder sag ihm im Chat, wo sie
  liegt.
- Wenn der Agent eingebettet oder resident sein wird: welche Aktionen er selbst am System
  ausführen darf, in einem eigenen Abschnitt derselben Erhebung.
- `docs/SEMANTIC_TREE.md`, aktuell.
- Akzeptabler Mindestzustand: jeder Prozess des Baums, der auf die Welt wirkt, steht auf der Liste
  mit seinem „was passiert, wenn er zweimal gemacht wird“.

> We are going to decide which actions of the system need a lock. Read the survey of
> consequential actions, and go through the code looking for everything that charges, sends,
> approves, deletes or notifies outwards. Compare the two lists: if the code has actions the
> survey does not mention, or the other way round, ask me before going on. For every action
> propose: whether it is reversible, which lock it gets (explicit confirmation, double safety,
> dry-run mode, daily limit, a human in the loop), and what the way back is if it goes wrong.
> General rule: on any doubt or failure along the way, the action is NOT executed and the reason
> is logged. Present me the table; I confirm lock by lock.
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
> Wir werden entscheiden, welche Aktionen des Systems eine Sperre brauchen. Lies die Erhebung
> der Aktionen mit Konsequenz und geh den Code durch auf der Suche nach allem, was abbucht,
> sendet, genehmigt, löscht oder nach außen benachrichtigt. Vergleiche die beiden Listen: wenn
> der Code Aktionen hat, die die Erhebung nicht erwähnt, oder umgekehrt, frag mich, bevor du
> weitermachst. Schlag für jede Aktion vor: ob sie umkehrbar ist, welche Sperre sie bekommt
> (explizite Bestätigung, doppelte Sicherung, Trockenlauf, Tageslimit, ein Mensch im Kreislauf),
> und was der Rückweg ist, wenn es schiefgeht. Allgemeine Regel: bei jedem Zweifel oder Fehler
> auf dem Weg wird die Aktion NICHT ausgeführt und der Grund wird protokolliert. Lege mir die
> Tabelle vor; ich bestätige Sperre für Sperre.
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

Was ich hier verlange: den Abgleich zwischen dem, was das Geschäft gesagt hat, und dem, was der
Code tut (dort tauchen die Aktionen auf, an die sich niemand erinnerte); die Vollständigkeitsklausel
in ihrer Form für diesen Schritt: die Unterschiede zwischen den beiden Listen werden erfragt, nicht
aufgelöst; für jede Aktion Umkehrbarkeit, Sperre und Rückweg; und die allgemeine Regel des
Fail-closed im Prompt ausgeschrieben, damit sie in der Tabelle und im Code bleibt.

**Zum Abschluss:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Die Tabelle, die der Agent vorgelegt hat, Sperre für Sperre mit dem Eigentümer gelesen; für jede
  Zeile deine Bestätigung oder deine Änderung, geschrieben für die Lücken [list], [X] und [Y] des
  Prompts.
- Akzeptabler Mindestzustand: es gibt keine Zeile ohne Urteil. Eine nicht bestätigte Sperre ist
  eine Sperre, die nicht umgesetzt wird.

> I confirm locks [list]; change [X] to [Y]. Implement them with one test per lock that proves
> that, under the doubt condition, the action does NOT happen (proved red against the version
> without the lock). Record the final table in `docs/LOCKS.md`. And for any new automation:
> dry-run mode first, logging what it would have done, until I enable it.
>
> Then write `docs/THIRD_PARTY_EXECUTION.md`: the inventory of the third-party code this
> system EXECUTES -- not the code it imports: install scripts that run when a dependency is
> installed, binaries put on the path, permanent background processes, and hooks that run a
> command on an event. For each entry: what it runs, when it runs, the privilege it `runs_as`,
> and MY decision -- accepted, narrowed or rejected, with who and when. Carry `entries_total`
> and `entries_with_a_decision` at the head: an inventory whose entries nobody resolved
> verifies nothing. If an entry runs with more privilege than it needs, say so and ask me.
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
> Ich bestätige die Sperren [Liste]; ändere [X] in [Y]. Setze sie um, mit einem Test pro Sperre,
> der beweist, dass unter der Zweifelsbedingung die Aktion NICHT stattfindet (rot bewiesen gegen
> die Version ohne die Sperre). Halte die endgültige Tabelle in `docs/LOCKS.md` fest. Und für jede
> neue Automatisierung: erst Trockenlauf, mit Protokoll dessen, was sie getan hätte, bis ich sie
> freischalte.
>
> Schreibe danach `docs/THIRD_PARTY_EXECUTION.md`: das Inventar des Fremdcodes, den dieses System
> AUSFÜHRT —nicht den, den es importiert: Installationsskripte, die beim Installieren einer
> Abhängigkeit laufen, Binärdateien, die in den PATH gelegt werden, dauerhafte Hintergrundprozesse
> und Haken, die bei einem Ereignis einen Befehl ausführen—. Pro Eintrag: was läuft, wann es läuft,
> mit welchem Privileg (`runs_as`) und MEINE Entscheidung: angenommen, eingeschränkt oder abgelehnt,
> mit wem und wann. Führe `entries_total` und `entries_with_a_decision` oben: ein Inventar, dessen
> Einträge niemand aufgelöst hat, überprüft nichts. Wenn ein Eintrag mit mehr Privileg läuft, als er
> braucht, sag es und frag mich.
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

Was ich hier verlange: den Test pro Sperre, **rot bewiesen** (ohne die Sperre fand die Aktion
statt; mit der Sperre nicht), was Schritt 8 angewandt auf die Sicherheit ist; die endgültige
Tabelle; und die Regel des Trockenlaufs für jede neue Automatisierung, die es erlaubt zu sehen,
was sie getan hätte, bevor man sie handeln lässt.

## 3. Erwartetes Ergebnis

- `docs/LOCKS.md`: eine Zeile pro Aktion mit Konsequenz: was sie tut, ob sie umkehrbar ist, die
  Sperre, der Rückweg, wer sie freigegeben hat und wann.
- Ein Test pro Sperre, rot bewiesen, der prüft, dass die Aktion im Zweifel nicht stattfindet.
- Die neuen Automatisierungen, die im Trockenlauf starten, mit dem Protokoll „hätte getan“.
- Wenn der Agent eingebettet ist: seine Berechtigungen schriftlich (was er lesen darf, was er
  ändern darf, was eine Freigabe erfordert).
- `docs/THIRD_PARTY_EXECUTION.md`: das Inventar des Fremdcodes, den das System **ausführt**, mit
  `entries_total`, `entries_with_a_decision`, dem Privileg jedes Eintrags und deiner Entscheidung
  pro Eintrag. Dass das Inventar existiert, reicht nicht: was den Schritt schließt, ist, dass jeder
  Eintrag seine Entscheidung hat (CQ-22.4).
- Die Prüfung dieses Inventars **gegen das Ausgelieferte**: die Seiten, die der Leser bekommt, über
  das Netz angefordert, die Bytes gegen die des Repositories abgeglichen, nachdem die Injektionen
  abgezogen wurden, die das Inventar erklärt, und das Datum des letzten Laufs. Eine Prüfung, die nur
  das Repository liest, kann nicht feststellen, was der Leser ausführt (CQ-25).

## 4. Vollständigkeitsprüfung

- Steht jede Aktion, die abbucht, sendet, genehmigt oder löscht, in der Tabelle? Denk dir eine
  aus, die nicht drin ist, und frag.
- Hat jede Sperre ihren roten Test? („Ohne die Sperre fand die Aktion statt; mit der Sperre
  nicht.“)
- Hat jede unumkehrbare Aktion einen aufgeschriebenen Rückweg? Wenn nicht, braucht sie eine
  doppelte Sicherung.
- Sind die neuen Automatisierungen im Trockenlauf gestartet? Hast du das Protokoll „hätte getan“
  gesehen, bevor du sie freigeschaltet hast?
- Was passiert, wenn der eingebettete Agent etwas außerhalb seiner Berechtigungen versucht? Bitte
  ihn, es zu versuchen und dir die Ablehnung im Log zu zeigen.
- Mit welchem Privileg lief jede Überprüfung? Der Befehl, der sich als nur lesend ausgibt, ohne
  Schreibrecht; und die Sonde, die die verhinderte Aktion ausführt, dort laufend, wo ihre Anweisung
  nicht landen kann, mit dem Zustand vorher und nachher gezählt (CQ-20).
- Was du über das Inventar behauptest -- hast du es dem Server oder dem Repository gestellt? Fordere
  die Seiten über das Netz an, zieh die Injektionen ab, die das Inventar erklärt, und verlange, dass
  das Übrige Byte für Byte das des Repositories ist. Und läuft der Abgleich nach Kalender und nicht
  nur bei einem Commit? Was die ausliefernde Seite hinzufügt oder wegnimmt, ändert sich ohne Commit,
  also ist ein fehlender oder alter Lauf rot (CQ-25).

## 5. Warnsignale

- Eine Automatisierung ist von „existiert nicht“ zu „läuft allein“ übergegangen, ohne eine
  Trockenlaufphase.
- Das Log hat keinen einzigen Eintrag „Aktion wegen Zweifel nicht ausgeführt“. Entweder zweifelt
  das System nie (unmöglich) oder es macht im Zweifel weiter.
- Eine Sperre lässt sich mit einem Parameter „für Tests“ umgehen. Dieser Parameter wird in der
  Produktion gesetzt bleiben.
