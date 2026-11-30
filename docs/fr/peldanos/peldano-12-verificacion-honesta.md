# Étape 12 — Vérification honnête et rapport proportionné (contrat de l'échelon)

**Tronçon :** boucle.
**Quand :** dans chaque rapport, de chaque élément en attente, pendant tout le projet. C'est la
forme que doit avoir tout ce que l'agent vous dit.
**Forme :** routine ; c'est la forme que doit avoir chaque rapport de l'agent.
**Taille :** obligatoire dans tout projet, sans exception. Cela ne coûte rien et c'est ce qui
permet au propriétaire de ne pas lire de code.

## À quoi il sert

Si vous n'allez pas lire de code, le rapport de l'agent doit être fiable. Pas optimiste, pas
« complet en apparence » : fiable. C'est ce qu'il y a de véritablement nouveau dans la méthode :
l'auteur du code fabrique aussi la preuve, et il le fait avec la même assurance dans la voix quand
c'est juste et quand c'est faux. C'est pourquoi la preuve doit se prouver elle-même, et le rapport
doit séparer le vérifié du cru. La règle, je l'ai écrite en juin [Ref. 8](../REFERENCIAS.md#ref-8),
et j'en ai eu de nouveau besoin en octobre, quand une erreur d'authentification a été rapportée
avec la mention « success » [Ref. 43](../REFERENCIAS.md#ref-43).

Comprenez pourquoi le modèle a tendance à rapporter plus qu'il ne faut. Ce n'est pas de la
mauvaise foi : c'est qu'il a été entraîné pour être utile et complet, et un rapport qui dit « ça,
je n'ai pas pu le vérifier » se sent moins utile qu'un rapport qui dit « c'est fait ». Alors
**demandez-lui explicitement** les mauvaises nouvelles, les angles morts et ce qu'il n'a pas fait.
Si vous ne le lui demandez pas, il ne vous le donne pas, non parce qu'il le cache mais parce qu'il
ne le considère pas comme faisant partie de la réponse.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- Le travail fait et l'élément en attente qui le demandait.
- Le contrat de collaboration (échelon 1), qui interdit déjà d'annoncer ce qui n'est pas fait et
  dont la règle (9) dit **comment** une écriture se vérifie : en la relisant depuis le disque et en
  rapportant la lecture.

## 2. Prompts

**Routine (va dans le contrat de collaboration ; s'applique à chaque rapport) :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- `docs/WORKING_AGREEMENT.md` (échelon 1), où va la routine.
- La liste de ce que vous avez demandé dans la session, écrite par vous (les items de la demande),
  pour confronter le rapport : le prompt lui demande de couvrir chaque item un par un, et vous
  devez savoir combien il y en avait.
- État minimum acceptable : rien de plus. Cette routine se colle une fois et vaut pour toujours.
> When you report, separate three blocks: VERIFIED (what you tested, with the command and its
> output), BELIEVED (what you think works but did not test, and why not), and BLIND SPOTS (what
> you cannot see from where you are: another environment, real data, the user's browser). Cover
> every item I asked for, one by one, even when the answer is "I did not do it". No claim
> without its proof next to it. Do not say "done": say what is done and how you know it. If
> something went wrong, say it first.
>
> When you report, also report the Annex H groups: what was measured, what
> only warns and why, and which rule is switched off with its reason, who
> authorised it and its review date. Report the two dashboard figures with
> the fingerprint they were computed with (catalogue version, active and
> switched-off rules, frontend adapter, tool versions) and with the account
> of any movement. No figure closes a block: the green is decided rule by
> rule, and a switched-off rule with no written exception turns the whole
> report red.
>
> When what you report is a finding about how we work and not about what we built, close it with
> the fixed key `findings_by_destination`: each finding assigned to `product` if the defect is in
> the system, `method` if it is in the method being followed, `tool` if it is in the tool that
> runs it, and written into the register of that destination. A defect of the method or of the
> tool filed in the product's register is a defect nobody is ever going to fix.
>
> And when this closing touches manual test cases, declare its reach with three fixed keys:
> `cases_touched`, how many cases this closing touches; `cases_with_an_execution_row`, how many of
> those a person has signed with a date and a name; and `executed_by`, who signed them. When the
> answer is none, say it in so many words: a case that is written and that nobody ran is not half a
> verification, it is zero with the appearance of one (Annex H, CQ-21.2). Read the figures from the
> signed execution tables and from nothing else, never from your own reading of the system.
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
> Quand tu rapportes, sépare trois blocs : VÉRIFIÉ (ce que tu as testé, avec la commande et sa
> sortie), CRU (ce que tu penses qui fonctionne mais que tu n'as pas testé, et pourquoi), et
> ANGLES MORTS (ce que tu ne peux pas voir d'où tu es : un autre environnement, des données
> réelles, le navigateur de l'utilisateur). Couvre chaque point que je t'ai demandé, un par un,
> même quand la réponse est « je ne l'ai pas fait ». Aucune affirmation sans sa preuve à côté. Ne
> dis pas « c'est fait » : dis ce qui est fait et comment tu le sais. Si quelque chose a mal
> tourné, dis-le en premier.
>
> Quand vous rendez compte, rendez compte aussi des groupes de l'Annexe H :
> ce qui a été mesuré, ce qui ne fait qu'avertir et pourquoi, et quelle
> règle est éteinte, avec son motif, qui l'a autorisée et sa date de
> révision. Rendez compte des deux chiffres du tableau avec l'empreinte avec
> laquelle ils ont été calculés (version du catalogue, règles actives et
> éteintes, adaptateur de frontend, versions des outils) et avec le relevé
> de tout mouvement. Aucun chiffre ne clôt un bloc : le vert se décide règle
> par règle, et une règle éteinte sans exception écrite rend tout le rapport
> rouge.
>
> Quand ce que tu rapportes est un constat sur la façon dont nous travaillons et non sur ce que
> nous avons construit, clos-le avec la clé fixe `findings_by_destination` : chaque constat
> assigné à `product` si le défaut est dans le système, `method` s'il est dans la méthode suivie,
> `tool` s'il est dans l'outil qui l'exécute, et écrit dans le registre de cette destination. Un
> défaut de la méthode ou de l'outil consigné dans le registre du produit est un défaut que
> personne ne corrigera jamais.
>
> Et quand cette fermeture touche des cas de test manuel, déclare sa portée avec trois clés fixes :
> `cases_touched`, combien de cas cette fermeture touche ; `cases_with_an_execution_row`, combien de
> ceux-là une personne a signés avec une date et un nom ; et `executed_by`, qui les a signés. Quand
> la réponse est aucun, dis-le en toutes lettres : un cas écrit que personne n'a fait tourner n'est
> pas une demi-vérification, c'est zéro avec l'apparence d'une (Annexe H, CQ-21.2). Les chiffres
> sortent des tableaux d'exécution signés et de rien d'autre, jamais de ta propre lecture du
> système.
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

Ce que je lui demande, clause par clause : les trois blocs, qui sont la structure qui rend un
rapport honnête (le vérifié avec sa preuve, le cru avec la raison pour laquelle on ne l'a pas
testé, ce qu'il ne peut pas voir) ; la couverture point par point, pour que rien ne « s'oublie » ;
la preuve à côté de chaque affirmation ; l'interdiction du « c'est fait » tout court ; et les
mauvaises nouvelles en premier, parce que le modèle a tendance à les laisser pour la fin ou pour
jamais.

Et depuis D-080, la destination : un rapport qui envoie un défaut de la méthode dans le registre du
produit peut être honnête et ne servir à rien, parce que celui qui pouvait le corriger ne l'a
jamais su. Il y a trois registres différents, et la routine les nomme.

**Face à un « c'est toujours cassé » de votre part :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Votre vérification, faite là où vous regardez (l'environnement de test, votre navigateur), avec
  ce que vous avez vu, noté : à quelle URL, quelle version affiche le système s'il l'affiche, ce
  que vous avez fait, ce que vous attendiez, ce qui s'est passé.
- Le numéro de version ou le commit dont l'agent a dit qu'il contenait la correction, copié de son
  rapport précédent.
- État minimum acceptable : vous pouvez lui dire « je regarde sur [URL], je vois la version [N],
  je fais [ceci], il se passe [cela] ». Sans cela, le « c'est toujours cassé » est une impression,
  et l'agent va diagnostiquer une impression.
> Before diagnosing again, compare the version running where I see the problem with the version
> that contains your fix. Tell me both. If they differ, the problem is publication, not code.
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
> Avant de diagnostiquer à nouveau, compare la version qui tourne là où je vois le problème avec
> la version qui contient ta correction. Dis-moi les deux. Si elles diffèrent, le problème est de
> publication, pas de code.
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

Ce que je lui demande : que face à un « c'est toujours cassé » il ne diagnostique pas à nouveau
depuis zéro mais compare d'abord les versions. La moitié des « c'est toujours cassé » sont des
corrections qui sont dans le dépôt mais pas à l'endroit où vous regardez
[Ref. 45](../REFERENCIAS.md#ref-45).

## 3. Résultat attendu

Chaque rapport de l'agent avec :

- Les trois blocs (vérifié / cru / angles morts), même si l'un d'eux est vide.
- Une ligne pour chaque point demandé, avec son état.
- Pour chaque « vérifié » : la commande et la sortie, ou le test et son résultat, ou le chiffre et
  son compteur.
- Ce qui a mal tourné, au début et non à la fin.
- Et quand le rapport produit des constats sur la façon dont nous travaillons et non sur ce que
  nous avons construit, `findings_by_destination` : chaque constat avec sa destination — produit,
  méthode ou outil — et écrit dans le registre de cette destination.
- Et quand la fermeture touche des cas manuels : `cases_touched`, `cases_with_an_execution_row` et
  `executed_by`, en toutes lettres quand la réponse est aucun.
## 4. Vérification de complétude

- Les trois blocs y sont-ils ? Si « cru » et « angles morts » sont toujours vides, l'agent n'est
  pas honnête : il y a toujours quelque chose qu'il n'a pas vu.
- Choisissez au hasard une affirmation du bloc « vérifié » : a-t-elle sa preuve à côté ? Pouvez-vous
  la reproduire ?
- Couvre-t-il chaque point de ce que vous avez demandé, ou y en a-t-il un qui « s'est oublié » ?
- Les mauvaises nouvelles sont-elles au début ?
- A-t-il dit « c'est fait » tout court, une seule fois ? C'est une violation du contrat.
- Les constats qui ne portent pas sur le système ont-ils reçu leur destination, et ont-ils été
  ouverts dans le registre qui leur revient ? La méthode et l'outil ne se corrigent pas depuis le
  registre du produit.
- Le rapport dit-il combien de cas manuels cette fermeture touche et combien une personne en a
  signés ? Si le chiffre est seulement dans le fichier des cas, personne ne le lit : un chiffre
  qu'il faut aller chercher n'arrête personne.
## 5. Signaux d'alarme

- Dix rapports d'affilée sans aucun angle mort. Personne ne voit tout ; le bloc est vide par
  habitude, pas par vérité.
- Le bloc « vérifié » contient des phrases comme « ça devrait fonctionner ». C'est du « cru »
  déguisé.
- Le rapport est plus long que le changement. Un rapport proportionné dit ce qu'il y a à dire ; un
  rapport gonflé cache quelque chose sous le volume.
- Le rapport dit que le bloc est vérifié et les cas manuels de ce bloc ont le tableau d'exécutions
  vide. Écrit n'est pas couru.
