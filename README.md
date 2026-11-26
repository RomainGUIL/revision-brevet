# Révision Brevet

Application web de révision du **diplôme national du brevet** (classe de 3e), adaptée de l'application *Révision BTS SIO*. Même fonctionnement, couleurs **bleues** pour bien les différencier.

Aucune installation : ouvrir `index.html` dans Chrome, Edge ou Firefox, ou publier le dossier tel quel sur GitHub Pages. Tout est en JavaScript pur, sans framework ; la progression reste dans le navigateur de l'élève (localStorage).

## Ce qu'il y a dedans

| Rubrique | Contenu |
|---|---|
| Sujets et corrections | Les sujets 2026 de métropole (premier sujet au nouveau format) : français (compréhension, grammaire, rédaction), mathématiques, histoire-géographie-EMC, sciences. 67 questions avec une correction proposée (non officielle), des mots-clés pour la note automatique et les thèmes travaillés. Les PDF officiels s'ouvrent depuis education.gouv.fr (rien n'est recopié). Les sujets 2026 des autres centres sont proposés en PDF. |
| Questions de sujets / Brevet blanc | Tirage de questions avec le sujet sous les yeux, note automatique puis correction ; sujet complet en temps limité. |
| Flashcards | 100 cartes (dont 25 dates clés d'histoire) ; à l'origine 75 cartes (85 notions, dont 10 de méthode gardées dans la bibliothèque), révision espacée FSRS. |
| Quiz chrono | Un QCM par carte, solo ou à plusieurs (Supabase Realtime, canaux `brevet-kq-…`), avec abandon, et un quiz du lexique. |
| Exercices de maths | Générés à l'infini et corrigés : fractions, pourcentages, Pythagore, équations, conversions, probabilités, médiane. |
| Thèmes à réviser | 49 thèmes avec une estimation tirée de leur présence dans les 5 sujets 2026 relus (métropole, Amérique du Nord, Antilles-Guyane, Asie, étranger). |
| Oral | Simulateur et duel à deux avec 12 questions de jury, méthode de l'exposé. |
| Vidéos de cours | 261 vidéos vérifiées sur YouTube, pour 84 notions sur 85 : en maths, 131 vidéos d'Yvan Monka (le cours complet de chaque chapitre de 3e, puis une vidéo courte par méthode, relevées dans ses fiches) ; dans les autres matières, des vidéos choisies une à une (Les Bons Profs, Lelivrescolai, SchoolMouv, Paul Olivier…) (lecteur youtube-nocookie, chargé seulement au clic) pour les chapitres de maths, recherches ciblées sur des chaînes de professeurs pour les autres matières, et « mes passages » : l'élève note un moment précis de la vidéo et la relance à cet endroit. |
| Schémas et explications | 46 schémas SVG dessinés pour l'application (Pythagore, Thalès, trigonométrie, fonctions, volumes, frises, institutions, atome, effet de serre…) et une explication détaillée (en clair, exemple, piège) pour chacune des 85 notions. |
| Dictée audio | 10 dictées originales lues par la synthèse vocale du navigateur (écoute, dictée par groupes avec la ponctuation annoncée, relecture), corrigées mot à mot. |
| Exercices de français | Conjugaison générée à l'infini (7 temps, 40 verbes dont 16 irréguliers), 39 phrases d'homophones, 20 accords du participe passé. |
| Frise et dates | 40 repères d'histoire sur une frise, quiz « quelle date ? » et « remets dans l'ordre ». |
| Simulateur de note | Contrôle continu 40 % + épreuves finales 60 % (session 2026 et suivantes), mention et note à viser aux épreuves. |
| Automatismes de maths | La nouvelle partie 1 de l'épreuve (20 min, sans calculatrice, 6 points) : 25 types de questions générées à l'infini, entraînement libre ou conditions d'examen chronométrées. |
| Carte de France | Contour, fleuves, massifs et 27 villes tracés à partir de coordonnées réelles ; jeux « placer les villes » (écart en km), « reconnaître les villes » et quiz de l'outre-mer. |
| Réécriture, rédaction, développement construit | 12 réécritures corrigées mot à mot ; 12 sujets de rédaction avec pistes, plan, brouillon enregistré, liste de relecture et correction par l'IA ; 10 sujets de développement construit avec vérification des notions attendues. |
| Défis et badges | Points calculés à partir de ce qui est réussi, 10 niveaux, 3 défis du jour, 16 badges, série avec un joker par semaine, confettis (désactivés si l'appareil demande moins d'animations). |
| Jeux | Pendu du lexique, jeu des paires (dates et événements), et 7 nouvelles sources pour le quiz chrono, en solo ou à plusieurs pour jouer en classe : automatismes, conjugaison, homophones, accords, dates, villes, outre-mer. |
| Minuteur de concentration | Méthode Pomodoro (25/5, 45/10, 15/3) avec pastille visible sur toutes les pages. |
| Nouveaux sujets | 10 sujets et 164 questions corrigées : en plus des sujets de juin de métropole, les maths de juin (Antilles-Guyane, Polynésie) et de septembre (Métropole, Polynésie), et les sciences de septembre (Métropole). Corrections vérifiées avec les corrigés de l'APMEP et de Pierre Carré. Lien vers les sujets de référence 2027 (Éduscol). |
| Bilan de la semaine | Jours de révision, flashcards revues, moyenne des questions, notions solides et fragiles, et liste de ce qu'il faut réviser ensuite ; copiable pour un parent ou un professeur. |
| Oral | 11 flashcards des questions fréquentes du jury, avec une manière de répondre, un exemple et le piège à éviter. |
| Installation | Bouton « Installer » (ou consigne pour iPhone) pour ouvrir l'application depuis l'écran d'accueil, sans connexion. |
| Méthode, pièges fréquents, lexique | Méthodes par épreuve avec exemples « réponse faible / réponse complète », erreurs classiques par matière, 43 mots du programme. |

## Fichiers

- `data/notions.js` : épreuves (coefficients 2026), matières, notions (fiches et flashcards).
- `data/entrainement.js` : thèmes, présence dans les sujets 2026, estimation.
- `data/questions.js`, `data/corrections.js` : sujets 2026 et corrections proposées.
- `data/qcm.js`, `data/flash.js` : quiz et cartes retirées des flashcards (méthodes).
- `data/methode.js`, `data/oral.js`, `data/erreurs.js`, `data/glossaire.js` : méthode, oral, pièges, lexique.
- `data/sans_objet.js` : structures vides pour les rubriques du BTS sans objet ici (TP, pentest, Python, anglais oral) ; ces pages sont retirées du menu.
- `js/app.js`, `js/study.js` : logique (commune avec l'application BTS, adaptée) ; `css/style.css` : apparence (palette bleue).
- `data/schemas.js`, `data/explic.js` : schémas SVG et explications détaillées des notions.
- `data/videos.js` : vidéos YouTube par notion (identifiant, titre, auteur, début) et chaînes conseillées par matière.
- `data/francais.js`, `data/frise.js` : dictées, homophones, accords, verbes ; repères chronologiques.
- `js/plus.js` : pages Vidéos, Dictée audio, Exercices de français, Frise et dates, Simulateur de note, carte des nouveaux sujets.
- `data/oral_cartes.js` : flashcards des questions du jury.
- `data/carte.js`, `data/ateliers.js` : carte de France ; réécritures, sujets de rédaction et de développement construit.
- `js/ateliers.js` : automatismes, carte, réécriture, rédaction, développement construit.
- `js/jeux.js` : points, niveaux, défis du jour, badges, pendu, jeu des paires, minuteur, sources du quiz chrono. Choix inspirés des études sur la ludification : récompenser la réussite plutôt que le temps passé, peu de badges liés à de vrais progrès, des défis courts, une série qui pardonne un jour manqué, aucun classement public.
- `sw.js` : fonctionnement hors ligne (préfixe de cache `brevet:`). Changer `VERSION` après chaque mise à jour.

## Limites connues

- Une seule session au nouveau format (2026) : les estimations de « Thèmes à réviser » sont prudentes, pas des prédictions.
- Les corrections ne sont pas officielles. Les textes littéraires des sujets restent protégés : seules de courtes citations sont reprises.
- Le calendrier officiel du brevet 2027 n'était pas publié : la date par défaut (24 juin 2027) est indicative et se change dans « Réglages ».
- Les vidéos ne sont pas copiées : elles restent sur YouTube (connexion nécessaire). Les identifiants viennent des fiches d'Yvan Monka (maths-et-tiques.fr) ; si une vidéo est retirée par son auteur, le bouton « Ouvrir sur YouTube » et les recherches ciblées restent disponibles.
- La dictée dépend des voix installées sur l'appareil (une voix française est recommandée). Le barème de la dictée est indicatif.
