# Étape 20 — Documentation vivante et manuels qu'une personne peut suivre sans IA (contrat de l'échelon)

**Tronçon :** mise en production.
**Quand :** le manuel utilisateur grandit avec chaque bloc fonctionnel, à sa clôture, avec les
nouveaux écrans ; alimenté par les éléments en attente clos, qui sont la documentation de ce qui a
été fait. Les trois manuels complets se génèrent dans le tronçon de mise en production, après le
13, et le test avec une personne qui ne programme pas se fait avant le premier déploiement. La
routine du même commit régit toute l'exploitation.
**Forme :** routine ; plus un envoi long quand on génère les manuels.
**Taille :** proportionnel. Un petit système a besoin, au minimum, du manuel d'infrastructure et de
reprise ; celui de l'utilisateur peut tenir en une page. Ce qui ne change pas : si la personne qui
l'a construit disparaît, une autre doit pouvoir prendre la suite.

## À quoi il sert

Faites en sorte que le système puisse être utilisé, maintenu et remis sur pied sans l'agent et sans
vous. Si le jour où il n'y a pas d'agent on ne peut pas déployer, ce n'est pas terminé. Dans la
méthode classique, la documentation était chère et vieillissait ; ici, la régénérer est gratuit,
alors la règle devient « dans le même commit » et « reproductible à la main ». Les manuels que j'ai
écrits pour la Mutuelle avec ce critère sont le modèle [Ref. 24](../REFERENCIAS.md#ref-24) ; et le
fichier de projet devenu un historique de milliers de lignes est le contre-exemple
[Ref. 41](../REFERENCIAS.md#ref-41).

Un critère de qualité pour le manuel de reprise, qui sert à le juger sans être technicien : **il
doit pouvoir être suivi par une personne de confiance qui ne programme pas, à trois heures du
matin, avec le système tombé et l'agent hors ligne**. Si à une étape il dit « consulter le
développeur » ou « selon le cas », cette étape est incomplète.

Et cette épreuve **laisse trois choses écrites**, parce que si elle ne laisse rien, la barrière est
remplie sans rien mesurer — ce qui est la façon la moins chère d'avoir une barrière décorative. Les
trois sont : le **temps mesuré** de bout en bout (quand la personne a commencé, quand le système a
refonctionné), le **point exact où elle s'est bloquée** (l'étape du manuel, avec ses mots, pas avec
les vôtres), et **chaque mot qu'elle n'a pas compris**. Les trois vont avec la date et le nom de qui
a fait l'épreuve. Et chaque mot qu'elle n'a pas compris **ouvre un élément en attente** : soit on
l'explique dans le manuel, soit on change le nom de la chose dans tout le système. Cette liste de
mots est, de plus, le meilleur intrant du glossaire de l'utilisateur de l'échelon 2, et la
rétrospective de l'échelon 23 l'emploie comme proposition de changement.

Sans ces manuels, dit en un mot qui n'a pas besoin d'explication : **le propriétaire n'est pas
propriétaire, il est locataire**. Il a le système, il le paie, et il ne peut pas entrer sans demander
la permission à qui l'a construit.

Et une source qu'il ne faut pas gaspiller : les éléments en attente clos. Chacun apporte sa
spécification, sa décision, sa preuve et sa date. Le manuel utilisateur ne s'écrit pas de zéro à
la fin : il se monte, bloc par bloc, à partir des éléments qui ont été clos, et le journal des
modifications en sort directement.

## 1. Contexte requis

Ce qui suit est la liste générique. Les fichiers concrets que vous devez avoir faits avant chaque
prompt, avec leur contenu et leur état minimum, sont dans la section 2, dans le bloc « Avant
d'envoyer le prompt » qui précède chacun d'eux.
- Qui sont les lecteurs de chaque manuel : l'utilisateur final, celui qui maintient, celui qui
  exploite l'infrastructure. C'est le métier qui le sait ; l'agent demande si ce n'est pas clair.
- Le système qui tourne dans l'environnement de test, pour prendre des captures réelles.
- Les éléments en attente clos du bloc, avec leur documentation de clôture (échelon 5).
- `docs/DEPLOYMENT.md` (échelon 15) et `docs/LOCKS.md` (échelon 14), qui sont des intrants.

## 2. Prompts

**Routine (va dans le contrat de collaboration) :**

**Avant d'envoyer le prompt**, ceci doit exister, et c'est vous (ou le métier avec vous) qui le
faites, pas l'agent :

- `docs/WORKING_AGREEMENT.md`, où va la routine.
- La décision de quels manuels aura le système et pour qui est chacun (l'utilisateur final, celui
  qui maintient, celui qui exploite l'infrastructure), écrite dans `PROJECT.md` ou dite dans le
  chat, pour que « le manuel correspondant » ait un sens.
- État minimum acceptable : il y a une liste de manuels, chacun avec son lecteur.
> Every change that modifies what the user sees, what the operator does, or how the system is
> deployed, updates the corresponding manual in the same commit. At the close of every
> functional block, add to the user manual the screens and flows of the pending items closed
> in that block, with real screenshots from the test environment, and add their entries to the
> changelog. If you do not know which manual, ask.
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
> Tout changement qui modifie ce que l'utilisateur voit, ce que l'opérateur fait, ou la façon dont
> le système se déploie, met à jour le manuel correspondant dans le même commit. À la clôture de
> chaque bloc fonctionnel, ajoute au manuel utilisateur les écrans et les flux des éléments en
> attente clos dans ce bloc, avec des captures réelles de l'environnement de test, et ajoute leurs
> entrées au journal des modifications. Si tu ne sais pas dans quel manuel ça va, demande.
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

Ce que je lui demande : la règle du même commit, qui est la seule qui maintient un manuel à
jour ; la clôture de bloc comme moment où les éléments clos deviennent manuel et journal des
modifications ; et la question quand on ne sait pas clairement dans quel manuel ça va.

**Pour générer les manuels :**

**Avant d'envoyer le prompt**, vous devez avoir ceci sous la main :

- Le système qui tourne dans l'environnement de test avec des données réalistes, pas vide : les
  captures sortent de là.
- Les éléments en attente clos avec leur documentation de clôture (échelon 5), qui sont la source
  du manuel de l'utilisateur et du journal des modifications.
- `docs/DEPLOYMENT.md` (échelon 15) et `docs/LOCKS.md` (échelon 14), qui sont l'intrant du manuel
  d'infrastructure et de récupération.
- Ce que seul le métier sait, préparé pour quand l'agent posera la question : qui est responsable
  de quoi, à quel téléphone on appelle quand ça tombe, qui fait la copie de sauvegarde, dans
  quelle langue lit l'utilisateur.
- État minimum acceptable : il y a des données dans l'environnement de test, et vous savez qui
  appeler à trois heures du matin.
> Generate three manuals from the system as it is today in the test environment: the user
> manual (screen by screen, with real screenshots, in the user's language, no jargon); the
> maintenance manual (how it is built, where everything is, how to run the test suite, how to
> add a module); and the infrastructure and recovery manual (how to deploy, how to roll back,
> how to restore a backup, what to do if it goes down; written for a person who has to do it by
> hand, without AI, at three in the morning). If for any section you need something only the
> business knows (who is responsible for what, which phone number to call), ask me; do not leave
> a gap and do not invent. Each manual carries a date and the system version.
>
> Then run a real restore drill and write it to `docs/RESTORE_DRILL.md`. First ask me the
> `acceptable_data_loss_window` -- how much data loss I accept; I decide it, you do not assume
> it -- and contrast the `backup_cadence` against it. Then, on a copy of the system and never
> on production, record `destroyed_and_restored`: DESTROY the database, restore it from the
> backup, and write the `rows_before` and `rows_after` counted per table and the `schema_after`
> migration the schema was left at. Restoring onto an empty database proves less, which is why
> the drill destroys first. A manual that names the procedure is not a restore that happened,
> and if there is no backup to restore from, tell me so as a red instead of closing the step.
>
> Reply in my language.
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
> Génère trois manuels à partir du système tel qu'il est aujourd'hui dans l'environnement de
> test : le manuel utilisateur (écran par écran, avec des captures réelles, dans la langue de
> l'utilisateur, sans jargon) ; le manuel de maintenance (comment il est construit, où se trouve
> chaque chose, comment lancer la batterie, comment ajouter un module) ; et le manuel
> d'infrastructure et de reprise (comment déployer, comment revenir en arrière, comment restaurer
> une sauvegarde, que faire s'il tombe ; écrit pour une personne qui doit le faire à la main, sans
> IA, à trois heures du matin). Si pour une section tu as besoin de quelque chose que seul le
> métier sait (qui est responsable de quoi, quel numéro de téléphone appeler), demande-le-moi ; ne
> laisse pas de trou et n'invente pas. Chaque manuel porte une date et la version du système.
>
> Ensuite fais un véritable essai de restitution et écris-le dans `docs/RESTORE_DRILL.md`. D'abord
> demande-moi l'`acceptable_data_loss_window` : combien de perte de données j'accepte ; c'est moi
> qui le décide, ne le suppose pas. Et contraste le `backup_cadence` contre cela. Ensuite, sur une
> copie du système et jamais sur la production, enregistre `destroyed_and_restored` : DÉTRUIS la
> base, restitue-la depuis la sauvegarde, et écris les `rows_before` et les `rows_after` comptés par
> table et la migration `schema_after` où le schéma est resté. Restaurer sur une base vide prouve
> moins, et c'est pour cela que l'essai détruit d'abord. Un manuel qui nomme la procédure n'est pas
> une restitution qui a eu lieu, et s'il n'y a pas de sauvegarde d'où restituer, dis-le-moi comme un
> rouge au lieu de fermer l'échelon.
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

Ce que je lui demande : les trois manuels avec leurs lecteurs ; des captures **réelles** de
l'environnement de test (pas des dessins ni des descriptions) ; le critère des trois heures du
matin pour celui de reprise ; la clause de complétude sous sa forme pour documenter : ce que seul
le métier sait se demande, et **on ne laisse pas de trou et on n'invente pas** ; et date et
version, pour qu'on sache à quel système correspond chaque manuel.

## 3. Résultat attendu

- `docs/USER_MANUAL.md` (ou HTML), avec des captures réelles et intégrées, qui a grandi bloc par
  bloc.
- `docs/MAINTENANCE_MANUAL.md`.
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md` : pas à pas, pour une personne.
- `docs/CHANGELOG.md`, alimenté par les éléments en attente clos.
- Chacun avec une date et la version du système qu'il documente.
- Dans les commits qui changent des écrans, l'exploitation ou le déploiement : le manuel mis à
  jour.
- **Le registre de l'épreuve du manuel de reprise**, avec quatre choses : la date et le nom de qui
  l'a faite ; le temps mesuré de bout en bout ; l'étape exacte où elle s'est bloquée, avec ses mots ;
  et la liste des mots qu'elle n'a pas compris. Plus un élément en attente ouvert pour chacun de ces
  mots. Où ça s'écrit, c'est votre choix — à la fin du manuel de reprise lui-même, ça suffit — ; ce
  qui n'est pas facultatif, c'est que ça existe.
- `docs/RESTORE_DRILL.md` : le reçu d'un véritable essai de restitution, avec
  l'`acceptable_data_loss_window` que tu as déclarée, le `backup_cadence` contrasté contre elle, et
  une course qui a **détruit et restitué** avec les `rows_before` et `rows_after` comptés et le
  `schema_after`. Qu'il n'y ait pas de sauvegarde, écrit avec honnêteté, ne ferme pas cet échelon
  (CQ-22.3).

## 4. Vérification de complétude

- Ouvrez le manuel utilisateur sur un écran au hasard : la capture coïncide-t-elle avec ce qu'il y
  a aujourd'hui dans l'environnement de test ?
- Le manuel de reprise, pourriez-vous le suivre vous-même, ou quelqu'un de confiance qui ne
  programme pas ? Lisez la section « il est tombé » : dit-elle quoi faire, dans l'ordre, avec les
  commandes ?
- Choisissez un commit récent qui a changé un écran : a-t-il touché au manuel ?
- Le journal des modifications a-t-il une entrée pour chaque élément clos du dernier bloc ?
- Y a-t-il un trou du type « [à compléter] » ou « consulter le responsable » ? Là, l'agent devait
  poser la question.
- Chaque manuel dit-il pour quelle version du système il vaut ?
- L'épreuve du manuel de reprise a-t-elle laissé son registre : combien de temps elle a pris, où la
  personne s'est bloquée et quels mots elle n'a pas compris, avec la date et le nom ? Et de ces mots,
  chacun a-t-il ouvert un élément en attente ? Si le registre dit « l'épreuve a été faite » et rien
  de plus, l'épreuve ne peut pas se répéter ni se comparer : la barrière est remplie sur le papier.

## 5. Signaux d'alarme

- Le manuel utilisateur a des captures d'une version qui n'existe plus. Il a été généré une fois
  et pas entretenu : la règle du même commit n'est pas dans le contrat ou n'est pas appliquée.
- Le manuel de reprise commence par « ouvrez une session avec l'agent ». Si l'agent est un
  prérequis, ce n'est pas un manuel pour une personne.
- Personne en dehors du constructeur n'a jamais lu le manuel de reprise. Demandez à quelqu'un de
  le suivre dans l'environnement de test ; ce qui le bloque est ce qu'il faut corriger.
- L'épreuve a été faite et n'a pas été enregistrée, ou a été enregistrée comme « ça s'est bien
  passé ». Alors personne ne peut dire combien de temps elle a pris ni où elle a été près de ne pas
  marcher, et la prochaine fois on repart de zéro.
- Le registre n'a pas un seul mot dans la liste de ceux qui n'ont pas été compris. Ça arrive de temps
  en temps et c'est vrai ; ça arrive toujours et ça veut dire que personne n'a demandé.
