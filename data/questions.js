/* ANNALES DU BREVET — session 2026 (premier sujet au nouveau format), série générale. Écrit à la main à partir des sujets officiels.
   Les PDF ne sont pas recopiés dans le projet : « fichier » pointe vers le sujet publié par le ministère de l'Éducation nationale
   (education.gouv.fr, rubrique « Brevet, Bac et CAP : les sujets des examens 2026 »). Les textes littéraires des sujets restent protégés
   par le droit d'auteur de leurs auteurs : seules de courtes citations nécessaires aux questions sont reprises ici.
   sujets    : { id, epreuve, option (= id de l'épreuve dans data/notions.js), annee, cas, zone, fichier, pages, docs { nom: page } }
   questions : { id, sujet, num, dossier, mission, page, contexte, texte, docs [], cites [] }
   autres    : sujets 2026 des autres centres (même format), proposés en PDF pour s'entraîner, sans questions ni corrections.
   Septembre 2026 : le ministère ne publie pas les sujets de remplacement ; ceux de maths viennent des transcriptions de l'APMEP (apmep.fr).
   Le sujet de Métropole de septembre a ses questions et corrections dans l'application (corrections vérifiées avec le corrigé de l'APMEP). */
(function () {
var U = 'https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-';
function q(sujet, num, page, dossier, texte, contexte, docs) {
  return { id: sujet + '#' + num, sujet: sujet, num: num, dossier: dossier, mission: '', page: page, contexte: contexte || '', texte: texte, docs: docs || [], cites: docs || [] };
}
var MS = 'MATH_2026_Metropole_septembre', M = 'MATH_2026_Metropole', S = 'SCI_2026_Metropole', H = 'HG_2026_Metropole', F = 'FR_2026_Metropole', R = 'FR-REDAC_2026_Metropole';
var A1 = 'Partie 1 — Automatismes (20 min, sans calculatrice)', P2 = 'Partie 2 — Raisonnement et résolution de problèmes';
var PC = 'Physique-chimie — les flotteurs profileurs', SVT = 'SVT — épisodes méditerranéens et inondations';
var GEO = 'Exercice 1 — Géographie : les espaces de faible densité et leurs atouts', HIS = 'Exercice 2 — Histoire : l\'Europe, un théâtre majeur des guerres totales (1914-1945)', EMC = 'EMC — Faire vivre la démocratie par l\'engagement';
var COMP = 'I. Compréhension et compétences d\'interprétation (32 points)', GRAM = 'II. Grammaire et compétences linguistiques (18 points)';
var TXT = 'Texte : Blaise Cendrars, L\'Homme foudroyé (1945). La nuit, pendant la Première Guerre mondiale, le narrateur part seul en éclaireur et croit sentir la présence d\'un soldat ennemi tout près de lui.';
window.ANNALES = {
 sujets: [
  { id: M, epreuve: 'Mathématiques', option: 'MATH', annee: 2026, cas: 'Métropole', zone: 'Métropole', fichier: U + 'sciences-serie-generale-518633.pdf', pages: 6, docs: {} },
  { id: S, epreuve: 'Sciences', option: 'SCI', annee: 2026, cas: 'Métropole et Antilles-Guyane (physique-chimie et SVT)', zone: 'Métropole', fichier: U + 'sciences-serie-generale-518603.pdf', pages: 8, docs: { 'Doc 1': 5, 'Doc 2A': 6, 'Doc 2B': 6, 'Doc 3': 8 } },
  { id: H, epreuve: 'Histoire-géographie et EMC', option: 'HG', annee: 2026, cas: 'Métropole', zone: 'Métropole', fichier: U + 'histoire-geographie-enseignement-moral-et-civique-serie-generale_2.pdf', pages: 7, docs: { 'Doc G1': 2, 'Doc G2': 3, 'Doc E1': 5, 'Doc E2': 6, 'Annexe': 7 } },
  { id: F, epreuve: 'Français', option: 'FR', annee: 2026, cas: 'Métropole — compréhension et grammaire (Blaise Cendrars)', zone: 'Métropole', fichier: U + 'francais-grammaire-et-competences-linguistiques-comprehension-et_3.pdf', pages: 5, docs: { 'Texte': 2, 'Image': 3 } },
  { id: R, epreuve: 'Français', option: 'FR', annee: 2026, cas: 'Métropole — rédaction', zone: 'Métropole', fichier: U + 'francais-redaction-serie-generale-518405.pdf', pages: 2, docs: {} },
  { id: MS, epreuve: 'Mathématiques', option: 'MATH', annee: 2026, cas: 'Métropole, Antilles-Guyane — septembre (session de remplacement)', zone: 'Métropole', fichier: 'https://www.apmep.fr/IMG/pdf/DNB_generale_Sujet_2026-09-10_Metropole_FB.pdf', pages: 5, docs: {}, source: 'Transcription de l\'APMEP (le ministère ne publie pas les sujets de remplacement)' }
 ],
 questions: [
  /* ───── Mathématiques — septembre 2026 (Métropole, Antilles-Guyane, 10 septembre) ───── */
  q(MS, 'A1', 1, A1, 'Sur une droite graduée, l\'intervalle entre 4,6 et 4,7 est partagé en 10 graduations ; le point A est sur la 8e graduation après 4,6. Quelle est l\'abscisse du point A ?'),
  q(MS, 'A2', 1, A1, 'Quelle expression est égale à 4x + 6x ? A. 10x² — B. 24x² — C. 10x — D. 24x'),
  q(MS, 'A3', 1, A1, 'On tire au hasard une boule dans un sac ; la probabilité d\'obtenir une boule rouge est 0,4. Quelle est la probabilité de ne pas obtenir une boule rouge ?'),
  q(MS, 'A4', 1, A1, 'Une voiture part à 7 h 10 min. Le trajet dure 53 min. À quelle heure arrive-t-elle ?'),
  q(MS, 'A5', 1, A1, 'Le prix d\'un objet est de 150 €. Il augmente de 10 %. Quel est son nouveau prix ? A. 135 € — B. 150,10 € — C. 160 € — D. 165 €'),
  q(MS, 'A6', 2, A1, 'Le graphique du sujet donne la taille d\'une personne en fonction de son âge. À partir de quel âge la taille de cette personne a-t-elle dépassé 140 cm ?', 'Lecture graphique : voir la page 2 du sujet.'),
  q(MS, 'A7', 2, A1, 'Parmi les nombres suivants, lequel est divisible par 3 ? A. 307 — B. 954 — C. 1 201 — D. 22 003'),
  q(MS, 'A8', 2, A1, 'Dans le triangle ABC, l\'angle en B mesure 47° et l\'angle en C mesure 53°. Quelle est la mesure de l\'angle BAC ? A. 80° — B. 90° — C. 100° — D. 110°'),
  q(MS, 'A9', 2, A1, 'Quel est le résultat de 5/8 ÷ 8/9 ? A. 45/64 — B. 45/8 — C. 40/72 — D. 5/9'),
  q(MS, '1.A1', 3, P2 + ' — Exercice 1 (Jeux olympiques d\'hiver)', 'Donner le nombre de médailles obtenues par la France en 2010.', 'Médailles de la France : 2002 : 11 ; 2006 : 9 ; 2010 : 11 ; 2014 : 15 ; 2018 : 15 ; 2022 : 14.'),
  q(MS, '1.A2', 3, P2 + ' — Exercice 1 (Jeux olympiques d\'hiver)', 'Calculer la moyenne des médailles obtenues par la France lors de ces 6 jeux olympiques.', 'Médailles de la France : 11 ; 9 ; 11 ; 15 ; 15 ; 14.'),
  q(MS, '1.A3', 3, P2 + ' — Exercice 1 (Jeux olympiques d\'hiver)', 'En 2002, la Norvège a obtenu 25 médailles, dont 13 médailles d\'or. Calculer le pourcentage de médailles d\'or par rapport au nombre total de ses médailles.'),
  q(MS, '1.B1', 4, P2 + ' — Exercice 1 (téléphérique)', 'Montrer que la différence d\'altitude HB est égale à 545 m.', 'Téléphérique de A à B, AB = 1 600 m ; altitude de A : 1 814 m ; altitude de B : 2 359 m ; A et H à la même altitude, triangle ABH rectangle en H.'),
  q(MS, '1.B2', 4, P2 + ' — Exercice 1 (téléphérique)', 'Pour respecter les normes de sécurité, l\'angle BAH doit être inférieur à 30°. Cette norme est-elle respectée ? Détailler la démarche.', 'AB = 1 600 m, HB = 545 m, triangle ABH rectangle en H.'),
  q(MS, '1.B3', 4, P2 + ' — Exercice 1 (téléphérique)', 'La vitesse du téléphérique est égale à 5 m/s. Quelle est la durée du trajet entre A et B ? Donner le résultat en minutes et secondes.', 'AB = 1 600 m.'),
  q(MS, '2.1', 4, P2 + ' — Exercice 2 (terrain et gazon)', 'Justifier que la longueur TM est égale à 9 m.', 'Terrain SMVU : STVU est un rectangle (UV = 27 m, SU = 12 m), S, T et M sont alignés, SM = 36 m, le triangle TMV est rectangle en T.'),
  q(MS, '2.2', 4, P2 + ' — Exercice 2 (terrain et gazon)', 'Montrer que la longueur MV est égale à 15 m.', 'TM = 9 m, TV = 12 m, triangle TMV rectangle en T.'),
  q(MS, '2.3', 4, P2 + ' — Exercice 2 (terrain et gazon)', 'On clôture le terrain SMVU avec du grillage en laissant une ouverture de 3 m pour le portail. Quelle longueur de grillage doit-on prévoir ?', 'SM = 36 m, MV = 15 m, UV = 27 m, SU = 12 m.'),
  q(MS, '2.4', 4, P2 + ' — Exercice 2 (terrain et gazon)', 'Montrer que la surface de la partie STVU recouverte de gazon est égale à 324 m².'),
  q(MS, '2.5', 5, P2 + ' — Exercice 2 (terrain et gazon)', 'Un rouleau de gazon déroulé est un rectangle de 4 m sur 2 m et coûte 86 €. On veut recouvrir le rectangle STVU (324 m²). Un budget de 3 500 € est-il suffisant ?'),
  q(MS, '3.1', 5, P2 + ' — Exercice 3 (programmes de calcul)', 'On choisit 4 comme nombre de départ. a. Montrer qu\'on obtient 40 avec le programme A. b. Quel résultat obtient-on avec le programme B ?', 'Programme A : choisir un nombre, lui ajouter 3, calculer le carré de la somme, soustraire 9. Programme B : choisir un nombre, lui ajouter 6, multiplier le résultat par le nombre de départ.'),
  q(MS, '3.2', 5, P2 + ' — Exercice 3 (programmes de calcul)', 'Dans un tableur, les nombres de départ sont en ligne 1 (à partir de B1) et le programme B en ligne 3. Quelle formule saisir en B3 pour l\'étirer vers la droite ?', 'Programme B : ajouter 6 au nombre de départ, puis multiplier par le nombre de départ.'),
  q(MS, '3.3', 5, P2 + ' — Exercice 3 (programmes de calcul)', 'f est la fonction qui à x associe le résultat du programme B (sa courbe est donnée). a. Déterminer graphiquement l\'image de −3 par f. b. Déterminer graphiquement les antécédents de −5 par f.', 'f(x) = (x + 6) × x.'),
  q(MS, '3.4', 5, P2 + ' — Exercice 3 (programmes de calcul)', 'Déterminer par le calcul tous les nombres permettant d\'obtenir 0 par le programme B.'),
  q(MS, '3.5', 5, P2 + ' — Exercice 3 (programmes de calcul)', 'a. Démontrer que (x + 3)(x + 3) = x² + 6x + 9. b. Montrer que les deux programmes donnent le même résultat quel que soit le nombre x choisi au départ.'),
  /* ───── Mathématiques ───── */
  q(M, 'A1', 2, A1, 'Donner une écriture du nombre 0,75 sous la forme d\'une fraction.'),
  q(M, 'A2', 2, A1, 'Calculer la somme −4,7 + 3,5.'),
  q(M, 'A3', 2, A1, 'Dans le tableau de proportionnalité (6 → 18 et 12 → a), combien vaut a ?'),
  q(M, 'A4', 2, A1, 'Un sac contient 10 boules rouges, 4 bleues et 6 vertes. On tire une boule au hasard. Quelle est la probabilité d\'obtenir une boule bleue ? A. 1/4 — B. 4/20 — C. 4/16 — D. 1/3'),
  q(M, 'A5', 2, A1, 'Quelle est la solution de l\'équation 10x + 16 = −64 ? A. 8 — B. −4,8 — C. −8 — D. −14'),
  q(M, 'A6', 2, A1, 'Quelle est la notation scientifique de 0,00458 ? A. 458 × 10⁻³ — B. 4,58 × 10³ — C. 4,58 × 10⁻³ — D. 458 × 10⁻⁵'),
  q(M, 'A7', 3, A1, 'Le diagramme circulaire donne la répartition des réponses de 24 élèves (le secteur « Réponse B » est un angle droit). Combien d\'élèves ont choisi la réponse B ?'),
  q(M, 'A8', 3, A1, 'Quel est le périmètre d\'un rectangle de 10 mm sur 5 mm ? A. 30 mm — B. 30 mm² — C. 50 mm — D. 50 mm²'),
  q(M, 'A9', 3, A1, 'Le triangle DEF est rectangle en E, avec DE = 6 cm, EF = 8 cm et DF = 10 cm. Quel est le cosinus de l\'angle EDF ? A. 4/5 — B. 3/5 — C. 5/3 — D. 4/3'),
  q(M, '1.1', 4, P2, 'Combien de médailles d\'or ont été obtenues par les Pays-Bas ?', 'Exercice 1 : tableau des médailles des Jeux paralympiques de Paris 2024. Pays-Bas : 27 or, 17 argent, 12 bronze. Australie : ? or, 17 argent, 28 bronze, 63 au total. Grande-Bretagne : 49 or, 44 argent, 31 bronze, 124 au total.'),
  q(M, '1.2', 4, P2, 'Calculer le nombre de médailles d\'or obtenues par l\'Australie (17 argent, 28 bronze, 63 au total).'),
  q(M, '1.3', 4, P2, 'Montrer que l\'affirmation est vraie : « Plus de 20 % des médailles obtenues par la Grande-Bretagne sont en bronze » (31 bronze sur 124 médailles).'),
  q(M, '1.4', 5, P2, 'a. Déterminer la médiane de la série des totaux de médailles des 9 pays : 220 ; 124 ; 105 ; 56 ; 89 ; 71 ; 82 ; 75 ; 63. Détailler la démarche. b. Interpréter ce résultat.'),
  q(M, '1.5', 5, P2, 'Le Brésil est passé de 20 médailles d\'argent (Tokyo 2021) à 26 (Paris 2024). Quel est le pourcentage d\'augmentation ?'),
  q(M, '2.1', 5, P2, 'Montrer que le triangle ABC est rectangle en A.', 'Exercice 2 : les droites (BD) et (CE) sont sécantes en A ; (BC) et (DE) sont parallèles ; AB = 6,4 cm ; AC = 4,8 cm ; AD = 4,8 cm ; BC = 8 cm.'),
  q(M, '2.2', 5, P2, 'Montrer que DE = 6 cm et AE = 3,6 cm.'),
  q(M, '2.3', 5, P2, 'Montrer que les angles ABC et ADE sont égaux. Détailler la démarche.'),
  q(M, '2.4', 5, P2, 'Montrer que les triangles ABC et ADE sont semblables.'),
  q(M, '2.5', 5, P2, 'Déterminer l\'aire du quadrilatère BCDE.'),
  q(M, '3.A', 6, P2, 'Partie A. Sur la courbe du volume d\'une boule en fonction de son rayon : 1. déterminer graphiquement l\'image de 3,6 ; 2. lire graphiquement le rayon d\'une boule de volume 660 cm³.', 'Exercice 3 : courbe représentative de la fonction qui donne le volume d\'une boule (en cm³) en fonction de son rayon (en cm).'),
  q(M, '3.B1', 6, P2, 'Montrer que le volume d\'une boule de rayon 2,5 cm, arrondi à l\'unité, est 65 cm³ (V = 4/3 × π × R³).', 'Partie B : on fabrique avec une imprimante 3D des boules pleines en plastique de rayon 2,5 cm.'),
  q(M, '3.B2', 6, P2, 'Avec une bobine de 1 000 cm³ de plastique, combien de boules peut-on fabriquer au maximum ?'),
  q(M, '3.B3', 6, P2, 'La masse volumique du plastique est 0,9 g/cm³. Calculer la masse d\'une boule.'),
  q(M, '4.1', 6, P2, 'Avec 112 bonbons à la fraise et 140 au caramel, tous utilisés, et des sachets tous identiques : peut-on constituer 16 sachets ?', 'Exercice 4 : chaque sachet contient le même nombre de bonbons à la fraise et le même nombre de bonbons au caramel ; tous les bonbons sont utilisés.'),
  q(M, '4.2', 6, P2, 'La décomposition en facteurs premiers de 112 est 2⁴ × 7. Quelle est celle de 140 ?'),
  q(M, '4.3', 6, P2, 'Quel nombre maximal de sachets peut-on constituer ? Quelle est alors la composition de chaque sachet ?'),
  /* ───── Sciences ───── */
  q(S, 'PC1', 2, PC, 'Citer deux grandeurs que les capteurs équipant les flotteurs profileurs peuvent mesurer.', 'Les flotteurs profileurs sont des robots qui mesurent et transmettent des données sur les océans.'),
  q(S, 'PC2', 2, PC, 'Parmi trois compositions (1 : 16 électrons, 17 protons, 18 neutrons ; 2 : 17 électrons, 17 protons, 18 neutrons ; 3 : 18 électrons, 17 protons, 18 neutrons), choisir celle de l\'ion chlorure Cl⁻. Justifier.'),
  q(S, 'PC3', 3, PC, 'À partir des expériences (eau pure : la lampe ne brille pas ; eau salée à 50 g/L : brille un peu ; à 100 g/L : brille beaucoup ; eau sucrée : ne brille pas), expliquer si ce sont les ions ou les molécules qui permettent le passage du courant. (2 lignes au moins)'),
  q(S, 'PC4', 3, PC, 'Donner le nom de l\'appareil qui mesure l\'intensité du courant électrique en ampère.'),
  q(S, 'PC5', 4, PC, 'D\'après le graphique de l\'intensité en fonction de la masse de sel dissous dans un litre d\'eau, quelle masse de sel correspond à une intensité de 0,5 A ?'),
  q(S, 'PC6', 4, PC, 'Le satellite parcourt environ 45 000 km pour faire le tour de la Terre à 7,5 km/s. Montrer par un calcul que le flotteur ne peut transmettre ses données qu\'une fois toutes les 6 000 s.', 'Le transfert a lieu quand le satellite passe à la verticale du flotteur.'),
  q(S, 'PC7', 4, PC, 'Expliquer alors l\'avantage d\'utiliser plusieurs satellites.'),
  q(S, 'SVT1', 5, SVT, 'À l\'aide de l\'introduction et du document 1, indiquer si l\'épisode de pluies violentes du 21 septembre 2025 (inondations à Cassis) relève de la météo ou du climat. Justifier.', '', ['Doc 1']),
  q(S, 'SVT2a', 7, SVT, 'Associer les parties du modèle (document 2B) à la réalité (document 2A) : A. l\'eau salée du cristallisoir, B. l\'eau douce récupérée dans le bécher, C. les glaçons ; 1. la pluie tombée au sol, 2. l\'air froid, 3. la mer.', 'Modèle : l\'eau salée chauffée s\'évapore, se condense sur un film plastique refroidi par des glaçons et tombe dans un bécher.', ['Doc 2A', 'Doc 2B']),
  q(S, 'SVT2b', 8, SVT, 'Avec les résultats des deux montages (eau à 15 °C pour V1, eau plus chaude pour V2), choisir les deux propositions exactes : A. V1 = V2 ; B. V1 < V2 ; C. V1 > V2 ; D. l\'hypothèse « plus la mer est chaude, plus il y a d\'évaporation » est correcte ; E. elle est fausse.', '', ['Doc 2B']),
  q(S, 'SVT3', 8, SVT, 'En utilisant les documents 2A, 2B et 3, montrer que le réchauffement climatique peut augmenter l\'importance des pluies des épisodes méditerranéens et favoriser les inondations. (3 lignes au moins)', '', ['Doc 2A', 'Doc 2B', 'Doc 3']),
  /* ───── Histoire-géographie et EMC ───── */
  q(H, 'G1', 3, GEO, 'Nommez l\'espace de faible densité présenté dans le document 1 et la région à laquelle il appartient. (réponse courte)', 'Document 1 : campagne publicitaire « Designed by Bourgogne » dans le métro parisien (2019), avec le Parc naturel régional du Morvan.', ['Doc G1']),
  q(H, 'G2', 3, GEO, 'Identifiez à qui s\'adresse cette affiche publicitaire. (réponse courte)', '', ['Doc G1']),
  q(H, 'G3', 3, GEO, 'Citez deux acteurs participant à la promotion de cet espace de faible densité. (réponse courte)', '', ['Doc G1']),
  q(H, 'G4', 3, GEO, 'Expliquez pourquoi l\'obtention d\'une Indication géographique protégée (IGP) est importante pour les producteurs de sapins Nordmann du Morvan. (deux éléments, 3 à 4 lignes)', 'Document 2 : article sur le projet d\'IGP « Sapins de Noël du Morvan » (2024).', ['Doc G2']),
  q(H, 'G5', 3, GEO, 'Montrez que les espaces de faible densité disposent de nombreux atouts qui les rendent attractifs. (4 à 5 lignes, documents 1 et 2)', '', ['Doc G1', 'Doc G2']),
  q(H, 'H1', 4, HIS, 'Développement construit (au moins 30 lignes) : présentez les caractéristiques du régime de Vichy et expliquez comment la Résistance a lutté pour rétablir la République. Mots utiles : anti-démocratique, antisémitisme, collaboration, valeurs de la Résistance, Libération.'),
  q(H, 'H2', 7, HIS, 'Repères (annexe) : a) datez la victoire du Front populaire, l\'arrivée de Hitler au pouvoir comme chancelier et la révolution russe ; b) indiquez la période de la Première Guerre mondiale ; c) indiquez et datez un événement important de la Seconde Guerre mondiale.', '', ['Annexe']),
  q(H, 'E1', 6, EMC, 'Identifiez l\'action mise en place par le gouvernement pour favoriser l\'engagement citoyen. (réponse courte)', 'Document 1 : communiqué du ministère sur la plateforme JeVeuxAider.gouv.fr (bénévolat). Document 2 : article 2 de la Constitution de 1958 (devise et principe de la République).', ['Doc E1']),
  q(H, 'E2', 6, EMC, 'Relevez deux objectifs qui peuvent motiver les jeunes à s\'engager. (réponse courte)', '', ['Doc E1']),
  q(H, 'E3', 6, EMC, 'Indiquez à quelle valeur de la devise de la République correspond l\'expression « Je veux aider ». (réponse courte)', '', ['Doc E1', 'Doc E2']),
  q(H, 'E4', 6, EMC, 'Expliquez comment l\'engagement bénévole permet de faire vivre les valeurs de la République. (2 à 3 lignes)', '', ['Doc E1', 'Doc E2']),
  q(H, 'E5', 6, EMC, 'Rédigez une lettre de motivation de 6 à 8 lignes pour vous engager via JeVeuxAider.gouv pendant les vacances : présentez un domaine d\'action et au moins une idée concrète, en montrant comment vous ferez vivre les valeurs de la République. (Ne pas signer.)', '', ['Doc E1', 'Doc E2']),
  /* ───── Français : compréhension et grammaire ───── */
  q(F, '1', 4, COMP, 'Donnez un titre à chacune des quatre parties du texte : lignes 1 à 17 ; lignes 18 à 32 ; lignes 33 à 36 ; ligne 37.', TXT, ['Texte']),
  q(F, '2', 4, COMP, 'Lignes 1 à 17 : quel sentiment ou quelle émotion éprouve le narrateur ? Justifiez par deux citations du texte.', '', ['Texte']),
  q(F, '3', 4, COMP, 'Lignes 14 à 20 : comment le narrateur rend-il compte de son inquiétude ? Deux éléments de réponse, chacun appuyé sur l\'identification et l\'analyse d\'un procédé d\'écriture.', '', ['Texte']),
  q(F, '4', 4, COMP, 'Lignes 20 à 32 : que fait le narrateur pour se rassurer ? Deux éléments, justifiés chacun par une citation.', '', ['Texte']),
  q(F, '5', 4, COMP, 'Comment le narrateur, tout au long du texte, parvient-il à entretenir le doute sur la présence d\'un ennemi ? Trois éléments justifiés par des citations.', '', ['Texte']),
  q(F, '6', 4, COMP, 'Texte et image : dans quelle mesure le photogramme du film Les Sentiers de la gloire (Stanley Kubrick, 1957) peut-il illustrer le texte ? Deux arguments au moins, justifiés par le texte et l\'image.', '', ['Texte', 'Image']),
  q(F, '7', 5, GRAM, '« Mais si… J\'entends comme un bruit d\'herbe froissée… On s\'approche en rampant… » a) Recopiez les verbes conjugués et indiquez leur mode et leur temps. b) Quelle est la valeur de ce temps ?', '', ['Texte']),
  q(F, '8', 5, GRAM, '« Les autres peuvent venir, je les attends, prêt à tirer… » Pour le mot « les » (dans « je les attends ») : a) quelle est sa classe grammaticale ? b) quelle est sa fonction ?', '', ['Texte']),
  q(F, '9', 5, GRAM, '« cet ennemi invisible » : a) identifiez et nommez les trois éléments qui composent le mot « invisible » ; b) expliquez son sens et donnez un mot de la même famille.', '', ['Texte']),
  q(F, '10', 5, GRAM, 'Réécrivez en remplaçant « je » par « nous » : « je les attends, prêt à tirer… et c\'est alors que concentrant toute mon attention sur mon index placé sur la gâchette, c\'est alors que je me rends compte que ma main tremble nerveusement et que ce bruit d\'herbe foulée, que je prenais pour l\'approche de deux ou trois Allemands rampant imperceptiblement vers moi, était causé par la pointe de ma baïonnette ».', '', ['Texte']),
  /* ───── Français : rédaction ───── */
  q(R, 'IMAG', 2, 'Rédaction (au choix) — sujet d\'imagination', '« Quand je rentrai au campement, avant le lever du jour, les hommes me dirent : — Dis donc, caporal, tu nous as fait une belle peur, cette nuit. Qu\'est-ce qui t\'est arrivé ? » Le narrateur leur fait le récit de sa nuit en masquant sa peur et en se présentant sous un jour héroïque. Racontez cette scène (dialogues possibles, 35 lignes au moins).', TXT),
  q(R, 'REFL', 2, 'Rédaction (au choix) — sujet de réflexion', 'Qu\'apporte au lecteur ou au spectateur la découverte d\'œuvres qui se déroulent à une autre époque ? Développement argumenté et organisé, avec des exemples de vos lectures et de votre culture (cinéma, peinture, bande dessinée…). 30 lignes au moins.')
 ],
 autres: [
  ['FR', 'Amérique du Nord', 'Compréhension et grammaire', U + 'francais-grammaire-et-competences-linguistiques-comprehension-et.pdf'],
  ['FR', 'Amérique du Nord', 'Rédaction', U + 'francais-redaction-serie-generale-516983.pdf'],
  ['FR', 'Asie', 'Compréhension et grammaire', U + 'francais-grammaire-et-competences-linguistiques-comprehension-et_0.pdf'],
  ['FR', 'Asie', 'Rédaction', U + 'francais-redaction-serie-generale-517550.pdf'],
  ['FR', 'Étranger (groupe 1)', 'Compréhension et grammaire', U + 'francais-grammaire-et-competences-linguistiques-comprehension-et_1.pdf'],
  ['FR', 'Étranger (groupe 1)', 'Rédaction', U + 'francais-redaction-serie-generale-518129.pdf'],
  ['FR', 'Métropole', 'Texte de la dictée', U + 'francais-dictee-serie-generale-518393.pdf'],
  ['MATH', 'Amérique du Nord', 'Sujet complet', U + 'mathematiques-serie-generale-516986.pdf'],
  ['MATH', 'Métropole, Antilles-Guyane — septembre', 'Corrigé (APMEP)', 'https://www.apmep.fr/IMG/pdf/DNB_corrige_metropole_antilles_guyane_10-09-2026_FB.pdf'],
  ['MATH', 'Polynésie — septembre', 'Sujet complet (transcription APMEP)', 'https://www.apmep.fr/IMG/pdf/DNB_generale_Sujet_2026-09-07_polynesie-FB.pdf'],
  ['MATH', 'Polynésie — septembre', 'Corrigé (APMEP)', 'https://www.apmep.fr/IMG/pdf/DNB_corrige_polynesie_07-09-2026_FB.pdf'],
  ['MATH', 'Antilles-Guyane', 'Sujet complet', U + 'mathematiques-serie-generale-518657.pdf'],
  ['MATH', 'Asie', 'Sujet complet', U + 'mathematiques-serie-generale-517553.pdf'],
  ['MATH', 'Étranger (groupe 1)', 'Sujet complet', U + 'mathematiques-serie-generale-518132.pdf'],
  ['HG', 'Amérique du Nord', 'Sujet complet', U + 'histoire-geographie-enseignement-moral-et-civique-serie-generale.pdf'],
  ['HG', 'Antilles-Guyane', 'Sujet complet', U + 'histoire-geographie-enseignement-moral-et-civique-serie-generale_3.pdf'],
  ['HG', 'Asie', 'Sujet complet', U + 'histoire-geographie-enseignement-moral-et-civique-serie-generale_0.pdf'],
  ['HG', 'Étranger (groupe 1)', 'Sujet complet', U + 'histoire-geographie-enseignement-moral-et-civique-serie-generale_1.pdf'],
  ['SCI', 'Amérique du Nord', 'Physique-chimie et SVT', U + 'sciences-serie-generale-517070.pdf'],
  ['SCI', 'Asie', 'SVT et technologie', U + 'sciences-serie-generale-517688.pdf'],
  ['SCI', 'Étranger (groupe 1)', 'Physique-chimie et SVT', U + 'sciences-serie-generale-518135.pdf']
 ]
};
})();
