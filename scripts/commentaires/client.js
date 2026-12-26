const hote = document.createElement('div');
const ombre = hote.attachShadow({ mode: 'open' });
ombre.innerHTML = `<style>
:host{all:initial}
*{box-sizing:border-box;font-family:system-ui,sans-serif}
button{font-size:15px;font-weight:600;border:0;border-radius:8px;padding:10px 14px;cursor:pointer;background:#fff;color:#142b2e}
button:focus-visible,textarea:focus-visible{outline:3px solid #e68a1f;outline-offset:1px}
.barre{position:fixed;right:16px;bottom:16px;z-index:2147483646;display:flex;gap:6px;padding:6px;border-radius:12px;background:#142b2e;box-shadow:0 4px 18px #0005}
.barre .on{background:#e68a1f}
.cadre{position:fixed;z-index:2147483644;pointer-events:none;border:3px solid #e68a1f;border-radius:4px;display:none}
.pin{position:absolute;z-index:2147483645;min-width:30px;height:30px;padding:0 6px;transform:translate(-50%,-50%);border:2px solid #fff;border-radius:15px;background:#c2410c;color:#fff;font-size:14px;box-shadow:0 2px 6px #0006}
.boite{position:fixed;z-index:2147483647;width:320px;padding:12px;border-radius:12px;background:#fff;box-shadow:0 8px 30px #0006}
textarea{width:100%;height:96px;padding:10px;font-size:16px;border:1px solid #8a9a9b;border-radius:8px;resize:vertical;color:#142b2e;background:#fff}
.rang{display:flex;gap:8px;margin-top:8px}.rang button{background:#eceae3}.rang .ok{background:#174a50;color:#fff}.rang .suppr{margin-left:auto;color:#a11}
.liste{position:fixed;right:16px;bottom:80px;z-index:2147483646;width:360px;max-width:calc(100vw - 32px);max-height:60vh;overflow:auto;padding:8px;border-radius:12px;background:#fff;color:#142b2e;box-shadow:0 8px 30px #0006;font-size:15px}
.liste a{display:block;padding:10px;border-radius:8px;color:inherit;text-decoration:none;overflow-wrap:anywhere}.liste a:hover{background:#f1efe8}.liste small{display:block;color:#4d6063}
.liste p,.err{margin:0;padding:10px}.err{color:#a11;padding:8px 0 0;font-size:14px}
[hidden]{display:none!important}
</style>
<div class="cadre"></div><div class="pins"></div>
<div class="liste" hidden></div>
<div class="barre"><button class="mode" aria-pressed="false">Comment</button><button class="tout" aria-expanded="false">Notes 0</button></div>`;
document.documentElement.append(hote);
const $ = (s) => ombre.querySelector(s);
let notes = [], actif = false, boite = null;
const ici = location.pathname;

const chemin = (el) => {
  const p = [];
  for (; el && el !== document.body; el = el.parentElement) p.unshift(`${el.localName}:nth-of-type(${[...el.parentElement.children].filter((x) => x.localName === el.localName).indexOf(el) + 1})`);
  return ['body', ...p].join('>');
};
const net = (s) => (s ?? '').replace(/\s+/g, ' ').trim().slice(0, 160);
const trouver = (c) => { try { return document.querySelector(c.selecteur); } catch { return null; } };

function dessiner() {
  $('.tout').textContent = `Notes ${notes.length}`;
  $('.pins').replaceChildren(...notes.filter((c) => c.page === ici).flatMap((c) => {
    const r = trouver(c)?.getBoundingClientRect();
    if (!r || !r.width) return [];
    const b = document.createElement('button');
    b.className = 'pin'; b.textContent = c.n; b.title = c.texte; b.setAttribute('aria-label', `Note ${c.n}: ${c.texte}`);
    b.style.left = `${r.left + scrollX + r.width * c.x}px`; b.style.top = `${r.top + scrollY + r.height * c.y}px`;
    b.onclick = (e) => ouvrir(c, e.clientX, e.clientY);
    return [b];
  }));
  $('.liste').replaceChildren(...(notes.length ? notes.map((c) => {
    const a = document.createElement('a'), s = document.createElement('small');
    a.href = `${c.page}#note-${c.n}`; a.append(`${c.n}. ${c.texte}`, s); s.textContent = c.titrePage;
    a.onclick = (e) => { if (c.page === ici) { e.preventDefault(); aller(c); } };
    return a;
  }) : [Object.assign(document.createElement('p'), { textContent: 'No notes yet. Press Comment, then click anything on the page.' })]));
}
const aller = (c) => trouver(c)?.scrollIntoView({ block: 'center' });
async function envoyer(op, c) {
  const r = await fetch('/__commentaires', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, c }) });
  if (!r.ok) throw new Error('not saved');
  notes = await r.json(); dessiner();
}
function mode(v) {
  actif = v; $('.mode').classList.toggle('on', v); $('.mode').setAttribute('aria-pressed', v);
  $('.mode').textContent = v ? 'Stop commenting' : 'Comment';
  document.documentElement.style.cursor = v ? 'crosshair' : ''; if (!v) $('.cadre').style.display = 'none';
}
function fermer() { boite?.remove(); boite = null; }
function ouvrir(c, x, y) {
  if (boite?.querySelector('textarea').value.trim() && !c.id && !confirm('Discard the note you were writing?')) return;
  fermer();
  boite = document.createElement('div'); boite.className = 'boite';
  boite.innerHTML = '<textarea aria-label="Your note" placeholder="What should change here?"></textarea><div class="rang"><button class="ok">Save</button><button class="non">Cancel</button><button class="suppr">Delete</button></div><p class="err" role="alert" hidden>Not saved. Is the local site still running?</p>';
  const t = boite.querySelector('textarea'); t.value = c.texte ?? '';
  boite.querySelector('.suppr').hidden = !c.id;
  const essayer = async (op, v) => { try { await envoyer(op, v); fermer(); } catch { boite.querySelector('.err').hidden = false; } };
  const garder = () => (t.value.trim() ? essayer('save', { ...c, id: c.id ?? crypto.randomUUID(), texte: t.value.trim() }) : fermer());
  boite.querySelector('.ok').onclick = garder; boite.querySelector('.non').onclick = fermer;
  boite.querySelector('.suppr').onclick = () => essayer('delete', c);
  boite.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') fermer(); if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); garder(); } });
  ombre.append(boite);
  boite.style.left = `${Math.max(8, Math.min(x + 12, innerWidth - 332))}px`; boite.style.top = `${Math.max(8, Math.min(y + 12, innerHeight - 200))}px`;
  t.focus();
}
const dehors = (e) => !e.composedPath().includes(hote);
addEventListener('mousemove', (e) => {
  if (!actif || boite || !dehors(e)) { $('.cadre').style.display = 'none'; return; }
  const r = e.target.getBoundingClientRect?.(); if (!r) return;
  Object.assign($('.cadre').style, { display: 'block', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
}, true);
for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) addEventListener(type, (e) => { if (actif && dehors(e)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
addEventListener('click', (e) => {
  if (!actif || !dehors(e)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const el = e.target, r = el.getBoundingClientRect(), img = el.closest('img') ?? el.querySelector?.('img');
  const titres = [...document.querySelectorAll('h1,h2,h3')].filter((h) => h === el || h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
  ouvrir({ page: ici, titrePage: document.title, selecteur: chemin(el), element: el.localName, contenu: net(el.innerText), image: img?.getAttribute('src') ?? undefined,
    section: net(titres.at(-1)?.innerText), x: (e.clientX - r.left) / (r.width || 1), y: (e.clientY - r.top) / (r.height || 1), ecran: innerWidth }, e.clientX, e.clientY);
}, true);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && actif && !boite) mode(false); });
$('.mode').onclick = () => mode(!actif);
$('.tout').onclick = () => { const l = $('.liste'); l.hidden = !l.hidden; $('.tout').setAttribute('aria-expanded', !l.hidden); };
new ResizeObserver(() => dessiner()).observe(document.body);
addEventListener('load', () => dessiner());
fetch('/__commentaires').then((r) => r.json()).then((l) => { notes = l; dessiner(); const n = location.hash.match(/^#note-(\d+)$/); const c = n && notes.find((x) => x.n === +n[1]); if (c) aller(c); });
