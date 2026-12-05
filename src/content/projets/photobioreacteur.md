---
# Brouillon : publié après les photos et la vitrine GitHub sans portraits (cahier v3, 5.3).
ordre: 4
publie: false
couche: "distinction"
domaine: "Distinction"
nomCourt: "Photobioréacteur"
titre: "Photobioréacteur instrumenté, 2e prix au Science Hack Day Antananarivo 2023"
titreCarte: "2e prix, Science Hack Day Antananarivo 2023"
titreNav: "Photobioréacteur instrumenté"
titreOnglet: "Photobioréacteur, 2e prix SHD 2023"
description: "Démonstrateur de concours : capteurs, Arduino, serveur Node.js et tableau de bord web ; 2e prix du Science Hack Day Antananarivo 2023."
surtitre: "Distinction · 2e prix"
resume: "Un démonstrateur de concours : une culture d’algues dans un bioréacteur, des capteurs reliés à une carte Arduino et un tableau de bord web pour suivre les mesures."
phrase: "Photobioréacteur instrumenté : capteurs, carte Arduino, serveur Node.js et tableau de bord web, en équipe de 4."
technique: []
etiquettes:
  pilier: "Distinction"
  techniques: ["Arduino", "Node.js", "Capteurs"]
# Palmarès lu en entier le 4 décembre 2026 : « 2ème Prix : Purificateur d’air naturel », 9e édition.
preuve: { type: "prix", lien: "http://antananarivo.sciencehackday.org/shd-les-projets-et-des-photos/", consulte: "2026-12-04" }
fiche:
  - { etiquette: "Événement", valeur: "Science Hack Day Antananarivo, 9e édition, du 8 au 10 septembre 2023, organisé par le CIDST" }
  - { etiquette: "Nom au palmarès", valeur: "Purificateur d’air naturel" }
  - { etiquette: "Équipe", valeur: "Groupe 06 : Freddy, Tahiana Mirantsoa, Nambinintsoa N. Mathieu, Nomena Lalaina Ignace" }
  - { etiquette: "Mon rôle", valeur: "Maquette, électronique, code Arduino, serveur, tableau de bord" }
  - { etiquette: "État", valeur: "Prototype démonté ; logiciel relancé en mode démonstration le 9 novembre 2026" }
chiffres:
  - { valeur: "2e", libelle: "prix", source: "Palmarès officiel, lu le 4 décembre 2026" }
  - { valeur: "4", libelle: "membres", source: "Palmarès officiel" }
  - { valeur: "3", libelle: "jours de concours", source: "Palmarès officiel : du 8 au 10 septembre 2023" }
probleme: "La pollution de l’air s’aggrave, notamment à cause des combustions et de l’industrie. Pour le Science Hack Day Antananarivo 2023, dans l’esprit des objectifs de développement durable, notre équipe a voulu montrer une solution inspirée de la nature plutôt qu’une machine de plus : des microalgues, qui absorbent le CO₂ et rejettent de l’oxygène par photosynthèse. Pour bien pousser, elles ont besoin d’un milieu stable ; nous avons donc construit en trois jours un photobioréacteur instrumenté, dont les capteurs suivent les conditions de culture."
role: "J’ai réalisé la maquette, l’électronique, le code Arduino, le serveur Node.js et le tableau de bord. La présentation a été préparée par un autre membre ; l’oral a été fait par toute l’équipe."
architecture:
  forme: "flux"
  boites:
    - { titre: "Capteurs", detail: "DHT11 et MQ135" }
    - { titre: "Arduino UNO R3", detail: "Lecture des capteurs" }
    - { titre: "Liaison série", detail: "USB, 9 600 bauds" }
    - { titre: "Serveur Node.js", detail: "Express et serialport" }
    - { titre: "Tableau de bord", detail: "HTML, CSS, JavaScript" }
  legende: "Les mesures partent des capteurs (température, humidité, gaz), passent par la carte Arduino et la liaison série, puis s’affichent dans le navigateur."
demarche:
  - { titre: "Maquette", texte: "Une petite maison en bois abritant le récipient de culture." }
  - { titre: "Électronique", texte: "Capteurs et ventilateurs reliés à la carte Arduino." }
  - { titre: "Logiciel", texte: "Lecture série, serveur, tableau de bord web." }
  - { titre: "Présentation", texte: "Démonstration devant le jury, par toute l’équipe." }
resultats:
  legende: "Ce qui prouve le résultat"
  colonnes: ["Résultat", "Source"]
  lignes:
    - ["2e prix du Science Hack Day Antananarivo 2023 (9e édition)", "Palmarès officiel du concours, consulté le 4 décembre 2026"]
    - ["Participation", "Attestation du CIDST du 10 septembre 2023 (copie sur demande)"]
  note: "Badge « Prix officiel » : confirmé par le palmarès publié sur le site du concours."
limites: "Capteur MQ135 non calibré et non spécifique au CO₂. pH simulé : la sonde n’a pas pu être intégrée. Ventilation en cycle fixe, sans réglage d’après les mesures. Aucune mesure d’efficacité. Boucle de lecture bloquante dans le code Arduino."
exploitation: "Capteurs, liaison série, serveur, tableau de bord : c’est la chaîne de toute supervision, en miniature."
appris:
  - "Une solution peut s’inspirer de la nature : des microalgues plutôt qu’une machine de plus"
  - "Mesurer un milieu vivant ne suffit pas : il faut aussi le régler d’après les mesures, ce que notre prototype ne faisait pas encore"
  - "Relier un système embarqué et une application web, en équipe et en trois jours"
liens:
  - { texte: "Vitrine GitHub (code complet sur demande)", href: "https://github.com/maheryfreddy-telecom", public: false }
  - { texte: "Palmarès officiel du Science Hack Day (site du concours, connexion non chiffrée)", href: "http://antananarivo.sciencehackday.org/shd-les-projets-et-des-photos/", public: true }
---
