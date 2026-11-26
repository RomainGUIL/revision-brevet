/* PIÈGES FRÉQUENTS PAR MATIÈRE — écrits à la main.
   ERREURS[matière] = [ [l'erreur, pourquoi c'est un problème et quoi faire, exemple « faux → juste », source] ]
   source : "" = erreur classique relevée dans les corrigés et les méthodes (pas de rapport de jury national publié pour le brevet). */
window.ERREURS = {
"fr-texte": [
  ["Répondre sans citer le texte", "Une réponse non justifiée rapporte peu de points : cite entre guillemets avec la ligne, puis explique.", "Faux : « Il a peur. » → Juste : « Il a peur : « J'aurais crié de frayeur » (l. 5). »", ""],
  ["Raconter le texte au lieu d'analyser", "Le correcteur attend une interprétation (effet produit), pas un résumé.", "Faux : « Ensuite il entend un bruit. » → Juste : « Le bruit entendu fait monter la tension. »", ""],
  ["Oublier une consigne de rédaction", "Changer de point de vue ou de temps alors que la consigne l'impose fait perdre beaucoup de points.", "Juste : souligner sur le sujet « à la première personne », « au passé », « au moins deux pages ».", ""]
],
"fr-langue": [
  ["Accorder le participe passé avec avoir et le sujet", "Avec avoir, on accorde avec le COD placé AVANT le verbe, jamais avec le sujet.", "Faux : « Elles ont mangées. » → Juste : « Elles ont mangé. » ; « La pomme qu'elles ont mangée. »", ""],
  ["Oublier un mot dans la réécriture", "Chaque mot qui doit changer et ne change pas coûte un point : pronoms, possessifs, accords.", "Juste : souligner sur le sujet tous les mots liés au sujet avant de réécrire.", ""],
  ["Confondre les homophones", "a/à, et/est, ces/ses, son/sont, on/ont : remplace pour vérifier (avait, était, étaient…).", "Faux : « Il à fini. » → Juste : « Il a fini. »", ""]
],
"maths": [
  ["Utiliser le théorème au lieu de la réciproque", "Pour prouver qu'un triangle EST rectangle (ou que des droites SONT parallèles), c'est la réciproque.", "Juste : « D'après la réciproque du théorème de Pythagore, ABC est rectangle en A. »", ""],
  ["Oublier les unités", "Un résultat sans unité ou avec la mauvaise (cm au lieu de cm²) perd des points.", "Faux : « L'aire vaut 47,04. » → Juste : « L'aire vaut 47,04 cm². »", ""],
  ["Additionner les pourcentages successifs", "+10 % puis −10 % ne revient pas au prix de départ : on multiplie par 1,1 puis par 0,9 = 0,99.", "Juste : 100 € → 110 € → 99 €.", ""],
  ["Ne pas ranger la série avant la médiane", "La médiane se lit sur la série rangée dans l'ordre croissant.", "Juste : 5 ; 3 ; 9 → 3 ; 5 ; 9, médiane 5.", ""]
],
"histoire": [
  ["Écrire un développement construit sous forme de liste", "Le développement construit doit être rédigé en paragraphes, sans titres ni tirets.", "Juste : introduction, paragraphes avec connecteurs, conclusion.", ""],
  ["Confondre les dates repères", "Front populaire (1936) et droit de vote des femmes (1944) sont souvent mélangés.", "Juste : apprendre les repères avec les flashcards « Histoire ».", ""],
  ["Parler sans exemple précis", "Une idée sans date, sans acteur ni lieu reste vague.", "Faux : « La guerre était dure. » → Juste : « À Verdun, en 1916, plus de 300 000 soldats sont morts. »", ""]
],
"geo": [
  ["Recopier un document sans l'expliquer", "Il faut relier l'information du document à une notion (périurbanisation, métropolisation, attractivité).", "Juste : « Le document montre… : c'est un exemple d'espace de faible densité attractif. »", ""],
  ["Se tromper de figuré sur la carte", "Point = ville, flèche = flux, aplat = espace : respecter la légende demandée.", "Juste : lire la légende avant de colorier.", ""]
],
"emc": [
  ["Signer la lettre de la situation pratique", "La copie doit rester anonyme : ne signe jamais de ton vrai nom.", "Juste : « Un(e) élève de 3e » ou ne pas signer.", ""],
  ["Oublier les valeurs de la République", "La tâche finale doit relier l'action proposée à une valeur (liberté, égalité, fraternité, laïcité).", "Juste : « Cette collecte fait vivre la fraternité. »", ""]
],
"pc": [
  ["Oublier la conversion d'unités", "v = d ÷ t ne marche qu'avec des unités cohérentes (km et h, ou m et s).", "Juste : 90 km/h = 25 m/s.", ""],
  ["Confondre série et dérivation", "Ampèremètre en série, voltmètre en dérivation.", "Juste : « On branche l'ampèremètre en série dans le circuit. »", ""]
],
"svt": [
  ["Confondre météo et climat", "Un événement de quelques heures relève de la météo ; le climat est une moyenne sur au moins 30 ans.", "Juste : « L'orage du 21 septembre est un événement météo. »", ""],
  ["Ne pas citer les documents", "Dans « montrer que », chaque étape doit s'appuyer sur un document cité.", "Juste : « D'après le document 2B, plus l'eau est chaude, plus l'évaporation est forte. »", ""]
],
"techno": [
  ["Confondre fonction et solution technique", "La fonction dit à quoi sert l'élément, la solution dit comment.", "Juste : fonction « freiner » → solution « frein à disque ».", ""]
],
"oral": [
  ["Lire ses notes ou son diaporama", "Le jury évalue ton expression orale : parle en regardant le jury, avec quelques mots-clés seulement.", "Juste : une diapositive = une image et trois mots.", ""],
  ["Dépasser ou finir trop tôt", "L'exposé dure 5 minutes : chronomètre-toi à l'entraînement.", "Juste : répéter trois fois à voix haute avec un minuteur.", ""]
]
};
