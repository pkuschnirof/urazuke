# Anhang H — Heuristiken für Codequalität und Benutzbarkeit

**Status: GENEHMIGT UND IN PRODUKTION.** Es bleibt keine Entscheidung offen: die Form (D-043 und D-044), die Schalter (D-045 und D-046), das Dashboard (D-047) und die Anfangsschweregrade mit dem Gewicht der Barrierefreiheit (D-048, Abschnitt 10) sind entschieden. Das Dokument ist in allen acht Sprachen der Methode veröffentlicht und seine beiden Prompts sind Teil der Prompts-API: von dort verlangt `build/prompts.mjs` den englischen Text in allen acht byte-identisch, sonst schlägt der Build fehl. Datum: 2026-10-22.

Register der Entscheidungen dieses Anhangs: `docs/DECISIONES.md`, D-043 bis D-048. Das Compliance-Dashboard (Abschnitt 12) wurde in D-047 mit zwei Kennzahlen entschieden. Die Implementierungsarbeit lebt in PND-002.

## 1. Was heute fehlt und warum

Stufe 9 misst den Code bereits, und sie tut es mit einem Gate, das nicht durchlässt: ein einziger Formatierer, Größengrenzen (dreihundert Zeilen pro Datei, vierzig pro Funktion), Komplexität pro Funktion, duplizierter Code, toter Code, deklarierte und genutzte Abhängigkeiten, Abdeckung mit Sperrklinke und Mutationstests, wo es echte Nutzer gibt. Die Zahl wird in `docs/CODE_QUALITY.md` festgehalten. Das ist gelöst.

Nicht gelöst ist die andere Hälfte des Produkts. Ich habe den Korpus der Stufen geprüft: es gibt keine einzige Erwähnung von Benutzbarkeit, von Personen/Profilen oder von funktionaler Gruppierung. Die Oberfläche stützt sich heute auf zwei Dinge: den Screenshot, den der Eigentümer zehn Sekunden ansieht, und die manuellen Testfälle. Beide sind gut, beide sind menschlich, teuer und vergesslich. Ein System kann das Qualitätsgate mit Auszeichnung bestehen und trotzdem unbenutzbar sein: alles grün, und die Person findet nicht, wo sie kassiert.

Und es gibt ein Problem zweiter Schicht, das technisch ist, aber in der Oberfläche sichtbar wird: wenn dasselbe Produkt mehrere Profile nutzen (Verwaltung, Betrieb, Auskunft, Kunde), werden die Funktionalitäten an drei verschiedenen Stellen freigeschaltet — Datenbank, Menü und Routen-Guard —, die zu verschiedenen Zeitpunkten geschrieben werden und sich von selbst entkoppeln. Das Symptom ist immer dasselbe: jemand sieht eine Schaltfläche, die ihm nicht zusteht, oder schlimmer, jemand mit der Berechtigung findet die Bildschirmseite nicht.

Die beiden folgenden Heuristiken greifen diese zwei Dinge mit derselben Form an: ein kurzer Katalog prüfbarer Aussagen, wenige Instrumente, die sie selbst messen, und ein Weg der erklärten Ausnahme für den Fall, dass das Projekt ausbrechen muss.

## 2. Das Modell: drei Schichten, eine einzige Form der Regel

Die Versuchung ist, eine Regelliste zu schreiben und sie an den Stack des ersten Projekts zu binden. Das altert schlecht: die React-Regel gilt nicht in Angular, die Angular-Regel gilt nicht in einem Server mit Templates, und in zwei Jahren ist die halbe Liste tot. Der Vorschlag trennt drei Schichten.

**Schicht 1 — Agnostischer Kern (nicht verhandelbar).** Aussagen über Ergebnisse, nicht über Werkzeuge. „Es gibt einen einzigen Formatierer und niemand diskutiert mit ihm" gilt in TypeScript, PHP oder Go gleichermaßen. Der Kern wird mit stabilen Kennungen aufgelistet und ändert sich von Projekt zu Projekt nicht.

**Schicht 2 — Adapter pro Stack (konfigurierbar).** Für jede Regel des Kerns erklärt jede Frontend-Familie, *womit* sie gemessen wird und *mit welchem Schwellenwert*. Ein React-Projekt mit Vite, eines mit Next, eines mit Angular, eines mit Server und Templates, eines mobil und eines auf der Kommandozeile sind sechs verschiedene Adapter desselben Kerns. Hier lebt alles, was der Nutzer als „konfigurierbar pro Frontend" verlangt hat.

**Schicht 3 — Entscheidungen des Projekts (erklärt).** Die konkreten Schwellenwerte und die Ausnahmen. Sie werden nicht erfunden: sie werden beim Eigentümer erfragt und aufgeschrieben, genauso wie die Dimensionierung in der Architekturstufe. Ist ein Schwellenwert nicht erklärt, gilt der des Adapters, und das wird als solches registriert.

Jede Regel wird immer mit demselben Datensatz aus sechs Feldern geschrieben:

| Feld | Was es enthält |
|---|---|
| `id` | Stabile Kennung (`CQ-07`, `UX-12`). Wird niemals wiederverwendet. |
| Aussage | Ein einziger Satz im Imperativ über ein beobachtbares Ergebnis. |
| Warum | Der konkrete Schaden, den sie verhindert. Gibt es keinen Schaden, ist die Regel überflüssig. |
| Wie geprüft | Das Instrument: automatisches Gate, Abfrage der Matrix, End-to-End-Test oder manueller Fall. |
| Schweregrad | `BLOCKIERT` (das Gate wird rot und der Block wird nicht geschlossen), `WARNT` (öffnet einen offenen Punkt), `REGISTRIERT` (bleibt nur im Dokument). |
| Gilt für | Profile, in denen sie greift. Außerhalb läuft sie nicht, und das ist keine Ausnahme: das ist Geltungsbereich. |

**Die Ausnahme wird erklärt, niemals weggelassen.** Eine Regel wird mit einem Register aus vier Feldern abgeschaltet: Kennung, Begründung in einer Zeile, wer sie genehmigt (der Eigentümer, nicht der Agent) und Datum der Überprüfung. Eine abgeschaltete Regel ohne Register ist ein Fehler des Gates, keine Entscheidung. Es ist dasselbe Kriterium, das die Methode bereits anwendet, um eine „zum Bestehen" erhöhte Grenze nicht zu akzeptieren.

**Eine Regel kann Facetten haben, und eine einzelne wird abgeschaltet (D-078).** Eine Facette ist ein Schnitt desselben Wortlauts mit eigener Kennung —`CQ-19.1`, `CQ-19.2`—, append-only wie die der Regeln und niemals wiederverwendet. Sie existieren aus einem mechanischen und nicht aus einem redaktionellen Grund: ohne Kennung kann man keine einzelne abschalten, und eine Regel, die man nur ganz abschalten kann, treibt dazu, zu viel abzuschalten. Das Abschaltregister ist das von oben, mit der Kennung einer Facette anstelle der einer Regel, und ein Register, dessen Kennung weder auf eine Regel noch auf eine Facette auflöst, ist eine hängende Abschaltung, und das ist rot. Drei Dinge daran sind nicht verhandelbar. Eine Regel mit irgendeiner abgeschalteten Facette wird **niemals als erfüllt gemeldet**: der Bericht sagt „CQ-19: drei von vier Facetten, eine abgeschaltet mit ihrem Grund" und niemals einen Prozentwert allein, was das Kriterium der beobachtbaren Abschaltung ist, angewandt innerhalb einer Regel. Die Zahl der Facetten wird aus den Daten **abgeleitet** und nicht geschrieben, wie jede Zahl, die neben dem Namen einer Sammlung lebt. Und das Dashboard aus Abschnitt 12 zählt für eine Regel mit Facetten Facetten und nicht Regeln, sonst lügt der Prozentwert. Heute hat `CQ-18` fünf Prüfungen ohne Kennung, es ist also die einzige Regel mit nicht adressierbaren Facetten: ihnen Kennungen zu geben ist Hinzufügen und nicht Umbenennen, und es ist eine eigene Arbeit.

## 3. Die vier Instrumente

Keine Heuristik nützt etwas, wenn ihre Prüfung eine Meinung ist. Es sind vier, und jede Regel erklärt, zu welchem sie gehört.

1. **Automatisches Gate.** Läuft bei jedem Push und beim Schließen eines Blocks. Liefert grün oder rot. Es ist billig, wiederholbar und diskutiert nicht. Es misst alles, was sich zählen lässt.
2. **Abfrage der Matrix.** Die Matrix der Funktionalitäten pro Profil (siehe B2) ist ein deklaratives Artefakt; Menü, Routing und Berechtigungen werden aus ihr abgeleitet. Die Matrix prüfen heißt die Oberfläche prüfen. Das ist das Stück, das einen Teil der Benutzbarkeit in etwas maschinell Prüfbares verwandelt.
3. **End-to-End-Test pro Profil.** Für jedes erklärte Profil ein Skript, das als dieses Profil eintritt und die Menge der erreichbaren Funktionalitäten mit der Zeile der Matrix vergleicht: *weder weniger noch mehr*. Es ist der Test, der die beiden typischen Entkopplungen fängt (die überflüssige Schaltfläche und die fehlende Bildschirmseite).
4. **Manueller Fall.** Was keine Maschine beurteilt: ob die Gruppierung verständlich ist, ob die Aufgabe ohne Hilfe abgeschlossen wird, ob der Text in der Sprache des Nutzers ist. Er wird mit Personen ausgeführt und registriert, wie es Stufe 10 bereits verlangt.

## 4. Teil A — Codequalität

Der Kern erweitert Stufe 9: er ersetzt sie nicht und widerspricht ihr nicht, er gibt jedem bereits gemessenen Punkt Namen, Schweregrad und Adapter und fügt hinzu, was heute fehlt — die Oberfläche als Code betrachtet.

| id | Familie | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|---|
| CQ-01 | Form | Es gibt einen einzigen Formatierer, er läuft ohne Eingriff und lässt keine Diskussion zu. | Gate | BLOCKIERT |
| CQ-02 | Form | Es gibt einen einzigen Linter pro Repository und seine Regeln sind für alle dieselben; eine Regel wird mit schriftlicher Begründung abgeschaltet, niemals in einer verstreuten Datei. | Gate | BLOCKIERT |
| CQ-03 | Größe | Keine Datei überschreitet die erklärte Grenze (Start bei 300 Zeilen) und keine Funktion die ihre (Start bei 40). | Gate | BLOCKIERT |
| CQ-04 | Komplexität | Keine Funktion überschreitet die erklärte Grenze der Pfade. | Gate | BLOCKIERT |
| CQ-05 | Duplizierung | Keine neue Duplizierung kommt hinein: der kopierte Block wird extrahiert oder begründet. | Gate | BLOCKIERT |
| CQ-06 | Toter Code | Es gibt keinen toten Code: Funktionen, Variablen, Importe, Zweige und ungenutzte Abhängigkeiten. | Gate | BLOCKIERT |
| CQ-07 | Typen | Erlaubt die Sprache Typen, nutzt das Projekt sie ernsthaft; der Typ „irgendein" ist eine erklärte Ausnahme, keine Gewohnheit. | Gate | WARNT |
| CQ-08 | Tests | Die Abdeckung sinkt nicht: die Zahl von heute ist der Boden von morgen. | Gate | BLOCKIERT |
| CQ-09 | Tests | Mit echten Nutzern wird der Mutationswert pro Block gemessen, und jeder überlebende Mutant in neuem Code öffnet einen offenen Punkt. | Gate + Register | BLOCKIERT |
| CQ-10 | Abhängigkeiten | Jede Abhängigkeit ist deklariert, wird genutzt und bringt keinen Fremdbaum mit, der unverhältnismäßig zu ihrem Beitrag ist. | Gate | WARNT |
| CQ-11 | Geheimnisse | Es gibt keine Zugangsdaten, Schlüssel oder Verbindungszeichenfolgen im Repository, auch nicht in der neuen Historie. | Gate | BLOCKIERT |
| CQ-12 | Oberfläche | Die Oberfläche entscheidet nicht: keine Bildschirmseite und keine Komponente enthält Geschäftsregeln (was erlaubt ist, wie viel es kostet, welcher Zustand folgt). Sie leben in der Domäne und die Ansicht fragt sie ab. | Prüfung beim Abschluss + manueller Fall | BLOCKIERT |
| CQ-13 | Oberfläche | Jeder Aufruf an den Server geht über einen einzigen typisierten Client; keine Bildschirmseite baut ihre Anfrage von Hand. | Gate (Suche) | BLOCKIERT |
| CQ-14 | Oberfläche | Es gibt einen einzigen Ort für den geteilten Zustand; die Verdopplung von Zustand zwischen Bildschirmseiten ist ein Fehler, keine Abkürzung. | Prüfung beim Abschluss | BLOCKIERT |
| CQ-15 | Oberfläche | Jeder sichtbare Text kommt aus einem Übersetzungskatalog; keine Nutzerzeichenkette steht im Bauteil geschrieben. | Gate (Suche) | BLOCKIERT |
| CQ-16 | Oberfläche | Jedes interaktive Element trägt eine stabile Kennung und eine Rolle, damit der automatische Test es über den Namen findet und nicht über die Position. | Gate (Suche) | BLOCKIERT |
| CQ-17 | Oberfläche | Alle Farben, Abstände und Schriften kommen aus Tokens; kein magischer Wert steht frei im Stylesheet. | Gate (Suche) | BLOCKIERT |
| CQ-18 | Oberfläche | Die grundlegende Barrierefreiheit wird selbst geprüft: Kontrast, Feldbeschriftungen, sichtbarer Fokus, Tastaturnavigation in den Hauptabläufen, Bilder mit Alternativtext. | Gate | WARNT |
| CQ-19 | Beleg | Jedes Instrument, mit dem das Projekt entscheidet, erklärt die Bedingungen, unter denen seine Zahl gilt: welche Menge es zu durchlaufen erwartete und wie viel es durchlief, wovon es abhängt und was es meldet, wenn es nicht hinsehen konnte. Ein Instrument, dessen Schweigen sich wie Gesundheit liest, misst nicht: es beruhigt. | Gate + manueller Fall | BLOCKIERT |
| CQ-20 | Privileg | Eine Überprüfung läuft mit dem geringsten Privileg, das sie zum Überprüfen braucht, und mit keinem mehr, und dass sie keinen Schaden anrichten konnte, wird gemessen und nicht versprochen. | Gate + manueller Fall | BLOCKIERT |
| CQ-21 | Reichweite | Jede Überprüfung erklärt, wie weit ihr Lauf gekommen ist, und was jenseits dieses Punktes blieb, zählt als nicht überprüft und niemals als gesund: ein Double, das kein Lauf durchquert, ein Artefakt, das niemand laufen ließ, und ein Schritt, den keine Ausführung erreichte, sagen nicht, dass das Dahinterliegende funktioniert, sie sagen, dass niemand hingesehen hat. | Gate + manueller Fall | BLOCKIERT |
| CQ-22 | Kontrast | Eine Zahl, die das Projekt gegen eine vom Projekt erklärte Anforderung misst, wird kontrastiert, und das Ergebnis des Kontrasts ist das Urteil: eine Messung, die existiert und die niemand mit ihrem Schwellenwert verglichen hat, hat nichts überprüft. Dass die Messung existiert, ist der Anfang der Überprüfung und nicht ihr Ende. | Gate + manueller Fall | SPERRT |
| CQ-23 | Herkunft | Ein Urteil gilt durch das Wo, das Wann und das Wohin-geschrieben: über dem Baum, der bleibt, nach der letzten Änderung, die das betrifft, was es misst, über Artefakten dieser Arbeit, und mit seiner Ausgabe an einem Ort, der den Lauf überlebt. Ein Grün, das diese vier Dinge nicht sagen kann, ist kein altes Grün: es ist das Grün von etwas anderem. | Gate + manueller Fall | SPERRT |
| CQ-24 | Register | Ein Register beantwortet die Frage, für die es existiert, über seine ganze Strecke: die Felder, mit denen diese Frage beantwortet wird, schreibt der Weg, der die Tatsache erzeugt, und die Strecke, die außerhalb seiner Reichweite blieb, wird als außerhalb der Reichweite gemeldet und niemals als Null. | Gate + manueller Fall | SPERRT |
| CQ-25 | Das Ausgelieferte | Jede Behauptung darüber, was ein System veröffentlicht, wird gegen DAS AUSGELIEFERTE geprüft, über das Netz, und nicht gegen das Repository. Eine Prüfung, die nur den Baum liest, kann sie in keiner der beiden Richtungen feststellen: etwas Committetes kann den Leser nie erreichen, und etwas, das niemand committet hat, kann ihn erreichen. | Gate + manueller Fall | SPERRT |
| CQ-26 | Geometrie | Was gezeichnet wurde, wird an seiner aufgelösten Geometrie geprüft — wo jede Box gelandet ist und wie groß sie ist — und nicht am Elementbaum: kein interaktives Element abgeschnitten, keines über einem anderen, und kein Text und kein Berührungsziel unter dem Minimum, das das Projekt erklärt hat, in jedem der Bildschirmmaße, die es erklärt hat. Ein Bildschirm, dessen Elemente alle vorhanden und gut beschriftet sind, kann unbenutzbar sein, weil jede Box dort gelandet ist, wo sie gelandet ist. | Compuerta + manueller Fall | BLOCKIERT |

Die Regeln CQ-12 bis CQ-18 sind die, die „Codequalität" an der Front bedeutsam machen. Ohne sie kann das Projekt neunzig Prozent Mutation haben und eine Bildschirmseite, die die Summe mit ihrer eigenen Arithmetik in einer Komponente berechnet: das Schlechteste beider Welten, denn die duplizierte Berechnung besteht alle Tests des Backends.

**Die zwei Regeln des Belegs, und woher sie kommen (D-078).** CQ-19 und CQ-20 kamen am 2026-11-01 hinzu, und sie kommen nicht aus einer Idee: sie kommen aus elf gemessenen Fehlern in einem Experiment, das etwas anderes messen sollte. Alle hatten dieselbe Form —ein Instrument, das nicht hinsehen konnte und das genau so meldete, wie es Gesundheit meldet, oder das auf weniger sah, als es glaubte gesehen zu haben— und sie erschienen auf elf verschiedenen Wegen, was es sehr unwahrscheinlich macht, dass es der Fehler eines Programms ist. Was sie zu zwei Regeln und nicht zu elf macht, ist, dass man allen dieselbe Frage stellen kann: *was ist der Nenner dieser Zahl, und was meldet dieses Instrument, wenn es nicht hinsehen konnte?* CQ-19 handelt davon, was ein Instrument **meldet**; CQ-20 handelt von dem **Privileg**, mit dem es läuft, und das ist Teil der Überprüfung und kein Betriebsdetail. Jede kommt mit ihren Facetten, was die Form ist, die Abschnitt 2 beschreibt.

#### Die vier Facetten von CQ-19

| id | Facette | Wortlaut |
|---|---|---|
| CQ-19.1 | Der Nenner | Jede Messung, die eine Menge durchläuft, erklärt neben der Zahl der durchlaufenen Elemente auch, wie viele sie zu durchlaufen erwartete, und scheitert geschlossen, wenn sie weniger durchlief. Es genügt nicht, die Null, die „es gibt keine" heißt, von der Null zu unterscheiden, die „ich konnte nicht hinsehen" heißt: zu unterscheiden ist das „weniger, weil ich nicht alles angesehen habe", und das ist dasjenige, das sich wie Gesundheit liest. |
| CQ-19.2 | Die Unabhängigkeit | Kein Instrument hängt von der Ressource ab, die es misst. Wo das nicht zu vermeiden ist, erklärt sein Bericht, wovon es abhängt, und der Ausfall dieser Abhängigkeit wird als „ich konnte nicht hinsehen" gemeldet und niemals als Gesundheit. |
| CQ-19.3 | Das Universum, in beiden Richtungen | Jeder Filter, jede Suche und jede Auswahl erklärt das Universum, über das sie lief: „ich habe nichts gefunden" und „ich bin nicht gelaufen" sind zwei verschiedene Ergebnisse und werden nicht gleich geschrieben, und ein Filter, der zu viel zurückgab, wurde ebenfalls nicht angewandt. Eine Zahl, die entscheidet, wird zweimal und auf zwei verschiedene Weisen gemessen, bevor sie benutzt wird. |
| CQ-19.4 | Der laxe Bruder | Wenn eine Prüfung ein Gegenstück in der Kette hat, dann sind es entweder dasselbe Instrument mit derselben Konfiguration, oder der Unterschied ist erklärt: was jede von beiden misst, welche gilt, und was die eine passieren und die andere scheitern lassen kann. Eine lokale Prüfung, die durchlässiger ist als die entscheidende, ist ein Grün, das lügt. |

**Worin er sich vom Beleg der Stufe 8 unterscheidet.** Es ist dasselbe Konzept über verschiedenen Objekten, und darum tragen sie denselben Namen: der Beleg der Stufe 8 ist ein Artefakt, das ein Plan erzeugt —das Rot mit seinem genauen Befehl, seiner Version, seinen Zahlen und seinem Exit-Code, eingefügt wie es herauskam—, und der Beleg des Instruments ist die Bedingung, die eine Zahl neben sich mitbringt, um überhaupt lesbar zu sein. Der eine wird einmal pro Schloss verlangt; der andere jedes Mal, wenn eine Zahl etwas entscheidet. Umgekehrt gesagt, und so prüft man es ohne nachzudenken: wenn vor dir ein Test liegt, verlange den Beleg der Stufe 8; wenn es eine Zahl ist, verlange den von CQ-19.

#### Die zwei Facetten von CQ-20

| id | Facette | Wortlaut |
|---|---|---|
| CQ-20.1 | Die nicht erklärte Wirkung | Ein Befehl, der sich als nur lesend ausgibt, läuft ohne Schreibrecht, und das Privileg, mit dem er lief, wird neben seinem Ergebnis erklärt. Ein Instrument, das schreibt, während es sagt, dass es das nicht tut, lässt den Eigentümer über einen Zustand entscheiden, den das Instrument selbst verändert hat. |
| CQ-20.2 | Die Sonde, die nur harmlos ist, wenn sie scheitert | Eine Sonde, die einen zerstörenden Vorgang ausführt, um zu prüfen, dass er verhindert wird, läuft dort, wo ihre Anweisung nicht landen kann, und ihr Bericht beweist, dass der Zustand identisch blieb, indem er ihn vorher und nachher zählt. Eine Sonde, deren Schaden davon abhängt, dass die Verhinderung funktioniert, überprüft die Verhinderung nicht: sie wettet auf sie. |

Die Paarung von CQ-20 mit der Rot-Routine der Stufe 8 liest sich von selbst: das Rot zuerst verlangt, dass ein Test erkennen **kann**; diese verlangt, dass er beim Erkennen **nichts kaputt macht**.

**Die Regel der Reichweite, und warum sie eine ist und nicht drei (D-087).** CQ-21 kam am 2026-11-03 hinzu, und auch sie kommt nicht aus einer Idee: sie kommt aus drei gemessenen Defekten im selben Experiment, im zweiten Los, und alle drei hatten eine Form, die in eine Zeile passt —**ein korrektes Artefakt, das nie an den einen Ort kommt, an dem es Wirkung hat**—. Der geschriebene Testfall, den niemand ausgeführt hat. Der korrigierte Fall, den niemand noch einmal laufen ließ. Und der gedoppelte Port, den kein Test durchquert hat, und der ist die Hälfte des Preises wert: ein Arm des Experiments baute seine Ansicht auf einem Port mit seinem Double, was die Methode genau so nahelegt, damit die Ansicht überprüfbar ist, und dieser Port hörte auf eine einzige Art von Ereignis, während vier der fünf Steuerelemente eine andere aussandten. **Vier tote Steuerelemente in einem Browser, mit einundachtzig grünen Testdateien darüber**, und darunter eine, die genau das behauptete, was kaputt war, grün, weil sie die Zuhörer des falschen Knotens durchlief und sie von Hand aufrief. In den einundachtzig Dateien gab es keinen einzigen Knopfdruck. Was sie zu einer Regel und nicht zu drei macht, ist, dass man allen dieselbe Frage stellen kann: *wie weit ist dieser Lauf gekommen, und welcher Teil des Artefakts blieb undurchquert?*

Und man muss sagen, woher die Formulierung kommt, denn sie ist nicht meine. Meine verlangte *"mindestens einen Test, der ihn wirklich durchquert, gegen die echte Implementierung"*, und der Arm nahm sie an und zeigte mit seinem eigenen Code, dass **sie nicht reicht**: einer seiner Tests ließ die echte Implementierung bereits laufen, gegen ein erlogenes Dokument, das den Zuhörer aufrief, ohne das Ereignis anzusehen. Er durchquerte den echten Adapter und sah den Defekt weiterhin nicht. Geblieben ist seine, und sie ist die von `CQ-21.1`: die andere Seite muss **die echte andere Seite** sein. Ihre Kosten hat auch er gemessen, und das ist der Einwand, den diese Facette bekommen wird: **ein Lauf, fünfzehn Komma sechs Sekunden, null neue Pakete**.

#### Die vier Facetten von CQ-21

| id | Facette | Aussage |
|---|---|---|
| CQ-21.1 | Die echte andere Seite | Jeder Port mit einem Test-Double hat mindestens einen Lauf, der ihn bis zur echten anderen Seite durchquert, und die andere Seite ist das, was der Port doppelt: wenn dort ein Browser, ein Betriebssystem, eine Datenbank oder das Netz liegt, gibt es keinen Weg, sie ohne das zu erfüllen, und keine Menge treuer Doubles ersetzt sie. |
| CQ-21.2 | Geschrieben ist nicht gelaufen | Ein Überprüfungsartefakt, das niemand laufen ließ, zählt null und nicht eine halbe Überprüfung, und seine Zahl reist bis in den Bericht, in dem entschieden wird, und nicht nur in die Datei, in der das Artefakt lebt: eine Zahl, die man suchen gehen muss, hält niemanden auf. |
| CQ-21.3 | Der Fall kommt ganz zurück | Eine Ausführung berichtet, bis zu welchem Schritt sie kam, und die Schritte, die sie nicht erreichte, sind weder bestanden noch gescheitert: wenn das Gescheiterte behoben ist, läuft der Fall ganz von neuem und lässt eine neue Ausführungszeile nach der Behebung zurück, und eine Korrektur schließt nicht mit der Überprüfung des Schrittes, der gescheitert ist. |
| CQ-21.4 | Das Rot erreichte die Zusicherung | Ein Rot beweist nur dann, was es zu beweisen sagt, wenn der Lauf bis zur Zusicherung gekommen ist: ein Rot, das eine Ausnahme ist —der mutierte Code kompiliert nicht, die Datei lässt sich nicht parsen, die Umgebung startete nicht—, hat nichts falsifiziert, weil die Zusicherung weder bestanden noch gefallen ist, und eine Mutation aufgrund dieses Rots als gefangen zu erklären heißt, ein Urteil über einen Schritt abzugeben, den der Lauf nie erreicht hat. |

**Worin sie sich von `CQ-19.1` unterscheidet, was die Frage ist, die der erste Leser stellen wird.** Es sind zwei Achsen und nicht dasselbe zweimal gesagt. `CQ-19.1` sieht auf die **Breite**: von den Elementen, die ein Instrument durchlaufen wollte, wie viele es durchlief. `CQ-21` sieht auf die **Tiefe**: bis zu welcher Schicht, oder bis zu welchem Schritt, **ein** Lauf kam. Und der Fall des Ports trennt sie von selbst: die einundachtzig Dateien liefen alle einundachtzig, der Nenner war also perfekt und die Tiefe war null. Eine Zahl kann ihren Nenner vollständig haben und die Schicht, in der der Defekt lebt, nie berührt haben. Umgekehrt gesagt, und so prüft man es ohne nachzudenken: ist der Zweifel *wie viele von wie vielen*, dann ist es `CQ-19.1`; ist der Zweifel *wie weit*, dann ist es `CQ-21`.

**Und was diese Regel nicht verspricht, hier gesagt und nicht erst, wenn sie fällt.** Kein Gate kann überprüfen, dass der Lauf, den ein Projekt erklärt, den Port **wirklich** durchquert: was eine Maschine ansieht, ist die Erklärung —dass der Port im Inventar der Stufe 11 steht, mit seinem Adapter, seinem Double und dem Lauf, der ihn durchquert und benennt, was auf der anderen Seite liegt— und was entscheidet, ob das stimmt, ist ein Mensch, der den Befehl liest. Das ist das ganze Gate, das es gibt, und es ist mehr als es gab: bis zum 2026-11-03 kam ein Projekt mit einem gedoppelten Port und keinem Lauf, der ihn durchquert, **genau gleich** heraus wie eines, das ihn hatte, und ich habe das mit dem echten Auswerter an zwei Bäumen gemessen, die sich in nichts anderem unterschieden. Dasselbe gilt für `CQ-21.3`: dass die neue Zeile *alle* Schritte abdeckt, sagt der, der ausgeführt hat, und nicht ein Programm. Die Zahl ist mechanisch; die Wahrheit der Zahl gehört dem Eigentümer.

**Und die vierte Facette kam später, am 2026-11-07, mit D-089.** `CQ-21.4` war an dem Tag, als die Regel hinzukam, nicht dabei, und gebracht hat sie ein Defekt, den ein Gate und nicht ein Mensch gefunden hat: der Prüfer der Mutationsanker eines Arms des Experiments fand eine Mutation, die **als gefangen erklärt war, weil der Test rot geworden war** — und der Test war an einem Typfehler rot geworden und nicht an einer gefallenen Zusicherung: der mutierte Code flog auf, bevor er die Zusicherung erreichte. Das Rot war echt und bewies nicht, was es zu beweisen sagte. Am selben Tag, in einem anderen System, setzte eine Wache einen Mutanten mit den Zeilenenden des anderen Betriebssystems, der Läufer parste die Datei nicht, und der Beleg **beschuldigte den Mutanten**. Sie kommt als Facette dieser Regel hinein und nicht als eigene Regel, weil die Frage, die sie entdeckt, Wort für Wort die von `CQ-21` ist: der Lauf kam nicht bis zur Zusicherung, also ist die Zusicherung ein Schritt, den der Lauf nicht erreichte, und der Wortlaut der Regel sagt schon, dass ein Schritt, den keine Ausführung erreichte, weder bestanden noch gefallen ist. Die mechanische Frage, die ohne Werkzeuge gestellt wird: **ist das Rot eine gefallene Zusicherung, oder ist es eine Ausnahme?** Sie ist außerdem das genaue Gegenstück zur Rot-Routine von Schritt 8: das Rot zuerst fordert, dass ein Test erkennen **kann**, `CQ-20`, dass er beim Erkennen **nichts kaputt macht**, und `CQ-21.4`, dass das als Beweis vorgezeigte Rot **bis dorthin gekommen ist, wo es etwas beweist**.

**Die drei Regeln des dritten Loses, und warum sie drei sind und nicht zehn (D-089).** CQ-22, CQ-23 und CQ-24 kamen am 2026-11-07 hinzu und stammen aus zehn Funden: neun, die der Arm C1 des A/B-Experiments beim Schließen der vierundzwanzig Schritte hinterließ —zweiundzwanzig von vierundzwanzig ohne Override, das ist die richtige Zahl—, und einer, der nicht aus dem Arm kam, sondern aus einer Analyse von Werkzeugplattformen. Der Eigentümer brachte sie mit einer Zeile, und die ist es, die fast alle zu einer einzigen Familie macht: **akzeptiere nicht «die Messung existiert» als Kriterium**. Und die Familie teilt sich in drei, wenn man jeden Fund fragt, was es ist, das niemand ansieht. *Gegen was wird diese Zahl kontrastiert, und wer hat entschieden?* ist `CQ-22`. *Ist dieses Urteil von dieser Arbeit, und existiert es noch?* ist `CQ-23`. *Kann dieses Register die Frage beantworten, für die es existiert, über seine ganze Strecke?* ist `CQ-24`. Alle drei Fragen kann man von Hand stellen und alle drei haben eine falsifizierbare Antwort; deshalb sind es Regeln und keine Warnungen.

**CQ-22, der Kontrast, und der Fall, der sie gemessen hat.** Schritt 19 des Arms —Leistungstests bei Volumen und Bruchpunkt— **schloss grün, während seine nichtfunktionale Anforderung nicht erfüllt war**: p95 von 557 bis 911 Millisekunden gegen eine erklärte Obergrenze von 300, bei zweihundert gleichzeitigen Nutzern, mit dem Verbindungspool eines Moduls ab zwanzig Personen gesättigt. Und das Gate, das es durchließ, **hat recht in dem, was es misst**: es überprüft, dass der Beleg existiert, dass er die vier Flüsse abdeckt und dass er seine Schwellenwerte oder die geschriebene Unmöglichkeit mitbringt. Worte des Arms, der es gefunden hat: *"kein Gate der Leiter fragt, ob die Zahl besteht"*. Das ist, was diese Regel schließt, und die Folge muss ganz gesagt werden, weil sie groß ist: bis zum 2026-11-07 konnte eine Leiter mit vierundzwanzig Schritten **vollständig** geschlossen werden, mit allen ihren nichtfunktionalen Anforderungen unerfüllt, und jedes Gate hatte einzeln recht.

Die Regel kommt mit **vier Facetten und nicht mit einer**, und jede kommt aus einer anderen Hälfte desselben Lochs. `CQ-22.2` ist die strukturelle Hälfte und die hat der Eigentümer ausdrücklich verlangt: die Anforderung des Falls sagte *"p95 < 300 ms"* und **sagte nicht, bei welcher Gleichzeitigkeit**, also besteht dasselbe System bei zwanzig Personen und fällt bei zweihundert, und ein Schwellenwert ohne seine Bedingung kann gegen nichts kontrastiert werden. `CQ-22.3` ist die des schlimmsten Falls, einen Schritt weiter oben: das Handbuch für Infrastruktur und Wiederherstellung des Arms, vierhundertneun Zeilen, geschrieben *"für drei Uhr morgens"*, erklärt in seinem Abschnitt 6 wörtlich: **«Es gibt keine Sicherungen. Keine. Von nichts.»**, mit dem abgeschriebenen Überprüfungsbefehl —und Schritt 20 schloss grün, weil das Gate überprüft, dass das Handbuch existiert und erklärt, was es nicht weiß, nicht dass die Sicherung existiert—. Diesen Unterschied markiert diese Facette, und er wird nicht verhandelt: für den p95 ist die geschriebene Unmöglichkeit ein legitimer Ausgang, weil es Systeme gibt, in denen Last nicht gemessen werden kann; *"es gibt keine Sicherungen"*, mit aller Ehrlichkeit der Welt geschrieben, **kann keinen Schritt schließen**. Ein p95, der nicht besteht, ist ein langsames System und wird mit verärgerten Nutzern entdeckt; eine Sicherung, die nicht existiert, ist ein System, aus dem es keine Rückkehr gibt, und wird an dem Tag entdeckt, an dem sie gebraucht wird, und das ist der schlechteste Moment. Und `CQ-22.4` ist die Facette, die der zehnte Fund mit seiner eigenen geschriebenen Vorsicht verlangte: wenn die Forderung am Ende lautet *"dass ein Inventar existiert"*, wird sie mit dem Defekt geboren, den dieses ganze Los beheben soll.

**CQ-23, die Herkunft, und die Messung, die sie ordnet.** Drei der zehn Funde sind dasselbe Urteil von drei Seiten angesehen. Der erste: ein Gate, das **nicht blind ist und nicht läuft**. Ein Commit kam mit einer Regel im Rot herein, weil die Kette gelaufen war, **bevor** das Dokument geschrieben wurde, das sie brach, und der Baum war siebenundzwanzig Commits voraus, also lief der Haken, der den Baum ansieht, der wirklich bleibt, keines der beiden Male. Das Grün war **wahr und alt**. Der zweite: zwei Läufe derselben Kette im selben Projekt mit entgegengesetzten Ergebnissen, und der Unterschied war eine einzige Sache —einer blieb in einem Protokoll auf der Platte, hundertzehn Zeilen mit siebenunddreißig Gates und vier im Rot, und der andere reiste in der Antwort und ging ganz verloren—. Der dritte: ein Schritt **im Grün und nicht gemacht**, dessen zwei Prüfungen von denselben zwei Dateien des vorigen Schritts erfüllt wurden, mit dem offenen Posten des Schritts bei null Arbeitseinträgen; kein Gate entdeckte es, und gestoppt hat es der Arm, indem er sich weigerte, sein eigenes Grün anzunehmen.

Von den drei ist der Wortlaut von `CQ-23.3` der des Arms und das muss gutgeschrieben werden: *"die Frage, die es entdeckt, ist eine einzige und kann von Hand gestellt werden: welche Datei dieser Liste existierte nicht, bevor angefangen wurde? Wenn die Antwort keine ist, gehört das Grün einem anderen."* Der meine hätte von «Artefakten des Schritts selbst» gesprochen und hätte dem Leser keine Frage gegeben, die er ohne Werkzeuge stellen kann. Es ist das zweite Mal, dass das passiert —`CQ-21.1` ist auch seiner— und es ist wert, aufgeschrieben zu werden.

**CQ-24, das Register, und die zwei unabhängigen Defekte, die es zu einer Familie machten.** Die Schlagzeile des Experiments war *"vierundzwanzig Schritte geschlossen, null erzwungene Schließungen"*, dreimal am selben Tag berichtet und in drei Dokumenten festgehalten. Der Arm ging es überprüfen, bevor er es abschrieb, und über die hundertfünfundneunzig Posten seines Registers maß er dies: **null** mit geschriebenem Erzwingungsfeld, **achtundzwanzig**, die das Wort in ihrer Prosa nennen, **zehn** Schließungen, die die Prosa als vom Eigentümer erzwungen erklärt, unter neun Autorisierungen, und davon **zwei**, die Aufgaben der Leiter sind —beide mit dem Schließungsgrund auf «geliefert» und ohne jedes Erzwingungsfeld—. Das Feld existiert für einen genauen Moment, Schritt 23, und sein eigenes Schema sagt, es sei verpflichtend, *"damit die Retrospektive die erzwungenen Schließungen nach Grund zählen kann"*; in dem einzigen Projekt, das so weit kam, wurde es **nie geschrieben**, und die Zählung musste durch Lesen von Prosa gemacht werden, was genau das ist, was der Mechanismus vermeiden sollte. Es gibt eine Folgerung, die allein schon zählt: die Liste von neun Autorisierungen der Retrospektive **ließ eine weg**, weil sie mit einer Suche nach dem Wort «override» gebaut wurde und die Prosa dieses Postens es nicht benutzt —eine Nachzählung nach Wort über freie Prosa ist ein Instrument, das seine eigene Population nicht garantieren kann, und das ist `CQ-19.3`—.

Was es zur Regel und nicht zu einer Reparatur machte, war das **zweite, unabhängige Vorkommen**, am selben Tag wie das Los gemessen und in einem anderen System von einem anderen Autor: das Startprogramm eines Panels schrieb in sein Nur-Anhängen-Protokoll ein **konstantes** Grundfeld —*"Start der Serie 2: das alte Panel hatte 1.23.5 im Speicher"*—, wahr für den ersten Start und falsch für die drei folgenden, die für immer mit einem Grund archiviert blieben, der nicht ihrer war. Das Feld existierte, es wurde in jeder Zeile gefüllt, und es log. Zwei unabhängige Vorkommen desselben Musters sind eine Familie und keine Unachtsamkeit, also ist `CQ-24.1` für die Familie formuliert —*ein verpflichtendes Feld, dessen Wert sich nicht aus der Tatsache ableitet, die es zu erfassen sagt*— und nicht für das Feld, das sie brachte.

`CQ-24.2` ist der andere Fund und ist billiger zu beheben, als es aussieht. Der Arm maß ihn beim Schreiben seiner Retrospektive: die **zwölf** ersten Antimuster seines Registers kamen **in einem einzigen Commit in Schritt 11** herein und beschreiben die Schritte 00 bis 11, von denen die Schritte 00 bis 04 **null Vorfälle** melden. Seine Worte: *"deine Frage —in welchen Schritt jeder Vorfall fällt— lässt sich für das erste Fünftel der Strecke nicht gut beantworten, und dort werden die Entscheidungen getroffen, die am teuersten rückgängig zu machen sind."* Der Eigentümer bot zwei Ausgänge an —dass die Register in Schritt 01 geboren werden, oder dass rückwirkende Zeilen als solche markiert werden— und die Facette nimmt **beide in einer**, in dieser Ordnung, weil die erste das Problem an der Wurzel vermeidet und die zweite die ist, die ein Altsystem erfüllen kann, in dem das Register schon zu spät geboren wurde. Und es ist gesagt, dass die erste allein nicht reicht: ein Register, das seit Schritt 01 existiert und das niemand schreibt, meldet genauso null.

**Und was diese drei Regeln nicht versprechen, hier gesagt und nicht erst, wenn sie fallen.** Kein Gate kann überprüfen, dass die Zahl, die ein Projekt erklärt, die ist, die es gemessen hat, noch dass die Bedingung, die ein Schwellenwert erklärt, die ist, die die Anforderung regiert, noch dass eine rückwirkende Zeile ehrlich markiert wurde. Was eine Maschine ansieht, ist die **Erklärung** —das Urteil neben der Zahl, die Bedingung neben dem Schwellenwert, der Nenner eines Inventars und die Entscheidung jedes Eintrags, das Datum eines Urteils gegen das der letzten Änderung, der Schritt, in dem ein Register geboren wurde— und über die Wahrheit der Erklärung entscheidet ein Mensch beim Lesen. Es ist dieselbe Grenze, die `CQ-21` in ihren Abschnitt geschrieben hat, und sie ist eine Wiederholung wert: die Zahl ist mechanisch, die Wahrheit der Zahl gehört dem Eigentümer. Was sich gegenüber dem Nichthaben der Regel ändert, ist, dass vorher Stille und Gesundheit gleich geschrieben wurden.

**CQ-25, das Ausgelieferte, und die zwei Brüche der eigenen Website der Methode (D-095).** CQ-25 kam am 2026-11-08 hinzu und ist die erste Regel, die weder aus dem System eines Kunden noch aus einem Arm des Experiments kommt: sie kommt aus zwei Brüchen, gemessen auf der Website, auf der diese Methode veröffentlicht wird, einer für jede Richtung des Abgleichs, und der Satz, der sie zusammenbringt, ist der des Eigentümers: **ausgeliefert ist nicht veröffentlicht**. Der erste [Ref. 47](REFERENCIAS.md#ref-47) ist etwas **Committetes, das nicht ankommt**: die Konfigurationsdatei, die die Datenschnittstelle des Portals lesbar macht, war am 2026-10-24 committet und grün ausgerollt, der Transport der Veröffentlichung schloss sie aus, und sie erreichte den Server nie; gefunden hat sie ein Mensch, der sich fragte, warum das Veröffentlichte nicht lesbar war. Der zweite [Ref. 48](REFERENCIAS.md#ref-48) ist der umgekehrte, und es ist der, den keine Wache der Methode sehen konnte: am 2026-11-08 wurde gemessen, dass das Hosting ein fremdes Skript in die vierundachtzig veröffentlichten Seiten **injiziert**, vierhundertvierundfünfzig Bytes, hinzugefügt nach dem Schluss des Körpers, die kein Commit geschrieben hat. Die Wache, die die Methode für Fremdcode schon hatte, sagte an genau diesem Morgen «0 Funde», und **es war wahr**: sie liest den Baum. Was sie zu einer Regel und nicht zu zwei Reparaturen macht, ist, dass man ihnen dieselbe Frage stellen kann, und man stellt sie von Hand: *das, was ich über das Veröffentlichte behaupte -- habe ich es dem Repository oder dem Server gestellt?* Und es lohnt sich, das Ergebnis der ganzen Woche zu sagen, denn es ist nicht das eines offenen Punktes: die Methode veröffentlichte die Anforderung des Inventars des Fremdcodes an einem Montag, und ihre eigene Website verletzte sie **zweimal** vor Freitag —einmal durch einen Dritten, den wir gewählt haben, und einmal durch einen, den wir nicht gewählt haben—, und beide hat die Methode gefunden, indem sie sich auf sich selbst anwandte. Eine Norm, die in ihrer ersten Woche nicht von selbst bricht, ist eine Norm, die niemand geprüft hat.

Die Regel kommt mit **vier Facetten**, weil jede sich einzeln abschalten lässt, und zwei von ihnen tragen eine Anforderung, die die erste Fassung nicht hatte und die der Eigentümer mit seinem geschriebenen Grund hinzugefügt hat. `CQ-25.1` fehlte, **wen und von wo** gefragt wurde: «das Ausgelieferte» ist nicht eine einzige Sache, denn ein Server kann je nach Client, je nach Region und je nach Augenblick anders antworten, also prüft eine Sonde, die von einem einzigen Ort mit einem einzigen Client fragt, **eine Antwort** und nicht «das Ausgelieferte»; ohne diese Erklärung käme die Regel mit dem Defekt zur Welt, den `CQ-22.2` beschreibt —ein Wert ohne seine Bedingung—, in derselben Woche, in der `CQ-22.2` veröffentlicht wurde. Und `CQ-25.2` fehlte, **dass der Kalender gelaufen ist**: ein Kalender, der stillschweigend fehlschlägt, lässt die Regel ohne Wirkung und niemand erfährt davon, denn die Anzeigetafel bleibt grün, und zwar deshalb, weil nichts gelaufen ist —ein Urteil, das nicht beweist, dass etwas gelaufen ist—, also trägt der letzte Lauf sein Datum, und ein fehlender oder alter Lauf ist **rot** und nicht still.

Und `CQ-25.4` bleibt **als Anwendung und nicht als Erfindung markiert**: «nicht haben nachsehen können ist rot und niemals grün» ist die Familie der Null und steht schon im Katalog, in `CQ-19.1`. Sie wird hier geschrieben, weil der Fehlermodus konkret und die Versuchung echt ist —«die Adresse hat nicht geantwortet» liest sich wie «es wurde nichts hinzugefügt»—, aber mit dem Querverweis in Sichtweite: ohne ihn hätte der Katalog zwei Regeln, die dasselbe sagen, und an dem Tag, an dem eine bearbeitet würde, würden sie auseinanderlaufen, was die Familie ist, die D-044, D-077 und D-090 verfolgen, diesmal innerhalb des Katalogs. Aus demselben Grund **gibt es keine Facette des Universums**: dass alle veröffentlichten Seiten geprüft werden und nicht eine, ist `CQ-19.3` —das Universum in beiden Richtungen— und wird per Verweis verankert, statt wiederholt zu werden.

Und was diese Regel **nicht** verspricht, hier gesagt und nicht erst, wenn sie fehlschlägt: keine Wache kann prüfen, dass die Sonde von dort gefragt hat, von wo sie zu fragen behauptet, noch dass der Kalender, den ein Projekt erklärt, derjenige ist, der wirklich läuft. Was eine Maschine ansieht, ist die **Erklärung** —welche Adresse gefragt wurde, mit welchem Client, das Datum des letzten Laufs und der Abgleich der Bytes gegen den Baum— und die Wahrheit der Erklärung entscheidet ein lesender Mensch. Es ist dieselbe Grenze, die `CQ-21` und das dritte Los in ihre Abschnitte geschrieben haben, und es lohnt sich, sie noch einmal zu wiederholen: die Zahl ist mechanisch, die Wahrheit der Zahl gehört dem Eigentümer.

**CQ-26, die Geometrie, und die Lücke, die die Methode von Anfang an geschrieben hatte (D-097).** CQ-26 kam am 2026-11-28 hinzu und stammt aus dem Vergleich der Methode mit einer Menge von Regeln von AUSSEN, die der Eigentümer mitbrachte, genau wie UX-29; eine dieser Regeln verlangt, dass in jedem Zustand der Bildschirm aufgenommen und **angesehen** wird. Die Methode verlangte die Aufnahme schon — `UX-27`, und der Eigentümer sieht sie vor dem Abschluss an — und **verlangte nichts über das, was die Aufnahme zeigt**. Am selben Tag über dem veröffentlichten Korpus gemessen: von den elf Begriffen der Geometrie, die in diesem Anhang gesucht wurden — abgeschnitten, überlappend, überläuft, Berührungsfläche, Mindestgröße, Bildschirmmaß und die übrigen — **null Vorkommen von jedem einzelnen**, und von ihren acht Entsprechungen in der Datenebene ebenfalls null. `CQ-18` deckt die grundlegende Zugänglichkeit und den Farbkontrast ab, und sie tut es **auf dem Elementbaum**: es gibt einen Knopf, er hat eine Beschriftung, er ist mit der Tastatur erreichbar. Wo jede Box gelandet ist und wie groß sie ist, sah niemand an, sodass ein vom Rand abgeschnittener Knopf, ein Modal, das das auszufüllende Feld verdeckt, zwei Elemente, die sich überlagern, und ein vier Pixel hoher Text die **gesamte** Leiter in Grün durchliefen.

**Warum sie eine Compuerta und kein Urteil ist, was sie überhaupt möglich macht.** Alles aus jener Liste, was **keine Meinung braucht**, kommt aus der bereits aufgelösten Geometrie — der Schnitt am Rand, die Überlagerung zwischen Elementen, die Größe unter einem erklärten Minimum — und ist deterministisch: es wird gemessen, nicht diskutiert. Der Teil, der tatsächlich Urteil ist — ob die Verteilung mitträgt, ob die Hierarchie sehen lässt, was wichtig ist —, ist `UX-30`, und er geht getrennt, genau damit diese hier **blockieren** kann. Den Schwellenwert der Mindestgröße und die Liste der Bildschirmmaße **erklärt der Eigentümer des Projekts, und die Methode erfindet keinen davon**: sie haben ihre drei Schwellenwert-Ids — `minimum_text_size`, `minimum_tap_target` und `screen_sizes` — aus dem Grund, den D-076 schon festgehalten hat, dass eine Regel, die sagt „er wird wie jeder Schwellenwert erklärt" und keine Schwellenwert-Id hat, das Fehlen eines Schlüssels zwei Dinge gleichzeitig bedeuten lässt; und nicht erklärt werden sie als nicht erklärter Schwellenwert berichtet, was nicht dasselbe ist wie erfüllt.

**Und sie nennt kein Werkzeug, was hier mehr kostete als in anderen Regeln.** Die Menge von außen schlägt mit Eigennamen einen Testbrowser vor, der die Bildschirme mit Sicht ansieht, und es wäre die erste Regel der Methode gewesen, die ein Produkt nennt (D-055). Der Satz sagt **was** geprüft wird — die aufgelöste Geometrie, wo jede Box gelandet ist und wie groß sie ist — und nicht womit; womit gemessen wird, gehört zum Adapter und ist illustrativ, genau wie die neun Schlüssel von `measured_by`.

**Und was diese Regel nicht verspricht, hier gesagt und nicht, wenn sie versagt.** Dass der Bildschirm gut ist. Sie misst, dass nichts abgeschnitten ist, dass nichts sich überlagert und dass nichts unter dem erklärten Minimum liegt, in den erklärten Maßen; ein Bildschirm kann seine vier Facetten erfüllen und verwirrend, hässlich oder nutzlos sein. Das ist `UX-30`, die warnt statt zu blockieren, und der Unterschied zwischen beiden ist die Grenze, die dieser Anhang in alle seine Abschnitte schreibt: die Zahl ist mechanisch, und was die Zahl nicht erreicht, beurteilt der Eigentümer.

#### Die vier Facetten von CQ-22

| id | Facette | Wortlaut |
|---|---|---|
| CQ-22.1 | Die Zahl gegen ihren Schwellenwert | Jede Zahl, die eine erklärte Anforderung regiert, kommt mit ihrem Schwellenwert daneben und mit ihrem Urteil —sie besteht oder sie besteht nicht—, und die, die nicht besteht, ist rot und nicht «gemessen». Die geschriebene Unmöglichkeit gilt weiter als Ausgang; die Stille nicht. |
| CQ-22.2 | Der Schwellenwert mit seiner Bedingung | Ein Schwellenwert erklärt die Bedingung, unter der er gilt —bei welchem Volumen, bei welcher Gleichzeitigkeit, in welcher Umgebung, über welchen Daten— und ein Schwellenwert ohne seine Bedingung wird als nicht erklärt gemeldet: dasselbe System besteht bei zwanzig Personen und fällt bei zweihundert, also gibt es ohne die Bedingung nichts, gegen das kontrastiert werden kann. Die Bedingung ist eine Entscheidung des Eigentümers und wird nicht angenommen. |
| CQ-22.3 | Die erklärte Abwesenheit schließt nicht | Eine Schutzvorrichtung, die die Methode verlangt und die nicht existiert, schließt ihren Schritt nicht dadurch, dass sie ehrlich erklärt wird. Der Unterschied zur geschriebenen Unmöglichkeit ist mechanisch: wenn das Fehlende die Zahl ist, genügt die Ehrlichkeit und die Messung bleibt offen; wenn das Fehlende die Schutzvorrichtung ist, fehlt keine Zahl —es fehlt der Weg zurück—, und das ist ein Rot mit seinem vorgelagerten Projekt. |
| CQ-22.4 | Jeder Eintrag mit seiner Entscheidung | Ein Inventar, das die Methode verlangt, schließt mit einer Entscheidung pro Eintrag —angenommen, eingeschränkt oder abgelehnt, mit wem und wann—, und nicht damit, dass die Liste existiert. Ein vollständiges Inventar, dessen Einträge niemand aufgelöst hat, ist dieselbe Messung, die niemand kontrastiert hat, in anderer Form. |

#### Die drei Facetten von CQ-23

| id | Facette | Wortlaut |
|---|---|---|
| CQ-23.1 | Später als die letzte Änderung | Ein Urteil ist später als die letzte Änderung, die das betrifft, was es misst, und es lief über dem Baum, der bleibt. Ein wahres und altes Grün liest sich genau wie ein geltendes; und ein Gate, das den endgültigen Baum ansieht und nur beim Veröffentlichen läuft, hinterlässt ein Grün mit Verfallsdatum, das niemand neu bestätigt. |
| CQ-23.2 | Die Ausgabe überlebt den Lauf | Jede Überprüfung, die länger dauern kann als der Zug, der sie gestartet hat, hinterlässt ihr Urteil dort, wo der nächste Zug es liest. Eine Ausgabe, die in der Antwort reist, stirbt mit ihr, und was verloren geht, ist nicht die Arbeit —die blieb—, sondern das Urteil, und nur dafür wurde gelaufen. |
| CQ-23.3 | Das Artefakt gehört zu dieser Arbeit | Von den Artefakten, mit denen ein Schritt schließt, ist mindestens eines in ihm geboren, und die Frage, die das entdeckt, wird von Hand und ohne Werkzeuge gestellt: welche Datei dieser Liste existierte nicht, bevor angefangen wurde? Wenn die Antwort «keine» ist, gehört das Grün einem anderen Schritt, und das Gate hat das falsche Artefakt richtig gemessen. |

#### Die zwei Facetten von CQ-24

| id | Facette | Wortlaut |
|---|---|---|
| CQ-24.1 | Die Tatsache schreibt das Feld | Ein verpflichtendes Feld, dessen Wert sich nicht aus der Tatsache ableitet, die es zu erfassen sagt, kann über sich selbst wahr und über die Tatsache falsch sein: es schreibt der Weg, der die Tatsache erzeugt, oder die Methode erklärt, dass dieses Feld nicht das Register der Tatsache ist, und sagt, welches es ist. Ein konstantes Feld, oder ein leeres, während die Tatsache geschieht, und in der Prosa daneben gezählt, hinterlässt eine Zählung, die man durch Lesen machen muss, und genau das sollte das Feld vermeiden. |
| CQ-24.2 | Das Register wird vor der Arbeit geboren | Ein Register, das auf der halben Strecke beginnt, kann für die vorige Strecke nicht antworten, und seine Null dort liest sich als «es ist nichts passiert». Es wird vor der Arbeit geboren, die es erfasst, oder die nach hinten geschriebenen Zeilen werden als solche markiert und die Strecke ohne Register wird als nicht erfasst gemeldet und niemals als saubere. |

#### Die vier Facetten von CQ-25

| id | Facette | Aussage |
|---|---|---|
| CQ-25.1 | Die Bytes, und von wo gefragt wurde | Der Abgleich läuft über das Netz gegen die veröffentlichte Adresse und vergleicht BYTES, keine Behauptungen. Die Sonde erklärt, von wo und als wer sie gefragt hat, denn was ausgeliefert wird, kann sich je nach Client, je nach Region und je nach Augenblick unterscheiden. |
| CQ-25.2 | Der Kalender, der gelaufen ist | Er läuft nach Kalender und nicht nur bei einem Commit, denn was die ausliefernde Seite hinzufügt oder wegnimmt, ändert sich ohne Commit. Der letzte Lauf trägt sein Datum, und ein fehlender oder alter Lauf ist rot. |
| CQ-25.3 | Die beiden Richtungen | Der Abgleich läuft in beide Richtungen: etwas Committetes, das nie ankommt, fällt, und eine erklärte Injektion, die nicht mehr da ist, fällt ebenso. |
| CQ-25.4 | Nicht haben nachsehen können | Nicht haben nachsehen können ist rot und niemals grün. Es ist CQ-19.1, angewandt auf diesen Abgleich, hier benannt, weil "die Adresse hat nicht geantwortet" sich wie "es wurde nichts hinzugefügt" liest. |


#### Die vier Facetten von CQ-26

| id | Facette | Satz |
|---|---|---|
| CQ-26.1 | Der Schnitt | Kein interaktives Element, und kein Text, den man lesen muss, um es zu benutzen, wird vom Bildschirmrand oder von einem Container abgeschnitten, der verbirgt, was übersteht. Was berichtet wird, trägt das Bildschirmmaß, in dem es auftrat, denn derselbe Entwurf passt in einer Breite und schneidet in einer anderen ab. |
| CQ-26.2 | Die Überlagerung | Kein interaktives Element wird von einem anderen oder von einer Schicht verdeckt, die man nicht schließen kann. Zwei Boxen, die sich überlagern, sind kein ästhetischer Fehler: sie sind eine Handlung, die nicht ausgeführt werden kann, und sie sehen für jede Prüfung, die den Elementbaum liest, genauso aus wie ein gesunder Bildschirm. |
| CQ-26.3 | Das Minimum erklärt das Projekt | Die Mindestgröße des sichtbaren Textes und die der Fläche, die man treffen muss, erklärt das Projekt, unter den Namen, die die Daten erklären, und die Methode erfindet keine davon. Nicht erklärt werden sie als nicht erklärter Schwellenwert berichtet — niemand hat sie angesehen — und niemals als erfüllt. |
| CQ-26.4 | Die Maße, in denen sie lief | Die Prüfung läuft in jedem der Bildschirmmaße, die das Projekt erklärt hat, und sagt, wie viele sie durchlaufen hat, neben wie vielen sie zu durchlaufen erwartete; ein Maß, das nicht gezeichnet werden konnte, ist rot und niemals grün. Das ist CQ-19.1 auf diese Prüfung angewandt, hier benannt, weil „ich konnte diesen Bildschirm nicht zeichnen" sich genauso liest wie „dieser Bildschirm ist in Ordnung". |

**Anfangsschweregrade (D-048).** Vom ersten Tag an blockieren die Regeln, die einen Prüfer haben und nicht von einem zu diskutierenden Schwellenwert abhängen: CQ-01 bis CQ-06, CQ-08, CQ-11 bis CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25 und CQ-26. CQ-09 blockiert, wo es echte Nutzer gibt, denn dort wird gemessen. Es warnen drei, und nur drei: CQ-07 (Typen), CQ-10 (Abhängigkeiten) und CQ-18 (Barrierefreiheit), weil sie verlangen, dass das Projekt zuerst kalibriert. Formatierer, Linter, Größe und Komplexität **werden nicht gelockert**: Stufe 9 blockiert sie heute bereits, und dies erweitert sie, ersetzt sie nicht; die geerbte Schuld wird mit einer erklärten Ausnahme oder mit der Grundlinie der Sperrklinke gelöst, niemals durch Senken des Schweregrads. Und CQ-12 und CQ-14 sind die beiden einzigen Regeln dieser Tabelle, die mit menschlichem und nicht mit maschinellem Rot blockieren: sie werden beim Abschluss des offenen Punktes geprüft und mit dem manuellen Fall vor Augen, genau wie UX-22 und UX-27, nicht bei jedem Commit. Kann das Projekt diesen Abschluss nicht tragen, sinkt die Regel per registrierter Entscheidung auf WARNT, nicht aus Vergessenheit.

**Adapter pro Frontend-Familie.** Ein Beispiel, wie Schicht 2 instanziiert wird (die Namen sind illustrativ; das Projekt wählt und schreibt sie):

| Konzept | Single-Page-Anwendung (React, Vue, Angular) | Server mit Templates | Natives Mobile | Kommandozeile |
|---|---|---|---|---|
| CQ-12 Domäne in der Ansicht | Lint-Regel über Größe und Abhängigkeiten von Komponenten + Prüfung | Prüfung des Controllers | Prüfung des View-Modells | Prüfung der Befehlsschicht |
| CQ-13 einziger Client | Generierung aus dem API-Vertrag | Einziger Dienst des Servers | Generierter Client | Einziger Client des SDK |
| CQ-15 Texte | Katalog + Regel, die sichtbare Literale verbietet | Katalog der Template-Engine | Ressourcenkatalog | Katalog |
| CQ-16 Kennungen | Deklarative Attribute pro Element | Kennungen im Markup | Kennungen der Barrierefreiheit | Stabile Ausgabe |
| CQ-17 Tokens | Tokens im Stylesheet, ohne freie Werte | Dasselbe | Dasselbe | Nicht anwendbar |
| CQ-18 Barrierefreiheit | Automatischer Analysator im Gate | Analysator über das erzeugte HTML | Analysator der Barrierefreiheit | Nicht anwendbar |

Was sich zwischen den Spalten ändert, ist das Werkzeug und der Schwellenwert. Was sich nicht ändert, ist die Aussage. Das macht die Heuristik agnostisch, ohne sie dekorativ zu machen.

## 5. Teil B — Benutzbarkeit

Sechs Familien. Die erste und die zweite sind die, die der Eigentümer ausdrücklich verlangt hat; die anderen drei gibt es, weil ohne sie die Gruppierung und die Profile genauso verfallen, nur langsamer. Die sechste entstand später, am 2026-10-27 (D-070), und sie ist von anderer Art: die ersten fünf betreffen die Bildschirmseite, die das System einer Person zeigt, und die sechste das Gespräch, in dem das System gebaut wird.

### B1 — Gruppierung nach funktionaler Konvergenz

Die Mutterregel: **eine Funktionalität wird nach dem gruppiert, was die Person zu tun gekommen ist, nicht nach dem Modul, aus dem sie stammt.** Der Code organisiert sich nach Entitäten („Rechnung", „Kunde", „Zahlung"); die Personen nicht. Niemand tritt ins System, um „Entitäten zu verwalten": man tritt ein, um zu kassieren, zu versenden, den Monat abzuschließen. Zeigt das Menü die Entitäten, wird die Person zur Übersetzerin. Das Menü *ist* die Arbeit.

| id | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|
| UX-01 | Jede Menügruppe wird mit einer Arbeit des Nutzers benannt (in seinem Wortschatz, mit dem Glossar des Projekts), niemals mit einem technischen Modul oder einer Datenentität. | Manueller Fall + Prüfung der Matrix | WARNT |
| UX-02 | Jede Funktionalität hat genau ein kanonisches Zuhause. Dient sie zwei Gruppen, wird ein Zuhause gewählt und aus der anderen verlinkt; der Eintrag wird nicht dupliziert. | Abfrage der Matrix | BLOCKIERT |
| UX-03 | Es gibt keine Waisen: jede erklärte Funktionalität ist vom Einstiegsbildschirm aus in nicht mehr als drei Schritten erreichbar. | Automatischer Routendurchlauf | BLOCKIERT |
| UX-04 | Die Größe einer Gruppe ist vernünftig: weniger als drei Funktionalitäten zeigt eine Gruppe, die keine war; mehr als sieben zeigt eine Schublade. | Abfrage der Matrix | WARNT |
| UX-05 | Jede Gruppe hat einen Einstiegsbildschirm, der sagt, was dort getan wird, und was die Hauptaktion ist. Es gibt keine Gruppen, die direkt in eine leere Tabelle öffnen. | Manueller Fall | WARNT |
| UX-06 | Abläufe, die die Person häufig macht, leben zusammen: wenn „eine Zahlung erfassen" und „das Konto des Kunden sehen" in derselben Sitzung genutzt werden, teilen sie die Gruppe. | Manueller Fall (Aufgabentest) | REGISTRIERT |
| UX-07 | Der Test des ersten Klicks: der Eigentümer nennt vor einer konkreten Aufgabe („wo kassierst du eine Zahlung?") einen Ort. Nennt er zwei, gibt es Duplizierung; nennt er keinen, gibt es eine Waise. Er läuft beim Abschluss jedes Blocks. | Manueller Fall | WARNT |

### B2 — Profile und pro Profil freigeschaltete Funktionalitäten

Hier liegt das Stück mit dem größten Ertrag, und der Grund ist ein ingenieurtechnischer, kein gestalterischer: **die Freischaltung wird einmal erklärt, in einer Matrix, und alles andere leitet sich aus ihr ab.** Heute ist der klassische Fehler, die Berechtigung dreimal zu schreiben (im Menü, im Routen-Guard und im Datenfilter) und dass die drei auseinanderlaufen. Mit der Matrix als einzigem Produzenten sind Menü, Routing, Serverberechtigungen und Testskripte Konsumenten, und die Produzenten/Konsumenten-Symmetrie, die die Methode bereits verlangt, wird von selbst prüfbar.

Die Matrix hat vier Spalten und eine Zeile pro Funktionalität: *Funktionalität*, *Zuhause* (die Gruppe aus B1), *Profile, die sie haben*, *Einstiegsroute*. Nichts weiter.

| id | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|
| UX-08 | Jede Funktionalität erklärt in der Matrix, welche Profile sie haben. Eine Funktionalität ohne Profil existiert nicht: entweder wird ihr ein Profil zugewiesen oder sie wird gelöscht. | Abfrage der Matrix | BLOCKIERT |
| UX-09 | Jedes erklärte Profil hat mindestens eine Funktionalität und einen eigenen Einstiegspunkt. Ein leeres Profil ist ein Profil, das beim Entwerfen niemand genutzt hat. | Abfrage der Matrix | BLOCKIERT |
| UX-10 | Die Navigation wird aus der Matrix erzeugt. Ein von Hand geschriebenes Menü ist ein Fehler, keine Abkürzung. | Gate (Suche) | BLOCKIERT |
| UX-11 | Verbergen ist nicht Schützen: jede Route prüft die Berechtigung auf der Serverseite, zusätzlich zum Verbergen des Eintrags. Die Adresse von Hand zu schreiben reicht nicht, um hineinzukommen. | End-to-End-Test | BLOCKIERT |
| UX-12 | Weder weniger noch mehr: pro Profil ist die Menge der erreichbaren Funktionalitäten genau die seiner Zeile in der Matrix. | End-to-End-Test pro Profil | BLOCKIERT |
| UX-13 | Die Ablehnung wird erklärt: tritt eine Person in eine Funktionalität ein, die ihr nicht zusteht, sieht sie eine Meldung, die sagt, warum, und an wen sie sich für den Zugang wenden soll. Niemals ein leerer Bildschirm, niemals eine graue Schaltfläche ohne Grund. | Manueller Fall | WARNT |
| UX-14 | Dieselbe Schaltfläche bedeutet für alle dasselbe: teilen zwei Profile die Beschriftung, teilen sie die Wirkung. Ändert sich die Wirkung je nach Profil, ändert sich die Beschriftung oder die Funktionalität wird in zwei geteilt. | Manueller Fall | WARNT |
| UX-15 | Auch die Daten werden pro Profil gefiltert: wer die Liste sieht, sieht die Zeilen, die ihm zustehen, nicht die vollständige Liste mit den im Browser versteckten Zeilen. | End-to-End-Test + Prüfung des Servers | BLOCKIERT |
| UX-16 | Die Matrix und das Benutzerhandbuch werden im selben offenen Punkt wie die Funktionalität aktualisiert. Eine neue Funktionalität ohne Zeile in der Matrix wird nicht geschlossen. | Abschluss des offenen Punktes | BLOCKIERT |

### B3 — Zustände, und was die Person sieht, wenn etwas fehlt

Die meisten Reklamationen von „es geht nicht" sind Bildschirmseiten, die nicht sagen konnten „es gibt nichts", „es lädt" oder „es ist fehlgeschlagen". Vier Zustände, immer, in jeder Liste und jeder Detailansicht.

| id | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|
| UX-17 | Jede Liste hat vier gelöste Zustände: mit Daten, leer, ladend und mit Fehler. Die leere unterscheidet „es gibt noch nichts" von „deine Suche hat nichts gefunden". | Manueller Fall + Prüfung | WARNT |
| UX-18 | Während etwas dauert, sieht man, dass es arbeitet, und man kann abbrechen, wenn es lange dauert. Eine Schaltfläche, die nichts antwortet, ist die Beschwerde Nummer eins. | Manueller Fall | WARNT |
| UX-19 | Der Fehler sagt, was passiert ist, was man tun kann, und löscht nicht das Eingetragene. Weder ein technischer Code allein noch ein „es ist ein Fehler aufgetreten". | Manueller Fall | WARNT |

### B4 — Aktionen und Fehler

| id | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|
| UX-20 | Eine Bildschirmseite hat eine offensichtliche Hauptaktion; der Rest ist sekundär und sieht so aus. | Manueller Fall | WARNT |
| UX-21 | Jede destruktive Aktion verlangt eine Bestätigung, die das betroffene Objekt nennt, und wo es möglich ist, wird sie rückgängig gemacht statt bestätigt. | Manueller Fall | WARNT |
| UX-22 | Ein fehlschlagendes Formular behält das Eingetragene und markiert das problematische Feld an der Stelle des Feldes. | Manueller Fall | BLOCKIERT |
| UX-23 | Keine Aktion lässt die Bildschirmseite ohne Ausweg: nach dem Speichern, Löschen oder Abbrechen weiß die Person, wo sie geblieben ist und wie es weitergeht. | Manueller Fall | WARNT |

### B5 — Sprache und Barrierefreiheit

| id | Aussage | Geprüft durch | Schweregrad |
|---|---|---|---|
| UX-24 | Die Oberfläche spricht die Sprache des Glossars des Projekts: dasselbe Objekt heißt gleich auf der Bildschirmseite, im Handbuch und in der E-Mail. Ein Synonym ist ein Defekt. | Manueller Fall + Prüfung | WARNT |
| UX-25 | Alles ist ohne Maus und mit Screenreader in den Hauptabläufen machbar; der Fokus ist immer sichtbar und bleibt nicht gefangen. | Gate (CQ-18) + manueller Fall | WARNT |
| UX-26 | Zustände werden nicht nur durch Farbe mitgeteilt; jedes informative Bild hat Alternativtext; die Texte sind bei normaler Größe ohne Zoom lesbar. | Gate (CQ-18) | WARNT |
| UX-27 | Jeder offene Punkt, der eine Bildschirmseite berührt, liefert den echten Screenshot der Testumgebung, und der Eigentümer sieht ihn an, bevor geschlossen wird. Der Screenshot ist weder optional noch ein Mockup. | Abschluss des offenen Punktes | BLOCKIERT |
| UX-30 | Von der Aufnahme, die UX-27 verlangt, bleibt ein **schriftlicher Nachweis**: wer angesehen hat, in welchen Bildschirmmaßen, an welchem Datum und was er gesagt hat — und was er gesagt hat, ist ein Urteil, das benennt, was nicht mitträgt, und kein Lobabsatz. Das Kriterium, das die Methode für den Blick auf die Verteilung **vorschlägt**, ist der goldene Schnitt, und dass die Größe jedes Elements seiner visuellen Bedeutung folgt; es ist ein Vorschlag und keine Forderung, also ist ein Abweichen davon kein Befund. Niemand kann prüfen, ob ein Urteil richtig war: geprüft wird, dass das Urteil **existiert**, mit seinem Verfasser und seinem Datum, denn ein Blick, der nicht schriftlich blieb, ist von einem nicht zu unterscheiden, der nie geschah. | Durchsicht des Eigentümers beim Abschluss des Pendenzpunkts | WARNT |

**Der Blick auf den Bildschirm, erklärt und nicht simuliert (D-097).** UX-30 kam am 2026-11-28 hinzu, am selben Tag und aus demselben Vergleich wie CQ-26, und sie ist deren nicht mechanische Hälfte. Die Forderung von außen verlangte zu bewerten, ob die Verteilung und die Zugänglichkeit für einen Menschen „gut sind". Der messbare Teil ist `CQ-26`; dieser hier — ob die Verteilung mitträgt, ob die visuelle Hierarchie sehen lässt, was das Wichtige ist, ob das Ganze benutzbar ist — **ist nicht mechanisch, und kein Test kann ihn prüfen**. Bis zu jenem Tag erklärte der Anhang in seinem Abschnitt 9, dass der Blick auf die Aufnahme menschlich ist, und damit war es zu Ende: es wurde nicht verlangt, dass dieser Blick schriftlich bleibt, noch wer angesehen hat, noch mit welchen Bildschirmmaßen, noch was er gesagt hat. Der Präzedenzfall der Form ist ein eigener und lebt in diesem Repositorium: `docs/REVISION_SEMANTICA_INTERFAZ.md` beginnt damit zu sagen, dass die Durchsicht ein Modell gemacht hat, **und sagt es oben, weil es ändert, wie sie gelesen wird**. Die Regel verlangt nicht, dass irgendwer gut urteilt; sie verlangt, dass schriftlich bleibt, **wer angesehen hat, mit welchen Maßen, an welchem Datum und was er gesagt hat**. Was eine Maschine ansieht, ist die Erklärung, und die Wahrheit der Erklärung entscheidet ein lesender Mensch: dieselbe Grenze wie D-078, D-087, D-089 und D-095.

**Das Kriterium ist das des Eigentümers, und es kam vorgeschlagen und nicht verpflichtend hinzu.** Die Worte sind seine, vom 2026-11-28: *goldener Schnitt in der Verteilung der Elemente*, und *Größe entsprechend seiner visuellen Bedeutung*. Und der Satz, der die Regel definiert, ist der dritte, den er schickte: *vorgeschlagen, nicht verpflichtend*. Darum lebt das Kriterium in der Datenebene als ein Wert, den der Anhang **anbietet** — `layout_proportion`, mit derselben Form wie die Zeilengrenze pro Datei von `CQ-03`, die bei dreihundert beginnt und die das Projekt ändern kann — und nicht als Schwellenwert, den der Eigentümer beantworten muss. Vom goldenen Schnitt abzuweichen **ist kein Befund**: was die Regel verlangt, ist, dass der Blick schriftlich bleibt, und das vorgeschlagene Kriterium ist das, was diesem Blick etwas gibt, wogegen er schauen kann, statt ihn bei „gefällt mir" und „gefällt mir nicht" zu lassen.

**Sie warnt und bleibt außerhalb des Prozentsatzes der Anzeigetafel.** Aus demselben Grund wie UX-28 und UX-29: keine Prüfung kann prüfen, ob ein Urteil richtig ist, und eine Regel, die man durch das Schreiben eines Absatzes erfüllt, in die Punktzahl zu zählen, erzeugt eine Zahl, die halb Messung und halb Meinung ist, was genau das ist, was D-047 nicht zu tun beschloss. Und es ist in den Daten erklärt, nicht nur in dieser Prosa.

#### Die vier Facetten von UX-30

| id | Facette | Satz |
|---|---|---|
| UX-30.1 | Der Blick bleibt schriftlich | Von den Bildschirmen, die ein Block berührt, bleibt ein schriftlicher Nachweis, wer angesehen hat, in welchen Bildschirmmaßen, an welchem Datum und was er gesagt hat. Ein Blick, der nicht schriftlich blieb, ist von einem nicht zu unterscheiden, der nie geschah, und der nächste Block hat keine Möglichkeit zu wissen, ob ihn jemand getan hat. |
| UX-30.2 | Wer angesehen hat, wird oben gesagt | War der, der angesehen hat, ein Modell und kein Mensch, sagt der Nachweis es am Anfang und nicht am Ende, denn es ändert, wie alles Folgende gelesen wird. Eine Durchsicht, die nicht erklärt, wer sie gemacht hat, liest sich, als hätte sie ein Mensch gemacht. |
| UX-30.3 | Das Urteil benennt, was nicht mitträgt | Was der Blick schriftlich hinterlässt, ist ein Urteil — es trägt mit oder es trägt nicht mit — und es benennt den Bildschirm und den Teil, der nicht mitträgt. Ein Absatz, der sagt, dass alles gut aussieht, erfüllt die Form und berichtet nichts, was dieselbe Falle ist, die CQ-22.4 für Inventare beschreibt. |
| UX-30.4 | Das Kriterium ist vorgeschlagen, und das wird gesagt | Das Kriterium, das die Methode vorschlägt, ist der goldene Schnitt in der Verteilung der Elemente und die Größe jedes Elements entsprechend seiner visuellen Bedeutung, und es wird ALS Vorschlag veröffentlicht: das Projekt kann ein anderes Kriterium oder keines erklären, und vom vorgeschlagenen abzuweichen ist kein Befund. Ein Vorschlag, der als Forderung berichtet wird, macht aus einem Entwurfskriterium eine Compuerta, die niemand verteidigen kann. |

### B6 — Die Frage an den Eigentümer

Die Methode befiehlt dem Modell in mehr als der Hälfte ihrer Prompts zu **fragen**: zweiundzwanzig Mal, in fünfzehn der siebenundzwanzig Dateien des veröffentlichten Korpus. Und bis zum 2026-10-27 sagte sie nirgends, **wie man fragt**, also blieb die Form der Improvisation überlassen und der Eigentümer bekam die Frage lose: ohne die Daten, die sie rechtfertigen, ohne Optionen und ohne Empfehlung. Es ist dieselbe Asymmetrie, die Stufe 11 verfolgt -- etwas auf der einen Seite gefordert und auf der anderen nicht definiert -- in der teuersten Richtung: hin zur Person, die entscheidet. Die Methode hat das schon zweimal getan: Stufe 8 gab sich nicht mit "zeig mir das Rot" zufrieden und definierte, was ein Beleg ist; Stufe 12 gab sich nicht mit "berichte" zufrieden und trennte Geprüftes von Geglaubtem.

| id | Aussage | Prüft | Schwere |
|---|---|---|---|
| UX-28 | Wenn der Agent eine Entscheidung des Eigentümers braucht, kommt die Frage mit ihren vier Teilen und in dieser Reihenfolge: die Daten, die sie nötig machen, aufgelistet; ein Absatz von höchstens fünf Zeilen, der sie verbindet und die Frage sichtbar macht; die Frage mit ihren möglichen Antworten durchnummeriert; und die Empfehlung des Agenten. Und in der technischen Tiefe, die das Projekt erklärt hat. Eine lose Frage überlässt dem Eigentümer die Arbeit, zu rekonstruieren, warum sie ihm gestellt wird. | Prüfung des Eigentümers beim Abschluss | WARNT |
| UX-29 | Wenn der Agent nicht zwischen Wegen wählen muss, die es schon gibt, sondern **herausfinden** muss — was dem Benutzer dient, oder welche Form der Entwurf annehmen muss —, kommt die Frage offen: ohne geschlossene Liste von Antworten, indem sie benennt, was man noch nicht weiß, und dazu einlädt, darüber zu sprechen, was für die Benutzer der Anwendung das Beste ist. Die Liste würde der schreiben, der es noch nicht weiß, und die Antwort, die niemand genannt hat, kommt nie an. UX-28 regelt die Frage, die entscheidet; diese regelt die, die herausfindet, und im Zweifel zwischen beiden ist die Frage eine, die herausfindet. | Prüfung des Eigentümers beim Abschluss | WARNT |

**Die drei Tiefenstufen und woher sie kommen.** Das Projekt erklärt eine und der Agent spricht auf dieser Stufe: `beginner` (Alltagssprache, am Ergebnis orientiert, ohne Dateinamen und ohne Jargon), `decision_maker` (gemessene Zahlen und Folgen, ohne Dateipfade: die, die die Methode als Default nutzt) und `technical` (Datei, Zeile und Befehl). Sie wurden nicht für diese Regel erfunden: die Anfängerstufe ist schon die Form der ganzen Methode (D-025). Der Name des Parameters und die drei Werte leben auf der Datenebene, in `project_config.communication_depth`, weil das ist, was ein konsumierendes Werkzeug lesen muss, ohne zu raten.

**Was diese Regel nicht verspricht.** Ein Gate kann prüfen, dass die Klausel in den zweiundsiebzig Prompts und in den acht Sprachen steht -- und es tut es; kein Test kann prüfen, dass eine konkrete Frage, die ein Modell an einem Dienstag geschrieben hat, ihre vier Teile hat. Das beurteilt der Eigentümer, und darum warnt die Regel und blockiert nicht. Eine Regel, die blockiert und die niemand prüfen kann, ist schlimmer als eine Regel, die warnt: es ist dieselbe erklärte Einschränkung, die CQ-12 und CQ-14 schon haben.


**Die Frage, die entscheidet, und die Frage, die herausfindet (D-096).** UX-29 kam am 2026-11-28 herein, und der Eigentümer hat sie verlangt; es lohnt zu sagen, woher sie kommt, denn sie kommt nicht aus einem System, das versagt hat: sie kommt aus dem Abgleich der Methode gegen einen Satz Regeln von außerhalb, den der Eigentümer gebracht hat, und eine dieser Regeln verlangt das Gegenteil von dem, was UX-28 verlangt — dass keine Antwort eine Wahl zwischen a, b und c ist, und dass das Gespräch dazu einlädt, darüber zu sprechen, was für die Benutzer der Anwendung das Beste ist. Der Zusammenstoß ist echt und ist in `PND-130` gemessen. Der Ausweg war nicht, eine der beiden zu wählen: er war zu sehen, dass es **zwei verschiedene Fragen** sind und dass die Methode nur eine davon aufgeschrieben hatte. Wenn zwischen Wegen zu wählen ist, die es schon gibt, spart Aufzählen dem Eigentümer Zeit, und dafür gibt es UX-28 und deshalb funktioniert sie. Wenn herauszufinden ist, was dem Benutzer dient, ist Aufzählen der Fehler, und der Schaden ist still, was das Schlimmste ist, was er sein kann: der Agent fabriziert drei plausible Optionen, das Gespräch fühlt sich effizient und geordnet an, und die vierte Antwort — die, die der Eigentümer im Kopf hatte und die niemand genannt hat — kommt nie an, weil die Liste der geschrieben hat, der es noch nicht weiß.

**Und der Text von UX-28 wurde nicht angetastet.** Das ist Absicht und das ist D-061: eine Entscheidung trägt die Worte ihres Tages. UX-28 bleibt auf die Frage, die entscheidet, **begrenzt**, und was sie begrenzt, ist UX-29, die es in ihrer eigenen Aussage sagt; UX-28 umzuschreiben, um ihr das Wort „Entscheidung“ hinzuzufügen, hätte bedeutet, eine Entscheidung zu redigieren, damit sie aussieht, als hätte sie immer gesagt, was wir heute wissen. Was sich mit einer neuen Regel ändert, ist der Katalog, nicht die Geschichte des Katalogs.

**Die drei Facetten, die der Eigentümer hinzugefügt hat, während dies geschrieben wurde, mit seinem Grund.** `UX-29.3` ist seine und sie betrifft den Entwurf: der Entwurf muss **seinen Raum für nicht aufgezählte Rede** vor jeder Option haben, denn die Form dessen, was gebaut werden soll, wird besprochen und nicht aus einer Liste gewählt. Und `UX-29.4` und `UX-29.5` kommen aus etwas, das der Eigentümer in seiner eigenen Praxis gemessen hat: in bestimmten Entwürfen kann der Agent die Entwurfsregeln auf niedriger Ebene **nicht allein erkennen** — die, die der Entwurf nicht ausspricht und die der Agent mit seinem eigenen Urteil auffüllt —, also muss die Erhebung intensiv sein und direkt fragen, ob der Bestellende ein Spezialist ist, der Regeln modellieren kann, die der Agent nicht kennt. Die beiden Facetten sind die zwei Seiten davon: erklären, was geschlossen werden soll und woher es kommt (`UX-29.4`), und die Regel, die der Spezialist diktiert, als gegeben aufschreiben (`UX-29.5`), denn der Agent kann nicht wissen, was er nicht weiß, und eine Schlussfolgerung, die niemand gesehen hat, ist von einer Anforderung, die jemand gegeben hat, nicht zu unterscheiden.

**Was diese Regel nicht verspricht, hier gesagt und nicht erst, wenn sie fällt.** Dasselbe wie UX-28 und aus demselben Grund: ein Tor kann verlangen, dass die Klausel in den Prompts der acht Sprachen steht, und keine Prüfung kann eine konkrete Frage ansehen und sagen, ob sie herausfand oder entschied. Das beurteilt der Eigentümer beim Abschluss, deshalb warnt sie und blockiert nicht, und deshalb bleibt sie außerhalb des Prozentsatzes der Anzeigetafel, zusammen mit allem anderen, das nur ein Mensch beurteilen kann.

#### Die fünf Facetten von UX-29

| id | Facette | Aussage |
|---|---|---|
| UX-29.1 | Die geschlossene Liste | Eine Frage, die herausfindet, kommt nicht mit ihren möglichen Antworten durchnummeriert, denn die Liste schreibt der, der es noch nicht weiß, und die Antwort, die niemand genannt hat, kommt nie an. |
| UX-29.2 | Die offene Frage | Sie kommt, indem sie benennt, was man nicht weiß und warum man es wissen muss, eine Sache auf einmal, und sie lädt dazu ein, darüber zu sprechen, was für die Benutzer der Anwendung das Beste ist. |
| UX-29.3 | Auch der Entwurf wird besprochen | Der Entwurf hat seinen Raum für nicht aufgezählte Rede vor jeder Option: die Form dessen, was gebaut werden soll, wird besprochen und nicht aus einer Liste gewählt. |
| UX-29.4 | Die erklärte Schlussfolgerung | Bevor der Agent eine Entwurfsregel, die der Entwurf nicht ausspricht, mit seinem eigenen Urteil auffüllt, erklärt er, was er schließen will und woher er es nimmt, damit der, der bestellt, es korrigieren kann, bevor darauf gebaut wird. |
| UX-29.5 | Wer bestellt, kann mehr wissen als der Agent | Die Erhebung des Entwurfs ist intensiv und fragt direkt, ob der Bestellende eigene Entwurfsregeln auf niedriger Ebene hat; wenn er sie hat, werden sie als gegeben aufgeschrieben und nicht gegen das Urteil des Agenten diskutiert, denn der Agent kann nicht wissen, was er nicht weiß. |

## 6. Wo es einhakt, und welche Artefakte entstehen

Der Anhang erfindet keine neuen Stufen: er hängt sich an die, die es gibt. Das vermeidet doppelte Gates und vermeidet das übliche Schicksal von Benutzbarkeitslisten, nämlich einmal gelesen zu werden.

**Wo er hingehört (D-043).** Er ist querliegend zu den vier Abschnitten, mit dem Hauptgewicht im Konstruktionszyklus (Stufen 5 bis 12), wo entschieden und gebaut wird. Er ist keine eigene Stufe: eine numerierte Stufe würde die Leiter umnumerieren, die Schrittanzahl verändern und den Anhang der Pflichtübersetzung der Verträge in die acht Sprachen unterwerfen, bevor die Konstruktion grün durchlaufen kann, ohne ein Gate hinzuzufügen, das der Zyklus nicht schon hat.

**Wie er einhakt (D-044).** Eine kanonische Quelle, fünf Anker und zwei vorherige Eingänge. Der Text der Regeln lebt nur hier und die Prompts zitieren ihn; sie kopieren ihn niemals. Die Regeln in die acht Prompts des Zyklus zu wiederholen verwässert sie (sie konkurrieren mit der eigenen Arbeit jeder Stufe und der Agent befolgt sie jedes Mal anders), leitet sie ab (zwei Kopien desselben Textes entkoppeln sich von selbst, was genau das Antimuster ist, das Stufe 11 verfolgt) und macht sie nicht querliegender: querliegend wird eine Regel dadurch, dass jeder Block durch dasselbe Gate geht, nicht dadurch, dass die Regel überall geschrieben steht.

**Die einzige Regel, die doch in den Prompt kommt, und warum (D-070).** UX-28 ist die geschriebene Ausnahme zum Obigen, und es lohnt zu sagen, wie sie sich von den übrigen unterscheidet: jene sind Forderungen an **das System, das gebaut wird**, und das Gate misst sie an Artefakten, die das Projekt geschrieben hinterlässt; UX-28 ist eine Forderung an **das Gespräch, in dem gebaut wird**, und die einzige Möglichkeit, dass das Modell sie befolgt, ist, dass sie in dem steht, was das Modell liest. Sie kommt eng hinein -- sie nennt die vier Teile und den Parameter, und nichts weiter -- in einer einzigen englischen Fassung, identisch in den acht Sprachen. Was diese Ausnahme **nicht** erlaubt, ist, irgendeine der anderen zu kopieren: das Argument von D-044 steht ganz für alles, was ein Gate ansehen kann.

**Und seit dem 2026-11-28 sind es zwei, und die Ausnahme gehört einer Klasse und nicht einer Regel (D-096).** UX-29 kommt mit demselben Argument in den Prompt, mit dem UX-28 hineinkam, und es ist besser, es so zu sagen, als jedes Mal eine Ausnahme hinzuzufügen: was die Ausnahme abdeckt, ist nicht „UX-28“, sondern **die Regeln über das Gespräch**, also die, die kein Tor an einem Artefakt messen kann, weil ihr einziger Ort des Gehorsams das ist, was das Modell liest. Die übrigen bleiben draußen, ganz: das Argument von D-044 gilt vollständig für alles, was ein Tor ansehen kann, und diese Notiz erlaubt nicht, irgendeine Regel über das System in den Prompt zu kopieren. Beide Klauseln kommen begrenzt herein — jede nennt ihre Regel und was ihre Regel von der Form der Frage verlangt, und nichts weiter — und die vollständige Aussage beider lebt weiter nur einmal, hier.

| Moment | Was hinzukommt | Warum dort |
|---|---|---|
| **Vorheriger Eingang 1** — Definition des Geltungsbereichs | Das Glossar des Nutzers, in `docs/GLOSSARY.md` | Ohne Glossar haben UX-01 und UX-24 nichts, wogegen sie vergleichen könnten. |
| **Vorheriger Eingang 2** — Definition des Geltungsbereichs | Die Liste der Profile, in `docs/PROFILES.md` | Ohne die Liste wird die Matrix aus B2 in Stufe 5 erfunden, und alles, was aus ihr abgeleitet wird, entsteht ohne Grundlage. |
| **Anker 1** — Stufe 5 (der Plan) | Jeder offene Punkt, der eine Bildschirmseite berührt, erklärt drei Dinge: zu welcher Konvergenzgruppe er gehört (B1), welche Profile sie haben und welche Abnahmekriterien profilbezogen sind („gegeben das Profil X, die Person kann Y tun und kann Z nicht tun"). Ohne diese Erklärung besteht der offene Punkt die Stufe nicht. | Hier *entstehen* die Gruppierung und die Profile: das sind Planungsentscheidungen, keine Codeentscheidungen. Es ist der Anker mit dem größten Ertrag und der, den es heute nicht gibt. |
| **Anker 2** — Stufe 8 (Tests in Rot) | Die Matrix wird zu einem Test, der zuerst fehlschlagen muss: pro Profil das Erreichbare gegen seine Zeile (UX-11, UX-12, UX-15). | Ohne das ist die Matrix ein Dokument, das niemand ansieht. |
| **Anker 3** — Stufe 9 (Qualität) | Der vollständige CQ-Katalog mit seinem Adapter und seinen erklärten Schwellenwerten; `docs/CODE_QUALITY.md` berichtet pro Regel, nicht als einzelne Zahl. Und die Matrix als Gate (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | Es ist der einzige Ort, an dem der Text wörtlich als Direktive eintritt, und es ist das Gate, das in jedem Block mit Sperrklinke läuft. |
| **Anker 4** — Stufe 10 (manuelle Fälle) | Jeder Fall wird **einmal pro betroffenem Profil** ausgeführt, abgeleitet aus der Matrix und nicht von Hand geschrieben. Ein mit einem einzigen Profil ausgeführter Fall zählt nicht als ausgeführt. | Die manuellen Fälle sind die einzige menschliche Prüfung der Methode; werden sie nicht pro Profil geöffnet, wird die Hälfte von B2 nie angesehen. |
| **Anker 5** — Stufe 12 (Prüfung und ehrlicher Bericht) | Der Bericht sagt, was gemessen wurde, was bei „warnt" blieb und welche Regel abgeschaltet ist, mit ihrer Begründung, ihrem Genehmiger und ihrem Datum der Überprüfung. | Null stiller Schaden: eine abgeschaltete Gruppe kann nicht als erfüllt gelesen werden. |
| Benutzerhandbuch | Wird nach den Gruppen von B1 gegliedert und erklärt pro Gruppe, welche Profile hineingehen. | Handbuch und Menü werden mit denselben Worten benannt, sonst bricht das Glossar. |
| Abschluss jedes Blocks | Test des ersten Klicks (UX-07), Screenshot der echten Umgebung (UX-27), der schriftliche Nachweis des Blicks (UX-30) und die beiden End-to-End-Tests der Matrix. | Es sind die drei Prüfungen, die sich nicht automatisieren lassen. |

**Stand (D-049).** Die fünf Anker sind eingehängt: der Eröffnungs-Prompt der Stufen 5, 8, 9, 10 und 12 zitiert diesen Anhang in den acht Sprachen, mit einer einzigen englischen Formulierung, die in allen identisch ist, und ihrer lokalen Übersetzung daneben. Das Dokument wird auf der Website mit dem Rest der Methode in den acht Sprachen veröffentlicht, und seine beiden Prompts sind als Vertrag `anexo-h` in `docs/html/api/prompts.json` eingetreten: von dort vergleicht `build/prompts.mjs` sie byte-identisch in allen acht, sonst schlägt der Build fehl.

Die Stufen 6, 7 und 11 erhalten höchstens eine Zeile: die 6 registriert bereits Schwellenwerte und Ausnahmen als Entscheidungen (es ist der natürliche Ort der erklärten Ausnahme), und die 11 ist die, in der der Fall der viermal geschriebenen Matrix mit voller Wucht eintritt. Ihnen wird kein eigener Text hinzugefügt, um sie nicht zu verwässern.

Drei Artefakte, alle in `docs/`: `CODE_QUALITY.md` (erweitert), `USABILITY.md` (neu, mit dem Ergebnis pro Regel und den erklärten Ausnahmen) und `PROFILE_MATRIX.md` (die Matrix, die zugleich Dokument und Quelle des Menüs ist).

## 7. Konfiguration

Eine einzige Datei pro Projekt erklärt Schicht 2 und Schicht 3. Beispiel mit der vorgeschlagenen Form, nicht mit endgültigen Werten:

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "measured_by": {
    "format": "prettier",
    "lint": "eslint",
    "types": "tsc",
    "complexity": "eslint-complexity",
    "duplication": "jscpd",
    "dead": "knip",
    "coverage": "vitest-coverage",
    "mutation": "stryker",
    "accessibility": "axe-core"
  },
  "tools": {
    "eslint": "9.12.0",
    "vitest": "2.1.3",
    "stryker": "8.6.0"
  },
  "thresholds": {
    "lines_per_file": 300,
    "lines_per_function": 40,
    "paths_per_function": 10,
    "minimum_coverage": 0,
    "mutation_target": 0,
    "end_users_outside_the_organisation": false,
    "acceptable_data_loss_window": "1h",
    "minimum_text_size": 14,
    "minimum_tap_target": 44,
    "screen_sizes": ["360x640", "1440x900"],
    "layout_proportion": "golden_ratio"
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "geerbter druckbarer Bericht, ohne Tokens",
      "authorized_by": "Eigentuemer",
      "review_date": "2027-01-31"
    }
  ]
}
```

**Die Schlüssel dieser Datei sind Datenebene und werden nicht übersetzt** (D-051, D-075): auf Englisch, in reinem ASCII, mit genau dem Namen, den die Daten erklären —die acht der ersten Ebene, die vier des Abschaltvermerks (`gates/schema.json#project_config`) und die Schwellenwert-Kennungen (`gates/adapters.json`)— und **identisch in den acht Sprachen**. In der Sprache des Lesers stehen die **Werte**, die ein Mensch schreibt: die Begründung einer Abschaltung etwa. Gemessen geschrieben am 2026-10-29: bis zu diesem Tag trug das Beispiel die Schlüssel übersetzt —vier verschiedene Vokabulare in den acht Sprachen und siebenundachtzig Namen für vierundzwanzig Plätze— und eine Abschaltung, so geschrieben, wie das Beispiel sie lehrte, kam **grün** durch das Gate der Methode selbst, mit abgeschalteter Regel und ohne dass der Vier-Felder-Vermerk aus D-046 je angesehen wurde, denn das Gate liest `switched_off` und das Beispiel sagte `exceptions`. `build/claves_configuracion.mjs` verlangt es jetzt.

Die neun Schlüssel innerhalb von `measured_by` sind die einzigen **illustrativen**, und das ist eine Entscheidung und kein Versehen: die Methode **deckt nicht ab, womit jede Regel gemessen wird**; das bleibt dem Urteil dessen überlassen, der misst (Entscheidung des Eigentümers, 2026-10-29). Und `end_users_outside_the_organisation` ist der Schwellenwert der Eskalation von CQ-18 (D-048, D-076): auf `true` sperrt die Regel, auf `false` ist die Eskalation **abgelehnt und vermerkt**, und ohne Erklärung wird sie als nicht erklärter Schwellenwert gemeldet —das heißt «Eskalation offen, niemand hat hingesehen» und nicht dasselbe wie abgelehnt—. `real_users` wird dafür nicht benutzt: ein internes Werkzeug kann zweihundert echte Nutzer haben und keinen außerhalb der Organisation. Und `acceptable_data_loss_window` ist der Schwellenwert von `CQ-22` für die Zerstörungs- und Wiederherstellungsprobe von Schritt 20 (D-089): es ist der Zeitraum des Datenverlusts, den der Eigentümer als annehmbar erklärt, und **er antwortet darauf, nicht die Methode und nicht der Agent**. Der Wert des Beispiels ist illustrativ wie alle oben; nicht illustrativ ist, dass ohne diese Antwort die Taktung der Sicherung gegen nichts kontrastiert werden kann —eine Kopie pro Stunde, eine pro Tag und keine sind gleich gut vertretbar— und das Gate meldet es als nicht erklärten Schwellenwert.

Und die letzten vier gehören zu den zwei Regeln der Geometrie (D-097). `minimum_text_size`, `minimum_tap_target` und `screen_sizes` sind die von `CQ-26`: die Mindestgröße des sichtbaren Textes, die der Fläche, die man treffen muss, und die Bildschirmmaße, in denen die Prüfung läuft — die außerdem ihr Nenner sind, denn ein Maß, das nicht gezeichnet werden konnte, ist rot und niemals grün. **Alle drei erklärt der Eigentümer, und die Methode erfindet keinen davon**: sie hängen vom Medium ab, von der Entfernung, aus der der Bildschirm gelesen wird, und davon, wer ihn benutzt, und nicht erklärt werden sie als nicht erklärter Schwellenwert berichtet. `layout_proportion` unterscheidet sich von allen oben, und das sollte gesagt werden: es ist der einzige Wert dieser Liste, den der Anhang **vorschlägt**, statt nach ihm zu fragen — der goldene Schnitt in der Verteilung, mit der Größe jedes Elements entsprechend seiner visuellen Bedeutung — und er wird **als Vorschlag** veröffentlicht, was der Eigentümer an dem Tag entschied, an dem `UX-30` hinzukam. Das Projekt kann eine andere Proportion oder keine erklären, und vom vorgeschlagenen abzuweichen ist kein Befund.

`communication_depth` ist der Parameter von UX-28 und nimmt einen von drei Werten -- `beginner`, `decision_maker`, `technical`. Erklärt das Projekt ihn nicht, nutzt der Agent `decision_maker` und sagt es: der Default wird erklärt, nicht geraten.

Die beiden Nullen sind absichtlich und sind der Teil, der zählt: die Mindestabdeckung setzt die Sperrklinke mit dem Gemessenen, und das Mutationsziel setzt der Eigentümer, wenn das Projekt Nutzer hat. Stehen sie auf null und hat sie niemand erklärt, meldet das Gate sie als nicht erklärten Schwellenwert, statt ihn zu erfinden.

## 8. Die beiden Bausteine in der Form, die die Methode nutzt

**Codequalität.**

> Set up and maintain the code-quality gate for this project, configured for its frontend family. The core rules are the same in every project; what changes is how each one is measured and at which threshold. Install one formatter and one linter with a single shared configuration; enforce size limits per file and per function, complexity per function, duplication, dead code, declared-and-used dependencies, type checking where the language allows it, coverage with a ratchet, and secret scanning. Where the project has real users, add mutation testing scoped to the changed lines and record the score per block. Then extend the gate to the frontend itself: no business rule inside a screen, one typed client for every server call, one home for shared state, no user-visible string outside the translation catalogue, a stable identifier and role on every interactive element, styling only through tokens, and automatic basic accessibility checks. Every rule has a stable id, a severity (blocks, warns, records) and a named verifier. Thresholds and exceptions are declared by the owner in one configuration file; a rule switched off without a written exception is a gate failure, not a decision. Report the result per rule in `docs/CODE_QUALITY.md`, not as a single number.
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

> [de]
> Richte das Codequalitäts-Gate dieses Projekts ein und halte es instand, konfiguriert für seine Frontend-Familie. Die Regeln des Kerns sind in jedem Projekt dieselben; was sich ändert, ist womit jede gemessen wird und mit welchem Schwellenwert. Installiere einen einzigen Formatierer und einen einzigen Linter mit gemeinsamer Konfiguration; erzwinge Größengrenzen pro Datei und pro Funktion, Komplexität pro Funktion, Duplizierung, toten Code, deklarierte und genutzte Abhängigkeiten, Typprüfung wo die Sprache es erlaubt, Abdeckung mit Sperrklinke und Secret-Scanning. Wo das Projekt echte Nutzer hat, füge Mutationstests beschränkt auf die geänderten Zeilen hinzu und registriere den Wert pro Block. Erweitere danach das Gate auf die Front: keine Geschäftsregel innerhalb einer Bildschirmseite, ein einziger typisierter Client für jeden Serveraufruf, ein einziger Ort für den geteilten Zustand, kein sichtbarer Text außerhalb des Übersetzungskatalogs, stabile Kennung und Rolle an jedem interaktiven Element, Stile nur über Tokens und automatische Prüfung der grundlegenden Barrierefreiheit. Jede Regel hat eine stabile Kennung, einen Schweregrad (blockiert, warnt, registriert) und einen benannten Prüfer. Die Schwellenwerte und die Ausnahmen erklärt der Eigentümer in einer Konfigurationsdatei; eine abgeschaltete Regel ohne schriftliche Ausnahme ist ein Fehler des Gates, keine Entscheidung. Berichte das Ergebnis pro Regel in `docs/CODE_QUALITY.md`, nicht als einzelne Zahl.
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

**Benutzbarkeit.**

> Build the usability criteria for this project before writing the first screen, and enforce them where the method already has hooks. Group functionality by what the person came to do, never by the internal module or the data entity: every menu group is named with a user job in the project glossary, every functionality has exactly one canonical home, no functionality is orphaned, and every group is reachable in no more than three steps from the entry screen. Then declare accessibility in one matrix and derive everything from it: each functionality lists the profiles that have it, each functionality has at least one profile, each profile has at least one functionality and its own entry point, the navigation is generated from the matrix instead of written by hand, and every route checks the permission on the server because hiding an entry is not protecting it. Verify the matrix per profile with an end-to-end check that compares what is reachable with the matrix row: neither less nor more. Require the four states on every list (with data, empty, loading, error), a visible working indicator with the option to cancel long operations, an error message that says what happened and what to do without losing entered data, a primary action per screen, confirmation or undo for destructive actions, and a form that keeps what was typed. Run each manual test case once per affected profile, run the first-click check at the close of every block, and require a real screenshot of the test environment on every item that touches a screen. Record the result per rule, with owner-declared exceptions, in `docs/USABILITY.md`, and keep the matrix in `docs/PROFILE_MATRIX.md` as the single source of truth.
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

> [de]
> Baue die Benutzbarkeitskriterien des Projekts, bevor du die erste Bildschirmseite schreibst, und erzwinge sie dort, wo die Methode bereits Einhängepunkte hat. Gruppiere die Funktionalitäten nach dem, was die Person zu tun gekommen ist, niemals nach dem internen Modul oder der Datenentität: jede Menügruppe wird mit einer Arbeit des Nutzers im Glossar des Projekts benannt, jede Funktionalität hat genau ein kanonisches Zuhause, keine bleibt Waise und jede Gruppe ist vom Einstiegsbildschirm aus in nicht mehr als drei Schritten erreichbar. Danach erklärst du die Barrierefreiheit in einer einzigen Matrix und leitest alles aus ihr ab: jede Funktionalität zählt auf, welche Profile sie haben, jede Funktionalität hat mindestens ein Profil, jedes Profil hat mindestens eine Funktionalität und einen eigenen Einstiegspunkt, die Navigation wird aus der Matrix erzeugt statt von Hand geschrieben, und jede Route prüft die Berechtigung auf der Serverseite, weil einen Eintrag zu verbergen nicht heißt, ihn zu schützen. Prüfe die Matrix pro Profil mit einem End-to-End-Test, der das Erreichbare gegen die Zeile der Matrix vergleicht: weder weniger noch mehr. Verlange die vier Zustände in jeder Liste (mit Daten, leer, ladend, mit Fehler), einen sichtbaren Indikator laufender Arbeit mit Abbruchmöglichkeit bei langen Vorgängen, eine Fehlermeldung, die sagt, was passiert ist und was zu tun ist, ohne das Eingetragene zu verlieren, eine Hauptaktion pro Bildschirmseite, Bestätigung oder Rückgängigmachen bei destruktiven Aktionen und ein Formular, das das Geschriebene behält. Führe jeden manuellen Testfall einmal pro betroffenem Profil aus, führe den Test des ersten Klicks beim Abschluss jedes Blocks aus und verlange einen echten Screenshot der Testumgebung bei jedem offenen Punkt, der eine Bildschirmseite berührt. Registriere das Ergebnis pro Regel, mit den vom Eigentümer erklärten Ausnahmen, in `docs/USABILITY.md`, und halte die Matrix in `docs/PROFILE_MATRIX.md` als einzige Quelle der Wahrheit.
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

## 9. Was dieser Vorschlag nicht tut

- **Er fügt keine Stufe hinzu.** Es sind querliegende Regeln — zur Codequalität und zur Benutzbarkeit —, keine neue Etappe. Sie hängen an den Stufen, die es bereits gibt. **Wie viele es sind, sagt diese Prosa nicht: es erklärt das veröffentlichte Datum** (`heuristics.counts`), die einzige Kopie, die nicht veraltet (D-090).
- **Er erfindet keine Punktzahl.** Eine Zahl „Benutzbarkeit 78" sagt nicht, was zu reparieren ist, und wird in die falsche Richtung optimiert. Es wird pro Regel berichtet. Abschnitt 12 schlägt zwei abgeleitete Kennzahlen vor, aber sie sind eine Auszählung von Regeln mit ihrer Begründung — keine Note für Qualität oder Benutzbarkeit — und sie ermächtigen nicht, irgendetwas zu schließen.
- **Er ersetzt nicht den Eigentümer.** Der Test des ersten Klicks, der Screenshot und der Aufgabentest bleiben menschlich: sie sind das einzige Instrument, das „es funktioniert" von „es dient" unterscheidet.
- **Er bringt keine Schwellenwerte ab Werk.** Die des Adapters sind ein erklärter Ausgangspunkt; das Projekt, das seine eigenen nicht erklärt, erbt sie, und das wird als solches registriert.
- **Er verspricht nicht, dass das Gate die schlechte Gruppierung erkennt.** Eine Maschine kann prüfen, dass es keine Duplizierung und keine Waisen gibt; heißt die Gruppe „Verwaltung", muss es eine Person sehen.

## 10. Die Entscheidungen: was entschieden wurde und was fehlt

### Entschieden

| # | Entscheidung | Register |
|---|---|---|
| 1 | **Querliegend zum Konstruktionszyklus, keine eigene Stufe.** Die Leiter wird nicht umnumeriert, die Schrittanzahl ändert sich nicht, und der Anhang erbt nicht die Pflicht, einen Stufenvertrag zu übersetzen. | D-043 |
| 2 | **Eine kanonische Quelle mit fünf Ankern und zwei vorherigen Eingängen,** statt die fünfundvierzig Regeln in die acht Prompts des Zyklus zu kopieren. | D-044 |
| 3 | **Zwei unabhängige Schalter** (Qualität und Benutzbarkeit), drei Zustände pro Regel (blockiert, warnt, abgeschaltet), Adapter pro Frontend-Familie, Schwellenwerte und Ausnahmen vom Eigentümer erklärt. | D-045 |
| 4 | **Disziplin des Schalters:** er lebt in der Konfiguration des Projekts und nicht im Prompt; abschalten gilt nur als registrierte Entscheidung mit Begründung, Genehmiger und Datum der Überprüfung; das Abschalten ist im Bericht beobachtbar; und der Schalter wird durch Ein- und Ausschalten geprüft. | D-046 |
| 5 | **Anfangsschweregrade, Regel für Regel festgelegt:** in Qualität blockieren vierzehn (CQ-01 bis CQ-06, CQ-08, CQ-11 bis CQ-17), CQ-09 blockiert, wo es echte Nutzer gibt, und drei warnen (CQ-07, CQ-10, CQ-18). In Benutzbarkeit blockieren elf (UX-02, UX-03, UX-08 bis UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 registriert nur und der Rest warnt. Weder „alles blockiert" — das Projekt startet nicht — noch „alles warnt" — die Heuristik ist Dekoration. | D-048 |
| 6 | **Die Barrierefreiheit beginnt mit Warnen und steigt per Erklärung des Eigentümers zum Blockieren,** wenn das Produkt Endnutzer außerhalb der Organisation hat. Der Default wird nicht erfunden: der Aufstieg wird erklärt, mit demselben Mechanismus wie jeder Schwellenwert (D-045). | D-048 |
| 7 | **Die Form der Frage ist eine Regel mit Kennung (UX-28), und sie kommt in die Prompts.** Die Methode befahl zweiundzwanzig Mal zu fragen und sagte nie wie; die Form sind vier Teile in Reihenfolge und eine vom Projekt erklärte Tiefenstufe. Sie ist die geschriebene Ausnahme zu D-044, eng und in Abschnitt 6 begründet. | D-070 |

### In D-048 geschlossen, und die beiden Korrekturen, die es mitbringt

Die beiden Fragen, die das Schreiben der Prompts blockierten, sind beantwortet: die erste in Zeile 5 und die zweite in Zeile 6. Aber die Empfehlung, die genehmigt wurde, hatte zwei Sachfehler, und sie stehen hier, damit sie nicht zurückkommen:

1. **Der Zählfehler.** Wo dieser Anhang „siebenundzwanzig Regeln" sagte, ist die richtige Zahl **fünfundvierzig**: 18 zu Qualität (CQ-01 bis CQ-18) und 27 zu Benutzbarkeit (UX-01 bis UX-27). Die alte Zahl kam aus einem Entwurf, der nur die Hälfte zählte. Korrigiert in den Abschnitten 6 und 9 und in D-048 vermerkt; der Text von D-044 bleibt so erhalten, wie er geschrieben wurde, weil eine Entscheidung ein Register ist und nicht umgeschrieben wird.
2. **Formatierer, Linter, Größe und Komplexität werden nicht gelockert.** Eine frühere Fassung dieser Empfehlung schickte sie zu „warnt", um Projekte mit geerbter Schuld nicht zu blockieren. Das kann nicht sein: Stufe 9 blockiert sie heute bereits, und diese Erweiterung erweitert sie, ersetzt sie nicht. Die geerbte Schuld wird mit einer erklärten Ausnahme gelöst — mit Begründung und Datum der Überprüfung — oder mit der Grundlinie der Sperrklinke, nicht durch Senken des Schweregrads der Regel.

**Und seit dem 2026-11-08 sind es dreiundfünfzig.** CQ-25 kam mit D-095 hinzu und die Zahl ging auf 25 zu Qualität und 28 zu Benutzbarkeit; sie ist die siebte Regel mit **Facetten** und die erste, die nicht aus einem mit der Methode gebauten System stammt, sondern aus zwei Brüchen der Website, auf der die Methode veröffentlicht wird.

**Und seit dem 2026-11-28 sind es vierundfünfzig.** UX-29 kam mit D-096 hinzu und die Zahl ging auf 25 zu Qualität und 29 zu Benutzbarkeit; sie ist die achte Regel mit **Facetten** — fünf —, die zweite der Familie B6 und die erste, die weder aus einem System noch aus einem Bruch stammt, sondern aus dem Abgleich der Methode gegen einen Satz Regeln von außerhalb, den der Eigentümer gebracht hat.
**Und seit dem 2026-11-28, im zweiten Los desselben Tages, sind es sechsundfünfzig.** CQ-26 und UX-30 kamen mit D-097 hinzu und die Zahl ging auf 26 zu Qualität und 30 zu Benutzbarkeit; sie sind die neunte und die zehnte Regel mit **Facetten** — vier je —, die erste der Familie Geometrie, und die ersten zwei, die **als Paar** hinzukommen: eine mechanische, die blockiert, und eine erklärte, die warnt, denn das Trennen dessen, was gemessen wird, von dem, was beurteilt wird, ist es, was beide möglich gemacht hat.

**Und seit dem 2026-11-07 sind es zweiundfünfzig.** CQ-22, CQ-23 und CQ-24 kamen mit D-089 hinzu und die Zahl ging auf 24 zu Qualität und 28 zu Benutzbarkeit; sie sind die vierte, die fünfte und die sechste Regel mit **Facetten**, und in derselben Änderung erhielt CQ-21 ihre vierte Facette, was das erste Mal ist, dass eine veröffentlichte Regel nach ihrem Eintritt eine Facette gewinnt.

**Und seit dem 2026-11-03 sind es neunundvierzig.** CQ-21 kam mit D-087 hinzu und die Zahl ging auf 21 zu Qualität und 28 zu Benutzbarkeit; sie ist die dritte Regel mit **Facetten** und die erste, die mit der Grenze dessen, was sie überprüfen kann, in ihrem eigenen Abschnitt geschrieben hinzukommt.

**Und seit dem 2026-11-01 sind es achtundvierzig.** CQ-19 und CQ-20 kamen mit D-078 hinzu und die Zahl ging auf 20 zu Qualität und 28 zu Benutzbarkeit; sie sind die ersten zwei Regeln mit **Facetten**, was die Form ist, die Abschnitt 2 beschreibt.

**Und seit dem 2026-10-27 sind es sechsundvierzig.** UX-28 kam mit D-070 hinzu und die Zahl ging auf 18 zu Qualität und 28 zu Benutzbarkeit. Die Notiz darüber bleibt, wie sie geschrieben wurde, denn eine Korrektur ist auch ein Register; was eine neue Regel ändert, ist die Zahl, nicht die Geschichte der Zahl.

Und eine erklärte Einschränkung, weil sie die einzige ihrer Art ist: **CQ-12 und CQ-14 blockieren mit menschlichem Rot.** Kein Werkzeug prüft, dass eine Bildschirmseite keine Geschäftsregeln entscheidet. Sie werden beim Abschluss des offenen Punktes geprüft, mit dem manuellen Fall vor Augen und demselben Kriterium wie UX-22 und UX-27; kann das Projekt diesen Abschluss nicht tragen, sinken sie per registrierter Entscheidung auf WARNT. Eine Regel, die blockiert und die niemand prüft, ist schlimmer als eine Regel, die warnt.

### Kalender, keine Entscheidung

**Die Übersetzung.** Erledigt: der Anhang existiert in den acht Sprachen und seine beiden Prompts sind Teil der Prompts-API, mit byte-identischem englischem Text in allen acht Fassungen (D-043 verlangt es und `build/prompts.mjs` prüft es bei jedem Build). Das Spanische bleibt das Kanonische: wenn je eine Übersetzung und das Spanische auseinandergehen, gewinnt das Spanische und die Übersetzung wird in derselben Änderung korrigiert.

## 11. Wie geprüft wird, dass das Gate wirklich wacht

Eine Heuristik, die nichts ändert, wenn man sie ein- oder ausschaltet, ist kein Gate, sondern Dekoration. Die Abnahmeprüfung der Implementierung (PND-002) ist ein Fixture-Projekt mit absichtlichen Verstößen jeder Familie:

| Szenario | Verlangtes Ergebnis |
|---|---|
| Qualität eingeschaltet, mit Verstoß | Rot, mit Nennung der Regel und der Datei, in der der Verstoß liegt. |
| Qualität abgeschaltet **mit Register** | Grün, und der Bericht **sagt**, dass sie abgeschaltet ist, seit wann und wer es genehmigt hat. |
| Qualität abgeschaltet **ohne Register** | Rot. Abschalten ohne schriftliche Begründung ist ein Fehler, kein Fehlen einer Regel. |
| Benutzbarkeit eingeschaltet, mit einem Profil, das zu viel erreicht | Rot in UX-12, mit Nennung des Profils und der Funktionalität. |
| Benutzbarkeit eingeschaltet, mit einer Funktionalität ohne Zeile in der Matrix | Rot in UX-08 beim Schließen des offenen Punktes (UX-16). |
| Beide Gruppen abgeschaltet | Grün in beiden, mit den beiden Abschaltzeilen im Bericht. |
| Es wird ein Verstoß einer Regel gepflanzt, die **warnt** | Grün, und es öffnet sich ein offener Punkt, der die Regel und die Datei nennt: warnen heißt nicht genehmigen. |
| Es wird ein Verstoß einer Regel gepflanzt, die **blockiert** | Rot, mit Nennung von Regel, Datei und Abhilfe. Und es gibt kein Dashboard: der Durchschnitt schließt keine Blöcke. |
| Dashboard: eine Regel wird **mit Register** abgeschaltet | Die Erfüllung kann steigen, aber die **Abdeckung des Gates sinkt**, und die Kennzahl wird mit der Begründung veröffentlicht, die es erklärt. Mit einer einzigen Kennzahl bliebe dieses Szenario unbemerkt; es ist der Beweis, dass die zwei Kennzahlen einen Grund haben (D-047). |
| Dashboard: zwei Läufe mit verschiedenen Regelwerken | Die beiden Kennzahlen werden mit ihrem Fingerabdruck gezeigt (Version des Katalogs, aktive und abgeschaltete Regeln, Adapter, Werkzeugversionen) und **nicht als fortlaufende Reihe gezeichnet**: es sind zwei verschiedene Maßstäbe, und das zu sagen gehört zum Ergebnis. |
| Dashboard: ungültiges Regelwerk (abgeschaltete Regel ohne Register) | Es werden keine Kennzahlen ausgegeben. Die Ausgabe ist rot, nicht ein Dashboard mit Sternchen. |
| Dashboard: hohe Erfüllung mit einer blockierenden Regel in Rot | Der Block **schließt nicht**. Das Dashboard mittelt; das Grün entscheidet jede Regel, eine nach der anderen. |
| Dashboard: der Prozentsatz steigt durch Berühren nur des Automatischen | Der Prozentsatz steigt und die Linie der menschlichen Prüfung bewegt sich nicht; sie wird getrennt berichtet und der Bericht summiert die beiden Dinge nicht in einer einzigen Zahl. |

Angesehen wird nicht nur die Farbe: angesehen wird, dass die beiden Abschaltzeilen im Bericht **existieren**. Ein grünes Ergebnis ohne diese Zeile ist der einzige Fehler, den diese Prüfung nicht von selbst an der Farbe erkennt, und deshalb wird sie durch Lesen der Ausgabe geprüft.

## 12. Das Compliance-Dashboard (ENTSCHIEDEN: zwei Kennzahlen, D-047)

**Status.** Entschieden am 2026-10-22 in D-047: das Dashboard geht mit zwei Kennzahlen, mit dem Fingerabdruck des Regelwerks, mit Sperrklinke, mit dem Menschlichen außerhalb des Prozentsatzes und mit der Pflichtbegründung. Es ermächtigt nicht, Blöcke zu schließen. Was folgt, ist die Spezifikation, die die Implementierung (PND-002) erfüllen muss.

**Was es ist.** Ein deterministisches Derivat des Ergebnisses pro Regel, das das Gate bereits ausgegeben hat. Es misst nichts Neues und beurteilt nichts Neues: es zählt. Könnte das Dashboard das Urteil einer Regel ändern, gäbe es zwei Quellen der Wahrheit für dasselbe, und genau das bekämpft der Anhang in UX-10 (die Navigation wird aus der Matrix abgeleitet) und in CQ-14 (ein einziger Ort für den Zustand).

**Was es nicht ist.** Es ist kein Abnahmekriterium. Keine Kennzahl ermächtigt, einen Block zu schließen: Grün oder Rot entscheidet jede blockierende Regel, eine nach der anderen. Das Dashboard beschreibt die Tendenz und zeigt, was anzusehen ist. Beginnt man, es als Schließschwelle zu nutzen, dient es nicht mehr, denn der kürzeste Weg, eine Zahl zu erhöhen, ist das Abschalten von Regeln.

**Zwei Kennzahlen, niemals eine.**

| Kennzahl | Formel | Was sie misst | Wie sie sich bewegt |
|---|---|---|---|
| **Erfüllung** | bestandene Regeln ÷ aktive Regeln | wie sauber das ist, was angesehen wird | steigt, wenn repariert wird |
| **Abdeckung des Gates** | aktive Regeln ÷ im Katalog erklärte Regeln | wie viel des Anhangs wirklich hinsieht | sinkt, wenn eine Regel abgeschaltet wird |

Der Grund, dass es zwei sind: eine Regel abzuschalten **hebt** die Erfüllung und **senkt** die Abdeckung. Mit einer einzigen Kennzahl ist Abschalten gratis und das Dashboard belohnt Blindheit. Mit zwei Kennzahlen, die sich in entgegengesetzte Richtungen bewegen, verschwindet die Abkürzung: um ein besseres Dashboard zu zeigen, muss Code repariert werden, nicht eine Regel abgeschaltet. Und die Abdeckung lässt sich nicht erhöhen, ohne zu messen.

**Der Fingerabdruck des Regelwerks.** Jeder Eintrag behält, mit welchem Maßstab er berechnet wurde: Version des Katalogs, aktive und abgeschaltete Regeln, Frontend-Adapter und Werkzeugversionen. Ohne das sind eine 82 von gestern und eine 91 von heute nicht dieselbe Messung, obwohl sie gleich geschrieben werden: es sind zwei verschiedene Regelwerke und die Reihe ist falsch. Zwei Kennzahlen ohne Fingerabdruck erzeugen eine Illusion von Fortschritt, die schlimmer ist als kein Dashboard. Ändert sich der Fingerabdruck, wird der Eintrag als **nicht vergleichbar** markiert oder die Historie wird mit dem geltenden Maßstab neu berechnet; niemals wird sie ohne diesen Hinweis daneben gezeichnet.

**Sperrklinke.** Die Erfüllung sinkt von einem Block zum nächsten nicht ohne eine registrierte Entscheidung, die es erklärt. Es ist derselbe Mechanismus, den die Testabdeckung in CQ-08 bereits hat: die Zahl von heute ist der Boden von morgen. Sinken ist nicht verboten; sinken ohne Register schon.

**Was nicht in die Rechnung eingeht.** Was nur eine Person beurteilen kann — der Test des ersten Klicks (UX-07), der Aufgabentest (UX-06), der Screenshot (UX-27), der schriftliche Nachweis des Blicks (UX-30), UX-28, UX-29 und alle manuellen Fälle — wird als bestanden oder fehlgeschlagen registriert, pro Block, mit Name und Datum, und getrennt als Abdeckung der menschlichen Prüfung berichtet. Es geht nicht in den Erfüllungsprozentsatz ein. Mischt man sie, ist das Ergebnis eine Zahl, die sechzig Prozent Messung und vierzig Prozent Meinung ist, und niemand kann sagen, was was ist. Deshalb gilt Abschnitt 9 weiter: das Dashboard erfindet keine Benutzbarkeitsnote, es zählt Regeln.

**Wie es falsifiziert wird.** Erweitert die Abnahmeprüfung aus Abschnitt 11:

| Szenario | Verlangtes Ergebnis |
|---|---|
| Es wird ein Verstoß einer blockierenden Regel gepflanzt | Die Erfüllung sinkt um genau eine Regel über die aktiven, und das Rot erscheint mit Nennung der Regel. |
| Eine Regel wird mit Register abgeschaltet | Die Erfüllung kann steigen; die Abdeckung sinkt um eine Regel über die erklärten; der Bericht nennt die Regel, die Begründung und das Datum der Überprüfung. |
| Es wird ohne Register abgeschaltet | Rot, und es wird kein Dashboard ausgegeben: ein ungültiges Regelwerk erzeugt keine Kennzahlen. |
| Derselbe Baum und dieselbe Konfiguration, zwei Läufe | Dieselbe Kennzahl, identisch. |
| Die Konfiguration ändert sich zwischen zwei Blöcken | Die beiden Einträge werden als nicht vergleichbar markiert, oder die Historie wird mit dem geltenden Maßstab neu berechnet. |
| Das Dashboard wird als Schließkriterium genutzt | Unsachgemäße Nutzung, kein gültiges Szenario: das Grün entscheidet die Regel, nicht der Durchschnitt. |

**Wo es erscheint.** Im ehrlichen Bericht der Stufe 12 (Anker 5), und in dieser Reihenfolge: zuerst das binäre Urteil des Gates, dann die zwei Kennzahlen, dann was abgeschaltet ist und bis wann, dann die Bewegung gegen den vorigen Block mit ihrer genannten Ursache. Immer mit der Begründung: *sank um vier Punkte: CQ-15, drei Zeichenketten außerhalb des Katalogs auf der Kassiervorderseite*. Eine Kennzahl ohne Begründung ist Rauschen; die Begründung ist das, was sie für einen Eigentümer handlungsfähig macht, der keinen Code liest.

**Erklärtes Risiko.** Das Dashboard wird der Eigentümer lesen, der keinen Code liest, und deshalb wird er wollen, dass es steigt. Die Zahl wird zum Ziel, und das Ziel verdrängt den Zweck. Die Verteidigungen sind die oben, und es sind fünf: zwei Kennzahlen, die sich beim Abschalten widersprechen, der Fingerabdruck, der das Vergleichen verschiedener Maßstäbe verhindert, die Sperrklinke, die ohne Register nicht sinken lässt, das Menschliche außerhalb des Prozentsatzes und die Pflichtbegründung, mit dem Gate, über das nicht per Durchschnitt verhandelt wird. Fällt eine der fünf, wird das Dashboard abgeschaltet: ein schlecht genutztes Dashboard richtet mehr Schaden an, als keines zu haben.

## 13. Register

Jede Entscheidung dieses Anhangs steht in `docs/DECISIONES.md` mit Datum, Autor, wörtlichem Zitat und betroffenen Dateien: D-043 (Form), D-044 (Mechanismus), D-045 (Schalter), D-046 (Disziplin des Schalters), D-047 (das Dashboard mit zwei Kennzahlen). Die Implementierung und ihre Abnahmekriterien leben in PND-002.

Es bleibt keine Entscheidung offen: die Form (D-043 und D-044), die Schalter (D-045 und D-046), das Dashboard (D-047) und die Anfangsschweregrade mit dem Gewicht der Barrierefreiheit (D-048) sind entschieden. Der Text reist in den acht Sprachen und ist Teil der Prompts-API, was den einzigen Punkt schließt, der im Kalender stand.
