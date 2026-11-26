import type { Module } from '../types.ts';

// A1.2 gastro 01: taking an order — dish of the day, side dishes, sauce (lesson 0); the order goes to the kitchen and back to the table (lesson 1).

export const module: Module = {
  id: 'gastro-a12-01-bestellung', sphere: 'gastro', level: 'A1.2',
  title: 'Die Bestellung', subtitle: 'Принять заказ: блюдо дня, гарнир, соус, пожелания гостя — и передать его на кухню.',
  words: [
    { id: 'gas-a12-01-bestellung', icon: 'ClipboardList', imageQuery: 'waiter taking order', de: 'Bestellung', pos: 'noun', article: 'die', plural: 'Bestellungen', ru: 'заказ', collocation: { de: 'die Bestellung aufnehmen', ru: 'принять заказ' }, example: { de: 'Die Bestellung für Tisch sechs ist fertig.', ru: 'Заказ для шестого столика готов.', cloze: 'Bestellung' } },
    { id: 'gas-a12-01-bestellen', icon: 'MessageSquare', de: 'bestellen', pos: 'verb', ru: 'заказывать', forms: 'er bestellt · hat bestellt', note: 'Möchten Sie schon bestellen? — Вы уже готовы сделать заказ?', example: { de: 'Möchten Sie schon bestellen?', ru: 'Вы уже готовы заказать?', cloze: 'bestellen' } },
    { id: 'gas-a12-01-aufnehmen', icon: 'PenLine', de: 'aufnehmen', pos: 'verb', ru: 'принимать (заказ)', forms: 'er nimmt auf · hat aufgenommen', note: 'Отделяемая приставка: Oksana nimmt die Bestellung auf.', example: { de: 'Oksana nimmt die Bestellung auf.', ru: 'Оксана принимает заказ.', cloze: 'nimmt' } },
    { id: 'gas-a12-01-notieren', icon: 'NotebookPen', de: 'notieren', pos: 'verb', ru: 'записывать', forms: 'er notiert · hat notiert', example: { de: 'Ich notiere alles auf dem Block.', ru: 'Я записываю всё в блокнот.', cloze: 'notiere' } },
    { id: 'gas-a12-01-bon', icon: 'Receipt', imageQuery: 'kitchen order ticket', de: 'Bon', pos: 'noun', article: 'der', plural: 'Bons', ru: 'чек-заказ (для кухни), бон', note: 'Заказ печатается из кассы на кухне: der Bon kommt in die Küche.', example: { de: 'Der Bon kommt sofort in die Küche.', ru: 'Чек-заказ сразу приходит на кухню.', cloze: 'Bon' } },
    { id: 'gas-a12-01-tischnummer', icon: 'Hash', de: 'Tischnummer', pos: 'noun', article: 'die', plural: 'Tischnummern', ru: 'номер столика', parts: ['Tisch', 'nummer'], example: { de: 'Bitte schreib immer die Tischnummer auf.', ru: 'Пожалуйста, всегда записывай номер столика.', cloze: 'Tischnummer' } },
    { id: 'gas-a12-01-tagesgericht', icon: 'CalendarCheck', de: 'Tagesgericht', pos: 'noun', article: 'das', plural: 'Tagesgerichte', ru: 'блюдо дня', parts: ['Tages', 'gericht'], note: 'Часто стоит на доске (die Tafel), а не в меню.', example: { de: 'Das Tagesgericht ist heute Gulasch.', ru: 'Блюдо дня сегодня — гуляш.', cloze: 'Tagesgericht' } },
    { id: 'gas-a12-01-beilage', icon: 'CircleDot', imageQuery: 'side dish', de: 'Beilage', pos: 'noun', article: 'die', plural: 'Beilagen', ru: 'гарнир', note: 'Als Beilage: Reis, Pommes oder Kartoffeln.', collocation: { de: 'als Beilage', ru: 'на гарнир' }, example: { de: 'Welche Beilage möchten Sie?', ru: 'Какой гарнир вы хотите?', cloze: 'Beilage' } },

    { id: 'gas-a12-01-sosse', icon: 'Droplet', imageQuery: 'sauce in bowl', de: 'Soße', pos: 'noun', article: 'die', plural: 'Soßen', ru: 'соус', note: 'Также пишут Sauce.', example: { de: 'Die Soße bitte extra.', ru: 'Соус, пожалуйста, отдельно.', cloze: 'Soße' } },
    { id: 'gas-a12-01-scharf', icon: 'Flame', de: 'scharf', pos: 'adj', ru: 'острый', note: 'Ist das scharf? — Это острое?', example: { de: 'Ist die Soße scharf?', ru: 'Соус острый?', cloze: 'scharf' } },
    { id: 'gas-a12-01-kinderteller', icon: 'Baby', de: 'Kinderteller', pos: 'noun', article: 'der', plural: 'Kinderteller', ru: 'детское блюдо (детская порция)', parts: ['Kinder', 'teller'], example: { de: 'Für das Kind nehmen wir einen Kinderteller.', ru: 'Для ребёнка мы возьмём детскую порцию.', cloze: 'Kinderteller' } },
    { id: 'gas-a12-01-wunsch', icon: 'Star', de: 'Wunsch', pos: 'noun', article: 'der', plural: 'Wünsche', ru: 'желание, пожелание', note: 'Haben Sie noch einen Wunsch? — Желаете ещё что-нибудь?', collocation: { de: 'Haben Sie noch einen Wunsch?', ru: 'Желаете ещё что-нибудь?' }, example: { de: 'Haben Sie noch einen Wunsch?', ru: 'Желаете ещё что-нибудь?', cloze: 'Wunsch' } },
    { id: 'gas-a12-01-servieren', icon: 'HandPlatter', de: 'servieren', pos: 'verb', ru: 'подавать (блюдо)', forms: 'er serviert · hat serviert', example: { de: 'Mehmet serviert das Essen.', ru: 'Мехмет подаёт еду.', cloze: 'serviert' } },
    { id: 'gas-a12-01-fertig', icon: 'CircleCheck', de: 'fertig', pos: 'adj', ru: 'готовый', note: 'Tisch sechs ist fertig! — Заказ для шестого готов!', example: { de: 'Das Essen ist fertig.', ru: 'Еда готова.', cloze: 'fertig' } },
    { id: 'gas-a12-01-gleich', icon: 'Timer', de: 'gleich', pos: 'adv', ru: 'сейчас, сразу', note: 'Ich komme gleich! — Сейчас подойду!', example: { de: 'Ich komme gleich zu Ihnen.', ru: 'Я сейчас к вам подойду.', cloze: 'gleich' } },
    { id: 'gas-a12-01-ausgabe', icon: 'ArrowRightLeft', de: 'Ausgabe', pos: 'noun', article: 'die', plural: 'Ausgaben', ru: 'раздача (окно выдачи блюд)', note: 'Место, где кухня передаёт тарелки официантам. Также der Pass.', example: { de: 'Die Teller stehen an der Ausgabe.', ru: 'Тарелки стоят на раздаче.', cloze: 'Ausgabe' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Möchten Sie schon bestellen?',
      de: `Am Tisch sechs sitzt eine Familie: Vater, Mutter und ein kleiner Sohn. Oksana kommt mit ihrem Block. „Möchten Sie schon bestellen?“

Der Vater fragt: „Was ist das Tagesgericht?“ Oksana sagt: „Heute haben wir Gulasch. Als Beilage gibt es Nudeln oder Kartoffeln.“ Der Vater nimmt das Gulasch mit Nudeln. Er fragt: „Ist die Soße scharf?“ – „Nur ein bisschen.“

Die Mutter möchte den Fisch, aber die Soße extra. Für den Sohn bestellen sie einen Kinderteller mit Pommes. Oksana notiert alles und fragt: „Haben Sie noch einen Wunsch?“ – „Nein, danke.“`,
      ru: `За шестым столиком сидит семья: отец, мать и маленький сын. Оксана подходит с блокнотом. «Вы уже готовы сделать заказ?»

Отец спрашивает: «Какое блюдо дня?» Оксана говорит: «Сегодня у нас гуляш. На гарнир лапша или картофель». Отец берёт гуляш с лапшой. Он спрашивает: «Соус острый?» — «Только чуть-чуть».

Мать хочет рыбу, но соус отдельно. Для сына они заказывают детскую порцию с картошкой фри. Оксана всё записывает и спрашивает: «Желаете ещё что-нибудь?» — «Нет, спасибо».`,
      gloss: { oksana: 'Оксана (имя)', am: 'за, у (an + dem)', sechs: 'шесть', sitzt: 'сидит', familie: 'семья', vater: 'отец', mutter: 'мать', kleiner: 'маленький', sohn: 'сын', kommt: 'подходит', mit: 'с', ihrem: 'своим', block: 'блокнот', möchten: 'хотите', schon: 'уже', fragt: 'спрашивает', was: 'что', sagt: 'говорит', heute: 'сегодня', haben: 'имеем', wir: 'мы', gulasch: 'гуляш', als: 'в качестве, на', gibt: '(es gibt) есть', nudeln: 'лапша, макароны', oder: 'или', nur: 'только', bisschen: '(ein bisschen) немного', möchte: 'хочет', aber: 'но', extra: 'отдельно', für: 'для', sie: 'они', alles: 'всё', noch: 'ещё', nein: 'нет', danke: 'спасибо', wer: 'кто', welche: 'какой', wie: 'как, какой', sehr: 'очень' },
      questions: [
        { q: 'Was ist das Tagesgericht?', ru: 'Какое блюдо дня?', options: ['Gulasch', 'Fisch', 'Schnitzel'], answer: 'Gulasch' },
        { q: 'Wie möchte die Mutter die Soße?', ru: 'Как мать хочет соус?', options: ['Extra', 'Scharf', 'Ohne Soße'], answer: 'Extra' },
        { q: 'Was bekommt der Sohn?', ru: 'Что получает сын?', options: ['Einen Kinderteller mit Pommes', 'Gulasch mit Nudeln', 'Fisch'], answer: 'Einen Kinderteller mit Pommes' },
      ],
      translate: [
        { de: 'Möchten Sie schon bestellen?', ru: 'Вы уже готовы сделать заказ?', wrongRu: ['Вы уже заплатили?', 'Вы уже поели?'] },
        { de: 'Als Beilage gibt es Nudeln oder Kartoffeln.', ru: 'На гарнир лапша или картофель.', wrongRu: ['На десерт лапша или картофель.', 'На гарнир рис или картофель.'] },
        { de: 'Haben Sie noch einen Wunsch?', ru: 'Желаете ещё что-нибудь?', wrongRu: ['У вас есть вопрос?', 'Вам понравилось?'] },
      ],
    },
    {
      lesson: 1, title: 'Der Bon geht in die Küche',
      de: `Oksana tippt die Bestellung in die Kasse. Die Tischnummer ist wichtig. Sofort druckt der Drucker in der Küche einen Bon. Herr Brandt liest den Bon laut: „Einmal Gulasch, einmal Fisch, einmal Kinderteller!“

Nach fünfzehn Minuten ist das Essen fertig. Die Teller stehen an der Ausgabe. Herr Brandt ruft: „Tisch sechs, bitte!“

Mehmet nimmt die Teller und serviert das Essen. Er sagt: „Einmal Fisch, die Soße extra. Guten Appetit!“ Der kleine Sohn ruft: „Pommes!“ und lacht. Oksana kommt gleich mit den Getränken.`,
      ru: `Оксана вбивает заказ в кассу. Номер столика важен. Сразу же принтер на кухне печатает чек-заказ. Господин Брандт читает чек вслух: «Один гуляш, одна рыба, одна детская порция!»

Через пятнадцать минут еда готова. Тарелки стоят на раздаче. Господин Брандт кричит: «Шестой стол, пожалуйста!»

Мехмет берёт тарелки и подаёт еду. Он говорит: «Одна рыба, соус отдельно. Приятного аппетита!» Маленький сын кричит: «Картошка фри!» и смеётся. Оксана сейчас же подходит с напитками.`,
      gloss: { getränken: 'напитками', oksana: 'Оксана (имя)', brandt: 'Брандт (фамилия)', mehmet: 'Мехмет (имя)', herr: 'господин', tippt: 'вбивает, набирает', wichtig: 'важный', sofort: 'сразу', druckt: 'печатает', drucker: 'принтер', liest: 'читает', laut: 'вслух, громко', einmal: 'один раз; (в заказе) одна порция', gulasch: 'гуляш', nach: 'через', fünfzehn: 'пятнадцать', minuten: 'минут', essen: 'еда', stehen: 'стоят', ruft: 'кричит, зовёт', bitte: 'пожалуйста', nimmt: 'берёт', sagt: 'говорит', extra: 'отдельно', kleine: 'маленький', sohn: 'сын', lacht: 'смеётся', kommt: 'подходит', mit: 'с', wer: 'кто', was: 'что', wo: 'где', wann: 'когда', zehn: 'десять', zwanzig: 'двадцать', drucken: 'печатать' },
      questions: [
        { q: 'Wo druckt der Drucker den Bon?', ru: 'Где принтер печатает чек-заказ?', options: ['In der Küche', 'An der Theke', 'Am Tisch'], answer: 'In der Küche' },
        { q: 'Wann ist das Essen fertig?', ru: 'Когда готова еда?', options: ['Nach fünfzehn Minuten', 'Nach zehn Minuten', 'Nach zwanzig Minuten'], answer: 'Nach fünfzehn Minuten' },
        { q: 'Wer serviert das Essen?', ru: 'Кто подаёт еду?', options: ['Mehmet', 'Oksana', 'Herr Brandt'], answer: 'Mehmet' },
      ],
      translate: [
        { de: 'Die Tischnummer ist wichtig.', ru: 'Номер столика важен.', wrongRu: ['Номер столика не важен.', 'Номер комнаты важен.'] },
        { de: 'Das Essen ist fertig.', ru: 'Еда готова.', wrongRu: ['Еда холодная.', 'Еда ещё не готова.'] },
        { de: 'Mehmet serviert das Essen.', ru: 'Мехмет подаёт еду.', wrongRu: ['Мехмет готовит еду.', 'Мехмет уносит еду.'] },
      ],
    },
  ],
};
