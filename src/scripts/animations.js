// Animations au défilement et au chargement (cahier v3, 11.3), avec GSAP 3.15.1 et ScrollTrigger.
// Principes (11.1) : jamais bloquant ; aucune boucle ; rien ne bouge avec « réduire les animations ».
// - M15, M06, M04 : le script pose .apparait sur les blocs situés sous le premier écran, puis .est-visible à leur
//   entrée dans l’écran (transitions dans mouvement.css). Filet : un bloc entré dans l’écran s’affiche au plus
//   tard 3 s après, même si le déclencheur ne part pas ; à l’impression, la règle CSS ne s’applique plus.
// - M07 : les entiers des chiffres clés comptent jusqu’à leur valeur (la valeur finale est la seule lue).
// - M03 : l’illustration de l’accueil se dessine une fois, en 5 s au plus.
// - M08 : le schéma OSPF (version ordinateur) s’allume ; bouton « Rejouer ».
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const animationsPermises = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

const sousLePremierEcran = (element) => element.getBoundingClientRect().top > window.innerHeight;

/** M15, M06, M04 : apparition des blocs sous le premier écran. */
function apparitions() {
  const blocs = [];
  const preparer = (element, rang = 0) => {
    element.classList.add('apparait');
    element.style.setProperty('--rang', String(rang));
    blocs.push(element);
  };

  // M06 : couches de projets, de bas en haut
  for (const liste of document.querySelectorAll('.couches, .projets__couches')) {
    if (!sousLePremierEcran(liste)) continue;
    const couches = [...liste.children];
    couches.forEach((couche, i) => preparer(couche, couches.length - 1 - i));
  }
  // M04 : nœuds du parcours, l’un après l’autre, puis leurs traits
  for (const liste of document.querySelectorAll('.noeuds')) {
    if (!sousLePremierEcran(liste)) continue;
    [...liste.children].forEach((noeud, i) => preparer(noeud, i * 2));
  }
  // M15 : titres et contenus des sections
  const exclus = '.couches, .projets__couches, .noeuds';
  for (const element of document.querySelectorAll('main .section .conteneur > *')) {
    if (element.matches(exclus) || element.querySelector(exclus) || element.closest('.titre-page')) continue;
    if (sousLePremierEcran(element)) preparer(element);
  }
  if (!blocs.length) return;

  const montrer = (element) => element.classList.add('est-visible');
  ScrollTrigger.batch(blocs, {
    start: 'top 92%',
    once: true,
    onEnter: (lot) => lot.forEach(montrer),
  });

  // Filet de sécurité : 3 s après l’entrée dans l’écran, le bloc s’affiche quoi qu’il arrive.
  const veille = new IntersectionObserver((entrees) => {
    for (const entree of entrees) {
      if (!entree.isIntersecting) continue;
      veille.unobserve(entree.target);
      window.setTimeout(() => montrer(entree.target), 3000);
    }
  });
  blocs.forEach((bloc) => veille.observe(bloc));
  // Saut vers une ancre : tout s’affiche.
  window.addEventListener('hashchange', () => blocs.forEach(montrer));
}

/** M07 : les quantités entières comptent jusqu’à leur valeur. */
function compteurs() {
  for (const compteur of document.querySelectorAll('.chiffre__compteur[data-valeur]')) {
    const valeur = Number(compteur.dataset.valeur);
    const etat = { n: 0 };
    ScrollTrigger.create({
      trigger: compteur,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        compteur.textContent = '0';
        gsap.to(etat, {
          n: valeur,
          duration: 0.7,
          ease: 'power2.out',
          onUpdate: () => {
            compteur.textContent = String(Math.round(etat.n));
          },
          onComplete: () => {
            compteur.textContent = String(valeur);
          },
        });
      },
    });
  }
}

/** M03 : les liaisons se dessinent, puis trois paquets les parcourent une fois (4 s environ). */
function illustration() {
  const dessin = document.querySelector('.illus');
  if (!dessin) return;
  const liaisons = [...dessin.querySelectorAll('.illus__liaisons path')];
  const paquets = [...dessin.querySelectorAll('.illus__paquet')];
  const trajets = [
    [[110, 170], [210, 250], [330, 300], [410, 305]],
    [[110, 170], [322, 110]],
    [[160, 345], [330, 300], [378, 135]],
  ];
  for (const trait of liaisons) {
    const longueur = trait.getTotalLength();
    gsap.set(trait, { strokeDasharray: longueur, strokeDashoffset: longueur });
  }
  const scene = gsap.timeline({ delay: 0.3 });
  scene.to(liaisons, { strokeDashoffset: 0, duration: 0.6, stagger: 0.1, ease: 'power2.inOut' });
  scene.add('paquets');
  paquets.forEach((paquet, i) => {
    const [debut, ...suite] = trajets[i];
    const parcours = gsap.timeline();
    parcours.set(paquet, { attr: { cx: debut[0], cy: debut[1] } });
    parcours.to(paquet, { opacity: 1, duration: 0.15 });
    for (const [x, y] of suite) parcours.to(paquet, { attr: { cx: x, cy: y }, duration: 0.45, ease: 'none' });
    parcours.to(paquet, { opacity: 0, duration: 0.2 });
    scene.add(parcours, `paquets+=${i * 0.25}`);
  });
  scene.eventCallback('onComplete', () => gsap.set(liaisons, { clearProps: 'strokeDasharray,strokeDashoffset' }));
  window.addEventListener('beforeprint', () => scene.progress(1));
}

/** M08 : le cœur puis les régions s’allument ; un paquet traverse le cœur. */
function schemaOspf() {
  const grand = document.querySelector('.schema-ospf__grand');
  const bouton = document.querySelector('.schema-ospf__rejouer');
  if (!grand || window.getComputedStyle(grand).display === 'none') return;
  const paquet = grand.querySelector('.s-paquet');
  const etapes = paquet.dataset.trajet.split(' ').map((point) => point.split(',').map(Number));

  const scene = gsap.timeline({ paused: true });
  scene.fromTo(grand.querySelector('.s-coeur'), { opacity: 0.25 }, { opacity: 1, duration: 0.45 });
  scene.fromTo(grand.querySelector('.s-anneau'), { opacity: 0 }, { opacity: 1, duration: 0.45 }, '<');
  scene.fromTo(grand.querySelectorAll('.s-liaisons line'), { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.06 });
  scene.fromTo(grand.querySelectorAll('.s-zone'), { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.08 }, '<');
  scene.set(paquet, { attr: { cx: etapes[0][0], cy: etapes[0][1] } });
  scene.to(paquet, { opacity: 1, duration: 0.15 });
  for (const [x, y] of etapes.slice(1)) scene.to(paquet, { attr: { cx: x, cy: y }, duration: 0.5, ease: 'none' });
  scene.to(paquet, { opacity: 0, duration: 0.2 });

  ScrollTrigger.create({ trigger: grand, start: 'top 75%', once: true, onEnter: () => scene.play(0) });
  window.addEventListener('beforeprint', () => scene.progress(1));
  if (bouton) {
    bouton.hidden = false;
    bouton.addEventListener('click', () => scene.play(0));
  }
}

if (animationsPermises) {
  try {
    apparitions();
    compteurs();
    illustration();
    schemaOspf();
  } catch (erreur) {
    // Jamais bloquant : en cas d’erreur, tout redevient visible et immobile.
    document.querySelectorAll('.apparait').forEach((bloc) => bloc.classList.add('est-visible'));
    console.error(erreur);
  }
}
