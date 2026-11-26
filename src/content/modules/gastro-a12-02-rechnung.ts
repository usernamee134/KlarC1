import type { Module } from '../types.ts';

// A1.2 gastro 02: the bill — together or separately, tip (lesson 0); card reader, PIN, a mistake on the bill (lesson 1).

export const module: Module = {
  id: 'gastro-a12-02-rechnung', sphere: 'gastro', level: 'A1.2',
  title: 'Die Rechnung', subtitle: 'Вместе или раздельно? Счёт, чаевые, оплата картой и ошибка в счёте.',
  words: [
    { id: 'gas-a12-02-rechnung', icon: 'Receipt', imageQuery: 'restaurant bill', de: 'Rechnung', pos: 'noun', article: 'die', plural: 'Rechnungen', ru: 'счёт', note: 'Die Rechnung, bitte! — Счёт, пожалуйста!', collocation: { de: 'die Rechnung bringen', ru: 'принести счёт' }, example: { de: 'Die Rechnung, bitte!', ru: 'Счёт, пожалуйста!', cloze: 'Rechnung' } },
    { id: 'gas-a12-02-bezahlen', icon: 'Wallet', de: 'bezahlen', pos: 'verb', ru: 'оплачивать, платить (за что-то)', forms: 'er bezahlt · hat bezahlt', note: 'bezahlen + Akk: die Rechnung bezahlen. zahlen — просто «платить».', example: { de: 'Wir möchten bezahlen.', ru: 'Мы хотели бы расплатиться.', cloze: 'bezahlen' } },
    { id: 'gas-a12-02-zusammen', icon: 'Users', de: 'zusammen', pos: 'adv', ru: 'вместе', note: 'Классический вопрос официанта: Zusammen oder getrennt?', example: { de: 'Zahlen Sie zusammen oder getrennt?', ru: 'Вы платите вместе или раздельно?', cloze: 'zusammen' } },
    { id: 'gas-a12-02-getrennt', icon: 'Split', de: 'getrennt', pos: 'adv', ru: 'раздельно', note: 'В Германии платить раздельно — совершенно нормально.', example: { de: 'Wir zahlen getrennt, bitte.', ru: 'Мы платим раздельно, пожалуйста.', cloze: 'getrennt' } },
    { id: 'gas-a12-02-trinkgeld', icon: 'HandCoins', de: 'Trinkgeld', pos: 'noun', article: 'das', ru: 'чаевые', parts: ['Trink', 'geld'], note: 'Обычно 5–10 %. Гость называет сумму с чаевыми: «Machen Sie zwanzig.»', example: { de: 'Der Gast gibt fünf Euro Trinkgeld.', ru: 'Гость даёт пять евро чаевых.', cloze: 'Trinkgeld' } },
    { id: 'gas-a12-02-aufrunden', icon: 'ArrowUp', de: 'aufrunden', pos: 'verb', ru: 'округлить (в большую сторону)', forms: 'er rundet auf · hat aufgerundet', note: 'Способ дать чаевые: 18,50 → 20 Euro.', example: { de: 'Er rundet auf zwanzig Euro auf.', ru: 'Он округляет до двадцати евро.', cloze: 'rundet' } },
    { id: 'gas-a12-02-betrag', icon: 'Calculator', de: 'Betrag', pos: 'noun', article: 'der', plural: 'Beträge', ru: 'сумма', example: { de: 'Der Betrag ist zweiunddreißig Euro.', ru: 'Сумма — тридцать два евро.', cloze: 'Betrag' } },
    { id: 'gas-a12-02-insgesamt', icon: 'Sigma', de: 'insgesamt', pos: 'adv', ru: 'всего, итого', note: 'Das macht insgesamt … — Итого …', example: { de: 'Das macht insgesamt vierzig Euro.', ru: 'Итого сорок евро.', cloze: 'insgesamt' } },

    { id: 'gas-a12-02-beleg', icon: 'FileText', de: 'Beleg', pos: 'noun', article: 'der', plural: 'Belege', ru: 'чек, квитанция', note: 'Также die Quittung. Brauchen Sie einen Beleg? — Вам нужен чек?', example: { de: 'Brauchen Sie einen Beleg?', ru: 'Вам нужен чек?', cloze: 'Beleg' } },
    { id: 'gas-a12-02-bargeld', icon: 'Banknote', de: 'Bargeld', pos: 'noun', article: 'das', ru: 'наличные', parts: ['Bar', 'geld'], note: 'Многие немцы до сих пор любят платить наличными.', example: { de: 'Haben Sie Bargeld dabei?', ru: 'У вас есть с собой наличные?', cloze: 'Bargeld' } },
    { id: 'gas-a12-02-kartenlesegeraet', icon: 'Smartphone', imageQuery: 'card payment terminal', de: 'Kartenlesegerät', pos: 'noun', article: 'das', plural: 'Kartenlesegeräte', ru: 'платёжный терминал', parts: ['Karten', 'lese', 'gerät'], note: 'Разговорно: das Kartengerät.', example: { de: 'Ich bringe das Kartenlesegerät.', ru: 'Я принесу терминал.', cloze: 'Kartenlesegerät' } },
    { id: 'gas-a12-02-geheimzahl', icon: 'Lock', de: 'Geheimzahl', pos: 'noun', article: 'die', plural: 'Geheimzahlen', ru: 'PIN-код', parts: ['Geheim', 'zahl'], note: 'Также die PIN. Geben Sie bitte Ihre Geheimzahl ein.', example: { de: 'Bitte geben Sie die Geheimzahl ein.', ru: 'Пожалуйста, введите PIN-код.', cloze: 'Geheimzahl' } },
    { id: 'gas-a12-02-kontaktlos', icon: 'Wifi', de: 'kontaktlos', pos: 'adj', ru: 'бесконтактно', note: 'kontaktlos zahlen — платить бесконтактно (картой или телефоном).', example: { de: 'Sie können auch kontaktlos zahlen.', ru: 'Вы можете заплатить и бесконтактно.', cloze: 'kontaktlos' } },
    { id: 'gas-a12-02-fehler', icon: 'TriangleAlert', de: 'Fehler', pos: 'noun', article: 'der', plural: 'Fehler', ru: 'ошибка', note: 'Da ist ein Fehler. — Тут ошибка.', example: { de: 'Auf der Rechnung ist ein Fehler.', ru: 'В счёте ошибка.', cloze: 'Fehler' } },
    { id: 'gas-a12-02-stimmen', icon: 'Check', de: 'stimmen', pos: 'verb', ru: 'быть верным, сходиться', forms: 'es stimmt · hat gestimmt', note: 'Das stimmt nicht. — Это неверно. Stimmt so! — Сдачи не надо!', example: { de: 'Die Rechnung stimmt nicht.', ru: 'Счёт неверный.', cloze: 'stimmt' } },
    { id: 'gas-a12-02-korrigieren', icon: 'Pencil', de: 'korrigieren', pos: 'verb', ru: 'исправлять', forms: 'er korrigiert · hat korrigiert', example: { de: 'Ich korrigiere die Rechnung sofort.', ru: 'Я сразу исправлю счёт.', cloze: 'korrigiere' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Zusammen oder getrennt?',
      de: `Am Tisch drei sitzen vier Kolleginnen. Sie haben zusammen zu Mittag gegessen. Eine Frau ruft: „Die Rechnung, bitte!“ Oksana kommt und fragt: „Zahlen Sie zusammen oder getrennt?“ – „Getrennt, bitte.“

Oksana rechnet für jede Frau: „Sie hatten die Suppe und ein Wasser. Das macht neun Euro fünfzig.“ Die Frau gibt zehn Euro und sagt: „Stimmt so.“

Die zweite Frau zahlt achtzehn Euro fünfzig. Sie rundet auf zwanzig Euro auf. Am Ende hat Oksana fünf Euro Trinkgeld. Sie lächelt: „Vielen Dank und einen schönen Tag!“`,
      ru: `За третьим столиком сидят четыре коллеги. Они вместе пообедали. Одна женщина зовёт: «Счёт, пожалуйста!» Оксана подходит и спрашивает: «Вы платите вместе или раздельно?» — «Раздельно, пожалуйста».

Оксана считает для каждой: «У вас был суп и вода. С вас девять евро пятьдесят». Женщина даёт десять евро и говорит: «Сдачи не надо».

Вторая женщина платит восемнадцать евро пятьдесят. Она округляет до двадцати евро. В итоге у Оксаны пять евро чаевых. Она улыбается: «Большое спасибо и хорошего дня!»`,
      gloss: { oksana: 'Оксана (имя)', am: 'за, у (an + dem)', drei: 'три', sitzen: 'сидят', vier: 'четыре', kolleginnen: 'коллеги (женщины)', haben: 'имеют; (вспом. глагол)', zu: '(zu Mittag essen) обедать', gegessen: 'ели, поели', eine: 'одна', frau: 'женщина', ruft: 'зовёт', kommt: 'подходит', fragt: 'спрашивает', rechnet: 'считает', für: 'для', jede: 'каждая', hatten: 'имели, у вас был(и)', suppe: 'суп', wasser: 'вода', macht: '(das macht) с вас', neun: 'девять', fünfzig: 'пятьдесят', gibt: 'даёт', zehn: 'десять', sagt: 'говорит', so: 'так', zweite: 'вторая', zahlt: 'платит', achtzehn: 'восемнадцать', zwanzig: 'двадцать', ende: 'конец', hat: 'имеет', fünf: 'пять', lächelt: 'улыбается', vielen: 'большое', dank: 'спасибо', schönen: 'хорошего', tag: 'день', wie: 'как', viel: 'много', wer: 'кто', was: 'что', viele: 'много' },
      questions: [
        { q: 'Wie zahlen die Frauen?', ru: 'Как платят женщины?', options: ['Getrennt', 'Zusammen', 'Mit Karte'], answer: 'Getrennt' },
        { q: 'Was hatte die erste Frau?', ru: 'Что было у первой женщины?', options: ['Suppe und Wasser', 'Fisch und Wein', 'Nur Kaffee'], answer: 'Suppe und Wasser' },
        { q: 'Wie viel Trinkgeld hat Oksana am Ende?', ru: 'Сколько чаевых у Оксаны в итоге?', options: ['Fünf Euro', 'Zehn Euro', 'Zwanzig Euro'], answer: 'Fünf Euro' },
      ],
      translate: [
        { de: 'Zahlen Sie zusammen oder getrennt?', ru: 'Вы платите вместе или раздельно?', wrongRu: ['Вы платите наличными или картой?', 'Вы едите вместе или раздельно?'] },
        { de: 'Die Rechnung, bitte!', ru: 'Счёт, пожалуйста!', wrongRu: ['Меню, пожалуйста!', 'Воду, пожалуйста!'] },
        { de: 'Sie rundet auf zwanzig Euro auf.', ru: 'Она округляет до двадцати евро.', wrongRu: ['Она платит десять евро.', 'Она даёт двадцать евро чаевых.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Fehler auf der Rechnung',
      de: `Herr Kowalski möchte bezahlen. Oksana bringt die Rechnung. Er liest sie und sagt: „Entschuldigung, die Rechnung stimmt nicht. Ich hatte nur ein Bier, nicht zwei.“

Oksana sieht auf die Rechnung. Er hat recht! Da ist ein Fehler. „Oh, das tut mir leid. Ich korrigiere das sofort.“ Jetzt ist der Betrag insgesamt einundzwanzig Euro.

Herr Kowalski hat kein Bargeld. Oksana bringt das Kartenlesegerät. „Sie können kontaktlos zahlen oder mit Geheimzahl.“ Er zahlt kontaktlos. „Brauchen Sie einen Beleg?“ – „Ja, bitte. Das ist für meine Firma.“`,
      ru: `Господин Ковальски хочет расплатиться. Оксана приносит счёт. Он читает его и говорит: «Извините, счёт неверный. У меня было только одно пиво, а не два».

Оксана смотрит в счёт. Он прав! Тут ошибка. «Ой, мне очень жаль. Я сейчас же это исправлю». Теперь сумма — всего двадцать один евро.

У господина Ковальски нет наличных. Оксана приносит терминал. «Вы можете заплатить бесконтактно или с PIN-кодом». Он платит бесконтактно. «Вам нужен чек?» — «Да, пожалуйста. Это для моей фирмы».`,
      gloss: { statt: 'вместо', kowalski: 'Ковальски (фамилия)', oksana: 'Оксана (имя)', herr: 'господин', möchte: 'хочет', bringt: 'приносит', liest: 'читает', sie: 'её; вы', sagt: 'говорит', entschuldigung: 'извините', hatte: 'имел, у меня был(о)', nur: 'только', bier: 'пиво', nicht: 'не', zwei: 'два', sieht: 'смотрит', auf: 'на, в', hat: 'имеет', recht: '(recht haben) быть правым', da: 'тут, там', oh: 'ой', tut: '(das tut mir leid) мне жаль', mir: 'мне', leid: '(es tut mir leid) жаль', sofort: 'сразу, сейчас же', jetzt: 'теперь', einundzwanzig: 'двадцать один', kein: 'нет, никакой', können: 'можете', oder: 'или', mit: 'с', zahlt: 'платит', brauchen: 'нужен, нуждаетесь', ja: 'да', für: 'для', meine: 'моя', firma: 'фирма', wie: 'как', was: 'что', viel: 'много', wofür: 'для чего', zwanzig: 'двадцать', karte: 'карта' },
      questions: [
        { q: 'Was stimmt nicht auf der Rechnung?', ru: 'Что неверно в счёте?', options: ['Zwei Bier statt ein Bier', 'Der Fisch', 'Das Trinkgeld'], answer: 'Zwei Bier statt ein Bier' },
        { q: 'Wie zahlt Herr Kowalski?', ru: 'Как платит господин Ковальски?', options: ['Kontaktlos', 'Bar', 'Mit Geheimzahl'], answer: 'Kontaktlos' },
        { q: 'Wofür braucht er den Beleg?', ru: 'Для чего ему чек?', options: ['Für seine Firma', 'Für seine Frau', 'Für das Hotel'], answer: 'Für seine Firma' },
      ],
      translate: [
        { de: 'Die Rechnung stimmt nicht.', ru: 'Счёт неверный.', wrongRu: ['Счёт верный.', 'Меню неверное.'] },
        { de: 'Ich korrigiere das sofort.', ru: 'Я сейчас же это исправлю.', wrongRu: ['Я сейчас же это принесу.', 'Я потом это исправлю.'] },
        { de: 'Brauchen Sie einen Beleg?', ru: 'Вам нужен чек?', wrongRu: ['Вам нужно меню?', 'Вам нужен терминал?'] },
      ],
    },
  ],
};
