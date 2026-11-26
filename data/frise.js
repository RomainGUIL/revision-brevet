/* FRISE CHRONOLOGIQUE — repères d'histoire du programme de 3e (et quelques repères de 4e utiles au brevet).
   REPERES : [année (nombre, décimal pour placer dans l'année), date affichée, événement, période, importance (3 = repère officiel à connaître par cœur)] */
window.REPERES = [
  [1914.6, '1914-1918', 'Première Guerre mondiale', '1914-1945', 3],
  [1915.3, '1915', 'Génocide des Arméniens dans l\'Empire ottoman', '1914-1945', 2],
  [1916.1, '1916', 'Bataille de Verdun (février-décembre)', '1914-1945', 3],
  [1917.8, '1917', 'Révolutions russes ; entrée en guerre des États-Unis', '1914-1945', 3],
  [1918.86, '11 novembre 1918', 'Armistice de la Première Guerre mondiale', '1914-1945', 3],
  [1919.5, '1919', 'Traité de Versailles', '1914-1945', 2],
  [1924.1, '1924-1953', 'Staline au pouvoir en URSS', '1914-1945', 2],
  [1929.8, '1929', 'Krach de Wall Street, début de la crise économique', '1914-1945', 2],
  [1933.1, '1933', 'Hitler nommé chancelier en Allemagne', '1914-1945', 3],
  [1936.4, '1936', 'Victoire du Front populaire, congés payés', '1914-1945', 3],
  [1939.7, '1939-1945', 'Seconde Guerre mondiale', '1914-1945', 3],
  [1940.46, '18 juin 1940', 'Appel du général de Gaulle à Londres', '1914-1945', 3],
  [1940.52, '10 juillet 1940', 'Pleins pouvoirs à Pétain : début du régime de Vichy', '1914-1945', 3],
  [1941.95, '1941', 'Attaque de l\'URSS par l\'Allemagne, Pearl Harbor', '1914-1945', 2],
  [1942.54, 'juillet 1942', 'Rafle du Vél d\'Hiv', '1914-1945', 2],
  [1943.1, '1943', 'Victoire soviétique à Stalingrad ; Jean Moulin unifie la Résistance', '1914-1945', 2],
  [1944.3, '1944', 'Droit de vote des femmes en France (ordonnance du 21 avril)', 'Depuis 1944', 3],
  [1944.43, '6 juin 1944', 'Débarquement en Normandie', '1914-1945', 3],
  [1944.65, 'août 1944', 'Libération de Paris', '1914-1945', 2],
  [1945.35, '8 mai 1945', 'Capitulation de l\'Allemagne, fin de la guerre en Europe', '1914-1945', 3],
  [1945.6, '6 et 9 août 1945', 'Bombes atomiques sur Hiroshima et Nagasaki', '1914-1945', 3],
  [1945.8, '1945', 'Création de l\'ONU ; Sécurité sociale', 'Depuis 1944', 3],
  [1946.8, '1946', 'Début de la IVe République', 'Depuis 1944', 2],
  [1947.2, '1947', 'Début de la guerre froide ; indépendance de l\'Inde', 'Depuis 1944', 3],
  [1948.5, '1948-1949', 'Blocus de Berlin', 'Depuis 1944', 2],
  [1954.9, '1954-1962', 'Guerre d\'Algérie', 'Depuis 1944', 3],
  [1957.2, '1957', 'Traité de Rome : naissance de la CEE (6 pays)', 'Depuis 1944', 3],
  [1958.75, '1958', 'Début de la Ve République (de Gaulle)', 'Depuis 1944', 3],
  [1961.6, '1961', 'Construction du mur de Berlin', 'Depuis 1944', 3],
  [1962.8, '1962', 'Crise de Cuba ; indépendance de l\'Algérie ; président élu au suffrage universel direct', 'Depuis 1944', 3],
  [1968.4, 'mai 1968', 'Révolte étudiante et grève générale', 'Depuis 1944', 2],
  [1974.5, '1974', 'Majorité à 18 ans', 'Depuis 1944', 2],
  [1975.05, '1975', 'Loi Veil sur l\'interruption volontaire de grossesse', 'Depuis 1944', 3],
  [1981.75, '1981', 'Alternance : Mitterrand président ; abolition de la peine de mort', 'Depuis 1944', 3],
  [1989.86, '9 novembre 1989', 'Chute du mur de Berlin', 'Depuis 1944', 3],
  [1991.98, '1991', 'Disparition de l\'URSS, fin de la guerre froide', 'Depuis 1944', 3],
  [1992.1, '1992', 'Traité de Maastricht : naissance de l\'Union européenne', 'Depuis 1944', 3],
  [2002.0, '2002', 'L\'euro devient la monnaie de 12 pays', 'Depuis 1944', 2],
  [2004.3, '2004', 'Élargissement de l\'UE à 25 pays (pays de l\'Est)', 'Depuis 1944', 2],
  [2020.1, '2020', 'Sortie du Royaume-Uni de l\'UE (Brexit) : 27 membres', 'Depuis 1944', 2]
];

/* Flashcards des dates : les repères indispensables rejoignent les flashcards et la bibliothèque (Histoire › Dates clés). */
(window.REPERES || []).filter(function (r) { return r[4] === 3; }).forEach(function (r) {
  window.NOTIONS.push(['date-' + String(r[0]).replace('.', '-'), 'histoire', 'Dates clés', 3, r[2], 'Quelle est la date de cet événement : ' + r[2] + ' ?', r[1] + ' : ' + r[2] + '.', '', '']);
});
