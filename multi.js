// NaviQuiz : partie à plusieurs, téléphone à téléphone (WebRTC via PeerJS, sans serveur à nous).
// Un téléphone « animateur » crée la partie et joue aussi ; les autres rejoignent avec un code ou un QR code.
window.Multi = (() => {
  const PEER_JS = 'lib/peerjs.min.js';
  const QR_JS = 'lib/qrcode.js';
  const PREFIXE = 'naviquiz-partie-';
  const DUREE = 20; // secondes par question
  const LETTRES = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

  let NQ = null, peer = null, hote = false, code = '', connHote = null, chrono = null, fini = false;
  const conns = new Map();   // hôte : id du pair -> connexion
  const joueurs = new Map(); // hôte : id -> {nom, score, rep}
  let partie = null;         // hôte : {questions, i, debut, revele}
  let qCourante = null;      // question affichée sur ce téléphone
  let reponduA = null;       // heure de réponse locale
  let reglages = { niveau: 'intermediaire', n: 10 };

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const zone = html => { $('mZone').innerHTML = html; };
  const charges = {};
  const charger = url => charges[url] || (charges[url] = new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = () => { delete charges[url]; ko(new Error('chargement')); };
    document.head.appendChild(s);
  }));
  const lien = c => `${location.origin}${location.pathname}#rejoindre-${c}`;
  const nomLocal = () => (lire('nqNom', '') || '').trim();

  // ---------- Écrans communs ----------
  function ouvrir(h, api) {
    NQ = api;
    $('multi').style.display = 'block';
    scrollTo(0, 0);
    const m = h.match(/^rejoindre-([A-Za-z]{4})$/);
    if (peer && !peer.destroyed) return; // partie en cours : on ne réinitialise pas
    if (m) return ecranRejoindre(m[1].toUpperCase());
    ecranMenu();
  }
  function fermer() {
    if ($('multi')) $('multi').style.display = 'none';
    arreter();
  }
  function arreter() {
    clearInterval(chrono); chrono = null;
    try { peer && peer.destroy(); } catch (e) {}
    peer = null; hote = false; connHote = null; conns.clear(); joueurs.clear(); partie = null; qCourante = null; fini = false;
  }
  function erreur(msg) {
    zone(`<div class="m-carte"><h2>Oups</h2><p>${esc(msg)}</p><div class="actions"><a class="btn" href="#multi" id="mMenu">Retour</a></div></div>`);
    arreter();
  }
  function horsLigne() {
    if (navigator.onLine === false) { erreur('Le jeu à plusieurs a besoin de réseau (4G ou Wi-Fi) sur chaque téléphone.'); return true; }
    return false;
  }

  function ecranMenu() {
    const nivs = NQ.NIVEAUX.map(x => `<button type="button" class="m-choix ${x.id === reglages.niveau ? 'actif' : ''}" data-niv="${x.id}">${x.nom}</button>`).join('');
    const ns = [10, 20, 30].map(n => `<button type="button" class="m-choix ${n === reglages.n ? 'actif' : ''}" data-n="${n}">${n}</button>`).join('');
    zone(`
      <div class="m-carte">
        <h2>Partie à plusieurs</h2>
        <p class="m-aide">Chacun répond sur son téléphone. Plus on répond vite et juste, plus on marque de points.</p>
        <label class="m-label" for="mNom">Ton prénom</label>
        <input id="mNom" class="m-input" maxlength="16" autocomplete="nickname" value="${esc(nomLocal())}" placeholder="Prénom ou surnom">
      </div>
      <div class="m-carte">
        <h3>Créer une partie</h3>
        <p class="m-label">Niveau</p><div class="m-choix-ligne" id="mNiv">${nivs}</div>
        <p class="m-label">Nombre de questions</p><div class="m-choix-ligne" id="mN">${ns}</div>
        <div class="actions"><button class="btn" id="mCreer">Créer la partie</button></div>
      </div>
      <div class="m-carte">
        <h3>Rejoindre une partie</h3>
        <label class="m-label" for="mCode">Code à 4 lettres</label>
        <div class="m-rejoindre"><input id="mCode" class="m-input m-code-input" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="ABCD"><button class="btn" id="mRejoindre">Rejoindre</button></div>
      </div>`);
  }
  function lireNom() {
    const v = ($('mNom') ? $('mNom').value : nomLocal()).trim().slice(0, 16);
    if (!v) { const i = $('mNom'); if (i) { i.focus(); i.classList.add('m-err'); } return null; }
    ecrire('nqNom', v); return v;
  }

  function ecranRejoindre(c) {
    const nom = nomLocal();
    zone(`<div class="m-carte"><h2>Rejoindre la partie ${esc(c)}</h2>
      <label class="m-label" for="mNom">Ton prénom</label>
      <input id="mNom" class="m-input" maxlength="16" autocomplete="nickname" value="${esc(nom)}" placeholder="Prénom ou surnom">
      <input id="mCode" type="hidden" value="${esc(c)}">
      <div class="actions"><button class="btn" id="mRejoindre">Rejoindre</button><a class="btn sec" href="#multi">Autre partie</a></div></div>`);
  }

  // ---------- Hôte ----------
  async function creer() {
    const nom = lireNom(); if (!nom || horsLigne()) return;
    zone(`<div class="m-carte"><p>Création de la partie…</p></div>`);
    try { await Promise.all([charger(PEER_JS), charger(QR_JS).catch(() => {})]); } catch (e) { return erreur('Impossible de charger le module de jeu à plusieurs. Vérifie le réseau.'); }
    hote = true;
    joueurs.set('hote', { nom, score: 0, rep: null });
    ouvrirPeer(0);
  }
  function ouvrirPeer(essai) {
    code = Array.from({ length: 4 }, () => LETTRES[Math.floor(Math.random() * LETTRES.length)]).join('');
    peer = new Peer(PREFIXE + code.toLowerCase(), window.NQ_PEER_OPTS || {});
    peer.on('open', () => salon());
    peer.on('error', err => {
      if (err.type === 'unavailable-id' && essai < 5) { try { peer.destroy(); } catch (e) {} return ouvrirPeer(essai + 1); }
      if (!fini) erreur('Connexion impossible au service de mise en relation (' + (err.type || 'erreur') + ').');
    });
    peer.on('connection', conn => {
      conn.on('open', () => conns.set(conn.peer, conn));
      conn.on('data', d => hoteRecoit(conn, d));
      conn.on('close', () => { conns.delete(conn.peer); joueurs.delete(conn.peer); majSalon(); verifierTous(); });
    });
  }
  const envoyer = (conn, d) => { try { conn.open && conn.send(d); } catch (e) {} };
  const diffuser = d => conns.forEach(c => envoyer(c, d));
  const listeNoms = () => [...joueurs.values()].map(j => j.nom);

  function hoteRecoit(conn, d) {
    if (!d || typeof d !== 'object') return;
    if (d.t === 'join') {
      joueurs.set(conn.peer, { nom: String(d.nom || 'Équipier').slice(0, 16), score: 0, rep: null });
      envoyer(conn, { t: 'bienvenue', code, niveau: nomNiveau() });
      if (partie && !partie.revele && qCourante) envoyer(conn, msgQuestion());
      majSalon();
    } else if (d.t === 'rep' && partie && !partie.revele && d.i === partie.i) {
      const j = joueurs.get(conn.peer);
      if (j && j.rep == null) { j.rep = { choix: +d.choix, ms: Math.max(0, Math.min(DUREE * 1000, +d.ms || DUREE * 1000)) }; verifierTous(); }
    }
  }
  const nomNiveau = () => NQ.NIVEAUX.find(x => x.id === reglages.niveau).nom;

  function salon() {
    if (partie) return majSalon();
    const url = lien(code);
    let qr = '';
    try { const q = qrcode(0, 'M'); q.addData(url); q.make(); qr = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true }); } catch (e) {}
    zone(`
      <div class="m-carte m-salon">
        <p class="m-label">Code de la partie</p>
        <div class="m-code">${code}</div>
        ${qr ? `<div class="m-qr">${qr}</div>` : ''}
        <p class="m-aide">Les autres scannent le QR code, ou ouvrent NaviQuiz et saisissent le code dans « Jouer à plusieurs ».</p>
        <div class="actions"><button class="btn sec" id="mPartager">Partager le lien</button></div>
      </div>
      <div class="m-carte">
        <h3>Équipage <span id="mNb"></span></h3>
        <ul class="m-joueurs" id="mJoueurs"></ul>
        <p class="m-aide">${esc(nomNiveau())} · ${reglages.n} questions · ${DUREE} s par question</p>
        <div class="actions"><button class="btn" id="mLancer">Lancer la partie</button><a class="btn sec" href="#multi">Annuler</a></div>
      </div>`);
    majSalon();
  }
  function majSalon() {
    const noms = listeNoms();
    diffuser({ t: 'salon', joueurs: noms });
    if ($('mJoueurs')) { $('mJoueurs').innerHTML = noms.map((n, i) => `<li>${esc(n)}${i === 0 ? ' <small>(animateur)</small>' : ''}</li>`).join(''); $('mNb').textContent = `(${noms.length})`; }
  }

  function lancer() {
    const series = NQ.SERIES.filter(s => NQ.niv(s) === reglages.niveau);
    const toutes = series.flatMap(s => s.q.map(q => ({ enonce: q[0], bonne: q[1], faux: q[2], expli: q[3], theme: s.titre, k: q.k })));
    const questions = NQ.melange(toutes).slice(0, reglages.n).map(q => {
      const opts = NQ.melange([q.bonne, ...q.faux]);
      return { ...q, opts, bonneIdx: opts.indexOf(q.bonne) };
    });
    joueurs.forEach(j => { j.score = 0; j.rep = null; });
    partie = { questions, i: -1, revele: false };
    suivante();
  }
  function msgQuestion() {
    const q = partie.questions[partie.i];
    return { t: 'q', i: partie.i, n: partie.questions.length, enonce: q.enonce, opts: q.opts, theme: q.theme, duree: DUREE, total: joueurs.size, repondu: [...joueurs.values()].filter(j => j.rep != null).length, reste: Math.max(1, DUREE - (Date.now() - partie.debut) / 1000) };
  }
  function suivante() {
    partie.i++; partie.revele = false; partie.debut = Date.now();
    joueurs.forEach(j => { j.rep = null; });
    const m = msgQuestion();
    diffuser(m);
    afficherQuestion(m);
    clearTimeout(partie.fin); partie.fin = setTimeout(reveler, DUREE * 1000 + 300);
  }
  function verifierTous() {
    if (!partie || partie.revele) return;
    const tous = [...joueurs.values()];
    const nb = tous.filter(j => j.rep != null).length;
    diffuser({ t: 'nb', repondu: nb, total: tous.length });
    majCompteur(nb, tous.length);
    if (nb === tous.length) reveler();
  }
  function classement() { return [...joueurs.entries()].map(([id, j]) => ({ id, nom: j.nom, score: j.score })).sort((a, b) => b.score - a.score); }
  function reveler() {
    if (!partie || partie.revele) return;
    partie.revele = true; clearTimeout(partie.fin);
    const q = partie.questions[partie.i];
    const gains = new Map();
    joueurs.forEach((j, id) => {
      const juste = j.rep != null && j.rep.choix === q.bonneIdx;
      const g = juste ? Math.round(1000 - 500 * j.rep.ms / (DUREE * 1000)) : 0;
      j.score += g; gains.set(id, { juste, g, choix: j.rep ? j.rep.choix : null });
    });
    const cl = classement();
    const top = cl.slice(0, 5).map(x => ({ nom: x.nom, score: x.score }));
    const dernier = partie.i === partie.questions.length - 1;
    conns.forEach((c, id) => {
      const r = gains.get(id); if (!r) return;
      envoyer(c, { t: 'rev', i: partie.i, bonne: q.bonneIdx, expli: q.expli, k: q.k, ...r, score: joueurs.get(id).score, rang: cl.findIndex(x => x.id === id) + 1, nb: cl.length, top, dernier });
    });
    const moi = gains.get('hote');
    afficherRevelation({ bonne: q.bonneIdx, expli: q.expli, k: q.k, ...moi, score: joueurs.get('hote').score, rang: cl.findIndex(x => x.id === 'hote') + 1, nb: cl.length, top, dernier });
  }
  function terminer() {
    const cl = classement().map(x => ({ nom: x.nom, score: x.score }));
    diffuser({ t: 'fin', classement: cl });
    afficherFin(cl);
    partie = null;
  }

  // ---------- Joueur ----------
  async function rejoindre() {
    const nom = lireNom(); if (!nom) return;
    const c = ($('mCode').value || '').trim().toUpperCase();
    if (!/^[A-Z]{4}$/.test(c)) { $('mCode').focus(); $('mCode').classList.add('m-err'); return; }
    if (horsLigne()) return;
    zone(`<div class="m-carte"><p>Connexion à la partie ${esc(c)}…</p></div>`);
    try { await charger(PEER_JS); } catch (e) { return erreur('Impossible de charger le module de jeu à plusieurs. Vérifie le réseau.'); }
    code = c; hote = false;
    peer = new Peer(window.NQ_PEER_OPTS || {});
    const delai = setTimeout(() => { if (!connHote || !connHote.open) erreur(`Liaison impossible avec la partie ${c}. Vérifie que l'animateur a bien l'écran de la partie ouvert. Si oui, le réseau bloque la liaison directe : essaie avec le même Wi-Fi ou un partage de connexion.`); }, 15000);
    peer.on('error', err => { clearTimeout(delai); if (fini) return; erreur(err.type === 'peer-unavailable' ? `Partie ${c} introuvable. Vérifie le code.` : 'Connexion impossible (' + (err.type || 'erreur') + ').'); });
    peer.on('open', () => {
      connHote = peer.connect(PREFIXE + c.toLowerCase(), { reliable: true });
      connHote.on('open', () => { clearTimeout(delai); envoyer(connHote, { t: 'join', nom }); });
      connHote.on('data', joueurRecoit);
      connHote.on('close', () => { if (!fini && peer) erreur("L'animateur a quitté la partie."); });
    });
  }
  function joueurRecoit(d) {
    if (!d || typeof d !== 'object') return;
    if (d.t === 'bienvenue' || d.t === 'salon') {
      if (qCourante && d.t === 'salon') return;
      if (d.niveau) reglages.niveauNom = d.niveau;
      if (!$('mAttente')) zone(`<div class="m-carte" id="mAttente"><h2>Partie ${esc(code)}</h2><p>Tu es à bord. En attente du lancement par l'animateur…</p><ul class="m-joueurs" id="mJoueurs"></ul></div>`);
      if (d.joueurs && $('mJoueurs')) $('mJoueurs').innerHTML = d.joueurs.map((n, i) => `<li>${esc(n)}${i === 0 ? ' <small>(animateur)</small>' : ''}</li>`).join('');
    } else if (d.t === 'q') afficherQuestion(d);
    else if (d.t === 'nb') majCompteur(d.repondu, d.total);
    else if (d.t === 'rev') afficherRevelation(d);
    else if (d.t === 'fin') { fini = true; afficherFin(d.classement); }
  }

  // ---------- Affichage partagé ----------
  function afficherQuestion(m) {
    qCourante = m; reponduA = null;
    const debut = Date.now() - (m.duree - (m.reste || m.duree)) * 1000;
    qCourante.debut = debut;
    zone(`
      <div class="compte"><span>Question ${m.i + 1} / ${m.n}</span></div>
      <div class="m-chrono"><div id="mBarre"></div></div>
      <div class="m-rep" id="mRep"></div>
      <p class="source">${esc(m.theme || '')}</p>
      <h2 class="enonce">${esc(m.enonce)}</h2>
      <div class="opts">${m.opts.map((o, k) => `<button class="opt" data-mi="${k}"><span class="pastille">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
      <div id="mSuite"></div>`);
    clearInterval(chrono);
    const tic = () => {
      const r = Math.max(0, m.duree * 1000 - (Date.now() - debut));
      const b = $('mBarre'); if (b) { b.style.width = (r / (m.duree * 1000) * 100) + '%'; b.classList.toggle('urgent', r < 5000); }
      if (r <= 0) { clearInterval(chrono); document.querySelectorAll('#mZone .opt').forEach(x => x.disabled = true); }
    };
    tic(); chrono = setInterval(tic, 100);
    majCompteur(m.repondu || 0, m.total || 1);
    scrollTo(0, 0);
  }
  function choisir(k) {
    if (!qCourante || reponduA != null) return;
    const ms = Date.now() - qCourante.debut;
    if (ms > qCourante.duree * 1000) return;
    reponduA = ms;
    document.querySelectorAll('#mZone .opt').forEach((b, i) => { b.disabled = true; if (i === k) b.classList.add('m-choisi'); });
    $('mSuite').innerHTML = `<p class="m-aide">Réponse enregistrée. En attente des autres…</p>`;
    if (hote) { const j = joueurs.get('hote'); if (j && j.rep == null && partie && !partie.revele) { j.rep = { choix: k, ms }; verifierTous(); } }
    else envoyer(connHote, { t: 'rep', i: qCourante.i, choix: k, ms });
  }
  function majCompteur(nb, total) {
    const e = $('mRep'); if (!e) return;
    const points = Array.from({ length: Math.min(total, 12) }, (_, k) => `<i class="${k < nb ? 'ok' : ''}"></i>`).join('');
    e.innerHTML = `<b>${nb}</b><span>/ ${total}</span><em>${nb > 1 ? 'ont répondu' : 'a répondu'}</em><span class="m-points">${points}</span>`;
    e.classList.toggle('complet', nb >= total);
  }
  function afficherRevelation(r) {
    clearInterval(chrono);
    const b = $('mBarre'); if (b) b.style.width = '0%';
    document.querySelectorAll('#mZone .opt').forEach((x, i) => {
      x.disabled = true; x.classList.remove('m-choisi');
      if (i === r.bonne) x.classList.add('bon'); else if (i === r.choix) x.classList.add('faux');
    });
    const titre = r.juste ? `Bonne réponse ! +${r.g} points` : r.choix == null ? 'Pas de réponse à temps.' : 'Raté.';
    const top = r.top.map((x, i) => `<li><span>${i + 1}. ${esc(x.nom)}</span><b>${x.score}</b></li>`).join('');
    const suite = hote ? `<div class="actions"><button class="btn" id="mSuivante">${r.dernier ? 'Voir le classement final' : 'Question suivante →'}</button></div>`
      : `<p class="m-aide">${r.dernier ? 'Classement final dans un instant…' : "L'animateur lance la question suivante…"}</p>`;
    $('mSuite').innerHTML = `
      <div class="expli"><b>${titre}</b>${esc(r.expli)}${window.expliPlus ? window.expliPlus(r.k) : ''}</div>
      <div class="m-carte m-score"><p>Ton score : <b>${r.score}</b> · ${r.rang}<sup>${r.rang === 1 ? 'er' : 'e'}</sup> sur ${r.nb}</p><ol class="m-classement">${top}</ol></div>
      ${suite}`;
  }
  function afficherFin(cl) {
    clearInterval(chrono); qCourante = null;
    const med = ['🥇', '🥈', '🥉'];
    zone(`
      <div class="m-carte"><h2>Classement final</h2>
      <ol class="m-classement m-final">${cl.map((x, i) => `<li><span>${med[i] || (i + 1) + '.'} ${esc(x.nom)}</span><b>${x.score}</b></li>`).join('')}</ol>
      <div class="actions">${hote ? '<button class="btn" id="mRejouer">Rejouer avec le même équipage</button>' : ''}<a class="btn sec" href="#multi" id="mQuitter">Quitter</a></div></div>`);
    scrollTo(0, 0);
  }

  // ---------- Événements ----------
  document.addEventListener('click', e => {
    const sec = $('multi'); if (!sec || !sec.contains(e.target)) return;
    const t = e.target.closest('button,a'); if (!t) return;
    e.stopPropagation();
    if (t.dataset.niv) { reglages.niveau = t.dataset.niv; document.querySelectorAll('#mNiv .m-choix').forEach(x => x.classList.toggle('actif', x === t)); }
    else if (t.dataset.n) { reglages.n = +t.dataset.n; document.querySelectorAll('#mN .m-choix').forEach(x => x.classList.toggle('actif', x === t)); }
    else if (t.dataset.mi != null) choisir(+t.dataset.mi);
    else if (t.id === 'mCreer') creer();
    else if (t.id === 'mRejoindre') rejoindre();
    else if (t.id === 'mLancer') lancer();
    else if (t.id === 'mSuivante') { if (!partie || !partie.revele) return; partie.i === partie.questions.length - 1 ? terminer() : suivante(); }
    else if (t.id === 'mRejouer') { partie = null; salon(); }
    else if (t.id === 'mPartager') {
      const url = lien(code);
      if (navigator.share) navigator.share({ title: 'NaviQuiz', text: `Rejoins ma partie NaviQuiz (code ${code})`, url }).catch(() => {});
      else navigator.clipboard && navigator.clipboard.writeText(url).then(() => { t.textContent = 'Lien copié'; });
    } else if (t.getAttribute('href') === '#multi') { arreter(); if (location.hash === '#multi') { e.preventDefault(); ecranMenu(); } }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target && e.target.id === 'mCode') rejoindre();
    if (!qCourante || !$('multi') || $('multi').style.display !== 'block') return;
    const k = 'abcd1234'.indexOf((e.key || '').toLowerCase());
    if (k > -1 && e.target.tagName !== 'INPUT') choisir(k % 4);
  });
  document.addEventListener('input', e => { if (e.target && e.target.classList && e.target.classList.contains('m-input')) e.target.classList.remove('m-err'); });

  return { ouvrir, fermer };
})();
