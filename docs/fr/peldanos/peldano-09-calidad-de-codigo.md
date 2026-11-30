# Étape 9 — Qualité du code vérifiée par machine, avec une porte (contrat de l'échelon)

**Tronçon :** boucle.
**Quand :** se monte une seule fois, à l'ouverture du premier bloc fonctionnel (dès que le
démarrage est fini), et dès lors tourne seul à chaque commit, comme porte de l'intégration
continue ; chaque élément en attente se clôt avec la qualité au vert, après le test en rouge (8)
et avant le cas de test manuel (10). À la clôture de chaque bloc et avant chaque déploiement, le
rapport de qualité se lit avec le propriétaire. Dans un système hérité, la première exécution est
la ligne de base et les constats entrent dans le backlog avec leur marque de vitesse.
**Forme :** un seul envoi pour le monter ; ensuite, routine de chaque changement et lecture par
bloc.
**Taille :** obligatoire à son niveau minimum dans tout projet (un linter et une limite de taille
dans la chaîne) ; complet, tests de mutation inclus, dans tout projet qui aura des utilisateurs.
Les tests de mutation restent un renfort optionnel seulement quand il n'y a pas d'utilisateurs
réels (un outil interne, un prototype que personne d'autre ne fait tourner).

## À quoi il sert

Le propriétaire ne lit pas le code, et c'est tout l'intérêt de la méthode. Mais le code existe,
quelqu'un va le maintenir (le prochain agent, le prochain développeur), et un code qui marche
aujourd'hui et qui sera illisible demain est une dette qui se paie au troisième mois. Si personne
ne le lit, **c'est une machine qui doit le regarder** : des outils qui, à chaque commit, mesurent
ce qu'un relecteur humain regarderait et le transforment en un chiffre avec une limite. Je l'ai
fait dans tous mes projets, sans le nommer comme un échelon, et un audit de qualité m'a renvoyé un
composant de plus de deux mille lignes et un fichier de projet de presque dix mille
[Ref. 41](../REFERENCIAS.md#ref-41) : aucun des deux n'aurait passé une limite de taille écrite.
Le cliquet statique, qui empêche un chiffre de qualité d'empirer
[Ref. 35](../REFERENCIAS.md#ref-35), est la forme que je donne à cet échelon.

Ce qui se mesure par machine, par ordre d'importance : que le code respecte un style unique (le
*linter* et le *formateur*) ; qu'aucune fonction ni aucun fichier ne dépasse une taille ; que la
*complexité* de chaque fonction reste sous une limite ; qu'il n'y ait ni code dupliqué ni code
mort ; que les dépendances soient déclarées et utilisées ; que la *couverture* des tests ne
baisse jamais (le cliquet) ; et, si le langage le permet, que les types soient cohérents. Rien de
tout cela ne remplace le test en rouge : un code impeccable peut être faux. Ce que cela évite,
c'est le code correct que plus personne ne peut toucher.

Et ce que j'arrête de traiter comme un renfort optionnel dans tout projet qui aura des
utilisateurs : les **tests de mutation**. Je les avais laissés comme « optionnels, recommandés »
dans une version antérieure de ce document, et une évaluation externe de la méthode m'a fait
remarquer la contradiction : si la Partie F dit que la mutation est, pour autant que je sache, la
seule mesure qui, dans les études de 2026, a distingué les tests qui prouvent de ceux qui décorent,
cela n'a pas de sens de la laisser hors du « complet » justement dans les projets où un test
décoratif de plus fait du tort à quelqu'un. Un outil plante des erreurs exprès dans le code (il change un « supérieur » en
« supérieur ou égal », efface une ligne, inverse une condition) et lance les tests ; chaque erreur
que les tests n'attrapent pas est un *mutant qui survit*, et la proportion d'attrapés est le score.
C'est la mesure qui complète le rouge démontré de l'échelon 8 : le rouge prouve qu'un test
surveille le changement d'aujourd'hui ; la mutation mesure à quel point la batterie entière
surveille. Et c'est, pour autant que je sache, la seule qui, dans les études de 2026, a distingué
les tests qui prouvent de ceux qui décorent (Partie F du document principal).

**Si vous débutez.** Un *linter* est un programme qui lit le code et signale ce qui est mal écrit
ou dangereux (une variable qui ne sert à rien, une comparaison qui donne toujours la même chose),
comme le correcteur orthographique d'un traitement de texte. Un *formateur* le met en forme avec
un style unique (indentations, espaces) pour que tout le code semble écrit par la même main. La
*complexité* d'une fonction, c'est le nombre de chemins différents qu'elle peut prendre (chaque
« si » l'augmente) ; une fonction avec quarante chemins, personne ne la comprend. Le *code
dupliqué*, c'est le même bloc copié à deux endroits : le jour où l'on en corrige un, l'autre reste
faux. La *couverture* est le pourcentage du code qui est exécuté par au moins un test. Et un
*cliquet* est un mécanisme qui ne laisse qu'améliorer : le chiffre d'aujourd'hui est le plancher
de demain. Les *tests de mutation* sont un programme qui casse le code exprès, un petit changement
à la fois, et regarde si un test s'en aperçoit ; si aucun ne s'en aperçoit, ce morceau de code
n'est pas surveillé.

**Et une colonne qui manquait, qui entre avec D-084 : le document de conformité dit qui a vérifié
chaque critère.** `docs/CODE_QUALITY.md` et `docs/USABILITY.md` rapportent résultat par résultat
depuis l'ancre 3, et jusqu'au 2026-11-02 ils ne disaient pas **qui l'a dit**, de sorte qu'un critère
qu'un programme vérifie et un critère qu'une personne juge se lisaient pareil. Ce n'est pas une
hypothèse : dans le cycle que j'ai mesuré, un document de conformité a dû être corrigé et **six**
critères sont passés de « vérifié » à « non vérifiable », un seul restant vérifié, parce que le
vérificateur des autres était une personne qui n'a jamais exécuté les cas. L'agent n'a pas menti :
le document n'avait pas où dire à qui était le critère.

Ce qui entre, c'est la déclaration avec son dénominateur, qui est la même pièce que `CQ-19.1` demande
à n'importe quel instrument : `criteria_total` — combien de règles du catalogue s'appliquent au
projet, en comptant celles que personne n'a vérifiées —, `criteria_verified_by_a_program`,
`criteria_verified_by_a_person` — signées, avec un nom et une date — et `verification_debt`. Et,
critère par critère, `verified_by` avec l'**instrument que le catalogue déclare déjà** pour cette
règle : l'agent ne le choisit pas, il sort de la donnée, qui dit depuis qu'elle existe qu'un
`manual_case` est jugé par une personne et renvoie « passé ou échoué, avec un nom et une date ». La
règle que cela laisse : un critère dont l'instrument est `manual_case` et qui ne porte pas de
signature s'écrit `not_verifiable` et jamais comme accompli. Un critère qu'une personne doit juger et
que personne n'a jugé n'est pas un critère en règle : c'est un critère qui attend sa personne, et il
doit se lire ainsi.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.

- L'intégration continue qui tourne à chaque push (échelon 4).
- Le premier bloc fonctionnel ouvert, avec au moins un élément en attente construit : sans code,
  il n'y a pas de qualité à mesurer.
- Votre décision sur les limites, ou la disposition à accepter celles que l'agent propose, avec
  sa raison.
- L'audit précédent (13, ou N3 dans un système hérité), s'il y en a eu un.

## 2. Prompts

**Initial (monter la porte) :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- L'intégration continue qui tourne à chaque push (échelon 4), et le quota qu'il vous reste : les
  vérifications de qualité ajoutent des minutes.
- Au moins un élément en attente du premier bloc construit et clos avec l'échelon 8, pour qu'il y
  ait du vrai code à mesurer et non le squelette vide.
- Votre décision sur deux limites, écrite en une ligne : la taille maximum d'un fichier et d'une
  fonction (pour commencer, trois cents lignes et quarante), et si la couverture ne peut que
  monter. Le reste, l'agent le propose et vous l'approuvez.
- Dans un système hérité : `docs/AUDIT_[date].md` (N3), pour que l'agent ne rapporte pas ce qui
  est connu et que la première exécution soit la ligne de base.
- État minimum acceptable : la chaîne tourne, il y a le code d'un élément en attente clos, et
  vous avez écrit les deux limites.

> We are going to make the code quality verified by machine, because nobody is going to read the
> code. Set up, in continuous integration, on every push: (1) a linter and a formatter with one
> configuration for the whole repository, failing the build on any violation; (2) limits on the
> size of every file and every function ([file lines] and [function lines]) and on the complexity
> of every function, failing the build when exceeded; (3) detection of duplicated code and of dead
> code (unused functions, variables, imports, dependencies); (4) a test coverage report with a
> ratchet: the measured coverage of today becomes the floor, and the build fails if it drops; (5)
> type checking if the language allows it. Run all of it now on the current code and write
> `docs/CODE_QUALITY.md` with: the tools, the configuration, every limit with its current measured
> value, and the list of what fails today with where it is. Do not fix anything yet: what fails
> today becomes pending items, and I decide which limits apply now and which are raised with a
> date. Make the whole set a gate in `docs/GATES.md`: nothing is merged with quality red.
>
> Extend this gate to the screen frontier, as Annex H section 4 declares: no
> business rule inside a screen, one typed client for every server call, one
> home for shared state, no user-visible string outside the translation
> catalogue, a stable identifier and role on every interactive element,
> styling only through tokens, and automatic basic accessibility checks.
> Every rule carries its stable id, its severity and its named verifier; the
> thresholds and the exceptions are declared by me in the project
> configuration file, and a rule switched off with no written exception is a
> failure of the gate, not a decision. `docs/CODE_QUALITY.md` and
> `docs/USABILITY.md` report result by result, never as a single number. The
> catalogue is `docs/ANEXO_HEURISTICAS.md`: cite it, do not copy it.
>
> And the compliance documents say who verified, which is not the same thing as what was verified.
> `docs/CODE_QUALITY.md` and `docs/USABILITY.md` carry at their head four declarations, each one under
> its fixed key in English even when the file is in my language: `criteria_total`, how many rules of
> the catalogue apply to this project, counting the ones nobody has verified yet;
> `criteria_verified_by_a_program`, how many of those a program verified, with the command next to the
> figure; `criteria_verified_by_a_person`, how many a person signed, with a name and a date; and
> `verification_debt`, `none` when every criterion has its verifier, or `pending_verifier` and then the
> criteria nobody has verified yet, with who owes each verification and since when. Then, criterion by
> criterion, `verified_by` with the instrument the catalogue declares for that rule -- `auto_gate`,
> `matrix_query`, `e2e_per_profile` or `manual_case` -- read from the data and never chosen by you. And
> the rule this exists for: a criterion whose instrument is `manual_case` and carries no signature is
> written `not_verifiable`, never as met. A criterion a person has to judge and nobody judged is not a
> criterion in good standing: it is a criterion waiting for its person, and it has to read that way.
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
> Nous allons faire en sorte que la qualité du code soit vérifiée par machine, parce que personne
> ne va lire le code. Monte, dans l'intégration continue, à chaque push : (1) un linter et un
> formateur avec une seule configuration pour tout le dépôt, qui font échouer la construction à la
> moindre violation ; (2) des limites à la taille de chaque fichier et de chaque fonction
> ([lignes par fichier] et [lignes par fonction]) et à la complexité de chaque fonction, qui font
> échouer la construction quand elles sont dépassées ; (3) la détection du code dupliqué et du
> code mort (fonctions, variables, imports et dépendances inutilisés) ; (4) un rapport de
> couverture de tests avec cliquet : la couverture mesurée aujourd'hui devient le plancher, et la
> construction échoue si elle baisse ; (5) la vérification des types si le langage le permet.
> Lance tout cela maintenant sur le code actuel et écris `docs/CODE_QUALITY.md` avec : les outils,
> la configuration, chaque limite avec sa valeur mesurée actuelle, et la liste de ce qui échoue
> aujourd'hui avec l'endroit où c'est. Ne corrige rien encore : ce qui échoue aujourd'hui devient
> des éléments en attente, et c'est moi qui décide quelles limites s'appliquent tout de suite et
> lesquelles sont relevées avec une date. Fais de l'ensemble une porte dans `docs/GATES.md` : rien
> n'est fusionné avec la qualité au rouge.
>
> Étendez cette porte à la frontière de l'écran, comme la section 4 de
> l'Annexe H le déclare : aucune règle métier dans un écran, un seul client
> typé pour chaque appel au serveur, un seul endroit pour l'état partagé,
> aucun texte visible hors du catalogue de traductions, un identifiant et un
> rôle stables sur chaque élément interactif, des styles uniquement par
> jetons et des contrôles automatiques d'accessibilité de base. Chaque règle
> porte son identifiant stable, sa sévérité et son vérificateur nommé ; les
> seuils et les exceptions sont déclarés par moi dans le fichier de
> configuration du projet, et une règle éteinte sans exception écrite est
> une défaillance de la porte, pas une décision. `docs/CODE_QUALITY.md` et
> `docs/USABILITY.md` rendent compte résultat par résultat, jamais en un
> seul nombre. Le catalogue est `docs/ANEXO_HEURISTICAS.md` : citez-le, ne
> le copiez pas.
>
> Et les documents de conformité disent qui a vérifié, ce qui n'est pas la même chose que ce qui a été
> vérifié. `docs/CODE_QUALITY.md` et `docs/USABILITY.md` portent en tête quatre déclarations, chacune
> sous sa clé fixe en anglais même si le fichier est dans ma langue : `criteria_total`, combien de
> règles du catalogue s'appliquent à ce projet, en comptant celles que personne n'a encore vérifiées ;
> `criteria_verified_by_a_program`, combien d'entre elles un programme a vérifiées, avec la commande à
> côté du chiffre ; `criteria_verified_by_a_person`, combien une personne a signées, avec un nom et une
> date ; et `verification_debt`, `none` quand chaque critère a son vérificateur, ou `pending_verifier`
> et alors les critères que personne n'a encore vérifiés, avec qui doit chaque vérification et depuis
> quand. Ensuite, critère par critère, `verified_by` avec l'instrument que le catalogue déclare pour
> cette règle — `auto_gate`, `matrix_query`, `e2e_per_profile` ou `manual_case` —, lu dans la donnée et
> jamais choisi par toi. Et la règle pour laquelle cela existe : un critère dont l'instrument est
> `manual_case` et qui ne porte pas de signature s'écrit `not_verifiable`, jamais comme accompli. Un
> critère qu'une personne doit juger et que personne n'a jugé n'est pas un critère en règle : c'est un
> critère qui attend sa personne, et il doit se lire ainsi.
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

Ce que je lui demande : les cinq vérifications qu'un relecteur humain ferait, faites par machine
et avec la construction au rouge comme conséquence, parce qu'une vérification qui ne bloque pas
est un conseil ; les limites avec leur valeur mesurée, pour que la limite sorte du chiffre et non
d'une opinion ; le cliquet de couverture, qui est la pièce qui empêche la qualité de se dégrader
toute seule ; et **ne rien corriger encore**, parce que dans un système avec du code déjà écrit la
première exécution donne toujours du rouge et la décision de ce qui se corrige maintenant et de ce
qui se tolère avec une date m'appartient.

**Routine (va dans le contrat de collaboration) :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- `docs/CODE_QUALITY.md` lu par vous : comprenez-vous chaque limite et pourquoi elle est là ?
- Votre décision sur la liste de ce qui échoue aujourd'hui : ce qui se corrige maintenant (un
  élément en attente pour chaque) et ce qui se tolère avec une date, écrite dans le même fichier.
- `docs/WORKING_AGREEMENT.md`, où va la routine.
- État minimum acceptable : la porte est au vert ou chaque rouge a son élément en attente ou sa
  date.

> Every pending item is closed with the quality gate green: linter, formatter, size and
> complexity limits, no new duplication, no dead code, coverage at or above the ratchet. A quality
> failure is fixed in the same commit, never silenced with an exception, and a limit is never
> raised to pass; if a limit must change, say so with the reason and I decide. At the close of
> every block, show me `docs/CODE_QUALITY.md` with the numbers of the block against the previous
> one.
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
> Tout élément en attente se clôt avec la porte de qualité au vert : linter, formateur, limites de
> taille et de complexité, pas de duplication nouvelle, pas de code mort, couverture égale ou
> supérieure au cliquet. Un échec de qualité se corrige dans le même commit, ne se fait jamais
> taire avec une exception, et une limite ne se relève jamais pour passer ; si une limite doit
> changer, dis-le avec la raison et c'est moi qui décide. À la clôture de chaque bloc, montre-moi
> `docs/CODE_QUALITY.md` avec les chiffres du bloc face au précédent.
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

Ce que je lui demande : que la qualité fasse partie de la clôture de chaque élément en attente et
ne soit pas une tâche à part ; l'interdiction de faire taire (un modèle face à un linter au rouge
a tendance à ajouter l'exception au lieu de corriger, parce que c'est plus rapide) et de relever
la limite ; et la lecture par bloc, qui est le seul moment où vous, vous regardez les chiffres.

**Obligatoire dans tout projet qui aura des utilisateurs (optionnel seulement sans utilisateurs
réels) : tests de mutation.**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- La porte de qualité montée et au vert, avec la couverture mesurée dans `docs/CODE_QUALITY.md`.
- Au moins un bloc fonctionnel clos avec l'échelon 8, pour qu'il y ait des tests à muter.
- Votre décision sur le périmètre, écrite en une ligne : tout le code (cher, et cela n'a de sens
  qu'une fois, comme ligne de base) ou seulement les lignes changées par chaque élément en attente
  (le cas normal).
- État minimum acceptable : il y a une couverture mesurée et il y a un bloc clos.

> Add mutation testing to the quality gate, [on the whole codebase | only on the lines changed by
> each pending item]: a tool that plants small deliberate bugs in the code (a flipped condition, a
> deleted line, a changed operator) and runs the tests. Run it now and write in
> `docs/CODE_QUALITY.md`: the tool, the scope, the number of mutants planted, how many the tests
> killed, how many survived and where. Do not fix anything yet: every surviving mutant in code
> that matters becomes a pending item for a test that catches it, and I decide which ones matter.
> From now on, report the mutation score at the close of every block next to the coverage, and
> treat a drop as a quality failure.
>
> And in the row of every affirmation whose test you just mutated, write in
> `docs/PROFILE_MATRIX.md` the mutant that test caught: the row is where the
> coverage of an affirmation can be counted, and a mutant that survived leaves
> that cell empty (Annex H, CQ-28.3).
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
> Ajoute des tests de mutation à la porte de qualité, [sur tout le code | seulement sur les lignes
> changées par chaque élément en attente] : un outil qui plante exprès de petites erreurs dans le
> code (une condition inversée, une ligne effacée, un opérateur changé) et lance les tests.
> Lance-le maintenant et écris dans `docs/CODE_QUALITY.md` : l'outil, le périmètre, le nombre de
> mutants plantés, combien les tests en ont tués, combien ont survécu et où. Ne corrige rien
> encore : chaque mutant qui survit dans du code qui compte devient un élément en attente pour un
> test qui l'attrape, et c'est moi qui décide lesquels comptent. Dès maintenant, rapporte le score
> de mutation à la clôture de chaque bloc à côté de la couverture, et traite une baisse comme un
> échec de qualité.
>
> Et dans la ligne de chaque affirmation dont tu viens de muter le test, note dans
> `docs/PROFILE_MATRIX.md` le mutant que ce test a attrapé : la ligne est l'endroit où la
> couverture d'une affirmation peut se compter, et un mutant qui a survécu laisse cette cellule
> vide (annexe H, CQ-28.3).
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

Ce que je lui demande : la mesure que la couverture ne donne pas (la couverture dit quel code a été
exécuté ; la mutation dit quel code est surveillé) ; le périmètre limité aux lignes changées, qui
est ce qui rend le coût payable à chaque élément en attente ; **ne rien corriger encore**, parce
que décider quel mutant compte m'appartient ; et le score à la clôture de chaque bloc, à côté de la
couverture, avec une baisse traitée comme du rouge.

## 3. Résultat attendu

- Le linter, le formateur, les limites, la détection de duplication et de code mort, la
  couverture avec cliquet et les types, qui tournent à chaque push et passent au rouge quand il
  le faut.
- `docs/CODE_QUALITY.md` avec les outils, la configuration, les limites avec leur valeur mesurée,
  et la liste de ce qui échoue avec son élément en attente ou sa date.
- La porte dans `docs/GATES.md` et la routine dans le contrat.
- Dans tout projet qui a des utilisateurs : le score de mutation dans `docs/CODE_QUALITY.md`, par
  bloc, à côté de la couverture, et un élément en attente pour chaque mutant qui survit dans du
  code qui compte.

- En tête de `docs/CODE_QUALITY.md` et de `docs/USABILITY.md` : `criteria_total`,
  `criteria_verified_by_a_program`, `criteria_verified_by_a_person` et `verification_debt` ; et,
  critère par critère, `verified_by` avec l'instrument que le catalogue déclare pour cette règle.

## 4. Vérification de complétude (vous la faites vous-même, sans lire de code)

- Demandez-lui le lien de la dernière exécution de la chaîne : la qualité est-elle au vert ?
- Demandez-lui de mettre exprès, dans une branche, une fonction de cent lignes et une variable
  inutilisée : la chaîne passe-t-elle au rouge pour les deux choses ?
- La couverture d'aujourd'hui est-elle supérieure ou égale à celle de la clôture du bloc
  précédent ? Demandez les deux chiffres.
- Y a-t-il une exception au linter dans le code ? Demandez-lui la liste ; chacune doit avoir sa
  raison écrite.
- Une limite a-t-elle été relevée depuis la première exécution ? Avec quelle raison et qui l'a
  décidé ?
- Si le projet a des utilisateurs réels : les tests de mutation tournent-ils ? Sinon, quelle raison
  écrite justifie de ne pas les avoir ?
- S'il y a des tests de mutation : combien de mutants ont survécu dans le dernier bloc, et chacun
  a-t-il son élément en attente ou sa raison écrite ?
- Chaque instrument de la chaîne vient-il avec son reçu : combien d'éléments il s'attendait à
  parcourir à côté de combien il en a parcouru, de quoi il dépend, et ce qu'il rapporte quand il
  n'a pas pu regarder ? Demande une exécution où l'instrument n'a pas pu regarder : si ce résultat
  se lit comme le vert, CQ-19 n'est pas remplie, quoi que dise le pourcentage.

- Prends un critère qui se lit comme accompli et demande qui l'a dit : si son instrument est
  `manual_case`, il doit y avoir un nom et une date. S'ils n'y sont pas, ce critère n'est pas
  accompli : il attend sa personne, et le document doit dire `not_verifiable`.
- `criteria_total` compte-t-il aussi les règles que personne n'a encore regardées ? Un total égal à
  la somme de ce qui a été vérifié est le dénominateur arrangé que `CQ-19.1` interdit.

## 5. Signaux d'alarme

- La qualité est passée au vert du premier coup sur du code déjà écrit. Ce n'est presque jamais
  vrai : les limites sont beaucoup trop lâches.
- L'agent propose « de désactiver cette règle parce qu'elle est trop stricte ». Parfois il a
  raison ; cela doit toujours passer par vous avec la raison écrite.
- La couverture monte parce qu'on a ajouté des tests qui ne prouvent rien (le vert qui cache un
  bug, échelon 8). Le cliquet mesure la quantité ; le rouge démontré mesure la qualité. Ils vont
  ensemble.
- Un fichier a grossi jusqu'à la limite et a été coupé en deux fichiers au même contenu. C'est la
  duplication déguisée en conformité.
- La couverture est haute et le score de mutation est bas. Ce sont des tests qui exécutent le code
  sans rien vérifier : le cas exact que le rouge démontré de l'échelon 8 cherche à éviter.
- Le projet a des utilisateurs réels et personne n'a lancé les tests de mutation ni écrit
  pourquoi. « C'est optionnel » a cessé d'être une raison valable pour un projet qui a des
  utilisateurs.
- Le document de conformité a tous ses critères comme accomplis et pas une seule signature. Le plus
  probable n'est pas que le système soit impeccable : c'est que ce que personne n'a vérifié a été
  compté comme vérifié. Demande les noms et les dates, critère par critère.
