// Lit une page construite : ses sections, et dans chaque section les textes, un par un.
// Utilisé par captures.swift. Les textes cachés (onglets, activités, étapes) sont lus aussi.
const PLV_SECTIONS = (() => {
  const propre = (t) => t.replace(/\s+/g, ' ').trim();
  const ecarter = 'script,style,svg,noscript,template,form,input,select,.photo-fallback,.eyebrow,.section-label,a.button,.button,.retour,[aria-hidden="true"],iframe,video,.video-embed *,.media__title';
  const interne = new Set(['STRONG', 'EM', 'B', 'I', 'A', 'SPAN', 'BR', 'SMALL', 'SUP', 'SUB', 'CITE', 'TIME', 'Q', 'ABBR', 'MARK']);
  function textes(section) {
    const liste = [], vus = new Set();
    const lus = new Set();
    const lire = (e) => {
      if (e.nodeType !== 1 || e.matches(ecarter) || lus.has(e)) return;
      lus.add(e);
      const enfants = [...e.childNodes];
      const direct = enfants.some((n) => n.nodeType === 3 && propre(n.textContent));
      const simple = e.children.length === 0 || [...e.querySelectorAll('*')].every((x) => interne.has(x.tagName));
      if (direct || (simple && propre(e.textContent))) {
        const copie = e.cloneNode(true);
        copie.querySelectorAll(ecarter).forEach((x) => x.remove());
        copie.querySelectorAll('br').forEach((x) => x.replaceWith(' '));
        // « Sokha, 32 ans » et « Phnom Srok » sont deux morceaux côte à côte, pas un seul mot.
        const t = direct || copie.children.length < 2 ? propre(copie.textContent)
          : [...copie.children].map((x) => propre(x.textContent)).filter(Boolean).join(' · ');
        if (t.length > 1 && /[\p{L}\p{N}]/u.test(t) && !vus.has(t)) {
          vus.add(t);
          liste.push({ t, titre: /^H[1-6]$/.test(e.tagName) || !!e.closest('h1,h2,h3,h4,h5,h6,button,summary'), genre: e.tagName.toLowerCase() });
        }
        // Un onglet est suivi de son contenu, même si la page les range ailleurs.
        const panneau = e.getAttribute('role') === 'tab' && document.getElementById(e.getAttribute('aria-controls'));
        if (panneau) lire(panneau);
        return;
      }
      enfants.forEach(lire);
    };
    lire(section);
    return liste;
  }
  const toutes = () => {
    const main = document.querySelector('main');
    let l = [...main.children].filter((e) => !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(e.tagName));
    if (l.length === 1 && l[0].children.length > 1 && !l[0].matches('section')) l = [...l[0].children];
    return l;
  };
  const photos = (section) => {
    const l = [];
    for (const im of section.querySelectorAll('img, figure.photo')) {
      if (im.tagName === 'IMG' && im.closest('figure.photo')) continue;
      const img = im.tagName === 'IMG' ? im : im.querySelector('img');
      const src = im.tagName === 'IMG' ? im.dataset.chemin || im.getAttribute('src') : im.querySelector('small').textContent.trim();
      const chemin = src.replace(/^.*assets\/images\//, '');
      if (!/^[a-z0-9-]+\//.test(chemin)) continue;
      const slide = im.closest('[data-slide]'), r = im.getBoundingClientRect();
      l.push({ e: im, chemin, alt: img ? img.alt : '', ratio: r.height > 40 ? r.width / r.height : 0,
        temoignage: slide ? [...document.querySelectorAll('[data-slide]')].indexOf(slide) : -1 });
    }
    return l;
  };
  return { textes, toutes, photos };
})();
