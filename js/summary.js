(function (root) {
  'use strict';
  const END43 = '1943-12-31';
  const EV43 = [
    'Moscow',
    'Baku',
    'Saratov',
    'Gorky',
    'Vologda',
    'Syzran',
    'Kazan',
    'Kuybyshev',
    'Kirov',
    'Guryev (proxy)',
    'Archangel and Kotlas',
    'Transcaucasia: remnant under 30,000',
    'Ural River at Chkalov'
  ];
  const PANELS = [
    {
      id: 'y41',
      from: '1941-06-01',
      to: '1942-12-31',
      by: '1942-12-31',
      minMonths: 0,
      early: true,
      places: [
        'Minsk',
        'Smolensk',
        'Shlisselburg',
        'Kiev',
        'Kharkov',
        'Rostov',
        'Leningrad',
        'Moscow',
        'Maikop',
        'VolgaReached',
        'StalingradFalls',
        'Grozny',
        'Astrakhan',
        'Derbent'
      ]
    },
    {
      id: 'y43',
      from: '1943-04-01',
      to: '1943-12-31',
      by: END43,
      minMonths: 12,
      places: [
        'Baku',
        'Saratov',
        'Gorky',
        'Vologda',
        'Syzran',
        'Kazan',
        'Kuybyshev',
        'Kirov',
        'Archangel and Kotlas',
        'Guryev (proxy)',
        'Ural River at Chkalov'
      ]
    },
    {
      id: 'y44',
      from: '1944-04-01',
      to: '1944-12-31',
      by: '1944-12-31',
      minMonths: 24,
      places: [
        'Ufa',
        'Orsk',
        'Perm',
        'Chelyabinsk',
        'Ukhta',
        'Magnitogorsk',
        'Kurgan',
        'Pechora',
        'Sverdlovsk',
        'Tyumen',
        'Vorkuta',
        'Omsk'
      ]
    },
    {
      id: 'y45',
      from: '1945-01-01',
      to: '1945-12-31',
      by: '1945-12-31',
      minMonths: 36,
      places: [
        'Novosibirsk',
        'Kemerovo (Kuzbass)',
        'Krasnoyarsk',
        'Irkutsk',
        'Kokchetav',
        'Akmolinsk',
        'Karaganda',
        'Balkhash',
        'Aktyubinsk',
        'Kzyl-Orda',
        'Tashkent',
        'Fergana valley',
        'Alma-Ata'
      ]
    }
  ];
  const DATED = PANELS.reduce((a, P) => a.concat(P.places), []);
  const TC = { baku: 1000, tiflis: 1550, batum: 1900, days: 100 };
  const PASSED = [
    ['Murmansk', 'N', 1900],
    ['Tiflis', 'K', TC.tiflis],
    ['Riga', 'N', 300],
    ['Odessa', 'S', 700],
    ['Sevastopol', 'S', 1050],
    ['Voronezh', 'S', 1150]
  ];
  const LATER = [
    ['Minsk', 'C', 330],
    ['Smolensk', 'C', 640],
    ['Shlisselburg', 'N', 850],
    ['Kiev', 'S', 455],
    ['Kharkov', 'S', 750],
    ['Rostov', 'S', 1000]
  ];
  const BACK = [
    ['Riga', 'N', 300],
    ['Shlisselburg', 'N', 850],
    ['Leningrad', 'N', 850, 850, 'Leningrad'],
    ['Vologda', 'N', 1400],
    ['Archangel and Kotlas', 'N', 2000],
    ['Minsk', 'C', 330],
    ['Smolensk', 'C', 640],
    ['Moscow', 'C', 1080],
    ['Gorky', 'C', 1520],
    ['Kazan', 'C', 1930],
    ['Kirov', 'C', 2000],
    ['Kiev', 'S', 455],
    ['Odessa', 'S', 700, 148],
    ['Kharkov', 'S', 750],
    ['Rostov', 'S', 1000],
    ['Sevastopol', 'S', 1050, 89],
    ['Voronezh', 'S', 1150],
    ['Stalingrad', 'S', 1500, 1500, 'StalingradFalls'],
    ['Astrakhan', 'S', 1495, 1495, 'Astrakhan'],
    ['Saratov', 'S', 1890],
    ['Syzran', 'S', 2220],
    ['Kuybyshev', 'S', 2360],
    ['Maikop', 'K', 300],
    ['Grozny', 'K', 650],
    ['Derbent', 'K', 800],
    ['Warsaw', 'C', null, -205],
    ['Berlin', 'C', null, -770]
  ];
  const GONE = -3000;
  const DAY0 = Date.UTC(1941, 5, 1),
    dayOf = iso =>
      Math.round((Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - DAY0) / 864e5);
  const monthOf = iso => (+iso.slice(0, 4) - 1941) * 12 + +iso.slice(5, 7) - 6;
  const START = Array.from({ length: 80 }, (_, i) => Math.round((Date.UTC(1941, 5 + i, 1) - DAY0) / 864e5));
  const monthAt = d => {
    let i = Math.max(0, Math.floor(d / 31));
    while (START[i + 1] <= d) i++;
    return i;
  };
  const dayIn = (i, a, b, km) => {
    const n = START[i + 1] - START[i];
    return START[i] + Math.max(0, Math.min(n - 1, Math.round((n * (km - a)) / (b - a || 1))));
  };
  const KEYS = [
    'S',
    'G',
    'St',
    'Sa',
    'Gt',
    'Ga',
    'tS',
    'aS',
    'fuelIdx',
    'fuelEff',
    'foodIdx',
    'popIdx',
    'ratio',
    'sCas',
    'pris',
    'gCas',
    'gPris'
  ];
  const EARLY = { S: 'sMen', G: 'gMen', St: 'sTanks', Sa: 'sAir', Gt: 'gTanks', Ga: 'gAir' };
  const FRONT = ['Sf', 'Af'];
  const ECON = [
    'gA',
    'gTp',
    'gAp',
    'gR',
    'gFu',
    'gWk',
    'gOil',
    'sPop',
    'sT',
    'sA',
    'sM',
    'sOil',
    'sFu',
    'sFd',
    'sHf',
    'sR'
  ];
  const ROADS = ['N', 'C', 'S', 'K'],
    WORK = [
      'ed',
      'e0',
      'eq',
      'ql',
      'ar',
      'gf',
      'gn',
      'sv',
      'ex',
      'sr',
      'gr',
      'pr',
      'st',
      'sa',
      'gt',
      'ga',
      'qG',
      'qS',
      'pt',
      'ti',
      'gp',
      'ft',
      'fs',
      'fa',
      'fb',
      'rt',
      'ra',
      'kG',
      'kS',
      'fG',
      'fS',
      'mA',
      'mT',
      'mH',
      'fl',
      'tG',
      'tS',
      'rv',
      'rs',
      'wy',
      'ung',
      'uns',
      'zG',
      'zS',
      'lGn',
      'lGs',
      'lSn',
      'lSs',
      'xm',
      'xf',
      'xb',
      'xe',
      'ux',
      'xl',
      'xc',
      'xF',
      'xH',
      'jk',
      'jG',
      'jS',
      'jt',
      'jl',
      'ob',
      'oh',
      'qf',
      'qo',
      'qr',
      'qt',
      'wb',
      'wm',
      'wr'
    ].concat(
      ...ROADS.map(a => [
        'g' + a,
        's' + a,
        'b' + a,
        'n' + a,
        'c' + a,
        'h' + a,
        'v' + a,
        'y' + a,
        'm' + a,
        'ug' + a,
        'us' + a,
        'up' + a,
        'uq' + a
      ])
    );
  const QKEYS = [
    'k',
    'edge0',
    'eCollapse',
    'offMain',
    'offK',
    'offEnd',
    'railRate',
    'railBeyond',
    'betaF',
    'collV'
  ];

  const NETK = ['need', 'lim', 'red', 'cut'],
    NW = 34,
    POOLK = ['lift', 'used', 'order', 'fleet'];

  function compact(run) {
    const ms = run.res.months,
      s = {};
    for (const k of KEYS.concat(FRONT)) s[k] = new Array(ms.length);
    ms.forEach((m, t) => {
      for (const k of KEYS) s[k][t] = m[k];
      s.Sf[t] = m.am ? m.am.StF : m.St;
      s.Af[t] = m.am ? m.am.SaF : m.Sa;
      s.S[t] = m.S + (m.SK || 0);
      {
        const gm = m.G + 0.6 * m.A;
        s.ratio[t] =
          (((m.edge / (m.winterX || 1)) *
            Math.max(0.02 * gm, gm - (m.garrison || 0) + (m.al ? m.al.free : 0))) /
            (s.S[t] * m.supply)) *
          (m.al ? m.al.fx : 1);
      }
    });
    const q = {};
    for (const k of QKEYS) q[k] = run.q[k];
    const b = run.base,
      es = {};
    for (const k in EARLY) es[k] = b.months.map(m => m[EARLY[k]]);
    const b1 = b.first,
      open = {
        Gt: b1.Gt,
        Ga: b1.Ga,
        Sf: run.res.fr41 ? run.res.fr41.o[0] : b1.St,
        Af: run.res.fr41 ? run.res.fr41.o[1] : b1.Sa
      };
    const f41 = run.res.fr41;
    es.Sf = f41 ? f41.t : es.St;
    es.Af = f41 ? f41.a : es.Sa;
    if (f41) es.Sa = f41.w;
    es.sCas = b.months.map(m => (m.sKw || 0) + (m.pris || 0));
    es.pris = b.months.map(m => m.pris || 0);
    es.gCas = b.months.map(m => m.gCas || 0);
    const yr = y => ({ sCas: y.sCas, pris: y.pris, gCas: y.gCas });
    const ev = {};
    for (const k in b.events) if (/^\d{4}-/.test(b.events[k])) ev[k] = b.events[k];
    const f = { N: [], C: [], S: [], A: [], K: [], Z: [], T: [] };
    for (const m of b.months) {
      f.N.push(m.depth.N);
      f.C.push(m.depth.C);
      f.S.push(Math.min(m.depth.S, 1500));
      f.A.push(Math.max(0, m.depth.S - 1500));
      f.K.push(m.cauc);
      f.Z.push(-1000);
      f.T.push(-1000);
    }
    let A = f.A[f.A.length - 1];
    const T0 = b.months.length,
      rd = run.res.events['Axes re-based (1945)'],
      rebT = rd ? monthOf(rd) - T0 : Infinity;
    const bk = b.events.Baku && /^\d{4}-/.test(b.events.Baku) ? b.events.Baku : run.res.events.Baku,
      bk0 = bk ? dayOf(bk) : null,
      rem = run.res.events['Transcaucasia: remnant under 30,000'],
      bk1 = bk ? Math.max(bk0 + 60, rem ? dayOf(rem) : bk0 + TC.days) : null;
    const past = i =>
      bk0 == null
        ? 1010
        : TC.baku + (TC.batum - TC.baku) * Math.max(0.012, Math.min(1, (START[i + 1] - bk0) / (bk1 - bk0)));
    ms.forEach((m, t) => {
      if (m.over) {
        for (const k in f) f[k].push(GONE);
        return;
      }
      const d = m.depth,
        r = t >= rebT;
      if (b.events.Astrakhan || d.S >= 250 || d.K >= 800 || r) A = 250;
      f.N.push(d.N);
      f.C.push(r ? 3800 : Math.min(d.C, 3820));
      f.S.push(r || d.C <= 3820 ? 1500 + d.S : Math.max(1500 + d.S, 4070 + d.C - 3820));
      f.A.push(A);
      f.K.push(r || d.K >= TC.baku ? past(T0 + t) : d.K);
      f.Z.push(r ? d.C : -1000);
      f.T.push(r ? d.K : -1000);
    });
    const fr = m => (ms[0].winterX != null && m.FRfair != null ? m.FRfair : m.FR),
      j0 = ms[0],
      jg = j0.m0.G + 0.6 * j0.A,
      jan =
        ((j0.edge / (j0.winterX || 1)) * Math.max(0.02 * jg, jg - (j0.garrison || 0))) /
        ((j0.m0.S + (j0.SK || 0)) * j0.supply);
    const l0 = b.months[T0 - 1],
      k42 = jan / ((fr(l0) * l0.FRe) / l0.FR),
      bal = b.months.map(m => fr(m) * k42).concat(jan, s.ratio),
      men = { G: [b1.G].concat(es.G, s.G), S: [b1.S].concat(es.S, s.S) };
    const fell = {},
      date = e => ev[e] || run.res.events[e];
    for (const e of DATED) {
      const x = date(e);
      if (x) fell[e] = dayOf(x);
    }
    for (const [e, r, km] of PASSED.concat(LATER))
      if (fell[e] == null) {
        const a = f[r],
          i = a.findIndex(v => v >= km);
        if (i >= 0) fell[e] = dayIn(i, i ? a[i - 1] : 0, a[i], km);
      }
    const overT = ms.findIndex(m => m.over),
      overI = overT < 0 ? Infinity : T0 + overT,
      back = {};
    const last =
      overT < 0
        ? null
        : {
            N: ms[overT].depth.N,
            C: ms[overT].depth.C,
            S: 1500 + ms[overT].depth.S,
            K: ms[overT].depth.K,
            day: dayOf(run.res.events.Berlin)
          };
    for (const [e, r, km0, lose, evt] of BACK) {
      const a = f[r],
        km = e === 'Moscow' && b.L && b.L.moscowKm ? b.L.moscowKm : km0,
        lim = lose == null ? km : lose,
        from = !evt ? 0 : date(evt) ? monthOf(date(evt)) : Infinity,
        list = [];
      let held = km === null;
      for (let i = 0; i < a.length; i++) {
        if (held && a[i] < lim) {
          held = false;
          list.push([
            i,
            i !== overI
              ? dayIn(i, a[i - 1], a[i], lim)
              : last[r] < lim
                ? Math.min(last.day, dayIn(i, a[i - 1], last[r], lim))
                : last.day
          ]);
        } else if (!held && km !== null && i >= from && a[i] >= km) {
          held = true;
          if (list.length) list.push([i, null]);
        }
      }
      if (list.length) back[e] = list;
    }
    const ec = {};
    for (const k of ECON) ec[k] = [];
    const gec = run.res.gec || [],
      gAt = i => gec[Math.min(i, gec.length - 1)] || {},
      num = x => (typeof x === 'number' && isFinite(x) ? x : null);
    const e41 = run.res.e41 || {},
      at41 = (key, t) => (e41[key] ? e41[key][t] : null);
    b.months.forEach((m, t) => {
      const k = m.mk || {},
        g = gAt(t);
      const v = {
        gA: 100 * g.A,
        gTp: g.tp,
        gAp: g.ap,
        gR: k.gr,
        sT: k.st,
        sA: k.sa,
        sM: k.sm,
        gFu: at41('gFu', t),
        gOil: at41('gOil', t),
        sPop: at41('sPop', t),
        sOil: at41('sOil', t),
        sFu: at41('sFu', t),
        sFd: at41('sFd', t),
        sHf: m.ec && m.ec.hm && m.ec.hm.m,
        sR: at41('sR', t)
      };
      for (const key of ECON) ec[key].push(num(v[key]));
    });
    ms.forEach((m, t) => {
      const g = gAt(T0 + t),
        lab = (m.cq && m.cq.lab) || 1;
      const v = {
        gA: 100 * g.A * lab,
        gTp: g.tp * lab,
        gAp: g.ap * lab,
        gR: m.replG,
        gFu: m.gf && m.gf.phi,
        gWk: m.cq && m.cq.workers,
        gOil: m.cq && m.cq.cauc,
        sPop: (m.pe ? m.pe.pop : m.popIdx * 122) + ((m.wn && m.wn.wp) || 0),
        sT: m.prodT,
        sA: m.prodA,
        sM: m.reinfS,
        sOil: m.oilAvail,
        sFu: m.fuelEff,
        sFd: m.foodIdx,
        sHf: m.hm && m.hm.m,
        sR: m.mp && m.mp.R
      };
      for (const key of ECON) ec[key].push(m.over ? null : num(v[key]));
    });
    const wk = {};
    for (const k of WORK) wk[k] = [];
    b.months.forEach((m, t) => {
      const s0 = m.sMen0 || m.sMen,
        sc = (m.sKw || 0) + (m.pris || 0),
        v = {
          sr: sc / s0,
          gr: m.gCas / m.gMen,
          ex: m.gCas > 1 ? sc / m.gCas : null,
          pr: m.pris,
          rt: es.St[t] - es.Sf[t],
          ra: es.Sa[t] - es.Af[t]
        };
      for (const a of ['N', 'C', 'S', 'K']) v['m' + a] = t ? f[a][t] - f[a][t - 1] : f[a][t];
      if (run.res.lines41) [v.lSn, v.lSs] = run.res.lines41[t];
      const h = m.ec && m.ec.hm;
      if (h && h.m != null) {
        v.xm = h.m;
        v.xf = h.f;
        v.xe = h.e;
        v.ux = +(h.e < 0.95);
        v.xb = h.b;
      }
      for (const k of WORK) wk[k].push(num(v[k]));
    });
    ms.forEach((m, t) => {
      const x = m.winterX || 1,
        tr = m.tr || { g: {}, s: {}, ea: {} },
        dg = m.diag || {},
        m0 = m.m0,
        gm = m.G + 0.6 * m.A,
        am = m.am || {},
        at = m.am != null;
      const v = {
        ed: m.edge / x,
        e0: run.q.edge0,
        eq: m.eq,
        ql: m.qEdge,
        ar: m.gf && m.gf.arms,
        gf:
          Math.max(0.02 * gm, gm - (m.garrison || 0) + (m.al ? m.al.free : 0)) -
          (m.al && m.al.tied > 0 ? 0.6 * m.al.F : 0),
        gn: m.garrison,
        sv: m.supply,
        ex: m.gCas > 1 ? m.sCas / m.gCas : null,
        sr: m.sCas / m0.S,
        gr: m.gCas / m0.G,
        pr: m.pris,
        st: at ? am.lT / am.F0 : m.lost && m.lost.St / m0.St,
        sa: at ? am.lA / am.A0 : m.lost && m.lost.Sa / m0.Sa,
        gt: m.lost && m.lost.Gt / m0.Gt,
        ga: m.lost && m.lost.Ga / m0.Ga,
        qG: m.qG,
        qS: m.qS,
        pt: m.cq && m.cq.P,
        ti: m.cq && m.cq.tie,
        gp: m.gPris,
        ft: m.Gt,
        fs: at ? am.StF : m.St,
        fa: m.Ga,
        fb: at ? am.SaF : m.Sa,
        rt: at ? m.St - am.StF : null,
        ra: at ? m.Sa - am.SaF : null,
        kG: am.hG,
        kS: am.hS,
        fG: am.fG,
        fS: am.fS,
        mA: am.mA,
        mT: am.mT,
        mH: am.mH,
        fl: am.fly,
        tG: am.trG,
        tS: am.trS,
        rv: m.ev && m.ev.left,
        rs: m.ev && m.ev.sent,
        wy: m.st && m.st.w ? m.st.w.metals : null
      };
      if (m.hm) {
        v.xm = m.hm.m;
        v.xf = m.hm.f;
        v.xb = m.hm.b;
        v.xe = m.hm.e;
        v.ux = +(m.hm.e < 0.95);
        v.xl = m.hm.lk;
        v.xc = m.hm.cf;
        v.xF = m.cq && m.cq.fStock;
        v.xH = m.hm.H;
      }
      if (m.mn) {
        v.jk = m.mn.k;
        v.jG = m.mn.G;
        v.jS = m.mn.S;
        v.jt = m.mn.taken;
        v.jl = m.pe && m.pe.lab;
      }
      if (m.aw) {
        v.ob = m.aw.s;
        v.oh = m.aw.h;
      }
      if (m.al) {
        v.qf = m.al.F;
        v.qo = m.al.S;
        v.qr = m.al.rear;
        v.qt = m.al.tied;
      }
      if (m.wt) {
        v.wb = m.wt.s;
        v.wm = m.wt.m;
        v.wr = m.wt.S;
      }
      if (m.cp) {
        const on = t >= rebT ? ['C', 'S', 'K'] : ['N', 'C', 'S'],
          cnt = x => on.filter(a => m.cp.on[a] === x).length;
        v.ung = cnt('g');
        v.uns = cnt('s');
        v.zG = m.cp.ready.g;
        v.zS = m.cp.ready.s;
        for (const a of ['N', 'C', 'S'])
          if (t < rebT || a === 'S') {
            v['ug' + a] = +(m.cp.on[a] === 'g');
            v['us' + a] = +(m.cp.on[a] === 's');
            if (m.cp.put) {
              v['up' + a] = m.cp.put.g[a] || 0;
              v['uq' + a] = m.cp.put.s[a] || 0;
            }
          }
        if (m.cp.side && t < rebT) {
          [v.lGn, v.lGs] = m.cp.side.g;
          [v.lSn, v.lSs] = m.cp.side.s;
        }
      }
      for (const a of ROADS) {
        if ((t >= rebT && (a === 'C' || a === 'K')) || (a === 'K' && m.depth.K >= TC.baku)) continue;
        const d = dg[a] || {};
        v['g' + a] = tr.g[a];
        v['s' + a] = tr.s[a];
        v['b' + a] = tr.ea[a] / x;
        v['n' + a] = m.sig && m.sig[a];
        v['c' + a] = d.cap;
        v['h' + a] = d.gap;
        v['v' + a] = d.netS;
        v['y' + a] = d.netS > 0 ? d.haulS + 40 : null;
        v['m' + a] = f[a][T0 + t] - f[a][T0 + t - 1];
      }
      for (const k of WORK) wk[k].push(m.over ? null : num(v[k]));
    });
    let nt = null;
    if (run.res.net) {
      nt = { reb: rebT, v: new Float32Array(run.res.net.length * NW).fill(NaN) };
      run.res.net.forEach((m, i) => {
        NETK.forEach((k, a) =>
          ROADS.forEach((r, b) => {
            if (m[k] && m[k][r] != null) nt.v[NW * i + 4 * a + b] = m[k][r];
          })
        );
        for (const x of [0, 1]) nt.v[NW * i + 16 + x] = m.far[x];
        if (m.fleet)
          ['g', 's'].forEach((x, k) => {
            [m.lift[x], m.used[x], m.fleet[x][1] / m.fleet[x][0], m.fleet[x][0]].forEach((y, z) => {
              nt.v[NW * i + 18 + 4 * k + z] = y;
            });
            ROADS.forEach((r, b) => {
              const f = m['f' + x][r];
              if (f != null) nt.v[NW * i + 26 + 4 * k + b] = f;
            });
          });
      });
    }
    return {
      ec,
      wk,
      nt,
      front: f,
      bal,
      men,
      open,
      start: b.L.start,
      fell,
      back,
      overI,
      events: run.res.events,
      s,
      q,
      early: {
        events: ev,
        s: es,
        years: [yr(b.y41), yr(b.y42)],
        uranus: b.uranus.breakthrough,
        kharkov: b.kharkov42.wins
      }
    };
  }

  const sortNum = a => a.slice().sort((x, y) => x - y);
  const pcNum = (a, p) => {
    const s = sortNum(a);
    return s[Math.min(s.length - 1, Math.floor(s.length * p))];
  };
  const sig = (x, n = 4) => (x === 0 || !isFinite(x) ? x : Number(x.toPrecision(n)));

  function summarize(runs, meta) {
    const n = runs.length,
      T = runs[0].s.S.length,
      T0 = runs[0].early.s.S.length;
    const out = { n, months: T, meta: meta || {} };
    const bands = (get, len, wide) => {
      const p10 = [],
        p50 = [],
        p90 = [],
        p5 = [],
        p95 = [],
        p25 = [],
        p75 = [];
      for (let t = 0; t < len; t++) {
        const s = sortNum(runs.map(r => get(r)[t]));
        p10.push(sig(s[Math.floor(n * 0.1)]));
        p50.push(sig(s[Math.floor(n / 2)]));
        p90.push(sig(s[Math.min(n - 1, Math.floor(n * 0.9))]));
        if (wide) {
          p5.push(sig(s[Math.floor(n * 0.05)]));
          p95.push(sig(s[Math.min(n - 1, Math.floor(n * 0.95))]));
          p25.push(sig(s[Math.floor(n * 0.25)]));
          p75.push(sig(s[Math.min(n - 1, Math.floor(n * 0.75))]));
        }
      }
      return wide ? { p5, p10, p25, p50, p75, p90, p95 } : { p10, p50, p90 };
    };
    const sums = get => {
      const a = runs.map(get);
      return { p10: sig(pcNum(a, 0.1)), p50: sig(pcNum(a, 0.5)), p90: sig(pcNum(a, 0.9)) };
    };

    out.series = {};
    for (const k of [
      'S',
      'G',
      'St',
      'Sa',
      'Sf',
      'Af',
      'Gt',
      'Ga',
      'tS',
      'aS',
      'fuelIdx',
      'fuelEff',
      'foodIdx',
      'popIdx',
      'ratio'
    ])
      out.series[k] = bands(r => r.s[k], T);
    out.years = [];
    for (let y = 0; y * 12 < T; y++) {
      const o = { year: 1943 + y };
      for (const k of ['sCas', 'pris', 'gCas', 'gPris'])
        o[k] = sums(r => {
          let x = 0;
          for (let t = y * 12; t < y * 12 + 12; t++) x += r.s[k][t];
          return x;
        });
      out.years.push(o);
    }
    out.early = { months: T0, series: {}, years: [] };
    for (const k of Object.keys(EARLY).concat(FRONT)) out.early.series[k] = bands(r => r.early.s[k], T0);
    [1941, 1942].forEach((year, y) => {
      const o = { year };
      for (const k of ['sCas', 'pris', 'gCas']) o[k] = sums(r => r.early.years[y][k]);
      out.early.years.push(o);
    });

    const exact = (get, len) => {
      const o = { p5: [], p10: [], p25: [], p50: [], p75: [], p90: [], p95: [] };
      for (let t = 0; t < len; t++) {
        const s = sortNum(runs.map(r => get(r)[t])),
          f = i => Math.round(s[i] * 10) / 10;
        o.p5.push(f(Math.floor(n * 0.05)));
        o.p10.push(f(Math.floor(n * 0.1)));
        o.p50.push(f(Math.floor(n / 2)));
        o.p90.push(f(Math.min(n - 1, Math.floor(n * 0.9))));
        o.p95.push(f(Math.min(n - 1, Math.floor(n * 0.95))));
        o.p25.push(f(Math.floor(n * 0.25)));
        o.p75.push(f(Math.min(n - 1, Math.floor(n * 0.75))));
      }
      return o;
    };
    out.front = {};
    for (const k of ['N', 'C', 'S', 'A', 'K', 'Z', 'T']) out.front[k] = exact(r => r.front[k], T0 + T);
    out.total = T0 + T;
    out.start = runs[0].start;
    out.balance = bands(r => r.bal, T0 + T + 1, true);
    out.men = { G: bands(r => r.men.G, T0 + T + 1, true), S: bands(r => r.men.S, T0 + T + 1, true) };
    out.open = {};
    for (const k of ['Gt', 'Ga', 'Sf', 'Af']) out.open[k] = sums(r => r.open[k]).p50;
    const total = (early, late) => {
      const cum = runs.map(r => {
        const a = [];
        let x = 0;
        for (let t = 0; t < T0; t++) a.push((x += early ? r.early.s[early][t] : 0));
        for (let t = 0; t < T; t++) a.push((x += r.s[late][t]));
        return a;
      });
      return Array.from({ length: T0 + T }, (_, t) => sig(sortNum(cum.map(a => a[t]))[Math.floor(n / 2)]));
    };
    out.cas = {
      S: total('sCas', 'sCas'),
      Sp: total('pris', 'pris'),
      G: total('gCas', 'gCas'),
      Gp: total(null, 'gPris')
    };
    out.works = {};
    for (const k of WORK)
      out.works[k] = Array.from({ length: T0 + T }, (_, t) => {
        const a = [];
        for (const r of runs) {
          const x = r.wk[k][t];
          if (x != null) a.push(x);
        }
        return a.length * 2 < n
          ? null
          : k[0] === 'u'
            ? sig(a.reduce((p, v) => p + v, 0) / a.length, 3)
            : sig(sortNum(a)[Math.floor(a.length / 2)], 3);
      });
    out.econ = {};
    for (const k of ECON)
      out.econ[k] = Array.from({ length: T0 + T }, (_, t) => {
        const a = [];
        for (const r of runs) {
          const x = r.ec[k][t];
          if (x != null) a.push(x);
        }
        return a.length * 2 < n ? null : sig(sortNum(a)[Math.floor(a.length / 2)], 3);
      });
    if (runs.every(r => r.nt)) {
      const N = T0 + T,
        reb = i => runs.filter(r => i - T0 >= r.nt.reb).length * 2 > n,
        half = Array.from({ length: N }, (_, i) => reb(i)),
        at = i =>
          runs
            .filter(r => i - T0 >= r.nt.reb === half[i] && i < r.overI && r.nt.v.length > NW * i)
            .map(r => r.nt.v.subarray(NW * i, NW * i + NW));
      const mid = l => (l.length ? Math.round(100 * sortNum(l)[Math.floor(l.length / 2)]) / 100 : null),
        o = { reb: half.indexOf(true), far: [[], []] },
        months = Array.from({ length: N }, (_, i) => at(i));
      for (const [a, k] of NETK.entries()) {
        o[k] = {};
        for (const [b, r] of ROADS.entries())
          o[k][r] = months.map(l => {
            const v = l.map(m => m[4 * a + b]).filter(x => !isNaN(x));
            return v.length * 2 < l.length ? null : mid(v);
          });
      }
      for (const x of [0, 1]) o.far[x] = months.map(l => mid(l.map(m => m[16 + x])));
      const most = (l, f) => {
        const v = l.map(f).filter(x => !isNaN(x));
        return v.length * 2 < l.length || !v.length ? null : mid(v);
      };
      if (runs[0].nt.v.length > NW * T0 && !isNaN(runs[0].nt.v[NW * T0 + 18])) {
        o.pool = {};
        o.fwd = {};
        ['g', 's'].forEach((x, k) => {
          o.pool[x] = {};
          POOLK.forEach((q, z) => {
            o.pool[x][q] = months.map(l => most(l, m => m[18 + 4 * k + z]));
          });
          o.fwd[x] = {};
          ROADS.forEach((r, b) => {
            o.fwd[x][r] = months.map(l => most(l, m => m[26 + 4 * k + b]));
          });
        });
      }
      out.net = o;
    }
    const at = (a, p) => {
      const x = a[Math.min(n - 1, Math.floor(n * p))];
      return x === '9999' ? null : x;
    };
    out.panels = PANELS.filter(P => T >= P.minMonths).map(P => ({
      id: P.id,
      from: P.from,
      to: P.to,
      by: P.by,
      places: P.places.map(e => {
        const a = runs
          .map(r => (P.early ? r.early.events[e] || r.events[e] : r.events[e] || r.early.events[e]) || '9999')
          .sort();
        return {
          name: e,
          by: Math.round((1000 * a.filter(x => x <= P.by).length) / n) / 10,
          ever: Math.round((1000 * a.filter(x => x !== '9999').length) / n) / 10,
          p10: at(a, 0.1),
          p25: at(a, 0.25),
          p50: (x => (x === '9999' ? null : x))(a[Math.ceil(n / 2) - 1]),
          p75: at(a, 0.75),
          p90: at(a, 0.9)
        };
      })
    }));

    const share = f => Math.round((1000 * runs.filter(f).length) / n) / 10;
    const midDay = a => {
      const x = Float64Array.from(a).sort(),
        at = p => Math.round(10 * x[Math.max(0, Math.ceil(x.length * p) - 1)]) / 10;
      return [at(0.5), at(0.25), at(0.75)];
    };
    out.falls = DATED.concat(PASSED.map(x => x[0]))
      .map(name => {
        const by = {};
        for (const r of runs) {
          const d = r.fell[name];
          if (d == null) continue;
          (by[monthAt(d)] = by[monthAt(d)] || []).push(d);
        }
        const soFar = [];
        return {
          name,
          m: Object.keys(by)
            .map(Number)
            .sort((a, b) => a - b)
            .map(i => {
              for (const d of by[i]) soFar.push(d);
              return [i, by[i].length, ...midDay(soFar)];
            })
        };
      })
      .filter(x => x.m.length);
    out.back = BACK.map(([name]) => {
      const d = Array.from({ length: T0 + T }, () => []);
      for (const r of runs) {
        const l = r.back[name] || [];
        for (let k = 0; k < l.length; k++)
          if (l[k][1] != null)
            for (let i = l[k][0], e = k + 1 < l.length ? l[k + 1][0] : T0 + T; i < e; i++) d[i].push(l[k][1]);
      }
      const c = d.map(x => x.length),
        i0 = c.findIndex(x => x > 0),
        m = d.map(x => (x.length ? midDay(x).map(Math.round) : [0, 0, 0])).slice(Math.max(0, i0));
      return i0 < 0
        ? null
        : { name, from: i0, c: c.slice(i0), d: m.map(x => x[0]), a: m.map(x => x[1]), b: m.map(x => x[2]) };
    }).filter(Boolean);
    out.over = runs.some(r => r.overI < Infinity)
      ? Array.from({ length: T0 + T }, (_, i) => share(r => r.overI <= i))
      : null;
    out.heads = {
      moscow42: share(r => r.early.events.Moscow),
      uranus: share(r => r.early.uranus),
      kharkovWon: share(r => r.early.kharkov),
      urals44:
        T >= 24
          ? share(
              r =>
                r.events.Sverdlovsk &&
                r.events.Sverdlovsk <= '1944-12-31' &&
                r.events.Chelyabinsk &&
                r.events.Chelyabinsk <= '1944-12-31'
            )
          : null,
      rebased45: T >= 36 ? share(r => r.events['Axes re-based (1945)']) : null,
      japan: T >= 36 ? share(r => r.events['Japan takes the Far East']) : null,
      nothingLeft: T >= 36 ? share(r => r.events['No territory left']) : null
    };

    const d = (r, e) => {
      const x = r.events[e];
      return x && x <= END43 ? x : null;
    };
    const pct = {};
    for (const e of EV43) pct[e] = runs.map(r => d(r, e) || '9999').sort();
    const rankOf = (e, x) => {
      const a = pct[e];
      let lo = 0,
        hi = n;
      while (lo < hi) {
        const m = (lo + hi) >> 1;
        if (a[m] < x) lo = m + 1;
        else hi = m;
      }
      let k = lo;
      while (k < n && a[k] === x) k++;
      return (lo + k) / 2 / n;
    };
    let best = null;
    runs.forEach((r, i) => {
      let s = 0;
      for (const e of EV43) s += (rankOf(e, d(r, e) || '9999') - 0.5) ** 2;
      if (!best || s < best.s) best = { s, i };
    });
    const r = runs[best.i],
      sum = k => {
        let x = 0;
        for (let t = 0; t < 12; t++) x += r.s[k][t];
        return sig(x);
      };
    out.typical = {
      index: best.i,
      q: Object.fromEntries(QKEYS.map(k => [k, sig(r.q[k])])),
      events: r.events,
      early: r.early.events,
      dec43: Object.fromEntries(
        ['S', 'G', 'tS', 'aS', 'fuelIdx', 'fuelEff', 'foodIdx', 'popIdx', 'ratio'].map(k => [
          k,
          sig(r.s[k][11])
        ])
      ),
      y43: { sCas: sum('sCas'), pris: sum('pris'), gCas: sum('gCas') }
    };
    return out;
  }

  const api = { compact, summarize, PANELS, EV43, GONE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EFSummary = api;
})(typeof self !== 'undefined' ? self : globalThis);
