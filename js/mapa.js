/* Kronika Orkobijcov – ručne kreslená mapa Mečového pobrežia.
   Krajina (more, les, hory, rieky, cesty) je nakreslená tu.
   Miesta (navštívené a známe) sa berú z pribeh.js → mapa.miesta.
   Súradnice: x 0–1400 (zľava doprava), y 0–1000 (zhora nadol). */
window.KronikaMapa = (() => {
  const W = 1400, H = 1000;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pts = a => a.map(p => p.join(',')).join(' ');
  // hladká krivka cez body
  const krivka = (a, zavriet) => {
    let d = `M${a[0][0]},${a[0][1]}`;
    for (let i = 1; i < a.length; i++) {
      const p0 = a[i - 1], p1 = a[i];
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
      d += i === 1 ? ` L${mx},${my}` : ` Q${p0[0]},${p0[1]} ${mx},${my}`;
    }
    const l = a[a.length - 1];
    d += ` L${l[0]},${l[1]}`;
    return zavriet ? d + ' Z' : d;
  };

  const POBREZIE = [[130,0],[136,53],[170,110],[188,157],[230,215],[256,273],[300,320],[332,366],[370,420],[400,476],[440,540],[460,592],[478,650],[485,708],[480,770],[485,824],[495,870],[502,911],[540,945],[570,963],[610,1000]];
  const MORE = [[0,0], ...POBREZIE, [0,1000]];
  const LES = [[560,140],[612,62],[700,30],[808,53],[860,95],[910,134],[980,165],[1037,180],[1131,203],[1170,260],[1190,331],[1165,418],[1110,440],[1080,447],[1030,520],[990,545],[952,520],[905,560],[867,585],[800,600],[740,592],[690,560],[655,535],[630,490],[621,447],[604,395],[590,360],[560,330],[520,300],[495,262],[505,200],[530,165]];
  const LES_ZAPAD = [[225,25],[330,18],[425,30],[440,90],[410,150],[350,210],[290,215],[255,170],[232,100]];
  const RIEKA = [[1360,395],[1260,410],[1150,425],[1060,455],[960,470],[860,455],[790,425],[720,380],[660,345],[600,352],[540,360],[470,358],[400,362],[338,366]];
  const CESTA = [[190,0],[225,110],[270,200],[318,300],[352,372],[400,450],[440,520],[478,600],[505,690],[520,780],[540,870],[575,950],[610,1000]];
  const STEZKA = [[512,705],[600,700],[690,668],[770,640],[860,600],[960,560],[1060,505],[1160,450],[1260,415],[1400,380]];
  const ODBOCKA = [[760,642],[774,656],[790,666]];

  function hory() {
    const r = rnd(7); let s = '';
    const pas = (x0, y0, x1, y1, n, sirka) => {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = x0 + (x1 - x0) * t + (r() - .5) * 26;
        const y = y0 + (y1 - y0) * t + (r() - .5) * sirka;
        const v = 16 + r() * 14;
        s += hora(x, y, v);
      }
    };
    const hora = (x, y, v) => {
      const sir = v * .9;
      let g = `<path d="M${x - sir},${y} L${x - sir * .15},${y - v} L${x + sir},${y}" class="h-obr"/>`;
      for (let k = 1; k <= 3; k++) { const f = k / 4; g += `<path d="M${x - sir * .15 + (sir * 1.15) * f * .55},${y - v + v * f * .55} L${x + sir * .2 + sir * f * .55},${y}" class="h-sraf"/>`; }
      return g;
    };
    // Mečové pohorie – široký pás od Leilonu k severovýchodu
    for (let rad = 0; rad < 3; rad++) pas(650 + rad * 12, 905 - rad * 34, 1385, 640 - rad * 34, 30, 22);
    // Hora Hotenow
    s += hora(480, 92, 34) + hora(515, 104, 24) + hora(450, 112, 22) + hora(545, 70, 20);
    // pahorky okolo Conyberry a Zaječí
    const pahorky = [[1230,470],[1270,500],[1330,470],[1350,540],[1240,560],[1320,600],[1200,520],[1380,500],[1290,640],[1220,610]];
    pahorky.forEach(([x, y]) => { s += `<path d="M${x - 16},${y} Q${x},${y - 12} ${x + 16},${y}" class="h-pah"/>`; });
    return s;
  }

  function more() {
    let s = '';
    const r = rnd(3);
    for (let y = 30; y < 1000; y += 26) {
      for (let x = 20 + (y % 52 ? 30 : 0); x < 560; x += 70) {
        const xx = x + (r() - .5) * 20;
        if (xx > POBREZIE.reduce((m, p) => Math.abs(p[1] - y) < 40 ? Math.min(m, p[0]) : m, 9999) - 40) continue;
        s += `<path d="M${xx},${y} q6,-5 12,0 t12,0" class="vlna"/>`;
      }
    }
    // pobrežné šrafy
    s += `<path d="${krivka(POBREZIE)}" class="breh2" transform="translate(-9,2)"/><path d="${krivka(POBREZIE)}" class="breh3" transform="translate(-18,4)"/>`;
    return s;
  }

  function ruzica(x, y, r) {
    return `<g class="ruzica" transform="translate(${x},${y})">
      <circle r="${r}" class="r-kruh"/><circle r="${r * .82}" class="r-kruh2"/>
      <path d="M0,${-r * 1.15} L${r * .16},0 L0,${r * 1.15} L${-r * .16},0Z M${-r * 1.15},0 L0,${r * .16} L${r * 1.15},0 L0,${-r * .16}Z" class="r-hviezda"/>
      <path d="M0,${-r * 1.15} L${r * .16},0 L0,0Z M0,${r * 1.15} L${-r * .16},0 L0,0Z M${r * 1.15},0 L0,${r * .16} L0,0Z M${-r * 1.15},0 L0,${-r * .16} L0,0Z" class="r-tien"/>
      <path d="M${-r * .6},${-r * .6} L${r * .6},${r * .6} M${r * .6},${-r * .6} L${-r * .6},${r * .6}" class="r-diag"/>
      <text y="${-r * 1.32}" class="r-s">S</text><text y="${r * 1.6}" class="r-s">J</text><text x="${r * 1.45}" y="6" class="r-s">V</text><text x="${-r * 1.45}" y="6" class="r-s">Z</text>
    </g>`;
  }

  function znacka(m) {
    const { x, y } = m;
    if (m.znak === 'nic') return '';
    const nav = m.stav !== 'zname';
    if (m.znak === 'drak') {
      return `<g class="z-drak" transform="translate(${x},${y})"><path d="M-22,6 C-14,-10 -6,-14 0,-6 C6,-16 16,-14 24,-2 C14,-6 8,-2 4,4 C2,10 -4,10 -6,4 C-10,-2 -16,0 -22,6Z"/><circle r="4" cx="0" cy="16" class="${nav ? 'z-nav' : 'z-zna'}"/></g>`;
    }
    if (m.znak === 'mesto') {
      return `<g transform="translate(${x},${y})" class="z-mesto"><path d="M-9,4 L-9,-4 L-4,-9 L1,-4 L1,4Z M1,4 L1,-2 L5,-6 L9,-2 L9,4Z"/><path d="M-12,4 L12,4" class="z-zem"/></g>`;
    }
    if (m.znak === 'hrad' || m.znak === 'veza') {
      const t = m.znak === 'veza';
      return `<g transform="translate(${x},${y})" class="z-mesto"><path d="${t ? 'M-5,6 L-5,-12 L-7,-12 L-7,-16 L-3,-16 L-3,-13 L-1,-13 L-1,-16 L1,-16 L1,-13 L3,-13 L3,-16 L7,-16 L7,-12 L5,-12 L5,6Z' : 'M-12,6 L-12,-6 L-14,-6 L-14,-11 L-9,-11 L-9,-7 L-5,-7 L-5,-13 L-7,-13 L-7,-18 L-2,-18 L-2,-15 L2,-15 L2,-18 L7,-18 L7,-13 L5,-13 L5,-7 L9,-7 L9,-11 L14,-11 L14,-6 L12,-6 L12,6Z'}"/></g>`;
    }
    return nav ? `<g transform="translate(${x},${y})"><circle r="6.5" class="z-nav"/><circle r="2.4" class="z-stred"/></g>`
               : `<g transform="translate(${x},${y})"><circle r="6" class="z-zna"/></g>`;
  }

  function popisok(m) {
    const strana = m.strana || 'vpravo';
    const d = { vpravo: [14, 6, 'start'], vlavo: [-14, 6, 'end'], hore: [0, -16, 'middle'], dole: [0, 26, 'middle'] }[strana] || [14, 6, 'start'];
    const extra = m.znak === 'drak' ? (strana === 'dole' ? 18 : 0) : 0;
    let t = `<text x="${m.x + d[0]}" y="${m.y + d[1] + extra}" text-anchor="${d[2]}" class="${m.stav === 'zname' ? 'p-zna' : 'p-nav'}">${esc(m.nazov)}</text>`;
    if (m.poznamka) t += `<text x="${m.x + d[0]}" y="${m.y + d[1] + extra + 17}" text-anchor="${d[2]}" class="p-pozn">${esc(m.poznamka)}</text>`;
    return t;
  }

  const STYL = `<style>
    .ink{stroke:#3b2814;fill:none;stroke-linecap:round;stroke-linejoin:round}
    .more{fill:#7d6a48;fill-opacity:.13}
    .breh{stroke:#3b2814;stroke-width:2.4;fill:none}
    .breh2{stroke:#3b2814;stroke-width:1;fill:none;opacity:.55}.breh3{stroke:#3b2814;stroke-width:.8;fill:none;opacity:.3}
    .vlna{stroke:#4a3620;stroke-width:1.2;fill:none;opacity:.6}
    .les-obr{stroke:#3b2814;stroke-width:1.6;fill:#6b5a2e;fill-opacity:.1}
    .strom{stroke:#3b2814;stroke-width:1.05;fill:#efe2c3;fill-opacity:.75}
    .trava{stroke:#3b2814;stroke-width:.9;fill:none;opacity:.55}
    .lod path{stroke:#3b2814;stroke-width:1.3;fill:#efe2c3}
    .h-obr{stroke:#3b2814;stroke-width:1.5;fill:#efe2c3;fill-opacity:.85}
    .h-sraf{stroke:#3b2814;stroke-width:.8;opacity:.7}
    .h-pah{stroke:#3b2814;stroke-width:1.1;fill:none;opacity:.7}
    .rieka{stroke:#3b2814;stroke-width:3.2;fill:none;opacity:.75}.rieka2{stroke:#efe2c3;stroke-width:1.2;fill:none}
    .cesta{stroke:#6b4a26;stroke-width:1.6;fill:none;stroke-dasharray:9 4}
    .stezka{stroke:#5a3d1f;stroke-width:1.8;fill:none;stroke-dasharray:2 6}
    .z-nav{fill:#7d2a17;stroke:#3b2814;stroke-width:1.4}.z-stred{fill:#efe2c3}
    .z-zna{fill:#efe2c3;stroke:#3b2814;stroke-width:1.6;stroke-dasharray:2.5 2}
    .z-mesto path{fill:#7d2a17;stroke:#3b2814;stroke-width:1.2}.z-mesto .z-zem{fill:none}
    .z-drak path{fill:#7d2a17;stroke:#3b2814;stroke-width:1.2}
    text{font-family:"EB Garamond",Georgia,serif;fill:#2b1d12;paint-order:stroke;stroke:#efe2c3;stroke-width:5px;stroke-linejoin:round}
    .p-nav{font-size:21px;font-weight:600}.p-zna{font-size:20px;font-style:italic;fill:#4a3420}
    .p-pozn{font-size:15.5px;font-style:italic;fill:#7d2a17}
    .kraj{font-family:"Cinzel",serif;font-size:28px;letter-spacing:7px;fill:#3b2814;fill-opacity:.7;stroke-width:6px}
    .kraj-m{font-family:"Cinzel",serif;font-size:30px;letter-spacing:10px;fill:#3b2814;opacity:.4;stroke-width:0}
    .cesta-t{font-size:15px;font-style:italic;fill:#5a3d1f;letter-spacing:1px}
    .r-kruh{fill:none;stroke:#3b2814;stroke-width:1.2}.r-kruh2{fill:none;stroke:#3b2814;stroke-width:.6;stroke-dasharray:2 3}
    .r-hviezda{fill:#efe2c3;stroke:#3b2814;stroke-width:1.2}.r-tien{fill:#3b2814;opacity:.75}.r-diag{stroke:#3b2814;stroke-width:.8}
    .r-s{font-family:"Cinzel",serif;font-size:20px;text-anchor:middle;font-weight:700}
    .kart{fill:#efe2c3;fill-opacity:.92;stroke:#3b2814;stroke-width:2}.kart2{fill:none;stroke:#3b2814;stroke-width:.8}
    .k-nadpis{font-family:"Cinzel Decorative","Cinzel",serif;font-size:36px;text-anchor:middle;font-weight:700;stroke-width:0}
    .k-pod{font-size:20px;font-style:italic;text-anchor:middle;stroke-width:0}
    .k-leg{font-size:16px;stroke-width:0}
    .ram{fill:none;stroke:#3b2814;stroke-width:3}.ram2{fill:none;stroke:#3b2814;stroke-width:1}
    .mierka{stroke:#3b2814;stroke-width:1.4}
  </style>`;

  function svg(miesta, viewBox, interaktivna) {
    miesta = (miesta || []).filter(m => m && isFinite(m.x) && isFinite(m.y));
    const r = rnd(11);
    const vnutri = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
    const vLese = p => vnutri(p, LES) || vnutri(p, LES_ZAPAD);
    const vMori = p => vnutri(p, MORE);
    const vHorach = p => { const t = (p[0] - 650) / 735; return t > -0.05 && t < 1.05 && Math.abs(p[1] - (905 - 265 * t - 34)) < 75; };
    let stromy = '';
    for (let y = 8; y < 640; y += 25) for (let x = 200 + (y % 50 ? 14 : 0); x < 1210; x += 29) {
      if (r() < .12) continue;
      const xx = x + (r() - .5) * 14, yy = y + (r() - .5) * 10;
      if (!vLese([xx, yy + 6])) continue;
      if (r() < .3) stromy += `<path d="M${xx},${yy - 11} L${xx + 7},${yy + 3} L${xx - 7},${yy + 3}Z M${xx},${yy - 5} L${xx + 8},${yy + 7} L${xx - 8},${yy + 7}Z M${xx},${yy + 7} v4" class="strom"/>`;
      else { const v = 7 + r() * 3; stromy += `<path d="M${xx - v},${yy + 3} q-3,-7 3,-9 q1,-7 8,-5 q6,-3 8,4 q5,3 1,9 q-6,4 -20,1z M${xx + 1},${yy + 4} v6" class="strom"/>`; }
    }
    let trava = '';
    for (let i = 0; i < 260; i++) {
      const p = [180 + r() * 1200, 30 + r() * 950];
      if (vMori(p) || vLese(p) || vHorach(p) || (p[0] < 470 && p[1] > 580 && p[1] < 820) || (p[0] > 1180 && p[1] < 230)) continue;
      trava += `<path d="M${p[0] - 5},${p[1]} q2,-6 3,0 M${p[0]},${p[1]} q1,-8 2,0 M${p[0] + 4},${p[1]} q2,-6 3,0" class="trava"/>`;
    }
    const lod = `<g transform="translate(150,860) rotate(-6)" class="lod"><path d="M-34,0 Q0,16 34,0 L28,-4 L-28,-4Z"/><path d="M0,-4 V-56 M0,-52 Q22,-36 0,-14 M0,-50 Q-18,-34 0,-16" /><path d="M-50,10 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0" class="vlna"/></g>`;
    const lesy = `<clipPath id="les-clip"><path d="${krivka(LES, true)}"/><path d="${krivka(LES_ZAPAD, true)}"/></clipPath>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox || `0 0 ${W} ${H}`}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa Mečového pobrežia">
      ${STYL}
      <defs>${lesy}<filter id="ruka"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs>
      <g filter="url(#ruka)">
        <path d="${krivka(MORE, true)}" class="more"/>
        ${more()}
        <path d="${krivka(POBREZIE)}" class="breh"/>
        <path d="${krivka(LES, true)}" class="les-obr"/><path d="${krivka(LES_ZAPAD, true)}" class="les-obr"/>
        <g clip-path="url(#les-clip)">${stromy}</g>
        ${trava}${lod}
        <path d="${krivka(RIEKA)}" class="rieka"/><path d="${krivka(RIEKA)}" class="rieka2"/>
        <path d="${krivka(CESTA)}" class="cesta"/><path d="${krivka(STEZKA)}" class="stezka"/><path d="${krivka(ODBOCKA)}" class="stezka"/>
        ${hory()}
      </g>
      <text x="840" y="235" class="kraj" text-anchor="middle" transform="rotate(-8 840 235)">ZELENÝ LES</text>
      <text x="1170" y="885" class="kraj" text-anchor="middle" transform="rotate(-21 1170 885)">MEČOVÉ POHORIE</text>
      <text x="150" y="430" class="kraj-m" text-anchor="middle" transform="rotate(-64 150 430)">MEČOVÉ MORE</text>
      <text x="0" y="0" class="cesta-t" transform="translate(412,505) rotate(57)">Vysoká cesta</text>
      <text x="0" y="0" class="cesta-t" transform="translate(905,598) rotate(-22)">Trojkanecká stezka</text>
      <g transform="translate(60,600)">
        <rect width="380" height="200" rx="4" class="kart"/><rect x="9" y="9" width="362" height="182" rx="2" class="kart2"/>
        <text x="190" y="62" class="k-nadpis">Mečové pobrežie</text>
        <text x="190" y="94" class="k-pod">mapa výprav Orkobijcov</text>
        <g transform="translate(46,128)"><circle r="6.5" class="z-nav"/><circle r="2.4" class="z-stred"/><text x="16" y="5" class="k-leg">miesta, kde družina bola</text></g>
        <g transform="translate(46,158)"><circle r="6" class="z-zna"/><text x="16" y="5" class="k-leg">miesta známe z počutia</text></g>
      </g>
      ${ruzica(1270, 140, 64)}
      <g transform="translate(1110,955)"><path d="M0,0 h180 M0,-6 v12 M60,-4 v8 M120,-4 v8 M180,-6 v12" class="mierka"/><path d="M0,0 h60" class="mierka" stroke-width="4"/><path d="M120,0 h60" class="mierka" stroke-width="4"/><text x="90" y="-12" text-anchor="middle" class="k-leg">15 míľ</text></g>
      <g class="miesta">${miesta.map(znacka).join('')}${miesta.map(popisok).join('')}</g>
      ${interaktivna ? '' : `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" class="ram"/><rect x="18" y="18" width="${W - 36}" height="${H - 36}" class="ram2"/>`}
    </svg>`;
  }

  return { svg, W, H };
})();
