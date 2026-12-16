---
# 15 déc. 2026 : page écrite à partir du brouillon de Freddy (portfolio-brouillons) et recoupée avec resultats/resultats.md
# et data/ du dépôt supervision-ensp-zabbix (campagne du 14 décembre 2026).
# Le décompte « 11 pannes sur 12 » ne s’affiche jamais seul : un tirage au hasard en trouve 10 en moyenne (voir la note).
ordre: 2
publie: true
couche: 5
domaine: "Exploitation"
nomCourt: "Supervision du réseau"
titre: "Superviser un réseau de 25 routeurs et détecter ses pannes"
titreCarte: "Superviser 25 routeurs et détecter leurs pannes"
titreNav: "Supervision et détection de pannes"
titreOnglet: "Supervision Zabbix et détection de pannes"
description: "Zabbix supervise 25 routeurs Huawei simulés ; 12 pannes provoquées mesurent la détection par seuil, par IA (IsolationForest) et le regroupement des alarmes."
surtitre: "Couche Exploitation"
resume: "J’ai mis sous supervision Zabbix le réseau OSPF de 25 routeurs de mon projet précédent, puis j’ai provoqué 12 pannes dont je connais l’heure exacte. Objectif : mesurer ce que trouvent vraiment les alarmes de Zabbix, une règle de seuil et un modèle d’IA, et réduire le nombre d’alarmes à traiter en les regroupant par incident."
phrase: "12 pannes provoquées pour comparer Zabbix, une règle de seuil et l’IA ; 21 alarmes ramenées à 12 incidents."
technique: ["Zabbix 7.0", "SNMP", "syslog", "Python", "IsolationForest"]
etiquettes:
  pilier: "Exploitation"
  techniques: ["Supervision", "Détection d’anomalies", "Corrélation d’alarmes"]
preuve:
  type: "teste"
  date: "2026-12-14"
  captures: ["/img/projets/supervision-carte.webp", "/img/projets/supervision-trafic.webp", "/img/projets/supervision-alarmes.webp", "/img/projets/supervision-chronologie.webp"]
fiche:
  - { etiquette: "Année", valeur: "Novembre et décembre 2026" }
  - { etiquette: "Contexte", valeur: "Projet personnel, sur le thème de stage que je propose" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Outils", valeur: "Zabbix 7.0 LTS, rsyslog, Debian 12, Huawei eNSP, Python (pandas, scikit-learn)" }
  - { etiquette: "Preuves", valeur: "Code, configurations, données de la campagne et 5 guides, dans le dépôt" }
chiffres:
  - { valeur: "25", libelle: "routeurs supervisés en SNMP et syslog", source: "data/routeurs.csv ; capture 02" }
  - { valeur: "12", libelle: "pannes provoquées, 4 scénarios joués 3 fois", source: "data/pannes.csv, 14 décembre 2026" }
  - { valeur: "86 %", libelle: "des minutes signalées par l’IA tombent dans une panne, contre 41 % au hasard", source: "resultats/resultats.md (28 minutes signalées)" }
  - { valeur: "3 sur 3", libelle: "pics de trafic repérés par l’IA ; aucun par les alarmes de Zabbix", source: "resultats/resultats.md" }
  - { valeur: "−43 %", libelle: "d’éléments à traiter : 21 alarmes deviennent 12 incidents", source: "resultats/incidents.csv" }
  - { valeur: "2 h 20", libelle: "de campagne de pannes, chacune notée à la seconde", source: "data/pannes.csv (11 h 56 à 14 h 16)" }
probleme: "Un centre de supervision se pose toujours deux questions. Voit-on toutes les pannes ? Un pic de trafic ou une coupure de 20 secondes n’ouvre pas forcément d’alarme. Et combien d’alarmes pour une seule cause ? Un routeur isolé fait aussi sonner ses voisins. Dans un vrai réseau, la liste exacte des pannes n’est jamais connue, donc la réponse n’est pas mesurable. Ici, je provoque chaque panne et je note son début et sa fin."
role: "Tout le projet : serveur Debian et Zabbix, liaison avec le réseau simulé, configuration SNMP et syslog des 25 routeurs, scripts d’automatisation, campagne de pannes, détection, évaluation et documentation."
architecture:
  forme: "flux"
  boites:
    - { titre: "Réseau", detail: "25 routeurs Huawei, OSPF, 6 zones (eNSP)" }
    - { titre: "Liaison", detail: "Tunnel UDP entre eNSP et la machine virtuelle Debian" }
    - { titre: "Collecte", detail: "Zabbix en SNMP, rsyslog pour les journaux" }
    - { titre: "Analyse", detail: "Python : 9 mesures par minute" }
    - { titre: "Résultat", detail: "Minutes anormales et incidents regroupés" }
  legende: "Tout tourne sur un seul PC Windows 11. Zabbix interroge chaque routeur sur une adresse de loopback annoncée en OSPF : elle reste joignable tant qu’il existe un chemin, quel que soit le lien coupé."
demarche:
  - { titre: "Préparer le serveur", texte: "Machine virtuelle Debian 12 sans interface graphique, Zabbix 7.0 LTS avec MariaDB et Apache, administrée en SSH." }
  - { titre: "Relier le réseau simulé", texte: "Un tunnel UDP entre le Cloud d’eNSP et VirtualBox : la machine virtuelle rejoint le réseau des routeurs sans pilote de capture." }
  - { titre: "Superviser par paliers", texte: "SNMP et syslog sur 3 routeurs, vérification, puis sur les 22 autres." }
  - { titre: "Automatiser", texte: "Les 25 hôtes, leurs étiquettes (région, zone, rôle), la carte et le tableau de bord sont créés en Python par l’API Zabbix." }
  - { titre: "Provoquer les pannes", texte: "Un script coupe une interface ou crée un pic de trafic, attend, rétablit et note les heures. Les interfaces sont rétablies même si le script s’interrompt." }
  - { titre: "Détecter", texte: "Une référence simple (moyenne + 3 écarts-types sur l’heure précédente), puis IsolationForest, un modèle qui ne voit jamais la liste des pannes." }
  - { titre: "Regrouper les alarmes", texte: "Deux alarmes nées à moins de 2 minutes, sur le même routeur ou sur deux voisins, forment un seul incident." }
  - { titre: "Comparer au hasard", texte: "1 000 tirages d’un détecteur aléatoire, évalués avec les mêmes règles, pour savoir ce que valent vraiment les résultats." }
resultats:
  legende: "Campagne du 14 décembre 2026 : pannes détectées, par scénario et par méthode"
  colonnes: ["Scénario", "Règle de seuil", "IsolationForest", "Alarmes Zabbix"]
  lignes:
    - ["Lien du cœur coupé, 5 min", "2 sur 3", "2 sur 3", "3 sur 3"]
    - ["Pic de trafic, 3 min", "2 sur 3", "3 sur 3", "0 sur 3"]
    - ["Lien instable, 5 coupures de 20 s", "1 sur 3", "3 sur 3", "2 sur 3"]
    - ["Routeur isolé, 5 min", "3 sur 3", "3 sur 3", "3 sur 3"]
    - ["Total", "8 sur 12", "11 sur 12", "8 sur 12"]
    - ["Minutes signalées tombant dans une panne", "30 sur 38 (79 %)", "24 sur 28 (86 %)", "Sans objet"]
  note: "Le total se lit avec prudence : les pannes sont rapprochées, et un détecteur qui signale des minutes au hasard en trouverait déjà 10 sur 12 en moyenne. La mesure qui compte est la dernière ligne : 86 % pour IsolationForest, contre 41 % au hasard. Les approches se complètent : la seule panne que le modèle ne voit pas, Zabbix la signale."
captures:
  - { image: "/img/projets/supervision-carte.webp", largeur: 1200, hauteur: 811, alt: "Carte Zabbix du réseau : cœur en anneau de cinq routeurs et cinq régions, les 25 routeurs à l’état OK.", legende: "Carte du réseau dans Zabbix, créée par script : 25 routeurs, tous joignables (14 décembre 2026)." }
  - { image: "/img/projets/supervision-trafic.webp", largeur: 1200, hauteur: 325, alt: "Courbe du trafic des liens du cœur dans Zabbix, avec trois pics nets.", legende: "Trafic du cœur pendant la campagne : les trois pics provoqués, sans aucune alarme de Zabbix." }
  - { image: "/img/projets/supervision-alarmes.webp", largeur: 1200, hauteur: 760, alt: "Liste Zabbix de 21 alarmes résolues : liens coupés, routeur R13 injoignable et temps de réponse élevés.", legende: "Les 21 alarmes de la campagne, avant leur regroupement en 12 incidents." }
  - { image: "/img/projets/supervision-chronologie.webp", largeur: 1200, hauteur: 943, alt: "Chronologie : trafic, interfaces coupées, routeurs injoignables et lignes syslog, avec les 12 pannes en rouge et les détections de chaque méthode.", legende: "Les 12 pannes (zones rouges), les mesures et les détections, minute par minute." }
limites:
  - { titre: "Réseau simulé", texte: "les compteurs, les horloges et les temps de reconvergence d’eNSP ne sont pas ceux d’un vrai équipement." }
  - { titre: "Peu de pannes", texte: "12 pannes en 2 h 20, sans jeu de validation séparé. Ce sont des tendances, pas des performances garanties." }
  - { titre: "Test indulgent", texte: "les pannes occupent 41 % des minutes. Un détecteur au hasard fait aussi bien au décompte des pannes dans 6 % des tirages : l’écart reste à confirmer." }
  - { titre: "Résultat sensible aux réglages", texte: "de 7 à 12 pannes trouvées selon la part de minutes jugées anormales ; 10 sur 12, avec 2 fausses alertes, sans marge avant le début des pannes." }
  - { titre: "Regroupement local", texte: "seuls les routeurs voisins sont reliés ; un effet à plusieurs sauts reste un incident séparé." }
  - { titre: "Sécurité de laboratoire", texte: "SNMPv2c et telnet suffisent ici, pas dans un réseau d’entreprise." }
  - { titre: "Prochaine étape", texte: "une campagne de 24 heures avec des pannes rares, SNMPv3 et SSH." }
exploitation: "C’est le travail d’un centre de supervision, à petite échelle : collecter, voir ce que les alarmes ne montrent pas, et remettre à l’opérateur un incident au lieu de plusieurs alarmes. La même démarche peut s’appliquer aux données d’une entreprise, en partant de ses alarmes et de ses pannes passées."
appris:
  - "Une supervision ne voit que ce qu’on lui demande de surveiller"
  - "SNMP et syslog se complètent : le journal garde la trace des coupures très courtes"
  - "Un taux de détection n’a de sens que comparé au hasard"
liens:
  - { texte: "Dépôt GitHub : code, configurations, données et résultats", href: "https://github.com/FreddyMahery/supervision-ensp-zabbix", public: true }
  - { texte: "Guide : détection, évaluation et regroupement des alarmes", href: "https://github.com/FreddyMahery/supervision-ensp-zabbix/blob/main/docs/04-detection-et-correlation.md", public: true }
  - { texte: "Guide : architecture et liaison entre eNSP et la machine virtuelle", href: "https://github.com/FreddyMahery/supervision-ensp-zabbix/blob/main/docs/01-architecture-et-pont.md", public: true }
---
