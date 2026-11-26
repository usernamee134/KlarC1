import type { Module } from '../types.ts';

// A1.1 gastro 04: prices — euro, cent, expensive / cheap, portions (lesson 0); paying at the till, cash or card (lesson 1).

export const module: Module = {
  id: 'gastro-a11-04-preise', sphere: 'gastro', level: 'A1.1',
  title: 'Preise', subtitle: 'Сколько стоит? Цены в меню, большая и маленькая порция, наличные или карта.',
  words: [
    { id: 'gas-a11-04-preis', icon: 'Tag', de: 'Preis', pos: 'noun', article: 'der', plural: 'Preise', ru: 'цена', collocation: { de: 'der Preis für ein Bier', ru: 'цена пива' }, example: { de: 'Die Preise stehen auf der Speisekarte.', ru: 'Цены указаны в меню.', cloze: 'Preise' } },
    { id: 'gas-a11-04-kosten', icon: 'Coins', de: 'kosten', pos: 'verb', ru: 'стоить', forms: 'es kostet · hat gekostet', note: 'Was kostet …? / Wie viel kostet …? — Сколько стоит …?', collocation: { de: 'Was kostet das?', ru: 'Сколько это стоит?' }, example: { de: 'Was kostet das Schnitzel?', ru: 'Сколько стоит шницель?', cloze: 'kostet' } },
    { id: 'gas-a11-04-euro', icon: 'Euro', de: 'Euro', pos: 'noun', article: 'der', plural: 'Euro', ru: 'евро', note: 'После числа без -s: zehn Euro. 12,50 € читается: zwölf Euro fünfzig.', example: { de: 'Das Schnitzel kostet vierzehn Euro.', ru: 'Шницель стоит четырнадцать евро.', cloze: 'Euro' } },
    { id: 'gas-a11-04-cent', icon: 'Coins', de: 'Cent', pos: 'noun', article: 'der', plural: 'Cent', ru: 'цент', example: { de: 'Das Brötchen kostet achtzig Cent.', ru: 'Булочка стоит восемьдесят центов.', cloze: 'Cent' } },
    { id: 'gas-a11-04-wieviel', icon: 'CircleHelp', de: 'wie viel', pos: 'phrase', ru: 'сколько', note: 'Пишется раздельно: wie viel. Wie viel kostet das?', example: { de: 'Wie viel kostet ein Kaffee?', ru: 'Сколько стоит кофе?', cloze: 'viel' } },
    { id: 'gas-a11-04-teuer', icon: 'TrendingUp', de: 'teuer', pos: 'adj', ru: 'дорогой', note: 'zu teuer — слишком дорого.', example: { de: 'Der Wein ist teuer.', ru: 'Вино дорогое.', cloze: 'teuer' } },
    { id: 'gas-a11-04-guenstig', icon: 'TrendingDown', de: 'günstig', pos: 'adj', ru: 'недорогой, выгодный', note: 'Вежливее, чем billig (дешёвый).', example: { de: 'Das Mittagsmenü ist günstig.', ru: 'Бизнес-ланч недорогой.', cloze: 'günstig' } },
    { id: 'gas-a11-04-geld', icon: 'Banknote', imageQuery: 'euro banknotes', de: 'Geld', pos: 'noun', article: 'das', ru: 'деньги', note: 'В немецком единственное число: das Geld.', example: { de: 'Das Geld liegt auf dem Tisch.', ru: 'Деньги лежат на столе.', cloze: 'Geld' } },

    { id: 'gas-a11-04-bar', icon: 'Banknote', de: 'bar', pos: 'adv', ru: 'наличными', note: 'bar zahlen — платить наличными. das Bargeld — наличные.', collocation: { de: 'bar zahlen', ru: 'платить наличными' }, example: { de: 'Der Gast zahlt bar.', ru: 'Гость платит наличными.', cloze: 'bar' } },
    { id: 'gas-a11-04-karte', icon: 'CreditCard', imageQuery: 'card payment terminal', de: 'Karte', pos: 'noun', article: 'die', plural: 'Karten', ru: 'карта (банковская)', note: 'mit Karte zahlen — платить картой. Karte значит и «меню»: die Speisekarte.', collocation: { de: 'mit Karte zahlen', ru: 'платить картой' }, example: { de: 'Kann ich mit Karte zahlen?', ru: 'Можно заплатить картой?', cloze: 'Karte' } },
    { id: 'gas-a11-04-zahlen', icon: 'Wallet', de: 'zahlen', pos: 'verb', ru: 'платить', forms: 'er zahlt · hat gezahlt', note: 'Гость зовёт официанта: Zahlen, bitte! / Ich möchte zahlen.', collocation: { de: 'Zahlen, bitte!', ru: 'Счёт, пожалуйста!' }, example: { de: 'Ich möchte bitte zahlen.', ru: 'Я хотел бы расплатиться.', cloze: 'zahlen' } },
    { id: 'gas-a11-04-kasse', icon: 'Calculator', imageQuery: 'cash register restaurant', de: 'Kasse', pos: 'noun', article: 'die', plural: 'Kassen', ru: 'касса', note: 'an der Kasse — у кассы.', collocation: { de: 'an der Kasse zahlen', ru: 'платить на кассе' }, example: { de: 'Die Kasse ist an der Theke.', ru: 'Касса у стойки.', cloze: 'Kasse' } },
    { id: 'gas-a11-04-portion', icon: 'PieChart', de: 'Portion', pos: 'noun', article: 'die', plural: 'Portionen', ru: 'порция', collocation: { de: 'eine kleine Portion', ru: 'маленькая порция' }, example: { de: 'Die Portion ist sehr groß.', ru: 'Порция очень большая.', cloze: 'Portion' } },
    { id: 'gas-a11-04-gross', icon: 'Maximize', de: 'groß', pos: 'adj', ru: 'большой', example: { de: 'Ein großes Bier, bitte.', ru: 'Большое пиво, пожалуйста.', cloze: 'großes' } },
    { id: 'gas-a11-04-klein', icon: 'Minimize', de: 'klein', pos: 'adj', ru: 'маленький', example: { de: 'Ich nehme einen kleinen Salat.', ru: 'Я возьму маленький салат.', cloze: 'kleinen' } },
    { id: 'gas-a11-04-wechselgeld', icon: 'Coins', de: 'Wechselgeld', pos: 'noun', article: 'das', ru: 'сдача', parts: ['Wechsel', 'geld'], note: 'Stimmt so! — Сдачи не надо!', example: { de: 'Hier ist Ihr Wechselgeld.', ru: 'Вот ваша сдача.', cloze: 'Wechselgeld' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Was kostet das?',
      de: `Oksana lernt die Preise. Ein Kaffee kostet drei Euro. Ein Tee kostet zwei Euro fünfzig. Ein kleines Bier kostet vier Euro, ein großes Bier kostet fünf Euro achtzig.

Das Schnitzel kostet vierzehn Euro. Der Fisch ist teuer: Er kostet neunzehn Euro. Die Suppe ist günstig: Sie kostet sechs Euro.

Mehmet sagt: „Wir haben auch kleine Portionen für Kinder. Sie kosten acht Euro.“ Oksana schreibt alle Preise in ihr Heft.`,
      ru: `Оксана учит цены. Кофе стоит три евро. Чай стоит два евро пятьдесят. Маленькое пиво стоит четыре евро, большое — пять евро восемьдесят.

Шницель стоит четырнадцать евро. Рыба дорогая: она стоит девятнадцать евро. Суп недорогой: он стоит шесть евро.

Мехмет говорит: «У нас есть и маленькие порции для детей. Они стоят восемь евро». Оксана записывает все цены в тетрадь.`,
      gloss: { oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', lernt: 'учит', drei: 'три', zwei: 'два', fünfzig: 'пятьдесят', kleines: 'маленькое', vier: 'четыре', fünf: 'пять', achtzig: 'восемьдесят', vierzehn: 'четырнадцать', neunzehn: 'девятнадцать', sechs: 'шесть', acht: 'восемь', sagt: 'говорит', wir: 'мы', haben: 'имеем', auch: 'также', kleine: 'маленькие', für: 'для', kinder: 'дети', schreibt: 'пишет, записывает', alle: 'все', heft: 'тетрадь', was: 'что', wie: 'как', viel: 'много', welches: 'какое', ist: 'есть, является', tee: 'чай', kaffee: 'кофе', suppe: 'суп', fisch: 'рыба' },
      questions: [
        { q: 'Was kostet ein Kaffee?', ru: 'Сколько стоит кофе?', options: ['Drei Euro', 'Zwei Euro fünfzig', 'Vier Euro'], answer: 'Drei Euro' },
        { q: 'Welches Gericht ist teuer?', ru: 'Какое блюдо дорогое?', options: ['Der Fisch', 'Die Suppe', 'Das Schnitzel'], answer: 'Der Fisch' },
        { q: 'Was kosten die kleinen Portionen?', ru: 'Сколько стоят маленькие порции?', options: ['Acht Euro', 'Sechs Euro', 'Vierzehn Euro'], answer: 'Acht Euro' },
      ],
      translate: [
        { de: 'Ein Kaffee kostet drei Euro.', ru: 'Кофе стоит три евро.', wrongRu: ['Чай стоит три евро.', 'Кофе стоит два евро.'] },
        { de: 'Der Fisch ist teuer.', ru: 'Рыба дорогая.', wrongRu: ['Рыба недорогая.', 'Мясо дорогое.'] },
        { de: 'Wir haben auch kleine Portionen.', ru: 'У нас есть и маленькие порции.', wrongRu: ['У нас нет маленьких порций.', 'У нас есть и большие порции.'] },
      ],
    },
    {
      lesson: 1, title: 'An der Kasse',
      de: `Ein Gast kommt zur Kasse. Er sagt: „Ich möchte zahlen, bitte. Ein großes Bier und ein Schnitzel.“ Oksana rechnet: „Das macht neunzehn Euro achtzig.“

Der Gast fragt: „Kann ich mit Karte zahlen?“ Oksana sagt: „Ja, natürlich.“ Aber dann sagt er: „Ach nein, ich zahle bar.“ Er gibt Oksana zwanzig Euro.

Oksana sagt: „Hier ist Ihr Wechselgeld: zwanzig Cent.“ Der Gast lacht: „Stimmt so! Das Geld ist für Sie.“`,
      ru: `Гость подходит к кассе. Он говорит: «Я хотел бы расплатиться. Большое пиво и шницель». Оксана считает: «С вас девятнадцать евро восемьдесят».

Гость спрашивает: «Можно заплатить картой?» Оксана говорит: «Да, конечно». Но потом он говорит: «Ах нет, я заплачу наличными». Он даёт Оксане двадцать евро.

Оксана говорит: «Вот ваша сдача: двадцать центов». Гость смеётся: «Сдачи не надо! Эти деньги для вас».`,
      gloss: { oksana: 'Оксана (имя)', gast: 'гость', kommt: 'приходит', zur: 'к (zu + der)', sagt: 'говорит', möchte: 'хотел бы', rechnet: 'считает', macht: '(das macht) с вас, итого', neunzehn: 'девятнадцать', achtzig: 'восемьдесят', fragt: 'спрашивает', kann: 'могу', mit: 'с, (mit Karte) картой', ja: 'да', natürlich: 'конечно', aber: 'но', dann: 'потом', ach: 'ах', nein: 'нет', zahle: 'плачу', gibt: 'даёт', zwanzig: 'двадцать', hier: 'вот, здесь', ihr: 'ваш', lacht: 'смеётся', stimmt: '(stimmt so) сдачи не надо', so: 'так', für: 'для', sie: 'вы; она', wie: 'как', was: 'что', viel: 'много', zehn: 'десять', fünf: 'пять' },
      questions: [
        { q: 'Was kostet alles?', ru: 'Сколько стоит всё?', options: ['Neunzehn Euro achtzig', 'Zwanzig Euro', 'Zehn Euro'], answer: 'Neunzehn Euro achtzig' },
        { q: 'Wie zahlt der Gast?', ru: 'Как платит гость?', options: ['Bar', 'Mit Karte', 'Nicht'], answer: 'Bar' },
        { q: 'Wie viel Wechselgeld gibt es?', ru: 'Сколько сдачи?', options: ['Zwanzig Cent', 'Zwanzig Euro', 'Fünf Euro'], answer: 'Zwanzig Cent' },
      ],
      translate: [
        { de: 'Kann ich mit Karte zahlen?', ru: 'Можно заплатить картой?', wrongRu: ['Можно заплатить наличными?', 'Можно получить меню?'] },
        { de: 'Ich zahle bar.', ru: 'Я заплачу наличными.', wrongRu: ['Я заплачу картой.', 'Я не буду платить.'] },
        { de: 'Hier ist Ihr Wechselgeld.', ru: 'Вот ваша сдача.', wrongRu: ['Вот ваш счёт.', 'Вот ваше меню.'] },
      ],
    },
  ],
};
