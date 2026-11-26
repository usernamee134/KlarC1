import type { Module } from '../types.ts';

// A1.1 mathe 05: a flat in Vienna — rooms, square metres, floor plan (lesson 0); rent, running costs, price per square metre (lesson 1).

export const module: Module = {
  id: 'mathe-a11-05-wohnung', sphere: 'mathe', level: 'A1.1',
  title: 'Eine Wohnung in Wien', subtitle: 'Комнаты, квадратные метры, аренда: считаем квартиру.',
  words: [
    { id: 'mat-a11-05-wohnung', icon: 'House', imageQuery: 'vienna apartment', de: 'Wohnung', pos: 'noun', article: 'die', plural: 'Wohnungen', ru: 'квартира', example: { de: 'Die Wohnung hat zwei Zimmer.', ru: 'В квартире две комнаты.', cloze: 'Wohnung' } },
    { id: 'mat-a11-05-zimmer', icon: 'DoorClosed', de: 'Zimmer', pos: 'noun', article: 'das', plural: 'Zimmer', ru: 'комната', note: 'Zweizimmerwohnung — двухкомнатная квартира (кухня не считается).', example: { de: 'Das Zimmer ist klein.', ru: 'Комната маленькая.', cloze: 'Zimmer' } },
    { id: 'mat-a11-05-quadratmeter', icon: 'Square', de: 'Quadratmeter', pos: 'noun', article: 'der', plural: 'Quadratmeter', ru: 'квадратный метр', parts: ['Quadrat', 'meter'], note: 'Пишут m². 50 m² — fünfzig Quadratmeter.', example: { de: 'Die Wohnung hat fünfzig Quadratmeter.', ru: 'Площадь квартиры — пятьдесят квадратных метров.', cloze: 'Quadratmeter' } },
    { id: 'mat-a11-05-grundriss', icon: 'LayoutGrid', imageQuery: 'apartment floor plan', de: 'Grundriss', pos: 'noun', article: 'der', plural: 'Grundrisse', ru: 'план (квартиры), планировка', parts: ['Grund', 'riss'], example: { de: 'Auf dem Grundriss sieht man alle Zimmer.', ru: 'На плане видны все комнаты.', cloze: 'Grundriss' } },
    { id: 'mat-a11-05-kueche', icon: 'CookingPot', de: 'Küche', pos: 'noun', article: 'die', plural: 'Küchen', ru: 'кухня', example: { de: 'Die Küche ist sehr klein.', ru: 'Кухня очень маленькая.', cloze: 'Küche' } },
    { id: 'mat-a11-05-bad', icon: 'Bath', de: 'Bad', pos: 'noun', article: 'das', plural: 'Bäder', ru: 'ванная', example: { de: 'Das Bad hat fünf Quadratmeter.', ru: 'Ванная — пять квадратных метров.', cloze: 'Bad' } },
    { id: 'mat-a11-05-balkon', icon: 'Fence', de: 'Balkon', pos: 'noun', article: 'der', plural: 'Balkone', ru: 'балкон', example: { de: 'Der Balkon ist toll.', ru: 'Балкон отличный.', cloze: 'Balkon' } },
    { id: 'mat-a11-05-tuer', icon: 'DoorOpen', de: 'Tür', pos: 'noun', article: 'die', plural: 'Türen', ru: 'дверь; (в адресе) квартира', note: 'В венском адресе Tür = номер квартиры: Stiege 2, Tür 14.', example: { de: 'Die Wohnung hat die Tür vierzehn.', ru: 'Квартира под номером четырнадцать.', cloze: 'Tür' } },

    { id: 'mat-a11-05-fenster', icon: 'AppWindow', de: 'Fenster', pos: 'noun', article: 'das', plural: 'Fenster', ru: 'окно', example: { de: 'Das Zimmer hat zwei Fenster.', ru: 'В комнате два окна.', cloze: 'Fenster' } },
    { id: 'mat-a11-05-lang', icon: 'MoveHorizontal', de: 'lang', pos: 'adj', ru: 'длинный', note: 'Das Zimmer ist vier Meter lang. — Длина комнаты четыре метра.', example: { de: 'Das Zimmer ist vier Meter lang.', ru: 'Длина комнаты — четыре метра.', cloze: 'lang' } },
    { id: 'mat-a11-05-kurz', icon: 'Minus', de: 'kurz', pos: 'adj', ru: 'короткий', example: { de: 'Der Flur ist kurz.', ru: 'Коридор короткий.', cloze: 'kurz' } },
    { id: 'mat-a11-05-eng', icon: 'Minimize2', de: 'eng', pos: 'adj', ru: 'тесный, узкий', example: { de: 'Die Küche ist eng.', ru: 'Кухня тесная.', cloze: 'eng' } },
    { id: 'mat-a11-05-geraeumig', icon: 'Maximize2', de: 'geräumig', pos: 'adj', ru: 'просторный', example: { de: 'Das Wohnzimmer ist geräumig.', ru: 'Гостиная просторная.', cloze: 'geräumig' } },
    { id: 'mat-a11-05-miete', icon: 'Wallet', de: 'Miete', pos: 'noun', article: 'die', plural: 'Mieten', ru: 'арендная плата', example: { de: 'Die Miete ist zu hoch.', ru: 'Аренда слишком высокая.', cloze: 'Miete' } },
    { id: 'mat-a11-05-betriebskosten', icon: 'Receipt', de: 'Betriebskosten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'коммунальные расходы (австр.)', parts: ['Betriebs', 'kosten'], note: 'В Германии чаще die Nebenkosten.', example: { de: 'Die Betriebskosten sind nicht in der Miete.', ru: 'Коммунальные не входят в аренду.', cloze: 'Betriebskosten' } },
    { id: 'mat-a11-05-stock', icon: 'Building', de: 'Stock', pos: 'noun', article: 'der', ru: 'этаж', note: 'im zweiten Stock — на третьем этаже (по-нашему). Первый этаж — das Erdgeschoss.', example: { de: 'Die Wohnung ist im dritten Stock.', ru: 'Квартира на четвёртом этаже.', cloze: 'Stock' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der Grundriss',
      de: `Anna sucht eine neue Wohnung. Sie findet eine Wohnung im dritten Stock. Auf dem Grundriss sieht sie zwei Zimmer, eine Küche, ein Bad und einen Balkon.

Max rechnet: Das große Zimmer ist fünf Meter lang und vier Meter breit. Das sind zwanzig Quadratmeter. Das kleine Zimmer hat zwölf Quadratmeter. Die Küche ist eng: nur sechs Quadratmeter. Das Bad hat fünf Quadratmeter.

Insgesamt hat die Wohnung dreiundvierzig Quadratmeter. Plus den Balkon!`,
      ru: `Анна ищет новую квартиру. Она находит квартиру на четвёртом этаже. На плане она видит две комнаты, кухню, ванную и балкон.

Макс считает: большая комната — пять метров в длину и четыре в ширину. Это двадцать квадратных метров. Маленькая комната — двенадцать квадратных метров. Кухня тесная: всего шесть метров. Ванная — пять квадратных метров.

Всего в квартире сорок три квадратных метра. Плюс балкон!`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', sucht: 'ищет', neue: 'новую', findet: 'находит', im: 'в, на (in + dem)', dritten: 'третьем (по-нашему четвёртом)', auf: 'на', sieht: 'видит', zwei: 'два', rechnet: 'считает', große: 'большая', fünf: 'пять', meter: 'метр(ов)', vier: 'четыре', breit: 'шириной', das: 'это', sind: 'составляет', zwanzig: 'двадцать', kleine: 'маленькая', hat: 'имеет, (площадью)', zwölf: 'двенадцать', nur: 'только', sechs: 'шесть', insgesamt: 'всего', dreiundvierzig: 'сорок три', plus: 'плюс', wie: 'как', viel: 'много', viele: 'много', was: 'что', zehn: 'десять', vierzig: 'сорок', wo: 'где', ersten: 'первом' },
      questions: [
        { q: 'Wie viele Zimmer hat die Wohnung?', ru: 'Сколько комнат в квартире?', options: ['Zwei', 'Drei', 'Vier'], answer: 'Zwei' },
        { q: 'Wie groß ist das große Zimmer?', ru: 'Какая площадь большой комнаты?', options: ['Zwanzig Quadratmeter', 'Zwölf Quadratmeter', 'Fünf Quadratmeter'], answer: 'Zwanzig Quadratmeter' },
        { q: 'Wie ist die Küche?', ru: 'Какая кухня?', options: ['Eng', 'Geräumig', 'Lang'], answer: 'Eng' },
      ],
      translate: [
        { de: 'Die Wohnung ist im dritten Stock.', ru: 'Квартира на четвёртом этаже.', wrongRu: ['Квартира на первом этаже.', 'Квартира в третьем доме.'] },
        { de: 'Das Zimmer ist fünf Meter lang.', ru: 'Длина комнаты — пять метров.', wrongRu: ['Ширина комнаты — пять метров.', 'Площадь комнаты — пять метров.'] },
        { de: 'Die Küche ist eng.', ru: 'Кухня тесная.', wrongRu: ['Кухня просторная.', 'Ванная тесная.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Miete',
      de: `Die Miete für die Wohnung ist sechshundertfünfzig Euro. Dazu kommen die Betriebskosten: hundertfünfzig Euro. Insgesamt sind das achthundert Euro pro Monat.

Max rechnet weiter: achthundert durch dreiundvierzig. Das sind fast neunzehn Euro pro Quadratmeter. „Das ist teuer!“, sagt er.

Anna sagt: „Aber die Wohnung ist hell, und das Wohnzimmer ist geräumig. Und die U-Bahn ist nur fünf Minuten weg.“ Sie nimmt die Wohnung.`,
      ru: `Аренда квартиры — шестьсот пятьдесят евро. К этому добавляются коммунальные расходы: сто пятьдесят евро. Всего восемьсот евро в месяц.

Макс считает дальше: восемьсот разделить на сорок три. Это почти девятнадцать евро за квадратный метр. «Это дорого!» — говорит он.

Анна говорит: «Зато квартира светлая, а гостиная просторная. И до метро всего пять минут». Она берёт квартиру.`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', für: 'за, для', sechshundertfünfzig: 'шестьсот пятьдесят', euro: 'евро', dazu: 'к этому', kommen: 'добавляются, приходят', hundertfünfzig: 'сто пятьдесят', insgesamt: 'всего', sind: 'составляет', das: 'это', achthundert: 'восемьсот', pro: 'в, за', monat: 'месяц', rechnet: 'считает', weiter: 'дальше', durch: 'разделить на', dreiundvierzig: 'сорок три', fast: 'почти', neunzehn: 'девятнадцать', teuer: 'дорогой', sagt: 'говорит', er: 'он', aber: 'но, зато', hell: 'светлый', wohnzimmer: 'гостиная', 'u-bahn': 'метро', nur: 'только', fünf: 'пять', minuten: 'минут', weg: 'отсюда (о расстоянии)', nimmt: 'берёт', wie: 'как', viel: 'много', was: 'что', billig: 'дешёвый', klein: 'маленький', zehn: 'десять', zwanzig: 'двадцать' },
      questions: [
        { q: 'Wie hoch sind die Betriebskosten?', ru: 'Сколько составляют коммунальные?', options: ['Hundertfünfzig Euro', 'Achthundert Euro', 'Sechshundertfünfzig Euro'], answer: 'Hundertfünfzig Euro' },
        { q: 'Wie viel kostet ein Quadratmeter fast?', ru: 'Сколько почти стоит квадратный метр?', options: ['Neunzehn Euro', 'Zehn Euro', 'Zwanzig Euro'], answer: 'Neunzehn Euro' },
        { q: 'Wie ist das Wohnzimmer?', ru: 'Какая гостиная?', options: ['Geräumig', 'Eng', 'Klein'], answer: 'Geräumig' },
      ],
      translate: [
        { de: 'Die Miete ist zu hoch.', ru: 'Аренда слишком высокая.', wrongRu: ['Аренда слишком низкая.', 'Коммунальные слишком высокие.'] },
        { de: 'Das sind achthundert Euro pro Monat.', ru: 'Это восемьсот евро в месяц.', wrongRu: ['Это восемьсот евро в год.', 'Это восемьдесят евро в месяц.'] },
        { de: 'Sie nimmt die Wohnung.', ru: 'Она берёт квартиру.', wrongRu: ['Она не берёт квартиру.', 'Он берёт квартиру.'] },
      ],
    },
  ],
};
