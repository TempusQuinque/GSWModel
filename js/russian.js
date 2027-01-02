(function () {
  const pl = (n, a, b, c) => {
    const k = Math.abs(n) % 100,
      d = k % 10;
    return k > 10 && k < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c;
  };
  self.EF_RU = {
    1945: '1945',
    '#months': [
      'январь',
      'февраль',
      'март',
      'апрель',
      'май',
      'июнь',
      'июль',
      'август',
      'сентябрь',
      'октябрь',
      'ноябрь',
      'декабрь'
    ],
    '#months of': [
      'января',
      'февраля',
      'марта',
      'апреля',
      'мая',
      'июня',
      'июля',
      'августа',
      'сентября',
      'октября',
      'ноября',
      'декабря'
    ],
    '#mon': [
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
    ],
    'Eastern Front Model': 'Модель Восточного фронта',
    'The front on': 'Фронт на',
    'The war is over by': 'Война окончена к',
    Settings: 'Настройки',
    Run: 'Пуск',
    Close: 'Закрыть',
    'Day shown': 'Показанный день',
    'Play from the start': 'Показать с начала',
    Pause: 'Остановить',
    'Map of the front on the chosen day. The table under Details gives the places taken by then.':
      'Карта фронта на выбранный день. Взятые к этому времени города перечислены в таблице в разделе «Подробности».',
    'The front, middle run': 'Фронт, медианный прогон',
    'German-held': 'Занято немцами',
    'Nine runs in ten': 'Девять прогонов из десяти',
    'Half the runs': 'Половина прогонов',
    'Half the runs: {0}': 'В половине: {0}',
    'Nine in ten: {0}': 'В 9 из 10: {0}',
    'Town taken, not taken': 'Город взят, не взят',
    'The war has ended, with the fall of Berlin, in every run.':
      'Война окончилась падением Берлина во всех прогонах.',
    'The war has ended, with the fall of Berlin, in {0}% of the runs.':
      'Война окончилась падением Берлина в {0}% прогонов.',
    'The dotted ground is still held in one run in twenty.':
      'Земля под точками ещё удерживается в одном прогоне из двадцати.',
    'over {0}': 'более {0}',
    '{0} to {1}': '{0} к {1}',
    even: '1 к 1',
    'In nine runs of ten it is {0}.': 'В девяти прогонах из десяти — {0}.',
    'In nine runs of ten it lies between {0} and {1}.': 'В девяти прогонах из десяти — от {0} до {1}.',
    'The war is over': 'Война окончена',
    'in the middle run, since {0}': 'в медианном прогоне — с {0}',
    '{0} m': '{0} млн',
    '{0} km': '{0} км',
    none: 'нет',
    'German army': 'Германская армия',
    'Soviet army': 'Красная армия',
    'Fighting power at the front:': 'Боевая мощь на фронте:',
    ', the two sides about even': ', силы почти равны',
    'in Germany’s favour': 'в пользу Германии',
    'in the Soviet Union’s favour': 'в пользу Советского Союза',
    'It weighs men, tanks and aircraft by quality and supply; garrisons, weather and luck are left out.':
      'Учтены люди, танки и самолёты с поправкой на качество и снабжение, но не гарнизоны, погода и удача.',
    'From June 1941 to the end': 'С июня 1941 г. до конца',
    German: 'Германия',
    Soviet: 'СССР',
    Casualties: 'Потери',
    'Casualties since June 1941': 'Потери с июня 1941 г.',
    'Men are those in the field.': 'Люди — в действующей армии.',
    'German figures are for the East, without allies.': 'Германские данные — по Востоку, без союзников.',
    'Casualties include the missing and prisoners.': 'В потери входят пропавшие без вести и пленные.',
    'War economies': 'Военная экономика',
    Germany: 'Германия',
    'Soviet Union': 'Советский Союз',
    'Armaments, June 1941 = 100': 'Вооружения, июнь 1941 = 100',
    'Tanks made': 'Выпущено танков',
    'Aircraft made': 'Выпущено самолётов',
    'Men sent East': 'Отправлено на Восток, чел.',
    'Fuel against need': 'Горючее, % потребности',
    'Workers from conquests': 'Рабочие с занятых земель',
    'Caucasus oil, m tonnes a year': 'Кавказская нефть, млн т в год',
    'People under Soviet rule': 'Население под советской властью',
    'Tanks made or received': 'Танков выпущено и получено',
    'Aircraft made or received': 'Самолётов выпущено и получено',
    'Men sent to the army': 'Отправлено в армию, чел.',
    'Oil made, m tonnes a year': 'Добыча нефти, млн т в год',
    'Food a head against 1943': 'Продовольствие на душу, % к 1943',
    'Men left to call up': 'Осталось для призыва, чел.',
    'For the month just ended. Tanks and aircraft: each country’s whole output, Allied aid included. Men: those sent to the East. Fuel: 100% is what the real German army of 1943 had for its size. Soviet food: the real 1943 is 100%. Goods per civilian: 100 is the worst month of the real 1942; this figure acts on the war. People: those still under Soviet rule of 191 million. Workers: those taken to Germany since 1943. Before 1943 the people, oil, food, fuel and men left to call up are only shown and do not act on the war.':
      'За истёкший месяц. Танки и самолёты: весь выпуск каждой страны, с помощью союзников. Люди: отправленные на Восток. Горючее: 100% — сколько реальная германская армия 1943 г. имела для своей численности. Советское продовольствие: реальный 1943 г. — 100%. Товары на гражданского жителя: 100 — худший месяц реального 1942 г.; эта величина влияет на ход войны. Население: те из 191 млн, кто остался под советской властью. Рабочие: вывезенные в Германию с 1943 г. До 1943 г. население, нефть, продовольствие, горючее и людской резерв только показаны и на войну не влияют.',
    Details: 'Подробности',
    'When places fall': 'Когда падают города',
    'No place has fallen yet.': 'Ни один город ещё не пал.',
    'As it stands on {0}.': 'Положение на {0}',
    'Fallen: the share of the runs in which the place has fallen, and the median date among them.':
      'Пал: доля прогонов, в которых город пал, и медианная дата среди них.',
    'Retaken: the share in which the Red Army holds it again, and the median date.':
      'Освобождён: доля прогонов, в которых его снова держит Красная армия, и медианная дата.',
    'Half of those runs lie between the two smaller dates.':
      'Половина этих прогонов — между двумя датами мелким шрифтом.',
    Runs: 'Прогоны',
    'Fallen to Germany': 'Взяты Германией',
    'Retaken by the Red Army and held': 'Освобождены Красной армией и удержаны',
    'Taken by the Red Army': 'Взяты Красной армией',
    'Median date': 'Медианная дата',
    'How it works': 'Как она устроена',
    'Each run is one war, a month at a time from June 1941. The front moves along four roads (north, centre, south and the Caucasus) as strength, ground, season and supply allow, and falls back where the one beside it gives way.':
      'Каждый прогон — одна война, месяц за месяцем с июня 1941 г. Фронт движется по четырём дорогам (север, центр, юг и Кавказ), насколько позволяют силы, местность, время года и снабжение, и отходит там, где подаётся соседний.',
    'From 1943 an army attacks where it has the strength and the supplies, stops when they are spent or after some 400 to 900 km, and rebuilds. Only its mobile reserve is moved from front to front; its other divisions stay where the plan puts them. The Germans attack only from when the ground dries in spring until the deep cold, by each year’s real weather. A front left alone digs in, and large towns hold an attacker up.':
      'С 1943 г. армия наступает там, где ей хватает сил и припасов, останавливается, когда они кончаются или пройдено примерно 400–900 км, и восстанавливается. С фронта на фронт перебрасывают только её подвижный резерв; остальные дивизии стоят там, где назначено планом. Немцы наступают только с того дня, когда весной просыхает земля, и до сильных морозов, по настоящей погоде каждого года. Фронт, который не трогают, окапывается, а большие города задерживают наступающего.',
    'Supply comes by rail and goes on by lorry. Lines must be mended, and carry less the newer and longer they are. Lorries bring less the farther they drive, and wear out. An army short of supply fights more weakly.':
      'Снабжение идёт по железной дороге, а дальше на машинах. Линии надо восстанавливать, и чем они новее и длиннее, тем меньше везут. Машины привозят тем меньше, чем дальше ехать, и изнашиваются. Армия, которой не хватает снабжения, воюет слабее.',
    'Strength comes from the economy. Germany’s depends on the war in the West and on how far and how soon it mobilizes. The Soviet Union loses output, recruits, grain and oil with every region, and more with a great centre, whose works feed others. Without Lend-Lease or Baku it runs short of materials and aviation spirit.':
      'Сила идёт от экономики. Германская зависит от войны на Западе и от того, насколько и как скоро страна мобилизуется. Советский Союз с каждым районом теряет выпуск, призывников, хлеб и нефть, а с крупным центром больше: его заводы питают другие. Без ленд-лиза или Баку ему не хватает сырья и авиабензина.',
    'If Soviet civilians are left with less than in the worst month of 1942, work at some point begins to fail. Nobody knows where that point lies, so each run draws its own.':
      'Если советским гражданским остаётся меньше, чем в худший месяц 1942 г., работа в какой-то момент начинает разлаживаться. Где этот предел, неизвестно, поэтому каждый прогон разыгрывает свой.',
    'Both armies lose men by one law: more the larger they and the enemy are, when they attack, and under heavier fire. Fast losses leave replacements less trained and drain the fighting arms first. A retreat costs prisoners, and a rout more.':
      'Обе армии теряют людей по одному закону: больше, когда велики они сами и противник, когда они наступают и когда огонь противника сильнее. При быстрых потерях пополнение обучено хуже, и первыми тают боевые войска. Отступление стоит пленных, а разгром ещё больше.',
    'Germany’s spare bombers attack Soviet works and mine the Volga and the Caspian. Its allies garrison the rear, and the Finns tie down Soviet men. Conquered land slowly yields oil, grain and workers, but costs garrisons. Once far stronger than the Red Army, Germany sends men home.':
      'Свободные германские бомбардировщики бьют по советским заводам и минируют Волгу и Каспий. Союзники Германии занимают гарнизоны в тылу, а финны сковывают советские войска. Занятая земля понемногу даёт нефть, хлеб и рабочих, но требует гарнизонов. Став намного сильнее Красной армии, Германия отпускает людей домой.',
    'Luck varies by season and by front, alike for both sides; each run draws it, and all that is uncertain, afresh. Figures are the middle of the runs. The dotted band on the map holds nine runs in ten, its denser part half.':
      'Удача меняется по сезонам и по фронтам, одинаково для обеих сторон; каждый прогон разыгрывает её и всё неопределённое заново. Цифры — медиана прогонов. В полосе из точек на карте девять прогонов из десяти, в её плотной части половина.',
    'The base case has peace in the West from 1940 and an invasion on 1 June 1941; “The real war” under Settings puts everything as it was. The years 1941–42 are worked out in more detail, but with simpler supply. The rules from 1943 are under Inner workings. A war that turns west ends at Berlin.':
      'В основном варианте мир на Западе с 1940 г. и вторжение 1 июня 1941 г.; «Реальная война» в «Настройках» ставит всё, как было. 1941–42 гг. рассчитаны подробнее, но снабжение в них проще. Правила с 1943 г. — во «Внутреннем устройстве». Война, повернувшая на запад, кончается в Берлине.',
    'It is fitted to the real war of 1941–43 and checked on 1944 and 1945. The check on 1944 is not a clean one: its German prisoners and reinforcements and both armies’ new lorries are put in as they were, and the rules for losses and for a front that falls back with its neighbour were set with that year in view. Beyond the Volga, or at odds beyond about three to one, nothing real tests it.':
      'Она подобрана по реальной войне 1941–43 гг. и проверена на 1944 и 1945 гг. Проверка на 1944 г. не вполне чистая: германские пленные и пополнения этого года и новые грузовики обеих армий взяты такими, какими были, а правила потерь и отхода фронта вслед за соседним подбирались с оглядкой на этот год. За Волгой или при перевесе больше примерно трёх к одному проверить её нечем.',
    'Much rests on judgement, above all luck, how soon after the thaw the Germans attack, losses in retreat, the last reserves of men, what the home front could bear, Soviet output without foreign materials, the yield of conquered land, bombing and mines, how long towns hold, and railways thousands of kilometres long.':
      'Многое держится на суждении, прежде всего удача, срок начала германских наступлений после распутицы, потери при отступлении, последние людские резервы, выносливость тыла, советский выпуск без иностранного сырья, отдача занятых земель, бомбёжки и мины, стойкость городов и железные дороги в тысячи километров.',
    'The railways are typically ten days and a fifth out. The lorries rest on a few real counts.':
      'Железные дороги обычно ошибаются на десять дней и одну пятую. Счёт машин опирается на немногие реальные данные.',
    'It knows the front on its four roads only; between them the map is a sketch.':
      'Она знает фронт только на четырёх дорогах; между ними карта — набросок.',
    'Mud comes in the same months every year (a German attack is free of the spring’s once that year’s ground has dried), and snow is not counted. Railways are not bombed, and the Red Air Force bombs nothing behind the German front.':
      'Грязь приходит каждый год в одни и те же месяцы (германское наступление свободно от весенней, как только в этом году просохнет земля), а снег не учитывается. Железные дороги не бомбят, и советская авиация не бомбит ничего в германском тылу.',
    'The war in the West, Lend-Lease, Japan and the days on which Germany’s allies leave a losing war are fixed beforehand, whatever happens in the East. No army from the West reaches Berlin, and bombing never stops Germany’s works.':
      'Война на Западе, ленд-лиз, Япония и дни, когда союзники Германии выходят из проигранной войны, заданы заранее, что бы ни происходило на Востоке. Армии с Запада до Берлина не доходят, и бомбардировки не останавливают германские заводы.',
    'In a close war a tenth more strength, kept up for three years, mostly decides it. Take such results as even.':
      'В равной войне чаще всего решает десятая доля силы сверху, если она держится три года. Такие результаты следует читать как «поровну».',
    'Run as the real war, the middle run follows 1943 closely and goes about a tenth too far in 1944. Most places are won back within about two months of their real dates; the worst are Orsha, over seven months early, and Minsk and Gatchina, about four out. Berlin falls in the middle of May 1945, under two weeks late: in about one run in six before 1945, and in about one in twelve not by the end of that year.':
      'В варианте реальной войны медианный прогон близко следует за 1943 г., а в 1944 г. заходит примерно на одну десятую дальше. Большинство городов отбито в пределах примерно двух месяцев от реальных дат; хуже всего с Оршей, больше чем на семь месяцев раньше, и с Минском и Гатчиной, где ошибка около четырёх месяцев. Берлин падает в середине мая 1945 г., с опозданием меньше чем на две недели: примерно в каждом шестом прогоне до 1945 г., а примерно в одном из двенадцати он не взят и к концу этого года.',
    'Where the Soviet counter-offensive of November 1942 is held, the German army it would have trapped fights on.':
      'Если советское контрнаступление ноября 1942 г. отбито, германская армия, которую оно окружило бы, воюет дальше.',
    'What it cannot tell you': 'Чего она не скажет',
    'It has no politics: no collapse of morale, no change of government, no peace.':
      'В ней нет политики: ни краха морального духа, ни смены правительства, ни мира.',
    'German edge over the Red Army, man for man':
      'Превосходство немцев над Красной армией, человек на человека',
    'German edge drawn for the run': 'германское превосходство, выпавшее прогону',
    'tanks and aircraft a man': 'танки и самолёты на человека',
    'shells a man': 'снаряды на человека',
    quality: 'качество',
    'Germans and their allies at the front': 'Немцы и их союзники на фронте',
    'German garrisons behind the front': 'Германские гарнизоны за линией фронта',
    'of them against Soviet partisans': 'из них против советских партизан',
    'Soviet army in the field': 'Советская действующая армия',
    'Soviet fighting power left by fuel and food':
      'боевая мощь Красной армии при её горючем и продовольствии',
    'sent from there to the front in the month': 'отправлено оттуда на фронт за месяц',
    'Front moved, km (+ German advance, − Soviet)': 'Фронт сдвинулся, км (+ наступление немцев, − советское)',
    'A fifth to a third of each army’s power is a mobile reserve of tanks, motorized troops and heavy guns. One front gets at most 2.2 times its even part, and it counts for less in close country. When idle it goes where the enemy struck the month before, or else to where it will attack next.':
      'От пятой части до трети силы каждой армии — подвижный резерв: танки, моторизованные войска и тяжёлая артиллерия. Один фронт получает не больше 2,2 своей ровной доли; на закрытой местности резерв весит меньше. Пока он не наступает, он идёт туда, где противник ударил месяцем раньше, или туда, где сам ударит в следующий раз.',
    'The rest of each army is divided among the three main fronts by plan, not by what the ground there is worth. In 1943 the north has 26%, the centre 41% and the south 33%; from 1944 12, 44 and 43%; where Germany is the weaker side, as in the real war, 23, 34 and 43%. A front short of its part makes up three-tenths of the gap in a month. The real armies massed more on their main fronts, by 5 to 12% of their men.':
      'Остальная часть каждой армии распределена между тремя главными фронтами по плану, а не по ценности земли перед ними. В 1943 г. у севера 26%, у центра 41%, у юга 33%; с 1944 г. 12, 44 и 43%; там, где Германия слабее, как в реальной войне, 23, 34 и 43%. Фронт, которому не хватает до своей доли, за месяц восполняет три десятых разницы. Настоящие армии сильнее сосредоточивались на главных фронтах: на 5–12% своего состава.',
    'An army attacks where its odds pass 1.07 to 1 with the reserve, or 1.2 to 1 without it, and takes the fronts that promise most. The odds count the ground, how long the enemy has dug in, and each side’s supplies against its needs (power 0.3 to 0.6).':
      'Армия наступает, где её перевес больше 1,07 к 1 с резервом или 1,2 к 1 без него, и выбирает фронты, которые сулят больше всего. В перевес входят местность, то, как долго противник окапывался, и запасы каждой стороны по отношению к её потребности (степень 0,3–0,6).',
    'A month of attack uses up a fifth of the reserve. An offensive ends when the reserve, the supplies or the odds are gone; the next waits until the reserve is 70% rebuilt and, where waiting brings supplies in, for four weeks’ stock.':
      'Месяц наступления расходует пятую часть резерва. Наступление кончается, когда нет резерва, снабжения или перевеса; следующее ждёт, пока резерв не восстановлен на 70% и, если ожидание приносит припасы, пока их не накоплено на четыре недели.',
    'Mobile reserve, share of an army’s power': 'Подвижный резерв, доля силы армии',
    'Months to rebuild it': 'За сколько месяцев он восстанавливается',
    'What eight months of digging in adds to the defence':
      'Сколько восемь месяцев окапывания прибавляют обороне',
    'Plans for 1943': 'Планы на 1943 г.',
    'German plan': 'Германский план',
    'Soviet plan': 'Советский план',
    'As strength and supply allow (base)': 'Насколько позволяют силы и снабжение (основа)',
    'Strike in the centre': 'Удар в центре',
    'Strike in the south': 'Удар на юге',
    'Stand on the defensive': 'Стоять в обороне',
    'Dig in and wait': 'Окопаться и ждать',
    'Give ground': 'Отходить',
    'Attack first': 'Ударить первыми',
    'April to December 1943. A chosen front gets the whole mobile reserve and attacks even at poor odds; elsewhere the Germans attack only where they are clearly the stronger. On the defensive they open no offensive that year, save men and dig in deeper. Only in the base does Baku’s railway get extra trains.':
      'Апрель–декабрь 1943 г. Выбранный фронт получает весь подвижный резерв и наступает даже при плохом соотношении сил; на других немцы наступают, только если они явно сильнее. В обороне они в этом году не наступают, берегут людей и глубже окапываются. Дополнительные поезда к Баку идут только в основном варианте.',
    'April to December 1943. Dig in: no offensive until a German one has been stopped, or until September; defences are dug faster and half as deep again. Give ground: it goes back before the blow. The Germans advance a quarter faster, but it loses three-tenths fewer men and half as many prisoners. Attack first: offensives go in sooner and even at poor odds.':
      'Апрель–декабрь 1943 г. Окопаться: никаких наступлений, пока не остановлено германское, или до сентября; окапываются быстрее и в полтора раза глубже. Отходить: армия отступает до удара. Немцы идут на четверть быстрее, но она теряет на три десятых меньше людей и вдвое меньше пленными. Ударить первыми: наступления начинаются раньше и даже при плохом соотношении сил.',
    Offensives: 'Наступления',
    'Fronts attacked at once, average': 'Сколько фронтов атаковано сразу, в среднем',
    'Reserves change fronts by rail, on half of the trains that the lines between can carry; another 8% a month go by road. The whole Soviet reserve of 1943 fills about 5,000 trains, the German about 2,700. In 1941–42 a northern or southern Soviet front with fewer lines than in the real war weighs less.':
      'Резервы меняют фронт по железной дороге, на половине поездов, которые пропускают линии между фронтами; ещё 8% в месяц идут своим ходом. Весь советский резерв 1943 г. — около 5000 поездов, германский — около 2700. В 1941–42 гг. северный или южный советский фронт, к которому ведёт меньше линий, чем в реальной войне, весит меньше.',
    'Trains a day the lines can carry, northern to central front':
      'Поездов в сутки пропустят линии от северного фронта к центральному',
    'Trains a day the lines can carry, central to southern front':
      'Поездов в сутки пропустят линии от центрального фронта к южному',
    'Share of the German mobile reserve, average': 'Доля германского подвижного резерва, среднее',
    'Share of the Soviet mobile reserve, average': 'Доля советского подвижного резерва, среднее',
    'Mobile reserve in hand, of its full strength': 'Подвижный резерв в наличии, от полного',
    'Balance without the mobile reserves, German to Soviet':
      'Соотношение без подвижных резервов, Германия к СССР',
    'German offensive, share of the runs': 'Идёт германское наступление, доля прогонов',
    'Soviet offensive, share of the runs': 'Идёт советское наступление, доля прогонов',
    'German supply needs met': 'Потребности немцев в снабжении покрыты',
    'Effect of its fire on the other army’s losses': 'Во сколько раз её огонь меняет потери другой армии',
    'Soviet flying that aviation spirit allows': 'Советские вылеты при этом авиабензине',
    'Foreign supply still reaching the Soviet Union': 'Иностранная помощь, ещё доходящая до СССР',
    'Men lost, share of that army': 'Людей, % этой армии',
    'Soviet men lost for each German lost': 'Советских потерь на одного потерянного немца',
    'Taken prisoner': 'Взято в плен',
    'Training of replacements, the real war = 1': 'Обучение пополнения, реальная война = 1',
    'Quality, the real December 1942 = 100': 'Качество, реальный декабрь 1942 = 100',
    'Soviet aircraft output that materials allow': 'Советский выпуск самолётов при этом сырье',
    'Soviet tank output that materials allow': 'Советский выпуск танков при этом сырье',
    'Soviet shell output that materials allow': 'Советский выпуск снарядов при этом сырье',
    'Soviet tanks in the rear': 'советские танки в тылу',
    'Soviet aircraft in the rear': 'советские самолёты в тылу',
    'Balance at which a front breaks': 'Соотношение, при котором прорван фронт',
    'Fastest advance through a broken front, km a day':
      'Предел продвижения через прорванный фронт, км в сутки',
    'Weight of the enemy’s fire in losses, power': 'Вес огня противника в потерях, степень',
    'Weight of shells in the balance, power': 'Вес снарядов в соотношении сил, степень',
    'Training lost as losses mount, power': 'Ухудшение обучения с ростом потерь, степень',
    'Soviet prisoners for each km of German advance, share of the Red Army':
      'Советских пленных на километр германского наступления, % Красной армии',
    'How far an army attacks before it must halt, km': 'Сколько армия наступает до остановки, км',
    'How long it then stands, months': 'Сколько она затем стоит, мес.',
    'How long towns hold, times the middle': 'Сколько города держатся, к среднему',
    'From dry ground to the opening of a German offensive, days':
      'От просохшей земли до начала германского наступления, дней',
    'A German offensive can open once the ground has dried where the front stands, by that year’s temperatures and rain, or up to 14 days later; in the Caucasus not before 15 April. From then on that spring’s mud no longer slows a German attack. At Moscow that is 2 May 1943, 16 May 1944 and 30 May 1945; at Kuybyshev 6 May, 12 May and 1 June.':
      'Германское наступление может начаться, когда там, где стоит фронт, просохнет земля, по температуре и дождям того года, или до 14 дней позже; на Кавказе не раньше 15 апреля. С этого дня весенняя распутица германское наступление больше не замедляет. У Москвы это 2 мая 1943 г., 16 мая 1944 г. и 30 мая 1945 г.; у Куйбышева 6 мая, 12 мая и 1 июня.',
    'A German offensive must stop on a day drawn from 5 to 25 December, two weeks sooner beyond the Urals, or when the average temperature at the front, by monthly records, first falls to −10 °C: at Moscow on 5 December 1941; on the Volga not before February in the mild winter of 1943–44, and at the end of November in 1944 and 1945.':
      'Германское наступление должно остановиться в разыгранный день с 5 по 25 декабря, за Уралом на две недели раньше, либо когда средняя температура на фронте, по месячным данным, впервые опустится до −10 °C: под Москвой 5 декабря 1941 г.; на Волге мягкой зимой 1943–1944 гг. не раньше февраля, а в 1944 и 1945 гг. в конце ноября.',
    'German offensive season ends, at the latest': 'Конец сезона германских наступлений, самое позднее',
    'Pace of the German railway crews, times the middle': 'Темп германских путевых бригад, к среднему',
    'Beyond the front of January 1943, times that': 'За линией фронта января 1943 г., к этому',
    'Trains a day each way on a German line just opened':
      'Поездов в сутки в каждую сторону на только что открытой германской линии',
    'Fall of a German line’s capacity with its length, power':
      'Падение провозной способности германской линии с длиной, степень',
    'What a railway newly taken by the Red Army carries':
      'Сколько везёт железная дорога, только что взятая Красной армией',
    'Lend-Lease metal the Soviets buy with gold instead': 'Металл ленд-лиза, который СССР покупает за золото',
    'Lend-Lease aviation spirit the Soviets buy with gold':
      'Авиабензин ленд-лиза, который СССР покупает за золото',
    'Lend-Lease explosives the Soviets buy with gold':
      'Взрывчатка ленд-лиза, которую СССР покупает за золото',
    'Soviet troops of both kinds sent to the front in a month':
      'Советских войск из тех и других на фронт за месяц',
    'Soviet works moved from a region that falls': 'Советских заводов вывезено из павшего района',
    'Soviet people who get away from it': 'Советских жителей ушло из него',
    'Yield of captured grain land': 'Отдача захваченных хлебных земель',
    'Yield of captured Caucasus oilfields, at most': 'Отдача захваченных кавказских промыслов, не более',
    'Inner workings': 'Внутреннее устройство',
    'On {0}; monthly figures for {1}. Middle of the runs, each row by itself.':
      'На {0}; помесячные показатели — за {1} г. Медиана прогонов, каждая строка сама по себе.',
    'Nothing to show before the first month of the war.': 'До первого месяца войны показывать нечего.',
    '1941–42 goes by other rules: only the losses, the movement and the lines behind the Red Army are shown.':
      '1941–42 гг. считаются по другим правилам: показаны только потери, движение фронта и линии за Красной армией.',
    'The balance at the front': 'Соотношение сил на фронте',
    'Balance, German to Soviet': 'Соотношение, Германия к СССР',
    'The four roads': 'Четыре дороги',
    North: 'Север',
    Centre: 'Центр',
    South: 'Юг',
    Caucasus: 'Кавказ',
    'Share of the German force': 'Доля германских сил',
    'Share of the Soviet force': 'Доля советских сил',
    'German supply trains a day': 'Германских поездов снабжения в сутки',
    'Soviet supply trains a day': 'Советских поездов снабжения в сутки',
    'German haul from the railhead, km': 'Подвоз немцев от конечной станции, км',
    'Soviet haul from the railhead, km': 'Подвоз советских войск от конечной станции, км',
    'Losses in the month': 'Потери за месяц',
    'The rules from 1943': 'Правила с 1943 г.',
    'What moves the result most': 'Что сильнее всего влияет на исход',
    'Each run draws some 250 figures: those below, and others for 1941–42 and the German economy. A few do most of the work. Their rough share of the spread between runs, in the base case:':
      'Каждый прогон разыгрывает около 250 величин: те, что ниже, и другие — для 1941–42 гг. и германской экономики. Основную работу делают немногие. Их примерная доля в разбросе между прогонами, в основном варианте:',
    'How far an army attacks before it must halt, and how long it then stands: 30% for the date of Chelyabinsk’s fall, about 15% for Kuybyshev’s and 17% for the southern front at the end of 1943.':
      'Как далеко армия наступает, прежде чем остановиться, и сколько потом стоит: 30% для даты взятия Челябинска, около 15% для Куйбышева и 17% для южного фронта в конце 1943 г.',
    'Moscow’s defences in 1942: 9% for the Red Army’s size at the end of 1943. The exchange of losses in 1941–42: 5%.':
      'Оборона Москвы в 1942 г.: 9% для численности Красной армии в конце 1943 г. Размен потерь в 1941–42 гг.: 5%.',
    'How many men peace in the West frees for the East: 12% for the German army’s size at the end of 1943. The rate of loss on a fighting front: 12%.':
      'Сколько людей мир на Западе высвобождает для Востока: 12% для численности германской армии в конце 1943 г. Уровень потерь на действующем фронте: 12%.',
    'Luck: a quarter to a half for where the fronts stand.':
      'Удача: от четверти до половины для положения фронтов.',
    'Four figures in five: under 1% for any main result.':
      'Четыре величины из пяти: менее 1% для любого из главных итогов.',
    'What each run draws': 'Что разыгрывается',
    'Drawn once a run': 'Один раз на прогон',
    Between: 'В пределах',
    '5–25 Dec.': '5–25 декабря',
    'German tanks fielded for 1,000 men, at most': 'Германских танков на 1000 человек, не более',
    'German aircraft fielded for 1,000 men, at most': 'Германских самолётов на 1000 человек, не более',
    'Weight of Soviet fuel shortage, power': 'Вес нехватки горючего у СССР, степень',
    'Weight of Soviet food shortage, power': 'Вес нехватки продовольствия у СССР, степень',
    'Soviet men left to call up, January 1943': 'Советский людской резерв, январь 1943',
    '1.6–2.4 m': '1,6–2,4 млн',
    'Every value between the two ends is as likely as another; only what a sortie does more often falls below the middle. Where no army is named, both are meant. Luck is drawn each quarter for each side and front.':
      'Все значения между двумя концами равновероятны; только действие вылета чаще оказывается ниже середины. Где армия не названа, речь об обеих. Удача разыгрывается каждый квартал для каждой стороны и каждого фронта.',
    'Base case': 'Основной вариант',
    'The real war': 'Реальная война',
    'The base case': 'Основной вариант',
    'A variant': 'Свой вариант',
    'About this setting': 'Об этой настройке',
    '400 (quicker)': '400 (быстрее)',
    '1,600 (as shown on opening)': '1600 (как при открытии)',
    'More runs give steadier figures.': 'Чем больше прогонов, тем устойчивее цифры.',
    'Run until': 'Считать до',
    'December 1943': 'Декабрь 1943',
    'December 1944': 'Декабрь 1944',
    'December 1945': 'Декабрь 1945',
    'Every run starts in June 1941. The choice does not change the years to 1943.':
      'Каждый прогон начинается в июне 1941 г. На годы до 1943 выбор не влияет.',
    "Germany's war effort": 'Военные усилия Германии',
    'German mobilization': 'Германская мобилизация',
    '0: held at the level of June 1941': '0: на уровне июня 1941 г.',
    '0.67: two-thirds of it (base)': '0,67: две трети роста (основа)',
    '1: as in the real war': '1: как в реальной войне',
    'The share of Germany’s real growth in men under arms after June 1941. Armaments follow it unless set below.':
      'Доля реального роста численности вооружённых сил Германии после июня 1941 г. Вооружения следуют за ней, если ниже не выбрано иное.',
    'German armaments effort': 'Германское производство вооружений',
    'As the mobilization of men (base)': 'Как мобилизация людей (основа)',
    '0.5: half the real growth': '0,5: половина реального роста',
    'The share of the real growth of German armaments after June 1941. Fewer men called up would have left more hands for the works.':
      'Доля реального роста выпуска вооружений после июня 1941 г. При меньшем призыве у заводов осталось бы больше рук.',
    'When Germany mobilizes': 'Когда Германия мобилизуется',
    'As in the real war (base)': 'Как в реальной войне (основа)',
    'Six months sooner': 'На полгода раньше',
    'Twelve months sooner': 'На год раньше',
    'War in the West': 'Война на Западе',
    'None: peace since 1940 (base)': 'Нет: мир с 1940 г. (основа)',
    'Half the real claims': 'Половина реального бремени',
    'As in the real war': 'Как в реальной войне',
    'What it takes of Germany’s men, armaments and oil; its fighting is not followed. In the real war without it, peace in the West comes in January 1943 and takes a year to tell.':
      'Сколько германских людей, вооружений и нефти она отнимает; бои там не прослеживаются. В реальной войне без неё мир на Западе наступает в январе 1943 г. и сказывается целый год.',
    'German draw-down': 'Сокращение германской армии',
    'Once 10 to 1 the stronger (base)': 'При перевесе 10 к 1 (основа)',
    'Once 5 to 1 the stronger': 'При перевесе 5 к 1',
    'Never: kept at full strength': 'Никогда: полная численность',
    'Once Germany’s field army is this many times the stronger it sends men home, at most a twelfth of them a month, keeping its garrisons and that superiority; its allies go in proportion. It calls men back if the balance falls under half of that.':
      'Когда германская полевая армия сильнее во столько раз, людей отпускают домой, не более двенадцатой части в месяц, с сохранением гарнизонов и этого перевеса; союзники уходят в той же пропорции. Если перевес падает ниже половины, людей призывают снова.',
    '1941–42': '1941–42',
    'Each run’s 1943 starts from the December 1942 that these choices give.':
      '1943 год каждого прогона начинается с того декабря 1942 г., который дали эти решения.',
    'From 1943': 'С 1943 г.',
    'The fighting': 'Боевые действия',
    'Fortunes of war': 'Военная удача',
    "Twice the real war's size (base)": 'Вдвое больше реальной (основа)',
    "The real war's size": 'Как в реальной войне',
    'From 1943 operations go better or worse than strength alone would give, by season and by front: mostly a little, about one season in six brilliantly or badly. Bad luck tells most against an attacker far from his railheads. The real war’s size is the one that war suggests by itself; the base doubles it, since one war cannot settle it.':
      'С 1943 г. операции идут лучше или хуже, чем дала бы одна сила, по сезонам и по фронтам: чаще немного, примерно в одном сезоне из шести блестяще или плохо. Неудача сильнее всего бьёт по наступающему вдали от его железных дорог. Реальный размер — тот, на который указывает сама реальная война; в основном варианте он удвоен, потому что по одной войне его не установить.',
    Partisans: 'Партизаны',
    "As in the real war's rear (base)": 'Как в реальном тылу (основа)',
    None: 'Нет',
    'Twice as many': 'Вдвое больше',
    'Bands grow over two years in each region taken, most in forest country. They tie down German troops and cut railways. In the base about one person in a hundred in forest country is in them at the peak, as in the real war.':
      'Отряды растут два года в каждом занятом районе, больше всего в лесах. Они сковывают германские войска и режут железные дороги. В основном варианте на пике в лесных краях в них примерно один человек из ста, как в реальной войне.',
    'The Soviet side': 'Советская сторона',
    'Soviet fuel stocks in 1941': 'Советские запасы горючего в 1941 г.',
    "Two to three months' needs (base)": 'На два–три месяца (основа)',
    "Six months' needs": 'На шесть месяцев',
    'Fuel in store when the war begins, in months of the army’s needs. It fills the gaps in supply, and part is lost with the land. No real figure was found: the base draws 1.5 to 3.5 months.':
      'Запас горючего к началу войны, в месяцах потребности армии. Им покрывают нехватку, а часть теряется с территорией. Реальных данных не найдено: в основном варианте разыгрывается от 1,5 до 3,5 месяца.',
    'People who get away east': 'Ушедшие на восток',
    'A fifth to a quarter (base)': 'От пятой до четвёртой части (основа)',
    'Two in five': 'Двое из пяти',
    'The share of a fallen region’s people who escape. They must be fed, they work, and some of their men can be called up. The real evacuation of 1941–42 moved 16.5 million by the usual count, a fifth to a quarter.':
      'Доля жителей павшего района, которая уходит. Их надо кормить, они работают, и часть мужчин можно призвать. Реальная эвакуация 1941–42 гг. по обычной оценке охватила 16,5 млн человек, от пятой до четвёртой части.',
    'Soviet call-up': 'Советский призыв',
    'At the real 1943 rate per head (base)': 'Реальный темп 1943 г. на душу (основа)',
    'Half as much again, from 1943': 'В полтора раза больше, с 1943 г.',
    'Doubled, from 1943': 'Вдвое больше, с 1943 г.',
    'The base calls up 330,000 a month from 122 million, in proportion to the people still held, while men are left. A harder call-up also takes men from work, once: doubled, as many again as were left in January 1943.':
      'В основном варианте призывают 330 000 человек в месяц из 122 млн, пропорционально удержанному населению, пока есть люди. Более жёсткий призыв один раз берёт людей и с производства: удвоенный — ещё столько же, сколько оставалось в январе 1943 г.',
    Japan: 'Япония',
    'Stays out (base)': 'Не вступает (основа)',
    'Takes the Pacific provinces, Aug. 1945': 'Берёт Приморье, август 1945 г.',
    'Run the model': 'Запустить модель',
    'Back to the base case': 'Вернуться к основному варианту',
    '1,600 runs take up to a minute on a computer and longer on a phone.':
      '1600 прогонов занимают до минуты на компьютере и дольше на телефоне.',
    'The middle of {0} runs.': 'Медиана {0} прогонов.',
    'Germany at peace in the West since 1940.': 'Германия в мире с Западом с 1940 г.',
    'The real war, with one setting changed.': 'Реальная война с одной изменённой настройкой.',
    'The real war, with {0} settings changed.': 'Реальная война; изменено настроек: {0}.',
    'The real war, every setting as it was.': 'Реальная война, всё как было.',
    'The base case with one setting changed': 'Основной вариант с одной изменённой настройкой',
    'The base case with {0} settings changed': 'Основной вариант; изменено настроек: {0}',
    'with one setting changed': 'с одной изменённой настройкой',
    'with {0} settings changed': '(изменено настроек: {0})',
    '{0} runs': (s, n) => s + ' ' + pl(n, 'прогон', 'прогона', 'прогонов'),
    '{0} settings differ from the base case (listed under Settings)':
      'отличий от основного варианта: {0} (перечислены в «Настройках»)',
    'The base case. Press Run to see it.': 'Основной вариант. Нажмите «Пуск», чтобы его увидеть.',
    'One setting differs from the base case': 'Одна настройка отличается от основного варианта',
    '{0} settings differ from the base case': n =>
      n +
      ' ' +
      pl(n, 'настройка отличается', 'настройки отличаются', 'настроек отличаются') +
      ' от основного варианта',
    'Press Run to see it.': 'Нажмите «Пуск».',
    'Press Run to see them.': 'Нажмите «Пуск».',
    '{0} changed': 'изменено: {0}',
    'base {0}': 'основа: {0}',
    'the real war {0}': 'реальная война: {0}',
    'not yet run': 'ещё не рассчитано',
    yes: 'да',
    no: 'нет',
    Custom: 'Своё',
    'Three lines': 'Три рубежа',
    'All seven': 'Все семь',
    'The model cannot be started in this viewer ({0}). The results shown are the base case.':
      'Модель не запускается в этой программе ({0}). Показан основной вариант.',
    'The model stopped: {0}.': 'Модель остановилась: {0}.',
    'it could not be loaded': 'не удалось загрузить',
    '{0} of {1} runs': '{0} из {1} прогонов',
    '{0} runs in {1} seconds.': (s, t, n) =>
      s + ' ' + pl(n, 'прогон', 'прогона', 'прогонов') + ' за ' + t + ' с.',
    'The run failed: {0}': 'Прогон не удался: {0}',
    'The base case, as computed when the page was built.':
      'Основной вариант, рассчитанный при создании страницы.',
    'German supply': 'Германское снабжение',
    'Defensive lines prepared and manned in 1941 beyond what was done. Three lines: the Dvina thinly, the Dvina–Dnieper strongly and three weeks sooner than in reality, the Stalin Line in the Ukraine thinly. All seven: every line strongly. They share one pool of second-echelon divisions, larger with more men in the west and with the alert; how long each holds is worked out in each run.':
      'Оборонительные рубежи, подготовленные и занятые в 1941 г. сверх того, что было сделано. Три рубежа: Двина — слабо, Двина — Днепр — прочно и на три недели раньше, чем в реальности, линия Сталина на Украине — слабо. Все семь: каждый прочно. У них общий запас дивизий второго эшелона, больше при больших силах на западе и при заблаговременной тревоге; сколько держится каждый, решается в каждом прогоне.',
    'Gold: a neutral America sells for cash, carried in Soviet ships to Vladivostok and without arms: from the spring of 1942 machine tools, aluminium, aviation spirit and some grain (output ×1.03). Lend-Lease adds tanks and aircraft from October 1941 and goes on after 1942 at its real rate of 1943; without its materials output in 1942 is 4% lower.':
      'Золото: нейтральная Америка продаёт за наличные, советские суда везут купленное во Владивосток, но не оружие: с весны 1942 г. станки, алюминий, авиабензин и немного зерна (выпуск ×1,03). Ленд-лиз добавляет танки и самолёты с октября 1941 г. и продолжается после 1942 г. в реальном темпе 1943 г.; без его материалов выпуск 1942 г. на 4% ниже.',
    'Tank and aircraft output from January 1942, against the real, on top of ground lost and foreign supply. ×2 is roughly an industry that lost nothing to the invasion. Manpower is not changed.':
      'Выпуск танков и самолётов с января 1942 г. по отношению к реальному, сверх потери территории и поставок из-за границы. ×2 — примерно промышленность, ничего не потерявшая от вторжения. Численность войск не меняется.',
    'The Volga at Stalingrad': 'Волга у Сталинграда',
    'Shlisselburg (Leningrad cut off)': 'Шлиссельбург (Ленинград отрезан)',
    Shlisselburg: 'Шлиссельбург',
    'Archangel and Kotlas': 'Архангельск и Котлас',
    Moscow: 'Москва',
    Leningrad: 'Ленинград',
    Stalingrad: 'Сталинград',
    Kiev: 'Киев',
    Minsk: 'Минск',
    Kharkov: 'Харьков',
    Rostov: 'Ростов',
    Baku: 'Баку',
    Gorky: 'Горький',
    Kazan: 'Казань',
    Kuybyshev: 'Куйбышев',
    Saratov: 'Саратов',
    Astrakhan: 'Астрахань',
    Archangel: 'Архангельск',
    Vologda: 'Вологда',
    Sverdlovsk: 'Свердловск',
    Perm: 'Пермь',
    Chkalov: 'Чкалов',
    Smolensk: 'Смоленск',
    Ufa: 'Уфа',
    Chelyabinsk: 'Челябинск',
    Kirov: 'Киров',
    Grozny: 'Грозный',
    Guryev: 'Гурьев',
    Voronezh: 'Воронеж',
    Odessa: 'Одесса',
    Riga: 'Рига',
    Murmansk: 'Мурманск',
    Tiflis: 'Тбилиси',
    Magnitogorsk: 'Магнитогорск',
    Tyumen: 'Тюмень',
    Sevastopol: 'Севастополь',
    Vorkuta: 'Воркута',
    Omsk: 'Омск',
    Novosibirsk: 'Новосибирск',
    Krasnoyarsk: 'Красноярск',
    Irkutsk: 'Иркутск',
    Tashkent: 'Ташкент',
    'Alma-Ata': 'Алма-Ата',
    Karaganda: 'Караганда',
    Berlin: 'Берлин',
    Warsaw: 'Варшава',
    Königsberg: 'Кёнигсберг',
    Vienna: 'Вена',
    Budapest: 'Будапешт',
    Bucharest: 'Бухарест',
    Breslau: 'Бреслау',
    Prague: 'Прага',
    Belgrade: 'Белград',
    Lvov: 'Львов',
    Danzig: 'Данциг',
    Cracow: 'Краков',
    Sofia: 'София',
    Maikop: 'Майкоп',
    Derbent: 'Дербент',
    Syzran: 'Сызрань',
    Orsk: 'Орск',
    Ukhta: 'Ухта',
    Kurgan: 'Курган',
    Pechora: 'Печора',
    Kemerovo: 'Кемерово',
    Kokchetav: 'Кокчетав',
    Akmolinsk: 'Акмолинск',
    Balkhash: 'Балхаш',
    Aktyubinsk: 'Актюбинск',
    'Kzyl-Orda': 'Кзыл-Орда',
    'Fergana valley': 'Ферганская долина',
    'Eastern Front Model 1941–45': 'Модель Восточного фронта, 1941–45',
    '1941 to 1945': '1941–1945',
    'Tanks at the front': 'Танки на фронте',
    'Aircraft at the front': 'Самолёты на фронте',
    'More Soviet tanks and aircraft stand in the rear: see Inner workings.':
      'В советском тылу стоит ещё больше танков и самолётов: см. «Внутреннее устройство».',
    Armaments: 'Вооружение',
    'Shells a man, the real war = 1': 'Снарядов на человека, реальная война = 1',
    'Tanks lost, of those at the front': 'Танков, % фронтовых',
    'Aircraft lost in battle, of those at the front': 'Самолётов в боях, % фронтовых',
    'An ally counts as 0.6 of a German. The edge is what a German soldier was worth in Soviet ones with the equipment of the real war; the last four lines under it say how far this war’s armies differ from the real ones: above 1 helps the Germans, below 1 the Red Army. From 1945 the centre and Caucasus roads give way to roads into Kazakhstan and Central Asia, not shown. The Soviet tanks and aircraft of 1941–42 are only shown and do not act on those years.':
      'Союзник считается за 0,6 немца. Превосходство — сколько советских солдат стоил германский при вооружении реальной войны; последние четыре строки под ним показывают, насколько армии этой войны отличаются от реальных: больше 1 — в пользу немцев, меньше 1 — в пользу Красной армии. С 1945 г. центральную и кавказскую дороги сменяют дороги в Казахстан и Среднюю Азию; они не показаны. Советские танки и самолёты 1941–42 гг. только показаны и на бои тех лет не влияют.',
    'Balance = German edge × (Germans at the front + 0.6 × allies) ÷ (Soviet men × what fuel and food leave of their power). The edge moves, against the real war, with tanks and aircraft a man (each to the power 0.2), shells a man (0.1 to 0.3), the part of the men who fight (0.3 to 0.6) and quality.':
      'Соотношение = германское превосходство × (немцы на фронте + 0,6 × союзники) ÷ (советские войска × то, что оставляют от их мощи горючее и продовольствие). Превосходство меняется, по сравнению с реальной войной, с танками и самолётами на человека (каждое в степени 0,2), снарядами на человека (0,1–0,3), долей тех, кто воюет (0,3–0,6), и качеством.',
    'An attacker moves 500 to 600 km a month times the natural logarithm of his odds, less in mud and hard country; past the breaking ratio, as fast as supply can follow. The Caucasus front moves with the balance every month, without a mobile reserve.':
      'Наступающий проходит за месяц 500–600 км, умноженные на натуральный логарифм своего перевеса, в распутицу и на трудной местности меньше; за порогом прорыва — так быстро, как успевает снабжение. Кавказский фронт движется каждый месяц по соотношению сил, без подвижного резерва.',
    'Each of the three fronts where either army attacks costs in a month 5.6 to 7.5% of the whole Red Army and 1.8 to 2.4% of the German, at the strengths of January 1943; a quiet front an eighth of that. The share falls as an army grows (power −0.25) and rises with the enemy’s numbers (0.4), better quality (1 for the Red Army, 0.5 for Germany) and fire (0.15 to 0.45), to 11.5% at most in all.':
      'Каждый из трёх фронтов, где наступает любая из армий, стоит за месяц 5,6–7,5% всей Красной армии и 1,8–2,4% германской, при численности января 1943 г.; спокойный фронт — восьмую часть этого. Доля падает с ростом самой армии (степень −0,25) и растёт с численностью противника (0,4), его лучшим качеством (1 для Красной армии, 0,5 для Германии) и огнём (0,15–0,45); всего не больше 11,5%.',
    'Each 100 km won in a month raises losses by about half for the Red Army and doubles them for Germany. Each kilometre given up costs prisoners: 0.01% of the German army in 1943 and 0.07% from the summer of 1944; 0.025 to 0.06% of the Red Army, and no less than 0.058% once the balance against it passes about 1.6 to 1, as in its rout of the summer of 1942.':
      'Каждые 100 км, пройденные за месяц, увеличивают потери Красной армии примерно в полтора раза, германские — вдвое. Каждый оставленный километр стоит пленных: 0,01% германской армии в 1943 г. и 0,07% с лета 1944 г.; 0,025–0,06% Красной армии, и не меньше 0,058%, когда соотношение сил против неё переходит примерно 1,6 к 1, как при разгроме летом 1942 г.',
    'An attack uses 1.1 supply trains a day for each 100,000 Germans, 0.5 for each 100 of their tanks or aircraft, and 1.3 for each 100,000 Soviet soldiers; a front under attack about four-fifths of that, a quiet one a quarter to a half. The rest is stored.':
      'Наступление расходует в сутки 1,1 поезда снабжения на каждые 100 тысяч немцев, 0,5 на каждые 100 их танков или самолётов и 1,3 на каждые 100 тысяч советских солдат; фронт, на который наступают, — около четырёх пятых этого, спокойный — от четверти до половины. Остальное идёт в запас.',
    'German crews mend 170 km of line a day in all, Soviet crews 110; on one line at most 8 km (28 in June 1941), Soviet 24. A great river counts as 120 to 400 km. A new single line opens at 6 trains a day each way (Soviet 10) and comes to 24 in some months; one never fought over carries 36 (Soviet 30). Four-fifths of that can be counted on.':
      'Немецкие бригады восстанавливают в сутки 170 км путей на всех линиях, советские — 110; на одной линии не более 8 км (28 в июне 1941 г.), советские — 24. Большая река считается за 120–400 км. Новая однопутная линия открывается с 6 поездами в сутки в каждую сторону (советская — с 10) и за несколько месяцев доходит до 24; линия, где не воевали, пропускает 36 (советская — 30). Рассчитывать можно на четыре пятых этого.',
    'Lorry work is counted in trains a day times km: 14,500 for the German fleet of June 1941 (60,000 tons), 11,000 for the Soviet of January 1943, less than half in mud. Troops fetch for themselves within 50 km of a railhead, and no column goes beyond 400. Fronts that stand are fed first.':
      'Работа машин считается в поездах в сутки, умноженных на километры: 14 500 для германского автопарка июня 1941 г. (60 000 т), 11 000 для советского января 1943 г., в распутицу меньше половины. В пределах 50 км от станции войска возят сами, а дальше 400 км колонны не ходят. Сначала снабжаются стоящие фронты.',
    'At full work two lorries in five break down in a month, more in mud and on the march; of these three German in ten and one Soviet in twenty are lost for good. A quarter of the broken are mended each month. New German lorries come as in the real 1943, more with peace in the West and as armaments grow; Soviet ones from Moscow and Gorky (42% each), Ulyanovsk and Miass while those stand, and by Lend-Lease.':
      'При полной работе за месяц ломаются две машины из пяти, в распутицу и на марше больше; из них безвозвратно теряются три германские из десяти и одна советская из двадцати. Четверть сломанных каждый месяц чинят. Новые германские машины поступают, как в реальном 1943 г., больше при мире на Западе и с ростом вооружения; советские дают Москва и Горький (по 42%), Ульяновск и Миасс, пока эти города держатся, и ленд-лиз.',
    'The railways behind the middle front, as far as they are mended, weighted by all their trains. About two in five carry supplies on the German side (two in three in 1941), half on the Soviet. The table counts the trains whose loads reach the front. “Needed” is what attacks along the whole front would use.':
      'Железные дороги за медианным фронтом, насколько они восстановлены; толщина — по числу всех поездов. Снабжение везут у немцев примерно два из пяти (в 1941 г. — два из трёх), у советской стороны половина. В таблице — поезда, груз которых доходит до фронта. «Нужно» — столько, сколько израсходовало бы наступление на всём фронте.',
    'What the map shows': 'Что показывает карта',
    'The front': 'Фронт',
    Supply: 'Снабжение',
    'Lorry work, of what they can do': 'Работа машин, от возможной',
    'of them driven on to the front': 'из них довезено до фронта',
    Lorries: 'Автопарк',
    'The fleet, the real January 1943 = 1': 'Автопарк, реальный январь 1943 г. = 1',
    'Lorries in working order': 'Машин на ходу',
    'Work done, of what they could do': 'Работа за месяц, от возможной',
    'What an army’s lorries can move, times the middle': 'Сколько могут перевезти машины армии, от среднего',
    'How fast they wear out, times the middle': 'Как быстро они изнашиваются, от среднего',
    'Railhead, and on by lorry': 'Конечная станция, дальше машинами',
    '{0} of {1}': '{0} из {1}',
    'none short': 'нехватки нет',
    km: 'км',
    'Trains a day': 'Поездов в сутки',
    'under 6': 'до 6',
    'over 50': 'свыше 50',
    'Running full': 'Загружена полностью',
    'Still broken': 'Ещё не восстановлена',
    'Supply trains a day, of those needed': 'Поездов снабжения в сутки, из нужных',
    'Railways running full': 'Дорог загружено полностью',
    'Railhead to front': 'От конечной станции до фронта',
    'Worst-fed stretch': 'Хуже всего снабжается',
    'Tanks lost in a month = rate × √(German × Soviet tanks at the front) × the part of the front that is fighting, at most half of those there. The rate is 0.88 for Soviet tanks and 0.18 for German (0.34 in a retreat); for aircraft 0.25 and 0.09, a quiet front counting half. The Red Army loses another 3.4% of all its aircraft without a fight.':
      'Потери танков за месяц = доля × √(германские × советские танки на фронте) × та часть фронта, где идут бои, не больше половины фронтовых. Доля для советских танков — 0,88, для германских — 0,18 (0,34 при отступлении); для самолётов — 0,25 и 0,09, спокойный фронт считается за половину. Ещё 3,4% всех своих самолётов Красная армия теряет без боя.',
    'About two-thirds of the Red Army’s new tanks and aircraft go to the front, more when it is short. Either army can use only so many for each 1,000 men.':
      'Около двух третей новых танков и самолётов Красной армии идут на фронт, при нехватке больше. Обе армии могут использовать лишь ограниченное их число на 1000 человек.',
    'In both armies about half of the casualties other than prisoners never return.':
      'В обеих армиях из потерь, кроме пленных, около половины не возвращаются в строй.',
    'Quality is trained leaders, seasoned men and method. Losses take the first two, replacements arrive greener the faster men are lost, and method improves with practice.':
      'Качество — это обученные командиры, бывалые солдаты и выучка армии в целом. Потери уносят первых и вторых; чем быстрее тают люди, тем хуже обучено пополнение; выучка растёт с опытом.',
    'Soviet output is the real one of 1943 and 1944, less the regions and hands lost and, without Lend-Lease, the materials. Aircraft follow the aluminium by its square root, shells the explosives (power 0.7), flying the aviation spirit.':
      'Советский выпуск — реальный выпуск 1943 и 1944 гг. за вычетом потерянных районов и рук и, без ленд-лиза, сырья. Самолёты следуют за алюминием по квадратному корню, снаряды — за взрывчаткой (степень 0,7), вылеты — за авиабензином.',
    'Soviet men lost a month on each fighting front, at the real strengths':
      'Советские потери в месяц на каждом воюющем фронте при реальной численности',
    'German men lost a month on each fighting front, at the real strengths':
      'Германские потери в месяц на каждом воюющем фронте при реальной численности',
    'Soviet tanks fielded for 1,000 men, at most': 'Советских танков на 1000 человек, не более',
    'Soviet aircraft fielded for 1,000 men, at most': 'Советских самолётов на 1000 человек, не более',
    'Germany turned to full war production only in 1942. Six months sooner: the same growth comes half a year earlier, and armaments end about 5% higher by July 1944. Twelve months sooner: it goes at twice its real pace until June 1942, and armaments end about 10% higher; a test of the idea rather than something Germany could have done.':
      'Германия перешла к полному военному производству только в 1942 г. На полгода раньше: тот же рост приходит на шесть месяцев раньше, а выпуск вооружений к июлю 1944 г. выше примерно на 5%. На год раньше: до июня 1942 г. рост идёт вдвое быстрее реального, а выпуск в итоге выше примерно на 10%; это проверка мысли, а не то, что Германия могла бы сделать.',
    'Starting the model…': 'Модель запускается…',
    'For runs to December 1945.': 'Для прогонов до декабря 1945 г.',
    'Behind the Red Army stand 1.3 to 2.2 million men, in the districts and on quiet fronts. While it is under five million, 120,000 to 180,000 of them a month go to it.':
      'За Красной армией стоят 1,3–2,2 млн человек, в округах и на спокойных фронтах. Пока в ней меньше пяти миллионов, из них на фронт уходит по 120–180 тыс. в месяц.',
    'To the end of 1944 the war in the West takes the men, armaments and fuel it really took, month by month. Through 1945 it leaves the East seven-tenths of the armaments and fuel of December 1944, about the real average of January to March.':
      'До конца 1944 г. война на Западе месяц за месяцем забирает столько людей, вооружения и горючего, сколько забирала на самом деле. Весь 1945 год она оставляет Востоку семь десятых вооружения и горючего декабря 1944 г. — примерно реальное среднее за январь — март.',
    'In the real war without the West, what it took comes over by twelfths during 1943. The men already lost there stay lost.':
      'В реальной войне без Запада всё, что он забирал, переходит на Восток в течение 1943 г. по двенадцатым долям. Уже погибших там не вернуть.',
    'Soviet troops in the rear and the Far East': 'Советские войска в тылу и на Дальнем Востоке',
    'Soviet troops in the districts, January 1943': 'Советские войска в округах, январь 1943',
    'Soviet troops on quiet fronts, January 1943': 'Советские войска на спокойных фронтах, январь 1943',
    '0.9–1.5 m': '0,9–1,5 млн',
    '0.4–0.7 m': '0,4–0,7 млн',
    '120,000–180,000': '120–180 тыс.',
    'A quarter of the km a side has gone on a road is forgotten each month. When the rest comes to 550 to 750 that army stands for two to four months, whatever its odds.':
      'Каждый месяц четверть километров, пройденных стороной на дороге, забывается. Когда остаток доходит до 550–750, эта армия стоит два–четыре месяца при любом перевесе.',
    'A large town holds an attacker for its weight times the run’s draw, divided by the square root of his odds, in months. Moscow and Stalingrad weigh 2, Gorky 1.5, Saratov 1, Kazan, Kuybyshev and Perm 0.6, the rest 0.2 to 0.5. Past the breaking ratio any but the first two weighs at most 0.2.':
      'Большой город держит наступающего столько месяцев, сколько даёт его вес, умноженный на выпавшее прогону число и делённый на корень из перевеса. Вес Москвы и Сталинграда — 2, Горького 1,5, Саратова 1, Казани, Куйбышева и Перми 0,6, остальных 0,2–0,5. За порогом прорыва любой город, кроме первых двух, весит не больше 0,2.',
    'Lend-Lease comes half by the Pacific and a quarter each by Persia and the Arctic; tanks come by the last two alone, what is bought with gold by the Pacific alone. Persia’s part falls to 45% when Astrakhan is lost, and the Arctic’s ends with Archangel.':
      'Ленд-лиз идёт наполовину через Тихий океан и по четверти через Персию и Арктику; танки — только двумя последними путями, купленное за золото — только через Тихий океан. С потерей Астрахани персидская доля падает до 45%, а арктическая кончается с Архангельском.',
    '×0.5–1.5': '×0,5–1,5',
    'Goods per civilian are what the country makes and receives, less its arms and less 4,000 roubles of 1937 a year for each man in the forces besides his pay. The home front breaks somewhere between the worst month of the real 1942 and 15% below it. Bread counts in the same way, against the year after the harvest of 1942. Want is felt over six months.':
      'Товары на гражданского жителя — то, что страна производит и получает, за вычетом вооружения и 4000 рублей 1937 г. в год на каждого военного сверх его жалованья. Тыл надламывается где-то между худшим месяцем реального 1942 г. и уровнем на 15% ниже. Хлеб считается так же, от года после урожая 1942 г. Нужда сказывается в течение шести месяцев.',
    'Past that point work falls each month by a fifth of the shortfall, by 7% at most, and arms, harvest and other output with it; short of it, work recovers by 2% a month. The call-up stops once a tenth of the work is lost; those men can still be called later.':
      'За этой точкой работа падает каждый месяц на пятую часть недостачи, но не больше чем на 7%, а с ней вооружение, урожай и прочий выпуск; до неё работа восстанавливается на 2% в месяц. Призыв прекращается, когда потеряна десятая часть работы; этих людей ещё можно призвать позже.',
    'Moscow and its province have 17% of all industry and about 9% of the arms works; Gorky has 6 and 17%. Where less industry is left than arms works, arms output falls with the gap (power 0.3 to 0.7).':
      'На Москву с областью приходится 17% всей промышленности и около 9% оборонных заводов, на Горький — 6 и 17%. Где промышленности остаётся меньше, чем оборонных заводов, выпуск вооружения падает вслед за разрывом (степень от 0,3 до 0,7).',
    'A harvest is eaten from September to August, by the army first. It follows the fuel the army leaves to the farms (power 0.1 to 0.3).':
      'Урожай съедают с сентября по август, и первой ест армия. Он зависит от горючего, которое армия оставляет сёлам (степень 0,1–0,3).',
    'Fuel, shells and the State’s grain are stored region by region. From October 1941 two-fifths a month of what lies within 200 km of the front goes to the rear, as far as an eighth of the town’s trains can carry it; the rest falls with the region. An army thrown back 110 km in a month loses a third of the supplies at its front, and at 200 km more than half.':
      'Горючее, снаряды и государственный хлеб лежат по районам. С октября 1941 г. две пятых в месяц того, что находится в 200 км от фронта и ближе, уходит в тыл, насколько хватает восьмой части поездов города; остальное гибнет вместе с районом. Армия, отброшенная за месяц на 110 км, теряет треть запасов у фронта, на 200 км — больше половины.',
    'Where the Soviet home front breaks, the worst month of 1942 = 100':
      'Где надламывается советский тыл, худший месяц 1942 г. = 100',
    'Weight of the works that feed the Soviet arms works, power':
      'Вес заводов, питающих советские оборонные заводы, степень',
    'Weight of the farms’ fuel in the Soviet harvest, power':
      'Вес горючего для села в советском урожае, степень',
    'Soviet reserve of shells in January 1943, months': 'Советский запас снарядов в январе 1943 г., месяцы',
    'Goods per civilian, worst of 1942 = 100': 'Товары на жителя, минимум 1942 г. = 100',
    'The Soviet home front': 'Советский тыл',
    'bread a head, the worst real year = 100': 'хлеб на душу, худший реальный год = 100',
    'breaking point, on the same scale': 'точка надлома, в той же шкале',
    'Work done, of full effort': 'Работа тыла, от полной',
    'runs in which work has begun to fail': 'прогоны, в которых работа разладилась',
    'Arms output that the works feeding it allow': 'Выпуск вооружения, который допускают заводы-смежники',
    'Fuel for farms and works, of their need': 'Горючее для сёл и заводов, от потребности',
    'Reserve of fuel, months of the real 1943’s use': 'Запас горючего, месяцы расхода реального 1943 г.',
    'Reserve of shells, months of the real army’s use': 'Запас снарядов, месяцы расхода реальной армии',
    'At full strength 51.5% of an army are fighting arms, and they bear 94.5% of its losses other than prisoners; replacements are shared out in the same way. Each month 10 to 30% of what they still lack comes from the rear, as green as recruits.':
      'При полном составе боевые войска — 51,5% армии, и на них приходится 94,5% её потерь, не считая пленных; пополнение делится так же. Каждый месяц 10–30% недостающих бойцов приходит из тылов, такими же необстрелянными, как новобранцы.',
    'Skilled men kept back for the works are 2.9% of the people. When the recruits run out and the Red Army is smaller than the real one, up to 0.08% of the people a month are taken from among them, never more than half in all; each costs the arms works two to four average hands. Dead and captured beyond the real number are missed at work too.':
      'Забронированные квалифицированные рабочие — 2,9% населения. Когда призывники кончаются, а Красная армия меньше реальной, из них берут до 0,08% населения в месяц, но всего не больше половины; каждый обходится оборонным заводам в две–четыре средние пары рук. Погибшие и пленные сверх реального числа тоже выпадают из работы.',
    'Weight in the balance of the part of the men who fight, power':
      'Вес доли воюющих в соотношении сил, степень',
    'Lack of fighting men made up from the rear in a month':
      'Нехватка бойцов, восполняемая из тылов за месяц',
    'What one skilled man taken from Soviet works is worth, in average hands':
      'Сколько средних рабочих стоит один квалифицированный, взятый с советского завода',
    'men who fight': 'доля воюющих',
    'Skilled men taken from work, in all': 'Квалифицированных рабочих взято, всего',
    'Hands at work a head, the real 1943 = 100': 'Рабочих рук на жителя, реальный 1943 г. = 100',
    'Fighting arms, of their full strength': 'Боевые войска, от полного состава',
    'What mobilizing twelve months sooner adds to the German armaments peak':
      'Сколько мобилизация на год раньше прибавляет к пику германских вооружений',
    'Refineries on the Volga and in the Urals make 15 to 35% of the Soviet aviation spirit, less as their own oilfields are lost. Baku makes the rest and ships it first, even when cut off. When Baku falls stocks run down over three months.':
      'Заводы на Волге и Урале дают от 15 до 35% советского авиабензина, и тем меньше, чем больше потеряно их нефтепромыслов. Остальное даёт Баку и, даже отрезанный, отправляет его морем в первую очередь. После падения Баку запасы кончаются за три месяца.',
    'Baku is Germany’s first goal in 1943. From the fall of Stalingrad until Baku falls its railway gets a quarter to three-quarters more trains, with engines and wagons from the southern front. Under another German plan for 1943 the extra trains wait until 1944; on the defensive so does the drive.':
      'Баку — первая цель Германии в 1943 г. С падения Сталинграда и до падения Баку ведущая к нему железная дорога получает на 25–75% больше поездов, с паровозами и вагонами южного фронта. При другом германском плане на 1943 г. дополнительные поезда идут с 1944 г.; в обороне до 1944 г. откладывается и само наступление.',
    'Extra trains for Baku’s railway until the city falls':
      'Сколько поездов добавляют дороге на Баку, пока город не взят',
    'If the Caucasus is cut off by January 1943, the force there is 11.5% of the Red Army, its real part that month, with only its own region’s recruits. Its fighting worth falls by half over a year, and it breaks up once Baku is lost.':
      'Если к январю 1943 г. Кавказ отрезан, там остаётся 11,5% Красной армии, как было на самом деле, и пополняют её только местные призывники. За год её боевая ценность падает вдвое, а с потерей Баку она распадается.',
    'Three German aircraft in ten are bombers. Of those beyond one and a half times the real air force, 30 to 70% leave the front for Soviet works, six times a month and fewer in winter: at full weight to 700 km, not at all beyond 1,000 to 1,200. At first 700 sorties put out a quarter to two-fifths of a region the size of Gorky’s, as in June 1943; later ones do less. Two-fifths of what is out is mended each month, and no region loses more than half at once.':
      'Три германских самолёта из десяти — бомбардировщики. Из тех, что сверх полуторной численности реальной авиации, 30–70% уходят с фронта и летают на советские заводы, шесть раз в месяц, зимой реже: с полной нагрузкой на 700 км, дальше 1000–1200 км вовсе нет. Сначала 700 вылетов выводят из строя от четверти до двух пятых региона величиной с Горьковский, как в июне 1943 г.; потом меньше. Две пятых выведенного из строя восстанавливают каждый месяц, и ни один регион не теряет разом больше половины.',
    'German sorties against Soviet works': 'Германские вылеты на советские заводы',
    'Soviet works put out of action by bombing': 'Советские заводы, выведенные из строя бомбёжкой',
    'Germany’s spare bombers sent against Soviet works':
      'Доля свободных германских бомбардировщиков, посланных на советские заводы',
    'Reach of those bombers, km': 'Досягаемость этих бомбардировщиков, км',
    'What a sortie against works does, times the middle': 'Действие одного вылета на заводы, к среднему',
    'Sorties after which bombing does half as much':
      'Число вылетов, после которого бомбёжка действует вдвое слабее',
    '1,000–1,200': '1000–1200',
    '1,500–4,500': '1500–4500',
    'Of Germany’s allies 400,000 are Finns, for as long as Finland fights. The Red Army keeps at least 0.4 to 0.8 men facing each, never more than 15% of itself; while it is larger than the German side this changes nothing. The other allies find 25 to 75% of the garrisons. Each frees a German for the front, where he would count as 0.6 himself.':
      'Из союзников Германии 400 000 — финны, пока Финляндия воюет. Красная армия держит против каждого не меньше 0,4–0,8 солдата, но не больше 15% своей численности; пока она больше германской стороны, это ничего не меняет. Остальные союзники дают 25–75% гарнизонов. Каждый высвобождает немца для фронта, где сам считался бы за 0,6.',
    'of them found by Germany’s allies': 'из них дают союзники Германии',
    'Finns on their own front': 'Финны на своём фронте',
    'Germany’s other allies': 'Другие союзники Германии',
    'of it held facing the Finns': 'из неё скована против финнов',
    'Soviet men kept facing each Finn, at least': 'Советских солдат против каждого финна, не меньше',
    'Garrison men found by Germany’s other allies': 'Доля гарнизонов, которую дают другие союзники Германии',
    'From the season after Germany reaches the Volga at Stalingrad, boats add 10 to 30% to the trains of its southern front from May to October, and to the centre’s once it has held Gorky for a season; Soviet aircraft take at most half of that. While Astrakhan or Baku is Soviet and within reach, 10 to 30% of the spare bombers lay mines: at first 500 sorties in a month stop a quarter to nearly half of Baku’s oil and of the Lend-Lease by Persia, later ones less.':
      'С сезона, следующего за выходом Германии к Волге у Сталинграда, суда с мая по октябрь добавляют 10–30% к поездам её южного фронта, а когда она продержит Горький один сезон — и центрального; советская авиация отнимает не больше половины этого. Пока Астрахань или Баку остаются советскими и в пределах досягаемости, 10–30% свободных бомбардировщиков ставят мины: сначала 500 вылетов за месяц останавливают от четверти до почти половины бакинской нефти и ленд-лиза через Персию, потом меньше.',
    'German sorties to mine the Volga and the Caspian': 'Германские вылеты на минирование Волги и Каспия',
    'Baku’s oil and Lend-Lease by Persia stopped by mines':
      'Бакинская нефть и ленд-лиз через Персию, остановленные минами',
    'What river boats add to German trains in the south':
      'Что речные суда добавляют к германским поездам на юге',
    'What river boats add to German trains, May to October':
      'Что речные суда добавляют к германским поездам, май–октябрь',
    'Germany’s spare bombers sent to mine the Volga and the Caspian':
      'Доля свободных германских бомбардировщиков, посланных минировать Волгу и Каспий',
    'What a mining sortie does, times the middle': 'Действие одного вылета на минирование, к среднему',
    'Mining sorties after which mines do half as much':
      'Число вылетов на минирование, после которого мины действуют вдвое слабее',
    '1,000–3,000': '1000–3000',
    'Soviet aviation spirit made outside Baku': 'Советский авиабензин, который делают не в Баку',
    Start: 'Начало',
    'Invasion begins': 'Начало вторжения',
    '1 June 1941': '1 июня 1941',
    '22 June 1941': '22 июня 1941',
    'Foreign supply to the Soviet Union': 'Снабжение Советского Союза из-за границы',
    'purchases for gold through Vladivostok': 'закупки за золото через Владивосток',
    'Lend-Lease': 'ленд-лиз',
    'Soviet men in the western districts': 'Советские войска в западных округах',
    'Reality 2.9 million; scenario 3.7 million. The first 670,000 above the real are the second echelon brought forward.':
      'В реальности 2,9 млн; в сценарии 3,7 млн. Первые 670 000 сверх реальных — заранее выдвинутый второй эшелон.',
    'Soviets alerted beforehand': 'Советские войска приведены в готовность заранее',
    'Slower frontier battles, leakier pockets and fewer aircraft caught on the ground in the first 40 days. 0% is reality. At full alert two-fifths less output and plant is lost with the land in 1941.':
      'Медленнее приграничные сражения, менее плотные котлы и меньше самолётов, уничтоженных на земле, в первые 40 дней. 0% — реальность. При полной готовности в 1941 г. с территорией теряется на две пятых меньше выпуска и заводов.',
    'Far East forces held back': 'Дальневосточные войска удержаны на месте',
    'Soviet fighting value per man, tank and aircraft':
      'Боевая ценность советских войск на человека, танк и самолёт',
    'Training, leadership and doctrine, as a multiple of the real Red Army’s; experience in the run comes on top. About ×1.5 is the gap between the armies of 1941–42 and 1944. It tells in losses, in set-piece battles and in how many get out of a pocket, not in the open-country pace.':
      'Подготовка, командование и доктрина — как кратное реальной Красной армии; опыт, полученный в прогоне, добавляется сверху. Около ×1,5 — разница между армиями 1941–42 и 1944 гг. Сказывается на потерях, в подготовленных сражениях и в том, сколько выходит из котла, но не на темпе на открытой местности.',
    'Soviet output, 1942': 'Советское производство, 1942',
    'Soviet defensive lines, 1941': 'Советские оборонительные рубежи, 1941',
    'Lines prepared and manned': 'Подготовленные и занятые рубежи',
    'Soviet choices, 1941': 'Советские решения, 1941',
    'Soviet choice: defend in depth at the frontier': 'Советский выбор: оборона в глубину у границы',
    'Soviet choice: twelve full mechanized corps, not thirty':
      'Советский выбор: двенадцать полных мехкорпусов вместо тридцати',
    'Thirty mechanized corps were planned in February 1941, and most were half-formed in June. Ten or twelve at full strength leave the rifle divisions their men and lorries: a tenth more fighting value a man through 1941.':
      'В феврале 1941 г. планировали тридцать мехкорпусов, и в июне большинство были полусформированы. Десять–двенадцать полного состава оставляют стрелковым дивизиям их людей и автотранспорт: на десятую часть больше боевой ценности на человека в течение 1941 г.',
    'Soviet choice: withdraw from Kiev': 'Советский выбор: отход от Киева',
    'Zhukov: Kiev is given up in August, the pocket is three-tenths of the real, and the freed armies stand before Kleist and Guderian. Budyonny: the line is held to mid-September as in reality and then abandoned, and half the armies get away. Either way those who got away then stand before Kharkov, for about 25 days of German effort under Zhukov and half that under Budyonny; a stand that lasts into December holds through the winter.':
      'Жуков: Киев оставляют в августе, котёл — три десятых реального, а высвобожденные армии встают перед Клейстом и Гудерианом. Будённый: рубеж удерживают до середины сентября, как в действительности, затем оставляют, и уходит половина армий. В любом случае ушедшие затем держат оборону перед Харьковом: около 25 дней германских усилий при Жукове и половину при Будённом; оборона, дотянувшая до декабря, держится всю зиму.',
    "Zhukov's proposal, 29 July": 'предложение Жукова, 29 июля',
    "Budyonny's proposal, 11 September": 'предложение Будённого, 11 сентября',
    "Stavka's weight in 1941": 'Главные силы Ставки в 1941',
    'the Kiev group of fronts': 'Киевская группа фронтов',
    'before Moscow': 'перед Москвой',
    'spread evenly': 'равномерно',
    'Soviet choice: stop the winter offensive in January':
      'Советский выбор: остановить зимнее наступление в январе',
    'Soviet choices, 1942': 'Советские решения, 1942',
    'Soviet choice: no Kharkov offensive in May 1942':
      'Советский выбор: без Харьковского наступления в мае 1942',
    "Stavka's weight in 1942": 'Главные силы Ставки в 1942',
    'In reality the Stavka expected the 1942 blow at Moscow and kept its reserves there, which is why Blue broke through.':
      'В реальности Ставка ждала удара 1942 года под Москвой и держала резервы там, отчего «Блау» и прорвала фронт.',
    'the south': 'на юге',
    'Moscow defences in 1942 slow the attack by': 'Московская оборона 1942 года замедляет наступление на',
    'At the default 65% the real 1942 German army would take Moscow about half the time. Kursk-like defences are about 80%.':
      'При 65% по умолчанию реальная германская армия 1942 года брала бы Москву примерно в половине случаев. Оборона курского типа — около 80%.',
    'German army and supply': 'Германская армия и снабжение',
    'Railhead conversion rate': 'Темп перешивки железных дорог',
    'German plan, 1941': 'Германский план, 1941',
    "The Centre's panzers go south to Kiev in August 1941":
      'Танки «Центра» поворачивают на юг, к Киеву, в августе 1941',
    'As in reality. Off: Typhoon opens two to four weeks earlier, the Kiev pocket is far smaller, and part of the Centre covers the southern flank.':
      'Как в реальности. Выключено: «Тайфун» начинается на две–четыре недели раньше, Киевский котёл намного меньше, часть «Центра» прикрывает южный фланг.',
    'Moscow falls once the Centre is this far beyond the real halt':
      'Москва падает, когда «Центр» уходит настолько дальше реальной точки остановки',
    'An assumption: 80 km is an envelopment of the city. The real halt was about 30 km from the Kremlin.':
      'Допущение: 80 км — охват города. Реальная остановка — около 30 км от Кремля.',
    'German plan, 1942': 'Германский план, 1942',
    'German plan for 1942': 'Германский план на 1942',
    'Moscow only: the whole striking power on one axis (the attack 1.15 × stronger and up to a third longer), no Blue, no Stalingrad, no Caucasus. Then the Stavka’s reserves counter-attack the salient through the summer and autumn, and the November counter-offensive strikes its flanks instead of the Romanians on the Don.':
      'Только Москва: вся ударная мощь на одном направлении (наступление в 1,15 раза сильнее и до трети дольше), без «Блау», Сталинграда и Кавказа. Затем резервы Ставки всё лето и осень контратакуют выступ, а ноябрьское контрнаступление бьёт по его флангам, а не по румынам на Дону.',
    'the south only: Blue': 'только юг: «Блау»',
    'Moscow first, then the south': 'сначала Москва, затем юг',
    'Moscow only': 'только Москва',
    "Share of the south's supply given to the Caucasus": 'Доля снабжения юга, отданная Кавказу',
    'In reality about three-quarters of the reach went to the Caucasus. More reaches Grozny sooner and starves Stalingrad; once the city falls the whole of the south is free for the Caucasus.':
      'В реальности Кавказу досталось около трёх четвертей плеча подвоза. Больше — Грозный берётся раньше, а Сталинград голодает; после падения города весь юг свободен для Кавказа.'
  };
})();
