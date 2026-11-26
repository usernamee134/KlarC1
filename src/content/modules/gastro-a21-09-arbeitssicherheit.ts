import type { Module } from '../types.ts';

// A2.1 gastro 09: work safety — a cut and first aid (lesson 0); a burn, a slippery floor, fire extinguisher and emergency exit (lesson 1).

export const module: Module = {
  id: 'gastro-a21-09-arbeitssicherheit', sphere: 'gastro', level: 'A2.1',
  title: 'Sicherheit bei der Arbeit', subtitle: 'Порез, ожог, скользкий пол: первая помощь на кухне и правила безопасности.',
  words: [
    { id: 'gas-a21-09-unfall', icon: 'TriangleAlert', de: 'Unfall', pos: 'noun', article: 'der', plural: 'Unfälle', ru: 'несчастный случай, авария', note: 'der Arbeitsunfall — несчастный случай на работе; его обязательно записывают.', example: { de: 'In der Küche passieren oft kleine Unfälle.', ru: 'На кухне часто случаются мелкие несчастные случаи.', cloze: 'Unfälle' } },
    { id: 'gas-a21-09-verletzung', icon: 'Bandage', de: 'Verletzung', pos: 'noun', article: 'die', plural: 'Verletzungen', ru: 'травма, ранение', example: { de: 'Die Verletzung ist zum Glück nicht schlimm.', ru: 'Травма, к счастью, не серьёзная.', cloze: 'Verletzung' } },
    { id: 'gas-a21-09-verletzen', icon: 'Bandage', de: 'sich verletzen', pos: 'verb', ru: 'пораниться, получить травму', forms: 'er verletzt sich · hat sich verletzt', example: { de: 'Lisa hat sich an der Hand verletzt.', ru: 'Лиза поранила руку.', cloze: 'verletzt' } },
    { id: 'gas-a21-09-schnittwunde', icon: 'Slice', de: 'Schnittwunde', pos: 'noun', article: 'die', plural: 'Schnittwunden', ru: 'порез, резаная рана', parts: ['Schnitt', 'wunde'], note: 'sich schneiden — порезаться. Ich habe mich geschnitten.', example: { de: 'Die Schnittwunde blutet stark.', ru: 'Порез сильно кровоточит.', cloze: 'Schnittwunde' } },
    { id: 'gas-a21-09-bluten', icon: 'Droplet', de: 'bluten', pos: 'verb', ru: 'кровоточить', forms: 'es blutet · hat geblutet', note: 'das Blut — кровь.', example: { de: 'Der Finger blutet.', ru: 'Палец кровоточит.', cloze: 'blutet' } },
    { id: 'gas-a21-09-pflaster', icon: 'Bandage', imageQuery: 'blue plaster for food industry', de: 'Pflaster', pos: 'noun', article: 'das', plural: 'Pflaster', ru: 'пластырь', note: 'На кухне используют синие пластыри — их легко заметить в еде.', example: { de: 'In der Küche benutzen wir blaue Pflaster.', ru: 'На кухне мы используем синие пластыри.', cloze: 'Pflaster' } },
    { id: 'gas-a21-09-verbandskasten', icon: 'BriefcaseMedical', imageQuery: 'first aid kit', de: 'Verbandskasten', pos: 'noun', article: 'der', plural: 'Verbandskästen', ru: 'аптечка', parts: ['Verbands', 'kasten'], example: { de: 'Der Verbandskasten hängt neben der Tür.', ru: 'Аптечка висит рядом с дверью.', cloze: 'Verbandskasten' } },
    { id: 'gas-a21-09-ersthilfe', icon: 'HeartPulse', de: 'Erste Hilfe', pos: 'phrase', ru: 'первая помощь', note: 'Erste Hilfe leisten — оказывать первую помощь. der Ersthelfer — ответственный за первую помощь.', collocation: { de: 'Erste Hilfe leisten', ru: 'оказать первую помощь' }, example: { de: 'Taras kann Erste Hilfe leisten.', ru: 'Тарас умеет оказывать первую помощь.', cloze: 'Hilfe' } },

    { id: 'gas-a21-09-verbrennung', icon: 'Flame', de: 'Verbrennung', pos: 'noun', article: 'die', plural: 'Verbrennungen', ru: 'ожог', example: { de: 'Bei einer Verbrennung muss man die Haut kühlen.', ru: 'При ожоге нужно охладить кожу.', cloze: 'Verbrennung' } },
    { id: 'gas-a21-09-verbrennen', icon: 'Flame', de: 'sich verbrennen', pos: 'verb', ru: 'обжечься', forms: 'er verbrennt sich · hat sich verbrannt', example: { de: 'Ich habe mich am Ofen verbrannt.', ru: 'Я обжёгся о духовку.', cloze: 'verbrannt' } },
    { id: 'gas-a21-09-kuehlen', icon: 'Snowflake', de: 'kühlen', pos: 'verb', ru: 'охлаждать', forms: 'er kühlt · hat gekühlt', note: 'При ожоге: 10–15 минут под прохладной (не ледяной) водой.', example: { de: 'Kühlen Sie die Hand mit kaltem Wasser.', ru: 'Охладите руку холодной водой.', cloze: 'Kühlen' } },
    { id: 'gas-a21-09-rutschig', icon: 'Waves', de: 'rutschig', pos: 'adj', ru: 'скользкий', example: { de: 'Vorsicht, der Boden ist rutschig!', ru: 'Осторожно, пол скользкий!', cloze: 'rutschig' } },
    { id: 'gas-a21-09-ausrutschen', icon: 'Footprints', de: 'ausrutschen', pos: 'verb', ru: 'поскользнуться', forms: 'er rutscht aus · ist ausgerutscht', note: 'Perfekt с sein: Er ist ausgerutscht.', example: { de: 'Mehmet ist auf dem nassen Boden ausgerutscht.', ru: 'Мехмет поскользнулся на мокром полу.', cloze: 'ausgerutscht' } },
    { id: 'gas-a21-09-feuerloescher', icon: 'FireExtinguisher', imageQuery: 'fire extinguisher', de: 'Feuerlöscher', pos: 'noun', article: 'der', plural: 'Feuerlöscher', ru: 'огнетушитель', parts: ['Feuer', 'löscher'], note: 'Горящее масло нельзя тушить водой! Используют крышку или специальный огнетушитель.', example: { de: 'Wo ist der Feuerlöscher?', ru: 'Где огнетушитель?', cloze: 'Feuerlöscher' } },
    { id: 'gas-a21-09-notausgang', icon: 'DoorOpen', imageQuery: 'emergency exit sign', de: 'Notausgang', pos: 'noun', article: 'der', plural: 'Notausgänge', ru: 'запасной выход', parts: ['Not', 'ausgang'], note: 'Запасной выход нельзя загораживать.', example: { de: 'Vor dem Notausgang dürfen keine Kisten stehen.', ru: 'Перед запасным выходом нельзя ставить ящики.', cloze: 'Notausgang' } },
    { id: 'gas-a21-09-vorsicht', icon: 'TriangleAlert', de: 'Vorsicht', pos: 'noun', article: 'die', ru: 'осторожность', note: 'Vorsicht! — Осторожно! vorsichtig — осторожный.', example: { de: 'Vorsicht, das Messer ist scharf!', ru: 'Осторожно, нож острый!', cloze: 'Vorsicht' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Schnitt in den Finger',
      de: `Es ist Freitagabend, und in der Küche ist viel los. Lisa schneidet schnell Zwiebeln. Plötzlich ruft sie: „Au!“ Sie hat sich in den Finger geschnitten. Die Schnittwunde blutet stark.

Taras ist der Ersthelfer in der Küche. Er holt sofort den Verbandskasten. Zuerst wäscht er sich die Hände und zieht Handschuhe an. Dann drückt er ein sauberes Tuch auf die Wunde. Nach ein paar Minuten blutet es nicht mehr so stark.

Taras klebt ein blaues Pflaster auf den Finger. „Warum blau?“, fragt Lisa. „Weil man es im Essen gut sieht“, erklärt Taras. „Und jetzt ziehst du noch einen Handschuh darüber.“ Herr Brandt schreibt den Unfall ins Verbandbuch. Die Verletzung ist zum Glück nicht schlimm.`,
      ru: `Вечер пятницы, на кухне много работы. Лиза быстро режет лук. Вдруг она кричит: «Ай!» Она порезала палец. Порез сильно кровоточит.

Тарас отвечает на кухне за первую помощь. Он сразу приносит аптечку. Сначала он моет руки и надевает перчатки. Потом прижимает к ране чистую салфетку. Через пару минут кровь идёт уже не так сильно.

Тарас наклеивает на палец синий пластырь. «Почему синий?» — спрашивает Лиза. «Потому что его хорошо видно в еде», — объясняет Тарас. «А теперь надень сверху ещё перчатку». Господин Брандт записывает случай в журнал первой помощи. Травма, к счастью, не серьёзная.`,
      gloss: { leistet: 'оказывает', oksana: 'Оксана (имя)', lisa: 'Лиза (имя)', taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', freitagabend: 'вечер пятницы', küche: 'кухня', viel: 'много', los: '(ist viel los) много работы, оживлённо', schneidet: 'режет', schnell: 'быстро', zwiebeln: 'лук', plötzlich: 'вдруг', ruft: 'кричит', au: 'ай', hat: '(hat geschnitten) порезала', finger: 'палец', geschnitten: 'порезала (sich schneiden)', stark: 'сильно', ersthelfer: 'ответственный за первую помощь', holt: 'приносит', sofort: 'сразу', zuerst: 'сначала', wäscht: 'моет', hände: 'руки', zieht: '(zieht an) надевает', handschuhe: 'перчатки', an: '(anziehen) приставка', dann: 'потом', drückt: 'прижимает', sauberes: 'чистое', tuch: 'салфетка, ткань', wunde: 'рана', nach: 'через', paar: '(ein paar) пара, несколько', minuten: 'минут', mehr: 'больше (nicht mehr — уже не)', so: 'так', klebt: 'клеит', blaues: 'синий', warum: 'почему', blau: 'синий', fragt: 'спрашивает', weil: 'потому что', man: '(безличное)', essen: 'еда', gut: 'хорошо', sieht: 'видит', erklärt: 'объясняет', jetzt: 'теперь', ziehst: 'наденешь', noch: 'ещё', handschuh: 'перчатка', darüber: 'сверху', schreibt: 'пишет, записывает', ins: 'в (in + das)', verbandbuch: 'журнал первой помощи', zum: '(zum Glück) к счастью', glück: 'счастье', schlimm: 'плохой, серьёзный', wer: 'кто', was: 'что', wie: 'как', weiß: 'белый', rot: 'красный' },
      questions: [
        { q: 'Was ist mit Lisa passiert?', ru: 'Что случилось с Лизой?', options: ['Sie hat sich in den Finger geschnitten.', 'Sie hat sich verbrannt.', 'Sie ist ausgerutscht.'], answer: 'Sie hat sich in den Finger geschnitten.' },
        { q: 'Wer leistet Erste Hilfe?', ru: 'Кто оказывает первую помощь?', options: ['Taras', 'Herr Brandt', 'Oksana'], answer: 'Taras' },
        { q: 'Welche Farbe hat das Pflaster?', ru: 'Какого цвета пластырь?', options: ['Blau', 'Weiß', 'Rot'], answer: 'Blau' },
      ],
      translate: [
        { de: 'Die Schnittwunde blutet stark.', ru: 'Порез сильно кровоточит.', wrongRu: ['Порез не кровоточит.', 'Ожог сильно болит.'] },
        { de: 'Er holt sofort den Verbandskasten.', ru: 'Он сразу приносит аптечку.', wrongRu: ['Он сразу вызывает врача.', 'Он потом приносит аптечку.'] },
        { de: 'Die Verletzung ist zum Glück nicht schlimm.', ru: 'Травма, к счастью, не серьёзная.', wrongRu: ['Травма, к сожалению, серьёзная.', 'Ожог, к счастью, не серьёзный.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Sicherheitsschulung',
      de: `Einmal im Jahr gibt es im Lindenhof eine Sicherheitsschulung. Frau Albers erklärt den Mitarbeitern die wichtigsten Regeln.

„Bei einer Verbrennung kühlen Sie die Haut sofort zehn Minuten mit kaltem Wasser. Kein Eis, keine Butter!“ Taras nickt. Letzten Monat hat er sich am Ofen verbrannt.

„Der Boden in der Küche ist oft nass und rutschig. Tragen Sie immer feste Schuhe. Mehmet ist letzte Woche ausgerutscht, aber zum Glück ist nichts passiert.“

Dann zeigt sie den Feuerlöscher und die Notausgänge. „Wenn Fett in der Pfanne brennt, nie Wasser nehmen! Vor dem Notausgang dürfen keine Kisten stehen.“ Am Ende sagt sie: „Arbeiten Sie mit Vorsicht. Jeder Unfall muss gemeldet werden.“`,
      ru: `Раз в год в «Линденхофе» проводят инструктаж по технике безопасности. Госпожа Альберс объясняет сотрудникам самые важные правила.

«При ожоге сразу охлаждайте кожу холодной водой десять минут. Никакого льда, никакого масла!» Тарас кивает. В прошлом месяце он обжёгся о духовку.

«Пол на кухне часто мокрый и скользкий. Всегда носите закрытую обувь. Мехмет на прошлой неделе поскользнулся, но, к счастью, ничего не случилось».

Потом она показывает огнетушитель и запасные выходы. «Если на сковороде горит жир, никогда не берите воду! Перед запасным выходом нельзя ставить ящики». В конце она говорит: «Работайте осторожно. О каждом несчастном случае нужно сообщать».`,
      gloss: { kleben: 'клеить', lindenhof: 'Линденхоф (название)', albers: 'Альберс (фамилия)', taras: 'Тарас (имя)', mehmet: 'Мехмет (имя)', frau: 'госпожа', einmal: 'один раз', jahr: 'год', gibt: '(es gibt) есть, проводится', sicherheitsschulung: 'инструктаж по технике безопасности', erklärt: 'объясняет', mitarbeitern: 'сотрудникам', wichtigsten: 'самые важные', regeln: 'правила', bei: 'при', haut: 'кожа', sofort: 'сразу', zehn: 'десять', minuten: 'минут', kaltem: 'холодной', wasser: 'вода', kein: 'никакой', eis: 'лёд', keine: 'никакой, никакие', butter: 'масло', nickt: 'кивает', letzten: 'прошлом', monat: 'месяц', hat: '(hat sich verbrannt) обжёгся', am: 'о, у (an + dem); в (am Ende)', ofen: 'духовка', boden: 'пол', küche: 'кухня', oft: 'часто', nass: 'мокрый', tragen: 'носите', immer: 'всегда', feste: 'закрытую, прочную', schuhe: 'обувь', letzte: 'прошлой', woche: 'неделя', aber: 'но', zum: '(zum Glück) к счастью', glück: 'счастье', nichts: 'ничего', passiert: 'случилось', dann: 'потом', zeigt: 'показывает', notausgänge: 'запасные выходы', wenn: 'если', fett: 'жир', pfanne: 'сковорода', brennt: 'горит', nie: 'никогда', nehmen: 'берите', vor: 'перед', dürfen: 'можно (keine … dürfen — нельзя)', kisten: 'ящики', stehen: 'стоять', ende: 'конец', sagt: 'говорит', arbeiten: 'работайте', jeder: 'каждый', muss: 'должен', gemeldet: 'сообщён', werden: '(passiv) быть', wie: 'как', was: 'что', wer: 'кто', zweimal: 'дважды', jede: 'каждую', lisa: 'Лиза (имя)', mehl: 'мука' },
      questions: [
        { q: 'Wie oft gibt es die Sicherheitsschulung?', ru: 'Как часто проводится инструктаж?', options: ['Einmal im Jahr', 'Jede Woche', 'Zweimal im Jahr'], answer: 'Einmal im Jahr' },
        { q: 'Was macht man bei einer Verbrennung?', ru: 'Что делают при ожоге?', options: ['Die Haut mit kaltem Wasser kühlen', 'Butter nehmen', 'Ein Pflaster kleben'], answer: 'Die Haut mit kaltem Wasser kühlen' },
        { q: 'Wer ist letzte Woche ausgerutscht?', ru: 'Кто поскользнулся на прошлой неделе?', options: ['Mehmet', 'Taras', 'Lisa'], answer: 'Mehmet' },
      ],
      translate: [
        { de: 'Der Boden ist nass und rutschig.', ru: 'Пол мокрый и скользкий.', wrongRu: ['Пол сухой и чистый.', 'Стол мокрый и скользкий.'] },
        { de: 'Taras hat sich am Ofen verbrannt.', ru: 'Тарас обжёгся о духовку.', wrongRu: ['Тарас порезался ножом.', 'Тарас обжёгся о сковороду.'] },
        { de: 'Jeder Unfall muss gemeldet werden.', ru: 'О каждом несчастном случае нужно сообщать.', wrongRu: ['О несчастных случаях не нужно сообщать.', 'Каждый несчастный случай нужно скрывать.'] },
      ],
    },
  ],
};
