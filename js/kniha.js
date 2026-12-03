/* Kronika Orkobijcov – skladanie knihy a listovanie.
   Obsah sa upravuje v pribeh.js (alebo tlačidlom Upraviť priamo v knihe). */
{
  let K = window.KRONIKA;
  const obal = document.getElementById('kniha-obal');
  const vyber = document.getElementById('vyber');
  const pocitadlo = document.getElementById('pocitadlo');
  const meranie = document.getElementById('meranie');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const md = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const odseky = t => String(t || '').trim().split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
  // obrázky pridané v editore, ktoré ešte nie sú uložené na GitHube
  const docasne = {};
  const zdroj = s => docasne[s] || s;

  const ORNAMENT = '<svg class="ornament" viewBox="0 0 200 14" aria-hidden="true"><path d="M0 7h80M120 7h80" stroke="currentColor" stroke-width=".8"/><path d="M100 1l6 6-6 6-6-6z" fill="none" stroke="currentColor"/><circle cx="86" cy="7" r="1.6" fill="currentColor"/><circle cx="114" cy="7" r="1.6" fill="currentColor"/></svg>';
  const ERB_KRIZ = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l32 32M36 4L4 36"/><path d="M20 6v6M17 9h6M20 28v6M17 31h6M6 20h6M9 17v6M28 20h6M31 17v6"/></svg>';
  const ERB_RUZA = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M20 3l4.2 12.8L37 20l-12.8 4.2L20 37l-4.2-12.8L3 20l12.8-4.2z"/><path d="M20 10l2.4 7.6L30 20l-7.6 2.4L20 30l-2.4-7.6L10 20l7.6-2.4z" fill="currentColor" stroke="none" opacity=".55"/><circle cx="20" cy="20" r="2.2" fill="currentColor"/></svg>';

  let pageFlip = null, mapaKapitol = [], pocetStran = 0, rozmer = '', aktRz = null, knihaEl = null;
  let navysenie = 0; const pokusy = {};

  function velkost() {
    const vw = innerWidth - (document.body.classList.contains('editor-otvoreny') && innerWidth >= 1100 ? 560 : 0), vh = innerHeight;
    const dostupnaV = vh - (vw < 600 ? 84 : 124);
    let H = Math.min(860, Math.max(420, dostupnaV));
    let W = Math.round(H * 0.7);
    let dvojstrana = vw >= W * 2 + 40;
    if (!dvojstrana) {
      W = Math.min(W, vw - 20);
      H = Math.min(dostupnaV, Math.round(W * 1.8));
      if (W >= 500 && vw >= 1000) dvojstrana = true;
    }
    const fs = Math.max(14, Math.min(18, W / 30));
    return { W, H, fs, dvojstrana };
  }

  const prazdnaStrana = (trieda = '') => { const d = document.createElement('div'); d.className = 'page ' + trieda; return d; };
  function obsahStrany(zahlavie, cislo) {
    const p = prazdnaStrana();
    p.innerHTML = `<div class="strana"><div class="zahlavie">${esc(zahlavie)}</div><div class="telo"></div><div class="pata">${cislo ?? ''}</div></div>`;
    return p;
  }
  function predna() {
    const p = prazdnaStrana('obalka predna');
    p.dataset.density = 'hard';
    p.innerHTML = `<div class="ram"></div><div class="obalka-obsah">
      <div class="erby" aria-hidden="true"><div class="erb">${ERB_RUZA}</div><div class="erb">${ERB_KRIZ}</div><div class="erb">${ERB_KRIZ}</div><div class="erb">${ERB_RUZA}</div></div>
      <div><h1>${esc(K.nazov)}</h1><div class="pod">${esc(K.podnazov)}</div></div></div>`;
    return p;
  }
  function zadna() {
    const p = prazdnaStrana('obalka zadna');
    p.dataset.density = 'hard';
    p.innerHTML = `<div class="ram"></div><div class="obalka-obsah"><div class="erby" aria-hidden="true"><div class="erb">${ERB_RUZA}</div></div></div>`;
    return p;
  }
  // mapa cez dve strany: ľavá a pravá polovica toho istého obrázka
  function mapoveStrany() {
    if (!window.KronikaMapa) return [];
    const m = window.KronikaMapa, miesta = (K.mapa && K.mapa.miesta) || [];
    return [0, 1].map(i => {
      const p = prazdnaStrana('mapa-strana');
      p.innerHTML = `<div class="mapa-pole">${m.svg(miesta, `${i * m.W / 2} 0 ${m.W / 2} ${m.H}`)}</div>`;
      return p;
    });
  }

  // rozloží bloky textu do strán podľa skutočnej výšky
  function zostav(rz) {
    meranie.innerHTML = '';
    meranie.style.width = rz.W + 'px';
    meranie.style.height = rz.H + 'px';
    const strany = [];
    let cisloStrany = 1;
    const rezerva = Math.ceil(rz.fs * 0.6) + navysenie;
    let strana, telo;
    const preteka = () => {
      const l = telo.lastElementChild;
      return !!l && (l.offsetTop + l.offsetHeight > telo.clientHeight - rezerva || telo.scrollHeight > telo.clientHeight + 1);
    };
    const otvor = (zahl) => { strana = obsahStrany(zahl, cisloStrany); telo = strana.querySelector('.telo'); meranie.appendChild(strana); };
    const uzavri = () => { meranie.removeChild(strana); strany.push(strana); cisloStrany++; };

    otvor('');
    strana.querySelector('.pata').textContent = '';
    telo.innerHTML = `<div class="titul"><h1>${esc(K.nazov)}</h1>${ORNAMENT}<div class="pod">${esc(K.podnazov)}</div><p class="ven">${md(K.venovanie || '')}</p></div>`;
    uzavri();

    // obsah – ak sa nezmestí, pokračuje na ďalšej strane
    const obsahoveStrany = [];
    otvor('Obsah');
    telo.innerHTML = `<div class="obsah"><h2>Obsah</h2>${ORNAMENT}<ol></ol></div>`;
    let ol = telo.querySelector('ol');
    K.kapitoly.forEach((k, i) => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="#k${i + 1}" data-k="${i}"><span class="c">${i + 1}.</span><span class="n">${esc(k.nazov)}</span><span class="b"></span><span class="s" data-s="${i}"></span></a>`;
      ol.appendChild(li);
      if (preteka() && ol.children.length > 1) {
        ol.removeChild(li); obsahoveStrany.push(strana); uzavri();
        otvor('Obsah'); telo.innerHTML = '<div class="obsah"><ol></ol></div>'; ol = telo.querySelector('ol'); ol.appendChild(li);
      }
    });
    obsahoveStrany.push(strana); uzavri();

    mapaKapitol = [];
    const imgMax = Math.round(rz.H * 0.4);

    K.kapitoly.forEach((kap) => {
      const zahl = `${kap.cislo} · ${kap.nazov}`;
      const bloky = [{ t: 'otvor', html: `<div class="otvor"><span class="cislo">${esc(kap.cislo)}</span><h2>${esc(kap.nazov)}</h2>${ORNAMENT}</div>` }];
      const ods = odseky(kap.text);
      const obr = (kap.obrazky || []).filter(o => o && o.subor);
      const obrPo = i => obr.filter(o => (+o.poOdseku || 0) === i);
      obrPo(0).forEach(o => bloky.push({ t: 'obr', o }));
      ods.forEach((tx, i) => { bloky.push({ t: 'p', tx, prvy: i === 0 }); obrPo(i + 1).forEach(o => bloky.push({ t: 'obr', o })); });
      obr.filter(o => (+o.poOdseku || 0) > ods.length).forEach(o => bloky.push({ t: 'obr', o }));

      otvor(zahl);
      mapaKapitol.push(strany.length);
      let odlozene = [];
      const novaStrana = () => {
        uzavri(); otvor(zahl);
        const fronta = odlozene; odlozene = [];
        fronta.forEach(f => { telo.appendChild(f); if (preteka() && telo.children.length > 1) { telo.removeChild(f); odlozene.push(f); } });
      };

      for (const b of bloky) {
        if (b.t === 'otvor') { telo.insertAdjacentHTML('beforeend', b.html); continue; }
        if (b.t === 'obr') {
          const f = document.createElement('figure');
          f.innerHTML = `<img src="${esc(zdroj(b.o.subor))}" alt="${esc(b.o.popis || '')}" style="--imgmax:${imgMax}px">${b.o.popis ? `<figcaption>${md(b.o.popis)}</figcaption>` : ''}`;
          const img = f.querySelector('img');
          if (b.o._w) { const s = Math.min(1, imgMax / b.o._h, (rz.W - rz.fs * 4.6) / b.o._w); img.style.width = Math.round(b.o._w * s) + 'px'; img.style.height = Math.round(b.o._h * s) + 'px'; }
          telo.appendChild(f);
          if (preteka() && telo.children.length > 1) { telo.removeChild(f); odlozene.push(f); }
          continue;
        }
        let cur = document.createElement('p');
        cur.className = b.prvy ? 'prvy' : '';
        telo.appendChild(cur);
        let zvysok = b.tx.split(' '), rozdeleny = false;
        while (true) {
          cur.innerHTML = md(zvysok.join(' '));
          if (!preteka()) break;
          let lo = 0, hi = zvysok.length;
          while (lo < hi) {
            const mid = Math.ceil((lo + hi) / 2);
            cur.innerHTML = md(zvysok.slice(0, mid).join(' '));
            if (preteka()) hi = mid - 1; else lo = mid;
          }
          if (lo === 0 && telo.children.length === 1) lo = 1;
          if (lo === 0) telo.removeChild(cur);
          else { cur.innerHTML = md(zvysok.slice(0, lo).join(' ')); zvysok = zvysok.slice(lo); rozdeleny = true; }
          novaStrana();
          cur = document.createElement('p');
          cur.className = rozdeleny ? 'pokr' : (b.prvy ? 'prvy' : '');
          telo.appendChild(cur);
        }
      }
      while (odlozene.length) novaStrana();
      uzavri();
    });

    otvor('');
    telo.innerHTML = `<div class="koniec">${ORNAMENT}<p>${esc(K.zaver || 'Koniec')}</p>${ORNAMENT}</div>`;
    uzavri();

    obsahoveStrany.forEach(s => s.querySelectorAll('[data-s]').forEach(el => {
      el.textContent = strany[mapaKapitol[+el.dataset.s]].querySelector('.pata').textContent;
    }));
    return strany;
  }

  function postav(nanovo) {
    const rz = velkost();
    const kluc = [rz.W, rz.H, rz.dvojstrana].join('x');
    if (kluc === rozmer && pageFlip && nanovo !== true) return;
    rozmer = kluc; aktRz = rz;
    pisma = Math.max(pisma, pocetPisiem());
    document.documentElement.style.setProperty('--fs', rz.fs + 'px');
    const predtym = pageFlip ? pageFlip.getCurrentPageIndex() : null;
    if (pageFlip) { try { pageFlip.destroy(); } catch (e) {} pageFlip = null; }
    obal.innerHTML = '';

    const mapa = mapoveStrany();
    const vnutro = zostav(rz);
    const vsetky = [predna(), ...mapa, ...vnutro];
    if ((vsetky.length + 1) % 2 === 1) vsetky.push(obsahStrany('', ''));
    vsetky.push(zadna());
    vsetky.forEach((s, i) => { if (i > 0 && i < vsetky.length - 1) s.classList.add(i % 2 ? 'lava' : 'prava'); });

    const el = document.createElement('div');
    knihaEl = el;
    obal.appendChild(el);
    vsetky.forEach(s => el.appendChild(s));
    pocetStran = vsetky.length;
    mapaKapitol = mapaKapitol.map(x => x + 1 + mapa.length);

    pageFlip = new St.PageFlip(el, {
      width: rz.W, height: rz.H, size: 'fixed',
      showCover: true, usePortrait: !rz.dvojstrana, autoSize: false,
      maxShadowOpacity: .45, drawShadow: true, flippingTime: reduced ? 1 : 900,
      mobileScrollSupport: false, clickEventForward: true, swipeDistance: 30, showPageCorners: true
    });
    pageFlip.loadFromHTML(el.querySelectorAll('.page'));
    pageFlip.on('flip', e => aktualizuj(e.data));
    el.querySelectorAll('.obsah a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); chodNaKapitolu(+a.dataset.k); }));

    let start = predtym;
    const h = location.hash.match(/^#k(\d+)$/);
    if (start == null && h) start = mapaKapitol[+h[1] - 1];
    if (start) pageFlip.turnToPage(Math.min(start, pocetStran - 1));
    aktualizuj(pageFlip.getCurrentPageIndex());
    // kontrola v skutočnom prehliadači: nič nesmie byť odseknuté
    el.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', naplanujKontrolu, { once: true }); });
    requestAnimationFrame(skontroluj);
    setTimeout(skontroluj, 1500);
  }

  // zmeria každú stranu tak, ako ju naozaj vykreslí prehliadač
  function pretekajuce() {
    if (!knihaEl || !aktRz) return [];
    const zle = [];
    knihaEl.querySelectorAll('.page').forEach(p => {
      const t = p.querySelector('.telo');
      if (!t || !t.lastElementChild) return;
      const old = p.getAttribute('style');
      p.setAttribute('style', `display:block;position:fixed;left:-99999px;top:0;width:${aktRz.W}px;height:${aktRz.H}px;visibility:hidden`);
      const l = t.lastElementChild;
      if (l.offsetTop + l.offsetHeight > t.clientHeight + 1 || t.scrollHeight > t.clientHeight + 1) zle.push(t);
      if (old == null) p.removeAttribute('style'); else p.setAttribute('style', old);
    });
    return zle;
  }
  let tk; function naplanujKontrolu() { clearTimeout(tk); tk = setTimeout(skontroluj, 200); }
  function skontroluj() {
    const zle = pretekajuce();
    if (!zle.length) return;
    pokusy[rozmer] = (pokusy[rozmer] || 0) + 1;
    if (pokusy[rozmer] <= 4) { navysenie += Math.ceil(aktRz.fs * 1.3); postav(true); return; }
    // posledná poistka: na danej strane mierne zmenší písmo, aby sa všetko zmestilo
    zle.forEach(t => {
      const p = t.closest('.page'), old = p.getAttribute('style');
      p.setAttribute('style', `display:block;position:fixed;left:-99999px;top:0;width:${aktRz.W}px;height:${aktRz.H}px;visibility:hidden`);
      for (let f = 0.97; f >= 0.8; f -= 0.03) {
        t.style.fontSize = `calc(var(--fs) * ${f.toFixed(2)})`;
        t.querySelectorAll('figure img').forEach(im => { if (!im.dataset.w) { im.dataset.w = im.offsetWidth; im.dataset.h = im.offsetHeight; } im.style.width = Math.round(im.dataset.w * f) + 'px'; im.style.height = Math.round(im.dataset.h * f) + 'px'; im.style.maxHeight = 'none'; });
        const l = t.lastElementChild;
        if (l.offsetTop + l.offsetHeight <= t.clientHeight && t.scrollHeight <= t.clientHeight + 1) break;
      }
      if (old == null) p.removeAttribute('style'); else p.setAttribute('style', old);
    });
  }

  function aktualnaKapitola(i) {
    let k = -1;
    const land = pageFlip && pageFlip.getOrientation && pageFlip.getOrientation() === 'landscape';
    mapaKapitol.forEach((s, ki) => { if (i >= s - (land ? 1 : 0)) k = ki; });
    return k;
  }
  function aktualizuj(i) {
    const posun = aktRz && aktRz.dvojstrana ? (i === 0 ? -aktRz.W / 2 : i >= pocetStran - 1 ? aktRz.W / 2 : 0) : 0;
    obal.style.transform = `translateX(${posun}px)`;
    pocitadlo.textContent = i === 0 ? 'Obálka' : i >= pocetStran - 1 ? 'Koniec' : `Strana ${i} / ${pocetStran - 2}`;
    const k = aktualnaKapitola(i);
    vyber.value = k >= 0 ? String(k) : '';
    try { history.replaceState(null, '', k >= 0 ? '#k' + (k + 1) : location.pathname + location.search); } catch (e) {}
  }
  function chodNaKapitolu(k) { if (pageFlip && mapaKapitol[k] != null) pageFlip.flip(mapaKapitol[k]); }
  function naplnVyber() {
    vyber.innerHTML = '<option value="">Kapitoly…</option>' + K.kapitoly.map((k, i) => `<option value="${i}">${i + 1}. ${esc(k.nazov)}</option>`).join('');
  }

  vyber.addEventListener('change', () => { if (vyber.value !== '') chodNaKapitolu(+vyber.value); });
  document.getElementById('spat').addEventListener('click', () => pageFlip && pageFlip.flipPrev());
  document.getElementById('dalej').addEventListener('click', () => pageFlip && pageFlip.flipNext());
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (document.body.classList.contains('editor-otvoreny')) return;
    if (e.key === 'ArrowRight') pageFlip && pageFlip.flipNext();
    if (e.key === 'ArrowLeft') pageFlip && pageFlip.flipPrev();
  });
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(postav, 250); });

  const pocetPisiem = () => { let n = 0; if (document.fonts) document.fonts.forEach(f => { if (f.status === 'loaded') n++; }); return n; };
  let tf, pisma = -1, prestavby = 0;
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => {
    if (!pageFlip || prestavby >= 3) return;
    clearTimeout(tf);
    tf = setTimeout(() => { const n = pocetPisiem(); if (n > pisma) { pisma = n; prestavby++; postav(true); } }, 400);
  });

  const nacitaj = o => new Promise(r => {
    if (o._w && o._src === zdroj(o.subor)) return r();
    const im = new Image();
    im.onload = () => { o._w = im.naturalWidth; o._h = im.naturalHeight; o._src = zdroj(o.subor); r(); };
    im.onerror = () => { o._w = 0; r(); };
    im.src = zdroj(o.subor);
  });
  const nacitajObrazky = () => Promise.all(K.kapitoly.flatMap(k => (k.obrazky || []).filter(o => o && o.subor).map(nacitaj)));

  // rozhranie pre editor
  window.Kniha = {
    data: () => K,
    prestav: () => postav(),
    pretekajuce: () => pretekajuce().length,
    aktualnaKapitola: () => pageFlip ? aktualnaKapitola(pageFlip.getCurrentPageIndex()) : 0,
    docasnyObrazok(subor, url) { docasne[subor] = url; },
    async nastav(novy, naKapitolu) {
      K = novy; naplnVyber();
      await nacitajObrazky();
      postav(true);
      if (naKapitolu != null) setTimeout(() => pageFlip && mapaKapitol[naKapitolu] != null && pageFlip.turnToPage(mapaKapitol[naKapitolu]), 50);
    }
  };

  const nacitaneStyly = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }));
  nacitaneStyly.then(() => {
    if (window.KronikaEditor && window.KronikaEditor.zaciatocneData) K = window.KronikaEditor.zaciatocneData(K) || K;
    naplnVyber();
    return Promise.all([
      nacitajObrazky(),
      ...(document.fonts ? ['400 1em "EB Garamond"', 'italic 400 1em "EB Garamond"', '600 1em "EB Garamond"', '400 1em Cinzel', '700 1em Cinzel', '700 1em "Cinzel Decorative"']
        .map(f => document.fonts.load(f, 'Aa ľščťžýáíéúäôň ĽŠČŤŽ „“').catch(() => {})) : [])
    ]);
  }).then(() => document.fonts ? document.fonts.ready : null).then(() => postav());
}
