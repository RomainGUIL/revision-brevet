/* VIDÉOS DE COURS — vidéos YouTube intégrées (lecteur youtube-nocookie : rien n'est chargé avant le clic sur « Lire »).
   Aucune vidéo ni capture d'écran n'est copiée dans l'application : la vidéo reste sur la chaîne de son auteur, qui garde ses vues.
   VIDEOS : id de la notion -> [ [identifiant YouTube, titre, auteur, début en secondes (0 = depuis le début)], … ]
            Liens relevés dans les fiches de cours de 3e d'Yvan Monka (maths-et-tiques.fr : « Tout le cours en vidéo » et une vidéo courte par méthode) ;
            titres vérifiés auprès de YouTube le 26 novembre 2026. Le cours complet est placé en premier, puis les vidéos de méthode.
            Autres matières : vidéos choisies une à une sur des chaînes éducatives (Les Bons Profs, Lumni/Lelivrescolai, SchoolMouv, Paul Olivier…),
            titre et chaîne vérifiés auprès de YouTube ; seules les vidéos dont l'auteur autorise l'intégration sont gardées.
   VIDEO_CHAINES : matière -> chaînes conseillées pour la recherche (quand aucune vidéo n'est encore listée pour une notion).
   Chaque élève peut ajouter ses propres « passages » (un moment précis de la vidéo + une note) : ils sont enregistrés dans sa progression. */
window.VIDEOS = {
  "m-pythagore": [
    ["QYM86GzWWG8", "LE COURS : Le théorème de Pythagore - Quatrième", "Yvan Monka", 0],
    ["M9sceJ8gzNc", "Appliquer le théorème de Pythagore pour calculer une longueur (1) - Quatrième", "Yvan Monka", 0],
    ["9CIh6GGVu_w", "Appliquer le théorème de Pythagore pour calculer une longueur (2) - Quatrième", "Yvan Monka", 0],
    ["puXyHcU5Awg", "Appliquer l'égalité de Pythagore pour vérifier si un triangle est rectangle (1) - Quatrième", "Yvan Monka", 0]
  ],
  "m-arith": [
    ["al9oHwrlTNo", "LE COURS : Arithmétique - Quatrième/Troisième", "Yvan Monka", 0],
    ["sSgsrHMyFrI", "Déterminer les diviseurs d'un nombre - Troisième", "Yvan Monka", 0],
    ["N1gY8G_Y5k4", "Déterminer les nombres premiers compris entre 20 et 50 - Quatrième", "Yvan Monka", 0],
    ["g9PLLhnCv88", "Reconnaître un nombre premier - Quatrième", "Yvan Monka", 0],
    ["RBE2wPIKagI", "Décomposer un nombre en un produit de facteurs premiers", "Yvan Monka", 0],
    ["QoRWa45dQig", "Résoudre un problème de divisibilité - Troisième", "Yvan Monka", 0],
    ["qZaTliAWkA0", "Rendre une fraction irréductible - Troisième", "Yvan Monka", 0]
  ],
  "m-fractions": [
    ["a0Qb812W75c", "LE COURS : Les fractions - Quatrième - Troisième", "Yvan Monka", 0],
    ["nsc675xcjPc", "Effectuer des additions et soustractions de fractions - avec relatifs (2) - Quatrième", "Yvan Monka", 0],
    ["7_hZWOoMBSA", "Effectuer des divisions de fractions - Quatrième", "Yvan Monka", 0],
    ["Z86gfJOKgBg", "Effectuer des calculs de fractions (1) - Troisième", "Yvan Monka", 0],
    ["1yV5scwCwvg", "Effectuer des calculs de fractions (2) - Troisième", "Yvan Monka", 0]
  ],
  "m-puissances": [
    ["IxCzv5FPJ3s", "LE COURS : Les puissances - Quatrième - Troisième", "Yvan Monka", 0],
    ["IKmReDkNGp8", "Effectuer des calculs de puissances (1) - Troisième", "Yvan Monka", 0],
    ["4CEYTrvUP0I", "Calculer les puissances avec les nombres relatifs - Quatrième", "Yvan Monka", 0],
    ["5miQxq30zhY", "Utiliser les puissances d'exposant négatif - Troisième", "Yvan Monka", 0],
    ["_iwHYbuZ4N8", "Effectuer des calculs de puissances (2) - Troisième", "Yvan Monka", 0],
    ["tzhNCpLRtCY", "Ecrire un nombre sous forme scientifique - Quatrième", "Yvan Monka", 0]
  ],
  "m-relatifs": [
    ["3rXse_lbAKk", "Revoir les calculs sur les nombres relatifs - Troisième", "Yvan Monka", 0],
    ["p_-4EYjsOiA", "Effectuer des calculs avec les nombres relatifs - Quatrième", "Yvan Monka", 0]
  ],
  "m-litteral": [
    ["F78Sm4HCHxA", "LE COURS : Développements - Troisième", "Yvan Monka", 0],
    ["JVnzqtfXfl4", "LE COURS : Factorisations - Troisième", "Yvan Monka", 0],
    ["RuWyHq2sABE", "Développer en utilisant la distributivité - Troisième", "Yvan Monka", 0],
    ["YS-3JI_z2f0", "Développer en utilisant la double distributivité (1) - Troisième", "Yvan Monka", 0],
    ["1EPOmbvoAlU", "Développer en utilisant la double distributivité (2) - Troisième", "Yvan Monka", 0],
    ["6j0oMQlaBYg", "Développer à l'aide de l'identité remarquable (a-b)(a+b)=a²-b² - Troisième", "Yvan Monka", 0],
    ["FTi9WOQsq3w", "Forme factorisée  VS  forme développée - Troisième - Seconde", "Yvan Monka", 0],
    ["r3AzqvgLcI8", "Factoriser en reconnaissant un facteur commun (1) - Troisième", "Yvan Monka", 0],
    ["5dCsR85qd3k", "Factoriser en reconnaissant un facteur commun (2) - Troisième", "Yvan Monka", 0],
    ["VWKNW4aLeG8", "Factoriser à l'aide de l'identité remarquable a²-b²=(a-b)(a+b)", "Yvan Monka", 0],
    ["91ZSBiadxrA", "Factoriser : a²-b²  VS  facteur commun - Troisième", "Yvan Monka", 0],
    ["nLRRUMRyfZg", "Factoriser en utilisant les identités remarquables (2) - Troisième", "Yvan Monka", 0]
  ],
  "m-equations": [
    ["WoTpA2RyuVU", "LE COURS : Les équations - Troisième - Seconde", "Yvan Monka", 0],
    ["PLuSPM6rJKI", "Vérifier si un nombre est solution d'une équation - Quatrième", "Yvan Monka", 0],
    ["quzC5C3a9jM", "Résoudre une équation (1) - Troisième", "Yvan Monka", 0],
    ["APj1WPPNUgo", "Résoudre une équation-produit - Troisième", "Yvan Monka", 0],
    ["VNGFmMt1W3Y", "Résoudre une équation du type x² = a - Troisième", "Yvan Monka", 0],
    ["flObKE_CyHw", "Mettre un problème en équation (2) - Troisième", "Yvan Monka", 0]
  ],
  "m-aires": [
    ["Wsv2pp5Ytx8", "LE COURS : Espace - Troisième", "Yvan Monka", 0],
    ["nnXfRWe4WDE", "Convertir les unités de volume - Sixième - Cinquième", "Yvan Monka", 0],
    ["kMssaNRPXz8", "Calculer le volume d'un cône - Quatrième", "Yvan Monka", 0],
    ["YQF7CBY-uEk", "Calculer l'aire et le volume d'une boule - Troisième", "Yvan Monka", 0],
    ["cNi_4U6tFWQ", "Se repérer sur la sphère - Troisième", "Yvan Monka", 0],
    ["hNj4ySy-NaU", "Dessiner en vraie grandeur la section d'un solide - Troisième", "Yvan Monka", 0],
    ["NY75MafJJ3Y", "Calculer une longueur dans un solide - Troisième", "Yvan Monka", 0]
  ],
  "m-fonctions": [
    ["E4SY8_L-DTA", "LE COURS : Notion de fonction - Troisième - Seconde", "Yvan Monka", 0],
    ["n5_pRx4ozIg", "LE COURS : Fonctions affines - Troisième - Seconde", "Yvan Monka", 0],
    ["XOwoyupaPx0", "Résoudre un problème à l'aide des fonctions affines - Troisième", "Yvan Monka", 0],
    ["r5f6kS-8ePM", "Reconnaître l'expression d'une fonction affine - Troisième", "Yvan Monka", 0],
    ["OQ37ZFZnqZg", "Représenter une fonction affine (2 points) - Troisième", "Yvan Monka", 0],
    ["7xyYABOyKjM", "EXERCICE : Représenter une fonction affine (2 points) - Troisième", "Yvan Monka", 0],
    ["KR8AgLUngeg", "Vérifier si un point appartient à une droite (fonction affine) - Troisième", "Yvan Monka", 0],
    ["E0NTyDRqWfM", "Déterminer graphiquement l'expression d'une fonction affine - Troisième", "Yvan Monka", 0],
    ["bgySp9gT8kA", "Déterminer graphiquement une fonction linéaire - Troisième", "Yvan Monka", 0],
    ["tEiuCP_oekY", "Représenter une fonction affine (coefficients) - Troisième", "Yvan Monka", 0],
    ["q68CLk2CNik", "Représenter une fonction affine (coefficient=fraction) - Troisième - Seconde", "Yvan Monka", 0],
    ["cXl6snfEJbg", "Déterminer une fonction affine par 2 nombres et leurs images - Troisième", "Yvan Monka", 0],
    ["02mDFbESIbk", "Résoudre un problème à l'aide d'une fonction - Troisième", "Yvan Monka", 0],
    ["BHrBGehewi0", "Compléter un tableau de valeurs - Troisième", "Yvan Monka", 0],
    ["EOS5bSPTZjg", "Déterminer une image et un antécédent dans un tableau - Troisième", "Yvan Monka", 0],
    ["FjqPwHS7vE8", "Calculer une image par une fonction - Troisième", "Yvan Monka", 0],
    ["0NakIDu5dQU", "Calculer un antécédent par une fonction - Troisième", "Yvan Monka", 0],
    ["xHJNdrhzY4Q", "Représenter graphiquement une fonction - Troisième", "Yvan Monka", 0],
    ["gQUt5y8LFKk", "Lire graphiquement une image et un antécédent - Troisième", "Yvan Monka", 0]
  ],
  "m-proba": [
    ["CBtj0nLx-N4", "LE COURS : Probabilités - Troisième", "Yvan Monka", 0],
    ["ithQHSY9Z-E", "Comprendre la notion de probabilité - Quatrième", "Yvan Monka", 0],
    ["d6Co0q01QH0", "Calculer une probabilité - Troisième - Seconde", "Yvan Monka", 0],
    ["5DGQ-49xzgI", "Calculer une probabilité à l'aide d'un tableau à double entrée (2 épreuves) - Troisième", "Yvan Monka", 0]
  ],
  "m-proportion": [
    ["1UV378tA_Hg", "LE COURS : Pourcentages - Troisième", "Yvan Monka", 0],
    ["qllXnid2UsE", "EXERCICE : Appliquer la règle de la 4e proportionnelle - Quatrième", "Yvan Monka", 0],
    ["Qd6FDygCqDI", "Résoudre un problème de proportionnalité - Troisième", "Yvan Monka", 0],
    ["Ce6E56gsbY0", "Appliquer un pourcentage - Sixième", "Yvan Monka", 0],
    ["-5QmcMuzy5I", "Calculer un coefficient multiplicateur (taux d'évolution) - Seconde", "Yvan Monka", 0],
    ["c2s_Fta0jCo", "Effectuer un calcul de pourcentage - Troisième", "Yvan Monka", 0],
    ["_HXPkDRYCYA", "Résoudre un problème de pourcentages - Troisième", "Yvan Monka", 0]
  ],
  "m-stats": [
    ["-7Db42jJRuo", "LE COURS : Statistiques - Troisième", "Yvan Monka", 0],
    ["h0urYAnMUNI", "Calculer une moyenne - Cinquième", "Yvan Monka", 0],
    ["U1NamiLxBaI", "Calculer une moyenne pondérée - Quatrième", "Yvan Monka", 0],
    ["tf9fFDacKAQ", "Déterminer une MÉDIANE dans une liste de valeurs - Quatrième", "Yvan Monka", 0],
    ["lv9ZJ8dGn54", "Déterminer une MÉDIANE dans un tableau - Quatrième", "Yvan Monka", 0],
    ["msDPkgW2nhw", "Déterminer une MÉDIANE dans un diagramme - Quatrième", "Yvan Monka", 0],
    ["JicN3egTNPg", "Calculer une étendue - Troisième", "Yvan Monka", 0],
    ["Lv3qvDjW6_Q", "EXERCICE : Calculer une étendue et une moyenne pondérée - Troisième", "Yvan Monka", 0],
    ["aO3pb-FEsbk", "Calculer une moyenne, une médiane, une étendue (1) - Troisième", "Yvan Monka", 0],
    ["AcSxB_wedkU", "Calculer une moyenne, une médiane, une étendue (2) - Troisième", "Yvan Monka", 0],
    ["GWDDay-mdVA", "Calculer des fréquences - Troisième - Seconde", "Yvan Monka", 0],
    ["BJMLHFmTMcE", "Construire un histogramme - Troisième", "Yvan Monka", 0]
  ],
  "m-thales": [
    ["puuHhlf0jAQ", "LE COURS : Théorème de Thalès - Troisième", "Yvan Monka", 0],
    ["zP16D2Zrv1A", "Calculer une longueur à l'aide du théorème de Thalès (1) - Quatrième", "Yvan Monka", 0],
    ["cq3wBbXYB4A", "Appliquer le théorème de Thalès (2) - Troisième", "Yvan Monka", 0],
    ["uaPicwUSQz0", "Appliquer la réciproque du théorème de Thalès - Troisième", "Yvan Monka", 0],
    ["ovlhagzONlw", "Démontrer que deux droites ne sont pas parallèles (Thalès) - Troisième", "Yvan Monka", 0]
  ],
  "m-semblables": [
    ["38DTCmRRvUs", "LE COURS : Triangles semblables - Troisième", "Yvan Monka", 0],
    ["rM73EdeggJM", "LE COURS : Les transformations Partie 2 (Homothéties) - Troisième", "Yvan Monka", 0],
    ["TAeQhd1r3QI", "Démontrer que deux triangles sont semblables (angles) - Troisième", "Yvan Monka", 0],
    ["LoYKBLIrCdY", "Démontrer que deux triangles sont semblables (longueurs côtés) - Troisième", "Yvan Monka", 0],
    ["h0tnW4JqQjQ", "Reconnaître et utiliser des triangles semblables - Troisième", "Yvan Monka", 0],
    ["F3SuRBTkaGM", "Utiliser des triangles semblables (1) - Troisième", "Yvan Monka", 0],
    ["0tB0jmrMaLc", "EXERCICE : Démontrer que des triangles sont semblables (2) - Troisième", "Yvan Monka", 0],
    ["chTB8q0cY9Q", "Utiliser des triangles semblables (2) - Troisième", "Yvan Monka", 0],
    ["JXuf4rj_iXA", "Reconnaitre une image par une HOMOTHÉTIE - Troisième", "Yvan Monka", 0],
    ["eU4tRPjQqFs", "Utiliser les homothéties - Troisième", "Yvan Monka", 0],
    ["BNgjzubShAo", "Construire l'image d'un point par une homothétie - Troisième", "Yvan Monka", 0],
    ["4H0YCqT93PE", "Construire l'image d'une figure par une homothétie - Troisième", "Yvan Monka", 0]
  ],
  "m-transfo": [
    ["4hACSwA1cn4", "LE COURS : Les transformations Partie 1 - Troisième", "Yvan Monka", 0],
    ["rM73EdeggJM", "LE COURS : Les transformations Partie 2 (Homothéties) - Troisième", "Yvan Monka", 0],
    ["sRcgsiPeIq4", "Construire le symétrique d'une figure (symétrie axiale) - Sixième", "Yvan Monka", 0],
    ["gQZIWxzOfaE", "Construire l'image d'une figure par une symétrie centrale (1) - Cinquième", "Yvan Monka", 0],
    ["YzG5ZP9Kp6k", "Construire l'image d'un point par une translation - Quatrième/Troisième", "Yvan Monka", 0],
    ["chYUBSVEoFo", "Construire l'image d'une figure par une translation (1) - Quatrième/Troisième", "Yvan Monka", 0],
    ["OVxRkeu8gTc", "Reconnaître une transformation - Troisième", "Yvan Monka", 0],
    ["aiJ0J3x6UcQ", "Reconnaître l'image d'une figure par une rotation - Troisième", "Yvan Monka", 0],
    ["_lr-qTQVtCg", "Construire l'image d'une figure par une rotation - Troisième", "Yvan Monka", 0],
    ["xd_-KzMmjwI", "Construire l'image d'un point par une rotation - Troisième", "Yvan Monka", 0],
    ["JXuf4rj_iXA", "Reconnaitre une image par une HOMOTHÉTIE - Troisième", "Yvan Monka", 0],
    ["eU4tRPjQqFs", "Utiliser les homothéties - Troisième", "Yvan Monka", 0],
    ["BNgjzubShAo", "Construire l'image d'un point par une homothétie - Troisième", "Yvan Monka", 0],
    ["4H0YCqT93PE", "Construire l'image d'une figure par une homothétie - Troisième", "Yvan Monka", 0]
  ],
  "m-trigo": [
    ["DfgUYXB5_jg", "LE COURS : Trigonométrie - Troisième", "Yvan Monka", 0],
    ["EQk7WyojUgY", "Calculer un angle à l'aide du cosinus (1) - Quatrième", "Yvan Monka", 0],
    ["8MQ0ecvoSOc", "Calculer une longueur à l'aide du cosinus (1) - Quatrième", "Yvan Monka", 0],
    ["XGnTdigL8fg", "Ecrire les formules de trigonométrie (cos, sin, tan) - Troisième", "Yvan Monka", 0],
    ["md7hgVVKVI0", "Calculer un angle à l'aide de cosinus, sinus ou tangente (1) - Troisième", "Yvan Monka", 0],
    ["Cm9R1l0CSLo", "Calculer un angle à l'aide de cosinus, sinus ou tangente (2) - Troisième", "Yvan Monka", 0],
    ["BscM5Iti3zI", "Calculer une longueur à l'aide de cosinus, sinus ou tangente (1) - Troisième", "Yvan Monka", 0],
    ["FczJ1GvpD3w", "Calculer une longueur à l'aide de cosinus, sinus ou tangente (2) - Troisième", "Yvan Monka", 0]
  ],
  "m-conversions": [
    ["nnXfRWe4WDE", "Convertir les unités de volume - Sixième - Cinquième", "Yvan Monka", 0]
  ],
  "fr-repondre": [
    ["AoWXLAhlLDE", "Brevet : répondre à des questions sur un texte - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["S6wW_aE2pQY", "Réussir les questions d'interprétation ! Brevet de Français 2026 avec Hatier et La Boîte à Bac", "La Boîte à Bac", 0]
  ],
  "fr-citer": [
    ["AoWXLAhlLDE", "Brevet : répondre à des questions sur un texte - Français - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-narrateur": [
    ["oSf3lspNncE", "Auteur, narrateur, personnages - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["EZmasa4wqhs", "Le point de vue : omniscient, externe ou interne ? - Français Première - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-procedes": [
    ["sI5n9qUIR4s", "Comparaisons et métaphores - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["13nS9zxW4oA", "Les figures de style - Français - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-registres": [
    ["sI4KGTea4pQ", "Genres et registres - Francais 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-image": [
    ["rdmuCOHo9gM", "Analyser une photo (brevet) - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["URY26jciHEE", "Étude de l'image : sa fonction argumentative - Français 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["N3bCmgnJuLs", "Réussir à confronter le texte et l'image ! Brevet de Français 2026 avec Hatier et La Boîte à Bac", "La Boîte à Bac", 0]
  ],
  "fr-cadrage": [
    ["H0FhD0VEcCE", "\"Plongée - Contre Plongée\" par Orange / Les Leçons de Cinéma", "ATELIER VIDÉO COUTEAUX", 0]
  ],
  "fr-imagination": [
    ["EtPQEor0W-E", "Brevet : méthodologie du sujet d'invention - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["nL8B89hjn-8", "Expression écrite : l'écrit narratif (sujet d'imagination) - Français 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["8Twey9AG1XA", "Réussir le sujet d'imagination en 6 étapes ! Brevet de Français 2026 avec Hatier et La Boîte à Bac", "La Boîte à Bac", 0]
  ],
  "fr-reflexion": [
    ["EjRyJCk9Vks", "Brevet : méthodologie du sujet de réflexion - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["LHTfFSUVviE", "Méthodologie du sujet d'argumentation - Français - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["nGrUYe5-fEc", "Expression écrite : l'argumentation - Construire un paragraphe - Français 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-connecteurs": [
    ["ERO6AOUcK_U", "CONNECTEURS LOGIQUES : pour être CONNECTÉ à son CORRECTEUR !", "Le français c'est clair", 0]
  ],
  "fr-dialogue": [
    ["ClBWmmhanpw", "Présenter un dialogue : la ponctuation", "Mes cours de français", 0]
  ],
  "fr-classes": [
    ["npDXLK_LZcE", "Les classes de mot - Français - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-fonctions": [
    ["G5rMwKbEPIU", "Sujet et attribut du sujet - Français - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["IP98v7BcZGQ", "Les Fonctions : comment les identifier ?", "Un Cours de 5 Minutes", 0]
  ],
  "fr-temps": [
    ["wtcdNq0Vf1Q", "Les valeurs du présent, du passé simple, de l'imparfait et du futur", "SchoolMouv", 0],
    ["HlmkAlJ_5nI", "LES VALEURS DE L'IMPARFAIT ET DU PASSÉ SIMPLE.", "La Classe de Fleur", 0]
  ],
  "fr-modes": [
    ["oOi3v8MofXY", "Valeur des modes : subjonctif, conditionnel - Français - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["k-h8BB9cqgw", "Le subjonctif - Français 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["FyK5RGJq_Jc", "Le conditionnel - Français 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-formation": [
    ["t2C9rv7En0w", "La formation et l'origine des mots - Français - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-propositions": [
    ["bnHoA9jDF30", "Les propositions - Français - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["PqUeNv37AhE", "Propositions subordonnées circonstancielles - Français 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-reecriture": [
    ["OSz8I3QuXs0", "Brevet : méthodologie de la réécriture - Français - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-accords-pp": [
    ["PYLSUSeEND0", "L'accord du participe passé : être et avoir - Français 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["1InMhOJd74g", "L'accord du participe passé : cas particuliers - Français 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-homophones": [
    ["f5o8FE2Diws", "Cours de français sur les homophones grammaticaux a/à et on/ont", "digiSchool Orientation", 0],
    ["zoFrfXL3juY", "Truc de pro — Les homophones « c’est/ces/s’est/ses » | Français | Alloprof", "Alloprof", 0],
    ["vcsDjChFTEY", "Brevet : méthodologie de la dictée - Français - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "fr-accords-verbe": [
    ["rTXQA4PXMZs", "Les accords sujet / verbe - Français - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "m-vitesse": [
    ["1t6fCpwVT6o", "Effectuer des calculs de vitesse - Quatrième", "Yvan Monka", 0],
    ["VaWXu2Dmrbo", "Calculer : vitesse, distance, temps 🎯 Exercice Brevet | 3e | Physique Chimie", "Paul Olivier", 0]
  ],
  "m-angles": [
    ["OHGq5bqx11A", "LE COURS : Angles alternes-internes et correspondants - Cinquième", "Yvan Monka", 0],
    ["v7XmtQhOP9I", "Utiliser les angles alternes-internes - Cinquième", "Yvan Monka", 0]
  ],
  "m-tableur": [
    ["o5J1_Rf8D7I", "Utiliser le tableur en statistiques - Quatrième", "Yvan Monka", 0],
    ["DOCZuKZPVm0", "Programme de calcul et TABLEUR - 3eme - Brevet", "Yves Le Coadou - Objectif Maths", 0]
  ],
  "m-scratch": [
    ["7zL-41sUGnM", "SCRATCH au BREVET", "Yvan Monka", 0],
    ["nBTXFN5J0-w", "Prépare ton BREVET : Equations - Scratch", "Yvan Monka", 0]
  ],
  "h-1gm": [
    ["Ldd8Kkw5rSo", "La Première Guerre mondiale - Partie 1 - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["D_sgQZbEnxE", "La Première Guerre mondiale - Partie 2 - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["5igVAMAGs70", "Civils & militaires dans la Première Guerre mondiale - Histoire-géo - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-totalitarismes": [
    ["nKnr9Xm96SA", "Les révolutions russes - Partie 1 - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["ECcDacSK_4k", "Les caractéristiques du regime nazi - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["q4CJRflxg2g", "3° - Si on révisait ? Les régimes totalitaires", "La Classe d'Histoire", 0]
  ],
  "h-2gm": [
    ["GAEvuUlwgX0", "La Seconde Guerre mondiale - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["oawamfnkt5c", "La Seconde Guerre mondiale - Chronologie - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["Z2-kAvbOqDw", "Seconde Guerre mondiale : guerre d'anéantissement - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-vichy": [
    ["CPJCFjHkYgI", "La défaite de 1940 et le regime Vichy - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["V2zMVSKjntM", "France défaite et occupée : Vichy, collaboration, résistance - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-front-pop": [
    ["oBWzkpCgSlI", "Cours d'histoire de troisième, leçon 35 : Le Front populaire", "Pierre de Laubier", 0]
  ],
  "h-guerre-froide": [
    ["r1pFe2Yg8Hc", "La Guerre froide - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["gvY6nL_wnag", "La Guerre froide - L'exemple de l'Allemagne et de Berlin - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["SZdncx-ghxM", "Un monde bipolaire au temps de la Guerre froide - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-decolonisation": [
    ["GpELbnb-7Zk", "Revendications et indépendance des colonies - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["OpLItaRv2nE", "Indépendances et construction de nouveaux États - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-europe": [
    ["T9_PmSPOQJM", "La construction européenne - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["XvsiP7qN10w", "Affirmation et mise en œuvre du projet européen - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-ve-republique": [
    ["Wq09qVsJ6SE", "Les années de Gaulle - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["qX9MYS74AG0", "La Ve Republique (république gaullienne, alternance, cohabitation) - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["geYIX-7lgbE", "Femmes et hommes des années 1950-1980 : enjeux sociaux, culturels - Histoire - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "h-developpement": [
    ["bNAhL2TvU8A", "Comment faire un développement construit ?", "digiSchool Collège", 0],
    ["NhZK2svY63A", "Développement construit en 3e : LA méthode pour réussir ! 📝", "Histoire d’une prof 🌍 ", 0]
  ],
  "g-aires-urbaines": [
    ["E4Q-M9giLzI", "Les aires urbaines - Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "g-faible-densite": [
    ["3PbSqZeZo5M", "Les espaces de faible densité - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["Rsd9Cp0jsLw", "Les espaces de faible densité et leurs atouts (Géographie 3e)", "Éditions Lelivrescolaire.fr", 0]
  ],
  "g-productifs": [
    ["qujPHkibYfI", "Les espaces productifs (Géographie 3e)", "Éditions Lelivrescolaire.fr", 0],
    ["lZlXrvz_yqE", "Les espaces productifs français et leurs évolutions - Géographie - Troisième", "Salle104", 0]
  ],
  "g-amenagement": [
    ["BYL0IGOKtCg", "Aménager le territoire français - Histoire-géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "g-outremer": [
    ["JKHrk015Lr4", "Les territoires ultra-marins français - Histoire-Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "g-ue": [
    ["CJWEyVC2hwA", "L'Union européenne, une union d'états - Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["NWx9sjG3LoU", "Réalités et limites de l'union européenne - Géographie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["siFljKS_jSE", "France et Europe dans le monde - 3e - Histoire-Géographie - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "g-croquis": [
    ["Xkd1821rBtk", "Réaliser un schéma : la méthode - Histoire-Géographie - Les Bons Profs", "Les Bons Profs", 0],
    ["eEL11P-AYE8", "Réussir son croquis et sa carte en maîtrisant le langage cartographique - Méthodologie de Géographie", "La Boîte à Bac", 0]
  ],
  "e-valeurs": [
    ["U-ZPFZ5Cq20", "Valeurs, principes et symboles de la République - Education Civique - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "e-fraternite": [
    ["YTN-tJ7vz4Y", "Qu'est-ce que la solidarité ? (EMC 5e)", "Éditions Lelivrescolaire.fr", 0]
  ],
  "e-engagement": [
    ["EreNfFZ0RXo", "L'engagement au service de la collectivité - EMC - collège - Les Bons Profs", "Les Bons Profs", 0],
    ["WKb-D0xJ9x8", "Nationalité, citoyenneté francaise et européenne - Education Civique - 3e -Les Bons Profs", "Les Bons Profs", 0]
  ],
  "e-institutions": [
    ["PvtUfuuz2-g", "La France, une République démocratique - Enseignement moral et civique - collège - Les Bons Profs", "Les Bons Profs", 0],
    ["RLXA0iV9dlg", "La séparation des pouvoirs en France - vidéo animée", "Fonctionnaire territorial", 0]
  ],
  "e-droits": [
    ["HJfHK2F5KI0", "Agir pour l'égalité et refuser les discriminations - EMC - collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "e-situation": [
    ["fj99FNzSZTc", "EMC : la République - Corrigé d'annale, exercice 3 (Asie, Brevet 2025) - Les Bons Profs", "Les Bons Profs", 0],
    ["muE75RU3GWI", "BREVET 2026: Les 5 notions d'EMC à maîtriser !!", "CULTURE HG", 0]
  ],
  "p-atome": [
    ["9fiCedUe1Sk", "Atomes et ions - Physique-Chimie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["TV-leAqi8ps", "Les ATOMES ✅ Cours complet ! (Proton, Neutron, Électron) 💪 3e 🎯 Seconde", "Paul Olivier", 0]
  ],
  "p-molecules": [
    ["e5FJV55AFU8", "FORMULE CHIMIQUE ✅ Atome, molécule, ion ? | Chimie | Collège | Lycée", "Paul Olivier", 0],
    ["ZvppwGr_j_g", "Transformation chimique - Physique-Chimie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "p-etats": [
    ["Nj2f2t1Ndj0", "Transferts thermiques : changements d'état - Physique-Chimie - Les Bons Profs", "Les Bons Profs", 0],
    ["xcI7J6c-xZc", "Transformation physique ou chimique ? Physique-chimie 3e", "digiSchool Collège", 0]
  ],
  "p-electricite": [
    ["iXHSz5ktHPE", "Puissance, intensité et tension - Physique-Chimie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["LIY45FZozlk", "La LOI D'OHM ✅ Comment calculer facilement ? 💪 4e | 3e 🎯 Exercice BREVET Physique", "Paul Olivier", 0],
    ["hzYWwg2tovk", "AMPÈREMÈTRE ou VOLTMÈTRE ? ✅ Mesurer : intensité & tension 🎯 Exercice 💪 4e, 3e | Physique", "Paul Olivier", 0]
  ],
  "p-vitesse": [
    ["F8qnKxSbHIA", "Mouvements et vitesse - Physique-Chimie - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["YWsZ7-m5Qvk", "Vitesse et énergie cinétique - Physique-Chimie - 3e - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "p-energie": [
    ["bt3RNmH5X5w", "Formes, conversions et transferts d'énergie - Physique-Chimie - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["xb8_58ZJBrA", "Puissance et énergie - Physique-Chimie - 3e - Les Bons Profs", "Les Bons Profs", 0],
    ["GaAGV0EDbf4", "Énergie cinétique et potentielle - Physique-Chimie - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "p-signaux": [
    ["-3byuN2A9n0", "Propriétés du son - Physique-Chimie - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["J05rXDNgLZM", "Cours 3ème | Brevet – Lumière, son et signaux", "MemoClasse", 0]
  ],
  "s-demarche": [
    ["HeIXP4bUPdQ", "Analyser un document : observer et déduire - SVT - Les Bons Profs", "Les Bons Profs", 0],
    ["jWXJbbNzhN0", "Fiches outils #2 : Formuler une hypothèse", "Les sciences avec Mike et Arnaud", 0]
  ],
  "s-meteo-climat": [
    ["NwWwjqrkrMg", "Ne pas confondre climat et météo - SVT Collège", "La science infuse", 0]
  ],
  "s-rechauffement": [
    ["sgqMGbtl5fc", "Cours 3ème | Brevet – Le changement climatique expliqué", "MemoClasse", 0],
    ["g21fiXIR47g", "L'effet de serre: c'est quoi?", "Carbone Scol'ERE", 0]
  ],
  "s-ecosysteme": [
    ["jAhFBz2wsnE", "L'évolution des espèces et de la biodiversité :définitions - SVT - Collège - Les Bons Profs", "Les Bons Profs", 0],
    ["A0vzKC6AHUE", "Biodiversité et évolution - 3ème - Madame SVT", "Madame SVT", 0]
  ],
  "s-genetique": [
    ["2ezcDb9ONLw", "Les chromosomes et l'ADN : observations microscopiques - SVT - 3e - les Bons Profs", "Les Bons Profs", 0],
    ["6IOAaNdKCrE", "ADN, chromosomes, gènes, allèles, quelles différences ?", "Sciences, Terre et Vie", 0],
    ["IbnpiSl8p90", "Les mutations à l'origine des allèles des gènes - SVT - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "s-immunite": [
    ["YBvwBfFt5vo", "Le Système Immunitaire : Tout Comprendre pour le Brevet (SVT 3e)", "Cours Clairs", 0],
    ["MUFPwVnV91Y", "Comment notre corps détecte-t-il le non soi ? - SVT - Collège - Les Bons Profs", "Les Bons Profs", 0]
  ],
  "t-chaines": [
    ["uBcx25yGnKA", "Chaîne d'information et chaîne d'énergie", "TECHNOLOGIE COLLEGE RAOUL DUFY", 0],
    ["nHnc3XBjMsk", "Chaîne d'énergie et chaîne d'information expliquées simplement (techno collège)", "Technobriez", 0]
  ],
  "t-fonction": [
    ["hDaowZ2Ta0k", "Fonction d'usage, fonction technique et solution technique", "Alain Le Berre", 0],
    ["rGfY9FJMuEQ", "Fonctions Techniques & Solutions Techniques", "FP Energy", 0]
  ],
  "t-programmation": [
    ["5BuA4IcrjfI", "2 minutes de technologie: C'est quoi un algorigramme?", "eduscience", 0]
  ],
  "o-structure": [
    ["Ah9CSPVf_W8", "Méthodologie : construire le plan de son exposé oral (DNB)", "Pierrick MEUNIER", 0],
    ["2rgdlu21Awg", "Réussir l'oral du brevet - méthodo", "L'Antiseche", 0]
  ],
  "o-criteres": [
    ["hPzKVFskO3E", "Oral du brevet : exemples, grille d'évaluation, eduscol...", "digiSchool Collège", 0],
    ["R741rlWnLYc", "ORAL DU BREVET : 6 Erreurs à Absolument Éviter !! feat. @MimiLay-Lit", "NOVELCLASS", 0]
  ],
  "o-entretien": [
    ["8rcyYJbtx1c", "L'ORAL DU BREVET 2026: les conseils INDISPENSABLES pour le REUSSIR.", "Les rouages du français", 0],
    ["0oOAuo_Bvvg", "Le pire oral de Brevet que j'ai entendu... (+ 14 Conseils Pour l'Oral)", "CULTURE HG", 0]
  ]
};
window.VIDEO_CHAINES = {
  'maths': ['Yvan Monka', 'Les Bons Profs maths'],
  'fr-texte': ['Les Bons Profs français brevet', 'Lumni brevet français'],
  'fr-langue': ['Les Bons Profs grammaire', 'Lumni grammaire collège'],
  'histoire': ['Les Bons Profs histoire 3e', 'Lumni histoire brevet'],
  'geo': ['Les Bons Profs géographie 3e', 'Lumni géographie brevet'],
  'emc': ['Les Bons Profs EMC', 'Lumni EMC'],
  'pc': ['Les Bons Profs physique-chimie 3e', 'Paul Olivier physique-chimie'],
  'svt': ['Les Bons Profs SVT 3e', 'Lumni SVT'],
  'techno': ['Les Bons Profs technologie', 'technologie collège 3e brevet'],
  'oral': ['oral du brevet conseils', 'Lumni oral brevet']
};
