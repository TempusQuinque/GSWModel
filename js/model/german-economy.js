defineModule('german-economy.js', function (module, exports, require) {
  'use strict';
  const { DATA, interp, MONTHS, yearOf } = require('./german-data.js');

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
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

  const RULE = { tankFrom1940: false };

  function sampleG(r) {
    return {
      fieldOutX: U(r, 0.85, 1.15),
      fieldScen: U(r, 150, 360),
      flakX: U(r, 0.85, 1.15),
      flakFitAdj: U(r, -0.1, 0.1),
      flakHome: U(r, 150, 250),
      flakEast0: U(r, 70, 110),
      airDefX: U(r, 0.5, 1.5),
      navyScen: U(r, 250, 400),
      ssScenF: U(r, 0.3, 0.7),
      airReal: U(r, 0.4, 0.5),
      navyRealAdj: U(r, -0.02, 0.02),
      flakShareReal: U(r, 0.07, 0.13),
      airScen: U(r, 0.28, 0.45),
      navyScenSh: U(r, 0.02, 0.06),
      flakScenSh: U(r, 0.02, 0.04),
      bomb42: U(r, 0, 0.04),
      bomb43: U(r, 0.05, 0.12),
      trade: U(r, 1.0, 1.05),
      labEl: U(r, 0.5, 0.7),
      tankEastReal41: U(r, 0.4, 0.6),
      tankEastReal42: U(r, 0.5, 0.7),
      tankEastReal43: U(r, 0.55, 0.75),
      tankEastScen: U(r, 0.72, 0.88),
      tankEastScen41: U(r, 0.55, 0.8),
      shift0: U(r, 0.3, 0.6),
      tankGrow: U(r, 0.15, 0.35),
      airEastReal41: U(r, 0.45, 0.65),
      airEastReal42: U(r, 0.32, 0.48),
      airEastReal43: U(r, 0.2, 0.35),
      airEastScen: U(r, 0.75, 0.9),
      tanksStartAdd: U(r, 250, 550),
      airFreed: U(r, 1000, 1400),
      airAttrition: U(r, 300, 1000),
      airKeep: U(r, 200, 400),
      milFuelSh: U(r, 0.65, 0.85),
      fuelEastReal41: U(r, 0.55, 0.75),
      fuelEastReal42: U(r, 0.5, 0.7),
      fuelEastReal43: U(r, 0.4, 0.6),
      westFree: U(r, 0.4, 0.6),
      imports41: U(r, 300, 2000),
      imports42: U(r, 800, 3500),
      imports43: U(r, 1000, 4000),
      importMain: U(r, 0.5, 0.7),
      caucOil43: U(r, 0, 500),
      fuelToEastScen: U(r, 0.7, 0.9),
      lorryClaimWest: U(r, 0.08, 0.2),
      rubberX: U(r, 1.0, 1.1),
      gamma: U(r, 0.3, 0.8),
      mat42: U(r, 1.2, 1.5),
      mat43: U(r, 1.3, 1.7),
      frost41: U(r, 0.4, 0.6),
      frost42: U(r, 0.7, 0.9),
      stockGain: U(r, 1.0, 1.15),
      Kk: U(r, 6, 12),
      rate43: U(r, 240, 399),
      beyond43: U(r, 0.5, 1.0),
      stock0: U(r, 25, 45),
      stockMax: U(r, 30, 60),
      gapW: U(r, 0.5, 1.0),
      tankEastReal44: U(r, 0.4, 0.6),
      airEastReal44: U(r, 0.1, 0.25),
      fuelEastReal44: U(r, 0.35, 0.55),
      imports44: U(r, 1000, 4000),
      caucOil44: U(r, 500, 2500),
      bomb44: U(r, 0.1, 0.25),
      westLossX: U(r, 0.8, 1.3),
      wwShare: U(r, 0.6, 1.0),
      armsW: U(r, 0.1, 0.3),
      fuelK: U(r, 0.3, 0.7),
      soonTop: U(r, 0.05, 0.15)
    };
  }

  function runG(q, opt = {}) {
    const w = opt.west === false ? 0 : opt.west == null || opt.west === true ? 1 : +opt.west;
    const west = w === 1;
    const mob = opt.mob == null ? 1 : opt.mob;
    const nw = 1 - w;
    const full = !!opt.full,
      am = opt.arm == null ? mob : opt.arm;
    const W0 = interp(DATA.W, 0);
    const soon = +opt.soon || 0,
      lead = t => Math.min(DATA.W[DATA.W.length - 1][0], t + soon * Math.min(1, t / Math.max(6, soon)));
    const p44 = !!opt.p44,
      bombAt = t =>
        t < 7
          ? 0
          : t < 19
            ? q.bomb42
            : t < 25
              ? q.bomb43 * 0.5
              : t < 31
                ? q.bomb43
                : p44 && t > 37
                  ? 1 - ((1 - q.bomb44) * interp(DATA.arm, t)) / interp(DATA.arm, 37)
                  : q.bomb44;
    let topA = 0;
    if (soon)
      for (let t = 0; t < MONTHS.length; t++)
        topA = Math.max(topA, (interp(DATA.arm, t) / (1 - bombAt(t))) * (1 - bombAt(t) * w));
    const PEAK = 37,
      topX = t => (soon ? 1 + (((q.soonTop || 0) * soon) / 12) * clamp((t - PEAK + soon) / soon, 0, 1) : 1);
    const months = [];
    let WrMax = W0;
    for (let t = 0; t < MONTHS.length; t++) {
      const y = yearOf(t),
        yy = y % 100;
      const Wr = interp(DATA.W, t);
      WrMax = Math.max(WrMax, Wr);
      const Wp = full ? Wr : w * Wr + (1 - w) * WrMax;
      const W = W0 + mob * ((soon ? Math.max(Wp, interp(DATA.W, lead(t))) : Wp) - W0);
      const wl = full ? nw * interp(DATA.westLoss, t) * q.westLossX : 0;
      const ww = full ? nw * q.wwShare * interp(DATA.westWork, t) : 0;
      const ersSh = interp(DATA.ers, t) / Wr;
      const fit = clamp(interp(DATA.flakFit, t) + q.flakFitAdj, 0.2, 0.9);
      const sav = {
        field: Math.max(0, interp(DATA.fieldOut, t) * q.fieldOutX - q.fieldScen),
        flak: Math.max(0, interp(DATA.flak, t) * q.flakX - (q.flakHome + q.flakEast0 * 1.3)) * fit,
        airDef: interp(DATA.airDef, t) * q.airDefX * fit,
        navy: Math.max(0, interp(DATA.navy, t) - q.navyScen),
        ss: interp(DATA.ssOut, t) * (1 - q.ssScenF)
      };
      const savings = sav.field + sav.flak + sav.airDef + sav.navy + sav.ss;
      const mobDiff = (1 - ersSh) * (W - Wr);
      const extraMen = nw * savings + mobDiff + wl;

      const Ar = interp(DATA.arm, t);
      const bomb = bombAt(t);
      const Au = soon
        ? Math.max(
            Ar / (1 - bomb),
            Math.min(topA / (1 - bomb * w), interp(DATA.arm, lead(t)) / (1 - bombAt(lead(t))))
          ) * topX(t)
        : Ar / (1 - bomb);
      const lab = Math.pow((36000 + (Wr - W) - ww) / 36000, q.labEl);
      const A =
        (1 + am * (Au - 1)) * lab * Math.pow(full ? 1 + 2 * (q.trade - 1) : q.trade, nw) * (1 - bomb * w);
      const navyRealSh = (t < 7 ? 0.12 : t < 19 ? 0.11 : t < 25 ? 0.1 : t < 31 ? 0.07 : 0.06) + q.navyRealAdj;
      const flakRealSh = q.flakShareReal * (t < 19 ? 1 : t < 31 ? 1.15 : 1.25);
      const armyRealSh = 1 - q.airReal - navyRealSh - flakRealSh;
      const phi = Math.min(1, q.shift0 + ((1 - q.shift0) * t) / 12);
      const k = nw * phi;
      const sh = {
        air: q.airReal + k * (q.airScen - q.airReal),
        navy: navyRealSh + k * (q.navyScenSh - navyRealSh),
        flak: flakRealSh + k * (q.flakScenSh - flakRealSh)
      };
      sh.army = 1 - sh.air - sh.navy - sh.flak;
      const armyRatio = (A * sh.army) / (Ar * armyRealSh);
      const airRatio = (A * sh.air) / (Ar * q.airReal);
      const tankRatio = Math.min(
        armyRatio,
        1 + (q.tankGrow * (RULE.tankFrom1940 ? t + 11 : Math.max(0, t - 1))) / 12
      );
      const tanksProd = interp(DATA.afv, t) * tankRatio;
      const airProd = interp(DATA.airProd, t) * airRatio;
      const tR = q['tankEastReal' + yy],
        tS = y === 1941 ? q.tankEastScen41 : q.tankEastScen;
      const tanksEast = tanksProd * (tR + nw * (tS - tR));
      const airEast = airProd * (q['airEastReal' + yy] + nw * (q.airEastScen - q['airEastReal' + yy]));

      const mil =
        (p44 && t > 35
          ? w * interp(DATA.mainFuel, t) + nw * interp(DATA.mainFuel, 35)
          : interp(DATA.mainFuel, t)) * q.milFuelSh;
      const eastR = mil * q['fuelEastReal' + yy];
      const imp = q['imports' + yy] * q.importMain * q.milFuelSh;
      const cauc = t >= 31 ? q.caucOil44 * q.importMain : t >= 25 ? q.caucOil43 * q.importMain : 0;
      const fuelEast = eastR + nw * q.fuelToEastScen * ((mil - eastR) * q.westFree + imp + cauc);
      const lorry =
        (1 + nw * q.lorryClaimWest) * Math.pow(q.rubberX, nw) * (1 + (0.1 * (armyRatio - 1) * t) / 12);
      const lorryBack = (1 + nw * q.lorryClaimWest) * Math.pow(q.rubberX, nw);
      const m0 = interp(DATA.milShare, 0);
      const milSh = m0 + mob * (interp(DATA.milShare, soon ? lead(t) : t) - m0);
      const armsEast = (armyRatio * (tR + nw * (tS - tR))) / tR;
      months.push({
        Wtot: W + wl,
        wl,
        ww,
        armsEast,
        m: MONTHS[t],
        t,
        y,
        W,
        Wr,
        ersSh,
        sav,
        savings,
        mobDiff,
        extraMen,
        A,
        Ar,
        sh,
        armyRatio,
        airRatio,
        tankRatio,
        tanksProd,
        tanksEast,
        airProd,
        airEast,
        fuelEast,
        fuelEastReal: eastR,
        lorry,
        lorryBack,
        milSh
      });
    }
    const start = {
      men: DATA.start.men + months[0].extraMen,
      tanks: DATA.start.tanks + nw * q.tanksStartAdd,
      air: DATA.start.air + nw * (q.airFreed + q.airAttrition - q.airKeep)
    };
    return { months, start, west: w, mob };
  }

  function eastReal(t, detailedReal) {
    return t <= 18 ? detailedReal[t].gMen : interp(DATA.eastReal1943, t);
  }

  function compare(scen, real, detailedReal) {
    const S = scen.months,
      R = real.months;
    const yrs = { 1941: [0, 6], 1942: [7, 18], 1943: [19, 30], 1944: [31, 42] };
    const out = {
      start: {
        men: scen.start.men / real.start.men,
        tanks: scen.start.tanks / real.start.tanks,
        air: scen.start.air / real.start.air
      }
    };
    const mean = (a, b, f) => {
      let s = 0;
      for (let t = a; t <= b; t++) s += f(t);
      return s / (b - a + 1);
    };
    out.extraStock = {
      1941: S[6].extraMen,
      1942: S[18].extraMen,
      1943: S[30].extraMen,
      1944: S[42].extraMen
    };
    for (const [y, [a, b]] of Object.entries(yrs)) {
      const from = a === 0 ? S[0].extraMen : S[a - 1].extraMen;
      const flow = (S[b].extraMen - from) / (b - (a === 0 ? 0 : a - 1));
      out[y] = {
        extraFlow: flow,
        repl: 1 + flow / DATA.flowsReal.repl[y],
        tanks: mean(a, b, t => S[t].tanksEast / R[t].tanksEast),
        air: mean(a, b, t => S[t].airEast / R[t].airEast),
        fuel: mean(a, b, t => S[t].fuelEast / R[t].fuelEast),
        menRatio: mean(a, b, t => (eastReal(t, detailedReal) + S[t].extraMen) / eastReal(t, detailedReal)),
        armyEq: mean(a, b, t => S[t].armyRatio),
        A: mean(a, b, t => S[t].A / S[t].Ar),
        lorry: mean(a, b, t => S[t].lorry),
        milSh: mean(a, b, t => S[t].milSh)
      };
      out[y].fuelPerMan = out[y].fuel / out[y].menRatio;
    }
    return out;
  }

  const MUD = new Set([
    '1941-10',
    '1941-11',
    '1942-03',
    '1942-04',
    '1942-10',
    '1942-11',
    '1943-03',
    '1943-04',
    '1943-10',
    '1943-11',
    '1944-03',
    '1944-04',
    '1944-10',
    '1944-11'
  ]);
  const WINTER = m => ['11', '12', '01', '02', '03'].includes(m.slice(5, 7));
  function frost(m, q) {
    if (+m.slice(0, 4) >= 1945) m = '1944' + m.slice(4);
    const f41 = q.frost41,
      f42 = q.frost42;
    const T = {
      '1941-11': f41 + 0.15,
      '1941-12': f41,
      '1942-01': f41,
      '1942-02': f41 + 0.1,
      '1942-03': Math.min(1, f41 + 0.3),
      '1942-11': (1 + f42) / 2,
      '1942-12': f42,
      '1943-01': f42,
      '1943-02': f42,
      '1943-03': (1 + f42) / 2,
      '1943-11': 0.95,
      '1943-12': 0.9,
      '1944-01': 0.9,
      '1944-02': 0.9,
      '1944-03': 0.95,
      '1944-11': 0.95,
      '1944-12': 0.9
    };
    return T[m] != null ? Math.min(1, T[m]) : 1;
  }
  function maturity(t, q) {
    if (t <= 6) return DATA.log.mat41[t];
    if (t <= 12) return 1 + ((q.mat42 - 1) * (t - 6)) / 6;
    if (t <= 24) return q.mat42 + ((q.mat43 - q.mat42) * (t - 12)) / 12;
    return q.mat43;
  }
  function supplyStep(x, q) {
    const L = DATA.log;
    const wm = WINTER(x.m) ? L.winterMen : 1;
    const dem = name => {
      const act = L.act[name || 'quiet'];
      return (
        (x.men / 100) * L.qm * act[0] * wm +
        (x.tanks / 100) * L.qt * act[1] +
        (x.air / 100) * L.qa * act[2] +
        (x.allies / 100) * L.qm * 0.8 * act[0] * wm
      );
    };
    const f = x.act === 'attack' && x.attackFrac != null ? x.attackFrac : 1;
    const Dback = f < 1 && !x.backHaul ? (1 - f) * dem('quiet') : 0;
    const D = f < 1 ? f * dem('attack') + (x.backHaul ? (1 - f) * dem('quiet') : 0) : dem(x.act);
    const Datt =
      (x.men / 100) * L.qm * wm +
      (x.tanks / 100) * L.qt +
      (x.air / 100) * L.qa +
      (x.allies / 100) * L.qm * 0.8 * wm;
    const K = x.a === 'K' ? q.Kk : x.kRoad != null ? x.kRoad : L.K[x.a];
    const distF = Math.pow(500 / Math.max(500, x.railKm), x.gamma != null ? x.gamma : q.gamma);
    const cap0 = K * maturity(x.t, q) * frost(x.m, q) * distF * (x.scen ? q.stockGain : 1) * (x.capX || 1);
    if (x.capOnly) return cap0;
    const cap = x.capMax != null ? Math.min(cap0, x.capMax) : cap0;
    const range = L.lorryRange * (x.lorryIdx || 1) * (MUD.has(x.m) ? L.lorryMud : 1);
    let gap = Math.max(1, x.depth - x.rail),
      lorryF = Math.min(1, range / gap);
    if (x.at) {
      let t = 0,
        f = 0,
        k = 0;
      for (const [trains, km0] of x.at) {
        const km = km0 + (x.adv || 0);
        t += trains;
        k += trains * km;
        f += trains * Math.min(1, range / km);
      }
      if (t > 0) {
        lorryF = f / t;
        gap = k / t;
      }
      if (t > 0 && x.lift != null)
        lorryF =
          Math.min(1, (x.lift * x.wx) / Math.max(1e-9, cap * Math.max(5, gap - x.own))) *
          Math.min(1, x.most / gap);
    }
    let backMet, del;
    if (x.reservesFirst) {
      backMet = Math.min(Dback, cap);
      del = Math.min(cap * lorryF, cap - backMet);
    } else {
      const delC = Math.min(cap * lorryF, D);
      backMet = Math.min(Dback, cap - delC);
      del = delC + Math.min(cap * lorryF - delC, cap - delC - backMet);
    }
    const stock0 = x.stock == null ? x.stockDays0 * Datt : x.stock;
    const avail = del * 30 + stock0,
      need = D * 30;
    const si = need > 0 ? Math.min(1, avail / need) : 1;
    const stock = Math.min(q.stockMax * Datt, Math.max(0, avail - need));
    return { D, Datt, cap, gap, lorryF, del, si, stock, strain: D / del, Dback, backMet };
  }
  function logistics(path, forces, q, opt = {}) {
    const L = DATA.log,
      axes = ['N', 'C', 'S', 'K'];
    const rail = { N: 0, C: 0, S: 0, K: 0 };
    const startK = { N: null, C: null, S: null, K: null };
    const stock = { N: null, C: null, S: null, K: null };
    const out = [];
    for (let t = 0; t < path.length; t++) {
      const m = MONTHS[t],
        p = path[t],
        f = forces[t],
        y = yearOf(t);
      const lorryIdx = opt.lorry ? opt.lorry[t] : 1;
      const row = { m, ax: {} };
      for (const a of axes) {
        const depth = p.depth[a];
        if (depth == null || p.share[a] == null || p.share[a] <= 0) continue;
        if (t === 18) startK[a] = depth;
        const lag = y === 1941 ? 0.8 : 0.927;
        let rate = y === 1941 ? 240 : y === 1942 ? 399 : q.rate43;
        if (y === 1943 && startK[a] != null && rail[a] > startK[a] - 300) rate *= q.beyond43;
        const frac = t === 0 ? (opt.scen ? 1 : 0.3) : 1;
        rail[a] = Math.min(depth * lag, rail[a] + rate * (MUD.has(m) ? 0.5 : 1) * frac);
        if (rail[a] < 0) rail[a] = 0;
        const railKm =
          (a === 'K' ? opt.kBase || 1000 : a === 'S' && opt.sBase ? opt.sBase[t] || 0 : 0) + rail[a];
        const men = f.men * p.share[a],
          tanks = f.tanks * p.share[a],
          air = f.air * p.share[a];
        const allies = (p.allies && p.allies[a]) || 0;
        const capX = opt.capX && opt.capX[a] ? opt.capX[a][t] : 1;
        const dPrev = t > 0 && path[t - 1].depth[a] != null ? path[t - 1].depth[a] : 0;
        const wGap = opt.gapAt === 'mid' ? 0.5 : opt.gapAt === 'end' ? 1 : q.gapW;
        const dGap = depth > dPrev ? dPrev + wGap * (depth - dPrev) : depth;
        const r = supplyStep(
          {
            t,
            m,
            a,
            depth: dGap,
            rail: rail[a],
            railKm,
            men,
            tanks,
            air,
            allies,
            act: p.act[a],
            lorryIdx,
            scen: opt.scen,
            capX,
            stock: stock[a],
            stockDays0: t === 0 ? q.stock0 : 15
          },
          q
        );
        stock[a] = r.stock;
        const { D, cap, gap, lorryF, del, si } = r,
          Datt = r.Datt;
        const act = L.act[p.act[a] || 'quiet'],
          wm = WINTER(m) ? L.winterMen : 1,
          menD = (L.qm * act[0] * wm) / 100;
        const maxMen = Math.max(
          0,
          (del -
            (tanks / 100) * L.qt * act[1] -
            (air / 100) * L.qa * act[2] -
            (allies / 100) * L.qm * 0.8 * act[0] * wm) /
            menD
        );
        row.ax[a] = {
          depth,
          rail: rail[a],
          gap,
          D,
          cap,
          lorryF,
          del,
          strain: D / del,
          si,
          stockDays: stock[a] / Datt,
          men,
          maxMen,
          act: p.act[a] || 'quiet'
        };
      }
      out.push(row);
    }
    return out;
  }

  function monte(n, seed, fn) {
    const res = [];
    for (let i = 0; i < n; i++) res.push(fn(sampleG(rngFrom(seed * 7919 + i)), i));
    return res;
  }

  module.exports = {
    sampleG,
    runG,
    compare,
    logistics,
    supplyStep,
    monte,
    rngFrom,
    eastReal,
    MONTHS,
    MUD,
    DATA,
    RULE
  };
});
