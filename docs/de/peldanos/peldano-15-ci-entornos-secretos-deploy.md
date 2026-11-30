# Schritt 15 — Continuous Integration, Umgebungen, Geheimnisse und Deployment als Teil des Produkts (Schrittvertrag)

**Abschnitt:** Produktionsfreigabe.
**Wann:** die Integrationskette und das Deployment in die Testumgebung werden in Schritt 4
aufgebaut. Der Abschluss Richtung Produktion —echte Umgebung, Geheimnisse auf dem Server,
Beförderung, getestetes Rollback, Sperre gegen Geheimnisse— geschieht im Abschnitt der
Produktionsfreigabe, nach dem Audit und den Sperren. Die Routine jedes Deployments gilt im ganzen
Betrieb.
**Form:** ein einziger Durchgang zum Aufbauen; Routine für jedes Deployment.
**Größe:** verpflichtend in jedem Projekt mit Nutzern. In einem kleinen kann „Continuous
Integration“ eine einzige GitHub-Action sein und „Umgebungen“ können zwei Ordner auf demselben
Server sein; was nicht verhandelbar ist: dass die Tests von allein laufen, dass die Konfiguration
nicht im Repository ist, und dass es ein Rollback gibt.

## Wozu er dient

Sorg dafür, dass der Weg in die Produktion ein reproduzierbares Paket ist: die Tests laufen EINMAL,
die Konfiguration lebt außerhalb des Repositorys, und die Geheimnisse kursieren nicht herum. Es
verhindert die dreimal pro Commit gelaufenen Tests und das verbrannte Kontingent
[Ref. 39](../REFERENCIAS.md#ref-39), das Schlag für Schlag mit offenen Posten gehärtete
Deployment, weil es spät entdeckt wurde [Ref. 32](../REFERENCIAS.md#ref-32), und die in den Chat
eingefügten Geheimnisse [Ref. 42](../REFERENCIAS.md#ref-42).

Zu den Geheimnissen gibt es eine Regel, die du als Reflex übernehmen sollst, ohne Ausnahmen: **ein
Geheimnis, das in einem Chat, in einem Log oder in einem Commit zu sehen war, ist kein Geheimnis
mehr**. Es ist egal, ob „es niemand gesehen hat“ oder ob „es danach gelöscht wurde“. Es wird
rotiert. Die Rotation kostet zehn Minuten; herauszufinden, ob jemand es benutzt hat, ist unmöglich.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- **Erhebung der Umgebungen und Zugänge**, generisch: welche Umgebungen es gibt (Test,
  Produktion), wo sie laufen, wer Zugang hat, wie etwas von einer in die andere befördert wird,
  welche Geheimnisse existieren und wo sie heute leben, wie viel Kontingent an Continuous
  Integration es gibt. Der Agent bewertet, ob es reicht, und fragt.
- Das Skelett mit seiner Continuous Integration und seinem Deployment in die Testumgebung
  (Schritt 4).

## 2. Prompts

**Zu Beginn:**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- `docs/ENVIRONMENTS_SURVEY.md` (Schritt 4), ergänzt um das, was für die Produktion fehlt: die
  Domäne und wer sie verwaltet; wo die Geheimnisse auf dem Server leben werden (Umgebungsdatei,
  Tresor) und welche es sind (der Name, nie der Wert); wie heute etwas von der Testumgebung in die
  Produktion befördert wird, falls es etwas gibt; wer die Produktion anfassen darf; wie viel
  Kontingent an kontinuierlicher Integration du hast (das Limit des Plans deines Anbieters) und
  wie viel du verbraucht hast; wie heute ein Rollback gemacht würde. Der Prompt nennt sie „the
  environments and access survey“: sag ihm, wo sie liegt.
- Der Zugang zur Produktion für den Agenten, von dir entschieden: welcher, mit welchen
  Zugangsdaten, und die Zugangsdaten außerhalb des Repositorys und des Chats.
- Das Skelett mit seiner kontinuierlichen Integration und seinem Deployment in die Testumgebung,
  funktionierend (Schritt 4), und `docs/STATUS.md` mit den Befehlen.
- Akzeptabler Mindestzustand: du weißt, wo die Geheimnisse leben werden und wie viel Kontingent
  dir bleibt. Wenn du das Kontingent nicht kennst, finde es vorher heraus: dieser Schritt
  existiert zum Teil deswegen.

> We are going to close the path to production. Read the environments and access survey.
> Evaluate whether you have what is needed to deploy to production safely (access, domain,
> where the secrets live, how to roll back); if anything is missing, ask me. Then set up: (1)
> continuous integration runs the full test suite exactly once per commit; (2) the deployment
> waits for that run's result and only packages and uploads, without running tests again; (3)
> each environment's configuration lives on the server (environment file or vault), never in the
> repository; (4) a written procedure to promote from the test environment to production, which
> can be run twice without breaking anything; (5) the rollback, tested — and if any change
> migrates schema or data, a written plan for undoing or compensating it, since reverting the code
> alone does not undo a migration that already ran; (6) an automatic check that prevents
> committing a secret. Document all of it in `docs/DEPLOYMENT.md` so that a person can do it by
> hand without you.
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
> Wir werden den Weg in die Produktion abschließen. Lies die Erhebung der Umgebungen und Zugänge.
> Bewerte, ob du hast, was nötig ist, um sicher in die Produktion zu deployen (Zugang, Domain, wo
> die Geheimnisse leben, wie man zurückrollt); wenn etwas fehlt, frag mich. Richte dann ein: (1)
> die Continuous Integration führt die vollständige Testbatterie genau einmal pro Commit aus; (2)
> das Deployment wartet auf das Ergebnis dieses Laufs und verpackt und lädt nur hoch, ohne die
> Tests erneut auszuführen; (3) die Konfiguration jeder Umgebung lebt auf dem Server
> (Umgebungsdatei oder Tresor), nie im Repository; (4) ein schriftliches Verfahren, um von der
> Testumgebung in die Produktion zu befördern, das zweimal laufen kann, ohne etwas zu brechen; (5)
> das Rollback, getestet — und wenn eine Änderung Schema oder Daten migriert, ein schriftlicher
> Plan, um es rückgängig zu machen oder auszugleichen, da das Zurücksetzen des Codes allein eine
> bereits gelaufene Migration nicht rückgängig macht; (6) eine automatische Prüfung, die
> verhindert, dass ein Geheimnis committet wird. Dokumentiere alles in `docs/DEPLOYMENT.md`, so
> dass eine Person es von Hand ohne dich tun kann.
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

Was ich hier verlange, Klausel für Klausel: die Zugänge, bevor begonnen wird; die Tests **ein
einziges Mal** pro Commit (sie dreimal laufen zu lassen ist das, was das Kontingent verbrannt
hat); das Deployment, das nur verpackt; die Konfiguration außerhalb des Repositorys; die Beförderung
als wiederholbares Verfahren; das **getestete** Rollback **mit seinem Datenplan** (ein Rollback,
das nie getestet wurde, existiert nicht, und eine Schema- oder Datenmigration wird nicht rückgängig
gemacht, indem man den Commit zurücksetzt); die Sperre gegen Geheimnisse in den Commits; und die
Dokumentation für eine
Person, die Schritt 20 angewandt auf die Infrastruktur ist.

**Routine jedes Deployments:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- `docs/WORKING_AGREEMENT.md`, wo die Routine hinkommt.
- `docs/DEPLOYMENT.md` (der anfängliche Prompt dieses Schritts), geschrieben und von dir gelesen:
  könntest du ihm allein folgen?
- Vor jedem echten Deployment außerdem: die vollständige Ende-zu-Ende-Batterie grün mit der
  exakten Version (Schritt 8, Abschluss des Blocks), und das Audit gemacht, wenn es das erste
  Deployment ist (Schritt 13).
- Akzeptabler Mindestzustand: das Rollback wurde mindestens einmal getestet, bevor es Nutzer gibt.

> Before touching production: the test environment is green with the same version; the
> rollback is ready; and tell me what changes in the configuration. After deploying: show me
> the version running in production and an end-to-end check on production, read-only.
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
> Bevor du die Produktion anfasst: die Testumgebung ist grün mit derselben Version; das Rollback
> ist bereit; und sag mir, was sich in der Konfiguration ändert. Nach dem Deployen: zeig mir die
> Version, die in der Produktion läuft, und eine Ende-zu-Ende-Prüfung auf der Produktion, nur
> lesend.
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

Was ich hier verlange: die drei Vorbedingungen (Testumgebung grün mit derselben Version, Rollback
bereit, Konfigurationsänderungen angekündigt) und die zwei nachträglichen Beweise (die laufende
Version und eine Ende-zu-Ende-Prüfung, ohne etwas zu schreiben).

**Wenn ein Geheimnis im Chat oder in einem Commit aufgetaucht ist:**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- Das identifizierte Geheimnis: welches es ist (sein Name, nie sein Wert), wo es aufgetaucht ist
  (der Chat, ein Commit, ein Log) und wann. Wenn es in einem Commit aufgetaucht ist, der Commit.
- Dein Zugang zu dem Ort, an dem es erzeugt wird (das Panel des Anbieters), für den Fall, dass der
  Agent es nicht allein rotieren kann. Die Rotation machst du oder macht er mit deinen
  Zugangsdaten, aber sie wird nicht aufgeschoben.
- Akzeptabler Mindestzustand: du kannst das Geheimnis benennen und sagen, wo es gesehen wurde. Und
  die Regel ohne Ausnahmen: dieser Prompt wird nicht „später“ geschickt.

> That secret is compromised: rotate it now, tell me everywhere else it was used, and add the
> check that would have caught it.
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
> Dieses Geheimnis ist kompromittiert: rotiere es jetzt, sag mir, wo überall es sonst verwendet
> wurde, und füge die Prüfung hinzu, die es abgefangen hätte.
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

Was ich hier verlange: sofortige Rotation, Inventar, wo es sonst noch war, und die Prüfung, die es
erkannt hätte, damit es nächstes Mal nicht in den Chat gelangt.

## 3. Erwartetes Ergebnis

- Die Continuous Integration, die ein einziges Mal pro Commit läuft, mit dem Link zu einem Lauf.
- Das Deployment, das auf die Integration wartet und nur verpackt; gemessen: wie lange es vorher
  und nachher dauert.
- Die Konfiguration außerhalb des Repositorys; im Repo nur ein Beispiel ohne Werte.
- `docs/DEPLOYMENT.md`: wie man deployt, befördert und zurückrollt, Schritt für Schritt, für eine
  Person.
- Das Rollback mindestens einmal getestet, mit seinem Beleg.
- Die Anti-Geheimnis-Prüfung aktiv (ein Versuch, eines hochzuladen, abgelehnt).
- Eine Aufzeichnung des pro Monat verbrauchten Kontingents an Continuous Integration.

## 4. Vollständigkeitsprüfung

- Wie oft läuft die Batterie pro Commit? Es muss einmal sein. Verlang den Link.
- Gibt es einen echten Konfigurationswert (einen Schlüssel, ein Passwort, eine interne URL) im
  Repository? Bitte den Agenten zu suchen und dir die leere Suche zu zeigen.
- Könntest du `docs/DEPLOYMENT.md` allein befolgen, ohne den Agenten? Lies es mit dieser Frage.
- Wurde das Rollback getestet? Wann? Welchen Beleg gibt es?
- Falls es eine Schema- oder Datenmigration gab: gibt es einen schriftlichen Plan, sie rückgängig
  zu machen oder auszugleichen, zusätzlich zum Code-Rollback?
- Wurde während des Projekts ein Geheimnis in den Chat eingefügt? Wenn ja, wurde es rotiert?
- Weißt du, wie viel Kontingent an Continuous Integration diesen Monat noch übrig ist?

## 5. Warnsignale

- Das Deployment in die Produktion wird „von Hand, schnell, weil es eine kleine Änderung ist“
  gemacht. Die kleinen Änderungen sind die, die die Produktion brechen, weil niemand sie testet.
- Die Beispieldatei der Konfiguration hat Werte, die echt aussehen. Wahrscheinlich sind sie es.
- Niemand kann sagen, wann das Rollback zuletzt getestet wurde.
- Eine Migration hat Daten oder Schema geändert, und „das Rollback“, von dem die Rede ist, ist nur
  das des Codes. Für diese Migration gibt es kein Rollback: es gibt, bestenfalls, einen Plan, sie
  auszugleichen.
