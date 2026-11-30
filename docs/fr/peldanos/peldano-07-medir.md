# Étape 7 — Mesurer avant de construire, avec un instrument lui-même vérifié (contrat de l'échelon)

**Tronçon :** boucle.
**Quand :** chaque fois qu'un élément en attente dépend d'un chiffre ou d'une hypothèse de cause,
AVANT de construire. Au démarrage, le dimensionnement est le premier cas. Dans un petit projet,
« mesurer », c'est compter avec une commande et noter le chiffre avec la date.
**Forme :** un seul envoi par mesure ; parfois une conversation quand l'hypothèse est la vôtre.
**Taille :** proportionnel. Le cliquet et le budget de requêtes sont pour les systèmes avec du
volume. Ce qui ne change pas avec la taille : aucun chiffre qui décide de quelque chose ne sort
d'une impression.

## À quoi il sert

Faites en sorte que tout chiffre qui alimente une décision sorte d'un programme avec un test, et
non d'une recherche de texte, d'une impression, ni d'un « il me semble qu'il y en a une centaine ».
Et faites en sorte que l'instrument lui-même soit audité, parce que les compteurs mentent : un des
miens ne voyait pas 84 appels avec le compteur à zéro, et un autre disait 27 quand il y en avait 44
[Ref. 35](../REFERENCIAS.md#ref-35), [Ref. 36](../REFERENCIAS.md#ref-36). Les cinq règles que j'ai
écrites après cela sont : compteur gardé ; si l'instrument n'existe pas, on le construit ; on
l'audite dans les deux directions ; l'approximatif se marque ; et celui qui exécute vérifie les
chiffres de celui qui a planifié.

Cet échelon est celui que j'ai mis le plus de temps à formaliser, et pour une raison qui vaut la
peine d'être racontée : je tenais pour acquis qu'un modèle appliquerait tout seul quelque chose
d'aussi élémentaire en ingénierie que « mesure avant de toucher ». Il ne l'applique pas. Le modèle
est très bon pour produire des affirmations chiffrées (« il y a environ 120 boucles de ce type »)
et ces affirmations sonnent exactement pareil quand elles sont mesurées et quand elles sont
estimées. Vous n'avez aucun moyen de les distinguer au ton. La seule façon est d'exiger
l'instrument : « avec quoi l'as-tu mesuré ? montre-moi la commande ». S'il n'y a pas de commande,
c'est une impression, quel que soit le nombre de décimales. Ces règles, je les ai imposées moi-même
en session, en corrigeant l'agent, avant qu'elles ne deviennent doctrine
[Ref. 45](../REFERENCIAS.md#ref-45).

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- L'hypothèse, la vôtre ou celle de l'agent : « je crois que le problème est X », « il doit y en
  avoir une centaine ».
- Un accès à ce qu'on veut mesurer : le code, la base en lecture seule, le journal.
- Les compteurs qui existent déjà dans le dépôt, s'il y en a.

## 2. Prompts

**Initial :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- L'hypothèse, écrite en une phrase, la vôtre ou prise de l'agent : « je crois que l'agenda fait
  une requête à la base pour chaque rendez-vous », « ça doit faire dans les cent boucles ». Elle
  va dans le trou [X] du prompt, et la quantité à mesurer dans l'autre trou.
- L'accès à ce qui va être mesuré : le code (il l'a déjà) ; la base en lecture seule, si la mesure
  porte sur des données réelles, avec la chaîne de connexion hors du dépôt et le nom de la
  variable dit dans le chat ; le journal, avec son chemin.
- Les compteurs qui existent déjà dans le dépôt, s'il y en a, nommés, pour que l'agent les
  réutilise au lieu d'en faire un autre.
- Un cas connu pour le test du compteur : une situation où vous connaissez la réponse d'avance
  (« avec zéro rendez-vous, il doit compter exactement les deux requêtes de base »). Si rien ne
  vous vient, demandez à l'agent de le proposer, mais validez-le vous-même : un compteur vérifié
  contre un cas que le compteur lui-même a inventé n'est pas vérifié.
- État minimum acceptable : l'hypothèse tient en une phrase et il y a un cas connu avec lequel
  vérifier l'instrument.
> Before building anything, we are going to measure. The hypothesis is: [X]. Write a meter (a
> script that lives in the repository) that measures [the quantity], and a test for the meter
> that checks it against a known case where the answer is known in advance. If measuring
> requires access or data you lack, ask me; do not approximate silently. If some part can only
> be approximated, mark it as approximate and tell me the margin. Run the meter, show me the
> number together with the command that produces it, and audit it in both directions: from the
> code to the measurement (is everything that should be counted, counted?) and from the
> measurement to the code (does everything counted actually exist?). Only then propose what to
> build.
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
> Avant de construire quoi que ce soit, nous allons mesurer. L'hypothèse est : [X]. Écris un
> compteur (un script qui vit dans le dépôt) qui mesure [la quantité], et un test pour le compteur
> qui le vérifie contre un cas connu où la réponse est connue d'avance. Si mesurer requiert un
> accès ou des données que tu n'as pas, demande-les-moi ; n'approxime pas en silence. Si une partie
> ne peut être qu'approximée, marque-la comme approximative et dis-moi la marge. Lance le compteur,
> montre-moi le chiffre avec la commande qui le produit, et audite-le dans les deux directions : du
> code à la mesure (tout ce qui devrait être compté est-il compté ?) et de la mesure au code (tout
> ce qui est compté existe-t-il vraiment ?). Seulement alors, propose ce qu'il faut construire.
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

Ce que je lui demande, clause par clause : le compteur **dans le dépôt** (pas une commande volante
qui se perd) ; le **test du compteur** contre un cas connu (la garde) ; la clause de complétude
sous sa forme pour mesurer (demander l'accès, ne pas approximer en silence) ; marquer
l'approximatif avec sa marge ; le chiffre **avec la commande** qui le produit, pour que vous
puissiez la lancer ; l'audit dans les deux directions, qui est ce qui a démasqué mes deux compteurs
qui mentaient ; et l'ordre : d'abord mesurer, ensuite proposer.

**Quand il y a un budget :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Le chiffre mesuré, que vous avez vous-même obtenu en lançant la commande que l'agent vous a
  donnée, et qui vous a donné la même chose. Si vous ne l'avez pas lancée, ne fixez pas de budget
  dessus.
- La marge que vous êtes prêt à donner, décidée par vous : un peu plus que ce qui a été mesuré,
  pas le double « au cas où ».
- État minimum acceptable : vous avez lancé le compteur vous-même.
> Set the budget for [queries / loops / time] on this path at the measured value plus a small
> margin, and protect it with a test that fails if it is exceeded. Tell me the number and the
> margin.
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
> Fixe le budget de [requêtes / boucles / temps] sur ce chemin à la valeur mesurée plus une petite
> marge, et protège-le avec un test qui échoue s'il est dépassé. Dis-moi le chiffre et la marge.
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

Ce que je lui demande : que le budget soit la valeur mesurée plus un peu, pas un chiffre rond, et
qu'il ait un test qui échoue s'il est dépassé. Ainsi une régression de performance apparaît dans
la batterie et non en production [Ref. 37](../REFERENCIAS.md#ref-37).

**Quand celui qui a planifié a donné des chiffres (règle cinq) :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Un plan de l'agent avec des chiffres dedans (« il y a 121 boucles », « ce sont 27 requêtes »), à
  la vue dans la conversation.
- Le compteur qui mesure cette quantité, déjà existant (le prompt initial de cet échelon). S'il
  n'y a pas de compteur pour ce chiffre, d'abord le prompt initial et ensuite celui-ci.
- État minimum acceptable : pour chaque chiffre du plan, vous savez avec quel compteur il se
  vérifie.
> Before executing the plan, verify every number the plan asserts with the meter. If any does
> not match, stop and tell me; do not execute on a wrong number.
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
> Avant d'exécuter le plan, vérifie avec le compteur chaque chiffre que le plan affirme. Si l'un
> d'eux ne correspond pas, arrête-toi et dis-le-moi ; n'exécute pas sur un chiffre faux.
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

Ce que je lui demande : que celui qui exécute ne fasse pas confiance aux chiffres de celui qui a
planifié, même si c'est le même modèle dans une autre session. Dans mon cas, trois des quatre
affirmations du plan étaient fausses ; là où il y avait un instrument, le chiffre était exact.

## 3. Résultat attendu

- Le compteur dans le dépôt (`tools/measure_*.py`, `scripts/meter-*.mjs` ou similaire), avec son
  test.
- Le chiffre, avec la commande qui le produit et la date.
- L'audit dans les deux directions, écrit en deux ou trois lignes.
- L'approximatif marqué comme tel, avec sa marge.
- S'il y a un budget : la valeur, la marge, et le test qui le protège.
- Dans le commit : "measured: [number] with [meter]".

## 4. Vérification de complétude

- Pouvez-vous lancer vous-même la commande du compteur et obtenir le même chiffre ? (C'est vous
  qui la lancez ; pas besoin de la comprendre, seulement de l'exécuter.)
- Le compteur a-t-il un test ? Contre quel cas connu ?
- Y a-t-il un chiffre dans le rapport sans compteur derrière ? Demandez d'où il sort.
- L'approximatif est-il marqué ?
- Si le plan apportait des chiffres, l'agent les a-t-il vérifiés avant d'exécuter et vous a-t-il
  dit lesquels ne correspondaient pas ?

## 5. Signaux d'alarme

- Un chiffre a changé entre deux rapports sans que le code change. L'un des deux n'a pas été
  mesuré.
- Le compteur donne zéro. Ce n'est presque jamais zéro ; presque toujours, le compteur ne voit pas
  quelque chose.
- L'agent propose de construire « pendant qu'il mesure », pour gagner du temps. L'ordre, c'est la
  méthode : d'abord le chiffre, ensuite le plan.
