self.EF_L41 = {
  defs: [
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
      hint: 'Gold: a neutral America sells for cash, carried in Soviet ships to Vladivostok and without arms: from the spring of 1942 machine tools, aluminium, aviation spirit and some grain (output ×1.03). Lend-Lease adds tanks and aircraft from October 1941 and goes on after 1942 at its real rate of 1943; without its materials output in 1942 is 4% lower.'
    },
    { grp: 'Soviet army' },
    {
      k: 'sMen',
      label: 'Soviet men in the western districts',
      type: 'range',
      min: 2900,
      max: 4200,
      step: 50,
      fmt: 'M',
      hint: 'Reality 2.9 million; scenario 3.7 million. The first 670,000 above the real are the second echelon brought forward.'
    },
    {
      k: 'alert',
      label: 'Soviets alerted beforehand',
      type: 'range',
      min: 0,
      max: 1.5,
      step: 0.05,
      fmt: 'P',
      hint: 'Slower frontier battles, leakier pockets and fewer aircraft caught on the ground in the first 40 days. 0% is reality. At full alert two-fifths less output and plant is lost with the land in 1941.'
    },
    {
      k: 'farEastHeld',
      label: 'Far East forces held back',
      type: 'range',
      min: 0,
      max: 1,
      step: 0.05,
      fmt: 'P'
    },
    {
      k: 'sEff',
      label: 'Soviet fighting value per man, tank and aircraft',
      type: 'range',
      min: 0.8,
      max: 2,
      step: 0.05,
      fmt: 'X',
      hint: 'Training, leadership and doctrine, as a multiple of the real Red Army’s; experience in the run comes on top. About ×1.5 is the gap between the armies of 1941–42 and 1944. It tells in losses, in set-piece battles and in how many get out of a pocket, not in the open-country pace.'
    },
    {
      k: 'sProdX',
      label: 'Soviet output, 1942',
      type: 'range',
      min: 0.85,
      max: 2,
      step: 0.05,
      fmt: 'X',
      hint: 'Tank and aircraft output from January 1942, against the real, on top of ground lost and foreign supply. ×2 is roughly an industry that lost nothing to the invasion. Manpower is not changed.'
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
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: 'The Dvina at Daugavpils and Riga (300 km), held by the North-Western Front with a mechanized corps on the river. In 1941 the 8th Panzer Division took the Daugavpils bridges intact on 26 June; prepared demolitions make that less likely. Strongly held, and if it does not give way early, it also makes the Soltsy counterattack before the Luga cost Manstein up to four more days. On this road the Germans reach it at the end of their supply, so much of its time overlaps the pause they needed anyway.'
    },
    {
      k: 'ln_velikaya',
      label: 'The Velikaya: the Stalin Line at Ostrov and Pskov',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: 'The old-frontier fortified regions at Ostrov and Pskov (520 km), stripped of their guns in 1940–41; Ostrov fell in a day in July 1941. They can be manned only as far as the Dvina buys the time, so the line is weaker if the Dvina is not held. The Germans reach it at the end of their supply, so its own days mostly overlap the pause they needed anyway; its value is in the divisions that fall back from it in order to man the Luga Line, up to three more days there.'
    },
    {
      k: 'ln_minsk',
      label: 'The Minsk fortified region (Moscow axis)',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: "The old-frontier fortified region west of Minsk (330 km); Minsk falls when it gives way. In 1941 Hoth's panzer group broke through it from the north-west and Guderian's came round by Baranovichi, and they met behind Minsk on 27–28 June: with the Dvina, the line most likely to be turned or broken. Early in the campaign the Germans make much of the time back, because supply rather than the defence then sets their pace."
    },
    {
      k: 'ln_dvinaDnieper',
      label: 'The Dvina–Dnieper: Vitebsk, Orsha, Mogilev',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: 'The line the Stavka ordered its reserve armies onto on 25 June 1941 (500 km). They arrived piecemeal, and the Germans were across the Dnieper on 10–11 July. In place three weeks sooner it is the strongest line in the centre, and the one that needs the most divisions. Its days come on top of the week it held in reality.'
    },
    {
      k: 'ln_dubno',
      label: 'Dubno and Rovno (the south)',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: "The South-Western Front's mechanized corps concentrated against Kleist at Dubno and Rovno (150 km) instead of thrown in piecemeal. The real, botched battle cost him about a week, which is already in the model; this comes on top."
    },
    {
      k: 'ln_stalinLine',
      label: 'The Stalin Line in the Ukraine',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: 'The old-frontier fortified regions in the Ukraine (280 km): Novograd-Volynsky, Shepetovka, Letichev. In 1941 Novograd-Volynsky was broken within days, while Korosten, to the north, held into August. A stand here or at Dubno keeps the armies of the south out of the Uman pocket.'
    },
    {
      k: 'ln_dnieperS',
      label: 'The Dnieper below Kiev',
      type: 'select',
      opts: [
        ['0', 'not manned'],
        ['0.5', 'thinly'],
        ['1', 'strongly']
      ],
      hint: "The crossings at Kremenchug, Dnepropetrovsk and Kakhovka manned and their bridges ready to blow. It lengthens the wait at Kiev and, unless it gives way early, takes the Kiev pocket's southern pincer: in reality Kleist broke out of the Kremenchug bridgehead on 12 September and met Guderian near Lokhvitsa a few days later. It needs the armies that a stand at Dubno or on the Stalin Line keeps out of the Uman pocket, and is not used with either Kiev withdrawal."
    },
    { subEnd: true },
    { grp: 'Soviet choices, 1941' },
    { k: 'sovDepth', label: 'Soviet choice: defend in depth at the frontier', type: 'check' },
    {
      k: 'mechCorps',
      label: 'Soviet choice: twelve full mechanized corps, not thirty',
      type: 'check',
      hint: 'Thirty mechanized corps were planned in February 1941, and most were half-formed in June. Ten or twelve at full strength leave the rifle divisions their men and lorries: a tenth more fighting value a man through 1941.'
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
      hint: 'Zhukov: Kiev is given up in August, the pocket is three-tenths of the real, and the freed armies stand before Kleist and Guderian. Budyonny: the line is held to mid-September as in reality and then abandoned, and half the armies get away. Either way those who got away then stand before Kharkov, for about 25 days of German effort under Zhukov and half that under Budyonny; a stand that lasts into December holds through the winter.'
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
      fmt: 'P',
      hint: 'At the default 65% the real 1942 German army would take Moscow about half the time. Kursk-like defences are about 80%.'
    },
    { grp: 'German army and supply' },
    { k: 'gMen', label: 'German men in the east', type: 'range', min: 3300, max: 4300, step: 50, fmt: 'M' },
    {
      k: 'gTanks',
      label: 'German tanks at the start',
      type: 'range',
      min: 3600,
      max: 4400,
      step: 50,
      fmt: 'K'
    },
    {
      k: 'gAirX',
      label: 'Luftwaffe in the east',
      type: 'range',
      min: 1,
      max: 2,
      step: 0.05,
      fmt: 'X',
      hint: 'Aircraft sent east. Their effect grows as the 0.6 power of their number while the front is moving (June–Sept. 1941, July–Aug. 1942: the airfields lag the panzers; ×1.5 counts as ×1.28) and as the 0.85 power when it stands (sieges, the winter; ×1.5 counts as ×1.41), since forward airfields, fuel transport and ground crews set the sortie rate, not airframes.'
    },
    {
      k: 'gProdX',
      label: 'German tank output for the east',
      type: 'range',
      min: 1,
      max: 1.7,
      step: 0.05,
      fmt: 'X'
    },
    { k: 'gReplX', label: 'German replacements', type: 'range', min: 1, max: 1.5, step: 0.05, fmt: 'X' },
    {
      k: 'lorries',
      label: 'Lorries at the front, net of what the extra divisions use',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: 'X',
      hint: 'The supply reach beyond the railheads. The premise adds about a fifth more lorries, but the extra divisions and aircraft use most of them; the scenario keeps a tenth. At a fifth, Moscow falls in October 1941 in most runs.'
    },
    {
      k: 'fuel',
      label: 'Fuel at the front in 1941, net',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: 'X',
      hint: 'Fuel at the front in 1941, relative to the real, net of what the extra divisions and aircraft use. In 1941 the limit at the front was the railways and the lorry columns rather than the oil in the Reich, so a year of free trade adds little: the scenario has 1.05. In the supply reach fuel counts for less than lorries (to the 0.3 power, lorries to the 0.5).'
    },
    {
      k: 'fuel42',
      label: 'Fuel at the front in 1942, net',
      type: 'range',
      min: 0.8,
      max: 1.5,
      step: 0.05,
      fmt: 'X',
      hint: "Fuel at the front in 1942, relative to the real, net. By 1942 the real shortage was absolute: the Reich's stocks had been run down to the working minimum by the end of 1941, its use of motor fuel fell by a sixth, and Army Group A was repeatedly held up for want of petrol in the Caucasus. Trading freely overseas, the scenario's Germany escapes most of that: 1.2 restores the consumption of 1941 (2.5 million tons of motor gasoline against 2.1 million in 1942); the single railway through Rostov is the reason for no more. How much of the gain reaches the front is uncertain (foreign exchange, tankers, the railways east): in each run the gain over 1941's setting (or over the real, if 1941's is below it) is multiplied by a factor drawn between 0.4 and 1.6, so the scenario's 1.2 means 1.11 to 1.29. It tells mostly in the Caucasus: the 1942 attack on Moscow is a set-piece battle that fuel does not decide."
    },
    {
      k: 'railX',
      label: 'Railhead conversion rate',
      type: 'range',
      min: 0.8,
      max: 1.3,
      step: 0.05,
      fmt: 'X'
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
      hint: 'As in reality. Off: Typhoon opens two to four weeks earlier, the Kiev pocket is far smaller, and part of the Centre covers the southern flank.'
    },
    {
      k: 'moscowKm',
      label: 'Moscow falls once the Centre is this far beyond the real halt',
      type: 'range',
      min: 1040,
      max: 1200,
      step: 10,
      fmt: 'KM1000',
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
      hint: 'Moscow only: the whole striking power on one axis (the attack 1.15 × stronger and up to a third longer), no Blue, no Stalingrad, no Caucasus. Then the Stavka’s reserves counter-attack the salient through the summer and autumn, and the November counter-offensive strikes its flanks instead of the Romanians on the Don.'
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
      fmt: 'P',
      hint: 'In reality about three-quarters of the reach went to the Caucasus. More reaches Grozny sooner and starves Stalingrad; once the city falls the whole of the south is free for the Caucasus.'
    }
  ],
  scen: {
    label: 'Scenario',
    start: '1941-06-01',
    gMen: 3900,
    gTanks: 3800,
    gAirX: 1.5,
    lorries: 1.1,
    fuel: 1.05,
    fuel42: 1.2,
    railX: 1,
    sMen: 3700,
    alert: 1,
    aid: 'gold',
    farEastHeld: 0.5,
    gProdX: 1.3,
    gReplX: 1.25,
    sProdX: 1,
    kievDiversion: true,
    moscowKm: 1080,
    moscow42: true,
    plan42: 'moscowBlue',
    moscowDef: 0.65,
    blueStart: '1942-07',
    supplyLimit: true,
    caucShare: 0.75,
    sEff: 1,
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
  },
  real: {
    label: 'Reality',
    start: '1941-06-22',
    gMen: 3300,
    gTanks: 3600,
    gAirX: 1,
    lorries: 1,
    fuel: 1,
    fuel42: 1,
    railX: 1,
    sMen: 2900,
    alert: 0,
    aid: 'll',
    farEastHeld: 0,
    gProdX: 1,
    gReplX: 1,
    sProdX: 1,
    kievDiversion: true,
    moscowKm: 1080,
    moscow42: false,
    plan42: 'blue',
    moscowDef: 0.65,
    blueStart: '1942-07',
    supplyLimit: true,
    caucShare: 0.75,
    sEff: 1,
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
  },
  lineKeys: ['dvina', 'velikaya', 'minsk', 'dvinaDnieper', 'dubno', 'stalinLine', 'dnieperS'],
  stops: [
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
  ]
};
