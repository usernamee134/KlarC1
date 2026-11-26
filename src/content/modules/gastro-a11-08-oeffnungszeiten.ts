import type { Module } from '../types.ts';

// A1.1 gastro 08: opening hours — days, open / closed, day off (lesson 0); a guest phones: are you open on Sunday? (lesson 1).

export const module: Module = {
  id: 'gastro-a11-08-oeffnungszeiten', sphere: 'gastro', level: 'A1.1',
  title: 'Öffnungszeiten', subtitle: 'Когда открыт ресторан: дни недели, время, выходной день.',
  words: [
    { id: 'gas-a11-08-oeffnungszeiten', icon: 'Clock', imageQuery: 'opening hours sign', de: 'Öffnungszeiten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'часы работы', parts: ['Öffnungs', 'zeiten'], example: { de: 'Die Öffnungszeiten stehen an der Tür.', ru: 'Часы работы указаны на двери.', cloze: 'Öffnungszeiten' } },
    { id: 'gas-a11-08-oeffnen', icon: 'DoorOpen', de: 'öffnen', pos: 'verb', ru: 'открывать(ся)', forms: 'er öffnet · hat geöffnet', note: 'Разговорно: aufmachen. Wir öffnen um elf Uhr.', example: { de: 'Das Restaurant öffnet um elf Uhr.', ru: 'Ресторан открывается в одиннадцать.', cloze: 'öffnet' } },
    { id: 'gas-a11-08-schliessen', icon: 'DoorClosed', de: 'schließen', pos: 'verb', ru: 'закрывать(ся)', forms: 'er schließt · hat geschlossen', note: 'Разговорно: zumachen. Die Küche schließt um zweiundzwanzig Uhr.', example: { de: 'Die Küche schließt um zweiundzwanzig Uhr.', ru: 'Кухня закрывается в двадцать два часа.', cloze: 'schließt' } },
    { id: 'gas-a11-08-geoeffnet', icon: 'LockOpen', de: 'geöffnet', pos: 'adj', ru: 'открыто', note: 'Табличка на двери: Geöffnet. Разговорно: offen, auf.', example: { de: 'Wir haben täglich geöffnet.', ru: 'Мы открыты ежедневно.', cloze: 'geöffnet' } },
    { id: 'gas-a11-08-geschlossen', icon: 'Lock', de: 'geschlossen', pos: 'adj', ru: 'закрыто', note: 'Табличка: Heute geschlossen. Разговорно: zu.', example: { de: 'Am Montag ist das Restaurant geschlossen.', ru: 'В понедельник ресторан закрыт.', cloze: 'geschlossen' } },
    { id: 'gas-a11-08-ruhetag', icon: 'Bed', de: 'Ruhetag', pos: 'noun', article: 'der', plural: 'Ruhetage', ru: 'выходной день (заведения)', parts: ['Ruhe', 'tag'], note: 'Montag Ruhetag — по понедельникам закрыто. Типично для ресторанов.', example: { de: 'Montag ist Ruhetag.', ru: 'Понедельник — выходной.', cloze: 'Ruhetag' } },
    { id: 'gas-a11-08-montag', icon: 'Calendar', de: 'Montag', pos: 'noun', article: 'der', plural: 'Montage', ru: 'понедельник', note: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. am Montag — в понедельник.', collocation: { de: 'am Montag', ru: 'в понедельник' }, example: { de: 'Am Montag habe ich frei.', ru: 'В понедельник у меня выходной.', cloze: 'Montag' } },
    { id: 'gas-a11-08-sonntag', icon: 'Sun', de: 'Sonntag', pos: 'noun', article: 'der', plural: 'Sonntage', ru: 'воскресенье', note: 'В Германии магазины по воскресеньям закрыты, а рестораны — открыты.', example: { de: 'Am Sonntag gibt es Frühstück bis vierzehn Uhr.', ru: 'В воскресенье завтрак до четырнадцати часов.', cloze: 'Sonntag' } },

    { id: 'gas-a11-08-woche', icon: 'CalendarDays', de: 'Woche', pos: 'noun', article: 'die', plural: 'Wochen', ru: 'неделя', collocation: { de: 'diese Woche', ru: 'на этой неделе' }, example: { de: 'Oksana arbeitet fünf Tage pro Woche.', ru: 'Оксана работает пять дней в неделю.', cloze: 'Woche' } },
    { id: 'gas-a11-08-wochenende', icon: 'CalendarHeart', de: 'Wochenende', pos: 'noun', article: 'das', plural: 'Wochenenden', ru: 'выходные (суббота и воскресенье)', parts: ['Wochen', 'ende'], note: 'am Wochenende — на выходных. В гастрономии на выходных обычно работают!', collocation: { de: 'am Wochenende', ru: 'на выходных' }, example: { de: 'Am Wochenende ist viel los.', ru: 'На выходных много народу.', cloze: 'Wochenende' } },
    { id: 'gas-a11-08-feiertag', icon: 'PartyPopper', de: 'Feiertag', pos: 'noun', article: 'der', plural: 'Feiertage', ru: 'праздничный день', parts: ['Feier', 'tag'], note: 'An Feiertagen geöffnet — открыто в праздники.', example: { de: 'Auch an Feiertagen haben wir geöffnet.', ru: 'Мы открыты и в праздники.', cloze: 'Feiertagen' } },
    { id: 'gas-a11-08-mittag', icon: 'Sun', de: 'Mittag', pos: 'noun', article: 'der', plural: 'Mittage', ru: 'полдень, обеденное время', note: 'zu Mittag essen — обедать. der Mittagstisch — обеденное меню.', collocation: { de: 'am Mittag', ru: 'в обед' }, example: { de: 'Am Mittag kommen viele Gäste.', ru: 'В обед приходит много гостей.', cloze: 'Mittag' } },
    { id: 'gas-a11-08-abend', icon: 'Moon', de: 'Abend', pos: 'noun', article: 'der', plural: 'Abende', ru: 'вечер', collocation: { de: 'am Abend', ru: 'вечером' }, example: { de: 'Am Abend ist das Restaurant voll.', ru: 'Вечером ресторан полный.', cloze: 'Abend' } },
    { id: 'gas-a11-08-uhr', icon: 'Clock', de: 'Uhr', pos: 'noun', article: 'die', plural: 'Uhren', ru: 'час (о времени); часы', note: 'um elf Uhr — в одиннадцать. Wie spät ist es? — Который час?', example: { de: 'Wir öffnen um elf Uhr.', ru: 'Мы открываемся в одиннадцать часов.', cloze: 'Uhr' } },
    { id: 'gas-a11-08-stunde', icon: 'Timer', de: 'Stunde', pos: 'noun', article: 'die', plural: 'Stunden', ru: 'час (длительность)', note: 'Uhr — время на часах, Stunde — 60 минут.', example: { de: 'Die Schicht dauert acht Stunden.', ru: 'Смена длится восемь часов.', cloze: 'Stunden' } },
    { id: 'gas-a11-08-spaet', icon: 'Clock', de: 'spät', pos: 'adj', ru: 'поздний, поздно', note: 'Wie spät ist es? — Который час? zu spät — слишком поздно.', example: { de: 'Es ist schon spät.', ru: 'Уже поздно.', cloze: 'spät' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Öffnungszeiten',
      de: `Das Restaurant Lindenhof hat diese Öffnungszeiten: Dienstag bis Samstag von elf bis dreiundzwanzig Uhr. Am Sonntag öffnet es schon um neun Uhr, denn es gibt Frühstück. Montag ist Ruhetag. Dann ist das Restaurant geschlossen.

Die Küche schließt um zweiundzwanzig Uhr. Am Mittag und am Abend kommen viele Gäste. Am Nachmittag ist es ruhig.

Auch an Feiertagen hat das Restaurant geöffnet. Oksana arbeitet fünf Tage pro Woche, oft auch am Wochenende.`,
      ru: `У ресторана «Линденхоф» такие часы работы: со вторника по субботу с одиннадцати до двадцати трёх часов. В воскресенье он открывается уже в девять, потому что подают завтрак. Понедельник — выходной. Тогда ресторан закрыт.

Кухня закрывается в двадцать два часа. В обед и вечером приходит много гостей. Во второй половине дня спокойно.

В праздники ресторан тоже открыт. Оксана работает пять дней в неделю, часто и на выходных.`,
      gloss: { oksana: 'Оксана (имя)', lindenhof: 'Линденхоф (название)', hat: 'имеет', diese: 'эти, такие', dienstag: 'вторник', bis: 'до', samstag: 'суббота', von: 'с, от', elf: 'одиннадцать', dreiundzwanzig: 'двадцать три', am: 'в (an + dem)', schon: 'уже', neun: 'девять', denn: 'потому что', gibt: '(es gibt) есть, подают', frühstück: 'завтрак', dann: 'тогда', küche: 'кухня', zweiundzwanzig: 'двадцать два', kommen: 'приходят', viele: 'много', gäste: 'гости', nachmittag: 'вторая половина дня', ruhig: 'спокойно, тихо', auch: 'тоже', an: 'в', arbeitet: 'работает', fünf: 'пять', tage: 'дней', pro: 'в, за', oft: 'часто', wann: 'когда', was: 'что', wie: 'как', ist: 'есть, является', um: 'в (о времени)', zwölf: 'двенадцать', sieben: 'семь', vier: 'четыре', sechs: 'шесть' },
      questions: [
        { q: 'Wann ist Ruhetag?', ru: 'Когда выходной?', options: ['Am Montag', 'Am Sonntag', 'Am Samstag'], answer: 'Am Montag' },
        { q: 'Wann schließt die Küche?', ru: 'Когда закрывается кухня?', options: ['Um zweiundzwanzig Uhr', 'Um dreiundzwanzig Uhr', 'Um elf Uhr'], answer: 'Um zweiundzwanzig Uhr' },
        { q: 'Wie viele Tage pro Woche arbeitet Oksana?', ru: 'Сколько дней в неделю работает Оксана?', options: ['Fünf', 'Sieben', 'Vier'], answer: 'Fünf' },
      ],
      translate: [
        { de: 'Montag ist Ruhetag.', ru: 'Понедельник — выходной.', wrongRu: ['Воскресенье — выходной.', 'Понедельник — рабочий день.'] },
        { de: 'Die Küche schließt um zweiundzwanzig Uhr.', ru: 'Кухня закрывается в двадцать два часа.', wrongRu: ['Кухня открывается в двадцать два часа.', 'Ресторан закрывается в двадцать два часа.'] },
        { de: 'Am Abend kommen viele Gäste.', ru: 'Вечером приходит много гостей.', wrongRu: ['В обед приходит много гостей.', 'Вечером гостей мало.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Anruf',
      de: `Das Telefon klingelt. Oksana sagt: „Restaurant Lindenhof, guten Tag!“ Eine Frau fragt: „Haben Sie am Montag geöffnet?“ Oksana sagt: „Nein, leider nicht. Montag ist Ruhetag.“

Die Frau fragt: „Und am Sonntag? Wann öffnen Sie?“ Oksana sagt: „Am Sonntag öffnen wir um neun Uhr. Es gibt Frühstück bis vierzehn Uhr.“

„Wie lange ist die Küche am Abend offen?“, fragt die Frau. „Bis zweiundzwanzig Uhr“, sagt Oksana. Die Frau sagt: „Danke! Dann kommen wir am Sonntag.“`,
      ru: `Звонит телефон. Оксана говорит: «Ресторан „Линденхоф“, добрый день!» Женщина спрашивает: «Вы открыты в понедельник?» Оксана говорит: «Нет, к сожалению. Понедельник — выходной».

Женщина спрашивает: «А в воскресенье? Когда вы открываетесь?» Оксана говорит: «В воскресенье мы открываемся в девять. Завтрак до четырнадцати часов».

«До скольки вечером работает кухня?» — спрашивает женщина. «До двадцати двух», — говорит Оксана. Женщина говорит: «Спасибо! Тогда мы придём в воскресенье».`,
      gloss: { oksana: 'Оксана (имя)', lindenhof: 'Линденхоф (название)', telefon: 'телефон', klingelt: 'звонит', sagt: 'говорит', guten: 'добрый', tag: 'день', frau: 'женщина', fragt: 'спрашивает', haben: 'имеете; (haben geöffnet) открыты', am: 'в (an + dem)', nein: 'нет', leider: 'к сожалению', nicht: 'не', und: 'и, а', wann: 'когда', wir: 'мы', neun: 'девять', gibt: '(es gibt) есть, подают', frühstück: 'завтрак', bis: 'до', vierzehn: 'четырнадцать', wie: 'как', lange: 'долго', küche: 'кухня', offen: 'открыт(а)', zweiundzwanzig: 'двадцать два', danke: 'спасибо', dann: 'тогда', kommen: 'придём', was: 'что', zwölf: 'двенадцать', dienstag: 'вторник', anruf: 'звонок' },
      questions: [
        { q: 'Wann möchte die Frau kommen?', ru: 'Когда женщина хочет прийти?', options: ['Am Sonntag', 'Am Montag', 'Am Dienstag'], answer: 'Am Sonntag' },
        { q: 'Bis wann gibt es Frühstück?', ru: 'До скольки завтрак?', options: ['Bis vierzehn Uhr', 'Bis zwölf Uhr', 'Bis neun Uhr'], answer: 'Bis vierzehn Uhr' },
        { q: 'Was ist am Montag?', ru: 'Что в понедельник?', options: ['Ruhetag', 'Frühstück', 'Ein Feiertag'], answer: 'Ruhetag' },
      ],
      translate: [
        { de: 'Haben Sie am Montag geöffnet?', ru: 'Вы открыты в понедельник?', wrongRu: ['Вы закрыты в понедельник?', 'Вы открыты в воскресенье?'] },
        { de: 'Am Sonntag öffnen wir um neun Uhr.', ru: 'В воскресенье мы открываемся в девять.', wrongRu: ['В воскресенье мы закрываемся в девять.', 'В субботу мы открываемся в девять.'] },
        { de: 'Dann kommen wir am Sonntag.', ru: 'Тогда мы придём в воскресенье.', wrongRu: ['Тогда мы придём в понедельник.', 'Тогда мы не придём.'] },
      ],
    },
  ],
};
