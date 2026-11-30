# Étape 11 — Symétrie entre producteur et consommateur, et le registre des anti-patrons (contrat de l'échelon)

**Tronçon :** boucle.
**Quand :** avec chaque élément en attente qui touche un contrat entre deux parties du système. La
carte des contrats se construit à l'ouverture du deuxième bloc fonctionnel, quand il y a déjà un
écran et un serveur. Le registre des anti-patrons grandit chaque fois que quelque chose casse pour
la deuxième fois.
**Forme :** automatique à l'intérieur de la boucle ; plus un fichier qui grandit à chaque coup dur.
**Taille :** la symétrie est obligatoire toujours ; la carte producteur/consommateur est facultative
dans un projet d'un seul module, et obligatoire dès qu'il y a un écran et un serveur séparés.

## À quoi il sert

Quand vous changez une extrémité (le serveur, le robot, le schéma de la base), faites en sorte que
l'autre extrémité (l'écran, le compteur, le consommateur) change dans le même commit. Sinon, tôt ou
tard elles divergent, et l'utilisateur voit un chiffre d'un côté et un autre chiffre de l'autre
[Ref. 26](../REFERENCIAS.md#ref-26). Et les erreurs que vous avez déjà payées une fois, notez-les
pour ne pas les payer deux fois [Ref. 2](../REFERENCIAS.md#ref-2).

Le principe général derrière, que j'ai imposé à la Mutuelle et qui vaut pour tout système
[Ref. 27](../REFERENCIAS.md#ref-27) : **toute liste a un seul propriétaire**. Les colonnes d'un
tableau, les états possibles d'une commande, les causes pour lesquelles quelque chose attend : une
seule partie du système (le producteur) les définit et toutes les autres les lisent là. Dès qu'il y
a deux copies de la même liste, l'une est périmée ; il ne reste qu'à savoir laquelle. L'arbre
sémantique de l'échelon 2 est le premier endroit où ces listes se déclarent : les états d'une
entité y sont, et le code doit les lire depuis une seule source.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- Une carte de quelles parties du système consomment quoi : quels écrans lisent quels services,
  quels processus écrivent quelles tables. Si elle n'existe pas, le premier prompt la construit.
- Le registre des anti-patrons `docs/GOTCHAS.md`, même vide.

## 2. Prompts

**Pour construire la carte (une fois) :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- Le système avec au moins un bloc fonctionnel construit : sans contrats entre les parties, il n'y
  a pas de carte à faire.
- `docs/SEMANTIC_TREE.md` à jour : les listes (états, types, causes) y sont déclarées, et la carte
  doit coïncider avec l'arbre.
- Une liste écrite par vous des parties qui vivent hors du dépôt et qui produisent ou consomment
  quelque chose du système (un robot, un tableur qui lit la base, un processus d'une autre
  équipe), pour que l'agent les mette sur la carte même s'il ne les voit pas. S'il n'y en a
  aucune, dites-le.
- État minimum acceptable : l'agent peut lire tout le dépôt, et vous lui avez dit ce qu'il y a
  dehors.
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

> [fr]
> Construis `docs/PRODUCER_CONSUMER_MAP.md` : pour chaque contrat du système (un service, une
> table, un format de fichier, une liste de valeurs), qui le produit et qui le consomme. S'il y a
> des parties du système auxquelles tu ne peux pas accéder ou que tu ne comprends pas, dis-le-moi
> au lieu de les laisser hors de la carte.
>
> Et la carte porte une famille de plus, à savoir les ports que tu as doublés pour tester :
> `ports_with_a_test_double`, avec `ports_total`, combien de ports du système ont un double, et
> `ports_with_a_crossing_run`, combien de ceux-là ont au moins une course qui les traverse jusqu'au
> vrai autre côté ; et ensuite, par port, son adaptateur, son double, et `crossing_run` : la
> commande exacte, et ce qu'elle a atteint de l'autre côté, qui est `browser`, `operating_system`,
> `database`, `network` ou `none`. L'autre côté est ce que le port double, et un autre double n'est
> jamais l'autre côté (Annexe H, CQ-21.1). `none` est un trou déclaré et il vaut mieux que le
> silence : un port dont le double n'est traversé par aucune course, c'est là que tiennent quatre
> contrôles morts sous une suite au vert. N'écris pas une course que tu n'as pas faite, et compte un
> port sans course qui le traverse dans `ports_total` au lieu de le laisser dehors pour que le
> chiffre se lise mieux.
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

Ce que je lui demande : l'inventaire des contrats avec leurs deux côtés, et la clause de
complétude sous sa forme pour cet échelon : ce qu'on ne voit pas se déclare, on ne l'omet pas. Une
carte avec des trous cachés est pire que pas de carte du tout.

Et ce qu'ajoute D-087 : la famille des ports avec un double de test. Un port avec son double, c'est
la symétrie producteur/consommateur dans sa forme la plus pure —l'adaptateur produit les événements
que la vue consomme— et c'est aussi l'endroit où la méthode concentre le risque, parce qu'elle
pousse à doubler pour que la vue soit vérifiable et n'exigeait ensuite aucune course qui regarde ce
point. La colonne de la course qui le traverse est ce qui transforme le trou en un trou
**déclaré** : ce qu'un programme peut regarder, c'est que la colonne soit là et nomme ce qu'il y a
de l'autre côté ; si c'est vrai, c'est une personne qui le décide en lisant la commande, et cela est
écrit dans l'Annexe H et non simulé ici.

**Routine (va dans le contrat de collaboration) :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- `docs/PRODUCER_CONSUMER_MAP.md`, construit et revu par vous : choisissez un contrat et vérifiez
  que les deux côtés sont bien ceux que vous connaissez.
- `docs/WORKING_AGREEMENT.md`, où va la routine.
- État minimum acceptable : la carte existe et elle a au moins les contrats du premier bloc.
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

> [fr]
> Avant de clore tout changement qui touche un contrat, cherche dans la carte chaque consommateur
> et mets-les à jour dans le même commit. Préfère toujours que le producteur définisse la liste
> (colonnes, causes, états) et que le consommateur la lise, plutôt que chacun garde sa propre
> copie. Si la carte n'a pas cette relation, ajoute-la.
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

Ce que je lui demande : la symétrie comme réflexe (chercher l'autre côté avant de clore), la règle
de la liste à un seul propriétaire, et que la carte s'entretienne d'elle-même à mesure qu'on
l'utilise.

**Quand quelque chose casse pour la deuxième fois :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- La preuve que c'est la deuxième fois : l'élément en attente ou le commit de la première,
  retrouvé par vous (cherchez dans les éléments clos de `docs/PENDING.md`), pour le lui coller
  avec le prompt. Sans cette référence, l'agent va enregistrer un anti-patron générique qui ne
  permettra de détecter quoi que ce soit.
- `docs/GOTCHAS.md`, créé même s'il est vide, avec le format dans l'en-tête : l'odeur, la cause
  racine, la correction, comment le détecter avant.
- État minimum acceptable : vous pouvez nommer la première fois avec une date ou un numéro
  d'élément en attente.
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

> [fr]
> Cela nous est déjà arrivé. Enregistre-le dans `docs/GOTCHAS.md` avec : comment ça sent (le
> signe précoce), la cause racine, la correction, et comment le détecter la prochaine fois avant
> que ça fasse mal. Et ajoute, si possible, un test ou une vérification automatique qui le
> détecte.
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

Ce que je lui demande : le format fixe d'un anti-patron (odeur, cause racine, correction,
détection précoce) et, surtout, la vérification automatique : un anti-patron noté et non
automatisé va se répéter quand la personne ou la session changera.

## 3. Résultat attendu

- `docs/PRODUCER_CONSUMER_MAP.md` : la liste des contrats avec producteur et consommateurs.
- Dans chaque commit qui touche un contrat : les consommateurs mis à jour, nommés dans le message.
- `docs/GOTCHAS.md` : une entrée par anti-patron, avec les quatre parties (odeur, cause racine,
  correction, comment le détecter avant), et la date de la première fois.
- Dans la carte, la famille des ports avec un double de test : `ports_total`,
  `ports_with_a_crossing_run`, et par port son adaptateur, son double et la course qui le traverse
  avec ce qu'elle a atteint de l'autre côté.
## 4. Vérification de complétude

- Choisissez un contrat de la carte et demandez à l'agent de vous montrer où chaque consommateur
  le lit. Si l'un d'eux a sa propre copie de la liste, il y a de la dette.
- Y a-t-il un chiffre affiché sur deux écrans différents ? Comparez : donnent-ils la même chose ?
- Chaque entrée de GOTCHAS a-t-elle les quatre parties ?
- Une erreur qui était déjà dans GOTCHAS s'est-elle répétée ? Si oui, la vérification automatique
  manque.
- Prends un port avec un double et lis sa course : la commande traverse-t-elle jusqu'à un
  navigateur, un système d'exploitation, une base ou le réseau, ou s'arrête-t-elle à un autre
  double ? Un `crossing_run` à `none` est honnête ; un qui nomme un autre double est un vert qui
  ment.
## 5. Signaux d'alarme

- La même valeur apparaît écrite à la main dans plus d'un fichier (« EN ATTENTE », « APPROUVÉE »
  dans le serveur et dans l'écran). Deux copies ; l'une va diverger.
- Un changement au serveur a été clos avec le test du serveur au vert et personne n'a touché à
  l'écran.
- GOTCHAS a des entrées sans la partie « comment le détecter avant ». Ce sont des anecdotes, pas
  des anti-patrons.
- La carte n'a pas la famille des ports et le projet a des doubles de test. Le port est l'endroit où
  la méthode concentre le risque : s'il n'est pas dans la carte, personne ne va le regarder.
