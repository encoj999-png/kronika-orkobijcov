/* Kronika Orkobijcov – úprava textu priamo v knihe.
   Zmeny sa ukladajú v prehliadači; na GitHub sa odošlú tlačidlom v záložke Uložiť. */
window.KronikaEditor = (() => {
  const KLUC = 'kronika-koncept-v1', KLUC_GH = 'kronika-github-v1';
  const RADOVE = ['prvá','druhá','tretia','štvrtá','piata','šiesta','siedma','ôsma','deviata','desiata','jedenásta','dvanásta','trinásta','štrnásta','pätnásta','šestnásta','sedemnásta','osemnásta','devätnásta','dvadsiata','dvadsiata prvá','dvadsiata druhá','dvadsiata tretia','dvadsiata štvrtá','dvadsiata piata'];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };

  // čisté dáta bez pomocných údajov o obrázkoch
  const ciste = d => JSON.parse(JSON.stringify(d, (k, v) => (k === '_w' || k === '_h' || k === '_src') ? undefined : v));
  const hash = d => { const s = JSON.stringify(ciste(d)); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length; };

  let zaklad = null;           // hash verzie, z ktorej vychádza to, čo je zobrazené
  let prepisatAj = false;
  let d = null;                // pracovná kópia
  let vybrana = 0, vybraneMiesto = -1, zalozka = 'kapitola';
  const noveObrazky = {};      // subor -> dataURL (ešte neuložené na GitHub)

  /* ---------- koncept pri načítaní ---------- */
  function oznam(text, tlacidla = []) {
    let el = document.getElementById('ed-oznam');
    if (!el) { el = document.createElement('div'); el.id = 'ed-oznam'; el.className = 'ed-oznam'; document.querySelector('.stage').prepend(el); }
    el.innerHTML = `<span>${esc(text)}</span>` + tlacidla.map((t, i) => `<button type="button" data-i="${i}">${esc(t[0])}</button>`).join('') + '<button type="button" class="ed-x" aria-label="Zavrieť oznam">×</button>';
    el.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { tlacidla[+b.dataset.i][1](); el.remove(); });
    el.querySelector('.ed-x').onclick = () => el.remove();
  }
  function zaciatocneData(subor) {
    zaklad = hash(subor);
    const k = ls.get(KLUC);
    if (!k || !k.data) return subor;
    if (hash(k.data) === zaklad) { ls.del(KLUC); return subor; }
    const cas = k.cas ? new Date(k.cas).toLocaleString('sk-SK') : '';
    if (k.naGithube) {
      // uložené na GitHub, ale stránka sa ešte neobnovila
      if (k.predHash === zaklad) { zaklad = hash(k.data); return k.data; }
      ls.del(KLUC); return subor;
    }
    if (k.zakladHash === zaklad) {
      oznam('Zobrazuje sa tvoja upravená verzia z tohto prehliadača. Ostatní ju uvidia až po uložení na GitHub.',
        [['Zahodiť moje zmeny', () => { ls.del(KLUC); location.reload(); }]]);
      return k.data;
    }
    oznam(`Kronika bola medzitým zmenená. Tvoje staršie úpravy z ${cas} sú odložené.`, [
      ['Načítať moje úpravy', () => { ls.set(KLUC, { ...k, zakladHash: zaklad }); location.reload(); }],
      ['Zahodiť ich', () => ls.del(KLUC)]
    ]);
    return subor;
  }

  function precitaj(txt) {
    try { const w = {}; new Function('window', txt)(w); return w.KRONIKA && w.KRONIKA.kapitoly ? w.KRONIKA : null; } catch (e) { return null; }
  }

  /* ---------- živé načítanie zmien od ostatných ---------- */
  let poslednaZnama = null;
  async function skontrolujNovuVerziu() {
    if (location.protocol === 'file:' || document.hidden) return;
    let txt;
    try { const r = await fetch('pribeh.js?v=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return; txt = await r.text(); } catch (e) { return; }
    const data = precitaj(txt); if (!data) return;
    const h = hash(data);
    if (h === zaklad || h === poslednaZnama) return;
    const k = ls.get(KLUC);
    if (k && k.naGithube) {
      if (h === k.predHash) return;              // GitHub ešte nezverejnil moju zmenu
      ls.del(KLUC); zaklad = h;
      if (h === hash(k.data)) return;            // moja zmena je už zverejnená
      window.Kniha.nastav(data); oznam('Kronika bola aktualizovaná.'); return;
    }
    const mamKoncept = (k && k.data) || (panel && !panel.hidden);
    if (mamKoncept) {
      poslednaZnama = h;
      oznam('Niekto iný práve upravil kroniku.', [['Načítať jeho verziu (moje neuložené zmeny sa zahodia)', () => { ls.del(KLUC); zaklad = h; if (panel) zavri(); window.Kniha.nastav(data); }]]);
      return;
    }
    zaklad = h;
    window.Kniha.nastav(data);
    oznam('Kronika bola práve aktualizovaná.');
    setTimeout(() => { const el = document.getElementById('ed-oznam'); if (el && /aktualizovaná/.test(el.textContent)) el.remove(); }, 6000);
  }
  addEventListener('load', () => { setTimeout(skontrolujNovuVerziu, 1500); setInterval(skontrolujNovuVerziu, 45000); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) skontrolujNovuVerziu(); });

  /* ---------- zápis pribeh.js ---------- */
  const js = v => JSON.stringify(v);
  const obj = o => '{ ' + Object.entries(o).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `${k}: ${js(v)}`).join(', ') + ' }';
  function doSuboru(data) {
    const x = ciste(data);
    const kap = x.kapitoly.map(k => {
      const obr = (k.obrazky || []).map(o => '      ' + obj({ subor: o.subor, popis: o.popis || '', poOdseku: +o.poOdseku || 0 })).join(',\n');
      const text = String(k.text || '').trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
      return `  {\n    cislo: ${js(k.cislo)},\n    nazov: ${js(k.nazov)},\n    obrazky: [${obr ? '\n' + obr + '\n    ' : ''}],\n    text: \`\n${text}\n\`\n  }`;
    }).join(',\n');
    const miesta = ((x.mapa && x.mapa.miesta) || []).map(m => '      ' + obj({ nazov: m.nazov, poznamka: m.poznamka, x: Math.round(+m.x), y: Math.round(+m.y), stav: m.stav, znak: m.znak, strana: m.strana })).join(',\n');
    return `/*
  KRONIKA ORKOBIJCOV – obsah knihy
  ================================
  Tu je celý príbeh. Kniha sa z neho poskladá sama (aj počet strán a obsah).
  Najjednoduchšie je upravovať ho priamo v knihe tlačidlom „Upraviť“.

  AKO PRIDAŤ KAPITOLU RUČNE
  1. Skopíruj poslednú kapitolu (od { po },) a vlož ju na koniec zoznamu kapitoly.
  2. Zmeň cislo, nazov a text. Odseky oddeľ prázdnym riadkom.
     *slová v hviezdičkách* budú kurzívou.
  3. Obrázky ulož do priečinka obrazky/ a pridaj ich do zoznamu obrazky:
       { subor: "obrazky/k17a.jpg", popis: "Popis pod obrázkom", poOdseku: 0 }
     poOdseku: 0 = hneď pod nadpisom, 3 = za tretím odsekom.

  MAPA
  Miesta na mape sú dole v časti mapa. x ide zľava doprava (0–1400),
  y zhora nadol (0–1000). stav: "navstivene" alebo "zname".
  znak (nepovinné): "mesto", "hrad", "veza", "drak", "nic".
  strana (kam ide nápis): "vpravo", "vlavo", "hore", "dole".
*/

window.KRONIKA = {
  nazov: ${js(x.nazov)},
  podnazov: ${js(x.podnazov)},
  venovanie: ${js(x.venovanie)},
  zaver: ${js(x.zaver)},
  kapitoly: [
${kap}
  ],
  mapa: {
    miesta: [
${miesta}
    ]
  }
};
`;
  }

  /* ---------- panel ---------- */
  let panel, telo, stav;
  function vytvorPanel() {
    panel = document.createElement('aside');
    panel.id = 'editor'; panel.className = 'editor'; panel.setAttribute('aria-label', 'Úprava kroniky'); panel.hidden = true;
    panel.innerHTML = `
      <header class="ed-hlava"><h2>Úprava kroniky</h2><button type="button" class="ed-zavriet" aria-label="Zavrieť úpravy">×</button></header>
      <nav class="ed-zalozky" role="tablist">
        <button type="button" data-z="kapitola">Kapitoly</button><button type="button" data-z="kniha">Kniha</button><button type="button" data-z="mapa">Mapa</button><button type="button" data-z="ulozit">Uložiť</button>
      </nav>
      <div class="ed-telo"></div>
      <footer class="ed-pata"><span class="ed-stav" aria-live="polite"></span><button type="button" class="ed-hlavne ed-zobraz">Zobraziť v knihe</button></footer>`;
    document.body.appendChild(panel);
    telo = panel.querySelector('.ed-telo'); stav = panel.querySelector('.ed-stav');
    panel.querySelector('.ed-zavriet').onclick = zavri;
    panel.querySelector('.ed-zobraz').onclick = () => zobraz();
    panel.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { zalozka = b.dataset.z; vykresli(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) zavri(); });
  }
  function otvor() {
    if (!panel) vytvorPanel();
    d = ciste(window.Kniha.data());
    if (!d.mapa) d.mapa = { miesta: [] };
    vybrana = Math.max(0, window.Kniha.aktualnaKapitola());
    panel.hidden = false; document.body.classList.add('editor-otvoreny'); window.Kniha.prestav();
    vykresli(); hlas('');
  }
  function zavri() { panel.hidden = true; document.body.classList.remove('editor-otvoreny'); window.Kniha.prestav(); }
  const hlas = (t, chyba) => { stav.textContent = t; stav.classList.toggle('chyba', !!chyba); };

  function zobraz() {
    ls.set(KLUC, { data: ciste(d), zakladHash: zaklad, cas: Date.now(), naGithube: false });
    window.Kniha.nastav(JSON.parse(JSON.stringify(d)), zalozka === 'kapitola' ? vybrana : null);
    hlas('Zobrazené v knihe a uložené v tomto prehliadači.');
  }

  function vykresli() {
    panel.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-selected', b.dataset.z === zalozka));
    ({ kapitola: kreslKapitolu, kniha: kreslKnihu, mapa: kreslMapu, ulozit: kreslUlozit })[zalozka]();
  }
  const pole = (label, id, typ = 'text') => `<label class="ed-pole"><span>${label}</span>${typ === 'area' ? `<textarea id="${id}"></textarea>` : `<input id="${id}" type="${typ}">`}</label>`;
  const naviaz = (id, obj, kluc, potom) => { const el = telo.querySelector('#' + id); el.value = obj[kluc] ?? ''; el.oninput = () => { obj[kluc] = el.type === 'number' ? +el.value : el.value; potom && potom(); }; return el; };

  /* kapitoly */
  function kreslKapitolu() {
    if (!d.kapitoly.length) d.kapitoly.push({ cislo: 'Kapitola prvá', nazov: 'Nová kapitola', obrazky: [], text: '' });
    vybrana = Math.min(vybrana, d.kapitoly.length - 1);
    const k = d.kapitoly[vybrana];
    k.text = String(k.text || '').trim();
    telo.innerHTML = `
      <div class="ed-riadok">
        <select id="ed-kap" aria-label="Kapitola">${d.kapitoly.map((x, i) => `<option value="${i}">${i + 1}. ${esc(x.nazov)}</option>`).join('')}</select>
      </div>
      <div class="ed-riadok ed-male">
        <button type="button" id="ed-nova">Nová kapitola</button><button type="button" id="ed-hore">Posunúť vyššie</button><button type="button" id="ed-dole">Posunúť nižšie</button><button type="button" id="ed-zmaz" class="ed-nebezp">Zmazať</button>
      </div>
      ${pole('Označenie kapitoly', 'ed-cislo')}
      ${pole('Názov', 'ed-nazov')}
      <label class="ed-pole"><span>Text <small id="ed-pocet"></small></span><textarea id="ed-text" class="ed-velky" spellcheck="true" lang="sk"></textarea></label>
      <p class="ed-pomoc">Odseky oddeľ prázdnym riadkom. Text v *hviezdičkách* bude kurzívou.</p>
      <h3>Obrázky</h3>
      <div id="ed-obr"></div>
      <label class="ed-tlac-subor">Pridať obrázok<input type="file" id="ed-pridaj" accept="image/*" hidden></label>`;
    const sel = telo.querySelector('#ed-kap'); sel.value = vybrana; sel.onchange = () => { vybrana = +sel.value; kreslKapitolu(); };
    const pocet = () => { telo.querySelector('#ed-pocet').textContent = `(${String(k.text || '').trim().split(/\n\s*\n/).filter(Boolean).length} odsekov)`; };
    naviaz('ed-cislo', k, 'cislo');
    naviaz('ed-nazov', k, 'nazov', () => { sel.options[vybrana].textContent = `${vybrana + 1}. ${k.nazov}`; });
    naviaz('ed-text', k, 'text', pocet); pocet();
    telo.querySelector('#ed-nova').onclick = () => {
      d.kapitoly.splice(vybrana + 1, 0, { cislo: 'Kapitola ' + (RADOVE[vybrana + 1] || (vybrana + 2) + '.'), nazov: 'Nová kapitola', obrazky: [], text: '' });
      vybrana++; kreslKapitolu(); telo.querySelector('#ed-nazov').select();
    };
    telo.querySelector('#ed-hore').onclick = () => { if (vybrana > 0) { d.kapitoly.splice(vybrana - 1, 0, d.kapitoly.splice(vybrana, 1)[0]); vybrana--; kreslKapitolu(); } };
    telo.querySelector('#ed-dole').onclick = () => { if (vybrana < d.kapitoly.length - 1) { d.kapitoly.splice(vybrana + 1, 0, d.kapitoly.splice(vybrana, 1)[0]); vybrana++; kreslKapitolu(); } };
    telo.querySelector('#ed-zmaz').onclick = function () {
      if (this.dataset.potvrd !== '1') { this.dataset.potvrd = '1'; this.textContent = 'Naozaj zmazať?'; return; }
      d.kapitoly.splice(vybrana, 1); vybrana = Math.max(0, vybrana - 1); kreslKapitolu(); hlas('Kapitola zmazaná. Kým neuložíš, dá sa vrátiť zatvorením úprav.');
    };
    kreslObrazky(k);
    telo.querySelector('#ed-pridaj').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      hlas('Pripravujem obrázok…');
      try {
        const url = await zmensi(f);
        const zaklad = 'obrazky/' + (f.name.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'obrazok');
        let subor = zaklad + '.jpg', n = 2;
        const pouzite = new Set(d.kapitoly.flatMap(x => (x.obrazky || []).map(o => o.subor)));
        while (pouzite.has(subor) || noveObrazky[subor]) subor = `${zaklad}-${n++}.jpg`;
        noveObrazky[subor] = url; window.Kniha.docasnyObrazok(subor, url);
        k.obrazky = k.obrazky || []; k.obrazky.push({ subor, popis: '', poOdseku: 0 });
        kreslObrazky(k); hlas('Obrázok pridaný. Doplň popis a za ktorým odsekom má byť.');
      } catch (err) { hlas('Obrázok sa nepodarilo načítať.', true); }
      e.target.value = '';
    };
  }
  function kreslObrazky(k) {
    const box = telo.querySelector('#ed-obr');
    const obr = k.obrazky || [];
    box.innerHTML = obr.length ? '' : '<p class="ed-pomoc">Kapitola zatiaľ nemá obrázky.</p>';
    obr.forEach((o, i) => {
      const r = document.createElement('div'); r.className = 'ed-obrazok';
      r.innerHTML = `<img alt="" src="${esc(noveObrazky[o.subor] || o.subor)}">
        <div><label class="ed-pole"><span>Popis</span><input type="text" data-k="popis"></label>
        <div class="ed-riadok ed-male"><label class="ed-pole ed-uzke"><span>Za odsekom</span><input type="number" min="0" data-k="poOdseku"></label>
        <span class="ed-subor">${esc(o.subor)}${noveObrazky[o.subor] ? ' · nový' : ''}</span><button type="button" class="ed-nebezp">Odstrániť</button></div></div>`;
      r.querySelectorAll('input').forEach(inp => { inp.value = o[inp.dataset.k] ?? ''; inp.oninput = () => { o[inp.dataset.k] = inp.type === 'number' ? +inp.value : inp.value; }; });
      r.querySelector('button').onclick = () => { obr.splice(i, 1); kreslObrazky(k); };
      box.appendChild(r);
    });
  }
  function zmensi(f) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onerror = rej;
      fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => {
        const s = Math.min(1, 1100 / Math.max(im.width, im.height));
        const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .82));
      }; im.src = fr.result; };
      fr.readAsDataURL(f);
    });
  }

  /* kniha */
  function kreslKnihu() {
    telo.innerHTML = pole('Názov knihy', 'ed-kn') + pole('Podnázov', 'ed-kp') + pole('Venovanie na titulnej strane', 'ed-kv', 'area') + pole('Text na poslednej strane', 'ed-kz');
    naviaz('ed-kn', d, 'nazov'); naviaz('ed-kp', d, 'podnazov'); naviaz('ed-kv', d, 'venovanie'); naviaz('ed-kz', d, 'zaver');
  }

  /* mapa */
  function kreslMapu() {
    const miesta = d.mapa.miesta;
    telo.innerHTML = `<p class="ed-pomoc">Vyber miesto v zozname a klikni do mapy tam, kde má byť.</p>
      <div class="ed-mapa" id="ed-mapa"></div>
      <div class="ed-riadok ed-male"><button type="button" id="ed-nove-miesto">Pridať miesto</button></div>
      <div id="ed-miesta"></div>`;
    const kresli = () => { telo.querySelector('#ed-mapa').innerHTML = window.KronikaMapa.svg(miesta, null, true); oznacVybrane(); };
    const oznacVybrane = () => {
      const s = telo.querySelector('#ed-mapa svg'); const m = miesta[vybraneMiesto];
      if (s && m) s.insertAdjacentHTML('beforeend', `<circle cx="${m.x}" cy="${m.y}" r="18" fill="none" stroke="#7d2a17" stroke-width="3" stroke-dasharray="5 4"/>`);
    };
    kresli();
    telo.querySelector('#ed-mapa').onclick = e => {
      const s = telo.querySelector('#ed-mapa svg'); if (!s || !miesta[vybraneMiesto]) { hlas('Najprv vyber miesto v zozname.', true); return; }
      const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(s.getScreenCTM().inverse());
      miesta[vybraneMiesto].x = Math.round(q.x); miesta[vybraneMiesto].y = Math.round(q.y);
      kresli(); kreslZoznam(); hlas('Miesto presunuté.');
    };
    telo.querySelector('#ed-nove-miesto').onclick = () => { miesta.push({ nazov: 'Nové miesto', x: 700, y: 500, stav: 'navstivene', strana: 'vpravo' }); vybraneMiesto = miesta.length - 1; kresli(); kreslZoznam(); };
    const kreslZoznam = () => {
      const box = telo.querySelector('#ed-miesta'); box.innerHTML = '';
      miesta.forEach((m, i) => {
        const r = document.createElement('div'); r.className = 'ed-miesto' + (i === vybraneMiesto ? ' vybrane' : '');
        r.innerHTML = `<label class="ed-vyber"><input type="radio" name="ed-m" ${i === vybraneMiesto ? 'checked' : ''}><span class="sr">Vybrať</span></label>
          <input type="text" data-k="nazov" aria-label="Názov miesta">
          <input type="text" data-k="poznamka" placeholder="poznámka" aria-label="Poznámka">
          <select data-k="stav" aria-label="Stav"><option value="navstivene">navštívené</option><option value="zname">známe</option></select>
          <select data-k="znak" aria-label="Značka"><option value="">bod</option><option value="mesto">mesto</option><option value="hrad">hrad</option><option value="veza">veža</option><option value="drak">drak</option><option value="nic">bez značky</option></select>
          <select data-k="strana" aria-label="Nápis"><option value="vpravo">nápis vpravo</option><option value="vlavo">vľavo</option><option value="hore">hore</option><option value="dole">dole</option></select>
          <button type="button" class="ed-nebezp" aria-label="Odstrániť miesto">×</button>`;
        r.querySelector('input[type=radio]').onchange = () => { vybraneMiesto = i; kresli(); kreslZoznam(); };
        r.querySelectorAll('[data-k]').forEach(el => { el.value = m[el.dataset.k] ?? ''; el.oninput = el.onchange = () => { m[el.dataset.k] = el.value || undefined; if (el.dataset.k === 'nazov') m.nazov = el.value; kresli(); }; });
        r.querySelector('button').onclick = () => { miesta.splice(i, 1); vybraneMiesto = -1; kresli(); kreslZoznam(); };
        box.appendChild(r);
      });
    };
    kreslZoznam();
  }

  /* uloženie */
  function ghNastavenia() {
    const s = ls.get(KLUC_GH) || {};
    if (!s.vlastnik && /\.github\.io$/.test(location.hostname)) { s.vlastnik = location.hostname.split('.')[0]; s.repo = location.pathname.split('/').filter(Boolean)[0] || ''; }
    return { vlastnik: s.vlastnik || '', repo: s.repo || '', vetva: s.vetva || 'main', token: s.token || sessionStorage.getItem('kronika-token') || '', zapamatat: !!s.token };
  }
  function kreslUlozit() {
    const g = ghNastavenia();
    const pocetNovych = Object.keys(noveObrazky).length;
    telo.innerHTML = `
      <p class="ed-pomoc">Tlačidlo <b>Zobraziť v knihe</b> uloží zmeny len v tomto prehliadači. Aby ich videli aj ostatní, ulož ich na GitHub alebo stiahni súbor a nahraj ho tam ručne.</p>
      <h3>Uložiť na GitHub</h3>
      <div class="ed-dva">${pole('Používateľ / organizácia', 'ed-gv')}${pole('Repozitár', 'ed-gr')}</div>
      <div class="ed-dva">${pole('Vetva', 'ed-gb')}${pole('Prístupový token', 'ed-gt', 'password')}</div>
      <label class="ed-check"><input type="checkbox" id="ed-gz"> Zapamätať token v tomto prehliadači</label>
      <button type="button" class="ed-hlavne" id="ed-gh">Uložiť na GitHub</button>
      <details class="ed-pomoc"><summary>Ako získam token?</summary>
        <p>Na GitHube otvor Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Pri <i>Repository access</i> vyber len repozitár s kronikou a v <i>Permissions</i> nastav <i>Contents</i> na <i>Read and write</i>. Token skopíruj sem. Nikomu ho neposielaj.</p></details>
      <h3>Stiahnuť</h3>
      <div class="ed-riadok ed-male"><button type="button" id="ed-stiahni">Stiahnuť pribeh.js</button><button type="button" id="ed-stiahni-obr" ${pocetNovych ? '' : 'disabled'}>Stiahnuť nové obrázky (${pocetNovych})</button></div>
      <p class="ed-pomoc">Stiahnutý pribeh.js nahraď v priečinku knihy, nové obrázky ulož do priečinka obrazky.</p>
      <h3>Koncept</h3>
      <button type="button" id="ed-zahod" class="ed-nebezp">Zahodiť moje neuložené zmeny</button>`;
    const o = { vlastnik: g.vlastnik, repo: g.repo, vetva: g.vetva, token: g.token };
    naviaz('ed-gv', o, 'vlastnik'); naviaz('ed-gr', o, 'repo'); naviaz('ed-gb', o, 'vetva'); naviaz('ed-gt', o, 'token');
    const z = telo.querySelector('#ed-gz'); z.checked = g.zapamatat;
    telo.querySelector('#ed-gh').onclick = () => naGithub(o, z.checked);
    telo.querySelector('#ed-stiahni').onclick = () => stiahni(new Blob([doSuboru(d)], { type: 'text/javascript' }), 'pribeh.js');
    telo.querySelector('#ed-stiahni-obr').onclick = async () => { for (const [s, url] of Object.entries(noveObrazky)) { stiahni(await (await fetch(url)).blob(), s.split('/').pop()); await new Promise(r => setTimeout(r, 400)); } };
    telo.querySelector('#ed-zahod').onclick = function () {
      if (this.dataset.potvrd !== '1') { this.dataset.potvrd = '1'; this.textContent = 'Naozaj zahodiť? Klikni znova.'; return; }
      ls.del(KLUC); location.reload();
    };
  }
  function stiahni(blob, meno) {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = meno; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); hlas('Sťahujem ' + meno + '.'); }
    catch (e) { hlas('Sťahovanie tu nie je povolené.', true); }
  }
  const b64Text = s => { const b = new TextEncoder().encode(s); let bin = ''; for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(bin); };
  async function naGithub(o, zapamatat) {
    if (!o.vlastnik || !o.repo || !o.token) { hlas('Vyplň používateľa, repozitár aj token.', true); return; }
    ls.set(KLUC_GH, { vlastnik: o.vlastnik.trim(), repo: o.repo.trim(), vetva: (o.vetva || 'main').trim(), token: zapamatat ? o.token.trim() : undefined });
    try { sessionStorage.setItem('kronika-token', o.token.trim()); } catch (e) {}
    const api = `https://api.github.com/repos/${encodeURIComponent(o.vlastnik.trim())}/${encodeURIComponent(o.repo.trim())}/contents/`;
    const hl = { Authorization: 'Bearer ' + o.token.trim(), Accept: 'application/vnd.github+json' };
    const vetva = (o.vetva || 'main').trim();
    const uloz = async (cesta, obsahB64, sprava) => {
      const cestaUrl = cesta.split('/').map(encodeURIComponent).join('/');
      let sha;
      const g = await fetch(api + cestaUrl + '?ref=' + encodeURIComponent(vetva), { headers: hl, cache: 'no-store' });
      if (g.ok) sha = (await g.json()).sha; else if (g.status !== 404) throw new Error(g.status === 401 ? 'Token nie je platný.' : g.status === 403 ? 'Token nemá právo zapisovať do repozitára.' : 'GitHub odpovedal chybou ' + g.status + '.');
      const p = await fetch(api + cestaUrl, { method: 'PUT', headers: { ...hl, 'Content-Type': 'application/json' }, body: JSON.stringify({ message: sprava, content: obsahB64, branch: vetva, ...(sha ? { sha } : {}) }) });
      if (!p.ok) { const j = await p.json().catch(() => ({})); throw new Error(p.status === 404 ? 'Repozitár sa nenašiel. Skontroluj meno a token.' : (j.message || 'Chyba ' + p.status)); }
    };
    const btn = telo.querySelector('#ed-gh'); btn.disabled = true;
    try {
      // kontrola, či medzitým kroniku neupravil niekto iný
      hlas('Kontrolujem, či kroniku medzitým neupravil niekto iný…');
      const g = await fetch(api + 'pribeh.js?ref=' + encodeURIComponent(vetva), { headers: hl, cache: 'no-store' });
      if (g.status === 401) throw new Error('Token nie je platný.');
      if (g.ok && !prepisatAj) {
        const j = await g.json();
        const txt = new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
        const vzdialene = precitaj(txt);
        if (vzdialene && hash(vzdialene) !== zaklad && hash(vzdialene) !== hash(d)) {
          prepisatAj = true;
          throw new Error('Medzitým kroniku upravil niekto iný. Ak klikneš znova na Uložiť, jeho zmeny prepíšeš. Inak zatvor úpravy a počkaj, kým sa jeho verzia načíta.');
        }
      }
      const obr = Object.entries(noveObrazky);
      for (let i = 0; i < obr.length; i++) { hlas(`Nahrávam obrázok ${i + 1} z ${obr.length}…`); await uloz(obr[i][0], obr[i][1].split(',')[1], 'Kronika: nový obrázok ' + obr[i][0]); }
      hlas('Ukladám text kroniky…');
      await uloz('pribeh.js', b64Text(doSuboru(d)), 'Kronika: úprava textu');
      obr.forEach(([s]) => delete noveObrazky[s]);
      prepisatAj = false;
      ls.set(KLUC, { data: ciste(d), predHash: zaklad, cas: Date.now(), naGithube: true });
      zaklad = hash(d);
      window.Kniha.nastav(JSON.parse(JSON.stringify(d)));
      hlas('Uložené na GitHub. Zverejnenie trvá zvyčajne 1–2 minúty.');
    } catch (e) {
      hlas(e && e.message && !/fetch/i.test(e.message) ? e.message : 'GitHub sa nepodarilo kontaktovať. Skontroluj pripojenie.', true);
    } finally { btn.disabled = false; }
  }

  /* tlačidlo pod knihou */
  addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.ovladanie');
    if (!nav) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ed-otvor'; b.textContent = 'Upraviť'; b.setAttribute('aria-label', 'Upraviť text kroniky');
    b.onclick = () => window.Kniha ? otvor() : null;
    nav.appendChild(b);
  });

  return { zaciatocneData, doSuboru, skontrolujNovuVerziu };
})();
