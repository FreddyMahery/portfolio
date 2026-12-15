---
# Publié le 11 décembre 2026 : dépôt public purificateur-air-cyanobacteries (9 décembre 2026).
# Nom aligné sur le palmarès (« Purificateur d’air naturel ») et sur le dépôt ; l’adresse de la page ne change pas.
# Palmarès lu en entier le 4 décembre 2026 : « 2ème Prix : Purificateur d’air naturel », 9e édition.
ordre: 5
publie: true
couche: "distinction"
domaine: "Distinction"
nomCourt: "Purificateur d’air"
titre: "Purificateur d’air à cyanobactéries, 2e prix au Science Hack Day Antananarivo 2023"
titreCarte: "2e prix, Science Hack Day Antananarivo 2023"
titreNav: "Purificateur d’air à cyanobactéries"
titreOnglet: "Purificateur d’air primé, Science Hack Day 2023"
description: "Prototype de concours : culture de cyanobactéries, capteurs, Arduino, serveur Node.js et tableau de bord web ; 2e prix du Science Hack Day Antananarivo 2023."
surtitre: "Distinction · 2e prix"
resume: "Un prototype construit en un week-end de concours : une culture de cyanobactéries traversée par un flux d’air, des capteurs et deux ventilateurs pilotés par une carte Arduino, et un tableau de bord web qui affiche les mesures en temps réel."
phrase: "Capteurs, carte Arduino, serveur Node.js et tableau de bord web, en équipe de 4."
technique: []
etiquettes:
  pilier: "Distinction"
  techniques: ["Arduino", "Node.js", "Capteurs"]
preuve: { type: "prix", lien: "http://antananarivo.sciencehackday.org/shd-les-projets-et-des-photos/", consulte: "2026-12-04" }
fiche:
  - { etiquette: "Événement", valeur: "Science Hack Day Antananarivo, 9e édition, du 8 au 10 septembre 2023, au CIDST" }
  - { etiquette: "Nom au palmarès", valeur: "Purificateur d’air naturel" }
  - { etiquette: "Équipe", valeur: "Groupe 06 : Freddy, Tahiana Mirantsoa, Nambinintsoa N. Mathieu, Nomena Lalaina Ignace" }
  - { etiquette: "Mon rôle", valeur: "Maquette, électronique, code Arduino, serveur, tableau de bord" }
  - { etiquette: "État", valeur: "Prototype démonté ; code publié en décembre 2026, tableau de bord relançable en mode démonstration" }
chiffres:
  - { valeur: "2e", libelle: "prix", source: "Palmarès officiel, lu le 4 décembre 2026" }
  - { valeur: "4", libelle: "membres", source: "Palmarès officiel" }
  - { valeur: "3", libelle: "jours de concours", source: "Palmarès officiel : du 8 au 10 septembre 2023" }
probleme: "La pollution de l’air nuit à la santé respiratoire. Pour le Science Hack Day Antananarivo 2023, notre équipe a voulu montrer une solution inspirée de la nature plutôt qu’une machine de plus : des cyanobactéries (algues bleu-vert), qui absorbent le CO₂ par photosynthèse. Elles ont besoin d’un milieu stable, autour de 25 à 35 °C ; il fallait donc faire circuler l’air dans la culture et suivre ses conditions avec des capteurs."
role: "J’ai réalisé la maquette, l’électronique, le code Arduino, le serveur Node.js et le tableau de bord. La présentation a été préparée par un autre membre ; l’oral a été fait par toute l’équipe."
architecture:
  forme: "flux"
  boites:
    - { titre: "Capteurs", detail: "DHT11 (température, humidité), MQ135 (gaz)" }
    - { titre: "Arduino UNO", detail: "Lecture et cycle des 2 ventilateurs" }
    - { titre: "Liaison série", detail: "USB, 9 600 bauds" }
    - { titre: "Serveur Node.js", detail: "Express, GET /donnees" }
    - { titre: "Tableau de bord", detail: "Jauges, mises à jour toutes les 2 s" }
  legende: "Les mesures partent des capteurs, passent par la carte Arduino et la liaison série, puis le serveur les expose en JSON au tableau de bord."
demarche:
  - { titre: "Maquette", texte: "Une petite structure en bois abritant la culture, un ventilateur d’aspiration et un de rejet." }
  - { titre: "Tester chaque capteur", texte: "DHT11 et MQ135 testés séparément avant l’assemblage." }
  - { titre: "Protocole série", texte: "Une ligne par mesure, préfixée par une lettre, décodée par le serveur." }
  - { titre: "Tableau de bord", texte: "Serveur Node.js et page web en temps réel." }
  - { titre: "Présentation", texte: "Démonstration devant le jury, par toute l’équipe." }
resultats:
  legende: "Ce qui prouve le résultat"
  colonnes: ["Résultat", "Source"]
  lignes:
    - ["2e prix du Science Hack Day Antananarivo 2023 (9e édition)", "Palmarès officiel du concours, consulté le 4 décembre 2026"]
    - ["Participation", "Attestation du CIDST du 10 septembre 2023 (copie sur demande)"]
    - ["Firmware, serveur et tableau de bord", "Dépôt GitHub public, décembre 2026"]
  note: "Badge « Prix officiel » : confirmé par le palmarès publié sur le site du concours."
captures:
  - { image: "/img/projets/photobioreacteur-tableau-de-bord.webp", largeur: 1200, hauteur: 529, alt: "Tableau de bord web : jauges de température, d’indice de qualité de l’air et de pH, avec un bandeau de mode démonstration.", legende: "Tableau de bord relancé en mode démonstration, valeurs simulées (décembre 2026)." }
photos:
  - { image: "/img/projets/prix-shd2023.webp", largeur: 1024, hauteur: 683, alt: "Les membres du groupe 06, en tee-shirt du Science Hack Day, tiennent le chèque du 2e prix et leurs attestations.", legende: "Remise du 2e prix au Science Hack Day Antananarivo 2023.", credit: "Photo : Science Hack Day Antananarivo." }
limites: "Prototype de concours : l’effet de la culture sur l’air n’a pas été mesuré. Le MQ135, non calibré, donne un indice de gaz, pas une mesure du CO₂. pH simulé, et affiché comme tel : la sonde n’a pas été intégrée dans le temps du concours. Suites possibles : calibrer les capteurs, régler la ventilation d’après les mesures, lire les capteurs sans bloquer la boucle Arduino."
exploitation: "Capteurs, liaison série, serveur, tableau de bord : c’est la chaîne de toute supervision, en miniature."
appris:
  - "Relier un système embarqué et une application web, en équipe et en trois jours"
  - "Tester chaque composant séparément avant l’assemblage"
  - "Un capteur bon marché donne un indice, pas une mesure : il faut le calibrer"
liens:
  - { texte: "Dépôt GitHub : firmware, serveur et tableau de bord", href: "https://github.com/FreddyMahery/purificateur-air-cyanobacteries", public: true }
  - { texte: "Palmarès officiel du Science Hack Day (site du concours, connexion non chiffrée)", href: "http://antananarivo.sciencehackday.org/shd-les-projets-et-des-photos/", public: true }
---
