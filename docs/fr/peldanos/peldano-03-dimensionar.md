# Étape 3 — Dimensionner avant de concevoir l'architecture (contrat de l'échelon)

**Tronçon :** démarrage.
**Quand :** une fois, après la définition et avant de monter le squelette ;
on le refait si le métier change d'échelle.
**Forme :** conversation : l'agent calcule et présente des options ; vous choisissez.
**Taille :** obligatoire toujours, mais proportionnel : dans un petit projet, le dimensionnement
peut tenir en une demi-page et une seule décision (« ça tient dans SQLite pendant des années »).
Ce qu'il ne peut pas, c'est ne pas se faire, parce que la question « de combien ça va grandir ? »
coûte cinq minutes et la mauvaise réponse coûte des semaines.

## À quoi il sert

Prenez les décisions structurelles — quel moteur de base de données, si l'interface est synchrone
ou asynchrone, combien de concurrence — avec des chiffres et non avec du goût. C'est l'échelon
qu'il coûte le plus cher de sauter, et je le dis en connaissance de cause : dans un de mes
systèmes, j'ai démarré avec des fichiers JSON et quand j'ai mesuré, il s'est avéré que cela allait
générer 3,4 millions de lignes par an ; changer l'interface ensuite a coûté une étape entière de
réingénierie [Ref. 15](../REFERENCIAS.md#ref-15).

Il y a un point clé qu'il vaut la peine de garder présent à l'esprit : **il y a des données que
seul le métier possède** (combien d'entités, combien d'événements par entité, combien d'opérateurs
au pic, combien de temps il faut conserver) et le modèle ne peut pas les inférer. Ce qu'il peut
inférer, c'est ce qui en dérive. C'est pourquoi le prompt lui exige d'évaluer si les données
primaires sont complètes et de demander celles qui manquent, au lieu de les estimer avec un air
sûr de lui. Celui qui sait ce qui lui manque pour calculer, c'est le modèle, pas un formulaire.

Et une seconde idée que je veux que vous emportiez : les **décisions asymétriques**. Il y a des
décisions qui coûtent très peu si vous les prenez et qu'elles se révèlent inutiles, et énormément
si vous ne les prenez pas et qu'elles se révèlent nécessaires. L'interface de persistance
asynchrone dès la première ligne est l'exemple canonique : si le moteur finit par être synchrone,
il y a un `await` de trop ; s'il finit par être asynchrone et que vous ne l'avez pas prévu, il faut
tout réécrire. Ces décisions-là, prenez-les toujours quand elles sont bon marché, même si
aujourd'hui elles ne sont pas nécessaires.

Et il y a une seconde moitié que le nom de l'échelon annonce depuis le premier jour : **la
conception**. Dimensionner n'est pas une fin ; c'est ce qui vous laisse choisir la forme grossière du
système —un programme ou plusieurs qui se parlent, une base ou plusieurs, avec ou sans un tampon
entre les parties— avec les chiffres à la vue. C'est pourquoi l'échelon a un troisième prompt,
enchaîné au registre que le deuxième vient d'écrire : les mêmes chiffres, utilisés pour la décision
la plus chère à changer ensuite.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- **Relevé des données de volumétrie** du métier, nommé ainsi de façon générique : entités
  principales et leur croissance, événements par entité, opérateurs simultanés et horaire du pic,
  durée de conservation des données, charges exceptionnelles (campagnes, clôtures), croissance
  attendue. Le relevé est par nature incomplet ; l'agent évalue et demande.
- S'il y a un système antérieur : un accès en lecture à sa base pour tirer des chiffres réels au
  lieu d'estimations.
- `PROJECT.md` et l'arbre sémantique (échelon 2) : les entités de l'arbre sont celles qu'il faut
  dimensionner.

- **Les grandeurs qui forcent la forme du système**, nommées de façon générique : utilisateurs,
  données pertinentes, clients et données stockées, transactions par jour par client et par
  utilisateur, interfaces avec d'autres systèmes et échanges par interface, fonctionnalités qui
  utilisent l'intelligence artificielle et appels par jour, et tout ce qui est propre et particulier
  au système que nulle de ces lignes ne nomme. Ce sont des données du métier : l'agent les demande,
  il ne les estime pas.

## 2. Prompts

**Initial :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- `docs/VOLUME_SURVEY.md` : le relevé de volumétrie, écrit avec le propriétaire du domaine (ou
  avec vous-même, si le projet est le vôtre). Pour chaque entité principale de l'arbre sémantique
  : combien il y en a aujourd'hui, combien s'en ajoutent par mois, combien d'événements chacune
  génère (un rendez-vous génère trois messages ; une autorisation génère tant de requêtes) ;
  combien de personnes travaillent au pic et à quelle heure est le pic ; combien de temps les
  données sont conservées ; quelles charges exceptionnelles il y a (campagnes, clôtures de mois,
  le lundi après un jour férié) ; quelle croissance ils attendent et si le système pourrait être
  vendu à d'autres. Et le plus important : pour chaque chiffre, d'où il sort (« la responsable l'a
  dit », « compté dans le cahier de septembre », « supposé »). Les suppositions se marquent comme
  des suppositions ; elles ne se déguisent pas en données.
- `PROJECT.md` et `docs/SEMANTIC_TREE.md` (échelon 2), clos : les entités à dimensionner sont
  celles de l'arbre.
- S'il y a un système antérieur avec une base de données : un accès en lecture seule pour que
  l'agent sorte des chiffres réels au lieu d'estimations, avec la chaîne de connexion gardée hors
  du dépôt et le nom de la variable noté dans le relevé.
- État minimum acceptable : toute entité de l'arbre a au moins un chiffre avec sa source, même si
  plusieurs disent « supposé ». L'agent va vous demander les suppositions ; cette demande, c'est
  l'échelon qui fonctionne.
> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
> Avant de proposer une architecture quelconque, nous allons dimensionner le système. Lis
> `PROJECT.md` et le relevé de volumétrie dans `docs/VOLUME_SURVEY.md`. Distingue les données
> primaires (des faits que seul le métier connaît) des données dérivées (ce qui peut se calculer à
> partir des primaires). Évalue si les données primaires sont assez complètes pour calculer ce qui
> suit ; s'il manque une donnée primaire, ou si elle est marquée comme supposée, demande-moi toutes
> celles qui manquent avant de continuer. N'estime jamais une donnée primaire. Si un système
> antérieur peut être consulté, utilise ses chiffres réels et dis d'où vient chacun. Avec les
> primaires complètes, calcule, en montrant le calcul : lignes par an des trois plus grandes
> tables, concurrence au pic, taille des données à cinq ans, et ce qui casse en premier si tout
> est multiplié par dix. Ensuite présente trois options de persistance et de concurrence, chacune
> avec le coût de migrer vers les autres plus tard. Ne choisis pas : c'est moi qui choisis.
> N'écris pas de code.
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

Ce que je lui demande, clause par clause : distinguer les primaires des dérivées (c'est la
distinction qui évite l'invention) ; **demander les primaires qui manquent et ne jamais les
estimer** ; utiliser les chiffres réels du système antérieur quand il existe, avec leur source ;
calculer les dérivées avec le calcul à la vue, pour que vous puissiez le refaire ; le scénario
« fois dix », qui est ce qui révèle ce qui casse en premier ; trois options avec le coût de migrer
entre elles, parce que la décision n'est pas seulement « laquelle » mais « combien coûte une
erreur » ; et qu'il ne choisisse pas et n'écrive pas de code, parce que cet échelon est de
décision, pas de construction.

**De clôture :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Les trois options que l'agent a présentées, lues, et au moins un calcul refait à la main par
  vous (les lignes par an de la plus grande table, par exemple) : il doit vous donner la même
  chose.
- Les données primaires qu'il vous a demandées, obtenues pour de vrai (dans le cahier, en
  demandant au propriétaire) et données dans le chat ; aucune estimée par vous pour vous en
  sortir.
- Votre choix, avec la lettre de l'option et une raison d'une ligne, décidé par vous et, s'il y a
  un propriétaire, avec lui.
- État minimum acceptable : le calcul refait coïncide, les suppositions sont devenues des données
  avec leur source, et l'option est choisie. Si le calcul ne coïncide pas, ne clôturez pas :
  demandez.
> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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
> Je choisis l'option [B]. Enregistre dans `docs/SIZING.md` : les données primaires avec leur
> source, les dérivées avec leur calcul, les trois options, celle qui est choisie et pourquoi, et
> les décisions que nous prenons « au cas où » même si elles ne sont pas nécessaires aujourd'hui
> (par exemple : l'interface de persistance est asynchrone dès la première ligne, même si le
> premier moteur est synchrone). Inclus les questions que tu as posées et mes réponses.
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

Ce que je lui demande : le registre complet, avec les sources et les calculs ; l'option choisie et
la raison ; et les décisions asymétriques écrites, parce que si elles restent implicites, elles ne
sont pas respectées.

**D'architecture :**

**Avant d'envoyer le prompt**, vous devez avoir ceci, et les grandeurs, c'est vous qui les écrivez,
pas l'agent :

- `docs/SIZING.md` clos par le prompt précédent : les données primaires avec leur source, les
  dérivées avec leur calcul, l'option choisie et les décisions asymétriques. La forme du système se
  choisit contre ces chiffres ; s'ils ne sont pas là, il n'y a rien contre quoi la choisir.
- Les grandeurs du système, ajoutées au relevé (`docs/VOLUME_SURVEY.md`) avec la source de chacune :
  combien d'utilisateurs ; combien de données pertinentes ; combien de clients et combien de données
  stockées ; combien de transactions par jour, par client et par utilisateur ; combien d'interfaces
  avec d'autres systèmes et combien d'échanges par interface et par jour ; combien de
  fonctionnalités vont utiliser l'intelligence artificielle et combien d'appels par jour ; et tout
  ce qui est propre et particulier à votre système que nulle de ces lignes ne nomme. Cette dernière
  ligne n'est pas du remplissage : c'est elle qui évite que la forme du système soit choisie contre
  la liste de quelqu'un d'autre.
- La grandeur que vous ne savez pas, écrivez-la « je ne sais pas » et non avec un chiffre. L'agent va
  vous la demander, et cette demande, c'est l'échelon qui fonctionne : un chiffre inventé ici se
  paie dans la forme du système, qui est la décision la plus chère à changer ensuite.
- État minimum acceptable : le dimensionnement clos, chaque grandeur avec une valeur et sa source ou
  avec un « je ne sais pas » écrit, et vous avec du temps pour choisir, parce que ce choix ne se
  délègue pas.

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
> Maintenant nous allons choisir la forme du système, contre les chiffres que nous venons de
> mesurer et non par goût. Lis `docs/SIZING.md`, `PROJECT.md` et le relevé de volumétrie dans
> `docs/VOLUME_SURVEY.md`. Les grandeurs qui forcent la forme sont celles-ci, et ce sont des
> faits de mon métier, jamais à toi de les estimer : combien d'utilisateurs ; combien de données
> pertinentes ; combien de clients et combien de données stockées ; combien de transactions par
> jour, par client et par utilisateur ; combien d'interfaces avec d'autres systèmes et combien
> d'échanges par interface et par jour ; combien de fonctionnalités vont utiliser l'intelligence
> artificielle et combien d'appels par jour ; et tout ce qui est propre et particulier à ce
> système que nulle de ces lignes ne nomme. Évalue si ces grandeurs sont complètes ; s'il en
> manque une, ou si elle est écrite comme quelque chose que je ne sais pas, demande-moi toutes
> celles qui manquent avant de continuer, et n'en estime aucune. Avec elles complètes, présente
> la forme du système selon ces axes, et pour chaque axe donne-moi l'option que tu recommandes,
> la grandeur qui la force et ce que coûterait de migrer vers les autres options plus tard : un
> seul programme ou plusieurs qui se parlent ; une persistance ou une persistance découpée ; en
> quelles couches le système se divise et si chacune peut être déployée seule ; avec ou sans un
> tampon entre les parties qui absorbe les pics ; et, quand les grandeurs disent que la demande
> est forte, ce que le système fait pour ne pas saturer sa propre pile —s'il ne fait rien,
> dis-le avec ces mots au lieu de le laisser de côté—. Ensuite, en dehors de ces axes, écris ce
> qui est propre et particulier à ce système et qu'aucun axe ne couvre : cet espace fait partie
> de la réponse et n'est pas un ajout. Ne choisis pas : c'est moi qui choisis. Quand j'aurai
> choisi, consigne-le dans `docs/ARCHITECTURE.md` : les grandeurs avec leur source, la forme
> choisie axe par axe avec la grandeur qui la force et le coût de migrer, ce qui est propre à ce
> système, ce qu'il fait sous forte demande, et les questions que tu m'as posées avec mes
> réponses. N'écris pas de code.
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

Ce que je lui demande, clause par clause : que la forme du système soit choisie **contre les
chiffres** et non contre une habitude ; que les grandeurs soient les miennes et qu'il me les demande
au lieu de les estimer, ce qui est la même exigence que le premier prompt appliquée à la décision la
plus chère à défaire ; des axes fixes, parce qu'il y a des choses qui se décident dans tout système
et qu'il vaut mieux les décider à la vue plutôt que par omission ; que chaque axe nomme **la
grandeur qui le force**, qui est la seule chose qui distingue une architecture choisie d'une
architecture héritée de l'habitude du modèle ; le coût de migrer, parce que la question n'est pas
seulement « laquelle » mais « combien coûte une erreur » ; l'espace ouvert en dehors des axes, parce
qu'aucune liste d'axes ne couvre ce qui est propre à un système et que l'UX-29 demande cet espace
aussi dans la conception ; ce qu'il fait sous forte demande **déclaré même quand il ne fait rien**,
parce que « il ne fait rien » est une réponse et le silence non ; et qu'il ne choisisse pas et
n'écrive pas de code, parce que cet échelon est toujours de décision et non de construction.

## 3. Résultat attendu

Un fichier `docs/SIZING.md` avec :

- La date et qui a décidé.
- Un tableau des données primaires : valeur, source (donnée par le métier / mesurée dans le
  système antérieur), date. Aucune avec la source « supposé ».
- Un tableau des données dérivées : valeur, de quelles primaires elle sort, le calcul.
- Le scénario « fois dix » : ce qui casse en premier.
- Les trois options numérotées, avec le coût de migrer entre elles.
- Celle qui est choisie et la raison, en une ou deux phrases.
- Les décisions asymétriques, listées.
- Les questions que l'agent a posées et les réponses.

Et un fichier `docs/ARCHITECTURE.md` avec :

- La date et qui a choisi.
- Les grandeurs, avec leur valeur et leur source. Aucune avec la source « supposé ».
- La forme choisie, axe par axe : l'option, la grandeur qui la force et le coût de migrer vers les
  autres.
- Ce qui est propre et particulier à ce système, en dehors des axes.
- Ce que le système fait sous forte demande pour ne pas saturer sa propre pile, ou la phrase qui dit
  qu'il ne fait rien.
- Les questions que l'agent a posées et les réponses.

## 4. Vérification de complétude

- Y a-t-il une donnée primaire avec la source « supposé » ou sans source ? S'il y en a une,
  l'échelon n'est pas gravi : l'agent devait la demander.
- Chaque donnée dérivée montre-t-elle de quelles primaires elle sort et avec quel calcul ?
  Pouvez-vous refaire un calcul à la main et retrouver le résultat ?
- Y a-t-il trois options et une choisie avec la raison écrite ?
- Dit-il ce qui se passe si la volumétrie est multipliée par dix ?
- Les décisions asymétriques sont-elles écrites, ou sont-elles restées implicites ?
- L'agent a-t-il posé des questions ? S'il a présenté des chiffres sans avoir posé une seule
  question, méfiez-vous.

- `docs/ARCHITECTURE.md` existe-t-il, daté et disant qui a choisi ?
- Chaque axe nomme-t-il la grandeur qui le force ? Un axe choisi sans chiffre à côté, c'est du goût
  écrit avec un format.
- Le coût de migrer vers les autres options est-il là, axe par axe ?
- Y a-t-il quelque chose d'écrit en dehors des axes ? S'il n'y a rien de propre, la forme a été
  choisie contre la liste de quelqu'un d'autre et non contre votre système.
- Dit-il ce qu'il fait sous forte demande ? « Il ne fait rien » compte ; ne rien dire, non.

## 5. Signaux d'alarme

- Les trois scénarios d'options mènent à la même conclusion. L'agent avait déjà choisi et a monté
  les deux autres pour la forme.
- Un chiffre dérivé a plus de précision que les primaires dont il sort (« 1 234 567 lignes » à
  partir de « quelque 5 000 familles »). La précision est fausse.
- Le scénario « fois dix » dit « il ne se passe rien ». Il se passe toujours quelque chose ; s'il
  ne l'a pas trouvé, il ne l'a pas cherché.
- La forme choisie est celle que l'agent propose toujours, et les chiffres n'apparaissent sur aucune
  ligne. Il a choisi avant de mesurer, puis a cherché de quoi le justifier.
- Les grandeurs de l'architecture sont sorties complètes et rondes sans que l'agent ne demande rien.
  Ou il les a estimées, ou il les a copiées du relevé sans regarder si elles y étaient.
