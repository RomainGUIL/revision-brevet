/* VIDÉOS DE COURS — vidéos YouTube intégrées (lecteur youtube-nocookie : rien n'est chargé avant le clic sur « Lire »).
   Aucune vidéo ni capture d'écran n'est copiée dans l'application : la vidéo reste sur la chaîne de son auteur, qui garde ses vues.
   VIDEOS : id de la notion -> [ [identifiant YouTube, titre, auteur, début en secondes (0 = depuis le début)], … ]
            Liens relevés dans les fiches de cours de 3e d'Yvan Monka (maths-et-tiques.fr : « Tout le cours en vidéo » et une vidéo courte par méthode) ;
            titres vérifiés auprès de YouTube le 26 novembre 2026. Le cours complet est placé en premier, puis les vidéos de méthode.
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
