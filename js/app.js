(function () {
  'use strict';
  const M = window.EFModel;
  M.setRef();
  const N_RUNS = 600;

  let lang = 'en';
  try {
    const s = localStorage.getItem('efm-lang');
    lang = s === 'ru' || s === 'en' ? s : /^ru/i.test(navigator.language || '') ? 'ru' : 'en';
  } catch (e) {
    lang = 'en';
  }
  const RU = window.EF_RU;
  const t = s => (lang === 'ru' && RU[s] != null ? RU[s] : s);
  const tf = (s, v) => t(s).replace(/\{(\w+)\}/g, (_, kk) => v[kk]);
  const plural = (n, forms) => {
    const a = Math.abs(Math.round(n)) % 100,
      b = a % 10;
    return a > 10 && a < 20 ? forms[2] : b > 1 && b < 5 ? forms[1] : b === 1 ? forms[0] : forms[2];
  };
  const tanks = n => (lang === 'ru' ? plural(n, ['танк', 'танка', 'танков']) : 'tanks');
  const planes = n => (lang === 'ru' ? plural(n, ['самолёт', 'самолёта', 'самолётов']) : 'aircraft');
  const strength = (m, tk, ac) =>
    tf('{m}, {t} tanks, {a} aircraft', { m: men(m), t: k(tk), a: k(ac) })
      .replace('tanks', tanks(tk))
      .replace('танков', tanks(tk))
      .replace('aircraft', planes(ac))
      .replace('самолётов', planes(ac));
  const EN = {};
  for (const e of document.querySelectorAll('[data-t]')) EN[e.getAttribute('data-t')] = e.innerHTML;

  const nfEn = new Intl.NumberFormat('en-GB'),
    nfRu = new Intl.NumberFormat('ru-RU');
  const k = v => {
    const n = Math.round(v);
    return lang === 'ru' ? (Math.abs(n) < 10000 ? String(n) : nfRu.format(n)) : nfEn.format(n);
  };
  const dec = (v, d) => (lang === 'ru' ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
  const men = v =>
    v >= 1000
      ? dec(v / 1000, 2) + (lang === 'ru' ? ' млн' : 'm')
      : Math.round(v) + (lang === 'ru' ? ' тыс.' : 'k');
  const kk = v => k(v) + (lang === 'ru' ? ' тыс.' : 'k');
  const MON_EN = [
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
  const MON_RU = [
    'янв.',
    'февр.',
    'марта',
    'апр.',
    'мая',
    'июня',
    'июля',
    'авг.',
    'сент.',
    'окт.',
    'нояб.',
    'дек.'
  ];
  const MONN_RU = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь'
  ];
  const MON = () => (lang === 'ru' ? MON_RU : MON_EN);
  const monthLabel = m =>
    (lang === 'ru' ? MONN_RU[+m.slice(5, 7) - 1] : MON_EN[+m.slice(5, 7) - 1]) + ' ' + m.slice(0, 4);
  const dts = s => {
    if (!s || !/^\d{4}-\d\d-\d\d$/.test(s)) return '–';
    const d = new Date(s + 'T00:00:00Z');
    return d.getUTCDate() + ' ' + MON()[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  };
  const dtr = (a, b) => {
    const x = dts(a),
      y = dts(b);
    if (x === '–' || y === '–') return x + '–' + y;
    const [d1, m1, y1] = x.split(' '),
      [d2, m2, y2] = y.split(' ');
    return x === y ? x : y1 !== y2 ? x + '–' + y : m1 !== m2 ? `${d1} ${m1}–${y}` : `${d1}–${y}`;
  };
  const artDate = s =>
    lang === 'ru'
      ? s.replace(/[A-Z][a-z]+\.?/g, w => {
          const i = MON_EN.indexOf(w);
          return i >= 0 ? MON_RU[i] : w;
        })
      : s;

  const fmtM = v => dec(v / 1000, 2) + (lang === 'ru' ? ' млн' : 'm'),
    fmtX = v => '×' + dec(v, 2),
    fmtP = v => Math.round(v * 100) + '%';
  const MANOPTS = [
    ['0', 'not manned'],
    ['0.5', 'thinly'],
    ['1', 'strongly']
  ];

  const LINE_KEYS = M.LINE_KEYS,
    STOPS = M.LINE_STOPS;
  const stopIdx = () =>
    STOPS.findIndex(([, v]) => LINE_KEYS.every(kx => Math.abs((+L['ln_' + kx] || 0) - v[kx]) < 1e-9));

  const LEVERS = [
    { grp: 'Start' },
    {
      k: 'start',
      label: 'Invasion begins',
      type: 'select',
      opts: [
        ['1941-06-01', '1 June 1941'],
        ['1941-06-22', '22 June 1941']
      ]
    },
    {
      k: 'aid',
      label: 'Foreign supply to the Soviet Union',
      type: 'select',
      opts: [
        ['none', 'none'],
        ['gold', 'purchases for gold through Vladivostok'],
        ['ll', 'Lend-Lease']
      ],
      hint: 'Gold: a neutral America sells for cash and the buyer carries, so Soviet ships to Vladivostok only, with Japan tolerating no arms; what arrives from the spring of 1942 is machine tools, aluminium, aviation spirit and some grain — output ×1.03. Lend-Lease adds tanks and aircraft from October 1941; its lorries (some 22,000 by January 1943) are already in the real war that the calibration follows.'
    },
    { grp: 'Soviet army' },
    {
      k: 'sMen',
      label: 'Soviet men in the western districts',
      type: 'range',
      min: 2900,
      max: 4200,
      step: 50,
      fmt: fmtM,
      hint: 'Reality 2.9 million; scenario 3.7 million. The first 670,000 above the real are the second echelon brought forward.'
    },
    {
      k: 'alert',
      label: 'Soviets alerted beforehand',
      type: 'range',
      min: 0,
      max: 1.5,
      step: 0.05,
      fmt: fmtP,
      hint: 'Slower frontier battles and leakier pockets for the first 40 days, and fewer aircraft caught on the ground. 0% is reality. A leadership that expected the war also plans the evacuation and holds stocks: in 1941 the output lost with territory, and the plant caught ahead of schedule, fall by two-fifths at full alert.'
    },
    {
      k: 'farEastHeld',
      label: 'Far East forces held back',
      type: 'range',
      min: 0,
      max: 1,
      step: 0.05,
      fmt: fmtP
    },
    {
      k: 'sEff',
      label: 'Soviet fighting value per man, tank and aircraft',
      type: 'range',
      min: 0.8,
      max: 2,
      step: 0.05,
      fmt: fmtX,
      hint: "Training, leadership and doctrine, as a multiple of the real Red Army's, month by month; the experience each army gains or loses in the run comes on top. About ×1.5 is the gap between the army of 1941–42 and that of 1944 (the German advantage per man fell from some 2.5 to 1.5 to 1). It tells in the exchange of losses, in set-piece battles and in how many get out of a pocket; the open-country pace stays a matter of supply."
    },
    {
      k: 'sProdX',
      label: 'Soviet output, 1942',
      type: 'range',
      min: 0.85,
      max: 2,
      step: 0.05,
      fmt: fmtX,
      hint: 'From January 1942. Tank and aircraft output relative to the real, on top of the territorial losses the run itself produces. ×2 is roughly a Soviet industry that lost nothing to the invasion and ran the evacuated plants a year early; manpower is not changed.'
    },
    { grp: 'Soviet defensive lines, 1941' },
    {
      k: 'linesStop',
      label: 'Lines prepared and manned',
      type: 'stops',
      hint: 'How far the Soviets prepare and man defensive lines in 1941, beyond what they did. None: as in 1941. Plausible: the Dvina thinly, the Dvina–Dnieper strongly (where the Stavka sent its reserve armies on 25 June, here in place three weeks sooner) and the Stalin Line in the Ukraine thinly. Somewhat plausible: all seven, the main ones strongly. Possible: all seven strongly. How long each holds, and whether it gives way early, is worked out in each run (see How the model works). The lines share one pool of second-echelon divisions, larger with more Soviet men in the west and with the alert: the real army of 1941 could man only a fraction of them. Open Customize lines to man each one yourself. The days come on top of what the real lines held.'
    },
    { sub: 'Customize lines' },
    {
      k: 'ln_dvina',
      label: 'The Dvina (Leningrad axis)',
      type: 'select',
      opts: MANOPTS,
      hint: 'The Dvina at Daugavpils and Riga (300 km), held by the North-Western Front with a mechanized corps on the river. In 1941 the 8th Panzer Division took the Daugavpils bridges intact on 26 June; prepared demolitions make that less likely. Strongly held, and if it does not give way early, it also makes the Soltsy counterattack before the Luga cost Manstein up to four more days. On this road the Germans reach it at the end of their supply, so much of its time overlaps the pause they needed anyway.'
    },
    {
      k: 'ln_velikaya',
      label: 'The Velikaya: the Stalin Line at Ostrov and Pskov',
      type: 'select',
      opts: MANOPTS,
      hint: 'The old-frontier fortified regions at Ostrov and Pskov (520 km), stripped of their guns in 1940–41; Ostrov fell in a day in July 1941. They can be manned only as far as the Dvina buys the time, so the line is weaker if the Dvina is not held. The Germans reach it at the end of their supply, so its own days mostly overlap the pause they needed anyway; its value is in the divisions that fall back from it in order to man the Luga Line, up to three more days there.'
    },
    {
      k: 'ln_minsk',
      label: 'The Minsk fortified region (Moscow axis)',
      type: 'select',
      opts: MANOPTS,
      hint: "The old-frontier fortified region west of Minsk (330 km); Minsk falls when it gives way. In 1941 Hoth's panzer group broke through it from the north-west and Guderian's came round by Baranovichi, and they met behind Minsk on 27–28 June: with the Dvina, the line most likely to be turned or broken. Early in the campaign the Germans make much of the time back, because supply rather than the defence then sets their pace."
    },
    {
      k: 'ln_dvinaDnieper',
      label: 'The Dvina–Dnieper: Vitebsk, Orsha, Mogilev',
      type: 'select',
      opts: MANOPTS,
      hint: 'The line the Stavka ordered its reserve armies onto on 25 June 1941 (500 km). They arrived piecemeal, and the Germans were across the Dnieper on 10–11 July. In place three weeks sooner it is the strongest line in the centre, and the one that needs the most divisions. Its days come on top of the week it held in reality.'
    },
    {
      k: 'ln_dubno',
      label: 'Dubno and Rovno (the south)',
      type: 'select',
      opts: MANOPTS,
      hint: "The South-Western Front's mechanized corps concentrated against Kleist at Dubno and Rovno (150 km) instead of thrown in piecemeal. The real, botched battle cost him about a week, which is already in the model; this comes on top."
    },
    {
      k: 'ln_stalinLine',
      label: 'The Stalin Line in the Ukraine',
      type: 'select',
      opts: MANOPTS,
      hint: 'The old-frontier fortified regions in the Ukraine (280 km): Novograd-Volynsky, Shepetovka, Letichev. In 1941 Novograd-Volynsky was broken within days, while Korosten, to the north, held into August. A stand here or at Dubno keeps the armies of the south out of the Uman pocket.'
    },
    {
      k: 'ln_dnieperS',
      label: 'The Dnieper below Kiev',
      type: 'select',
      opts: MANOPTS,
      hint: "The crossings at Kremenchug, Dnepropetrovsk and Kakhovka manned and their bridges ready to blow. It lengthens the wait at Kiev and, unless it gives way early, takes the Kiev pocket's southern pincer: in reality Kleist broke out of the Kremenchug bridgehead on 12 September and met Guderian near Lokhvitsa a few days later. It needs the armies that a stand at Dubno or on the Stalin Line keeps out of the Uman pocket, and is not used with either Kiev withdrawal."
    },
    { subEnd: true },
    { grp: 'Soviet choices, 1941' },
    { k: 'sovDepth', label: 'Soviet choice: defend in depth at the frontier', type: 'check' },
    {
      k: 'mechCorps',
      label: 'Soviet choice: twelve full mechanized corps, not thirty',
      type: 'check',
      hint: 'The plan of February 1941 for thirty mechanized corps assumed a distant war; most were half-formed in June. A leadership expecting the war in 1941 forms ten or twelve at full strength and leaves the rifle divisions their men and lorries: a tenth more fighting value per head through 1941. Off in both presets.'
    },
    {
      k: 'kievWithdraw',
      label: 'Soviet choice: withdraw from Kiev',
      type: 'select',
      opts: [
        ['none', 'no'],
        ['zhukov', "Zhukov's proposal, 29 July"],
        ['budyonny', "Budyonny's proposal, 11 September"]
      ],
      hint: 'Zhukov: West Kiev and the Dnieper line are given up in August, the pocket is three-tenths of the real, and the freed armies stand in front of Kleist (no Kremenchug thrust, a slower drive east) and of Guderian (the Centre pays the full flank cost in September–October). Budyonny: the line is held to mid-September as in reality and then abandoned; Kleist is already across at Kremenchug, half the armies get away, and he drives east with his whole group. Either way the armies that got away then stand on the Psel and the Donets before Kharkov, for a calibrated 25 days of German effort under Zhukov (uncertain by two-fifths) and half that under Budyonny, stretched by the mud; a stand that lasts into December holds through the winter, and Kharkov falls only when Blue passes it. Guderian turns south as ordered on 21 August either way; Typhoon keeps its date.'
    },
    {
      k: 'stavka41',
      label: "Stavka's weight in 1941",
      type: 'select',
      opts: [
        ['south', 'the Kiev group of fronts'],
        ['centre', 'before Moscow'],
        ['balanced', 'spread evenly']
      ]
    },
    { k: 'winterLimited', label: 'Soviet choice: stop the winter offensive in January', type: 'check' },
    { grp: 'Soviet choices, 1942' },
    { k: 'noKharkov', label: 'Soviet choice: no Kharkov offensive in May 1942', type: 'check' },
    {
      k: 'stavka42',
      label: "Stavka's weight in 1942",
      type: 'select',
      opts: [
        ['moscow', 'before Moscow'],
        ['south', 'the south'],
        ['balanced', 'spread evenly']
      ],
      hint: 'In reality the Stavka expected the 1942 blow at Moscow and kept its reserves there, which is why Blue broke through.'
    },
    {
      k: 'moscowDef',
      label: 'Moscow defences in 1942 slow the attack by',
      type: 'range',
      min: 0.3,
      max: 0.9,
      step: 0.01,
      fmt: fmtP,
      hint: 'At the default 65% the real 1942 German army would take Moscow about half the time. Kursk-like defences are about 80%.'
    },
    { grp: 'German army and supply' },
    { k: 'gMen', label: 'German men in the east', type: 'range', min: 3300, max: 4300, step: 50, fmt: fmtM },
    {
      k: 'gTanks',
      label: 'German tanks at the start',
      type: 'range',
      min: 3600,
      max: 4400,
      step: 50,
      fmt: v => k(v)
    },
    {
      k: 'gAirX',
      label: 'Luftwaffe in the east',
      type: 'range',
      min: 1,
      max: 2,
      step: 0.05,
      fmt: fmtX,
      hint: 'Aircraft sent east. Their effect grows as the 0.6 power of their number while the front is moving (June–Sept. 1941, July–Aug. 1942: the airfields lag the panzers; ×1.5 counts as ×1.28) and as the 0.85 power when it stands (sieges, the winter; ×1.5 counts as ×1.41), since forward airfields, fuel transport and ground crews set the sortie rate, not airframes.'
    },
    {
      k: 'gProdX',
      label: 'German tank output for the east',
      type: 'range',
      min: 1,
      max: 1.7,
      step: 0.05,
      fmt: fmtX
    },
    { k: 'gReplX', label: 'German replacements', type: 'range', min: 1, max: 1.5, step: 0.05, fmt: fmtX },
    {
      k: 'lorries',
      label: 'Lorries at the front, net of what the extra divisions use',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: fmtX,
      hint: 'The supply reach beyond the railheads. The premise adds about a fifth more lorries, but the extra divisions and aircraft use most of them; the scenario keeps a tenth. At a fifth, Moscow falls in October 1941 in most runs.'
    },
    {
      k: 'fuel',
      label: 'Fuel at the front in 1941, net',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: fmtX,
      hint: 'Fuel at the front in 1941, relative to the real, net of what the extra divisions and aircraft use. In 1941 the limit at the front was the railways and the lorry columns rather than the oil in the Reich, so a year of free trade adds little: the scenario has 1.05. In the supply reach fuel counts for less than lorries (to the 0.3 power, lorries to the 0.5).'
    },
    {
      k: 'fuel42',
      label: 'Fuel at the front in 1942, net',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: fmtX,
      hint: "Fuel at the front in 1942, relative to the real, net. By 1942 the real shortage was absolute: the Reich's stocks had been run down to the working minimum by the end of 1941, its use of motor fuel fell by a sixth, and Army Group A was repeatedly held up for want of petrol in the Caucasus. Trading freely overseas, the scenario's Germany escapes most of that: 1.2 restores the consumption of 1941 (2.5 million tons of motor gasoline against 2.1 million in 1942); the single railway through Rostov is the reason for no more. How much of the gain reaches the front is uncertain (foreign exchange, tankers, the railways east): in each run the gain over 1941's setting (or over the real, if 1941's is below it) is multiplied by a factor drawn between 0.4 and 1.6, so the scenario's 1.2 means 1.11 to 1.29. It tells mostly in the Caucasus: the 1942 attack on Moscow is a set-piece battle that fuel does not decide."
    },
    {
      k: 'railX',
      label: 'Railhead conversion rate',
      type: 'range',
      min: 0.8,
      max: 1.3,
      step: 0.05,
      fmt: fmtX
    },
    {
      k: 'supplyLimit',
      label: 'Supply limits the advance',
      type: 'check',
      hint: 'Off: the spearheads go as far as their pace allows.'
    },
    { grp: 'German plan, 1941' },
    {
      k: 'kievDiversion',
      label: "The Centre's panzers go south to Kiev in August 1941",
      type: 'check',
      hint: 'As in reality. Off: Typhoon opens two to four weeks earlier (the Centre needed the rest of the time to recover anyway), the Kiev pocket is far smaller, and part of the Centre covers the uncovered southern flank. Typhoon otherwise opens at the real date, brought forward by part of an earlier Smolensk.'
    },
    {
      k: 'moscowKm',
      label: 'Moscow falls once the Centre is this far beyond the real halt',
      type: 'range',
      min: 1040,
      max: 1200,
      step: 10,
      fmt: v => v - 1000 + (lang === 'ru' ? ' км' : ' km'),
      hint: 'An assumption: 80 km is an envelopment of the city. The real halt was about 30 km from the Kremlin.'
    },
    { grp: 'German plan, 1942' },
    {
      k: 'plan42',
      label: 'German plan for 1942',
      type: 'select',
      opts: [
        ['blue', 'the south only: Blue'],
        ['moscowBlue', 'Moscow first, then the south'],
        ['moscow', 'Moscow only']
      ],
      hint: "Moscow only: the whole striking power on one axis (the set-piece attack 1.15 × stronger, allowed to run a third longer before it is spent), no Blue, no Stalingrad, no Caucasus, and once the attack is over the Stavka's reserves counter-attack the salient through the summer and autumn (Rzhev on a larger scale: the front does not go quiet); the November counter-offensive then strikes the German-held flanks of the Moscow salient instead of the Romanians on the Don. The Stavka, which kept its reserves before Moscow all year in reality, meets the blow where it stood."
    },
    {
      k: 'blueStart',
      label: 'Southern offensive (Blue) opens',
      type: 'select',
      opts: [
        ['1942-06', 'June 1942'],
        ['1942-07', 'July 1942']
      ],
      hint: 'Under the two-step plan Blue cannot open until the Moscow attack is over and its panzer corps have come south, whatever the month set here.'
    },
    {
      k: 'caucShare',
      label: "Share of the south's supply given to the Caucasus",
      type: 'range',
      min: 0.5,
      max: 1,
      step: 0.05,
      fmt: fmtP,
      hint: 'Directive No. 45 split the effort between Stalingrad and the Caucasus; in reality about three-quarters of the reach went to the Caucasus. More reaches Grozny sooner and starves Stalingrad; once the city falls the whole of the south is free for the Caucasus.'
    }
  ];
  let L = Object.assign({}, M.LEVERS_SCEN);
  const list = document.getElementById('leverList');
  const REALV = M.LEVERS_REAL;
  const lvFmt = (d, v) =>
    d.type === 'stops'
      ? stopIdx() >= 0
        ? t(STOPS[stopIdx()][0])
        : t('Custom')
      : d.type === 'check'
        ? v
          ? t('on')
          : t('off')
        : d.type === 'select'
          ? t((d.opts.find(o => o[0] === String(v)) || [v, String(v)])[1])
          : d.fmt
            ? d.fmt(v)
            : String(v);
  const differs = d => {
    if (d.type === 'stops')
      return LINE_KEYS.some(kx => Math.abs((+L['ln_' + kx] || 0) - (+REALV['ln_' + kx] || 0)) > 1e-9);
    const a = L[d.k],
      b = REALV[d.k];
    if (d.type === 'check') return !!a !== !!b;
    if (d.type === 'select') return String(a) !== String(b);
    return Math.abs(+a - +b) > 1e-9;
  };
  const lvLabel = d => t(d.label).replace(/^(Soviet choice: |Советский выбор: )/, '');

  let subOpen = false;

  function buildLevers() {
    list.innerHTML = '';
    let det = null,
      body = null,
      outer = null;
    for (const d of LEVERS) {
      if (d.sub) {
        const sd = document.createElement('details');
        sd.className = 'subd';
        sd.open = subOpen;
        sd.innerHTML = `<summary>${t(d.sub)}</summary>`;
        const sb = document.createElement('div');
        sd.appendChild(sb);
        sd.addEventListener('toggle', () => {
          subOpen = sd.open;
        });
        body.appendChild(sd);
        outer = body;
        body = sb;
        continue;
      }
      if (d.subEnd) {
        body = outer;
        continue;
      }
      if (d.grp) {
        det = document.createElement('details');
        det.className = 'grpd';
        det.open = true;
        det.dataset.grp = d.grp;
        det.innerHTML = `<summary><span class="grp">${t(d.grp)}</span><span class="cnt" id="cnt_${d.grp.replace(/\W+/g, '_')}"></span></summary>`;
        body = document.createElement('div');
        det.appendChild(body);
        list.appendChild(det);
        continue;
      }
      const w = document.createElement('div');
      w.className = 'lv' + (d.type === 'check' ? ' check' : '');
      w.id = 'w_' + d.k;
      const id = 'lv_' + d.k;
      const q = d.hint
        ? `<button type="button" class="q" aria-label="${t('About this lever')}" data-k="${d.k}">?</button>`
        : '';
      if (d.type === 'check')
        w.innerHTML = `<label for="${id}"><input type="checkbox" id="${id}"> ${lvLabel(d)}</label>${q}`;
      else if (d.type === 'select')
        w.innerHTML = `<label for="${id}">${lvLabel(d)}${q}</label><select id="${id}">${d.opts.map(o => `<option value="${o[0]}">${t(o[1])}</option>`).join('')}</select>`;
      else if (d.type === 'stops')
        w.innerHTML = `<label for="${id}"><span>${lvLabel(d)}${q}</span><output id="${id}_o"></output></label><input type="range" id="${id}" min="0" max="${STOPS.length - 1}" step="1"><div class="ticks">${STOPS.map((s, i) => `<span data-i="${i}">${t(s[0])}</span>`).join('')}</div>`;
      else
        w.innerHTML = `<label for="${id}"><span>${lvLabel(d)}${q}</span><output id="${id}_o"></output></label><input type="range" id="${id}" min="${d.min}" max="${d.max}" step="${d.step}"><div class="real" id="${id}_r"></div>`;
      if (d.hint)
        w.insertAdjacentHTML('beforeend', `<div class="hint" id="${id}_h" hidden>${t(d.hint)}</div>`);
      body.appendChild(w);
      const el = w.querySelector('#' + id);
      if (d.type === 'stops') {
        const setStop = i => {
          if (stopIdx() === i) return;
          const v = STOPS[i][1];
          for (const kx of LINE_KEYS) L['ln_' + kx] = v[kx];
          L.label = 'Custom';
          setPreset(null);
          syncLevers();
          schedule();
        };
        el.addEventListener('input', () => setStop(+el.value));
        for (const sp of w.querySelectorAll('.ticks span'))
          sp.addEventListener('click', () => {
            el.value = sp.dataset.i;
            setStop(+sp.dataset.i);
          });
      } else
        el.addEventListener('input', () => {
          L[d.k] = d.type === 'check' ? el.checked : d.type === 'select' ? el.value : +el.value;
          if (d.fmt) document.getElementById(id + '_o').textContent = d.fmt(L[d.k]);
          L.label = 'Custom';
          setPreset(null);
          markChanged();
          schedule();
        });
      const qb = w.querySelector('.q');
      if (qb)
        qb.addEventListener('click', () => {
          const h = document.getElementById(id + '_h');
          h.hidden = !h.hidden;
          qb.classList.toggle('on', !h.hidden);
        });
    }
    markChanged();
  }
  function markChanged() {
    const only = L.plan42 === 'moscow',
      blueOnly = L.plan42 === 'blue';

    for (const [kk, hide] of [
      ['blueStart', only],
      ['caucShare', only],
      ['moscowDef', blueOnly],
      ['ln_dnieperS', !!L.kievWithdraw && L.kievWithdraw !== 'none']
    ]) {
      const w = document.getElementById('w_' + kk);
      if (w) w.hidden = hide;
    }
    const chg = [];
    const counts = {};
    let grp = null;
    const si = stopIdx();
    {
      const el = document.getElementById('lv_linesStop');
      if (el) {
        if (si >= 0) el.value = si;
        el.classList.toggle('custom', si < 0);
        document.getElementById('lv_linesStop_o').textContent = si >= 0 ? t(STOPS[si][0]) : t('Custom');
        for (const sp of document.querySelectorAll('#w_linesStop .ticks span'))
          sp.classList.toggle('on', +sp.dataset.i === si);
      }
    }
    for (const d of LEVERS) {
      if (d.grp) {
        grp = d.grp;
        counts[grp] = 0;
        continue;
      }
      if (!d.k) continue;
      const w = document.getElementById('w_' + d.k);
      const df = differs(d) && !w.hidden;
      w.classList.toggle('chg', df);
      if (df && !(/^ln_/.test(d.k) && si >= 0)) {
        counts[grp]++;
        chg.push(
          `<span class="pill" data-k="${d.k}"><b>${lvLabel(d)}</b> ${lvFmt(d, L[d.k])} <i>${tf('reality {v}', { v: d.type === 'stops' ? t(STOPS[0][0]) : lvFmt(d, REALV[d.k]) })}</i></span>`
        );
      }
      if (d.type === 'range') {
        const r = document.getElementById('lv_' + d.k + '_r');
        r.textContent = df ? tf('reality {v}', { v: lvFmt(d, REALV[d.k]) }) : '';
      }
    }
    for (const g in counts) {
      const c = document.getElementById('cnt_' + g.replace(/\W+/g, '_'));
      if (c) c.textContent = counts[g] ? tf('{n} changed', { n: counts[g] }) : '';
    }
    const st = document.getElementById('changed');
    st.innerHTML = chg.length
      ? `<details${chg.length <= 4 ? ' open' : ''}><summary class="chgh">${t('Changed from reality')} · ${chg.length}</summary><div>${chg.join('')}</div></details>`
      : `<div class="chgh">${t('As in reality')}</div>`;
  }
  function syncLevers() {
    for (const d of LEVERS) {
      if (!d.k || d.type === 'stops') continue;
      const el = document.getElementById('lv_' + d.k);
      if (d.type === 'check') el.checked = !!L[d.k];
      else el.value = L[d.k];
      if (d.fmt) document.getElementById('lv_' + d.k + '_o').textContent = d.fmt(L[d.k]);
    }
    markChanged();
  }
  function setPreset(w) {
    document.getElementById('pScen').classList.toggle('on', w === 'scen');
    document.getElementById('pReal').classList.toggle('on', w === 'real');
  }
  document.getElementById('pScen').onclick = () => {
    L = Object.assign({}, M.LEVERS_SCEN);
    syncLevers();
    setPreset('scen');
    schedule();
  };
  document.getElementById('pReal').onclick = () => {
    L = Object.assign({}, M.LEVERS_REAL);
    syncLevers();
    setPreset('real');
    schedule();
  };

  const cell = (q, f) =>
    q
      ? `<td class="num">${f(q[1])}<span class="rng">${f(q[0])}–${f(q[2])}</span></td>`
      : '<td class="num">–</td>';
  const dcell = (Q, key) => {
    const q = Q[key],
      sh = Q[key + '#share'] ? Q[key + '#share'][0] : 1;
    if (!q) return '<td class="num">–</td>';
    const sp = Q[key + '#split'];
    if (sp && sp[0] >= 0.2 && sp[0] <= 0.8)
      return `<td class="num">${dts(sp[2])} <span class="flag">${Math.round(sp[0] * 100)}%</span><span class="rng">${dts(sp[1])}–${dts(sp[3])}; ${tf('the rest {d}', { d: dts(sp[4]) })}</span></td>`;
    return `<td class="num">${dts(q[1])}${sh < 0.995 ? ' <span class="flag">' + Math.round(sh * 100) + '%</span>' : ''}<span class="rng">${dts(q[0])}–${dts(q[2])}</span></td>`;
  };
  let timer = null;
  function schedule() {
    clearTimeout(timer);
    document.getElementById('status').textContent = t('Running…');
    timer = setTimeout(render, 60);
  }
  let R = null,
    QLAST = null,
    lastMs = 0;
  function pct(q, key) {
    return Math.round((q[key] ? (key.endsWith('#share') ? q[key][0] : q[key][3]) : 0) * 100) + '%';
  }
  function render() {
    const t0 = performance.now();
    if (!R) R = M.monteCarlo(M.LEVERS_REAL, 200, 1941);
    QLAST = M.monteCarlo(L, N_RUNS, 1941);
    lastMs = Math.round(performance.now() - t0);
    draw();
    computeMV();
  }
  function draw() {
    const Q = QLAST;
    if (!Q) return;
    document.getElementById('status').innerHTML =
      `<b>${t(L.label)}</b> · ${tf('{n} runs in {ms} ms', { n: N_RUNS, ms: lastMs })}`;
    const m41 = Q['moscow.falls1941'][3],
      m42 = Q['moscow.falls1942'][3],
      p41 = Math.round(m41 * 100),
      p42 = Math.round(m42 * 100);
    const mos42 = L.plan42 ? L.plan42 !== 'blue' : !!L.moscow42,
      mosOnly = L.plan42 === 'moscow';
    const later =
      !mos42 && m42 > 0.005 ? tf(' · falls in 1942 without a set attack in {p}%', { p: p42 }) : '';
    const C = [
      [
        t('Moscow, 1941'),
        t(m41 >= 0.5 ? 'Falls' : 'Holds'),
        m41 < 0.005
          ? tf('holds in every run; the front ends December about {km} km short of the city', {
              km: k(Math.max(0, L.moscowKm - Q['end41.depth.C'][1]))
            }) +
            (() => {
              const g = L.moscowKm - Q['end41.depth.C'][1],
                r = M.LEVERS_REAL.moscowKm - R['end41.depth.C'][1];
              return Math.abs(g - r) >= 5 ? tf(' (reality {km} km)', { km: k(Math.max(0, r)) }) : '';
            })() +
            later
          : tf('falls in {p}% of runs, ~{d}; holds through the year in {q}%', {
              p: p41,
              d: dts(Q['moscow.date1941'][1]),
              r: dtr(Q['moscow.date1941'][0], Q['moscow.date1941'][2]),
              q: 100 - p41
            }) + later
      ],
      ...(mos42
        ? [
            m41 > 0.995
              ? [
                  t('Moscow, 1942'),
                  t('Taken in 1941'),
                  t('falls in 1941 in every run, so no attack is needed in 1942')
                ]
              : (() => {
                  const held = 1 - m41,
                    c = m42 / held,
                    spent = Q['moscow.spent'],
                    d = Q['moscow.date1942'];
                  return [
                    t('Moscow, 1942'),
                    t(c >= 0.5 ? 'Falls' : 'Holds'),
                    (m42 < 0.005
                      ? t('the attack never takes the city')
                      : tf('falls in {p}% of runs, ~{d}', { p: p42, d: dts(d[1]), r: dtr(d[0], d[2]) }) +
                        (m41 > 0.05
                          ? tf('; in {c}% of the runs where it held through 1941', { c: Math.round(c * 100) })
                          : '')) +
                      (spent && c < 0.995
                        ? tf(' · the attack is spent short of the city in {p}%, ~{d}', {
                            p: 100 - p41 - p42,
                            d: dts(spent[1])
                          })
                        : '')
                  ];
                })()
          ]
        : []),
      [
        t('Leningrad'),
        Q['events.Shlisselburg'] && Q['events.Shlisselburg#share'][0] >= 0.5
          ? t('Invested')
          : t('Not reached'),
        (Q['events.Shlisselburg']
          ? tf('cut off ~{d}', { d: dts(Q['events.Shlisselburg'][1]) }) +
            (Q['events.Shlisselburg#share'][0] < 0.995
              ? ' (' + pct(Q, 'events.Shlisselburg#share') + ')'
              : '')
          : t('the Luga Line holds through the year')) +
          (Q['events.Tikhvin']
            ? tf(' · Tikhvin taken ~{d} ({p}), retaken in {q}', {
                d: dts(Q['events.Tikhvin'][1]),
                p: pct(Q, 'events.Tikhvin#share'),
                q: pct(Q, 'leningrad.tikhvinRetaken#share')
              })
            : t(' · Tikhvin not reached')),
        1941
      ],
      [
        t('The south'),
        Q['events.Rostov'] && Q['events.Rostov#share'][0] >= 0.5 && Q['events.Rostov'][1] < '1942'
          ? t('Rostov reached')
          : Q['events.Kharkov'] && Q['events.Kharkov'][1] < '1942'
            ? t('Kharkov taken')
            : Q['end41.depth.S'][1] < 420
              ? t('Held west of the Dnieper')
              : Q['end41.depth.S'][1] < 560
                ? t('Held on the Dnieper')
                : Q['end41.depth.S'][1] < 700
                  ? t('Held short of Kharkov')
                  : t('Held on the Donets'),
        tf('Kiev {a} · Kharkov {b} · Rostov {c}', {
          a: Q['events.Kiev'] ? dts(Q['events.Kiev'][1]) : '–',
          b: Q['events.Kharkov'] && Q['events.Kharkov'][1] < '1942' ? dts(Q['events.Kharkov'][1]) : t('held'),
          c:
            Q['events.Rostov'] && Q['events.Rostov'][1] < '1942'
              ? dts(Q['events.Rostov'][1])
              : t('not reached')
        }) + tf(' · front {km} km from the frontier', { km: k(Q['end41.depth.S'][1]) }),
        1941
      ],
      [
        t('Red Army, December 1941'),
        strength(Q['end41.sMen'][1], Q['end41.sTanks'][1], Q['end41.sAir'][1]),
        tf('reality {s}', { s: strength(R['end41.sMen'][1], R['end41.sTanks'][1], R['end41.sAir'][1]) }),
        1941
      ],
      [
        t('German army in the east, December 1941'),
        strength(Q['end41.gMen'][1], Q['end41.gTanks'][1], Q['end41.gAir'][1]),
        tf('reality {s}', { s: strength(R['end41.gMen'][1], R['end41.gTanks'][1], R['end41.gAir'][1]) }),
        1941
      ],
      [
        t('Experience, 1941'),
        tf('Soviet ×{s} · German ×{g}', { s: dec(Q['xp.s41'][1], 2), g: dec(Q['xp.g41'][1], 2) }),
        t(
          "fighting value per man from leaders, seasoned men and learning, as a multiple of the real armies' that year"
        ),
        1941
      ],
      ...(() => {
        const LNM = {
          dvina: ['Dvina', 'N'],
          velikaya: ['Velikaya', 'N'],
          minsk: ['Minsk', 'C'],
          dvinaDnieper: ['Dvina–Dnieper', 'C'],
          dubno: ['Dubno', 'S'],
          stalinLine: ['Stalin Line', 'S'],
          dnieperS: ['Dnieper below Kiev', 'S']
        };
        const LN = LINE_KEYS.filter(
          kx =>
            (+L['ln_' + kx] || 0) > 0 && !(kx === 'dnieperS' && L.kievWithdraw && L.kievWithdraw !== 'none')
        );

        if (!LN.length) return [];
        const dd = kx => {
            const q = Q['lines.' + kx];
            return q ? Math.round(q[1]) : 0;
          },
          ff = kx => (Q['linesFail.' + kx] ? Math.round(Q['linesFail.' + kx][3] * 100) : 0);
        const ax = [
          ['N', 'North'],
          ['C', 'Centre'],
          ['S', 'South']
        ]
          .map(([a, lab]) => [
            lab,
            LN.filter(kx => LNM[kx][1] === a).reduce((s, kx) => s + dd(kx), 0),
            LN.some(kx => LNM[kx][1] === a)
          ])
          .filter(x => x[2]);
        const th = Q['linePool.thin'] ? Q['linePool.thin'][1] : 1;
        return [
          [
            t('Lines held, 1941'),
            ax.map(x => t(x[0]) + ' ' + x[1]).join(' · ') + ' ' + t('days'),
            LN.map(kx => t(LNM[kx][0]) + ' ' + (dd(kx) > 0 ? dd(kx) : '–') + ' (' + ff(kx) + '%)').join(
              ' · '
            ) +
              ' · ' +
              t(
                'days held in the middle run, and in brackets the share of runs in which the line gave way early'
              ) +
              (th < 0.995
                ? ' · ' +
                  tf('the second echelon can man {p} of what these lines need', {
                    p: Math.round(th * 100) + '%'
                  })
                : ''),
            1941
          ]
        ];
      })(),
      [
        t('Leningrad'),
        t(Q['leningrad.falls'][3] >= 0.5 ? 'Capitulates' : 'Holds'),
        Q['leningrad.falls'][3] > 0.005
          ? tf('falls in {p} of runs, ~{d}; Tikhvin retaken in {q}', {
              p: pct(Q, 'leningrad.falls'),
              d: Q['leningrad.date'] ? dts(Q['leningrad.date'][1]) : '–',
              q: pct(Q, 'leningrad.tikhvinRetaken#share')
            })
          : tf('Tikhvin retaken in {p}% of runs; the Ladoga route holds', {
              p: Math.round(Q['leningrad.tikhvinRetaken#share'][0] * 100)
            }),
        1942
      ],
      ...(!L.noKharkov
        ? [
            [
              t('Kharkov, May 1942'),
              t(Q['kharkov42.wins'][3] >= 0.5 ? 'Soviet victory' : 'Barvenkovo'),
              tf(
                "Timoshenko's offensive succeeds in {p} of runs · southern power ratio {r} of the real (needs {n})",
                {
                  p: pct(Q, 'kharkov42.wins'),
                  r: dec(Q['kharkov42.ratio'][1], 2),
                  n:
                    dec(M.K.kharkovX * M.PRIORS.kharkovX[0], 2) +
                    '–' +
                    dec(M.K.kharkovX * M.PRIORS.kharkovX[1], 2)
                }
              )
            ]
          ]
        : []),
      mosOnly
        ? [t('Stalingrad'), t('No offensive'), t('the south stands on the defensive all year')]
        : [
            t('Stalingrad'),
            t(Q['stalingrad.falls'][3] >= 0.5 ? 'Falls' : 'Holds'),
            tf('falls in {p} of runs', { p: pct(Q, 'stalingrad.falls') }) +
              (Q['stalingrad.date'] ? tf(', ~{d}', { d: dts(Q['stalingrad.date'][1]) }) : '') +
              tf(' · Volga reached {d}', {
                d:
                  Q['stalingrad.volga'] && Q['stalingrad.volga#share'][0] >= 0.005
                    ? dts(Q['stalingrad.volga'][1]) +
                      (Q['stalingrad.volga#share'][0] < 0.995
                        ? ' (' + pct(Q, 'stalingrad.volga#share') + ')'
                        : '')
                    : t('never')
              }) +
              (Q['events.Astrakhan']
                ? tf(' · Astrakhan taken in {p} of runs, ~{d}', {
                    p: pct(Q, 'events.Astrakhan#share'),
                    d: dts(Q['events.Astrakhan'][1])
                  })
                : '')
          ],
      [
        t('Caucasus'),
        tf('{km} km beyond Rostov', { km: k(Q['caucasus.depth'][1]) }),
        tf('Maikop {a} · Grozny {b} · Derbent {c}', {
          a: Q['caucasus.maikop']
            ? dts(Q['caucasus.maikop'][1]) +
              (Q['caucasus.maikop#share'][0] < 0.995 ? ' (' + pct(Q, 'caucasus.maikop#share') + ')' : '')
            : '–',
          b: Q['events.Grozny']
            ? dts(Q['events.Grozny'][1]) +
              (Q['events.Grozny#share'][0] < 0.995 ? ' (' + pct(Q, 'events.Grozny#share') + ')' : '')
            : '–',
          c: Q['events.Derbent']
            ? dts(Q['events.Derbent'][1]) +
              (Q['events.Derbent#share'][0] < 0.995 ? ' (' + pct(Q, 'events.Derbent#share') + ')' : '')
            : '–'
        }) +
          (Q['events.Baku'] && Q['events.Baku#share'][0] >= 0.005
            ? tf(' · Baku {d} ({p})', { d: dts(Q['events.Baku'][1]), p: pct(Q, 'events.Baku#share') })
            : Q['events.Grozny']
              ? t(' · Baku not reached in 1942')
              : '')
      ],
      [
        t(mosOnly ? 'November counter-offensive (Moscow salient)' : 'November counter-offensive'),
        t(Q['uranus.breakthrough'][3] >= 0.5 ? 'Breaks through' : 'Fails'),
        (mosOnly ? t('against the German-held flanks of the salient, Mars on a larger scale · ') : '') +
          tf('success in {p} of runs · Soviet reserve power against the German flank {r} (reality {q})', {
            p: pct(Q, 'uranus.breakthrough'),
            r: dec(Q['uranus.ratio'][1], 2),
            q: dec(R['uranus.ratio'][1], 2)
          })
      ],
      [
        t('Losses, 1941'),
        `${men(Q['y41.sCas'][1])} : ${kk(Q['y41.gCas'][1])}`,
        tf('Soviet : German, {r} to 1 (reality {s} : {g}) · prisoners {p}', {
          r: dec(Q['y41.ratio'][1], 1),
          s: men(R['y41.sCas'][1]),
          g: kk(R['y41.gCas'][1]),
          p: men(Q['y41.pris'][1])
        })
      ],
      [
        t('Red Army, end of 1942'),
        strength(Q['end42.sMen'][1], Q['end42.sTanks'][1], Q['end42.sAir'][1]),
        tf('reality {s} · production base {p}% of the real', {
          s: strength(R['end42.sMen'][1], R['end42.sTanks'][1], R['end42.sAir'][1]),
          p: Math.round((Q['end42.ind'][1] / R['end42.ind'][1]) * 100)
        })
      ],
      [
        t('German army in the east, end of 1942'),
        strength(Q['end42.gMen'][1], Q['end42.gTanks'][1], Q['end42.gAir'][1]),
        tf('reality {s}', { s: strength(R['end42.gMen'][1], R['end42.gTanks'][1], R['end42.gAir'][1]) })
      ],
      [
        t('Experience, 1942'),
        tf('Soviet ×{s} · German ×{g}', { s: dec(Q['xp.s42'][1], 2), g: dec(Q['xp.g42'][1], 2) }),
        t(
          "fighting value per man from leaders, seasoned men and learning, as a multiple of the real armies' that year"
        ),
        1942
      ],
      [
        t('Losses, 1942'),
        `${men(Q['y42.sCas'][1])} : ${kk(Q['y42.gCas'][1])}`,
        tf('{r} to 1 (reality {s} : {g}) · prisoners {p}', {
          r: dec(Q['y42.ratio'][1], 1),
          s: men(R['y42.sCas'][1]),
          g: kk(R['y42.gCas'][1]),
          p: men(Q['y42.pris'][1])
        })
      ]
    ];
    const yearOf = c => c[3] || (/1941/.test(c[0]) ? 1941 : 1942);
    const row = c =>
      `<div class="row"><div class="k">${c[0].replace(/, (May |май |мая )?(1941|1942|1943)$/, (m, a) => (a ? ', ' + a.trim() : '')).replace(/, (December|end of|декабрь|конец) 194\d$/, '')}</div><div class="v">${c[1]}</div><div class="r">${c[2]}</div></div>`;
    document.getElementById('cards').innerHTML = [1941, 1942]
      .map(
        y =>
          `<div class="ycard"><h3>${y}</h3>${C.filter(c => yearOf(c) === y)
            .map(row)
            .join('')}</div>`
      )
      .join('');
    frontChart(Q);

    const EV = [
      ['Minsk', 'events.Minsk', '12 June'],
      ['Smolensk', 'events.Smolensk', '3 July'],
      ['Typhoon opens', 'events.Typhoon', '16 Sept.'],
      ['Shlisselburg: Leningrad cut off', 'events.Shlisselburg', '10 Aug.'],
      ['Kiev', 'events.Kiev', '29 Aug.'],
      ['Vyazma', 'events.Vyazma', ''],
      ['Kharkov', 'events.Kharkov', '9 Oct.'],
      ['Rostov', 'events.Rostov', '2 Nov.'],
      ['Tikhvin', 'events.Tikhvin', 'Nov.'],
      ['Tikhvin retaken', 'leningrad.tikhvinRetaken', ''],
      ['Leningrad capitulates', 'leningrad.date', '2 Feb. 1942'],
      ['Moscow falls', 'moscow.date', '26 June 1942'],
      ['Moscow offensive of 1942 spent', 'moscow.spent', ''],
      ['Voronezh', 'events.Voronezh', '10 July 1942'],
      ['The Volga reached', 'stalingrad.volga', '27 Aug. 1942'],
      ['Stalingrad falls', 'stalingrad.date', '14 Oct. 1942'],
      ['Astrakhan', 'events.Astrakhan', '5 Nov. 1942'],
      ['Maikop', 'caucasus.maikop', '11 Aug. 1942'],
      ['Grozny', 'caucasus.grozny', '24 Sept. 1942'],
      ['Derbent', 'events.Derbent', 'Nov. 1942'],
      ['Baku', 'caucasus.baku', '']
    ];
    let h = `<thead><tr><th></th><th>${t('Reality')}</th><th>${t('Model')}</th></tr></thead><tbody>`;
    for (const [lab, key] of EV)
      h += `<tr><td>${t(lab)}</td><td class="num">${R[key] && !(R[key + '#share'] && R[key + '#share'][0] < 0.5) ? dts(R[key][1]) : '–'}</td>${dcell(Q, key)}</tr>`;
    document.getElementById('tEvents').innerHTML = h + '</tbody>';

    const ratio = v => dec(v, 1) + ' : 1';
    const rows = [
      ['1941 (from the invasion)'],
      ['Soviet casualties (k)', 'y41.sCas', k],
      ['… of which prisoners (k)', 'y41.pris', k],
      ['German casualties (k)', 'y41.gCas', k],
      ['Ratio', 'y41.ratio', ratio],
      ['Soviet tanks lost', 'y41.sTl', k],
      ['German tanks lost', 'y41.gTl', k],
      ['Soviet aircraft lost', 'y41.sAl', k],
      ['German aircraft lost', 'y41.gAl', k],
      ['1942'],
      ['Soviet casualties (k)', 'y42.sCas', k],
      ['… of which prisoners (k)', 'y42.pris', k],
      ['German casualties (k)', 'y42.gCas', k],
      ['Ratio', 'y42.ratio', ratio],
      ['Soviet tanks lost', 'y42.sTl', k],
      ['German tanks lost', 'y42.gTl', k],
      ['Soviet aircraft lost', 'y42.sAl', k],
      ['German aircraft lost', 'y42.gAl', k],
      ['Strengths'],
      ['Soviet field forces, Dec. 1941 (k)', 'end41.sMen', k],
      ['Soviet tanks, Dec. 1941', 'end41.sTanks', k],
      ['German men in the east, Dec. 1941 (k)', 'end41.gMen', k],
      ['Soviet field forces, May 1942 (k)', 'may42.sMen', k],
      ['Soviet tanks, May 1942', 'may42.sTanks', k],
      ['German men in the east, May 1942 (k)', 'may42.gMen', k],
      ['German tanks in the east, May 1942', 'may42.gTanks', k],
      ['Luftwaffe in the east, May 1942', 'may42.gAir', k],
      ['Soviet field forces, Dec. 1942 (k)', 'end42.sMen', k],
      ['Soviet tanks, Dec. 1942', 'end42.sTanks', k],
      ['German men in the east, Dec. 1942 (k)', 'end42.gMen', k],
      ['German tanks in the east, Dec. 1942', 'end42.gTanks', k]
    ];
    h = `<thead><tr><th></th><th>${t('Reality')}</th><th>${t('Model')}</th><th>${t('Change')}</th></tr></thead><tbody>`;
    for (const r of rows) {
      if (r.length === 1) {
        h += `<tr class="sep"><td colspan="4"><b>${t(r[0])}</b></td></tr>`;
        continue;
      }
      const [lab, key, f] = r;
      const q = Q[key],
        rv = R[key][1];
      const ch = q && Math.abs(rv) >= 50 ? (q[1] / rv - 1) * 100 : NaN;
      h += `<tr><td>${t(lab)}</td><td class="num">${f(rv)}</td>${cell(q, f)}<td class="num">${Number.isFinite(ch) ? (ch >= 0 ? '+' : '') + ch.toFixed(0) + '%' : ''}</td></tr>`;
    }
    document.getElementById('tLoss').innerHTML = h + '</tbody>';
  }

  const tip = document.getElementById('tip');
  function showTip(e, html) {
    tip.innerHTML = html;
    tip.style.opacity = 1;
    tip.style.left = Math.min(e.clientX + 14, innerWidth - 310) + 'px';
    tip.style.top = e.clientY + 14 + 'px';
  }
  function hideTip() {
    tip.style.opacity = 0;
  }
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const [a, v] of Object.entries(attrs)) e.setAttribute(a, v);
    if (parent) parent.appendChild(e);
    return e;
  }
  let QCUR = null,
    mIdx = 6,
    playing = null;
  function frontChart(Q) {
    QCUR = Q;
    roads();
  }
  const ROADS = [
    ['N', 'North', 1000],
    ['C', 'Centre', 1200],
    ['S', 'South', 1800]
  ];
  const NM = M.MONTHS.length,
    TOTALM = NM;

  function roads() {
    if (!QCUR) return;
    const Q = QCUR,
      i = mIdx,
      m = M.MONTHS[i],
      mk = x => `months.${i}.${x}`;
    document.getElementById('mLabel').textContent = monthLabel(m);
    const svg = document.getElementById('roads');
    svg.innerHTML = '';
    const W = 760,
      l = 110,
      r = 24,
      rowH = 78,
      top = 10,
      caucH = 70,
      H = top + ROADS.length * rowH + caucH + 10;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const scale = 1800,
      X = km => l + (km / scale) * (W - l - r);

    const arrowBar = (x0, x1, y) => {
      const tipX = Math.max(x0 + 12, x1),
        base = tipX - 11;
      el('rect', { x: x0, y: y - 5, width: Math.max(1, base - x0 + 1), height: 10, fill: 'var(--ger)' }, svg);
      el('polygon', { points: `${base},${y - 9} ${tipX},${y} ${base},${y + 9}`, fill: 'var(--ger)' }, svg);
    };
    const realArrow = (x1, y) =>
      el(
        'polygon',
        {
          points: `${x1 - 13},${y - 8} ${x1},${y} ${x1 - 13},${y + 8}`,
          fill: 'var(--panel)',
          stroke: 'var(--sov)',
          'stroke-width': 2.5,
          'stroke-linejoin': 'round',
          opacity: 0.5
        },
        svg
      );

    const townLabel = (x, y, above, name, mk) => {
      const tx = el(
        'text',
        { x, y: above ? y - 25 : y + 22, 'text-anchor': 'middle', style: 'font-size:10px' },
        svg
      );
      tx.textContent = t(name);
      const td = el(
        'text',
        {
          x,
          y: above ? y - 14 : y + 33,
          'text-anchor': 'middle',
          style: 'font-size:9px',
          fill: 'var(--muted)'
        },
        svg
      );
      td.textContent = tf('{km} km', { km: k(mk) });
    };
    const bar = (y, a, km, lo, hi, real, miles, label) => {
      const tl = el('text', { x: 0, y: y + 4, class: 'lab' }, svg);
      tl.textContent = t(label);
      el(
        'line',
        { x1: X(0), x2: X(miles[miles.length - 1][1] + 80), y1: y, y2: y, class: 'axis', 'stroke-width': 3 },
        svg
      );
      miles.forEach(([name, mk], j) => {
        el(
          'line',
          { x1: X(mk), x2: X(mk), y1: y - 9, y2: y + 9, stroke: 'var(--muted)', 'stroke-width': 1 },
          svg
        );
        townLabel(X(mk), y, j % 2 === 1, name, mk);
      });
      const f0 = el('text', { x: X(0), y: y - 16, 'text-anchor': 'middle', style: 'font-size:10px' }, svg);
      f0.textContent = t('frontier');
      if (hi > lo)
        el(
          'rect',
          {
            x: X(lo),
            y: y - 7,
            width: Math.max(1, X(hi) - X(lo)),
            height: 14,
            fill: 'var(--band-ger)',
            stroke: 'var(--ger)',
            'stroke-width': 0.5
          },
          svg
        );
      arrowBar(X(0), X(km), y);
      realArrow(X(real), y);
      const hit = el('rect', { x: 0, y: y - 30, width: W, height: 56, fill: 'transparent' }, svg);
      hit.addEventListener('mousemove', e =>
        showTip(
          e,
          `<b>${t(label)}, ${monthLabel(m)}</b><br>${tf('Model {km} km ({lo}–{hi})', { km: k(km), lo: k(lo), hi: k(hi) })}<br>${tf('Reality {km} km', { km: k(real) })}`
        )
      );
      hit.addEventListener('mouseleave', hideTip);
    };
    ROADS.forEach(([a, label], ri) => {
      const q = Q[mk(`depth.${a}`)],
        re = R[mk(`depth.${a}`)][1];
      bar(top + 28 + ri * rowH, a, q[1], q[0], q[2], re, M.MILES[a], label);
    });

    const y = top + 28 + ROADS.length * rowH,
      q = Q[mk('cauc')],
      re = R[mk('cauc')][1];
    const off = 1000;
    const tl = el('text', { x: 0, y: y + 4, class: 'lab' }, svg);
    tl.textContent = t('Caucasus, from Rostov');
    el('line', { x1: X(off), x2: X(off + 1080), y1: y, y2: y, class: 'axis', 'stroke-width': 3 }, svg);
    el(
      'line',
      { x1: X(off), x2: X(off), y1: y - rowH + 20, y2: y, stroke: 'var(--rule)', 'stroke-dasharray': '3 3' },
      svg
    );
    M.CAUC.forEach(([name, mk], j) => {
      el('line', { x1: X(off + mk), x2: X(off + mk), y1: y - 9, y2: y + 9, stroke: 'var(--muted)' }, svg);
      townLabel(X(off + mk), y, j % 2 === 1, name, mk);
    });
    if (q[2] > q[0])
      el(
        'rect',
        {
          x: X(off + q[0]),
          y: y - 7,
          width: Math.max(1, X(off + q[2]) - X(off + q[0])),
          height: 14,
          fill: 'var(--band-ger)',
          stroke: 'var(--ger)',
          'stroke-width': 0.5
        },
        svg
      );
    if (q[1] > 0) arrowBar(X(off), X(off + q[1]), y);
    if (re > 0) realArrow(X(off + re), y);
  }
  document.getElementById('mSlider').addEventListener('input', e => {
    mIdx = +e.target.value;
    roads();
  });
  document.getElementById('mPlay').onclick = () => {
    const b = document.getElementById('mPlay');
    if (playing) {
      clearInterval(playing);
      playing = null;
      b.textContent = t('Play');
      return;
    }
    mIdx = 0;
    b.textContent = t('Stop');
    playing = setInterval(() => {
      mIdx = (mIdx + 1) % TOTALM;
      document.getElementById('mSlider').value = mIdx;
      roads();
      if (mIdx === TOTALM - 1) {
        clearInterval(playing);
        playing = null;
        b.textContent = t('Play');
      }
    }, 700);
  };
  const pcts = v => v.toFixed(0) + '%';
  const METRICS = [
    [
      'm41',
      'Moscow falls in 1941 (% of runs)',
      'moscow.falls1941',
      o => o.moscow.falls1941 * 100,
      pcts,
      true
    ],
    [
      'm42',
      'Moscow falls in 1942 (% of runs)',
      'moscow.falls1942',
      o => o.moscow.falls1942 * 100,
      pcts,
      true
    ],
    ['len', 'Leningrad capitulates (% of runs)', 'leningrad.falls', o => o.leningrad.falls * 100, pcts, true],
    ['stal', 'Stalingrad falls (% of runs)', 'stalingrad.falls', o => o.stalingrad.falls * 100, pcts, true],
    [
      'ur',
      'November counter-offensive breaks through (% of runs)',
      'uranus.breakthrough',
      o => o.uranus.breakthrough * 100,
      pcts,
      true
    ],
    ['r41', 'Casualty ratio, 1941', 'y41.ratio', o => o.y41.ratio, v => dec(v, 2)],
    ['p41', 'Prisoners, 1941 (k)', 'y41.pris', o => o.y41.pris, k],
    ['c41', 'Depth on the Moscow axis, Dec. 1941 (km)', 'end41.depth.C', o => o.end41.depth.C, k],
    ['s41', 'Depth in the south, Dec. 1941 (km)', 'end41.depth.S', o => o.end41.depth.S, k],
    ['s42', 'Soviet field forces, Dec. 1942 (k)', 'end42.sMen', o => o.end42.sMen, k],
    ['cau', 'Caucasus, km beyond Rostov, Dec. 1942', 'caucasus.depth', o => o.caucasus.depth, k]
  ];
  const qv = (q, m) => (m[5] ? q[m[2]][3] * 100 : q[m[2]][1]);
  const mvSel = document.getElementById('mvMetric');
  function fillMetrics() {
    const v = mvSel.value || 'm42';
    mvSel.innerHTML = '';
    for (const m of METRICS)
      mvSel.insertAdjacentHTML('beforeend', `<option value="${m[0]}">${t(m[1])}</option>`);
    mvSel.value = v;
  }
  fillMetrics();
  mvSel.onchange = drawMV;
  const PL = {
    mudOct: 'October mud',
    mudNov: 'November mud and frost',
    thaw: 'Spring thaw',
    reserveE: 'Weight of the Stavka’s allocation',
    alpha: 'Force ratio and the pace in open country',
    alphaSet: 'Force ratio in a set-piece attack',
    railE: 'Railhead rate and the rail lever',
    lorryE: 'Lorry reach and the supply levers',
    pocketE: 'Pockets: sealing, posture, leakage',
    exchD: 'Soviet losses and German power',
    gExchD: 'German losses and Soviet power',
    alertPace: 'Alert: slower first 40 days',
    alertLeak: 'Alert: leakier pockets',
    alertAir: 'Alert: aircraft saved on the ground',
    alertSummer: 'Alert: after the first 40 days, to October',
    railTime: 'Railheads helped by the earlier start',
    winterD: 'Winter regain and the strength ratio',
    defX: 'Strength of the Moscow defences',
    stalX: 'Pressure needed at Stalingrad',
    uranusX: 'Reserve ratio needed in November',
    culm: 'Months before the Moscow attack is spent',
    blueRecover: 'Weeks to refit for Blue after a failed Moscow attack',
    blueWear: 'Blue’s loss of strength after a failed Moscow attack',
    luga: 'Length of the Luga battle',
    lugaRes: 'The Luga battle and Soviet strength',
    hub: 'Moscow as the railway hub: reserves moved between theatres',
    astr: 'Pace of the dash for Astrakhan',
    steppeNov: 'November on the steppe: reach and pace left',
    keep: 'An earlier Smolensk brings Typhoon forward',
    kievDelay: 'Weeks gained without the Kiev diversion',
    kharkovX: 'Margin needed for a Soviet victory at Kharkov, May 1942',
    khDelay: 'Weeks a lost Kharkov battle delays Blue',
    kievWd: 'Pace against the withdrawn South-Western Front',
    donets: 'The Psel–Donets stand before Kharkov',
    flankCost: 'Strength held back for the open southern flank',
    tikhvin: 'Ratio needed to retake Tikhvin',
    siege: 'Months Leningrad holds after Tikhvin',
    mosRes: 'Moscow defences and the Soviet reserves'
  };
  Object.assign(PL, {
    lineE: 'Held lines: how long they hold',
    oil42: 'Oil of 1942: how much reaches the front'
  });
  Object.assign(PL, {
    xpLead: 'Experience: weight of leaders',
    xpSea: 'Experience: weight of seasoned men',
    xpInst: "Experience: weight of the army's learning"
  });
  const MV = { ver: 0, fixed: null, steps: [], base: null, sens: {}, nSteps: 0 };
  const sameLevers = (a, b) => Object.keys(b).every(kx => kx === 'label' || a[kx] === b[kx]);
  function computeMV() {
    const ver = ++MV.ver,
      Lc = Object.assign({}, L),
      st = document.getElementById('mvStatus');
    MV.steps = [];
    MV.base = null;
    MV.sens = {};
    const jobs = [];
    if (!MV.fixed || MV.fixed.length < M.STEPS.length) {
      MV.fixed = [];
      let cum = Object.assign({}, M.LEVERS_REAL);
      for (const [lab, ch] of M.STEPS) {
        cum = Object.assign({}, cum, ch);
        const c = cum;
        jobs.push(() => MV.fixed.push([lab, M.monteCarlo(c, 200, 1941), c]));
      }
    }
    const SN = M.STEPS.length;
    jobs.push(() => {
      MV.steps = MV.fixed.slice();
      if (!sameLevers(MV.fixed[SN - 1][2], Lc))
        MV.steps.push(['Your slider changes', M.monteCarlo(Lc, 200, 1941), Lc]);
      MV.nSteps = MV.steps.length;
      drawMV();
    });
    jobs.push(() => {
      MV.base = M.monteCarlo(Lc, 80, 7);
    });
    for (const [kx, v] of Object.entries(M.PRIORS))
      jobs.push(() => {
        MV.sens[kx] = [M.monteCarlo(Lc, 80, 7, { [kx]: v[0] }), M.monteCarlo(Lc, 80, 7, { [kx]: v[1] })];
      });
    const total = jobs.length;
    let i = 0;
    (function step() {
      if (ver !== MV.ver) return;
      if (i >= total) {
        st.textContent = '';
        drawMV();
        return;
      }
      jobs[i++]();
      st.textContent = tf('Computing… {p}%', { p: Math.round((i / total) * 100) });
      setTimeout(step, 0);
    })();
  }
  function drawMV() {
    const m = METRICS.find(x => x[0] === mvSel.value),
      f = m[4],
      sgn = v => {
        const s = f(Math.abs(v));
        return /^0([.,]0+)?%?$/.test(s) ? s : (v >= 0 ? '+' : '−') + s;
      },
      clamp = v => (m[5] ? Math.max(0, Math.min(100, v)) : v);
    const steps = MV.steps;
    const svg = document.getElementById('mv');
    svg.innerHTML = '';
    if (!steps.length) return;
    const vals = steps.map(s => qv(s[1], m)),
      fin = vals[vals.length - 1],
      custom = steps[steps.length - 1][0] === 'Your slider changes';
    let sens = [];
    const done = Object.keys(MV.sens).length === Object.keys(M.PRIORS).length;
    if (MV.base) {
      const b = qv(MV.base, m);
      sens = Object.entries(MV.sens).map(([kx, [lo, hi]]) => ({
        k: kx,
        lo: qv(lo, m) - b,
        hi: qv(hi, m) - b
      }));
      sens.sort(
        (x, y) => Math.max(Math.abs(y.lo), Math.abs(y.hi)) - Math.max(Math.abs(x.lo), Math.abs(x.hi))
      );
      sens = sens
        .filter(r => f(clamp(fin + Math.min(r.lo, r.hi, 0))) !== f(clamp(fin + Math.max(r.lo, r.hi, 0))))
        .slice(0, 8);
    }
    const W = 760,
      lw = 300,
      rw = 90,
      rh = 24,
      top = 22,
      gap = 34;
    const nS = vals.length + 1,
      H = top + nS * rh + gap + Math.max(1, sens.length) * rh + 8;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const all = vals.concat(sens.flatMap(r => [clamp(fin + r.lo), clamp(fin + r.hi)]));
    let lo = Math.min(...all),
      hi = Math.max(...all);
    const pad = (hi - lo) * 0.1 || Math.abs(hi) * 0.05 || 1;
    lo -= pad;
    hi += pad;
    if (m[5]) {
      lo = Math.max(0, lo);
      hi = Math.min(100, hi);
    }
    const x = v => lw + ((v - lo) / (hi - lo)) * (W - lw - rw);
    const raw = (hi - lo) / 4,
      mag = Math.pow(10, Math.floor(Math.log10(raw))),
      tick = [1, 2, 2.5, 5, 10].map(s => s * mag).find(s => s >= raw);
    for (let v = Math.ceil(lo / tick) * tick; v <= hi + 1e-9; v += tick) {
      el('line', { x1: x(v), x2: x(v), y1: top - 4, y2: H - 4, class: 'grid' }, svg);
      const tx = el('text', { x: x(v), y: 12, 'text-anchor': 'middle' }, svg);
      tx.textContent = f(v);
    }
    const row = (i, lab, bold) => {
      const y = top + i * rh + rh / 2,
        g = el('g', {}, svg);
      const tx = el('text', { x: 0, y: y + 4, class: 'lab' }, g);
      tx.textContent = lab;
      if (bold) tx.style.fontWeight = 800;
      return [y, g];
    };
    const right = (g, y, txt, bold) => {
      const tx = el('text', { x: W - rw + 10, y: y + 4 }, g);
      tx.textContent = txt;
      if (bold) {
        tx.style.fill = 'var(--ink)';
        tx.style.fontWeight = 700;
      }
    };
    vals.forEach((v, i) => {
      const [y, g] = row(i, i === 0 ? t('Reality') : t(steps[i][0]), i === 0);
      if (i > 0) {
        const pv = vals[i - 1];
        el(
          'line',
          {
            x1: x(pv),
            x2: x(pv),
            y1: y - rh / 2 - 6,
            y2: y + 6,
            stroke: 'var(--muted)',
            'stroke-width': 1,
            'stroke-dasharray': '2 2'
          },
          g
        );
        el(
          'rect',
          {
            x: Math.min(x(pv), x(v)),
            y: y - 6,
            width: Math.max(2, Math.abs(x(v) - x(pv))),
            height: 12,
            rx: 2,
            fill: v >= pv ? 'var(--accent)' : 'var(--sov)',
            opacity: Math.abs(x(v) - x(pv)) < 2 ? 0.3 : 0.8
          },
          g
        );
      } else el('circle', { cx: x(v), cy: y, r: 5, fill: 'var(--ink)' }, g);
      right(g, y, i === 0 ? f(v) : sgn(v - vals[i - 1]), i === 0);
      el('rect', { x: 0, y: y - rh / 2, width: W, height: rh, fill: 'transparent' }, g);
      g.addEventListener('mousemove', e =>
        showTip(
          e,
          `<b>${i === 0 ? t('Reality') : t(steps[i][0])}</b><br>${t(m[1])}: ${f(v)}${i ? `<br>${tf('change from the step before: {d}', { d: sgn(v - vals[i - 1]) })}` : ''}`
        )
      );
      g.addEventListener('mouseleave', hideTip);
    });
    {
      const [y, g] = row(nS - 1, t(custom ? 'Your settings' : 'The scenario'), true);
      el(
        'line',
        {
          x1: x(fin),
          x2: x(fin),
          y1: y - rh / 2 - 6,
          y2: y,
          stroke: 'var(--muted)',
          'stroke-width': 1,
          'stroke-dasharray': '2 2'
        },
        g
      );
      el('circle', { cx: x(fin), cy: y, r: 5, fill: 'var(--ink)' }, g);
      right(g, y, f(fin), true);
    }
    const ys = top + nS * rh + gap / 2;
    el('line', { x1: 0, x2: W, y1: ys - 8, y2: ys - 8, class: 'axis' }, svg);
    const th = el('text', { x: 0, y: ys + 8, class: 'lab' }, svg);
    th.textContent = done
      ? tf('How sure the model is: what each uncertain mechanism could shift {x} by', {
          x: t(custom ? 'your settings' : 'the scenario')
        })
      : t(MV.base ? 'How sure the model is (computing…)' : 'How sure the model is: computing…');
    th.style.fill = 'var(--muted)';
    if (!sens.length && done) {
      const tx = el('text', { x: lw, y: top + nS * rh + gap + rh / 2 + 4 }, svg);
      tx.textContent = t('none of the uncertain mechanisms moves this result');
    }
    if (sens.length)
      el(
        'line',
        {
          x1: x(fin),
          x2: x(fin),
          y1: top + nS * rh + gap - 4,
          y2: H - 4,
          stroke: 'var(--ink)',
          'stroke-width': 1.5
        },
        svg
      );
    sens.forEach((r, i) => {
      const [y, g] = row(nS + gap / rh + i, t(PL[r.k] || r.k));
      const a = clamp(fin + Math.min(r.lo, r.hi, 0)),
        b = clamp(fin + Math.max(r.lo, r.hi, 0));
      el(
        'rect',
        {
          x: x(a),
          y: y - 6,
          width: Math.max(2, x(b) - x(a)),
          height: 12,
          rx: 2,
          fill: 'var(--muted)',
          opacity: 0.45
        },
        g
      );
      right(g, y, `${f(a)}–${f(b)}`);
      el('rect', { x: 0, y: y - rh / 2, width: W, height: rh, fill: 'transparent' }, g);
      g.addEventListener('mousemove', e =>
        showTip(
          e,
          `<b>${t(PL[r.k] || r.k)}</b><br>${tf('at the low end of its range: {v}', { v: f(clamp(fin + r.lo)) })}<br>${tf('at the high end: {v}', { v: f(clamp(fin + r.hi)) })}<br>${tf('middle: {v}', { v: f(fin) })}`
        )
      );
      g.addEventListener('mouseleave', hideTip);
    });
  }

  function applyLang() {
    document.documentElement.setAttribute('lang', lang);
    document.title = lang === 'ru' ? RU.title : 'Eastern Front Model 1941–42';
    for (const e of document.querySelectorAll('[data-t]')) {
      const key = e.getAttribute('data-t');
      e.innerHTML = lang === 'ru' && RU[key] ? RU[key] : EN[key];
    }
    document.getElementById('lEn').classList.toggle('on', lang === 'en');
    document.getElementById('lRu').classList.toggle('on', lang === 'ru');
    document.getElementById('mPlay').textContent = t(playing ? 'Stop' : 'Play');
    buildLevers();
    syncLevers();
    fillMetrics();
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try {
      localStorage.setItem('efm-lang', l);
    } catch (e) {}
    applyLang();
    draw();
    drawMV();
  }
  document.getElementById('lEn').onclick = () => setLang('en');
  document.getElementById('lRu').onclick = () => setLang('ru');
  applyLang();
  setPreset('scen');
  render();
})();
