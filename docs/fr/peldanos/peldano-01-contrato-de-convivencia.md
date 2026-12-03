# Étape 1 — Le contrat de collaboration (contrat de l'échelon)

**Tronçon :** démarrage.
**Quand :** une seule fois, immédiatement après l'éligibilité ; on le révise
quand un coup dur l'exige.
**Forme :** un seul envoi, avec un tour d'ajustement de votre part.
**Taille :** obligatoire dans tout projet. C'est l'échelon le moins cher de tous et celui qui évite
le plus de frustration.

## À quoi il sert

Mettez par écrit, avant la première ligne de code, comment vous et l'agent allez travailler. Cela
ressemble à une formalité et ce n'en est pas une : c'est ce qui évite que l'agent « aide » en
élargissant le périmètre, laisse de la dette pour plus tard, ou rapporte comme fait ce qu'il croit
avoir fait. Dans mon outil, ce fichier s'appelle `SQ.md` (standards de qualité) ; le nom n'a pas
d'importance, le contenu, si.

Voyez-le ainsi : l'agent est un collaborateur nouveau qui arrive chaque matin sans mémoire de la
veille. Le contrat, c'est ce que vous lui dites le premier jour, et ce qu'il relira chaque jour. Si
vous ne l'écrivez pas, vous allez devoir le lui dire à chaque fois, et vous le direz différemment
à chaque fois. Moi, je l'ai écrit pour la première fois alors que je répétais la même chose à
chaque session depuis deux semaines [Ref. 1](../REFERENCIAS.md#ref-1), et rien de ce que j'y ai mis
n'était nouveau en ingénierie des systèmes ; ce qui était nouveau, c'était de devoir l'écrire pour
quelqu'un sans mémoire.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- Rien du projet : c'est le premier fichier.
- De vous : vos préférences de travail (langue, comment vous voulez qu'on vous pose des questions,
  ce que vous considérez comme une perte de votre temps, quel niveau d'autonomie vous donnez à
  l'agent).

## 2. Prompts

**Initial :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- Rien du projet : c'est le premier fichier qui s'écrit. Si vous avez déjà fait l'échelon 0,
  `docs/ELIGIBILITY.md` existe et il est bon que l'agent le voie, mais ce n'est pas nécessaire.
- Vos préférences de travail, pensées avant de commencer et notées dans une liste courte que vous
  avez sous la main (sur un papier, ou dans `docs/MY_PREFERENCES.md` si vous voulez qu'elle reste
  dans le dépôt) : dans quelle langue vous voulez la conversation ; à quel point vous voulez qu'il
  vous interroge (peu et avec une recommandation, ou beaucoup) ; ce que vous considérez comme une
  perte de votre temps ; quel niveau d'autonomie vous lui donnez (peut-il faire des commits tout
  seul ? peut-il déployer vers le test tout seul ? jamais vers la production ?) ; ce que vous ne
  tolérez pas. L'agent va vous interroger là-dessus ; la liste est là pour que vous répondiez en
  une ligne et que vous n'improvisiez pas.
- Le dossier du projet créé et l'agent ouvert dedans.
- État minimum acceptable : vous savez répondre à chacune de ces cinq questions. Le contrat qui en
  sortira sera aussi bon que vos réponses.
> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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
> Avant d'écrire du code, nous allons fixer le contrat de collaboration entre toi et moi. Écris
> `docs/WORKING_AGREEMENT.md` avec au moins ces règles, chacune avec une ligne expliquant ce
> qu'elle évite : (1) Mon temps est sacré : ne me demande pas ce que tu peux résoudre seul, et
> quand tu demandes, demande en prose, avec ta recommandation. (2) Zéro dette technique : ce qui
> casse se répare à la racine, avec son test de régression, dans la même session. (3) Périmètre
> exact : ni plus ni moins que ce qui a été demandé ; si tu vois autre chose, note-le comme
> élément en attente, ne le fais pas. (4) La documentation se met à jour dans le même commit que
> le changement. (5) Ne rapporte jamais comme fait quelque chose que tu n'as pas vérifié, et sépare
> ce que tu as vérifié de ce que tu crois en trois cases et non en deux : vérifié par une
> machine ; vérifié sans garde, c'est-à-dire une mesure humaine que n'importe qui peut répéter
> et qu'aucune barrière ne surveille ; et cru. Ce qui tombe dans la case du milieu nomme la
> barrière qui le rendrait vert et dit qui l'a mesuré et quand ; sans ces deux choses c'est une
> croyance avec un meilleur nom. (6) Parle ma langue. (7) Tout chiffre que tu
> me remets et dont dépend une décision vient avec son reçu : ce qu'il a compté, combien il
> s'attendait à compter, de quoi il a dépendu et ce qu'il rapporte quand tu n'as pas pu regarder ;
> s'il se lit pareil quand tu n'as pas pu regarder, ce n'est pas un chiffre. (8) Une commande que
> tu présentes comme en lecture seule tourne sans permission d'écrire, et une vérification qui
> exerce une opération destructrice tourne là où son instruction ne peut pas atterrir : que rien
> n'a changé se mesure, ne se promet pas. (9) Après avoir écrit un fichier, relis-le depuis le
> disque et rapporte ce que tu as lu et non ce que tu as écrit : qu'il existe, qu'il ait la taille
> attendue, qu'il commence et finisse là où il doit, et qu'il n'ait pas d'octets que personne n'y a
> mis. C'est le mécanisme de la règle (5) et non une règle à côté : la couche qui écrit n'est pas
> le disque, et sa réponse n'est pas une lecture. (10) Le nom d'un fichier que la méthode ou une
> porte te demandent est du protocole et ne se traduit pas : il voyage dans la langue que la donnée
> déclare, et ce qui se traduit, c'est ce qu'il y a dedans. Si je te demande la documentation dans ma
> langue, c'est au sujet du contenu : un fichier renommé dans ma langue laisse l'échelon au rouge
> avec le travail fait et sans que personne puisse voir pourquoi. Ajoute les règles dont tu penses que ce projet a besoin,
> marquées comme propositions, et apporte chacune avec la défaillance mesurée qui l'a rendue
> nécessaire : une règle sans sa défaillance n'entre pas. Il n'y a pas de budget de règles — ce
> qui a besoin d'un motif écrit, c'est une règle sans rien derrière, pas la neuvième — et le
> total en vigueur est compté par une barrière et jamais par une ligne écrite à la main. Si tu
> as besoin de savoir quelque chose sur ma façon de travailler
> pour écrire ceci, demande-le-moi.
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

Ce que je lui demande : les dix règles minimales, chacune avec l'échec qu'elle évite (c'est ce
qui en fait des règles et non des conseils) ; qu'il propose des règles propres au projet mais les
marque comme propositions, pour que vous les acceptiez ou les refusiez ; et qu'il demande ce qu'il
a besoin de savoir sur vous. Un contrat rédigé sans une seule question est suspect : l'agent ne
connaît pas la personne avec qui il va travailler.

**De clôture :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Le brouillon de `docs/WORKING_AGREEMENT.md` que l'agent a écrit, lu en entier par vous. Pour
  chaque règle qu'il a proposée, votre verdict : vous l'acceptez ou vous la rejetez, et si vous la
  rejetez, une raison d'une ligne. Cela va dans les trous [X, Y] et [Z] du prompt, et c'est vous
  qui les remplissez.
- Les réponses à ce qu'il vous a demandé sur votre façon de travailler, déjà données dans le chat.
- État minimum acceptable : aucune règle proposée ne reste sans verdict. Une règle que vous n'avez
  ni acceptée ni rejetée reste dans le contrat comme si vous l'aviez acceptée.
> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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
> J'accepte les règles 1 à 10 et tes propositions [X, Y] ; je refuse [Z] parce que [raison].
> Chaque proposition qui reste vient avec la défaillance mesurée qui l'a rendue nécessaire, dans
> sa ligne : une règle sans sa défaillance ne reste pas, quel que soit le compte, et le total en
> vigueur est compté par une barrière et non par une ligne écrite à la main.
> Finalise le contrat avec la date d'aujourd'hui et un numéro de version. Ensuite ajoute au
> fichier de projet l'instruction de lire ce contrat au début de chaque session.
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

Ce que je lui demande : qu'il clôture le contrat avec une date et une version, et qu'il l'accroche
au fichier de projet pour qu'il soit lu à chaque session. Sans cet accrochage, le contrat existe
mais n'agit pas.

## 3. Résultat attendu

Un fichier `docs/WORKING_AGREEMENT.md` (ou `SQ.md`, ou `CONTRATO.md`) avec :

- Une date et une version.
- Chaque règle numérotée, en une ou deux phrases, avec l'échec qu'elle évite.
- Les règles propres au projet, marquées comme telles.
- Une ligne en bas de page qui dise que l'agent propose des changements mais ne modifie pas le
  contrat seul.

Et une ligne dans le fichier de projet (`PROJECT.md` ou `CLAUDE.md`) qui ordonne de le lire au
début de chaque session.

## 4. Vérification de complétude

- Les dix règles minimales y sont-elles, chacune avec l'échec qu'elle évite ? Les règles (7) et
  (8) sont la version de conduite des deux règles du reçu de l'Annexe H (CQ-19 et CQ-20) et non une
  copie de leur énoncé : l'annexe exige le reçu des instruments du système, et le contrat l'exige
  des chiffres que l'agent te remet dans la conversation et dont dépend une décision. Et la (9)
  n'est pas une règle de plus : c'est le **mécanisme** de la (5), parce qu'entre « je l'ai écrit »
  et « c'est écrit » il y a un disque que personne n'a lu. Et la (10) est la seule qui ne parle pas
  de conduite mais d'**adresses** : le nom du fichier est l'adresse par laquelle une autre pièce le
  cherche, donc demander la documentation dans ta langue, c'est demander le contenu et jamais le
  nom.
- La (5) a-t-elle ses trois cases, et ce qui est dans celle du milieu nomme-t-il la barrière qui
  le rendrait vert et dit-il qui l'a mesuré et quand ? Sans ces deux choses, « vérifié sans
  garde » est une croyance avec un meilleur nom et la case devient une porte de sortie. Si une
  affirmation concrète est dans la bonne case, c'est à toi de juger : aucune vérification ne
  peut le voir.
- Le compte des règles en vigueur est-il donné par une barrière, ou par une ligne écrite à la
  main ? Demande le compteur et non le nombre : le seul contrat réel que la méthode a mesuré
  annonçait un chiffre et en avait un autre, jusqu'à ce qu'une barrière les compte.
- Y a-t-il une règle écrite comme une aspiration (« essayer de… », « dans la mesure du
  possible… ») ? S'il y en a une, elle ne sert à rien : les règles se respectent ou ne se
  respectent pas.
- Le fichier de projet ordonne-t-il de le lire à chaque session ?
- L'agent vous a-t-il posé au moins une question sur votre façon de travailler ? S'il a tout
  rédigé sans rien demander, c'est suspect : il ne vous connaît pas.

## 5. Signaux d'alarme

- Le contrat a une règle sans la défaillance mesurée qui l'a rendue nécessaire. **C'est ça** le
  signal, et non la quantité : ce qui rend un contrat irrespectable, ce n'est pas combien de
  règles il a mais d'en avoir une que personne ne peut justifier. Un chiffre posé comme plafond
  mettrait en infraction le projet qui a appliqué la méthode avec le plus de soin, pour avoir
  fait ce que la méthode lui demandait, et le chemin d'un système hérité naîtrait rouge le
  premier jour. Le total est compté par une barrière.
- Une règle dit « l'agent peut modifier ce contrat quand il le juge nécessaire ». Non.
- Deux semaines plus tard, l'agent fait quelque chose que le contrat interdit et personne ne s'en
  aperçoit. Le contrat n'est pas lu : vérifiez l'accrochage dans le fichier de projet.
