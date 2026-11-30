import { TELEPHONES } from './data.js?v=20261130b';

// Numéro WhatsApp de vente à renseigner (format international sans +). Vide : WhatsApp s'ouvre avec le message prêt, à transférer.
const WHATSAPP = '';
const BOUTIQUES = {
  'tecno-camon-40': 'https://www.tecno.com/ci/stores/',
  'infinix-note-50-pro': 'https://ci.infinixmobility.com/find-a-store',
  'itel-city-100': 'https://www.itel-life.com/fr/products/phone/city-series/city-100',
};
const V = '20261130b';
const $ = s => document.querySelector(s);
const mv = $('#mv');
const etat = { t: TELEPHONES[0], c: null, p: null };

// placement des points sur le modèle (repère glTF : y vers le haut, écran vers +z)
function placements(t) {
  const { H, W, T } = t.dims, [cx, cy] = t.objectif;
  return {
    photo:    { pos: [W / 2 - cx * W, H - cy * H, -T / 2 - 0.0016], nor: [0, 0, -1], orbit: '180deg 72deg auto' },
    ecran:    { pos: [0, H * 0.62, T / 2 + 0.0002], nor: [0, 0, 1], orbit: '0deg 78deg auto' },
    batterie: { pos: [0, H * 0.42, -T / 2 - 0.0002], nor: [0, 0, -1], orbit: '160deg 85deg auto' },
    charge:   { pos: [0, 0.0004, 0], nor: [0, -1, 0], orbit: '15deg 135deg auto' },
    memoire:  { pos: [0, H * 0.3, T / 2 + 0.0002], nor: [0, 0, 1], orbit: '-20deg 80deg auto' },
  };
}

// choix du téléphone
const picker = $('#picker');
TELEPHONES.forEach(t => {
  const b = document.createElement('button');
  b.className = 'tel'; b.dataset.id = t.id;
  b.innerHTML = `<img src="${t.logo}" alt="${t.marque}" class="tel-logo tel-${t.id.split('-')[0]}"><strong>${t.nom}</strong>`;
  b.onclick = () => choisir(t.id);
  picker.appendChild(b);
});

function choisir(id) {
  etat.t = TELEPHONES.find(x => x.id === id) || TELEPHONES[0];
  etat.c = etat.t.couleurs[0]; etat.p = null;
  picker.querySelectorAll('.tel').forEach(b => b.classList.toggle('on', b.dataset.id === etat.t.id));
  history.replaceState(null, '', '#' + etat.t.id);
  fiche(); couleurs(); charger(); points(); detail(etat.t.points[0], false);
}

function charger() {
  const t = etat.t, c = etat.c;
  mv.src = `assets/models/${t.id}_${c.id}.glb?v=${V}`;
  mv.alt = `${t.marque} ${t.nom}, ${c.nom.toLowerCase()}, en 3D`;
  hotspots();
}

function couleurs() {
  const z = $('#couleurs'); z.innerHTML = '';
  etat.t.couleurs.forEach(c => {
    const b = document.createElement('button');
    b.className = 'pc' + (c === etat.c ? ' on' : '');
    b.style.background = c.hex; b.title = c.nom; b.setAttribute('aria-label', c.nom);
    b.onclick = () => { etat.c = c; couleurs(); charger(); };
    z.appendChild(b);
  });
  $('#nom-couleur').textContent = etat.c.nom;
}

function fiche() {
  const t = etat.t;
  $('#f-logo').src = t.logo; $('#f-logo').alt = t.marque;
  $('#f-logo').className = 'f-logo f-' + t.id.split('-')[0];
  $('#f-nom').textContent = `${t.marque} ${t.nom}`;
  $('#f-accroche').textContent = t.accroche;
  $('#f-fine').textContent = t.fine;
  const msg = `Bonjour, je souhaite acheter le ${t.marque} ${t.nom}. Où puis-je le trouver près de chez moi ?`;
  $('#wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  $('#boutiques').href = BOUTIQUES[t.id];
}

function points() {
  const z = $('#points'); z.innerHTML = '';
  etat.t.points.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'pt' + (etat.p === p.id ? ' on' : ''); b.dataset.id = p.id; b.setAttribute('role', 'listitem');
    b.innerHTML = `<span class="num">${i + 1}</span><span class="pt-t">${p.titre}</span><span class="pt-c">${p.chiffre}</span>`;
    b.onclick = () => detail(p, true);
    z.appendChild(b);
  });
}

function hotspots() {
  mv.querySelectorAll('.hs').forEach(h => h.remove());
  const pl = placements(etat.t);
  etat.t.points.forEach((p, i) => {
    const q = pl[p.id];
    const b = document.createElement('button');
    b.className = 'hs' + (etat.p === p.id ? ' on' : ''); b.slot = 'hotspot-' + p.id;
    b.dataset.position = q.pos.map(v => v.toFixed(5) + 'm').join(' ');
    b.dataset.normal = q.nor.join(' ');
    b.dataset.visibilityAttribute = 'visible';
    b.setAttribute('aria-label', p.titre); b.textContent = i + 1;
    b.onclick = e => { e.stopPropagation(); detail(p, true); };
    mv.appendChild(b);
  });
}

function detail(p, viser) {
  etat.p = p.id;
  document.querySelectorAll('.pt').forEach(b => b.classList.toggle('on', b.dataset.id === p.id));
  mv.querySelectorAll('.hs').forEach(b => b.classList.toggle('on', b.slot === 'hotspot-' + p.id));
  $('#d-chiffre').textContent = p.chiffre;
  $('#d-titre').textContent = p.titre;
  $('#d-texte').textContent = p.texte;
  const s = etat.t.source; const a = $('#d-source');
  a.href = s.url; a.textContent = 'Source : ' + s.lib;
  if (viser) {
    pause(true);
    const q = placements(etat.t)[p.id];
    mv.cameraTarget = q.pos.map(v => v.toFixed(4) + 'm').join(' ');
    mv.cameraOrbit = q.orbit.replace('auto', `${(etat.t.dims.H * 2.1).toFixed(3)}m`);
  }
}

// rotation, recentrage
function pause(stop) {
  const b = $('#tourne');
  if (stop) mv.removeAttribute('auto-rotate'); else mv.setAttribute('auto-rotate', '');
  b.setAttribute('aria-pressed', String(!stop));
  b.querySelector('span').textContent = stop ? 'Tourner' : 'Pause';
}
$('#tourne').onclick = () => pause(mv.hasAttribute('auto-rotate'));
$('#recentrer').onclick = () => {
  mv.cameraTarget = 'auto auto auto'; mv.cameraOrbit = '25deg 78deg auto'; mv.fieldOfView = 'auto';
};

// réalité augmentée
$('#ar-go').onclick = () => { if (mv.canActivateAR) mv.activateAR(); else $('#armodal').hidden = false; };
$('#a-close').onclick = () => { $('#armodal').hidden = true; };
$('#armodal').onclick = e => { if (e.target.id === 'armodal') $('#armodal').hidden = true; };

// chargement
mv.addEventListener('progress', e => { $('#bar').style.width = (e.detail.totalProgress * 100) + '%'; });

$('#credits').innerHTML = `Modèles 3D réalisés d'après les dimensions officielles et les visuels produits publiés par TECNO, Infinix et itel (rendu fidèle aux visuels, pas un scan de l'appareil). Marques, logos et visuels : © TECNO, Infinix, itel (groupe TRANSSION). Caractéristiques relevées le 30/11/2026 sur les fiches officielles, sources citées sous chaque point ; elles peuvent varier selon la version vendue. Visionneuse 3D : model-viewer (Google, licence Apache 2.0). Police Inter (SIL Open Font License).`;

choisir(location.hash.slice(1));
