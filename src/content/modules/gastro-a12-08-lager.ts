import type { Module } from '../types.ts';

// A1.2 gastro 08: storage — delivery, shelves, cold room, labels (lesson 0); freezing, thawing, expired products (lesson 1).

export const module: Module = {
  id: 'gastro-a12-08-lager', sphere: 'gastro', level: 'A1.2',
  title: 'Im Lager', subtitle: 'Поставка, склад, холодильная камера, этикетки, заморозка и просроченные продукты.',
  words: [
    { id: 'gas-a12-08-lager', icon: 'Warehouse', imageQuery: 'restaurant storage room', de: 'Lager', pos: 'noun', article: 'das', plural: 'Lager', ru: 'склад', note: 'im Lager — на складе. der Lagerraum — кладовая.', collocation: { de: 'im Lager', ru: 'на складе' }, example: { de: 'Die Getränke sind im Lager.', ru: 'Напитки на складе.', cloze: 'Lager' } },
    { id: 'gas-a12-08-lagern', icon: 'Archive', de: 'lagern', pos: 'verb', ru: 'хранить', forms: 'er lagert · hat gelagert', note: 'kühl und trocken lagern — хранить в прохладном и сухом месте.', example: { de: 'Kartoffeln lagert man kühl und dunkel.', ru: 'Картофель хранят в прохладном и тёмном месте.', cloze: 'lagert' } },
    { id: 'gas-a12-08-lieferung', icon: 'Truck', imageQuery: 'food delivery boxes', de: 'Lieferung', pos: 'noun', article: 'die', plural: 'Lieferungen', ru: 'поставка, доставка', example: { de: 'Die Lieferung kommt um sieben Uhr.', ru: 'Поставка приходит в семь часов.', cloze: 'Lieferung' } },
    { id: 'gas-a12-08-liefern', icon: 'Truck', de: 'liefern', pos: 'verb', ru: 'поставлять, доставлять', forms: 'er liefert · hat geliefert', note: 'der Lieferant — поставщик.', example: { de: 'Der Bäcker liefert jeden Morgen Brötchen.', ru: 'Пекарь каждое утро привозит булочки.', cloze: 'liefert' } },
    { id: 'gas-a12-08-vorrat', icon: 'Boxes', de: 'Vorrat', pos: 'noun', article: 'der', plural: 'Vorräte', ru: 'запас', note: 'auf Vorrat — про запас.', example: { de: 'Unser Vorrat an Mehl ist klein.', ru: 'Наш запас муки маленький.', cloze: 'Vorrat' } },
    { id: 'gas-a12-08-regal', icon: 'LibraryBig', imageQuery: 'storage shelves', de: 'Regal', pos: 'noun', article: 'das', plural: 'Regale', ru: 'стеллаж, полка', example: { de: 'Die Dosen stehen im Regal.', ru: 'Банки стоят на стеллаже.', cloze: 'Regal' } },
    { id: 'gas-a12-08-kuehlhaus', icon: 'Snowflake', imageQuery: 'walk-in cold room', de: 'Kühlhaus', pos: 'noun', article: 'das', plural: 'Kühlhäuser', ru: 'холодильная камера', parts: ['Kühl', 'haus'], note: 'Температура обычно 2–4 °C.', example: { de: 'Das Fleisch kommt sofort ins Kühlhaus.', ru: 'Мясо сразу идёт в холодильную камеру.', cloze: 'Kühlhaus' } },
    { id: 'gas-a12-08-tiefkuehltruhe', icon: 'Snowflake', imageQuery: 'chest freezer', de: 'Tiefkühltruhe', pos: 'noun', article: 'die', plural: 'Tiefkühltruhen', ru: 'морозильный ларь', parts: ['Tief', 'kühl', 'truhe'], note: 'Минус 18 °C. Также der Gefrierschrank — морозильный шкаф.', example: { de: 'Das Eis ist in der Tiefkühltruhe.', ru: 'Мороженое в морозильном ларе.', cloze: 'Tiefkühltruhe' } },

    { id: 'gas-a12-08-einfrieren', icon: 'Snowflake', de: 'einfrieren', pos: 'verb', ru: 'замораживать', forms: 'er friert ein · hat eingefroren', example: { de: 'Wir frieren die Soße ein.', ru: 'Мы замораживаем соус.', cloze: 'frieren' } },
    { id: 'gas-a12-08-auftauen', icon: 'Sun', de: 'auftauen', pos: 'verb', ru: 'размораживать', forms: 'er taut auf · hat aufgetaut', note: 'Размораживать — в холодильнике, а не на столе!', example: { de: 'Den Fisch im Kühlschrank auftauen!', ru: 'Рыбу размораживать в холодильнике!', cloze: 'auftauen' } },
    { id: 'gas-a12-08-haltbar', icon: 'CalendarClock', de: 'haltbar', pos: 'adj', ru: 'годный (о сроке хранения)', note: 'Haltbar bis … — годен до … das Mindesthaltbarkeitsdatum (MHD) — срок годности.', collocation: { de: 'haltbar bis', ru: 'годен до' }, example: { de: 'Die Milch ist bis Freitag haltbar.', ru: 'Молоко годно до пятницы.', cloze: 'haltbar' } },
    { id: 'gas-a12-08-abgelaufen', icon: 'CalendarX', de: 'abgelaufen', pos: 'adj', ru: 'просроченный', note: 'Das Datum ist abgelaufen. — Срок истёк.', example: { de: 'Der Joghurt ist abgelaufen.', ru: 'Йогурт просрочен.', cloze: 'abgelaufen' } },
    { id: 'gas-a12-08-karton', icon: 'Package', imageQuery: 'cardboard boxes', de: 'Karton', pos: 'noun', article: 'der', plural: 'Kartons', ru: 'картонная коробка', note: 'Картон на кухню не заносят — это гигиена.', example: { de: 'Die Tomaten kommen in einem Karton.', ru: 'Помидоры приходят в коробке.', cloze: 'Karton' } },
    { id: 'gas-a12-08-dose', icon: 'Cylinder', imageQuery: 'food cans', de: 'Dose', pos: 'noun', article: 'die', plural: 'Dosen', ru: 'консервная банка', note: 'die Tomaten aus der Dose — консервированные помидоры.', example: { de: 'Wir brauchen zehn Dosen Tomaten.', ru: 'Нам нужно десять банок помидоров.', cloze: 'Dosen' } },
    { id: 'gas-a12-08-etikett', icon: 'Tag', de: 'Etikett', pos: 'noun', article: 'das', plural: 'Etiketten', ru: 'этикетка', example: { de: 'Auf dem Etikett steht das Datum.', ru: 'На этикетке написана дата.', cloze: 'Etikett' } },
    { id: 'gas-a12-08-beschriften', icon: 'PenLine', de: 'beschriften', pos: 'verb', ru: 'подписывать, маркировать', forms: 'er beschriftet · hat beschriftet', note: 'Каждый контейнер: что внутри и дата.', example: { de: 'Bitte jede Box beschriften!', ru: 'Пожалуйста, подпиши каждый контейнер!', cloze: 'beschriften' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Lieferung',
      de: `Jeden Dienstag um sieben Uhr kommt die große Lieferung. Ein Lieferant bringt Fleisch, Fisch, Gemüse, Milch und viele Kartons. Taras kontrolliert alles: Ist die Ware frisch? Ist das Fleisch kalt genug?

Dann lagert er die Ware. Fleisch und Fisch kommen sofort ins Kühlhaus. Das Eis kommt in die Tiefkühltruhe. Die Dosen und das Mehl stellt er ins Regal im Lager. Die Kartons bleiben draußen, denn sie sind nicht sauber.

Herr Brandt sagt: „Die neue Ware kommt immer nach hinten, die alte nach vorne. So bleibt unser Vorrat frisch.“`,
      ru: `Каждый вторник в семь часов приходит большая поставка. Поставщик привозит мясо, рыбу, овощи, молоко и много коробок. Тарас всё проверяет: свежий ли товар? Достаточно ли холодное мясо?

Потом он раскладывает товар на хранение. Мясо и рыба сразу идут в холодильную камеру. Мороженое — в морозильный ларь. Банки и муку он ставит на стеллаж на складе. Коробки остаются снаружи, потому что они не чистые.

Господин Брандт говорит: «Новый товар всегда ставим назад, старый — вперёд. Так наш запас остаётся свежим».`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', jeden: 'каждый', dienstag: 'вторник', um: 'в (о времени)', sieben: 'семь', kommt: 'приходит; идёт, кладётся', große: 'большая', lieferant: 'поставщик', bringt: 'привозит', fleisch: 'мясо', fisch: 'рыба', gemüse: 'овощи', milch: 'молоко', viele: 'много', kontrolliert: 'проверяет', alles: 'всё', ware: 'товар', frisch: 'свежий', kalt: 'холодный', genug: 'достаточно', dann: 'потом', kommen: 'идут', sofort: 'сразу', ins: 'в (in + das)', eis: 'мороженое', mehl: 'мука', stellt: 'ставит', im: 'в, на (in + dem)', bleiben: 'остаются', draußen: 'снаружи', denn: 'потому что', nicht: 'не', sauber: 'чистый', sagt: 'говорит', neue: 'новый', immer: 'всегда', nach: 'на, в (направление)', hinten: 'назад, сзади', alte: 'старый', vorne: 'вперёд, спереди', so: 'так', bleibt: 'остаётся', unser: 'наш', wann: 'когда', was: 'что', wo: 'где', warum: 'почему', montag: 'понедельник', küche: 'кухня', kühlschrank: 'холодильник' },
      questions: [
        { q: 'Wann kommt die große Lieferung?', ru: 'Когда приходит большая поставка?', options: ['Jeden Dienstag um sieben Uhr', 'Jeden Montag', 'Jeden Tag'], answer: 'Jeden Dienstag um sieben Uhr' },
        { q: 'Wohin kommt das Fleisch?', ru: 'Куда идёт мясо?', options: ['Ins Kühlhaus', 'Ins Regal', 'In die Tiefkühltruhe'], answer: 'Ins Kühlhaus' },
        { q: 'Warum bleiben die Kartons draußen?', ru: 'Почему коробки остаются снаружи?', options: ['Sie sind nicht sauber.', 'Sie sind zu groß.', 'Sie sind leer.'], answer: 'Sie sind nicht sauber.' },
      ],
      translate: [
        { de: 'Fleisch und Fisch kommen sofort ins Kühlhaus.', ru: 'Мясо и рыба сразу идут в холодильную камеру.', wrongRu: ['Мясо и рыба идут в морозилку.', 'Мясо и рыба остаются на складе.'] },
        { de: 'Die Dosen stehen im Regal.', ru: 'Банки стоят на стеллаже.', wrongRu: ['Коробки стоят на стеллаже.', 'Банки стоят в холодильнике.'] },
        { de: 'So bleibt unser Vorrat frisch.', ru: 'Так наш запас остаётся свежим.', wrongRu: ['Так наш запас быстро кончается.', 'Так наша кухня остаётся чистой.'] },
      ],
    },
    {
      lesson: 1, title: 'Haltbar bis …',
      de: `Am Freitag hat Herr Brandt zu viel Gulasch gekocht. Er sagt zu Taras: „Wir frieren den Rest ein. Bitte beschrifte die Box: Gulasch und das Datum von heute.“ Taras schreibt ein Etikett und stellt die Box in die Tiefkühltruhe.

Am Montag kontrolliert Taras das Kühlhaus. Ein Joghurt ist seit gestern abgelaufen. Taras wirft ihn weg. Die Sahne ist noch bis Mittwoch haltbar.

Dann fragt Lisa: „Ich brauche den Fisch für morgen. Kann ich ihn jetzt auf den Tisch legen?“ Taras sagt: „Nein! Fisch musst du im Kühlschrank auftauen. Das ist Hygiene.“`,
      ru: `В пятницу господин Брандт сварил слишком много гуляша. Он говорит Тарасу: «Остаток заморозим. Пожалуйста, подпиши контейнер: гуляш и сегодняшняя дата». Тарас пишет этикетку и ставит контейнер в морозильный ларь.

В понедельник Тарас проверяет холодильную камеру. Один йогурт просрочен со вчерашнего дня. Тарас выбрасывает его. Сливки годны ещё до среды.

Потом Лиза спрашивает: «Мне нужна рыба на завтра. Можно положить её сейчас на стол?» Тарас говорит: «Нет! Рыбу нужно размораживать в холодильнике. Это гигиена».`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', lisa: 'Лиза (имя)', herr: 'господин', am: 'в (an + dem)', freitag: 'пятница', hat: '(вспом. глагол)', zu: 'слишком; (sagt zu) говорит кому-то', viel: 'много', gulasch: 'гуляш', gekocht: 'сварил', sagt: 'говорит', wir: 'мы', rest: 'остаток', bitte: 'пожалуйста', beschrifte: 'подпиши', box: 'контейнер', datum: 'дата', von: 'от, с', heute: 'сегодня', schreibt: 'пишет', stellt: 'ставит', montag: 'понедельник', kontrolliert: 'проверяет', joghurt: 'йогурт', seit: 'с (о времени)', gestern: 'вчера', wirft: '(wirft weg) выбрасывает', ihn: 'его', weg: 'прочь', sahne: 'сливки', noch: 'ещё', bis: 'до', mittwoch: 'среда', dann: 'потом', fragt: 'спрашивает', brauche: 'нужна, нуждаюсь', fisch: 'рыба', für: 'на, для', morgen: 'завтра', kann: 'могу', jetzt: 'сейчас', auf: 'на', tisch: 'стол', legen: 'положить', nein: 'нет', musst: 'должен', du: 'ты', kühlschrank: 'холодильник', hygiene: 'гигиена', was: 'что', wann: 'когда', wo: 'где', küche: 'кухня', dienstag: 'вторник' },
      questions: [
        { q: 'Was friert Herr Brandt ein?', ru: 'Что замораживает господин Брандт?', options: ['Den Rest vom Gulasch', 'Den Fisch', 'Die Sahne'], answer: 'Den Rest vom Gulasch' },
        { q: 'Was ist abgelaufen?', ru: 'Что просрочено?', options: ['Ein Joghurt', 'Die Sahne', 'Das Gulasch'], answer: 'Ein Joghurt' },
        { q: 'Wo muss man den Fisch auftauen?', ru: 'Где нужно размораживать рыбу?', options: ['Im Kühlschrank', 'Auf dem Tisch', 'In der Küche'], answer: 'Im Kühlschrank' },
      ],
      translate: [
        { de: 'Wir frieren den Rest ein.', ru: 'Мы заморозим остаток.', wrongRu: ['Мы выбросим остаток.', 'Мы разморозим остаток.'] },
        { de: 'Der Joghurt ist abgelaufen.', ru: 'Йогурт просрочен.', wrongRu: ['Йогурт ещё годен.', 'Молоко просрочено.'] },
        { de: 'Die Sahne ist bis Mittwoch haltbar.', ru: 'Сливки годны до среды.', wrongRu: ['Сливки годны до пятницы.', 'Сливки просрочены со среды.'] },
      ],
    },
  ],
};
