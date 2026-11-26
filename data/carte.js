/* CARTE DE FRANCE — tracée pour l'application à partir de coordonnées géographiques (latitude, longitude), sans image extérieure.
   Le contour est simplifié (une cinquantaine de points le long des côtes et des frontières) : il sert à se repérer, pas à mesurer.
   FRANCE_CONTOUR, CORSE_CONTOUR : [latitude, longitude] dans l'ordre du tracé.
   FLEUVES  : [nom, [[lat, lon], …]] de la source (ou de l'entrée en France) à l'embouchure.
   VILLES   : [nom, latitude, longitude, rang (1 = grandes métropoles, 2 = autres villes importantes), information]
   MASSIFS  : [nom, latitude, longitude] (position de l'étiquette).
   OUTREMER : [territoire, statut, localisation, capitale ou chef-lieu, information] */
window.FRANCE_CONTOUR = [
  [51.09, 2.55], [51.03, 2.38], [50.95, 1.85], [50.73, 1.60], [50.06, 1.37], [49.70, 0.20], [49.49, 0.10], [49.42, 0.25], [49.33, -0.30], [49.39, -1.10],
  [49.67, -1.26], [49.72, -1.94], [49.35, -1.82], [48.84, -1.60], [48.64, -1.51], [48.65, -2.00], [48.52, -2.75], [48.78, -3.05], [48.82, -3.45], [48.72, -3.98],
  [48.63, -4.55], [48.33, -4.77], [48.25, -4.50], [48.04, -4.74], [47.80, -4.37], [47.73, -3.37], [47.48, -3.12], [47.53, -2.80], [47.27, -2.20], [46.95, -2.05],
  [46.50, -1.78], [46.16, -1.15], [45.62, -1.03], [45.57, -1.06], [45.00, -1.20], [44.66, -1.25], [44.20, -1.30], [43.48, -1.56], [43.36, -1.79], [43.05, -1.30],
  [42.95, -0.72], [42.80, -0.53], [42.70, 0.00], [42.69, 0.70], [42.50, 1.50], [42.45, 2.20], [42.46, 2.86], [42.44, 3.17], [42.55, 3.05], [42.90, 3.05],
  [43.17, 3.18], [43.28, 3.50], [43.40, 3.70], [43.56, 4.08], [43.45, 4.43], [43.43, 4.90], [43.30, 5.37], [43.21, 5.54], [43.10, 5.93], [43.08, 6.20],
  [43.27, 6.64], [43.42, 6.77], [43.55, 7.00], [43.70, 7.27], [43.77, 7.50], [44.15, 7.56], [44.40, 6.90], [44.93, 6.72], [45.25, 6.90], [45.45, 7.00],
  [45.83, 6.86], [46.20, 6.15], [46.40, 6.60], [46.50, 6.10], [46.90, 6.40], [47.30, 7.00], [47.58, 7.59], [48.58, 7.80], [48.97, 8.23], [49.04, 7.95],
  [49.10, 7.07], [49.48, 6.15], [49.52, 5.80], [49.80, 4.90], [50.14, 4.83], [50.00, 4.20], [50.28, 4.00], [50.45, 3.60], [50.78, 3.12], [51.09, 2.55]
];
window.CORSE_CONTOUR = [[43.00, 9.40], [42.70, 9.45], [42.10, 9.55], [41.60, 9.28], [41.39, 9.16], [41.67, 8.90], [41.92, 8.70], [42.13, 8.60], [42.57, 8.75], [42.68, 9.30], [43.00, 9.40]];
window.FLEUVES = [
  ['Seine', [[47.49, 4.72], [48.30, 4.08], [48.38, 2.95], [48.86, 2.35], [48.99, 1.72], [49.44, 1.10], [49.47, 0.20]]],
  ['Loire', [[44.84, 4.22], [45.04, 3.88], [46.03, 4.07], [46.99, 3.16], [47.90, 1.90], [47.59, 1.33], [47.39, 0.69], [47.26, -0.08], [47.22, -1.55], [47.28, -2.20]]],
  ['Rhône', [[46.20, 6.15], [45.90, 5.80], [45.76, 4.83], [44.93, 4.89], [43.95, 4.81], [43.68, 4.63], [43.35, 4.80]]],
  ['Garonne', [[43.11, 0.72], [43.60, 1.44], [44.20, 0.62], [44.84, -0.57], [45.57, -1.06]]],
  ['Rhin', [[47.58, 7.59], [48.58, 7.80], [48.97, 8.23]]]
];
window.VILLES = [
  ['Paris', 48.857, 2.352, 1, 'Capitale et première aire d\'attraction (environ 13 millions d\'habitants) : ville mondiale.'],
  ['Lyon', 45.764, 4.836, 1, 'Deuxième aire d\'attraction, au confluent du Rhône et de la Saône.'],
  ['Marseille', 43.296, 5.370, 1, 'Premier port de France, sur la Méditerranée.'],
  ['Lille', 50.629, 3.057, 1, 'Métropole frontalière de la Belgique, carrefour européen.'],
  ['Toulouse', 43.605, 1.444, 1, 'Capitale de l\'aéronautique (Airbus), sur la Garonne.'],
  ['Bordeaux', 44.838, -0.579, 1, 'Port sur la Garonne, vignobles, métropole en forte croissance.'],
  ['Nice', 43.710, 7.262, 1, 'Métropole touristique de la Côte d\'Azur.'],
  ['Nantes', 47.218, -1.554, 1, 'Métropole de l\'Ouest, sur l\'estuaire de la Loire.'],
  ['Strasbourg', 48.573, 7.752, 1, 'Siège du Parlement européen, sur le Rhin.'],
  ['Montpellier', 43.611, 3.877, 1, 'Métropole universitaire du Languedoc, en très forte croissance.'],
  ['Rennes', 48.117, -1.678, 2, 'Capitale de la Bretagne, pôle numérique et universitaire.'],
  ['Grenoble', 45.188, 5.724, 2, 'Technopole des Alpes (recherche, micro-électronique).'],
  ['Rouen', 49.443, 1.100, 2, 'Port sur la Seine, entre Paris et Le Havre.'],
  ['Le Havre', 49.494, 0.108, 2, 'Grand port de conteneurs à l\'embouchure de la Seine.'],
  ['Brest', 48.390, -4.486, 2, 'Port militaire à la pointe de la Bretagne.'],
  ['Dijon', 47.322, 5.041, 2, 'Capitale de la Bourgogne.'],
  ['Clermont-Ferrand', 45.778, 3.087, 2, 'Au cœur du Massif central (Michelin).'],
  ['Tours', 47.394, 0.685, 2, 'Sur la Loire, au cœur des châteaux de la Loire.'],
  ['Orléans', 47.902, 1.909, 2, 'Sur la Loire, au sud de Paris.'],
  ['Metz', 49.120, 6.176, 2, 'Ville de Lorraine, proche du Luxembourg et de l\'Allemagne.'],
  ['Reims', 49.258, 4.032, 2, 'Capitale du champagne.'],
  ['Perpignan', 42.699, 2.895, 2, 'Ville catalane proche de l\'Espagne.'],
  ['Ajaccio', 41.919, 8.738, 2, 'Chef-lieu de la Corse-du-Sud.'],
  ['Limoges', 45.833, 1.262, 2, 'Ville du Limousin, au nord-ouest du Massif central.'],
  ['Caen', 49.183, -0.371, 2, 'Ville de Normandie, près des plages du Débarquement.'],
  ['Besançon', 47.238, 6.024, 2, 'Capitale de la Franche-Comté, près du Jura.'],
  ['Toulon', 43.124, 5.928, 2, 'Premier port militaire de France.']
];
window.MASSIFS = [['Alpes', 44.55, 6.55], ['Pyrénées', 42.85, 0.60], ['Massif central', 45.30, 2.90], ['Jura', 46.75, 5.95], ['Vosges', 48.20, 6.95]];
window.OUTREMER = [
  ['Guadeloupe', 'Département et région d\'outre-mer (DROM)', 'Antilles, mer des Caraïbes (océan Atlantique)', 'Basse-Terre', 'Archipel volcanique (la Soufrière).'],
  ['Martinique', 'Département et région d\'outre-mer (DROM)', 'Antilles, mer des Caraïbes (océan Atlantique)', 'Fort-de-France', 'Île volcanique (la montagne Pelée).'],
  ['Guyane', 'Département et région d\'outre-mer (DROM)', 'Amérique du Sud', 'Cayenne', 'Forêt amazonienne, centre spatial de Kourou.'],
  ['La Réunion', 'Département et région d\'outre-mer (DROM)', 'Océan Indien', 'Saint-Denis', 'Île volcanique (le piton de la Fournaise).'],
  ['Mayotte', 'Département et région d\'outre-mer (DROM)', 'Océan Indien (canal du Mozambique)', 'Mamoudzou', 'Département depuis 2011, le plus jeune et le plus pauvre.'],
  ['Nouvelle-Calédonie', 'Collectivité à statut particulier', 'Océan Pacifique', 'Nouméa', 'Grandes réserves de nickel.'],
  ['Polynésie française', 'Collectivité d\'outre-mer (COM)', 'Océan Pacifique', 'Papeete', 'Plus de 100 îles, dont Tahiti ; immense zone économique exclusive.'],
  ['Saint-Pierre-et-Miquelon', 'Collectivité d\'outre-mer (COM)', 'Océan Atlantique Nord, près du Canada', 'Saint-Pierre', 'Archipel de pêche au large de Terre-Neuve.'],
  ['Wallis-et-Futuna', 'Collectivité d\'outre-mer (COM)', 'Océan Pacifique', 'Mata-Utu', 'Trois îles entre les Fidji et les Samoa.']
];
