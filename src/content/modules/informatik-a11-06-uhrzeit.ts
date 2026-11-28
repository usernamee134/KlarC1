import type { Module } from '../types.ts';
// A1.1 IT 06: time — the daily meeting (lesson 0); lunch break in the canteen (lesson 1).
export const module: Module = {
  id: 'informatik-a11-06-uhrzeit', sphere: 'informatik', level: 'A1.1',
  title: 'Wie spät ist es?', subtitle: 'Время: часы и минуты, утреннее совещание, обеденный перерыв в столовой.',
  words: [
    { id: 'inf-a11-06-uhr', icon: 'Clock3', de: 'Uhr', pos: 'noun', article: 'die', plural: 'Uhren', ru: 'час (о времени); часы', note: 'Es ist zehn Uhr. — Сейчас десять часов.', example: { de: 'Das Meeting ist um neun Uhr.', ru: 'Совещание в девять часов.', cloze: 'Uhr' } },
    { id: 'inf-a11-06-halb', icon: 'Clock6', de: 'halb', pos: 'adj', ru: 'половина (о времени)', note: 'halb zehn = 9:30 — половина десятого!', example: { de: 'Es ist halb zehn.', ru: 'Сейчас половина десятого.', cloze: 'halb' } },
    { id: 'inf-a11-06-viertel', icon: 'PieChart', de: 'Viertel', pos: 'noun', article: 'das', plural: 'Viertel', ru: 'четверть', note: 'Viertel nach neun = 9:15, Viertel vor zehn = 9:45.', example: { de: 'Es ist Viertel nach neun.', ru: 'Сейчас четверть десятого.', cloze: 'Viertel' } },
    { id: 'inf-a11-06-minute', icon: 'Timer', de: 'Minute', pos: 'noun', article: 'die', plural: 'Minuten', ru: 'минута', example: { de: 'Das Meeting dauert fünfzehn Minuten.', ru: 'Совещание длится пятнадцать минут.', cloze: 'Minuten' } },
    { id: 'inf-a11-06-meeting', icon: 'Users', de: 'Meeting', pos: 'noun', article: 'das', plural: 'Meetings', ru: 'совещание, встреча', note: 'Также говорят Besprechung.', example: { de: 'Das Meeting beginnt gleich.', ru: 'Совещание сейчас начнётся.', cloze: 'Meeting' } },
    { id: 'inf-a11-06-beginnen', icon: 'Play', de: 'beginnen', pos: 'verb', ru: 'начинать(ся)', forms: 'er beginnt · hat begonnen', example: { de: 'Wann beginnt das Meeting?', ru: 'Когда начинается совещание?', cloze: 'beginnt' } },
    { id: 'inf-a11-06-enden', icon: 'Square', de: 'enden', pos: 'verb', ru: 'заканчиваться', forms: 'es endet · hat geendet', example: { de: 'Das Meeting endet um zehn.', ru: 'Совещание заканчивается в десять.', cloze: 'endet' } },
    { id: 'inf-a11-06-dauern', icon: 'Hourglass', de: 'dauern', pos: 'verb', ru: 'длиться', forms: 'es dauert · hat gedauert', example: { de: 'Wie lange dauert das?', ru: 'Сколько это длится?', cloze: 'dauert' } },
    { id: 'inf-a11-06-gehen', icon: 'Footprints', de: 'gehen', pos: 'verb', ru: 'идти, ходить', forms: 'er geht · ist gegangen', example: { de: 'Wir gehen in die Kantine.', ru: 'Мы идём в столовую.', cloze: 'gehen' } },
    { id: 'inf-a11-06-mittag', icon: 'SunMedium', de: 'Mittag', pos: 'noun', article: 'der', plural: 'Mittage', ru: 'полдень', note: 'zu Mittag essen — обедать.', example: { de: 'Um zwölf ist Mittag.', ru: 'В двенадцать — полдень.', cloze: 'Mittag' } },
    { id: 'inf-a11-06-abend', icon: 'Sunset', de: 'Abend', pos: 'noun', article: 'der', plural: 'Abende', ru: 'вечер', note: 'am Abend — вечером.', example: { de: 'Am Abend bin ich müde.', ru: 'Вечером я устаю.', cloze: 'Abend' } },
    { id: 'inf-a11-06-mittagspause', icon: 'Sandwich', de: 'Mittagspause', pos: 'noun', article: 'die', plural: 'Mittagspausen', ru: 'обеденный перерыв', parts: ['Mittags', 'pause'], example: { de: 'Die Mittagspause ist um eins.', ru: 'Обеденный перерыв в час.', cloze: 'Mittagspause' } },
    { id: 'inf-a11-06-kantine', icon: 'Utensils', de: 'Kantine', pos: 'noun', article: 'die', plural: 'Kantinen', ru: 'столовая (на работе)', example: { de: 'Die Kantine ist im Erdgeschoss.', ru: 'Столовая на первом этаже.', cloze: 'Kantine' } },
    { id: 'inf-a11-06-essen', icon: 'UtensilsCrossed', de: 'essen', pos: 'verb', ru: 'есть, кушать', forms: 'er isst · hat gegessen', note: 'du isst, er isst.', example: { de: 'Was isst du heute?', ru: 'Что ты сегодня ешь?', cloze: 'isst' } },
    { id: 'inf-a11-06-trinken', icon: 'CupSoda', de: 'trinken', pos: 'verb', ru: 'пить', forms: 'er trinkt · hat getrunken', example: { de: 'Ich trinke Tee.', ru: 'Я пью чай.', cloze: 'trinke' } },
    { id: 'inf-a11-06-hunger', icon: 'Soup', de: 'Hunger', pos: 'noun', article: 'der', ru: 'голод', note: 'Ich habe Hunger. — Я голоден.', example: { de: 'Ich habe großen Hunger.', ru: 'Я очень голоден.', cloze: 'Hunger' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Das Daily',
      de: `Jeden Tag um halb zehn hat das Team ein kurzes Meeting: das Daily. Es dauert nur fünfzehn Minuten. Heute ist Andrij spät dran. Es ist schon Viertel nach neun!
Er geht schnell in den Raum. Um halb zehn beginnt das Meeting. Alle sagen kurz: Was mache ich heute? Um Viertel vor zehn endet das Meeting.`,
      ru: `Каждый день в половине десятого у команды короткое совещание — дейли. Оно длится всего пятнадцать минут. Сегодня Андрей опаздывает. Уже четверть десятого!
Он быстро идёт в комнату. В половине десятого совещание начинается. Все коротко говорят: что я делаю сегодня? Без четверти десять совещание заканчивается.`,
      gloss: { daily: 'дейли (короткое ежедневное совещание)', kurzes: 'короткий (ср. р.)', andrij: 'Андрей (имя)',},
      questions: [
        { q: 'Wann beginnt das Daily?', ru: 'Когда начинается дейли?', options: ['Um halb zehn', 'Um zehn Uhr', 'Um neun Uhr'], answer: 'Um halb zehn' },
        { q: 'Wie lange dauert das Meeting?', ru: 'Сколько длится совещание?', options: ['Fünfzehn Minuten', 'Eine Stunde', 'Fünf Minuten'], answer: 'Fünfzehn Minuten' },
        { q: 'Wann endet das Meeting?', ru: 'Когда заканчивается совещание?', options: ['Um Viertel vor zehn', 'Um halb elf', 'Um zwölf'], answer: 'Um Viertel vor zehn' },
      ],
      translate: [
        { de: 'Das Meeting beginnt um halb zehn.', ru: 'Совещание начинается в половине десятого.', wrongRu: ['Совещание начинается в десять тридцать.', 'Совещание заканчивается в половине десятого.'] },
        { de: 'Es dauert fünfzehn Minuten.', ru: 'Это длится пятнадцать минут.', wrongRu: ['Это длится пятьдесят минут.', 'Это начинается через пятнадцать минут.'] },
        { de: 'Es ist Viertel nach neun.', ru: 'Сейчас четверть десятого.', wrongRu: ['Сейчас без четверти девять.', 'Сейчас девять часов.'] },
      ],
    },
    {
      lesson: 1, title: 'Mittagspause',
      de: `Um zwölf Uhr ist Mittag. Andrij hat Hunger. Sophie fragt: „Gehen wir in die Kantine?“ Die Mittagspause dauert eine Stunde.
In der Kantine isst Andrij Suppe und Brot. Sophie isst Salat und trinkt Wasser. Dann trinken sie noch einen Kaffee. Um eins gehen sie zurück ins Büro. Am Abend ist Andrij müde, aber zufrieden.`,
      ru: `В двенадцать часов — полдень. Андрей голоден. Софи спрашивает: «Пойдём в столовую?» Обеденный перерыв длится час.
В столовой Андрей ест суп и хлеб. Софи ест салат и пьёт воду. Потом они ещё пьют кофе. В час они возвращаются в офис. Вечером Андрей устал, но доволен.`,
      gloss: { salat: 'салат', suppe: 'суп', andrij: 'Андрей (имя)', sophie: 'Софи (имя)', zufrieden: 'довольный, довольны', pizza: 'пицца',},
      questions: [
        { q: 'Wie lange dauert die Mittagspause?', ru: 'Сколько длится обеденный перерыв?', options: ['Eine Stunde', 'Zehn Minuten', 'Drei Stunden'], answer: 'Eine Stunde' },
        { q: 'Was isst Andrij?', ru: 'Что ест Андрей?', options: ['Suppe und Brot', 'Salat', 'Pizza'], answer: 'Suppe und Brot' },
        { q: 'Wann gehen sie zurück ins Büro?', ru: 'Когда они возвращаются в офис?', options: ['Um eins', 'Um zwölf', 'Am Abend'], answer: 'Um eins' },
      ],
      translate: [
        { de: 'Ich habe Hunger.', ru: 'Я голоден.', wrongRu: ['Я хочу пить.', 'Я устал.'] },
        { de: 'Gehen wir in die Kantine?', ru: 'Пойдём в столовую?', wrongRu: ['Пойдём в офис?', 'Мы в столовой?'] },
        { de: 'Die Mittagspause dauert eine Stunde.', ru: 'Обеденный перерыв длится час.', wrongRu: ['Обеденный перерыв начинается в час.', 'Совещание длится час.'] },
      ],
    },
  ],
};
