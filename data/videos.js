/* VIDÉOS DE COURS — vidéos YouTube intégrées (lecteur youtube-nocookie : rien n'est chargé avant le clic sur « Lire »).
   Aucune vidéo ni capture d'écran n'est copiée dans l'application : la vidéo reste sur la chaîne de son auteur, qui garde ses vues.
   VIDEOS : id de la notion -> [ [identifiant YouTube, titre, auteur, début en secondes (0 = depuis le début)], … ]
            Liens relevés dans les fiches de cours d'Yvan Monka (maths-et-tiques.fr, rubrique « Tout le cours en vidéo » et « Méthode »).
   VIDEO_CHAINES : matière -> chaînes conseillées pour la recherche (quand aucune vidéo n'est encore listée pour une notion).
   Chaque élève peut ajouter ses propres « passages » (un moment précis de la vidéo + une note) : ils sont enregistrés dans sa progression. */
window.VIDEOS = {
  'm-pythagore': [
    ['QYM86GzWWG8', 'Tout le cours sur le théorème de Pythagore', 'Yvan Monka', 0],
    ['M9sceJ8gzNc', 'Méthode : calculer la longueur de l\'hypoténuse', 'Yvan Monka', 0],
    ['9CIh6GGVu_w', 'Méthode : calculer la longueur d\'un côté de l\'angle droit', 'Yvan Monka', 0],
    ['puXyHcU5Awg', 'Méthode : démontrer qu\'un triangle est rectangle (réciproque)', 'Yvan Monka', 0]
  ],
  'm-thales': [['puuHhlf0jAQ', 'LE COURS : théorème de Thalès (Troisième)', 'Yvan Monka', 0]],
  'm-trigo': [['DfgUYXB5_jg', 'Tout le cours de trigonométrie (Troisième)', 'Yvan Monka', 0]],
  'm-fonctions': [
    ['E4SY8_L-DTA', 'Tout le cours : notion de fonction (image, antécédent)', 'Yvan Monka', 0],
    ['n5_pRx4ozIg', 'Tout le cours : fonctions linéaires et affines', 'Yvan Monka', 0],
    ['XOwoyupaPx0', 'Fonction affine, fonction linéaire, fonction constante', 'Yvan Monka', 0],
    ['KR8AgLUngeg', 'Fonction affine et droite associée (coefficient directeur, ordonnée à l\'origine)', 'Yvan Monka', 0]
  ],
  'm-proba': [['CBtj0nLx-N4', 'Tout le cours de probabilités (Troisième)', 'Yvan Monka', 0]],
  'm-stats': [['-7Db42jJRuo', 'Tout le cours de statistiques (Troisième)', 'Yvan Monka', 0]],
  'm-equations': [
    ['WoTpA2RyuVU', 'Tout le cours sur les équations', 'Yvan Monka', 0],
    ['EFgwA5f6-40', 'Méthode : résoudre une équation-produit', 'Yvan Monka', 0]
  ],
  'm-puissances': [
    ['IxCzv5FPJ3s', 'Tout le cours sur les puissances', 'Yvan Monka', 0],
    ['tzhNCpLRtCY', 'Méthode : écrire un nombre en notation scientifique', 'Yvan Monka', 0]
  ],
  'm-arith': [['al9oHwrlTNo', 'Tout le cours : divisibilité et nombres premiers', 'Yvan Monka', 0]],
  'm-litteral': [
    ['kQGWtMOHbrA', 'Tout le cours sur les factorisations', 'Yvan Monka', 0],
    ['5dCsR85qd3k', 'Méthode : factoriser avec les identités remarquables', 'Yvan Monka', 0]
  ],
  'm-semblables': [['rM73EdeggJM', 'Tout le cours : agrandissement, réduction et homothétie', 'Yvan Monka', 0]],
  'm-transfo': [['rM73EdeggJM', 'Tout le cours : agrandissement, réduction et homothétie', 'Yvan Monka', 0]]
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
