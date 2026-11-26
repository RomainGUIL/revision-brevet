/* MÉTHODE — écrite à la main (page « Méthode »).
   METHODE = [ { ep, titre, intro, etapes: [ [titre, explication] ], exemples: [ { q, faible, nf, bonne, nb, pourquoi } ] } ]
   Les exemples comparent une réponse faible et une réponse complète. Les notes sont indicatives (barèmes officiels non publics). */
window.METHODE = [
{ ep: "FR", titre: "Français — répondre aux questions sur le texte",
  intro: "Le correcteur attend une réponse rédigée et prouvée par le texte : une affirmation sans citation rapporte peu de points.",
  etapes: [
    ["Lire le texte deux fois", "Une première fois pour comprendre l'histoire (qui, où, quand, que se passe-t-il), une seconde avec les questions en tête, en soulignant les passages utiles."],
    ["Reprendre la question dans la réponse", "Question : « Quel sentiment éprouve le narrateur ? » → « Le narrateur éprouve de la peur… »."],
    ["Citer puis expliquer", "Une citation courte entre guillemets avec la ligne (l. 5), puis une phrase qui explique ce qu'elle montre."],
    ["Nommer les procédés", "Comparaison, métaphore, énumération, répétition, phrases courtes… et dire l'effet produit sur le lecteur."],
    ["Relire en fin d'épreuve", "Accords, conjugaison, homophones (a/à, et/est, ses/ces) : l'orthographe compte dans toutes les réponses."]
  ],
  exemples: [
    { q: "(Brevet 2026, question 2) Quel sentiment éprouve le narrateur au début de l'extrait ? Justifiez avec deux citations.",
      faible: "Il a peur.", nf: "1 / 4 (environ)",
      bonne: "Le narrateur éprouve une peur intense. Il avoue : « J'aurais crié de frayeur » (l. 5), ce qui montre qu'il est au bord de la panique. Son corps trahit cette angoisse : « Des gouttes de sueur me coulaient entre les omoplates » (l. 11).", nb: "4 / 4",
      pourquoi: "Elle nomme le sentiment avec précision, donne deux citations avec les lignes et explique chacune : c'est exactement ce que demande « justifiez »." }
  ]
},
{ ep: "FR", titre: "Français — la rédaction",
  intro: "Deux sujets au choix : imagination (un récit) ou réflexion (une argumentation). Lis les deux, choisis celui où tu as le plus d'idées, et respecte chaque consigne.",
  etapes: [
    ["Souligner les consignes", "Personnage, point de vue (je / il), temps du récit, situation imposée, longueur minimale (souvent une page et demie ou deux)."],
    ["Faire un plan au brouillon (10 minutes)", "Imagination : situation de départ, péripéties, fin. Réflexion : deux ou trois idées, chacune avec un exemple précis."],
    ["Écrire en paragraphes", "Un paragraphe = une étape ou une idée, avec un alinéa. Dialogues : guillemets, tirets, retour à la ligne."],
    ["Enrichir le vocabulaire", "Verbes précis, sentiments nommés, connecteurs logiques (de plus, cependant, ainsi) dans la réflexion."],
    ["Garder 10 minutes de relecture", "Accords sujet-verbe, participes passés, ponctuation."]
  ],
  exemples: []
},
{ ep: "MATH", titre: "Mathématiques — rédiger une solution",
  intro: "Toute trace de recherche est prise en compte, même si le résultat est faux : écris toujours ta démarche.",
  etapes: [
    ["Automatismes : aller vite et juste", "20 minutes sans calculatrice : calcul mental, fractions, pourcentages, lecture de graphique. Ne reste pas bloqué : passe et reviens."],
    ["Annoncer la propriété utilisée", "« D'après le théorème de Pythagore… », « D'après la réciproque de Thalès… » : citer la propriété rapporte des points."],
    ["Écrire les calculs complets", "Formule, remplacement par les valeurs, résultat avec l'unité (cm, cm², cm³, €, %)."],
    ["Répondre par une phrase", "« Le triangle ABC est rectangle en A. » « On peut faire 28 sachets. »"],
    ["Vérifier la vraisemblance", "Une longueur plus grande que l'hypoténuse, une probabilité supérieure à 1 ou un prix négatif signalent une erreur."]
  ],
  exemples: [
    { q: "(Brevet 2026, exercice 2) Montrer que le triangle ABC est rectangle (AB = 6,4 cm, AC = 4,8 cm, BC = 8 cm).",
      faible: "6,4² + 4,8² = 64 donc il est rectangle.", nf: "1 / 2 (environ)",
      bonne: "Le plus grand côté est [BC]. D'une part BC² = 8² = 64. D'autre part AB² + AC² = 6,4² + 4,8² = 40,96 + 23,04 = 64. On a BC² = AB² + AC², donc d'après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en A.", nb: "2 / 2",
      pourquoi: "Elle calcule les deux membres séparément, nomme la réciproque (et non le théorème) et précise le sommet de l'angle droit." }
  ]
},
{ ep: "HG", titre: "Histoire-géographie et EMC",
  intro: "Trois exercices : analyser des documents, rédiger un développement construit, puis une situation pratique en EMC. Les dates repères et le vocabulaire précis font la différence.",
  etapes: [
    ["Analyser les documents", "Présenter le document (nature, auteur, date), prélever les informations demandées en citant, puis expliquer avec tes connaissances."],
    ["Rédiger le développement construit", "Une introduction (sujet, dates, lieux), deux ou trois paragraphes avec dates, acteurs et exemples précis, une conclusion. Pas de liste à puces."],
    ["Connaître les repères", "1914-1918, 1917, 1933, 1936, 1939-1945, 18 juin 1940, 1944, 1947-1991, 1957, 1958, 1962, 1989, 1992."],
    ["Réussir la situation pratique d'EMC", "Respecter la forme demandée (lettre, affiche, discours), citer les valeurs de la République, proposer une action concrète, ne jamais signer de ton vrai nom."]
  ],
  exemples: []
},
{ ep: "SCI", titre: "Sciences — exploiter des documents et justifier",
  intro: "Deux disciplines en une heure : 30 minutes chacune. On évalue surtout ta capacité à prélever des informations et à raisonner.",
  etapes: [
    ["Lire la question jusqu'au bout", "Repérer le verbe : citer, calculer, montrer, expliquer, justifier."],
    ["Prélever des valeurs précises", "Dans un graphique ou un tableau, recopier la valeur avec son unité (0,5 A ; 60 g ; 15 °C)."],
    ["Calculer proprement", "Formule (v = d ÷ t), application numérique, résultat avec unité."],
    ["Rédiger les explications", "Pour « montrer que » ou « expliquer » : relier les documents entre eux avec des connecteurs (or, donc, c'est pourquoi)."]
  ],
  exemples: [
    { q: "(Brevet 2026, SVT question 3) Montrer que le réchauffement climatique peut augmenter les pluies des épisodes méditerranéens.",
      faible: "Parce qu'il fait plus chaud, il pleut plus.", nf: "1 / 4 (environ)",
      bonne: "Le réchauffement climatique augmente la température de la mer (document 3). Or plus la mer est chaude, plus l'évaporation est importante (document 2B). De plus, un air plus chaud contient davantage de vapeur d'eau (document 3). Au contact des reliefs, cette masse d'air très humide se condense en nuages et provoque des pluies violentes (document 2A) : les inondations deviennent plus probables.", nb: "4 / 4",
      pourquoi: "Elle utilise les trois documents demandés, les cite et enchaîne les étapes avec des connecteurs logiques jusqu'à la conclusion." }
  ]
},
{ ep: "ORAL", titre: "Oral du brevet — présenter son projet",
  intro: "15 minutes : 5 minutes d'exposé puis 10 minutes d'entretien. Le jury note la qualité de l'expression et la maîtrise du sujet.",
  etapes: [
    ["Choisir un projet que tu maîtrises", "Projet d'EPI, parcours Avenir, citoyen, artistique ou santé, stage, voyage… Tu dois pouvoir expliquer ce que TU as fait."],
    ["Construire l'exposé en 5 parties", "Présentation du projet, ce que tu as fait, les difficultés et solutions, ce que tu as appris, ton bilan personnel."],
    ["S'entraîner à voix haute avec un chronomètre", "Viser 5 minutes, sans lire. Un support (diaporama, objet) sert de repère, pas de texte à lire."],
    ["Préparer l'entretien", "Lister les questions probables (pourquoi ce projet ? qu'aurais-tu fait autrement ?) et répondre par des phrases complètes."]
  ],
  exemples: [
    { q: "(Question classique du jury) Pourquoi avez-vous choisi ce projet ?",
      faible: "Parce que c'était obligatoire.", nf: "réponse insuffisante",
      bonne: "J'ai choisi notre projet de jardin pédagogique parce que je m'intéresse à l'environnement et que j'y ai eu un vrai rôle : j'ai organisé le planning d'arrosage pour la classe. Il m'a appris à travailler en équipe et à tenir un engagement sur plusieurs mois.", nb: "réponse attendue",
      pourquoi: "Elle donne une raison personnelle, montre ce que l'élève a fait lui-même et ce qu'il en a retiré." }
  ]
}
];
