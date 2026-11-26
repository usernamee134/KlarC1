import type { Module } from '../types.ts';

// A1.2 gastro 05: housekeeping — vacuuming, changing bed linen, cleaning products (lesson 0); minibar, do-not-disturb sign, lost property (lesson 1).

export const module: Module = {
  id: 'gastro-a12-05-zimmerreinigung', sphere: 'gastro', level: 'A1.2',
  title: 'Zimmerreinigung', subtitle: 'Уборка номера: пылесос, смена белья, моющие средства, мини-бар и забытые вещи.',
  words: [
    { id: 'gas-a12-05-putzen', icon: 'Sparkles', de: 'putzen', pos: 'verb', ru: 'чистить, убирать, мыть', forms: 'er putzt · hat geputzt', note: 'die Putzfrau — уборщица (разг.). Официально: die Reinigungskraft.', example: { de: 'Iryna putzt das Bad.', ru: 'Ирина моет ванную.', cloze: 'putzt' } },
    { id: 'gas-a12-05-staubsauger', icon: 'Wind', imageQuery: 'vacuum cleaner', de: 'Staubsauger', pos: 'noun', article: 'der', plural: 'Staubsauger', ru: 'пылесос', parts: ['Staub', 'sauger'], example: { de: 'Der Staubsauger ist im Wagen.', ru: 'Пылесос в тележке.', cloze: 'Staubsauger' } },
    { id: 'gas-a12-05-saugen', icon: 'Wind', de: 'saugen', pos: 'verb', ru: 'пылесосить', forms: 'er saugt · hat gesaugt', note: 'Также staubsaugen.', example: { de: 'Danach saugt sie den Teppich.', ru: 'Потом она пылесосит ковёр.', cloze: 'saugt' } },
    { id: 'gas-a12-05-staub', icon: 'CloudFog', de: 'Staub', pos: 'noun', article: 'der', ru: 'пыль', note: 'Staub wischen — вытирать пыль.', collocation: { de: 'Staub wischen', ru: 'вытирать пыль' }, example: { de: 'Auf dem Schrank liegt Staub.', ru: 'На шкафу лежит пыль.', cloze: 'Staub' } },
    { id: 'gas-a12-05-bettwaesche', icon: 'BedDouble', imageQuery: 'fresh bed linen', de: 'Bettwäsche', pos: 'noun', article: 'die', ru: 'постельное бельё', parts: ['Bett', 'wäsche'], example: { de: 'Die Bettwäsche ist frisch.', ru: 'Постельное бельё свежее.', cloze: 'Bettwäsche' } },
    { id: 'gas-a12-05-wechseln', icon: 'RefreshCw', de: 'wechseln', pos: 'verb', ru: 'менять', forms: 'er wechselt · hat gewechselt', collocation: { de: 'die Bettwäsche wechseln', ru: 'сменить постельное бельё' }, example: { de: 'Sie wechselt die Handtücher.', ru: 'Она меняет полотенца.', cloze: 'wechselt' } },
    { id: 'gas-a12-05-lappen', icon: 'Square', imageQuery: 'cleaning cloth', de: 'Lappen', pos: 'noun', article: 'der', plural: 'Lappen', ru: 'тряпка', note: 'Часто разного цвета: для туалета — красная, для стола — синяя.', example: { de: 'Für die Toilette nimmt sie den roten Lappen.', ru: 'Для туалета она берёт красную тряпку.', cloze: 'Lappen' } },
    { id: 'gas-a12-05-eimer', icon: 'PaintBucket', imageQuery: 'cleaning bucket', de: 'Eimer', pos: 'noun', article: 'der', plural: 'Eimer', ru: 'ведро', example: { de: 'Im Eimer ist warmes Wasser.', ru: 'В ведре тёплая вода.', cloze: 'Eimer' } },

    { id: 'gas-a12-05-reinigungsmittel', icon: 'SprayCan', imageQuery: 'cleaning products', de: 'Reinigungsmittel', pos: 'noun', article: 'das', plural: 'Reinigungsmittel', ru: 'моющее средство', parts: ['Reinigungs', 'mittel'], note: 'Химию нельзя смешивать! Handschuhe tragen.', example: { de: 'Das Reinigungsmittel ist für das Bad.', ru: 'Это моющее средство для ванной.', cloze: 'Reinigungsmittel' } },
    { id: 'gas-a12-05-spiegel', icon: 'RectangleVertical', imageQuery: 'bathroom mirror', de: 'Spiegel', pos: 'noun', article: 'der', plural: 'Spiegel', ru: 'зеркало', example: { de: 'Der Spiegel muss glänzen.', ru: 'Зеркало должно блестеть.', cloze: 'Spiegel' } },
    { id: 'gas-a12-05-boden', icon: 'Grid2x2', de: 'Boden', pos: 'noun', article: 'der', plural: 'Böden', ru: 'пол', note: 'Также «земля» и «дно». Den Boden wischen — мыть пол.', collocation: { de: 'den Boden wischen', ru: 'мыть пол' }, example: { de: 'Sie wischt den Boden im Bad.', ru: 'Она моет пол в ванной.', cloze: 'Boden' } },
    { id: 'gas-a12-05-minibar', icon: 'Refrigerator', imageQuery: 'hotel minibar', de: 'Minibar', pos: 'noun', article: 'die', plural: 'Minibars', ru: 'мини-бар', example: { de: 'Die Minibar ist fast leer.', ru: 'Мини-бар почти пустой.', cloze: 'Minibar' } },
    { id: 'gas-a12-05-auffuellen', icon: 'PackagePlus', de: 'auffüllen', pos: 'verb', ru: 'пополнять', forms: 'er füllt auf · hat aufgefüllt', example: { de: 'Iryna füllt die Minibar auf.', ru: 'Ирина пополняет мини-бар.', cloze: 'füllt' } },
    { id: 'gas-a12-05-stoeren', icon: 'BellOff', de: 'stören', pos: 'verb', ru: 'мешать, беспокоить', forms: 'er stört · hat gestört', note: 'Табличка: Bitte nicht stören! — Пожалуйста, не беспокоить!', collocation: { de: 'Bitte nicht stören!', ru: 'Пожалуйста, не беспокоить!' }, example: { de: 'Am Zimmer hängt das Schild „Bitte nicht stören“.', ru: 'На номере висит табличка «Не беспокоить».', cloze: 'stören' } },
    { id: 'gas-a12-05-fundsache', icon: 'Search', de: 'Fundsache', pos: 'noun', article: 'die', plural: 'Fundsachen', ru: 'найденная (забытая) вещь', parts: ['Fund', 'sache'], note: 'Забытые вещи сдают на ресепшен. das Fundbüro — бюро находок.', example: { de: 'Die Fundsache kommt an die Rezeption.', ru: 'Найденную вещь относят на ресепшен.', cloze: 'Fundsache' } },
    { id: 'gas-a12-05-wagen', icon: 'ShoppingCart', imageQuery: 'housekeeping cart', de: 'Wagen', pos: 'noun', article: 'der', plural: 'Wagen', ru: 'тележка', note: 'der Zimmerwagen — тележка горничной. Также «машина».', example: { de: 'Auf dem Wagen sind Handtücher und Seife.', ru: 'На тележке полотенца и мыло.', cloze: 'Wagen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Zimmer nach der Abreise',
      de: `Der Gast aus Zimmer zweihundertvier ist abgereist. Jetzt macht Iryna das Zimmer für den nächsten Gast. Ihr Wagen steht vor der Tür. Darauf sind frische Bettwäsche, Handtücher, Seife und Reinigungsmittel.

Zuerst öffnet sie das Fenster. Dann wechselt sie die Bettwäsche. Im Bad putzt sie die Dusche, das Waschbecken und die Toilette. Für die Toilette nimmt sie immer den roten Lappen und trägt Handschuhe.

Danach wischt sie Staub und putzt den Spiegel. Am Ende saugt sie den Teppich und wischt den Boden im Bad. Nach dreißig Minuten ist das Zimmer fertig.`,
      ru: `Гость из номера двести четыре уехал. Теперь Ирина готовит номер для следующего гостя. Её тележка стоит перед дверью. На ней свежее постельное бельё, полотенца, мыло и моющие средства.

Сначала она открывает окно. Потом меняет постельное бельё. В ванной она моет душ, раковину и туалет. Для туалета она всегда берёт красную тряпку и надевает перчатки.

После этого она вытирает пыль и чистит зеркало. В конце она пылесосит ковёр и моет пол в ванной. Через тридцать минут номер готов.`,
      gloss: { iryna: 'Ирина (имя)', gast: 'гость', aus: 'из', zweihundertvier: 'двести четыре', abgereist: 'уехал', jetzt: 'теперь', macht: 'делает; (Zimmer machen) готовит номер', für: 'для', nächsten: 'следующего', ihr: 'её', steht: 'стоит', vor: 'перед', tür: 'дверь', darauf: 'на ней', frische: 'свежее', zuerst: 'сначала', öffnet: 'открывает', fenster: 'окно', dann: 'потом', im: 'в (in + dem)', waschbecken: 'раковина', nimmt: 'берёт', immer: 'всегда', roten: 'красную', trägt: 'носит, надевает', danach: 'после этого', wischt: 'вытирает; моет (пол)', am: 'в (an + dem)', ende: 'конец', teppich: 'ковёр', nach: 'через', dreißig: 'тридцать', minuten: 'минут', fertig: 'готов', was: 'что', wann: 'когда', welchen: 'какую', blauen: 'синюю', zwanzig: 'двадцать', vierzig: 'сорок' },
      questions: [
        { q: 'Was macht Iryna zuerst?', ru: 'Что Ирина делает сначала?', options: ['Sie öffnet das Fenster.', 'Sie saugt den Teppich.', 'Sie putzt den Spiegel.'], answer: 'Sie öffnet das Fenster.' },
        { q: 'Welchen Lappen nimmt sie für die Toilette?', ru: 'Какую тряпку она берёт для туалета?', options: ['Den roten', 'Den blauen', 'Den neuen'], answer: 'Den roten' },
        { q: 'Wann ist das Zimmer fertig?', ru: 'Когда номер готов?', options: ['Nach dreißig Minuten', 'Nach zwanzig Minuten', 'Nach vierzig Minuten'], answer: 'Nach dreißig Minuten' },
      ],
      translate: [
        { de: 'Dann wechselt sie die Bettwäsche.', ru: 'Потом она меняет постельное бельё.', wrongRu: ['Потом она меняет полотенца.', 'Сначала она меняет постельное бельё.'] },
        { de: 'Sie wischt Staub und putzt den Spiegel.', ru: 'Она вытирает пыль и чистит зеркало.', wrongRu: ['Она вытирает пыль и моет пол.', 'Она пылесосит и чистит зеркало.'] },
        { de: 'Das Zimmer ist fertig.', ru: 'Номер готов.', wrongRu: ['Номер занят.', 'Номер ещё не готов.'] },
      ],
    },
    {
      lesson: 1, title: 'Bitte nicht stören',
      de: `An Zimmer dreihundertacht hängt das Schild „Bitte nicht stören“. Iryna klopft nicht. Sie macht das Zimmer später.

In Zimmer dreihundertzehn ist die Minibar fast leer: Der Gast hat zwei Bier und eine Cola getrunken. Iryna schreibt das auf eine Liste für die Rezeption. Dann füllt sie die Minibar wieder auf.

Unter dem Bett findet sie ein Handy. Das ist eine Fundsache. Iryna bringt das Handy sofort an die Rezeption. Jonas schreibt die Zimmernummer und das Datum auf. Am Abend kommt der Gast zurück und ist sehr froh: „Vielen Dank! Mein Handy!“`,
      ru: `На номере триста восемь висит табличка «Пожалуйста, не беспокоить». Ирина не стучит. Она уберёт номер позже.

В номере триста десять мини-бар почти пустой: гость выпил два пива и колу. Ирина записывает это в список для ресепшена. Потом снова пополняет мини-бар.

Под кроватью она находит мобильный телефон. Это найденная вещь. Ирина сразу несёт телефон на ресепшен. Йонас записывает номер комнаты и дату. Вечером гость возвращается и очень рад: «Большое спасибо! Мой телефон!»`,
      gloss: { iryna: 'Ирина (имя)', jonas: 'Йонас (имя)', an: 'на, к', dreihundertacht: 'триста восемь', hängt: 'висит', schild: 'табличка', bitte: 'пожалуйста', nicht: 'не', klopft: 'стучит', macht: 'делает, убирает', später: 'позже', in: 'в', dreihundertzehn: 'триста десять', fast: 'почти', leer: 'пустой', gast: 'гость', hat: '(вспом. глагол)', zwei: 'два', bier: 'пиво', cola: 'кола', getrunken: 'выпил', schreibt: 'пишет; (schreibt auf) записывает', auf: 'на, в; (aufschreiben) записывать', liste: 'список', für: 'для', dann: 'потом', wieder: 'снова', unter: 'под', findet: 'находит', handy: 'мобильный телефон', bringt: 'приносит, несёт', sofort: 'сразу', zimmernummer: 'номер комнаты', datum: 'дата', am: 'в (an + dem)', abend: 'вечер', kommt: '(kommt zurück) возвращается', zurück: 'обратно', sehr: 'очень', froh: 'рад', vielen: 'большое', dank: 'спасибо', mein: 'мой', was: 'что', wo: 'где', wohin: 'куда', warum: 'почему', wein: 'вино', schrank: 'шкаф', küche: 'кухня' },
      questions: [
        { q: 'Warum klopft Iryna nicht an Zimmer dreihundertacht?', ru: 'Почему Ирина не стучит в номер триста восемь?', options: ['Dort hängt „Bitte nicht stören“.', 'Das Zimmer ist leer.', 'Sie hat keine Zeit.'], answer: 'Dort hängt „Bitte nicht stören“.' },
        { q: 'Was hat der Gast aus der Minibar getrunken?', ru: 'Что гость выпил из мини-бара?', options: ['Zwei Bier und eine Cola', 'Wein', 'Nur Wasser'], answer: 'Zwei Bier und eine Cola' },
        { q: 'Wo findet Iryna das Handy?', ru: 'Где Ирина находит телефон?', options: ['Unter dem Bett', 'Im Bad', 'Im Schrank'], answer: 'Unter dem Bett' },
      ],
      translate: [
        { de: 'Bitte nicht stören!', ru: 'Пожалуйста, не беспокоить!', wrongRu: ['Пожалуйста, уберите номер!', 'Пожалуйста, стучите!'] },
        { de: 'Iryna füllt die Minibar auf.', ru: 'Ирина пополняет мини-бар.', wrongRu: ['Ирина чистит мини-бар.', 'Ирина закрывает мини-бар.'] },
        { de: 'Das ist eine Fundsache.', ru: 'Это найденная вещь.', wrongRu: ['Это мой телефон.', 'Это моющее средство.'] },
      ],
    },
  ],
};
