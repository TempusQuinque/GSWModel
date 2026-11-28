# German-Soviet War Model, 1941–42

A month-by-month model of the war in the East from June 1941 to December 1942, made for the Halifax scenario: Britain makes peace in 1940, and Germany, trading freely overseas, invades the Soviet Union on 1 June 1941 with more men, tanks and aircraft. The Red Army has been warned beforehand and gets no Lend-Lease.

## What it does

Each month the model carries forward men, tanks and aircraft on both sides, the German railheads and supply reach on three axes (Leningrad, Moscow and the south, with the Caucasus as a branch), and the Soviet production base. The front moves with the force ratio, capped by supply and slowed by mud and frost. Pockets, attrition, production, mobilization, the winter counter-offensive, the Moscow defences, Stalingrad and the November counter-offensive are modelled on top of that, and each army's experience rises and falls with its losses.

Decisions are levers. On the German side: whether the Centre's panzers turn south to Kiev (which sets when Typhoon opens), the plan for 1942 and when Blue starts. On the Soviet side: defence in depth, the mechanized corps, which lines to man and how strongly, a withdrawal from Kiev, and where the Stavka keeps its weight.

## Calibration

With the real decisions the model reproduces the real war: the dates of fourteen events within days to three weeks, and the losses and strengths of 1941 and 1942 within about 12 per cent. The uncertain mechanisms are drawn from ranges that act only on departures from reality, and the weather and the margins at Stalingrad and in the November counter-offensive are drawn for every run. Results are the middle of 600 runs, with the 10th to 90th percentile.

## Limits

Some settings are judgements rather than calibrations: the pace of a set-piece attack on a defended front, how far beyond the real halt Moscow falls in 1941, how long a manned line holds and how often it gives way early, the cost of breaking a line, and how much of the 1942 fuel gain reaches the front.

The model counts men, tanks, aircraft, lorries and supply reach, not how well each is supplied in the field. It leaves out German gains from the peace such as spare parts, tyres, tungsten-cored shot and the aircrew not lost over Britain, and the shell shortage a greater loss of factories would bring the Red Army. These favour Germany, so if anything the model understates the German side.

It does not take Leningrad by assault, and it does not forecast: it checks that the scenario hangs together.

## Sources

- Krivosheev: Soviet losses by operation and quarter
- Halder and Stahel: German casualties
- Bekker: Luftwaffe losses
- Zaloga: tank stocks
- United States Strategic Bombing Survey: German oil production, imports and consumption
- Glantz and House: strengths

## Files

| File | |
|---|---|
| `index.html` | The page |
| `css/style.css` | Styles |
| `js/model.js` | The model (`window.EFModel` in the browser, `require('./js/model.js')` in Node) |
| `js/app.js` | Levers, results, charts and tables |
| `js/lang-ru.js` | The Russian version of the page |

The page is in English and Russian; the switch is at the top right. To run it locally, serve the folder with any static server (for example `python3 -m http.server`) and open `http://localhost:8000`.
