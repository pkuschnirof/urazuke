# Annexe H - Heuristiques de qualité de code et d'utilisabilité

**État : APPROUVE ET EN PRODUCTION.** Aucune décision ne reste ouverte : la forme (D-043 et D-044), les interrupteurs (D-045 et D-046), le tableau (D-047) et les sévérités initiales avec le poids de l'accessibilité (D-048, section 10) sont décidées. Le document est publié dans les huit langues de la méthode et ses deux prompts font partie de l'API de prompts : à partir de là, `build/prompts.mjs` exige le texte anglais identique octet par octet dans les huit, sinon la construction échoue. Date : 2026-10-22.

Registre des décisions de cette annexe : `docs/DECISIONES.md`, D-043 à D-048. Le tableau de conformité (section 12) a été décidé avec deux chiffres dans D-047. Le travail d'implémentation vit dans PND-002 ; la traduction et l'indexation, dans PND-003.

## 1. Ce qui manque aujourd'hui, et pourquoi

L'étape 9 mesure déjà le code, et elle le fait avec une barrière qui ne laisse rien passer : un formateur unique, des limites de taille (trois cents lignes par fichier, quarante par fonction), la complexité par fonction, le code dupliqué, le code mort, les dépendances déclarées et utilisées, la couverture avec cliquet et les tests de mutation là où il y a de vrais utilisateurs. Le chiffre est écrit dans `docs/CODE_QUALITY.md`. C'est résolu.

Ce qui n'est pas résolu, c'est l'autre moitié du produit. J'ai révisé le corpus des étapes : il n'y a pas une seule mention de l'utilisabilité, des profils/personnes ni du regroupement fonctionnel. L'interface tient aujourd'hui sur deux choses : la capture que le propriétaire regarde pendant dix secondes et les cas de test manuels. Les deux sont bons et les deux sont humains, coûteux et oublieux. Un système peut passer la barrière de qualité avec les honneurs et être inutilisable : tout vert, et la personne ne trouve pas où encaisser.

Et il y a un problème de second niveau, technique mais qui se voit dans l'interface : quand le même produit est utilisé par plusieurs profils (administration, opérations, consultation, client), les fonctionnalités sont activées à trois endroits différents - la base, le menu et le garde de route - qui s'écrivent à des moments différents et se désynchronisent tout seuls. Le symptôme est toujours le même : quelqu'un voit un bouton qui n'est pas le sien, ou pire, quelqu'un qui a bien la permission ne trouve pas l'écran.

Les deux heuristiques qui suivent attaquent ces deux choses avec la même forme : un catalogue court d'affirmations vérifiables, quelques instruments qui les mesurent tout seuls, et un chemin d'exception déclarée pour quand le projet doit sortir du cadre.

## 2. Le modèle : trois couches, une seule forme de règle

La tentation est de faire une liste de règles et de l'attacher à la pile du premier projet. Cela vieillit mal : la règle React ne s'applique pas en Angular, celle d'Angular ne s'applique pas dans un serveur avec des gabarits, et dans deux ans la moitié de la liste est morte. La proposition sépare trois couches.

**Couche 1 - Noyau agnostique (non négociable).** Des affirmations sur des résultats, pas sur des outils. "Il y a un seul formateur et personne ne discute avec lui" s'applique de la même façon en TypeScript, en PHP ou en Go. Le noyau s'énumère avec des identifiants stables et ne change pas d'un projet à l'autre.

**Couche 2 - Adaptateur par pile (configurable).** Pour chaque règle du noyau, chaque famille de frontend déclare *avec quoi* on la mesure et *avec quel seuil*. Un projet React avec Vite, un Next, un Angular, un serveur avec gabarits, un mobile et un en ligne de commande sont six adaptateurs différents du même noyau. Tout ce que l'utilisateur a demandé comme "configurable par frontend" vit ici.

**Couche 3 - Décisions du projet (déclarées).** Les seuils concrets et les exceptions. Ils ne s'inventent pas : ils se demandent au propriétaire et restent écrits, comme le dimensionnement de l'étape d'architecture. Si un seuil n'est pas déclaré, celui de l'adaptateur s'applique et il est enregistré comme tel.

Toute règle s'écrit toujours avec la même fiche de six champs :

| Champ | Ce qu'il contient |
|---|---|
| `id` | Identifiant stable (`CQ-07`, `UX-12`). Jamais réutilisé. |
| Énoncé | Une seule phrase, à l'impératif, sur un résultat observable. |
| Pourquoi | Le dommage concret qu'elle évite. S'il n'y a pas de dommage, la règle est superflue. |
| Comment on vérifie | L'instrument : barrière automatique, requête à la matrice, test de bout en bout ou cas manuel. |
| Sévérité | `BLOQUE` (la barrière passe au rouge et le bloc ne ferme pas), `AVERTIT` (ouvre un élément en attente), `ENREGISTRE` (reste seulement dans le document). |
| S'applique à | Les profils où elle commande. Hors d'eux elle ne tourne pas, et ce n'est pas une exception : c'est la portée. |

**L'exception se déclare, elle ne s'omet jamais.** Une règle s'éteint avec une fiche de quatre champs : identifiant, motif en une ligne, qui l'autorise (le propriétaire, pas l'agent) et date de révision. Une règle éteinte sans fiche est un échec de la barrière, pas une décision. C'est le même critère que la méthode utilise déjà pour refuser une limite relevée "pour passer".

**Une règle peut avoir des facettes, et on en éteint une seule (D-078).** Une facette est une coupe du même énoncé avec un identifiant propre —`CQ-19.1`, `CQ-19.2`—, append-only comme celui des règles et jamais recyclé. Elles existent pour une raison mécanique et non de rédaction : sans identifiant on ne peut pas en éteindre une seule, et une règle qu'on ne peut éteindre qu'entière pousse à éteindre de trop. La fiche d'extinction est celle du dessus, avec l'identifiant d'une facette à la place de celui d'une règle, et une fiche dont l'identifiant ne résout ni vers une règle ni vers une facette est une extinction pendante, ce qui est rouge. Trois choses là-dedans ne se négocient pas. Une règle dont une facette est éteinte **ne s'informe jamais comme remplie** : le rapport dit "CQ-19 : trois facettes sur quatre, une éteinte avec son motif" et jamais un pourcentage seul, ce qui est le critère de l'extinction observable appliqué à l'intérieur d'une règle. Le compte des facettes **se dérive** de la donnée et ne s'écrit pas, comme tout chiffre qui vit à côté du nom d'une collection. Et le tableau de la section 12 compte des facettes et non des règles pour une règle qui en a, sinon le pourcentage ment. Aujourd'hui `CQ-18` a cinq vérifications sans identifiant, c'est donc la seule règle dont les facettes ne sont pas adressables : leur donner un identifiant est ajouter et non renommer, et c'est un travail à part.

## 3. Les quatre instruments

Aucune heuristique ne vaut rien si sa vérification est une opinion. Il y en a quatre, et chaque règle déclare à laquelle elle appartient.

1. **Barrière automatique.** Elle tourne à chaque envoi et à la fermeture du bloc. Elle rend vert ou rouge. Elle est bon marche, répétable et ne discute pas. Elle mesure tout ce qui peut être compté.
2. **Requête à la matrice.** La matrice fonctionnalité-par-profil (voir B2) est un artefact déclaratif ; le menu, le routage et les permissions en dérivent. Vérifier la matrice, c'est vérifier l'interface. C'est la pièce qui convertit une partie de l'utilisabilité en quelque chose qu'une machine peut vérifier.
3. **Test de bout en bout par profil.** Pour chaque profil déclaré, un script qui entre comme ce profil et compare l'ensemble des fonctionnalités accessibles à la ligne de la matrice : *ni moins ni plus*. C'est le test qui attrape les deux désynchronisations typiques (le bouton qui reste et l'écran qui manque).
4. **Cas manuel.** Ce qu'aucune machine ne juge : si le regroupement se comprend, si la tâche se termine sans aide, si le texte est dans la langue de l'utilisateur. Il se déroule avec des personnes et il est enregistré, comme l'étape 10 le prescrit déjà.

## 4. Partie A - Qualité de code

Le noyau étend l'étape 9 : il ne la remplace pas et ne la contredit pas, il donne un nom, une sévérité et un adaptateur à chaque chose qui se mesure déjà, et il ajoute ce qui manque aujourd'hui, c'est-à-dire l'interface vue comme du code.

| id | Famille | Énoncé | Vérifié | Sévérité |
|---|---|---|---|---|
| CQ-01 | Forme | Il y a un seul formateur, il tourne sans intervention et il n'admet pas de discussion. | Barrière | BLOQUE |
| CQ-02 | Forme | Il y a un seul linter par dépôt et ses règles sont les mêmes pour tous ; une règle s'éteint avec un motif écrit, jamais dans un fichier isolé. | Barrière | BLOQUE |
| CQ-03 | Taille | Aucun fichier ne dépasse la limite déclarée (commence à 300 lignes) et aucune fonction ne dépasse la sienne (commence à 40). | Barrière | BLOQUE |
| CQ-04 | Complexité | Aucune fonction ne dépasse la limite déclarée de chemins. | Barrière | BLOQUE |
| CQ-05 | Duplication | Aucune duplication nouvelle n'entre : le bloc copié est extrait ou justifie. | Barrière | BLOQUE |
| CQ-06 | Choses mortes | Il n'y a pas de code mort : fonctions, variables, imports, branches et dépendances inutilisées. | Barrière | BLOQUE |
| CQ-07 | Types | Si le langage permet les types, le projet les utilise sérieusement ; le type "any" est une exception déclarée, pas une habitude. | Barrière | AVERTIT |
| CQ-08 | Tests | La couverture ne baisse pas : le chiffre d'aujourd'hui est le plancher de demain. | Barrière | BLOQUE |
| CQ-09 | Tests | Avec de vrais utilisateurs, le score de mutation se mesure par bloc et tout mutant qui survit dans du code nouveau ouvre un élément en attente. | Barrière + registre | BLOQUE |
| CQ-10 | Dépendances | Toute dépendance est déclarée, est utilisée et n'apporte pas un arbre tiers disproportionne à ce qu'elle apporte. | Barrière | AVERTIT |
| CQ-11 | Secrets | Il n'y a pas d'identifiants, de clés ni de chaînes de connexion dans le dépôt, ni dans l'historique nouveau. | Barrière | BLOQUE |
| CQ-12 | Interface | L'interface ne décide pas : aucun écran ni composant ne contient de règle métier (ce qui est permis, combien cela coûte, quel état suit). Elle vit dans le domaine et la vue l'interroge. | Révision à la fermeture + cas manuel | BLOQUE |
| CQ-13 | Interface | Tout appel au serveur passe par un seul client type ; aucun écran ne construit sa requête à la main. | Barrière (recherche) | BLOQUE |
| CQ-14 | Interface | Il y a un seul endroit où vit l'état partagé ; dupliquer l'état entre écrans est un échec, pas un raccourci. | Révision à la fermeture | BLOQUE |
| CQ-15 | Interface | Tout texte visible sort d'un catalogue de traductions ; aucune chaîne utilisateur ne reste écrite dans le composant. | Barrière (recherche) | BLOQUE |
| CQ-16 | Interface | Tout élément interactif porte un identifiant stable et un rôle, pour que le test automatique le trouve par son nom et non par sa position. | Barrière (recherche) | BLOQUE |
| CQ-17 | Interface | Toutes les couleurs, espacements et typographies sortent de tokens ; aucune valeur en dur dans la feuille de styles. | Barrière (recherche) | BLOQUE |
| CQ-18 | Interface | L'accessibilité de base se vérifie toute seule : contraste, etiquettes sur les champs, focus visible, navigation au clavier dans les flux principaux, images avec texte alternatif. | Barrière | AVERTIT |
| CQ-19 | Reçu | Tout instrument avec lequel le projet décide déclare les conditions dans lesquelles son chiffre vaut : quel ensemble il s'attendait à parcourir et combien il a parcouru, de quoi il dépend, et ce qu'il rapporte quand il n'a pas pu regarder. Un instrument dont le silence se lit comme la santé ne mesure pas : il rassure. | Barrière + cas manuel | BLOQUE |
| CQ-20 | Privilège | Une vérification tourne avec le privilège minimum pour vérifier et avec aucun de plus, et le fait qu'elle n'a pas pu faire de dégât se mesure, il ne se promet pas. | Barrière + cas manuel | BLOQUE |
| CQ-21 | Portée | Toute vérification déclare jusqu'où sa course est allée, et ce qui est resté au-delà de ce point se compte comme non vérifié et jamais comme sain : un double qu'aucune course ne traverse, un artefact que personne n'a fait tourner et une étape qu'aucune exécution n'a atteinte ne disent pas que ce qui est devant marche, ils disent que personne n'a regardé. | Barrière + cas manuel | BLOQUE |
| CQ-22 | Contraste | Un nombre que le projet mesure contre une exigence que le projet a déclarée se contraste, et le résultat du contraste est le verdict : une mesure qui existe et que personne n'a comparée à son seuil n'a rien vérifié. Que la mesure existe est le début de la vérification et non sa fin. | Barrière + cas manuel | BLOQUE |
| CQ-23 | Provenance | Un verdict vaut par où il a couru, quand il a couru et où il est resté écrit : sur l'arbre qui reste, après le dernier changement qui affecte ce qu'il mesure, sur des artefacts de ce travail, et avec sa sortie dans un endroit qui survit à la course. Un vert qui ne peut pas dire ces quatre choses n'est pas un vert vieux : c'est le vert d'autre chose. | Barrière + cas manuel | BLOQUE |
| CQ-24 | Registre | Un registre répond à la question pour laquelle il existe, sur tout son parcours : les champs avec lesquels on répond à cette question sont écrits par le chemin qui produit le fait, et la portion restée hors de sa portée est signalée comme hors de portée et jamais comme zéro. | Barrière + cas manuel | BLOQUE |
| CQ-25 | Le servi | Toute affirmation sur ce qu'un système publie se vérifie contre CE QUI EST SERVI, par le réseau, et non contre le dépôt. Une vérification qui ne lit que l'arbre ne peut l'établir dans aucune des deux directions : quelque chose de commité peut ne jamais arriver au lecteur, et quelque chose que personne n'a commité peut lui arriver. | Barrière + cas manuel | BLOQUE |
| CQ-26 | Géométrie | Ce qui a été dessiné se vérifie sur sa géométrie résolue — où chaque boîte a atterri et combien elle mesure — et non sur l'arbre des éléments : aucun élément interactif coupé, aucun superposé à un autre, et aucun texte ni zone de toucher en dessous du minimum que le projet a déclaré, dans chacune des mesures d'écran qu'il a déclarées. Un écran dont tous les éléments sont présents et bien étiquetés peut être inutilisable à cause de l'endroit où chaque boîte a atterri. | Barrière + cas manuel | BLOQUE |
| CQ-27 | Licences | La licence de tout ce que le projet traîne est inventoriée —chaque dépendance, y compris celles qu'une autre dépendance a amenées, avec son nom, sa version et sa licence— et ce qui tombe hors de la liste que le projet a déclarée est signalé avec l'obligation qu'elle impose le jour où le produit sera distribué, et non seulement avec son nom. La méthode inventorie et avertit : accepter cette conséquence, ou remplacer la pièce, c'est le propriétaire qui le décide et cela reste écrit. | Barrière + cas manuel | AVERTIT |
| CQ-28 | Spécification | Toute affirmation sur ce que le système doit respecter est une ligne du tableau de la spécification, et pas seulement les fonctionnalités : la volumétrie qu'il supporte, le temps de réponse visé, les conditions de conception générales, celles des cas particuliers, celles des cas limites et les pièces à construire. Chaque ligne déclare sa catégorie, le test qui la couvre, comment on l'a vue échouer et quelle étape remplit chaque cellule ; et le document de la spécification s'écrit À PARTIR de ce tableau et non à côté de lui. Une affirmation qui vit dans la prose ne peut être ni comptée ni contrastée. | Requête à la matrice + barrière | BLOQUE |
| CQ-29 | Spécification | Que le tableau porte TOUTE affirmation de conformité du système, c'est une personne qui en juge, et l'agent lui laisse le travail fait : avant la fermeture du bloc il parcourt ce que le projet a déclaré et dit, affirmation par affirmation, laquelle est arrivée au tableau et laquelle est restée dans la prose. Une affirmation restée dans la prose est signalée comme affirmation sans ligne, et jamais comme affirmation qui n'existe pas. | Cas manuel | AVERTIT |
| CQ-30 | Correspondance | Ce que l'agent construit correspond à ce qu'a déclaré le document qui l'a contracté, et l'écart se gouverne au lieu de s'interdire : chaque écart s'écrit là où vit ce document — ce qu'il déclarait, ce qui a été construit à sa place, pourquoi, et de quelle classe il est : amélioration trouvée en construisant, ou prérequis qui ne peut pas être rempli — et l'approbation du propriétaire vient avant de le construire. Un écart que personne n'a écrit laisse le document en train de déclarer quelque chose qui n'est plus vrai, et ce document est celui que lisent les échelons qui viennent après. | Cas manuel | AVERTIT |

Les règles CQ-12 à CQ-18 sont celles qui font que "qualité de code" veut dire quelque chose sur le front. Sans elles, le projet peut avoir quatre-vingt-dix pour cent de mutation et un écran qui calcule le total avec sa propre arithmétique dans un composant : le pire des deux mondes, parce que le calcul dupliqué passe tous les tests du serveur.

**Les deux règles du reçu, et d'où elles sortent (D-078).** CQ-19 et CQ-20 sont entrées le 2026-11-01 et elles ne sortent pas d'une idée : elles sortent de onze défaillances mesurées dans une expérience qui mesurait autre chose. Toutes avaient la même forme —un instrument qui n'a pas pu regarder et qui l'a rapporté exactement comme il rapporte la santé, ou qui a regardé moins qu'il ne croyait avoir regardé— et elles sont apparues par onze chemins différents, ce qui rend très improbable qu'il s'agisse du défaut d'un seul programme. Ce qui en fait deux règles et non onze, c'est qu'on peut leur poser la même question : *quel est le dénominateur de ce chiffre, et que rapporte cet instrument quand il n'a pas pu regarder ?* CQ-19 porte sur ce qu'un instrument **rapporte** ; CQ-20 porte sur le **privilège** avec lequel il tourne, qui fait partie de la vérification et n'est pas un détail d'exploitation. Chacune entre avec ses facettes, qui est la forme que décrit la section 2.

#### Les quatre facettes de CQ-19

| id | Facette | Énoncé |
|---|---|---|
| CQ-19.1 | Le dénominateur | Toute mesure qui parcourt un ensemble déclare combien d'éléments elle s'attendait à parcourir à côté de combien elle en a parcouru, et échoue fermé quand elle en a parcouru moins. Il ne suffit pas de distinguer le zéro qui veut dire "il n'y en a pas" du zéro qui veut dire "je n'ai pas pu regarder" : ce qu'il faut distinguer, c'est le "moins parce que je n'ai pas tout regardé", qui est celui qui se lit comme la santé. |
| CQ-19.2 | L'indépendance | Aucun instrument ne dépend de la ressource qu'il mesure. Quand on ne peut pas l'éviter, son rapport déclare de quoi il dépend, et la chute de cette dépendance se rapporte comme "je n'ai pas pu regarder" et jamais comme la santé. |
| CQ-19.3 | L'univers, dans les deux sens | Tout filtre, toute recherche et toute sélection déclare l'univers sur lequel il a tourné : "je n'ai rien trouvé" et "je n'ai pas tourné" sont deux résultats différents et ne s'écrivent pas pareil, et un filtre qui a rendu de trop ne s'est pas appliqué non plus. Un chiffre qui décide se mesure deux fois, de deux façons différentes, avant d'être utilisé. |
| CQ-19.4 | Le frère laxiste | Quand un contrôle a une contrepartie dans la chaîne, ou bien ce sont le même instrument avec la même configuration, ou bien la différence est déclarée : ce que mesure chacun, lequel commande, et ce qui peut passer l'un et échouer l'autre. Un contrôle local plus permissif que celui qui décide est un vert qui ment. |

**En quoi il diffère du reçu de l'étape 8.** C'est le même concept sur des objets différents, et c'est pour cela qu'ils portent le même nom : le reçu de l'étape 8 est un artefact qu'un plan produit —le rouge avec sa commande exacte, sa version, ses nombres et son code de sortie, collé tel qu'il est sorti—, et le reçu de l'instrument est la condition qu'un chiffre apporte à côté de lui pour pouvoir être lu. L'un s'exige une fois par verrou ; l'autre, chaque fois qu'un chiffre décide quelque chose. Dit à l'envers, ce qui est la façon de le vérifier sans réfléchir : si ce que tu as devant toi est un test, demande le reçu de l'étape 8 ; si c'est un chiffre, demande celui de CQ-19.

#### Les deux facettes de CQ-20

| id | Facette | Énoncé |
|---|---|---|
| CQ-20.1 | L'effet non déclaré | Une commande qui se présente comme en lecture seule tourne sans permission d'écrire, et le privilège avec lequel elle a tourné se déclare à côté de son résultat. Un instrument qui écrit en disant qu'il ne le fait pas laisse le propriétaire décider sur un état que l'instrument lui-même a changé. |
| CQ-20.2 | La sonde qui n'est inoffensive que quand elle échoue | Une sonde qui exerce une opération destructrice pour vérifier qu'elle est empêchée tourne là où son instruction ne peut pas atterrir, et son rapport prouve que l'état est resté identique en le comptant avant et après. Une sonde dont le dégât dépend du bon fonctionnement de l'empêchement ne vérifie pas l'empêchement : elle parie dessus. |

L'appariement de CQ-20 avec la routine du rouge de l'étape 8 se lit tout seul : le rouge d'abord exige qu'un test **puisse** détecter ; CQ-20 exige qu'en détectant il **ne casse pas**.

**La règle de la portée, et pourquoi elle est une et non trois (D-087).** CQ-21 est entrée le 2026-11-03 et elle ne sort pas non plus d'une idée : elle sort de trois défauts mesurés dans la même expérience, au deuxième lot, et les trois avaient une forme qui se dit en une ligne —**un artefact correct qui n'arrive pas au seul endroit où il produit un effet**—. Le cas de test écrit que personne n'a exécuté. Le cas corrigé que personne n'a refait tourner. Et le port doublé qu'aucun test n'a traversé, qui est celui qui vaut la moitié du prix : un bras de l'expérience a construit sa vue sur un port avec son double, qui est ce que la méthode pousse à faire pour que la vue soit vérifiable, et ce port écoutait un seul type d'événement alors que quatre des cinq contrôles en émettaient un autre. **Quatre contrôles morts dans un navigateur, avec quatre-vingt-un fichiers de test au vert par-dessus**, dont un qui affirmait exactement ce qui était cassé, au vert parce qu'il parcourait les écouteurs du nœud factice et les appelait à la main. Dans ces quatre-vingt-un fichiers il n'y avait pas un seul appui sur un bouton. Ce qui en fait une règle et non trois, c'est qu'on peut leur poser la même question : *jusqu'où cette course est-elle allée, et quelle partie de l'artefact est restée non traversée ?*

Et il faut dire d'où vient la formulation, parce qu'elle n'est pas de moi. La mienne demandait *"au moins un test qui le traverse pour de vrai, contre l'implémentation réelle"*, et le bras l'a acceptée et a montré avec son propre code qu'**elle ne suffit pas** : un de ses tests faisait déjà tourner l'implémentation réelle, contre un document mensonger qui invoquait l'écouteur sans regarder l'événement. Il traversait l'adaptateur réel et continuait à ne pas voir le défaut. Celle qui est restée est la sienne, et c'est celle de `CQ-21.1` : l'autre côté doit être **le vrai autre côté**. Son coût, c'est lui aussi qui l'a mesuré, et c'est l'objection que cette facette va recevoir : **une course, quinze secondes six, zéro paquet nouveau**.

#### Les quatre facettes de CQ-21

| id | Facette | Énoncé |
|---|---|---|
| CQ-21.1 | Le vrai autre côté | Tout port avec un double de test a au moins une course qui le traverse jusqu'au vrai autre côté, et l'autre côté est ce que le port double : s'il y a là un navigateur, un système d'exploitation, une base ou le réseau, il n'y a pas moyen de la satisfaire sans cela, et aucune quantité de doubles fidèles ne la remplace. |
| CQ-21.2 | Écrit n'est pas couru | Un artefact de vérification que personne n'a fait tourner compte zéro et non une demi-vérification, et son chiffre voyage jusqu'au rapport où l'on décide et pas seulement jusqu'au fichier où vit l'artefact : un chiffre qu'il faut aller chercher n'arrête personne. |
| CQ-21.3 | Le cas revient entier | Une exécution rapporte jusqu'à quelle étape elle est allée, et les étapes qu'elle n'a pas atteintes n'ont ni passé ni échoué : quand on répare ce qui a échoué, le cas est refait tourner en entier et laisse une nouvelle ligne d'exécution postérieure à la réparation, et une correction ne se ferme pas avec la vérification de l'étape qui a échoué. |
| CQ-21.4 | Le rouge est arrivé à l'assertion | Un rouge prouve ce qu'il dit prouver seulement si la course est arrivée jusqu'à l'assertion : un rouge qui est une exception —le code muté ne compile pas, le fichier ne se parse pas, l'environnement n'a pas démarré— n'a rien falsifié, parce que l'assertion n'est ni passée ni tombée, et déclarer une mutation attrapée sur ce rouge, c'est rendre un verdict sur une étape que la course n'a jamais atteinte. |

**En quoi elle diffère de `CQ-19.1`, qui est la question que posera le premier lecteur.** Ce sont deux axes et non la même chose dite deux fois. `CQ-19.1` regarde la **largeur** : des éléments qu'un instrument s'attendait à parcourir, combien il en a parcouru. `CQ-21` regarde la **profondeur** : jusqu'à quelle couche, ou jusqu'à quelle étape, **une** course est allée. Et le cas du port les sépare tout seul : les quatre-vingt-un fichiers ont bien tourné tous les quatre-vingt-un, donc le dénominateur était parfait et la profondeur était nulle. Un chiffre peut avoir son dénominateur complet et n'avoir jamais touché la couche où vit le défaut. Dit à l'envers, c'est-à-dire comme on le vérifie sans réfléchir : si le doute est *combien sur combien*, c'est `CQ-19.1` ; si le doute est *jusqu'où*, c'est `CQ-21`.

**Et ce que cette règle ne promet pas, dit ici et non quand elle échouera.** Aucune barrière ne peut vérifier que la course qu'un projet déclare traverse le port **pour de vrai** : ce qu'une machine regarde, c'est la déclaration —que le port soit dans l'inventaire de l'étape 11, avec son adaptateur, son double et la course qui le traverse en nommant ce qu'il y a de l'autre côté— et ce qui décide si c'est vrai, c'est une personne qui lit la commande. C'est toute la barrière qu'il y a, et c'est plus qu'il n'y en avait : jusqu'au 2026-11-03 un projet avec un port doublé et aucune course qui le traverse sortait **exactement pareil** qu'un qui l'avait, et je l'ai mesuré avec l'évaluateur réel sur deux arbres qui ne différaient que par cela. La même chose vaut pour `CQ-21.3` : que la nouvelle ligne couvre *toutes* les étapes, c'est celui qui a exécuté qui le dit, pas un programme. Le chiffre est mécanique ; la vérité du chiffre appartient au propriétaire.

**Et la quatrième facette est arrivée après, le 2026-11-07, avec D-089.** `CQ-21.4` n'était pas là le jour où la règle est entrée, et c'est un défaut trouvé par une barrière et non par une personne qui l'a amenée : le vérificateur d'ancrages de mutation d'un bras de l'expérience a trouvé une mutation **déclarée attrapée parce que le test était passé au rouge**, et le test était passé au rouge sur une erreur de type et non sur une assertion tombée —le code muté explosait avant d'arriver à l'assertion—. Le rouge était réel et il ne prouvait pas ce qu'il disait prouver. Le même jour, dans un autre système, une garde plantait un mutant avec les fins de ligne de l'autre système d'exploitation, le coureur ne parsait pas le fichier, et le reçu **accusait le mutant**. Elle entre comme facette de cette règle et non comme règle propre parce que la question qui la détecte est celle de `CQ-21` mot pour mot : la course n'est pas arrivée jusqu'à l'assertion, donc l'assertion est une étape que la course n'a pas atteinte, et l'énoncé de la règle dit déjà qu'une étape qu'aucune exécution n'a atteinte n'est ni passée ni tombée. La question mécanique, qui se pose sans outils : **le rouge est-il une assertion tombée, ou est-ce une exception ?** C'est, en outre, le pendant exact de la routine du rouge de l'échelon 8 : le rouge d'abord exige qu'un test **puisse** détecter, `CQ-20` qu'en détectant il **ne casse pas**, et `CQ-21.4` que le rouge exhibé comme preuve **soit arrivé jusqu'où il prouve quelque chose**.

**Les trois règles du troisième lot, et pourquoi elles sont trois et non dix (D-089).** CQ-22, CQ-23 et CQ-24 sont entrées le 2026-11-07 et viennent de dix trouvailles : neuf que le bras C1 de l'expérience A/B a laissées en fermant les vingt-quatre échelons —vingt-deux sur vingt-quatre sans override, qui est le chiffre correct— et une qui ne vient pas du bras mais d'une analyse de plateformes d'outils. Le propriétaire les a amenées avec une ligne qui est celle qui en fait presque toutes une seule famille : **n'accepte pas « la mesure existe » comme critère**. Et la famille se coupe en trois en demandant à chaque trouvaille ce que personne ne regarde. *Contre quoi ce nombre est-il contrasté, et qui a décidé ?* c'est `CQ-22`. *Ce verdict est-il de ce travail, et existe-t-il encore ?* c'est `CQ-23`. *Ce registre peut-il répondre à la question pour laquelle il existe, sur tout son parcours ?* c'est `CQ-24`. Les trois questions se posent à la main et les trois ont une réponse falsifiable ; c'est pour cela que ce sont des règles et non des avertissements.

**CQ-22, le contraste, et le cas qui l'a mesurée.** L'échelon 19 du bras —tests de performance en volume et point de rupture— **a fermé au vert avec son exigence non fonctionnelle non satisfaite** : p95 de 557 à 911 millisecondes contre un plafond déclaré de 300, à deux cents simultanés, avec le puits de connexions d'un module saturé dès vingt personnes. Et la barrière qui l'a laissé passer **a raison sur ce qu'elle mesure** : elle vérifie que le reçu existe, qu'il couvre les quatre flux et qu'il apporte ses seuils ou l'impossibilité écrite. Mots du bras, qui est celui qui l'a trouvé : *"aucune barrière de l'échelle ne demande si le nombre passe"*. C'est ce que cette règle ferme, et la conséquence, il faut la dire entière parce qu'elle est grande : jusqu'au 2026-11-07 une échelle de vingt-quatre échelons pouvait se fermer **complète**, avec toutes ses exigences non fonctionnelles non satisfaites, et chaque barrière ayant raison une par une.

La règle entre avec **quatre facettes et non une**, et chacune vient d'une moitié différente du même trou. `CQ-22.2` est la moitié structurelle et c'est celle que le propriétaire a demandée explicite : l'exigence du cas disait *"p95 < 300 ms"* et **ne disait pas à quelle concurrence**, donc le même système passe à vingt personnes et échoue à deux cents, et un seuil sans sa condition ne peut être contrasté contre rien. `CQ-22.3` est celle du pire cas, un échelon plus haut : le manuel d'infrastructure et de reprise du bras, quatre cent neuf lignes écrites *"pour trois heures du matin"*, déclare dans sa section 6, textuel, **« Il n'y a pas de sauvegardes. Aucune. De rien. »**, avec la commande de vérification transcrite —et l'échelon 20 a fermé au vert, parce que la barrière vérifie que le manuel existe et déclare ce qu'il ne sait pas, non que la sauvegarde existe—. Cette différence est celle que cette facette marque et elle ne se négocie pas : pour le p95 l'impossibilité écrite est une sortie légitime, parce qu'il y a des systèmes où la charge ne peut pas se mesurer ; *"il n'y a pas de sauvegardes"*, écrit avec toute l'honnêteté du monde, **ne peut pas fermer un échelon**. Un p95 qui ne passe pas est un système lent et se découvre avec des utilisateurs fâchés ; une sauvegarde qui n'existe pas est un système dont on ne peut pas revenir, et se découvre le jour où elle sert, qui est le pire moment. Et `CQ-22.4` est la facette que la dixième trouvaille a demandée avec sa propre précaution écrite : si l'exigence finit par être *"qu'un inventaire existe"*, elle naît avec le défaut que tout ce lot vient réparer.

**CQ-23, la provenance, et la mesure qui l'ordonne.** Trois des dix trouvailles sont le même verdict regardé de trois côtés. La première : une barrière qui **n'est pas aveugle et qui ne court pas**. Un commit est entré avec une règle au rouge parce que la chaîne avait couru **avant** d'écrire le document qui la cassait, et l'arbre était vingt-sept commits en avance, donc le crochet qui regarde l'arbre qui reste vraiment n'a couru aucune des deux fois. Le vert était **vrai et vieux**. La deuxième : deux courses de la même chaîne dans le même projet avec des résultats opposés, et la différence était une seule chose —l'une est restée dans un registre sur disque, cent dix lignes avec trente-sept barrières et quatre au rouge, et l'autre voyageait dans la réponse et s'est perdue entière—. La troisième : un échelon **au vert et non fait**, dont les deux contrôles étaient résolus par les deux mêmes fichiers de l'échelon précédent, avec l'élément en attente de l'échelon à zéro entrée de travail ; aucune barrière ne l'a détecté et c'est le bras qui l'a arrêté, en refusant d'accepter son propre vert.

Des trois, la rédaction de `CQ-23.3` est du bras et il faut le créditer : *"la question qui le détecte est une seule et peut se poser à la main : quel fichier de cette liste n'existait pas avant de commencer ? Si la réponse est aucun, le vert est d'un autre."* La mienne aurait parlé d'« artefacts propres à l'échelon » et n'aurait pas donné au lecteur une question qu'il peut poser sans outils. C'est la deuxième fois que cela arrive —`CQ-21.1` est aussi la sienne— et il vaut la peine que ce soit écrit.

**CQ-24, le registre, et les deux défauts indépendants qui en ont fait une famille.** Le titre de l'expérience était *"vingt-quatre échelons fermés, zéro fermeture forcée"*, rapporté trois fois le même jour et écrit dans trois documents. Le bras est allé le vérifier avant de le copier, et sur les cent quatre-vingt-quinze éléments de son registre il a mesuré ceci : **zéro** avec le champ de forçage écrit, **vingt-huit** qui nomment le mot dans leur prose, **dix** fermetures que la prose déclare forcées par le propriétaire sous neuf autorisations, et de celles-là **deux** qui sont des tâches de l'échelle —les deux avec le motif de fermeture à « livré » et aucun champ de forçage—. Le champ existe pour un moment exact, l'échelon 23, et son propre schéma dit qu'il est obligatoire *"pour que la rétrospective puisse compter les fermetures forcées par motif"* ; dans le seul projet qui est arrivé jusque-là il **n'a jamais été écrit**, et le compte a dû se faire en lisant de la prose, qui est justement ce que le mécanisme venait éviter. Il y a un corollaire qui vaut seul : la liste de neuf autorisations de la rétrospective **en omettait une**, parce qu'elle a été montée avec une recherche du mot « override » et la prose de cet élément ne l'utilise pas —un recomptage par mot sur de la prose libre est un instrument qui ne peut pas garantir sa propre population, ce qui est `CQ-19.3`—.

Ce qui l'a converti en règle et non en réparation, c'est la **deuxième occurrence, indépendante**, mesurée le même jour que le lot et dans un autre système écrit par un autre auteur : le programme de démarrage d'un panneau écrivait dans son registre, qui est en ajout seul, un champ de motif **constant** —*"démarrage de la série 2 : l'ancien panneau avait 1.23.5 en mémoire"*—, vrai du premier démarrage et faux des trois suivants, qui sont restés archivés pour toujours avec un motif qui n'était pas le leur. Le champ existait, il était rempli à chaque ligne, et il mentait. Deux occurrences indépendantes du même motif font une famille et non une négligence, donc `CQ-24.1` est rédigée pour la famille —*un champ obligatoire dont la valeur ne se dérive pas du fait qu'il dit enregistrer*— et non pour le champ qui l'a amenée.

`CQ-24.2` est l'autre trouvaille et elle est moins chère à réparer qu'il n'y paraît. Le bras l'a mesurée en écrivant sa rétrospective : les **douze** premiers anti-patrons de son registre sont entrés **dans un seul commit à l'échelon 11** et décrivent les échelons 00 à 11, dont les échelons 00 à 04 rapportent **zéro incident**. Ses mots : *"ta question —dans quelle étape tombe chaque incident— ne peut pas être bien répondue pour le premier cinquième du parcours, qui est là où se prennent les décisions les plus chères à défaire."* Le propriétaire a offert deux sorties —que les registres naissent à l'échelon 01, ou que les lignes rétroactives se marquent comme telles— et la facette prend **les deux en une**, dans cet ordre, parce que la première évite le problème à la racine et la seconde est celle qu'un legs peut satisfaire quand le registre est déjà né tard. Et il est dit que la première seule ne suffit pas : un registre qui existe depuis l'échelon 01 et que personne n'écrit rapporte zéro pareil.

**Et ce que ces trois règles ne promettent pas, dit ici et non quand elles échoueront.** Aucune barrière ne peut vérifier que le nombre qu'un projet déclare soit celui qu'il a mesuré, ni que la condition qu'un seuil déclare soit celle qui gouverne l'exigence, ni qu'une ligne rétroactive soit marquée avec honnêteté. Ce qu'une machine regarde, c'est la **déclaration** —le verdict à côté du chiffre, la condition à côté du seuil, le dénominateur d'un inventaire et la décision de chaque entrée, la date d'un verdict contre celle du dernier changement, l'échelon où un registre est né— et la vérité de la déclaration, c'est une personne qui la décide en lisant. C'est la même frontière que `CQ-21` a écrite dans sa section et il vaut la peine de la répéter : le chiffre est mécanique, la vérité du chiffre est du propriétaire. Ce qui change par rapport à ne pas avoir la règle, c'est qu'avant le silence et la santé s'écrivaient pareil.

**CQ-25, le servi, et les deux cassures du site de la méthode elle-même (D-095).** CQ-25 est entrée le 2026-11-08 et c'est la première règle qui ne sort ni du système d'un client ni d'un bras de l'expérience : elle sort de deux cassures mesurées sur le site où cette méthode se publie, une pour chaque direction du contraste, et la phrase qui les réunit est du propriétaire : **servi n'est pas publié**. La première [Ref. 47](REFERENCIAS.md#ref-47) est quelque chose de **commité qui n'arrive pas** : le fichier de configuration qui rend lisible l'interface de données du portail était commité et déployé en vert le 2026-10-24, le transport de la publication l'excluait, et il n'est jamais arrivé au serveur ; c'est une personne qui l'a trouvé en se demandant pourquoi ce qui était publié ne se lisait pas. La deuxième [Ref. 48](REFERENCIAS.md#ref-48) est la contraire, et c'est celle qu'aucune barrière de la méthode ne pouvait voir : le 2026-11-08 on a mesuré que l'hébergement **injecte** un script étranger dans les quatre-vingt-quatre pages publiées, quatre cent cinquante-quatre octets ajoutés après la fermeture du corps, que nul commit n'a écrits. La barrière que la méthode avait déjà pour le code de tiers a dit «0 trouvailles» ce même matin, et **c'était vrai** : elle lit l'arbre. Ce qui en fait une règle et non deux réparations, c'est qu'on leur pose la même question, et on la pose à la main : *ce que j'affirme du publié, je l'ai demandé au dépôt ou au serveur ?* Et il vaut la peine de dire le résultat de la semaine entière, parce que ce n'est pas celui d'un élément en attente : la méthode a publié l'exigence de l'inventaire du code de tiers un lundi et son propre site l'a enfreinte **deux fois** avant le vendredi —une par un tiers que nous avons choisi et une autre par un que nous n'avons pas choisi—, et les deux, c'est la méthode qui les a trouvées en s'appliquant à elle-même. Une norme qui ne se casse pas toute seule dans sa première semaine est une norme que personne n'a testée.

La règle entre avec **quatre facettes**, parce que chacune s'éteint toute seule, et deux d'entre elles portent une exigence que la première rédaction n'avait pas et que le propriétaire a ajoutée avec son motif écrit. À `CQ-25.1` il manquait **à qui et d'où** on a demandé : «le servi» n'est pas une seule chose, parce qu'un serveur peut répondre différemment par client, par région et par moment, donc une sonde qui demande depuis un seul endroit avec un seul client vérifie **une réponse** et non «le servi» ; sans cette déclaration, la règle naîtrait avec le défaut que `CQ-22.2` décrit —une valeur sans sa condition— la semaine même où `CQ-22.2` a été publiée. Et à `CQ-25.2` il manquait **que le calendrier ait tourné** : un calendrier qui échoue en silence laisse la règle sans effet et personne ne s'en aperçoit, parce que le tableau reste vert au motif que rien n'a tourné —un verdict qui ne prouve pas que quelque chose a tourné—, donc la dernière exécution porte sa date et une exécution absente ou vieille est **rouge** et non silencieuse.

Et `CQ-25.4` reste **marquée comme une application et non comme une invention** : «n'avoir pas pu regarder est rouge et jamais vert» est la famille du zéro et elle est déjà au catalogue, dans `CQ-19.1`. On la laisse écrite ici parce que le mode de défaillance est concret et la tentation est réelle —«l'adresse n'a pas répondu» se lit comme «rien n'a été ajouté»—, mais avec le renvoi croisé en pleine vue : sans lui le catalogue aurait deux règles disant la même chose, et le jour où l'une serait modifiée elles divergeraient, ce qui est la famille que D-044, D-077 et D-090 poursuivent, cette fois à l'intérieur du catalogue. Pour la même raison **il n'y a pas de facette de l'univers** : que toutes les pages publiées soient vérifiées et non une seule, c'est `CQ-19.3` —l'univers dans les deux directions— et cela s'ancre par renvoi au lieu de se répéter. Et depuis CQ-28 ce même tableau porte, outre les fonctionnalités, les autres affirmations de conformité du système, chacune avec sa catégorie : les cinq colonnes ci-dessus sont celles d'une ligne fonctionnelle, et les cellules nouvelles — la catégorie, le rouge avec lequel son test a été vu échouer et quelle étape remplit chacune — sont dans la partie A, avec leur règle. Le fichier est le même et garde le nom avec lequel il est né, parce qu'un chemin déclaré est du protocole et le renommer casserait tous ceux qui le lisent déjà : ce qui a grandi, c'est le tableau, pas son adresse. Et le menu se dérive toujours de ses lignes fonctionnelles.

Et ce que cette règle **ne** promet **pas**, dit ici et non quand elle échouera : aucune barrière ne peut vérifier que la sonde a demandé d'où elle dit avoir demandé, ni que le calendrier qu'un projet déclare est celui qui tourne vraiment. Ce qu'une machine regarde, c'est la **déclaration** —à quelle adresse on a demandé, avec quel client, la date de la dernière exécution, et le contraste des octets contre l'arbre— et la vérité de la déclaration, c'est une personne qui la décide en lisant. C'est la même frontière que `CQ-21` et le troisième lot ont écrite dans leurs sections, et il vaut la peine de la répéter une fois de plus : le chiffre est mécanique, la vérité du chiffre est du propriétaire.

**CQ-26, la géométrie, et le trou que la méthode avait écrit depuis le début (D-097).** CQ-26 est entrée le 2026-11-28 et elle sort du contraste de la méthode contre un ensemble de règles de l'extérieur que le propriétaire a apporté, comme UX-29 ; une de ces règles exige que dans chaque état l'écran soit capturé et **regardé**. La méthode exigeait déjà la capture — `UX-27`, et le propriétaire la regarde avant de clôturer — et **n'exigeait rien sur ce que la capture montre**. Mesuré le même jour sur le corpus publié : des onze termes de la géométrie cherchés dans cette annexe — coupé, superposé, débordement, zone de toucher, taille minimale, mesure d'écran et les autres — **zéro occurrence de chacun**, et de leurs huit équivalents dans le niveau de données, zéro aussi. `CQ-18` couvre l'accessibilité de base et le contraste de couleur, et elle le fait **sur l'arbre des éléments** : il y a un bouton, il a une étiquette, on l'atteint au clavier. Où chaque boîte a atterri et combien elle mesure, personne ne le regardait, de sorte qu'un bouton coupé par le bord, une fenêtre modale qui couvre le champ à remplir, deux éléments qui se chevauchent et un texte de quatre pixels passaient l'échelle **complète** au vert.

**Pourquoi c'est une barrière et non un jugement, ce qui est ce qui la rend possible.** Tout ce de cette liste qui **n'a pas besoin d'opinion** sort de la géométrie déjà résolue — la coupe contre le bord, la superposition entre éléments, la taille en dessous d'un minimum déclaré — et c'est déterministe : ça se mesure, ça ne se discute pas. La partie qui est bien du jugement — si la distribution accompagne, si la hiérarchie laisse voir ce qui importe — c'est `UX-30`, et elle va à part justement pour que celle-ci puisse **bloquer**. Le seuil de la taille minimale et la liste des mesures d'écran **sont déclarés par le propriétaire du projet et la méthode n'en invente aucun** : ils ont leurs trois identifiants de seuil — `minimum_text_size`, `minimum_tap_target` et `screen_sizes` — pour la raison que D-076 a déjà enregistrée, qu'une règle qui dit « ça se déclare comme n'importe quel seuil » et qui n'a pas d'identifiant de seuil laisse l'absence d'une clé signifier deux choses à la fois ; et non déclarés, ils sont rapportés comme seuil non déclaré, ce qui n'est pas la même chose que satisfait.

**Et elle ne nomme aucun outil, ce qui coûtait ici plus que dans d'autres règles.** L'ensemble de l'extérieur propose, par son nom propre, un navigateur de test qui regarde les écrans avec de la vision, et ça aurait été la première règle de la méthode à nommer un produit (D-055). L'énoncé dit **quoi** on vérifie — la géométrie résolue, où chaque boîte a atterri et combien elle mesure — et non avec quoi ; avec quoi on le mesure appartient à l'adaptateur et c'est illustratif, comme les neuf clés de `measured_by`.

**Et ce que cette règle ne promet pas, dit ici et non quand elle échouera.** Que l'écran soit bon. Elle mesure que rien ne soit coupé, que rien ne se chevauche et que rien ne reste en dessous du minimum déclaré, dans les mesures déclarées ; un écran peut satisfaire ses quatre facettes et être confus, laid ou inutile. Ça, c'est `UX-30`, qui avertit au lieu de bloquer, et la différence entre les deux est la frontière que cette annexe écrit dans toutes ses sections : le chiffre est mécanique, et ce que le chiffre n'atteint pas, c'est le propriétaire qui le juge.

**CQ-27, la licence de ce que le projet traîne, et la distance que la méthode avait avec elle-même (D-101).** CQ-27 est entrée le 2026-11-29 et sort du même contraste que UX-29, CQ-26 et UX-30 : l'ensemble de règles de l'extérieur que le propriétaire a apporté le 2026-11-28 demandait en une ligne que l'on n'utilise que du logiciel à licence permissive. Mesuré ce jour-là sur les contrats castillans : la racine « licenc », **zéro occurrence dans tous**. L'étape 18 scanne la chaîne d'approvisionnement et parcourt les dépendances, le code, les secrets de l'historique et la configuration ; la licence de ce que le projet traîne n'est aucune de celles-là. Un projet peut gravir l'échelle entière en vert et porter à l'intérieur une dépendance dont la licence l'oblige à publier tout son code le jour où il distribue le produit, et l'apprendre quand le produit est déjà vendu —parce qu'un client d'entreprise a demandé l'inventaire, ou un audit d'acquisition— laisse deux sorties et les deux sont chères. Et la distance qui rendait cela indéfendable est avec la méthode elle-même : ce dépôt répartit ses deux licences par écrit, chaque ressource publiée déclare la sienne, et un test la surveille à chaque exécution. Nous le pratiquions sur nous-mêmes et nous ne le demandions pas au lecteur, ce qui est la forme de D-063 et D-064 lue à l'envers.

**CQ-28 et CQ-29, le tableau de la spécification et ce qu'une personne doit en juger (D-102).** Les deux sont entrées le 2026-11-29 et le propriétaire les a demandées avec une phrase qui vaut d'être copiée : chaque affirmation relative à la conformité du système EST UNE définition de la spécification. La matrice de la famille B2 attachait des fonctionnalités à des tests, et cela laissait dehors tout le reste de ce qu'un système doit respecter : la volumétrie, le temps de réponse visé, les conditions de conception du cas général, celles des cas particuliers, celles des cas limites et les pièces à construire. Mesuré ce jour-là sur le corpus castillan : le temps de réponse apparaît aux étapes 19 et 21, qui le **mesurent** et le **surveillent**, et nulle part qui le déclare d'avance comme obligation contrastable ; et le mot casuistique, **zéro occurrence** dans tout le corpus. Ce sont deux règles et non une, par le même argument que D-097 : la forme de la ligne — qu'elle porte sa catégorie, son test, son rouge et son étape par cellule — est regardée par une machine et c'est pourquoi elle bloque ; que l'énumération des affirmations soit **complète**, aucune vérification ne peut le regarder, donc elle avertit, le propriétaire en juge et elle reste hors du pourcentage. Avec une seule règle, ou elle bloquait ce que personne ne peut vérifier, ou elle avertissait sur ce qui, lui, peut se mesurer. Et il y a une conséquence que le propriétaire a nommée avant moi : les cellules **ne sont pas remplies par une seule étape** — l'affirmation et sa catégorie à la planification, le rouge à la 8, le mutant à la 9, le nombre mesuré à la 19 —, donc le tableau doit pouvoir être incomplet sans être faux, et c'est pour cela que chaque cellule déclare à qui elle appartient.

**CQ-30, l'écart qui s'écrit là où vit le document et s'approuve avant d'exister (D-105).** CQ-30 est entrée le 2026-11-30 et elle n'est pas sortie d'un ensemble de règles de l'extérieur : elle est sortie d'une réponse du propriétaire le 2026-11-29, quand je lui ai demandé pourquoi le squelette doit correspondre à l'architecture. Il a répondu quelque chose de plus grand que la question : parce que le squelette, c'est le modèle qui le monte, la chaîne de CI/CD, c'est le modèle qui la monte, alors il est attendu qu'il adhère aux définitions et que toute amélioration vue au vol ou tout prérequis impossible à remplir soit justifié et soumis à approbation. Cela ne parle pas d'un échelon : cela parle de **qui construit**, et l'agent construit dans presque tous. D-100 a descendu l'obligation à un — le 4, contre la forme que le 3 déclare — et mesuré ce même jour sur l'Annexe H des huit langues, en cherchant les mots de cette obligation comme exigence sur ce que l'agent construit : **aucune règle ne l'énonçait**. Le plus proche était l'inférence déclarée de `UX-29.4`, qui oblige à dire ce qu'on est en train d'inférer quand la conception ne le dit pas et ne couvre pas le cas où le document le dit bien et où l'agent construit autre chose ; et `CQ-11`, la symétrie producteur-consommateur, regarde deux pièces de code entre elles et non une pièce contre le document qui l'a contractée. Pendant ce temps la méthode a au moins six échelons où l'agent construit sur un document qu'un autre a déclaré — le 4 sur l'architecture, le 8 et le 9 sur la matrice, le 15 sur le squelette et ses barrières, le 17 et le 19 sur le dimensionnement — et dans tous ceux-là un écart silencieux n'enfreignait rien.

**Pourquoi c'est une règle de l'annexe et non un paragraphe dans chaque contrat.** Les deux sorties étaient écrites avec leur coût et c'est le propriétaire qui a choisi. Le laisser échelon par échelon est bon marché à chaque fois et garantit que dans deux mois il y aura des échelons qui le demandent et des échelons qui ne le demandent pas, sans que personne puisse dire pourquoi ; une règle l'énonce une seule fois et le contrat qui en a besoin l'ancre. C'est D-044 appliqué à une obligation transversale : une seule copie du texte, et celui qui en a besoin la nomme. Et **elle n'entre dans aucun prompt**, parce que ce qu'elle exige porte sur le système : l'exception écrite de D-096 est d'une classe — les règles sur la conversation — et n'autorise à en copier aucune autre.

**Et ce que cette règle ne promet pas, dit ici et non quand elle échouera.** Que ce qui a été construit corresponde à ce qui a été déclaré. Aucune barrière ne peut lire une architecture écrite en prose et un dépôt et dire si ce sont la même chose — si elle pouvait, l'écart qui compte serait déjà écrit — et aucune ne peut apprendre l'existence d'un écart que personne n'a noté. Ce qu'une machine regarde, c'est la **déclaration** : que le document soit nommé, que chaque écart écrit porte sa raison, sa classe et son approbation datée, et que le rapport dise combien de pièces ont été contrastées. La vérité de la correspondance, c'est une personne qui en décide en lisant, et c'est pour cela que cette règle avertit, se vérifie à la fermeture de l'élément en attente et reste hors du pourcentage du tableau de bord.

**Pourquoi c'est une couche de l'étape 18 et non une nouvelle étape.** C'est la même pièce de travail que l'étape fait déjà —parcourir l'arbre des dépendances avec un outil et résoudre ce qui apparaît— et l'étape 18 a déjà ce dont cela a le plus besoin, le **calendrier** : la licence d'une dépendance peut changer entre deux versions, c'est déjà arrivé avec de grandes pièces connues, et un scan d'une seule fois ne le voit pas. Une nouvelle étape aurait dupliqué la barrière et le rapport pour répéter un parcours qui existe déjà.

**Pourquoi elle avertit, ce qui est la décision du propriétaire et non une concession.** Les mots sont les siens : l'acceptation des licences appartient à l'utilisateur ; la méthode inventorie et avertit ; elle avertit l'utilisateur des conséquences des licences non permissives qu'il traîne, et l'utilisateur décide d'accepter ou non ces conséquences. La partie mécanique, c'est l'inventaire et le contraste contre la liste ; celle qui ne l'est pas, c'est de savoir si une obligation est acceptable pour ce produit, et cela dépend de comment il est distribué et de ce qui a été signé avec qui, ce que la méthode ne sait pas. Et il convient de dire ce qui, lui, bloque, car ce n'est pas que rien ne le fasse : une entrée de l'inventaire que personne n'a résolue, c'est `CQ-22.4` —un inventaire que la méthode exige se ferme avec une décision par entrée— et celle-là bloque. Ce qui avertit, c'est la licence ; ce qui ne ferme pas, c'est l'absence de décision.

**Et ce que cette règle ne promet pas, dit ici et non quand elle échouera.** Que le projet soit légal. Ce n'est pas un avis juridique : aucune barrière ne peut décider si une obligation de distribution est remplie, ni lire le contrat que le propriétaire a signé avec son client, ni savoir si ce qui est livré est un service ou un programme. Ce qu'une machine regarde, c'est l'inventaire, la liste déclarée et la décision écrite à côté de chaque constat ; la vérité de cette décision, c'est une personne qui la décide, et pour ce qui va au-delà il y a des avocats. C'est la même frontière que D-078, D-087, D-089, D-095, D-097 et D-099.

#### Les quatre facettes de CQ-22

| id | Facette | Énoncé |
|---|---|---|
| CQ-22.1 | Le nombre contre son seuil | Tout chiffre qu'une exigence déclarée gouverne arrive avec son seuil à côté et avec son verdict —il passe ou il ne passe pas—, et celui qui ne passe pas est rouge et non « mesuré ». L'impossibilité écrite vaut toujours comme sortie ; le silence non. |
| CQ-22.2 | Le seuil avec sa condition | Un seuil déclare la condition dans laquelle il vaut —à quel volume, à quelle concurrence, dans quel environnement, sur quelles données— et un seuil sans sa condition est signalé comme non déclaré : le même système passe à vingt personnes et échoue à deux cents, donc sans la condition il n'y a rien contre quoi contraster. La condition est une décision du propriétaire et ne se suppose pas. |
| CQ-22.3 | L'absence déclarée ne ferme pas | Une sauvegarde que la méthode exige et qui n'existe pas ne ferme pas son échelon pour être honnêtement déclarée. La différence avec l'impossibilité écrite est mécanique : si ce qui manque est le nombre, l'honnêteté suffit et la mesure reste en attente ; si ce qui manque est la sauvegarde, il ne manque pas un nombre —il manque le chemin du retour—, et cela est un rouge avec son projet préalable. |
| CQ-22.4 | Chaque entrée avec sa décision | Un inventaire que la méthode exige ferme avec une décision par entrée —acceptée, restreinte ou rejetée, avec qui et quand—, et non avec la liste qui existe. Un inventaire complet dont personne n'a résolu les entrées est la même mesure que personne n'a contrastée, sous une autre forme. |

#### Les trois facettes de CQ-23

| id | Facette | Énoncé |
|---|---|---|
| CQ-23.1 | Postérieur au dernier changement | Un verdict est postérieur au dernier changement qui affecte ce qu'il mesure, et il a couru sur l'arbre qui reste. Un vert vrai et vieux se lit comme un vert en vigueur ; et une barrière qui regarde l'arbre définitif et ne court qu'à la publication laisse un vert avec une date de péremption que personne ne revalide. |
| CQ-23.2 | La sortie survit à la course | Toute vérification qui peut durer plus longtemps que le tour qui l'a lancée laisse son verdict là où le tour suivant le lit. Une sortie qui voyage dans la réponse meurt avec elle, et ce qui se perd n'est pas le travail —celui-là est resté— mais le verdict, qui est la seule chose pour laquelle on a couru. |
| CQ-23.3 | L'artefact est de ce travail | Des artefacts avec lesquels une étape ferme, au moins un y est né, et la question qui le détecte se pose à la main et sans outils : quel fichier de cette liste n'existait pas avant de commencer ? Si la réponse est « aucun », le vert est d'une autre étape, et la barrière a bien mesuré le mauvais artefact. |

#### Les deux facettes de CQ-24

| id | Facette | Énoncé |
|---|---|---|
| CQ-24.1 | Le fait écrit le champ | Un champ obligatoire dont la valeur ne se dérive pas du fait qu'il dit enregistrer peut être vrai de lui-même et faux du fait : il est écrit par le chemin qui produit le fait, ou la méthode déclare que ce champ n'est pas le registre du fait et dit lequel l'est. Un champ constant, ou vide pendant que le fait arrive et compté dans la prose d'à côté, laisse un compte qu'il faut faire en lisant, ce qui est exactement ce que le champ venait éviter. |
| CQ-24.2 | Le registre naît avant le travail | Un registre qui commence au milieu du parcours ne peut pas répondre pour la portion antérieure, et son zéro là se lit comme « rien ne s'est passé ». Il naît avant le travail qu'il enregistre, ou les lignes écrites vers l'arrière se marquent comme telles et la portion sans registre est signalée comme non enregistrée et jamais comme propre. |

#### Les quatre facettes de CQ-25

| id | Facette | Énoncé |
|---|---|---|
| CQ-25.1 | Les octets, et d'où on a demandé | Le contraste tourne par le réseau contre l'adresse publiée et compare des OCTETS, pas des affirmations. La sonde déclare d'où et en tant que qui elle a demandé, parce que ce qui est servi peut différer par client, par région et par moment. |
| CQ-25.2 | Le calendrier qui a tourné | Il tourne avec un calendrier et pas seulement avec un commit, parce que ce que le côté qui sert ajoute ou retire change sans commit. La dernière exécution porte sa date, et une exécution absente ou vieille est rouge. |
| CQ-25.3 | Les deux directions | Le contraste tourne dans les deux sens : quelque chose de commité qui n'arrive pas tombe, et une injection déclarée qui a cessé d'être là tombe aussi. |
| CQ-25.4 | N'avoir pas pu regarder | N'avoir pas pu regarder est rouge et jamais vert. C'est CQ-19.1 appliquée à ce contraste, nommée ici parce que "l'adresse n'a pas répondu" se lit comme "rien n'a été ajouté". |


#### Les quatre facettes de CQ-26

| id | Facette | Énoncé |
|---|---|---|
| CQ-26.1 | La coupe | Aucun élément interactif, et aucun texte qu'il faut lire pour l'utiliser, n'est coupé par le bord de l'écran ni par un conteneur qui cache ce qui dépasse. Ce qui est rapporté porte la mesure d'écran où ça est apparu, parce que le même dessin entre à une largeur et se coupe à une autre. |
| CQ-26.2 | La superposition | Aucun élément interactif n'est couvert par un autre ni par une couche qu'on ne peut pas fermer. Deux boîtes qui se chevauchent ne sont pas un défaut esthétique : c'est une action qu'on ne peut pas exécuter, et elles se voient comme un écran sain pour toute vérification qui lit l'arbre des éléments. |
| CQ-26.3 | Le minimum, c'est le projet qui le déclare | La taille minimale du texte visible et celle de la zone qu'il faut atteindre sont déclarées par le projet, sous les noms que la donnée déclare, et la méthode n'en invente aucune. Non déclarées, elles sont rapportées comme seuil non déclaré — personne ne les a regardées — et jamais comme satisfaites. |
| CQ-26.4 | Les mesures où elle a tourné | La vérification tourne dans chacune des mesures d'écran que le projet a déclarées et dit combien elle en a parcourues à côté de combien elle s'attendait à en parcourir ; une mesure qu'on n'a pas pu dessiner est rouge et jamais verte. C'est CQ-19.1 appliquée à cette vérification, nommée ici parce que « je n'ai pas pu dessiner cet écran » se lit comme « cet écran va bien ». |

#### Les cinq facettes de CQ-27

| id | Facette | Énoncé |
|---|---|---|
| CQ-27.1 | L'inventaire entier | Chaque dépendance que le système traîne apparaît, y compris celles qu'une autre dépendance a amenées et que personne n'a choisies, avec son nom, sa version et sa licence. Une licence que l'on n'a pas pu déterminer est signalée comme indéterminée et jamais comme permissive : c'est CQ-19.1 appliquée ici, nommée parce que « le paquet ne déclare pas de licence » se lit comme « il n'y a rien à déclarer ». |
| CQ-27.2 | La conséquence, écrite | Chaque licence qui tombe hors de la liste est signalée avec ce qu'elle oblige le jour où le produit sera distribué —ce qu'il faudrait publier, ce qu'il faudrait attribuer, ce qu'on ne pourrait pas faire— et non seulement avec son nom. Un nom que le propriétaire ne peut pas lire est un avertissement qui n'avertit personne. |
| CQ-27.3 | L'acceptation appartient au propriétaire | La méthode inventorie et avertit, et ne bloque pas : la conséquence, c'est le propriétaire qui l'accepte ou la refuse, entrée par entrée, avec qui et quand. Ce qui ne ferme pas l'étape, c'est l'entrée que personne n'a résolue, et cela, CQ-22.4 l'exige déjà : ce que cette règle signale, c'est la licence, pas l'absence de décision. |
| CQ-27.4 | La liste, c'est le projet qui la déclare | Quelle licence est acceptable dépend de la façon dont le produit est distribué —un système qui tourne sur le serveur de son propriétaire et un autre livré pour que le client l'installe n'ont pas la même liste—, donc c'est le projet qui la déclare avec le nom que la donnée déclare et la méthode n'en déclare aucune. Sans déclaration, c'est signalé comme seuil non déclaré et jamais comme rempli. |
| CQ-27.5 | Le calendrier | Elle tourne avec le calendrier de l'étape et non une seule fois, parce que la licence d'une dépendance peut changer entre deux versions et une mise à jour amène la nouvelle sans que personne la regarde. La dernière exécution porte sa date, et une exécution absente ou vieille est rouge : c'est CQ-25.2 appliquée à cet inventaire. |

#### Les six facettes de CQ-28

| id | Facette | Énoncé |
|---|---|---|
| CQ-28.1 | La catégorie | Chaque ligne déclare si ce qu'elle affirme est fonctionnel ou non fonctionnel, avec les deux noms que la donnée déclare. La CLASSE d'une affirmation non fonctionnelle — volumétrie, temps de réponse, condition de conception, cas particulier, cas limite, pièce à construire — est écrite par le projet avec ses mots et cette liste **n'est pas fermée** : ce qui se vérifie, c'est que la catégorie soit là, pas que la classe sorte d'un catalogue. |
| CQ-28.2 | Le test qui la couvre | Chaque ligne nomme le test mécanique qui la vérifie, par son nom dans l'arbre et non par une description. Une ligne dont le test ne peut pas être trouvé oblige à devenir devin, et combien d'affirmations sont restées couvertes devient un compte de noms que personne n'a suivis. |
| CQ-28.3 | Comment on l'a vue échouer | Chaque ligne nomme aussi le rouge avec lequel ce test a été vu échouer et le mutant qu'il a attrapé. Un test vert que personne n'a vu en rouge n'est pas signalé comme couverture : c'est ce que l'étape 8 exige déjà du rouge et la 9 de la mutation, écrit ici comme cellule de la ligne pour que cela puisse se compter. |
| CQ-28.4 | Quelle étape remplit chaque cellule | La ligne déclare, cellule par cellule, l'étape qui la remplit, et ainsi le tableau est rempli par plusieurs étapes sans qu'aucune cellule reste orpheline. Une cellule vide **à** l'étape qui lui revient est une trouvaille ; vide **avant** cette étape, elle ne l'est pas, et confondre les deux est ce qui transforme un tableau honnête en un tableau que personne ne met à jour. |
| CQ-28.5 | Le document s'écrit à partir du tableau | Le document de la spécification s'écrit à partir du tableau et se met à jour dans le même élément en attente qui le déplace : le tableau produit et le document consomme, jamais l'inverse. Une affirmation qui est dans l'un et pas dans l'autre est une trouvaille, et un document qui prend de l'avance sur le tableau est une troisième copie de la même vérité. |
| CQ-28.6 | Le compte se dérive | Combien d'affirmations il y a, combien sont fonctionnelles et combien sont couvertes se dérive des lignes et ne s'écrit dans aucune prose. C'est la politique que la méthode applique déjà à tout chiffre collé au nom d'une collection, ici où le chiffre est justement celui que le propriétaire va vouloir lire. |

#### Les trois facettes de CQ-29

| id | Facette | Énoncé |
|---|---|---|
| CQ-29.1 | Le balayage, avant de fermer | Avant la fermeture du bloc, l'agent parcourt ce que le projet a déclaré — le dimensionnement, le temps de réponse visé, les conditions de conception, les cas particuliers, les cas limites et les pièces — et remet la liste de celles qui sont arrivées au tableau et de celles qui n'y sont pas. Le propriétaire juge sur cette liste et non sur sa mémoire. |
| CQ-29.2 | Celle qui est restée dans la prose est signalée | Une affirmation restée dans la prose d'un élément en attente, d'une décision ou d'un document est signalée comme affirmation sans ligne, et jamais comme affirmation qui n'existe pas : c'est CQ-19.1 appliquée ici, parce que je ne l'ai pas trouvée se lit comme il n'y en avait aucune. |
| CQ-29.3 | Le verdict appartient au propriétaire et reste écrit | Que l'énumération soit complète, c'est le propriétaire qui le dit, avec son nom et sa date, à la fermeture du bloc : aucune vérification ne peut regarder une liste d'affirmations et dire s'il manque celle qui compte — si elle pouvait la regarder, celle qui manque serait déjà écrite. C'est pourquoi cette règle avertit et reste hors du pourcentage du tableau de bord. |

#### Les cinq facettes de CQ-30

| id | Facette | Énoncé |
|---|---|---|
| CQ-30.1 | Le document qui a contracté la pièce | Chaque pièce que l'agent construit nomme le document qui l'a contractée et l'endroit de ce document qui la déclare. Une pièce sans document nommé ne peut être contrastée contre rien, et la correspondance devient une opinion sur la ressemblance. |
| CQ-30.2 | L'écart s'écrit là où vit le document | L'écart se note dans le document dont on s'est écarté, et pas seulement dans l'élément en attente, dans le commit ou dans la conversation : celui qui lit l'architecture six mois plus tard lit le document et non l'historique. Un écart noté ailleurs est un écart que l'échelon suivant ne va pas trouver. |
| CQ-30.3 | La raison et la classe | Chaque écart déclare pourquoi, et de quelle classe il est : amélioration trouvée en construisant, ou prérequis qui ne peut pas être rempli. Les deux se révisent différemment — l'une contre ce qu'elle améliore, l'autre contre ce qui s'est avéré impossible — et un écart sans classe oblige le propriétaire à reconstruire de quoi il s'agit avant de pouvoir décider. |
| CQ-30.4 | L'approbation vient avant de le construire | Le propriétaire approuve l'écart avant qu'il soit construit, avec son nom et sa date. Une approbation postérieure n'est pas une approbation mais un avis, et la décision qu'elle rapporte a été prise par l'agent à la place du propriétaire. Un écart déjà construit se rapporte comme construit sans approbation et jamais comme approuvé : c'est CQ-19.1 appliquée ici. |
| CQ-30.5 | Ne pas avoir contrasté n'est pas une correspondance | Qu'il n'y ait pas d'écarts écrits ne se rapporte pas comme correspondance vérifiée : le rapport dit quelles pièces ont été contrastées contre leur document et combien sont restées sans contraste. Zéro écart déclaré et zéro pièce contrastée se lisent pareil dans un rapport et sont des choses opposées : c'est CQ-19.1 et CQ-19.3 appliquées à cette vérification. |

**Sévérités initiales (D-048).** Des le premier jour bloquent les règles qui ont un vérificateur et qui ne dépendent pas d'un seuil discutable : CQ-01 à CQ-06, CQ-08, CQ-11 à CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25, CQ-26 et CQ-28. CQ-09 bloque là où il y a de vrais utilisateurs, c'est-à-dire là où elle se mesure. CQ-07 (types), CQ-10 (dépendances) et CQ-18 (accessibilité) avertissent, parce que ce sont celles qui ont besoin que le projet se calibre d'abord, et CQ-27 (licences) avertit pour une raison différente : l'inventaire et le contraste contre la liste sont mécaniques, et accepter ou non la conséquence d'une licence qui tombe hors de la liste appartient au propriétaire. Le formateur, le linter, la taille et la complexité **ne se relachent pas** : l'étape 9 les bloque déjà aujourd'hui, et cette extension l'étend, elle ne la remplace pas ; la dette héritée se résout par une exception déclarée ou par la ligne de base du cliquet, jamais en baissant la sévérité. Et CQ-12 et CQ-14 sont les deux seules règles de ce tableau qui bloquent avec un rouge humain et non machine : elles se vérifient à la fermeture de l'élément en attente et avec le cas manuel devant, comme UX-22 et UX-27, pas à chaque envoi. Si le projet ne peut pas tenir cette fermeture, la règle descend à AVERTIT par décision enregistrée, pas par négligence. Et CQ-29 (la couverture de la spécification) avertit pour une raison qui a déjà un précédent dans la partie B : la forme de la ligne est regardée par une machine — c'est CQ-28 qui la bloque — et que l'énumération des affirmations soit complète, c'est une personne qui en juge ; c'est la première règle de ce tableau qui reste hors du pourcentage du tableau de bord. Et CQ-30 (la correspondance avec le document qui a contracté la pièce) avertit pour la même raison et c'est la deuxième de ce tableau qui reste hors du pourcentage : que ce qui a été construit corresponde à ce qui a été déclaré, aucune vérification ne peut le regarder, alors ce que la machine regarde c'est l'écart écrit avec sa raison, sa classe et son approbation datée, et le verdict de la correspondance est au propriétaire.

**Adaptateur par famille de frontend.** Exemple de la façon dont la couche 2 s'instancie (les noms sont illustratifs ; le projet choisit et écrit les siens) :

| Concept | Application monopage (React, Vue, Angular) | Serveur avec gabarits | Mobile natif | Ligne de commande |
|---|---|---|---|---|
| CQ-12 domaine dans la vue | Règle de lint sur la taille et les dépendances du composant + révision | Révision du contrôleur | Révision du view-model | Révision de la couche de commandes |
| CQ-13 client unique | Génération à partir du contrat de l'API | Service unique du serveur | Client généré | Client unique du SDK |
| CQ-15 textes | Catalogue + règle qui interdit les littéraux visibles | Catalogue du moteur de gabarits | Catalogue de ressources | Catalogue |
| CQ-16 identifiants | Attributs déclaratifs par élément | Identifiants dans le balisage | Identifiants d'accessibilité | Sortie stable |
| CQ-17 tokens | Tokens dans la feuille de styles, sans valeurs en dur | Idem | Idem | Non applicable |
| CQ-18 accessibilité | Analyseur automatique dans la barrière | Analyseur sur le HTML généré | Analyseur d'accessibilité | Non applicable |

Ce qui change entre les colonnes, c'est l'outil et le seuil. Ce qui ne change pas, c'est l'énoncé. C'est cela qui rend l'heuristique agnostique sans la rendre décorative.

## 5. Partie B - Utilisabilité

Six familles. La première et la deuxième sont celles que le propriétaire a explicitement demandées ; les trois autres existent parce que sans elles le regroupement et les profils se degradent de la même façon, plus lentement. La sixième est née plus tard, le 2026-10-27 (D-070), et elle est d'une autre nature : les cinq premières portent sur l'écran que le système montre à une personne, et la sixième sur la conversation dans laquelle le système se construit.

### B1 - Regroupement par convergence fonctionnelle

La règle mère : **une fonctionnalité se regroupe par ce que la personne est venue faire, pas par le module dont elle est issue.** Le code s'organise par entités ("Facture", "Client", "Paiement") ; les personnes non. Personne n'entre dans le système pour "gérer des entités" : on entre pour encaisser, pour expédier, pour clôturer le mois. Si le menu montre les entités, la personne fait la traduction. Le menu *est* le travail.

| id | Énoncé | Vérifié | Sévérité |
|---|---|---|---|
| UX-01 | Chaque groupe du menu se nomme par un travail de l'utilisateur (dans son vocabulaire, avec le glossaire du projet), jamais par un module technique ni par une entité de données. | Cas manuel + révision de la matrice | AVERTIT |
| UX-02 | Chaque fonctionnalité a exactement une maison canonique. Si elle sert deux groupes, on choisit une maison et l'autre pointe vers elle ; l'entrée n'est pas dupliquée. | Requête à la matrice | BLOQUE |
| UX-03 | Il n'y a pas d'orphelines : chaque fonctionnalité déclarée est accessible depuis l'écran d'entrée en trois étapes au plus. | Parcours automatique des routes | BLOQUE |
| UX-04 | La taille d'un groupe est raisonnable : moins de trois fonctionnalités indique un groupe qui n'en était pas un ; plus de sept indique un tiroir. | Requête à la matrice | AVERTIT |
| UX-05 | Chaque groupe a un écran d'entrée qui dit ce qu'on y fait et quelle est l'action principale. Aucun groupe n'ouvre directement sur un tableau vide. | Cas manuel | AVERTIT |
| UX-06 | Les flux que la personne fait souvent vivent ensemble : si "enregistrer un paiement" et "voir le compte du client" s'utilisent dans la même session, ils partagent un groupe. | Cas manuel (test de tâche) | ENREGISTRE |
| UX-07 | Le test du premier clic : le propriétaire, devant une tâche concrète ("où encaisse-t-on un paiement ?"), nomme un endroit. S'il en nomme deux, il y a duplication ; s'il n'en nomme aucun, il y a orpheline. Il tourne à la fermeture de chaque bloc. | Cas manuel | AVERTIT |

### B2 - Profils et fonctionnalités activées par profil

Ici se trouve la pièce qui rapporte le plus, et la raison est d'ingénierie, pas de dessin : **l'activation se déclare une fois, dans une matrice, et tout le reste en dérive.** Aujourd'hui l'erreur classique est d'écrire la permission trois fois (dans le menu, dans le garde de route et dans le filtre de données) et de les avoir désynchronisées. Avec la matrice comme producteur unique, le menu, le routage, les permissions du serveur et les scripts de test sont des consommateurs, et la symétrie producteur/consommateur que la méthode exige déjà devient vérifiable toute seule.

La matrice a une ligne par fonctionnalité et ces colonnes : *fonctionnalité*, *maison* (le groupe de B1), *profils qui l'ont*, *route d'entrée* et *quel test la couvre*. Rien de plus. Celles qui décrivent la conception s'écrivent en concevant, à l'étape 5 ; la dernière non : c'est la note de ce qui a été construit et non une promesse de la conception, donc la ligne naît avec cette cellule vide et elle se remplit à l'étape 8, quand le test existe et qu'on l'a vu échouer. Une ligne avec la cellule vide est une matrice qui ne s'est pas mise à jour avec sa fonctionnalité, donc l'élément en attente ne se ferme pas : c'est UX-16 lue, et non une règle nouvelle. Et avec cette colonne le compte des fonctionnalités couvertes **se dérive des lignes** au lieu de se compter à la main, ce que D-077 et D-090 ont décidé deux fois qu'on ne fait pas.

| id | Énoncé | Vérifié | Sévérité |
|---|---|---|---|
| UX-08 | Chaque fonctionnalité déclare dans la matrice quels profils l'ont. Une fonctionnalité sans profil n'existe pas : ou on lui donne un profil, ou on la supprime. | Requête à la matrice | BLOQUE |
| UX-09 | Chaque profil déclare a au moins une fonctionnalité et son propre point d'entrée. Un profil vide est un profil que personne n'a utilisé en concevant. | Requête à la matrice | BLOQUE |
| UX-10 | La navigation est générée à partir de la matrice. Un menu écrit à la main est un échec, pas un raccourci. | Barrière (recherche) | BLOQUE |
| UX-11 | Cacher n'est pas protéger : chaque route vérifie la permission côté serveur en plus de cacher l'entrée. Taper l'adresse à la main ne suffit pas pour entrer. | Test de bout en bout | BLOQUE |
| UX-12 | Ni moins ni plus : pour chaque profil, l'ensemble des fonctionnalités accessibles est exactement celui de sa ligne de la matrice. | Test de bout en bout par profil | BLOQUE |
| UX-13 | Le refus s'explique : si une personne entre dans une fonctionnalité qui n'est pas la sienne, elle voit un message qui dit pourquoi et à qui demander l'accès. Jamais un écran vide, jamais un bouton gris sans motif. | Cas manuel | AVERTIT |
| UX-14 | Le même bouton veut dire la même chose pour tous : si deux profils partagent un libellé, ils partagent l'effet. Si l'effet change par profil, le libellé change ou la fonctionnalité se coupe en deux. | Cas manuel | AVERTIT |
| UX-15 | Les données se filtrent aussi par profil : qui voit la liste voit les lignes qui lui correspondent, pas la liste entière avec les lignes cachées dans le navigateur. | Test de bout en bout + révision du serveur | BLOQUE |
| UX-16 | La matrice et le manuel utilisateur se mettent à jour dans le même élément en attente que la fonctionnalité. Une fonctionnalité nouvelle sans ligne dans la matrice ne ferme pas. | Fermeture de l'élément | BLOQUE |

### B3 - États, et ce que la personne voit quand quelque chose n'est pas là

La majorité des plaintes "ça ne marche pas" sont des écrans qui n'ont pas su dire "il n'y a rien", "ça charge" ou "ça a échoué". Quatre états, toujours, dans chaque liste et chaque écran de détail.

| id | Énoncé | Vérifié | Sévérité |
|---|---|---|---|
| UX-17 | Chaque liste a les quatre états résolus : avec données, vide, en chargement et en erreur. La vide distingue "il n'y a encore rien" de "votre recherche n'a rien trouve". | Cas manuel + révision | AVERTIT |
| UX-18 | Pendant qu'une chose prend du temps, on voit qu'elle travaille et on peut annuler si c'est long. Un bouton qui ne repond rien est la plainte numéro un. | Cas manuel | AVERTIT |
| UX-19 | L'erreur dit ce qui s'est passé, ce qu'on peut faire et n'efface pas ce qui a été saisi. Ni un code technique seul, ni un "une erreur est survenue". | Cas manuel | AVERTIT |

### B4 - Actions et erreurs

| id | Énoncé | Vérifié | Sévérité |
|---|---|---|---|
| UX-20 | Un écran a une action principale évidente ; le reste est secondaire et y ressemble. | Cas manuel | AVERTIT |
| UX-21 | Chaque action destructive demande confirmation en nommant l'objet concerne, et quand c'est possible on défait au lieu de confirmer. | Cas manuel | AVERTIT |
| UX-22 | Un formulaire qui échoue conserve ce qui a été saisi et marque le champ avec le problème, à l'endroit du champ. | Cas manuel | BLOQUE |
| UX-23 | Aucune action ne laisse l'écran sans sortie : après avoir enregistré, supprime ou annule, la personne sait où elle est et comment continuer. | Cas manuel | AVERTIT |

### B5 - Langue et accessibilité

| id | Énoncé | Vérifié | Sévérité |
|---|---|---|---|
| UX-24 | L'interface parle la langue du glossaire du projet : le même objet s'appelle pareil à l'écran, dans le manuel et dans l'e-mail. Un synonyme est un défaut. | Cas manuel + révision | AVERTIT |
| UX-25 | Tout se fait sans souris et avec un lecteur d'écran dans les flux principaux ; le focus est toujours visible et ne se coince pas. | Barrière (CQ-18) + cas manuel | AVERTIT |
| UX-26 | Les états ne se communiquent pas seulement par la couleur ; chaque image informative a un texte alternatif ; les textes se lisent en taille normale sans zoom. | Barrière (CQ-18) | AVERTIT |
| UX-27 | Chaque élément en attente qui touche un écran livre la capture réelle de l'environnement de test, et le propriétaire la regarde avant de fermer. La capture n'est pas optionnelle et ce n'est pas une maquette. | Fermeture de l'élément | BLOQUE |
| UX-30 | De la capture qu'UX-27 exige il reste une **trace écrite** : qui a regardé, dans quelles mesures d'écran, à quelle date et ce qu'il a dit — et ce qu'il a dit est un verdict qui nomme ce qui n'accompagne pas, pas un paragraphe d'éloge. Le critère que la méthode **suggère** pour regarder la distribution est la proportion dorée, et que la magnitude de chaque élément accompagne son importance visuelle ; c'est une suggestion et non une exigence, donc s'en écarter n'est pas une trouvaille. Personne ne peut vérifier qu'un jugement soit juste : ce qu'on vérifie, c'est que le jugement **existe**, avec son auteur et sa date, parce qu'un regard qui n'est pas resté écrit ne se distingue pas d'un qui n'a pas eu lieu. | Revue du propriétaire à la clôture de l'élément | AVERTIT |

**Le regard sur l'écran, déclaré et non simulé (D-097).** UX-30 est entrée le 2026-11-28, le même jour et du même contraste que CQ-26, et elle est sa moitié non mécanique. L'exigence de l'extérieur demandait d'évaluer si la distribution et l'accessibilité pour une personne « sont bonnes ». La partie mesurable, c'est `CQ-26` ; celle-ci — si la distribution accompagne, si la hiérarchie visuelle laisse voir ce qui est important, si l'ensemble peut s'utiliser — **n'est pas mécanique et aucun test ne peut la vérifier**. Jusqu'à ce jour l'annexe déclarait, dans sa section 9, que le regard sur la capture est humain, et ça s'arrêtait là : on ne demandait pas que ce regard reste écrit, ni qui a regardé, ni avec quelles mesures d'écran, ni ce qu'il a dit. Le précédent de la forme est propre à la méthode et vit dans ce dépôt : `docs/REVISION_SEMANTICA_INTERFAZ.md` commence en disant que la revue a été faite par un modèle, **et il le dit en haut parce que ça change comment ça se lit**. La règle n'exige pas que quiconque juge bien ; elle exige qu'il reste écrit **qui a regardé, avec quelles mesures, à quelle date et ce qu'il a dit**. Ce qu'une machine regarde, c'est la déclaration, et la vérité de la déclaration est décidée par une personne qui lit : la même frontière que D-078, D-087, D-089 et D-095.

**Le critère est du propriétaire, et il est entré suggéré et non obligatoire.** Les mots sont les siens, du 2026-11-28 : *proportion dorée dans la distribution des éléments*, et *magnitude selon son importance visuelle*. Et la phrase qui définit la règle est la troisième qu'il a envoyée : *suggérée, pas obligatoire*. C'est pourquoi le critère vit dans le niveau de données comme une valeur que l'annexe **propose** — `layout_proportion`, avec la même forme que la limite de lignes par fichier de `CQ-03`, qui démarre à trois cents et que le projet peut changer — et non comme un seuil auquel le propriétaire doit répondre. S'écarter de la proportion dorée **n'est pas une trouvaille** : ce que la règle demande, c'est que le regard reste écrit, et le critère suggéré est ce qui donne à ce regard quelque chose contre quoi regarder, au lieu de le laisser à « j'aime » et « je n'aime pas ».

**Elle avertit, et elle reste hors du pourcentage du tableau.** Pour la même raison qu'UX-28 et UX-29 : aucune vérification ne peut vérifier qu'un jugement est correct, et compter dans le score une règle qu'on satisfait en écrivant un paragraphe produit un nombre qui est moitié mesure et moitié opinion, ce qui est justement ce que D-047 a décidé de ne pas faire. Et c'est déclaré dans la donnée, pas seulement dans cette prose.

#### Les quatre facettes de UX-30

| id | Facette | Énoncé |
|---|---|---|
| UX-30.1 | Le regard reste écrit | Des écrans qu'un bloc touche il reste une trace écrite de qui a regardé, dans quelles mesures d'écran, à quelle date et ce qu'il a dit. Un regard qui n'est pas resté écrit ne se distingue pas d'un qui n'a pas eu lieu, et le bloc suivant n'a aucun moyen de savoir si quelqu'un l'a fait. |
| UX-30.2 | Qui a regardé se dit en haut | Si celui qui a regardé était un modèle et non une personne, la trace le dit au début et non à la fin, parce que ça change comment se lit tout ce qui suit. Une revue qui ne déclare pas qui l'a faite se lit comme si une personne l'avait faite. |
| UX-30.3 | Le verdict nomme ce qui n'accompagne pas | Ce que le regard laisse écrit est un verdict — ça accompagne ou ça n'accompagne pas — et il nomme l'écran et la partie qui n'accompagne pas. Un paragraphe qui dit que tout a l'air bien satisfait la forme et ne rapporte rien, ce qui est le même piège que CQ-22.4 décrit pour les inventaires. |
| UX-30.4 | Le critère est suggéré, et on dit qu'il l'est | Le critère que la méthode suggère est la proportion dorée dans la distribution des éléments et la magnitude de chaque élément selon son importance visuelle, et il est publié EN TANT QUE suggestion : le projet peut déclarer un autre critère ou aucun, et s'écarter du suggéré n'est pas une trouvaille. Une suggestion rapportée comme une exigence transforme un critère de dessin en une barrière que personne ne peut défendre. |

### B6 - La question au propriétaire

La méthode ordonne au modèle de **demander** dans plus de la moitié de ses prompts : vingt-deux fois, dans quinze des vingt-sept fichiers du corpus publié. Et jusqu'au 2026-10-27 elle ne disait nulle part **comment on demande**, donc la forme restait à l'improvisation et le propriétaire recevait la question en vrac : sans les données qui la justifient, sans options et sans recommandation. C'est la même asymétrie que poursuit l'échelon 11 -- quelque chose d'exigé d'un côté et non défini de l'autre -- dans la direction la plus coûteuse : vers la personne qui décide. La méthode l'a déjà fait deux fois : la marche 8 ne s'est pas contentée de « montre-moi le rouge » et a défini ce qu'est un reçu ; la marche 12 ne s'est pas contentée de « rapporte » et a séparé le vérifié du cru.

| id | Énoncé | Vérifie | Sévérité |
|---|---|---|---|
| UX-28 | Quand l'agent a besoin d'une décision du propriétaire, la question arrive avec ses quatre parties et dans cet ordre : les données qui la rendent nécessaire, énumérées ; un paragraphe de cinq lignes au plus qui les relie et laisse voir la question ; la question avec ses réponses possibles numérotées ; et la recommandation de l'agent. Et à la profondeur technique que le projet a déclarée. Une question en vrac laisse au propriétaire le travail de reconstruire pourquoi on la lui pose. | Révision du propriétaire à la fermeture de l'élément | AVERTIT |
| UX-29 | Quand ce dont l'agent a besoin n'est pas de choisir entre des chemins qui existent déjà mais de **découvrir** — ce qui sert à l'utilisateur, ou quelle forme la conception doit prendre —, la question arrive ouverte : sans liste fermée de réponses, en nommant ce qu'on ne sait pas encore et en invitant à parler de ce qui est le mieux pour les utilisateurs de l'application. La liste serait écrite par celui qui ne sait pas encore, et la réponse que personne n'a nommée n'arrive jamais. UX-28 régit la question qui décide ; celle-ci régit celle qui découvre, et dans le doute entre les deux la question est de celles qui découvrent. | Révision du propriétaire à la fermeture de l'élément | AVERTIT |
| UX-31 | Avant de proposer comment quelque chose va être traité, l'agent demande jusqu'où la couverture doit aller —une démonstration, un système de production ou un système d'entreprise— et dit franchement que la différence entre une démonstration et un produit professionnel, ce sont justement les cas qu'on laisse de côté. Ensuite il étudie la question en profondeur et met sur la table le cas général, le cas le plus complexe, les casuistiques mineures qui enrichissent la solution et les cas limites qui sortent de l'usage le plus complexe que le cadre fonctionnel rend prévisible, énumérés dans toutes leurs variantes, avec un cadre qui les résout tous et non une rustine par cas, et chacun avec sa source de recherche, ses alternatives et son coût. L'effort, c'est l'agent qui le qualifie ; ce qui reste dedans et ce qui reste dehors, c'est le propriétaire qui le choisit, et ce qui reste dehors est écrit comme laissé de côté. UX-29 régit la forme de la question ; celle-ci régit la couverture de ce qui est proposé. | Revue du propriétaire à la clôture de l'élément | AVERTIT |

**Les trois niveaux de profondeur, et d'où ils viennent.** Le projet en déclare un et l'agent parle à ce niveau : `beginner` (langage de tous les jours, orienté résultat, sans noms de fichier ni jargon), `decision_maker` (chiffres mesurés et conséquences, sans chemins de fichier : celui que la méthode utilise par défaut) et `technical` (fichier, ligne et commande). Ils n'ont pas été inventés pour cette règle : le niveau débutant est déjà la forme de toute la méthode (D-025). Le nom du paramètre et les trois valeurs vivent au niveau des données, dans `project_config.communication_depth`, parce que c'est ce qu'un outil consommateur doit lire sans deviner.

**Ce que cette règle ne promet pas.** Une porte peut vérifier que la clause est dans les soixante-douze prompts et dans les huit langues -- et elle le fait ; aucun test ne peut vérifier qu'une question concrète écrite par un modèle un mardi a ses quatre parties. Cela, c'est le propriétaire qui en juge, et c'est pourquoi la règle avertit et ne bloque pas. Une règle qui bloque et que personne ne peut vérifier est pire qu'une règle qui avertit : c'est la même limitation déclarée que CQ-12 et CQ-14 ont déjà.


**La question qui décide et la question qui découvre (D-096).** UX-29 est entrée le 2026-11-28 et c'est le propriétaire qui l'a demandée, et il vaut la peine de dire d'où elle vient, parce qu'elle ne vient pas d'un système qui a cassé : elle vient du contraste de la méthode contre un ensemble de règles de l'extérieur que le propriétaire a apporté, dont l'une exige le contraire de ce qu'exige UX-28 — qu'aucune réponse ne soit un choix entre a, b et c, et que la conversation invite à parler de ce qui est le mieux pour les utilisateurs de l'application. Le choc est réel et il est mesuré dans `PND-130`. La sortie n'a pas été de choisir l'une des deux : elle a été de voir que ce sont **deux questions différentes** et que la méthode n'en avait écrit qu'une. Quand il faut choisir entre des chemins qui existent déjà, énumérer fait gagner du temps au propriétaire, et c'est pour cela qu'UX-28 existe et c'est pour cela qu'elle marche. Quand il faut découvrir ce qui sert à l'utilisateur, énumérer est l'erreur, et le dommage est silencieux, ce qui est le pire qu'il puisse être : l'agent fabrique trois options plausibles, la conversation paraît efficace et ordonnée, et la quatrième réponse — celle que le propriétaire avait en tête et que personne n'a nommée — n'arrive jamais, parce que la liste a été écrite par celui qui ne sait pas encore.

**Et le texte d'UX-28 n'a pas été touché.** C'est délibéré et c'est D-061 : une décision porte les mots de son jour. UX-28 reste **bornée** à la question qui décide, et ce qui la borne c'est UX-29, qui le dit dans son propre énoncé ; réécrire UX-28 pour y ajouter le mot « décision » aurait été éditer une décision pour qu'elle ait l'air d'avoir toujours dit ce que nous savons aujourd'hui. Ce qui change avec une règle nouvelle, c'est le catalogue, pas l'histoire du catalogue.

**Les trois facettes que le propriétaire a ajoutées pendant que ceci s'écrivait, avec sa raison.** `UX-29.3` est la sienne et elle porte sur la conception : la conception doit avoir **son espace de parole non énumérée** avant toute option, parce que la forme de ce qui va être construit se discute et ne se choisit pas dans une liste. Et `UX-29.4` et `UX-29.5` viennent de quelque chose que le propriétaire a mesuré dans sa propre pratique : dans des conceptions spécifiques, l'agent **ne peut pas détecter seul** les règles de conception de bas niveau — celles que la conception ne dit pas et que l'agent complète avec son propre jugement —, donc le relevé doit être intense et doit demander franchement si celui qui demande est un spécialiste capable de modéliser des règles que l'agent ne connaît pas. Les deux facettes sont les deux côtés de cela : déclarer ce qui va être inféré et d'où cela sort (`UX-29.4`), et écrire comme donnée la règle que le spécialiste dicte (`UX-29.5`), parce que l'agent ne peut pas savoir ce qu'il ne sait pas, et qu'une inférence que personne n'a vue ne se distingue pas d'une exigence que quelqu'un a donnée.

**Ce que cette règle ne promet pas, dit ici et non quand elle échouera.** La même chose qu'UX-28, et pour la même raison : une barrière peut exiger que la clause soit dans les prompts des huit langues, et aucun test ne peut regarder une question concrète et dire si elle découvrait ou si elle décidait. Cela, c'est le propriétaire qui le juge à la fermeture de l'élément, et c'est pour cela qu'elle avertit et ne bloque pas, et qu'elle reste hors du pourcentage du tableau avec tout le reste de ce que seule une personne peut juger.

#### Les cinq facettes de UX-29

| id | Facette | Énoncé |
|---|---|---|
| UX-29.1 | La liste fermée | Une question qui découvre n'arrive pas avec ses réponses possibles numérotées, parce que la liste est écrite par celui qui ne sait pas encore et que la réponse que personne n'a nommée n'arrive jamais. |
| UX-29.2 | La question ouverte | Elle arrive en nommant ce qu'on ne sait pas et pourquoi il faut le savoir, une chose à la fois, et elle invite à parler de ce qui est le mieux pour les utilisateurs de l'application. |
| UX-29.3 | La conception se discute aussi | La conception a son espace de parole non énumérée avant toute option : la forme de ce qui va être construit se discute et ne se choisit pas dans une liste. |
| UX-29.4 | L'inférence déclarée | Avant de compléter avec son propre jugement une règle de conception que la conception ne dit pas, l'agent déclare ce qu'il va inférer et d'où il le tire, pour que celui qui demande puisse le corriger avant qu'on construise avec cela. |
| UX-29.5 | Celui qui demande peut en savoir plus que l'agent | Le relevé de la conception est intense et demande franchement si celui qui demande a ses propres règles de conception de bas niveau ; s'il en a, elles s'écrivent comme données et ne se discutent pas contre le jugement de l'agent, parce que l'agent ne peut pas savoir ce qu'il ne sait pas. |

**La couverture de ce que l'agent met sur la table (D-099).** UX-31 est entrée le 2026-11-29, le propriétaire l'a demandée comme prémisse, et c'est la moitié qui manquait à UX-29. UX-29 régit **la forme** de la question quand l'agent a besoin d'apprendre : sans liste fermée, ouverte, avec son espace dans la conception et avec l'inférence déclarée. Ce qu'elle ne régit pas, c'est **la couverture de ce qui est proposé**, et c'est pourquoi un agent pouvait la respecter à la lettre —en demandant ouvertement sur le cas général— et n'avoir jamais regardé la limite. Les mots du propriétaire restent cités parce que ce sont eux qui fixent l'obligation : « le modèle NE sait pas tout, et ce qu'il ne sait pas, il doit l'étudier en profondeur » ; « il doit proposer un traitement pour le cas général, le cas le plus complexe, les casuistiques mineures particulières qui enrichissent la solution et les cas limites qui surgissent du mode d'utilisation le plus complexe que le cadre fonctionnel rend prévisible, en les listant tous dans toutes leurs variantes et en proposant un cadre résolutoire pour tous » ; et « la qualification de l'effort est du modèle, le choix est de l'utilisateur ». Mesuré le même jour sur le corpus castillan : le mot « casuistique », **zéro occurrence** ; « cas limite » apparaît dans la spécification de l'élément en attente, dans le chemin évolutif-correctif et dans les deux manuels, toujours comme un champ que le lecteur remplit —« cas limites et exceptions »— et jamais comme l'exigence de les énumérer tous ni d'apporter le cadre qui les résout ; et des règles de cette annexe, aucune n'exigeait d'étudier en profondeur avant de proposer : la plus proche était `UX-29.4`, qui oblige à dire ce qu'on infère, non à le découvrir.

**L'exemple qui a fixé la barre, et pourquoi il n'est pas d'aérodynamique.** C'est le propriétaire qui l'a apporté : un simulateur de tunnel aérodynamique sur les équations de Navier-Stokes. Le cas général est la maquette d'une automobile de Formule 1, et là un nombre de Reynolds proportionnel à la longueur de la maquette suffit. Le cas le plus complexe, pour tirer le maximum d'efficacité de la métrique, demande le Reynolds **de chaque pièce**, avec sa longueur caractéristique. Et les cas limites —que Reynolds et Mach ne peuvent pas être égalés en même temps à l'échelle, la bulle laminaire qui apparaît sur une corde petite et n'existe pas sur la voiture réelle, l'empreinte de la roue qui tourne sur un sol mobile, l'aile qui se déforme et change la hauteur de caisse, le diffuseur bi-stable où le balayage qui monte et celui qui descend donnent deux vérités— sont ceux qui séparent un jouet d'un instrument professionnel. Aucun n'apparaît si personne ne les exige. Et rien de tout cela n'est d'aérodynamique : la forme générale, c'est qu'un cas général bien choisi **recouvre** la casuistique que la limite révèle, et que l'artefact se sent terminé juste avant de cesser de l'être.

**Le niveau de couverture, qui est la question que le propriétaire a ajoutée pendant que ceci s'écrivait.** La limite manquait : une énumération de variantes peut croître pour toujours et la méthode doit distinguer la casuistique qui enrichit de celle qui ne fait que gonfler. La sortie n'est pas un critère de l'agent, c'est une **question au propriétaire**, et c'est lui qui l'a apportée : jusqu'où la couverture doit aller —une démonstration, un système de production ou un système d'entreprise—. C'est la première question et non la dernière, parce qu'elle ordonne toutes les autres ; ce que le niveau change, c'est combien de casuistique entre, jamais si les cas sont énumérés. Il vit dans le niveau de données comme `coverage_depth`, avec ses trois valeurs, pour la raison de toujours : c'est ce qu'un outil doit pouvoir lire sans devoir deviner. Et il **n'a pas de valeur par défaut**, contrairement à `communication_depth` : ici la méthode ne choisit pas pour le propriétaire, parce que le niveau de couverture n'est pas une préférence de style mais la portée de ce qui va être construit, et non déclaré se rapporte comme non déclaré —ce qui n'est pas la même chose que couvert—.

**Les huit facettes, et d'où vient chacune.** Ce sont les plus nombreuses de toutes les règles de cette annexe, et ce n'est pas un excès de rédaction : le propriétaire a dicté huit obligations distinctes et chacune doit pouvoir s'éteindre seule, et c'est pour cela que les facettes existent. Sept sortent de ses deux messages de ce jour-là, une par obligation. La huitième —`UX-31.8`— est la phrase qu'il a demandé que le propriétaire ait devant lui **avant** de choisir : que ce qui se construit demande certaines connaissances professionnelles et qu'un produit professionnel est très différent d'une démonstration. Elle est une facette et non un ornement de la prose parce que c'est ce qui rend éclairé le choix d'`UX-31.7` : choisir la portée sans cette phrase devant soi, c'est choisir sans savoir ce qu'on laisse de côté.

**Ce que cette règle ne promet pas, dit ici et non quand elle échouera.** Que l'énumération soit complète. Aucune épreuve ne peut regarder une liste de cas et dire s'il manque celui qui importe —si elle pouvait le regarder, le cas manquant serait déjà sur la liste—, et c'est pourquoi la règle avertit, le propriétaire la juge à la clôture de l'élément et elle reste hors du pourcentage du tableau avec tout le reste que seule une personne peut juger. Ce qu'une machine peut exiger, c'est la déclaration : que la clause soit dans les prompts des huit langues, que les trois niveaux qu'elle nomme soient exactement ceux que la donnée déclare, et que le niveau de couverture soit déclaré ou rapporté comme non déclaré. La vérité de ce que dit la déclaration, c'est une personne qui la décide en lisant, et c'est la même frontière que D-078, D-087, D-089, D-095 et D-097.

#### Les huit facettes d'UX-31

| id | Facette | Énoncé |
|---|---|---|
| UX-31.1 | Le niveau de couverture se demande d'abord | Jusqu'où va la couverture, c'est le projet qui le déclare —une démonstration, un système de production ou un système d'entreprise, avec le nom que la donnée déclare— et la méthode ne l'invente pas : l'agent le demande avant d'énumérer, et non déclaré se rapporte comme non déclaré et jamais comme couvert. Ce que le niveau change, c'est combien de casuistique entre, jamais si les cas sont énumérés. |
| UX-31.2 | La recherche, avec sa source | Chaque cas que l'agent met sur la table dit d'où il vient : ce qu'il a cherché et où il l'a lu. Un cas sans source ne se distingue pas d'un cas inventé, et le propriétaire n'a rien avec quoi juger si l'agent savait ou s'il complétait avec son propre critère. |
| UX-31.3 | Les quatre classes de cas | Ce qui est proposé couvre le cas général, le cas le plus complexe, les casuistiques mineures qui enrichissent la solution et les cas limites qui sortent de l'usage le plus complexe que le cadre fonctionnel rend prévisible, énumérés dans toutes leurs variantes. Une proposition qui couvre le cas général et se taît sur la limite se lit comme une proposition complète. |
| UX-31.4 | Le cadre résolutoire, et non la rustine par cas | Les cas arrivent avec un cadre qui les résout tous, et non avec une exception isolée par cas. Une liste de rustines croît sans converger et personne ne peut dire quand elle est couverte ; un cadre peut se discuter, et ce qui n'entre pas dedans se voit. |
| UX-31.5 | La qualification est de l'agent | Chaque cas arrive qualifié par l'agent : ses alternatives, son effort et son coût. Le propriétaire n'a pas à estimer ce que l'agent peut estimer, et une liste sans coût à côté oblige à choisir à l'aveugle. |
| UX-31.6 | Le cas que l'agent n'a pas vu | La proposition demande franchement s'il y a un cas que le propriétaire ajouterait et que l'agent n'a pas vu. La liste a été écrite par celui qui ne sait pas encore, et c'est la raison d'`UX-29.1` appliquée ici : à la couverture, et non à la forme de la question. |
| UX-31.7 | Le choix de la portée est du propriétaire, et il reste écrit | Quel cas reste dedans et quel cas reste dehors, c'est le propriétaire qui le choisit, cas par cas, et ce qui reste dehors est écrit **comme laissé de côté** et ne disparaît pas. Un cas écarté sans trace revient comme une surprise, et personne ne peut dire si quelqu'un y a pensé. |
| UX-31.8 | Une démonstration n'est pas un produit professionnel | Avant de choisir, le propriétaire a par écrit que ce qui se construit demande certaines connaissances professionnelles et que la différence entre une démonstration et un produit professionnel, ce sont les cas qu'on laisse de côté. Choisir la portée sans cette phrase devant soi, c'est choisir sans savoir ce qu'on laisse. |

## 6. Ou cela s'accroche, et quels artefacts cela produit

L'annexe n'invente pas d'étapes nouvelles : elle s'accroche à celles qui existent. Cela évite de dupliquer les barrières et évite le destin habituel des listes d'utilisabilité, qui est d'être lues une fois.

**Ou elle va (D-043).** Elle est transversale aux quatre troncons, avec le poids principal sur la Boucle de Construction (étapes 5 à 12), qui est là où l'on décide et l'on construit. Ce n'est pas une étape propre : une étape numérotée obligerait à renuméroter l'échelle, altérerait le compte des étapes et soumettrait l'annexe à la traduction obligatoire des contrats dans les huit langues avant que la construction puisse passer au vert, sans ajouter aucune barrière que la boucle n'ait déjà.

**Comment elle s'accroche (D-044).** Une source canonique, cinq ancres et deux entrées préalables. Le texte des règles vit seulement ici et les prompts le citent ; ils ne le copient jamais. Répéter les règles dans les huit prompts de la boucle les dilue (elles rivalisent avec le travail de chaque étape et l'agent les obéit différemment chaque fois), les désaligne (deux copies du même texte se désynchronisent toutes seules, ce qui est l'antipattern que l'étape 11 poursuit) et ne les rend pas plus transversales : ce qui rend une règle transversale, c'est que chaque bloc passe par la même barrière, pas que la règle soit écrite partout.

**La seule règle qui entre dans le prompt, et pourquoi (D-070).** UX-28 est l'exception écrite à ce qui précède, et il vaut la peine de dire en quoi elle diffère des autres : celles-là sont des exigences sur **le système qu'on construit**, et la porte les mesure sur des artefacts que le projet laisse écrits ; UX-28 est une exigence sur **la conversation dans laquelle on construit**, et la seule manière pour que le modèle l'obéisse est qu'elle soit dans ce que le modèle lit. Elle entre de façon étroite -- elle nomme les quatre parties et le paramètre, et rien d'autre -- en une seule rédaction anglaise identique dans les huit langues. Ce que cette exception **n'autorise pas**, c'est de copier aucune des autres : l'argument de D-044 tient entier pour tout ce qu'une porte peut regarder.

**Et depuis le 2026-11-28 elles sont deux, et l'exception est d'une classe et non d'une règle (D-096).** UX-29 entre dans le prompt par le même argument qui y a fait entrer UX-28, et il vaut mieux le dire ainsi que d'ajouter une exception à chaque fois : ce que l'exception couvre n'est pas « UX-28 » mais **les règles sur la conversation**, qui sont celles qu'aucune barrière ne peut mesurer sur un artefact, parce que leur seul lieu d'obéissance est ce que le modèle lit. Les autres restent dehors, entières : l'argument de D-044 tient tout entier pour tout ce qu'une barrière peut regarder, et cette note n'autorise à copier dans le prompt aucune règle sur le système. Les deux clauses entrent bornées — chacune nomme sa règle et ce que sa règle exige de la forme de la question, et rien d'autre — et l'énoncé complet des deux continue de vivre une seule fois, ici.

**Et depuis le 2026-11-29 elles sont trois (D-099).** UX-31 entre dans le prompt par l'argument de la classe, comme les deux ci-dessus : ce qu'elle exige —demander le niveau de couverture, étudier avant de proposer, apporter les quatre classes de cas avec le cadre qui les résout, qualifier l'effort et laisser le choix au propriétaire— se produit dans la conversation où la portée est décidée, avant que n'existe l'artefact qu'une porte pourrait mesurer. La clause entre bornée comme les deux autres —elle nomme sa règle et ce que sa règle exige, et rien de plus— et l'énoncé complet continue de vivre une seule fois, ici.

| Moment | Ce qui s'ajoute | Pourquoi la |
|---|---|---|
| **Entrée préalable 1** - définition du périmètre | Le glossaire de l'utilisateur, dans `docs/GLOSSARY.md` | Sans glossaire, UX-01 et UX-24 n'ont rien à quoi se comparer. |
| **Entrée préalable 2** - définition du périmètre | La liste des profils, dans `docs/PROFILES.md` | Sans la liste, la matrice de B2 s'invente à l'étape 5 et tout ce qui en dérive naît sans base. |
| **Ancre 1** - étape 5 (le plan) | Chaque élément en attente qui touche un écran déclare trois choses : à quel groupe de convergence il appartient (B1), quels profils l'ont et quels critères d'acceptation sont par profil ("étant donne le profil X, la personne peut faire Y et ne peut pas faire Z"). Sans cette déclaration l'élément ne passe pas l'étape. | Ici *naissent* le regroupement et les profils : ce sont des décisions de planification, pas de code. C'est l'ancre au meilleur rendement et celle qui n'existe pas aujourd'hui. |
| **Ancre 2** - étape 8 (tests au rouge) | La matrice devient un test que l'on voit d'abord échouer : pour chaque profil, l'accessible contre sa ligne (UX-11, UX-12, UX-15). | Sans cela la matrice est un document que personne ne regarde. |
| **Ancre 3** - étape 9 (qualité) | Le catalogue CQ complet avec son adaptateur et ses seuils déclarés ; `docs/CODE_QUALITY.md` rend compte par règle, pas par un chiffre unique. Et la matrice comme barrière (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | C'est le seul endroit où le texte entre littéralement comme directive, et c'est la barrière qui tourne à chaque bloc avec cliquet. |
| **Ancre 4** - étape 10 (cas manuels) | Chaque cas s'exécute **une fois par profil concerne**, dérivé de la matrice et non écrit à la main. Un cas déroule avec un seul profil ne compte pas comme exécuté. | Les cas manuels sont la seule vérification humaine de la méthode ; s'ils ne s'ouvrent pas par profil, la moitié de B2 n'est jamais regardée. |
| **Ancre 5** - étape 12 (vérification et rapport honnête) | Le rapport dit ce qui a été mesuré, ce qui est resté en avertissement et quelle règle est éteinte, avec son motif, son auteur et sa date de révision. | Zéro dommage silencieux : un groupe éteint ne peut pas être lu comme accompli. |
| Manuel utilisateur | Il s'organise par les groupes de B1 et déclare, par groupe, quels profils entrent. | Le manuel et le menu se nomment avec les mêmes mots ou le glossaire se casse. |
| Fermeture de chaque bloc | Test du premier clic (UX-07), capture de l'environnement réel (UX-27), la trace écrite du regard (UX-30) et les deux tests de bout en bout de la matrice. | Ce sont les vérifications qui ne peuvent pas être automatisées. |

**État (D-049).** Les cinq ancrages sont en place : le prompt initial des peldans 5, 8, 9, 10 et 12 cite cette annexe dans les huit langues, avec une seule rédaction anglaise identique dans toutes et sa traduction locale à côté. Le document est publié sur le site avec le reste de la méthode dans les huit langues, et ses deux prompts sont entrés dans `docs/html/api/prompts.json` comme contrat `anexo-h` : à partir de la `build/prompts.mjs` les compare octet par octet dans les huit, sinon la construction échoue.

Les étapes 6, 7 et 11 reçoivent au plus une ligne : la 6 enregistre déjà les seuils et les exceptions comme décisions (c'est l'endroit naturel de l'exception déclarée), et la 11 est là où entre à coups le cas de la matrice écrite à quatre endroits. On ne leur ajoute pas de texte propre pour ne pas les diluer.

Les artefacts, tous dans `docs/` : `CODE_QUALITY.md` (étendu), `USABILITY.md` (nouveau, avec le résultat par règle et les exceptions déclarées), `PROFILE_MATRIX.md` (le tableau de la spécification, qui est à la fois un document et la source du menu) et `SPEC.md` (nouveau, le document de la spécification, écrit à partir de ce tableau et mis à jour dans le même élément en attente qui le déplace).

## 7. Configuration

Un seul fichier par projet déclare la couche 2 et la couche 3. Exemple avec la forme proposée, pas avec des valeurs definitives :

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "coverage_depth": "production",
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
    "layout_proportion": "golden_ratio",
    "accepted_licences": ["MIT", "Apache-2.0", "BSD-3-Clause"]
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "rapport imprimable herite, sans tokens",
      "authorized_by": "proprietaire",
      "review_date": "2027-01-31"
    }
  ]
}
```

**Les clés de ce fichier sont du niveau de données et ne se traduisent pas** (D-051, D-075) : en anglais, en ASCII pur, avec le nom exact que la donnée déclare —celles de premier niveau, celles du registre d'extinction (`gates/schema.json#project_config`) et les identifiants de seuil (`gates/adapters.json`)— et **identiques dans les huit langues**. Ce qui va dans la langue du lecteur, ce sont les **valeurs** qu'une personne écrit : le motif d'une extinction, par exemple. Écrit après mesure le 2026-10-29 : jusqu'à ce jour l'exemple portait les clés traduites —quatre vocabulaires différents dans les huit langues et quatre-vingt-sept noms pour vingt-quatre cases— et une extinction écrite comme l'exemple l'enseignait passait la barrière de la méthode elle-même **en vert**, avec la règle éteinte et le registre de quatre champs de D-046 jamais regardé, parce que la barrière lit `switched_off` et que l'exemple disait `exceptions`. `build/claves_configuracion.mjs` l'exige maintenant.

Les neuf clés à l'intérieur de `measured_by` sont les seules **illustratives**, et c'est une décision et non un oubli : la méthode **ne couvre pas avec quoi chaque règle est mesurée**, ce qui est laissé au jugement de celui qui mesure (décision du propriétaire, 2026-10-29). Et `end_users_outside_the_organisation` est le seuil de l'escalade de CQ-18 (D-048, D-076) : à `true` la règle bloque, à `false` l'escalade est **déclinée et enregistrée**, et non déclarée elle est signalée comme seuil non déclaré —c'est-à-dire « escalade en attente, personne ne l'a regardée » et pas la même chose que de l'avoir déclinée—. On n'utilise pas `real_users` pour cela : un outil interne peut avoir deux cents utilisateurs réels et aucun en dehors de l'organisation. Et `acceptable_data_loss_window` est le seuil de `CQ-22` pour l'essai de destruction et de restitution de l'échelon 20 (D-089) : c'est la période de perte de données que le propriétaire déclare acceptable, et **c'est lui qui y répond, ni la méthode ni l'agent**. La valeur de l'exemple est illustrative comme toutes celles du dessus ; ce qui n'est pas illustratif, c'est que sans cette réponse la cadence de la sauvegarde ne peut être contrastée contre rien —une copie par heure, une par jour et aucune sont également défendables— et la barrière le signale comme seuil non déclaré.

Et les quatre derniers appartiennent aux deux règles de la géométrie (D-097). `minimum_text_size`, `minimum_tap_target` et `screen_sizes` sont ceux de `CQ-26` : la taille minimale du texte visible, celle de la zone qu'il faut atteindre, et les mesures d'écran dans lesquelles la vérification tourne — qui sont en plus son dénominateur, parce qu'une mesure qu'on n'a pas pu dessiner est rouge et jamais verte. **Les trois sont déclarés par le propriétaire et la méthode n'en invente aucun** : ils dépendent du support, de la distance à laquelle l'écran se lit et de qui l'utilise, et non déclarés ils sont rapportés comme seuil non déclaré. `layout_proportion` est différent de tous ceux du dessus et il convient de le dire : c'est la seule valeur de cette liste que l'annexe **suggère** au lieu de la demander — la proportion dorée dans la distribution, avec la magnitude de chaque élément selon son importance visuelle — et elle est publiée **en tant que suggestion**, ce qui est ce que le propriétaire a décidé le jour où `UX-30` est entrée. Le projet peut déclarer une autre proportion ou aucune, et s'écarter de celle suggérée n'est pas une trouvaille.

Et `accepted_licences` est le seuil de `CQ-27` (D-101) : la liste des licences que le projet accepte pour ce qu'il traîne. **C'est le propriétaire qui la déclare et la méthode n'en déclare aucune**, et ce n'est pas de la prudence : quelle licence est acceptable dépend de la façon dont le produit est distribué —un système qui tourne sur le serveur de son propriétaire et un autre livré pour que le client l'installe n'ont pas la même liste— et la façon dont il est distribué appartient au projet. Les trois de l'exemple sont illustratives comme toutes celles du dessus. Sans déclaration, c'est signalé comme seuil non déclaré, ce qui veut dire « personne n'a regardé les licences » et non la même chose que n'avoir traîné aucune licence hors de la liste.

`communication_depth` est le paramètre d'UX-28 et prend une de trois valeurs -- `beginner`, `decision_maker`, `technical`. Si le projet ne le déclare pas, l'agent utilise `decision_maker` et le dit : le défaut se déclare, il ne se devine pas.

`coverage_depth` est le paramètre d'UX-31 et prend une de trois valeurs —`demo`, `production`, `enterprise`— : jusqu'où doit aller la couverture des cas. C'est le seul paramètre de cette liste qui **n'a pas de valeur par défaut**, et c'est délibéré : `communication_depth` est une préférence de style et la méthode peut choisir pour le propriétaire sans dommage, alors que le niveau de couverture est la **portée de ce qui va être construit**, qui ne se devine pas. Non déclaré se rapporte comme non déclaré et l'agent le demande avant d'énumérer ; ce que le niveau change, c'est combien de casuistique entre, jamais si les cas sont énumérés.

Les deux zéros sont délibérés et c'est la partie qui compte : la couverture minimale est fixée par le cliquet avec ce qui a été mesuré, et l'objectif de mutation est fixé par le propriétaire quand le projet a des utilisateurs. S'ils sont à zéro et que personne ne les a déclarés, la barrière le signale comme seuil non déclaré au lieu de l'inventer.

## 8. Les deux pièces, dans la forme que la méthode utilise

**Qualité de code.**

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
> Mettez en place et maintenez la barrière de qualité de code du projet, configurée pour sa famille de frontend. Les règles du noyau sont les mêmes dans tout projet ; ce qui change, c'est avec quoi on mesure chacune et à quel seuil. Installez un seul formateur et un seul linter avec une configuration partagée ; faites respecter des limites de taille par fichier et par fonction, la complexité par fonction, la duplication, le code mort, les dépendances déclarées et utilisées, la vérification des types là où le langage le permet, la couverture avec cliquet et l'analyse des secrets. Là où le projet a de vrais utilisateurs, ajoutez des tests de mutation limités aux lignes modifiées et enregistrez le score par bloc. Étendez ensuite la barrière au front : aucune règle métier dans un écran, un seul client type pour tout appel au serveur, un seul endroit pour l'état partagé, aucun texte visible hors du catalogue de traductions, un identifiant stable et un rôle sur chaque élément interactif, des styles uniquement par tokens et des vérifications automatiques d'accessibilité de base. Chaque règle a un identifiant stable, une sévérité (bloque, avertit, enregistre) et un vérificateur nommé. Les seuils et les exceptions sont déclarés par le propriétaire dans un fichier de configuration ; une règle éteinte sans exception écrite est un échec de la barrière, pas une décision. Rendez compte du résultat par règle dans `docs/CODE_QUALITY.md`, pas comme un chiffre unique.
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

**Utilisabilité.**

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
> Établissez les critères d'utilisabilité du projet avant d'écrire le premier écran, et faites-les respecter là où la méthode a déjà des accroches. Regroupez les fonctionnalités par ce que la personne est venue faire, jamais par le module interne ni par l'entité de données : chaque groupe du menu se nomme par un travail de l'utilisateur dans le glossaire du projet, chaque fonctionnalité a exactement une maison canonique, aucune ne reste orpheline, et chaque groupe est accessible en trois étapes au plus depuis l'écran d'entrée. Déclarez ensuite l'accessibilité dans une seule matrice et dérivez tout d'elle : chaque fonctionnalité énumère les profils qui l'ont, chaque fonctionnalité a au moins un profil, chaque profil a au moins une fonctionnalité et son propre point d'entrée, la navigation est générée à partir de la matrice au lieu d'être écrite à la main, et chaque route vérifie la permission côté serveur parce que cacher une entrée n'est pas la protéger. Vérifiez la matrice par profil avec un test de bout en bout qui compare l'accessible à la ligne de la matrice : ni moins ni plus. Exigez les quatre états dans chaque liste (avec données, vide, en chargement, en erreur), un indicateur visible de travail en cours avec la possibilité d'annuler ce qui est long, un message d'erreur qui dise ce qui s'est passé et quoi faire sans perdre ce qui a été saisi, une action principale par écran, une confirmation ou un défaire pour les actions destructives, et un formulaire qui conserve ce qui a été tapé. Déroulez chaque cas de test manuel une fois par profil concerne, déroulez le test du premier clic à la fermeture de chaque bloc, et exigez une capture réelle de l'environnement de test sur chaque élément qui touche un écran. Enregistrez le résultat par règle, avec les exceptions déclarées par le propriétaire, dans `docs/USABILITY.md`, et gardez la matrice dans `docs/PROFILE_MATRIX.md` comme source unique de vérité.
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

## 9. Ce que cette proposition ne fait pas

- **Elle n'ajoute pas une étape.** Ce sont des règles transversales — de qualité du code et d'utilisabilité —, pas une nouvelle étape. Elles s'accrochent aux étapes qui existent. **Combien elles sont, cette prose ne le dit pas : c'est la donnée publiée qui le déclare** (`heuristics.counts`), la seule copie qui ne se périme pas (D-090).
- **Elle n'invente pas de score.** Un chiffre d'« utilisabilité 78 » ne dit pas quoi corriger et s'optimise dans la mauvaise direction. On rend compte par règle. La section 12 propose deux chiffres dérivés, mais ils sont un compte de règles avec son bordereau - pas une note de qualité ni d'utilisabilité - et ils n'autorisent à fermer quoi que ce soit.
- **Elle ne remplace pas le propriétaire.** Le test du premier clic, la capture et le test de tâche restent humains : c'est le seul instrument qui distingue « ça marche » de « ça sert ».
- **Elle n'apporte pas de seuils d'usine.** Ceux de l'adaptateur sont un point de départ déclaré ; le projet qui ne déclare pas les siens les hérite et cela est enregistré comme tel.
- **Elle ne promet pas que la barrière détecte le mauvais regroupement.** Une machine peut vérifier qu'il n'y a ni duplication ni orphelines ; si le groupe s'appelle « Gestion », il faut une personne pour le voir.

## 10. Les décisions : ce qui est règle et ce qui manque

### Réglées

| # | Décision | Registre |
|---|---|---|
| 1 | **Transversale à la Boucle de Construction, pas une étape propre.** On ne renumérote pas l'échelle, on n'altère pas le compte des étapes et l'annexe n'hérite pas de l'obligation de traduire un contrat d'étape. | D-043 |
| 2 | **Une source canonique avec cinq ancres et deux entrées préalables,** au lieu de copier les quarante-cinq règles dans les huit prompts de la boucle. | D-044 |
| 3 | **Deux interrupteurs independants** (qualité et utilisabilité), trois états par règle (bloque, avertit, éteinte), adaptateur par famille de frontend, seuils et exceptions déclarés par le propriétaire. | D-045 |
| 4 | **Discipline de l'interrupteur :** il vit dans la configuration du projet et non dans le prompt ; éteindre ne vaut que comme décision enregistrée avec motif, auteur et date de révision ; l'extinction est observable dans le rapport ; et l'interrupteur se teste en allumant et en éteignant. | D-046 |
| 5 | **Sévérités initiales, fixées règle par règle :** en qualité quatorze bloquent (CQ-01 à CQ-06, CQ-08, CQ-11 à CQ-17), CQ-09 bloque là où il y a de vrais utilisateurs, et trois avertissent (CQ-07, CQ-10, CQ-18). En utilisabilité onze bloquent (UX-02, UX-03, UX-08 à UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 enregistre seulement et le reste avertit. Ni « tout bloque » - le projet ne démarre pas - ni « tout avertit » - l'heuristique est un ornement. | D-048 |
| 6 | **L'accessibilité commence par avertir et monte à bloquante par déclaration du propriétaire** quand le produit a des utilisateurs finaux hors de l'organisation. Le défaut ne s'invente pas : la montée se déclare, avec le même mécanisme que tout seuil (D-045). | D-048 |
| 7 | **La forme de la question est une règle avec un identifiant (UX-28), et elle entre dans les prompts.** La méthode ordonnait de demander vingt-deux fois et ne disait jamais comment ; la forme est quatre parties dans l'ordre et un niveau de profondeur déclaré par le projet. C'est l'exception écrite à D-044, étroite et argumentée dans la section 6. | D-070 |

### Ferme dans D-048, et les deux corrections qu'elle porte

Les deux questions qui bloquaient l'écriture des prompts sont déjà répondues : la première est devenue la ligne 5 et la seconde la ligne 6. Mais la recommandation approuvée avait deux erreurs de fait, et elles sont écrites ici pour qu'elles ne reviennent pas :

1. **Le défaut de comptage.** Là où cette annexe disait « vingt-sept règles », le nombre correct est **quarante-cinq** : 18 de qualité (CQ-01 à CQ-18) et 27 d'utilisabilité (UX-01 à UX-27). L'ancien chiffre venait d'un brouillon qui n'en comptait que la moitié. Corrige dans les sections 6 et 9 et note dans D-048 ; le texte de D-044 est conservé tel qu'il a été écrit, parce qu'une décision est un registre et ne se réécrit pas.
2. **Le formateur, le linter, la taille et la complexité ne se relachent pas.** Une version antérieure de cette recommandation les envoyait à « avertit » pour ne pas bloquer les projets avec de la dette héritée. Ce n'est pas possible : l'étape 9 les bloque déjà aujourd'hui, et cette extension l'étend, elle ne la remplace pas. La dette héritée se résout par une exception déclarée - avec motif et date de révision - ou par la ligne de base du cliquet, pas en baissant la sévérité de la règle.

**Et depuis le 2026-11-08 elles sont cinquante-trois.** CQ-25 est entrée avec D-095 et le compte est passé à 25 de qualité et 28 d'utilisabilité ; c'est la septième règle avec des **facettes**, et la première qui ne sort pas d'un système construit avec la méthode mais de deux cassures du site où la méthode se publie.

**Et depuis le 2026-11-28 elles sont cinquante-quatre.** UX-29 est entrée avec D-096 et le compte est passé à 25 de qualité et 29 d'utilisabilité ; c'est la huitième règle avec des **facettes** — cinq —, la deuxième de la famille B6, et la première qui ne sort ni d'un système ni d'une cassure mais du contraste de la méthode contre un ensemble de règles de l'extérieur que le propriétaire a apporté.

**Et depuis le 2026-11-29 elles sont cinquante-sept.** UX-31 est entrée avec D-099 et le compte est passé à 26 de qualité et 31 d'utilisabilité ; c'est la onzième règle avec des **facettes** —huit, les plus nombreuses de toutes les règles de l'annexe—, la troisième de la famille B6, et la première dont les facettes ont été dictées par le propriétaire une par une dans la même conversation où il a demandé la règle.

**Et depuis le 2026-11-29, dans le deuxième lot du même jour, elles sont cinquante-huit.** CQ-27 est entrée avec D-101 et le compte est passé à 27 de qualité et 31 d'utilisabilité ; c'est la douzième règle avec des **facettes** —cinq—, la première de la famille Licences, et la première qui entre à cause d'une distance de la méthode avec elle-même : ce que ce dépôt faisait déjà sur lui-même et ne demandait pas à ses lecteurs.

**Et depuis le 2026-11-29, dans le troisième lot du même jour, elles sont soixante.** CQ-28 et CQ-29 sont entrées avec D-102 et le compte est passé à 29 de qualité et 31 d'utilisabilité ; ce sont les deux premières de la famille Spécification, CQ-28 est la règle avec le plus de **facettes** de la partie A — six — et CQ-29 est la première de la partie A qui reste **hors du pourcentage** du tableau de bord, parce que ce qu'elle juge, aucune vérification ne peut le regarder.

**Et depuis le 2026-11-30, elles sont soixante et une.** CQ-30 est entrée avec D-105 et le compte est passé à 30 de qualité et 31 d'utilisabilité ; c'est la première de la famille Correspondance, la deuxième de la Partie A qui reste **hors du pourcentage** du tableau de bord, et la première règle de la méthode qui ne gouverne pas ce que le système doit remplir mais **comment l'agent construit** ce qu'un autre document a déjà déclaré.

**Et depuis le 2026-11-28, dans le second lot du même jour, elles sont cinquante-six.** CQ-26 et UX-30 sont entrées avec D-097 et le compte est passé à 26 de qualité et 30 d'utilisabilité ; ce sont la neuvième et la dixième règle avec des **facettes** — quatre chacune —, la première de la famille Géométrie, et les deux premières qui entrent **par paire** : une mécanique qui bloque et une déclarée qui avertit, parce que séparer ce qui se mesure de ce qui se juge est ce qui a rendu les deux possibles.

**Et depuis le 2026-11-07 elles sont cinquante-deux.** CQ-22, CQ-23 et CQ-24 sont entrées avec D-089 et le compte est passé à 24 de qualité et 28 d'utilisabilité ; ce sont la quatrième, la cinquième et la sixième règle avec des **facettes**, et dans le même changement CQ-21 a reçu sa quatrième facette, ce qui est la première fois qu'une règle publiée gagne une facette après être entrée.

**Et depuis le 2026-11-03 elles sont quarante-neuf.** CQ-21 est entrée avec D-087 et le compte est passé à 21 de qualité et 28 d'utilisabilité ; c'est la troisième règle avec des **facettes** et la première qui entre avec la limite de ce qu'elle peut vérifier écrite dans sa propre section.

**Et depuis le 2026-11-01 elles sont quarante-huit.** CQ-19 et CQ-20 sont entrées avec D-078 et le compte est passé à 20 de qualité et 28 d'utilisabilité ; ce sont les deux premières règles avec des **facettes**, qui est la forme que décrit la section 2.

**Et depuis le 2026-10-27 elles sont quarante-six.** UX-28 est entrée avec D-070 et le compte est passé à 18 de qualité et 28 d'utilisabilité. La note ci-dessus est conservée telle qu'elle a été écrite, parce qu'une correction est aussi un registre ; ce qu'une règle nouvelle change, c'est le compte, pas l'histoire du compte.

Et une limitation déclarée, parce que c'est la seule de son espèce : **CQ-12 et CQ-14 bloquent avec un rouge humain.** Aucun outil ne prouve qu'un écran ne décide pas de règles métier. Elles se vérifient à la fermeture de l'élément en attente, avec le cas manuel devant et le même critère que UX-22 et UX-27 ; si le projet ne peut pas tenir cette fermeture, elles descendent à AVERTIT par décision enregistrée. Une règle qui bloque et que personne ne vérifie est pire qu'une règle qui avertit.

### Calendrier, pas décision

**La traduction.** Faite : l'annexe existe dans les huit langues et ses deux prompts font partie de l'API de prompts, identiques en anglais dans les huit versions (D-043 l'exige et `build/prompts.mjs` le fait respecter). Le texte espagnol reste le canonique : si jamais une traduction et l'espagnol se contredisent, l'espagnol gagne et la traduction se corrige dans la même modification.

## 11. Comment on vérifie que la barrière surveille

Une heuristique qui ne change rien quand on l'allume ou l'éteint n'est pas une barrière, c'est de la décoration. L'épreuve d'acceptation de l'implémentation (PND-002) est un projet fixture avec des violations délibérées de chaque famille :

| Scénario | Résultat exige |
|---|---|
| Qualité allumée, avec violation | Rouge, en nommant la règle et le fichier où se trouve la violation. |
| Qualité éteinte **avec bordereau** | Vert, et le rapport **dit** qu'elle est éteinte, depuis quand et qui l'a autorisée. |
| Qualité éteinte **sans bordereau** | Rouge. Éteindre sans motif écrit est un échec, pas une absence de règle. |
| Utilisabilité allumée, avec un profil qui atteint trop | Rouge sur UX-12, avec le profil et la fonctionnalité nommés. |
| Utilisabilité allumée, avec une fonctionnalité sans ligne dans la matrice | Rouge sur UX-08 à la fermeture de l'élément (UX-16). |
| Les deux groupes éteints | Vert dans les deux, avec les deux lignes d'extinction dans le rapport. |
| On plante une violation d'une règle qui **avertit** | Vert, et un élément en attente s'ouvre qui nomme la règle et le fichier : avertir n'est pas approuver. |
| On plante une violation d'une règle qui **bloque** | Rouge, avec règle, fichier et remède nommés. Et il n'y a pas de tableau : la moyenne ne ferme pas les blocs. |
| Tableau : on éteint une règle **avec bordereau** | La conformité peut monter, mais la **couverture de la barrière baisse** et le chiffre se publie avec le bordereau qui l'explique. Avec un seul chiffre ce scénario passerait inapercu ; c'est la preuve que les deux chiffres existent pour une raison (D-047). |
| Tableau : deux exécutions avec des règlements différents | Les deux chiffres se montrent avec leur empreinte (version du catalogue, règles actives et éteintes, adaptateur, versions des outils) et **ne se tracent pas comme une série continue** : ce sont deux mesures distinctes et le dire fait partie du résultat. |
| Tableau : règlement invalide (règle éteinte sans bordereau) | Il n'emet aucun chiffre. La sortie est rouge, pas un tableau avec un asterisque. |
| Tableau : conformité haute avec une règle qui bloque au rouge | Le bloc **ne ferme pas**. Le tableau fait la moyenne ; le vert est décidé par chaque règle, une par une. |
| Tableau : le pourcentage monte en ne touchant qu'à l'automatique | Le pourcentage monte et la ligne de vérification humaine ne bouge pas ; elle se rapporte à part et le rapport n'additionne pas les deux choses dans un chiffre unique. |

Ce que l'on regarde n'est pas seulement la couleur : on regarde que les deux lignes d'extinction **existent** dans le rapport. Un résultat vert sans cette ligne est le seul échec que cette épreuve ne peut pas détecter seule par la couleur, et c'est pourquoi on le vérifie en lisant la sortie.

## 12. Le tableau de conformité (DÉCIDE : deux chiffres, D-047)

**État.** Décide le 2026-10-22 dans D-047 : le tableau va avec deux chiffres, avec l'empreinte du règlement, avec cliquet, avec l'humain hors du pourcentage et avec le bordereau obligatoire. Il n'autorise pas à fermer des blocs. Ce qui suit est la spécification que l'implémentation (PND-002) doit respecter.

**Ce qu'il est.** Un dérivé déterministe du résultat par règle que la barrière a déjà émis. Il ne mesure rien de nouveau et ne juge rien de nouveau : il compte. Si le tableau pouvait changer le verdict d'une règle, il y aurait deux sources de vérité pour la même chose, ce qui est exactement ce que l'annexe combat en UX-10 (la navigation dérive de la matrice) et en CQ-14 (un seul endroit pour l'état).

**Ce qu'il n'est pas.** Ce n'est pas un critère d'acceptation. Aucun chiffre n'autorise à fermer un bloc : le vert ou le rouge est décidé par chaque règle qui bloque, une par une. Le tableau décrit la tendance et montre quoi regarder. S'il commence à servir de seuil de fermeture, il cesse de servir, parce que le chemin le plus court pour faire monter un chiffre est d'éteindre des règles.

**Deux chiffres, jamais un.**

| Chiffre | Formule | Ce qu'il mesure | Comment il bouge |
|---|---|---|---|
| **Conformité** | règles qui passent / règles actives | à quel point ce que l'on regarde est propre | monte quand on corrige |
| **Couverture de la barrière** | règles actives / règles déclarées au catalogue | quelle part de l'annexe surveille vraiment | baisse quand on éteint une règle |

La raison pour laquelle il y en a deux : éteindre une règle **fait monter** la conformité et **fait baisser** la couverture. Avec un seul chiffre, éteindre est gratuit et le tableau recompense l'aveuglement. Avec deux chiffres qui bougent en sens opposé, le raccourci disparait : pour montrer un meilleur tableau il faut corriger du code, pas éteindre des règles. Et la couverture ne peut pas monter sans mesurer.

**L'empreinte du règlement.** Chaque enregistrement garde avec quelle mesure il a été calculé : version du catalogue, règles actives et éteintes, adaptateur de frontend et versions des outils. Sans cela, un 82 d'hier et un 91 d'aujourd'hui ne sont pas la même mesure même s'ils s'écrivent pareil : ce sont deux règlements différents et la série est fausse. Deux chiffres sans empreinte produisent une illusion de progrès, ce qui est pire que de ne pas avoir de tableau. Si l'empreinte change, l'enregistrement est marqué comme **non comparable** où l'historique est recalculé avec la mesure en vigueur ; on ne les trace jamais ensemble sans le dire.

**Cliquet.** La conformité ne baisse pas d'un bloc au suivant sans une décision enregistrée qui l'explique. C'est le même mécanisme que la couverture de tests a déjà en CQ-08 : le chiffre d'aujourd'hui est le plancher de demain. Baisser n'est pas interdit ; baisser sans enregistrement, si.

**Ce qui n'entre pas dans le compte.** Ce qu'une personne seule peut juger - le test du premier clic (UX-07), le test de tâche (UX-06), la capture (UX-27), la trace écrite du regard (UX-30), UX-28, UX-29, la couverture de ce qui est proposé (UX-31), la couverture de la spécification (CQ-29), la correspondance entre ce qui est construit et ce qui est déclaré (CQ-30) et tous les cas manuels - s'enregistre comme passe ou échoue, par bloc, avec nom et date, et se rapporte à part comme couverture de vérification humaine. Il n'entre pas dans le pourcentage de conformité. Si on les melange, le résultat est un chiffre qui est soixante pour cent mesure et quarante pour cent opinion, et personne ne peut dire lequel est lequel. C'est pourquoi la section 9 tient toujours : le tableau n'invente pas une note d'utilisabilité, il compte des règles.

**Comment on le falsifie.** Il étend l'épreuve d'acceptation de la section 11 :

| Scénario | Résultat exige |
|---|---|
| On plante une violation d'une règle qui bloque | La conformité baisse d'exactement une règle sur les actives, et le rouge apparait avec la règle nommée. |
| On éteint une règle avec bordereau | La conformité peut monter ; la couverture baisse d'une règle sur les déclarées ; le rapport nomme la règle, le motif et la date de révision. |
| On éteint sans bordereau | Rouge, et aucun tableau n'est émis : un règlement invalide ne produit pas de chiffres. |
| Même arbre et même configuration, deux exécutions | Le même chiffre, identique. |
| La configuration change entre deux blocs | Les deux enregistrements sont marqués comme non comparables, où l'historique est recalculé avec la mesure en vigueur. |
| Le tableau sert de critère de fermeture | Usage impropre, pas un scénario valide : le vert est décidé par la règle, pas par la moyenne. |

**Ou il apparait.** Dans le rapport honnête de l'étape 12 (ancre 5), et dans cet ordre : d'abord le verdict binaire de la barrière, ensuite les deux chiffres, ensuite ce qui est éteint et jusqu'a quand, ensuite le mouvement par rapport au bloc précédent avec sa cause nommée. Toujours avec le bordereau : *a baissé de quatre points : CQ-15, trois chaînes hors du catalogue sur l'écran d'encaissement*. Un chiffre sans bordereau est du bruit ; le bordereau est ce qui le rend actionnable pour un propriétaire qui ne lit pas de code.

**Risque déclaré.** Le tableau va être lu par le propriétaire, qui ne lit pas de code, et c'est pourquoi il voudra qu'il monte. Le chiffre devient l'objectif, et l'objectif déplace le but. Les défenses sont celles du dessus, et il y en a cinq : deux chiffres qui se contredisent quand on éteint, l'empreinte qui empêche de comparer des mesures différentes, le cliquet qui ne laisse pas baisser sans enregistrement, l'humain hors du pourcentage et le bordereau obligatoire, avec la barrière qui ne se négocie pas à la moyenne. Si l'une des cinq tombe, le tableau s'éteint : un tableau mal utilisé fait plus de dégâts que de ne pas en avoir.

## 13. Registre

Chaque décision de cette annexe reste dans `docs/DECISIONES.md` avec date, auteur, citation textuelle et fichiers d'impact : D-043 (forme), D-044 (mécanisme), D-045 (interrupteurs), D-046 (discipline de l'interrupteur), D-047 (le tableau a deux chiffres) et D-048 (sévérités initiales et le poids de l'accessibilité). L'implémentation et ses critères d'acceptation vivent dans PND-002 ; la traduction et l'indexation, dans PND-003.

Aucune décision ne reste ouverte : la forme (D-043 et D-044), les interrupteurs (D-045 et D-046), le tableau (D-047) et les sévérités initiales avec le poids de l'accessibilité (D-048) sont décidées. Le texte voyage dans les huit langues et fait partie de l'API de prompts, ce qui ferme le seul point qui restait au calendrier.
