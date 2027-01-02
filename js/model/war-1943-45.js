defineModule('war-1943-45.js', function (module, exports, require) {
  'use strict';
  const M = require('./war-1941-42.js');
  const E = require('./soviet-regions.js');
  const GM = require('./german-economy.js');
  const NL = require('./railways.js');

  const MONTHS43 = [
    '1943-01',
    '1943-02',
    '1943-03',
    '1943-04',
    '1943-05',
    '1943-06',
    '1943-07',
    '1943-08',
    '1943-09',
    '1943-10',
    '1943-11',
    '1943-12'
  ];
  const MONTHS = [1943, 1944, 1945, 1946].flatMap(y => MONTHS43.map(m => y + m.slice(4)));
  const MUD = Object.fromEntries(
    [1943, 1944, 1945, 1946].flatMap(y => ['03', '04', '10', '11'].map(mm => [`${y}-${mm}`, 1]))
  );
  const GROUND = {
    reality: {
      N: [
        [600, 950, 0.5, 1.25],
        [300, 600, 0.7, 1.15],
        [-1e9, 300, 0.8, 1.1]
      ],
      C: [
        [640, 1080, 0.8, 1.1],
        [330, 640, 0.75, 1.15],
        [-1e9, 330, 0.8, 1.1]
      ],
      S: [
        [1050, 1150, 0.85, 1.1],
        [780, 830, 0.85, 1.1],
        [430, 480, 0.6, 1.25],
        [-1e9, 100, 0.7, 1.2]
      ]
    },
    scenario: {
      N: [
        [-1e9, 300, 0.8, 1.1],
        [300, 600, 0.7, 1.15],
        [600, 950, 0.5, 1.25],
        [950, 1400, 0.55, 1.2],
        [1400, 2000, 0.6, 1.2],
        [2000, 3300, 0.4, 1.25]
      ],
      C: [
        [-1e9, 330, 0.8, 1.1],
        [330, 640, 0.75, 1.15],
        [640, 1520, 0.8, 1.1],
        [1520, 1930, 0.85, 1.05],
        [1930, 2480, 0.6, 1.15],
        [2480, 2860, 0.6, 1.2],
        [2860, 1e9, 0.85, 1]
      ],
      S: [
        [-1070, -1020, 0.6, 1.25],
        [-720, -670, 0.85, 1.1],
        [-450, -350, 0.85, 1.1],
        [1280, 1760, 0.7, 1.15],
        [1760, 1e9, 0.85, 1]
      ],
      K: [[540, 1000, 0.6, 1.25]]
    },
    after45: {
      N: [[2000, 3300, 0.4, 1.25]],
      S: [
        [2570, 3200, 0.85, 1],
        [3200, 3960, 0.7, 1.15],
        [3960, 1e9, 0.5, 1.2]
      ],
      C: [[0, 1e9, 0.7, 1]],
      K: [[0, 1e9, 0.7, 1.15]]
    }
  };
  const MUDR = {
    N: { '04': 1, '05': 0.5, 10: 1, 11: 0.5 },
    C: { '03': 0.5, '04': 1, 10: 1, 11: 0.5 },
    S: { '03': 1, '04': 0.5, 10: 0.5, 11: 1 },
    K: { '03': 0.5, 11: 0.5 }
  };
  const MUDR45 = {
    N: { '05': 1, '06': 0.5, 10: 1 },
    S: { '04': 1, '05': 0.5, 10: 1 },
    C: { '04': 1, 10: 0.5 },
    K: { '03': 0.5 }
  };
  const SEASON = { N: [14, 0], C: [0, 0], S: [-7, 0], K: [0, 0], east: [10, -15] };
  const WEST = {
    N: [
      [800, 2],
      [630, 0.7],
      [300, 1.2],
      [-100, 1.5]
    ],
    C: [
      [640, 1],
      [480, 1.5],
      [165, 1],
      [-150, 2.5]
    ],
    S: [
      [980, 3],
      [750, 1.5],
      [550, 3],
      [450, 2],
      [330, 2],
      [100, 1],
      [-150, 2]
    ]
  };
  const PART_AT = {
    leningrad: ['N', 950],
    centre: ['C', 1080],
    blackEarth: ['C', 1100],
    stalingrad: ['S', 0],
    astrakhan: ['S', 100],
    northCaucasus: ['K', 700]
  };
  const PRI_G = { arms: 1, oil: 1, grain: 0.5, people: 0.5, capital: 1 },
    PRI_S = { arms: 1, oil: 1, grain: 0.5, people: 0.5, capital: 1 };
  const MOVES = { lg: 1.0, ls: 1.0, mass: 2, answer: 0.5, shift: 0.3, first: 1, room: 200, safe: 0.7 };
  const WESTWARD = { worthX: 0.05, lo: 0.9, hi: 1.1, real: { N: 0.23, C: 0.34, S: 0.43, K: 0.0001 } };
  const MEND = { cauc: 1, relief: 1, southW: 1, reb: 1, end: 1, dates: 1, call: 1, sk: 1, west: 1, reach: 1 },
    BERLIN = -770,
    RELIEF_KM = 300;
  const SIXTH = { freed: 0.3, men: 200, allies: 150, lost: 150 };
  const FORTUNE = { s: 0.12, rare: 1 / 12, big: 3, common: 0.5, keep: 0.5 },
    SEASONS = 16;
  const FORTUNE_KX = [
    [0, 2.0],
    [0.09, 1.78],
    [0.135, 1.61],
    [0.18, 1.46]
  ];
  const WON = { margin: 30, warCrop: 0.55, full: false };
  const DRAWDOWN = { at: 10, months: 12, back: 0.5 };
  const RETREAT = { lo: 0, hi: 1 };
  const FLANK = { lead: [280, 360], leadS: [700, 900], most: 440 };
  const FLANK_KX = [
    [0, 2.0],
    [0.09, 1.78],
    [0.18, 1.35]
  ];
  const LONW = {
    N: [
      [-600, 13.4],
      [0, 22.5],
      [292, 26.5],
      [527, 28.3],
      [743, 30.1],
      [850, 31],
      [950, 33.5],
      [1400, 39.9],
      [2000, 46.6],
      [2560, 53.7],
      [2800, 57.2],
      [3190, 64],
      [3300, 65]
    ],
    C: [
      [-770, 13.4],
      [-205, 21],
      [0, 23.7],
      [328, 27.5],
      [529, 30.4],
      [640, 32],
      [800, 34.3],
      [1080, 37.6],
      [1520, 44],
      [1930, 49.1],
      [2480, 56.2],
      [2860, 60.6],
      [3190, 65.5],
      [4070, 73.4]
    ],
    S: [
      [-900, 13.4],
      [-330, 19.9],
      [-21, 24],
      [123, 25.6],
      [228, 27],
      [450, 30.5],
      [750, 36.3],
      [1000, 39.7],
      [1500, 44.5],
      [1890, 46],
      [2220, 48.5],
      [2360, 50.1],
      [2780, 55.1],
      [2840, 56],
      [3070, 58.5],
      [3260, 61.4],
      [3520, 65.3],
      [4070, 73.4]
    ]
  };
  const KMDEG = 63.8;
  const lonOf = (a, km) => {
    const p = LONW[a];
    let i = 1;
    while (i < p.length - 1 && km > p[i][0]) i++;
    const [k0, v0] = p[i - 1],
      [k1, v1] = p[i];
    return v0 + ((v1 - v0) * (km - k0)) / (k1 - k0);
  };
  const kmOf = (a, lon) => {
    const p = LONW[a];
    let i = 1;
    while (i < p.length - 1 && lon > p[i][1]) i++;
    const [k0, v0] = p[i - 1],
      [k1, v1] = p[i];
    return k0 + ((k1 - k0) * (lon - v0)) / (v1 - v0);
  };
  function flDraw(q, opt) {
    const c = Object.assign({}, FLANK, (opt && opt.fl) || {}),
      r = rngFrom(((q.gSeed | 0) ^ 0x19d3b2a7) >>> 0),
      lead = U(r, c.lead[0], c.lead[1]),
      leadS = U(r, c.leadS[0], c.leadS[1]);
    return Object.assign(c, { lead, leadS });
  }
  const SLINE = { lo: 0.45, hi: 0.65, monLo: 2, monHi: 3, moved: 30, full: 1, from: 0 };
  function slDraw(q, opt) {
    const c = Object.assign({}, SLINE, (opt && opt.sl) || {}),
      r = rngFrom(((q.gSeed | 0) ^ 0x6b42e91d) >>> 0);
    const share = U(r, c.lo, c.hi),
      months = U(r, c.monLo, c.monHi);
    return Object.assign(c, {
      share: c.share != null ? c.share : share,
      months: c.months != null ? c.months : months
    });
  }
  const RAILS = {
    gLo: 0.3,
    gHi: 1.0,
    aprS: 39,
    sepC: 30,
    newLo: 0.45,
    newHi: 0.65,
    monLo: 2,
    monHi: 3,
    moved: 30
  };
  function rlDraw(q, qG, opt) {
    const c = Object.assign({}, RAILS, (opt && opt.rl) || {}),
      r = rngFrom(((q.gSeed | 0) ^ 0x3a9f1c55) >>> 0);
    const share = c.share != null ? c.share : U(r, c.newLo, c.newHi),
      months = c.months != null ? c.months : U(r, c.monLo, c.monHi);
    const g = c.g != null ? c.g : c.gLo + ((qG.gamma - 0.3) / 0.5) * (c.gHi - c.gLo);
    return {
      g,
      share,
      months,
      moved: c.moved,
      K: { S: (c.aprS / (1 + ((qG.mat42 - 1) * 4) / 6)) * Math.pow(2, g), C: c.sepC * Math.pow(640 / 500, g) }
    };
  }
  const PURSUIT = { lo: 0.0006, hi: 0.0011, cap: 0.4 };
  function puDraw(q, opt) {
    const e = opt && opt.even ? Object.assign({}, EVEN, opt.even === true ? {} : opt.even) : null;
    const c = Object.assign(
      {},
      PURSUIT,
      e && (e.parts.pris == null ? EVEN.parts.pris : e.parts.pris) ? { lo: e.lo, hi: e.hi } : {},
      (opt && opt.pu) || {}
    );
    return {
      share: c.share != null ? c.share : U(rngFrom(((q.gSeed | 0) ^ 0x51ed270b) >>> 0), c.lo, c.hi),
      cap: c.cap
    };
  }
  function rtDraw(q, opt) {
    const c = Object.assign({}, RETREAT, (opt && opt.rt) || {});
    return { rho: c.rho != null ? c.rho : U(rngFrom(((q.gSeed | 0) ^ 0x2c1b3c6d) >>> 0), c.lo, c.hi) };
  }
  const WON_KX = [
    [0, 1.92],
    [0.09, 1.73],
    [0.135, 1.57],
    [0.18, 1.42]
  ];
  const WEST_LANDS = [
    ['N', 300, 0.1, 'Lithuania, Latvia and Estonia', 21, 5.0],
    ['N', 650, 0.02, 'Pskov, Novgorod and the country west of the Volkhov', 13, 1.9],
    ['C', 330, 0.08, 'Belorussia', 18, 8.7],
    ['C', 700, 0.08, 'Smolensk, Bryansk, Orel and western Kalinin', 8, 6.3],
    ['S', -1350, 0.15, 'Galicia, Volhynia, Podolia and Bessarabia', 18, 13.1],
    ['S', -1050, 0.28, 'The Ukraine west of the Dnieper, with Odessa and the Crimea', 14, 8.8],
    ['S', -800, 0.18, 'The Ukraine east of the Dnieper', 8, 7.0],
    ['S', -600, 0.08, 'The Donbas and the lower Dnieper', 8, 7.2],
    ['S', -300, 0.14, 'Kursk, Belgorod, Voronezh west of the Don, Rostov and the lower Don', 1, 6.4],
    ['K', 250, 0.14, 'The Kuban and Stavropol', 1, 4.3]
  ];
  function foDraw(q, opt) {
    const c = Object.assign({}, FORTUNE, (opt && opt.fo) || {}),
      r = rngFrom(((q.gSeed | 0) ^ 0x3c6ef372) >>> 0);
    const unit = 1 / Math.sqrt(1 - 2 * c.rare + 2 * c.rare * c.big * c.big);
    const one = () => {
      const u = r(),
        z = Math.sqrt(-2 * Math.log(Math.max(1e-12, r()))) * Math.cos(2 * Math.PI * r());
      return unit * (u < c.rare ? c.big : u < 2 * c.rare ? -c.big : z);
    };
    const wT = Math.sqrt(c.common),
      wF = Math.sqrt(1 - c.common),
      z = [];
    for (let k = 0; k < SEASONS; k++) {
      const h = {};
      for (const side of ['G', 'S']) {
        h[side] = { all: one() };
        for (const a of ['N', 'C', 'S', 'K']) h[side][a] = one();
      }
      z.push(
        Object.fromEntries(
          ['N', 'C', 'S', 'K'].map(a => [a, c.s * (wT * (h.G.all - h.S.all) + wF * (h.G[a] - h.S[a]))])
        )
      );
    }
    return { c, z, kx: interpA(FORTUNE_KX, c.s) };
  }
  function foNarrow(q, opt) {
    const keep = opt.fo && opt.fo.keep != null ? opt.fo.keep : FORTUNE.keep,
      oldR = opt.oldRanges || opt.v1 || opt.v1Rules;
    const R = {
      k: [180, 260],
      eCollapse: [1.8, 2.5],
      edge0: opt.quality ? [1.55, 1.8] : oldR ? [1.55, 2.3] : [1.7, 2.3]
    };
    for (const k in R) {
      const mid = (R[k][0] + R[k][1]) / 2;
      q[k] = mid + keep * (q[k] - mid);
    }
  }
  const QUAL = {
    densS: { 1943: 0.6, 1944: 0.65 },
    densG: { 1943: 0.7, 1944: 0.65 },
    exch0: 4.4,
    edgeE: 1,
    exchE: 1,
    casE: 1,
    casR: 0.45,
    casO: -0.25,
    casMax: 1,
    etaS: 0.05,
    etaKm: 30
  };
  const qOf = (x, p) => Math.pow(x.ld, p.xpLead) * (1 + p.xpSea * x.sea) * Math.pow(x.inst, p.xpInst);
  function xpNext(sd, x, men0, fight, pocket, inflow, men1, act, dens, eta2) {
    const c = M.K.xp[sd],
      X = M.K.xp;
    inflow = Math.max(0, inflow);
    men1 = Math.max(1, men1);
    fight = Math.max(0, fight);
    const ldN =
      x.ld * Math.max(0, men0 - c.kF * fight - X.kPocket * pocket) +
      dens * inflow +
      c.qP * c.promo * x.sea * men0 * Math.max(0, 1 - x.ld);
    const sw = x.sea / Math.max(1e-9, x.sea + X.green * (1 - x.sea));
    const seaN = Math.max(0, x.sea * men0 - sw * fight - x.sea * X.kPocket * pocket),
      grN = Math.max(0, men0 - fight - pocket - seaN);
    return {
      ld: Math.min(1.1, ldN / men1),
      sea: Math.min(0.95, (seaN + X.learn * act * grN + c.seaIn * inflow) / men1),
      inst: x.inst + (c.eta * (x.ld / c.ld0) * x.sea + (eta2 || 0)) * act * (c.Imax - x.inst)
    };
  }
  const ARMS = {
    parts: { front: true, mat: true, shells: true, cas: true, train: true },
    front0: [14200 / 22600, 9200 / 20000],
    airLossX: 1.107,
    behind: 0.4,
    issT: 0.66,
    issA: 0.62,
    drawT: 0.15,
    drawA: 0.3,
    normT: 1.3,
    normA: 2.2,
    capT: [2.0, 3.2],
    capA: [3.3, 5.0],
    rearLost: 0.5,
    llT: [250, 475],
    llA: [270, 200],
    gT43: 700,
    gR44: 55,
    lST: 0.4,
    lGT: 0.086,
    retT: 0.85,
    retKm: 40,
    pockT: 1.5,
    lSA: 0.18,
    lGA: 0.063,
    pockA: 0.5,
    mostT: 0.5,
    mostA: 0.4,
    idle: 0.034,
    al: [
      [0, 0.35],
      [12, 0.5],
      [24, 0.55]
    ],
    ex: [
      [0, 0.2],
      [12, 0.27],
      [24, 0.33]
    ],
    av: [
      [0, 0.25],
      [12, 0.35],
      [24, 0.4]
    ],
    uShare: [0.85, 1.15],
    gMet: [0.3, 0.7],
    gAv: [0.2, 0.6],
    gEx: [0, 0.4],
    uT: [0.03, 0.12],
    own: 0.25,
    foe: 0.4,
    eS: 1,
    eG: 0.5,
    cS: 1.3,
    quiet: 0.5,
    busy: 10,
    aS: 0.4,
    cG: 0.0365,
    aG: 1.0,
    bG: 0.4,
    most: 0.125,
    gpK: [
      [0, 0.0001],
      [11, 0.0001],
      [14, 0.00035],
      [18, 0.0007]
    ],
    gpMost: 0.3,
    pocket: 150,
    fire: [0.3, 0.5, 0.1, 0.1],
    phi: [0.15, 0.45],
    tau: [0.1, 0.3],
    trLo: 0.6,
    trHi: 1.15,
    lines: -205,
    kx: [
      [0, 1.65],
      [0.09, 1.6],
      [0.135, 1.51],
      [0.18, 1.4]
    ]
  };
  const AR = {
    G: 0,
    S: 1,
    Gt: 2,
    Ga: 3,
    St: 4,
    Sa: 5,
    StF: 6,
    SaF: 7,
    gT: 8,
    gA: 9,
    sT: 10,
    sA: 11,
    nS: 12,
    nG: 13
  };
  function amDraw(q, opt) {
    const c = Object.assign({}, ARMS, opt.arms === true ? {} : opt.arms),
      r = rngFrom(((q.gSeed | 0) ^ 0x7ed55d16) >>> 0);
    c.parts = Object.assign({}, ARMS.parts, c.parts);
    if (opt.even) {
      const e = opt.even === true ? {} : opt.even,
        a = opt.arms === true ? {} : opt.arms;
      if ((!e.parts || e.parts.cap !== false) && a.most == null) c.most = e.most != null ? e.most : EVEN.most;
      if (a.kx == null) c.kx = e.kx || EVEN.kx;
    }
    if (opt.strain && (opt.arms === true || opt.arms.kx == null)) c.kx = opt.strain.kx || STRAIN.kx;
    for (const k of ['capT', 'capA', 'phi', 'tau', 'uShare', 'gMet', 'gAv', 'gEx', 'uT']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  const issue = (left, rear, made, men, share, draw, norm, cap) =>
    Math.max(
      -left,
      Math.min(
        rear,
        Math.max(0, cap * men - left),
        share * made + draw * Math.max(0, 1 - left / Math.max(1, men) / norm) * rear
      ) - Math.max(0, left - cap * men)
    );
  function front41(bm, am) {
    let W = 22600,
      V0 = 20000,
      V = V0,
      F = W * am.front0[0],
      A = V * am.front0[1];
    const out = { t: [], a: [], w: [], o: [F, A] };
    for (const m of bm) {
      const lT = Math.max(0, W + m.mk.st - m.sTanks),
        lA = Math.max(0, V0 + m.mk.sa - m.sAir) * am.airLossX;
      F = Math.max(0, F - lT);
      A = Math.max(0, A - lA * (1 - am.behind) - (lA * am.behind * A) / Math.max(1, V));
      V0 = m.sAir;
      W = m.sTanks;
      V = Math.max(300, V + m.mk.sa - lA);
      F += issue(F, Math.max(0, W - F), m.mk.st, m.sMen, am.issT, am.drawT, am.normT, am.capT);
      A += issue(A, Math.max(0, V - A), m.mk.sa, m.sMen, am.issA, am.drawA, am.normA, am.capA);
      F = Math.min(F, W);
      A = Math.min(A, V);
      out.t.push(F);
      out.a.push(A);
      out.w.push(V);
    }
    return out;
  }
  function materials(am, t, x) {
    const sp = x.spirit == null ? 1 : x.spirit,
      need = Math.max(0.3, x.ref ? Math.min(1.2, x.SaF / x.ref[AR.SaF]) : 1);
    if (!am.parts.mat || (x.ll && !(x.way < 1))) {
      const a = am.uShare * interpA(am.av, t);
      return { mA: 1, mT: 1, mH: 1, fly: sp < 1 ? Math.min(1, (x.ll ? a + (1 - a) * sp : sp) / need) : 1 };
    }
    if (x.ll) {
      const n = materials(am, t, Object.assign({}, x, { ll: false, gold: false, way: 1 })),
        w = x.way;
      return {
        mA: w + (1 - w) * n.mA,
        mT: w + (1 - w) * n.mT,
        mH: w + (1 - w) * n.mH,
        fly:
          sp < 1
            ? w *
                Math.min(
                  1,
                  (am.uShare * interpA(am.av, t) + (1 - am.uShare * interpA(am.av, t)) * sp) / need
                ) +
              (1 - w) * n.fly
            : w + (1 - w) * n.fly
      };
    }
    const al = Math.min(0.7, am.uShare * interpA(am.al, t)),
      ex = am.uShare * interpA(am.ex, t),
      av = am.uShare * interpA(am.av, t),
      g = x.gold ? (x.way < 1 ? x.way : 1) : 0;
    return {
      mA: Math.pow(
        Math.min(1, ((1 - al) * (0.53 * x.alu + 0.47 * x.aS) + g * am.gMet * al) / Math.max(0.05, x.aS)),
        0.5
      ),
      mT: 1 - (1 - g * am.gMet) * am.uT,
      mH: Math.pow(Math.min(1, ((1 - ex) * x.hSr + g * am.gEx * ex) / Math.max(0.05, x.hSr)), 0.7),
      fly: Math.min(1, ((1 - av) * sp + g * am.gAv * av) / need)
    };
  }
  const ARMREF = {
    ge0: 3302,
    s0: 5741,
    q: [
      [1, 1],
      [0.9887, 0.9901],
      [0.9822, 0.9838],
      [0.9751, 0.9786],
      [0.9819, 0.9784],
      [0.9948, 0.9805],
      [1.003, 0.982],
      [1.003, 0.9759],
      [0.9941, 0.9568],
      [0.9895, 0.9448],
      [0.9877, 0.9366],
      [0.9914, 0.932],
      [0.9945, 0.9252],
      [1.002, 0.9263],
      [1.013, 0.9274],
      [1.021, 0.9317],
      [1.026, 0.9285],
      [1.025, 0.9215],
      [1.024, 0.9133],
      [1.027, 0.9049],
      [1.029, 0.8951],
      [1.032, 0.8883],
      [1.035, 0.8808],
      [1.036, 0.8727]
    ],
    rows: [
      [2762, 5741, 2298, 2349, 20460, 21450, 8752, 13690, 0.7383, 0.7548, 1.524, 2.339, 0.05694, 0.05631],
      [2654, 5740, 2316, 2300, 20870, 22440, 8543, 14000, 0.8033, 0.7922, 1.493, 2.439, 0.05558, 0.05196],
      [2565, 5738, 2325, 2242, 21310, 23430, 8428, 14260, 0.8507, 0.8137, 1.47, 2.481, 0.04925, 0.0193],
      [2565, 5780, 2384, 2182, 21710, 24370, 8344, 14460, 0.8746, 0.7941, 1.445, 2.498, 0.0497, 0.01949],
      [2578, 5902, 2543, 2130, 22130, 25310, 8287, 14700, 0.9117, 0.7773, 1.429, 2.499, 0.01617, 0.004438],
      [2615, 6086, 2998, 2159, 23710, 26440, 9211, 15160, 1.056, 0.763, 1.528, 2.487, 0.01649, 0.004702],
      [2641, 6247, 3487, 2186, 25260, 27540, 9986, 15570, 1.262, 0.5515, 1.589, 2.48, 0.04103, 0.01871],
      [2649, 6311, 3467, 2176, 24960, 28450, 9330, 15890, 1.264, 0.5513, 1.461, 2.506, 0.05649, 0.03135],
      [2619, 6318, 3052, 2107, 23610, 29160, 8051, 16000, 1.123, 0.5515, 1.271, 2.53, 0.05644, 0.02982],
      [2592, 6315, 2939, 2051, 23010, 29810, 7756, 16120, 1.09, 0.5499, 1.238, 2.552, 0.05642, 0.02648],
      [2569, 6320, 2829, 2022, 22720, 30540, 7623, 16270, 1.078, 0.5453, 1.211, 2.572, 0.05442, 0.02412],
      [2557, 6340, 2838, 1980, 22760, 31290, 7707, 16450, 1.089, 0.5411, 1.218, 2.59, 0.05627, 0.02732],
      [2539, 6359, 2732, 1951, 22670, 32020, 7677, 16630, 0.9913, 0.4964, 1.216, 2.609, 0.03809, 0.02409],
      [2532, 6465, 2909, 1981, 23700, 33000, 8600, 17040, 1.016, 0.4903, 1.342, 2.64, 0.03221, 0.02373],
      [2521, 6542, 3092, 2022, 24880, 34020, 9360, 17470, 1.083, 0.4944, 1.438, 2.668, 0.03196, 0.02375],
      [2525, 6610, 3386, 2053, 25930, 34940, 9801, 17850, 1.144, 0.4966, 1.48, 2.695, 0.03844, 0.02692],
      [2494, 6667, 3330, 2067, 26300, 35770, 9712, 18170, 1.167, 0.4993, 1.465, 2.714, 0.05099, 0.04133],
      [2442, 6654, 3321, 2045, 26350, 36470, 9338, 18340, 1.076, 0.4703, 1.418, 2.741, 0.05115, 0.05152],
      [2376, 6648, 3238, 2042, 26570, 37190, 9243, 18550, 1.096, 0.4871, 1.405, 2.775, 0.0513, 0.05769],
      [2273, 6654, 3180, 2038, 26880, 37870, 9229, 18760, 1.125, 0.5086, 1.392, 2.803, 0.05138, 0.06602],
      [2182, 6676, 3065, 2023, 27100, 38520, 9214, 18960, 1.164, 0.5341, 1.395, 2.824, 0.05084, 0.07168],
      [2058, 6674, 2861, 2012, 27200, 39150, 9226, 19110, 1.195, 0.5633, 1.394, 2.841, 0.05012, 0.06526],
      [1978, 6689, 2716, 1992, 27400, 39730, 9157, 19280, 1.202, 0.5853, 1.385, 2.86, 0.05275, 0.07939],
      [1863, 6688, 2585, 1962, 27600, 40250, 9129, 19430, 1.185, 0.6044, 1.382, 2.879, 0.05279, 0.1091]
    ]
  };
  const armRef = opt => opt.aref || ARMREF;
  const arefOf = runs => {
    const med = a => {
        const x = a.slice().sort((p, q) => p - q);
        return x[Math.floor(x.length / 2)];
      },
      r = v => +v.toPrecision(4),
      f = (t, g) => r(med(runs.map(x => g(x.res.months[Math.min(t, 23)]))));
    return {
      ge0: r(med(runs.map(x => x.res.months[0].ge0))),
      s0: r(med(runs.map(x => x.res.months[0].m0.S))),
      q: Array.from({ length: 24 }, (_, t) => [f(t, m => m.q0S), f(t, m => m.q0G)]),
      rows: Array.from({ length: 24 }, (_, t) =>
        [
          m => m.m0.G,
          m => m.m0.S,
          m => m.m0.Gt,
          m => m.m0.Ga,
          m => m.m0.St,
          m => m.m0.Sa,
          m => m.am.F0,
          m => m.am.A0,
          m => m.am.gT,
          m => m.am.gA,
          m => m.am.sT,
          m => m.am.sA,
          m => m.am.nS,
          m => m.am.nG
        ].map(g => f(t, g))
      )
    };
  };
  const EVEN = {
    parts: { pris: true, rear: true, cap: true, phase: true, y45: true, peace44: true },
    lo: 0.00025,
    hi: 0.0006,
    quiet: [400, 700],
    held: 260,
    districts: [900, 1500],
    rate: [120, 180],
    under: 5000,
    winter: 0.8,
    most: 0.115,
    months: 12,
    allies: [
      [0, 720],
      [1, 600],
      [2, 550],
      [11, 550],
      [13, 800],
      [16, 900]
    ],
    kx: [
      [0, 1.6],
      [0.09, 1.53],
      [0.135, 1.41],
      [0.18, 1.29]
    ],
    y45: 0.7
  };
  function evDraw(q, opt) {
    const o = opt.even === true ? {} : opt.even,
      c = Object.assign({}, EVEN, o),
      r = rngFrom(((q.gSeed | 0) ^ 0x0f1bbcdc) >>> 0);
    c.parts = Object.assign({}, EVEN.parts, o.parts);
    for (const k of ['quiet', 'districts', 'rate']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  const STRAIN = {
    parts: { tire: true, towns: true, ports: true },
    kx: [
      [0, 1.64],
      [0.09, 1.57],
      [0.135, 1.5],
      [0.18, 1.38]
    ],
    run: [550, 750],
    rest: 4,
    stand: [2, 4],
    least: 0.1,
    town: [0.5, 1.5],
    size: {
      C: [
        ['Moscow', 1080, 2],
        ['Gorky', 1520, 1.5],
        ['Kazan', 1930, 0.6],
        ['Perm', 2480, 0.6],
        ['Sverdlovsk', 2860, 0.5]
      ],
      S: [
        ['StalingradFalls', 5, 2],
        ['Saratov', 390, 1],
        ['Kuybyshev', 860, 0.6],
        ['Ufa', 1340, 0.4],
        ['Chelyabinsk', 1760, 0.5],
        ['Omsk', 2570, 0.5],
        ['Novosibirsk', 3200, 0.5]
      ],
      N: [
        ['Vologda', 1400, 0.2],
        ['Archangel and Kotlas', 2000, 0.3]
      ],
      K: [['Baku', 1000, 0.5]]
    },
    quick: 0.2,
    stands: ['Moscow', 'StalingradFalls'],
    ways: {
      tanks: [0, 0.5, 0.5],
      air: [0.45, 0.4, 0.15],
      fuel: [0.6, 0.25, 0.15],
      food: [0.6, 0.25, 0.15],
      metals: [0.5, 0.25, 0.25]
    },
    persia: { volga: 0.7, astrakhan: 0.45, baku: 0.3 },
    arctic: 0.5
  };
  function stDraw(q, opt) {
    const o = opt.strain === true ? {} : opt.strain,
      c = Object.assign({}, STRAIN, o),
      r = rngFrom(((q.gSeed | 0) ^ 0x2b7e1516) >>> 0);
    c.parts = Object.assign({}, STRAIN.parts, o.parts);
    for (const k of ['run', 'stand', 'town']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  const DEFEND = { d: 0.85, sd: 0.85 };
  const CAMP = {
    mob: [0.22, 0.32],
    most: 2.2,
    use: 0.2,
    help: 0.1,
    build: [2.5, 4],
    full: 0.7,
    spent: 0.15,
    go: 1.07,
    alone: 1.2,
    worth: 1,
    launch: 28,
    gain: 3,
    days: 45,
    line: 1.15,
    need: { s: 1, d: 0.6, q: 0.25, gd: 0.75 },
    dig: [0.34, 0.5],
    digM: 8,
    stand: 20,
    quiet: 0.13,
    airQuiet: 0.5,
    cS: 2.15,
    cG: 1.7,
    gear: { St: 2.21, Gt: 2.11, Sa: 1.41, Ga: 1.43 },
    kx: [
      [0, 2.73],
      [0.06, 2.54],
      [0.12, 2.49],
      [0.18, 2]
    ],
    start: { won: { s: 0.95, days: 37, g: 0.13 }, held: { s: 0.3, days: 15, g: 0.5 } },
    ordered: 0.8,
    favour: 2.5,
    deeper: 1.5,
    early: 0.5,
    from: 3,
    wait: 8,
    yield: { pace: 1.25, loss: 0.7, pris: 0.5 }
  };
  const hubsOf = opt => (opt.hb ? Object.assign({}, HUBS, opt.hb) : HUBS);
  const netStart = (q, rl) =>
    NL.start({
      g: {
        pace: q.railRate / 319.5,
        beyond: q.railBeyond,
        fresh: rl ? rl.share / 0.55 : 1,
        slow: rl ? rl.months / 2.5 : 1
      }
    });
  const netWork = (nl, bm, i) =>
    NL.work(nl, NL.prog({ N: bm.depth.N, C: bm.depth.C, S: bm.depth.S, K: bm.cauc }, true), i);
  function lines41(q, opt) {
    const nl = netStart(q, opt.rails ? rlDraw(q, { gamma: 0.5, mat42: 1 }, opt) : null),
      w = campDraw(q, opt).mob,
      men = M.getRef().sMen;
    let done = -1;
    const ln = {
      nl,
      got: { N: 1, C: 1, S: 1 },
      upTo: (ms, n) => {
        while (done < n) {
          done++;
          netWork(nl, ms[done], done);
        }
      },
      month: (t, ms, now) => {
        ln.upTo(ms, t - 1);
        const F = NL.sideways(nl, 's', ['N', 'C', 'S'], t, false),
          r = (f, f0) => Math.min(1, ((f / Math.max(1, f0)) * men[t]) / Math.max(1, now));
        (ln.F = ln.F || []).push(F);
        return (ln.got = {
          N: 1 - w * (1 - r(F[0], HUBS.real.NC[t])),
          C: 1,
          S: 1 - w * (1 - r(F[1], HUBS.real.CS[t]))
        });
      }
    };
    return ln;
  }
  function campDraw(q, opt) {
    const c = Object.assign(
        {},
        CAMP,
        opt.cp || {},
        opt.defend ? { need: Object.assign({}, CAMP.need, DEFEND) } : {}
      ),
      r = rngFrom(((q.gSeed | 0) ^ 0x51d7348b) >>> 0);
    for (const k of ['mob', 'dig', 'build']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    c.plan = opt.plan43 || {};
    return c;
  }
  function campRoad(cs, a, keep) {
    cs.on[a] = '';
    cs.still[a] = 1;
    cs.moved[a] = 0;
    cs.stock[a] = 30;
    cs.si[a] = 1;
    cs.gDays[a] = null;
    cs.gLine[a] = 1;
    cs.gQuiet[a] = 0.5;
    cs.age[a] = 2;
    cs.head[a] = null;
    cs.odds[a] = { g: 1, s: 1 };
    for (const x of ['g', 's'])
      if (cs.put[x][a]) {
        cs.att[x] = false;
        if (!keep) cs.put[x] = { S: 1 };
      }
  }
  function campStart(base, c) {
    const cs = {
      on: {},
      att: { g: false, s: false },
      led: { g: ['S'], s: ['S'] },
      put: { g: { S: 1 }, s: { S: 1 } },
      ready: {},
      still: {},
      moved: {},
      stock: {},
      si: {},
      gDays: {},
      gLine: {},
      gQuiet: {},
      age: {},
      head: {},
      odds: {},
      blow: 0
    };
    const ms = base.months,
      won = !!(base.uranus && base.uranus.breakthrough),
      st = won ? c.start.won : c.start.held;
    for (const a of ['N', 'C', 'S']) {
      campRoad(cs, a);
      let k = 0;
      for (let t = ms.length - 1; t > 0 && Math.abs(ms[t].depth[a] - ms[t - 1].depth[a]) < c.stand; t--) k++;
      cs.still[a] = Math.min(c.digM, k);
      cs.stock[a] = c.days;
      cs.age[a] = 9;
    }
    cs.ready.s = st.s;
    cs.ready.g = st.g;
    cs.stock.S = st.days;
    if (won) {
      cs.still.S = 0;
      cs.on.S = 's';
      cs.att.s = true;
      cs.age.S = 0;
    }
    return cs;
  }
  function campWays(roads, share) {
    const out = [];
    for (let k = 1; k < 1 << roads.length; k++) {
      const s = roads.filter((a, i) => (k >> i) & 1),
        w = s.reduce((x, a) => x + share[a], 0);
      out.push(Object.fromEntries(s.map(a => [a, share[a] / Math.max(1e-9, w)])));
    }
    return out;
  }
  const campLine = (c, sl, cs, a, fuel, mud) =>
    Math.min(
      c.line * (sl ? sl.share + (1 - sl.share) * Math.min(1, cs.age[a] / sl.months) : 1),
      cs.net && cs.net[a] != null ? cs.net[a] : 9
    ) *
    Math.min(1, fuel) *
    (1 - 0.2 * mud);
  const NET = {
    first: {
      1941: { g: { N: 0.2, C: 0.43, S: 0.37 }, s: { N: 0.2, C: 0.42, S: 0.38 } },
      1942: { g: { N: 0.18, C: 0.34, S: 0.48 }, s: { N: 0.24, C: 0.4, S: 0.36 } },
      cauc: 0.08
    }
  };
  const LORRIES = {
    start: { g: [1.07, 0.7], s: 0.7 },
    renew: 0.08,
    star: [
      [0, 1.6],
      [12, 1.4],
      [20, 1],
      [27, 0.5]
    ],
    give: 0.041,
    arms: 0.45,
    back: 0.02,
    s43: 5741,
    own: [
      [0, 4.5],
      [12, 5.5],
      [24, 5.8]
    ],
    ll: [
      [0, 6.4],
      [12, 9.2],
      [24, 8.5]
    ],
    lift: 667,
    load: [1.6, 2.5],
    works: { moscow: 0.42, gorky: 0.42, syzran: 0.12, chelyabinsk: 0.04 },
    way: [0.3, 0.5, 0.2],
    draw: { lift: [0.8, 1.2], wear: [0.75, 1.25] }
  };
  const HUBS = {
    part: 0.5,
    march: 0.08,
    trains: { g: 350, s: 300 },
    real: {
      NC: [120, 120, 96, 96, 96, 43, 43, 64, 70, 73, 83, 84, 85, 86, 86, 86, 86, 86, 78],
      CS: [240, 192, 216, 216, 240, 130, 130, 129, 130, 130, 144, 144, 144, 144, 120, 72, 84, 87, 80]
    }
  };
  function campPlan(c, cs, sl, X) {
    const R = X.roads,
      other = { g: 's', s: 'g' },
      y43 = X.t >= c.from && X.t < 12,
      gP = y43 ? c.plan.g : null,
      sP = y43 ? c.plan.s : null,
      order = gP === 'centre' ? 'C' : gP === 'south' ? 'S' : null,
      sh = { g: {}, s: {} },
      line = {};
    for (const x of ['g', 's']) {
      const w = R.reduce((p, a) => p + X.share[x][a], 0);
      for (const a of R) sh[x][a] = X.share[x][a] / w;
    }
    for (const a of R) if (cs.on[a] === undefined) campRoad(cs, a, !!X.side);
    for (const a of R) line[a] = campLine(c, sl, cs, a, X.fuel, X.mud(a));
    const can = (x, a) =>
        X.can(x, a) &&
        !(x === 'g' && gP === 'stand') &&
        !(x === 's' && sP === 'dig' && cs.blow < 2 && X.t < c.wait),
      deep = y => ((y === 'g' ? gP === 'stand' : sP === 'dig') ? c.deeper : 1);
    const want = (x, a) =>
        x === 'g' ? (a === order ? c.ordered : c.go) : sP === 'attack' ? c.ordered : c.go,
      full = x => (x === 's' && sP === 'attack' ? c.early : c.full);
    const att = (plan, a) => {
      const l = Object.keys(plan).filter(k => plan[k] > 0 && R.includes(k));
      return !a || l.includes(a) ? l : l.concat(a);
    };
    const inHand = (x, a, plan) =>
      x === 'g'
        ? cs.gDays[a] == null
          ? 1
          : cs.gDays[a] / 30 + (X.haul && plan ? X.lineG(a) * X.haul('g', a, att(plan, a)) : cs.gLine[a])
        : line[a] * (X.haul && plan ? X.haul('s', a, att(plan, a)) : 1) + cs.stock[a] / 30;
    const days = (x, a) => (x === 'g' ? (cs.gDays[a] == null ? c.launch : cs.gDays[a]) : cs.stock[a]),
      pays = (x, a) => 30 * (x === 'g' ? cs.gLine[a] - cs.gQuiet[a] : line[a] - c.need.q) >= c.gain;
    const ripe = (x, a) => !pays(x, a) || days(x, a) > (cs.on[a] === x ? 3 : c.launch - 0.01);
    const power = (x, a, put, ready) =>
      1 -
      c.mob +
      (put[a] > 0
        ? c.mob *
          (ready == null ? cs.ready[x] : ready) *
          Math.min(c.most, put[a] / Math.max(0.05, sh[x][a])) *
          X.tPace(a)
        : 0);
    const plain = (x, a, mine, his, ready) => {
        const y = other[x],
          hold =
            y === 'g' && cs.gDays[a] != null
              ? Math.pow(Math.max(0.02, Math.min(1, inHand('g', a) / c.need.gd)), X.betaC)
              : y === 's' && c.need.sd
                ? Math.pow(Math.max(0.02, Math.min(1, inHand('s', a) / c.need.sd)), X.betaC)
                : 1;
        return (
          ((power(x, a, mine, ready) / (power(y, a, his) * hold)) * (x === 'g' ? X.ea[a] : 1 / X.ea[a])) /
          ((1 + c.dig * deep(y) * Math.min(1, (deep(y) * cs.still[a]) / c.digM)) * X.tDef(a))
        );
      },
      odds = (x, a, mine, his, plan) =>
        plain(x, a, mine, his) * Math.pow(Math.min(1, inHand(x, a, plan || mine)), X.betaC);
    const S = X.side,
      from = {},
      hitY = {};
    if (S)
      for (const x of ['g', 's']) {
        const w = R.reduce((p, a) => p + (cs.put[x][a] || 0), 0);
        from[x] = Object.fromEntries(R.map(a => [a, w > 0 ? (cs.put[x][a] || 0) / w : sh[x][a]]));
      }
    const move = (x, to) => {
      if (!S) return to;
      let k = 1,
        run = 0;
      for (let i = 0; i + 1 < R.length; i++) {
        run += (to[R[i]] || 0) - from[x][R[i]];
        if (Math.abs(run) > 1e-9) k = Math.min(k, S[x][i] / Math.abs(run));
      }
      return Object.fromEntries(
        R.map(a => [a, from[x][a] + k * ((to[a] || 0) - from[x][a])]).filter(z => z[1] > 1e-4)
      );
    };
    const planOf = x => (S ? (cs.att[x] ? Object.fromEntries(cs.led[x].map(a => [a, 1])) : {}) : cs.put[x]),
      ledOn = (x, a) => cs.att[x] && (S ? cs.led[x].includes(a) : cs.put[x][a] > 0);
    for (const y of ['g', 's'])
      if (!cs.att[y]) {
        const x = other[y],
          hit = R.filter(a => cs.on[a] === x && cs.moved[a] * (x === 'g' ? 1 : -1) > 0),
          w = hit.map(a => Math.abs(cs.moved[a]) * sh[y][a]),
          W = w.reduce((p, q) => p + q, 0);
        if (hit.length) {
          cs.put[y] = move(y, Object.fromEntries(hit.map((a, i) => [a, w[i] / W])));
          hitY[y] = true;
        }
      }
    const his = { g: cs.put.s, s: cs.put.g };
    for (const x of ['g', 's']) {
      if (cs.att[x]) {
        const go = Object.keys(planOf(x)).filter(
            a =>
              R.includes(a) &&
              can(x, a) &&
              ripe(x, a) &&
              odds(x, a, cs.put[x], his[x], planOf(x)) > Math.min(1, want(x, a))
          ),
          of = a => cs.put[x][a] || (S ? 0.05 * sh[x][a] : 0),
          w = go.reduce((p, a) => p + of(a), 0);
        if (!go.length || cs.ready[x] <= c.spent) cs.att[x] = false;
        else {
          cs.put[x] = move(x, Object.fromEntries(go.map(a => [a, of(a) / w])));
          if (S) cs.led[x] = go;
        }
      }
      if (!cs.att[x] && cs.ready[x] >= full(x)) {
        const open = R.filter(a => can(x, a) && ripe(x, a)),
          top = Math.max(1e-9, ...R.map(a => X.worth[x][a] || 0)),
          val = (a, e) => Math.log(e) * X.tPace(a) * (1 + (c.worth * (X.worth[x][a] || 0)) / top);
        let best = null;
        for (const way of campWays(x === 'g' && order ? open.filter(a => a === order) : open, sh[x])) {
          let v = 0,
            ok = true;
          const put = move(x, way);
          for (const a of open) {
            const e = odds(x, a, put, his[x], way);
            if (e > (way[a] > 0 ? want(x, a) : c.alone)) v += val(a, e);
            else if (way[a] > 0) {
              ok = false;
              break;
            }
          }
          if (ok && (!best || v > best.v)) best = { way, v, put };
        }
        if (best) {
          cs.att[x] = true;
          cs.put[x] = best.put;
          if (S) cs.led[x] = Object.keys(best.way);
        }
      }
      if (S && !cs.att[x] && !hitY[x]) {
        const open = R.filter(
            a => X.may(x, a) && !(x === 'g' && gP === 'stand') && !(x === 'g' && order && a !== order)
          ),
          top = Math.max(1e-9, ...R.map(a => X.worth[x][a] || 0));
        let best = null;
        for (const way of campWays(open, sh[x])) {
          let v = 0,
            ok = true;
          for (const a of Object.keys(way)) {
            const e = plain(x, a, way, his[x], 1);
            if (e > want(x, a)) v += Math.log(e) * X.tPace(a) * (1 + (c.worth * (X.worth[x][a] || 0)) / top);
            else {
              ok = false;
              break;
            }
          }
          if (ok && (!best || v > best.v)) best = { way, v };
        }
        if (best) cs.put[x] = move(x, best.way);
      }
    }
    for (const a of R) {
      const e = {
          g: odds('g', a, cs.put.g, cs.put.s, planOf('g')),
          s: odds('s', a, cs.put.s, cs.put.g, planOf('s'))
        },
        was = cs.on[a],
        go = {};
      for (const x of ['g', 's']) {
        const led = ledOn(x, a),
          w = led ? want(x, a) : c.alone;
        go[x] = can(x, a) && ripe(x, a) && e[x] > (was === x ? Math.min(w, led ? 1 : c.alone / c.go) : w);
      }
      cs.odds[a] = {
        g: plain('g', a, cs.put.g, cs.put.s),
        s: plain('s', a, cs.put.s, cs.put.g),
        eg: e.g,
        es: e.s
      };
      cs.on[a] = go.g && (!go.s || e.g >= e.s) ? 'g' : go.s ? 's' : '';
      cs.si[a] = Math.min(1, inHand('s', a, planOf('s')));
    }
  }
  function campAfter(c, cs, sl, X) {
    for (const a of X.roads) {
      cs.moved[a] = X.moved(a);
      cs.still[a] = Math.abs(cs.moved[a]) < c.stand ? Math.min(c.digM, cs.still[a] + 1) : 0;
      const need = cs.on[a] === 's' ? c.need.s : cs.on[a] === 'g' ? c.need.d : c.need.q;
      cs.stock[a] = Math.max(
        0,
        Math.min(
          c.days,
          cs.stock[a] +
            30 *
              (campLine(c, sl, cs, a, X.fuel, X.mud(a)) * (cs.hs && cs.hs[a] != null ? cs.hs[a] : 1) - need)
        )
      );
      const r = X.sRail[a];
      cs.age[a] = cs.head[a] != null && cs.head[a] - r > (sl ? sl.moved : 30) ? 0 : cs.age[a] + 1;
      cs.head[a] = r;
      const d = X.diag[a];
      if (d) {
        cs.gDays[a] = d.stockDays;
        cs.gLine[a] = d.line;
        if (d.act === 'quiet') cs.gQuiet[a] = d.need;
      }
    }
    const hit = X.roads.some(a => cs.on[a] === 'g');
    if (hit && !cs.blow) cs.blow = 1;
    else if (!hit && cs.blow === 1) cs.blow = 2;
    for (const x of ['g', 's']) {
      const part = z => Object.keys(cs.put[x]).reduce((p, a) => p + (cs.on[a] === z ? cs.put[x][a] : 0), 0),
        att = cs.att[x] ? part(x) : 0,
        def = att ? 0 : part(x === 'g' ? 's' : 'g');
      cs.ready[x] = Math.max(
        0,
        Math.min(1, cs.ready[x] - c.use * att - c.help * def + (1 - Math.min(1, att + def)) / c.build)
      );
    }
  }
  const campFight = (c, cs, roads, share) => {
    let w = 0,
      f = 0;
    for (const a of roads) {
      w += share[a];
      f += share[a] * (cs.on[a] ? 1 : c.quiet);
    }
    return f / w;
  };
  function campLoss(c, cs, sides) {
    for (const { D, share, men, pris, net, repl, back } of sides) {
      const ks = Object.keys(D).filter(a => share[a] > 0),
        sum = f => ks.reduce((x, a) => x + f(a), 0),
        T = sum(a => share[a]),
        D0 = sum(a => D[a]);
      if (!(T > 0)) continue;
      const act = a =>
          share[a] * (cs.on[a] || (cs.on[a] == null && Math.abs(back(a)) >= c.stand) ? 1 : c.quiet),
        lost = a => Math.max(0, back(a)),
        A = sum(act),
        L = sum(lost),
        left = {};
      for (const a of ks) {
        const m = (men * share[a]) / T;
        left[a] = Math.max(
          0.2 * m,
          m - pris * (L > 0 ? lost(a) / L : share[a] / T) - (net * act(a)) / A + (repl * share[a]) / T
        );
      }
      const N = sum(a => left[a]);
      for (const a of ks) D[a] = (D0 * left[a]) / N;
    }
  }
  function gSeason(a, tm, depth, q, reb, spr, wnt) {
    const doy = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][tm],
      dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][tm];
    const far = reb
        ? a !== 'K'
        : (a === 'S' && depth.S >= 1760) || (a === 'C' && depth.C >= 2860) || (a === 'N' && depth.N >= 2000),
      sea = [SEASON[a][0] + (far ? SEASON.east[0] : 0), SEASON[a][1] + (far ? SEASON.east[1] : 0)];
    const f = Math.max(
      0,
      Math.min(1, (doy + dim - (spr ? spr(a) : (a === 'K' ? q.offK : q.offMain) + sea[0])) / dim)
    );
    return q.offEnd == null
      ? f
      : f * Math.max(0, Math.min(1, ((wnt ? wnt(a, q.offEnd + sea[1]) : q.offEnd + sea[1]) - doy) / dim));
  }
  const campRecord = cs => ({
    on: { ...cs.on },
    main: Object.fromEntries(
      ['g', 's'].map(x => [
        x,
        cs.att[x]
          ? Object.keys(cs.put[x]).filter(a => cs.on[a] === x && (!cs.side || cs.led[x].includes(a)))
          : []
      ])
    ),
    ...(cs.side ? { put: { g: { ...cs.put.g }, s: { ...cs.put.s } }, side: cs.side } : {}),
    ready: { ...cs.ready },
    still: { ...cs.still },
    stock: { ...cs.stock },
    gDays: { ...cs.gDays },
    odds: Object.fromEntries(Object.keys(cs.odds).map(a => [a, { ...cs.odds[a] }]))
  });
  let REFXP = null;
  const QREF = {};
  function qRef(ql) {
    const key = JSON.stringify(ql || {});
    if (QREF[key]) return QREF[key];
    const runs = monte(
      {
        scenario: false,
        months: 24,
        ground: true,
        moves: true,
        quality: true,
        ql: Object.assign({}, ql || {}, { edgeE: 0 }),
        qRefRun: true
      },
      120,
      1943
    );
    const med = a => {
      const x = a.slice().sort((p, q) => p - q);
      return x[Math.floor(x.length / 2)];
    };
    return (QREF[key] = {
      q: runs[0].res.months.map((_, t) => [
        med(runs.map(r => r.res.months[t].q0S)),
        med(runs.map(r => r.res.months[t].q0G))
      ]),
      ge0: med(runs.map(r => r.res.months[0].ge0)),
      s0: med(runs.map(r => r.res.months[0].m0.S))
    });
  }
  const refXp = () => REFXP || (REFXP = M.run(M.LEVERS_REAL, M.sampleParams(null)).xp42);
  function mpDraw(q, opt) {
    const r = rngFrom(((q.gSeed | 0) ^ 0x2545f491) >>> 0);
    const c = {
      poolS: U(r, 1600, 2400),
      classS: U(r, 750, 1050),
      tauS: opt && opt.people ? 2 : 4,
      gainKm: U(r, 3.0, 4.4),
      poolG0: U(r, 14400, 15400),
      classG: U(r, 520, 680),
      restG0: 400,
      restG: 700
    };
    return Object.assign(c, (opt && opt.mp) || {});
  }
  const WESTPERM = [
    [0, 0],
    [7, 50],
    [19, 200],
    [31, 600],
    [43, 1500],
    [67, 3300]
  ];
  const FIELDS = [
    ['Maikop', 2160, 330],
    ['Grozny', 1800, 650],
    ['Baku', 23000, null]
  ];
  const PCOUNTRY = {
    leningrad: 1,
    centre: 1,
    moscow: 1,
    upperVolga: 1,
    gorky: 1,
    kirov: 1,
    vologda: 1,
    archangel: 1,
    pechora: 0.6,
    perm: 0.9,
    sverdlovsk: 0.8,
    blackEarth: 0.4,
    kazan: 0.5,
    ufa: 0.5,
    chelyabinsk: 0.5,
    kurganTyumen: 0.4,
    omsk: 0.4,
    novosibirsk: 0.5,
    kuzbass: 0.6,
    krasnoyarsk: 0.7,
    irkutsk: 0.7,
    stalingrad: 0.25,
    astrakhan: 0.2,
    saratov: 0.25,
    syzran: 0.3,
    kuybyshev: 0.3,
    guryev: 0.2,
    chkalov: 0.3,
    kazakhNorth: 0.2,
    kazakhSouth: 0.25,
    northCaucasus: 0.7,
    transcaucasia: 0.7,
    uzbek: 0.4,
    alma: 0.4,
    turkTaj: 0.5,
    centreSouth: 0.6
  };
  function cqDraw(q, opt) {
    const r = rngFrom(((q.gSeed | 0) ^ 0x5bd1e995) >>> 0);
    const c = {
      oilLag: 3,
      oilRamp: U(r, 24, 36),
      oilCeil: U(r, 0.25, 0.5),
      oilCap: U(r, 1500, 3500),
      labRate: U(r, 0.001, 0.002),
      labCeil: U(r, 0.04, 0.08),
      grainYield: U(r, 0.35, 0.65),
      foodSave: U(r, 0.05, 0.12),
      foodPerMan: 0.9,
      fuelStock: U(r, 1.5, 3.5),
      stockLost: 0.5,
      rho: U(r, 0.006, 0.014),
      growMonths: 24,
      supportFloor: U(r, 0.2, 0.5),
      tie: U(r, 0.5, 1.2),
      railCut: U(r, 0.05, 0.12),
      cutMax: 0.25,
      locX: 0.7,
      partisanX: 1
    };
    return Object.assign(c, (opt && opt.cq) || {});
  }
  const mo42 = d =>
    d && /^\d{4}-\d{2}/.test(d) ? (+d.slice(0, 4) - 1943) * 12 + (+d.slice(5, 7) - 1) : null;
  GROUND.scenarioW = Object.assign({}, GROUND.scenario, {
    S: [[-1e9, -1400, 0.7, 1.2]].concat(GROUND.scenario.S)
  });
  const KX_GROUND = 2.25;
  const KX_QUAL = 1.8;
  const KX_MOVES = 2.0;
  const KX_MEND = 2.0;
  const LATE42 = {
    N: [['Leningrad', 1000]],
    S: [
      ['VolgaReached', 0],
      ['StalingradFalls', 5]
    ],
    K: [
      ['Maikop', 300],
      ['Grozny', 650],
      ['Derbent', 800]
    ]
  };
  const LATE42M = {
    N: [
      ['Daugavpils', 300],
      ['Pskov', 520],
      ['Luga', 720],
      ['Shlisselburg', 850],
      ['Tikhvin', 950],
      ['Leningrad', 1000]
    ],
    C: [
      ['Minsk', 330],
      ['Smolensk', 640],
      ['Vyazma', 870]
    ],
    S: [
      ['Kiev', -1050],
      ['Kharkov', -750],
      ['Rostov', -500],
      ['Voronezh', -350],
      ['VolgaReached', 0],
      ['StalingradFalls', 5]
    ],
    K: LATE42.K
  };
  const WINTER2 = { '1943-01': 1, '1943-02': 1 };

  const EVENTS = {
    scenario: {
      N: [
        ['Vologda', 1400],
        ['Archangel and Kotlas', 2000],
        ['Ukhta', 2560],
        ['Pechora', 2800],
        ['Vorkuta', 3190]
      ],
      C: [
        ['Moscow', 1080],
        ['Gorky', 1520],
        ['Kazan', 1930],
        ['Kirov', 2000],
        ['Perm', 2480],
        ['Sverdlovsk', 2860],
        ['Tyumen', 3190]
      ],
      S: [
        ['Saratov', 390],
        ['Syzran', 720],
        ['Kuybyshev', 860],
        ['Guryev (proxy)', 1100],
        ['Ural River at Chkalov', 1280],
        ['Ufa', 1340],
        ['Orsk', 1570],
        ['Chelyabinsk', 1760],
        ['Magnitogorsk', 1960],
        ['Kurgan', 2020],
        ['Omsk', 2570],
        ['Novosibirsk', 3200],
        ['Kemerovo (Kuzbass)', 3460],
        ['Krasnoyarsk', 3960],
        ['Irkutsk', 5050]
      ],
      K: [['Baku', 1000]]
    },
    reality: {
      N: [
        ['Gatchina (Leningrad relieved)', 743],
        ['Pskov', 527],
        ['Daugavpils', 292]
      ],
      C: [
        ['Smolensk', 640],
        ['Orsha', 529],
        ['Minsk', 328],
        ['Brest (1941 frontier)', 0]
      ],
      S: [
        ['Rostov', 1000],
        ['Kharkov', 750],
        ['Kiev', 450],
        ['Proskurov', 228],
        ['Ternopil', 123],
        ['Lvov', -21]
      ]
    }
  };
  const OBJ = { N: 2010, C: 2010, S: 1290, K: 1010 };
  const OBJ44 = { N: 3300, C: 1e9, S: 1e9, K: 1010 };
  const EVENTS45 = {
    C: [
      ['Kokchetav', 190],
      ['Akmolinsk', 500],
      ['Karaganda', 720],
      ['Balkhash', 1210]
    ],
    K: [
      ['Aktyubinsk', 280],
      ['Kzyl-Orda', 1420],
      ['Tashkent', 2000],
      ['Fergana valley', 2300],
      ['Alma-Ata', 2700]
    ]
  };
  const OBJ45 = { N: 3300, C: 1e9, S: 1e9, K: 1e9 };
  const GSHARE45 = { N: 0.04, C: 0.22, S: 0.52, K: 0.22 };
  const REAL_DATES = {
    Vyazma: '1943-03-12',
    Smolensk: '1943-09-25',
    Rostov: '1943-02-14',
    Kharkov: '1943-08-23',
    Kiev: '1943-11-06',
    'Gatchina (Leningrad relieved)': '1944-01-26',
    Pskov: '1944-07-23',
    Daugavpils: '1944-07-27',
    Orsha: '1944-06-27',
    Minsk: '1944-07-03',
    'Brest (1941 frontier)': '1944-07-28',
    Proskurov: '1944-03-25',
    Ternopil: '1944-04-15',
    Lvov: '1944-07-27'
  };

  function rngFrom(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const U = (r, lo, hi) => lo + (hi - lo) * r();

  function sample43(r, scenario, opt = {}) {
    const oldR = opt.oldRanges || opt.v1 || opt.v1Rules;
    const q = {
      k: U(r, 180, 260),
      edge0: scenario && !(opt && opt.quality) ? (oldR ? U(r, 1.55, 2.3) : U(r, 1.7, 2.3)) : U(r, 1.55, 1.8),
      garrison: U(r, 0.15, 0.35),
      wEq: 0.2,
      betaF: oldR ? U(r, 0.3, 0.6) : U(r, 0.25, 0.45),
      betaN: U(r, 0.2, 0.5),
      deliverBaku: scenario ? U(r, 0.1, 0.4) : 1,
      milShare: U(r, 0.6, 0.8),
      needShare: U(r, 0.35, 0.55),
      railRate: U(r, 240, 399),
      railBeyond: U(r, 0.5, 1.0),
      offMain: U(r, 121, 152),
      offK: U(r, 105, 151),
      eCollapse: U(r, 1.8, 2.5),
      exchPath: scenario ? U(r, 0, 1) : 0,
      evac: U(r, 0, 0.3),
      shareMul: E.REGIONS.map(() => U(r, 0.75, 1.25)),
      sCas: U(r, 0.06, 0.08),
      sCasMove: U(r, 0.9, 1.4),
      betaP: U(r, 0.7, 1.3),
      betaC: U(r, 0.3, 0.6),
      stock43: scenario ? U(r, 15, 35) : U(r, 5, 20),
      penzaX: U(r, 1.2, 1.6),
      gSeed: Math.floor(r() * 4294967296)
    };
    q.dT = U(r, 1.8, 2.6);
    q.dA = U(r, 1.6, 2.4);
    q.subMul = E.EAST_SPLIT.map(() => U(r, 0.75, 1.25));
    q.offEnd = U(r, 339, 359);
    q.collV = U(r, 15, 25);
    return q;
  }

  const R44 = {
    repl: 36,
    tanks: 800,
    air: 330,
    reinf: 278,
    sCasX: 0.62,
    prisFloor: 8,
    edgeX: 1.0,
    allies: [
      [11, 550],
      [13, 800],
      [16, 900],
      [19, 550],
      [22, 250]
    ]
  };
  const GPRIS_K = 1.2;
  const GPRIS_ADV = 0.47;
  const CAP_KM = 100;
  const REPL_CAP44 = 150;
  const GSHARE44 = { N: 0.12, C: 0.43, S: 0.42, K: 0.03 };

  function interpA(pts, t) {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++)
      if (t <= pts[i][0]) {
        const [t0, v0] = pts[i - 1],
          [t1, v1] = pts[i];
        return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
      }
    return pts[pts.length - 1][1];
  }

  function regions(q) {
    const cols = ['tanks', 'air', 'oil', 'grain', 'shells', 'ind', 'store'];
    const R = E.REGIONS.map((g, i) =>
      Object.assign({}, g, Object.fromEntries(cols.map(c => [c, g[c] * q.shareMul[i]])))
    );
    for (const c of cols) {
      const s = R.reduce((a, g) => a + g[c], 0);
      for (const g of R) g[c] /= s;
    }
    const ei = R.findIndex(g => g.id === 'east'),
      east = R[ei];
    const parts = E.EAST_SPLIT.map((g, i) =>
      Object.assign({}, g, Object.fromEntries(cols.map(c => [c, g[c] * (q.subMul ? q.subMul[i] : 1)])))
    );
    for (const c of cols) {
      const s = parts.reduce((a, g) => a + g[c], 0);
      for (const g of parts) g[c] = s > 0 ? (east[c] * g[c]) / s : 0;
    }
    for (const g of parts) g.pop = (g.pop * east.pop) / 50;
    R.splice(ei, 1, ...parts);
    return R;
  }
  function partLost(id, d, ev, mosKm) {
    const moscow = !!ev.Moscow || d.C >= mosKm;
    return id === 'leningrad'
      ? !!ev.Leningrad || d.N >= 1000
      : id === 'centre'
        ? moscow
        : id === 'blackEarth'
          ? moscow && d.S >= 0
          : id === 'stalingrad'
            ? d.S >= 0
            : id === 'astrakhan'
              ? !!ev.Astrakhan || d.S >= 250 || d.K >= 800
              : id === 'northCaucasus'
                ? d.K >= 700
                : false;
  }
  function regionsParts(q) {
    const R = regions(q),
      ci = R.findIndex(g => g.id === 'centreSouth'),
      cs = R[ci];
    R.splice(
      ci,
      1,
      ...E.CENTRE_SOUTH.map(g => ({
        id: g.id,
        name: g.name,
        part: true,
        tanks: 0,
        air: 0,
        oil: 0,
        shells: (cs.shells * g.shells) / 0.03,
        grain: (cs.grain * g.grain) / 0.04,
        ind: (cs.ind * g.ind) / 0.072,
        store: (cs.store * g.store) / 0.09,
        pop: g.pop
      }))
    );
    return R;
  }
  let REFPATH = null;
  function refPath() {
    if (!REFPATH) {
      const r = M.run(M.LEVERS_REAL, M.sampleParams(null));
      REFPATH = r.months.map((_, t) => {
        const prev = t ? r.months[t - 1] : null,
          ev = {};
        for (const k in r.events)
          if (/^\d{4}-/.test(r.events[k]) && r.events[k] < M.MONTHS[t] + '-01') ev[k] = r.events[k];
        return {
          d: {
            N: prev ? prev.depth.N : 0,
            C: prev ? prev.depth.C : 0,
            S: (prev ? prev.depth.S : 0) - 1500,
            K: prev ? prev.cauc : 0
          },
          ev
        };
      });
    }
    return REFPATH;
  }
  const BAKU = {
    parts: { force: true, spirit: true, drive: true, first: true },
    force: 0.115,
    east: [0.15, 0.35],
    lag: 3,
    more: [0.25, 0.75]
  };
  const AIR = {
    parts: { works: true },
    bomb: 0.3,
    spare: 1.5,
    strat: [0.3, 0.7],
    sorties: 6,
    winter: { 12: 0.6, 1: 0.6, 2: 0.6, 3: 0.8, 4: 0.8, 10: 0.8, 11: 0.8 },
    near: 700,
    far: [1000, 1200],
    k: 0.024,
    kx: [0.6, 1.8],
    learn: [1500, 4500],
    mend: 0.4,
    top: 0.5
  };
  function awDraw(q, opt) {
    const c = Object.assign({}, AIR, opt.air === true ? {} : opt.air),
      r = rngFrom(((q.gSeed | 0) ^ 0x4a7d9e31) >>> 0);
    c.parts = Object.assign({}, AIR.parts, c.parts);
    for (const k of ['strat', 'far', 'learn']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    {
      const u = r();
      if (Array.isArray(c.kx)) c.kx = c.kx[0] * Math.pow(c.kx[1] / c.kx[0], u);
    }
    c.h = {};
    c.N = 0;
    return c;
  }
  const awSize = g => (g.tanks + g.air + (g.shells || 0) + (g.ind || 0)) / 4;
  function awMonth(c, R, held, own, Ga, real, mon) {
    for (const id in c.h) c.h[id] *= 1 - c.mend;
    const free = real > 0 ? c.bomb * Math.max(0, Ga - c.spare * real) : 0,
      out = { s: 0, n: 0, away: 0, h: 0 };
    if (free > 0) {
      const X = NL.D.x,
        Y = NL.D.y,
        T = [];
      let sum = 0;
      R.forEach((g, i) => {
        const w = held[i] ? awSize(g) : 0;
        if (!(w > 0)) return;
        let d = 1e9;
        for (const j of TOWNN[g.id] || [])
          if (j != null)
            for (let k = 0; k < NL.nN; k++)
              if (own[k]) {
                const e = Math.hypot(X[k] - X[j], Y[k] - Y[j]);
                if (e < d) d = e;
              }
        const rho = d <= c.near ? 1 : d >= c.far ? 0 : (c.far - d) / (c.far - c.near);
        if (rho > 0) {
          T.push([g.id, w, rho]);
          sum += w * rho;
        }
      });
      if (sum > 0) {
        const s = free * c.strat * c.sorties * (c.winter[mon] || 1),
          D = 1 + c.N / c.learn;
        for (const [id, w, rho] of T) {
          const x = (c.k * c.kx * ((s * w * rho) / sum) * rho) / (100 * w * D),
            h0 = c.h[id] || 0;
          c.h[id] = h0 + Math.max(0, c.top - h0) * (1 - Math.exp(-x));
        }
        c.N += s;
        out.s = s;
        out.n = T.length;
        out.away = Math.min(0.5, (free * c.strat) / Math.max(1, Ga));
      }
    }
    let all = 0,
      hit = 0;
    R.forEach((g, i) => {
      if (held[i]) {
        const w = awSize(g);
        all += w;
        hit += w * (c.h[g.id] || 0);
      }
    });
    out.h = all > 0 ? hit / all : 0;
    return out;
  }
  const SPRING = {
    wait: [0, 14],
    cauc: 105,
    at: {
      N: [
        [-600, 99, 106, 102],
        [0, 105, 115, 109],
        [292, 107, 117, 111],
        [527, 110, 125, 132],
        [743, 117, 142, 147],
        [950, 117, 142, 147],
        [1400, 122, 152, 125],
        [2000, 138, 148, 160],
        [2560, 139, 149, 162]
      ],
      C: [
        [-770, 96, 102, 97],
        [-205, 99, 106, 102],
        [0, 130, 136, 140],
        [328, 130, 136, 140],
        [640, 119, 123, 139],
        [1080, 121, 135, 149],
        [1520, 131, 134, 152],
        [1930, 128, 136, 153],
        [2480, 145, 135, 146],
        [2860, 125, 123, 164],
        [3190, 125, 119, 161]
      ],
      S: [
        [-2100, 89, 103, 89],
        [-1670, 94, 104, 96],
        [-1520, 92, 135, 104],
        [-1050, 101, 135, 110],
        [-750, 121, 115, 133],
        [-425, 110, 82, 120],
        [0, 106, 94, 154],
        [390, 116, 107, 161],
        [860, 125, 131, 151],
        [1280, 122, 126, 151],
        [1340, 121, 125, 153],
        [1760, 121, 120, 158],
        [2020, 121, 115, 160],
        [2570, 128, 127, 130],
        [3200, 129, 127, 129],
        [3460, 133, 134, 131],
        [3960, 139, 142, 135],
        [5050, 149, 153, 147]
      ],
      K: [
        [0, 106, 75, 114],
        [300, 86, 71, 85],
        [650, 102, 74, 111],
        [800, 103, 70, 86],
        [1000, 87, 68, 80]
      ],
      C45: [[0, 120, 106, 120]],
      K45: [[0, 79, 68, 88]]
    }
  };
  function springDay(at, a, d, y, reb) {
    const L = at[reb && at[a + '45'] ? a + '45' : a],
      k = 1 + Math.max(0, Math.min(2, y - 1943));
    if (L.length < 2) return L[0][k];
    let i = 0;
    while (i < L.length - 2 && d > L[i + 1][0]) i++;
    const w = Math.max(0, Math.min(1, (d - L[i][0]) / (L[i + 1][0] - L[i][0])));
    return L[i][k] * (1 - w) + L[i + 1][k] * w;
  }
  const springOpen = (sp, q, a, d, y, reb) =>
    Math.max(a === 'K' && !reb ? sp.cauc : 0, springDay(sp.at, a, d, y, reb)) +
    sp.wait[0] +
    (sp.wait[1] - sp.wait[0]) * (a === 'K' ? (q.offK - 105) / 46 : (q.offMain - 121) / 31);
  const WINTER = {
    at: {
      N: [
        [-600, 420, 420, 420],
        [0, 420, 420, 420],
        [292, 420, 420, 420],
        [527, 420, 420, 420],
        [743, 420, 420, 343],
        [950, 420, 420, 343],
        [1400, 409, 353, 332],
        [2000, 375, 342, 327],
        [2560, 340, 329, 322]
      ],
      C: [
        [-770, 420, 420, 420],
        [-205, 420, 420, 420],
        [0, 420, 420, 420],
        [328, 420, 420, 420],
        [640, 420, 378, 348],
        [1080, 420, 356, 342],
        [1520, 420, 339, 334],
        [1930, 401, 331, 329],
        [2480, 336, 318, 322],
        [2860, 330, 315, 320],
        [3190, 316, 312, 315]
      ],
      S: [
        [-2100, 420, 420, 420],
        [-1670, 420, 420, 420],
        [-1520, 420, 420, 420],
        [-1050, 420, 420, 420],
        [-750, 420, 388, 348],
        [-425, 420, 375, 347],
        [0, 420, 346, 344],
        [390, 420, 339, 338],
        [860, 403, 333, 331],
        [1280, 332, 327, 328],
        [1340, 333, 322, 324],
        [1760, 317, 317, 323],
        [2020, 317, 315, 321],
        [2570, 311, 311, 315],
        [3200, 311, 310, 318],
        [3460, 312, 309, 321],
        [3960, 312, 309, 321],
        [5050, 309, 304, 316]
      ],
      K: [
        [0, 420, 402, 349],
        [300, 420, 420, 420],
        [650, 420, 420, 420],
        [800, 420, 420, 420],
        [1000, 420, 420, 420]
      ],
      C45: [[0, 346, 329, 343]],
      K45: [[0, 420, 347, 420]]
    }
  };
  const ROUT = { lo: 0.0001, b0: 1.3, k: 0.0017, most: 0.00058 };
  function roDraw(q, opt) {
    const c = Object.assign({}, ROUT, opt.rout === true ? {} : opt.rout),
      r = rngFrom(((q.gSeed | 0) ^ 0x3b9ac9ff) >>> 0);
    r();
    if (Array.isArray(c.most)) c.most = c.most[0] + (c.most[1] - c.most[0]) * r();
    return c;
  }
  const WATER = {
    parts: { river: true, mines: true },
    river: [0.1, 0.3],
    open: [5, 10],
    foe: 0.2,
    most: 0.5,
    ship: [0.1, 0.3],
    k: 0.0016,
    kx: [0.6, 1.8],
    learn: [1000, 3000],
    top: 0.6
  };
  function wtDraw(q, opt) {
    const c = Object.assign({}, WATER, opt.water === true ? {} : opt.water),
      r = rngFrom(((q.gSeed | 0) ^ 0x7c3e51a9) >>> 0);
    c.parts = Object.assign({}, WATER.parts, c.parts);
    for (const k of ['river', 'ship', 'learn']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    {
      const u = r();
      if (Array.isArray(c.kx)) c.kx = c.kx[0] * Math.pow(c.kx[1] / c.kx[0], u);
    }
    c.since = null;
    c.first = true;
    c.N = 0;
    return c;
  }
  function wtRiver(c, m, depth, events, nb, sAir, gAir) {
    const y = +m.slice(0, 4),
      mo = +m.slice(5),
      out = { S: 0, C: 0, cut: 0 };
    if (depth.S >= 0) {
      if (c.since == null) c.since = c.first ? y - 1 : y;
    } else c.since = null;
    c.first = false;
    if (!c.parts.river || !nb || mo < c.open[0] || mo > c.open[1]) return out;
    out.cut = Math.min(c.most, (c.foe * sAir) / Math.max(1, gAir));
    const add = c.river * (1 - out.cut),
      up = o => {
        o.trains *= 1 + add;
        for (let i = 2; i < o.at.length; i += 4) o.at[i] *= 1 + add;
      };
    if (c.since != null && y > c.since && nb.S) {
      up(nb.S);
      out.S = add;
    }
    if (events.Gorky && /^\d{4}-/.test(events.Gorky) && y > +events.Gorky.slice(0, 4) && nb.C) {
      up(nb.C);
      out.C = add;
    }
    return out;
  }
  function wtMines(c, aw, own, Ga, real, mon, ids) {
    const out = { s: 0, m: 0, away: 0 },
      free = real > 0 ? aw.bomb * Math.max(0, Ga - aw.spare * real) : 0;
    if (!c.parts.mines || !(free > 0) || !ids.length) return out;
    const X = NL.D.x,
      Y = NL.D.y;
    let d = 1e9;
    for (const id of ids)
      for (const j of TOWNN[id] || [])
        if (j != null)
          for (let k = 0; k < NL.nN; k++)
            if (own[k]) {
              const e = Math.hypot(X[k] - X[j], Y[k] - Y[j]);
              if (e < d) d = e;
            }
    const rho = d <= aw.near ? 1 : d >= aw.far ? 0 : (aw.far - d) / (aw.far - aw.near);
    if (!(rho > 0)) return out;
    const s = free * c.ship * aw.sorties * (aw.winter[mon] || 1),
      D = 1 + c.N / c.learn;
    out.s = s;
    out.m = c.top * (1 - Math.exp((-c.k * c.kx * s * rho) / D));
    out.away = Math.min(0.3, (free * c.ship) / Math.max(1, Ga));
    c.N += s;
    return out;
  }
  const ALLY = {
    parts: { finns: true, rear: true, need: true },
    w: 0.6,
    finns: [
      [0, 400],
      [19, 400],
      [21, 0]
    ],
    screen: [0.4, 0.8],
    most: 0.15,
    rear: [0.25, 0.75]
  };
  function alDraw(q, opt) {
    const c = Object.assign({}, ALLY, opt.ally === true ? {} : opt.ally),
      r = rngFrom(((q.gSeed | 0) ^ 0x2f6b1c39) >>> 0);
    c.parts = Object.assign({}, ALLY.parts, c.parts);
    for (const k of ['screen', 'rear']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  function alSplit(c, t, A, f, way) {
    const F0 = c.finns[0][1] * f,
      F = Math.max(0, Math.min(A, way > 0 ? (1 - way) * F0 + way * Math.min(F0, interpA(c.finns, t)) : F0));
    return { F, S: A - F, rear: 0, free: 0, tied: 0, tx: 0, fx: 1 };
  }
  function alFront(c, x, Gm, S, garrison) {
    x.rear = c.parts.rear ? Math.min(x.S, c.rear * garrison) : 0;
    x.free = (1 - c.w) * x.rear;
    x.tied = 0;
    x.tx = 0;
    x.fx = 1;
    const front = Math.max(0.02 * Gm, Gm - garrison + x.free),
      own = c.w * x.F;
    if (own > 0 && front > 1.05 * own && S > 0) {
      const t0 = (S * own) / front,
        T = c.parts.finns ? Math.max(t0, Math.min(c.screen * x.F, c.most * S)) : t0;
      x.tied = T;
      x.tx = T - t0;
      if (x.tx > 0) x.fx = S / (((S - T) * front) / (front - own));
    }
    return x;
  }
  const MEN = {
    parts: { teeth: true, comb: true, gone: true },
    arms: 0.515,
    bear: 0.945,
    caught: 0.75,
    turn: [0.1, 0.3],
    tell: [0.3, 0.6],
    exempt: 0.029,
    most: 0.5,
    month: 0.0008,
    skill: [2, 4],
    ref: {
      s: [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.998, 0.996, 0.996, 0.996, 0.996, 0.995, 0.995,
        0.995, 0.994, 0.994, 0.996, 0.994, 0.994, 0.994, 0.994, 0.994, 0.994, 0.994, 0.994, 0.994
      ],
      g: [
        0.982, 0.975, 0.982, 0.996, 1, 1, 0.992, 0.988, 0.986, 0.988, 0.986, 0.986, 0.99, 0.992, 0.994, 0.99,
        0.982, 0.972, 0.96, 0.95, 0.938, 0.935, 0.925, 0.913, 0.898, 0.883, 0.883, 0.871, 0.859, 0.847, 0.847,
        0.847, 0.847, 0.847, 0.847, 0.847
      ]
    }
  };
  function mnDraw(q, opt) {
    const o = opt.men === true ? {} : opt.men,
      c = Object.assign({}, MEN, o),
      r = rngFrom(((q.gSeed | 0) ^ 0x5be0cd19) >>> 0);
    c.parts = Object.assign({}, MEN.parts, o.parts);
    for (const k of ['tell', 'skill', 'turn']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  function teethNext(c, x, men0, men1, net, pris, came) {
    const F0 = x * c.arms * men0,
      F = Math.max(
        0,
        F0 -
          c.bear * Math.max(0, net - pris) -
          c.caught * pris +
          (came > 0 ? c.bear * came : (came * F0) / Math.max(1, men0))
      ),
      top = c.arms * Math.max(1, men1);
    const t = c.turn * Math.max(0, top - F),
      x1 = Math.max(0.05, Math.min(1, (F + t) / top));
    return { x: x1, t: t / Math.max(1, men1) };
  }
  let GREF = null;
  const goneRef = () => {
    if (GREF == null)
      GREF = M.run(M.LEVERS_REAL, M.sampleParams(null)).months.reduce(
        (x, m) => x + (m.pris || 0) + 0.55 * (m.sKw || 0),
        0
      );
    return GREF;
  };
  const CENTRES = {
    parts: { link: true, food: true, brink: true, stores: true, dumps: true },
    y42: [27.4, 55.0, 28.2],
    y43: [30.5, 58.3, 30.6],
    here: 0.96,
    bought: [
      [-19, 0.3],
      [-12, 4],
      [-6.5, 7.8],
      [5.5, 19.0],
      [17.5, 22.9]
    ],
    gold: 0.25,
    man: 3.96,
    rear: 4.1,
    link: [0.3, 0.7],
    arms: [0.25, 0.35, 0.4],
    farm: [0.1, 0.3],
    soldier: 2.9,
    first: 0.75,
    crop42: 26.7 / 29.4,
    brink: [0.85, 1],
    fall: 0.2,
    most: 0.07,
    heal: 0.02,
    hold: 0.1,
    wait: 6,
    near: 200,
    tau: 2,
    part: 0.12,
    train: 0.9,
    fuelT: 600,
    shellT: 250,
    grainT: 29400,
    state: 0.42,
    shells: [1, 3],
    back0: 30,
    back: 200
  };
  const TOWNS = {
    leningrad: ['Leningrad', 'Volkhov', 'Tikhvin'],
    centre: ['Kalinin', 'Tula', 'Kaluga', 'Ryazan'],
    blackEarth: ['Voronezh', 'Tambov', 'Michurinsk', 'Gryazi'],
    stalingrad: ['Stalingrad', 'Kamyshin'],
    astrakhan: ['Astrakhan'],
    northCaucasus: ['Grozny', 'Makhachkala'],
    moscow: ['Moscow'],
    upperVolga: ['Yaroslavl', 'Ivanovo', 'Vladimir', 'Rybinsk'],
    gorky: ['Gorky', 'Arzamas'],
    kazan: ['Kazan', 'Kanash'],
    kirov: ['Kirov', 'Balezino'],
    vologda: ['Vologda', 'Cherepovets'],
    archangel: ['Archangel', 'Kotlas'],
    saratov: ['Saratov', 'Penza'],
    syzran: ['Syzran', 'Ulyanovsk'],
    kuybyshev: ['Kuybyshev'],
    guryev: ['Guryev'],
    chkalov: ['Chkalov', 'Buguruslan'],
    transcaucasia: ['Baku', 'Tiflis'],
    perm: ['Perm'],
    ufa: ['Ufa'],
    sverdlovsk: ['Sverdlovsk', 'NizhnyTagil'],
    chelyabinsk: ['Chelyabinsk', 'Magnitogorsk'],
    kurganTyumen: ['Kurgan', 'Tyumen'],
    omsk: ['Omsk'],
    pechora: ['Pechora'],
    eastRest: ['Novosibirsk', 'Tashkent'],
    novosibirsk: ['Novosibirsk'],
    kuzbass: ['Kemerovo'],
    krasnoyarsk: ['Krasnoyarsk'],
    irkutsk: ['Irkutsk'],
    farEast: ['Chita'],
    kazakhNorth: ['Akmolinsk'],
    kazakhSouth: ['Aktyubinsk'],
    uzbek: ['Tashkent'],
    alma: ['AlmaAta'],
    turkTaj: ['Ashkhabad']
  };
  const TOWNN = Object.fromEntries(Object.entries(TOWNS).map(([k, v]) => [k, v.map(n => NL.ID[n])]));
  function ceDraw(q, opt) {
    const o = opt.centres === true ? {} : opt.centres,
      c = Object.assign({}, CENTRES, o),
      r = rngFrom(((q.gSeed | 0) ^ 0x1f83d9ab) >>> 0);
    c.parts = Object.assign({}, CENTRES.parts, o.parts);
    for (const k of ['link', 'farm', 'brink', 'shells']) {
      const u = r();
      if (Array.isArray(c[k])) c[k] = c[k][0] + (c[k][1] - c[k][0]) * u;
    }
    return c;
  }
  const linked = (c, iS, tS, aS, hS) =>
    c.parts.link
      ? Math.pow(
          Math.max(0.05, Math.min(1, iS / Math.max(1e-9, c.arms[0] * tS + c.arms[1] * aS + c.arms[2] * hS))),
          c.link
        )
      : 1;
  const PART_TRIG = m => ({
    leningrad: [['N', 1000]],
    centre: [['C', m]],
    stalingrad: [['S', 0]],
    astrakhan: [
      ['S', 250],
      ['K', 800]
    ],
    northCaucasus: [['K', 700]]
  });
  function gapTo(g, d, mosKm, reb) {
    if (!reb && g.id === 'blackEarth') return Math.max(mosKm - d.C, -d.S);
    const t = reb ? g.trig45 : g.part ? PART_TRIG(mosKm)[g.id] : g.trig;
    if (!t) return Infinity;
    let x = Infinity;
    for (const [a, km] of Array.isArray(t[0]) ? t : [t])
      if (d[a] != null) x = Math.min(x, (g.id === 'moscow' ? mosKm : km) - d[a]);
    return x;
  }
  const homeNew = R => {
    const n = R.reduce((x, g) => x + g.store, 0);
    return {
      e: 1,
      m: null,
      B: null,
      eat: 1,
      so: R.map(g => g.store / n),
      soX: 0,
      ba: null,
      bs: null,
      baX: 0,
      keep: 1,
      cf: 0,
      n: 0,
      need: 1,
      H: null,
      w: null,
      back: 0,
      left: R.map(() => 1),
      got: {}
    };
  };
  function harvest(h, c, R, held, crop) {
    const n = R.reduce((x, g, i) => x + (held[i] ? g.grain : 0), 0),
      old = Math.max(0, h.B || 0);
    h.B = old + 12 * crop;
    const w = old / Math.max(1e-9, h.B);
    h.ba = R.map((g, i) => (held[i] ? ((1 - w) * g.grain) / Math.max(1e-9, n) : 0));
    h.bs = h.ba.map(x => c.state * x);
    h.baX = w;
  }
  const barnsLeft = mon => (((8 - mon) % 12) + 12) % 12 || 12;
  function eatMonth(h, mon) {
    h.eat = h.B / barnsLeft(mon);
    h.B -= h.eat;
  }
  function storesMove(h, c, R, held, gap, cap, kt) {
    R.forEach((g, i) => {
      if (!held[i] || !(gap(g) <= c.near)) return;
      const t = kt * h.so[i] + (h.bs ? (h.B / 12) * c.grainT * h.bs[i] : 0);
      if (!(t > 1e-6)) return;
      const f = Math.min(1 - Math.exp(-1 / c.tau), cap(g) / t);
      h.soX += f * h.so[i];
      h.so[i] *= 1 - f;
      h.left[i] *= 1 - f;
      if (h.bs) {
        const x = f * h.bs[i];
        h.bs[i] -= x;
        h.ba[i] -= x;
        h.baX += x;
      }
    });
  }
  function storesLost(h, i, id) {
    h.got[id] = 1 - h.left[i];
    const a = Math.min(1, h.so[i]);
    h.keep *= 1 - a;
    h.so[i] = 0;
    if (a > 0 && a < 1) {
      for (let j = 0; j < h.so.length; j++) h.so[j] /= 1 - a;
      h.soX /= 1 - a;
    }
    if (h.ba) {
      const b = Math.min(1, h.ba[i]);
      h.B *= 1 - b;
      h.ba[i] = h.bs[i] = 0;
      if (b > 0 && b < 1) {
        for (let j = 0; j < h.ba.length; j++) {
          h.ba[j] /= 1 - b;
          h.bs[j] /= 1 - b;
        }
        h.baX /= 1 - b;
      }
    }
  }
  let HREF = null;
  const REAR0 = (EVEN.quiet[0] + EVEN.quiet[1] + EVEN.districts[0] + EVEN.districts[1]) / 2;
  function margin(c, tt, x) {
    const k = Math.max(0, Math.min(1, (tt + 6.5) / 12)),
      per = j => ((1 - k) * c.y42[j]) / HREF.N42 + (k * c.here * c.y43[j]) / 122;
    return (
      (x.n0 * (per(0) * x.gr + per(1) * x.ind) + per(2) * x.N + x.aid * interpA(c.bought, tt) - c.man * x.F) /
      Math.max(1, x.N - x.F)
    );
  }
  const underArms = (c, men, left, ref) => (men + left) / 1000 + c.rear * (0.5 + (0.5 * men) / ref);
  const westOf = (d, k) => WEST_LANDS.reduce((x, w) => x + (d[w[0]] < w[1] ? w[k] : 0), 0);
  function homeRef() {
    if (HREF) return HREF;
    const real = refPath(),
      men = M.getRef().sMen,
      base = E.REGIONS.reduce((x, g) => x + (g.id === 'centreSouth' ? 0 : g.pop), 0),
      N = real.map(
        r =>
          base +
          E.CENTRE_SOUTH.reduce((x, g) => x + (partLost(g.id, r.d, r.ev, 1080) ? 0 : g.pop), 0) +
          westOf(r.d, 5)
      );
    HREF = { N, men, N42: N.slice(7, 19).reduce((x, y) => x + y, 0) / 12 };
    HREF.m = N.map((n, t) =>
      margin(CENTRES, t - 19, {
        n0: n,
        N: n,
        gr: 1,
        ind: 1,
        aid: 1,
        F: underArms(CENTRES, men[t], REAR0, men[t])
      })
    );
    HREF.low = Math.min(...HREF.m.slice(7, 19));
    return HREF;
  }
  const felt = (c, was, m) => (was == null ? m : was + (m - was) / c.wait);
  const effort = (c, e, m) =>
    m < c.brink ? e * (1 - Math.min(c.most, c.fall * (1 - m / c.brink))) : Math.min(1, e * (1 + c.heal));
  const callUp = (c, e) => Math.max(0, 1 - (1 - e) / c.hold);
  const breadOf = (c, eat, ll, N, F, N0, F0) =>
    N > 0
      ? (((eat + ll * E.LL43.food) / (1 + E.LL43.food)) * (N0 + (c.soldier - 1) * F0)) /
        Math.max(1e-9, N + (c.soldier - 1) * Math.min(F, 0.9 * N))
      : 0;
  const rationOf = (c, eat, ll, F) =>
    Math.min(
      1,
      (((c.first * (c.state * eat + ll * E.LL43.food)) / (1 + E.LL43.food)) *
        (E.REAL43.pop + (c.soldier - 1) * 11.9)) /
        (c.soldier * Math.max(0.1, F))
    );
  const worstBread = c => (c.crop42 + E.LL43.food) / (1 + E.LL43.food),
    breadLeft = (c, x, tt) => x * (tt < 8 ? 1 : 1 / worstBread(c));
  function econ42(q, L, opt, ln) {
    const mosKm = (L && L.moscowKm) || 1080,
      R = regionsParts(q),
      real = refPath();
    const lost = (g, d, ev) =>
      g.part ? partLost(g.id, d, ev, mosKm) : g.id === 'moscow' ? !!ev.Moscow || d.C >= mosKm : fallen(g, d);
    const heldRun = R.map(() => true),
      evacQ = [],
      F0 = q.needShare * E.REAL43.oil;
    const pp0 = opt && opt.people ? ppDraw(q, opt) : null,
      refRun = R.map(() => 0),
      refReal = R.map(() => 0),
      heldReal = R.map(() => true);
    const cq0 = opt && opt.conquest ? cqDraw(q, opt) : null,
      st = cq0 ? { run: cq0.fuelStock, real: cq0.fuelStock, popRun: null, popReal: null } : null;
    const ce = opt && opt.centres ? ceDraw(q, opt) : null,
      H = ce ? { run: homeNew(R), real: homeNew(R) } : null,
      ref = ce ? homeRef() : null,
      aid = L && L.aid === 'll' ? 1 : L && L.aid === 'gold' ? CENTRES.gold : 0;
    const draw = (k, f, pop) => {
      if (!st) return f;
      const pk = k === 'run' ? 'popRun' : 'popReal';
      if (H && ce.parts.stores) {
        st[k] *= H[k].keep;
        H[k].keep = 1;
      } else if (st[pk] != null && pop < st[pk]) st[k] *= 1 - (cq0.stockLost * (st[pk] - pop)) / st[pk];
      st[pk] = pop;
      const d = Math.min(st[k], Math.max(0, 1 - f));
      st[k] -= d;
      return f + d;
    };
    const idOf = id => R.findIndex(g => g.id === id);
    const iA = idOf('astrakhan'),
      iS = idOf('stalingrad'),
      iT = idOf('transcaucasia');
    const sums = (held, t, q0, ref) => {
      let tS = 0,
        aS = 0,
        oS = 0,
        pop = 0,
        pop0 = 0,
        popM = 0,
        gr = 0,
        hS = 0,
        iS = 0;
      R.forEach((g, i) => {
        if (held[i]) {
          tS += g.tanks;
          aS += g.air;
          hS += g.shells;
          iS += g.ind;
          oS += g.oil;
          gr += g.grain;
          pop0 += g.pop;
          pop += g.pop + ref[i];
          popM += g.pop + (pp0 ? pp0.refMen : 1) * ref[i];
        }
      });
      for (const [mi, ts, as, hs, is] of q0)
        if (t >= mi + 5) {
          tS += ts;
          aS += as;
          hS += hs || 0;
          iS += is || 0;
        }
      const deliver = !held[iA] ? q.deliverBaku : !held[iS] ? E.VOLGA_CUT : 1;
      if (held[iT]) oS -= R[iT].oil * (1 - deliver);
      return {
        gr,
        tS,
        aS,
        oS,
        hS,
        iS,
        pop,
        pop0,
        popM,
        fuel: Math.min(F0, q.milShare * E.REAL43.oil * oS) / F0
      };
    };
    return {
      evacQ,
      st,
      pp: pp0,
      refRun,
      heldRun,
      hm: H ? H.run : null,
      month(t, depth, cauc, ev, men) {
        const d = { N: depth.N, C: depth.C, S: depth.S - 1500, K: cauc };
        R.forEach((g, i) => {
          if (heldRun[i] && lost(g, d, ev)) {
            heldRun[i] = false;
            if (H) storesLost(H.run, i, g.id);
            if (pp0) flight(R, heldRun, refRun, i, pp0.flee);
            if (q.evac > 0 && (g.tanks || g.air || (opt && opt.arms && g.shells)))
              evacQ.push([t, g.tanks * q.evac, g.air * q.evac, g.shells * q.evac, g.ind * q.evac]);
          }
        });
        const rr = real[t],
          hb = R.map(g => !lost(g, rr.d, rr.ev));
        if (H)
          R.forEach((g, i) => {
            if (!hb[i] && H.real.so[i] > 0) storesLost(H.real, i, g.id);
          });
        if (pp0)
          R.forEach((g, i) => {
            if (heldReal[i] && !hb[i]) {
              heldReal[i] = false;
              flight(R, heldReal, refReal, i, pp0.flee);
            } else if (!heldReal[i] && hb[i]) heldReal[i] = true;
          });
        const a = sums(heldRun, t, evacQ, refRun),
          b = sums(hb, t, [], refReal);
        a.fuel = draw('run', a.fuel, a.pop0);
        b.fuel = draw('real', b.fuel, b.pop0);
        const w = t <= 6 ? 0.75 : 0.75 * (1 - (t - 6) / 13);
        const popX = a.popM / b.popM;
        if (H) {
          const h = H.run,
            e = ce.parts.brink ? h.e : 1,
            call = callUp(ce, e),
            x = (e * linked(ce, a.iS, a.tS, a.aS, a.hS)) / linked(ce, b.iS, b.tS, b.aS, b.hS),
            mon = (t + 5) % 12,
            W = WON.warCrop,
            crop = (a.gr + W * westOf(d, 2)) / Math.max(1e-9, b.gr + W * westOf(rr.d, 2));
          if (ce.parts.stores && t >= 4) {
            const kt = k => (st ? st[k] : 2) * ce.fuelT + ce.shells * ce.shellT,
              safe = [];
            R.forEach((g, i) => {
              if (heldRun[i] && gapTo(g, d, mosKm) > ce.near) safe.push(...(TOWNN[g.id] || []));
            });
            storesMove(
              h,
              ce,
              R,
              heldRun,
              g => gapTo(g, d, mosKm),
              g =>
                ln ? NL.away(ln.nl, 's', t, TOWNN[g.id] || [], safe) * ce.part * 30 * ce.train : Infinity,
              kt('run')
            );
            storesMove(
              H.real,
              ce,
              R,
              hb,
              g => gapTo(g, rr.d, 1080),
              () => Infinity,
              kt('real')
            );
          }
          h.back += (1 - call) * (w + (1 - w) * popX * e) * (t < 7 ? M.PROD.sMen41 : M.PROD.sMen42);
          if (mon === 8) harvest(h, ce, R, heldRun, crop);
          if (h.B != null) eatMonth(h, mon);
          else h.eat = crop;
          if (t >= 7) {
            const N = a.pop + westOf(d, 5),
              F = underArms(ce, men, REAR0 * Math.min(1, a.pop / b.pop), ref.men[t]);
            h.m =
              margin(ce, t - 19, { n0: ref.N[t], N, gr: h.eat, ind: (a.iS / b.iS) * e, aid, F }) / ref.low;
            h.f =
              t >= 15 && ce.parts.food
                ? breadOf(
                    ce,
                    h.eat,
                    aid === 1 ? 1 : 0,
                    N,
                    F,
                    ref.N[t],
                    underArms(ce, ref.men[t], REAR0, ref.men[t])
                  )
                : null;
            h.w = felt(ce, h.w == null ? ref.m[6] / ref.low : h.w, h.f == null ? h.m : Math.min(h.m, h.f));
            h.e = effort(ce, h.e, h.w);
          }
          return {
            oX: a.oS / Math.max(1e-9, b.oS),
            gr: a.gr,
            tX: (a.tS / b.tS) * x,
            aX: (a.aS / b.aS) * x,
            popX,
            menX: call * (w + (1 - w) * popX * e),
            fuelIdx: a.fuel,
            pop: a.pop,
            hm: { e, m: h.m, f: h.f, eat: h.eat, x, b: ce.brink },
            fight: Math.pow(Math.max(0.02, a.fuel / Math.max(0.02, b.fuel)), q.betaF)
          };
        }
        return {
          oX: a.oS / Math.max(1e-9, b.oS),
          gr: a.gr,
          tX: a.tS / b.tS,
          aX: a.aS / b.aS,
          popX,
          menX: w + (1 - w) * popX,
          fuelIdx: a.fuel,
          pop: a.pop,
          fight: Math.pow(Math.max(0.02, a.fuel / Math.max(0.02, b.fuel)), q.betaF)
        };
      }
    };
  }
  const PEOPLE = { w: 57.1 / 122, milX: 11.9 / 6.1, civ0: (57.1 - 11.9) / 122, refMen: 0.5 };
  function ppDraw(q, opt) {
    const r = rngFrom(((q.gSeed | 0) ^ 0x7f4a7c15) >>> 0);
    const c = Object.assign(
      { flee: U(r, 0.15, 0.28), gammaL: U(r, 0.4, 0.7), deltaL: U(r, 0.4, 0.7) },
      PEOPLE
    );
    return Object.assign(c, (opt && opt.pp) || {});
  }
  function flight(R, held, ref, i, flee) {
    const moving = flee * (R[i].pop + ref[i]);
    R[i].stuck = (1 - flee) * ref[i];
    ref[i] = 0;
    let tot = 0;
    R.forEach((g, j) => {
      if (held[j]) tot += g.pop;
    });
    if (tot <= 0) return 0;
    R.forEach((g, j) => {
      if (held[j]) ref[j] += (moving * g.pop) / tot;
    });
    return moving;
  }
  const fallen = (g, depth) =>
    g.trig &&
    (Array.isArray(g.trig[0]) ? g.trig : [g.trig]).some(([a, km]) => depth[a] != null && depth[a] >= km);

  const LOSS = { gT: 4.09, gA: 2.04, sT: 0.94, sA: 0.62 };
  const F_NET = 0.4538;

  function run43(base, q, opt) {
    if (opt.v1)
      opt = Object.assign({}, opt, {
        fixedFlows: true,
        logistics: false,
        v1Rail: true,
        lossRule: 'v1',
        v1Net: true,
        v1Rules: true
      });
    const scen = opt.scenario;
    const nT = opt.months || 24;
    const R44x = Object.assign({}, R44, opt.r44 || {});
    const gprisK = opt.gprisK != null ? opt.gprisK : GPRIS_K,
      gprisAdv = opt.gprisAdv != null ? opt.gprisAdv : GPRIS_ADV;
    const e = base.end42;
    const FX = scen && opt.mend ? Object.assign({}, MEND, opt.fx || {}) : {};
    const fo = scen && opt.fortune ? foDraw(q, opt) : null;
    const axes = scen ? ['N', 'C', 'S', 'K'] : ['N', 'C', 'S'];
    const depth = {},
      rail = {},
      sRail = {},
      stock = {};
    const wW = opt.west != null ? opt.west : scen ? 0 : 1;
    const mob = opt.mob != null ? opt.mob : scen ? 0.5 : 1;
    const qG = Object.assign(GM.sampleG(GM.rngFrom(q.gSeed)), opt.gq || {});
    const gfull = !!scen && !!opt.gfull,
      gOpt = { west: wW, mob, full: gfull, arm: opt.armMob, soon: opt.soon };
    const ev = scen && opt.even ? evDraw(q, opt) : null,
      evP = ev ? ev.parts : {},
      wx2 = ev ? ev.winter : 0.7;
    if (evP.peace44) gOpt.p44 = true;
    const gS = GM.runG(qG, gOpt),
      gR = GM.runG(qG, { west: 1, mob: 1 });
    if (evP.phase && opt.german !== 'model' && wW < 1) {
      const gW = GM.runG(qG, Object.assign({}, gOpt, { west: 1 })),
        gone = gS.months[18].wl,
        KEYS = [
          'Wtot',
          'W',
          'wl',
          'ww',
          'armsEast',
          'savings',
          'mobDiff',
          'extraMen',
          'A',
          'armyRatio',
          'airRatio',
          'tanksProd',
          'tanksEast',
          'airProd',
          'airEast',
          'fuelEast',
          'lorry',
          'lorryBack',
          'milSh'
        ];
      gS.months = gS.months.map((m, t) => {
        const f = Math.max(0, Math.min(1, (t - 18) / ev.months)),
          o = Object.assign({}, m);
        for (const k of KEYS) o[k] = (1 - f) * gW.months[t][k] + f * m[k];
        for (const k of ['Wtot', 'wl', 'extraMen']) o[k] -= f * gone;
        return o;
      });
    }
    const y5 = t => (evP.y45 && t >= 24 && wW > 0 ? 1 + wW * (ev.y45 - 1) : 1);
    const T0 = 19;
    const arm43 = gR.months.slice(19, 31).reduce((x, m) => x + m.A * m.sh.army, 0) / 12;
    const fuel43 = gfull ? gR.months.slice(19, 31).reduce((x, m) => x + m.fuelEast, 0) / 12 : 1;
    const gLast = gS.months.length - 1;
    const gm = t => gS.months[Math.min(T0 + t, gLast)],
      gr = t => gR.months[Math.min(T0 + t, gLast)];
    const fuelMan = (t, fuelEast) => {
      const er = GM.eastReal(T0 + t, null),
        menRatio = (er + gm(t).extraMen) / er;
      return Math.max(0.3, (fuelEast != null ? fuelEast : gm(t).fuelEast) / gr(t).fuelEast / menRatio);
    };
    const lorryOf = (t, fuelEast) => {
      const er = GM.eastReal(T0 + t, null),
        menRatio = (er + gm(t).extraMen) / er;
      const fuelPerMan = (fuelEast != null ? fuelEast : gm(t).fuelEast) / gr(t).fuelEast / menRatio;
      return Math.pow(gm(t).lorry, 0.5) * Math.pow(Math.max(0.3, fuelPerMan), 0.3);
    };
    let off0;
    if (!opt.v1Rail && base.lorryIdx42 != null) off0 = 310 * base.lorryIdx42 * 0.45;
    else if (!opt.v1Rail && base.p && base.L) {
      const L = base.L,
        p = base.p,
        f42 = L.fuel42 != null ? L.fuel42 : L.fuel,
        f0 = Math.max(1, L.fuel);
      const fuel42 = f42 > f0 ? f0 + (f42 - f0) * (p.oil42 != null ? p.oil42 : 1) : f42;
      off0 =
        310 * Math.pow(Math.pow(L.lorries, 0.5) * Math.pow(Math.max(0.05, fuel42), 0.3), p.lorryE) * 0.45;
    } else off0 = 310 * (scen ? 1.1 : 1.0);
    const kmBase = scen ? { N: 0, C: 0, S: 1500, K: 1000 } : { N: 0, C: 0, S: 0 };
    for (const a of ['N', 'C']) {
      depth[a] = e.depth[a];
      rail[a] = e.reach[a] - off0;
    }
    if (scen) {
      depth.S = e.depth.S >= 1500 ? 0 : e.depth.S - 1500;
      rail.S = Math.min(depth.S - 50, e.reach.S - off0 - 1500 - 250);
      depth.K = e.cauc;
      rail.K = depth.K - 300;
    } else {
      depth.S = e.depth.S;
      rail.S = e.reach.S - (opt.v1Rail ? 310 : off0);
    }
    const start = Object.assign({}, depth);
    for (const a of axes) sRail[a] = depth[a] + 50;
    let G = e.gMen,
      Gt = e.gTanks,
      Ga = e.gAir,
      S = e.sMen,
      St = e.sTanks,
      Sa = e.sAir;
    if (scen && opt.startAdj)
      G += gS.months[T0 - 1].extraMen - GM.runG(qG, { west: wW, mob: 0.48 }).months[T0 - 1].extraMen;
    let SK = scen ? 300 : 0;
    const hand = !!scen && opt.handover === 'run';
    const ground = !!opt.ground;
    const moves = !!opt.moves;
    const quality = !!opt.quality && !!base.xp42 && !!base.p;
    const QL = Object.assign({}, QUAL, opt.ql || {}),
      qr = quality && !opt.qRefRun ? (opt.arms ? armRef(opt) : qRef(opt.ql)) : null;
    let ge00 = null,
      s00 = null;
    let XQ = quality ? { S: Object.assign({}, base.xp42.S), G: Object.assign({}, base.xp42.G) } : null;
    const q0 = quality ? { S: qOf(refXp().S, base.p), G: qOf(refXp().G, base.p) } : null;
    let quS = quality ? qOf(XQ.S, base.p) / q0.S : 1,
      quG = quality ? qOf(XQ.G, base.p) / q0.G : 1;
    const PG = Object.assign({}, PRI_G, opt.gPri || {}),
      PS = Object.assign({}, PRI_S, opt.sPri || {}),
      MV = Object.assign({}, MOVES, opt.mv || {});
    let gDyn = null,
      sDyn = null,
      kFloor = null;
    const lastEa = {},
      lastRoom = {};
    const am = opt.arms ? amDraw(q, opt) : null,
      arows = am && qr && qr.rows ? qr.rows : null,
      amP = am ? am.parts : {};
    let StF = 0,
      SaF = 0,
      fr41 = null,
      amR = null,
      amPop = null;
    if (am) {
      fr41 = front41(base.months, am);
      Sa = fr41.w[fr41.w.length - 1];
      StF = Math.min(St, fr41.t[fr41.t.length - 1]);
      SaF = Math.min(Sa, fr41.a[fr41.a.length - 1]);
    }
    const ev42 = base.events || {},
      mosKm = (hand && base.L && base.L.moscowKm) || 1080;
    const PART_LOST = Object.fromEntries(
      E.CENTRE_SOUTH.map(g => [g.id, d => partLost(g.id, d, ev42, mosKm)])
    );
    let cutOff = !hand,
      cutT = null,
      relieved = false;
    let garrisonMen = 0,
      meanAdv = 0,
      G44 = null;
    const share43 =
      opt.gShare || (scen ? { N: 0.24, C: 0.38, S: 0.3, K: 0.08 } : { N: 0.23, C: 0.34, S: 0.43 });
    const share44 = opt.gShare44 || (scen ? GSHARE44 : share43);
    let rebased45 = false;
    const ww = !!scen && !!opt.westward,
      WW = Object.assign({}, WESTWARD, opt.ww || {}),
      GS = ww ? GROUND.scenarioW : GROUND.scenario;
    let rnLast = ww ? (q.edge0 * (G + 0.6 * 900)) / Math.max(1, S) : null;
    const sOf = gs => {
      if (opt.sShare) return opt.sShare;
      if (rebased45 || !cutOff) {
        const tot = gs.N + gs.C + gs.S + gs.K;
        return { N: gs.N / tot, C: gs.C / tot, S: gs.S / tot, K: gs.K / tot };
      }
      const gMain = gs.N + gs.C + gs.S;
      return { N: gs.N / gMain, C: gs.C / gMain, S: gs.S / gMain };
    };
    const R = hand ? regionsParts(q) : regions(q);
    if (hand) {
      for (const g of R) if (g.part) g.lostIf = PART_LOST[g.id];
      const mo = R.find(g => g.id === 'moscow');
      mo.trig = ['C', mosKm];
      if (ev42.Moscow) mo.lostIf = () => true;
    }
    const held = R.map(g => {
      if (!scen) return true;
      if (g.id === 'centreSouth') return false;
      if (g.lostIf) return !g.lostIf(depth);
      if (!g.trig) return true;
      return !fallen(g, depth);
    });
    const heldId = id => {
      const i = R.findIndex(g => g.id === id);
      return i >= 0 && held[i];
    };
    if (hand) {
      cutOff = !heldId('astrakhan') || !heldId('northCaucasus');
      if (!cutOff) {
        if (!FX.sk) S += SK;
        SK = 0;
      }
    }
    const aw = scen && opt.air ? awDraw(q, opt) : null;
    let awR = null;
    const al = scen && opt.ally ? alDraw(q, opt) : null;
    let alR = null;
    const sp = scen && opt.spring ? Object.assign({}, SPRING, opt.spring === true ? {} : opt.spring) : null;
    const ro = scen && opt.rout ? roDraw(q, opt) : null;
    const wi = scen && opt.winter ? Object.assign({}, WINTER, opt.winter === true ? {} : opt.winter) : null;
    const wt = scen && opt.water ? wtDraw(q, opt) : null;
    let wtR = null,
      wmR = null;
    const bk = scen && opt.baku ? Object.assign({}, BAKU, opt.baku === true ? {} : opt.baku) : null,
      bkP = bk ? Object.assign({}, BAKU.parts, bk.parts) : {};
    if (bk && Array.isArray(bk.more))
      bk.more = bk.more[0] + (bk.more[1] - bk.more[0]) * rngFrom(((q.gSeed | 0) ^ 0x5a3c9e17) >>> 0)();
    if (bk && Array.isArray(bk.east))
      bk.east = bk.east[0] + (bk.east[1] - bk.east[0]) * rngFrom(((q.gSeed | 0) ^ 0x2c1b3c6d) >>> 0)();
    let bakuT = null;
    if (FX.sk && cutOff) {
      SK = bkP.force ? bk.force * S : Math.min(SK, S / 12);
      S -= SK;
    }
    const evacQ = [];
    if (hand && base.ec42)
      for (const [t42, ts, as, hs, is] of base.ec42.evacQ)
        evacQ.push([t42 - 19, ts, as, null, false, hs || 0, is || 0]);
    const out = { months: [], events: {}, pris: 0, sCas: 0, gCas: 0, gPris: 0 };
    if (hand) out.hand = { held: E.CENTRE_SOUTH.map(g => g.id).filter(heldId), cutOff };
    const EVS =
      scen && opt.rebaseEvents
        ? Object.fromEntries(
            Object.keys(EVENTS.scenario).map(a => [
              a,
              ((FX.dates ? LATE42M : LATE42)[a] || []).filter(x => !ev42[x[0]]).concat(EVENTS.scenario[a])
            ])
          )
        : null;
    if (FX.dates && EVS) {
      EVS.C = EVS.C.map(x => (x[0] === 'Moscow' ? ['Moscow', mosKm] : x)).filter(
        x => !(x[0] === 'Moscow' && ev42.Moscow)
      );
      const bm = base.months || [],
        of = { N: b => b.depth.N, C: b => b.depth.C, S: b => b.depth.S - 1500, K: b => b.cauc };
      for (const a in EVS)
        for (const [name, km] of EVS[a]) {
          if (ev42[name] || start[a] < km) continue;
          for (let i = 0; i < bm.length; i++) {
            const d1 = of[a](bm[i]),
              d0 = i ? of[a](bm[i - 1]) : 0;
            if (d0 < km && d1 >= km) {
              out.events[name] =
                bm[i].m +
                '-' +
                String(Math.max(1, Math.min(28, Math.round((28 * (km - d0)) / (d1 - d0))))).padStart(2, '0');
              break;
            }
          }
        }
    }
    const mp = scen && opt.manpower ? mpDraw(q, opt) : null;
    let mpS = null,
      mpG = null,
      lastCall = 20;
    const cq = scen && opt.conquest ? cqDraw(q, opt) : null;
    const wn =
      scen && opt.won
        ? (c =>
            Object.assign(
              { yield: c.grainYield, lag: c.oilLag, ramp: c.oilRamp, ceil: c.oilCeil },
              WON,
              opt.wn || {}
            ))(cq || cqDraw(q, opt))
        : null;
    const WL = wn
      ? WEST_LANDS.map(([a, km, grain, name, real, pop]) => ({
          a,
          km,
          grain: grain * wn.warCrop,
          name,
          real,
          pop,
          occ: start[a] >= km,
          wonAt: null
        }))
      : null;
    const wl0 = WL ? WL.filter(w => w.occ) : null;
    const harvested = (from, t) => {
      let h = from + 3;
      while (((h % 12) + 12) % 12 !== 7) h++;
      return t > h;
    };
    const placeLost = (g, d) =>
      rebased45
        ? g.trig45
          ? fallen({ trig: g.trig45 }, d)
          : true
        : g.id === 'leningrad'
          ? d.N >= 850
          : g.part
            ? partLost(g.id, d, {}, mosKm)
            : g.trig
              ? fallen(g, d)
              : true;
    const wonId = id => {
      const g = R.find(x => x.id === id);
      return !!g && g.wonAt != null;
    };
    let wonG = 0,
      wonW = 0,
      foodLoss = 0;
    const dd = scen && opt.drawdown ? Object.assign({}, DRAWDOWN, opt.dd || {}) : null;
    let ddCap = Infinity,
      ddRef = null,
      ddR = null,
      ddFront = null;
    const rt = scen && opt.retreat ? rtDraw(q, opt) : null;
    const pu = scen && opt.pursuit ? puDraw(q, opt) : null;
    const rl = scen && opt.rails ? rlDraw(q, qG, opt) : null,
      railAge = {};
    const sx =
      scen && opt.sixth && base.uranus && !base.uranus.breakthrough
        ? Object.assign({}, SIXTH, opt.sx || {})
        : null;
    let sxHit = false;
    const fl = scen && opt.flank ? flDraw(q, opt) : null,
      sl = scen && opt.sline ? slDraw(q, opt) : null,
      sAge = {};
    if (am && sl && !(opt.sl && opt.sl.from != null)) sl.from = am.lines;
    const NEXT = { N: ['C'], C: ['N', 'S'], S: ['C'] },
      kmF = a => depth[a] + (a === 'S' ? 1500 : 0);
    const pp = scen && opt.people ? ppDraw(q, opt) : null,
      refg = R.map(() => 0);
    let fled = 0;
    if (pp) {
      const e2 = base.ec42 && base.ec42.refRun && base.ec42.refRun.length === R.length ? base.ec42 : null;
      if (e2)
        R.forEach((g, i) => {
          if (held[i]) refg[i] = e2.refRun[i] || 0;
        });
      R.forEach((g, i) => {
        if (!held[i] && (!e2 || e2.heldRun[i])) fled += flight(R, held, refg, i, pp.flee);
      });
    }
    const ce = scen && opt.centres ? ceDraw(q, opt) : null,
      hm = ce ? homeNew(R) : null,
      homeLow = ce ? homeRef().low : 1,
      aidX = !base.L ? 0 : base.L.aid === 'gold' ? CENTRES.gold : 0;
    if (hm) {
      const h0 = base.ec42 && base.ec42.hm && base.ec42.hm.so.length === R.length ? base.ec42.hm : null;
      if (h0) {
        Object.assign(hm, h0, {
          so: h0.so.slice(),
          ba: h0.ba && h0.ba.slice(),
          bs: h0.bs && h0.bs.slice(),
          left: h0.left.slice(),
          got: Object.assign({}, h0.got)
        });
        R.forEach((g, i) => {
          if (!held[i] && base.ec42.heldRun[i]) storesLost(hm, i, g.id);
        });
      } else
        R.forEach((g, i) => {
          if (!held[i]) storesLost(hm, i, g.id);
        });
      if (hm.B == null) {
        harvest(
          hm,
          ce,
          R,
          held,
          R.reduce((x, g, i) => x + (held[i] ? g.grain : 0), 0)
        );
        hm.B *= 8 / 12;
      }
      hm.H = ce.shells;
    }
    const mn =
      scen && opt.men
        ? {
            c: mnDraw(q, opt),
            S: 1,
            G: 1,
            taken: 0,
            came: 0,
            pop: null,
            gone: 0,
            perm: (base.months || []).reduce((x, m) => x + (m.pris || 0) + 0.55 * (m.sKw || 0), 0),
            ref: 0
          }
        : null;
    if (mn) mn.ref = goneRef();
    let cqS = null,
      cqM = null,
      e41F = null,
      e41R = null;
    if (cq) {
      const mE = k => mo42(ev42[k]),
        later = (a, b) => (a == null || b == null ? null : Math.max(a, b));
      const at0 = {
        moscow: mE('Moscow'),
        centre: mE('Moscow'),
        leningrad: mE('Leningrad'),
        stalingrad: mE('StalingradFalls') != null ? mE('StalingradFalls') : mE('VolgaReached'),
        astrakhan: mE('Astrakhan'),
        northCaucasus: mE('Grozny'),
        blackEarth: later(mE('Moscow'), mE('VolgaReached'))
      };
      R.forEach((g, i) => {
        if (!held[i]) g.capAt = at0[g.id] != null ? at0[g.id] : -3;
      });
      cqS = {
        workers: 0,
        pop: null,
        fStock: base.ec42 && base.ec42.st ? base.ec42.st.run : cq.fuelStock,
        field: { Maikop: mE('Maikop'), Grozny: mE('Grozny'), Baku: mE('Baku') }
      };
      e41F = Object.assign({}, cqS.field);
    }
    const ll = !scen || (!!opt.aid43 && !!base.L && base.L.aid === 'll');
    const F0 = q.needShare * E.REAL43.oil + (scen ? 0 : E.LL43.fuel);
    const tcIdx = R.findIndex(g => g.id === 'transcaucasia'),
      refg0oil = R[tcIdx] ? R[tcIdx].oil : 0;
    const newRules = !opt.v1Rules;
    const cp = scen && opt.campaign ? campDraw(q, opt) : null,
      cs = cp ? campStart(base, cp) : null;
    let vG = {},
      vS = {};
    let over = false,
      wWay = 0;
    const evR = evP.rear
      ? { quiet: ev.quiet + ev.held * ((base.L && base.L.farEastHeld) || 0), districts: null, pop: null }
      : null;
    const st = scen && opt.strain ? stDraw(q, opt) : null,
      stP = st ? st.parts : {},
      ran = {},
      hold = {},
      fallAt = {},
      theirs = {};
    let path = {};
    const townsOf = a => (stP.towns && !rebased45 ? st.size[a] || [] : []),
      kmOfTown = (n, km) => (n === 'Moscow' ? mosKm : km);
    if (stP.towns)
      for (const a in st.size)
        for (const [n, k] of st.size[a])
          theirs[n] = depth[a] >= kmOfTown(n, k) || (!!ev42[n] && depth[a] >= kmOfTown(n, k) - 60);
    const allies0 = evP.phase && base.uranus && base.uranus.breakthrough ? ev.allies : null;
    const nl = scen && opt.net ? (base.ln ? base.ln.nl : netStart(q, rl)) : null,
      hb = !!nl && !!opt.hubs,
      lines = { g: null, s: null, k: {} };
    let nb = null,
      ns = null;
    const pl =
        nl && opt.pool
          ? {
              g: { E: LORRIES.start.g[0] * gm(0).lorry, F: 0 },
              s: { E: 0, F: 0 },
              L: { g: {}, s: {} },
              R: { g: {}, s: {} },
              C: { g: 0, s: 0 },
              took: 0,
              x: null
            }
          : null,
      PO = NL.POOL;
    if (pl) {
      const r = rngFrom(((q.gSeed | 0) ^ 0x1c8e5b27) >>> 0),
        u = ([a, b]) => a + (b - a) * r(),
        d = LORRIES.draw;
      pl.x = { g: { lift: u(d.lift), wear: u(d.wear) }, s: { lift: u(d.lift), wear: u(d.wear) } };
    }
    if (pl) {
      const own = ((1 - 22 / 404.553) * 404.553 * LORRIES.load[0]) / LORRIES.lift;
      pl.g.F = LORRIES.start.g[1] * pl.g.E;
      pl.s.E =
        (own + (base.L && base.L.aid === 'll' ? (22 * LORRIES.load[1]) / LORRIES.lift : 0)) *
        Math.min(1.2, base.months[18].sMen / LORRIES.s43);
      pl.s.F = LORRIES.start.s * pl.s.E;
    }
    let rx = {};
    const roadX = (a, fresh, second) =>
      (rx[a] || 1) *
      fresh *
      second *
      Math.pow(qG.stockGain, 1 - wW) *
      (rebased45 && a === 'C' ? 0.4 : 1) *
      (cqM ? 1 - cqM.cut[a] : 1);
    if (nl) {
      out.net = [];
      const LG = GM.DATA.log;
      base.months.forEach((bm, i) => {
        const f = NET.first[bm.m.slice(0, 4)],
          g = { ...f.g },
          s = { ...f.s },
          wm = ['12', '01', '02'].includes(bm.m.slice(5)) ? LG.winterMen : 1,
          mud = GM.MUD.has(bm.m),
          need = {},
          lim = {},
          red = {};
        if (bm.cauc > 0)
          for (const x of [g, s]) {
            x.S -= NET.first.cauc;
            x.K = NET.first.cauc;
          }
        for (const a in g) {
          need[a] = (g[a] * (bm.gMen * LG.qm * wm + bm.gTanks * LG.qt + bm.gAir * LG.qa)) / 100;
          red[a] = (NL.ARMY.red * s[a] * bm.sMen) / 100;
          lim[a] = GM.supplyStep(
            {
              capOnly: true,
              t: i,
              m: bm.m,
              a,
              railKm: a === 'K' ? 1000 + bm.cauc : bm.depth[a],
              scen: false,
              gamma: rl ? rl.g : null,
              kRoad: rl && rl.K[a] != null ? rl.K[a] : null,
              capX: roadX(a, 1, 1)
            },
            qG
          );
        }
        out.net.push({ need, lim, red, cut: null, far: [LG.lorryRange * (mud ? LG.lorryMud : 1), 150] });
        if (!base.ln) netWork(nl, bm, i);
      });
      if (base.ln) {
        base.ln.upTo(base.months, base.months.length - 1);
        out.lines41 = base.ln.F;
        base.ln = null;
      }
      NL.beyondHere(nl);
    }
    for (let t = 0; t < nT; t++) {
      const m = MONTHS[t],
        y44 = t >= 12,
        y45 = t >= 24,
        d0 = { N: depth.N, C: depth.C, S: depth.S, K: depth.K },
        spr = sp ? a => springOpen(sp, q, a, d0[a], 1943 + Math.floor(t / 12), rebased45) : null,
        wnt = wi
          ? (a, drawn) => Math.min(drawn, springDay(wi.at, a, d0[a], 1943 + Math.floor(t / 12), rebased45))
          : null;
      if (over) {
        out.months.push(
          Object.assign({}, out.months[t - 1], {
            m,
            over: true,
            move: 0,
            sBreak: 0,
            sCas: 0,
            gCas: 0,
            gPris: 0,
            pris: 0,
            reinfS: 0,
            replG: 0
          })
        );
        continue;
      }
      if (FX.reb && t >= 24 && !rebased45 && depth.C >= 3820) {
        const s1 = 2570 + depth.C - 3820;
        if (s1 > depth.S) {
          for (const [name, km] of (EVS || EVENTS.scenario).S)
            if (km <= s1 && !out.events[name] && !ev42[name]) out.events[name] = `${m}-01`;
          depth.S = s1;
          rail.S = Math.max(rail.S, 2570 + rail.C - 3820);
          sRail.S = Math.max(sRail.S, s1 + 30);
          stock.S = stock.C;
        }
      }
      if (scen && (FX.reb ? t >= 24 && !rebased45 : t === 24) && !opt.no45 && depth.S >= 2300) {
        rebased45 = true;
        R.forEach((g, i) => {
          if (held[i] && g.id !== 'eastRest') {
            held[i] = false;
            if (hm) storesLost(hm, i, g.id);
            if (pp) fled += flight(R, held, refg, i, pp.flee);
          }
        });
        const ri = R.findIndex(g => g.id === 'eastRest'),
          rest = R[ri];
        const parts = E.REST45.map(g =>
          Object.assign(
            {},
            g,
            Object.fromEntries(
              ['tanks', 'air', 'oil', 'grain', 'shells', 'ind', 'store', 'pop'].map(c => [
                c,
                (rest[c] * g[c]) / E.REST45.reduce((s, x) => s + x[c], 0) || 0
              ])
            )
          )
        );
        {
          const r0 = refg[ri] || 0,
            p0 = parts.reduce((x, g) => x + g.pop, 0);
          refg.splice(ri, 1, ...parts.map(g => (p0 > 0 ? (r0 * g.pop) / p0 : 0)));
        }
        if (hm) {
          const cut = (v, k) => {
            const p0 = parts.reduce((x, g) => x + g[k], 0);
            v.splice(ri, 1, ...parts.map(g => (p0 > 0 ? (v[ri] * g[k]) / p0 : 0)));
          };
          cut(hm.so, 'store');
          hm.left.splice(ri, 1, ...parts.map(() => hm.left[ri]));
          if (hm.ba) {
            cut(hm.ba, 'grain');
            cut(hm.bs, 'grain');
          }
        }
        R.splice(ri, 1, ...parts);
        held.splice(ri, 1, ...parts.map(() => held[ri]));
        for (const a of ['C', 'K']) {
          depth[a] = 0;
          rail[a] = -80;
          start[a] = 0;
          sRail[a] = 50;
          stock[a] = null;
          delete ran[a];
          if (cs) {
            if (opt.hubs && a === 'C')
              for (const x of ['g', 's']) {
                const p = cs.put[x];
                cs.put[x] = { C: (p.N || 0) + (p.C || 0), S: p.S || 0 };
              }
            campRoad(cs, a, !!opt.hubs);
          }
        }
        kmBase.C = 3800;
        kmBase.K = 2780;
        if (scen) out.events['Axes re-based (1945)'] = `${m}-01`;
        if (opt.rebaseEvents)
          for (const ax of ['C', 'K'])
            for (const [name] of (FX.dates && EVS ? EVS : EVENTS.scenario)[ax])
              if (!out.events[name] && !ev42[name]) out.events[name] = `${m}-01`;
      }
      if (scen && rebased45 && opt.japan45 != null && t === opt.japan45) {
        const fi = R.findIndex(g => g.id === 'farEast');
        if (fi >= 0 && held[fi]) {
          held[fi] = false;
          if (hm) storesLost(hm, fi, 'farEast');
          out.events['Japan takes the Far East'] = `${m}-01`;
        }
      }
      if (FX.relief && cutOff && !rebased45 && depth.S < -RELIEF_KM) {
        S += SK;
        SK = 0;
        cutOff = false;
        cutT = null;
        relieved = true;
        kFloor = null;
      }
      if (relieved && depth.S >= 0) relieved = false;
      let gShare = rebased45 ? GSHARE45 : y44 ? share44 : share43;
      if (FX.cauc && y44 && !rebased45 && held[tcIdx]) {
        const f = (1 - share43.K) / (1 - share44.K);
        gShare = { N: share44.N * f, C: share44.C * f, S: share44.S * f, K: share43.K };
      }
      if (ww && !rebased45 && !opt.gShare && rnLast != null && rnLast < WW.hi) {
        const w = Math.max(0, (rnLast - WW.lo) / (WW.hi - WW.lo));
        gShare = Object.fromEntries(Object.keys(gShare).map(a => [a, w * gShare[a] + (1 - w) * WW.real[a]]));
      }
      let sShare = sOf(gShare);
      if (moves) {
        const sKeys = Object.keys(sShare),
          keys =
            scen && !rebased45 && cutOff && held[tcIdx] && !sKeys.includes('K') ? sKeys.concat('K') : sKeys;
        const bsum = keys.reduce((x, a) => x + gShare[a], 0),
          baseN = Object.fromEntries(keys.map(a => [a, gShare[a] / bsum]));
        const ssum = sKeys.reduce((x, a) => x + gShare[a], 0),
          baseS = Object.fromEntries(sKeys.map(a => [a, gShare[a] / ssum]));
        const worthOf = (g, w) =>
          (w.arms * (g.tanks + g.air)) / 2 +
          w.oil * g.oil +
          w.grain * g.grain +
          (w.people * g.pop) / 122 +
          (g.id === 'moscow' ? 0.1 * w.capital : 0);
        const att = {};
        for (const a of keys)
          att[a] = (lastEa[a] != null ? lastEa[a] : ww ? rnLast * (WINTER2[m] ? wx2 : 1) : 1) >= 1;
        const inPlay = (a, w) => {
          let v = 0;
          if (ww && !att[a]) {
            const dF = depth[a] + kmBase[a];
            if (!rebased45)
              for (const [km, val] of WEST[a] || []) {
                const d = dF - km;
                if (d > 0 && d <= 600) v += WW.worthX * val * (1 - d / 900);
              }
            R.forEach((g, i) => {
              if (held[i] || g.wonAt != null) return;
              const tr = rebased45 ? g.trig45 : g.part ? PART_AT[g.id] : g.trig;
              if (!tr) return;
              const hit = (Array.isArray(tr[0]) ? tr : [tr]).find(x => x[0] === a);
              if (!hit) return;
              const d = depth[a] - hit[1];
              if (d > 0 && d <= 600) v += worthOf(g, w) * (1 - d / 900);
            });
            return v;
          }
          if (!scen) {
            for (const [km, val] of WEST[a] || []) {
              const d = depth[a] - km;
              if (d > 0 && d <= 600) v += val * (1 - d / 900);
            }
            return v;
          }
          R.forEach((g, i) => {
            if (!held[i] && g.wonAt == null) return;
            const tr = rebased45 ? g.trig45 : g.part ? PART_AT[g.id] : g.trig;
            if (!tr) return;
            const hit = (Array.isArray(tr[0]) ? tr : [tr]).find(x => x[0] === a);
            if (!hit) return;
            const d = hit[1] - depth[a];
            if (d > -50 && d <= 600)
              v += worthOf(g, w) * (held[i] ? 1 : wn.yield) * (1 - Math.max(0, d) / 900);
          });
          return v;
        };
        const Vg = {},
          Vs = {};
        for (const a of keys) {
          Vg[a] = inPlay(a, PG);
          Vs[a] = scen ? inPlay(a, PS) : Vg[a];
        }
        if (cp && t >= cp.from && t < 12 && (cp.plan.g === 'centre' || cp.plan.g === 'south'))
          Vg[cp.plan.g === 'centre' ? 'C' : 'S'] *= cp.favour;
        vG = Vg;
        vS = Vs;
        const mg = Math.max(1e-9, ...keys.map(a => Vg[a])),
          msv = Math.max(1e-9, ...sKeys.map(a => Vs[a]));
        const first = !gDyn;
        if (first) {
          gDyn = Object.assign({}, baseN);
          sDyn = Object.assign({}, baseN);
        }
        for (const a of Object.keys(gDyn)) if (!keys.includes(a)) delete gDyn[a];
        for (const a of keys) if (gDyn[a] == null) gDyn[a] = baseN[a];
        for (const a of sKeys) if (sDyn[a] == null) sDyn[a] = baseS[a];
        const tG = {},
          tS = {};
        for (const a of keys) {
          const gAtt = att[a];
          const tbm = scen ? (rebased45 ? GROUND.after45 : GS) : GROUND.reality,
            bd = ground && tbm[a] ? tbm[a].find(([lo, hi]) => depth[a] >= lo && depth[a] < hi) : null;
          const rm = lastRoom[a] ? (gAtt ? lastRoom[a].g : lastRoom[a].s) : 300;
          const feas =
            (bd ? bd[2] : 1) *
            ((ground ? (rebased45 ? MUDR45 : MUDR)[a][m.slice(5)] || 0 : MUD[m] ? 1 : 0) >= 1 ? 0.6 : 1) *
            Math.max(0.3, Math.min(1, rm / MV.room));
          const inS = baseS[a] != null;
          tG[a] =
            baseN[a] *
            Math.pow(1 + (MV.lg * Vg[a]) / mg, gAtt ? MV.mass : 1) *
            (gAtt || !inS ? feas : Math.pow(sDyn[a] / baseS[a], MV.answer));
          if (inS)
            tS[a] =
              baseS[a] *
              Math.pow(1 + (MV.ls * Vs[a]) / msv, gAtt ? 1 : MV.mass) *
              (gAtt ? Math.pow(gDyn[a] / baseN[a], MV.answer) : feas);
        }
        const sg = keys.reduce((x, a) => x + tG[a], 0),
          ss = sKeys.reduce((x, a) => x + tS[a], 0);
        if (opt.hold)
          for (const T of [tG, tS]) {
            const on = (rebased45 ? keys : ['N', 'C', 'S']).filter(a => T[a] != null),
              all = on.reduce((x, a) => x + T[a], 0),
              plan = on.reduce((x, a) => x + gShare[a], 0);
            for (const a of on) T[a] = (all * gShare[a]) / plan;
          }
        const sh = first ? MV.first : MV.shift;
        for (const a of keys) gDyn[a] += sh * (tG[a] / sg - gDyn[a]);
        for (const a of sKeys) sDyn[a] += sh * (tS[a] / ss - sDyn[a]);
        const gn = keys.reduce((x, a) => x + gDyn[a], 0),
          sn = sKeys.reduce((x, a) => x + sDyn[a], 0);
        gShare = Object.assign({}, gShare);
        sShare = Object.assign({}, sShare);
        for (const a of keys) gShare[a] = (bsum * gDyn[a]) / gn;
        for (const a of sKeys) sShare[a] = sDyn[a] / sn;
      }
      if (scen && t === 24) G44 = G;
      if (dd && ddR != null && (ddR > dd.at || ddRef != null)) {
        if (ddRef == null) {
          ddRef = G;
          ddCap = G;
        }
        const step = ddCap / dd.months,
          keep = ((ddFront * dd.at) / ddR + garrisonMen) / (1 + (0.6 * 900) / ddRef);
        if (ddR > dd.at) ddCap = Math.max(500, keep, ddCap - step);
        else if (ddR < dd.at * dd.back) ddCap = Math.min(ddRef, ddCap + step);
      }
      const ddF = ddRef != null ? Math.min(1, ddCap / ddRef) : 1;
      const stayF =
        scen && opt.gTarget45 != null && t >= 24
          ? (G44 + (opt.gTarget45 - G44) * Math.min(1, (t - 23) / (opt.gDrawMonths || 6))) / G44
          : 1;
      if (FX.west && rnLast != null)
        wWay = Math.max(0, Math.min(1, wWay + (rnLast < WW.lo ? 0.25 : rnLast > WW.hi ? -0.25 : 0)));
      const alliesReal = y44 ? interpA(R44x.allies, t) : 550;
      let A = scen ? (allies0 ? interpA(allies0, t) : 900) * (opt.alliesStay ? 1 : stayF * ddF) : alliesReal;
      if (wWay > 0) A = (1 - wWay) * A + wWay * Math.min(A, alliesReal);
      alR = al ? alSplit(al, t, A, opt.alliesStay ? 1 : stayF * ddF, wWay) : null;
      awR =
        aw && nl && aw.parts.works
          ? awMonth(
              aw,
              R,
              held,
              nl.own,
              Ga,
              arows ? arows[Math.min(t, arows.length - 1)][AR.Ga] : 0,
              +m.slice(5)
            )
          : null;
      wmR =
        wt && aw && nl
          ? wtMines(
              wt,
              aw,
              nl.own,
              Ga,
              arows ? arows[Math.min(t, arows.length - 1)][AR.Ga] : 0,
              +m.slice(5),
              ['astrakhan', 'transcaucasia'].filter(heldId)
            )
          : null;
      const awAt = (awR ? 1 - awR.away : 1) - (wmR ? wmR.away : 0);
      let tS = 0,
        aS = 0,
        hSr = 0,
        oS = 0,
        grS = 0,
        pop = 0,
        pop0 = 0,
        popM = 0,
        iS = 0;
      R.forEach((g, i) => {
        if (held[i]) {
          const u = awR ? 1 - (aw.h[g.id] || 0) : 1;
          tS += g.tanks * u;
          aS += g.air * u;
          hSr += g.shells * u;
          iS += g.ind * u;
          oS += g.oil * (wmR && g.id === 'transcaucasia' ? 1 - wmR.m : 1);
          grS += g.grain;
          pop0 += g.pop;
          pop += g.pop + refg[i];
          popM += g.pop + (pp ? pp.refMen : 1) * refg[i];
        }
      });
      let labT = 1,
        labG = 1,
        labIdx = 1;
      if (mn)
        mn.gone = mn.c.parts.gone
          ? Math.min(0.2 * pop, (Math.max(0, mn.perm - mn.ref) / 1000) * Math.min(1, pop / 150))
          : 0;
      const folk = Math.max(0, pop - (mn ? mn.gone : 0));
      if (pp && folk > 0) {
        const h = Math.max(0, pp.w * folk - (pp.milX * (S + SK)) / 1000),
          full = folk * pp.civ0;
        labIdx = Math.max(0, h - (mn ? (mn.c.skill * mn.taken) / 1000 : 0)) / full;
        labT = Math.pow(Math.max(0.05, Math.min(1, labIdx)), pp.gammaL);
        labG = Math.pow(Math.max(0.05, Math.min(1, h / full)), pp.deltaL);
      }
      for (const [mi, ts, as, , lost, hs, is] of evacQ)
        if (!lost && t >= mi + 5) {
          tS += ts;
          aS += as;
          hSr += hs || 0;
          iS += is || 0;
        }
      const openId = id => heldId(id) || (!!wn && wonId(id));
      const deliver =
        !hand || rebased45 || !openId('astrakhan') ? q.deliverBaku : !openId('stalingrad') ? E.VOLGA_CUT : 1;
      if (scen && held[tcIdx]) oS -= R[tcIdx].oil * (1 - deliver);
      wonG = 0;
      wonW = 0;
      if (wn) {
        R.forEach((g, i) => {
          if (held[i] || g.wonAt == null) return;
          const up = wn.ceil * Math.max(0, Math.min(1, (t - g.wonAt - wn.lag) / wn.ramp)),
            left = 1 - Math.max(0, Math.min(1, q.evac || 0));
          tS += g.tanks * left * up;
          aS += g.air * left * up;
          hSr += g.shells * left * up;
          iS += g.ind * left * up;
          wonW += (g.tanks + g.air) * left * up;
          oS += g.oil * up * (i === tcIdx ? deliver : 1);
          if (harvested(g.wonAt, t)) {
            grS += g.grain * wn.yield;
            wonG += g.grain * wn.yield;
          }
        });
        for (const w of WL)
          if (w.wonAt != null && harvested(w.wonAt, t) && (wn.full || !harvested(w.real, t))) {
            grS += w.grain * wn.yield;
            wonG += w.grain * wn.yield;
          }
      }
      const oilAvail = E.REAL43.oil * oS;
      let way = null,
        wayMin = 1,
        wayL = 1;
      if (stP.ports && (ll || (base.L && base.L.aid === 'gold'))) {
        const pers =
          (wmR ? 1 - wmR.m : 1) *
          (!openId('astrakhan')
            ? held[tcIdx] || wonId('transcaucasia')
              ? st.persia.astrakhan
              : st.persia.baku
            : !openId('stalingrad')
              ? st.persia.volga
              : 1);
        const arct = !openId('archangel') ? 0 : !openId('vologda') ? st.arctic : 1,
          pac = R.some(g => g.id === 'farEast') && !openId('farEast') ? 0 : 1;
        way = Object.fromEntries(
          Object.entries(st.ways).map(([k, w]) => [k, ll ? w[0] * pac + w[1] * pers + w[2] * arct : pac])
        );
        wayMin = way.metals;
        wayL = LORRIES.way[0] * pac + LORRIES.way[1] * pers + LORRIES.way[2] * arct;
      }
      const wOf = k => (way ? way[k] : 1);
      const milFuel = Math.min(F0, q.milShare * oilAvail + (ll ? E.LL43.fuel * wOf('fuel') : 0));
      const fuelIdx = scen ? milFuel / F0 : 1;
      let foodIdx = scen
        ? pop > 0
          ? (E.REAL43.grain * (grS * labG + (ll ? E.LL43.food * wOf('food') : 0))) /
            pop /
            ((E.REAL43.grain * (1 + E.LL43.food)) / E.REAL43.pop)
          : 0
        : 1;
      if (scen && pop <= 0 && !out.events['No territory left']) out.events['No territory left'] = `${m}-01`;
      let hmR = null,
        ration = null;
      if (hm) {
        const e = ce.parts.brink ? hm.e : 1,
          lk = linked(ce, iS, tS, aS, hSr),
          mon = t % 12,
          sr = arows ? arows[Math.min(t, arows.length - 1)][AR.S] : 5800,
          F = underArms(
            ce,
            S + SK,
            evR
              ? evR.quiet +
                  (evR.districts == null
                    ? ((EVEN.districts[0] + EVEN.districts[1]) / 2) * Math.min(1, popM / E.REAL43.pop)
                    : evR.districts)
              : 0,
            sr
          ),
          F0r = underArms(ce, sr, REAR0, sr),
          call = e * callUp(ce, e);
        const civil =
            Math.max(0, oilAvail + (ll ? E.LL43.fuel * wOf('fuel') : 0) - Math.min(milFuel, F0 * hm.need)) /
            (E.REAL43.oil + E.LL43.fuel - F0) /
            Math.max(0.02, (grS + iS) / 2),
          cf = ce.parts.food ? Math.max(0.02, Math.min(1, civil)) : 1;
        if (mon >= 2 && mon <= 7) {
          hm.cf += cf;
          hm.n++;
        }
        labT *= lk * e;
        labG *= e;
        if (mon === 8) {
          harvest(hm, ce, R, held, grS * labG * Math.pow(hm.n ? hm.cf / hm.n : cf, ce.farm));
          hm.cf = 0;
          hm.n = 0;
        }
        eatMonth(hm, mon);
        if (ce.parts.food) ration = rationOf(ce, hm.eat, ll ? wOf('food') : 0, F);
        if (ce.parts.food) foodIdx = breadOf(ce, hm.eat, ll ? wOf('food') : 0, folk, F, E.REAL43.pop, F0r);
        const m =
            pop > 0
              ? margin(ce, t, {
                  n0: E.REAL43.pop,
                  N: folk,
                  gr: hm.eat,
                  ind: iS * e * Math.pow(cf, ce.farm / 2),
                  aid: ll ? wOf('metals') : aidX * wOf('metals'),
                  F
                }) / homeLow
              : 0,
          f = ce.parts.food ? breadLeft(ce, foodIdx, t) : null;
        hmR = { e, lk, cf, eat: hm.eat, m, f, r: ration, call, b: ce.brink, B: hm.B, X: hm.soX };
        hm.m = m;
        hm.f = f;
        hm.w = felt(ce, hm.w, f == null ? m : Math.min(m, f));
        hmR.w = hm.w;
        hm.e = effort(ce, hm.e, hm.w);
      }
      const popIdx = pop / E.REAL43.pop,
        menIdx = popM / E.REAL43.pop;
      const realOut = y44 && newRules ? E.REAL44 : E.REAL43;
      const rr = arows ? arows[Math.min(t, arows.length - 1)] : null;
      let spirit = null;
      if (bkP.spirit) {
        const tcO = held[tcIdx] ? R[tcIdx].oil * deliver : 0,
          stands = held[tcIdx] || (!!wn && wonId('transcaucasia'));
        if (stands) bakuT = null;
        else if (bakuT == null) bakuT = t;
        const b = stands ? 1 : Math.max(0, 1 - (t - bakuT + 1) / bk.lag),
          e = Math.min(1, Math.max(0, oS - tcO) / (1 - refg0oil));
        spirit = Math.min(1, (1 - bk.east) * b + bk.east * e);
        if (spirit > 0.9999) spirit = 1;
      }
      if (am)
        amR = materials(am, t, {
          spirit,
          ll,
          way: wayMin,
          gold: !!base.L && base.L.aid === 'gold',
          aS,
          hSr,
          alu:
            0.88 * (openId('sverdlovsk') ? 1 : 0) +
            0.12 * (R.some(g => g.id === 'kuzbass') && !openId('kuzbass') ? 0 : 1),
          SaF,
          ref: rr
        });
      const prodT =
        (realOut.tanks / 12) * tS * labT * (amR ? amR.mT : 1) +
        (ll ? (am ? am.llT[y44 ? 1 : 0] : E.LL43.tanks) * wOf('tanks') : 0);
      const prodA =
        (realOut.air / 12) * aS * labT * (amR ? amR.mA : 1) +
        (ll ? (am ? am.llA[y44 ? 1 : 0] : E.LL43.air) * wOf('air') : 0);
      const westAir = m >= '1943-07' ? 1 - 0.3 * wW : 1;
      if (cq) {
        let Ptot = 0,
          popLost = 0,
          grainHeld = 0;
        const Pa = { N: 0, C: 0, S: 0, K: 0 };
        R.forEach((g, i) => {
          if (held[i] || g.wonAt != null) return;
          if (g.capAt == null) g.capAt = t;
          const occ = pp ? 1 - pp.flee : 1;
          const stuck = g.stuck || 0;
          popLost += g.pop * occ + stuck;
          const tr = rebased45 && g.trig45 ? g.trig45 : g.part ? PART_AT[g.id] : g.trig,
            hit = tr ? (Array.isArray(tr[0]) ? tr[0] : tr) : null;
          const old = rebased45 && !g.trig45,
            far = !hit || (old && (hit[0] === 'C' || hit[0] === 'K'));
          const behind = far ? 1e9 : depth[hit[0]] - hit[1];
          const sup =
            cq.supportFloor + (1 - cq.supportFloor) * Math.max(0, Math.min(1, 1 - (behind - 300) / 900));
          const P =
            (stuck ? 1 + stuck / (g.pop * occ) : 1) *
            cq.partisanX *
            1000 *
            g.pop *
            occ *
            cq.rho *
            (PCOUNTRY[g.id] != null ? PCOUNTRY[g.id] : 0.5) *
            Math.min(1, Math.max(0, t - g.capAt) / cq.growMonths) *
            sup;
          Ptot += P;
          if (hit && !far) {
            Pa[hit[0]] += P;
            if (old && hit[0] === 'S') {
              Pa.C += P;
              Pa.K += P;
            }
          }
          let h = g.capAt + 3;
          while (((h % 12) + 12) % 12 !== 7) h++;
          if (t > h) grainHeld += g.grain * E.REAL43.grain * cq.grainYield;
        });
        const F = cqS.field,
          tt = Math.min(T0 + t, gLast),
          caucDraw0 = tt >= 31 ? qG.caucOil44 : tt >= 25 ? qG.caucOil43 : 0,
          caucDraw = caucDraw0;
        if (wn && !rebased45) {
          if (F.Baku != null && (held[tcIdx] || R[tcIdx].wonAt != null)) F.Baku = null;
          if (F.Baku == null) {
            if (F.Grozny != null && depth.K < FIELDS[1][2] - wn.margin) F.Grozny = null;
            if (F.Maikop != null && depth.K < FIELDS[0][2] - wn.margin) F.Maikop = null;
          }
        }
        if (!rebased45) {
          if (F.Maikop == null && depth.K >= FIELDS[0][2]) F.Maikop = t;
          if (F.Grozny == null && depth.K >= FIELDS[1][2]) F.Grozny = t;
        }
        if (F.Baku == null && !held[tcIdx] && R[tcIdx].wonAt == null) {
          F.Baku = t;
          if (F.Grozny == null) F.Grozny = t;
          if (F.Maikop == null) F.Maikop = t;
        }
        const cauc = cq.noOil
          ? caucDraw0
          : Math.min(
              cq.oilCap,
              FIELDS.reduce(
                (x, [n, kt]) =>
                  x +
                  (F[n] == null
                    ? 0
                    : kt * cq.oilCeil * Math.max(0, Math.min(1, (t - F[n] - cq.oilLag) / cq.oilRamp))),
                0
              )
            );
        const fuelEast =
          gm(t).fuelEast * y5(t) + (1 - wW) * qG.fuelToEastScen * qG.importMain * (cauc - caucDraw);
        if (hm && ce.parts.stores) {
          cqS.fStock *= hm.keep;
          hm.H *= hm.keep;
          hm.keep = 1;
          const safe = [],
            g0 = g => gapTo(g, depth, mosKm, rebased45);
          R.forEach((g, i) => {
            if (held[i] && g0(g) > ce.near) safe.push(...(TOWNN[g.id] || []));
          });
          storesMove(
            hm,
            ce,
            R,
            held,
            g0,
            g =>
              nl ? NL.away(nl, 's', T0 + t, TOWNN[g.id] || [], safe) * ce.part * 30 * ce.train : Infinity,
            cqS.fStock * ce.fuelT + hm.H * ce.shellT
          );
        } else if (cqS.pop != null && pop0 < cqS.pop)
          cqS.fStock *= 1 - (cq.stockLost * (cqS.pop - pop0)) / cqS.pop;
        cqS.pop = pop0;
        if (!cq.noLabour)
          cqS.workers += Math.max(
            0,
            Math.min(cq.labRate * popLost * 1000, cq.labCeil * popLost * 1000 - cqS.workers)
          );
        const civ = 36000 + (gm(t).Wr - gm(t).W),
          lab = Math.pow((civ + cqS.workers) / civ, qG.labEl);
        const food = cq.noGrain
          ? 0
          : Math.min(1, grainHeld / Math.max(1e-9, ((G + A) * cq.foodPerMan) / 1000));
        foodLoss = 0;
        if (wn && !cq.noGrain) {
          const need = Math.max(1e-9, ((G + A) * cq.foodPerMan) / 1000),
            crop = ws => ws.reduce((x, w) => x + w.grain, 0) * E.REAL43.grain * cq.grainYield;
          foodLoss = Math.max(
            0,
            Math.min(1, crop(wn.full ? wl0 : wl0.filter(w => t < w.real)) / need) -
              Math.min(1, crop(wl0.filter(w => w.occ)) / need)
          );
        }
        cqM = {
          P: Ptot,
          Pa,
          cut: Object.fromEntries(
            Object.keys(Pa).map(a => [a, Math.min(cq.cutMax, (cq.railCut * Pa[a]) / 100)])
          ),
          tie: cq.tie * Ptot,
          cauc,
          fuelEast,
          workers: cqS.workers,
          lab,
          grainHeld,
          food,
          menFood: (1 - cq.foodSave * food) * (1 + cq.foodSave * foodLoss),
          popLost
        };
      }
      const lorryIdx = opt.fixedFlows ? (scen ? 1.1 : 1.0) : lorryOf(t, cqM ? cqM.fuelEast : null);
      const Gm = G + 0.6 * A,
        Sm = S;
      if (alR) alFront(al, alR, Gm, S, garrisonMen);
      const garr = alR ? garrisonMen - alR.free : garrisonMen,
        Sbal = alR ? Sm / alR.fx : Sm;
      let gPhi = 1,
        gFuelX = 1,
        gArms = 1;
      if (gfull) {
        const n43 = GM.DATA.need43,
          fuelE = cqM ? cqM.fuelEast : gm(t).fuelEast;
        const need = (n43.w[0] * G) / n43.G + (n43.w[1] * Gt) / n43.Gt + (n43.w[2] * Ga * westAir) / n43.Ga;
        gPhi = fuelE / fuel43 / Math.max(0.05, need);
        gFuelX = Math.pow(Math.max(0.2, Math.min(1.5, gPhi)), qG.fuelK);
        const er = GM.eastReal(T0 + t, null),
          menRatio = (er + gm(t).extraMen) / er;
        gArms = Math.pow(Math.max(0.5, Math.min(2, gm(t).armsEast / menRatio)), qG.armsW);
      }
      const pT = am && amP.front ? StF : St,
        pA = am && amP.front ? SaF * amR.fly : Sa;
      if (am) {
        const lim = x => Math.max(0.5, Math.min(2, x));
        amR.hG =
          rr && amP.shells
            ? Math.max(
                evP.y45 && t >= 24 ? 0.1 : 0.5,
                Math.min(2, (gm(t).armsEast * y5(t) * (cqM ? cqM.lab : 1)) / (G / rr[AR.G]))
              )
            : 1;
        let hs0 = hSr * labT * amR.mH;
        if (hm && ce.parts.stores && rr) {
          const u = Math.min(1, S / rr[AR.S]);
          if (hs0 < u) {
            const x = Math.min(hm.H, u - hs0, 0.5 * u);
            hm.H -= x;
            hs0 += x;
          } else hm.H = Math.min(ce.shells, hm.H + 0.5 * (hs0 - u));
          hmR.H = hm.H;
        }
        amR.hS = rr && amP.shells ? lim(hs0 / (S / rr[AR.S])) : 1;
        amR.F0 = StF;
        amR.A0 = SaF;
        amR.gT = (Gt * gFuelX) / Gm;
        amR.gA = (Ga * awAt * westAir * gFuelX) / Gm;
        amR.sT = pT / Sm;
        amR.sA = pA / Sm;
        const fire = (h, a, b) =>
          Math.pow(
            am.fire[0] + am.fire[1] * h + am.fire[2] * Math.min(3, a) + am.fire[3] * Math.min(3, b),
            am.phi
          );
        amR.fG = rr ? fire(amR.hG, amR.gT / rr[AR.gT], amR.gA / rr[AR.gA]) : 1;
        amR.fS = rr ? fire(amR.hS, amR.sT / rr[AR.sT], amR.sA / rr[AR.sA]) : 1;
        gArms = amP.shells ? Math.pow(amR.hG / amR.hS, qG.armsW) : gArms;
      }
      const eqT = (Gt * gFuelX) / Gm / (pT / Sm),
        eqA = (Ga * awAt * westAir * gFuelX) / Gm / (pA / Sm);
      const ref = am
        ? rr
          ? [
              rr[AR.gT] / rr[AR.sT],
              rr[AR.gA] / rr[AR.sA],
              rr[AR.S],
              amP.front ? rr[AR.StF] : rr[AR.St],
              amP.front ? rr[AR.SaF] : rr[AR.Sa]
            ]
          : [eqT, eqA]
        : opt.eqRef
          ? opt.eqRef[Math.min(t, opt.eqRef.length - 1)]
          : [eqT, eqA];
      const eq =
        Math.pow(Math.max(eqT / ref[0], 0.05), q.wEq) * Math.pow(Math.max(eqA / ref[1], 0.05), q.wEq);
      const fuelNeed =
        scen && !opt.fuelAbs && (am || opt.eqRef) && ref.length > 2
          ? (0.45 * S) / ref[2] +
            (0.25 * (am && amP.front ? StF : St)) / ref[3] +
            ((0.3 * (am && amP.front ? SaF : Sa)) / ref[4]) * (amR ? amR.fly : 1)
          : 1;
      let fuelEff =
        scen && !opt.fuelAbs && (am || opt.eqRef) && ref.length > 2
          ? Math.min(1, fuelIdx / Math.max(0.05, fuelNeed))
          : fuelIdx;
      if (hm) hm.need = Math.max(0.05, fuelNeed);
      if (cq && fuelEff < 1 && cqS.fStock > 0) {
        const need =
            scen && !opt.fuelAbs && (am || opt.eqRef) && ref.length > 2 ? Math.max(0.05, fuelNeed) : 1,
          d = Math.min(cqS.fStock, Math.max(0, need - fuelIdx));
        cqS.fStock -= d;
        fuelEff = Math.min(1, (fuelIdx + d) / need);
      }
      const supply =
        Math.pow(Math.max(fuelEff, 0.02), q.betaF) *
        Math.pow(Math.max(ration != null ? ration : Math.min(foodIdx, 1.2), 0.05), q.betaN);
      const qrt = qr && qr.q ? qr.q[Math.min(t, qr.q.length - 1)] : null,
        q0S = quS,
        q0G = quG;
      const qEdge = qrt && QL.edgeE ? Math.pow(quG / quS / (qrt[1] / qrt[0]), QL.edgeE) : 1;
      const mx = { S: 1, G: 1, k: 1 };
      if (mn && mn.c.parts.teeth && mn.c.ref) {
        const at = v => (t ? v[Math.min(t, v.length) - 1] : 1);
        mx.S = Math.max(0.1, mn.S / at(mn.c.ref.s));
        mx.G = Math.max(0.1, mn.G / at(mn.c.ref.g));
        mx.k = Math.pow(mx.G / mx.S, mn.c.tell);
      }
      const edge =
        q.edge0 * (y44 && !scen ? R44x.edgeX : 1) * eq * (WINTER2[m] ? wx2 : 1) * qEdge * gArms * mx.k;
      let vAct = 0,
        moveSum = 0,
        gAdv = 0,
        sBreak = 0,
        regainKm = 0,
        flSum = 0;
      const tired = {},
        stood = Object.assign({}, depth);
      path = {};
      const fl0 = fl ? { N: kmF('N'), C: kmF('C'), S: kmF('S'), K: depth.K } : null;
      if (ww) rnLast = ((edge / (WINTER2[m] ? wx2 : 1)) * Math.max(0.02 * Gm, Gm - garr)) / (Sbal * supply);
      if (dd) {
        ddFront = Math.max(0.02 * Gm, Gm - garr);
        ddR = ((edge / (WINTER2[m] ? wx2 : 1)) * ddFront) / (Sbal * supply);
      }
      const sig = {},
        diag = {};
      if (moves) {
        const keys = Object.keys(sShare),
          gs = keys.reduce((x, a) => x + gShare[a], 0);
        const Rn = (edge * Math.max(0.02 * Gm, Gm - garr) * gs) / (Sbal * supply),
          strongG = Rn >= 1,
          f = Math.min(1, MV.safe * (strongG ? 1 / Rn : Rn));
        const strong = strongG ? gShare : sShare,
          weak = strongG ? sShare : gShare;
        const tot = keys.reduce((x, a) => x + strong[a], 0),
          wtot = keys.reduce((x, a) => x + weak[a], 0);
        for (const a of keys) strong[a] = tot * ((f * weak[a]) / wtot + ((1 - f) * strong[a]) / tot);
      }
      const c0 = depth.C,
        mudOn = a => (rebased45 ? MUDR45 : MUDR)[a][m.slice(5)] || 0,
        front3 = rebased45 ? ['C', 'S', 'K'] : ['N', 'C', 'S'],
        gives = !!cp && t >= cp.from && t < 12 && cp.plan.s === 'yield',
        bandOf = a =>
          (((rebased45 ? GROUND.after45 : GS) || {})[a] || []).find(
            ([lo, hi]) => depth[a] >= lo && depth[a] < hi
          ) || [0, 0, 1, 1];
      const kStand = !!(bkP.drive && cp && cp.plan.g === 'stand' && t >= cp.from && t < 12);
      rx = {};
      if (
        bkP.first &&
        !rebased45 &&
        held[tcIdx] &&
        (stP.towns ? theirs.StalingradFalls : depth.S >= 5) &&
        gShare.K > 0 &&
        gShare.S > 0 &&
        !(cp && t < 12 && cp.plan.g)
      ) {
        const can = a =>
            GM.supplyStep(
              {
                capOnly: true,
                t: T0 + t,
                m,
                a,
                railKm: kmBase[a] + rail[a],
                scen: false,
                gamma: rl ? rl.g : null,
                kRoad: rl && rl.K[a] != null ? rl.K[a] : null,
                capX: roadX(a, 1, 1)
              },
              qG
            ),
          k = bk.more * can('K');
        rx = { K: 1 + bk.more, S: Math.max(0.5, 1 - k / Math.max(1e-9, can('S'))) };
      }
      if (nl) {
        const LG = GM.DATA.log,
          wm = ['12', '01', '02'].includes(m.slice(5)) ? LG.winterMen : 1,
          need = {},
          lim = {},
          ask = {},
          red = {},
          cut = cqM ? cqM.cut : null;
        for (const a of axes)
          if (gShare[a] > 0) {
            need[a] =
              (Math.max(0, G - garrisonMen) * gShare[a] * (cqM ? cqM.menFood : 1) * LG.qm * wm +
                Gt * gShare[a] * LG.qt +
                Ga * westAir * gShare[a] * LG.qa +
                (A - (alR && al.parts.need ? alR.F : 0)) * gShare[a] * LG.qm * 0.8 * wm) /
              100;
            lim[a] = GM.supplyStep(
              {
                capOnly: true,
                t: T0 + t,
                m,
                a,
                railKm: kmBase[a] + rail[a],
                scen: false,
                gamma: rl ? rl.g : null,
                kRoad: rl && rl.K[a] != null ? rl.K[a] : null,
                capX: roadX(a, 1, 1)
              },
              qG
            );
            ask[a] = NL.asks(need[a], lim[a]);
            const men = a === 'K' && !rebased45 && cutOff ? SK : sShare[a] > 0 ? S * sShare[a] : 0;
            if (men > 0) red[a] = (NL.ARMY.red * men) / 100;
          }
        nb = NL.bring(nl, 'g', ask, T0 + t, rebased45, cut);
        if (hb && cp) lines.g = NL.sideways(nl, 'g', front3, T0 + t, rebased45, cut, true);
        ns = NL.bring(
          nl,
          's',
          Object.fromEntries(Object.keys(red).map(a => [a, NL.asks(red[a])])),
          T0 + t,
          rebased45
        );
        wtR = wt ? wtRiver(wt, m, depth, out.events, nb, pA, Ga * awAt * westAir) : null;
        if (hb && cp) {
          const n = { g: G, s: S };
          lines.s = NL.sideways(nl, 's', front3, T0 + t, rebased45, null, true);
          cs.side = { g: lines.g, s: lines.s };
          const H = hubsOf(opt);
          for (const x of ['g', 's'])
            lines.k[x] = lines[x].map(
              F => H.march + (H.part * 30 * F) / Math.max(1, ((cp.mob * n[x]) / 100) * H.trains[x])
            );
        }
        if (cs) {
          cs.net = {};
          for (const a in ns) if (ns[a].at.length) cs.net[a] = ns[a].trains / red[a];
        }
        out.net.push({ need, lim, red, cut: cut ? { ...cut } : null });
        if (pl) {
          const cold = ['12', '01', '02'].includes(m.slice(5)) ? PO.cold : 1,
            v = a => (1 - (1 - PO.mud) * mudOn(a)) * cold;
          pl.R = { g: {}, s: {} };
          pl.v = v;
          for (const a in nb)
            if (nb[a].at.length)
              pl.R.g[a] = {
                t: Math.min(nb[a].trains, lim[a]),
                n: need[a],
                km: NL.haul(NL.stretches(nb[a], 'g')),
                v: v(a)
              };
          for (const a in ns)
            if (ns[a].at.length)
              pl.R.s[a] = { t: ns[a].trains, n: red[a], km: NL.haul(NL.stretches(ns[a], 's')), v: v(a) };
          pl.C = {
            g: PO.lift.g * pl.x.g.lift * pl.g.F * Math.pow(fuelMan(t, cqM ? cqM.fuelEast : null), 0.3),
            s: PO.lift.s * pl.x.s.lift * pl.s.F
          };
        }
      }
      const lead =
          pl &&
          nb &&
          nb.K &&
          !rebased45 &&
          (!cutOff ||
            (bkP.drive && held[tcIdx] && !kStand && gSeason('K', t % 12, depth, q, false, spr, wnt) > 0))
            ? ['K']
            : [],
        share1 = (x, a, on) => {
          const r = pl.R[x][a];
          return r ? NL.fed(NL.grant(pl.C[x], pl.R[x], x === 'g' ? on.concat(lead) : on, x)[a], r) : 1;
        };
      if (cp)
        campPlan(cp, cs, sl, {
          roads: front3,
          share: { g: gShare, s: sShare },
          worth: { g: vG, s: vS },
          fuel: 1,
          mud: mudOn,
          betaC: q.betaC,
          t,
          ea: Object.fromEntries(
            front3.map(a => [
              a,
              ((edge * gShare[a] * Math.max(0.02 * Gm, Gm - garr)) / (sShare[a] * Sbal * supply)) *
                (fo ? Math.exp(fo.z[Math.min(SEASONS - 1, Math.floor(t / 3))][a]) : 1)
            ])
          ),
          side: hb ? lines.k : null,
          may: (x, a) => x === 's' || (rebased45 ? OBJ45 : y44 ? OBJ44 : OBJ)[a] - depth[a] > 1,
          haul: pl ? share1 : null,
          lineG: a => {
            const r = pl.R.g[a];
            return r ? r.t / r.n : cs.gLine[a];
          },
          tDef: a => bandOf(a)[3] || 1,
          tPace: a => bandOf(a)[2],
          can: (x, a) =>
            !(stP.tire && ran[a] && ran[a]['h' + x] >= 1) &&
            (x === 's' ||
              (gSeason(a, t % 12, depth, q, rebased45, spr, wnt) > 0 &&
                (rebased45 ? OBJ45 : y44 ? OBJ44 : OBJ)[a] - depth[a] > 1))
        });
      if (pl) {
        for (const x of ['g', 's']) {
          const on = cp ? front3.filter(a => cs.on[a] === x) : Object.keys(pl.R[x]);
          pl.L[x] = NL.grant(
            pl.C[x],
            pl.R[x],
            x === 'g' ? on.concat(lead) : on,
            x,
            cp ? front3.filter(a => cs.on[a] === (x === 'g' ? 's' : 'g')) : []
          );
        }
        pl.used = { g: 0, s: 0 };
        if (cs) {
          cs.hs = {};
          for (const a in pl.R.s) cs.hs[a] = NL.fed(pl.L.s[a], pl.R.s[a]);
        }
      }
      for (const a of axes) {
        const far = nb && nb[a] && nb[a].at.length ? NL.stretches(nb[a], 'g') : null,
          farS = ns && ns[a] && ns[a].at.length ? NL.stretches(ns[a], 's') : null;
        const Gfront = Math.max(0.02 * Gm, Gm - garr);
        const tb = ground
          ? opt.terrain && !rebased45
            ? opt.terrain
            : rebased45
              ? opt.terrain45 || GROUND.after45
              : scen
                ? GS
                : GROUND.reality
          : rebased45
            ? opt.terrain45
            : opt.terrain;
        const band =
          (scen || ground) && tb && tb[a] ? tb[a].find(([lo, hi]) => depth[a] >= lo && depth[a] < hi) : null;
        const tPace = band ? band[2] : 1,
          tDef = band ? band[3] || 1 : 1;
        const mud = ground ? (rebased45 ? MUDR45 : MUDR)[a][m.slice(5)] || 0 : MUD[m] ? 1 : 0;
        if (a === 'K' && cutOff && cutT == null) cutT = t;
        const pocketX = FX.cauc && a === 'K' && cutOff ? Math.max(0.5, 1 - (0.5 * (t - cutT)) / 12) : 1;
        const Ea00 =
          a === 'K' && !rebased45 && cutOff
            ? (edge * (gShare.K * Gfront)) / Math.max(SK * pocketX, 1)
            : (edge * (gShare[a] * Gfront)) / (sShare[a] * Sbal * supply);
        lastEa[a] = Ea00;
        const EaF = fo ? Ea00 * Math.exp(fo.z[Math.min(SEASONS - 1, Math.floor(t / 3))][a]) : Ea00;
        const cR = cp && front3.includes(a) ? cs.on[a] : null;
        const Ea0 =
          cR != null
            ? cR === 'g'
              ? Math.max(1, cs.odds[a].g)
              : cR === 's'
                ? Math.min(1, 1 / cs.odds[a].s)
                : 1
            : ground
              ? EaF >= 1
                ? Math.max(1, EaF / tDef)
                : Math.min(1, EaF * tDef)
              : EaF / tDef;
        const mudG =
          spr &&
          t % 12 >= 2 &&
          t % 12 <= 5 &&
          spr(a) <
            [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][t % 12] +
              [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][t % 12]
            ? 0
            : mud;
        const intended = Ea => {
          let p =
            q.k *
            (ground
              ? opt.kx != null
                ? opt.kx
                : cR != null
                  ? interpA(cp.kx, fo ? fo.c.s : 0)
                  : quality
                    ? wn && wn.full
                      ? interpA(WON_KX, fo ? fo.c.s : 0)
                      : fo
                        ? am
                          ? interpA(am.kx, fo.c.s)
                          : fl
                            ? interpA(FLANK_KX, fo.c.s)
                            : fo.kx
                        : am
                          ? am.kx[0][1]
                          : opt.mend && scen
                            ? KX_MEND
                            : KX_QUAL
                    : moves
                      ? KX_MOVES
                      : KX_GROUND
              : 1) *
            Math.log(Ea) *
            (1 - 0.5 * (Ea > 1 ? mudG : mud));
          if (Ea >= q.eCollapse && mudG < 1) p = 1e6;
          if (newRules && Ea <= 1 / q.eCollapse && mud < 1) p = -1e6;
          if (ground && p < 0 && p > -1e5) p *= tPace;
          if (scen && p > 0) {
            const tm = t % 12;
            const doy0 = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][tm],
              dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][tm];
            const far =
              ground &&
              (rebased45
                ? a !== 'K'
                : (a === 'S' && depth.S >= 1760) ||
                  (a === 'C' && depth.C >= 2860) ||
                  (a === 'N' && depth.N >= 2000));
            const sea = ground
              ? [SEASON[a][0] + (far ? SEASON.east[0] : 0), SEASON[a][1] + (far ? SEASON.east[1] : 0)]
              : [0, 0];
            const startDoy = spr ? spr(a) : (a === 'K' ? q.offK : q.offMain) + sea[0];
            let frac = Math.max(0, Math.min(1, (doy0 + dim - startDoy) / dim));
            const newSeason = newRules && !opt.oldSeason && q.offEnd != null;
            if (newSeason)
              frac *= Math.max(
                0,
                Math.min(1, ((wnt ? wnt(a, q.offEnd + sea[1]) : q.offEnd + sea[1]) - doy0) / dim)
              );
            if (newSeason && p >= 1e5)
              p = opt.season === 'prorate' ? Math.min(p, roomG) * frac : Math.min(p, q.collV * frac * dim);
            else p *= frac;
            p *= tPace;
            p = Math.min(p, Math.max(0, (rebased45 ? OBJ45 : y44 ? OBJ44 : OBJ)[a] - depth[a]));
          }
          return p;
        };
        const beyond = rail[a] > start[a] - 300 ? q.railBeyond : 1;
        const rail0 = rail[a];
        rail[a] = far
          ? depth[a] - NL.haul(far)
          : Math.min(depth[a] - 80, rail[a] + q.railRate * (1 - 0.5 * mud) * beyond);
        if (rl) railAge[a] = rail[a] - rail0 > rl.moved ? 0 : railAge[a] == null ? 9 : railAge[a] + 1;
        const lorries = 310 * lorryIdx * (mud >= 1 ? 0.45 : 1 - 0.55 * mud),
          roomG = far
            ? NL.room(far, pl ? PO.most + PO.run.g : lorries + 130)
            : Math.max(0, rail[a] + lorries + 130 - depth[a]);
        let sg = 1,
          commit = 1,
          pSol = null,
          quietOnly = false;
        if (opt.logistics !== false) {
          const p0 = intended(Ea0);
          let act = p0 > 5 ? 'attack' : p0 < -5 ? 'battle' : 'quiet';
          const fEco = act === 'attack' && Ea0 > 1.2 * q.eCollapse ? (1.2 * q.eCollapse) / Ea0 : 1;
          const penza = scen && a === 'S' && opt.penza !== false && depth.S >= 390 ? q.penzaX : 1;
          const wGap = opt.gapAt ? { start: 0, mid: 0.5, end: 1 }[opt.gapAt] : qG.gapW;
          const sup = (pTry, f, ac) =>
            GM.supplyStep(
              {
                t: T0 + t,
                m,
                a,
                depth: depth[a] + wGap * Math.max(0, pTry),
                rail: rail[a],
                railKm: kmBase[a] + rail[a],
                men: Math.max(0, G - garrisonMen) * gShare[a] * (cqM ? cqM.menFood : 1),
                tanks: Gt * gShare[a],
                air: Ga * westAir * gShare[a],
                allies: (A - (alR && al.parts.need ? alR.F : 0)) * gShare[a],
                act: ac,
                lorryIdx,
                scen: false,
                gamma: rl ? rl.g : null,
                kRoad: rl && rl.K[a] != null ? rl.K[a] : null,
                capMax: far ? nb[a].trains : null,
                at: far,
                lift: pl && far ? pl.L.g[a] : null,
                wx: pl ? pl.v(a) * (mudG < mud ? 1 / (1 - (1 - PO.mud) * mud) : 1) : 1,
                own: PO ? PO.own : 0,
                most: PO ? PO.most : 0,
                adv: wGap * Math.max(0, pTry),
                capX: far
                  ? roadX(a, 1, 1)
                  : roadX(a, rl ? rl.share + (1 - rl.share) * Math.min(1, railAge[a] / rl.months) : 1, penza),
                stock: stock[a],
                stockDays0: q.stock43,
                attackFrac: f,
                backHaul: opt.backHaul,
                reservesFirst: opt.reservesFirst
              },
              qG
            );
          const paceOf = (r, f) => {
            const x = intended(Ea0 * f * Math.pow(r.si, q.betaC));
            return x > 0 ? Math.min(x, roomG) * Math.pow(r.si, q.betaP) : x;
          };
          const solve = (f, ac) => {
            let r = sup(0, f, ac),
              ps = null;
            const pStart = paceOf(r, f);
            if (wGap > 0 && pStart > 0) {
              let lo = 0,
                hi = pStart;
              for (let i = 0; i < 30; i++) {
                const mid = (lo + hi) / 2;
                if (paceOf(sup(mid, f, ac), f) >= mid) lo = mid;
                else hi = mid;
              }
              r = sup(lo, f, ac);
              ps = Math.min(lo, paceOf(r, f));
            }
            return { r, ps, f, pace: ps != null ? ps : pStart };
          };
          let s;
          if (act === 'attack' && newRules && !opt.fixedCommit) {
            const tries = [];
            for (let k = 0; k < 12; k++) tries.push(solve(fEco * Math.pow(0.8, k), 'attack'));
            const best = Math.max(...tries.map(x => x.pace));
            if (best > 0) s = tries.filter(x => x.pace >= best - Math.max(0.5, 0.01 * best)).pop();
            else {
              act = 'quiet';
              quietOnly = true;
              s = solve(1, 'quiet');
            }
          } else s = solve(fEco, act);
          const r = s.r;
          commit = s.f;
          pSol = s.ps;
          stock[a] = r.stock;
          sg = r.si;
          diag[a] = {
            D: r.D,
            del: r.del,
            cap: r.cap,
            lorryF: r.lorryF,
            gap: r.gap,
            act,
            commit,
            stockDays: r.stock / r.Datt,
            line: (r.cap * r.lorryF) / r.Datt,
            need: r.D / r.Datt
          };
          if (pl && far) pl.used.g += (r.del * Math.max(0, r.gap - PO.own)) / pl.v(a);
        }
        sig[a] = sg;
        let p = intended(Ea0 * commit * Math.pow(sg, q.betaC));
        if (quietOnly) p = Math.min(0, p);
        if (cR === 'g') p = Math.max(0, p);
        else if (cR === '') p = 0;
        else if (cR === 's') p = Math.min(0, intended(Ea0));
        if (a === 'S') sxHit = false;
        if (sx && a === 'S' && t < 3 && p < 0) {
          sxHit = true;
          const x = (sx.men + 0.6 * sx.allies) / Math.max(1, gShare.S * (G + 0.6 * A));
          p = Math.min(0, intended(Math.min(1, Ea0 * commit * Math.pow(sg, q.betaC) * (1 + x))));
        }
        let sPace = 1;
        if (cR === 's') {
          const ss = cs.si[a];
          if (p < 0 && ss < 1) {
            sPace = Math.pow(ss, q.betaP);
            p = Math.min(0, intended(Math.min(1, Ea0 / Math.pow(ss, q.betaC)))) * sPace;
          }
        } else if (sl && p < 0 && kmF(a) < sl.from) {
          const ss = Math.min(
            1,
            sl.full * (sl.share + (1 - sl.share) * Math.min(1, (sAge[a] == null ? 9 : sAge[a]) / sl.months))
          );
          if (ss < 1) {
            const p1 = intended(Math.min(1, (Ea0 * commit * Math.pow(sg, q.betaC)) / Math.pow(ss, q.betaC)));
            sPace = Math.pow(ss, q.betaP);
            p = Math.min(0, p1) * sPace;
          }
        }
        if (hand && a === 'K' && !rebased45 && depth.S < -500) p = 0;
        if (kStand && a === 'K' && !rebased45) p = Math.min(0, p);
        if (FX.cauc && a === 'K' && !rebased45 && cutOff && !held[tcIdx]) p = Math.max(0, p);
        if (FX.southW && a === 'K' && !rebased45 && !cutOff && depth.S < -300) {
          const kMax = Math.max(0, 3 * (depth.S + 500));
          if (depth.K + Math.max(0, p) > kMax) p = Math.max(-450, kMax - depth.K);
        }
        const sRail0 = sRail[a];
        sRail[a] = farS
          ? depth[a] + NL.haul(farS)
          : Math.max(depth[a] + 30, sRail[a] - 200 * (1 - 0.5 * mud));
        if (sl) sAge[a] = sRail0 - sRail[a] > sl.moved ? 0 : sAge[a] == null ? 9 : sAge[a] + 1;
        const reachS = scen && !(FX.reach && ll) ? 150 : 250,
          roomS = farS
            ? NL.room(farS, pl ? NL.reachOf(pl.L.s[a], pl.R.s[a]) + PO.run.s : reachS + 100)
            : Math.max(0, depth[a] - (sRail[a] - reachS - 100));
        lastRoom[a] = { g: roomG, s: roomS };
        const sColl = p <= -1e5;
        p =
          p > 0
            ? pSol != null
              ? pSol
              : Math.min(p, roomG) * Math.pow(sg, q.betaP)
            : Math.max(
                p,
                -(sColl
                  ? Math.min(
                      roomS * sPace,
                      q.collV * new Date(Date.UTC(1943 + Math.floor(t / 12), (t % 12) + 1, 0)).getUTCDate()
                    ) * tPace
                  : roomS * sPace)
              );
        if (gives && p > 0)
          p = Math.max(
            p,
            Math.min(roomG, p * cp.yield.pace, (rebased45 ? OBJ45 : y44 ? OBJ44 : OBJ)[a] - depth[a])
          );
        if (FX.southW && a === 'K' && !rebased45 && !cutOff && depth.S < -300) {
          const kMax = Math.max(0, 3 * (depth.S + 500));
          if (depth.K + p > kMax) p = Math.min(p, Math.max(-450, kMax - depth.K));
        }
        if (FX.southW && a === 'K' && !rebased45 && p < 0) p = Math.max(p, -Math.max(0, depth.K));
        const counted = rebased45 ? a !== 'N' : a !== 'K';
        if (stP.tire && p) {
          const X = ran[a] || (ran[a] = { g: 0, s: 0, hg: 0, hs: 0 }),
            k = p > 0 ? 'g' : 's',
            left = Math.max(0, st.run - X[k]);
          if (X['h' + k] > 0) p *= tired[a] = 1 - (1 - st.least) * Math.min(1, X['h' + k]);
          else if (Math.abs(p) > left) {
            X.new = k;
            tired[a] = left / Math.abs(p);
            p = Math.sign(p) * left;
          }
        }
        if (stP.towns && p) {
          const L = townsOf(a),
            odds = Math.sqrt(
              Math.max(
                1,
                cR ? (p > 0 === (cR === 'g') ? cs.odds[a][cR] : 1) : p > 0 ? EaF : 1 / Math.max(1e-6, EaF)
              )
            ),
            dir = Math.sign(p),
            way1 = L.map(([n, k, z]) => [n, kmOfTown(n, k), z])
              .filter(x =>
                dir > 0
                  ? !theirs[x[0]] && depth[a] < x[1] && depth[a] + p >= x[1]
                  : depth[a] >= x[1] && depth[a] + p < x[1]
              )
              .sort((x, y) => dir * (x[1] - y[1]));
          let used = 0,
            at = depth[a];
          const full = p,
            way2 = (path[a] = [[0, at]]);
          for (const [n, k, z] of way1) {
            const go = (k - at) / full;
            if (used + go >= 1) break;
            const key = n + dir,
              broken = odds * odds >= q.eCollapse && !st.stands.includes(n),
              all = ((broken ? Math.min(z, st.quick) : z) * st.town) / odds,
              need = all * (1 - (hold[key] || 0));
            used += go;
            at = k;
            way2.push([used, k]);
            if (used + need >= 1) {
              hold[key] = Math.min(1, (hold[key] || 0) + (1 - used) / all);
              at = dir > 0 ? k - 0.5 : k + 0.5;
              used = 1;
              break;
            }
            used += need;
            hold[key] = 1;
            theirs[n] = dir > 0;
            if (dir > 0) fallAt[n] = used;
            way2.push([used, k]);
          }
          p = at + (1 - used) * full - depth[a];
          way2.push([1, depth[a] + p]);
          for (const [n, k] of L)
            for (const e of [1, -1])
              if (
                hold[n + e] != null &&
                (e > 0 ? depth[a] + p < kmOfTown(n, k) - 60 : depth[a] + p > kmOfTown(n, k) + 60)
              )
                delete hold[n + e];
          for (const [n, k] of L) {
            if (depth[a] + p >= kmOfTown(n, k)) theirs[n] = true;
            else if (depth[a] + p < kmOfTown(n, k) - 60) theirs[n] = false;
          }
        }
        if (sColl && counted) sBreak += -p / 3;
        const d0 = depth[a];
        depth[a] += p;
        if (counted) vAct += Math.abs(p) / 3;
        if (mp && counted && !rebased45 && p < 0) {
          const fr = a === 'S' ? -1610 : 0;
          regainKm += Math.max(0, Math.max(d0, fr) - Math.max(depth[a], fr)) / 3;
        }
        if (moves && scen && a === 'K' && cutOff && !rebased45) {
          if (kFloor == null) kFloor = d0 - 150;
          depth.K = Math.max(depth.K, kFloor);
        }
        for (const [name, km] of (rebased45 && EVENTS45[a]) ||
          (scen && EVS ? EVS[a] : EVENTS[scen ? 'scenario' : 'reality'][a]) ||
          []) {
          const crossed = scen ? d0 < km && depth[a] >= km : d0 > km && depth[a] <= km;
          if (crossed && !out.events[name]) {
            const w2 = path[a] && scen ? path[a].findIndex((x, i) => i && x[1] >= km) : -1;
            const f =
              fallAt[name] != null
                ? Math.min(1, fallAt[name])
                : w2 > 0 && path[a].length > 2
                  ? (([t0, k0], [t1, k1]) => t0 + ((t1 - t0) * (km - k0)) / Math.max(1e-9, k1 - k0))(
                      path[a][w2 - 1],
                      path[a][w2]
                    )
                  : (km - d0) / (depth[a] - d0);
            const days = new Date(Date.UTC(1943 + Math.floor(t / 12), (t % 12) + 1, 0)).getUTCDate();
            out.events[name] = `${m}-${String(Math.max(1, Math.round(f * days))).padStart(2, '0')}`;
          }
        }
        if (
          EVS &&
          !rebased45 &&
          !ev42.Astrakhan &&
          !out.events.Astrakhan &&
          (depth.S >= 250 || depth.K >= 800)
        )
          out.events.Astrakhan = `${m}-28`;
        if (counted) {
          moveSum += p / 3;
          meanAdv += p / 3;
        }
        if (p > 0 && counted) gAdv += p / 3;
      }
      if (fl && !rebased45) {
        const now = { N: kmF('N'), C: kmF('C'), S: kmF('S') },
          back = {},
          natl = (edge * Gm) / (Sbal * supply);
        for (const a of ['N', 'C', 'S'])
          for (const b of NEXT[a]) {
            const la = lonOf(a, now[a]),
              lb = lonOf(b, now[b]),
              gap = (la - lb) * KMDEG,
              gave = (lonOf(b, fl0[b]) - lb) * KMDEG;
            if (natl < 1 && gap > fl.lead && gave > 1)
              back[a] = Math.min(
                back[a] || 0,
                Math.max(-fl.most, kmOf(a, la - Math.min(gap - fl.lead, gave) / KMDEG) - now[a])
              );
            if (natl > 1 && -gap > fl.leadS && gave < -1)
              back[a] = Math.max(
                back[a] || 0,
                Math.min(fl.most, kmOf(a, la + Math.min(-gap - fl.leadS, -gave) / KMDEG) - now[a])
              );
          }
        for (const a in back)
          if (Math.abs(back[a]) > 1) {
            const d0 = depth[a];
            let x =
              back[a] > 0
                ? Math.min(
                    back[a],
                    Math.max(0, (y44 ? OBJ44 : OBJ)[a] - d0),
                    Math.max(0, lastRoom[a].g - Math.max(0, now[a] - fl0[a]))
                  )
                : Math.max(back[a], Math.min(0, -fl.most - (now[a] - fl0[a])));
            if (x > 0)
              for (const [n, k] of townsOf(a)) {
                const km = kmOfTown(n, k);
                if (!theirs[n] && d0 < km && d0 + x >= km) x = Math.min(x, Math.max(0, km - 0.5 - d0));
              }
            if (Math.abs(x) <= 1) continue;
            depth[a] += x;
            flSum += x / 3;
            meanAdv += x / 3;
            if (mp && x < 0) {
              const fr = a === 'S' ? -1610 : 0;
              regainKm += Math.max(0, Math.max(d0, fr) - Math.max(depth[a], fr)) / 3;
            }
            for (const [name, km] of (EVS ? EVS[a] : EVENTS.scenario[a]) || [])
              if (d0 < km && depth[a] >= km && !out.events[name])
                out.events[name] =
                  `${m}-${new Date(Date.UTC(1943 + Math.floor(t / 12), (t % 12) + 1, 0)).getUTCDate()}`;
            if (a === 'S' && x < 0 && FX.southW && !cutOff && depth.S < -300) {
              const kMax = Math.max(0, 3 * (depth.S + 500));
              if (depth.K > kMax) depth.K = Math.min(depth.K, Math.max(kMax, fl0.K - 450));
            }
          }
      }
      if (nl) {
        out.net[out.net.length - 1].far = [
          GM.DATA.log.lorryRange * lorryIdx * (GM.MUD.has(m) ? GM.DATA.log.lorryMud : 1),
          scen && !(FX.reach && ll) ? 150 : 250
        ];
        for (const a in nb)
          if (diag[a])
            Object.assign(diag[a], {
              net: nb[a].trains,
              haul: nb[a].gap,
              netS: ns[a] ? ns[a].trains : null,
              haulS: ns[a] ? ns[a].gap : null
            });
        NL.work(nl, NL.prog(depth, false, rebased45, !held[tcIdx]), T0 + t);
      }
      if (pl) {
        for (const a in pl.R.s) {
          const r = pl.R.s[a],
            on = cs ? cs.on[a] : 's',
            q = on === 's' ? 1 : on === 'g' ? (cp ? cp.need.d : 0.6) : 0.25;
          pl.used.s +=
            (Math.min(r.t, q * r.n) *
              NL.fed(pl.L.s[a], r) *
              Math.max(0, r.km + (on === 's' ? Math.max(0, stood[a] - depth[a]) / 2 : 0) - PO.own)) /
            r.v;
        }
        let foul = 0,
          w = 0,
          go = 0,
          fell = 0;
        for (const a of axes)
          if (gShare[a] > 0) {
            const d = depth[a] - stood[a];
            w += gShare[a];
            foul += gShare[a] * (mudOn(a) || (pl.v(a) < 1 ? 0.3 : 0));
            go += gShare[a] * Math.abs(d);
            fell += gShare[a] * Math.max(0, -d);
          }
        foul /= w;
        go /= w;
        fell /= w;
        const arm = gm(t).armyRatio * (cqM ? cqM.lab : 1),
          fresh =
            wW *
              LORRIES.renew *
              Math.max(0, interpA(LORRIES.star, t) - pl.g.E) *
              Math.pow(arm, LORRIES.arms) +
            (1 - wW) *
              LORRIES.give *
              gm(t).lorryBack *
              Math.pow((arm * gr(t).A * gr(t).sh.army) / arm43, LORRIES.arms),
          works = Object.entries(LORRIES.works).reduce((x, [id, k]) => x + (openId(id) ? k : 0), 0);
        const llIn = ll ? interpA(LORRIES.ll, t) * LORRIES.load[1] * wayL : 0,
          u = {
            g: Math.min(1, pl.used.g / Math.max(1, pl.C.g)),
            s: Math.min(1, pl.used.s / Math.max(1, pl.C.s))
          };
        Object.assign(out.net[out.net.length - 1], {
          lift: { ...pl.C },
          used: u,
          fleet: { g: [pl.g.E, pl.g.F], s: [pl.s.E, pl.s.F] },
          fg: Object.fromEntries(
            Object.keys(pl.R.g).map(a => [
              a,
              diag[a] ? diag[a].cap * diag[a].lorryF : pl.R.g[a].t * NL.fed(pl.L.g[a], pl.R.g[a])
            ])
          ),
          fs: Object.fromEntries(
            Object.keys(pl.R.s).map(a => [
              a,
              Math.min(pl.R.s[a].t, pl.R.s[a].n) * NL.fed(pl.L.s[a], pl.R.s[a])
            ])
          )
        });
        NL.drive(pl.g, 'g', pl.x.g.wear, u.g, go, foul, fresh, (LORRIES.back * fell) / 100);
        NL.drive(
          pl.s,
          's',
          pl.x.s.wear,
          u.s,
          go,
          foul,
          (interpA(LORRIES.own, t) * LORRIES.load[0] * works + llIn) / LORRIES.lift,
          0.7 * pl.took
        );
      }
      if (cp)
        campAfter(cp, cs, sl, {
          roads: front3,
          moved: a => depth[a] - stood[a],
          sRail,
          diag,
          fuel: 1,
          mud: mudOn
        });
      if (hm && ce.parts.dumps)
        for (const a of axes) {
          const go = depth[a] - stood[a],
            k = Math.exp(-Math.max(0, Math.abs(go) - ce.back0) / ce.back);
          if (!(k < 1)) continue;
          if (go < 0) {
            if (stock[a] != null) stock[a] *= k;
            if (cs && cs.gDays[a] != null) cs.gDays[a] *= k;
          } else if (cs && cs.stock[a] != null) cs.stock[a] *= k;
        }
      if (stP.tire)
        for (const a of axes) {
          const X = ran[a] || (ran[a] = { g: 0, s: 0, hg: 0, hs: 0 }),
            go = depth[a] - stood[a],
            w = 1 - 1 / st.rest;
          for (const k of ['g', 's']) {
            X[k] = w * X[k] + Math.max(0, k === 'g' ? go : -go);
            X['h' + k] = X.new === k ? st.stand : Math.max(0, X['h' + k] - 1);
          }
          X.new = null;
        }
      if (FX.end && !rebased45 && depth.C <= BERLIN) {
        over = true;
        out.events.Berlin = `${m}-${String(Math.max(1, Math.min(28, Math.round((28 * (c0 - BERLIN)) / Math.max(1, c0 - depth.C))))).padStart(2, '0')}`;
      }
      if (wn) {
        const dM = {};
        for (const a in depth) dM[a] = depth[a] + wn.margin;
        R.forEach((g, i) => {
          if (held[i]) return;
          if (g.wonAt == null) {
            if (!placeLost(g, dM)) {
              g.wonAt = t;
              g.capAt = null;
            }
          } else if (placeLost(g, depth)) g.wonAt = null;
        });
        for (const w of WL) {
          if (rebased45 && (w.a === 'C' || w.a === 'K')) continue;
          if (w.occ) {
            if (depth[w.a] < w.km - wn.margin) {
              w.occ = false;
              w.wonAt = t;
            }
          } else if (depth[w.a] >= w.km) {
            w.occ = true;
            w.wonAt = null;
          }
        }
      }
      if (scen)
        R.forEach((g, i) => {
          if (
            held[i] &&
            (rebased45
              ? g.trig45 && fallen({ trig: g.trig45 }, depth)
              : g.lostIf
                ? g.lostIf(depth)
                : fallen(g, depth))
          ) {
            held[i] = false;
            if (hm) storesLost(hm, i, g.id);
            if (pp) fled += flight(R, held, refg, i, pp.flee);
            if (q.evac > 0 && (g.tanks || g.air || (am && g.shells)))
              evacQ.push([
                t,
                g.tanks * q.evac,
                g.air * q.evac,
                null,
                false,
                g.shells * q.evac,
                g.ind * q.evac
              ]);
            if (rebased45 && (g.id === 'kuzbass' || g.id === 'uzbek'))
              for (const e of evacQ.slice())
                if (!e[4] && (e[3] || 'kuzbass') === g.id) {
                  e[4] = true;
                  if (g.id === 'kuzbass' && q.evac > 0)
                    evacQ.push([
                      t,
                      e[1] * q.evac,
                      e[2] * q.evac,
                      'uzbek',
                      false,
                      (e[5] || 0) * q.evac,
                      (e[6] || 0) * q.evac
                    ]);
                }
          }
        });
      if (hand && !cutOff && !relieved && !rebased45 && (!heldId('astrakhan') || !heldId('northCaucasus'))) {
        cutOff = true;
        SK = sShare.K * S;
        S -= SK;
        if (!out.events['Transcaucasia cut off']) out.events['Transcaucasia cut off'] = `${m}-28`;
      }
      if (scen && cutOff) {
        const own = FX.cauc && mp && popM > 0 ? (lastCall * (R[tcIdx].pop + refg[tcIdx])) / popM : 20;
        if (held[tcIdx]) SK = SK - q.sCas * SK * 0.5 + own;
        else SK = SK * 0.5;
        if (!held[tcIdx] && SK < 30 && !out.events['Transcaucasia: remnant under 30,000'])
          out.events['Transcaucasia: remnant under 30,000'] = `${m}-28`;
      }
      garrisonMen = q.garrison * Math.max(0, meanAdv) * (cq ? cq.locX : 1) + (cqM ? cqM.tie : 0);
      const yr = 1943 + (t + 0.5) / 12;
      const exch = quality
        ? QL.exch0 * Math.pow(FX.end ? Math.max(0.05, quG / quS) : quG / quS, QL.exchE)
        : 6.2 * Math.exp(-0.26 * (1 - q.exchPath) * (yr - 1942.5));
      const mvKm = !newRules ? Math.abs(moveSum) : moveSum >= 0 ? moveSum : Math.min(-moveSum, CAP_KM);
      const ge = G + 0.6 * A;
      if (quality && ge00 == null) {
        ge00 = qr && qr.ge0 ? qr.ge0 : ge;
        s00 = qr && qr.s0 ? qr.s0 : S;
      }
      const sMult = quality
        ? Math.min(
            QL.casMax,
            Math.pow(ge / ge00, QL.casR) *
              Math.pow(Math.max(1, S) / s00, QL.casO) *
              Math.pow(quG / quS, QL.casE)
          )
        : y44 && !scen && newRules
          ? R44x.sCasX
          : 1;
      let sCas0 =
        q.sCas *
        sMult *
        S *
        (1 + ((moveSum >= 0 ? (pu ? 0 : rt ? rt.rho : 1) : 1) * q.sCasMove * mvKm) / 100);
      const back = Math.max(0, -moveSum),
        ql = quG / quS,
        cF = cp ? { g: campFight(cp, cs, front3, gShare), s: campFight(cp, cs, front3, sShare) } : null,
        act0 = cF ? (cF.g + cF.s) / 2 : am ? am.quiet + (1 - am.quiet) * Math.min(1, vAct / am.busy) : 1;
      const geF = Math.max(
        0.02 * ge,
        ge - garrisonMen + (alR && al.parts.rear ? (1 - al.w) * Math.min(alR.S, al.rear * garrisonMen) : 0)
      );
      if (am && amP.cas) {
        if (ge00 == null) {
          ge00 = ge;
          s00 = S;
        }
        amR.rS =
          (cp ? cp.cS : 1) *
          q.sCas *
          am.cS *
          Math.pow((S * mx.S) / s00, -am.own) *
          Math.pow((geF * mx.G) / ge00, am.foe) *
          Math.pow(ql, am.eS) *
          amR.fG *
          (cF ? cF.s * (gives && gAdv > 0 ? cp.yield.loss : 1) : act0) *
          (1 + (am.aS * q.sCasMove * Math.min(back, CAP_KM)) / 100);
        amR.rS = Math.min(am.most, amR.rS) * mx.S;
        sCas0 = S * amR.rS;
      }
      if (alR && alR.tx > 0) sCas0 *= 1 - alR.tx / Math.max(1, S);
      const roB = ro ? (edge * Math.max(0.02 * Gm, Gm - garr)) / Math.max(1e-9, Sbal * supply) : null,
        prisK = !pu ? 0 : ro ? Math.max(pu.share, Math.min(ro.most, ro.lo + ro.k * (roB - ro.b0))) : pu.share;
      const prisAdv = pu
        ? Math.min(pu.cap * S, prisK * S * Math.max(0, gAdv)) * (gives ? cp.yield.pris : 1)
        : 0;
      const sCas = sCas0 + prisAdv;
      const gPris =
        am && amP.cas
          ? G * Math.min(am.gpMost, interpA(am.gpK, t) * back) +
            (t < 2 && base.uranus && base.uranus.breakthrough ? am.pocket / 2 : 0)
          : newRules
            ? gprisK * sBreak + (y44 ? gprisAdv * Math.max(0, -moveSum) : 0)
            : 0;
      if (am) amR.act = act0;
      if (am && amP.cas)
        amR.rG = Math.min(
          am.most,
          (((cp ? cp.cG : 1) * q.sCas) / 0.07) *
            am.cG *
            Math.pow((geF * mx.G) / ge00, -am.own) *
            Math.pow((S * mx.S) / s00, am.foe) *
            Math.pow(ql, -am.eG) *
            amR.fS *
            (cF ? cF.g : act0) *
            (1 + (am.aG * Math.min(150, Math.max(0, gAdv))) / 100 + (am.bG * Math.min(150, back)) / 100)
        );
      if (am && amP.cas) amR.rG *= mx.G;
      const gCas0 = (am && amP.cas ? G * (geF / ge) * amR.rG : sCas / exch) + gPris,
        gCas = sxHit && t < 2 && !(am && amP.cas) ? Math.max(0.4 * gCas0, gCas0 - sx.lost / 2) : gCas0;
      const floor =
        y44 && !scen && newRules ? R44x.prisFloor : y44 && wWay > 0 ? 50 + wWay * (R44x.prisFloor - 50) : 50;
      const pris = pu
        ? Math.min(0.6 * sCas0, floor) + prisAdv
        : Math.min(0.6 * sCas, floor + 3.4 * Math.max(0, gAdv));
      out.sCas += sCas;
      out.gCas += gCas;
      out.pris += pris;
      out.gPris += gPris;
      const sMobX = scen && opt.sReinfX && t >= (opt.sReinfFrom || 0) ? opt.sReinfX : 1;
      let reinfS = scen
        ? 330 * menIdx * Math.pow(Math.min(foodIdx, 1), q.betaN) * sMobX * (hmR ? hmR.call : 1)
        : y44 && newRules
          ? R44x.reinf
          : 330;
      if (mp) {
        if (!mpS) {
          let extra = 0;
          for (const bm of base.months || [])
            if (bm.ec && bm.ec.menX > bm.ec.popX)
              extra += (bm.m < '1942' ? M.PROD.sMen41 : M.PROD.sMen42) * 0.9 * (bm.ec.menX - bm.ec.popX);
          mpS = { R: Math.max(0, mp.poolS * menIdx - extra) + (hm ? hm.back : 0), pop: popM, extra };
          e41R = mpS.R;
        }
        if (popM < mpS.pop) mpS.R *= popM / Math.max(1e-9, mpS.pop);
        mpS.pop = popM;
        if (FX.call && sMobX > 1 && !mpS.deep) {
          mpS.deep = true;
          mpS.R += (sMobX - 1) * mp.poolS * menIdx;
        }
        mpS.R += (mp.classS / 12) * menIdx + mp.gainKm * regainKm;
        const want = reinfS;
        reinfS = Math.min(reinfS, mpS.R / mp.tauS);
        mpS.R -= reinfS;
        lastCall = reinfS;
        if (mn && mn.c.parts.comb) {
          if (mn.pop != null && popM < mn.pop) mn.taken *= popM / Math.max(1e-9, mn.pop);
          mn.pop = popM;
          mn.came =
            !arows || S < arows[Math.min(t, arows.length - 1)][AR.S]
              ? Math.min(
                  Math.max(0, want - reinfS),
                  mn.c.month * popM * 1000,
                  Math.max(0, mn.c.most * mn.c.exempt * popM * 1000 - mn.taken)
                )
              : 0;
          mn.taken += mn.came;
          reinfS += mn.came;
        }
        if (FX.cauc && cutOff && held[tcIdx] && popM > 0) reinfS *= 1 - (R[tcIdx].pop + refg[tcIdx]) / popM;
      }
      let evSent = 0;
      if (evR) {
        if (evR.districts == null) evR.districts = ev.districts * Math.min(1, menIdx);
        else if (popM < evR.pop) evR.districts *= popM / Math.max(1e-9, evR.pop);
        evR.pop = popM;
        const left = evR.quiet + evR.districts;
        if (S < ev.under && left > 1) {
          evSent = Math.min(ev.rate, left);
          evR.quiet *= 1 - evSent / left;
          evR.districts *= 1 - evSent / left;
          reinfS += evSent;
        }
      }
      const real =
        y44 && newRules
          ? { repl: am && amP.cas ? am.gR44 : R44x.repl, tanks: R44x.tanks, air: R44x.air }
          : { repl: 50, tanks: am ? am.gT43 : 600, air: 300 };
      const extraFlow = gm(t).extraMen - gm(t - 1).extraMen;
      const gNet = 0.5 * (gCas - gPris) + gPris;
      let replG = opt.fixedFlows ? (scen ? 119 : real.repl) : real.repl + extraFlow;
      if (scen && y44 && newRules) {
        const dSav = (1 - wW) * (gm(t).savings - gm(t - 1).savings);
        replG = Math.min(REPL_CAP44, gNet) + Math.max(0, dSav);
        if (mp) replG = (1 - wW) * Math.min(REPL_CAP44, gNet) + wW * real.repl + Math.max(0, dSav);
      }
      if (mp) {
        if (!mpG)
          mpG = { perm: 0.5 * ((base.y41 ? base.y41.gCas : 0) + (base.y42 ? base.y42.gCas : 0)), D: 0 };
        const mo = T0 + t,
          pool = mp.poolG0 + (mp.classG * mo) / 12,
          rest =
            mp.restG0 +
            (mp.restG * mo) / 12 +
            wW * (gfull ? interpA(GM.DATA.westLoss, mo) * qG.westLossX : interpA(WESTPERM, mo));
        const need = Math.max(0, (gfull ? gm(t).Wtot : gm(t).W) - mpG.D + mpG.perm + gNet + rest - pool),
          cut = Math.min(replG, need);
        replG -= cut;
        mpG.D += cut;
        mpG.perm += gNet;
        mpG.pool = pool;
        mpG.used = (gfull ? gm(t).Wtot : gm(t).W) - mpG.D + mpG.perm + rest;
      }
      const tankSup0 =
        (opt.fixedFlows
          ? scen
            ? real.tanks * 1.25
            : real.tanks
          : (real.tanks * y5(t) * gm(t).tanksEast) / gr(t).tanksEast) * (cqM ? cqM.lab : 1);
      const airSup0 =
        (opt.fixedFlows
          ? scen
            ? real.air * 1.3
            : real.air
          : (real.air * y5(t) * gm(t).airEast) / gr(t).airEast) * (cqM ? cqM.lab : 1);
      const v1L = opt.lossRule === 'v1';
      const sRate = sCas / S,
        gRate = (gCas - 0.75 * gPris) / G;
      const lost = {
        St: v1L ? 3.4 * sCas : LOSS.sT * St * sRate,
        Sa: v1L ? 3.2 * sCas : LOSS.sA * Sa * sRate,
        Gt: v1L ? 4.2 * gCas : LOSS.gT * Gt * Math.min(0.5, gRate),
        Ga: v1L ? 2.0 * gCas : LOSS.gA * Ga * Math.min(0.5, gRate)
      };
      if (am && amP.front) {
        const actA = cp ? cp.airQuiet + ((1 - cp.airQuiet) * (act0 - cp.quiet)) / (1 - cp.quiet) : act0,
          gear = cp ? cp.gear : { St: 1, Gt: 1, Sa: 1, Ga: 1 };
        const x = Math.sqrt(Math.max(1, StF) * Math.max(1, Gt * gFuelX)) * act0,
          y = Math.sqrt(Math.max(1, SaF * amR.fly) * Math.max(1, Ga * westAir * gFuelX)) * actA;
        amR.lT = Math.min(am.mostT * StF, gear.St * am.lST * x + (am.pockT * StF * prisAdv) / Math.max(1, S));
        amR.lA = Math.min(am.mostA * SaF, gear.Sa * am.lSA * y + (am.pockA * SaF * prisAdv) / Math.max(1, S));
        amR.idle = am.idle * Sa * amR.fly;
        lost.St = amR.lT;
        lost.Sa = amR.lA + amR.idle;
        lost.Gt = Math.min(0.5 * Gt, gear.Gt * am.lGT * x * (1 + am.retT * Math.min(1, back / am.retKm)));
        lost.Ga = Math.min(0.5 * Ga, gear.Ga * am.lGA * y);
      }
      const m0 = { G, S, Gt, St, Ga, Sa };
      const sNet = opt.v1Net ? 0.5 * sCas : pris + F_NET * (sCas - pris);
      if (cp && gDyn && sDyn)
        campLoss(cp, cs, [
          {
            D: gDyn,
            share: gShare,
            men: G,
            pris: gPris,
            net: gNet - gPris,
            repl: replG,
            back: a => stood[a] - depth[a]
          },
          {
            D: sDyn,
            share: sShare,
            men: S,
            pris,
            net: sNet - pris,
            repl: reinfS,
            back: a => depth[a] - stood[a]
          }
        ]);
      if (mn) {
        const a = teethNext(mn.c, mn.S, S, Math.max(100, S - sNet + reinfS), sNet, pris, reinfS),
          b = teethNext(mn.c, mn.G, G, Math.max(500, G - gNet + replG), gNet, gPris, replG);
        const at = v => {
          const y = Math.max(0.05, v[Math.min(t, v.length - 1)]);
          return (mn.c.arms * mn.c.turn * (1 - y)) / (1 - mn.c.turn);
        };
        mn.S = a.x;
        mn.G = b.x;
        mn.tS = mn.c.ref ? Math.max(0, a.t - at(mn.c.ref.s)) : 0;
        mn.tG = mn.c.ref ? Math.max(0, b.t - at(mn.c.ref.g)) : 0;
        mn.perm += sNet;
        mn.ref += arows
          ? arows[Math.min(t, arows.length - 1)][AR.nS] * arows[Math.min(t, arows.length - 1)][AR.S]
          : sNet;
      }
      S = Math.max(100, S - sNet + reinfS);
      G = Math.max(500, G - gNet + replG);
      if (stayF < 1) G = Math.min(G, G44 * stayF);
      if (ddRef != null) G = Math.min(G, ddCap);
      const capT = newRules ? Math.max(0, q.dT * G - (Gt - lost.Gt)) : Infinity,
        capA = newRules ? Math.max(0, q.dA * G - (Ga - lost.Ga)) : Infinity;
      const tankSup = Math.min(tankSup0, capT),
        airSup = Math.min(airSup0, capA);
      if (am) {
        if (amPop != null && pop0 < amPop) {
          const f = 1 - (am.rearLost * (amPop - pop0)) / amPop;
          St = StF + (St - StF) * f;
          Sa = SaF + (Sa - SaF) * f;
        }
        amPop = pop0;
        const left = Math.max(0, StF - (amR.lT != null ? amR.lT : (lost.St * StF) / Math.max(1, St))),
          leftA = Math.max(
            0,
            SaF -
              (amR.lA != null
                ? amR.lA + (amR.idle * SaF) / Math.max(1, Sa)
                : (lost.Sa * SaF) / Math.max(1, Sa))
          );
        const a = issue(
            left,
            Math.max(0, St + prodT - lost.St - left),
            prodT,
            S,
            am.issT,
            am.drawT,
            am.normT,
            am.capT
          ),
          b = issue(
            leftA,
            Math.max(0, Sa + prodA - lost.Sa - leftA),
            prodA,
            S,
            am.issA,
            am.drawA,
            am.normA,
            am.capA
          );
        StF = left + a;
        SaF = leftA + b;
        amR.iT = a;
        amR.iA = b;
      }
      St = Math.max(50, St + prodT - lost.St);
      Sa = Math.max(50, Sa + prodA - lost.Sa);
      Gt = Math.max(50, Gt + tankSup - lost.Gt);
      Ga = Math.max(50, Ga + airSup - lost.Ga);
      const qNow = quality ? { qS: quS, qG: quG, q0S, q0G, ge0: ge00, qEdge } : {};
      if (quality) {
        const act = 0.5 + 0.5 * Math.min(1, Math.abs(moveSum) / 60),
          yq = y44 ? 1944 : 1943;
        if (am) {
          const tr = (now, was) =>
            rr && amP.train
              ? Math.max(am.trLo, Math.min(am.trHi, Math.pow(was / Math.max(0.002, now), am.tau)))
              : 1;
          amR.nS = sNet / Math.max(1, m0.S);
          amR.nG = gNet / Math.max(1, m0.G);
          amR.trS = tr(amR.nS, rr ? rr[AR.nS] : 1);
          amR.trG = tr(amR.nG, rr ? rr[AR.nG] : 1);
        }
        XQ.S = xpNext(
          'S',
          XQ.S,
          m0.S,
          sCas - pris,
          pris,
          reinfS,
          S,
          act,
          QL.densS[yq] * (am ? amR.trS : 1),
          QL.etaS * Math.min(1, Math.max(0, -moveSum) / QL.etaKm)
        );
        XQ.G = xpNext(
          'G',
          XQ.G,
          m0.G,
          gCas - gPris,
          gPris,
          replG,
          G,
          act * (1 - Math.min(0.5, garrisonMen / Math.max(1, m0.G))),
          QL.densG[yq] * (am ? amR.trG : 1)
        );
        if (mn && mn.c.parts.teeth && mn.c.ref) {
          XQ.S = Object.assign({}, XQ.S, { sea: XQ.S.sea * (1 - Math.min(1, mn.tS)) });
          XQ.G = Object.assign({}, XQ.G, { sea: XQ.G.sea * (1 - Math.min(1, mn.tG)) });
        }
        quS = qOf(XQ.S, base.p) / q0.S;
        quG = qOf(XQ.G, base.p) / q0.G;
      }
      if (pl) pl.took = pris / Math.max(1, S + pris);
      out.months.push({
        ...(ro ? { ro: { B: roB, k: prisK } } : {}),
        ...(wt
          ? {
              wt: {
                S: wtR ? wtR.S : 0,
                C: wtR ? wtR.C : 0,
                cut: wtR ? wtR.cut : 0,
                s: wmR ? wmR.s : 0,
                m: wmR ? wmR.m : 0
              }
            }
          : {}),
        ...(alR ? { al: Object.assign({}, alR) } : {}),
        ...(awR ? { aw: awR } : {}),
        ...(hmR ? { hm: hmR } : {}),
        ...(mn
          ? {
              mn: {
                S: mn.S,
                G: mn.G,
                xS: mx.S,
                xG: mx.G,
                k: mx.k,
                came: mn.came,
                taken: mn.taken,
                gone: mn.gone
              }
            }
          : {}),
        ...(cp ? { cp: campRecord(cs) } : {}),
        ...(st
          ? {
              st: {
                t: tired,
                w: way,
                h: Object.fromEntries(axes.map(a => [a, ran[a] && (ran[a].hg > 0 || ran[a].hs > 0) ? 1 : 0]))
              }
            }
          : {}),
        ...(evR ? { ev: { left: evR.quiet + evR.districts, sent: evSent } } : {}),
        ...(am ? { am: Object.assign({ StF, SaF }, amR) } : {}),
        ...(gfull ? { gf: { phi: gPhi, fuelX: gFuelX, arms: gArms } } : {}),
        ...(pp
          ? { pe: { pop, ref: refg.reduce((x, y) => x + y, 0), fled, lab: labIdx, flee: pp.flee } }
          : {}),
        ...(opt.trace
          ? {
              tr: {
                g: Object.assign({}, gShare),
                s: Object.assign({}, sShare),
                ea: Object.assign({}, lastEa)
              }
            }
          : {}),
        ...qNow,
        ...(mp ? { mp: { R: mpS.R, gUsed: mpG.used, gPool: mpG.pool, gCut: mpG.D } } : {}),
        ...(cqM ? { cq: Object.assign({ fStock: cqS.fStock }, cqM) } : {}),
        m,
        depth: Object.assign({}, depth),
        move: moveSum + flSum,
        sBreak,
        G,
        S,
        Gt,
        St,
        Ga,
        Sa,
        A,
        eqT,
        eqA,
        fuelIdx,
        fuelNeed,
        fuelEff,
        foodIdx,
        popIdx,
        prodT,
        prodA,
        oilAvail,
        tS,
        aS,
        sCas,
        gCas,
        gPris,
        pris,
        eq,
        edge,
        supply,
        ...(opt.mend ? { winterX: WINTER2[m] ? wx2 : 1, SK } : {}),
        ...(fo ? { fo: fo.z[Math.min(SEASONS - 1, Math.floor(t / 3))] } : {}),
        ...(over ? { over: true } : {}),
        sig: Object.assign({}, sig),
        replG,
        tankSup,
        airSup,
        tankSup0,
        airSup0,
        lorryIdx,
        rail: Object.assign({}, rail),
        diag,
        m0,
        lost,
        lostRegions: R.filter((g, i) => !held[i]).map(g => g.id),
        reinfS,
        garrison: garrisonMen,
        ...(rl ? { rl: { g: rl.g, share: rl.share } } : {}),
        ...(fl ? { fl: flSum } : {}),
        ...(rt ? { rt: rt.rho } : {}),
        ...(pu ? { pu: pu.share } : {}),
        ...(dd ? { dd: { r: ddR, cap: ddRef != null ? ddCap : null, ref: ddRef } } : {}),
        ...(wn
          ? {
              wn: {
                grain: wonG,
                works: wonW,
                foodLoss,
                west: WL.filter(w => w.wonAt != null).length,
                regions: R.filter((g, i) => !held[i] && g.wonAt != null).map(g => g.id),
                wp:
                  WL.reduce((x, w) => x + (w.occ ? 0 : w.pop), 0) +
                  R.reduce((x, g, i) => x + (!held[i] && g.wonAt != null ? g.pop : 0), 0)
              }
            }
          : {})
      });
    }
    if (hm) out.got = hm.got;
    if (am) out.fr41 = fr41;
    out.end = out.months[Math.min(11, nT - 1)];
    out.end44 = out.months[nT - 1];
    out.start = start;
    out.german = {
      west: wW,
      mob,
      extraDec42: gS.months[T0 - 1].extraMen,
      extraDec43: gS.months[30].extraMen
    };
    out.qG = qG;
    out.gec = gS.months.map((x, i) => ({
      A: x.A,
      tp: x.tanksProd,
      ap: x.airProd * (i === 32 ? 1 + (1 - wW) * (2450 / 1700 - 1) : 1)
    }));
    if (evP.y45 && wW > 0)
      for (let t = 24; t < nT; t++) {
        const x = gS.months[gLast];
        out.gec.push({ A: x.A * y5(t), tp: x.tanksProd * y5(t), ap: x.airProd * y5(t) });
      }
    if (scen && base.months && base.months[0] && base.months[0].ec && base.months[0].mk) {
      const bm = base.months,
        n = bm.length,
        OIL = { 1941: 33.0, 1942: 22.0 },
        Y41 = 95.6 / E.REAL43.grain - WEST_LANDS.reduce((x, w) => x + w[2], 0);
      const dOf = m => ({ N: m.depth.N, C: m.depth.C, S: m.depth.S - 1500, K: m.cauc }),
        ref0 =
          am && arows
            ? [0, 0, arows[0][AR.S], arows[0][AR.StF], arows[0][AR.SaF]]
            : opt.eqRef && opt.eqRef[0] && opt.eqRef[0].length > 4
              ? opt.eqRef[0]
              : null,
        n43 = GM.DATA.need43;
      const e = { sPop: [], sOil: [], sFd: [], sFu: [], sR: new Array(n).fill(null), gFu: [], gOil: [] };
      bm.forEach((m, t) => {
        const d = dOf(m),
          held = WEST_LANDS.filter(w => d[w[0]] < w[1]),
          wPop = held.reduce((x, w) => x + w[5], 0),
          wGr = held.reduce((x, w) => x + w[2], 0),
          yr = +m.m.slice(0, 4);
        const P = m.ec.pop + wPop;
        e.sPop.push(P);
        e.sOil.push(OIL[yr] * m.ec.oX);
        if (m.ec.hm && m.ec.hm.f != null) e.sFd.push(m.ec.hm.f);
        else
          e.sFd.push(
            (m.ec.gr * (t < 15 ? Y41 : 1) + wGr + (ll && yr === 1942 ? E.LL43.food : 0)) /
              Math.max(1e-9, P) /
              ((1 + E.LL43.food) / E.REAL43.pop)
          );
        e.sFu.push(
          Math.min(
            1,
            m.ec.fuelIdx /
              Math.max(
                0.05,
                ref0
                  ? (0.45 * m.sMen) / ref0[2] +
                      (0.25 * (am ? fr41.t[t] : m.sTanks)) / ref0[3] +
                      (0.3 * (am ? fr41.a[t] : m.sAir)) / ref0[4]
                  : 1
              )
          )
        );
        e.gFu.push(
          gfull
            ? gS.months[t].fuelEast /
                fuel43 /
                Math.max(
                  0.05,
                  (n43.w[0] * m.gMen) / n43.G + (n43.w[1] * m.gTanks) / n43.Gt + (n43.w[2] * m.gAir) / n43.Ga
                )
            : null
        );
        const tt = t - n;
        e.gOil.push(
          cq && e41F
            ? Math.min(
                cq.oilCap,
                FIELDS.reduce(
                  (x, [f, kt]) =>
                    x +
                    (e41F[f] == null || e41F[f] > tt
                      ? 0
                      : kt * cq.oilCeil * Math.max(0, Math.min(1, (tt - e41F[f] - cq.oilLag) / cq.oilRamp))),
                  0
                )
              )
            : null
        );
      });
      if (mp && e41R != null) {
        let r = e41R;
        e.sR[n - 1] = r;
        for (let t = n - 1; t >= 1; t--) {
          r =
            Math.max(0, r - ((mp.classS / 12) * e.sPop[t]) / E.REAL43.pop + Math.max(0, bm[t].mk.sm)) /
            Math.min(1, e.sPop[t] / e.sPop[t - 1]);
          e.sR[t - 1] = r;
        }
      }
      out.e41 = e;
    }
    return out;
  }

  function germanSeries(qG, wW, mob, go) {
    const gS = GM.runG(qG, Object.assign({ west: wW, mob }, go || {})),
      gR = GM.runG(qG, { west: 1, mob: 1 });
    const real = M.getRef().gMen,
      T = M.MONTHS.length;
    const gs = {
      start: { men: gS.start.men, tanks: gS.start.tanks, airX: gS.start.air / gR.start.air },
      extraFlow: [],
      tankX: [],
      airX: [],
      lorry: []
    };
    for (let t = 0; t < T; t++) {
      const s = gS.months[t],
        r = gR.months[t],
        menRatio = (real[t] + s.extraMen) / real[t];
      gs.extraFlow.push(t === 0 ? 0 : s.extraMen - gS.months[t - 1].extraMen);
      gs.tankX.push(s.tanksEast / r.tanksEast);
      gs.airX.push(s.airEast / r.airEast);
      gs.lorry.push(
        Math.pow(s.lorry / menRatio, 0.5) * Math.pow(Math.max(0.05, s.fuelEast / r.fuelEast / menRatio), 0.3)
      );
    }
    gs.replX41 = 1 + (gS.months[6].extraMen - gS.months[0].extraMen) / (M.PROD.gRepl41 * 6.5);
    return gs;
  }

  function detailed(L, i, seed, gs, ec, ln) {
    const r = rngFrom(seed + i * 7919),
      rx = rngFrom(seed * 13 + i * 31),
      rl = rngFrom(seed * 17 + i * 37),
      rf = rngFrom(seed * 19 + i * 41);
    const p = M.sampleParams(r, rx, rl, rf);
    const o = M.run(L, p, gs, ec, ln);
    o.p = p;
    o.L = L;
    if (ec) o.ec42 = ec;
    if (ln) Object.defineProperty(o, 'ln', { value: ln, enumerable: false, writable: true });
    return o;
  }

  function runWar(opt, i, seed) {
    const L0 = opt.levers || (opt.scenario ? M.LEVERS_SCEN : M.LEVERS_REAL);
    const L1 = opt.levers41 ? Object.assign({}, L0, opt.levers41) : L0;
    const L =
      opt.scenario && opt.sixth
        ? Object.assign({}, L1, { cityFreed: (opt.sx && opt.sx.freed != null ? opt.sx : SIXTH).freed })
        : L1;
    const q = sample43(rngFrom(seed * 101 + i), opt.scenario, opt);
    if (opt.scenario && opt.fortune) foNarrow(q, opt);
    if (opt.fix) Object.assign(q, opt.fix);
    let gs = null;
    if (opt.scenario && opt.german === 'model') {
      const wW = opt.west != null ? opt.west : 0,
        mob = opt.mob != null ? opt.mob : 0.5;
      gs = germanSeries(Object.assign(GM.sampleG(GM.rngFrom(q.gSeed)), opt.gq || {}), wW, mob, {
        full: !!opt.gfull,
        arm: opt.armMob,
        soon: opt.soon
      });
    } else if (opt.scenario && opt.soon) {
      gs = germanSeries(Object.assign(GM.sampleG(GM.rngFrom(q.gSeed)), opt.gq || {}), 1, 1, {
        full: !!opt.gfull,
        soon: opt.soon
      });
    }
    const ln = opt.scenario && opt.net && opt.hubs ? lines41(q, opt) : null;
    const ec = opt.scenario && opt.econ41 === 'regions' ? econ42(q, L, opt, ln) : null;
    const base = detailed(L, i, seed, gs, ec, ln);
    for (const m of base.months) {
      const w = M.K.airSeason[m.m];
      m.FRfair = w ? (m.FR * Math.pow(w[1], 0.2)) / Math.pow(w[0], 0.25) : m.FR;
    }
    return { base, res: run43(base, q, opt), q };
  }

  function monte(opt, n = 400, seed = 1943) {
    M.setRef();
    const runs = [];
    for (let i = 0; i < n; i++) runs.push(runWar(opt, i, seed));
    return runs;
  }
  const RULES = [
    'v1',
    'gapAt',
    'lossRule',
    'v1Rail',
    'fixedFlows',
    'logistics',
    'backHaul',
    'v1Net',
    'months',
    'reservesFirst',
    'fixedCommit',
    'oldSeason',
    'season',
    'v1Rules',
    'fuelAbs',
    'oldRanges'
  ];
  function eqRef(n = 200, o = {}) {
    const r = {};
    for (const k of RULES) if (o[k] != null) r[k] = o[k];
    const runs = monte(Object.assign(r, { scenario: false }), n);
    const med = a => {
      const s = a.slice().sort((x, y) => x - y);
      return s[Math.floor(s.length / 2)];
    };
    return runs[0].res.months.map((_, t) => [
      med(runs.map(r => r.res.months[t].eqT)),
      med(runs.map(r => r.res.months[t].eqA)),
      med(runs.map(r => r.res.months[t].m0.S)),
      med(runs.map(r => r.res.months[t].m0.St)),
      med(runs.map(r => r.res.months[t].m0.Sa))
    ]);
  }
  module.exports = {
    ROUT,
    WINTER,
    SPRING,
    springDay,
    springOpen,
    WATER,
    wtDraw,
    wtRiver,
    wtMines,
    ALLY,
    alDraw,
    alSplit,
    alFront,
    AIR,
    awDraw,
    awMonth,
    BAKU,
    MEN,
    CENTRES,
    homeRef,
    CAMP,
    STRAIN,
    EVEN,
    arefOf,
    ARMS,
    AR,
    econ42,
    partLost,
    run43,
    runWar,
    monte,
    sample43,
    eqRef,
    germanSeries,
    MONTHS43,
    MONTHS,
    EVENTS,
    EVENTS45,
    REAL_DATES,
    R44,
    M,
    GM
  };
});
