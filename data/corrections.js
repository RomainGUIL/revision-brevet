/* CORRECTIONS PROPOSÉES (non officielles) — écrites à la main pour les sujets 2026 de métropole.
   Format : CORRECTIONS[idSujet][numQuestion] = [ "thèmes séparés par des espaces", "mots-clés attendus séparés par ; (variantes séparées par |)", "éléments de correction" ]
   Les thèmes renvoient à THEMES_PLUS (data/entrainement.js). Les mots-clés servent à la note automatique (comparaison sans accents ni majuscules).
   Réponses de maths et de sciences vérifiées par le calcul et sur les figures du sujet. */
window.CORRECTIONS = {

"MATH_2026_Metropole_septembre": {
"A1": ["m-auto", "4,68|4.68", "Entre 4,6 et 4,7, l'écart de 0,1 est partagé en 10 graduations : une graduation vaut 0,01. A est 8 graduations après 4,6 : 4,6 + 0,08 = 4,68."],
"A2": ["m-auto m-calcul", "c|10x", "Réponse C : 4x + 6x = (4 + 6)x = 10x. On additionne des « x », on ne les multiplie pas."],
"A3": ["m-auto m-proba", "0,6|0.6|3/5|60", "« Ne pas obtenir une boule rouge » est l'événement contraire : 1 − 0,4 = 0,6."],
"A4": ["m-auto", "8 h 03|8h03|8 h 3|8h3", "7 h 10 min + 53 min = 7 h 63 min = 8 h 03 min (60 min = 1 h)."],
"A5": ["m-auto m-pourcent", "d|165", "Réponse D : augmenter de 10 %, c'est multiplier par 1,1 : 150 × 1,1 = 165 €."],
"A6": ["m-auto m-fonct", "10", "La droite horizontale d'ordonnée 140 coupe la courbe au point d'abscisse 10 : la taille dépasse 140 cm à partir de 10 ans."],
"A7": ["m-auto m-arith", "b|954", "Réponse B : 9 + 5 + 4 = 18, divisible par 3, donc 954 est divisible par 3 (954 = 3 × 318)."],
"A8": ["m-auto", "a|80", "Réponse A : la somme des angles d'un triangle vaut 180° : 180 − 47 − 53 = 80°."],
"A9": ["m-auto m-calcul", "a|45/64", "Réponse A : diviser par 8/9, c'est multiplier par 9/8 : 5/8 × 9/8 = 45/64."],
"1.A1": ["m-stat", "11", "Lecture du tableau : 11 médailles pour la France en 2010."],
"1.A2": ["m-stat", "75;12,5|12.5", "(11 + 9 + 11 + 15 + 15 + 14) ÷ 6 = 75 ÷ 6 = 12,5 médailles en moyenne."],
"1.A3": ["m-pourcent", "13;25;52", "13 ÷ 25 = 0,52 = 52/100 : 52 % des médailles de la Norvège en 2002 étaient en or."],
"1.B1": ["m-calcul", "2 359|2359;1 814|1814;545", "H est à la même altitude que A (1 814 m), donc HB = 2 359 − 1 814 = 545 m."],
"1.B2": ["m-trigo", "sinus|sin;545;1 600|1600;19,9|19.9|20;respectee|inferieur", "Le triangle ABH est rectangle en H. sin(BAH) = HB / AB = 545 / 1 600, donc BAH ≈ 19,9° (calculatrice en degrés). 19,9° < 30° : la norme est respectée."],
"1.B3": ["m-calcul", "320;5 min 20|5min20|5 min 20 s", "t = d ÷ v = 1 600 ÷ 5 = 320 s ; 320 = 5 × 60 + 20, donc 5 min 20 s."],
"2.1": ["m-calcul", "27;36;9", "STVU est un rectangle, donc ST = UV = 27 m. S, T et M sont alignés : TM = SM − ST = 36 − 27 = 9 m."],
"2.2": ["m-pyth", "pythagore;81;144;225;15", "TV = SU = 12 m. Dans le triangle TMV rectangle en T, d'après le théorème de Pythagore : MV² = TM² + TV² = 81 + 144 = 225, donc MV = √225 = 15 m."],
"2.3": ["m-espace m-calcul", "90;87", "Périmètre : 36 + 15 + 27 + 12 = 90 m. Sans l'ouverture du portail : 90 − 3 = 87 m de grillage."],
"2.4": ["m-espace", "27;12;324", "Aire du rectangle STVU : 27 × 12 = 324 m²."],
"2.5": ["m-espace m-calcul", "8;40,5|40.5;41;3 526|3526;pas suffisant|insuffisant|non", "Un rouleau couvre 4 × 2 = 8 m². 324 ÷ 8 = 40,5, il faut donc acheter 41 rouleaux. 41 × 86 = 3 526 € > 3 500 € : le budget n'est pas suffisant."],
"3.1": ["m-algo m-calcul", "49;40", "a. 4 + 3 = 7 ; 7² = 49 ; 49 − 9 = 40. b. 4 + 6 = 10 ; 10 × 4 = 40 : le programme B donne aussi 40."],
"3.2": ["m-algo", "=(b1+6)*b1|=b1*(b1+6)|=(B1+6)*B1", "En B3 : =(B1+6)*B1 (ou =B1*(B1+6)). Les adresses B1 deviennent C1, D1… quand on étire vers la droite."],
"3.3": ["m-fonct", "-9|−9;-5|−5;-1|−1", "a. L'image de −3 est −9 (vérification : (−3 + 6) × (−3) = −9). b. Les antécédents de −5 sont −5 et −1 (points de la courbe d'ordonnée −5)."],
"3.4": ["m-calcul", "x(x+6)|x(x + 6)|produit nul;0;-6|−6", "Le programme B donne x(x + 6). Un produit est nul si l'un de ses facteurs est nul : x = 0 ou x + 6 = 0, donc x = 0 ou x = −6."],
"3.5": ["m-calcul", "x²+6x+9|x2+6x+9|x² + 6x + 9;x²+6x|x2+6x|x² + 6x", "a. (x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9. b. Programme A : (x + 3)² − 9 = x² + 6x + 9 − 9 = x² + 6x. Programme B : (x + 6) × x = x² + 6x. Les deux programmes donnent toujours le même résultat."]
},

"MATH_2026_Metropole": {
"A1": ["m-auto", "3/4|trois quarts", "0,75 = 75/100 = 3/4."],
"A2": ["m-auto", "-1,2|−1,2|-1.2", "Signes différents : 4,7 − 3,5 = 1,2, on garde le signe du nombre le plus éloigné de zéro : −4,7 + 3,5 = −1,2."],
"A3": ["m-auto m-pourcent", "36", "Coefficient de proportionnalité : 18 ÷ 6 = 3, donc a = 12 × 3 = 36 (ou 12 = 2 × 6, donc a = 2 × 18 = 36)."],
"A4": ["m-auto m-proba", "b|4/20|1/5|0,2", "Réponse B : 4 boules bleues sur 10 + 4 + 6 = 20 boules, probabilité 4/20 = 1/5."],
"A5": ["m-auto m-calcul", "c|-8|−8", "Réponse C : 10x = −64 − 16 = −80, donc x = −8."],
"A6": ["m-auto", "c|4,58", "Réponse C : 4,58 × 10⁻³ (un seul chiffre non nul avant la virgule)."],
"A7": ["m-auto m-stat", "6", "Le secteur B est un angle droit, soit un quart du disque : 24 ÷ 4 = 6 élèves."],
"A8": ["m-auto m-espace", "a|30 mm", "Réponse A : 2 × (10 + 5) = 30 mm. Un périmètre est une longueur (mm), pas une aire (mm²)."],
"A9": ["m-auto m-trigo", "b|3/5|6/10", "Réponse B : au sommet D, côté adjacent DE = 6 cm, hypoténuse DF = 10 cm, cos EDF = 6/10 = 3/5."],
"1.1": ["m-stat", "27", "Les Pays-Bas ont obtenu 27 médailles d'or (lecture du tableau)."],
"1.2": ["m-calcul", "18;63", "63 − 17 − 28 = 18 médailles d'or pour l'Australie."],
"1.3": ["m-pourcent", "31;124;25", "31 ÷ 124 = 0,25, soit 25 % de médailles de bronze : 25 % > 20 %, l'affirmation est vraie."],
"1.4": ["m-stat", "82;ordre|range|croissant;moitie|la moitie", "a. Rangée dans l'ordre croissant : 56 ; 63 ; 71 ; 75 ; 82 ; 89 ; 105 ; 124 ; 220. Il y a 9 valeurs, la médiane est la 5e : 82 médailles. b. La moitié au moins des pays ont obtenu 82 médailles ou moins, et la moitié au moins en ont obtenu 82 ou plus."],
"1.5": ["m-pourcent", "30;6|26-20", "Augmentation : 26 − 20 = 6 médailles ; 6 ÷ 20 = 0,3, soit +30 %."],
"2.1": ["m-pyth", "reciproque|pythagore;64;40,96|23,04", "Plus grand côté : BC² = 8² = 64. AB² + AC² = 6,4² + 4,8² = 40,96 + 23,04 = 64. On a BC² = AB² + AC², donc d'après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en A."],
"2.2": ["m-thales", "thales;parallele;0,75|4,8/6,4;6;3,6", "Les droites (BD) et (CE) sont sécantes en A et (BC) // (DE). D'après le théorème de Thalès : AD/AB = AE/AC = DE/BC, soit 4,8/6,4 = AE/4,8 = DE/8. 4,8/6,4 = 0,75, donc DE = 0,75 × 8 = 6 cm et AE = 0,75 × 4,8 = 3,6 cm."],
"2.3": ["m-thales", "alternes-internes|alternes internes;parallele;secante", "Les droites (BC) et (DE) sont parallèles et coupées par la sécante (BD). Les angles ABC et ADE sont alternes-internes, donc ils sont égaux."],
"2.4": ["m-thales", "angles;egaux;semblables|proportionnel", "Les triangles ABC et ADE ont deux angles égaux : ABC = ADE (question 3) et BAC = DAE (opposés par le sommet, ou tous deux droits). Deux triangles qui ont deux angles égaux deux à deux sont semblables. (On peut aussi dire que leurs côtés sont proportionnels, de rapport 0,75.)"],
"2.5": ["m-espace m-pyth", "47,04|47.04;diagonales|triangles", "Les diagonales [BD] et [CE] se coupent en A et sont perpendiculaires (angle droit en A). Aire = ABC + ACD + ADE + AEB = 6,4 × 4,8 ÷ 2 + 4,8 × 4,8 ÷ 2 + 4,8 × 3,6 ÷ 2 + 3,6 × 6,4 ÷ 2 = 15,36 + 11,52 + 8,64 + 11,52 = 47,04 cm² (= BD × CE ÷ 2 = 11,2 × 8,4 ÷ 2)."],
"3.A": ["m-fonct", "195|200|190;5,4|5,5", "1. On lit environ 195 cm³ (calcul exact : 4/3 × π × 3,6³ ≈ 195,4). 2. On lit un rayon d'environ 5,4 cm (calcul : environ 5,40 cm). Lecture : partir de l'axe des abscisses pour une image, de l'axe des ordonnées pour un antécédent."],
"3.B1": ["m-espace", "4/3;2,5;65", "V = 4/3 × π × 2,5³ = 4/3 × π × 15,625 ≈ 65,45 cm³, soit 65 cm³ arrondi à l'unité."],
"3.B2": ["m-espace", "15;1000|1 000", "1 000 ÷ 65,45 ≈ 15,3 (ou 1 000 ÷ 65 ≈ 15,4) : on peut fabriquer au maximum 15 boules (on prend le nombre entier inférieur)."],
"3.B3": ["m-espace", "0,9;58|59", "Masse = masse volumique × volume = 0,9 × 65,45 ≈ 58,9 g (environ 58,5 g avec 65 cm³)."],
"4.1": ["m-arith", "non;8,75|ne divise pas|pas un diviseur|140/16", "112 ÷ 16 = 7 mais 140 ÷ 16 = 8,75 : 16 ne divise pas 140, on ne peut pas faire 16 sachets en utilisant tous les bonbons au caramel."],
"4.2": ["m-arith", "2;5;7;2²|2^2|2 x 2", "140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7."],
"4.3": ["m-arith", "28;4;5", "Le nombre de sachets doit diviser 112 et 140 ; le plus grand diviseur commun est 2² × 7 = 28. On peut faire 28 sachets contenant chacun 112 ÷ 28 = 4 bonbons à la fraise et 140 ÷ 28 = 5 bonbons au caramel."]
},

"SCI_2026_Metropole": {
"PC1": ["pc-mouv", "temperature;pression|salinite|ph|dioxygene", "Deux grandeurs parmi : la température, la pression, la salinité, le pH, la quantité de dioxygène dissous."],
"PC2": ["pc-matiere", "3;18;17;gagne|ion negatif|un electron de plus", "Composition 3. L'ion chlorure Cl⁻ porte une charge négative : l'atome de chlore (17 protons, 17 électrons) a gagné un électron. Il a donc 17 protons et 18 électrons (les neutrons ne changent pas)."],
"PC3": ["pc-matiere pc-elec", "ions;molecules;sel|chlorure|sodium;sucre|eau pure", "Avec l'eau pure (molécules d'eau) et l'eau sucrée (molécules d'eau et de sucre), la lampe ne brille pas : les molécules ne conduisent pas le courant. Avec l'eau salée, qui contient des ions chlorure et sodium, la lampe brille, d'autant plus qu'il y a de sel. Ce sont donc les ions qui permettent le passage du courant."],
"PC4": ["pc-elec", "amperemetre", "L'ampèremètre (branché en série dans le circuit)."],
"PC5": ["pc-elec", "60", "D'après la droite du graphique, une intensité de 0,5 A correspond à 60 g de sel dissous dans un litre d'eau."],
"PC6": ["pc-mouv", "45 000|45000;7,5;6 000|6000;d/v|distance|vitesse", "t = d ÷ v = 45 000 km ÷ 7,5 km/s = 6 000 s. Le satellite ne repasse à la verticale du flotteur qu'une fois par tour, donc un transfert toutes les 6 000 s (1 h 40 min)."],
"PC7": ["pc-mouv", "plus souvent|frequent|davantage|plus de transferts", "Avec plusieurs satellites, il y en a plus souvent un à la verticale du flotteur : les données peuvent être transmises plus fréquemment."],
"SVT1": ["svt-climat", "meteo;quelques heures|courte duree|jour;climat|30 ans|decennie", "Il s'agit de météo : c'est un événement ponctuel, qui a duré quelques heures, un jour donné. Le climat décrit le temps moyen sur une longue durée (plusieurs décennies)."],
"SVT2a": ["svt-demarche svt-climat", "a3|a-3|a = 3;b1|b-1|b = 1;c2|c-2|c = 2", "A-3 (l'eau salée du cristallisoir représente la mer), B-1 (l'eau douce récupérée représente la pluie tombée au sol), C-2 (les glaçons représentent l'air froid)."],
"SVT2b": ["svt-demarche", "b;d", "Propositions B et D : le volume V1 (eau à 15 °C) est inférieur au volume V2 (eau plus chaude), donc l'hypothèse « plus la mer est chaude, plus il y a d'évaporation » est correcte."],
"SVT3": ["svt-climat", "rechauffement;evaporation;vapeur d.eau|humid;pluie|precipitation;inondation", "Le réchauffement climatique augmente la température de la mer (document 3). Or plus la mer est chaude, plus l'évaporation est importante (document 2B). L'air plus chaud peut aussi contenir davantage de vapeur d'eau (document 3). Arrivée au-dessus des reliefs, cette masse d'air très humide se condense en nuages et provoque des pluies plus violentes (document 2A), qui font monter brutalement les cours d'eau : les inondations sont plus probables."]
},

"HG_2026_Metropole": {
"G1": ["geo-faible", "morvan;bourgogne", "Le Morvan, en région Bourgogne-Franche-Comté."],
"G2": ["geo-faible", "parisien|paris|citadin|urbain|touriste", "Aux habitants de la région parisienne (les usagers du métro parisien), invités à venir en Bourgogne."],
"G3": ["geo-faible", "tourisme|agence|parc naturel|collectif", "Deux acteurs parmi : Bourgogne-Franche-Comté Tourisme, les agences de développement touristique (Côte-d'Or, Nièvre, Saône-et-Loire, Yonne), le Parc naturel régional du Morvan, le Collectif Tourisme Bourgogne."],
"G4": ["geo-faible geo-productif", "label|qualite|origine;concurrence|danemark|belgique|made in france;environnement|ecoresponsable", "L'IGP est un label officiel européen qui garantit l'origine et la qualité des sapins : elle permet de valoriser la production française face à la concurrence du Danemark et de la Belgique, de mieux vendre, et elle garantit une culture plus respectueuse de l'environnement (réduction des engrais et pesticides)."],
"G5": ["geo-faible", "atout|attractif;nature|cadre de vie|paysage;tourisme;production|savoir-faire|label", "Les espaces de faible densité ont des atouts : un cadre de vie naturel et des paysages préservés (Parc naturel régional) qui attirent les touristes, notamment les citadins ; des productions agricoles de qualité reconnues par des labels (sapins du Morvan, IGP) ; des acteurs qui font leur promotion. Ces atouts les rendent attractifs pour les visiteurs comme pour de nouveaux habitants."],
"H1": ["hg-guerres hg-dc", "petain;anti-democratique|autoritaire;collaboration;antisemitisme|juifs;de gaulle|18 juin;jean moulin|cnr;liberation|1944", "Introduction : en 1940, après la défaite, la IIIe République disparaît. I. Le régime de Vichy (1940-1944), dirigé par le maréchal Pétain : régime anti-démocratique et autoritaire (pleins pouvoirs, fin des élections), « Révolution nationale » (Travail, Famille, Patrie), collaboration avec l'Allemagne nazie (entrevue de Montoire, STO, police française), politique antisémite (statut des Juifs de 1940, rafle du Vél d'Hiv en juillet 1942, déportations). II. La Résistance : appel du général de Gaulle le 18 juin 1940 depuis Londres, France libre ; résistance intérieure (réseaux, sabotages, presse clandestine, maquis) ; unification par Jean Moulin et création du Conseil national de la Résistance (1943), dont le programme défend les valeurs républicaines (démocratie, droits sociaux). III. La Libération (1944) : débarquements, rôle des FFI, gouvernement provisoire de De Gaulle qui rétablit la République et la démocratie (droit de vote des femmes, 1944). Conclusion."],
"H2": ["hg-repere", "1936;1933;1917;1914;1918", "Victoire du Front populaire : 1936 ; Hitler devient chancelier : 1933 ; révolution russe : 1917 ; Première Guerre mondiale : 1914-1918 ; un événement de la Seconde Guerre mondiale, par exemple le débarquement en Normandie (6 juin 1944) ou l'appel du 18 juin 1940."],
"E1": ["emc-engagement", "jeveuxaider|plateforme", "La création de la plateforme JeVeuxAider.gouv.fr, qui met en relation bénévoles et associations."],
"E2": ["emc-engagement", "interet general|solidarite|isolement|nature|sante|sport|aider", "Deux objectifs parmi : agir pour l'intérêt général, la solidarité et l'insertion, lutter contre l'isolement, protéger la nature, la santé pour tous, le sport pour tous, aider les plus fragiles."],
"E3": ["emc-valeurs", "fraternite", "La fraternité."],
"E4": ["emc-valeurs emc-engagement", "fraternite|solidarite;egalite|intérêt general|liberte|citoyen", "Le bénévolat fait vivre la fraternité (aider les autres, solidarité) et l'égalité (aider les plus fragiles à accéder aux mêmes droits) ; c'est un engagement libre au service de l'intérêt général, qui fait participer les citoyens à la vie de la République."],
"E5": ["emc-engagement emc-situation", "benevol|engager;domaine|association;fraternite|solidarite|egalite;action|idee|concret", "Lettre (6 à 8 lignes, sans signature) : formule d'appel ; domaine choisi (par exemple solidarité : aide aux personnes âgées isolées, ou protection de la nature) ; une action concrète (rendre visite et faire la lecture à des personnes âgées, collecte alimentaire, nettoyage d'un espace naturel) ; lien avec les valeurs de la République (fraternité, solidarité, égalité) ; formule de politesse."]
},

"FR_2026_Metropole": {
"1": ["fr-comp", "peur|attente|guet|illusion;bruit|baionnette|erreur;coup de feu|combat|riposte;calme|nuit sereine|retour au calme", "Propositions : lignes 1 à 17 « Une présence invisible » (l'attente angoissée) ; lignes 18 à 32 « Le bruit de la baïonnette » (la fausse alerte et le soulagement) ; lignes 33 à 36 « L'attaque soudaine » (le coup de feu et la riposte) ; ligne 37 « Le retour au calme »."],
"2": ["fr-comp", "peur|angoisse|frayeur|inquietude|tension;citation|«|l\\.", "Le narrateur éprouve de la peur, une angoisse intense. Citations : « J'aurais crié de frayeur » (l. 5) ; « Des gouttes de sueur me coulaient entre les omoplates » (l. 11) ; « Je sentais mon cœur battre » (l. 8) ; « tout commençait à me faire mal tellement ma tension était aiguë » (l. 9)."],
"3": ["fr-procedes fr-comp", "phrases courtes|phrase non verbale|phrases nominales;repetition|rien;points de suspension;present|imparfait|changement de temps", "1) Les phrases très courtes, parfois non verbales, et la répétition de « Rien. / Toujours rien. / Rien. » (l. 15-17) créent un rythme haché et traduisent l'attente insupportable. 2) Les points de suspension (« Mais si… J'entends comme un bruit d'herbe froissée… ») et le passage au présent rendent le guet haletant, comme si le lecteur vivait la scène avec le narrateur."],
"4": ["fr-comp", "soupir|soulagement;se parle|pauvre blaise|tutoie|ironie;explique|comprend|baionnette", "Il se rassure en se disant que s'il entend les ennemis, le danger est moins proche (« je pousse un soupir de soulagement », l. 20-21). Il comprend que le bruit venait de sa propre baïonnette (l. 25-28) et se parle à lui-même avec humour pour se détendre : « Pauvre Blaise, me dis-je, en me détendant, tu as eu une sacrée frousse ! » (l. 32)."],
"5": ["fr-comp fr-procedes", "voir|nuit|noir|ne voyais rien;impression|illusion|croyais;sens|ouie|entendais;modalisation|peut-etre|devait", "1) L'obscurité empêche de voir : « Je ne voyais rien, mais j'étais sûr qu'un homme était là » (l. 3-4). 2) Le narrateur hésite entre illusion et réalité : « Étais-je victime d'une illusion des sens ? » (l. 3), « j'avais l'impression » (l. 1). 3) Les bruits sont mal interprétés : le « bruit d'herbe froissée » qu'il prenait pour des Allemands venait de sa baïonnette (l. 26-28) ; pourtant le coup de feu final (l. 33) montre qu'un ennemi était bien là."],
"6": ["fr-image", "nuit|obscurite|sombre;soldat|tranchee|fusil|baionnette;peur|tension|visage;difference|contrairement|alors que", "Arguments possibles : 1) L'atmosphère : comme le texte (« la belle nuit », « seul dans le noir »), l'image montre une scène sombre et menaçante de la Première Guerre mondiale. 2) La peur du soldat : le visage tendu, le corps aux aguets, l'arme à la main rappellent la tension du narrateur (« ma tension était aiguë », fusil et baïonnette). 3) Limite : l'image montre plusieurs soldats ou un moment différent, alors que le texte insiste sur la solitude et sur ce qui ne se voit pas. Chaque argument doit décrire un détail précis de l'image et citer le texte."],
"7": ["fr-temps", "entends;approche;indicatif;present;narration|actualisation|vivant|presenter l.action", "a) « entends » et « (s')approche » : indicatif présent. b) Présent de narration : il rend le récit plus vivant, comme si l'action se déroulait sous les yeux du lecteur, au moment même où le narrateur la vit."],
"8": ["fr-classe", "pronom;personnel;cod|complement d.objet direct", "a) « les » est un pronom personnel (il remplace « les autres »). b) Il est complément d'objet direct (COD) du verbe « attends »."],
"9": ["fr-lexique", "in;vis;ible;prefixe;radical;suffixe;voir|vu;visible|vision|visuel|viser", "a) in- (préfixe qui exprime le contraire), -vis- (radical, du latin videre, voir), -ible (suffixe : qui peut être). b) « Invisible » signifie qu'on ne peut pas voir. Mot de la même famille : visible, vision, visuel, revoir…"],
"10": ["fr-reecriture", "nous les attendons;prets;notre attention;nos index|notre index;nous nous rendons compte;nos mains tremblent|notre main tremble;nous prenions;vers nous;nos baionnettes|notre baionnette", "« nous les attendons, prêts à tirer… et c'est alors que concentrant toute notre attention sur nos index placés sur la gâchette, c'est alors que nous nous rendons compte que nos mains tremblent nerveusement et que ce bruit d'herbe foulée, que nous prenions pour l'approche de deux ou trois Allemands rampant imperceptiblement vers nous, était causé par la pointe de nos baïonnettes ». On accepte aussi « notre index placé », « notre main tremble » et « notre baïonnette » si l'idée d'un objet par soldat n'est pas retenue ; « prêts » doit être au pluriel."]
},

"FR-REDAC_2026_Metropole": {
"IMAG": ["fr-imagination", "caporal|camarades|hommes;dialogue|tiret|guillemet;heroique|courage|brave;peur|masque|cache|mensonge;premiere personne|je", "Attendus : récit à la première personne (le narrateur), dans la continuité du texte de Cendrars (tranchées, nuit, Première Guerre mondiale) ; scène au campement avec ses camarades ; dialogues bien ponctués ; le narrateur exagère son courage et cache sa peur (combat imaginaire, ennemis nombreux, exploits) — on peut laisser deviner au lecteur qu'il ment (gêne, détails contradictoires). Paragraphes, vocabulaire précis, temps du passé cohérents (passé simple, imparfait), au moins 35 lignes."],
"REFL": ["fr-reflexion", "introduction;histoire|passe|epoque;comprendre|connaitre|apprendre;emotion|identifier|evasion;exemple|roman|film;conclusion", "Plan possible : I. Découvrir le passé et le comprendre (connaissances historiques, ex. L'Homme foudroyé, Les Sentiers de la gloire, Le Journal d'Anne Frank, Maus). II. Ressentir et se mettre à la place d'autres personnes (émotion, empathie, mémoire des guerres). III. S'évader, et réfléchir à notre propre époque (ce qui a changé, les valeurs qui restent, la vigilance face au retour de la guerre). Chaque partie : un argument, un exemple précis (titre, auteur, date), une explication. Introduction (amorce, question, annonce du plan) et conclusion (réponse à la question)."]
}
};
