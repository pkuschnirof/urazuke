# Étape 5 — Le plan, ce sont les éléments en attente : la spécification détaillée vit dans chacun (contrat de l'échelon)

**Tronçon :** boucle.
**Quand :** le registre se crée à l'ouverture du premier bloc fonctionnel, dès que le démarrage se
termine ; chaque nouveau bloc commence en convertissant la demande du client en éléments en attente
spécifiés ; la routine s'utilise à chaque session pendant tout le projet ; la documentation de
l'élément fait s'écrit à sa clôture, dans la même session.
**Forme :** un seul envoi à l'ouverture de chaque bloc ; ensuite, routine de chaque session.
**Taille :** obligatoire dans tout projet. C'est l'échelon qui rend tous les autres traçables :
sans éléments en attente numérotés et spécifiés, il n'y a nulle part où accrocher ni la
spécification ni la preuve.

## À quoi il sert

Ayez une seule file de travail, avec un ordre et une porte, qui soit la vérité du projet. Il n'y a
pas de « plan » d'un côté et de « tâches » de l'autre : la liste des éléments en attente EST le
plan. Cela évite la longue spécification qui est dépassée au bout de deux semaines et devient
obsolète [Ref. 17](../REFERENCIAS.md#ref-17), et le travail dont personne ne sait pourquoi il a été
fait [Ref. 7](../REFERENCIAS.md#ref-7).

Mais il y a plus, et c'est ce qui distingue cet échelon d'une liste de tâches quelconque. Dans la
méthode classique existait un document de spécification des exigences, long, qui décrivait tout ce
que le système devait faire et qui vieillissait avant d'être terminé. Ici, ce document se
décompose : **la spécification détaillée vit dans chaque élément en attente**. Un élément bien
écrit apporte : le nœud de l'arbre sémantique dont il pend ; le récit utilisateur ou cas
d'utilisation qui l'origine, avec les mots du client ; la description détaillée ; les règles
métier applicables, avec leur décision et leur date ; les données qui entrent et sortent ; les
écrans affectés, avec le prototype s'il y en a un ; les cas limites et les exceptions ; les
critères d'acceptation sous la forme « étant donné, quand, alors » ; et comment on vérifie. La
somme des éléments en attente est la spécification du système, et la traçabilité (exigence →
élément en attente → test → commit) n'est pas une matrice à part : c'est l'élément lui-même.

Et la troisième chose, qui boucle la boucle : **les éléments en attente clos sont de la
documentation**. Quand un élément se clôt, on ne l'efface pas et on ne l'archive pas vide : il
reste avec sa spécification, la décision qui l'a originé, la preuve avec laquelle il a été clos (les
chiffres du rouge et du vert, la capture, le chiffre mesuré), le commit et la date. La file des
éléments clos est l'historique fonctionnel du système : ce qui a été construit, pourquoi, quand et
comment ça a été testé. De là sortent le journal des modifications, les nouvelles sections du
manuel, et la réponse à « pourquoi le système fait-il cela ? » six mois plus tard.

Et depuis le 2026-11-29 cette étape écrit une pièce de plus, celle qui rend comptable tout ce qui
précède : **le tableau de la spécification**. Ce n'est pas une liste de fonctionnalités. Chaque
affirmation sur ce que le système doit respecter — la volumétrie qu'il supporte, le temps de
réponse visé, les conditions de conception du cas général, celles des cas particuliers, celles
des cas limites, les pièces à construire — entre comme une ligne avec sa catégorie, fonctionnelle
ou non fonctionnelle, avec le test qui la couvre et avec le rouge avec lequel on l'a vue échouer.
Il vit dans `docs/PROFILE_MATRIX.md`, qui est la matrice de l'annexe H devenue grande, et le
document de la spécification — `docs/SPEC.md` — **s'écrit À PARTIR de ce tableau et jamais à côté
de lui** : ainsi il n'y a pas de troisième copie de la même vérité, ce qui est précisément ce que
cette étape existe pour éviter. Les cellules ne sont pas remplies par une seule étape, et chacune
dit à qui elle appartient : l'affirmation et sa catégorie ici, le rouge à la 8, le mutant à la 9,
le nombre mesuré à la 19 (annexe H, CQ-28 et CQ-29).

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- La demande du client pour le bloc, en prose, telle qu'il la dirait, avec ses ambiguïtés. Si vous
  avez rédigé des cas d'utilisation ou des récits utilisateur pendant l'ingestion, tant mieux : ce
  sont l'unité naturelle d'un bloc.
- L'arbre sémantique (échelon 2), pour accrocher chaque élément en attente à son nœud.
- Les audits et les constats des tests humains, s'il y en a déjà eu.
- `PROJECT.md` et `docs/STATUS.md`.
- Les affirmations que tu as déjà déclarées à l'étape 3 — la volumétrie, l'enveloppe matérielle,
  le temps de réponse visé —, parce qu'elles entrent comme lignes du tableau de la spécification
  dès que le tableau naît ici.

## 2. Prompts

**Pour ouvrir un bloc :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- La demande du client pour ce bloc, écrite en prose, telle qu'il la dirait, avec ses ambiguïtés.
  Elle va dans `docs/INITIAL_SURVEY.md` sous un titre portant le nom du bloc, ou dans un fichier à
  part (par exemple `docs/blocks/BLOCK_01_REQUEST.md`) ; le prompt dit « the client's request for
  this block » sans chemin, alors dites-lui dans le chat où elle est. Si vous avez écrit des cas
  d'utilisation ou des récits utilisateur pendant l'ingestion, ils vont là : ce sont l'unité
  naturelle du bloc. Si le propriétaire vous a donné une priorité, elle aussi. Ne l'« améliorez »
  pas vous-même : les ambiguïtés sont ce que l'agent doit demander.
- `docs/SEMANTIC_TREE.md` (échelon 2), à jour : chaque élément en attente va s'accrocher à un
  nœud de là.
- `PROJECT.md` et `docs/STATUS.md` (échelon 2), à jour.
- S'il y a eu des audits (échelon 13) ou des tests humains (la vue humaine à la clôture du bloc
  précédent) : leurs constats, dans `docs/AUDIT_[date].md` ou notés dans l'état vivant, parce que
  ce sont des éléments en attente candidats pour ce bloc.
- Si l'étape 3 a déjà tourné : `docs/SIZING.md` et `docs/ARCHITECTURE.md` sous la main, parce que
  ce qu'ils déclarent devient des lignes du tableau de la spécification et ne se redemande pas.
- État minimum acceptable : la demande du bloc est écrite avec les mots du client, et l'arbre a
  les nœuds de ce bloc, ou la demande laisse voir lesquels manquent.
> We are going to turn everything that must be done in this block into numbered pending items,
> each one carrying its full specification. Read `PROJECT.md`, `docs/SEMANTIC_TREE.md`, the
> client's request for this block, and whatever is in `docs/STATUS.md`. If the request is
> ambiguous on any point such that you cannot write a verifiable pending item for it, ask me; do
> not resolve it by assuming. Then create or extend `docs/PENDING.md` with one item per thing to
> do, each with: number (PND-001 onwards); one-line title; the node of the semantic tree it hangs
> from; the user story or use case that originates it, in the client's words; the detailed
> description; the business rules that apply, each with its decision and date, or marked as
> "rule missing, asked"; the data in and out; the screens affected; the edge cases and
> exceptions; the acceptance criteria in the form "given, when, then"; how it will be verified
> as done; and status. If a node the item needs does not exist in the tree, propose it and mark
> it. Order the items by the priority I gave you; if I gave none, propose an order and tell me
> why.
>
> This block also carries the hooks of Annex H. Every pending item that
> touches a screen declares, in `docs/PENDING.md`: the group of convergence
> it belongs to (Annex H, B1), the profiles that have it, and one acceptance
> criterion per affected profile, written as "given profile X, this person
> can do Y and cannot do Z". It also adds or updates its row in
> `docs/PROFILE_MATRIX.md`: the functionality, its group, its profiles and
> its entry route. The column that says which test covers it stays empty here
> and is filled at step 8, when the test exists. A pending item that touches a
> screen without that row is not planned: the row is written here, not invented
> later in the code. The
> catalogue lives in `docs/ANEXO_HEURISTICAS.md`: cite it, do not restate
> it.
>
> And `docs/PROFILE_MATRIX.md` carries more than the functionalities. Every
> affirmation of what the system has to MEET gets its row there, with its
> category -- `functional` or `non_functional`: the volumetry it holds, the
> pretended response time, the design conditions of the general case, of the
> particular cases and of the edge cases, and the pieces to be built. The ones
> I declared at step 3 come in here, because the table did not exist before.
> Every row says which test covers it, how that test was seen failing, and
> which step fills each cell: the affirmation and its category here, the red at
> step 8, the mutant at step 9, the measured number at step 19. A cell empty at
> the step that fills it does not close the pending item; empty before that
> step, it is fine. Write `docs/SPEC.md` FROM that table and never beside it,
> updated in the same pending item that moves the table, and do not write how
> many affirmations there are: derive it from the rows. And before the block
> closes, tell me, affirmation by affirmation, which ones reached the table and
> which stayed in prose (Annex H, CQ-28, CQ-29).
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
> Nous allons convertir tout ce qu'il y a à faire dans ce bloc en éléments en attente numérotés,
> chacun portant sa spécification complète. Lis `PROJECT.md`, `docs/SEMANTIC_TREE.md`, la demande
> du client pour ce bloc, et ce qu'il y a dans `docs/STATUS.md`. Si la demande est ambiguë sur un
> point au point que tu ne puisses pas écrire un élément en attente vérifiable, demande-moi ; ne
> le résous pas en supposant. Ensuite crée ou étends `docs/PENDING.md` avec un élément par chose à
> faire, chacun avec : un numéro (PND-001 et suivants) ; un titre d'une ligne ; le nœud de l'arbre
> sémantique dont il pend ; le récit utilisateur ou cas d'utilisation qui l'origine, avec les
> mots du client ; la description détaillée ; les règles métier qui s'appliquent, chacune avec sa
> décision et sa date, ou marquée « règle manquante, demandée » ; les données qui entrent et
> sortent ; les écrans affectés ; les cas limites et les exceptions ; les critères d'acceptation
> sous la forme « étant donné, quand, alors » ; comment on vérifiera que c'est fait ; et l'état. Si
> un nœud dont l'élément a besoin n'existe pas dans l'arbre, propose-le et marque-le. Ordonne les
> éléments selon la priorité que je t'ai donnée ; si je n'en ai donné aucune, propose un ordre et
> dis-moi pourquoi.
>
> Ce bloc porte aussi les crochets de l'Annexe H. Chaque élément en attente
> qui touche un écran déclare, dans `docs/PENDING.md` : le groupe de
> convergence auquel il appartient (Annexe H, B1), les profils qui le
> possèdent et un critère d'acceptation par profil concerné, rédigé ainsi :
> « étant donné le profil X, cette personne peut faire Y et ne peut pas
> faire Z ». Il ajoute ou met à jour sa ligne dans `docs/PROFILE_MATRIX.md`
> : la fonctionnalité, son groupe, ses profils et sa route d'entrée. La colonne
> qui dit quel test la couvre reste vide ici et se remplit à l'étape 8, quand le
> test existe. Un
> élément qui touche un écran sans cette ligne n'est pas planifié : la ligne
> s'écrit ici et ne s'invente pas plus tard dans le code. Le catalogue se
> trouve dans `docs/ANEXO_HEURISTICAS.md` : citez-le, ne le répétez pas.
>
> Et `docs/PROFILE_MATRIX.md` porte plus que les fonctionnalités. Toute affirmation sur ce que le
> système doit RESPECTER obtient sa ligne là, avec sa catégorie — `functional` ou
> `non_functional` — : la volumétrie qu'il supporte, le temps de réponse visé, les conditions de
> conception du cas général, celles des cas particuliers et celles des cas limites, et les pièces
> à construire. Celles que j'ai déclarées à l'étape 3 entrent ici, parce qu'avant le tableau
> n'existait pas. Chaque ligne dit quel test la couvre, comment ce test a été vu échouer et quelle
> étape remplit chaque cellule : l'affirmation et sa catégorie ici, le rouge à la 8, le mutant à
> la 9, le nombre mesuré à la 19. Une cellule vide à l'étape qui la remplit ne ferme pas l'élément
> en attente ; vide avant cette étape, c'est très bien. Écris `docs/SPEC.md` À PARTIR de ce
> tableau et jamais à côté de lui, mis à jour dans le même élément en attente qui déplace le
> tableau, et n'écris pas combien il y a d'affirmations : dérive-le des lignes. Et avant la
> fermeture du bloc, dis-moi, affirmation par affirmation, lesquelles sont arrivées au tableau et
> lesquelles sont restées dans la prose (annexe H, CQ-28, CQ-29).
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

Ce que je lui demande : qu'il convertisse la demande en éléments vérifiables et qu'il **pose la
question quand la demande ne permet pas d'en écrire un vérifiable** (l'ambiguïté se résout en
demandant, pas en choisissant) ; la spécification complète de chaque élément, champ par champ,
qui est l'ingénierie des exigences classique décomposée en petites unités ; le nœud de l'arbre
dont il pend, qui est ce qui vous permet de repérer un élément hors périmètre ; les règles métier
avec leur décision ou marquées comme manquantes, qui est l'accrochage avec l'échelon 6 ; les
critères d'acceptation sous la forme classique, qui sont le scénario du test de bout en bout de
l'échelon 8 ; et un ordre proposé avec sa raison, pour que vous le confirmiez ou le changiez.

**Routine de chaque session (va dans le contrat de collaboration) :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- `docs/PENDING.md` avec le bloc spécifié et lu par vous, élément par élément, comme si vous étiez
  le client, avec vos corrections déjà faites (c'est la tâche la plus importante de l'échelon, et
  celle qui donne le plus envie d'être sautée).
- `docs/WORKING_AGREEMENT.md` (échelon 1), où cette routine s'ajoute.
- État minimum acceptable : aucun élément en attente n'a une spécification d'une ligne. S'il en a
  une, ne commencez pas à construire : faites-la compléter d'abord.
> Before touching any code, open `docs/PENDING.md`, tell me which item you are taking and why,
> and re-read its specification. Every commit cites its pending item. A pending item is closed
> with written evidence (the test counts red and green, the screenshot, the measured number),
> never with "done". When you close it, keep it in the register with its full specification and
> add: the evidence, the commit, the date, and any decision that was taken along the way; that
> record is the documentation of what was built. If along the way you see something that is not
> on the list, add it as a new pending item with its specification; do not do it.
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
> Avant de toucher au code, ouvre `docs/PENDING.md`, dis-moi quel élément tu prends et pourquoi,
> et relis sa spécification. Chaque commit cite son élément en attente. Un élément en attente se
> clôt avec une preuve écrite (les chiffres du test en rouge et en vert, la capture, le chiffre
> mesuré), jamais avec « c'est fait ». Quand tu le clos, garde-le dans le registre avec sa
> spécification complète et ajoute : la preuve, le commit, la date, et toute décision prise en
> chemin ; cet enregistrement est la documentation de ce qui a été construit. Si en chemin tu vois
> quelque chose qui n'est pas dans la liste, ajoute-le comme nouvel élément en attente avec sa
> spécification ; ne le fais pas.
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

Ce que je lui demande : la discipline de chaque session : annoncer ce qu'il prend et relire la
spécification (l'agent démarre sans mémoire, et la spécification est sa mémoire de l'élément),
citer l'élément dans chaque commit, clore avec une preuve, **documenter l'élément fait** dans le
même registre, et **noter au lieu de faire** ce qui apparaît hors de la liste. Cette dernière clause
est celle qui protège le périmètre exact quand le modèle « voit autre chose ».

## 3. Résultat attendu

`docs/PENDING.md` (ou l'outil qu'utilise votre projet) avec, par élément en attente :

- Numéro, titre, état (ouvert / en cours / clos), date d'ouverture et de clôture.
- Le nœud de l'arbre sémantique.
- Le récit ou cas d'utilisation d'origine, avec les mots du client.
- La spécification détaillée : description, règles métier avec décision et date, données, écrans,
  cas limites, critères d'acceptation, comment on vérifie.
- À la clôture : la preuve, le commit, la date, les décisions prises en chemin.
- `docs/PROFILE_MATRIX.md` : une ligne par affirmation de conformité, avec sa catégorie, le test
  qui la couvre, comment on l'a vue échouer et quelle étape remplit chaque cellule.
- `docs/SPEC.md` : le document de la spécification, écrit à partir de ce tableau et mis à jour
  dans le même élément en attente qui le déplace.

Et la routine dans le contrat de collaboration.

## 4. Vérification de complétude

- Lisez la spécification d'un élément pris au hasard comme si vous étiez le client : décrit-elle
  ce que vous avez demandé, avec vos mots d'origine ? Les critères d'acceptation sont-ils ceux que
  vous utiliseriez pour dire « c'est bon » ? Y a-t-il un cas limite que vous connaissez et qui n'y
  est pas ?
- Chaque élément pend-il d'un nœud de l'arbre ? Y en a-t-il un pendu à un nœud que vous ne
  reconnaissez pas ?
- Chaque élément dit-il comment on le vérifie ? Un élément sans vérification ne peut pas se
  clore.
- Y a-t-il des règles métier marquées « manquante, demandée » qu'on ne vous a pas demandées ?
- Y a-t-il des éléments « clos » sans preuve ni commit ? S'il y en a, rouvrez-les. Les éléments
  clos conservent-ils leur spécification et leur documentation de clôture ?
- Prenez trois commits au hasard : citent-ils leur élément en attente ?
- Est-il apparu dans le code quelque chose qui n'a pas d'élément en attente ? C'est là que l'agent
  est sorti du périmètre.
- Prends une affirmation qui n'est pas une fonctionnalité — le temps de réponse, la volumétrie :
  a-t-elle sa ligne, avec sa catégorie ? Si elle vit dans la prose d'un élément en attente et pas
  dans le tableau, elle ne peut être ni comptée ni contrastée.
- `docs/SPEC.md` dit-il la même chose que le tableau ? Une affirmation qui est dans l'un et pas
  dans l'autre est une trouvaille, et le compte de combien il y en a ne s'écrit pas : il se dérive
  des lignes.

## 5. Signaux d'alarme

- Un élément en attente est « en cours » depuis plus de trois sessions. Soit c'est trois éléments,
  soit il est bloqué par une décision que personne n'a prise (échelon 6).
- Il y a plus d'éléments clos en un jour que de commits ce jour-là. On clôt sans preuve.
- Les spécifications font une ligne. L'agent les a écrites pour la forme, pas pour construire
  dessus ; il va inventer ce qui manque au moment de construire.
- La liste a plus de cinquante éléments ouverts. Ce n'est pas un plan, c'est un inventaire
  d'angoisses : il faut prioriser et archiver.
- Quelqu'un demande pourquoi le système fait quelque chose et la réponse n'est dans aucun élément
  clos. La documentation du fait ne s'écrit pas.
