# Étape 14 — Fail-closed, verrous et zéro dommage silencieux (contrat de l'échelon)

**Tronçon :** mise en production.
**Quand :** dans le tronçon de mise en production, AVANT de construire toute fonctionnalité qui
encaisse, envoie, approuve ou efface ; on le révise à chaque nouvelle action à conséquences. Les
nouvelles automatisations démarrent en mode à blanc et s'activent après avoir regardé leur
journal pendant quelques jours.
**Forme :** conversation : l'agent liste les actions à conséquences, vous confirmez lesquelles
portent un verrou et de quel type.
**Taille :** obligatoire dès que le système fait quelque chose d'irréversible (encaisser, envoyer,
effacer, approuver). Un système en lecture seule peut le sauter ; au moment où il gagne son
premier bouton qui agit sur le monde, cet échelon devient le plus important.

## À quoi il sert

Faites en sorte que le système, face à un doute ou à une panne, N'agisse PAS, et qu'il le dise.
Cela semble évident et c'est le contraire de ce que le logiciel fait par défaut, qui dans le doute
continue. Cela évite le double encaissement, l'approbation automatique sans passer par un humain,
le `git add -A` qui pousse un identifiant, et l'effacement de données du client. Les verrous que
j'ai posés à la Mutuelle sont le modèle : le bouton de panique à double sécurité, l'approbateur
automatique en mode à blanc, le veilleur avec gardes [Ref. 28](../REFERENCIAS.md#ref-28) ; et le
réflexe qu'une panne laisse une ligne sans son bouton au lieu de casser la liste entière
[Ref. 25](../REFERENCIAS.md#ref-25).

Le principe a un nom, « fail-closed », et il vient de la sécurité physique : une porte de sécurité
qui reste fermée quand le courant est coupé. Le contraire, « fail-open », c'est la porte qui
s'ouvre. En logiciel, la plupart des choses sont fail-open par défaut : si la validation échoue, le
code continue ; si le service ne répond pas, on suppose que tout va bien. La méthode inverse le
défaut : **dans le doute, non**. Et cela s'applique aussi bien au système qu'à l'agent qui
l'exploite.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- **Relevé des actions à conséquences**, nommé ainsi de façon générique : ce que fait le système
  qui encaisse, envoie, approuve, efface, ou prévient quelqu'un à l'extérieur ; ce qui se passe si
  on le fait deux fois ; ce qui se passe si on le fait mal ; comment on le défait. C'est le métier
  qui le sait ; l'agent évalue si la liste est complète et pose des questions. L'arbre sémantique
  aide : chaque processus à conséquences y est.
- Quelles actions l'agent lui-même peut faire sur le système (s'il est embarqué).

## 2. Prompts

**Initial :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md` : le relevé des actions à conséquence, écrit avec le
  propriétaire du domaine. Ce que fait ou va faire le système qui encaisse, envoie, approuve,
  efface, ou prévient quelqu'un de l'extérieur ; et pour chaque action : ce qui se passe si elle
  est faite deux fois, ce qui se passe si elle est mal faite, comment on la défait, et qui devrait
  pouvoir la faire. Les processus de l'arbre sémantique vous donnent la liste de départ :
  parcourez-les un par un. Le prompt le nomme « the survey of consequential actions », sans
  chemin : gardez-le sous ce nom ou dites-lui dans le chat où il est.
- Si l'agent va être embarqué ou résident : quelles actions il peut faire lui-même sur le système,
  dans une section à part du même relevé.
- `docs/SEMANTIC_TREE.md`, à jour.
- État minimum acceptable : chaque processus de l'arbre qui agit sur le monde est dans la liste
  avec son « ce qui se passe si elle est faite deux fois ».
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

> [fr]
> Nous allons décider quelles actions du système ont besoin d'un verrou. Lis le relevé des
> actions à conséquences, et parcours le code à la recherche de tout ce qui encaisse, envoie,
> approuve, efface ou prévient vers l'extérieur. Compare les deux listes : si le code a des actions
> que le relevé ne mentionne pas, ou l'inverse, demande-moi avant de continuer. Pour chaque
> action, propose : si elle est réversible, quel verrou elle porte (confirmation explicite, double
> sécurité, mode à blanc, limite quotidienne, un humain dans la boucle), et quel est le chemin de
> retour si ça tourne mal. Règle générale : au moindre doute ou à la moindre panne en chemin,
> l'action N'est PAS exécutée et le motif est consigné. Présente-moi le tableau ; je confirme
> verrou par verrou.
>
> Quand tu as besoin d'une décision de ma part, demande-la avec les quatre parties de l'UX-28
> (`docs/ANEXO_HEURISTICAS.md`) et dans cet ordre : les données qui rendent la question
> nécessaire, énumérées ; un paragraphe de cinq lignes au plus qui les relie et laisse voir la
> question ; la question avec ses réponses possibles numérotées ; et ta recommandation. Dis-le à
> la profondeur technique que le projet a déclarée dans `communication_depth` —`beginner`,
> `decision_maker` ou `technical`— ; si le projet n'en a déclaré aucune, utilise `decision_maker`.
>
> Quand ce dont tu as besoin n'est pas une décision mais d'apprendre quelque chose — ce qui sert
> aux utilisateurs, ou quelle forme la conception doit prendre —, demande-le ouvert, comme une
> conversation, avec les quatre exigences de l'UX-29 (`docs/ANEXO_HEURISTICAS.md`) : sans liste de
> réponses numérotées, parce que la liste serait écrite par celui qui ne sait pas encore ; en
> nommant ce que tu ne sais pas et pourquoi cela importe, une chose à la fois ; en laissant cet
> espace ouvert aussi dans la conception, avant toute option ; et avant de compléter une règle de
> conception de bas niveau que la conception ne dit pas, dis-moi ce que tu vas inférer et d'où tu
> le tires, et demande-moi si j'ai mes propres règles pour cela. Dans le doute entre décider et
> apprendre, traite la question comme une de celles qui apprennent.
>
> Avant de proposer comment quelque chose va être traité, demande-moi jusqu'où la couverture doit
> aller et écris-le dans `coverage_depth` — `demo`, `production` ou `enterprise` : c'est le projet
> qui le déclare, il n'y a pas de valeur par défaut et, si ce n'est pas déclaré, n'en suppose
> aucune. Dis-moi dans cette même question que ce qui se construit demande des connaissances
> professionnelles et que la différence entre une démonstration et un produit professionnel, ce
> sont justement les cas qu'on laisse de côté. Ensuite, étudie la question en profondeur et
> apporte, avec les huit exigences de l'UX-31 (`docs/ANEXO_HEURISTICAS.md`) : le cas général, le
> cas le plus complexe, les casuistiques mineures qui enrichissent la solution et les cas limites
> qui sortent de l'usage le plus complexe que le cadre fonctionnel rend prévisible, énumérés dans
> toutes leurs variantes ; un cadre qui les résout tous et non une rustine par cas ; pour chaque
> cas, où tu l'as recherché, tes alternatives et ce qu'il coûte ; et la question de savoir s'il y
> a un cas que j'ajouterais et que tu n'as pas vu. C'est toi qui qualifies l'effort ; ce qui reste
> dedans et ce qui reste dehors, c'est moi qui le choisis, et ce qui reste dehors est écrit comme
> laissé de côté.
>
> Réponds dans ma langue.

Ce que je lui demande : le croisement entre ce que le métier a dit et ce que le code fait (c'est
là qu'apparaissent les actions dont personne ne se souvenait) ; la clause de complétude sous sa
forme pour cet échelon : les différences entre les deux listes se demandent, on ne les résout
pas ; pour chaque action, réversibilité, verrou et chemin de retour ; et la règle générale du
fail-closed écrite dans le prompt, pour qu'elle reste dans le tableau et dans le code.

**De clôture :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Le tableau que l'agent a présenté, lu verrou par verrou avec le propriétaire ; pour chaque
  ligne, votre confirmation ou votre changement, écrits pour les trous [list], [X] et [Y] du
  prompt.
- État minimum acceptable : il n'y a pas de ligne sans verdict. Un verrou non confirmé est un
  verrou qui ne sera pas implémenté.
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

> [fr]
> Je confirme les verrous [liste] ; change [X] en [Y]. Implémente-les avec un test par verrou qui
> prouve que, dans la condition de doute, l'action N'a PAS lieu (prouvé en rouge contre la version
> sans le verrou). Enregistre le tableau final dans `docs/LOCKS.md`. Et pour toute nouvelle
> automatisation : mode à blanc d'abord, en consignant ce qu'elle aurait fait, jusqu'à ce que je
> l'active.
>
> Ensuite écris `docs/THIRD_PARTY_EXECUTION.md` : l'inventaire du code tiers que ce système EXÉCUTE
> —et non celui qu'il importe : les scripts d'installation qui tournent à l'installation d'une
> dépendance, les binaires posés dans le PATH, les processus de fond permanents et les crochets qui
> lancent une commande sur un événement—. Pour chaque entrée : ce qui tourne, quand ça tourne, avec
> quel privilège (`runs_as`) et MA décision : acceptée, restreinte ou rejetée, avec qui et quand.
> Porte `entries_total` et `entries_with_a_decision` en tête : un inventaire dont personne n'a
> résolu les entrées ne vérifie rien. Si une entrée tourne avec plus de privilège qu'il ne lui en
> faut, dis-le et demande-moi.
>
> Quand tu as besoin d'une décision de ma part, demande-la avec les quatre parties de l'UX-28
> (`docs/ANEXO_HEURISTICAS.md`) et dans cet ordre : les données qui rendent la question
> nécessaire, énumérées ; un paragraphe de cinq lignes au plus qui les relie et laisse voir la
> question ; la question avec ses réponses possibles numérotées ; et ta recommandation. Dis-le à
> la profondeur technique que le projet a déclarée dans `communication_depth` —`beginner`,
> `decision_maker` ou `technical`— ; si le projet n'en a déclaré aucune, utilise `decision_maker`.
>
> Quand ce dont tu as besoin n'est pas une décision mais d'apprendre quelque chose — ce qui sert
> aux utilisateurs, ou quelle forme la conception doit prendre —, demande-le ouvert, comme une
> conversation, avec les quatre exigences de l'UX-29 (`docs/ANEXO_HEURISTICAS.md`) : sans liste de
> réponses numérotées, parce que la liste serait écrite par celui qui ne sait pas encore ; en
> nommant ce que tu ne sais pas et pourquoi cela importe, une chose à la fois ; en laissant cet
> espace ouvert aussi dans la conception, avant toute option ; et avant de compléter une règle de
> conception de bas niveau que la conception ne dit pas, dis-moi ce que tu vas inférer et d'où tu
> le tires, et demande-moi si j'ai mes propres règles pour cela. Dans le doute entre décider et
> apprendre, traite la question comme une de celles qui apprennent.
>
> Avant de proposer comment quelque chose va être traité, demande-moi jusqu'où la couverture doit
> aller et écris-le dans `coverage_depth` — `demo`, `production` ou `enterprise` : c'est le projet
> qui le déclare, il n'y a pas de valeur par défaut et, si ce n'est pas déclaré, n'en suppose
> aucune. Dis-moi dans cette même question que ce qui se construit demande des connaissances
> professionnelles et que la différence entre une démonstration et un produit professionnel, ce
> sont justement les cas qu'on laisse de côté. Ensuite, étudie la question en profondeur et
> apporte, avec les huit exigences de l'UX-31 (`docs/ANEXO_HEURISTICAS.md`) : le cas général, le
> cas le plus complexe, les casuistiques mineures qui enrichissent la solution et les cas limites
> qui sortent de l'usage le plus complexe que le cadre fonctionnel rend prévisible, énumérés dans
> toutes leurs variantes ; un cadre qui les résout tous et non une rustine par cas ; pour chaque
> cas, où tu l'as recherché, tes alternatives et ce qu'il coûte ; et la question de savoir s'il y
> a un cas que j'ajouterais et que tu n'as pas vu. C'est toi qui qualifies l'effort ; ce qui reste
> dedans et ce qui reste dehors, c'est moi qui le choisis, et ce qui reste dehors est écrit comme
> laissé de côté.

Ce que je lui demande : le test par verrou **prouvé en rouge** (sans le verrou, l'action avait
lieu ; avec le verrou, non), qui est l'échelon 8 appliqué à la sécurité ; le tableau final ; et la
règle du mode à blanc pour toute nouvelle automatisation, qui est ce qui permet de voir ce qu'elle
aurait fait avant de la laisser faire.

## 3. Résultat attendu

- `docs/LOCKS.md` : une ligne par action à conséquences : ce qu'elle fait, si elle est réversible,
  le verrou, le chemin de retour, qui l'a approuvé et quand.
- Un test par verrou, prouvé en rouge, qui vérifie que dans le doute l'action n'a pas lieu.
- Les nouvelles automatisations démarrant en mode à blanc, avec le journal des « aurait fait ».
- Si l'agent est embarqué : ses permissions écrites (ce qu'il peut lire, ce qu'il peut changer, ce
  qui requiert une approbation).
- `docs/THIRD_PARTY_EXECUTION.md` : l'inventaire du code tiers que le système **exécute**, avec
  `entries_total`, `entries_with_a_decision`, le privilège de chaque entrée et ta décision par
  entrée. Que l'inventaire existe ne suffit pas : ce qui ferme l'échelon, c'est que chaque entrée
  ait sa décision (CQ-22.4).
- La vérification de cet inventaire **contre ce qui est servi** : les pages que le lecteur reçoit
  demandées par le réseau, les octets contrastés contre ceux du dépôt une fois retirées les
  injections que l'inventaire déclare, et la date de la dernière exécution. Une vérification qui ne
  lit que le dépôt ne peut pas établir ce que le lecteur exécute (CQ-25).

## 4. Vérification de complétude

- Chaque action qui encaisse, envoie, approuve ou efface est-elle dans le tableau ? Pensez à une
  qui n'y est pas et demandez.
- Chaque verrou a-t-il son test en rouge ? (« Sans le verrou, l'action avait lieu ; avec le verrou,
  non. »)
- Toute action irréversible a-t-elle un chemin de retour écrit ? Si elle n'en a pas, elle a besoin
  d'une double sécurité.
- Les nouvelles automatisations ont-elles démarré en mode à blanc ? Avez-vous vu le journal des
  « aurait fait » avant de les activer ?
- Que se passe-t-il si l'agent embarqué tente quelque chose hors de ses permissions ?
  Demandez-lui d'essayer et de vous montrer le refus dans le journal.
- Avec quel privilège a tourné chaque vérification ? La commande qui se présente comme en lecture
  seule, sans permission d'écrire ; et la sonde qui exerce l'action empêchée, tournant là où son
  instruction ne peut pas atterrir, avec l'état compté avant et après (CQ-20).
- Ce que tu affirmes de l'inventaire, l'as-tu demandé au serveur ou au dépôt ? Demande les pages par
  le réseau, retire-leur les injections que l'inventaire déclare et exige que ce qui reste soit
  octet pour octet celui du dépôt. Et le contraste tourne-t-il avec un calendrier et pas seulement
  avec un commit ? Ce que le côté qui sert ajoute ou retire change sans commit, donc une exécution
  absente ou vieille est rouge (CQ-25).

## 5. Signaux d'alarme

- Une automatisation est passée de « n'existe pas » à « tourne toute seule » sans période de mode
  à blanc.
- Le journal n'a aucune entrée « action non exécutée pour cause de doute ». Soit le système ne
  doute jamais (impossible), soit quand il doute, il continue.
- Un verrou peut se contourner avec un paramètre « pour les tests ». Ce paramètre va rester activé
  en production.
