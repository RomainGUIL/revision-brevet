# Révision Brevet

Application web de révision du **diplôme national du brevet** (classe de 3e), adaptée de l'application *Révision BTS SIO*. Même fonctionnement, couleurs **bleues** pour bien les différencier.

Aucune installation : ouvrir `index.html` dans Chrome, Edge ou Firefox, ou publier le dossier tel quel sur GitHub Pages. Tout est en JavaScript pur, sans framework ; la progression reste dans le navigateur de l'élève (localStorage).

## Ce qu'il y a dedans

| Rubrique | Contenu |
|---|---|
| Sujets et corrections | Les sujets 2026 de métropole (premier sujet au nouveau format) : français (compréhension, grammaire, rédaction), mathématiques, histoire-géographie-EMC, sciences. 67 questions avec une correction proposée (non officielle), des mots-clés pour la note automatique et les thèmes travaillés. Les PDF officiels s'ouvrent depuis education.gouv.fr (rien n'est recopié). Les sujets 2026 des autres centres sont proposés en PDF. |
| Questions de sujets / Brevet blanc | Tirage de questions avec le sujet sous les yeux, note automatique puis correction ; sujet complet en temps limité. |
| Flashcards | 75 cartes (85 notions, dont 10 de méthode gardées dans la bibliothèque), révision espacée FSRS. |
| Quiz chrono | Un QCM par carte, solo ou à plusieurs (Supabase Realtime, canaux `brevet-kq-…`), avec abandon, et un quiz du lexique. |
| Exercices de maths | Générés à l'infini et corrigés : fractions, pourcentages, Pythagore, équations, conversions, probabilités, médiane. |
| Thèmes à réviser | 49 thèmes avec une estimation tirée de leur présence dans les 5 sujets 2026 relus (métropole, Amérique du Nord, Antilles-Guyane, Asie, étranger). |
| Oral | Simulateur et duel à deux avec 12 questions de jury, méthode de l'exposé. |
| Méthode, pièges fréquents, lexique | Méthodes par épreuve avec exemples « réponse faible / réponse complète », erreurs classiques par matière, 43 mots du programme. |

## Fichiers

- `data/notions.js` : épreuves (coefficients 2026), matières, notions (fiches et flashcards).
- `data/entrainement.js` : thèmes, présence dans les sujets 2026, estimation.
- `data/questions.js`, `data/corrections.js` : sujets 2026 et corrections proposées.
- `data/qcm.js`, `data/flash.js` : quiz et cartes retirées des flashcards (méthodes).
- `data/methode.js`, `data/oral.js`, `data/erreurs.js`, `data/glossaire.js` : méthode, oral, pièges, lexique.
- `data/sans_objet.js` : structures vides pour les rubriques du BTS sans objet ici (TP, pentest, Python, anglais oral) ; ces pages sont retirées du menu.
- `js/app.js`, `js/study.js` : logique (commune avec l'application BTS, adaptée) ; `css/style.css` : apparence (palette bleue).
- `sw.js` : fonctionnement hors ligne (préfixe de cache `brevet:`). Changer `VERSION` après chaque mise à jour.

## Limites connues

- Une seule session au nouveau format (2026) : les estimations de « Thèmes à réviser » sont prudentes, pas des prédictions.
- Les corrections ne sont pas officielles. Les textes littéraires des sujets restent protégés : seules de courtes citations sont reprises.
- Le calendrier officiel du brevet 2027 n'était pas publié : la date par défaut (24 juin 2027) est indicative et se change dans « Réglages ».
- Pas encore d'explications détaillées ni de schémas pour les flashcards (la carte affiche la réponse complète).
