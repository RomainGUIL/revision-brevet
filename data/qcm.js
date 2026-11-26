/* QCM du quiz chrono : une question courte par notion (même identifiant que data/notions.js).
   QCM[id] = [niveau, question, bonne réponse, piège 1, piège 2, piège 3]
   niveau : 1 = facile, 2 = moyen, 3 = difficile. Les pièges portent sur le même sujet et ont à peu près la même longueur que la bonne réponse :
   on ne peut pas trouver la réponse par élimination. La fiche de la notion s'affiche après la réponse, comme explication.
   Les notions de méthode (data/flash.js, FLASH_HORS) n'ont pas de QCM : elles ne se mémorisent pas par répétition.
   SIGLES_NIV / SIGLES_EXCLUS : réglages du quiz du lexique (data/glossaire.js). */
window.QCM = {
  // Français — compréhension et rédaction
  'fr-narrateur': [2, 'Dans un point de vue interne, le lecteur…', 'Connaît les pensées d\'un seul personnage', 'Connaît les pensées de tous les personnages', 'Ne connaît les pensées d\'aucun personnage', 'Connaît seulement les pensées du narrateur extérieur'],
  'fr-procedes': [2, '« Ses yeux étaient deux étoiles » est…', 'Une métaphore', 'Une comparaison', 'Une énumération', 'Une anaphore'],
  'fr-registres': [2, 'Un texte qui cherche à faire pitié relève du registre…', 'Pathétique', 'Épique', 'Comique', 'Polémique'],
  'fr-cadrage': [2, 'Une vue en contre-plongée donne l\'impression que le personnage est…', 'Grand et puissant', 'Petit et écrasé', 'Lointain et isolé', 'Flou et inquiétant'],
  'fr-connecteurs': [1, 'Quel connecteur exprime une opposition ?', 'Cependant', 'De plus', 'Donc', 'En effet'],
  'fr-dialogue': [1, 'Dans un dialogue, que marque le tiret ?', 'Un changement de personnage qui parle', 'La fin de la scène et du dialogue', 'Une pensée que le personnage garde pour lui', 'Une phrase que le narrateur ajoute au récit'],
  // Français — langue
  'fr-classes': [1, 'Quelle classe de mots est invariable ?', 'L\'adverbe', 'L\'adjectif', 'Le déterminant', 'Le pronom'],
  'fr-fonctions': [2, 'Dans « Je les attends », quelle est la fonction de « les » ?', 'Complément d\'objet direct', 'Complément d\'objet indirect', 'Sujet du verbe « attendre »', 'Attribut du sujet « je »'],
  'fr-temps': [2, 'Un présent utilisé dans un récit au passé pour le rendre vivant est…', 'Un présent de narration', 'Un présent d\'énonciation', 'Un présent de vérité générale', 'Un présent d\'habitude'],
  'fr-modes': [2, '« Il faut que tu viennes » : « viennes » est au…', 'Subjonctif présent', 'Indicatif présent', 'Conditionnel présent', 'Impératif présent'],
  'fr-formation': [2, 'Dans « invisible », que signifie le préfixe « in- » ?', 'Le contraire', 'La répétition', 'L\'intérieur', 'La possibilité'],
  'fr-propositions': [3, '« Le livre que je lis » contient une subordonnée…', 'Relative', 'Conjonctive complétive', 'Circonstancielle de temps', 'Circonstancielle de cause'],
  'fr-reecriture': [2, 'Réécrire « je les attends » avec « nous » donne…', 'Nous les attendons', 'Nous les attendions', 'Nous les attendent', 'Nous les attendrons'],
  'fr-accords-pp': [3, 'Laquelle est correctement accordée ?', 'La lettre que j\'ai écrite', 'Elles ont parties tôt', 'Ils ont mangés la tarte', 'La lettre que j\'ai écrit'],
  'fr-homophones': [1, 'Quelle phrase est correcte ?', 'Il a mangé à midi', 'Il à mangé a midi', 'Il a mangé a midi', 'Il à mangé à midi'],
  'fr-accords-verbe': [2, 'Quelle phrase est correcte ?', 'C\'est moi qui suis arrivé', 'C\'est moi qui est arrivé', 'C\'est moi qui sont arrivés', 'C\'est moi qui êtes arrivé'],
  // Mathématiques
  'm-fractions': [1, '1/3 + 1/6 = ?', '1/2', '2/9', '1/9', '2/6'],
  'm-relatifs': [1, '−4,7 + 3,5 = ?', '−1,2', '1,2', '−8,2', '8,2'],
  'm-puissances': [2, 'Notation scientifique de 0,00458 ?', '4,58 × 10⁻³', '4,58 × 10³', '45,8 × 10⁻⁴', '0,458 × 10⁻²'],
  'm-arith': [2, 'Décomposition en facteurs premiers de 140 ?', '2² × 5 × 7', '2 × 7 × 10', '4 × 5 × 7', '2³ × 5 × 7'],
  'm-litteral': [2, 'Développer 3(x + 4) donne…', '3x + 12', '3x + 4', 'x + 12', '3x + 7'],
  'm-equations': [2, 'Solution de 10x + 16 = −64 ?', 'x = −8', 'x = −4,8', 'x = 8', 'x = −6,4'],
  'm-proportion': [2, 'Un prix passe de 20 € à 26 €. Quelle hausse ?', '30 %', '6 %', '26 %', '23 %'],
  'm-vitesse': [2, '90 km/h correspondent à…', '25 m/s', '9 m/s', '324 m/s', '15 m/s'],
  'm-pythagore': [2, 'Pour prouver qu\'un triangle est rectangle, on utilise…', 'La réciproque de Pythagore', 'Le théorème de Pythagore', 'La réciproque de Thalès', 'La formule du cosinus'],
  'm-thales': [3, 'Pour appliquer Thalès, il faut d\'abord que…', 'Deux droites soient parallèles', 'Le triangle soit rectangle', 'Deux angles soient égaux', 'Les côtés soient égaux'],
  'm-semblables': [3, 'Un agrandissement de rapport 2 multiplie les aires par…', '4', '2', '8', '1'],
  'm-trigo': [2, 'Dans un triangle rectangle, cos = …', 'Adjacent ÷ hypoténuse', 'Opposé ÷ hypoténuse', 'Opposé ÷ adjacent', 'Hypoténuse ÷ adjacent'],
  'm-angles': [2, 'Deux parallèles coupées par une sécante forment des angles alternes-internes…', 'Égaux', 'Supplémentaires', 'Complémentaires', 'Droits'],
  'm-transfo': [2, 'Quelle transformation change les longueurs ?', 'L\'homothétie', 'La translation', 'La rotation', 'La symétrie'],
  'm-aires': [3, 'Volume d\'une boule de rayon r ?', '4/3 × π × r³', 'π × r² × h', '4 × π × r²', '1/3 × π × r²'],
  'm-conversions': [2, '1 m² = …', '10 000 cm²', '100 cm²', '1 000 cm²', '1 000 000 cm²'],
  'm-fonctions': [2, 'Si f(3) = 5, alors…', '5 est l\'image de 3', '3 est l\'image de 5', '5 est un antécédent de 3', 'f est une fonction linéaire'],
  'm-tableur': [2, 'Dans un tableur, $B$1 sert à…', 'Fixer la cellule quand on étire', 'Afficher le résultat en euros', 'Additionner toute la colonne B', 'Masquer la cellule à l\'impression'],
  'm-stats': [2, 'Médiane de 3 ; 5 ; 8 ; 10 ; 20 ?', '8', '9,2', '10', '5'],
  'm-proba': [1, '4 boules bleues sur 20 boules : probabilité de tirer une bleue ?', '1/5', '1/4', '4/16', '1/20'],
  'm-scratch': [2, 'Pour tracer un hexagone régulier, on tourne à chaque fois de…', '60°', '90°', '120°', '45°'],
  // Histoire
  'h-1gm': [2, 'La Première Guerre mondiale est une guerre totale car…', 'Toute la société est mobilisée', 'Elle touche tous les continents', 'Elle dure plus de dix ans', 'Elle n\'oppose que des armées'],
  'h-totalitarismes': [2, 'Quel élément caractérise un régime totalitaire ?', 'Un parti unique et la terreur', 'Des élections libres et régulières', 'La séparation des pouvoirs', 'La liberté de la presse'],
  'h-2gm': [1, 'Date du débarquement en Normandie ?', '6 juin 1944', '8 mai 1945', '18 juin 1940', '11 novembre 1942'],
  'h-vichy': [2, 'Le régime de Vichy est dirigé par…', 'Le maréchal Pétain', 'Le général de Gaulle', 'Léon Blum', 'Jean Moulin'],
  'h-front-pop': [2, 'Le Front populaire (1936) obtient…', 'Les congés payés', 'Le droit de vote des femmes', 'La Sécurité sociale', 'L\'abolition de la peine de mort'],
  'h-guerre-froide': [2, 'La guerre froide oppose…', 'Les États-Unis et l\'URSS', 'La France et l\'Allemagne', 'L\'URSS et la Chine', 'Le Royaume-Uni et les États-Unis'],
  'h-decolonisation': [2, 'La guerre d\'Algérie a lieu de…', '1954 à 1962', '1939 à 1945', '1947 à 1954', '1962 à 1970'],
  'h-europe': [2, 'Quel traité crée la CEE en 1957 ?', 'Le traité de Rome', 'Le traité de Maastricht', 'Le traité de Versailles', 'Le traité de Lisbonne'],
  'h-ve-republique': [2, 'En quelle année les femmes obtiennent-elles le droit de vote en France ?', '1944', '1936', '1958', '1918'],
  'h-reperes': [1, 'En quelle année Hitler devient-il chancelier ?', '1933', '1936', '1939', '1929'],
  // Géographie
  'g-aires-urbaines': [2, 'La périurbanisation est…', 'L\'extension des habitations autour des villes', 'La concentration des emplois au centre-ville', 'Le départ des habitants vers l\'étranger', 'La rénovation des quartiers anciens'],
  'g-faible-densite': [2, 'Quel atout ont souvent les espaces de faible densité ?', 'Un cadre de vie naturel', 'Beaucoup de grandes usines', 'Des transports très denses', 'De nombreuses universités'],
  'g-productifs': [3, 'Où s\'installent surtout les nouvelles industries ?', 'Près des métropoles et des axes', 'Au cœur des anciens bassins miniers', 'Dans les zones de montagne isolées', 'Loin de tous les axes de transport'],
  'g-amenagement': [2, 'L\'aménagement du territoire cherche surtout à…', 'Réduire les inégalités entre territoires', 'Concentrer les activités à Paris', 'Limiter le tourisme dans les campagnes', 'Supprimer les services publics locaux'],
  'g-outremer': [2, 'Grâce aux outre-mer, la France possède…', 'La 2e zone économique exclusive', 'La plus grande forêt d\'Europe', 'Le plus long fleuve du monde', 'La moitié des îles du Pacifique'],
  'g-ue': [1, 'Combien d\'États compte l\'Union européenne ?', '27', '25', '28', '30'],
  // EMC
  'e-valeurs': [1, 'Quelle est la devise de la République française ?', 'Liberté, Égalité, Fraternité', 'Travail, Famille, Patrie', 'Liberté, Paix, Solidarité', 'Unité, Justice, Fraternité'],
  'e-fraternite': [1, 'Le bénévolat fait surtout vivre…', 'La fraternité', 'La laïcité', 'La souveraineté', 'La séparation des pouvoirs'],
  'e-engagement': [2, 'Lequel est un engagement de citoyen ?', 'Être délégué de classe', 'Payer son ticket de cantine', 'Avoir un téléphone portable', 'Suivre les cours chaque jour'],
  'e-institutions': [2, 'Qui vote la loi en France ?', 'Le Parlement', 'Le président de la République', 'Le Conseil constitutionnel', 'Le Premier ministre'],
  'e-droits': [2, 'Refuser un logement à cause de l\'origine d\'une personne est…', 'Une discrimination interdite', 'Une décision libre et autorisée', 'Une simple impolitesse', 'Un droit du propriétaire'],
  // Physique-chimie
  'p-atome': [2, 'L\'ion chlorure Cl⁻ a 17 protons et…', '18 électrons', '17 électrons', '16 électrons', '0 électron'],
  'p-molecules': [1, 'La molécule H₂O contient…', '2 atomes H et 1 atome O', '1 atome H et 2 atomes O', '2 atomes H et 2 atomes O', '1 atome H et 1 atome O'],
  'p-etats': [2, 'Laquelle est une transformation chimique ?', 'La combustion du bois', 'La fusion de la glace', 'La condensation de l\'eau', 'La dissolution du sucre'],
  'p-electricite': [2, 'Comment se branche un ampèremètre ?', 'En série', 'En dérivation', 'Aux bornes du générateur seul', 'Après avoir ouvert le circuit'],
  'p-vitesse': [2, 'Durée pour 45 000 km à 7,5 km/s ?', '6 000 s', '337 500 s', '600 s', '60 000 s'],
  'p-energie': [3, 'Formule de l\'énergie cinétique ?', 'Ec = ½ × m × v²', 'Ec = m × g × h', 'Ec = P × t', 'Ec = ½ × m × v'],
  'p-signaux': [2, 'Vitesse du son dans l\'air ?', 'Environ 340 m/s', 'Environ 300 000 km/s', 'Environ 34 m/s', 'Environ 3 400 m/s'],
  // SVT
  's-demarche': [2, 'Dans une expérience témoin, on change…', 'Un seul facteur', 'Tous les facteurs', 'Aucun facteur', 'Deux facteurs'],
  's-meteo-climat': [1, 'Un orage d\'une journée relève…', 'De la météo', 'Du climat', 'De l\'effet de serre', 'D\'une moyenne sur 30 ans'],
  's-rechauffement': [2, 'Le réchauffement climatique actuel est surtout dû…', 'Aux gaz à effet de serre humains', 'À l\'activité des volcans', 'Au trou dans la couche d\'ozone', 'Aux variations de la Lune'],
  's-ecosysteme': [2, 'Un écosystème, c\'est…', 'Un milieu et les êtres vivants qui l\'occupent', 'L\'ensemble des espèces d\'un continent', 'Un réseau alimentaire sans le milieu', 'La liste des espèces menacées'],
  's-genetique': [2, 'Combien de chromosomes dans une cellule humaine ?', '46 (23 paires)', '23 (23 paires)', '48 (24 paires)', '92 (46 paires)'],
  's-immunite': [2, 'Les antibiotiques agissent sur…', 'Les bactéries', 'Les virus', 'Les bactéries et les virus', 'Les anticorps'],
  // Technologie
  't-chaines': [2, 'Dans la chaîne d\'information, un capteur sert à…', 'Acquérir une information', 'Convertir l\'énergie', 'Transmettre un mouvement', 'Stocker l\'énergie'],
  't-fonction': [2, '« Permettre de s\'asseoir » est…', 'Une fonction technique', 'Une solution technique', 'Un matériau', 'Un actionneur'],
  't-programmation': [2, 'Un programme qui teste un capteur en permanence utilise…', 'Une boucle et une condition', 'Une seule instruction', 'Une variable sans boucle', 'Un capteur sans condition'],
  // Oral
  'o-criteres': [1, 'Le jury de l\'oral évalue…', 'L\'expression et la maîtrise du sujet', 'Uniquement la qualité du diaporama', 'Seulement les notes de l\'année', 'Uniquement le respect du temps']
};
window.SIGLES_NIV = {};
window.SIGLES_EXCLUS = [];
