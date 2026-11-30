# Schritt 18 — Scannen und Beheben von Schwachstellen, in der Kette und mit Zeitplan (Schrittvertrag)

**Abschnitt:** Produktionsfreigabe.
**Wann:** in der Phase der Produktionsfreigabe, nach der 15 (der Scan läuft in der Continuous
Integration) und vor dem ersten Deployment: kein offenes P0 wird befördert. Danach bei jedem
Push, und mit einem eigenen Zeitplan (wöchentlich), auch wenn es keine Pushes gibt, denn neue
Schwachstellen tauchen auf, ohne dass du irgendetwas änderst. In einem Altsystem ist der erste
Durchlauf Teil von N3 (die Sicherheitsdimension des Audits), und die Befunde kommen mit ihrer
Geschwindigkeitsmarke in das Backlog.
**Form:** ein einziger Durchgang zum Aufbauen und Laufenlassen; danach automatisch, mit einem
Bericht, den du liest.
**Größe:** verpflichtend in jedem Projekt, das Nutzer haben wird: der Scan der Abhängigkeiten und
der Geheimnisse ist nicht verhandelbar; die statische Analyse und die Konfigurations-Basislinie
sind proportional.

## Wozu er dient

Das Audit aus Schritt 13 sieht sich das System hin und wieder mit frischen Augen an; dieser
Schritt sieht sich eine einzige Sache an, die Sicherheit, die ganze Zeit und maschinell. Sie
ergänzen sich: das Audit findet das, was Urteilsvermögen verlangt (eine Administratortür, die
niemand haben dürfte [Ref. 40](../REFERENCIAS.md#ref-40)); der Scan findet das, was Beharrlichkeit
verlangt (die Abhängigkeit, die gestern keine bekannte Schwachstelle hatte und heute schon
[Ref. 41](../REFERENCIAS.md#ref-41)). Das erste formale Sicherheitsaudit hat mich davon überzeugt,
dass Sicherheit eine periodische Routine ist und keine Liste, die man einmal abhakt
[Ref. 23](../REFERENCIAS.md#ref-23); dieser Schritt ist diese Routine, zur Maschine gemacht.

Und eine Regel, die ich geschrieben haben will: **eine Aktualisierung einer Abhängigkeit ist eine
Änderung**, und sie geht durch die Schleife wie jede andere. „Ich habe die Version hochgezogen,
um die Schwachstelle zu schließen“, ohne Regression und ohne Ende-zu-Ende-Prüfung, ist die
häufigste Art, die Produktion an einem Freitag kaputtzumachen.

**Wenn du Anfänger bist.** Eine *Schwachstelle* ist ein Defekt, den jemand nutzen kann, um
einzudringen, Daten zu stehlen oder das System etwas tun zu lassen, was es nicht tun sollte. Es
gibt vier Arten davon, die dieser Schritt maschinell sucht. In den *Abhängigkeiten*: den
Softwarebausteinen anderer, die dein System benutzt (es gibt öffentliche Datenbanken, die
auflisten, welche bekannte Defekte haben, mit einer CVE-Nummer gekennzeichnet). Im *Code*: die
*statische Analyse* liest den Code, ohne ihn auszuführen, und sucht nach gefährlichen Mustern,
etwa einer *Injektion* (dass ein Nutzer in ein Formular etwas schreibt, das die Datenbank als
Befehl auffasst). In der *Historie*: ein Geheimnis (ein Passwort, ein Schlüssel), das irgendwann
im Repository gespeichert wurde, ist immer noch da, auch wenn es später gelöscht wurde. Und in
der *Konfiguration*: offene Ports, die nicht nötig waren, Standardpasswörter, fehlende
*Sicherheits-Header* (Anweisungen, die der Server dem Browser schickt, um ihn zu schützen).

**Und die Lizenz, die keine Schwachstelle ist und in derselben Runde mitfährt.** Jedes Stück fremder
Software, das dein System benutzt, kommt mit einer Erlaubnis, die sagt, was du damit tun darfst.
Manche sind weit —benutze es, verkaufe es, komm nicht zu uns—; andere verlangen, dass du sagst, dass
du es benutzt hast; und die anspruchsvollste verlangt, dass du, wenn du dein Programm verteilst,
deinen gesamten Code veröffentlichst. Dieses Stück kommt ohne rotes Schild: es liegt meist drei
Ebenen tiefer im Abhängigkeitsbaum, ein anderes Stück hat es mitgebracht, und niemand hat es
gewählt. Die Methode **inventarisiert sie und warnt dich** —sie sagt dir, welche nicht permissiven
Lizenzen du drinnen hast und wozu sie dich an dem Tag verpflichten, an dem du verteilst— und diese
Folge anzunehmen oder das Stück zu ersetzen, **entscheidest du**. Die Liste der Lizenzen, die du
annimmst, erklärst du, denn was annehmbar ist, hängt davon ab, wie du das Produkt übergibst: ein
System, das auf deinem Server läuft, und eines, das der Kunde bei sich installiert, haben nicht
dieselbe Liste.

## 1. Benötigter Kontext

Was folgt, ist die generische Liste. Die konkreten Dateien, die du vor jedem Prompt fertig haben
musst, mit ihrem Inhalt und ihrem Mindestzustand, stehen in Abschnitt 2, in dem Block „Bevor du
den Prompt schickst“, der jedem einzelnen vorangeht.

- Die Continuous Integration (Schritt 4 und 15), in der der Scan läuft.
- Die Erhebung der Umgebungen: welcher Server, welcher Container, welche Ports, für die
  Konfigurations-Basislinie.
- Das vorherige Audit (11, oder N3), um nicht schon Bekanntes zu melden.
- Dein Kriterium dafür, was P0 ist: was das Eindringen erlaubt, was personenbezogene Daten
  offenlegt, was das Abbuchen oder Senden ohne Kontrolle erlaubt.
- Die Liste der Lizenzen, die du annimmst, und wie du das Produkt verteilst, denn das Lizenzinventar
  wird gegen diese Liste kontrastiert und die Methode erfindet sie nicht.

## 2. Prompts

**Zu Beginn (aufbauen, laufen lassen, vorschlagen):**

**Bevor du den Prompt schickst**, muss das hier existieren, und du (oder das Geschäft mit dir)
machst es, nicht der Agent:

- Die Continuous Integration, die bei jedem Push läuft (Schritt 4 und 15), mit ausreichendem
  Kontingent: der Scan fügt pro Durchlauf Minuten hinzu; finde heraus, wie viele dir bleiben.
- `docs/ENVIRONMENTS_SURVEY.md` mit dem Server, dem Container, falls es einen gibt, den
  freigegebenen Ports und der Angabe, wer die Domain verwaltet, damit der Agent weiß, welche
  Basislinie er anwenden soll.
- `docs/AUDIT_[Datum].md` (Schritt 13 oder N3), damit er nichts Bekanntes meldet.
- Dein P0-Kriterium in zwei Zeilen, für die Lücke im Prompt. Für die meisten Systeme: was das
  Eindringen ohne Zugangsdaten erlaubt, was personenbezogene Daten offenlegt, was das Abbuchen,
  Senden oder Löschen ohne Kontrolle erlaubt.
- Lesender Zugang des Agenten zum Server für die Konfigurations-Basislinie; wenn du ihn nicht
  gibst, bleibt dieser Teil ungescannt, und er muss das sagen.
- Die Liste der Lizenzen, die du annimmst, geschrieben, und seien es drei Zeilen. Wenn du sie noch
  nicht entschieden hast, sag es: der Bericht markiert sie als nicht erklärt, was heißt, dass
  niemand die Lizenzen angesehen hat, und er erfindet sie nicht.
- Akzeptabler Mindestzustand: die Continuous Integration läuft, du kennst das Kontingent, und du
  hast geschrieben, was P0 ist.

> We are going to scan this system for vulnerabilities and fix what matters before production.
> Set up, in continuous integration, on every push and also on a weekly schedule: (1) a scan of
> every dependency against the known vulnerability databases; (2) static analysis of the code for
> the common classes of defect (injection, insecure deserialization, path traversal, weak
> cryptography, hard-coded secrets, insecure defaults); (3) a secrets scan over the whole
> repository history; (4) a check of the server and container configuration against a baseline
> (exposed ports, default credentials, permissions, security headers, transport encryption). Run
> all of it now and write `docs/SECURITY_[date].md` with every finding: where, the risk, the
> evidence, the priority (P0 must be fixed now by my criteria: [criteria]; P1 before production;
> P2 when possible), and whether a fix exists (an upgrade, a patch, a configuration change). If a
> part cannot be scanned from where you are, say so and mark it as not scanned; do not pass it as
> clean. Then propose the fixes for every P0 and P1, one pending item each. Do not apply any
> upgrade yet: an upgrade is a change and goes through the full routine.
>
> And in the same pass, inventory the LICENCE of everything this project drags in: every
> dependency, the transitive ones included, with its name, its version and its licence,
> contrasted against the list of licences I accept: [accepted licences]. For every licence
> outside that list, say what it obliges the day I distribute the product -- what would have to
> be published, what would have to be credited, what could not be done -- and not its name
> alone; a licence you could not determine is reported as undetermined and never as permissive.
> If I have not declared the list, report it as not declared instead of assuming one. The
> licences do not block: you inventory and warn, I accept the consequence or replace the piece,
> and whichever I choose gets written down beside its entry with the date.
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
> Wir werden dieses System nach Schwachstellen durchsuchen und das reparieren, was zählt, bevor es
> in die Produktion geht. Bau in der Continuous Integration auf, bei jedem Push und auch mit einem
> wöchentlichen Zeitplan: (1) einen Scan jeder Abhängigkeit gegen die Datenbanken der bekannten
> Schwachstellen; (2) statische Analyse des Codes auf die gängigen Defektklassen (Injektion,
> unsichere Deserialisierung, Pfaddurchquerung, schwache Kryptografie, im Code geschriebene
> Geheimnisse, unsichere Standardwerte); (3) einen Scan nach Geheimnissen über die gesamte
> Historie des Repositorys; (4) eine Prüfung der Konfiguration des Servers und des Containers
> gegen eine Basislinie (freigegebene Ports, Standard-Zugangsdaten, Berechtigungen,
> Sicherheits-Header, Transportverschlüsselung). Lass das alles jetzt laufen und schreib
> `docs/SECURITY_[Datum].md` mit jedem Befund: wo, das Risiko, der Beleg, die Priorität (P0 muss
> jetzt repariert werden, nach meinem Kriterium: [Kriterium]; P1 vor der Produktion; P2, wenn es
> möglich ist), und ob es eine Reparatur gibt (eine Aktualisierung, ein Patch, eine
> Konfigurationsänderung). Wenn sich ein Teil von dort, wo du bist, nicht scannen lässt, sag es
> und markiere ihn als nicht gescannt; gib ihn nicht als sauber aus. Schlag dann die Reparaturen
> für jedes P0 und P1 vor, je ein offener Posten. Wende noch keine Aktualisierung an: eine
> Aktualisierung ist eine Änderung und geht durch die vollständige Routine. Antworte in meiner
> Sprache.
>
> Und inventarisiere in derselben Runde die LIZENZ von allem, was dieses Projekt mitschleppt:
> jede Abhängigkeit, auch die, die eine andere Abhängigkeit mitgebracht hat, mit ihrem Namen,
> ihrer Version und ihrer Lizenz, kontrastiert gegen die Liste der Lizenzen, die ich annehme:
> [angenommene Lizenzen]. Sag mir von jeder Lizenz, die aus dieser Liste herausfällt, wozu sie
> mich an dem Tag verpflichtet, an dem ich das Produkt verteile —was veröffentlicht werden
> müsste, was zugeschrieben werden müsste, was nicht getan werden könnte— und nicht nur ihren
> Namen; eine Lizenz, die du nicht bestimmen konntest, wird als unbestimmt gemeldet und niemals
> als permissiv. Wenn ich die Liste nicht erklärt habe, melde sie als nicht erklärt, statt eine
> anzunehmen. Die Lizenzen blockieren nicht: du inventarisierst und warnst, ich nehme die Folge
> an oder ersetze das Stück, und was ich wähle, bleibt neben seinem Eintrag mit dem Datum
> geschrieben.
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

Was ich hier verlange: die Schichten des Scans (Abhängigkeiten, Code, Geheimnisse in der
Historie, Konfiguration und die Lizenz jeder Abhängigkeit), in der Kette **und mit Zeitplan**, denn neue Schwachstellen warten
nicht auf deinen nächsten Push; den Bericht in der Form von Schritt 13, mit der Klausel „nicht
gescannt“ statt „sauber“; das von mir vorgegebene P0-Kriterium; und das Verbot, ohne Durchgang
durch die Schleife zu aktualisieren, das den kaputten Freitag verhindert.

**Zum Abschluss (reparieren und in ein Tor verwandeln):**

**Bevor du den Prompt schickst**, musst du das hier zur Hand haben:

- `docs/SECURITY_[Datum].md`, von dir gelesen, mit zwei überprüften Befunden (verlang den Beleg).
- Die Liste der freigegebenen Reparaturen für die Lücke im Prompt; für jede Aktualisierung einer
  Abhängigkeit das Bewusstsein, dass sie eine Änderung ist und die Regression und die
  Ende-zu-Ende-Batterie laufen lassen wird.
- Akzeptabler Mindestzustand: kein P0 ohne Urteil.

> Fix [list], each as its own pending item, with its test proved red where a test applies (an
> injection that no longer passes, a header that is now present, a secret that is now refused),
> and with the regression suite and the end-to-end suite green after every upgrade. Run the scan
> again and show me it is clean of P0 and P1. Make the scan a gate in `docs/GATES.md`: nothing is
> promoted to production with an open P0, and a new P1 opens a pending item automatically. Record
> the policy, the schedule and what is not covered in `docs/SECURITY.md`.
>
> And write the licence inventory in that same `docs/SECURITY.md`, with my decision beside every
> entry outside my list -- accepted with its consequence, or to be replaced -- with who decided
> and when, and with the schedule on which it is refreshed, because the licence of a dependency
> can change between two versions and an upgrade brings the new one in without anybody looking.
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
> Repariere [Liste], jedes als eigenen offenen Posten, mit seinem rot bewiesenen Test, wo ein Test
> zutrifft (eine Injektion, die nicht mehr durchgeht, ein Header, der jetzt da ist, ein Geheimnis,
> das jetzt abgelehnt wird), und mit der Regression und der Ende-zu-Ende-Batterie in Grün nach
> jeder Aktualisierung. Lass den Scan erneut laufen und zeig mir, dass er frei von P0 und P1 ist.
> Mach aus dem Scan ein Tor in `docs/GATES.md`: nichts wird mit einem offenen P0 in die Produktion
> befördert, und ein neues P1 eröffnet automatisch einen offenen Posten. Halt die Richtlinie, den
> Zeitplan und das, was nicht abgedeckt ist, in `docs/SECURITY.md` fest.
>
> Und schreib das Lizenzinventar in dieselbe `docs/SECURITY.md`, mit meiner Entscheidung neben
> jedem Eintrag, der aus meiner Liste herausfällt —angenommen mit seiner Folge oder zu
> ersetzen—, mit wer entschieden hat und wann, und mit dem Zeitplan, nach dem es durchgesehen
> wird, denn die Lizenz einer Abhängigkeit kann sich zwischen zwei Versionen ändern und eine
> Aktualisierung bringt die neue mit, ohne dass jemand hinsieht.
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

Was ich hier verlange: ein offener Posten pro Reparatur, mit dem Rot von Schritt 8, wo es möglich
ist (eine ohne Test reparierte Schwachstelle kommt mit dem nächsten Refactor zurück); den
wiederholten Scan als Beleg; und die Verwandlung in ein Tor, die dafür sorgt, dass dieser Schritt
weiterlebt, wenn niemand hinsieht.

## 3. Erwartetes Ergebnis

- Der Scan, der bei jedem Push und wöchentlich läuft, mit allen seinen Schichten.
- Das Lizenzinventar, mit der Pflicht jeder Lizenz, die aus deiner Liste herausfällt, und deiner
  daneben geschriebenen Entscheidung.
- `docs/SECURITY_[Datum].md` mit den Befunden und dem nicht Gescannten; `docs/SECURITY.md` mit der
  Richtlinie, dem Zeitplan, dem Tor und der Abdeckung.
- Die P0 und P1 repariert, jedes mit seinem offenen Posten und seinem Test, wo zutreffend.
- Das Tor in `docs/GATES.md`.

## 4. Vollständigkeitsprüfung

- Verlang den Link zum letzten Durchlauf des Scans: ist er grün, und von welchem Datum ist er?
- Sagt der Bericht, was er NICHT gescannt hat?
- Hat jedes P0 seinen mit Beleg geschlossenen offenen Posten, oder einen offenen mit Datum?
- Verlang von ihm, in einem Zweig absichtlich eine Abhängigkeit mit bekannter Schwachstelle
  einzufügen: wird die Kette rot?
- Weißt du, wann der nächste geplante Scan läuft?
- Trägt das Inventar die Lizenz jeder Abhängigkeit, auch die, die eine andere Abhängigkeit
  mitgebracht hat? Und erscheint eine, die nicht bestimmt werden konnte, als unbestimmt statt als
  permissiv?
- Erscheint jede Lizenz, die aus deiner Liste herausfällt, mit dem, wozu sie dich an dem Tag
  verpflichtet, an dem du verteilst, und mit deiner Entscheidung daneben —angenommen mit ihrer
  Folge oder zu ersetzen—, mit wem und wann?

## 5. Warnsignale

- Der Scan war beim ersten Mal sauber, in einem System, das älter als ein Monat ist. Das stimmt
  fast nie: es fehlt eine Schicht, oder es wurde nur der Zweig und nicht die Historie gescannt.
- Zehn Abhängigkeiten wurden in einem Commit aktualisiert, „um die Befunde zu schließen“. Dieser
  Commit hat kein Vorher und kein Nachher; er ist der kaputte Freitag, der schon wartet.
- Der Scan ist da, aber er ist kein Tor: er produziert Berichte, die niemand liest.
- Es gibt ein „akzeptiertes“ P0 ohne offenen Posten, ohne Datum und ohne Unterschrift.
- Der Bericht sagt, alle Lizenzen seien permissiv, und nennt keine. Das ist bei einem echten Baum
  fast nie wahr: entweder wurden die transitiven nicht durchlaufen, oder die unbestimmten wurden
  als sauber gezählt.
- Es gibt eine Lizenz außerhalb deiner Liste, die als „angenommen" markiert ist, und du hast sie
  nicht schriftlich angenommen.
