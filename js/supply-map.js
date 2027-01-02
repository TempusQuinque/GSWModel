(function (root) {
  'use strict';
  const mods = {},
    made = {};
  root.defineModule = (name, f) => {
    mods[name] = f;
  };
  const need = path => {
    const n = path.split('/').pop();
    if (!made[n]) {
      const m = { exports: {} };
      made[n] = m.exports;
      mods[n](m, m.exports, need, { env: {} });
      made[n] = m.exports;
    }
    return made[n];
  };
  const NAMES = {
    Tallinn: ['Tallinn', 'Таллин'],
    Narva: ['Narva', 'Нарва'],
    Tartu: ['Tartu', 'Тарту'],
    Valga: ['Valga', 'Валга'],
    Riga: ['Riga', 'Рига'],
    Liepaja: ['Liepaja', 'Лиепая'],
    Memel: ['Memel', 'Мемель'],
    Siauliai: ['Siauliai', 'Шяуляй'],
    Tilsit: ['Tilsit', 'Тильзит'],
    Kaunas: ['Kaunas', 'Каунас'],
    Vilnius: ['Vilnius', 'Вильнюс'],
    Daugavpils: ['Daugavpils', 'Даугавпилс'],
    Rezekne: ['Rezekne', 'Резекне'],
    Krustpils: ['Krustpils', 'Крустпилс'],
    Ostrov: ['Ostrov', 'Остров'],
    Pskov: ['Pskov', 'Псков'],
    Dno: ['Dno', 'Дно'],
    Luga: ['Luga', 'Луга'],
    Gatchina: ['Gatchina', 'Гатчина'],
    Leningrad: ['Leningrad', 'Ленинград'],
    Mga: ['Mga', 'Мга'],
    Volkhov: ['Volkhov', 'Волхов'],
    Chudovo: ['Chudovo', 'Чудово'],
    Novgorod: ['Novgorod', 'Новгород'],
    StarayaRussa: ['Staraya Russa', 'Старая Русса'],
    Kholm: ['Kholm', 'Холм'],
    VelikieLuki: ['Velikie Luki', 'Великие Луки'],
    Nevel: ['Nevel', 'Невель'],
    Idritsa: ['Idritsa', 'Идрица'],
    Bologoye: ['Bologoye', 'Бологое'],
    Ostashkov: ['Ostashkov', 'Осташков'],
    Tikhvin: ['Tikhvin', 'Тихвин'],
    Cherepovets: ['Cherepovets', 'Череповец'],
    Vologda: ['Vologda', 'Вологда'],
    Rybinsk: ['Rybinsk', 'Рыбинск'],
    Yaroslavl: ['Yaroslavl', 'Ярославль'],
    Kalinin: ['Kalinin', 'Калинин'],
    Rzhev: ['Rzhev', 'Ржев'],
    Vyazma: ['Vyazma', 'Вязьма'],
    Mozhaisk: ['Mozhaisk', 'Можайск'],
    Moscow: ['Moscow', 'Москва'],
    Kaluga: ['Kaluga', 'Калуга'],
    Tula: ['Tula', 'Тула'],
    Sukhinichi: ['Sukhinichi', 'Сухиничи'],
    Smolensk: ['Smolensk', 'Смоленск'],
    Roslavl: ['Roslavl', 'Рославль'],
    Kirov_K: ['Kirov (Kaluga)', 'Киров Калужский'],
    Bryansk: ['Bryansk', 'Брянск'],
    Orel: ['Orel', 'Орёл'],
    Vitebsk: ['Vitebsk', 'Витебск'],
    Polotsk: ['Polotsk', 'Полоцк'],
    Orsha: ['Orsha', 'Орша'],
    Mogilev: ['Mogilev', 'Могилёв'],
    Minsk: ['Minsk', 'Минск'],
    Molodechno: ['Molodechno', 'Молодечно'],
    Lida: ['Lida', 'Лида'],
    Baranovichi: ['Baranovichi', 'Барановичи'],
    Zhlobin: ['Zhlobin', 'Жлобин'],
    Slutsk: ['Slutsk', 'Слуцк'],
    Bobruisk: ['Bobruisk', 'Бобруйск'],
    Grodno: ['Grodno', 'Гродно'],
    Bialystok: ['Bialystok', 'Белосток'],
    Brest: ['Brest', 'Брест'],
    Luninets: ['Luninets', 'Лунинец'],
    Kalinkovichi: ['Kalinkovichi', 'Калинковичи'],
    Gomel: ['Gomel', 'Гомель'],
    Unecha: ['Unecha', 'Унеча'],
    Chernigov: ['Chernigov', 'Чернигов'],
    Konotop: ['Konotop', 'Конотоп'],
    Sumy: ['Sumy', 'Сумы'],
    Lgov: ['Lgov', 'Льгов'],
    Kursk: ['Kursk', 'Курск'],
    Belgorod: ['Belgorod', 'Белгород'],
    Kharkov: ['Kharkov', 'Харьков'],
    Poltava: ['Poltava', 'Полтава'],
    Lubny: ['Lubny', 'Лубны'],
    Kiev: ['Kiev', 'Киев'],
    Korosten: ['Korosten', 'Коростень'],
    Zhitomir: ['Zhitomir', 'Житомир'],
    Kazatin: ['Kazatin', 'Казатин'],
    BelayaTserkov: ['Belaya Tserkov', 'Белая Церковь'],
    Sarny: ['Sarny', 'Сарны'],
    Rovno: ['Rovno', 'Ровно'],
    Kovel: ['Kovel', 'Ковель'],
    Shepetovka: ['Shepetovka', 'Шепетовка'],
    Ternopol: ['Ternopol', 'Тернополь'],
    Lvov: ['Lvov', 'Львов'],
    Stanislav: ['Stanislav', 'Станислав'],
    Proskurov: ['Proskurov', 'Проскуров'],
    Zhmerinka: ['Zhmerinka', 'Жмеринка'],
    Chernovtsy: ['Chernovtsy', 'Черновцы'],
    Vapnyarka: ['Vapnyarka', 'Вапнярка'],
    Uman: ['Uman', 'Умань'],
    Smela: ['Smela', 'Смела'],
    Kremenchug: ['Kremenchug', 'Кременчуг'],
    Kirovograd: ['Kirovograd', 'Кировоград'],
    Pyatikhatki: ['Pyatikhatki', 'Пятихатки'],
    KrivoiRog: ['Krivoi Rog', 'Кривой Рог'],
    Nikopol: ['Nikopol', 'Никополь'],
    Dnepropetrovsk: ['Dnepropetrovsk', 'Днепропетровск'],
    Zaporozhye: ['Zaporozhye', 'Запорожье'],
    Pervomaisk: ['Pervomaisk', 'Первомайск'],
    Nikolaev: ['Nikolaev', 'Николаев'],
    Kherson: ['Kherson', 'Херсон'],
    Odessa: ['Odessa', 'Одесса'],
    Birzula: ['Birzula', 'Бирзула'],
    Kishinev: ['Kishinev', 'Кишинёв'],
    Beltsy: ['Beltsy', 'Бельцы'],
    Melitopol: ['Melitopol', 'Мелитополь'],
    Dzhankoi: ['Dzhankoi', 'Джанкой'],
    Simferopol: ['Simferopol', 'Симферополь'],
    Sevastopol: ['Sevastopol', 'Севастополь'],
    Kerch: ['Kerch', 'Керчь'],
    Lozovaya: ['Lozovaya', 'Лозовая'],
    Slavyansk: ['Slavyansk', 'Славянск'],
    Kupyansk: ['Kupyansk', 'Купянск'],
    Valuiki: ['Valuiki', 'Валуйки'],
    StaryOskol: ['Stary Oskol', 'Старый Оскол'],
    Kastornoye: ['Kastornoye', 'Касторное'],
    Voronezh: ['Voronezh', 'Воронеж'],
    Liski: ['Liski', 'Лиски'],
    Rossosh: ['Rossosh', 'Россошь'],
    Boguchar: ['Boguchar', 'Богучар'],
    Millerovo: ['Millerovo', 'Миллерово'],
    Likhaya: ['Likhaya', 'Лихая'],
    Voroshilovgrad: ['Voroshilovgrad', 'Ворошиловград'],
    Debaltsevo: ['Debaltsevo', 'Дебальцево'],
    Stalino: ['Stalino', 'Сталино'],
    Mariupol: ['Mariupol', 'Мариуполь'],
    Pavlograd: ['Pavlograd', 'Павлоград'],
    Taganrog: ['Taganrog', 'Таганрог'],
    Rostov: ['Rostov', 'Ростов'],
    Morozovsk: ['Morozovsk', 'Морозовск'],
    Kalach: ['Kalach', 'Калач'],
    Stalingrad: ['Stalingrad', 'Сталинград'],
    Serafimovich: ['Serafimovich', 'Серафимович'],
    Kotelnikovo: ['Kotelnikovo', 'Котельниково'],
    Salsk: ['Salsk', 'Сальск'],
    Tikhoretsk: ['Tikhoretsk', 'Тихорецк'],
    Krasnodar: ['Krasnodar', 'Краснодар'],
    Taman: ['Taman', 'Тамань'],
    Novorossiysk: ['Novorossiysk', 'Новороссийск'],
    Tuapse: ['Tuapse', 'Туапсе'],
    Maikop: ['Maikop', 'Майкоп'],
    Armavir: ['Armavir', 'Армавир'],
    Stavropol: ['Stavropol', 'Ставрополь'],
    MineralnyeVody: ['Mineralnye Vody', 'Минеральные Воды'],
    Mozdok: ['Mozdok', 'Моздок'],
    Elista: ['Elista', 'Элиста'],
    Grozny: ['Grozny', 'Грозный'],
    Kizlyar: ['Kizlyar', 'Кизляр'],
    Makhachkala: ['Makhachkala', 'Махачкала'],
    Derbent: ['Derbent', 'Дербент'],
    Baku: ['Baku', 'Баку'],
    Tiflis: ['Tiflis', 'Тбилиси'],
    Kutaisi: ['Kutaisi', 'Кутаиси'],
    Sukhumi: ['Sukhumi', 'Сухуми'],
    Batumi: ['Batumi', 'Батуми'],
    Yelets: ['Yelets', 'Елец'],
    Livny: ['Livny', 'Ливны'],
    Uzlovaya: ['Uzlovaya', 'Узловая'],
    Ryazan: ['Ryazan', 'Рязань'],
    Ryazhsk: ['Ryazhsk', 'Ряжск'],
    Michurinsk: ['Michurinsk', 'Мичуринск'],
    Gryazi: ['Gryazi', 'Грязи'],
    Tambov: ['Tambov', 'Тамбов'],
    Povorino: ['Povorino', 'Поворино'],
    Balashov: ['Balashov', 'Балашов'],
    Rtishchevo: ['Rtishchevo', 'Ртищево'],
    Penza: ['Penza', 'Пенза'],
    Ruzaevka: ['Ruzaevka', 'Рузаевка'],
    Saratov: ['Saratov', 'Саратов'],
    Kamyshin: ['Kamyshin', 'Камышин'],
    Syzran: ['Syzran', 'Сызрань'],
    Kuybyshev: ['Kuybyshev', 'Куйбышев'],
    Ulyanovsk: ['Ulyanovsk', 'Ульяновск'],
    Kazan: ['Kazan', 'Казань'],
    Kanash: ['Kanash', 'Канаш'],
    Gorky: ['Gorky', 'Горький'],
    Arzamas: ['Arzamas', 'Арзамас'],
    Murom: ['Murom', 'Муром'],
    Vladimir: ['Vladimir', 'Владимир'],
    Ivanovo: ['Ivanovo', 'Иваново'],
    Astrakhan: ['Astrakhan', 'Астрахань'],
    Baskunchak: ['Baskunchak', 'Баскунчак'],
    Urbakh: ['Urbakh', 'Урбах'],
    Konosha: ['Konosha', 'Коноша'],
    Kotlas: ['Kotlas', 'Котлас'],
    Archangel: ['Archangel', 'Архангельск'],
    Ukhta: ['Ukhta', 'Ухта'],
    Pechora: ['Pechora', 'Печора'],
    Vorkuta: ['Vorkuta', 'Воркута'],
    Buy: ['Bui', 'Буй'],
    Sharya: ['Sharya', 'Шарья'],
    Kirov: ['Kirov', 'Киров'],
    Balezino: ['Balezino', 'Балезино'],
    Perm: ['Perm', 'Пермь'],
    Izhevsk: ['Izhevsk', 'Ижевск'],
    Krasnoufimsk: ['Krasnoufimsk', 'Красноуфимск'],
    Sverdlovsk: ['Sverdlovsk', 'Свердловск'],
    Kinel: ['Kinel', 'Кинель'],
    Buguruslan: ['Buguruslan', 'Бугуруслан'],
    Ufa: ['Ufa', 'Уфа'],
    Chelyabinsk: ['Chelyabinsk', 'Челябинск'],
    Chkalov: ['Chkalov', 'Чкалов'],
    Uralsk: ['Uralsk', 'Уральск'],
    Guryev: ['Guryev', 'Гурьев'],
    Orsk: ['Orsk', 'Орск'],
    Magnitogorsk: ['Magnitogorsk', 'Магнитогорск'],
    Kurgan: ['Kurgan', 'Курган'],
    Tyumen: ['Tyumen', 'Тюмень'],
    Petropavlovsk: ['Petropavlovsk', 'Петропавловск'],
    Omsk: ['Omsk', 'Омск'],
    Novosibirsk: ['Novosibirsk', 'Новосибирск'],
    Kemerovo: ['Kemerovo', 'Кемерово'],
    Krasnoyarsk: ['Krasnoyarsk', 'Красноярск'],
    Irkutsk: ['Irkutsk', 'Иркутск'],
    Aktyubinsk: ['Aktyubinsk', 'Актюбинск'],
    Aralsk: ['Aralsk', 'Аральск'],
    Tashkent: ['Tashkent', 'Ташкент'],
    Bugulma: ['Bugulma', 'Бугульма'],
    NizhnyTagil: ['Nizhny Tagil', 'Нижний Тагил'],
    Petrozavodsk: ['Petrozavodsk', 'Петрозаводск'],
    Belomorsk: ['Belomorsk', 'Беломорск'],
    Kandalaksha: ['Kandalaksha', 'Кандалакша'],
    Murmansk: ['Murmansk', 'Мурманск'],
    Obozerskaya: ['Obozerskaya', 'Обозерская'],
    Kartaly: ['Kartaly', 'Карталы'],
    Kokchetav: ['Kokchetav', 'Кокчетав'],
    Akmolinsk: ['Akmolinsk', 'Акмолинск'],
    Karaganda: ['Karaganda', 'Караганда'],
    Balkhash: ['Balkhash', 'Балхаш'],
    KzylOrda: ['Kzyl-Orda', 'Кзыл-Орда'],
    Arys: ['Arys', 'Арысь'],
    Dzhambul: ['Dzhambul', 'Джамбул'],
    Frunze: ['Frunze', 'Фрунзе'],
    AlmaAta: ['Alma-Ata', 'Алма-Ата'],
    Ayaguz: ['Ayaguz', 'Аягуз'],
    Semipalatinsk: ['Semipalatinsk', 'Семипалатинск'],
    Barnaul: ['Barnaul', 'Барнаул'],
    Stalinsk: ['Stalinsk', 'Сталинск'],
    Samarkand: ['Samarkand', 'Самарканд'],
    Kokand: ['Kokand', 'Коканд'],
    Chardzhou: ['Chardzhou', 'Чарджоу'],
    Ashkhabad: ['Ashkhabad', 'Ашхабад'],
    Krasnovodsk: ['Krasnovodsk', 'Красноводск'],
    Stalinabad: ['Stalinabad', 'Сталинабад'],
    Taishet: ['Taishet', 'Тайшет'],
    UlanUde: ['Ulan-Ude', 'Улан-Удэ'],
    Chita: ['Chita', 'Чита'],
    Koenigsberg: ['Königsberg', 'Кёнигсберг'],
    Insterburg: ['Insterburg', 'Инстербург'],
    Suwalki: ['Suwalki', 'Сувалки'],
    Allenstein: ['Allenstein', 'Алленштайн'],
    Danzig: ['Danzig', 'Данциг'],
    Bromberg: ['Bromberg', 'Бромберг'],
    Mlawa: ['Mlawa', 'Млава'],
    Lomza: ['Lomza', 'Ломжа'],
    Warsaw: ['Warsaw', 'Варшава'],
    Siedlce: ['Siedlce', 'Седльце'],
    Lublin: ['Lublin', 'Люблин'],
    Radom: ['Radom', 'Радом'],
    Lodz: ['Lodz', 'Лодзь'],
    Posen: ['Posen', 'Познань'],
    Krakow: ['Cracow', 'Краков'],
    Kielce: ['Kielce', 'Кельце'],
    Przemysl: ['Przemysl', 'Перемышль'],
    Rzeszow: ['Rzeszow', 'Жешув'],
    Kattowitz: ['Kattowitz', 'Катовице'],
    Oppeln: ['Oppeln', 'Оппельн'],
    Breslau: ['Breslau', 'Бреслау'],
    Liegnitz: ['Liegnitz', 'Лигниц'],
    Stettin: ['Stettin', 'Штеттин'],
    Koeslin: ['Köslin', 'Кёслин'],
    Schneidemuehl: ['Schneidemühl', 'Шнайдемюль'],
    Kuestrin: ['Küstrin', 'Кюстрин'],
    Cottbus: ['Cottbus', 'Котбус'],
    Berlin: ['Berlin', 'Берлин'],
    Dresden: ['Dresden', 'Дрезден'],
    Iasi: ['Iasi', 'Яссы'],
    Focsani: ['Focsani', 'Фокшаны'],
    Galati: ['Galati', 'Галац'],
    Ploiesti: ['Ploiesti', 'Плоешти'],
    Bucharest: ['Bucharest', 'Бухарест'],
    Constanta: ['Constanta', 'Констанца'],
    Bacau: ['Bacau', 'Бакэу'],
    Brasov: ['Brasov', 'Брашов'],
    Cluj: ['Cluj', 'Клуж'],
    Craiova: ['Craiova', 'Крайова'],
    Timisoara: ['Timisoara', 'Тимишоара'],
    Belgrade: ['Belgrade', 'Белград'],
    Debrecen: ['Debrecen', 'Дебрецен'],
    Szolnok: ['Szolnok', 'Сольнок'],
    Budapest: ['Budapest', 'Будапешт'],
    Kosice: ['Kosice', 'Кошице'],
    Uzhgorod: ['Uzhgorod', 'Ужгород'],
    Gyor: ['Györ', 'Дьёр'],
    Bratislava: ['Bratislava', 'Братислава'],
    Vienna: ['Vienna', 'Вена'],
    Bruenn: ['Brünn', 'Брюнн'],
    Ostrau: ['Ostrau', 'Острава'],
    Zilina: ['Zilina', 'Жилина'],
    Prague: ['Prague', 'Прага'],
    Zagreb: ['Zagreb', 'Загреб'],
    Nis: ['Nis', 'Ниш'],
    Sofia: ['Sofia', 'София']
  };
  const BIG = 1e6,
    r1 = v => v.toFixed(1);

  function months(map, FR, res, monthEnd) {
    const N = need('railways.js'),
      P = N.ROADS,
      net = res.net,
      T0 = res.early.months,
      L = N.start({ g: { pace: 1, beyond: 0.75, fresh: 1, slow: 1 } }),
      out = [],
      n = res.total;
    const PL = net.pool ? N.POOL : null,
      x0 = res.meta.opt.german === 'model' ? 1.1 : 1,
      sr = PL ? res.men.S.p50[T0] / 5741 : 1,
      red = i => {
        const l = PL.first.red;
        let q = 0;
        while (q + 2 < l.length && i > l[q + 1][0]) q++;
        const [a, u] = l[q],
          [b, v] = l[q + 1];
        return (u + (v - u) * Math.min(1, (i - a) / (b - a))) * (1 + ((sr - 1) * i) / 18);
      },
      fleet = PL ? { g: { E: x0, F: x0 }, s: { E: red(0), F: 0.8 * red(0) } } : null;
    for (let z = -1; z < n; z++) {
      const i = Math.max(0, z),
        pr = FR.progress(map, res, 'p50', z, monthEnd(z)).prog,
        p = Float64Array.from(P, r => (pr[r] == null ? -BIG : pr[r])),
        reb = net.reb >= 0 && i >= net.reb;
      if (z >= 0) N.work(L, p, i);
      if (z === T0 - 1) N.beyondHere(L);
      const at = (o, a) => (o[a] ? o[a][i] : null),
        live = ['N', 'C', 'S', 'K'].filter(a => at(net.need, a) != null || at(net.red, a) != null);
      if (!live.length || res.front.C.p50[i] < -2000) {
        out.push(null);
        continue;
      }
      const row = { own: Uint8Array.from(L.own), first: z < 0 };
      for (const x of ['g', 's']) {
        const ask = {},
          want = {},
          cut = {};
        for (const a of live) {
          const w = at(x === 'g' ? net.need : net.red, a);
          if (w == null) continue;
          want[a] = w;
          ask[a] = N.asks(w, x === 'g' ? at(net.lim, a) : null);
          cut[a] = at(net.cut, a) || 0;
        }
        const got = N.bring(L, x, ask, i, reb, x === 'g' ? cut : null, true),
          drove = {},
          sd = L[x],
          h = x === 'g' ? L.own : L.hs,
          range = net.far[x === 'g' ? 0 : 1][i],
          s = {
            load: Float32Array.from(N.LOAD),
            full: new Uint8Array(N.nR),
            broken: [],
            at: [],
            heads: [],
            need: 0,
            got: 0,
            haul: 0,
            nFull: 0,
            nUsed: 0
          };
        for (let e = 0; e < N.nR; e++) {
          if (N.LOAD[e] >= 1) {
            s.nUsed++;
            if (N.CAP[e] - N.LOAD[e] < 1.5) {
              s.full[e] = 1;
              s.nFull++;
            }
          }
          if (h[N.RA[e]] && h[N.RB[e]] && sd.age[e] < 0 && L.ex[e]) s.broken.push(e);
        }
        const road = {};
        for (const a in got) {
          const lim = x === 'g' ? at(net.lim, a) : null;
          road[a] = { k: lim != null && got[a].trains > lim ? lim / got[a].trains : 1, km: got[a].km };
          if (got[a].at.length) {
            s.need += want[a];
            s.got += Math.min(want[a], got[a].trains * road[a].k);
          }
        }
        if (PL && i >= T0) {
          for (const a in got) {
            const f = at(net.fwd[x], a),
              t = at(x === 'g' ? { [a]: res.works['c' + a] } : { [a]: res.works['v' + a] }, a);
            drove[a] = f == null || !(t > 0) ? 1 : Math.min(1, f / (x === 'g' ? t : Math.min(t, want[a])));
          }
          s.lorry = { used: net.pool[x].used[i], order: net.pool[x].order[i] };
        } else if (PL) {
          const v = PL.first.wx[i] || 1,
            Rr = {},
            was = a => (z > 0 ? res.front[a].p50[z - 1] : 0),
            go = a =>
              z < 0
                ? 0
                : (a === 'S'
                    ? res.front.S.p50[z] + res.front.A.p50[z] - was('S') - (z > 0 ? was('A') : 0)
                    : res.front[a].p50[z] - was(a)) * (x === 'g' ? 1 : -1),
            P = fleet[x],
            C = PL.lift[x] * P.F;
          for (const a in got)
            if (got[a].at.length)
              Rr[a] = { t: got[a].trains * road[a].k, n: want[a], km: N.haul(N.stretches(got[a], x)), v };
          const on = Object.keys(Rr).filter(a => go(a) > 15),
            G = N.grant(C, Rr, on, x);
          let used = 0,
            gone = 0,
            w = 0;
          for (const a in Rr) {
            const r = Rr[a],
              f = N.fed(G[a], r);
            drove[a] = (f * Math.min(r.t, r.n)) / Math.max(1e-9, r.t);
            used +=
              (Math.min(r.t, (on.includes(a) ? 1 : PL.stand[x]) * r.n) * f * Math.max(0, r.km - PL.own)) / v;
            gone += r.n * Math.abs(go(a));
            w += r.n;
          }
          s.lorry = { used: Math.min(1, used / Math.max(1, C)), order: P.F / P.E };
          if (z >= 0) {
            if (x === 'g')
              N.drive(
                P,
                x,
                1,
                s.lorry.used,
                gone / w,
                v < 1 ? 1 : 0,
                0.08 * Math.max(0, PL.first.star[i < 12 ? 0 : 1] * x0 - P.E),
                0
              );
            else {
              N.drive(P, x, 1, s.lorry.used, gone / w, v < 1 ? 1 : 0, 0, 0);
              const e = red(i + 1);
              P.F = Math.min(0.95 * e, P.F + 0.8 * Math.max(0, e - P.E));
              P.E = e;
            }
          }
          s.got = 0;
          for (const a in got)
            if (got[a].at.length)
              s.got += Math.min(want[a], got[a].trains * road[a].k * (drove[a] == null ? 1 : drove[a]));
        }
        const part = N.RULE[x].part(i),
          of = reb ? N.ROADOF45 : N.ROADOF,
          heads = new Set();
        let w = 0,
          k = 0;
        for (let j = 0; j < N.nN; j++) {
          if (!(N.NEED[j] > 0)) continue;
          const a = P[of[N.RD[j]]],
            t = N.GIVE[j] * part * road[a].k,
            km = Math.max(N.ARMY.least[x], (N.GIVE[j] > 0 ? N.HAUL[j] / N.GIVE[j] : N.FAR) + N.ARMY.ahead);
          s.at.push({
            j,
            len: N.FL[j],
            small: want[a] < 1.5,
            head: N.HEAD[j],
            km,
            fed: Math.min(
              1,
              (t * (PL ? (drove[a] == null ? 1 : drove[a]) : Math.min(1, range / km))) /
                ((want[a] * N.FL[j]) / road[a].km)
            )
          });
          if (N.HEAD[j] >= 0) heads.add(N.HEAD[j]);
          w += t;
          k += t * km;
        }
        s.haul = w > 0 ? k / w : null;
        const W = res.works,
          [kT, kH] = x === 'g' ? ['c', 'h'] : ['v', 'y'],
          main = live.filter(a => want[a] != null && (a !== 'K' || W[kT + a][i] != null));
        if (i >= T0 && main.every(a => W[kT + a][i] != null)) {
          s.need = s.got = 0;
          let u = 0,
            z = 0;
          for (const a of main) {
            const t = W[kT + a][i];
            s.need += want[a];
            s.got += Math.min(want[a], PL && at(net.fwd[x], a) != null ? at(net.fwd[x], a) : t);
            if (W[kH + a][i] != null) {
              u += t;
              z += t * W[kH + a][i];
            }
          }
          s.haul = u > 0 ? z / u : null;
        }
        s.heads = [...heads];
        s.at.sort((p, q) => p.fed - q.fed);
        row[x] = s;
      }
      out.push(row);
    }
    return out;
  }

  const SVG = 'http://www.w3.org/2000/svg',
    sv = (tag, at) => {
      const e = document.createElementNS(SVG, tag);
      for (const k in at) e.setAttribute(k, at[k]);
      return e;
    };
  const STEPS = [
      [0, 0.85],
      [6, 1.55],
      [15, 2.6],
      [30, 3.9],
      [50, 5.6]
    ],
    step = t => {
      let k = 0;
      while (k < 4 && t >= STEPS[k + 1][0]) k++;
      return k;
    };
  let CURVE = null;
  const curves = () =>
    CURVE ||
    (CURVE = root.EF_COURSES.map(s => {
      const v = s.split(' '),
        P = [];
      let x = 0,
        y = 0;
      for (let i = 0; i < v.length; i += 2) {
        x += +v[i];
        y += +v[i + 1];
        P.push([x / 10, y / 10]);
      }
      const n = P.length,
        at = p => r1(p[0]) + ' ' + r1(p[1]);
      let d = 'M' + at(P[0]);
      if (n === 2) return d + 'L' + at(P[1]);
      for (let i = 1; i < n - 2; i++)
        d += 'Q' + at(P[i]) + ' ' + at([(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]);
      return d + 'Q' + at(P[n - 2]) + ' ' + at(P[n - 1]);
    }));
  const BAD = 0.5;
  const SEA = new Set([
    'Tallinn',
    'Riga',
    'Liepaja',
    'Memel',
    'Leningrad',
    'Koenigsberg',
    'Danzig',
    'Stettin',
    'Odessa',
    'Nikolaev',
    'Kherson',
    'Sevastopol',
    'Simferopol',
    'Kerch',
    'Taman',
    'Mariupol',
    'Novorossiysk',
    'Tuapse',
    'Sukhumi',
    'Batumi',
    'Constanta',
    'Galati',
    'Makhachkala',
    'Baku',
    'Archangel',
    'Murmansk',
    'Zagreb'
  ]);
  const worst = s => {
    const q = s.at.find(
      z => !z.small && z.len >= 30 && !(z.head < 0 && SEA.has(need('railways.js').D.id[z.j]))
    );
    return q && q.fed < 0.995 ? q : null;
  };
  function spot(q, own, w, h, X, Y, k, box, taken, ours, hard) {
    const x = X[q.j],
      y = Y[q.j],
      hit = (b, c) => b[0] < c[0] + c[2] && c[0] < b[0] + b[2] && b[1] < c[1] + c[3] && c[1] < b[1] + b[3],
      all = [];
    for (const d of hard ? [5, 9] : [5, 11, 18, 26, 36, 48])
      for (const a of [0, 4, 2, 6, 1, 3, 5, 7]) {
        const u = Math.cos((a * Math.PI) / 4),
          v = Math.sin((a * Math.PI) / 4),
          cx = x + u * (d * k + w / 2),
          cy = y + v * (d * k + h / 2);
        all.push([cx - w / 2, cy - h / 2, w, h, d]);
      }
    const clear = all.filter(
      b =>
        b[0] > box[0] + 3 &&
        b[0] + w < box[0] + box[2] - 3 &&
        b[1] > box[1] + 3 &&
        b[1] + h < box[1] + box[3] - 3 &&
        !taken.some(c => hit(b, c))
    );
    const deep = b =>
      Math.min(
        ...[
          [0, 0],
          [w, 0],
          [0, h],
          [w, h],
          [w / 2, 0],
          [w / 2, h]
        ].map(([i, j]) => (own ? 1 : -1) * ours(b[0] + i, b[1] + j))
      );
    let best = hard ? null : all[0],
      c = Infinity;
    for (const b of clear) {
      const v = b[4] + 45 * Math.max(0, 0.3 - deep(b));
      if (v < c) {
        c = v;
        best = b;
      }
    }
    return best;
  }
  function draw(els, row, view, text, taken, wide, ours) {
    const { g, top } = els;
    g.textContent = top.textContent = '';
    if (!row) return;
    const N = need('railways.js'),
      X = N.D.px,
      Y = N.D.py,
      k = view.k,
      [x0, y0, w0, h0] = view.box,
      seen = j => X[j] > x0 - 30 && X[j] < x0 + w0 + 30 && Y[j] > y0 - 30 && Y[j] < y0 + h0 + 30,
      C = curves();
    const put = (to, cls, d, at) => {
      if (d) to.append(sv('path', Object.assign({ class: cls, d }, at || {})));
    };
    let idle = '',
      broken = '';
    const run = ['', '', '', '', ''],
      full = ['', '', '', '', ''];
    for (const x of ['g', 's']) {
      const s = row[x],
        h = x === 'g' ? 1 : 0,
        cut = new Set(s.broken);
      for (let e = 0; e < N.nR; e++) {
        const a = N.RA[e],
          b = N.RB[e];
        if (!(seen(a) || seen(b)) || row.own[a] !== h || row.own[b] !== h) continue;
        if (cut.has(e)) broken += C[e];
        else if (s.load[e] < 1) idle += C[e];
        else (s.full[e] ? full : run)[step(s.load[e])] += C[e];
      }
    }
    put(g, 'r-idle', idle);
    put(g, 'r-broken', broken);
    for (let i = 0; i < 5; i++)
      put(g, 'r-case', run[i] + full[i], { 'stroke-width': r1((STEPS[i][1] + 1.9) * k) });
    for (let i = 0; i < 5; i++) put(g, 'r-run', run[i], { 'stroke-width': r1(STEPS[i][1] * k) });
    for (let i = 0; i < 5; i++)
      put(g, 'r-full', full[i], { 'stroke-width': r1(Math.max(1.55, STEPS[i][1]) * k) });
    let haul = '';
    for (const x of ['g', 's'])
      for (const q of row[x].at)
        if (q.head >= 0 && q.head !== q.j && q.km > 100)
          haul += 'M' + r1(X[q.head]) + ' ' + r1(Y[q.head]) + 'L' + r1(X[q.j]) + ' ' + r1(Y[q.j]);
    put(g, 'r-haul', haul);
    const z = 2.5 * k;
    let sq = '';
    for (const x of ['g', 's'])
      for (const j of row[x].heads)
        if (seen(j))
          sq +=
            'M' +
            r1(X[j] - z) +
            ' ' +
            r1(Y[j] - z) +
            'h' +
            r1(2 * z) +
            'v' +
            r1(2 * z) +
            'h' +
            r1(-2 * z) +
            'z';
    put(g, 'r-head', sq);
    const boxes = taken.slice(),
      fs = 14 * k;
    for (const x of row.first ? [] : ['g', 's']) {
      const q = worst(row[x]);
      if (!q || q.fed >= BAD || !seen(q.j)) continue;
      const [full, short] = text(q),
        place = (t, hard) => {
          const w = wide(t, fs),
            b = spot(q, x === 'g', w, 0.8 * fs, X, Y, k, view.box, boxes, ours, hard);
          return b && [t, w, b];
        },
        [t, w, b] = (short && place(short, true)) || place(full);
      boxes.push(b);
      const cx = Math.max(b[0], Math.min(b[0] + w, X[q.j])),
        cy = Math.max(b[1], Math.min(b[1] + 0.8 * fs, Y[q.j]));
      if (Math.hypot(cx - X[q.j], cy - Y[q.j]) > 9 * k)
        top.append(
          sv('path', {
            class: 'r-lead',
            d: 'M' + r1(X[q.j]) + ' ' + r1(Y[q.j]) + 'L' + r1(cx) + ' ' + r1(cy),
            'stroke-width': r1(k)
          })
        );
      top.append(sv('circle', { class: 'r-bad', cx: X[q.j], cy: Y[q.j], r: r1(2.6 * k) }));
      const e = sv('text', { class: 'r-badt', x: r1(b[0]), y: r1(b[1] + 0.76 * fs), 'font-size': r1(fs) });
      e.textContent = t;
      top.append(e);
    }
  }
  const name = (j, ru) => {
    const n = NAMES[need('railways.js').D.id[j]];
    return n[ru ? 1 : 0];
  };
  const near = (j, p) => {
    const D = need('railways.js').D;
    return Math.hypot(D.px[j] - p[0], D.py[j] - p[1]);
  };
  root.EFSupply = { months, draw, worst, name, near, BAD };
})(self);
