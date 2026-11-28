import type { Module } from '../types.ts';

// A1.2 alltag 08: in a restaurant — reservation, menu, ordering (lesson 0); bill, paying separately, tip (lesson 1).

export const module: Module = {
  id: 'alltag-a12-08-restaurant', sphere: 'alltag', level: 'A1.2',
  title: 'Im Restaurant', subtitle: 'В ресторане: забронировать столик, меню, заказ, счёт, раздельная оплата и чаевые.',
  words: [
    { id: 'all-a12-08-restaurant', icon: 'UtensilsCrossed', de: 'Restaurant', pos: 'noun', article: 'das', plural: 'Restaurants', ru: 'ресторан', example: { de: 'Das Restaurant ist am Markt.', ru: 'Ресторан на рыночной площади.', cloze: 'Restaurant' } },
    { id: 'all-a12-08-reservieren', icon: 'CalendarCheck', de: 'reservieren', pos: 'verb', ru: 'бронировать', forms: 'er reserviert · hat reserviert', example: { de: 'Ich möchte einen Tisch für vier Personen reservieren.', ru: 'Я хочу забронировать столик на четверых.', cloze: 'reservieren' } },
    { id: 'all-a12-08-tisch', icon: 'Table', de: 'Tisch', pos: 'noun', article: 'der', plural: 'Tische', ru: 'стол, столик', example: { de: 'Ist dieser Tisch frei?', ru: 'Этот столик свободен?', cloze: 'Tisch' } },
    { id: 'all-a12-08-speisekarte', icon: 'BookOpen', de: 'Speisekarte', pos: 'noun', article: 'die', plural: 'Speisekarten', ru: 'меню', parts: ['Speise', 'karte'], example: { de: 'Die Speisekarte, bitte.', ru: 'Меню, пожалуйста.', cloze: 'Speisekarte' } },
    { id: 'all-a12-08-kellner', icon: 'User', de: 'Kellner', pos: 'noun', article: 'der', plural: 'Kellner', ru: 'официант', note: 'Официантка — die Kellnerin. Обращение: Entschuldigung! / Hallo!', example: { de: 'Der Kellner bringt die Getränke.', ru: 'Официант приносит напитки.', cloze: 'Kellner' } },
    { id: 'all-a12-08-bestellen', icon: 'ClipboardList', de: 'bestellen', pos: 'verb', ru: 'заказывать', forms: 'er bestellt · hat bestellt', example: { de: 'Möchten Sie schon bestellen?', ru: 'Вы уже готовы заказать?', cloze: 'bestellen' } },
    { id: 'all-a12-08-vegetarisch', icon: 'Leaf', de: 'vegetarisch', pos: 'adj', ru: 'вегетарианский', note: 'vegan — веганский.', example: { de: 'Haben Sie auch etwas Vegetarisches?', ru: 'У вас есть что-нибудь вегетарианское?', cloze: 'Vegetarisches' } },
    { id: 'all-a12-08-scharf', icon: 'Flame', de: 'scharf', pos: 'adj', ru: 'острый', example: { de: 'Ist das Essen scharf?', ru: 'Блюдо острое?', cloze: 'scharf' } },

    { id: 'all-a12-08-vorspeise', icon: 'Salad', de: 'Vorspeise', pos: 'noun', article: 'die', plural: 'Vorspeisen', ru: 'закуска, первое блюдо', parts: ['Vor', 'speise'], example: { de: 'Als Vorspeise nehme ich eine Suppe.', ru: 'На закуску я возьму суп.', cloze: 'Vorspeise' } },
    { id: 'all-a12-08-hauptgericht', icon: 'UtensilsCrossed', de: 'Hauptgericht', pos: 'noun', article: 'das', plural: 'Hauptgerichte', ru: 'основное блюдо', parts: ['Haupt', 'gericht'], example: { de: 'Als Hauptgericht möchte ich den Fisch.', ru: 'На основное я хотел бы рыбу.', cloze: 'Hauptgericht' } },
    { id: 'all-a12-08-nachspeise', icon: 'IceCreamCone', de: 'Nachspeise', pos: 'noun', article: 'die', plural: 'Nachspeisen', ru: 'десерт', parts: ['Nach', 'speise'], note: 'Синоним — der Nachtisch.', example: { de: 'Als Nachspeise gibt es Eis.', ru: 'На десерт мороженое.', cloze: 'Nachspeise' } },
    { id: 'all-a12-08-getraenk', icon: 'CupSoda', de: 'Getränk', pos: 'noun', article: 'das', plural: 'Getränke', ru: 'напиток', example: { de: 'Was möchten Sie als Getränk?', ru: 'Что будете пить?', cloze: 'Getränk' } },
    { id: 'all-a12-08-rechnung', icon: 'Receipt', de: 'Rechnung', pos: 'noun', article: 'die', plural: 'Rechnungen', ru: 'счёт', note: 'В Вене официанту чаще говорят: Zahlen, bitte! — Счёт, пожалуйста!', example: { de: 'Die Rechnung, bitte!', ru: 'Счёт, пожалуйста!', cloze: 'Rechnung' } },
    { id: 'all-a12-08-getrennt', icon: 'Split', de: 'getrennt', pos: 'adj', ru: 'раздельно', note: 'Zusammen oder getrennt? — Вместе или раздельно?', example: { de: 'Wir zahlen getrennt.', ru: 'Мы платим раздельно.', cloze: 'getrennt' } },
    { id: 'all-a12-08-trinkgeld', icon: 'Coins', de: 'Trinkgeld', pos: 'noun', article: 'das', plural: 'Trinkgelder', ru: 'чаевые', parts: ['Trink', 'geld'], note: 'Обычно 5–10 %; называют сумму сразу: «Machen Sie 30».', example: { de: 'In Österreich gibt man etwa zehn Prozent Trinkgeld.', ru: 'В Австрии дают около десяти процентов чаевых.', cloze: 'Trinkgeld' } },
    { id: 'all-a12-08-stimmt-so', icon: 'ThumbsUp', de: 'Stimmt so!', pos: 'phrase', ru: 'Сдачи не надо!', example: { de: 'Achtundzwanzig Euro? Hier sind dreißig. Stimmt so!', ru: 'Двадцать восемь евро? Вот тридцать. Сдачи не надо!', cloze: 'Stimmt so' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Im Beisl',
      de: `Am Freitag will Dmytro mit Lena und Anna essen gehen. Lena kennt ein altes Wiener Beisl in der Nähe. Am Nachmittag ruft Dmytro an: „Ich möchte für heute Abend einen Tisch für drei Personen reservieren.“

Im Restaurant ist es warm und laut. Der Kellner bringt die Speisekarte. Dmytro will natürlich ein Wiener Schnitzel. „Haben Sie auch etwas Vegetarisches?“, fragt Lena. – „Ja, gebackene Champignons oder Eiernockerl.“

Anna fragt: „Ist das Gulasch scharf?“ – „Ein bisschen“, sagt der Kellner. „Möchten Sie schon bestellen?“`,
      ru: `В пятницу Дмитро хочет сходить поесть с Леной и Анной. Лена знает поблизости старый венский бисль — простой ресторанчик. Днём Дмитро звонит: «Я хотел бы забронировать столик на троих на сегодняшний вечер».

В ресторане тепло и шумно. Официант приносит меню. Дмитро, конечно, хочет венский шницель. «У вас есть что-нибудь вегетарианское?» — спрашивает Лена. — «Да, шампиньоны во фритюре или яичные клёцки».

Анна спрашивает: «Гуляш острый?» — «Немного», — говорит официант. «Вы уже готовы заказать?»`,
      gloss: { beisl: 'бисль — простой венский ресторанчик', freitag: 'пятница', will: 'хочет', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', anna: 'Анна (имя)', essen: '(essen gehen) пойти поесть', gehen: 'идти', kennt: 'знает', altes: 'старый', wiener: 'венский', nähe: '(in der Nähe) поблизости', nachmittag: 'вторая половина дня', ruft: '(ruft an) звонит', an: '(anrufen) звонить', möchte: 'хотел бы', heute: 'сегодня', abend: 'вечер', drei: 'три', personen: 'человека', warm: 'тепло', laut: 'шумно', bringt: 'приносит', natürlich: 'конечно', schnitzel: 'шницель', etwas: 'что-нибудь', vegetarisches: 'вегетарианское', fragt: 'спрашивает', gebackene: 'жаренные во фритюре', champignons: 'шампиньоны', oder: 'или', eiernockerl: 'яичные клёцки (австр. блюдо)', gulasch: 'гуляш', bisschen: '(ein bisschen) немного', sagt: 'говорит', möchten: 'хотели бы', schon: 'уже' },
      questions: [
        { q: 'Für wie viele Personen reserviert Dmytro?', ru: 'На сколько человек Дмитро бронирует?', options: ['Für drei', 'Für zwei', 'Für vier'], answer: 'Für drei' },
        { q: 'Was möchte Dmytro essen?', ru: 'Что Дмитро хочет съесть?', options: ['Ein Wiener Schnitzel', 'Eiernockerl', 'Gulasch'], answer: 'Ein Wiener Schnitzel' },
        { q: 'Was ist ein bisschen scharf?', ru: 'Что немного острое?', options: ['Das Gulasch', 'Das Schnitzel', 'Die Champignons'], answer: 'Das Gulasch' },
      ],
      translate: [
        { de: 'Ich möchte einen Tisch reservieren.', ru: 'Я хотел бы забронировать столик.', wrongRu: ['Я хотел бы отменить бронь.', 'Я хотел бы заплатить.'] },
        { de: 'Haben Sie auch etwas Vegetarisches?', ru: 'У вас есть что-нибудь вегетарианское?', wrongRu: ['У вас есть что-нибудь острое?', 'У вас есть мясо?'] },
        { de: 'Möchten Sie schon bestellen?', ru: 'Вы уже готовы заказать?', wrongRu: ['Вы уже заплатили?', 'Вы хотите посмотреть меню?'] },
      ],
    },
    {
      lesson: 1, title: 'Zahlen, bitte!',
      de: `Als Vorspeise nehmen alle eine Frittatensuppe. Dann kommt das Hauptgericht: Dmytro isst sein Schnitzel mit Erdäpfelsalat. Als Getränk bestellt er ein Almdudler, die Mädchen nehmen einen Spritzer.

Zum Schluss teilen sie eine Nachspeise: einen großen Kaiserschmarrn. „Ich kann nicht mehr!“, lacht Anna.

Dann ruft Lena: „Zahlen, bitte!“ Der Kellner bringt die Rechnung. „Zusammen oder getrennt?“ – „Getrennt, bitte.“ Dmytro zahlt achtundzwanzig Euro. Er gibt dem Kellner dreißig und sagt: „Stimmt so!“ In Österreich gibt man etwa zehn Prozent Trinkgeld.`,
      ru: `На закуску все берут суп с блинной лапшой. Потом приходит основное блюдо: Дмитро ест свой шницель с картофельным салатом. Из напитков он заказывает альмдудлер, девушки берут шпритцер.

Под конец они делят десерт: большой кайзершмаррн. «Я больше не могу!» — смеётся Анна.

Потом Лена зовёт: «Счёт, пожалуйста!» Официант приносит счёт. «Вместе или раздельно?» — «Раздельно, пожалуйста». Дмитро платит двадцать восемь евро. Он даёт официанту тридцать и говорит: «Сдачи не надо!» В Австрии оставляют около десяти процентов чаевых.`,
      gloss: { salat: "салат", suppe: "суп", hier: "вот, здесь", sind: "есть (вот)", zwanzig: "двадцать", stimmt: "(stimmt so) сдачи не надо", zahlen: 'платить (Zahlen, bitte! — счёт, пожалуйста!)', nehmen: 'берут', alle: 'все', frittatensuppe: 'суп с блинной лапшой (австр.)', dann: 'потом', kommt: 'приходит', dmytro: 'Дмитро (имя)', isst: 'ест', sein: 'свой', schnitzel: 'шницель', erdäpfelsalat: 'картофельный салат (австр.)', bestellt: 'заказывает', almdudler: 'альмдудлер (австрийский травяной лимонад)', mädchen: 'девушки', spritzer: 'шпритцер (вино с газированной водой)', schluss: '(zum Schluss) под конец', teilen: 'делят', großen: 'большой', kaiserschmarrn: 'кайзершмаррн (рваный сладкий омлет)', kann: 'могу', mehr: '(nicht mehr) больше не', lacht: 'смеётся', anna: 'Анна (имя)', ruft: 'зовёт', lena: 'Лена (имя)', bringt: 'приносит', zusammen: 'вместе', oder: 'или', zahlt: 'платит', achtundzwanzig: 'двадцать восемь', gibt: 'даёт', dem: 'тому, этому', dreißig: 'тридцать', sagt: 'говорит', österreich: 'Австрия', man: '(безличное) оставляют', etwa: 'примерно', zehn: 'десять', prozent: 'процентов' },
      questions: [
        { q: 'Was nehmen alle als Vorspeise?', ru: 'Что все берут на закуску?', options: ['Eine Frittatensuppe', 'Einen Salat', 'Kaiserschmarrn'], answer: 'Eine Frittatensuppe' },
        { q: 'Was trinkt Dmytro?', ru: 'Что пьёт Дмитро?', options: ['Ein Almdudler', 'Einen Spritzer', 'Einen Kaffee'], answer: 'Ein Almdudler' },
        { q: 'Wie viel gibt Dmytro dem Kellner?', ru: 'Сколько Дмитро даёт официанту?', options: ['Dreißig Euro', 'Achtundzwanzig Euro', 'Zehn Euro'], answer: 'Dreißig Euro' },
      ],
      translate: [
        { de: 'Als Vorspeise nehme ich eine Suppe.', ru: 'На закуску я возьму суп.', wrongRu: ['На десерт я возьму суп.', 'На основное я возьму суп.'] },
        { de: 'Wir zahlen getrennt.', ru: 'Мы платим раздельно.', wrongRu: ['Мы платим вместе.', 'Мы уже заплатили.'] },
        { de: 'Hier sind dreißig, stimmt so!', ru: 'Вот тридцать, сдачи не надо!', wrongRu: ['Вот тридцать, дайте сдачу!', 'Вот двадцать, этого хватит!'] },
      ],
    },
  ],
};
