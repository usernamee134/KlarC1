import type { Module } from '../types.ts';

// A1.2 alltag 09: celebrations — invitation, party, guests, presents (lesson 0); holidays: Christmas, Easter, Ramadan, New Year (lesson 1).

export const module: Module = {
  id: 'alltag-a12-09-feste', sphere: 'alltag', level: 'A1.2',
  title: 'Feste und Einladungen', subtitle: 'Праздники: приглашение, гости, подарки, поздравления; Рождество, Пасха, Рамадан и Новый год.',
  words: [
    { id: 'all-a12-09-fest', icon: 'PartyPopper', de: 'Fest', pos: 'noun', article: 'das', plural: 'Feste', ru: 'праздник', example: { de: 'Im Sommer gibt es ein Straßenfest.', ru: 'Летом будет уличный праздник.', cloze: 'fest' } },
    { id: 'all-a12-09-feier', icon: 'PartyPopper', de: 'Feier', pos: 'noun', article: 'die', plural: 'Feiern', ru: 'праздник, вечеринка, торжество', example: { de: 'Die Feier beginnt um sieben.', ru: 'Праздник начинается в семь.', cloze: 'Feier' } },
    { id: 'all-a12-09-feiern', icon: 'PartyPopper', de: 'feiern', pos: 'verb', ru: 'праздновать', forms: 'er feiert · hat gefeiert', example: { de: 'Wir feiern Lenas Geburtstag.', ru: 'Мы празднуем день рождения Лены.', cloze: 'feiern' } },
    { id: 'all-a12-09-einladung', icon: 'Mail', de: 'Einladung', pos: 'noun', article: 'die', plural: 'Einladungen', ru: 'приглашение', example: { de: 'Danke für die Einladung!', ru: 'Спасибо за приглашение!', cloze: 'Einladung' } },
    { id: 'all-a12-09-einladen', icon: 'MailOpen', de: 'einladen', pos: 'verb', ru: 'приглашать', forms: 'er lädt ein · hat eingeladen', note: 'du lädst ein, er lädt ein.', example: { de: 'Wir laden die Nachbarn ein.', ru: 'Мы приглашаем соседей.', cloze: 'laden' } },
    { id: 'all-a12-09-gast', icon: 'Users', de: 'Gast', pos: 'noun', article: 'der', plural: 'Gäste', ru: 'гость', example: { de: 'Wir haben zwanzig Gäste.', ru: 'У нас двадцать гостей.', cloze: 'Gäste' } },
    { id: 'all-a12-09-geschenk', icon: 'Gift', de: 'Geschenk', pos: 'noun', article: 'das', plural: 'Geschenke', ru: 'подарок', example: { de: 'Das Geschenk ist für dich.', ru: 'Подарок для тебя.', cloze: 'Geschenk' } },
    { id: 'all-a12-09-mitbringen', icon: 'ShoppingBag', de: 'mitbringen', pos: 'verb', ru: 'приносить с собой', forms: 'er bringt mit · hat mitgebracht', note: 'Soll ich etwas mitbringen? — Мне что-нибудь принести?', example: { de: 'Soll ich etwas mitbringen?', ru: 'Мне что-нибудь принести?', cloze: 'mitbringen' } },

    { id: 'all-a12-09-gratulieren', icon: 'Award', de: 'gratulieren', pos: 'verb', ru: 'поздравлять', forms: 'er gratuliert · hat gratuliert', note: 'gratulieren + Dat: Ich gratuliere dir!', example: { de: 'Wir gratulieren dir zum Geburtstag!', ru: 'Поздравляем тебя с днём рождения!', cloze: 'gratulieren' } },
    { id: 'all-a12-09-glueckwunsch', icon: 'Sparkles', de: 'Glückwunsch', pos: 'noun', article: 'der', plural: 'Glückwünsche', ru: 'поздравление', parts: ['Glück', 'wunsch'], note: 'Herzlichen Glückwunsch! — Поздравляю!', example: { de: 'Herzlichen Glückwunsch zur Hochzeit!', ru: 'Поздравляю со свадьбой!', cloze: 'Glückwunsch' } },
    { id: 'all-a12-09-hochzeit', icon: 'Heart', de: 'Hochzeit', pos: 'noun', article: 'die', plural: 'Hochzeiten', ru: 'свадьба', example: { de: 'Die Hochzeit ist im August.', ru: 'Свадьба в августе.', cloze: 'Hochzeit' } },
    { id: 'all-a12-09-weihnachten', icon: 'TreePine', de: 'Weihnachten', pos: 'noun', article: 'das', ru: 'Рождество', note: 'Обычно без артикля: an Weihnachten / zu Weihnachten. Frohe Weihnachten!', example: { de: 'Zu Weihnachten sind die Geschäfte zu.', ru: 'На Рождество магазины закрыты.', cloze: 'Weihnachten' } },
    { id: 'all-a12-09-ostern', icon: 'Egg', de: 'Ostern', pos: 'noun', article: 'das', ru: 'Пасха', note: 'Обычно без артикля: an Ostern. Frohe Ostern!', example: { de: 'An Ostern suchen Kinder bunte Eier.', ru: 'На Пасху дети ищут крашеные яйца.', cloze: 'Ostern' } },
    { id: 'all-a12-09-silvester', icon: 'Sparkle', de: 'Silvester', pos: 'noun', article: 'das', ru: 'канун Нового года (31 декабря)', note: 'Guten Rutsch! — С наступающим! (перед Новым годом)', example: { de: 'An Silvester gibt es Feuerwerk.', ru: 'В новогоднюю ночь — фейерверк.', cloze: 'Silvester' } },
    { id: 'all-a12-09-christkindlmarkt', icon: 'TreePine', imageQuery: 'vienna christmas market', de: 'Christkindlmarkt', pos: 'noun', article: 'der', plural: 'Christkindlmärkte', ru: 'рождественская ярмарка (австр.)', parts: ['Christkindl', 'markt'], note: 'Самый известный в Вене — на Ратушной площади (Rathausplatz). Там пьют Punsch.', example: { de: 'Wir treffen uns am Christkindlmarkt.', ru: 'Встречаемся на рождественской ярмарке.', cloze: 'Christkindlmarkt' } },
    { id: 'all-a12-09-feiertag', icon: 'CalendarHeart', de: 'Feiertag', pos: 'noun', article: 'der', plural: 'Feiertage', ru: 'праздничный (выходной) день', parts: ['Feier', 'tag'], example: { de: 'Am Feiertag arbeite ich nicht.', ru: 'В праздничный день я не работаю.', cloze: 'Feiertag' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Lenas Geburtstagsfeier',
      de: `Am Samstag feiern Dmytro und Lena Lenas Geburtstag in der WG. Lena schreibt eine Einladung in die Gruppe: „Party am Samstag um acht! Bitte bringt etwas zu trinken mit.“

Sie lädt auch Frau Novak ein, denn die Feier wird sicher laut. Frau Novak lacht: „Danke für die Einladung, aber ich bin zu alt für Partys. Feiert schön!“

Am Abend kommen fünfzehn Gäste. Anna bringt einen Kuchen mit, Taras eine Flasche Sekt. Das Geschenk von Dmytro ist ein Buch über Kiew. Es ist ein schönes Fest – bis um drei Uhr in der Früh.`,
      ru: `В субботу Дмитро и Лена празднуют день рождения Лены в квартире. Лена пишет приглашение в группу: «Вечеринка в субботу в восемь! Пожалуйста, принесите что-нибудь выпить».

Она приглашает и госпожу Новак, ведь праздник наверняка будет шумным. Госпожа Новак смеётся: «Спасибо за приглашение, но я слишком стара для вечеринок. Хорошо вам отпраздновать!»

Вечером приходят пятнадцать гостей. Анна приносит торт, Тарас — бутылку игристого. Подарок от Дмитро — книга о Киеве. Это хороший праздник — до трёх часов утра.`,
      gloss: { beisl: "бисль — простой венский ресторанчик", schenkt: "дарит", lenas: 'Лены (чей? — Лены)', geburtstagsfeier: 'празднование дня рождения', samstag: 'суббота', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', geburtstag: 'день рождения', wg: 'WG — квартира, которую снимают вместе', schreibt: 'пишет', gruppe: 'группа (в мессенджере)', party: 'вечеринка', acht: 'восемь', bringt: '(bringt mit) принесите; приносит', etwas: 'что-нибудь', trinken: 'пить', mit: '(mitbringen) приносить с собой', lädt: '(lädt ein) приглашает', auch: 'тоже', frau: 'госпожа', novak: 'Новак (фамилия)', denn: 'ведь, потому что', wird: 'будет', sicher: 'наверняка', laut: 'шумный', lacht: 'смеётся', danke: 'спасибо', aber: 'но', alt: 'старый', partys: 'вечеринки', feiert: 'празднуйте', schön: 'хорошо; красивый', abend: 'вечер', kommen: 'приходят', fünfzehn: 'пятнадцать', anna: 'Анна (имя)', kuchen: 'торт', taras: 'Тарас (имя)', flasche: 'бутылка', sekt: 'игристое вино', buch: 'книга', über: 'о', kiew: 'Киев', schönes: 'хороший', bis: 'до', drei: 'три', früh: '(in der Früh, австр.) утром' },
      questions: [
        { q: 'Wo feiert Lena ihren Geburtstag?', ru: 'Где Лена празднует день рождения?', options: ['In der WG', 'In einem Beisl', 'Bei Frau Novak'], answer: 'In der WG' },
        { q: 'Warum kommt Frau Novak nicht?', ru: 'Почему госпожа Новак не приходит?', options: ['Sie ist zu alt für Partys.', 'Sie ist krank.', 'Sie hat keine Einladung.'], answer: 'Sie ist zu alt für Partys.' },
        { q: 'Was schenkt Dmytro?', ru: 'Что дарит Дмитро?', options: ['Ein Buch über Kiew', 'Einen Kuchen', 'Eine Flasche Sekt'], answer: 'Ein Buch über Kiew' },
      ],
      translate: [
        { de: 'Danke für die Einladung!', ru: 'Спасибо за приглашение!', wrongRu: ['Спасибо за подарок!', 'Спасибо за праздник!'] },
        { de: 'Bitte bringt etwas zu trinken mit.', ru: 'Пожалуйста, принесите что-нибудь выпить.', wrongRu: ['Пожалуйста, принесите что-нибудь поесть.', 'Пожалуйста, ничего не приносите.'] },
        { de: 'Am Abend kommen fünfzehn Gäste.', ru: 'Вечером приходят пятнадцать гостей.', wrongRu: ['Вечером приходят пять гостей.', 'Утром приходят пятнадцать гостей.'] },
      ],
    },
    {
      lesson: 1, title: 'Feiertage in Wien',
      de: `Im Dezember sind überall in Wien Christkindlmärkte. Dmytro und Anna trinken Punsch am Rathausplatz. Am achten Dezember ist ein Feiertag, aber viele Geschäfte sind trotzdem offen.

Weihnachten feiert Dmytro bei Olha und Markus in Graz. In der Ukraine feiert man Weihnachten jetzt auch am fünfundzwanzigsten Dezember. Lenas Cousine hat im Dezember Hochzeit. Dmytro schreibt ihr: „Herzlichen Glückwunsch zur Hochzeit!“

Zu Silvester tanzen um Mitternacht alle am Rathausplatz Walzer, dann gibt es Feuerwerk. Und zu Ostern? „Da gratuliere ich dir zu deinen ersten Prüfungen“, sagt Anna.`,
      ru: `В декабре по всей Вене рождественские ярмарки. Дмитро и Анна пьют пунш на Ратушной площади. Восьмого декабря праздничный день, но многие магазины всё равно открыты.

Рождество Дмитро празднует у Ольги и Маркуса в Граце. В Украине Рождество теперь тоже празднуют двадцать пятого декабря. У кузины Лены в декабре свадьба. Дмитро пишет ей: «Сердечно поздравляю со свадьбой!»

На Новый год в полночь все на Ратушной площади танцуют вальс, потом фейерверк. А на Пасху? «Тогда я поздравлю тебя с первыми экзаменами», — говорит Анна.`,
      gloss: { wg: "WG — квартира, которую снимают вместе", kiew: "Киев", feiertage: 'праздничные дни', wien: 'Вена', dezember: 'декабрь', überall: 'везде', dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', trinken: 'пьют', punsch: 'пунш', rathausplatz: 'Ратушная площадь (в Вене)', achten: 'восьмого', viele: 'многие', geschäfte: 'магазины', trotzdem: 'всё равно', offen: 'открыты', feiert: 'празднует', olha: 'Ольга (имя)', markus: 'Маркус (имя)', graz: 'Грац', ukraine: 'Украина', man: '(безличное) празднуют', jetzt: 'теперь', fünfundzwanzigsten: 'двадцать пятого', lenas: 'Лены (чей? — Лены)', cousine: 'кузина, двоюродная сестра', schreibt: 'пишет', ihr: 'ей', herzlichen: 'сердечный', tanzen: 'танцуют', mitternacht: 'полночь', alle: 'все', walzer: 'вальс', dann: 'потом', gibt: '(es gibt) есть, будет', feuerwerk: 'фейерверк', da: 'тогда', gratuliere: 'поздравлю', dir: 'тебя', deinen: 'твоими', ersten: 'первыми', prüfungen: 'экзамены', sagt: 'говорит' },
      questions: [
        { q: 'Wo trinken Dmytro und Anna Punsch?', ru: 'Где Дмитро и Анна пьют пунш?', options: ['Am Rathausplatz', 'In der WG', 'In Graz'], answer: 'Am Rathausplatz' },
        { q: 'Wo feiert Dmytro Weihnachten?', ru: 'Где Дмитро празднует Рождество?', options: ['In Graz', 'In Kiew', 'In Wien'], answer: 'In Graz' },
        { q: 'Was machen alle zu Silvester um Mitternacht?', ru: 'Что все делают на Новый год в полночь?', options: ['Sie tanzen Walzer.', 'Sie schlafen.', 'Sie trinken Punsch zu Hause.'], answer: 'Sie tanzen Walzer.' },
      ],
      translate: [
        { de: 'Am achten Dezember ist ein Feiertag.', ru: 'Восьмого декабря праздничный день.', wrongRu: ['Восьмого декабря рабочий день.', 'Восьмого января праздничный день.'] },
        { de: 'Herzlichen Glückwunsch zur Hochzeit!', ru: 'Сердечно поздравляю со свадьбой!', wrongRu: ['Сердечно поздравляю с днём рождения!', 'Желаю счастливого Рождества!'] },
        { de: 'Zu Silvester gibt es Feuerwerk.', ru: 'На Новый год будет фейерверк.', wrongRu: ['На Рождество будет фейерверк.', 'На Новый год фейерверка не будет.'] },
      ],
    },
  ],
};
