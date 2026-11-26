import type { Module } from '../types.ts';

// A2.2 gastro 02: costing and purchasing — food cost, selling price, profit (lesson 0); comparing suppliers, discount, quality (lesson 1).

export const module: Module = {
  id: 'gastro-a22-02-kalkulation', sphere: 'gastro', level: 'A2.2',
  title: 'Kalkulation und Einkauf', subtitle: 'Себестоимость, цена продажи, прибыль: как ресторан считает деньги и выбирает поставщиков.',
  words: [
    { id: 'gas-a22-02-kalkulation', icon: 'Calculator', de: 'Kalkulation', pos: 'noun', article: 'die', plural: 'Kalkulationen', ru: 'калькуляция, расчёт', note: 'kalkulieren — рассчитывать (цену).', example: { de: 'Die Kalkulation für das neue Gericht ist fertig.', ru: 'Калькуляция нового блюда готова.', cloze: 'Kalkulation' } },
    { id: 'gas-a22-02-wareneinsatz', icon: 'Package', de: 'Wareneinsatz', pos: 'noun', article: 'der', ru: 'себестоимость продуктов (food cost)', parts: ['Waren', 'einsatz'], note: 'Стоимость продуктов для одного блюда. В ресторанах обычно 25–35 % от цены.', example: { de: 'Der Wareneinsatz liegt bei drei Euro.', ru: 'Себестоимость продуктов — около трёх евро.', cloze: 'Wareneinsatz' } },
    { id: 'gas-a22-02-einkaufspreis', icon: 'ShoppingCart', de: 'Einkaufspreis', pos: 'noun', article: 'der', plural: 'Einkaufspreise', ru: 'закупочная цена', parts: ['Einkaufs', 'preis'], example: { de: 'Der Einkaufspreis für Lachs ist gestiegen.', ru: 'Закупочная цена на лосося выросла.', cloze: 'Einkaufspreis' } },
    { id: 'gas-a22-02-verkaufspreis', icon: 'Tag', de: 'Verkaufspreis', pos: 'noun', article: 'der', plural: 'Verkaufspreise', ru: 'цена продажи', parts: ['Verkaufs', 'preis'], example: { de: 'Der Verkaufspreis steht auf der Karte.', ru: 'Цена продажи указана в меню.', cloze: 'Verkaufspreis' } },
    { id: 'gas-a22-02-lieferant', icon: 'Truck', imageQuery: 'food delivery truck', de: 'Lieferant', pos: 'noun', article: 'der', plural: 'Lieferanten', ru: 'поставщик', note: 'die Lieferung — поставка, liefern — поставлять.', example: { de: 'Wir suchen einen neuen Lieferanten für Gemüse.', ru: 'Мы ищем нового поставщика овощей.', cloze: 'Lieferanten' } },
    { id: 'gas-a22-02-grosshandel', icon: 'Warehouse', imageQuery: 'wholesale market', de: 'Großhandel', pos: 'noun', article: 'der', ru: 'оптовая торговля, оптовик', parts: ['Groß', 'handel'], note: 'Рестораны часто покупают в Großmarkt (оптовый рынок) — например, Metro.', example: { de: 'Brot kaufen wir beim Großhandel.', ru: 'Хлеб мы покупаем у оптовика.', cloze: 'Großhandel' } },
    { id: 'gas-a22-02-preisvergleich', icon: 'FileText', de: 'Preisvergleich', pos: 'noun', article: 'der', plural: 'Preisvergleiche', ru: 'сравнение цен', parts: ['Preis', 'vergleich'], note: 'Перед закупкой обычно запрашивают несколько предложений (Angebote) и делают Preisvergleich.', collocation: { de: 'einen Preisvergleich machen', ru: 'сравнить цены' }, example: { de: 'Ein Preisvergleich lohnt sich immer.', ru: 'Сравнение цен всегда окупается.', cloze: 'Preisvergleich' } },
    { id: 'gas-a22-02-vergleichen', icon: 'Scale', de: 'vergleichen', pos: 'verb', ru: 'сравнивать', forms: 'er vergleicht · hat verglichen', collocation: { de: 'Preise vergleichen', ru: 'сравнивать цены' }, example: { de: 'Frau Albers vergleicht die Preise.', ru: 'Госпожа Альберс сравнивает цены.', cloze: 'vergleicht' } },

    { id: 'gas-a22-02-gewinn', icon: 'TrendingUp', de: 'Gewinn', pos: 'noun', article: 'der', plural: 'Gewinne', ru: 'прибыль', note: 'Gewinn machen — получать прибыль.', collocation: { de: 'Gewinn machen', ru: 'получать прибыль' }, example: { de: 'Mit diesem Gericht machen wir kaum Gewinn.', ru: 'На этом блюде мы почти ничего не зарабатываем.', cloze: 'Gewinn' } },
    { id: 'gas-a22-02-verlust', icon: 'TrendingDown', de: 'Verlust', pos: 'noun', article: 'der', plural: 'Verluste', ru: 'убыток, потеря', example: { de: 'Weggeworfene Lebensmittel sind ein Verlust.', ru: 'Выброшенные продукты — это убыток.', cloze: 'Verlust' } },
    { id: 'gas-a22-02-kosten', icon: 'Coins', de: 'Kosten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'расходы, затраты', note: 'Только мн. ч.: die Personalkosten — расходы на персонал, die Energiekosten — на энергию.', collocation: { de: 'die Kosten senken', ru: 'снизить расходы' }, example: { de: 'Die Kosten für Strom sind sehr hoch.', ru: 'Расходы на электричество очень высокие.', cloze: 'Kosten' } },
    { id: 'gas-a22-02-bestellmenge', icon: 'Layers', de: 'Bestellmenge', pos: 'noun', article: 'die', plural: 'Bestellmengen', ru: 'объём заказа', parts: ['Bestell', 'menge'], note: 'Bei großen Bestellmengen ist der Preis günstiger.', example: { de: 'Bei großen Bestellmengen gibt es Rabatt.', ru: 'При больших объёмах заказа есть скидка.', cloze: 'Bestellmengen' } },
    { id: 'gas-a22-02-rabatt', icon: 'Percent', de: 'Rabatt', pos: 'noun', article: 'der', plural: 'Rabatte', ru: 'скидка', collocation: { de: 'Rabatt bekommen', ru: 'получить скидку' }, example: { de: 'Der Lieferant gibt uns zehn Prozent Rabatt.', ru: 'Поставщик даёт нам скидку десять процентов.', cloze: 'Rabatt' } },
    { id: 'gas-a22-02-sparen', icon: 'PiggyBank', de: 'sparen', pos: 'verb', ru: 'экономить; копить', forms: 'er spart · hat gespart', note: 'sparen an + Dat: Wir sparen nicht an der Qualität.', example: { de: 'Wo können wir Geld sparen?', ru: 'Где мы можем сэкономить деньги?', cloze: 'sparen' } },
    { id: 'gas-a22-02-qualitaet', icon: 'Award', de: 'Qualität', pos: 'noun', article: 'die', plural: 'Qualitäten', ru: 'качество', collocation: { de: 'gute Qualität', ru: 'хорошее качество' }, example: { de: 'Die Qualität ist wichtiger als der Preis.', ru: 'Качество важнее цены.', cloze: 'Qualität' } },
    { id: 'gas-a22-02-budget', icon: 'Wallet', de: 'Budget', pos: 'noun', article: 'das', plural: 'Budgets', ru: 'бюджет', note: 'Произносится по-французски: [byˈdʒeː].', example: { de: 'Das Budget für den Einkauf ist knapp.', ru: 'Бюджет на закупки ограничен.', cloze: 'Budget' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Was kostet ein Schnitzel wirklich?',
      de: `Herr Brandt möchte ein neues Gericht auf die Karte setzen: Lachs mit Gemüse. Frau Albers fragt: „Hast du schon die Kalkulation gemacht?“

Zusammen rechnen sie. Der Einkaufspreis für den Lachs ist in diesem Jahr gestiegen. Mit Gemüse und Soße liegt der Wareneinsatz bei sechs Euro. Frau Albers erklärt Oksana: „Der Wareneinsatz sollte ungefähr dreißig Prozent sein. Dazu kommen die Kosten für Personal, Miete und Strom.“

Deshalb muss der Verkaufspreis bei zwanzig Euro liegen. Herr Brandt meint: „Das ist viel, aber sonst machen wir keinen Gewinn.“ Oksana versteht jetzt, warum Essen im Restaurant so teuer ist.`,
      ru: `Господин Брандт хочет добавить в меню новое блюдо: лосось с овощами. Госпожа Альберс спрашивает: «Ты уже сделал калькуляцию?»

Они считают вместе. Закупочная цена на лосося в этом году выросла. С овощами и соусом себестоимость продуктов около шести евро. Госпожа Альберс объясняет Оксане: «Себестоимость продуктов должна быть примерно тридцать процентов. К этому добавляются расходы на персонал, аренду и электричество».

Поэтому цена продажи должна быть двадцать евро. Господин Брандт говорит: «Это много, но иначе мы не получим прибыли». Оксана теперь понимает, почему еда в ресторане такая дорогая.`,
      gloss: { brandt: 'Брандт (фамилия)', albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', lachs: 'лосось', setzen: 'ставить; (auf die Karte setzen) включить в меню', hast: 'имеешь; (hast … gemacht) сделал', gemacht: 'сделал', zusammen: 'вместе', rechnen: 'считают', diesem: 'этом', jahr: 'год', gestiegen: 'вырос(ла)', soße: 'соус', liegt: '(liegt bei) составляет, около', erklärt: 'объясняет', sollte: 'должен (бы)', ungefähr: 'примерно', dreißig: 'тридцать', prozent: 'процент', dazu: 'к этому', personal: 'персонал', miete: 'аренда', strom: 'электричество', deshalb: 'поэтому', liegen: '(liegen bei) составлять', zwanzig: 'двадцать', meint: 'считает, говорит', sonst: 'иначе', versteht: 'понимает', warum: 'почему', teuer: 'дорогой' },
      questions: [
        { q: 'Was ist das neue Gericht?', ru: 'Какое новое блюдо?', options: ['Lachs mit Gemüse', 'Schnitzel mit Pommes', 'Hähnchen mit Reis'], answer: 'Lachs mit Gemüse' },
        { q: 'Wie hoch ist der Wareneinsatz?', ru: 'Какова себестоимость продуктов?', options: ['Sechs Euro', 'Zwanzig Euro', 'Dreißig Euro'], answer: 'Sechs Euro' },
        { q: 'Warum muss der Preis so hoch sein?', ru: 'Почему цена должна быть такой высокой?', options: ['Sonst gibt es keinen Gewinn.', 'Der Lachs ist sehr groß.', 'Die Gäste möchten es so.'], answer: 'Sonst gibt es keinen Gewinn.' },
      ],
      translate: [
        { de: 'Hast du schon die Kalkulation gemacht?', ru: 'Ты уже сделал калькуляцию?', wrongRu: ['Ты уже сделал заказ?', 'Ты ещё не сделал калькуляцию?'] },
        { de: 'Der Einkaufspreis ist gestiegen.', ru: 'Закупочная цена выросла.', wrongRu: ['Закупочная цена упала.', 'Цена продажи выросла.'] },
        { de: 'Sonst machen wir keinen Gewinn.', ru: 'Иначе мы не получим прибыли.', wrongRu: ['Так мы получим большую прибыль.', 'Иначе у нас будет мало гостей.'] },
      ],
    },
    {
      lesson: 1, title: 'Drei Angebote',
      de: `Das Budget für den Einkauf ist knapp. Frau Albers hat drei Angebote für Gemüse eingeholt und macht mit Oksana einen Preisvergleich.

Der erste Lieferant ist am günstigsten, aber die Qualität war letztes Mal schlecht: Viele Tomaten waren weich. Der zweite Lieferant ist ein Bauernhof in der Nähe. Er ist teurer, aber das Gemüse ist frisch und regional. Der dritte ist ein Großhandel. Bei großen Bestellmengen gibt er zehn Prozent Rabatt.

Oksana sagt: „Wenn wir schlechte Ware wegwerfen, ist das auch ein Verlust.“ Frau Albers nickt. Sie nehmen den Bauernhof für Salat und Kräuter und den Großhandel für Kartoffeln und Zwiebeln. So sparen sie Geld, ohne schlechtere Qualität.`,
      ru: `Бюджет на закупки ограничен. Госпожа Альберс запросила три предложения по овощам и вместе с Оксаной сравнивает цены.

Первый поставщик самый дешёвый, но в прошлый раз качество было плохим: многие помидоры были мягкими. Второй поставщик — ферма неподалёку. Он дороже, но овощи свежие и местные. Третий — оптовик. При больших объёмах заказа он даёт скидку десять процентов.

Оксана говорит: «Если мы выбрасываем плохой товар, это тоже убыток». Госпожа Альберс кивает. Они берут ферму для салата и зелени и оптовика для картофеля и лука. Так они экономят деньги, не теряя в качестве.`,
      gloss: { albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', einkauf: 'закупка', knapp: 'ограниченный, скудный', eingeholt: 'запросила', erste: 'первый', günstigsten: '(am günstigsten) самый дешёвый', letztes: 'прошлый', mal: 'раз', schlecht: 'плохой', tomaten: 'помидоры', weich: 'мягкий', zweite: 'второй', bauernhof: 'ферма', nähe: '(in der Nähe) поблизости', teurer: 'дороже', frisch: 'свежий', regional: 'местный, региональный', dritte: 'третий', großen: 'больших', zehn: 'десять', prozent: 'процент', schlechte: 'плохой', ware: 'товар', wegwerfen: 'выбрасываем', nickt: 'кивает', salat: 'салат', kräuter: 'зелень, травы', kartoffeln: 'картофель', zwiebeln: 'лук', geld: 'деньги', schlechtere: 'худшее', welcher: 'какой', wer: 'кто' },
      questions: [
        { q: 'Was war das Problem beim ersten Lieferanten?', ru: 'Какая проблема была с первым поставщиком?', options: ['Die Qualität war schlecht.', 'Er war zu teuer.', 'Er war zu weit weg.'], answer: 'Die Qualität war schlecht.' },
        { q: 'Welcher Lieferant gibt Rabatt?', ru: 'Какой поставщик даёт скидку?', options: ['Der Großhandel', 'Der Bauernhof', 'Der erste Lieferant'], answer: 'Der Großhandel' },
        { q: 'Woher kommen Salat und Kräuter?', ru: 'Откуда будут салат и зелень?', options: ['Vom Bauernhof', 'Vom Großhandel', 'Vom ersten Lieferanten'], answer: 'Vom Bauernhof' },
      ],
      translate: [
        { de: 'Das Budget für den Einkauf ist knapp.', ru: 'Бюджет на закупки ограничен.', wrongRu: ['Бюджет на закупки большой.', 'Бюджет на ремонт ограничен.'] },
        { de: 'Bei großen Bestellmengen gibt es Rabatt.', ru: 'При больших объёмах есть скидка.', wrongRu: ['При маленьких объёмах есть скидка.', 'При больших объёмах цена выше.'] },
        { de: 'So sparen wir Geld.', ru: 'Так мы экономим деньги.', wrongRu: ['Так мы тратим деньги.', 'Так мы теряем деньги.'] },
      ],
    },
  ],
};
