(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const SVG = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs) => {
    const e = document.createElementNS(SVG, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };
  const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];
  const MON = [
    'Jan.',
    'Feb.',
    'Mar.',
    'Apr.',
    'May',
    'June',
    'July',
    'Aug.',
    'Sept.',
    'Oct.',
    'Nov.',
    'Dec.'
  ];
  let LANG = 'en',
    RU = null;
  const fill = (s, a) => s.replace(/\{(\d)\}/g, (_, i) => a[i]);
  const L = (s, ...a) => {
    const t = LANG === 'ru' && RU ? RU[s] : null;
    return typeof t === 'function'
      ? t(...a)
      : t == null && LANG === 'ru' && /^[\d.–×%]+$/.test(s)
        ? s.replace(/\./g, ',')
        : fill(t != null ? t : s, a);
  };
  const dc = (v, d) => (LANG === 'ru' ? v.toFixed(d).replace('.', ',') : v.toFixed(d)),
    nf = v => v.toLocaleString(LANG === 'ru' ? 'ru-RU' : 'en-GB');
  const mil = k => dc(k / 1000, 2);
  const cal = i => {
    const a = 5 + i;
    return { y: 1941 + Math.floor(a / 12), m: a % 12 };
  };
  const monthName = (i, gen) =>
    LANG === 'ru' && RU
      ? RU[gen ? '#months of' : '#months'][cal(i).m] + ' ' + cal(i).y + (gen ? '\u00a0г.' : '')
      : MONTHS[cal(i).m] + ' ' + cal(i).y;
  const dayName = i => (i < 0 ? +shown.res.start.slice(8) : 1) + ' ' + monthName(i + 1, true);
  const monthEnd = i => {
    const c = cal(i);
    return c.y + '-' + String(c.m + 1).padStart(2, '0') + '-31';
  };
  const NAME = {
    VolgaReached: 'The Volga at Stalingrad',
    StalingradFalls: 'Stalingrad',
    Shlisselburg: 'Shlisselburg (Leningrad cut off)',
    Leningrad: 'Leningrad',
    'Guryev (proxy)': 'Guryev',
    'Ural River at Chkalov': 'Chkalov',
    'Kemerovo (Kuzbass)': 'Kemerovo',
    'Archangel and Kotlas': 'Archangel and Kotlas'
  };
  let month = 30,
    timer = null;

  const MAP = self.EF_MAP,
    FR = self.EFFront;
  const mapEl = {};
  let GRID = null;
  let measure = null;
  const nameW = (s, fs) => (measure ? measure(s) : s.length * 0.55) * fs + 2;
  const VIEWS = {
    near: { box: MAP.view.west, key: 'near', fs: 16, r: 4, k: 1, clip: 'home' },
    far: { box: MAP.view.all, key: 'far', fs: 26, r: 6.5, k: 1.84, clip: 'home' },
    berlin: { box: MAP.view.berlin, key: 'w', fs: 11.2, r: 2.8, k: 0.68, clip: 'lands' }
  };
  function placeNames({ box: [X0, Y0, w0, h0], key, fs, r }) {
    const boxes = [],
      out = new Map(),
      W = X0 + w0,
      Hh = Y0 + h0,
      e = (6 * fs) / 16,
      g0 = (3 * fs) / 16;
    const ranked = MAP.towns
      .filter(t => t[key] > 0 && t.p[0] > X0 + e && t.p[0] < W - e && t.p[1] > Y0 + e && t.p[1] < Hh - e)
      .sort((a, b) => a[key] - b[key]);
    const hit = (b, c) =>
      b[0] < c[0] + c[2] && c[0] < b[0] + b[2] && b[1] < c[1] + c[3] && c[1] < b[1] + b[3];
    for (const t of ranked) {
      const w = nameW(L(t.name), fs),
        x = t.p[0],
        y = t.p[1],
        g = r + g0,
        dot = [x - r - 1, y - r - 1, 2 * r + 2, 2 * r + 2];
      const tries = [
        [x + g, y + fs * 0.34, 'start'],
        [x - g, y + fs * 0.34, 'end'],
        [x, y - g - 1, 'middle'],
        [x, y + g + fs * 0.8, 'middle'],
        [x + g * 0.7, y - g * 0.6, 'start'],
        [x - g * 0.7, y - g * 0.6, 'end'],
        [x + g * 0.7, y + g * 0.6 + fs * 0.7, 'start'],
        [x - g * 0.7, y + g * 0.6 + fs * 0.7, 'end']
      ];
      if (boxes.some(b => hit(b, dot))) continue;
      for (const [tx, ty, anchor] of tries) {
        const box = [anchor === 'start' ? tx : anchor === 'end' ? tx - w : tx - w / 2, ty - fs * 0.8, w, fs];
        if (
          box[0] < X0 + g0 ||
          box[0] + w > W - g0 ||
          box[1] < Y0 + g0 ||
          box[1] + fs > Hh - g0 ||
          boxes.some(b => hit(b, box))
        )
          continue;
        boxes.push(box, dot);
        out.set(t, { x: tx, y: ty, anchor });
        break;
      }
    }
    out.boxes = boxes;
    return out;
  }
  function buildMap() {
    const svg = $('map'),
      defs = sv('defs', {}),
      clip = sv('clipPath', { id: 'home' }),
      lands = sv('clipPath', { id: 'lands' }),
      V = MAP.view.all;
    clip.append(sv('path', { d: MAP.ussr }));
    lands.append(sv('path', { d: MAP.ussr }), sv('path', { d: MAP.axis }));
    defs.append(clip, lands);
    const dot = (x, y, r) =>
        'M' +
        (x - r) +
        ' ' +
        y +
        'a' +
        r +
        ' ' +
        r +
        ' 0 1 0 ' +
        2 * r +
        ' 0a' +
        r +
        ' ' +
        r +
        ' 0 1 0 ' +
        -2 * r +
        ' 0z',
      CORE = [
        [0, 0],
        [4.4, 0],
        [0, 4.4],
        [4.4, 4.4]
      ]
        .map(([x, y]) => dot(x, y, 0.78))
        .join('');
    const pat = (id, cls, w, h, rot, child) => {
      const p = sv('pattern', { id, class: cls, width: w, height: h, patternUnits: 'userSpaceOnUse' });
      p.append(child);
      defs.append(p);
      return [p, rot];
    };
    mapEl.pats = [
      pat('p-sea', 'pt-sea', 6, 3.6, '', sv('path', { d: 'M0 1.8H6' })),
      pat('p-band', 'pt-band', 4.4, 4.4, 'rotate(-45)', sv('circle', { cx: 2.2, cy: 2.2, r: 0.78 })),
      pat('p-core', 'pt-band', 4.4, 4.4, 'rotate(-45)', sv('path', { d: CORE }))
    ];
    const left = Math.min(V[0], MAP.view.berlin[0]) - 4,
      sheet = cls => sv('rect', { x: left, y: V[1], width: V[0] + V[2] - left, height: V[3], class: cls });
    svg.append(
      defs,
      sheet('paper'),
      sheet('sea'),
      sv('path', { d: MAP.land, class: 'landbg' }),
      sv('path', { d: MAP.land, class: 'land' }),
      sv('path', { d: MAP.ussr, class: 'home' })
    );
    mapEl.band = sv('path', { class: 'band' });
    mapEl.core = sv('path', { class: 'core' });
    mapEl.heldbg = sv('path', { class: 'heldbg' });
    mapEl.held = sv('path', { class: 'held' });
    svg.append(
      mapEl.heldbg,
      mapEl.held,
      mapEl.band,
      mapEl.core,
      sv('path', { d: MAP.rivers, class: 'river' }),
      sv('path', { d: MAP.riversW, class: 'river riverw' }),
      sv('path', { d: MAP.lakes, class: 'waterbg' }),
      sv('path', { d: MAP.lakes, class: 'water' })
    );
    const fg = sv('g', {});
    mapEl.clipped = [mapEl.band, mapEl.core, mapEl.heldbg, mapEl.held, fg];
    mapEl.frontcase = sv('path', { class: 'frontcase' });
    mapEl.front = sv('path', { class: 'front' });
    fg.append(mapEl.frontcase, mapEl.front);
    mapEl.sup = { g: sv('g', {}), top: sv('g', {}) };
    svg.append(mapEl.sup.g, fg, mapEl.sup.top);
    mapEl.towns = MAP.towns.map(t => {
      const c = sv('circle', { cx: t.p[0], cy: t.p[1], class: 'town' }),
        x = sv('text', {});
      x.textContent = L(t.name);
      svg.append(c);
      return { t, c, x };
    });
    for (const o of mapEl.towns) svg.append(o.x);
    GRID = FR.build(MAP);
    setNames();
  }
  function setNames() {
    mapEl.names = {};
    for (const v in VIEWS) mapEl.names[v] = placeNames(VIEWS[v]);
  }
  function drawMap(res) {
    const end = monthEnd(month),
      mid = FR.progress(MAP, res, 'p50', month, end),
      hi = FR.progress(MAP, res, 'p95', month, end),
      lo = FR.progress(MAP, res, 'p5', month, end);
    const eve = month < 0,
      d = eve ? FR.frontier(MAP) : FR.path(FR.contours(GRID, FR.field(GRID, mid.prog)));
    for (const k of ['front', 'frontcase', 'held', 'heldbg'])
      mapEl[k].setAttribute('d', eve && /^held/.test(k) ? '' : d);
    const edge = q =>
      FR.path(FR.contours(GRID, FR.field(GRID, (q.prog ? q : FR.progress(MAP, res, q, month, end)).prog)));
    mapEl.band.setAttribute('d', eve ? '' : edge(hi) + edge(lo));
    mapEl.core.setAttribute('d', eve ? '' : edge('p75') + edge('p25'));
    const view = FR.far(GRID, mid.prog) ? 'far' : FR.beyond(mid.prog) ? 'berlin' : 'near',
      sz = VIEWS[view],
      svg = $('map'),
      names = mapEl.names[view];
    svg.setAttribute('viewBox', sz.box.join(' '));
    for (const v of ['far', 'berlin']) svg.classList.toggle(v, v === view);
    for (const [p, rot] of mapEl.pats)
      p.setAttribute('patternTransform', (sz.k !== 1 ? 'scale(' + sz.k + ') ' : '') + rot);
    for (const e of mapEl.clipped) e.setAttribute('clip-path', eve ? 'none' : 'url(#' + sz.clip + ')');
    for (const { t, c, x } of mapEl.towns) {
      const lab = names.get(t);
      c.style.display = x.style.display = lab ? '' : 'none';
      if (!lab) continue;
      c.setAttribute('r', sz.r);
      c.setAttribute('class', 'town' + (FR.taken(t, mid.prog, mid.dates, end) ? ' t' : ''));
      x.setAttribute('font-size', sz.fs);
      x.setAttribute('x', lab.x.toFixed(1));
      x.setAttribute('y', lab.y.toFixed(1));
      x.setAttribute('text-anchor', lab.anchor);
    }
    if (supply) drawSupply(res, sz, (x, y) => FR.valueAt(MAP, x, y, mid.prog));
  }
  let supply = false,
    supReady = false,
    supFor = null,
    supM = null;
  const loadAll = (files, done, fail) => {
    if (!files.length) return done();
    const s = el('script');
    s.src = files[0];
    s.onload = () => loadAll(files.slice(1), done, fail);
    s.onerror = fail;
    document.head.append(s);
  };
  function setView(on) {
    if (on && !supReady) {
      const b = $('vSupply');
      b.disabled = true;
      return loadAll(
        ['js/supply-map.js', 'data/rail-lines.js', 'js/model/rail-net.js', 'js/model/railways.js'],
        () => {
          supReady = true;
          b.disabled = false;
          setView(true);
        },
        () => {
          b.disabled = false;
        }
      );
    }
    supply = on && !!shown.res.net;
    $('map').classList.toggle('sup', supply);
    $('keyFront').hidden = supply;
    $('supplyBox').hidden = !supply;
    for (const [id, x] of [
      ['vFront', !supply],
      ['vSupply', supply]
    ]) {
      $(id).classList.toggle('on', x);
      $(id).setAttribute('aria-pressed', x);
    }
    if (!supply) for (const x in mapEl.sup) mapEl.sup[x].textContent = '';
    drawMap(shown.res);
  }
  function drawSupply(res, view, ours) {
    if (!res.net) return setView(false);
    if (supFor !== res) {
      supM = self.EFSupply.months(MAP, FR, res, monthEnd);
      supFor = res;
    }
    const row = supM[month + 1],
      S = self.EFSupply,
      tb = $('supply'),
      pc = v => Math.round(100 * v) + '%',
      num = v => String(Math.round(v)),
      place = q => S.name(q.j, LANG === 'ru') + ' ' + pc(q.fed);
    const names = mapEl.names[view.key === 'w' ? 'berlin' : view.key],
      known = q => MAP.towns.some(t => names.has(t) && S.near(q.j, t.p) < 6 * view.k);
    S.draw(mapEl.sup, row, view, q => [place(q), known(q) ? pc(q.fed) : null], names.boxes, nameW, ours);
    tb.textContent = '';
    for (const e of $('supplyBox').children) e.hidden = !row;
    if (!row || row.first) return;
    const line = (name, f, head) => {
      const r = el('tr');
      r.append(el(head ? 'th' : 'td', null, name ? L(name) : ''));
      for (const x of ['g', 's']) {
        const c = el(head ? 'th' : 'td', 'n');
        c.append(...[].concat(f(row[x], x)));
        r.append(c);
      }
      tb.append(r);
    };
    const bar = v => {
      const b = el('i', 'share'),
        f = el('b', v < S.BAD ? 'bad' : '');
      f.style.width = pc(Math.min(1, v));
      b.append(f);
      return b;
    };
    line(monthName(month), (s, x) => L(x === 'g' ? 'German' : 'Soviet'), true);
    line('Supply trains a day, of those needed', s => [
      L('{0} of {1}', num(s.got), num(s.need)),
      bar(s.need > 0 ? s.got / s.need : 1)
    ]);
    line('Railways running full', s => L('{0} of {1}', s.nFull, s.nUsed));
    line('Railhead to front', s => (s.haul == null ? '\u2014' : num(s.haul) + '\u00a0' + L('km')));
    if (row.g.lorry)
      line('Lorry work, of what they can do', s => (s.lorry.used == null ? '\u2014' : pc(s.lorry.used)));
    line('Worst-fed stretch', s => {
      const q = S.worst(s);
      return q ? place(q) : L('none short');
    });
  }

  const TOP = 100,
    side = v => (v >= TOP - 0.5 ? L('over {0}', TOP) : v >= 9.95 ? String(Math.round(v)) : dc(v, 1)),
    even = v => v < 1.05 && v > 1 / 1.05;
  const ratioText = v =>
    L('{0} to {1}', v > 1 && !even(v) ? side(v) : '1', v < 1 && !even(v) ? side(1 / v) : '1');
  const word = v => (even(v) ? L('even') : ratioText(v)),
    rangeText = (a, b) =>
      word(a) === word(b)
        ? L('In nine runs of ten it is {0}.', word(a))
        : L('In nine runs of ten it lies between {0} and {1}.', a >= 1.05 ? side(a) : word(a), word(b));
  function setMonth(i) {
    const res = shown.res,
      n = res.total;
    month = Math.max(-1, Math.min(n - 1, i));
    const mi = $('month');
    mi.value = month + 1;
    mi.setAttribute('aria-valuetext', dayName(month));
    const over = month >= shown.endI,
      share = res.over && month >= 0 ? res.over[month] : 0,
      pc = share >= 99.5 && share < 100 ? 99 : Math.round(share);
    $('monthPre').textContent = (over ? L('The war is over by') : L('The front on')) + ' ';
    $('monthName').textContent = dayName(month);
    $('mapnote').hidden = pc < 1;
    $('mapnote').textContent =
      pc < 1
        ? ''
        : pc >= 100
          ? L('The war has ended, with the fall of Berlin, in every run.')
          : L('The war has ended, with the fall of Berlin, in {0}% of the runs.', pc) +
            (over && res.front.C.p95[month] > -2000
              ? ' ' + L('The dotted ground is still held in one run in twenty.')
              : '');
    const v = res.balance.p50[month + 1],
      p10 = res.balance.p5[month + 1],
      p90 = res.balance.p95[month + 1];
    const a = $('armies'),
      bn = $('balnote'),
      id = (e, x) => {
        e.id = x;
        return e;
      };
    a.textContent = '';
    bn.textContent = '';
    a.className = over ? 'big' : 'two';
    bn.hidden = over;
    if (over)
      a.append(
        id(el('b', null, L('The war is over')), 'balv'),
        id(el('span', null, L('in the middle run, since {0}', monthName(shown.endI, true))), 'balw')
      );
    else {
      const fig = (name, m) => {
        const d = el('div'),
          at = q => mil(m[q][month + 1]),
          b = el('b', null, at('p50')),
          two = (x, y) => (x === y ? x : x + '\u2013' + y);
        b.append(el('small', null, L('{0} m', '')));
        d.append(el('span', 'who', L(name)), b);
        if (at('p5') !== at('p95'))
          d.append(
            el('span', 'rng', L('Half the runs: {0}', two(at('p25'), at('p75')))),
            el('span', 'rng', L('Nine in ten: {0}', two(at('p5'), at('p95'))))
          );
        a.append(d);
      };
      fig('German army', res.men.G);
      fig('Soviet army', res.men.S);
      bn.append(
        document.createTextNode(L('Fighting power at the front:') + ' '),
        id(el('b', null, ratioText(v)), 'balv'),
        id(
          el(
            'span',
            null,
            even(v)
              ? L(', the two sides about even')
              : ' ' + (v > 1 ? L('in Germany\u2019s favour') : L('in the Soviet Union\u2019s favour'))
          ),
          'balw'
        ),
        document.createTextNode(
          '. ' +
            L(
              'It weighs men, tanks and aircraft by quality and supply; garrisons, weather and luck are left out.'
            ) +
            ' ' +
            rangeText(p10, p90)
        )
      );
    }
    const tb = $('forces'),
      T0 = res.early.months,
      ser = k =>
        month < 0 ? res.open[k] : month < T0 ? res.early.series[k].p50[month] : res.series[k].p50[month - T0];
    const count = v => nf(Math.round(v / 100) * 100),
      men = k => (k < 0.5 ? L('none') : k < 100 ? nf(Math.round(k) * 1000) : L('{0} m', mil(k)));
    const line = (name, g, s, cls) => {
      const r = el('tr', cls || null);
      r.append(el('td', null, L(name)), el('td', 'n', g), el('td', 'n', s));
      tb.append(r);
    };
    tb.textContent = '';
    {
      const h = el('tr');
      h.append(
        el('th', null, over ? L('From June 1941 to the end') : ''),
        el('th', 'n', L('German')),
        el('th', 'n', L('Soviet'))
      );
      tb.append(h);
    }
    if (!over) {
      line('Tanks at the front', count(ser('Gt')), count(ser('Sf')));
      line('Aircraft at the front', count(ser('Ga')), count(ser('Af')));
    }
    if (res.cas && month >= 0) {
      const i = Math.min(month, res.cas.S.length - 1);
      line(over ? 'Casualties' : 'Casualties since June 1941', men(res.cas.G[i]), men(res.cas.S[i]));
    }
    $('armnote').textContent = []
      .concat(
        over ? [] : [L('Men are those in the field.')],
        [L('German figures are for the East, without allies.')],
        over ? [] : [L('More Soviet tanks and aircraft stand in the rear: see Inner workings.')],
        month < 0 ? [] : [L('Casualties include the missing and prisoners.')]
      )
      .join(' ');
    renderEcon(res, over);
    drawMap(res);
    if ($('more').open) renderDates(res);
    if ($('works').open) renderWorks(res);
  }
  function renderEcon(res, over) {
    const E = res.econ,
      sec = $('sec-econ');
    sec.hidden = over || !E || month < 0;
    if (sec.hidden) return;
    const tb = $('econ'),
      x = k => E[k][month],
      dash = '\u2014',
      f = fn => v => (v == null ? dash : fn(v));
    const made = f(v => nf(v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v))),
      idx = f(v => String(Math.round(v))),
      pc = f(v => Math.round(100 * v) + '%');
    const men = f(k => (k < 0.5 ? L('none') : k < 1000 ? nf(Math.round(k) * 1000) : L('{0} m', mil(k)))),
      pop = f(v => L('{0} m', Math.round(v)));
    const oil = f(v =>
      v < 0.005 ? L('none') : v < 1 ? dc(v, 2) : v < 10 ? dc(v, 1) : String(Math.round(v))
    );
    const head = (name, right) => {
      const h = el('tr');
      h.append(el('th', null, L(name)), el('th', 'n', right));
      tb.append(h);
    };
    const line = (name, v) => {
      const r = el('tr');
      r.append(el('td', null, L(name)), el('td', 'n', v));
      tb.append(r);
    };
    tb.textContent = '';
    head('Germany', monthName(month));
    line('Armaments, June 1941 = 100', idx(x('gA')));
    line('Tanks made', made(x('gTp')));
    line('Aircraft made', made(x('gAp')));
    line('Men sent East', men(x('gR')));
    line('Fuel against need', pc(x('gFu')));
    line('Workers from conquests', men(x('gWk')));
    line('Caucasus oil, m tonnes a year', oil(x('gOil') == null ? null : x('gOil') / 1000));
    head('Soviet Union', '');
    line('People under Soviet rule', pop(x('sPop')));
    line('Tanks made or received', made(x('sT')));
    line('Aircraft made or received', made(x('sA')));
    line('Men sent to the army', men(x('sM')));
    line('Oil made, m tonnes a year', oil(x('sOil')));
    line('Food a head against 1943', pc(x('sFd')));
    line('Goods per civilian, worst of 1942 = 100', idx(x('sHf') == null ? null : 100 * x('sHf')));
    line('Men left to call up', men(x('sR')));
  }
  const ROADN = [
    ['North', 'N'],
    ['Centre', 'C'],
    ['South', 'S'],
    ['Caucasus', 'K']
  ];
  function renderWorks(res) {
    const W = res.works;
    if (!W) return;
    $('works').classList.toggle('none', month < 0);
    if (month < 0) {
      $('worksub').textContent = L('Nothing to show before the first month of the war.');
      return;
    }
    const T0 = res.early.months,
      x = k => W[k][month],
      f = fn => v => (v == null ? '\u2014' : fn(v)),
      mult = f(v => '\u00d7' + dc(v, 2)),
      pc = f(v => {
        const p = 100 * v;
        return (p > 0 && p < 9.95 ? dc(p, 1) : String(Math.round(p))) + '%';
      });
    const men = f(k => (k < 0.5 ? L('none') : k < 1000 ? nf(Math.round(k) * 1000) : L('{0} m', mil(k)))),
      whole = f(v => nf(Math.round(v))),
      one = f(v => (v >= 10 ? nf(Math.round(v)) : dc(v, 1))),
      hund = f(v => nf(Math.round(v / 100) * 100));
    const table = (id, heads, rows) => {
      const t = $(id);
      t.textContent = '';
      const h = el('tr');
      heads.forEach((s, i) => h.append(el('th', i ? 'n' : null, s ? L(s) : '')));
      t.append(h);
      for (const [name, vals, cls] of rows) {
        const r = el('tr', cls || null);
        r.append(el('td', null, L(name)));
        for (const v of vals) r.append(el('td', 'n', v));
        t.append(r);
      }
    };
    $('worksub').textContent =
      L(
        'On {0}; monthly figures for {1}. Middle of the runs, each row by itself.',
        dayName(month),
        monthName(month)
      ) +
      (month < T0
        ? ' ' +
          L(
            '1941–42 goes by other rules: only the losses, the movement and the lines behind the Red Army are shown.'
          )
        : '');
    const red = month < T0 ? res.early.series.S.p50[month] : res.series.S.p50[month - T0];
    table(
      'wbal',
      ['The balance at the front', ''],
      [
        ['German edge over the Red Army, man for man', [mult(x('ed'))]],
        ['German edge drawn for the run', [mult(x('e0'))], 'sub'],
        ['tanks and aircraft a man', [mult(x('eq'))], 'sub'],
        ['shells a man', [mult(x('ar'))], 'sub'],
        ['quality', [mult(x('ql'))], 'sub'],
        ['men who fight', [mult(x('jk'))], 'sub'],
        ['Germans and their allies at the front', [men(x('gf'))]],
        ['German garrisons behind the front', [men(x('gn'))]],
        ['of them against Soviet partisans', [men(x('ti'))], 'sub'],
        ['of them found by Germany’s allies', [men(x('qr'))], 'sub'],
        ['Finns on their own front', [men(x('qf'))]],
        ['Germany’s other allies', [men(x('qo'))]],
        ['Soviet army in the field', [men(red)]],
        ['of it held facing the Finns', [men(x('qt'))], 'sub'],
        ['Soviet fighting power left by fuel and food', [pc(x('sv'))], 'sub'],
        ['Soviet troops in the rear and the Far East', [men(x('rv'))]],
        ['sent from there to the front in the month', [men(x('rs'))], 'sub'],
        ['Balance, German to Soviet', [ratioText(res.balance.p50[month + 1])], 'sum']
      ]
    );
    table(
      'wcamp',
      ['Offensives', 'German', 'Soviet'],
      [
        ['Fronts attacked at once, average', [f(v => dc(v, 1))(x('ung')), f(v => dc(v, 1))(x('uns'))]],
        ['Mobile reserve in hand, of its full strength', [pc(x('zG')), pc(x('zS'))]],
        ['Trains a day the lines can carry, northern to central front', [whole(x('lGn')), whole(x('lSn'))]],
        ['Trains a day the lines can carry, central to southern front', [whole(x('lGs')), whole(x('lSs'))]]
      ]
    );
    const idx = f(v => String(Math.round(100 * v)));
    table(
      'whome',
      ['The Soviet home front', ''],
      [
        ['Goods per civilian, worst of 1942 = 100', [idx(x('xm'))]],
        ['bread a head, the worst real year = 100', [idx(x('xf'))], 'sub'],
        ['breaking point, on the same scale', [idx(x('xb'))], 'sub'],
        ['Work done, of full effort', [pc(x('xe'))]],
        ['runs in which work has begun to fail', [pc(x('ux'))], 'sub'],
        ['Arms output that the works feeding it allow', [pc(x('xl'))]],
        ['Fuel for farms and works, of their need', [pc(x('xc'))]],
        ['Skilled men taken from work, in all', [men(x('jt'))]],
        ['Hands at work a head, the real 1943 = 100', [idx(x('jl'))]],
        ['Reserve of fuel, months of the real 1943\u2019s use', [one(x('xF'))]],
        ['Reserve of shells, months of the real army\u2019s use', [one(x('xH'))]]
      ]
    );
    const by = (k, fn) => ROADN.map(([, a]) => fn(x(k + a))),
      PF = res.net && res.net.fwd,
      PP = res.net && res.net.pool;
    table('wroad', ['The four roads'].concat(ROADN.map(e => e[0])), [
      ['Share of the German force', by('g', pc)],
      ['Share of the Soviet force', by('s', pc)],
      ['Share of the German mobile reserve, average', by('up', pc)],
      ['Share of the Soviet mobile reserve, average', by('uq', pc)],
      ['Balance without the mobile reserves, German to Soviet', by('b', f(ratioText))],
      ['German offensive, share of the runs', by('ug', pc)],
      ['Soviet offensive, share of the runs', by('us', pc)],
      [
        'Front moved, km (+\u00a0German advance, \u2212\u00a0Soviet)',
        by(
          'm',
          f(v => (Math.round(v) > 0 ? '+' : '') + nf(Math.round(v)).replace('-', '\u2212'))
        )
      ],
      ['German supply trains a day', by('c', whole)],
      ['of them driven on to the front', ROADN.map(([, a]) => whole(PF ? PF.g[a][month] : null)), 'sub'],
      ['Soviet supply trains a day', by('v', whole)],
      ['of them driven on to the front', ROADN.map(([, a]) => whole(PF ? PF.s[a][month] : null)), 'sub'],
      ['German haul from the railhead, km', by('h', whole)],
      ['Soviet haul from the railhead, km', by('y', whole)],
      ['German supply needs met', by('n', pc)]
    ]);
    const two = (k, f, b) =>
      ['g', 's'].map((x, i) => f(PP && PP[x][k][month] != null ? PP[x][k][month] / (b ? b[i] : 1) : null));
    table(
      'wlorry',
      ['Lorries', 'German', 'Soviet'],
      [
        ['The fleet, the real January 1943 = 1', two('fleet', mult, [1.07, 1])],
        ['Lorries in working order', two('order', pc)],
        ['Work done, of what they could do', two('used', pc)]
      ]
    );
    table(
      'warm',
      ['Armaments', 'German', 'Soviet'],
      [
        [
          'Tanks at the front',
          [
            hund(month < T0 ? res.early.series.Gt.p50[month] : x('ft')),
            hund(month < T0 ? res.early.series.Sf.p50[month] : x('fs'))
          ]
        ],
        ['Soviet tanks in the rear', ['', hund(x('rt'))], 'sub'],
        [
          'Aircraft at the front',
          [
            hund(month < T0 ? res.early.series.Ga.p50[month] : x('fa')),
            hund(month < T0 ? res.early.series.Af.p50[month] : x('fb'))
          ]
        ],
        ['Soviet aircraft in the rear', ['', hund(x('ra'))], 'sub'],
        ['Shells a man, the real war\u00a0=\u00a01', [mult(x('kG')), mult(x('kS'))]],
        ['Effect of its fire on the other army\u2019s losses', [mult(x('fG')), mult(x('fS'))]],
        ['Soviet aircraft output that materials allow', ['', pc(x('mA'))]],
        ['Soviet tank output that materials allow', ['', pc(x('mT'))]],
        ['Soviet shell output that materials allow', ['', pc(x('mH'))]],
        ['Soviet flying that aviation spirit allows', ['', pc(x('fl'))]],
        ['German sorties against Soviet works', [whole(x('ob')), '']],
        ['Soviet works put out of action by bombing', ['', pc(x('oh'))]],
        ['German sorties to mine the Volga and the Caspian', [whole(x('wb')), '']],
        ['Baku’s oil and Lend-Lease by Persia stopped by mines', ['', pc(x('wm'))]],
        ['What river boats add to German trains in the south', [pc(x('wr')), '']],
        ['Foreign supply still reaching the Soviet Union', ['', pc(x('wy'))]]
      ]
    );
    table(
      'wloss',
      ['Losses in the month', 'German', 'Soviet'],
      [
        ['Men lost, share of that army', [pc(x('gr')), pc(x('sr'))]],
        ['Fighting arms, of their full strength', [pc(x('jG')), pc(x('jS'))]],
        ['Tanks lost, of those at the front', [pc(x('gt')), pc(x('st'))]],
        ['Aircraft lost in battle, of those at the front', [pc(x('ga')), pc(x('sa'))]],
        ['Soviet men lost for each German lost', ['', one(x('ex'))]],
        ['Taken prisoner', [men(x('gp')), men(x('pr'))]],
        ['Training of replacements, the real war = 1', [mult(x('tG')), mult(x('tS'))]],
        [
          'Quality, the real December 1942 = 100',
          [whole(x('qG') == null ? null : 100 * x('qG')), whole(x('qS') == null ? null : 100 * x('qS'))]
        ]
      ]
    );
  }
  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
      $('play').classList.remove('playing');
      $('play').setAttribute('aria-label', L('Play from the start'));
    }
  }
  function play() {
    if (timer) return stop();
    const n = shown.res.total;
    if (month >= n - 1) setMonth(-1);
    $('play').classList.add('playing');
    $('play').setAttribute('aria-label', L('Pause'));
    timer = setInterval(() => {
      if (month >= n - 1) stop();
      else setMonth(month + 1);
    }, 300);
  }

  const ABROAD = new Set(['Warsaw', 'Berlin']);
  const DAY = 864e5,
    dayDate = d => {
      const x = new Date(Date.UTC(1941, 5, 1) + Math.round(d) * DAY);
      return (
        x.getUTCDate() +
        ' ' +
        (LANG === 'ru' && RU ? RU['#mon'] : MON)[x.getUTCMonth()] +
        ' ' +
        x.getUTCFullYear()
      );
    };
  const twoDays = (a, b) => {
    const A = dayDate(a).split(' '),
      B = dayDate(b).split(' ');
    return A.join(' ') === B.join(' ')
      ? ''
      : A[2] !== B[2]
        ? A.join(' ') + ' \u2013 ' + B.join(' ')
        : A[1] !== B[1]
          ? A[0] + ' ' + A[1] + ' \u2013 ' + B.join(' ')
          : A[0] + '\u2013' + B.join(' ');
  };
  function standing(res, i) {
    const n = res.n,
      pct = c => (c === n ? 100 : Math.min(99, Math.round((100 * c) / n)));
    const fallen = res.falls.map(e => {
      let c = 0,
        d = 0,
        a = 0,
        b = 0;
      for (const [m, k, mid, q1, q3] of e.m)
        if (m <= i) {
          c += k;
          d = mid;
          a = q1;
          b = q3;
        }
      return { name: e.name, c, d, a, b };
    });
    const back = res.back.map(e => {
      const j = i - e.from;
      return {
        name: e.name,
        c: j >= 0 ? e.c[j] : 0,
        d: j >= 0 ? e.d[j] : 0,
        a: j >= 0 ? e.a[j] : 0,
        b: j >= 0 ? e.b[j] : 0
      };
    });
    return [fallen, back].map(a =>
      a
        .map(x => Object.assign(x, { pct: pct(x.c) }))
        .filter(x => x.pct >= 1)
        .sort((x, y) => x.d - y.d || y.c - x.c)
    );
  }
  function renderDates(res) {
    const host = $('dates'),
      tb = el('table'),
      [fallen, back] = standing(res, month);
    host.textContent = '';
    const home = back.filter(e => !ABROAD.has(e.name)),
      abroad = back.filter(e => ABROAD.has(e.name));
    $('datesub').textContent =
      L('As it stands on {0}.', dayName(month)) +
      ' ' +
      (!fallen.length
        ? L('No place has fallen yet.')
        : L('Fallen: the share of the runs in which the place has fallen, and the median date among them.')) +
      (home.length
        ? ' ' + L('Retaken: the share in which the Red Army holds it again, and the median date.')
        : '') +
      (fallen.length || back.length ? ' ' + L('Half of those runs lie between the two smaller dates.') : '');
    const part = (title, list, names, when) => {
      const h = el('tr');
      h.append(el('th', null, L(title)), el('th', null, L(when)), el('th', 'n', L('Runs')));
      tb.append(h);
      for (const e of list) {
        const r = el('tr');
        const w = el('td', 'when', dayDate(e.d)),
          h2 = twoDays(e.a, e.b);
        if (h2) w.append(el('small', null, h2));
        r.append(el('td', null, L(names[e.name] || NAME[e.name] || e.name)), w, el('td', 'n', e.pct + '%'));
        tb.append(r);
      }
    };
    if (fallen.length) part('Fallen to Germany', fallen, {}, 'Median date');
    if (home.length)
      part('Retaken by the Red Army and held', home, { Shlisselburg: 'Shlisselburg' }, 'Median date');
    if (abroad.length) part('Taken by the Red Army', abroad, {}, 'Median date');
    host.append(tb);
  }

  function renderAll() {
    const res = shown.res,
      n = res.total;
    $('month').max = n;
    const yrs = $('years');
    yrs.textContent = '';
    for (let i = 0; i <= n; ) {
      const y = cal(i).y,
        k = Math.min(n + 1 - i, 12 - cal(i).m),
        sp = el('span', null, k >= 5 ? String(y) : '');
      sp.style.flex = k;
      yrs.append(sp);
      i += k;
    }
    shown.endI = res.over
      ? (i => (i < 0 ? Infinity : i))(res.front.C.p50.findIndex(v => v < -2000))
      : Infinity;
    $('scen').textContent = scenText(shown.st, res.n);
    setMonth(Math.min(month, n - 1));
    refreshStatus();
  }

  const SEL = [
    'runs',
    'horizon',
    'mob',
    'armmob',
    'soon',
    'west',
    'stay',
    'plang',
    'plans',
    'fortune',
    'partisans',
    'stocks',
    'refugees',
    'callup',
    'japan'
  ];
  const BASE = {
    runs: '1600',
    horizon: '36',
    mob: '0.67',
    armmob: '',
    soon: '',
    west: '0',
    german: 'model',
    stay: '',
    plang: '',
    plans: '',
    fortune: '',
    partisans: '',
    stocks: '',
    refugees: '',
    callup: '',
    japan: ''
  };
  const REALSEL = { german: 'fixed', west: '1', mob: '1' };
  let GERMAN = 'model';
  const GK = new Set(['gMen', 'gTanks', 'gAirX', 'gProdX', 'gReplX', 'lorries', 'fuel', 'fuel42']);
  const OFFPAGE = k => GK.has(k) || /^ln_/.test(k) || k === 'supplyLimit' || k === 'blueStart';
  const D41 = self.EF_L41,
    DEFS = D41.defs.filter(d => d.k && !OFFPAGE(d.k)),
    SCEN = D41.scen,
    REALV = D41.real,
    LINE_KEYS = D41.lineKeys;
  const DROP = { aid: ['none'], stavka41: ['balanced'], stavka42: ['balanced'] };
  for (const d of DEFS) if (DROP[d.k]) d.opts = d.opts.filter(o => !DROP[d.k].includes(o[0]));
  const LINENAMES = { None: 'None', Plausible: 'Three lines', Possible: 'All seven' };
  const STOPS = D41.stops.filter(([n]) => LINENAMES[n]).map(([n, v]) => [LINENAMES[n], v]);
  const LINEHINT =
    'Defensive lines prepared and manned in 1941 beyond what was done. Three lines: the Dvina thinly, the Dvina–Dnieper strongly and three weeks sooner than in reality, the Stalin Line in the Ukraine thinly. All seven: every line strongly. They share one pool of second-echelon divisions, larger with more men in the west and with the alert; how long each holds is worked out in each run.';
  let L41 = Object.assign({}, SCEN);
  const FMT = {
    M: v => L('{0} m', dc(v / 1000, 2)),
    X: v => '×' + dc(+v, 2),
    P: v => Math.round(v * 100) + '%',
    K: v => nf(+v),
    KM1000: v => L('{0} km', v - 1000)
  };
  const stopIdx = L =>
    STOPS.findIndex(([, v]) => LINE_KEYS.every(k => Math.abs((+L['ln_' + k] || 0) - v[k]) < 1e-9));
  const lvLabel = d =>
    L(d.label)
      .replace(/^(Soviet choice|Советский выбор): /, '')
      .replace(/^./, c => c.toUpperCase());
  const lvFmt = (d, V) =>
    d.type === 'stops'
      ? L(stopIdx(V) >= 0 ? STOPS[stopIdx(V)][0] : 'Custom')
      : d.type === 'check'
        ? L(V[d.k] ? 'yes' : 'no')
        : d.type === 'select'
          ? L((d.opts.find(o => o[0] === String(V[d.k])) || [0, String(V[d.k])])[1])
          : FMT[d.fmt]
            ? FMT[d.fmt](V[d.k])
            : String(V[d.k]);
  const differs = (d, L, B) =>
    d.type === 'stops'
      ? LINE_KEYS.some(k => Math.abs((+L['ln_' + k] || 0) - (+B['ln_' + k] || 0)) > 1e-9)
      : d.type === 'check'
        ? !!L[d.k] !== !!B[d.k]
        : d.type === 'select'
          ? String(L[d.k]) !== String(B[d.k])
          : Math.abs(+L[d.k] - +B[d.k]) > 1e-9;
  const idle = (d, L) =>
    (d.k === 'caucShare' && L.plan42 === 'moscow') || (d.k === 'moscowDef' && L.plan42 === 'blue');
  const readSel = () => {
    const o = {};
    for (const k of SEL) o[k] = $(k).value;
    o.german = GERMAN;
    return o;
  };
  const state = () => ({ v: readSel(), L: Object.assign({}, L41) });
  const changed41 = (st, ref) => DEFS.filter(d => !idle(d, st.L) && differs(d, st.L, ref || SCEN));
  function levers41(st) {
    const o = {};
    for (const k in st.L)
      if (k !== 'label' && !(GK.has(k) && st.v.german === 'model') && String(st.L[k]) !== String(SCEN[k]))
        o[k] = st.L[k];
    return o;
  }
  function buildOpt(st) {
    const v = st.v,
      o = { months: +v.horizon, mob: +v.mob };
    if (v.german === 'model') o.german = 'model';
    const l41 = levers41(st);
    if (Object.keys(l41).length) o.levers41 = l41;
    if (v.west !== '0') o.west = +v.west;
    if (v.callup) {
      const [x, from] = v.callup.split('@');
      o.sReinfX = +x;
      o.sReinfFrom = +from;
    }
    o.handover = 'run';
    o.econ41 = 'regions';
    o.ground = true;
    o.quality = true;
    o.conquest = true;
    {
      const cq = {};
      if (v.partisans === 'none') {
        cq.partisanX = 0;
        cq.locX = 1;
      } else if (v.partisans === 'double') cq.partisanX = 2;
      if (v.stocks === 'none') cq.fuelStock = 0;
      else if (v.stocks === 'six') cq.fuelStock = 6;
      if (Object.keys(cq).length) o.cq = cq;
    }
    o.moves = true;
    o.hold = true;
    o.manpower = true;
    o.aid43 = true;
    o.gfull = true;
    if (v.armmob !== '') o.armMob = +v.armmob;
    if (v.soon) o.soon = +v.soon;
    o.people = true;
    if (v.refugees === 'none') o.pp = { flee: 0 };
    else if (v.refugees === 'more') o.pp = { flee: 0.4 };
    o.westward = true;
    o.rebaseEvents = true;
    o.mend = true;
    o.won = true;
    o.campaign = true;
    if (v.plang || v.plans)
      o.plan43 = Object.assign({}, v.plang ? { g: v.plang } : {}, v.plans ? { s: v.plans } : {});
    o.fortune = true;
    if (v.fortune === 'real') o.fo = { s: 0.06 };
    if (v.stay !== 'none') {
      o.drawdown = true;
      if (v.stay) o.dd = { at: +v.stay };
    }
    o.pursuit = true;
    o.rout = true;
    o.rails = true;
    o.flank = true;
    o.sixth = true;
    o.trace = true;
    o.sline = true;
    o.arms = true;
    o.even = true;
    o.net = true;
    o.pool = true;
    o.hubs = true;
    o.defend = true;
    o.centres = true;
    o.men = true;
    o.spring = true;
    o.winter = true;
    o.water = true;
    o.ally = true;
    o.air = true;
    o.baku = true;
    o.strain = true;
    if (o.months === 36 && v.japan) o.japan45 = +v.japan;
    return o;
  }
  const SEEDS = [1943, 7, 2024, 31337];
  const plan = n =>
    n <= 400 ? { seeds: [1943], perSeed: n } : { seeds: SEEDS.slice(0, n / 400), perSeed: 400 };
  const selLabel = k => document.querySelector('label[for="' + k + '"] span').firstChild.textContent;
  const chosenFor = (id, value) => {
    const o = Array.from($(id).options).find(o => o.value === value);
    return o ? o.textContent.replace(/ \((base|основа)\)$/, '') : value;
  };
  const selChanged = (v, ref) =>
    SEL.filter(
      k =>
        k !== 'runs' &&
        k !== 'horizon' &&
        v[k] !== (ref && ref[k] != null ? ref[k] : BASE[k]) &&
        !(k === 'japan' && v.horizon !== '36')
    );
  function describe(st) {
    return selChanged(st.v)
      .map(k => [
        $(k).closest('details').dataset.g,
        selLabel(k),
        chosenFor(k, st.v[k]),
        chosenFor(k, BASE[k])
      ])
      .concat(changed41(st).map(d => [d.g, lvLabel(d), lvFmt(d, st.L), lvFmt(d, SCEN)]));
  }
  const sameState = (a, b) =>
    SEL.every(k => a.v[k] === b.v[k]) &&
    a.v.german === b.v.german &&
    JSON.stringify(levers41(a)) === JSON.stringify(levers41(b));
  const BASESTATE = { v: Object.assign({}, BASE), L: Object.assign({}, SCEN) };
  const isReal = st =>
    st.v.german === 'fixed' &&
    st.v.west === '1' &&
    st.v.mob === '1' &&
    DEFS.every(d => !differs(d, st.L, REALV));
  const fromReal = st => selChanged(st.v, REALSEL).length + changed41(st, REALV).length;
  function scenText(st, runs) {
    const ch = describe(st),
      tail = ' ' + L('The middle of {0} runs.', nf(runs));
    if (!ch.length) return L('Germany at peace in the West since 1940.') + tail;
    if (st.v.german === 'fixed') {
      const more = fromReal(st);
      return (
        (more
          ? L('The real war, with ' + (more === 1 ? 'one setting' : '{0} settings') + ' changed.', more)
          : L('The real war, every setting as it was.')) + tail
      );
    }
    return (
      L('The base case with ' + (ch.length === 1 ? 'one setting' : '{0} settings') + ' changed', ch.length) +
      (ch.length <= 3 ? ': ' + ch.map(x => x[1]).join(', ') : '') +
      '.' +
      tail
    );
  }

  function buildLevers() {
    const list = $('leverList'),
      openG = new Set(
        Array.from(list.children)
          .filter(e => e.open)
          .map(e => e.dataset.g)
      );
    let body = null,
      grp = null;
    list.textContent = '';
    for (const d of D41.defs) {
      if (d.sub || d.subEnd || (d.k && OFFPAGE(d.k))) continue;
      if (d.grp) {
        grp = d.grp === 'German army and supply' ? 'German supply' : d.grp;
        const det = el('details', 'grpd');
        det.dataset.g = grp;
        det.open = openG.has(grp);
        const sum = el('summary');
        sum.append(el('span', 'grp', L(grp)), el('span', 'cnt'));
        det.append(sum);
        body = el('div');
        det.append(body);
        list.append(det);
        continue;
      }
      d.g = grp;
      const id = 'lv_' + d.k,
        w = el('div', 'lv' + (d.type === 'check' ? ' check' : ''));
      w.id = 'w_' + d.k;
      const lab = el('label');
      lab.htmlFor = id;
      const name = el('span', null, lvLabel(d));
      let q = null;
      if (d.hint) {
        q = el('button', 'q', '?');
        q.type = 'button';
        q.setAttribute('aria-label', L('About this setting'));
      }
      let inp;
      if (d.type === 'check') {
        inp = el('input');
        inp.type = 'checkbox';
        lab.append(inp, name);
        w.append(lab);
        if (q) lab.after(q), w.classList.add('hasq');
      } else if (d.type === 'select') {
        if (q) name.append(q);
        lab.append(name);
        inp = el('select');
        for (const [val, text] of d.opts) {
          const o = el(
            'option',
            null,
            L(text).replace(/^./, c => c.toUpperCase())
          );
          o.value = val;
          inp.append(o);
        }
        w.append(lab, inp);
      } else {
        if (q) name.append(q);
        const out = el('output');
        out.id = id + '_o';
        lab.append(name, out);
        inp = el('input');
        inp.type = 'range';
        const onGrid = x => Math.abs((x - d.min) / d.step - Math.round((x - d.min) / d.step)) < 1e-6;
        if (d.type === 'stops') {
          inp.min = 0;
          inp.max = STOPS.length - 1;
          inp.step = 1;
        } else {
          inp.min = d.min;
          inp.max = d.max;
          inp.step = onGrid(SCEN[d.k]) && onGrid(REALV[d.k]) ? d.step : 0.01;
        }
        w.append(lab, inp);
        if (d.type === 'stops') {
          const tk = el('div', 'ticks');
          STOPS.forEach(([nm], i) => {
            const sp = el('span', null, L(nm));
            sp.dataset.i = i;
            sp.addEventListener('click', () => {
              inp.value = i;
              inp.dispatchEvent(new Event('input', { bubbles: true }));
            });
            tk.append(sp);
          });
          w.append(tk);
        }
      }
      inp.id = id;
      const base = el('div', 'base');
      base.id = id + '_b';
      w.append(base);
      if (d.hint) {
        const h = el('div', 'hint', L(d.k === 'linesStop' ? LINEHINT : d.hint));
        h.hidden = true;
        w.append(h);
      }
      body.append(w);
      const onIn = () => {
        if (d.type === 'stops') {
          const v = STOPS[+inp.value][1];
          for (const k of LINE_KEYS) L41['ln_' + k] = v[k];
        } else L41[d.k] = d.type === 'check' ? inp.checked : d.type === 'select' ? inp.value : +inp.value;
        if (d.k === 'plan42') L41.moscow42 = L41.plan42 !== 'blue';
        L41.label = 'Custom';
        syncLevers();
      };
      inp.addEventListener('input', onIn);
      inp.addEventListener('change', onIn);
    }
  }
  function syncLevers() {
    for (const d of DEFS) {
      const inp = $('lv_' + d.k);
      if (d.type === 'stops') {
        const si = stopIdx(L41);
        if (si >= 0) inp.value = si;
        inp.classList.toggle('custom', si < 0);
        $('lv_' + d.k + '_o').textContent = lvFmt(d, L41);
        inp.parentNode
          .querySelectorAll('.ticks span')
          .forEach(sp => sp.classList.toggle('on', +sp.dataset.i === si));
      } else if (d.type === 'check') inp.checked = !!L41[d.k];
      else {
        inp.value = L41[d.k];
        if (d.type === 'range') $('lv_' + d.k + '_o').textContent = lvFmt(d, L41);
      }
    }
    refreshStatus();
  }

  let shown = { st: BASESTATE, res: self.EF_DEFAULT },
    busy = false,
    worker = null,
    jobId = 0,
    started = 0;

  const pills = (host, list) => {
    for (const [, label, val, base] of list) {
      const p = el('span', 'pill');
      p.append(
        el('b', null, label),
        document.createTextNode(' ' + val + ' '),
        el('i', null, L('base {0}', base))
      );
      host.append(p);
    }
  };
  function refreshStatus() {
    const now = state(),
      v = now.v,
      st = $('status'),
      was = describe(shown.st),
      is = describe(now),
      fresh = sameState(now, shown.st) && v.runs === shown.st.v.runs && v.horizon === shown.st.v.horizon;
    st.textContent = '';
    const real = shown.st.v.german === 'fixed',
      listed = !real && was.length && was.length <= 4,
      more = real ? fromReal(shown.st) : 0;
    st.append(
      el('b', null, L(real ? 'The real war' : was.length ? 'A variant' : 'The base case')),
      document.createTextNode(
        (real && more
          ? ' ' + L(more === 1 ? 'with one setting changed' : 'with {0} settings changed', more)
          : '') +
          ', ' +
          L('{0} runs', nf(shown.res.n), shown.res.n) +
          (listed
            ? ': '
            : was.length
              ? '; ' + L('{0} settings differ from the base case (listed under Settings)', was.length)
              : '')
      )
    );
    if (listed) pills(st, was);
    const ch = $('changed');
    ch.textContent = '';
    if (!is.length)
      ch.append(el('div', 'chgh', L(fresh ? 'The base case' : 'The base case. Press Run to see it.')));
    else {
      const d = el('details');
      d.open = is.length <= 4;
      d.append(
        el(
          'summary',
          null,
          L(
            is.length === 1
              ? 'One setting differs from the base case'
              : '{0} settings differ from the base case',
            is.length
          ) + (fresh ? '' : '. ' + L(is.length === 1 ? 'Press Run to see it.' : 'Press Run to see them.'))
        )
      );
      const box = el('div');
      pills(box, is);
      d.append(box);
      ch.append(d);
    }
    const counts = {};
    for (const [g] of is) counts[g] = (counts[g] || 0) + 1;
    document.querySelectorAll('details.grpd').forEach(det => {
      det.querySelector('.cnt').textContent = counts[det.dataset.g]
        ? L('{0} changed', counts[det.dataset.g])
        : '';
    });
    for (const k of SEL)
      $('w_' + k).classList.toggle('chg', k !== 'runs' && k !== 'horizon' && v[k] !== BASE[k]);
    for (const d of DEFS) {
      const w = $('w_' + d.k),
        off = idle(d, now.L),
        df = !off && differs(d, now.L, SCEN);
      w.hidden = off;
      w.classList.toggle('chg', df);
      $('lv_' + d.k + '_b').textContent = df
        ? L('base {0}', lvFmt(d, SCEN)) +
          (differs(d, SCEN, REALV) ? '; ' + L('the real war {0}', lvFmt(d, REALV)) : '')
        : '';
    }
    $('japan').disabled = v.horizon !== '36';
    $('reset').disabled =
      busy ||
      (sameState(now, BASESTATE) &&
        sameState(shown.st, BASESTATE) &&
        v.runs === BASE.runs &&
        v.horizon === BASE.horizon &&
        shown.res === self.EF_DEFAULT);
    $('pBase').classList.toggle('on', sameState(now, BASESTATE));
    $('pReal').classList.toggle('on', isReal(now));
    $('mopen').textContent =
      L('Settings') +
      (is.length ? ', ' + L('{0} changed', is.length) : '') +
      (fresh ? '' : ', ' + L('not yet run'));
  }

  function setBusy(b) {
    busy = b;
    $('run').disabled = $('mrun').disabled = b;
    $('prog').hidden = $('mprog').hidden = !b;
    $('main').classList.toggle('stale', b);
    if (b) $('prog').value = $('mprog').value = 0;
  }
  function run() {
    if (busy) return;
    const st = state(),
      n = +st.v.runs,
      job = Object.assign(
        {
          id: ++jobId,
          opt: buildOpt(st),
          label: describe(st)
            .map(x => x[1] + ': ' + x[2])
            .join('; ')
        },
        plan(n)
      );
    if (!worker) {
      try {
        worker = new Worker('js/worker.js');
      } catch (e) {
        $('runmsg').textContent = L(
          'The model cannot be started in this viewer ({0}). The results shown are the base case.',
          e.message
        );
        return;
      }
      worker.onmessage = onMessage;
      worker.onerror = e => {
        if (worker._job && worker._job.end) worker._job.end();
        setBusy(false);
        $('runmsg').textContent = L('The model stopped: {0}.', e.message || L('it could not be loaded'));
        worker = null;
        refreshStatus();
      };
    }
    setBusy(true);
    started = Date.now();
    job.st = st;
    worker._job = job;
    $('runmsg').textContent = L('Starting the model…');
    share(job, n);
    document.body.classList.remove('sheet');
    refreshStatus();
  }
  const FEW = 10;
  function share(job, total) {
    const crew = [worker],
      jobMsg = {
        type: 'job',
        id: job.id,
        opt: job.opt,
        seeds: job.seeds,
        perSeed: job.perSeed,
        label: job.label
      },
      parts = Array.from({ length: Math.ceil(total / FEW) }, (_, k) => ({
        from: k * FEW,
        to: Math.min(total, (k + 1) * FEW),
        given: 0,
        done: false
      }));
    let done = 0,
      asked = false;
    job.end = () => {
      for (const w of crew.slice(1)) w.terminate();
    };
    const next = w => {
      const p =
        parts.find(x => !x.given) ||
        parts.filter(x => !x.done && x.w !== w).sort((a, b) => a.given - b.given)[0];
      if (!p) return;
      p.given++;
      p.w = w;
      w.postMessage({ type: 'do', id: job.id, from: p.from, to: p.to });
    };
    job.did = (w, m) => {
      const p = parts[m.from / FEW];
      if (!p.done) {
        p.done = true;
        done += p.to - p.from;
        $('prog').value = $('mprog').value = (100 * done) / total;
        $('runmsg').textContent = L('{0} of {1} runs', nf(done), nf(total));
      }
      if (done < total) next(w);
      else if (!asked) {
        asked = true;
        worker.postMessage({ type: 'sum', id: job.id });
      }
    };
    worker.postMessage(jobMsg);
    next(worker);
    for (let k = 1; k < Math.min(4, navigator.hardwareConcurrency || 1, parts.length); k++) {
      try {
        const w = new Worker('js/worker.js'),
          line = new MessageChannel();
        w.onmessage = e => {
          if (e.data.type === 'did' && e.data.id === jobId && busy) job.did(w, e.data);
        };
        w.onerror = () => {};
        worker.postMessage({ type: 'helper', port: line.port1 }, [line.port1]);
        w.postMessage({ type: 'lead', port: line.port2 }, [line.port2]);
        w.postMessage(jobMsg);
        crew.push(w);
        next(w);
      } catch (e) {
        break;
      }
    }
  }
  function onMessage(e) {
    const m = e.data,
      job = worker && worker._job;
    if (!job || m.id !== job.id) return;
    if (m.type === 'did') job.did(worker, m);
    else if (m.type === 'result') {
      job.end();
      shown = { st: job.st, res: m.result };
      setBusy(false);
      $('runmsg').textContent = L(
        '{0} runs in {1} seconds.',
        nf(m.result.n),
        Math.max(1, Math.round((Date.now() - started) / 1000)),
        m.result.n
      );
      renderAll();
    } else if (m.type === 'error') {
      job.end();
      setBusy(false);
      $('runmsg').textContent = L('The run failed: {0}', m.message);
      refreshStatus();
    }
  }
  function setState(v, L) {
    for (const k of SEL) if (v[k] != null) $(k).value = v[k];
    GERMAN = v.german === 'fixed' ? 'fixed' : 'model';
    L41 = Object.assign({}, L);
    syncLevers();
  }
  function reset() {
    if (busy) return;
    setState(BASE, SCEN);
    shown = { st: BASESTATE, res: self.EF_DEFAULT };
    $('runmsg').textContent = L('The base case, as computed when the page was built.');
    renderAll();
  }

  const TEXTS = [],
    ATTRS = [];
  (function gather() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const p = n.parentNode.nodeName,
        s = n.nodeValue.replace(/\s+/g, ' ').trim();
      if (p !== 'SCRIPT' && p !== 'STYLE' && n.parentNode.id !== 'lang' && s && s !== '?')
        TEXTS.push([
          n,
          s,
          /^\s/.test(n.nodeValue) ? ' ' : '',
          /\s$/.test(n.nodeValue) ? ' ' : '',
          n.nodeValue
        ]);
    }
    document.querySelectorAll('[aria-label]').forEach(e => ATTRS.push([e, e.getAttribute('aria-label')]));
  })();
  const TITLE = document.title;
  function setLang(to) {
    const btn = $('lang'),
      go = () => {
        LANG = to;
        document.documentElement.lang = to;
        btn.textContent = to === 'ru' ? 'English' : 'Русский';
        btn.lang = to === 'ru' ? 'en' : 'ru';
        document.title = L(TITLE);
        for (const [n, s, a, b, was] of TEXTS) n.nodeValue = to === 'en' ? was : a + L(s) + b;
        for (const [e, s] of ATTRS) e.setAttribute('aria-label', L(s));
        for (const o of mapEl.towns) o.x.textContent = L(o.t.name);
        buildLevers();
        syncLevers();
        setNames();
        renderAll();
        measureNames();
      };
    try {
      localStorage.setItem('ef-lang', to);
    } catch (e) {}
    if (to !== 'ru' || RU) return go();
    btn.disabled = true;
    const css = el('link');
    css.rel = 'stylesheet';
    css.href = btn.dataset.face;
    document.head.append(css);
    const s = el('script');
    s.src = btn.dataset.text;
    s.onload = () => {
      RU = self.EF_RU;
      btn.disabled = false;
      go();
    };
    s.onerror = () => {
      btn.disabled = false;
    };
    document.head.append(s);
  }
  buildMap();
  $('month').addEventListener('input', () => {
    stop();
    setMonth(+$('month').value - 1);
  });
  $('play').addEventListener('click', play);
  $('vFront').addEventListener('click', () => setView(false));
  $('vSupply').addEventListener('click', () => setView(true));
  $('more').addEventListener('toggle', () => {
    if ($('more').open) renderDates(shown.res);
  });
  $('works').addEventListener('toggle', () => {
    if ($('works').open) renderWorks(shown.res);
  });
  $('lang').addEventListener('click', () => setLang(LANG === 'ru' ? 'en' : 'ru'));
  buildLevers();
  $('run').addEventListener('click', run);
  $('mrun').addEventListener('click', run);
  $('reset').addEventListener('click', reset);
  $('pBase').addEventListener('click', () =>
    setState(Object.assign({}, BASE, { runs: $('runs').value, horizon: $('horizon').value }), SCEN)
  );
  $('pReal').addEventListener('click', () =>
    setState(
      Object.assign({}, BASE, {
        runs: $('runs').value,
        horizon: $('horizon').value,
        german: 'fixed',
        west: '1',
        mob: '1'
      }),
      Object.assign({}, SCEN, REALV)
    )
  );
  for (const k of SEL) {
    $(k).addEventListener('change', refreshStatus);
    $(k).addEventListener('input', refreshStatus);
  }
  $('panel').addEventListener('click', e => {
    const q = e.target.closest('.q');
    if (!q) return;
    e.preventDefault();
    const h = q.closest('.lv').querySelector('.hint');
    h.hidden = !h.hidden;
    q.classList.toggle('on', !h.hidden);
  });
  $('mopen').addEventListener('click', () => {
    document.body.classList.add('sheet');
    $('panel').scrollTop = 0;
  });
  const closeSheet = () => document.body.classList.remove('sheet');
  $('sheetClose').addEventListener('click', closeSheet);
  $('shade').addEventListener('click', closeSheet);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSheet();
  });
  syncLevers();
  renderAll();
  function measureNames() {
    const face = LANG === 'ru' ? '"EF Sans"' : '"Gillius ADF No2"',
      of = LANG;
    if (document.fonts && document.fonts.load)
      document.fonts
        .load('700 20px ' + face, of === 'ru' ? 'Москва' : 'Moscow')
        .then(f => {
          const c = document.createElement('canvas').getContext('2d');
          if (!c || !f.length || of !== LANG) return;
          c.font = '700 100px ' + face;
          measure = s => c.measureText(s).width / 100;
          setNames();
          drawMap(shown.res);
        })
        .catch(() => {});
  }
  measureNames();
  {
    let want = /^#ru$/i.test(location.hash) ? 'ru' : /^#en$/i.test(location.hash) ? 'en' : null;
    try {
      want = want || localStorage.getItem('ef-lang');
    } catch (e) {}
    if ((want || (/^ru/i.test(navigator.language || '') ? 'ru' : 'en')) === 'ru') setLang('ru');
  }
})();
