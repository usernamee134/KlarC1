import type { Module } from '../types.ts';

// A2.1 gastro 07: events — planning a wedding party with the client (lesson 0); the evening of a company anniversary (lesson 1).

export const module: Module = {
  id: 'gastro-a21-07-veranstaltungen', sphere: 'gastro', level: 'A2.1',
  title: 'Feiern und Veranstaltungen', subtitle: 'Свадьба, юбилей, группа гостей: подготовить зал, торт и шампанское.',
  words: [
    { id: 'gas-a21-07-veranstaltung', icon: 'CalendarCheck', de: 'Veranstaltung', pos: 'noun', article: 'die', plural: 'Veranstaltungen', ru: 'мероприятие', note: 'В отелях отдел мероприятий: das Eventmanagement / die Veranstaltungsabteilung.', example: { de: 'Am Samstag haben wir eine große Veranstaltung.', ru: 'В субботу у нас большое мероприятие.', cloze: 'Veranstaltung' } },
    { id: 'gas-a21-07-feier', icon: 'PartyPopper', de: 'Feier', pos: 'noun', article: 'die', plural: 'Feiern', ru: 'праздник, торжество', note: 'die Geburtstagsfeier, die Weihnachtsfeier — корпоратив на Рождество.', example: { de: 'Die Weihnachtsfeier der Firma ist im Dezember.', ru: 'Рождественский корпоратив фирмы в декабре.', cloze: 'Weihnachtsfeier' } },
    { id: 'gas-a21-07-feiern', icon: 'PartyPopper', de: 'feiern', pos: 'verb', ru: 'праздновать', forms: 'er feiert · hat gefeiert', example: { de: 'Die Familie feiert den siebzigsten Geburtstag.', ru: 'Семья празднует семидесятилетие.', cloze: 'feiert' } },
    { id: 'gas-a21-07-hochzeit', icon: 'Heart', imageQuery: 'wedding reception table', de: 'Hochzeit', pos: 'noun', article: 'die', plural: 'Hochzeiten', ru: 'свадьба', note: 'das Brautpaar — жених и невеста, die Braut — невеста, der Bräutigam — жених.', example: { de: 'Im Juni haben wir jedes Wochenende eine Hochzeit.', ru: 'В июне у нас каждые выходные свадьба.', cloze: 'Hochzeit' } },
    { id: 'gas-a21-07-gruppe', icon: 'Users', de: 'Gruppe', pos: 'noun', article: 'die', plural: 'Gruppen', ru: 'группа', example: { de: 'Eine Gruppe von zwanzig Personen kommt um acht.', ru: 'Группа из двадцати человек придёт в восемь.', cloze: 'Gruppe' } },
    { id: 'gas-a21-07-saal', icon: 'Building2', imageQuery: 'banquet hall', de: 'Saal', pos: 'noun', article: 'der', plural: 'Säle', ru: 'зал', note: 'der Festsaal — праздничный зал. Мн. ч.: die Säle.', example: { de: 'Der Saal hat Platz für hundert Gäste.', ru: 'Зал вмещает сто гостей.', cloze: 'Saal' } },
    { id: 'gas-a21-07-teilnehmer', icon: 'UserCheck', de: 'Teilnehmer', pos: 'noun', article: 'der', plural: 'Teilnehmer', ru: 'участник', note: 'die Teilnehmerin — участница. teilnehmen an + Dat — участвовать в.', example: { de: 'Wie viele Teilnehmer erwarten Sie?', ru: 'Сколько участников вы ожидаете?', cloze: 'Teilnehmer' } },
    { id: 'gas-a21-07-anzahl', icon: 'Hash', de: 'Anzahl', pos: 'noun', article: 'die', ru: 'количество, число', note: 'die genaue Anzahl der Gäste — точное число гостей.', example: { de: 'Bitte nennen Sie uns die genaue Anzahl der Gäste.', ru: 'Пожалуйста, сообщите нам точное число гостей.', cloze: 'Anzahl' } },

    { id: 'gas-a21-07-dekoration', icon: 'Flower', imageQuery: 'table flower decoration', de: 'Dekoration', pos: 'noun', article: 'die', plural: 'Dekorationen', ru: 'украшение, декор', note: 'dekorieren — украшать. Разговорно: die Deko.', example: { de: 'Die Dekoration ist weiß und rosa.', ru: 'Декор бело-розовый.', cloze: 'Dekoration' } },
    { id: 'gas-a21-07-torte', icon: 'CakeSlice', imageQuery: 'wedding cake', de: 'Torte', pos: 'noun', article: 'die', plural: 'Torten', ru: 'торт', note: 'der Kuchen — пирог (проще), die Torte — торт с кремом. die Hochzeitstorte.', example: { de: 'Um Mitternacht wird die Torte angeschnitten.', ru: 'В полночь разрезают торт.', cloze: 'Torte' } },
    { id: 'gas-a21-07-sekt', icon: 'Wine', imageQuery: 'glasses of sparkling wine', de: 'Sekt', pos: 'noun', article: 'der', ru: 'игристое вино, шампанское', note: 'Немецкое игристое; Champagner — только из Шампани.', collocation: { de: 'ein Glas Sekt', ru: 'бокал игристого' }, example: { de: 'Zum Empfang gibt es ein Glas Sekt.', ru: 'На приём подают бокал игристого.', cloze: 'Sekt' } },
    { id: 'gas-a21-07-anstossen', icon: 'Wine', de: 'anstoßen', pos: 'verb', ru: 'чокаться (поднимать бокалы)', forms: 'er stößt an · hat angestoßen', note: 'auf + Akk: Wir stoßen auf das Brautpaar an! Prost! / Zum Wohl!', example: { de: 'Alle stoßen auf das Brautpaar an.', ru: 'Все поднимают бокалы за молодожёнов.', cloze: 'stoßen' } },
    { id: 'gas-a21-07-rede', icon: 'Mic', de: 'Rede', pos: 'noun', article: 'die', plural: 'Reden', ru: 'речь', note: 'eine Rede halten — произносить речь. Во время речи не обслуживают столы!', collocation: { de: 'eine Rede halten', ru: 'произносить речь' }, example: { de: 'Der Vater der Braut hält eine Rede.', ru: 'Отец невесты произносит речь.', cloze: 'Rede' } },
    { id: 'gas-a21-07-organisieren', icon: 'ClipboardList', de: 'organisieren', pos: 'verb', ru: 'организовывать', forms: 'er organisiert · hat organisiert', example: { de: 'Frau Albers organisiert alle Veranstaltungen.', ru: 'Госпожа Альберс организует все мероприятия.', cloze: 'organisiert' } },
    { id: 'gas-a21-07-pauschale', icon: 'Receipt', de: 'Pauschale', pos: 'noun', article: 'die', plural: 'Pauschalen', ru: 'фиксированная цена, пакет (за человека)', note: 'die Getränkepauschale — напитки без ограничения за фиксированную цену.', example: { de: 'Die Pauschale kostet neunzig Euro pro Person.', ru: 'Пакет стоит девяносто евро на человека.', cloze: 'Pauschale' } },
    { id: 'gas-a21-07-jubilaeum', icon: 'Award', de: 'Jubiläum', pos: 'noun', article: 'das', plural: 'Jubiläen', ru: 'юбилей (фирмы, годовщина)', note: 'О дне рождения человека обычно говорят runder Geburtstag.', example: { de: 'Die Firma feiert ihr fünfzigjähriges Jubiläum.', ru: 'Фирма празднует пятидесятилетний юбилей.', cloze: 'Jubiläum' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Eine Hochzeit planen',
      de: `Anna und Paul möchten im Juli heiraten. Heute sitzen sie mit Frau Albers im Büro. Frau Albers organisiert die Veranstaltungen im Lindenhof.

„Wie viele Gäste erwarten Sie?“, fragt sie. Anna sagt: „Ungefähr achtzig. Die genaue Anzahl wissen wir noch nicht.“ Frau Albers zeigt ihnen den großen Saal. Er hat Platz für hundert Personen.

Sie sprechen über das Menü, die Getränke und die Dekoration. Zum Empfang soll es Sekt geben. Später kommt eine große Hochzeitstorte. Frau Albers sagt: „Wir haben eine Pauschale: Essen und Getränke kosten zusammen hundertzwanzig Euro pro Person.“ Paul findet das teuer, aber Anna ist begeistert. Bis Juni müssen sie die Anzahl der Gäste nennen.`,
      ru: `Анна и Пауль хотят пожениться в июле. Сегодня они сидят с госпожой Альберс в офисе. Госпожа Альберс организует мероприятия в «Линденхофе».

«Сколько гостей вы ожидаете?» — спрашивает она. Анна говорит: «Примерно восемьдесят. Точного числа мы ещё не знаем». Госпожа Альберс показывает им большой зал. Он вмещает сто человек.

Они говорят о меню, напитках и декоре. На приём должно быть игристое. Позже вынесут большой свадебный торт. Госпожа Альберс говорит: «У нас есть пакет: еда и напитки вместе стоят сто двадцать евро на человека». Паулю это кажется дорого, но Анна в восторге. До июня они должны назвать число гостей.`,
      gloss: { anna: 'Анна (имя)', paul: 'Пауль (имя)', albers: 'Альберс (фамилия)', lindenhof: 'Линденхоф (название)', frau: 'госпожа', möchten: 'хотят', juli: 'июль', heiraten: 'пожениться', heute: 'сегодня', sitzen: 'сидят', büro: 'офис', wie: 'как', viele: 'много', gäste: 'гости', erwarten: 'ожидаете', fragt: 'спрашивает', sagt: 'говорит', ungefähr: 'примерно', achtzig: 'восемьдесят', genaue: 'точное', wissen: 'знаем', noch: 'ещё', zeigt: 'показывает', ihnen: 'им', großen: 'большой', platz: 'место', hundert: 'сто', personen: 'человек', sprechen: 'говорят', über: 'о', menü: 'меню (комплексное)', getränke: 'напитки', zum: 'на (zu + dem)', empfang: 'приём, встреча гостей', soll: 'должно', geben: '(es soll geben) должно быть', später: 'позже', kommt: 'приходит, выносят', große: 'большой', hochzeitstorte: 'свадебный торт', haben: 'имеем', essen: 'еда', kosten: 'стоят', zusammen: 'вместе', hundertzwanzig: 'сто двадцать', euro: 'евро', pro: 'на, за', person: 'человек', findet: 'находит, считает', teuer: 'дорогой', aber: 'но', begeistert: 'в восторге', bis: 'до', juni: 'июнь', müssen: 'должны', nennen: 'назвать', wann: 'когда', was: 'что', wer: 'кто', august: 'август', fünfzig: 'пятьдесят', neunzig: 'девяносто' },
      questions: [
        { q: 'Wann möchten Anna und Paul heiraten?', ru: 'Когда Анна и Пауль хотят пожениться?', options: ['Im Juli', 'Im Juni', 'Im August'], answer: 'Im Juli' },
        { q: 'Wie viele Gäste kommen ungefähr?', ru: 'Сколько примерно придёт гостей?', options: ['Achtzig', 'Hundert', 'Fünfzig'], answer: 'Achtzig' },
        { q: 'Was kostet die Pauschale pro Person?', ru: 'Сколько стоит пакет на человека?', options: ['Hundertzwanzig Euro', 'Neunzig Euro', 'Achtzig Euro'], answer: 'Hundertzwanzig Euro' },
      ],
      translate: [
        { de: 'Wie viele Gäste erwarten Sie?', ru: 'Сколько гостей вы ожидаете?', wrongRu: ['Сколько стоит один гость?', 'Когда придут гости?'] },
        { de: 'Zum Empfang soll es Sekt geben.', ru: 'На приём должно быть игристое.', wrongRu: ['На приём должно быть пиво.', 'На десерт должно быть игристое.'] },
        { de: 'Der Saal hat Platz für hundert Personen.', ru: 'Зал вмещает сто человек.', wrongRu: ['Зал вмещает десять человек.', 'Ресторан вмещает сто человек.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Firmenjubiläum',
      de: `Am Freitagabend feiert eine Hamburger Firma ihr fünfzigjähriges Jubiläum im Lindenhof. Es gibt sechzig Teilnehmer. Oksana und Mehmet arbeiten im Saal, und zwei Aushilfen helfen ihnen.

Um neunzehn Uhr kommen die Gäste. Oksana bietet Sekt an. Dann hält der Chef der Firma eine Rede. Während der Rede servieren die Kellner nicht, und niemand räumt ab. Am Ende stoßen alle auf die Firma an.

Danach beginnt das Essen: drei Gänge. Mehmet erklärt den Aushilfen, wer welchen Tisch bedient. Um Mitternacht gibt es eine große Torte mit der Zahl fünfzig. Die Gäste feiern bis zwei Uhr. Oksana ist müde, aber glücklich, weil alles gut geklappt hat.`,
      ru: `В пятницу вечером гамбургская фирма празднует в «Линденхофе» свой пятидесятилетний юбилей. Шестьдесят участников. Оксана и Мехмет работают в зале, им помогают двое временных помощников.

В девятнадцать часов приходят гости. Оксана предлагает игристое. Потом директор фирмы произносит речь. Во время речи официанты не обслуживают и никто не убирает со столов. В конце все поднимают бокалы за фирму.

После этого начинается ужин: три блюда. Мехмет объясняет помощникам, кто какой стол обслуживает. В полночь выносят большой торт с цифрой пятьдесят. Гости празднуют до двух часов. Оксана устала, но счастлива, потому что всё получилось.`,
      gloss: { oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', lindenhof: 'Линденхоф (название)', am: 'в (an + dem)', freitagabend: 'вечер пятницы', hamburger: 'гамбургская', firma: 'фирма', ihr: 'свой (её)', fünfzigjähriges: 'пятидесятилетний', gibt: '(es gibt) есть', sechzig: 'шестьдесят', arbeiten: 'работают', zwei: 'два, две', aushilfen: 'временные помощники', helfen: 'помогают', ihnen: 'им', um: 'в (о времени)', neunzehn: 'девятнадцать', uhr: 'час(ов)', kommen: 'приходят', gäste: 'гости', bietet: '(bietet an) предлагает', an: '(anbieten, anstoßen) приставка', dann: 'потом', hält: '(eine Rede halten) произносит', chef: 'шеф, начальник', während: 'во время', servieren: 'подают, обслуживают', kellner: 'официанты', niemand: 'никто', räumt: '(räumt ab) убирает', ab: '(abräumen) убирать', ende: 'конец', alle: 'все', danach: 'после этого', beginnt: 'начинается', essen: 'еда, ужин', drei: 'три', gänge: 'блюда (перемены)', erklärt: 'объясняет', wer: 'кто', welchen: 'какой', tisch: 'стол', bedient: 'обслуживает', mitternacht: 'полночь', große: 'большой', zahl: 'число, цифра', fünfzig: 'пятьдесят', bis: 'до', müde: 'устала', aber: 'но', glücklich: 'счастлива', weil: 'потому что', alles: 'всё', gut: 'хорошо', geklappt: '(hat geklappt) получилось', was: 'что', wie: 'как', viele: 'много', wann: 'когда', vierzig: 'сорок', achtzig: 'восемьдесят', zwanzig: 'двадцать', zwölf: 'двенадцать' },
      questions: [
        { q: 'Was feiert die Firma?', ru: 'Что празднует фирма?', options: ['Ihr Jubiläum', 'Eine Hochzeit', 'Weihnachten'], answer: 'Ihr Jubiläum' },
        { q: 'Wie viele Teilnehmer gibt es?', ru: 'Сколько участников?', options: ['Sechzig', 'Fünfzig', 'Achtzig'], answer: 'Sechzig' },
        { q: 'Was machen die Kellner während der Rede?', ru: 'Что делают официанты во время речи?', options: ['Sie servieren nicht.', 'Sie räumen ab.', 'Sie bringen Sekt.'], answer: 'Sie servieren nicht.' },
      ],
      translate: [
        { de: 'Der Chef der Firma hält eine Rede.', ru: 'Директор фирмы произносит речь.', wrongRu: ['Директор фирмы поднимает бокал.', 'Повар произносит речь.'] },
        { de: 'Alle stoßen auf die Firma an.', ru: 'Все поднимают бокалы за фирму.', wrongRu: ['Все уходят из фирмы.', 'Все поднимают бокалы за повара.'] },
        { de: 'Die Gäste feiern bis zwei Uhr.', ru: 'Гости празднуют до двух часов.', wrongRu: ['Гости празднуют до двенадцати часов.', 'Гости уходят в два часа.'] },
      ],
    },
  ],
};
