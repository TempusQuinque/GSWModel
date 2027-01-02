defineModule('railways.js', function (module, exports, require) {
  'use strict';
  const D = require('./rail-net.js');
  const nN = D.id.length,
    nR = D.rails.length / 6,
    nE = D.adj.length / 3,
    nT = D.tris.length / 6,
    NEAR = 4,
    BIG = 1e6,
    WIDE = 100;
  const ID = Object.fromEntries(D.id.map((x, i) => [x, i])),
    ROADS = ['N', 'C', 'S', 'K', 'A', 'L', 'Z', 'T'],
    nP = ROADS.length;
  const col = (a, k, n, T) => {
    const o = new T(a.length / n);
    for (let i = 0; i < o.length; i++) o[i] = a[i * n + k];
    return o;
  };
  const RA = col(D.rails, 0, 6, Int32Array),
    RB = col(D.rails, 1, 6, Int32Array),
    KM = col(D.rails, 2, 6, Float64Array),
    TR = col(D.rails, 3, 6, Float64Array),
    RIV = col(D.rails, 4, 6, Float64Array),
    OPEN = col(D.rails, 5, 6, Int32Array);
  const EA = col(D.adj, 0, 3, Int32Array),
    EB = col(D.adj, 1, 3, Int32Array),
    LEN = col(D.adj, 2, 3, Float64Array),
    TRI = Int32Array.from(D.tris),
    X = Float64Array.from(D.x),
    Y = Float64Array.from(D.y),
    FIN = Uint8Array.from(D.fin);
  const MR = col(D.mix, 0, 4, Uint8Array),
    MK = col(D.mix, 1, 4, Float64Array),
    MB = col(D.mix, 2, 4, Float64Array),
    MW = col(D.mix, 3, 4, Float64Array),
    ME = Float64Array.from(D.end, v => (v == null ? Infinity : v));
  const csr = (n, a, b) => {
    const m = a.length,
      h = new Int32Array(n + 1);
    for (let e = 0; e < m; e++) {
      h[a[e] + 1]++;
      h[b[e] + 1]++;
    }
    for (let i = 0; i < n; i++) h[i + 1] += h[i];
    const p = h.slice(),
      to = new Int32Array(2 * m),
      ed = new Int32Array(2 * m);
    for (let e = 0; e < m; e++) {
      to[p[a[e]]] = b[e];
      ed[p[a[e]]++] = e;
      to[p[b[e]]] = a[e];
      ed[p[b[e]]++] = e;
    }
    return { h, to, ed };
  };
  const RL = csr(nN, RA, RB),
    AD = csr(nN, EA, EB),
    Rh = RL.h,
    Rto = RL.to,
    Red = RL.ed,
    Ah = AD.h,
    Ato = AD.to,
    Aed = AD.ed;
  const RD = new Uint8Array(nN);
  for (let i = 0; i < nN; i++) {
    let b = 0;
    for (let k = 1; k < NEAR; k++) if (MW[i * NEAR + k] > MW[i * NEAR + b]) b = k;
    RD[i] = MR[i * NEAR + b];
  }
  const ROADOF = [0, 1, 2, 3, 2, 0, 2, 2],
    ROADOF45 = [0, 1, 2, 3, 2, 0, 1, 3];

  const RULE = {
    g: {
      sources: { Berlin: 1e9, Dresden: 1e9, Vienna: 1e9 },
      crew: 170,
      first: 28,
      most: 8,
      bridge: 120,
      great: 200,
      c0: 6,
      c1: 24,
      tau: 100,
      cp: 36,
      use: 0.8,
      dbl: 1.5,
      part: m => (m < 7 ? 0.65 : 0.37)
    },
    s: {
      sources: {
        Moscow: 90,
        Gorky: 45,
        Kazan: 30,
        Kuybyshev: 45,
        Saratov: 30,
        Vologda: 20,
        Sverdlovsk: 60,
        Chelyabinsk: 60,
        Baku: 45,
        Omsk: 30,
        Novosibirsk: 45,
        Tashkent: 30,
        Krasnoyarsk: 15,
        Irkutsk: 15
      },
      crew: 110,
      first: 24,
      most: 24,
      bridge: 270,
      great: 400,
      c0: 10,
      c1: 24,
      tau: 60,
      cp: 30,
      use: 0.8,
      dbl: 1.5,
      part: () => 0.5
    }
  };
  for (const x in RULE) {
    const n = Object.keys(RULE[x].sources);
    RULE[x].src = Int32Array.from(n, a => ID[a]);
    RULE[x].send = Float64Array.from(n, a => RULE[x].sources[a]);
  }

  const HK = new Float64Array(8192),
    HV = new Int32Array(8192);
  let hn = 0;
  function push(k, v) {
    let i = hn++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (HK[p] <= k) break;
      HK[i] = HK[p];
      HV[i] = HV[p];
      i = p;
    }
    HK[i] = k;
    HV[i] = v;
  }
  function pop() {
    const v = HV[0],
      k = HK[--hn],
      w = HV[hn];
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= hn) break;
      if (c + 1 < hn && HK[c + 1] < HK[c]) c++;
      if (HK[c] >= k) break;
      HK[i] = HK[c];
      HV[i] = HV[c];
      i = c;
    }
    HK[i] = k;
    HV[i] = w;
    return v;
  }
  const DIST = new Float64Array(nN),
    PREV = new Int32Array(nN),
    DONE = new Uint8Array(nN),
    HOLD = new Uint8Array(nN),
    W0 = new Float64Array(nR),
    LIM = new Float64Array(nR),
    PRI = new Float64Array(nR),
    CAND = new Int32Array(nR),
    QUE = new Int32Array(nN);

  const clamp = v => (v > 1 ? 1 : v < -1 ? -1 : v);
  function held(p, top, o) {
    for (let i = 0, q = 0; i < nN; i++) {
      let s = 0;
      for (let k = 0; k < NEAR; k++, q++) {
        const r = MR[q],
          v = p[r],
          km = MK[q],
          bk = MB[q];
        s +=
          MW[q] *
          (v >= ME[q]
            ? 1
            : bk < km
              ? Math.min(clamp((top[r] - km) / WIDE), clamp((v - bk) / WIDE))
              : clamp((v - km) / WIDE));
      }
      o[i] = s > 0 ? 1 : 0;
    }
    return o;
  }
  function prog(d, first, reb, baku) {
    const o = new Float64Array(nP).fill(-BIG);
    if (first) {
      const s = Math.min(d.S, 1500);
      o[0] = d.N;
      o[1] = d.C;
      o[2] = s;
      if (s >= 1000) o[3] = d.K;
      if (d.S >= 1495) o[4] = d.S - 1500;
      return o;
    }
    const s = reb || d.C <= 3820 ? 1500 + d.S : Math.max(1500 + d.S, 4070 + d.C - 3820);
    o[0] = d.N;
    o[1] = reb ? 3800 : Math.min(d.C, 3820);
    o[2] = s;
    if (s >= 1000) o[3] = reb || baku ? 1900 : d.K;
    if (s >= 1495) o[4] = d.S >= 250 || d.K >= 800 || reb ? 250 : Math.max(0, d.S);
    if (reb && s >= 3790) o[6] = d.C;
    if (reb && s >= 2780) o[7] = d.K;
    return o;
  }
  const side = own => {
    const s = {
      age: new Float64Array(nR).fill(-1),
      rep: new Float64Array(nR),
      conn: new Uint8Array(nN),
      full: new Uint8Array(nR),
      idle: false,
      days: 0
    };
    for (let e = 0; e < nR; e++) if (OPEN[e] < 0 && own[RA[e]] && own[RB[e]]) s.age[e] = 3000;
    return s;
  };
  const rulesOf = (x, d) =>
    d
      ? Object.assign({}, RULE[x], {
          crew: RULE[x].crew * d.pace,
          first: RULE[x].first * d.pace,
          most: RULE[x].most * d.pace,
          c0: RULE[x].c0 * d.fresh,
          tau: RULE[x].tau * d.slow,
          beyond: d.beyond,
          out: null
        })
      : RULE[x];
  const beyondHere = L => {
    if (L.R.g.beyond == null) return;
    const o = (L.R.g.out = new Uint8Array(nR));
    for (let e = 0; e < nR; e++) o[e] = L.own[RA[e]] && L.own[RB[e]] ? 0 : 1;
  };
  function start(draw) {
    const p = prog({ N: 0, C: 0, S: 0, K: 0 }, true),
      o = held(p, p, new Uint8Array(nN)),
      h = Uint8Array.from(o, v => 1 - v),
      ex = new Uint8Array(nR);
    for (let e = 0; e < nR; e++) if (OPEN[e] < 0) ex[e] = 1;
    return {
      p,
      top: p.slice(),
      own: o,
      did: o.slice(),
      ex,
      g: side(o),
      s: side(h),
      new: true,
      R: { g: rulesOf('g', draw && draw.g), s: rulesOf('s', draw && draw.s) }
    };
  }

  const workOf = (e, R) =>
    (KM[e] + (RIV[e] >= 1.3 ? R.great : RIV[e] >= 1.2 ? R.bridge : 0)) / (R.out && R.out[e] ? R.beyond : 1);
  function joined(sd, R, h) {
    const c = sd.conn,
      age = sd.age,
      S = R.src;
    c.fill(0);
    let q = 0;
    for (let k = 0; k < S.length; k++) {
      const i = S[k];
      if (h[i] && !c[i]) {
        c[i] = 1;
        QUE[q++] = i;
      }
    }
    while (q) {
      const i = QUE[--q];
      for (let k = Rh[i]; k < Rh[i + 1]; k++) {
        const j = Rto[k];
        if (age[Red[k]] >= 0 && !c[j] && h[j]) {
          c[j] = 1;
          QUE[q++] = j;
        }
      }
    }
  }
  const MARK = new Uint8Array(nN);
  function ways(sd, R, h, ex, want, from) {
    const age = sd.age,
      rep = sd.rep,
      full = sd.full,
      c = sd.conn,
      S = R.src;
    DIST.fill(1e9);
    PREV.fill(-1);
    DONE.fill(0);
    hn = 0;
    if (from) {
      for (let k = 0; k < S.length; k++)
        if (h[S[k]]) {
          DIST[S[k]] = 0;
          push(0, S[k]);
        }
    } else
      for (let i = 0; i < nN; i++)
        if (c[i]) {
          DIST[i] = 0;
          push(0, i);
        }
    let n = 0;
    for (let i = 0; i < nN; i++) if ((MARK[i] = want[i] > 0 && (from || !c[i]) ? 1 : 0)) n++;
    while (hn) {
      const i = pop();
      if (DONE[i]) continue;
      DONE[i] = 1;
      if (MARK[i] && --n === 0) break;
      for (let k = Rh[i]; k < Rh[i + 1]; k++) {
        const j = Rto[k],
          e = Red[k];
        if (!h[j] || DONE[j] || !ex[e]) continue;
        const d =
          DIST[i] +
          (age[e] >= 0
            ? from
              ? full[e]
                ? 3 * KM[e] + 150
                : 0.1 * KM[e]
              : 0.02 * KM[e]
            : (workOf(e, R) - rep[e]) / (TR[e] >= 2 ? R.dbl : TR[e] >= 1 ? 1 : 0.4));
        if (d < DIST[j]) {
          DIST[j] = d;
          PREV[j] = e;
          push(d, j);
        }
      }
    }
  }
  const other = (e, i) => (RA[e] === i ? RB[e] : RA[e]);
  const REACH = 0.35;
  function repair(sd, R, h, ex, want, dt, f) {
    const age = sd.age,
      rep = sd.rep,
      c = sd.conn;
    let some = false;
    for (let e = 0; e < nR; e++) {
      const a = h[RA[e]],
        b = h[RB[e]];
      if ((!a && !b) || (age[e] >= 0 && !(a && b))) {
        age[e] = -1;
        rep[e] = 0;
      } else if (age[e] >= 0) age[e] += dt;
      if (age[e] < 0 && ex[e] && (a || b)) {
        const w = workOf(e, R) * (a && b ? 1 : REACH);
        LIM[e] = w;
        if (rep[e] > w) rep[e] = w;
        if (w - rep[e] > 0.5) some = true;
        else LIM[e] = 0;
      } else LIM[e] = 0;
    }
    joined(sd, R, h);
    let left = dt;
    const day0 = sd.days;
    sd.days += dt;
    if (!some) {
      sd.idle = true;
      return;
    }
    sd.idle = false;
    W0.fill(0);
    for (let from = 0; from < 2; from++) {
      let need = from === 1;
      if (!need) for (let i = 0; i < nN && !need; i++) if (want[i] > 0 && !c[i]) need = true;
      if (!need) continue;
      ways(sd, R, h, ex, want, from);
      for (let i = 0; i < nN; i++)
        if (want[i] > 0 && DIST[i] < 1e8 && (from || !c[i])) {
          const w = want[i] * (from ? 1 : 100);
          let j = i;
          while (PREV[j] >= 0) {
            const e = PREV[j];
            if (age[e] < 0) W0[e] += w;
            j = other(e, j);
          }
        }
    }
    const crew = R.crew * f,
      most = (day0 < 30 ? R.first : R.most) * f;
    let nC = 0;
    const add = e => {
      if (LIM[e] - rep[e] > 0.5 && (c[RA[e]] || c[RB[e]])) {
        const both = h[RA[e]] && h[RB[e]];
        PRI[e] =
          W0[e] * 1000 + (both ? 0 : 500 * (want[c[RA[e]] ? RA[e] : RB[e]] || 0)) + 10 * TR[e] + 500 / KM[e];
        let q = nC++;
        while (q > 0 && PRI[CAND[q - 1]] < PRI[e]) {
          CAND[q] = CAND[q - 1];
          q--;
        }
        CAND[q] = e;
      }
    };
    for (let e = 0; e < nR; e++) if (LIM[e] > 0) add(e);
    for (let guard = 0; left > 1e-6 && nC && guard < 80; guard++) {
      let k = crew,
        n = 0,
        step = left;
      for (; n < nC && k > 0; n++) {
        const e = CAND[n],
          v = Math.min(most, k);
        k -= v;
        step = Math.min(step, Math.max(0.25, (LIM[e] - rep[e]) / v));
      }
      k = crew;
      let done = 0;
      for (let q = 0; q < n; q++) {
        const e = CAND[q],
          v = Math.min(most, k);
        k -= v;
        rep[e] = Math.min(LIM[e], rep[e] + v * step);
        if (rep[e] >= LIM[e] - 0.51) {
          LIM[e] = 0;
          CAND[q] = ~e;
          done++;
        }
      }
      left -= step;
      if (!done) continue;
      let m = 0;
      const fresh = [];
      for (let q = 0; q < nC; q++) {
        const e = CAND[q];
        if (e >= 0) CAND[m++] = e;
        else fresh.push(~e);
      }
      nC = m;
      for (const e of fresh) {
        const a = RA[e],
          b = RB[e];
        if (!(h[a] && h[b])) continue;
        age[e] = left;
        sd.done = (sd.done || 0) + KM[e];
        if (sd.opened) sd.opened(e, dt - left);
        let q = 0;
        for (const i of [a, b])
          if (!c[i]) {
            c[i] = 1;
            QUE[q++] = i;
          }
        while (q) {
          const i = QUE[--q];
          for (let z = Rh[i]; z < Rh[i + 1]; z++) {
            const j = Rto[z],
              l = Red[z];
            if (age[l] >= 0 && h[j]) {
              if (!c[j]) {
                c[j] = 1;
                QUE[q++] = j;
              }
            } else if (LIM[l] > 0) {
              let there = false;
              for (let w = 0; w < nC && !there; w++) if (CAND[w] === l) there = true;
              if (!there) add(l);
            }
          }
        }
      }
    }
  }

  const LOAD = new Float64Array(nR),
    CAP = new Float64Array(nR),
    NEED = new Float64Array(nN),
    GIVE = new Float64Array(nN),
    HEAD = new Int32Array(nN),
    FL = new Float64Array(nN);
  const capOf = (a, e, R, w) =>
    a < 0 ? 0 : TR[e] * (a >= 2500 ? R.cp : R.c0 + (R.c1 - R.c0) * (1 - Math.exp(-a / R.tau))) * w;
  const LORRY = 8,
    FAR = 1500,
    ZONE = 150,
    HAUL = new Float64Array(nN),
    RKM = new Float64Array(nN),
    SEEN = new Int32Array(nN),
    DEPOT = new Int32Array(64 * nN),
    DKM = new Float64Array(64 * nN),
    DH = new Int32Array(nN + 1);
  let seen = 0;
  const LEFT = new Float64Array(64),
    ROOT = new Int32Array(nN),
    TOJ = new Int32Array(nN),
    TOK = new Float64Array(nN);
  function depots(sd, R, h, nL) {
    const c = sd.conn,
      age = sd.age,
      rep = sd.rep;
    TOJ.fill(-1);
    for (let e = 0; e < nR; e++)
      if (age[e] < 0 && rep[e] > 10)
        for (let k = 0; k < 2; k++) {
          const p = k ? RB[e] : RA[e],
            v = k ? RA[e] : RB[e];
          if (c[p] && h[v] && !c[v]) {
            const km = Math.max(5, KM[e] * (1 - rep[e] / workOf(e, R)));
            if (TOJ[v] < 0 || km < TOK[v]) {
              TOJ[v] = p;
              TOK[v] = km;
            }
          }
        }
    let n = 0;
    for (let z = 0; z < nL; z++) {
      const f = QUE[z];
      DH[z] = n;
      const top = n + 60;
      let lim = FAR;
      seen++;
      hn = 0;
      RKM[f] = 0;
      SEEN[f] = seen;
      push(0, f);
      while (hn) {
        const k0 = HK[0],
          i = pop();
        if (k0 > lim) break;
        if (k0 > RKM[i]) continue;
        if (c[i]) {
          if (n < top) {
            DEPOT[n] = i;
            DKM[n++] = k0;
          }
          if (k0 + ZONE < lim) lim = k0 + ZONE;
        } else if (TOJ[i] >= 0) {
          const d = k0 + TOK[i];
          if (d <= lim) {
            if (n < top) {
              DEPOT[n] = TOJ[i];
              DKM[n++] = d;
            }
            if (d + ZONE < lim) lim = d + ZONE;
          }
        }
        for (let k = Ah[i]; k < Ah[i + 1]; k++) {
          const j = Ato[k];
          if (!h[j]) continue;
          const d = k0 + LEN[Aed[k]] * 1.15;
          if (d <= lim && (SEEN[j] !== seen || d < RKM[j])) {
            SEEN[j] = seen;
            RKM[j] = d;
            push(d, j);
          }
        }
      }
      let m = DH[z];
      for (let q = DH[z]; q < n; q++)
        if (DKM[q] <= lim) {
          DEPOT[m] = DEPOT[q];
          DKM[m++] = DKM[q];
        }
      n = m;
    }
    DH[nL] = n;
  }
  function trains(sd, R, h, w, cut, fine) {
    const age = sd.age,
      S = R.src,
      left = LEFT;
    for (let k = 0; k < S.length; k++) {
      left[k] = R.send[k];
      ROOT[S[k]] = k;
    }
    joined(sd, R, h);
    LOAD.fill(0);
    GIVE.fill(0);
    HAUL.fill(0);
    HEAD.fill(-1);
    for (let e = 0; e < nR; e++)
      CAP[e] =
        age[e] < 0
          ? 0
          : capOf(age[e], e, R, w) * R.use * (cut ? 1 - (cut[RD[RA[e]]] + cut[RD[RB[e]]]) / 2 : 1);
    let nL = 0;
    for (let i = 0; i < nN; i++) if (NEED[i] > 0) QUE[nL++] = i;
    depots(sd, R, h, nL);
    for (let q = 0, more = nL > 0; q < (fine ? 40 : 12) && more; q++) {
      more = false;
      let n = 0;
      MARK.fill(0);
      for (let z = 0; z < nL; z++)
        if (NEED[QUE[z]] - GIVE[QUE[z]] > 0.02 * NEED[QUE[z]])
          for (let k = DH[z]; k < DH[z + 1]; k++)
            if (!MARK[DEPOT[k]]) {
              MARK[DEPOT[k]] = 1;
              n++;
            }
      DIST.fill(1e9);
      PREV.fill(-1);
      DONE.fill(0);
      hn = 0;
      for (let k = 0; k < S.length; k++)
        if (h[S[k]] && left[k] >= 0.5) {
          DIST[S[k]] = 0;
          push(0, S[k]);
        }
      while (hn) {
        const i = pop();
        if (DONE[i]) continue;
        DONE[i] = 1;
        if (MARK[i] && --n === 0) break;
        const di = DIST[i];
        for (let k = Rh[i]; k < Rh[i + 1]; k++) {
          const j = Rto[k];
          if (DONE[j] || !h[j]) continue;
          const e = Red[k],
            cap = CAP[e];
          if (cap - LOAD[e] < 0.5) continue;
          const u = LOAD[e] / cap,
            d = di + KM[e] * (1 + 2 * u * u);
          if (d < DIST[j]) {
            DIST[j] = d;
            PREV[j] = e;
            push(d, j);
          }
        }
      }
      for (let z = 0; z < nL; z++) {
        const i = QUE[z],
          lack = NEED[i] - GIVE[i];
        if (lack <= 0.02 * NEED[i]) continue;
        let s = -1,
          km = 0,
          b = 1e8;
        for (let k = DH[z]; k < DH[z + 1]; k++) {
          if (!DONE[DEPOT[k]]) continue;
          const d = DIST[DEPOT[k]] + LORRY * DKM[k];
          if (d < b) {
            b = d;
            s = DEPOT[k];
            km = DKM[k];
          }
        }
        if (s < 0) continue;
        let room = Math.min(lack, Math.max((fine ? 0.1 : 0.5) * NEED[i], fine ? 0.2 : 0.5)),
          j = s;
        while (PREV[j] >= 0) {
          const e = PREV[j];
          if (CAP[e] - LOAD[e] < room) room = CAP[e] - LOAD[e];
          j = other(e, j);
        }
        const from = ROOT[j];
        if (left[from] < room) room = left[from];
        if (room <= 0) {
          more = true;
          continue;
        }
        left[from] -= room;
        j = s;
        while (PREV[j] >= 0) {
          const e = PREV[j];
          LOAD[e] += room;
          j = other(e, j);
        }
        GIVE[i] += room;
        HAUL[i] += room * km;
        HEAD[i] = s;
        if (NEED[i] - GIVE[i] > 0.02 * NEED[i]) more = true;
      }
    }
    for (let e = 0; e < nR; e++) sd.full[e] = age[e] >= 0 && CAP[e] - LOAD[e] < 1.5 ? 1 : 0;
  }
  function lengths(h) {
    FL.fill(0);
    const mid = (e, k) => (k ? (Y[EA[e]] + Y[EB[e]]) / 2 : (X[EA[e]] + X[EB[e]]) / 2);
    for (let q = 0; q < TRI.length; q += 6) {
      const a = h[TRI[q]],
        b = h[TRI[q + 1]],
        c = h[TRI[q + 2]];
      if (a === b && b === c) continue;
      const u = a !== b ? TRI[q + 3] : TRI[q + 4],
        v = a !== b ? (b !== c ? TRI[q + 4] : TRI[q + 5]) : TRI[q + 5],
        dx = mid(u, 0) - mid(v, 0),
        dy = mid(u, 1) - mid(v, 1),
        d = Math.sqrt(dx * dx + dy * dy) / 2;
      for (const e of [u, v]) if (!FIN[EA[e]] && !FIN[EB[e]]) FL[h[EA[e]] ? EA[e] : EB[e]] += d;
    }
    for (let e = 0; e < nE; e++) {
      if (h[EA[e]] === h[EB[e]] || FIN[EA[e]] || FIN[EB[e]]) continue;
      const i = h[EA[e]] ? EA[e] : EB[e];
      if (FL[i] < 15) FL[i] = 15;
    }
  }

  const frost = m => [0.6, 0.5, 0.5, 0.55, 0.75][m - 5] || (m % 12 >= 6 && m % 12 <= 8 ? 0.85 : 1);
  const WANT = new Float64Array(nN),
    ROW = new Float64Array(nP);
  function work(L, p, m, steps) {
    const was = L.p,
      w = frost(m);
    let still = !L.new;
    for (let r = 0; r < nP; r++) if (Math.abs(p[r] - was[r]) > 1) still = false;
    steps = still ? 1 : steps || 2;
    for (let k = 1; k <= steps; k++) {
      for (let r = 0; r < nP; r++) {
        ROW[r] = was[r] <= -BIG || p[r] <= -BIG ? p[r] : was[r] + ((p[r] - was[r]) * (k - 0.5)) / steps;
        if (ROW[r] > L.top[r]) L.top[r] = ROW[r];
      }
      const o = held(ROW, L.top, HOLD);
      let same = !L.new;
      for (let i = 0; i < nN; i++) {
        if (L.did[i] !== o[i]) {
          same = false;
          L.did[i] = o[i];
        }
        L.own[i] = o[i];
      }
      L.new = false;
      for (let e = 0; e < nR; e++)
        if (!L.ex[e] && m >= OPEN[e] && !o[RA[e]] && !o[RB[e]]) {
          L.ex[e] = 1;
          L.s.age[e] = 0;
          same = false;
        }
      const dt = 30 / steps;
      for (let z = 0; z < 2; z++) {
        const x = z ? 's' : 'g',
          sd = L[x],
          R = L.R[x];
        if (same && sd.idle) {
          for (let e = 0; e < nR; e++) if (sd.age[e] >= 0) sd.age[e] += dt;
          sd.days += dt;
          continue;
        }
        const h = z ? L.hs || (L.hs = new Uint8Array(nN)) : L.own;
        if (z) for (let i = 0; i < nN; i++) h[i] = 1 - L.own[i];
        lengths(h);
        for (let i = 0; i < nN; i++) WANT[i] = FL[i] > 0 ? 1 : 0;
        repair(sd, R, h, L.ex, WANT, dt, z ? (w < 1 ? 0.9 : 1) : w);
      }
    }
    for (let r = 0; r < nP; r++) if (p[r] > L.top[r]) L.top[r] = p[r];
    held(p, L.top, L.own);
    L.p = p;
  }
  function bring(L, x, ask, m, reb, cut, fine) {
    const z = x === 's',
      sd = L[x],
      R = L.R[x],
      of = reb ? ROADOF45 : ROADOF,
      part = R.part(m),
      f = frost(m),
      w = z ? (f < 1 ? 0.9 : 1) : f;
    const h = z ? L.hs || (L.hs = new Uint8Array(nN)) : L.own;
    if (z) for (let i = 0; i < nN; i++) h[i] = 1 - L.own[i];
    lengths(h);
    NEED.fill(0);
    const n = [0, 0, 0, 0],
      out = {};
    for (let i = 0; i < nN; i++) if (FL[i] > 0) n[of[RD[i]]] += FL[i];
    for (let i = 0; i < nN; i++)
      if (FL[i] > 0) {
        const a = of[RD[i]],
          q = ask[ROADS[a]];
        if (q > 0) NEED[i] = ((q / part) * FL[i]) / n[a];
      }
    let c8 = null;
    if (cut) {
      c8 = new Float64Array(nP);
      for (let r = 0; r < nP; r++) c8[r] = cut[ROADS[of[r]]] || 0;
    }
    trains(sd, R, h, w, c8, fine);
    for (let a = 0; a < 4; a++)
      if (ask[ROADS[a]] > 0) out[ROADS[a]] = { trains: 0, gap: 0, km: n[a], at: [] };
    for (let i = 0; i < nN; i++)
      if (NEED[i] > 0) {
        const o = out[ROADS[of[RD[i]]]],
          t = GIVE[i] * part;
        o.trains += t;
        o.gap += HAUL[i] * part;
        o.at.push(FL[i], NEED[i] * part, t, GIVE[i] > 0 ? HAUL[i] / GIVE[i] : FAR);
      }
    for (const a in out) out[a].gap = out[a].trains > 0 ? out[a].gap / out[a].trains : FAR;
    return out;
  }
  const ARMY = { more: 1.3, hauls: 1.15, red: 1.3, ahead: 40, least: { g: 80, s: 30 } };
  const asks = (need, lim) => (lim == null ? ARMY.more * need : Math.min(ARMY.more * need, ARMY.hauls * lim));
  const stretches = (r, x) => {
    const o = [];
    for (let i = 0; i < r.at.length; i += 4)
      o.push([r.at[i + 2], Math.max(ARMY.least[x], r.at[i + 3] + ARMY.ahead), r.at[i]]);
    return o;
  };
  const haul = l => {
    let t = 0,
      k = 0;
    for (const [w, km] of l) {
      t += w;
      k += w * km;
    }
    return t > 0 ? k / t : FAR;
  };
  const room = (l, reach) => {
    let w = 0,
      k = 0;
    for (const [, km, len] of l) {
      w += len;
      k += len * Math.max(0, reach - km);
    }
    return k / w;
  };
  const POOL = {
    own: 50,
    most: 400,
    run: { g: 130, s: 100 },
    lift: { g: 14500, s: 11000 },
    wear: 0.4,
    march: 1.7,
    mend: 0.24,
    scrap: { g: 0.3, s: 0.045 },
    mud: 0.45,
    cold: 0.85,
    bad: 0.6,
    first: {
      wx: { 4: 0.45, 5: 0.6, 6: 0.6, 7: 0.6, 8: 0.6, 9: 0.6, 10: 0.45, 16: 0.7, 18: 0.85 },
      star: [1, 1.9],
      red: [
        [0, 0.67],
        [6, 0.78],
        [18, 1]
      ]
    },
    go: 100,
    stand: { g: 0.5, s: 0.4 },
    hit: 0.8
  };
  const extra = km => Math.max(5, km - POOL.own);
  function grant(C, R, att, x, hit) {
    let stand = 0,
      push = 0,
      rest = 0;
    const b = {},
      m = {},
      k = {},
      o = {};
    for (const a in R) {
      const r = R[a],
        on = att.includes(a),
        w = extra(r.km + (on ? POOL.go : 0)) / r.v,
        all = Math.min(r.t, 1.1 * r.n),
        q = Math.min(all, (hit && hit.includes(a) ? POOL.hit : POOL.stand[x]) * r.n);
      stand += b[a] = q * w;
      push += m[a] = on ? Math.max(0.05 * r.n, all - q) * w : 0;
      rest += k[a] = on ? 0 : (all - q) * w;
    }
    const f = Math.min(1, C / Math.max(1e-9, stand));
    let left = C - f * stand;
    const p = push > 0 ? Math.min(1, left / push) : 0;
    left -= p * push;
    const d = rest > 0 ? Math.min(1, left / rest) : 0;
    left -= d * rest;
    for (const a in R) o[a] = f * b[a] + p * m[a] + d * k[a] + (push > 0 ? (left * m[a]) / push : 0);
    return o;
  }
  const fed = (L, r) => Math.min(1, (L * r.v) / Math.max(1e-9, Math.min(r.t, r.n) * extra(r.km)));
  const reachOf = (L, r) => Math.min(POOL.most, POOL.own + (L * r.v) / Math.max(1e-9, 0.5 * r.n));
  function drive(P, x, f, u, gone, foul, fresh, lost) {
    const worn = POOL.wear * f * (u + (POOL.march * gone) / 1000) * (1 + POOL.bad * foul) * P.F,
      k = 1 - Math.min(0.9, lost);
    P.F = Math.max(0.02, k * (P.F + POOL.mend * (P.E - P.F) - worn) + 0.8 * fresh);
    P.E = Math.max(0.03, k * (P.E - POOL.scrap[x] * worn) + fresh);
    if (P.F > P.E) P.F = P.E;
    return worn;
  }
  const CPS = new Float64Array(nR),
    FLOW = new Float64Array(nR),
    SRC = new Uint8Array(nN),
    WAY = new Int32Array(nN);
  function sideways(L, x, order, m, reb, cut, ready) {
    const z = x === 's',
      sd = L[x],
      R = L.R[x],
      of = reb ? ROADOF45 : ROADOF,
      f = frost(m),
      w = z ? (f < 1 ? 0.9 : 1) : f,
      h = z ? L.hs || (L.hs = new Uint8Array(nN)) : L.own,
      c = sd.conn,
      out = [];
    if (!ready) {
      if (z) for (let i = 0; i < nN; i++) h[i] = 1 - L.own[i];
      lengths(h);
      joined(sd, R, h);
    }
    const less = cut ? r => cut[ROADS[of[r]]] || 0 : null;
    for (let e = 0; e < nR; e++) {
      const a = RA[e],
        b = RB[e];
      CPS[e] =
        h[a] && h[b] && sd.age[e] >= 0
          ? capOf(sd.age[e], e, R, w) * R.use * (less ? 1 - (less(RD[a]) + less(RD[b])) / 2 : 1)
          : 0;
    }
    for (let k = 0; k + 1 < order.length; k++) {
      const A = ROADS.indexOf(order[k]),
        Z = ROADS.indexOf(order[k + 1]);
      let tot = 0;
      SRC.fill(0);
      FLOW.fill(0);
      for (let i = 0; i < nN; i++)
        if (FL[i] > 0 && c[i]) {
          const r = of[RD[i]];
          if (r === A) SRC[i] = 1;
          else if (r === Z) SRC[i] = 2;
        }
      for (let guard = 0; guard < 60; guard++) {
        WAY.fill(-1);
        let q0 = 0,
          q1 = 0,
          end = -1;
        for (let i = 0; i < nN; i++)
          if (SRC[i] === 1) {
            WAY[i] = nR;
            QUE[q1++] = i;
          }
        while (q0 < q1 && end < 0) {
          const i = QUE[q0++];
          for (let k2 = Rh[i]; k2 < Rh[i + 1]; k2++) {
            const j = Rto[k2],
              e = Red[k2];
            if (WAY[j] >= 0 || CPS[e] - (RA[e] === i ? FLOW[e] : -FLOW[e]) < 0.5) continue;
            WAY[j] = e;
            if (SRC[j] === 2) {
              end = j;
              break;
            }
            QUE[q1++] = j;
          }
        }
        if (end < 0) break;
        let r = BIG;
        for (let j = end; WAY[j] < nR; ) {
          const e = WAY[j],
            i = other(e, j);
          r = Math.min(r, CPS[e] - (RA[e] === i ? FLOW[e] : -FLOW[e]));
          j = i;
        }
        for (let j = end; WAY[j] < nR; ) {
          const e = WAY[j],
            i = other(e, j);
          FLOW[e] += RA[e] === i ? r : -r;
          j = i;
        }
        tot += r;
      }
      out.push(tot);
    }
    return out;
  }
  function away(L, x, m, from, to) {
    const z = x === 's',
      sd = L[x],
      R = L.R[x],
      f = frost(m),
      w = z ? (f < 1 ? 0.9 : 1) : f;
    SRC.fill(0);
    FLOW.fill(0);
    let any = 0;
    const free = i => (z ? !L.own[i] : !!L.own[i]);
    for (const i of to) if (free(i)) SRC[i] = 2;
    for (const i of from)
      if (free(i)) {
        SRC[i] = 1;
        any++;
      }
    if (!any) return 0;
    for (let e = 0; e < nR; e++)
      CPS[e] = free(RA[e]) && free(RB[e]) && sd.age[e] >= 0 ? capOf(sd.age[e], e, R, w) * R.use : 0;
    let tot = 0;
    for (let guard = 0; guard < 60; guard++) {
      WAY.fill(-1);
      let q0 = 0,
        q1 = 0,
        end = -1;
      for (let i = 0; i < nN; i++)
        if (SRC[i] === 1) {
          WAY[i] = nR;
          QUE[q1++] = i;
        }
      while (q0 < q1 && end < 0) {
        const i = QUE[q0++];
        for (let k = Rh[i]; k < Rh[i + 1]; k++) {
          const j = Rto[k],
            e = Red[k];
          if (WAY[j] >= 0 || CPS[e] - (RA[e] === i ? FLOW[e] : -FLOW[e]) < 0.5) continue;
          WAY[j] = e;
          if (SRC[j] === 2) {
            end = j;
            break;
          }
          QUE[q1++] = j;
        }
      }
      if (end < 0) break;
      let r = BIG;
      for (let j = end; WAY[j] < nR; ) {
        const e = WAY[j],
          i = other(e, j);
        r = Math.min(r, CPS[e] - (RA[e] === i ? FLOW[e] : -FLOW[e]));
        j = i;
      }
      for (let j = end; WAY[j] < nR; ) {
        const e = WAY[j],
          i = other(e, j);
        FLOW[e] += RA[e] === i ? r : -r;
        j = i;
      }
      tot += r;
    }
    return tot;
  }
  module.exports = {
    away,
    sideways,
    POOL,
    grant,
    fed,
    reachOf,
    drive,
    extra,
    ARMY,
    FAR,
    asks,
    stretches,
    haul,
    room,
    D,
    ID,
    nN,
    nR,
    RA,
    RB,
    KM,
    TR,
    OPEN,
    RULE,
    ROADS,
    RD,
    ROADOF,
    ROADOF45,
    start,
    beyondHere,
    prog,
    held,
    work,
    bring,
    repair,
    joined,
    trains,
    lengths,
    side,
    frost,
    capOf,
    LOAD,
    CAP,
    NEED,
    GIVE,
    HAUL,
    HEAD,
    FL,
    FIN
  };
});
