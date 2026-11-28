import type { Module } from '../types.ts';

// A1.2 alltag 06: looking for a flat — ad, viewing, deposit, extra costs (lesson 0); moving in and out, caretaker (lesson 1).

export const module: Module = {
  id: 'alltag-a12-06-wohnungssuche', sphere: 'alltag', level: 'A1.2',
  title: 'Wohnungssuche', subtitle: 'Поиск квартиры: объявление, просмотр, залог, коммунальные платежи, переезд.',
  words: [
    { id: 'all-a12-06-anzeige', icon: 'Newspaper', de: 'Anzeige', pos: 'noun', article: 'die', plural: 'Anzeigen', ru: 'объявление; заявление (в полицию)', example: { de: 'Ich lese die Anzeigen im Internet.', ru: 'Я читаю объявления в интернете.', cloze: 'Anzeigen' } },
    { id: 'all-a12-06-besichtigung', icon: 'Eye', de: 'Besichtigung', pos: 'noun', article: 'die', plural: 'Besichtigungen', ru: 'просмотр (квартиры)', example: { de: 'Die Besichtigung ist am Samstag um zehn.', ru: 'Просмотр в субботу в десять.', cloze: 'Besichtigung' } },
    { id: 'all-a12-06-vermieter', icon: 'UserCheck', de: 'Vermieter', pos: 'noun', article: 'der', plural: 'Vermieter', ru: 'арендодатель', note: 'Арендатор — der Mieter.', example: { de: 'Der Vermieter möchte einen Studienausweis sehen.', ru: 'Арендодатель хочет видеть студенческий билет.', cloze: 'Vermieter' } },
    { id: 'all-a12-06-kaution', icon: 'Lock', de: 'Kaution', pos: 'noun', article: 'die', plural: 'Kautionen', ru: 'залог', note: 'Обычно до трёх холодных аренд.', example: { de: 'Die Kaution ist drei Monatsmieten.', ru: 'Залог — три месячные аренды.', cloze: 'Kaution' } },
    { id: 'all-a12-06-betriebskosten', icon: 'Receipt', de: 'Betriebskosten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'расходы на содержание дома (вода, мусор, уборка, страховка дома)', parts: ['Betriebs', 'kosten'], note: 'В объявлениях — BK. Отопление и электричество обычно платят отдельно. В Германии — die Nebenkosten.', example: { de: 'Die Betriebskosten sind hundert Euro im Monat.', ru: 'Расходы на содержание дома — сто евро в месяц.', cloze: 'Betriebskosten' } },
    { id: 'all-a12-06-gesamtmiete', icon: 'Calculator', de: 'Gesamtmiete', pos: 'noun', article: 'die', plural: 'Gesamtmieten', ru: 'полная арендная плата (вместе с расходами на дом)', parts: ['Gesamt', 'miete'], note: 'В объявлениях также: Miete inkl. BK.', example: { de: 'Die Gesamtmiete ist achthundert Euro.', ru: 'Полная аренда — восемьсот евро.', cloze: 'Gesamtmiete' } },
    { id: 'all-a12-06-provision', icon: 'HandCoins', de: 'Provision', pos: 'noun', article: 'die', plural: 'Provisionen', ru: 'комиссия (агенту/маклеру)', note: 'В Австрии с 2023 года при аренде маклеру платит тот, кто его нанял, — обычно арендодатель.', example: { de: 'Für diese Wohnung zahlen Sie keine Provision.', ru: 'За эту квартиру вы не платите комиссию.', cloze: 'Provision' } },
    { id: 'all-a12-06-quadratmeter', icon: 'Ruler', de: 'Quadratmeter', pos: 'noun', article: 'der', plural: 'Quadratmeter', ru: 'квадратный метр', note: 'Пишут m².', example: { de: 'Die Wohnung hat fünfundvierzig Quadratmeter.', ru: 'Квартира — сорок пять квадратных метров.', cloze: 'Quadratmeter' } },

    { id: 'all-a12-06-mieten', icon: 'Key', de: 'mieten', pos: 'verb', ru: 'снимать, арендовать', forms: 'er mietet · hat gemietet', example: { de: 'Wir möchten die Wohnung mieten.', ru: 'Мы хотим снять эту квартиру.', cloze: 'mieten' } },
    { id: 'all-a12-06-einziehen', icon: 'LogIn', de: 'einziehen', pos: 'verb', ru: 'въезжать (в квартиру)', forms: 'er zieht ein · ist eingezogen', example: { de: 'Wir ziehen am ersten Juni ein.', ru: 'Мы въезжаем первого июня.', cloze: 'ziehen' } },
    { id: 'all-a12-06-ausziehen', icon: 'LogOut', de: 'ausziehen', pos: 'verb', ru: 'выезжать (из квартиры); снимать (одежду)', forms: 'er zieht aus · ist ausgezogen', example: { de: 'Die alte Mieterin ist schon ausgezogen.', ru: 'Старая жиличка уже съехала.', cloze: 'ausgezogen' } },
    { id: 'all-a12-06-umzug', icon: 'Truck', imageQuery: 'moving boxes', de: 'Umzug', pos: 'noun', article: 'der', plural: 'Umzüge', ru: 'переезд', example: { de: 'Freunde helfen beim Umzug.', ru: 'Друзья помогают с переездом.', cloze: 'Umzug' } },
    { id: 'all-a12-06-moebliert', icon: 'Sofa', de: 'möbliert', pos: 'adj', ru: 'меблированный', example: { de: 'Die Wohnung ist nicht möbliert.', ru: 'Квартира без мебели.', cloze: 'möbliert' } },
    { id: 'all-a12-06-hausverwaltung', icon: 'Building2', de: 'Hausverwaltung', pos: 'noun', article: 'die', plural: 'Hausverwaltungen', ru: 'управляющая компания дома', parts: ['Haus', 'verwaltung'], note: 'Ей звонят, если что-то сломалось в доме.', example: { de: 'Die Heizung ist kaputt, ich rufe die Hausverwaltung an.', ru: 'Отопление сломалось, я позвоню в управляющую компанию.', cloze: 'Hausverwaltung' } },
    { id: 'all-a12-06-heizung', icon: 'Heater', de: 'Heizung', pos: 'noun', article: 'die', plural: 'Heizungen', ru: 'отопление; батарея', example: { de: 'Die Heizung funktioniert nicht.', ru: 'Отопление не работает.', cloze: 'Heizung' } },
    { id: 'all-a12-06-ab-sofort', icon: 'Zap', de: 'ab sofort', pos: 'phrase', ru: 'с этого момента, сразу', note: 'В объявлениях: ab sofort frei — свободна сразу.', example: { de: 'Die Wohnung ist ab sofort frei.', ru: 'Квартира свободна сразу.', cloze: 'ab sofort' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Anna sucht eine Wohnung',
      de: `Anna wohnt noch im Studentenheim, aber sie möchte eine eigene Wohnung. Jeden Abend liest sie Anzeigen auf willhaben. Viele Wohnungen sind zu teuer.

Dann findet sie eine Anzeige: „Zwei Zimmer, fünfundvierzig Quadratmeter, Gesamtmiete sechshundertfünfzig Euro inklusive Betriebskosten. Keine Provision.“ Die Kaution ist drei Monatsmieten.

Am Samstag ist die Besichtigung. Zwanzig Leute warten vor dem Haus. Der Vermieter fragt: „Haben Sie einen Studienausweis? Und wer zahlt die Miete – Sie oder Ihre Eltern?“`,
      ru: `Анна ещё живёт в студенческом общежитии, но хочет собственную квартиру. Каждый вечер она читает объявления на willhaben. Многие квартиры слишком дорогие.

Потом она находит объявление: «Две комнаты, сорок пять квадратных метров, полная аренда шестьсот пятьдесят евро вместе с расходами на дом. Без комиссии». Залог — три месячные аренды.

В субботу просмотр. Двадцать человек ждут перед домом. Арендодатель спрашивает: «У вас есть студенческий билет? И кто платит аренду — вы или ваши родители?»`,
      gloss: { dreihundert: "триста", neunhundert: "девятьсот", anna: 'Анна (имя)', sucht: 'ищет', wohnt: 'живёт', noch: 'ещё', studentenheim: 'студенческое общежитие', aber: 'но', möchte: 'хочет', eigene: 'собственную', jeden: 'каждый', abend: 'вечер', liest: 'читает', willhaben: 'willhaben (австрийский сайт объявлений)', viele: 'многие', teuer: 'дорогой', dann: 'потом', findet: 'находит', zwei: 'две', zimmer: 'комнаты', fünfundvierzig: 'сорок пять', sechshundertfünfzig: 'шестьсот пятьдесят', inklusive: 'включая', keine: 'никакой, без', drei: 'три', monatsmieten: 'месячные аренды', samstag: 'суббота', zwanzig: 'двадцать', leute: 'людей', warten: 'ждут', vor: 'перед', haus: 'дом', fragt: 'спрашивает', studienausweis: 'студенческий билет', wer: 'кто', zahlt: 'платит', miete: 'аренда', ihre: 'ваши', eltern: 'родители' },
      questions: [
        { q: 'Wo liest Anna die Anzeigen?', ru: 'Где Анна читает объявления?', options: ['Auf willhaben', 'In der Zeitung', 'An der Uni'], answer: 'Auf willhaben' },
        { q: 'Wie hoch ist die Gesamtmiete?', ru: 'Какова полная аренда?', options: ['Sechshundertfünfzig Euro', 'Dreihundert Euro', 'Neunhundert Euro'], answer: 'Sechshundertfünfzig Euro' },
        { q: 'Wie viele Leute kommen zur Besichtigung?', ru: 'Сколько людей приходит на просмотр?', options: ['Zwanzig', 'Zwei', 'Fünf'], answer: 'Zwanzig' },
      ],
      translate: [
        { de: 'Viele Wohnungen sind zu teuer.', ru: 'Многие квартиры слишком дорогие.', wrongRu: ['Многие квартиры слишком маленькие.', 'Все квартиры дешёвые.'] },
        { de: 'Die Kaution ist drei Monatsmieten.', ru: 'Залог — три месячные аренды.', wrongRu: ['Залог — одна месячная аренда.', 'Комиссия — три месячные аренды.'] },
        { de: 'Am Samstag ist die Besichtigung.', ru: 'В субботу просмотр.', wrongRu: ['В субботу переезд.', 'В воскресенье просмотр.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Umzug',
      de: `Anna hat Glück: Sie darf die Wohnung mieten! Die alte Mieterin ist schon ausgezogen, die Wohnung ist ab sofort frei. Am ersten März zieht Anna ein.

Die Wohnung ist nicht möbliert. Dmytro, Lena und Taras helfen beim Umzug. Sie tragen ein Bett, einen Schrank und viele Kisten in den dritten Stock.

Am Abend ist es kalt in der Wohnung. Die Heizung funktioniert nicht. Anna ruft die Hausverwaltung an. „Morgen kommt ein Techniker“, sagt die Frau am Telefon. Also schlafen alle mit Pullover – und mit Pizza.`,
      ru: `Анне повезло: ей разрешают снять квартиру! Прежняя жиличка уже съехала, квартира свободна сразу. Первого марта Анна въезжает.

Квартира без мебели. Дмитро, Лена и Тарас помогают с переездом. Они несут кровать, шкаф и много коробок на четвёртый этаж.

Вечером в квартире холодно. Отопление не работает. Анна звонит в управляющую компанию. «Завтра придёт техник», — говорит женщина по телефону. Так что все спят в свитерах — и с пиццей.`,
      gloss: { juni: "июнь", lift: "лифт", anna: 'Анна (имя)', glück: '(Glück haben) повезти', darf: 'можно, разрешено', alte: 'прежняя', mieterin: 'жиличка, арендаторша', schon: 'уже', frei: 'свободна', ersten: 'первого', märz: 'март', zieht: '(zieht ein) въезжает', ein: '(einziehen) въезжать', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', taras: 'Тарас (имя)', helfen: 'помогают', tragen: 'несут', bett: 'кровать', schrank: 'шкаф', viele: 'много', kisten: 'коробки', dritten: 'третий (в Австрии — четвёртый по-нашему)', stock: 'этаж', abend: 'вечер', kalt: 'холодно', funktioniert: 'работает', ruft: '(ruft an) звонит', an: '(anrufen) звонить', morgen: 'завтра', kommt: 'придёт', techniker: 'техник', frau: 'женщина', telefon: 'телефон', also: 'так что', schlafen: 'спят', alle: 'все', pullover: 'свитер', pizza: 'пицца' },
      questions: [
        { q: 'Wann zieht Anna ein?', ru: 'Когда Анна въезжает?', options: ['Am ersten März', 'Am ersten Juni', 'Morgen'], answer: 'Am ersten März' },
        { q: 'Wer hilft beim Umzug?', ru: 'Кто помогает с переездом?', options: ['Dmytro, Lena und Taras', 'Der Vermieter', 'Die Hausverwaltung'], answer: 'Dmytro, Lena und Taras' },
        { q: 'Was funktioniert nicht?', ru: 'Что не работает?', options: ['Die Heizung', 'Das Licht', 'Der Lift'], answer: 'Die Heizung' },
      ],
      translate: [
        { de: 'Die Wohnung ist ab sofort frei.', ru: 'Квартира свободна сразу.', wrongRu: ['Квартира свободна с марта.', 'Квартира уже занята.'] },
        { de: 'Die Wohnung ist nicht möbliert.', ru: 'Квартира без мебели.', wrongRu: ['Квартира с мебелью.', 'В квартире нет отопления.'] },
        { de: 'Die Heizung funktioniert nicht.', ru: 'Отопление не работает.', wrongRu: ['Отопление работает.', 'Свет не работает.'] },
      ],
    },
  ],
};
