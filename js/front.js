(function (root) {
  'use strict';
  const H = 5;
  const PAD = 40;
  const W = 100;
  const NEAR = 4;
  const POW = 3,
    SOFT = 1.5;
  const BIG = 1e6;
  const SPECK = 400;

  function mix(strands, x, y, oi, ok, ob, ow, o) {
    const bd = [Infinity, Infinity, Infinity, Infinity],
      bk = [0, 0, 0, 0],
      bb = [0, 0, 0, 0],
      bi = [0, 0, 0, 0];
    for (let si = 0; si < strands.length; si++) {
      const p = strands[si].p,
        w = strands[si].b;
      let d = Infinity,
        km = p[0][0],
        back = w ? w[0] : km;
      if (p.length === 1) d = Math.hypot(p[0][1] - x, p[0][2] - y);
      for (let i = 1; i < p.length; i++) {
        const ax = p[i - 1][1],
          ay = p[i - 1][2],
          dx = p[i][1] - ax,
          dy = p[i][2] - ay,
          L = dx * dx + dy * dy;
        let t = L ? ((x - ax) * dx + (y - ay) * dy) / L : 0;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = ax + t * dx - x,
          ey = ay + t * dy - y,
          e = Math.sqrt(ex * ex + ey * ey);
        if (e < d) {
          d = e;
          km = p[i - 1][0] + t * (p[i][0] - p[i - 1][0]);
          back = w ? w[i - 1] + t * (w[i] - w[i - 1]) : km;
        }
      }
      let k = NEAR - 1;
      if (d >= bd[k]) continue;
      while (k > 0 && bd[k - 1] > d) {
        bd[k] = bd[k - 1];
        bk[k] = bk[k - 1];
        bb[k] = bb[k - 1];
        bi[k] = bi[k - 1];
        k--;
      }
      bd[k] = d;
      bk[k] = km;
      bb[k] = back;
      bi[k] = si;
    }
    let sum = 0;
    for (let k = 0; k < NEAR; k++) {
      bd[k] = 1 / Math.pow(bd[k] + SOFT, POW);
      sum += bd[k];
    }
    for (let k = 0; k < NEAR; k++) {
      oi[o + k] = bi[k];
      ok[o + k] = bk[k];
      ob[o + k] = bb[k];
      ow[o + k] = bd[k] / sum;
    }
  }
  const clamp = v => (v > 1 ? 1 : v < -1 ? -1 : v);
  const behind = (p, top, km, back) =>
    clamp(back < km ? Math.min((top - km) / W, (p - back) / W) : (p - km) / W);
  const topOf = (prog, r) => (prog.peak && prog.peak[r] != null ? prog.peak[r] : prog[r]);

  function valueAt(map, x, y, prog) {
    const oi = [],
      ok = [],
      ob = [],
      ow = [];
    mix(map.strands, x, y, oi, ok, ob, ow, 0);
    let s = 0;
    for (let k = 0; k < NEAR; k++) {
      const st = map.strands[oi[k]],
        p = prog[st.r];
      s += ow[k] * (st.e && p >= st.p[st.p.length - 1][0] ? 1 : behind(p, topOf(prog, st.r), ok[k], ob[k]));
    }
    return s;
  }
  function build(map) {
    const left = -Math.ceil((Math.max(0, map.view.berlin ? -map.view.berlin[0] : 0) + PAD) / H) * H;
    const nx = Math.ceil((map.view.all[2] + PAD - left) / H) + 1,
      ny = Math.ceil((map.view.all[3] + 2 * PAD) / H) + 1,
      n = nx * ny;
    const F = {
      x0: left,
      y0: -PAD,
      nx,
      ny,
      idx: new Uint8Array(n * NEAR),
      km: new Float32Array(n * NEAR),
      bk: new Float32Array(n * NEAR),
      w: new Float32Array(n * NEAR),
      roads: map.strands.map(s => s.r),
      towns: map.towns.map(t => t.p),
      endKm: map.strands.map(s => (s.e ? s.p[s.p.length - 1][0] : Infinity))
    };
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++)
        mix(map.strands, F.x0 + i * H, F.y0 + j * H, F.idx, F.km, F.bk, F.w, (j * nx + i) * NEAR);
    const edge = map.view.west[2] - 24;
    F.farKm = map.strands.map(s => {
      for (let i = 0; i < s.p.length; i++)
        if (s.p[i][1] > edge) {
          if (!i) return s.p[0][0];
          const a = s.p[i - 1],
            b = s.p[i];
          return a[0] + ((edge - a[1]) / (b[1] - a[1])) * (b[0] - a[0]);
        }
      return Infinity;
    });
    return F;
  }
  function field(F, prog) {
    const nx = F.nx,
      ny = F.ny,
      n = nx * ny,
      s = new Float32Array(n),
      pv = F.roads.map(r => (prog[r] == null ? -BIG : prog[r])),
      tv = F.roads.map(r => (topOf(prog, r) == null ? -BIG : topOf(prog, r)));
    for (let q = 0, o = 0; q < n; q++, o += NEAR) {
      let v = 0;
      for (let k = 0; k < NEAR; k++) {
        const si = F.idx[o + k],
          p = pv[si],
          km = F.km[o + k],
          back = F.bk[o + k];
        let u = p >= F.endKm[si] ? 1 : back < km ? Math.min((tv[si] - km) / W, (p - back) / W) : (p - km) / W;
        u = u > 1 ? 1 : u < -1 ? -1 : u;
        v += F.w[o + k] * u;
      }
      s[q] = v;
    }
    for (let i = 0; i < nx; i++) {
      s[i] = -1;
      s[(ny - 1) * nx + i] = -1;
    }
    for (let j = 0; j < ny; j++) {
      s[j * nx] = -1;
      s[j * nx + nx - 1] = -1;
    }
    return s;
  }
  function contours(F, s) {
    const nx = F.nx,
      ny = F.ny,
      links = new Map(),
      pts = new Map();
    const link = (a, b) => {
      let l = links.get(a);
      if (!l) links.set(a, (l = []));
      l.push(b);
      l = links.get(b);
      if (!l) links.set(b, (l = []));
      l.push(a);
    };
    const cross = (i0, j0, i1, j1) => {
      const id = 2 * (j0 * nx + i0) + (j0 === j1 ? 0 : 1);
      if (!pts.has(id)) {
        const a = s[j0 * nx + i0],
          b = s[j1 * nx + i1],
          t = a / (a - b);
        pts.set(id, [F.x0 + (i0 + t * (i1 - i0)) * H, F.y0 + (j0 + t * (j1 - j0)) * H]);
      }
      return id;
    };
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const a = s[j * nx + i],
          b = s[j * nx + i + 1],
          c = s[(j + 1) * nx + i + 1],
          d = s[(j + 1) * nx + i];
        const k = (a > 0 ? 1 : 0) | (b > 0 ? 2 : 0) | (c > 0 ? 4 : 0) | (d > 0 ? 8 : 0);
        if (k === 0 || k === 15) continue;
        const T = () => cross(i, j, i + 1, j),
          R = () => cross(i + 1, j, i + 1, j + 1),
          B = () => cross(i, j + 1, i + 1, j + 1),
          L = () => cross(i, j, i, j + 1);
        if (k === 1 || k === 14) link(L(), T());
        else if (k === 2 || k === 13) link(T(), R());
        else if (k === 3 || k === 12) link(L(), R());
        else if (k === 4 || k === 11) link(R(), B());
        else if (k === 6 || k === 9) link(T(), B());
        else if (k === 7 || k === 8) link(L(), B());
        else if ((k === 5) === a + b + c + d > 0) {
          link(L(), B());
          link(T(), R());
        } else {
          link(L(), T());
          link(R(), B());
        }
      }
    const loops = [],
      seen = new Set();
    for (const start of links.keys()) {
      if (seen.has(start)) continue;
      const loop = [];
      let prev = -1,
        cur = start;
      for (let guard = 0; guard < 100000; guard++) {
        seen.add(cur);
        loop.push(pts.get(cur));
        const l = links.get(cur),
          nxt = l[0] !== prev ? l[0] : l[1];
        prev = cur;
        cur = nxt;
        if (cur === start || cur == null) break;
      }
      if (loop.length > 3) loops.push(loop);
    }
    return loops.filter(l => !speck(l, F.towns));
  }
  function speck(l, towns) {
    let a = 0;
    for (let i = 0; i < l.length; i++) {
      const p = l[i],
        q = l[(i + 1) % l.length];
      a += p[0] * q[1] - q[0] * p[1];
    }
    if (Math.abs(a) / 2 >= SPECK) return false;
    return !(towns || []).some(([x, y]) => {
      let inn = false;
      for (let i = 0, j = l.length - 1; i < l.length; j = i++)
        if (
          l[i][1] > y !== l[j][1] > y &&
          x < ((l[j][0] - l[i][0]) * (y - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]
        )
          inn = !inn;
      return inn;
    });
  }
  function path(loops) {
    let d = '';
    for (const p of loops) {
      const n = p.length,
        m = (a, b) => ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1);
      d += 'M' + m(p[n - 1], p[0]);
      for (let i = 0; i < n; i++)
        d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + m(p[i], p[(i + 1) % n]);
      d += 'Z';
    }
    return d;
  }
  const taken = (t, prog, dates, end) =>
    prog[t.r] != null &&
    (prog[t.r] >= t.km ||
      (t.back != null && topOf(prog, t.r) >= t.km && prog[t.r] >= t.back) ||
      !!(t.ev && dates && dates[t.ev] && dates[t.ev] <= end && prog[t.r] >= t.at));
  function atMoscow(res) {
    const o = res.meta && res.meta.opt,
      k = o && o.levers41 && +o.levers41.moscowKm;
    if (!k || k === 1080) return v => v;
    return v =>
      v <= 870 || v >= 1300
        ? v
        : v < k
          ? 870 + ((v - 870) * 210) / (k - 870)
          : 1080 + ((v - k) * 220) / (1300 - k);
  }
  const FIRST = { N: 0, C: 0, S: 0, A: 0, K: 0, Z: -1000, T: -1000 };
  function progress(map, res, q, month, end) {
    const km = (k, q) => (month < 0 ? FIRST[k] : res.front[k][q][month]),
      mos = atMoscow(res),
      prog = {};
    for (const k in res.front) prog[k] = k === 'C' ? mos(km(k, q)) : km(k, q);
    prog.peak = {};
    for (const k of ['N', 'C', 'S']) {
      let p = month < 0 ? 0 : -BIG;
      for (let i = 0; i <= month; i++) p = Math.max(p, res.front[k][q][i]);
      prog.peak[k] = k === 'C' ? mos(p) : p;
    }
    for (const k of ['Z', 'T']) if (prog[k] == null) prog[k] = -BIG;
    for (const [k, km] of [
      ['K', 1000],
      ['A', 1495],
      ['T', 2780],
      ['Z', 3790]
    ])
      if (prog.S < km) prog[k] = -BIG;
    const dates = {};
    for (const P of res.panels) for (const e of P.places) dates[e.name] = e.p50;
    const mid = {};
    for (const k in res.front) mid[k] = k === 'C' ? mos(km(k, 'p50')) : km(k, 'p50');
    for (const t of map.towns) if (t.siege) prog.L = taken(t, mid, dates, end) ? BIG : -BIG;
    return { prog, dates };
  }
  const far = (F, prog) => F.roads.some((r, i) => prog[r] != null && prog[r] >= F.farKm[i]);
  const beyond = prog => prog.C < -30 || prog.S < -60;

  let edge = null;
  function frontier(map) {
    if (edge) return edge;
    const rings = d =>
        d
          .split('M')
          .slice(1)
          .map(r => r.replace('Z', '').split('L')),
      axis = new Set(rings(map.axis).flat());
    let best = [];
    for (const r of rings(map.ussr))
      for (let i = 0; i < r.length; i++) {
        if (!axis.has(r[i])) continue;
        let e = i;
        for (let k = i + 1; k < r.length && k - e <= 12; k++) if (axis.has(r[k])) e = k;
        if (e + 1 - i > best.length) best = r.slice(i, e + 1);
        i = e;
      }
    return (edge = 'M' + best.join('L'));
  }

  const api = { build, frontier, field, contours, path, valueAt, taken, progress, far, beyond, H, W };
  root.EFFront = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
