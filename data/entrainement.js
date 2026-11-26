/* THÈMES DU BREVET ET PROBABILITÉS ESTIMÉES — écrits à la main (novembre 2026).
   Le format du brevet change à la session 2026 (épreuves terminales à 60 %, partie « automatismes » en maths) : seuls les sujets 2026
   ont ce format. Les probabilités s'appuient donc sur les cinq centres de la session 2026 (série générale), sujets relus un par un :
   Métropole, Amérique du Nord, Antilles-Guyane, Asie, centres étrangers groupe 1.
   - Sciences : 4 sujets différents (la Métropole et les Antilles-Guyane ont le même sujet, code 26GENSCMEAG1).
   - Français : 4 sujets (le sujet de compréhension des Antilles-Guyane n'est pas publié par le ministère).
   THEMES_PLUS : id -> [libellé, matière, question type, probabilité estimée (0 à 1), pourquoi]
                 probabilité = (sujets où le thème est tombé + 1) / (nombre de sujets + 2) : règle de Laplace, prudente avec peu de sujets.
                 Les éléments imposés par le format de l'épreuve (réécriture, dictée, développement construit…) sont certains : ils tombent à chaque sujet.
   PRESENCE    : id -> [Métropole, Amérique du Nord, Antilles-Guyane, Asie, Étranger] ; 1 = tombé, 0 = absent, null = pas de sujet distinct.
   NOTION_THEME, CAS_ENT : non utilisés pour le brevet (gardés vides pour le code commun). */
window.CENTRES_2026 = ['Métropole', 'Amérique du Nord', 'Antilles-Guyane', 'Asie', 'Étranger'];
window.PRESENCE = {
  /* Mathématiques (5 sujets) */
  "m-auto": [1, 1, 1, 1, 1], "m-pyth": [1, 1, 1, 1, 1], "m-thales": [1, 1, 1, 1, 1], "m-trigo": [1, 1, 1, 0, 1], "m-stat": [1, 1, 1, 1, 1],
  "m-proba": [1, 1, 1, 1, 1], "m-fonct": [1, 1, 1, 1, 0], "m-calcul": [1, 1, 1, 1, 1], "m-pourcent": [1, 1, 1, 1, 0], "m-arith": [1, 1, 0, 0, 0],
  "m-espace": [1, 1, 1, 1, 1], "m-algo": [0, 1, 1, 1, 1], "m-transfo": [0, 0, 1, 0, 1],
  /* Sciences (4 sujets : Métropole = Antilles-Guyane) */
  "pc-matiere": [1, 1, null, 0, 1], "pc-elec": [1, 0, null, 0, 0], "pc-mouv": [1, 1, null, 0, 1], "pc-energie": [0, 1, null, 1, 1],
  "pc-chimie": [0, 1, null, 0, 1], "pc-signaux": [0, 0, null, 0, 0], "svt-climat": [1, 0, null, 1, 1], "svt-ecosys": [0, 1, null, 1, 1],
  "svt-corps": [0, 1, null, 0, 0], "svt-genet": [0, 0, null, 0, 0], "svt-demarche": [1, 1, null, 0, 1], "techno": [0, 0, null, 1, 0],
  /* Histoire-géographie et EMC (5 sujets) */
  "hg-guerres": [1, 0, 0, 1, 0], "hg-1945": [0, 1, 1, 0, 1], "hg-republique": [0, 0, 0, 0, 0], "hg-dc": [1, 1, 1, 1, 1], "hg-repere": [1, 1, 1, 1, 1],
  "geo-urbain": [0, 0, 1, 1, 0], "geo-faible": [1, 0, 0, 0, 0], "geo-productif": [0, 1, 0, 0, 0], "geo-outremer": [0, 0, 0, 0, 1],
  "emc-valeurs": [1, 1, 1, 0, 0], "emc-engagement": [1, 1, 0, 0, 1], "emc-institutions": [0, 0, 0, 1, 1], "emc-droits": [0, 0, 1, 0, 0], "emc-situation": [1, 1, 1, 1, 1],
  /* Français (4 sujets) */
  "fr-comp": [1, 1, null, 1, 1], "fr-image": [1, 1, null, 1, 1], "fr-procedes": [1, 1, null, 1, 1], "fr-reecriture": [1, 1, null, 1, 1], "fr-classe": [1, 1, null, 1, 0],
  "fr-temps": [1, 0, null, 0, 0], "fr-lexique": [1, 0, null, 0, 0], "fr-propositions": [0, 0, null, 0, 0], "fr-dictee": [1, 1, null, 1, 1],
  "fr-imagination": [1, 1, null, 1, 1], "fr-reflexion": [1, 1, null, 1, 1]
};
var FORMAT = 'Imposé par le format de l\'épreuve : présent dans chaque sujet.';
window.THEMES_PLUS = {
  /* Mathématiques */
  "m-auto": ["Automatismes (fractions, relatifs, puissances, calcul mental)", "maths", "Répondre vite et sans calculatrice à 6 à 9 questions courtes : fraction, calcul, notation scientifique, lecture de graphique, QCM.", 0.95, FORMAT + ' Partie 1 de l\'épreuve, 20 minutes, 6 points.'],
  "m-pyth": ["Théorème de Pythagore et réciproque", "maths", "Calculer une longueur dans un triangle rectangle ou prouver qu'un triangle est rectangle.", 0.86, ''],
  "m-thales": ["Thalès, parallèles, triangles semblables, homothétie", "maths", "Prouver que des droites sont parallèles, calculer une longueur avec Thalès, montrer que deux triangles sont semblables.", 0.86, ''],
  "m-trigo": ["Trigonométrie", "maths", "Calculer un angle ou une longueur avec cosinus, sinus ou tangente.", 0.71, ''],
  "m-stat": ["Statistiques (moyenne, médiane, étendue)", "maths", "Calculer et interpréter une médiane ou une moyenne à partir d'un tableau ou d'un diagramme.", 0.86, ''],
  "m-proba": ["Probabilités", "maths", "Calculer la probabilité d'un événement dans une expérience aléatoire simple.", 0.86, ''],
  "m-fonct": ["Fonctions (image, antécédent, lecture graphique)", "maths", "Calculer une image, lire graphiquement un antécédent, associer une fonction à sa représentation.", 0.71, ''],
  "m-calcul": ["Calcul littéral, équations, programmes de calcul", "maths", "Traduire un programme de calcul en expression, développer, factoriser, résoudre une équation.", 0.86, ''],
  "m-pourcent": ["Proportionnalité, pourcentages, vitesses", "maths", "Calculer un pourcentage, une augmentation, une vitesse ou une durée.", 0.71, ''],
  "m-arith": ["Arithmétique (diviseurs, nombres premiers)", "maths", "Décomposer en facteurs premiers, trouver un diviseur commun, partager équitablement.", 0.43, ''],
  "m-espace": ["Aires, volumes et conversions", "maths", "Calculer l'aire d'une figure ou le volume d'un solide (cône, cylindre, boule), convertir des unités.", 0.86, ''],
  "m-algo": ["Algorithmique (Scratch) et tableur", "maths", "Compléter ou lire un script Scratch, écrire une formule de tableur.", 0.71, ''],
  "m-transfo": ["Transformations (symétries, translation, rotation)", "maths", "Identifier l'image d'une figure par une transformation.", 0.43, ''],
  /* Sciences */
  "pc-matiere": ["Constitution de la matière (atomes, ions, molécules)", "pc", "Décrire un atome ou un ion, lire une formule chimique, distinguer molécules et ions.", 0.67, ''],
  "pc-elec": ["Électricité (intensité, tension, conductivité)", "pc", "Choisir l'appareil de mesure, exploiter une mesure d'intensité ou de tension.", 0.33, ''],
  "pc-mouv": ["Mouvement et vitesse", "pc", "Décrire un mouvement, calculer une vitesse ou une durée.", 0.67, ''],
  "pc-energie": ["Énergie (cinétique, électrique, conversions)", "pc", "Calculer une énergie, décrire une conversion d'énergie, comparer des sources.", 0.67, ''],
  "pc-chimie": ["Transformations chimiques et physiques", "pc", "Reconnaître une transformation chimique (combustion), écrire un bilan, distinguer un changement d'état.", 0.5, ''],
  "pc-signaux": ["Signaux (son, lumière)", "pc", "Calculer une distance avec la vitesse du son ou de la lumière.", 0.17, 'Absent des quatre sujets 2026, mais au programme de 3e.'],
  "svt-climat": ["Météo, climat et réchauffement climatique", "svt", "Distinguer météo et climat, expliquer un effet du réchauffement climatique à partir de documents.", 0.67, ''],
  "svt-ecosys": ["Écosystèmes, biodiversité, êtres vivants et milieu", "svt", "Exploiter des données sur une espèce et son milieu, expliquer une menace sur la biodiversité.", 0.67, ''],
  "svt-corps": ["Corps humain, santé et microorganismes", "svt", "Expliquer une infection, une réponse de l'organisme, un traitement.", 0.33, ''],
  "svt-genet": ["Génétique et évolution", "svt", "Relier gène, chromosome et caractère.", 0.17, 'Absent des quatre sujets 2026, mais au programme de 3e.'],
  "svt-demarche": ["Démarche scientifique (hypothèse, modèle, expérience)", "svt", "Associer un modèle à la réalité, exploiter une expérience, valider ou rejeter une hypothèse.", 0.67, ''],
  "techno": ["Technologie (fonctions, chaînes, programmation)", "techno", "Associer fonction et solution technique, compléter une chaîne d'énergie, un programme.", 0.33, 'La technologie n\'est tombée que dans un sujet sur quatre en 2026 (Asie) : les deux disciplines sont choisies à chaque session.'],
  /* Histoire-géographie et EMC */
  "hg-guerres": ["Guerres mondiales et totalitarismes (1914-1945)", "histoire", "Développement construit ou analyse de documents sur une guerre totale, un régime totalitaire, Vichy et la Résistance.", 0.43, ''],
  "hg-1945": ["Le monde depuis 1945 (guerre froide, Europe, décolonisation)", "histoire", "Raconter la guerre froide, expliquer les étapes de la construction européenne.", 0.57, ''],
  "hg-republique": ["La France de 1944 aux années 1980", "histoire", "Expliquer les évolutions politiques et sociales (Ve République, droits des femmes).", 0.14, 'Absent des cinq sujets 2026, mais au programme : peut tomber.'],
  "hg-dc": ["Développement construit", "histoire", "Rédiger au moins 30 lignes structurées sur une question d'histoire ou de géographie.", 0.95, FORMAT],
  "hg-repere": ["Repères et autre langage (frise, carte, croquis)", "histoire", "Placer des dates sur une frise, compléter une carte ou un croquis.", 0.95, FORMAT],
  "geo-urbain": ["Dynamiques territoriales et aires urbaines", "geo", "Expliquer la métropolisation, la périurbanisation, l'organisation du territoire.", 0.43, ''],
  "geo-faible": ["Espaces de faible densité", "geo", "Montrer les atouts et les difficultés d'un espace rural ou de montagne.", 0.29, ''],
  "geo-productif": ["Espaces productifs", "geo", "Expliquer les mutations des espaces industriels, agricoles ou touristiques.", 0.29, ''],
  "geo-outremer": ["France d'outre-mer, Union européenne et monde", "geo", "Montrer le rôle des territoires ultramarins et de l'Union européenne.", 0.29, ''],
  "emc-valeurs": ["Valeurs et symboles de la République", "emc", "Relier une situation à la devise, à la laïcité, aux symboles de la République.", 0.57, ''],
  "emc-engagement": ["Engagement et citoyenneté", "emc", "Montrer comment s'engager (bénévolat, commémoration, action au collège).", 0.57, ''],
  "emc-institutions": ["Institutions et démocratie", "emc", "Expliquer le rôle des députés, la fabrication de la loi, la séparation des pouvoirs.", 0.43, ''],
  "emc-droits": ["Égalité, droits, discriminations", "emc", "Expliquer une loi contre les discriminations (handicap, égalité femmes-hommes).", 0.29, ''],
  "emc-situation": ["Situation pratique (tâche finale rédigée)", "emc", "Rédiger une lettre, un discours ou une proposition d'action en mobilisant les valeurs de la République.", 0.95, FORMAT],
  /* Français */
  "fr-comp": ["Compréhension et interprétation du texte", "fr-texte", "Répondre en phrases complètes avec des citations : sentiments, actions, procédés, sens du texte.", 0.95, FORMAT],
  "fr-image": ["Texte et image", "fr-texte", "Comparer le texte et une image (photogramme, tableau, photographie) avec deux arguments.", 0.95, FORMAT + ' Une image accompagne le texte dans les quatre sujets 2026.'],
  "fr-procedes": ["Procédés d'écriture", "fr-texte", "Identifier un procédé, citer le texte, expliquer l'effet produit.", 0.83, ''],
  "fr-imagination": ["Rédaction : sujet d'imagination", "fr-texte", "Écrire un récit en respectant le point de vue et la situation imposés.", 0.95, FORMAT + ' Le candidat choisit entre imagination et réflexion.'],
  "fr-reflexion": ["Rédaction : sujet de réflexion", "fr-texte", "Argumenter de façon organisée avec des exemples tirés de lectures et d'œuvres.", 0.95, FORMAT + ' Le candidat choisit entre imagination et réflexion.'],
  "fr-reecriture": ["Réécriture", "fr-langue", "Réécrire un passage en changeant la personne, le temps ou le nombre, avec tous les accords.", 0.95, FORMAT + ' 10 points sur 50.'],
  "fr-classe": ["Classes et fonctions grammaticales", "fr-langue", "Donner la classe et la fonction d'un mot ou d'un groupe de mots.", 0.67, ''],
  "fr-temps": ["Temps, modes et valeurs", "fr-langue", "Identifier le mode et le temps d'un verbe, expliquer sa valeur.", 0.33, 'Repéré avec certitude dans le sujet de métropole ; les autres sujets portaient sur d\'autres points de grammaire.'],
  "fr-lexique": ["Lexique et formation des mots", "fr-langue", "Décomposer un mot (préfixe, radical, suffixe), donner son sens et un mot de la même famille.", 0.33, ''],
  "fr-propositions": ["Phrase complexe et propositions", "fr-langue", "Identifier une proposition subordonnée et son rôle.", 0.17, 'Non repéré dans les sujets 2026, mais au programme de 3e.'],
  "fr-dictee": ["Dictée (accords, homophones)", "fr-langue", "Écrire sans faute un texte dicté : accords dans le groupe nominal, participes passés, homophones.", 0.95, FORMAT + ' 20 minutes, 10 points.'],
  /* Oral */
  "oral-projet": ["Présenter son projet à l'oral", "oral", "Exposer pendant 5 minutes un projet mené au collège, puis répondre aux questions du jury.", 0.95, 'C\'est le principe même de l\'épreuve orale.']
};
/* Texte « pourquoi » calculé à partir de la présence, quand il n'est pas imposé par le format. */
Object.keys(window.THEMES_PLUS).forEach(function (id) {
  var t = window.THEMES_PLUS[id], p = window.PRESENCE[id];
  if (!p || t[4].indexOf('format') >= 0 && t[3] >= 0.95) return;
  var vus = p.filter(function (v) { return v !== null; }), k = vus.filter(function (v) { return v; }).length;
  var detail = 'Tombé dans ' + k + ' des ' + vus.length + ' sujets 2026 relus.';
  t[4] = t[4] ? detail + ' ' + t[4] : detail;
});
window.NOTION_THEME = {};
window.CAS_ENT = [];
