defineModule('war-1941-42.js', function (module, exports, require) {
  (function (root) {
    'use strict';

    const MONTHS = [
      '1941-06',
      '1941-07',
      '1941-08',
      '1941-09',
      '1941-10',
      '1941-11',
      '1941-12',
      '1942-01',
      '1942-02',
      '1942-03',
      '1942-04',
      '1942-05',
      '1942-06',
      '1942-07',
      '1942-08',
      '1942-09',
      '1942-10',
      '1942-11',
      '1942-12'
    ];
    const AXES = ['N', 'C', 'S'];
    const MILES = {
      N: [
        ['Daugavpils', 300],
        ['Pskov', 520],
        ['Luga', 720],
        ['Shlisselburg', 850],
        ['Tikhvin', 950]
      ],
      C: [
        ['Minsk', 330],
        ['Smolensk', 640],
        ['Vyazma', 870],
        ['Moscow', 1080]
      ],
      S: [
        ['Kiev', 450],
        ['Kharkov', 750],
        ['Rostov', 1000],
        ['Voronezh', 1150],
        ['Stalingrad', 1500],
        ['Astrakhan', 1750]
      ]
    };
    const CAUC = [
      ['Maikop', 300],
      ['Mozdok', 540],
      ['Grozny', 650],
      ['Derbent', 800],
      ['Baku', 1000]
    ];

    const K = {
      paceK: { N: 1191, C: 1018, S: 501 },

      railRate: 240,
      lorryRange: 310,
      overrun: 130,

      season: {
        '1941-10': 0.529,
        '1941-11': 0.091,
        '1941-12': 0.03,
        '1942-01': 0.03,
        '1942-02': 0.03,
        '1942-03': 0.03,
        '1942-04': 0.1,
        '1942-05': 0.6,
        '1942-10': 0.1,
        '1942-11': 0.2,
        '1942-12': 0.05
      },
      pockets: 0.484,
      pocket42: 0.5,
      donDays: 14,

      sOffWinter: 2.9,

      gCas: 142.5,
      sCas: 215.5,

      winterRegain: 15.0,

      sTank: { 1941: 0.223, 1942: 0.097 },
      gTank: 0.169,
      gTankWinter: 0.57,
      sAir: { 1941: 0.2, 1942: 0.07 },
      gAir: 0.141,
      stalX: 1.0,
      uranusX: 0.85,

      lostReal: [
        0.05, 0.3, 0.42, 0.5, 0.55, 0.58, 0.6, 0.6, 0.6, 0.6, 0.58, 0.56, 0.55, 0.6, 0.65, 0.66, 0.66, 0.66,
        0.64
      ],
      donetsDays: 25,
      kievWdZ: 0.85,
      kievPrisZ: 0.3,
      kievPrisB: 0.6,

      mosOnlyX: 1.15,
      mosOnlyCulm: 1.3,
      mosOnlyAct: 0.6,

      kharkovX: 1.18,
      khDonets: 1.15,

      kharkovWin: { s: 120, g: 70 },

      soltsy: 4,

      lineDef: {
        dvina: { req: 10, H: 5, q: 0.5 },
        velikaya: { req: 8, H: 5, q: 0.4 },
        minsk: { req: 10, H: 4, q: 0.5 },
        dvinaDnieper: { req: 25, H: 6, q: 0.35 },
        dubno: { req: 12, H: 6, q: 0.4 },
        stalinLine: { req: 15, H: 8, q: 0.35 },
        dnieperS: { req: 15, H: 8, q: 0.35 }
      },
      linePool: 57,
      linePoolX: 0.056,

      echelon: 670,
      alertDays: 40,
      slowDays: 71,

      lineDensE: 0.8,

      lineSup: [1.1, 0.4],

      lineFailAlert: 0.4,

      lineFailCut: [0.15, 0.45],
      lineFailPris: 1,
      lineFailDep: 0.3,

      lugaVel: 3,

      xp: {
        S: {
          ld0: 0.75,
          sea0: 0.05,
          dens: { 1941: 0.45, 1942: 0.55 },
          kF: 1.6,
          promo: 0.08,
          qP: 0.8,
          seaIn: 0.05,
          Imax: 1.6,
          eta: 0.05,
          pool: false
        },
        G: {
          ld0: 1.0,
          sea0: 0.7,
          ldX: 0.9,
          seaX: 0.45,
          dens: { 1941: 0.85, 1942: 0.75 },
          kF: 1.6,
          promo: 0.12,
          qP: 0.8,
          seaIn: 0.25,
          Imax: 1.1,
          eta: 0.02
        },

        kPocket: 1.0,
        kSummer: 1.2,
        green: 1.5,
        learn: 0.25,
        surv: 0.3
      },

      mechEff: 0.1,
      alertEvac: 0.4,

      earlyDebit: 0.5,

      lostW: 0.5,
      capture: 0.6,
      captureFrom: 2,
      captureWeeks: 10,
      moscowInd: 0.07,

      sEarly: 0.55,
      kievDays: 34.4,
      kievRed: 19.3,
      kievNoDiv: 1.6,
      kievWdPace: 0.75,
      lugaDays: 35.5,
      driveN: 0.147,
      driveFloor: 0.4,

      seasonS: { '1941-10': 0.797, '1941-11': 0.499 },

      capN: 950,

      sCas42X: 3.2,
      gCas42X: 0.5,

      cityLoss: {
        moscow: { pris: 350, kw: 175, g: 40 },

        moscowSpent: { pris: 30, kw: 100, g: 40 },

        leningrad: { pris: 280, kw: 0, g: 5 },

        stalingrad: { pris: 40, kw: 30, g: 20 },

        astrakhan: { pris: 25 },
        grozny: { pris: 20 },
        kerch: { pris: 170, kw: 30, g: 8 },
        sevastopol: { pris: 95, kw: 60, g: 25 }
      },

      allies: { donShare: 0.4, pow: 0.07 },
      mosFlank: 0.7,

      uranusWin: { s: 320, g: 60 },
      uranusFail: { s: 150, g: 0 },

      airSeason: {
        '1941-10': [0.5, 0.5],
        '1941-11': [0.5, 0.5],
        '1941-12': [0.4, 0.7],
        '1942-01': [0.4, 0.7],
        '1942-02': [0.4, 0.7],
        '1942-03': [0.6, 0.8],
        '1942-04': [0.5, 0.5],
        '1942-11': [0.6, 0.6],
        '1942-12': [0.4, 0.7]
      },

      airDim: { move: 0.6, stand: 0.85 },

      noLLProd: 0.96,
      goldFrom: 10,
      goldProd: 1.03,

      lineBattle: 25,
      kievPrisD: 0.6,
      kievWin: 21,
      lineG: 0.3,

      astrPace: 400,
      astrFlank: 0.1,

      caucW: { '1942-10': 0.7, '1942-11': 0.3, '1942-12': 0.1 },
      caucL: { '1942-10': 1, '1942-11': 0.5, '1942-12': 0.3 },

      caucShare: 0.75,
      caucGap: 650,
      caucGapX: 0.35,

      mosDef41: { '1941-08': 0.25, '1941-09': 0.25, '1941-10': 0.119, '1941-11': 0.566 },

      offFront: 0.26,
      mozhaisk: 930,
      offFront41: 0.22,

      railLag42: 0.927,
      railRate42X: 1.663,

      lorryMud: 0.45,

      railLag: 0.8
    };
    const PROD = {
      sTanks41: 1100,
      sTanks42: 2050,
      sAir41: 1300,
      sAir42: 2100,
      sMen41: 844,
      sMen42: 459,
      gTanksE41: 123,
      gTanksE42: 136,
      gAir41: 250,
      gAir42: 300,
      gRepl41: 80,
      gRepl42: 95,
      gTanksRefit: 250
    };
    const START = { gMen: 3300, gTanks: 3600, gAir: 2800, sMen: 2900, sTanks: 22600, sAir: 20000 };

    const LEVERS_REAL = {
      label: 'Reality',
      start: '1941-06-22',
      gMen: 3300,
      gTanks: 3600,
      gAirX: 1.0,
      lorries: 1.0,
      fuel: 1.0,
      fuel42: 1.0,
      railX: 1.0,

      sMen: 2900,
      alert: 0,
      aid: 'll',
      farEastHeld: 0,
      gProdX: 1.0,
      gReplX: 1.0,
      sProdX: 1.0,
      kievDiversion: true,
      moscowKm: 1080,
      moscow42: false,
      plan42: 'blue',
      moscowDef: 0.65,
      blueStart: '1942-07',
      supplyLimit: true,
      caucShare: 0.75,
      sEff: 1.0,
      ln_dvina: 0,
      ln_velikaya: 0,
      ln_minsk: 0,
      ln_dvinaDnieper: 0,
      ln_dubno: 0,
      ln_stalinLine: 0,
      ln_dnieperS: 0,

      stavka41: 'south',
      stavka42: 'moscow',

      sovDepth: false,
      mechCorps: false,
      kievWithdraw: 'none',
      winterLimited: false,
      noKharkov: false
    };
    const LEVERS_SCEN = Object.assign({}, LEVERS_REAL, {
      label: 'Scenario',
      start: '1941-06-01',
      gMen: 3900,
      gTanks: 3800,
      gAirX: 1.5,
      lorries: 1.1,
      fuel: 1.05,
      fuel42: 1.2,
      railX: 1.0,

      sMen: 3700,
      alert: 1,
      aid: 'gold',
      farEastHeld: 0.5,

      gProdX: 1.3,
      gReplX: 1.25,
      sProdX: 1.0,

      kievDiversion: true,
      moscow42: true,
      plan42: 'moscowBlue',
      moscowDef: 0.65,
      blueStart: '1942-07',
      caucShare: 0.75
    });

    const PRIORS = {
      mudOct: [0.7, 1.3],
      mudNov: [0.7, 1.3],
      thaw: [0.7, 1.3],

      reserveE: [0.5, 1.0],

      alpha: [0.1, 0.5],
      alphaSet: [0.5, 0.9],

      mosRes: [0.6, 1.4],

      railE: [0.7, 1.3],

      lorryE: [0.7, 1.3],

      pocketE: [0.5, 1.5],

      exchD: [-0.4, 0.4],

      gExchD: [-0.4, 0.4],

      alertPace: [0.6, 0.85],
      alertLeak: [1.15, 1.6],
      alertAir: [0.4, 0.7],
      alertSummer: [0.8, 1.0],
      railTime: [0.3, 0.7],

      winterD: [-0.5, 0.6],

      defX: [0.8, 1.2],

      stalX: [0.85, 1.35],

      uranusX: [0.75, 1.3],

      culm: [1.0, 2.0],
      blueRecover: [2, 6],

      blueWear: [0.1, 0.3],

      astr: [0.7, 1.3],

      steppeNov: [0.4, 0.8],

      hub: [0.5, 0.8],

      tikhvin: [0.8, 1.0],

      luga: [0.8, 1.2],

      lugaRes: [0.3, 0.9],

      siege: [2.5, 4.5],

      keep: [0.4, 1.0],

      donets: [0.6, 1.4],

      kharkovX: [1.0, 1.5],

      khDelay: [4, 8],

      kievWd: [0.65, 0.85],

      kievDelay: [2, 4],

      flankCost: [0.15, 0.35]
    };

    const PRIORSL = {
      lineE: [0.75, 1.25]
    };

    const PRIORSF = {
      oil42: [0.4, 1.6]
    };
    const LINE_KEYS = ['dvina', 'velikaya', 'minsk', 'dvinaDnieper', 'dubno', 'stalinLine', 'dnieperS'];
    const LINE_STOPS = [
      ['None', { dvina: 0, velikaya: 0, minsk: 0, dvinaDnieper: 0, dubno: 0, stalinLine: 0, dnieperS: 0 }],
      [
        'Plausible',
        { dvina: 0.5, velikaya: 0, minsk: 0, dvinaDnieper: 1, dubno: 0, stalinLine: 0.5, dnieperS: 0 }
      ],
      [
        'Somewhat plausible',
        { dvina: 1, velikaya: 0.5, minsk: 0.5, dvinaDnieper: 1, dubno: 0.5, stalinLine: 1, dnieperS: 0.5 }
      ],
      ['Possible', { dvina: 1, velikaya: 1, minsk: 1, dvinaDnieper: 1, dubno: 1, stalinLine: 1, dnieperS: 1 }]
    ];
    const PRIORSX = {
      xpLead: [0.3, 0.6],

      xpSea: [0.15, 0.35],

      xpInst: [0.6, 1.0]
    };
    const mid = r => (r[0] + r[1]) / 2;
    function sampleParams(rng, rngX, rngL, rngF) {
      const p = {};
      for (const [k, v] of Object.entries(PRIORS)) p[k] = rng ? v[0] + (v[1] - v[0]) * rng() : mid(v);
      for (const [k, v] of Object.entries(PRIORSF)) p[k] = rngF ? v[0] + (v[1] - v[0]) * rngF() : mid(v);
      for (const [k, v] of Object.entries(PRIORSX)) p[k] = rngX ? v[0] + (v[1] - v[0]) * rngX() : mid(v);
      for (const [k, v] of Object.entries(PRIORSL)) p[k] = rngL ? v[0] + (v[1] - v[0]) * rngL() : mid(v);
      for (const k of LINE_KEYS) {
        p['lf_' + k] = rngL ? rngL() : 0.5;
        p['lc_' + k] = rngL ? rngL() : 0.5;
      }
      return p;
    }

    const comp = (men, tanks, air, w) => Math.pow(men, w[0]) * Math.pow(tanks, w[1]) * Math.pow(air, w[2]);
    const GWT = [0.5, 0.25, 0.25],
      SWT = [0.6, 0.2, 0.2];
    const monthDays = m => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
    const dateIn = (m, frac) =>
      `${m}-${String(Math.max(1, Math.min(monthDays(m), Math.round(frac * monthDays(m))))).padStart(2, '0')}`;
    let REF = null;

    const dev = (v, ref, e) => (REF && ref > 0 ? Math.pow(v / ref, e) : 1);

    function run(L, p, gs, ec, ln) {
      const o = { levers: L.label, months: [] };
      const g0 = gs ? gs.start : { men: L.gMen, tanks: L.gTanks, airX: L.gAirX };
      const TR = { xp: [], xS: [], xG: [], city: [] };
      Object.defineProperty(o, 'track', { value: TR, enumerable: false });

      const MOVING = new Set(['1941-06', '1941-07', '1941-08', '1941-09', '1942-07', '1942-08']);
      const airUse = m => Math.pow(g0.airX, (MOVING.has(m) ? K.airDim.move : K.airDim.stand) - 1);
      let G = { men: g0.men, tanks: g0.tanks, air: START.gAir * g0.airX };
      let S = { men: L.sMen, tanks: START.sTanks, air: START.sAir };
      o.first = { G: G.men, Gt: G.tanks, Ga: G.air, S: S.men, St: S.tanks, Sa: S.air };
      const depth = { N: 0, C: 0, S: 0 },
        rail = { N: 0, C: 0, S: 0 },
        reach = { N: 0, C: 0, S: 0 };
      const ev = {};

      const mixQ = (n0, n, a, b) => (n <= n0 ? a : (a * n0 + b * (n - n0)) / n);

      const sPool = K.xp.S.pool
        ? (Math.max(0, L.sMen - START.sMen) * (K.xp.S.ld0 - K.xp.S.dens[1941])) / (PROD.sMen41 * 6.3)
        : 0;

      const ech = Math.min(K.echelon, Math.max(0, L.sMen - START.sMen));

      const echIn = t => (t === 1 ? 0.6 : t === 2 ? 0.4 : 0) * ech;

      let XP = {
        S: {
          ld: mixQ(START.sMen + ech, L.sMen, K.xp.S.ld0, K.xp.S.pool ? K.xp.S.ld0 : K.xp.S.dens[1941]),
          sea: mixQ(START.sMen + ech, L.sMen, K.xp.S.sea0, 0),
          inst: 1
        },
        G: {
          ld: mixQ(START.gMen, g0.men, K.xp.G.ld0, K.xp.G.ldX),
          sea: mixQ(START.gMen, g0.men, K.xp.G.sea0, K.xp.G.seaX),
          inst: 1
        }
      };
      const xpF = (x, r) =>
        !r
          ? 1
          : ((Math.pow(x.ld / r.ld, p.xpLead) * (1 + p.xpSea * x.sea)) / (1 + p.xpSea * r.sea)) *
            Math.pow(x.inst / r.inst, p.xpInst);

      const xpStep = (
        sd,
        x,
        men0,
        fight,
        pocket,
        neut,
        inflow,
        men1,
        act,
        yr,
        kp = K.xp.kPocket,
        pr = 1,
        ldd = 0
      ) => {
        const c = K.xp[sd],
          X = K.xp;
        inflow = Math.max(0, inflow);
        men1 = Math.max(1, men1);
        const ldN =
          x.ld * Math.max(0, men0 - c.kF * fight - kp * pocket - neut) +
          (c.dens[yr] - (sd === 'S' && yr === 1941 ? sPool : 0)) * inflow -
          ldd +
          pr * c.qP * c.promo * x.sea * men0 * Math.max(0, 1 - x.ld);
        const sw = x.sea / Math.max(1e-9, x.sea + X.green * (1 - x.sea));

        const seaN = Math.max(0, x.sea * men0 - sw * fight - x.sea * (kp * pocket + neut)),
          grN = Math.max(0, men0 - fight - pocket - neut - seaN);
        const sea = Math.min(0.95, (seaN + X.learn * act * grN + c.seaIn * inflow) / men1);
        const inst = x.inst + c.eta * act * (x.ld / c.ld0) * x.sea * (c.Imax - x.inst);

        return { ld: Math.min(1.1, ldN / men1), sea, inst };
      };
      const tot = {
        1941: { sCas: 0, sIrr: 0, pris: 0, sTl: 0, sAl: 0, gCas: 0, gTl: 0, gAl: 0 },
        1942: { sCas: 0, sIrr: 0, pris: 0, sTl: 0, sAl: 0, gCas: 0, gTl: 0, gAl: 0 }
      };

      const f42 = L.fuel42 != null ? L.fuel42 : L.fuel,
        f0 = Math.max(1, L.fuel),
        fuel42 = f42 > f0 ? f0 + (f42 - f0) * (p.oil42 != null ? p.oil42 : 1) : f42;

      const lorryIdxY = f => Math.pow(Math.pow(L.lorries, 0.5) * Math.pow(Math.max(0.05, f), 0.3), p.lorryE);

      const lorryIdx41 = lorryIdxY(L.fuel),
        lorryIdx42 = lorryIdxY(fuel42);
      let lorryIdx = lorryIdx41;
      const railIdx = Math.pow(L.railX, p.railE);
      const startFrac = L.start === '1941-06-01' ? 1.0 : 0.3;
      const plan = L.plan42 || (L.moscow42 ? 'moscowBlue' : 'blue'),
        mosAttack = plan !== 'blue',
        mosOnly = plan === 'moscow';

      const kw = L.kievWithdraw === true ? 'zhukov' : L.kievWithdraw || 'none',
        kwZ = kw === 'zhukov',
        kwB = kw === 'budyonny',
        kwAny = kwZ || kwB;

      const earlyS = (K.earlyDebit * PROD.sMen41 * Math.max(0, startFrac - 0.3)) / 12,
        earlyG =
          (K.earlyDebit * PROD.gRepl41 * (gs ? gs.replX41 : L.gReplX) * Math.max(0, startFrac - 0.3)) / 12;
      const hubAt = mm => {
        if (!ev.Moscow || ev.Moscow > mm + '-31') return 1;
        const since = (day(mm + '-15') - day(ev.Moscow)) / 30.4;
        return 1 - (1 - p.hub) * (1 - 0.5 * Math.min(1, Math.max(0, since) / 12));
      };
      let astrOn = false;

      let Rrel = 1,
        wgtNow = () => 1;

      const man = {};
      for (const k of LINE_KEYS) man[k] = Math.max(0, Math.min(1, +(L['ln_' + k] || 0)));
      if (kwAny) man.dnieperS = 0;
      const linePool =
        (K.linePool + K.linePoolX * Math.max(0, L.sMen - START.sMen - ech)) *
        (0.5 + 0.5 * Math.min(1, L.alert || 0));

      const lineNeed = LINE_KEYS.reduce((acc, k) => acc + man[k] * K.lineDef[k].req, 0),
        lineThin = lineNeed > linePool ? linePool / lineNeed : 1;
      const dens = {};
      for (const k of LINE_KEYS) dens[k] = man[k] * lineThin;
      const lineFail = {},
        failNow = k => {
          const q =
            K.lineDef[k].q *
            (1 - K.lineFailAlert * Math.min(1, L.alert || 0)) *
            Math.max(0.75, Math.min(1.5, 1.75 - dens[k]));
          lineFail[k] = dens[k] > 0 && p['lf_' + k] != null && p['lf_' + k] < q;
        };
      const bought = k => dens[k] * (lineFail[k] ? K.lineFailDep : 1);

      for (const k of ['dvina', 'minsk', 'dvinaDnieper', 'dubno', 'stalinLine']) failNow(k);
      dens.velikaya *= 0.6 + 0.4 * Math.min(1, bought('dvina') / 0.5);

      dens.dnieperS *= 0.6 + 0.4 * Math.min(1, Math.max(bought('dubno'), bought('stalinLine')) / 0.5);

      failNow('velikaya');
      failNow('dnieperS');
      const lineDays = (a, k, room) => {
        if (dens[k] <= 0) return 0;
        const sc = Math.min(2.5, Math.max(0.4, Math.pow(Rrel, p.alphaSet) * Math.pow(wgtNow(a), p.reserveE)));
        const sup =
          K.lineSup[0] -
          K.lineSup[1] *
            (L.supplyLimit ? Math.max(0, Math.min(1, (room || 0) / (K.lorryRange * lorryIdx))) : 1);

        const cut = lineFail[k]
          ? K.lineFailCut[0] +
            (K.lineFailCut[1] - K.lineFailCut[0]) * (p['lc_' + k] != null ? p['lc_' + k] : 0.5)
          : 1;
        return K.lineDef[k].H * (p.lineE || 1) * Math.pow(dens[k], K.lineDensE) * sc * sup * cut;
      };
      const kievBase = K.kievDays * (L.kievDiversion ? 1 : K.kievNoDiv) * (kwZ ? 0.5 : kwB ? 0.85 : 1);
      const on1 = k => (dens[k] > 0 ? 1 : 0);

      const LINES = {
        N: [
          {
            km: 300,
            hold: on1('dvina'),
            holdFn: (t, h, r) => lineDays('N', 'dvina', r),
            red: 7,
            eq: K.lineBattle / 2,
            user: 'dvina'
          },
          {
            km: 520,
            hold: on1('velikaya'),
            holdFn: (t, h, r) => lineDays('N', 'velikaya', r),
            red: 7,
            eq: K.lineBattle / 2,
            late: true,
            user: 'velikaya'
          },
          {
            km: 720,
            hold: K.lugaDays * p.luga,
            holdFn: t =>
              K.lugaDays * p.luga * dev(S.men, REF && REF.sMen[t], p.lugaRes) +
              K.soltsy * Math.min(1, dens.dvina) * (lineFail.dvina ? 0 : 1) +
              K.lugaVel * Math.min(1, dens.velikaya) * (lineFail.velikaya ? 0 : 1),
            red: 14,
            eq: 0
          }
        ],

        C: [
          {
            km: 330,
            hold: on1('minsk'),
            holdFn: (t, h, r) => lineDays('C', 'minsk', r),
            red: 7,
            eq: K.lineBattle / 2,
            late: true,
            user: 'minsk'
          },
          {
            km: 500,
            hold: on1('dvinaDnieper'),
            holdFn: (t, h, r) => lineDays('C', 'dvinaDnieper', r),
            red: 14,
            eq: K.lineBattle,
            user: 'dvinaDnieper'
          }
        ],
        S: [
          {
            km: 150,
            hold: on1('dubno'),
            holdFn: (t, h, r) => lineDays('S', 'dubno', r),
            red: 7,
            eq: K.lineBattle / 2,
            user: 'dubno'
          },
          {
            km: 280,
            hold: on1('stalinLine'),
            holdFn: (t, h, r) => lineDays('S', 'stalinLine', r),
            red: 7,
            eq: K.lineBattle / 2,
            user: 'stalinLine'
          },
          {
            km: 450,
            hold: kievBase,
            holdFn: (t, h, r) => kievBase + lineDays('S', 'dnieperS', r),
            red: K.kievRed,
            eq: 0,
            late: true,
            user: dens.dnieperS > 0 ? 'dnieperS' : null,
            xFrom: kievBase
          },
          {
            km: 750,
            hold: K.donetsDays * p.donets * (kwZ ? 1 : kwB ? 0.5 : 0),
            holdFn: (t, hit) => calDays('S', hit, K.donetsDays * p.donets * (kwZ ? 1 : 0.5)),
            red: 7,
            eq: K.lineBattle / 2,
            late: true
          },

          { km: 1400, hold: K.donDays, red: 0, eq: 0, yr: 1942 }
        ]
      };
      for (const a of AXES)
        for (const ln of LINES[a]) if (ln.user) ln.eq *= 0.5 + 0.5 * Math.min(1, dens[ln.user]);

      const kievLn = LINES.S[2];
      for (const a of AXES) for (const ln of LINES[a]) ln.hit = null;

      const calDays = (a, from, effort) => {
        let d = 0,
          e = 0;
        while (e < effort && d < 150) {
          const mm = iso(Math.round(from + d)).slice(0, 7);
          const sf =
            a === 'S' && K.seasonS[mm] != null ? K.seasonS[mm] : K.season[mm] != null ? K.season[mm] : 1;
          e += sf;
          d++;
        }
        return d;
      };
      const lineFree = (t0, t1, a) => {
        const ov = (x0, x1) => Math.max(0, Math.min(t1, x1) - Math.max(t0, x0));
        let d = t1 - t0;
        for (const ln of LINES[a])
          if (ln.hit != null && ln.hold > 0) {
            const H = ln.hit + ln.hold;
            d -= ov(ln.hit, H) + 0.5 * ov(H, H + ln.red);
          }
        return Math.max(0, d);
      };
      const lineEq = { N: 0, C: 0, S: 0 },
        lineEqF = { N: 0, C: 0, S: 0 };

      const capt = { N: 0, C: 0, S: 0 };
      let ex41 = -Infinity,
        ex41E = -Infinity;

      let khWon = false,
        typhoonDay = NaN,
        siegeMonths = 0,
        effort = 0,
        moscowOn = false,
        blueOn = false,
        blueMonth = -1,
        stalPressure = 0,
        cauc = 0,
        winterOn = false;
      for (let t = 0; t < MONTHS.length; t++) {
        const m = MONTHS[t],
          yr = +m.slice(0, 4),
          Y = tot[yr];
        lorryIdx = gs ? Math.pow(gs.lorry[t], p.lorryE) : yr === 1941 ? lorryIdx41 : lorryIdx42;

        const frac = t === 0 ? startFrac : 1;
        const wx = m === '1941-10' ? p.mudOct : m === '1941-11' ? p.mudNov : m === '1942-04' ? p.thaw : 1;

        const season = K.season[m] != null ? Math.min(1, K.season[m] * (wx > 1 ? 1 / wx : 2 - wx)) : 1;
        const mStart = day(m + '-01'),
          mEnd = mStart + monthDays(m);
        const seasonOf = a => (a === 'S' && K.seasonS[m] != null ? K.seasonS[m] : season);
        const sMen0 = S.men,
          gMen0 = G.men,
          xp0 = { S: XP.S, G: XP.G };
        const xr = REF && REF.xp && REF.xp[t],
          xS = xpF(XP.S, xr && xr.S),
          xG = xpF(XP.G, xr && xr.G);
        const a0 = Math.max(mStart, day(L.start)),
          aw40 = Math.max(0, Math.min(1, (day(L.start) + K.alertDays - a0) / Math.max(1, mEnd - a0))),
          aw71 = Math.max(0, Math.min(1, (day(L.start) + K.slowDays - a0) / Math.max(1, mEnd - a0)));

        const airX = airUse(m);

        const ecm = ec ? ec.month(t, depth, cauc, ev, S.men) : null;
        const aw = K.airSeason[m] || [1, 1];
        const gP = comp(G.men / 3300, G.tanks / 3600, (G.air * airX * aw[0]) / 2800, GWT) * xG;
        const sEff = (L.sEff || 1) * xS * (yr === 1941 && L.mechCorps ? 1 + K.mechEff : 1);

        const sP =
          comp(S.men / 2900, Math.max(0.05, S.tanks / 22600), Math.max(0.05, (S.air * aw[1]) / 20000), SWT) *
          sEff *
          (ecm ? ecm.fight : 1);
        const FR = gP / sP;
        Rrel = REF && REF.R ? sP / gP / REF.R[t] : 1;

        const real41 = { N: 0.2, C: 0.4, S: 0.4 },
          real42 = { N: 0.15, C: 0.5, S: 0.35 };
        const alloc41 =
          { south: real41, centre: { N: 0.2, C: 0.5, S: 0.3 }, balanced: { N: 0.25, C: 0.4, S: 0.35 } }[
            L.stavka41
          ] || real41;
        const alloc42 =
          { moscow: real42, south: { N: 0.15, C: 0.35, S: 0.5 }, balanced: { N: 0.15, C: 0.42, S: 0.43 } }[
            L.stavka42
          ] || real42;
        const lineF = ln ? ln.month(t, o.months, S.men) : null,
          hubF = lineF ? 1 : hubAt(m);

        const wgt = a =>
          (yr === 1941 ? alloc41[a] / real41[a] : alloc42[a] / real42[a]) *
          (lineF ? lineF[a] : a !== 'C' ? hubF : 1);
        wgtNow = wgt;

        let on = { N: 0, C: 0, S: 0 },
          intensity = 1,
          sovOff = false,
          prep = 1;
        if (yr === 1941) {
          on = { N: 0.9, C: 1.0, S: 0.85 };

          if (m >= '1941-08' && m <= '1941-10' && ev.Smolensk) {
            const smol = ev.Smolensk ? day(ev.Smolensk) : mEnd;
            const ty =
              (REF ? REF.typhoon - (REF.smolensk - smol) * p.keep : day('1941-10-02')) +
              (L.kievDiversion ? 0 : -7 * p.kievDelay);

            on.C = Math.max(0, Math.min(1, (mEnd - ty) / (mEnd - mStart)));
            if (m === '1941-09')
              on.S = L.kievDiversion && !kwAny ? 1.25 : L.kievDiversion ? (kwZ ? 0.9 : 1.1) : 0.9;

            if (m === '1941-08' && on.C > 0.9) on.C = 0.9;
            typhoonDay = ty;
          }
          if (m >= '1941-10') on.N = m === '1941-10' ? 0.5 : 0.3;
          if (m === '1941-12') {
            on = { N: 0, C: 0, S: 0 };
          }
        }
        if (m >= '1941-12' && m <= '1942-03') {
          winterOn = true;
          sovOff = !L.winterLimited || m <= '1942-01';
          intensity = sovOff ? 1 : 0.5;
        }
        if (m === '1942-04') {
          intensity = 0.6;
          sovOff = !L.winterLimited;
        }

        if (m === '1942-05') {
          intensity = 0.8;
          sovOff = !L.noKharkov;
        }
        if (yr === 1942 && m >= '1942-05') {
          if (mosAttack && !moscowOn && !ev.Moscow && !ev.MoscowSpent && depth.C < L.moscowKm)
            moscowOn = true;
          if (moscowOn) {
            on.C = K.offFront * (mosOnly ? K.mosOnlyX : 1) * (m === '1942-05' ? 0.35 : 1);
            prep = Math.max(0.1, 1 - L.moscowDef * p.defX);
            intensity = 1;
            if (m !== '1942-05') sovOff = false;
          }

          const mosEnd = mosOnly
            ? Infinity
            : !mosAttack
              ? -Infinity
              : ev.Moscow
                ? day(ev.Moscow) + 7
                : ev.MoscowSpent
                  ? day(ev.MoscowSpent) + 7 * p.blueRecover
                  : Infinity;
          const startDay =
            Math.max(mosEnd, day((L.blueStart === 'after Moscow' ? '1942-07' : L.blueStart) + '-01')) +
            (khWon ? 7 * p.khDelay : 0);

          const mS = day(m + '-01'),
            mE = mS + monthDays(m);
          const blueGo = m <= '1942-11' && startDay < mE,
            blueFrac = Math.min(1, (mE - Math.max(startDay, mS)) / (mE - mS));
          if (blueGo) {
            if (!blueOn) blueMonth = t;
            blueOn = true;
            const wear = ev.MoscowSpent && t - blueMonth < 2 ? 1 - p.blueWear : 1;
            on.S = blueFrac * wear;
            intensity = 1;
          }
        }

        const adv = { N: 0, C: 0, S: 0 },
          pace = { N: 0, C: 0, S: 0 };

        let advW = 0;
        for (const a of AXES) {
          const railFrac = t === 0 ? 0.3 + (frac - 0.3) * p.railTime : frac;
          rail[a] = Math.min(
            depth[a] * (yr === 1941 ? K.railLag : K.railLag42),
            rail[a] +
              K.railRate *
                (yr === 1941 ? 1 : K.railRate42X) *
                railIdx *
                (seasonOf(a) < 0.5 ? 0.5 : 1) *
                railFrac
          );
          const reachPrev = reach[a];
          reach[a] = rail[a] + K.lorryRange * lorryIdx * (seasonOf(a) < 0.3 ? K.lorryMud : 1);

          const room = L.supplyLimit ? Math.max(0, reach[a] + K.overrun - depth[a]) : 1e9;
          const alertF = !L.alert
            ? 1
            : aw40 * (1 - L.alert * (1 - p.alertPace)) +
              (1 - aw40) * (t <= 4 ? 1 - L.alert * (1 - p.alertSummer) : 1);

          const prep41 =
            a === 'C' && yr === 1941 && K.mosDef41[m] != null && depth.C > 700
              ? Math.max(0.1, 1 - K.mosDef41[m] * dev(S.men, REF && REF.sMen[t], p.mosRes))
              : 1;
          const flank =
            a === 'C' && yr === 1941 && m <= '1941-10' && (!L.kievDiversion || kwAny)
              ? 1 - p.flankCost * (!L.kievDiversion || kwZ ? 1 : 0.5)
              : 1;

          const setPiece = a === 'C' && yr === 1941 && depth.C >= K.mozhaisk ? K.offFront41 : 1;
          const isSet = prep < 1 || setPiece < 1;
          const local = Math.pow(wgt(a), -p.reserveE * (isSet ? 1 : 0.4));

          const fPow = isSet
            ? Math.pow(FR, 0.7) * dev(FR, REF && REF.FR[t], p.alphaSet - 0.7)
            : Math.pow(FR, 0.3) * dev(FR, REF && REF.FR[t], p.alpha - 0.3);
          let km =
            K.paceK[a] *
            on[a] *
            fPow *
            seasonOf(a) *
            alertF *
            frac *
            local *
            (a === 'C' ? prep * prep41 * flank * setPiece : 1);
          if (yr === 1941 && a === 'S' && aw71 > 0) km *= aw71 >= 1 ? K.sEarly : 1 - (1 - K.sEarly) * aw71;

          if (yr === 1941 && a === 'S' && kwAny && t >= 3 && t <= 5) km *= p.kievWd * (kwZ ? K.kievWdZ : 1);

          lineEq[a] = 0;
          lineEqF[a] = 0;
          if (LINES[a].some(ln => ln.hold > 0 && (ln.yr || 1941) === yr)) {
            const days = mEnd - mStart,
              rate = km / days;
            let t0 = mStart,
              left = km,
              done = 0;
            for (const ln of LINES[a]) {
              if (ln.hold <= 0 || (ln.yr || 1941) !== yr || ln.hit != null || depth[a] + done >= ln.km)
                continue;
              const need = ln.km - depth[a] - done,
                can = rate * lineFree(t0, mEnd, a);
              if (can < need) {
                done += can;
                left = 0;
                break;
              }

              let lo = t0,
                hi = mEnd;
              for (let i = 0; i < 20; i++) {
                const mid = (lo + hi) / 2;
                if (rate * lineFree(t0, mid, a) >= need) hi = mid;
                else lo = mid;
              }
              if (L.supplyLimit) {
                const r0 = reachPrev + K.overrun,
                  r1 = reach[a] + K.overrun;
                if (r1 < ln.km) {
                  done += can;
                  left = 0;
                  break;
                }
                if (r0 < ln.km) hi = Math.max(hi, mStart + ((ln.km - r0) / Math.max(1e-9, r1 - r0)) * days);
              }

              const roomAt =
                reachPrev +
                (reach[a] - reachPrev) * Math.max(0, Math.min(1, (hi - mStart) / days)) +
                K.overrun -
                ln.km;

              ln.hit = hi;
              ln.room = roomAt;
              if (ln.holdFn) ln.hold = ln.holdFn(t, hi, roomAt);
              done += need;
              t0 = hi;
              left = km - done;
              ln.winter = ln.late && hi + ln.hold >= day(yr + '-12-01');
              for (const [name, km0] of MILES[a])
                if (km0 === ln.km && !ev[name] && !ln.winter)
                  ev[name] = iso(Math.round(ln.late ? hi + ln.hold : hi));
            }
            if (left > 0) done += rate * lineFree(t0, mEnd, a);
            km = Math.min(km, done);
            for (const ln of LINES[a])
              if (ln.hit != null && ln.eq) {
                const H = ln.hit + ln.hold,
                  e = (ln.eq * Math.max(0, Math.min(mEnd, H + ln.red) - Math.max(mStart, H))) / ln.red;
                if (ln.user && lineFail[ln.user]) lineEqF[a] += e;
                else lineEq[a] += e;
              }
          }
          pace[a] = km;
          if (a === 'C' && yr === 1941 && !ev.Smolensk && m >= '1941-08' && depth.C + km >= 640) {
            const need = Math.max(0, 640 - depth.C);
            ev.Smolensk = dateIn(m, Math.min(1, need / Math.max(1, km)));
            km = need;
          }

          if (a === 'N') {
            const tk = ev.Shlisselburg ? day(ev.Shlisselburg) + 21 : Infinity,
              drive =
                yr === 1941 && m >= '1941-10' && m <= '1941-11'
                  ? Math.max(0, Math.min(1, (mEnd - tk) / (mEnd - mStart)))
                  : 0;
            if (depth.N >= 850 && drive > 0)
              km =
                K.paceK.N *
                K.driveN *
                drive *
                Math.max(seasonOf(a), K.driveFloor) *
                Math.pow(FR, 0.3) *
                dev(FR, REF && REF.FR[t], p.alpha - 0.3) *
                local;

            km = Math.min(km, Math.max(0, (drive > 0 ? K.capN : 850) - depth.N));
          }
          if (a === 'S' && blueOn) km = Math.min(km, Math.max(0, 1500 - depth.S));
          if (a === 'S' && blueOn && depth.S >= 1500) km = 0;

          km = Math.max(0, Math.min(km, room));
          adv[a] = km;
          depth[a] += km;
          advW += km * { N: 0.25, C: 0.4, S: 0.35 }[a];
        }

        if (blueOn && depth.S > 1000) {
          const share = ev.StalingradFalls ? 1 : L.caucShare != null ? L.caucShare : K.caucShare,
            cw = m <= '1942-09' ? seasonOf('S') : ev.StalingradFalls ? K.caucW[m] : seasonOf('S');
          const gap = cauc >= K.caucGap ? K.caucGapX : 1;

          const push =
            depth.S >= 1500
              ? (ev.StalingradFalls ? 1 : 0.5) *
                gap *
                K.paceK.S *
                cw *
                Math.pow(FR, 0.3) *
                dev(FR, REF && REF.FR[t], p.alpha - 0.3) *
                Math.pow(wgt('S'), -p.reserveE * 0.4)
              : 0;
          const reachC =
            ev.StalingradFalls && m >= '1942-10' ? rail.S + K.lorryRange * lorryIdx * K.caucL[m] : reach.S;

          const c0 = cauc;
          let raw = cauc + adv.S * 0.9 + push;
          const crossed = c0 < K.caucGap && raw > K.caucGap;
          if (crossed) raw = K.caucGap + (raw - K.caucGap) * K.caucGapX;
          cauc = Math.max(cauc, Math.min(raw, Math.max(0, (reachC + K.overrun - 1000) * share), 1000));
          const eff = x =>
            crossed && x > K.caucGap ? K.caucGap - c0 + (x - K.caucGap) / K.caucGapX : x - c0;
          for (const [name, km] of CAUC)
            if (!ev[name] && cauc >= km)
              ev[name] = dateIn(m, Math.min(1, Math.max(0.05, eff(km) / Math.max(1, eff(cauc)))));
        }

        let regain = 0;
        if (
          winterOn &&
          m >= '1941-12' &&
          ev.Tikhvin &&
          ev.Tikhvin.slice(0, 7) < m &&
          !ev.TikhvinRetaken &&
          !ev.Leningrad
        ) {
          if (sovOff && sP / gP >= (REF ? REF.R[t] : sP / gP) * p.tikhvin) {
            depth.N = 850;
            rail.N = Math.min(rail.N, 850);
            ev.TikhvinRetaken = m + '-09';
          }
        }
        if (ev.Tikhvin && !ev.TikhvinRetaken && !ev.Leningrad) {
          siegeMonths += ev.Tikhvin.slice(0, 7) === m ? 1 - (+ev.Tikhvin.slice(8, 10) - 1) / monthDays(m) : 1;
          if (siegeMonths >= p.siege) {
            ev.Leningrad = m + '-15';
          }
        }
        if (winterOn && sovOff && m <= '1942-03') {
          regain =
            K.winterRegain *
            Math.pow(sP / gP, 1.2) *
            dev(sP / gP, REF && REF.R[t], p.winterD) *
            (m === '1941-12' ? 1.4 : 1) *
            hubF;
          depth.C = Math.max(ev.Moscow ? L.moscowKm : 0, depth.C - regain);
          rail.C = Math.min(rail.C, depth.C);
        }

        const forward = yr === 1941 ? 1 : blueOn ? K.pocket42 : 0.75;

        const leak = L.alert ? 1 + L.alert * (p.alertLeak - 1) * aw40 : 1;
        const sealLever = Math.pow(g0.men / 3300, 0.4) * Math.pow(g0.airX * airX, 0.15);

        const sealWear = Math.pow(G.men / 3300 / (g0.men / 3300), 0.4);

        let pfS = 1;

        if (dens.dnieperS > 0 && !lineFail.dnieperS && kievLn.hit != null) {
          const kB = kievLn.hit + kievLn.hold;
          if (kB < mEnd && kB + K.kievWin > mStart) {
            const a0 = Math.max(kB, mStart),
              share = Math.min(1, (Math.min(mEnd, kB + K.kievWin) - a0) / Math.max(1, mEnd - a0));
            pfS = 1 - share * (1 - K.kievPrisD) * Math.min(1, dens.dnieperS / 0.75);
          }
        }
        const advWw = AXES.reduce(
          (acc, a) => acc + adv[a] * { N: 0.25, C: 0.4, S: 0.35 }[a] * wgt(a) * (a === 'S' ? pfS : 1),
          0
        );
        const lineW = AXES.reduce((acc, a) => acc + lineEq[a] * { N: 0.25, C: 0.4, S: 0.35 }[a] * wgt(a), 0);

        const lineWF = AXES.reduce(
          (acc, a) => acc + lineEqF[a] * { N: 0.25, C: 0.4, S: 0.35 }[a] * wgt(a),
          0
        );

        let pris =
          K.pockets * S.men * (lineWF / 400) * K.lineFailPris +
          ((K.pockets *
            S.men *
            (advWw / 400) *
            forward *
            sealWear *
            Math.pow(
              (sealLever * (L.sovDepth && aw71 > 0 ? (aw71 >= 1 ? 0.7 : 1 - 0.3 * aw71) : 1)) / leak,
              p.pocketE
            )) /
            Math.sqrt(sEff)) *
            Math.sqrt(xG);

        if (m === '1941-09' && kwAny) pris *= kwZ ? K.kievPrisZ : K.kievPrisB;

        if (m === '1941-09' && !L.kievDiversion) pris *= 0.6;

        if (m === '1942-05' && sovOff) {
          const khRatio = REF
            ? (sP / gP / REF.R[t]) * Math.pow(wgt('S'), p.reserveE) * (depth.S <= 800 ? K.khDonets : 1)
            : 1;
          o.kharkov42 = { ratio: khRatio, wins: REF && khRatio >= K.kharkovX * p.kharkovX ? 1 : 0 };
          if (o.kharkov42.wins) {
            khWon = true;
            if (ev.Kharkov) ev.KharkovRetaken = '1942-05-28';
            depth.S = Math.min(depth.S, 700);
          } else pris += 240 * Math.pow(G.men / 3300, 0.5);
        }

        const act =
          Math.max(
            0.35,
            m === '1942-06' ? 0.6 : 0,
            mosOnly && m >= '1942-07' && m <= '1942-11' ? K.mosOnlyAct : 0,
            Math.max(...Object.values(on)),
            sovOff ? 1 : 0,
            moscowOn ? 1 : 0
          ) *
          intensity *
          frac;

        let sKw =
          K.sCas *
            Math.pow(gP, 0.7) *
            Math.pow(xS, -K.xp.surv) *
            dev(gP, REF && REF.gP[t], p.exchD) *
            act *
            (sovOff ? (winterOn || m === '1942-04' ? K.sOffWinter : 1.8) : 1) *
            Math.pow(prep, 0.3) *
            (yr === 1942 && m >= '1942-06' ? K.sCas42X : 1) +
          K.pockets * S.men * (lineW / 400) * 0.5;
        let gCas =
          (((K.gCas *
            Math.pow(sP, 0.5) *
            Math.pow(xG, -K.xp.surv) *
            dev(sP, REF && REF.sP[t], p.gExchD) *
            act *
            (sovOff || (mosOnly && m >= '1942-07' && m <= '1942-11') ? 1.3 : 1) *
            (L.alert ? 1 + 0.15 * aw40 : 1)) /
            Math.pow(g0.airX * airX, 0.1)) *
            Math.pow(G.men / 3300, 0.4) *
            (yr === 1942 && m >= '1942-06' ? K.gCas42X : 1)) /
          Math.pow(prep, 0.3);

        {
          let as = 0;

          for (const a of AXES)
            for (const ln of LINES[a])
              if (ln.user && ln.hit != null) {
                const x0 = ln.hit + (ln.xFrom || 0),
                  x1 = ln.hit + ln.hold;
                as +=
                  ({ N: 0.25, C: 0.4, S: 0.35 }[a] *
                    (on[a] > 0 ? 1 : 0) *
                    Math.max(0, Math.min(mEnd, x1) - Math.max(mStart, x0))) /
                  (mEnd - mStart);
              }
          gCas *= 1 + K.lineG * as;
        }
        const sTl = S.tanks * K.sTank[yr] * act + 0.5 * pris;
        const gTl = G.tanks * K.gTank * act * Math.pow(sP, 0.3) * (winterOn ? K.gTankWinter : 1);

        const groundAir = t === 0 && L.alert ? 1 - L.alert * (1 - p.alertAir) : 1;
        const sAl =
          S.air *
          K.sAir[yr] *
          act *
          (t === 0 ? (frac <= 0.3 ? 1.5 * groundAir : 1 + ((1.5 * groundAir - 1) * 0.3) / frac) : 1) *
          Math.pow(g0.airX * airX, 0.4);
        const gAl = G.air * K.gAir * act * Math.pow(sP, 0.3);

        if (moscowOn) {
          effort += m === '1942-05' ? 0.35 : 1;
          if (depth.C >= L.moscowKm) moscowOn = false;
          else if (effort >= p.culm * (mosOnly ? K.mosOnlyCulm : 1)) {
            ev.MoscowSpent = m + '-28';
            moscowOn = false;
          }
        }

        if (blueOn && depth.S >= 1500 && !ev.StalingradFalls) {
          if (!ev.VolgaReached)
            ev.VolgaReached =
              ev.Stalingrad ||
              dateIn(m, Math.min(1, (1500 - (depth.S - adv.S)) / Math.max(1, adv.S, pace.S)));

          const vf =
            ev.VolgaReached && ev.VolgaReached.slice(0, 7) === m
              ? 1 - +ev.VolgaReached.slice(8) / monthDays(m)
              : 1;
          if (m <= '1942-11')
            stalPressure +=
              FR *
              Math.pow(wgt('S'), -p.reserveE) *
              vf *
              Math.pow((1.25 - (L.caucShare != null ? L.caucShare : K.caucShare)) / 0.5, 0.6);

          if (REF && stalPressure >= REF.stal * K.stalX * p.stalX) ev.StalingradFalls = m + '-15';
        }

        if (ev.StalingradFalls && !ev.Astrakhan && m >= ev.StalingradFalls.slice(0, 7) && m <= '1942-12') {
          astrOn = true;
          const f0 = ev.StalingradFalls.slice(0, 7) === m ? +ev.StalingradFalls.slice(8) / monthDays(m) : 0;

          const wf = m <= '1942-10' ? 1 : m === '1942-11' ? p.steppeNov : 0.05,
            capF = m <= '1942-10' ? 1 : m === '1942-11' ? p.steppeNov : 0.3;
          const cap = L.supplyLimit
            ? Math.max(0, 1500 + (K.lorryRange * lorryIdx + K.overrun) * capF - depth.S)
            : 1e9;
          let km =
            K.astrPace *
            p.astr *
            wf *
            (1 - f0) *
            Math.pow(FR, 0.3) *
            dev(FR, REF && REF.FR[t], p.alpha - 0.3) *
            Math.pow(wgt('S'), -p.reserveE * 0.4);
          const full = km;
          km = Math.max(0, Math.min(km, cap, 1750 - depth.S));
          if (km > 0) {
            if (depth.S + km >= 1750 - 1e-6)
              ev.Astrakhan = dateIn(m, f0 + (1 - f0) * Math.min(1, (1750 - depth.S) / Math.max(1, full)));
            depth.S += km;
            adv.S += km;
          }
        }
        for (const a of AXES)
          for (const [name, km0] of MILES[a]) {
            const km = name === 'Moscow' ? L.moscowKm : km0;
            if (LINES[a].some(ln => ln.winter && ln.km === km0 && depth[a] <= km0 + 5)) continue;
            if (!ev[name] && depth[a] >= km)
              ev[name] = dateIn(m, Math.min(1, (km - (depth[a] - adv[a])) / Math.max(1, adv[a], pace[a])));
          }
        if (ev.Stalingrad && ev.VolgaReached && ev.Stalingrad < ev.VolgaReached)
          ev.VolgaReached = ev.Stalingrad;

        const shareA = (a, d) =>
          a === 'N'
            ? 0.12 * Math.min(1, d / 850)
            : a === 'C'
              ? 0.18 * Math.min(1, d / 1000)
              : 0.3 * Math.min(1, d / 1000) + 0.1 * Math.max(0, Math.min(1, (d - 1000) / 500));
        for (const a of AXES)
          if (REF && REF.depth && adv[a] > 0) {
            const D = REF.depth[a];
            let tp = D.findIndex(x => x >= depth[a] - 1e-6);
            if (tp < 0) tp = D.length + 2;
            else if (tp > 0) tp = tp - 1 + (depth[a] - D[tp - 1]) / Math.max(1e-6, D[tp] - D[tp - 1]);
            const lead = Math.min(
              1,
              Math.max(0, ((tp - t) * 4.35 - K.captureFrom) / (K.captureWeeks - K.captureFrom))
            );
            capt[a] = Math.max(
              capt[a],
              K.capture * lead * Math.max(0, shareA(a, depth[a]) - shareA(a, D[t]))
            );
          }
        const lost =
          shareA('N', depth.N) +
          shareA('C', depth.C) +
          shareA('S', depth.S) +
          capt.N +
          capt.C +
          capt.S +
          (ev.Moscow ? K.moscowInd : 0) +
          (ev.StalingradFalls ? 0.05 : 0) +
          (ev.Astrakhan ? 0.02 : 0) +
          (ev.Leningrad ? 0.04 : 0);
        const evac = 1 - K.alertEvac * Math.min(1, L.alert || 0);

        const ex = lost - K.lostReal[t];
        if (yr === 1941) ex41 = ex;

        const ind = Math.max(0.2, 1 - K.lostW * (ex - (1 - evac) * Math.max(0, Math.min(ex, ex41))));

        const ll = L.aid === 'll',
          gold = L.aid === 'gold' && t >= K.goldFrom;
        const sPX = yr === 1941 ? 1 : L.sProdX * (ll ? 1 : K.noLLProd);

        let indE = ind;
        if (ecm) {
          const exE =
            ex -
            ((ev.Moscow ? K.moscowInd : 0) +
              (ev.StalingradFalls ? 0.05 : 0) +
              (ev.Astrakhan ? 0.02 : 0) +
              (ev.Leningrad ? 0.04 : 0));
          if (yr === 1941) ex41E = exE;
          indE = Math.max(0.2, 1 - K.lostW * (exE - (1 - evac) * Math.max(0, Math.min(exE, ex41E))));
        }
        const indT = ecm ? indE * ecm.tX : ind,
          indA = ecm ? indE * ecm.aX : ind;
        const prodT =
          (yr === 1941 ? PROD.sTanks41 : PROD.sTanks42) * indT * sPX * (gold ? K.goldProd : 1) * frac +
          (ll ? (t >= 4 ? (yr === 1941 ? 170 : 230) : 0) : 0);
        const prodA =
          (yr === 1941 ? PROD.sAir41 : PROD.sAir42) * indA * sPX * (gold ? K.goldProd : 1) * frac +
          (ll && t >= 4 ? (yr === 1941 ? 150 : 200) : 0);
        const mob =
          (yr === 1941 ? PROD.sMen41 : PROD.sMen42) *
            (ecm ? ecm.menX * (0.75 + 0.25 * indE) : 0.75 + 0.25 * ind) *
            frac -
          (t >= 4 && t <= 7 ? 65 * L.farEastHeld : 0) -
          (yr === 1942 ? earlyS : 0) -
          echIn(t);

        const netLoss = pris + 0.35 * sKw + 0.2 * sKw;

        S = {
          men: Math.max(500, S.men - netLoss + mob),
          tanks: Math.max(300, S.tanks - sTl + prodT),
          air: Math.max(300, S.air - sAl + prodA)
        };
        const sick = (m >= '1941-12' && m <= '1942-02' ? 60 : 15) * (G.men / 3300);
        const winterX = m >= '1941-12' && m <= '1942-05' ? 1.5 : 1;
        let gIn;
        if (gs) {
          gIn =
            (yr === 1941 ? PROD.gRepl41 : PROD.gRepl42) * frac * winterX +
            gs.extraFlow[t] -
            (yr === 1942 ? earlyG : 0);
          G = {
            men: Math.max(500, G.men - gCas - sick + gIn),
            tanks: Math.max(
              200,
              G.tanks -
                gTl +
                ((yr === 1941 ? PROD.gTanksE41 : PROD.gTanksE42) * gs.tankX[t] +
                  (winterX > 1 ? PROD.gTanksRefit : 0)) *
                  frac
            ),
            air: Math.max(200, G.air - gAl + (yr === 1941 ? PROD.gAir41 : PROD.gAir42) * gs.airX[t] * frac)
          };
        } else {
          G = {
            men: Math.max(
              500,
              G.men -
                gCas -
                sick +
                (yr === 1941 ? PROD.gRepl41 : PROD.gRepl42) *
                  L.gReplX *
                  frac *
                  (m >= '1941-12' && m <= '1942-05' ? 1.5 : 1) -
                (yr === 1942 ? earlyG : 0)
            ),
            tanks: Math.max(
              200,
              G.tanks -
                gTl +
                ((yr === 1941 ? PROD.gTanksE41 : PROD.gTanksE42) * L.gProdX +
                  (m >= '1941-12' && m <= '1942-05' ? PROD.gTanksRefit : 0)) *
                  frac
            ),

            air: Math.max(200, G.air - gAl + (yr === 1941 ? PROD.gAir41 : PROD.gAir42) * L.gAirX * frac)
          };

          gIn =
            (yr === 1941 ? PROD.gRepl41 : PROD.gRepl42) *
              L.gReplX *
              frac *
              (m >= '1941-12' && m <= '1942-05' ? 1.5 : 1) -
            (yr === 1942 ? earlyG : 0);
        }
        XP = {
          S: xpStep(
            'S',
            XP.S,
            sMen0,
            0.55 * sKw,
            pris,
            0,
            mob,
            S.men,
            act,
            yr,
            yr === 1941 && m <= '1941-09' ? K.xp.kSummer : K.xp.kPocket,
            1,
            echIn(t) * (K.xp.S.ld0 - K.xp.S.dens[1941])
          ),
          G: xpStep('G', XP.G, gMen0, gCas, 0, sick, gIn, G.men, act, yr)
        };

        const fell = name => ev[name] && ev[name].slice(0, 7) === m;
        const sScale = Math.pow(S.men / (REF ? (REF.sMenEnd ? REF.sMenEnd[t] : REF.sMen[t]) : S.men), 0.7);
        let cityPris = 0,
          citySKw = 0,
          cityGCas = 0;
        const city = (c, f = 1) => {
          cityPris += c.pris * sScale * f;
          citySKw += (c.kw || 0) * sScale * f;
          cityGCas += (c.g || 0) * Math.pow(G.men / 3300, 0.5) * f;
        };
        if (fell('Moscow')) city(K.cityLoss.moscow);

        if (fell('MoscowSpent')) city(K.cityLoss.moscowSpent);

        if (fell('Leningrad')) city(K.cityLoss.leningrad);

        if (fell('StalingradFalls')) city(K.cityLoss.stalingrad);

        if (m === '1942-05') city(K.cityLoss.kerch);
        if (m === '1942-05' && khWon) city({ pris: 0, kw: K.kharkovWin.s, g: K.kharkovWin.g });

        if (m === '1942-07') city(K.cityLoss.sevastopol);
        if (fell('Astrakhan')) city(K.cityLoss.astrakhan);
        if (fell('Grozny')) city(K.cityLoss.grozny);
        pris += cityPris;
        sKw += citySKw;
        gCas += cityGCas;

        {
          const cR = REF && REF.city ? REF.city[t] : null;
          if (cR) {
            const dP = cityPris - cR.p,
              dK = 0.55 * (citySKw - cR.k),
              dG = cityGCas - cR.g,
              s0 = S.men,
              g0 = G.men,
              lP = Math.max(0, dP),
              lK = Math.max(0, dK);
            S.men = Math.max(500, S.men - dP - dK);
            G.men = Math.max(500, G.men - dG);
            if (lP + lK > 0) XP.S = xpStep('S', XP.S, s0, lK, lP, 0, 0, s0 - lP - lK, 0, yr, K.xp.kPocket, 0);

            if (dG > 0) XP.G = xpStep('G', XP.G, g0, dG, 0, 0, 0, G.men, 0, yr, K.xp.kPocket, 0);
          }
        }
        Y.sCas += sKw + pris;
        Y.sIrr += pris + 0.35 * sKw;
        Y.pris += pris;
        Y.sTl += sTl;
        Y.sAl += sAl;
        Y.gCas += gCas;
        Y.gTl += gTl;
        Y.gAl += gAl;
        TR.xp.push(xp0);
        TR.xS.push(xS);
        TR.xG.push(xG);
        TR.city.push({ p: cityPris, k: citySKw, g: cityGCas });
        o.months.push({
          ...(ecm ? { ec: ecm } : {}),
          mk: { st: prodT, sa: prodA, sm: mob, gr: gIn },
          m,
          depth: { ...depth },
          reach: { ...reach },
          cauc,
          gP,
          sP,
          sMen0,
          gMen: G.men,
          gTanks: G.tanks,
          gAir: G.air,
          sMen: S.men,
          sTanks: S.tanks,
          sAir: S.air,
          ind,
          FR,
          FRe:
            (comp(G.men / 3300, G.tanks / 3600, (G.air * airX * aw[0]) / 2800, GWT) * xG) /
            (comp(
              S.men / 2900,
              Math.max(0.05, S.tanks / 22600),
              Math.max(0.05, (S.air * aw[1]) / 20000),
              SWT
            ) *
              sEff *
              (ecm ? ecm.fight : 1)),
          pris,
          sKw,
          gCas,
          regain,
          moscowOn,
          blueOn,
          stalPressure
        });
      }
      const nov = o.months[17];
      const resPower =
        comp(nov.sMen, Math.max(50, nov.sTanks), Math.max(50, nov.sAir), SWT) *
        (L.sEff || 1) *
        TR.xS[17] *
        (ln ? ln.got.S : hubAt('1942-11'));

      const flank = mosOnly
        ? comp(nov.gMen, nov.gTanks, nov.gAir, GWT) * TR.xG[17] * K.mosFlank
        : comp(nov.gMen, nov.gTanks, nov.gAir, GWT) *
            TR.xG[17] *
            K.allies.donShare *
            (astrOn && ev.StalingradFalls <= '1942-10-31' ? 1 - K.astrFlank : 1) +
          K.allies.pow * comp(START.gMen, START.gTanks, START.gAir, GWT);

      const freed =
        L.cityFreed && !mosOnly && ev.StalingradFalls
          ? L.cityFreed *
            Math.max(0, Math.min(1, (Date.UTC(1942, 10, 19) - Date.parse(ev.StalingradFalls)) / 864e5 / 30))
          : 0;
      const ratio = resPower / (flank * (1 + freed));
      o.uranus = { ratio, breakthrough: REF && ratio >= REF.uranus * K.uranusX * p.uranusX ? 1 : 0 };
      if (REF) {
        const sp = Math.pow(nov.sP / REF.sP[17], 0.7),
          gp = Math.pow(nov.gP / REF.gP[17], 0.5),
          b = o.uranus.breakthrough ? K.uranusWin : K.uranusFail;
        tot[1942].sCas += b.s * sp;
        tot[1942].sIrr += 0.35 * b.s * sp;
        tot[1942].gCas += b.g * gp;
        const e = o.months[18],
          s0 = e.sMen,
          g0 = e.gMen;
        e.sMen = Math.max(500, e.sMen - 0.55 * b.s * sp);
        e.gMen = Math.max(500, e.gMen - b.g * gp);
        e.sKw += b.s * sp;
        e.gCas += b.g * gp;
        XP = {
          S: xpStep('S', XP.S, s0, s0 - e.sMen, 0, 0, 0, e.sMen, 0, 1942, K.xp.kPocket, 0),
          G: xpStep('G', XP.G, g0, g0 - e.gMen, 0, 0, 0, e.gMen, 0, 1942, K.xp.kPocket, 0)
        };
      }
      o.events = ev;
      ev.Typhoon = Number.isFinite(typhoonDay) ? iso(Math.round(typhoonDay)) : 'none';
      o.y41 = tot[1941];
      o.y42 = tot[1942];
      o.y41.ratio = o.y41.sCas / o.y41.gCas;
      o.y42.ratio = o.y42.sCas / o.y42.gCas;
      o.end41 = o.months[6];
      o.mar42 = o.months[9];
      o.may42 = o.months[11];
      o.end42 = o.months[18];
      const mos41 = ev.Moscow && ev.Moscow < '1942' ? 1 : 0,
        mos42 = ev.Moscow && ev.Moscow >= '1942' ? 1 : 0;
      o.moscow = {
        falls: ev.Moscow ? 1 : 0,
        falls1941: mos41,
        falls1942: mos42,
        date: ev.Moscow || 'none',
        date1941: mos41 ? ev.Moscow : 'none',
        date1942: mos42 ? ev.Moscow : 'none',
        spent: ev.MoscowSpent || 'none'
      };
      o.kharkov42 = o.kharkov42 || { ratio: 0, wins: 0 };
      const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

      o.xp = {
        s41: avg(TR.xS.slice(0, 7)),
        g41: avg(TR.xG.slice(0, 7)),
        s42: avg(TR.xS.slice(7)),
        g42: avg(TR.xG.slice(7)),
        dec41: TR.xp[7],
        dec42: { S: XP.S, G: XP.G }
      };

      o.lines = {};
      o.linesFail = {};
      o.linesRoom = {};

      for (const k of LINE_KEYS) {
        o.lines[k] = 0;
        o.linesFail[k] = 0;
        o.linesRoom[k] = 0;
      }
      for (const a of AXES)
        for (const ln of LINES[a])
          if (ln.user && ln.hit != null) {
            o.lines[ln.user] = Math.max(0, ln.hold - (ln.xFrom || 0));
            o.linesFail[ln.user] = lineFail[ln.user] ? 1 : 0;
            o.linesRoom[ln.user] = ln.room;
          }
      o.linePool = { pool: linePool, need: lineNeed, thin: lineThin };
      o.stalingrad = {
        falls: ev.StalingradFalls ? 1 : 0,
        date: ev.StalingradFalls || 'none',
        volga: ev.VolgaReached || 'none',
        pressure: o.end42.stalPressure
      };
      o.leningrad = {
        falls: ev.Leningrad ? 1 : 0,
        date: ev.Leningrad || 'none',
        tikhvinRetaken: ev.TikhvinRetaken || 'none'
      };
      o.caucasus = {
        depth: o.end42.cauc,
        maikop: ev.Maikop || 'none',
        grozny: ev.Grozny || 'none',
        baku: ev.Baku || 'none'
      };
      o.lorryIdx42 = lorryIdx;
      o.xp42 = XP;
      return o;
    }
    function setRef() {
      REF = null;
      const r = run(LEVERS_REAL, sampleParams(null));
      REF = {
        ind42: r.end42.ind,
        stal: r.end42.stalPressure,
        uranus: r.uranus.ratio,
        typhoon: day('1941-10-02'),
        smolensk: day(r.events.Smolensk),
        FR: r.months.map(x => x.FR),
        gP: r.months.map(x => x.gP),
        sP: r.months.map(x => x.sP),
        sMen: r.months.map(x => x.sMen0),
        sMenEnd: r.months.map(x => x.sMen),
        irr41: r.y41.sIrr,
        xp: r.track.xp,
        depth: Object.fromEntries(AXES.map(a => [a, r.months.map(x => x.depth[a])])),
        R: r.months.map(x => x.sP / x.gP)
      };
      const r2 = run(LEVERS_REAL, sampleParams(null));
      REF.city = r2.track.city;
      REF.gMen = run(LEVERS_REAL, sampleParams(null)).months.map(x => x.gMen);

      return REF;
    }

    function rngFrom(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function flatten(o, pre = '', acc = {}) {
      for (const [k, v] of Object.entries(o)) {
        if (Array.isArray(v)) v.forEach((x, i) => flatten(x, pre + k + '.' + i + '.', acc));
        else if (v && typeof v === 'object') flatten(v, pre + k + '.', acc);
        else acc[pre + k] = v;
      }
      return acc;
    }
    const day = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
    const iso = d => new Date(d * 864e5).toISOString().slice(0, 10);
    function monteCarlo(L, n = 800, seed = 1941, fix = null) {
      if (!REF) setRef();
      const rng = rngFrom(seed),
        rngX = rngFrom(seed * 13 + 73),
        rngL = rngFrom(seed * 17 + 75),
        rngF = rngFrom(seed * 19 + 76),
        runs = [];

      for (let i = 0; i < n; i++)
        runs.push(
          flatten(
            run(
              L,
              fix
                ? Object.assign(sampleParams(rng, rngX, rngL, rngF), fix)
                : sampleParams(rng, rngX, rngL, rngF)
            )
          )
        );

      const q = {},
        pick = (a, f) => a[Math.min(a.length - 1, Math.floor(f * a.length))];
      const keys = new Set();
      for (const r of runs) for (const k of Object.keys(r)) keys.add(k);

      for (const k of keys) {
        const v = runs.find(r => r[k] != null)[k];
        if (typeof v === 'number' || typeof v === 'boolean') {
          const a = runs
            .map(r => +r[k])
            .filter(Number.isFinite)
            .sort((x, y) => x - y);
          if (a.length)
            q[k] = [pick(a, 0.1), pick(a, 0.5), pick(a, 0.9), a.reduce((s, x) => s + x, 0) / a.length];
        } else if (typeof v === 'string') {
          const a = runs
            .map(r => r[k])
            .filter(x => /^\d{4}-\d\d-\d\d$/.test(x))
            .map(day)
            .sort((x, y) => x - y);
          q[k + '#share'] = [a.length / n];
          if (a.length) q[k] = [iso(pick(a, 0.1)), iso(pick(a, 0.5)), iso(pick(a, 0.9))];
          const a41 = a.filter(d => d < day('1942-01-01'));
          if (a41.length && a41.length < a.length)
            q[k + '#split'] = [
              a41.length / n,
              iso(pick(a41, 0.1)),
              iso(pick(a41, 0.5)),
              iso(pick(a41, 0.9)),
              iso(pick(a.slice(a41.length), 0.5))
            ];
        }
      }
      return q;
    }
    function sensitivity(L, metric) {
      if (!REF) setRef();
      const base = sampleParams(null),
        b = metric(run(L, base)),
        rows = [];
      for (const [k, v] of Object.entries(Object.assign({}, PRIORS, PRIORSX, PRIORSL, PRIORSF)))
        rows.push({
          k,
          lo: metric(run(L, Object.assign({}, base, { [k]: v[0] }))) - b,
          hi: metric(run(L, Object.assign({}, base, { [k]: v[1] }))) - b
        });
      rows.sort(
        (x, y) => Math.max(Math.abs(y.lo), Math.abs(y.hi)) - Math.max(Math.abs(x.lo), Math.abs(x.hi))
      );
      return { base: b, rows };
    }
    const STEPS = [
      ['Reality', {}],
      ['Moscow first in 1942, then the south', { plan42: 'moscowBlue', moscow42: true }],
      ['Invasion on 1 June', { start: '1941-06-01' }],
      ['Soviets alerted, 3.7m men in the west', { sMen: 3700, alert: 1 }],
      ['More German men and tanks', { gMen: 3900, gTanks: 3800 }],
      ['Larger Luftwaffe', { gAirX: 1.5 }],
      ['German output and replacements', { gProdX: 1.3, gReplX: 1.25 }],
      [
        'More lorries and fuel, net of the extra divisions',
        { lorries: 1.1, fuel: 1.05, fuel42: 1.05, railX: 1.0 }
      ],
      ['More fuel in 1942: trade overseas', { fuel42: 1.2 }],
      ['Purchases for gold instead of Lend-Lease', { aid: 'gold' }],
      ['Far East forces held back', { farEastHeld: 0.5 }]
    ];
    const M = {
      MONTHS,
      AXES,
      MILES,
      CAUC,
      K,
      PROD,
      START,
      LEVERS_REAL,
      LEVERS_SCEN,
      PRIORS: Object.assign({}, PRIORS, PRIORSX, PRIORSL, PRIORSF),
      PRIORS41: PRIORS,
      PRIORSX,
      PRIORSL,
      PRIORSF,
      LINE_KEYS,
      LINE_STOPS,
      STEPS,
      sampleParams,
      run,
      setRef,
      monteCarlo,
      sensitivity,
      flatten,
      day,
      iso,
      getRef: () => REF
    };
    if (typeof module !== 'undefined' && module.exports) module.exports = M;
    else root.EFModel = M;
  })(typeof window !== 'undefined' ? window : globalThis);
});
