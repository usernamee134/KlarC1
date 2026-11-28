import type { Module } from '../types.ts';

// A1.2 alltag 05: the mobile phone — contract, SIM card, tariff, Wi-Fi (lesson 0); messages, battery, cancelling a contract (lesson 1).

export const module: Module = {
  id: 'alltag-a12-05-handy', sphere: 'alltag', level: 'A1.2',
  title: 'Handy und Internet', subtitle: 'Мобильная связь: договор или предоплата, SIM-карта, тариф, сообщения, зарядка и расторжение договора.',
  words: [
    { id: 'all-a12-05-handy', icon: 'Smartphone', de: 'Handy', pos: 'noun', article: 'das', plural: 'Handys', ru: 'мобильный телефон', example: { de: 'Mein Handy ist kaputt.', ru: 'Мой телефон сломался.', cloze: 'Handy' } },
    { id: 'all-a12-05-vertrag', icon: 'FileSignature', de: 'Vertrag', pos: 'noun', article: 'der', plural: 'Verträge', ru: 'договор', note: 'Договоры на связь часто на 24 месяца!', example: { de: 'Der Vertrag läuft vierundzwanzig Monate.', ru: 'Договор действует двадцать четыре месяца.', cloze: 'Vertrag' } },
    { id: 'all-a12-05-prepaidkarte', icon: 'CreditCard', de: 'Prepaidkarte', pos: 'noun', article: 'die', plural: 'Prepaidkarten', ru: 'предоплаченная SIM-карта', parts: ['Prepaid', 'karte'], example: { de: 'Mit einer Prepaidkarte habe ich keinen Vertrag.', ru: 'С предоплаченной картой у меня нет договора.', cloze: 'Prepaidkarte' } },
    { id: 'all-a12-05-sim-karte', icon: 'Cpu', de: 'SIM-Karte', pos: 'noun', article: 'die', plural: 'SIM-Karten', ru: 'SIM-карта', note: 'Для SIM-карты в Германии нужен документ (идентификация).', example: { de: 'Für die SIM-Karte brauchen Sie einen Ausweis.', ru: 'Для SIM-карты вам нужен документ.', cloze: 'SIM-Karte' } },
    { id: 'all-a12-05-tarif', icon: 'ListChecks', de: 'Tarif', pos: 'noun', article: 'der', plural: 'Tarife', ru: 'тариф', example: { de: 'Welcher Tarif ist am günstigsten?', ru: 'Какой тариф самый выгодный?', cloze: 'Tarif' } },
    { id: 'all-a12-05-datenvolumen', icon: 'Database', de: 'Datenvolumen', pos: 'noun', article: 'das', ru: 'объём интернет-трафика', parts: ['Daten', 'volumen'], example: { de: 'Ich habe zwanzig Gigabyte Datenvolumen.', ru: 'У меня двадцать гигабайт трафика.', cloze: 'Datenvolumen' } },
    { id: 'all-a12-05-wlan', icon: 'Wifi', de: 'WLAN', pos: 'noun', article: 'das', ru: 'Wi-Fi', note: 'Читается «ве-лан».', example: { de: 'Gibt es hier WLAN?', ru: 'Здесь есть Wi-Fi?', cloze: 'WLAN' } },
    { id: 'all-a12-05-aufladen', icon: 'BatteryCharging', de: 'aufladen', pos: 'verb', ru: 'пополнять (баланс); заряжать', forms: 'er lädt auf · hat aufgeladen', example: { de: 'Ich lade mein Guthaben im Supermarkt auf.', ru: 'Я пополняю баланс в супермаркете.', cloze: 'lade' } },

    { id: 'all-a12-05-anrufen', icon: 'PhoneCall', de: 'anrufen', pos: 'verb', ru: 'звонить', forms: 'er ruft an · hat angerufen', example: { de: 'Ich rufe dich heute Abend an.', ru: 'Я позвоню тебе сегодня вечером.', cloze: 'rufe' } },
    { id: 'all-a12-05-nachricht', icon: 'MessageSquare', de: 'Nachricht', pos: 'noun', article: 'die', plural: 'Nachrichten', ru: 'сообщение; (мн. ч.) новости', example: { de: 'Ich habe dir eine Nachricht geschrieben.', ru: 'Я написал тебе сообщение.', cloze: 'Nachricht' } },
    { id: 'all-a12-05-schicken', icon: 'Send', de: 'schicken', pos: 'verb', ru: 'отправлять, посылать', forms: 'er schickt · hat geschickt', example: { de: 'Schick mir bitte die Adresse.', ru: 'Пришли мне, пожалуйста, адрес.', cloze: 'Schick' } },
    { id: 'all-a12-05-akku', icon: 'BatteryLow', de: 'Akku', pos: 'noun', article: 'der', plural: 'Akkus', ru: 'аккумулятор, батарея', note: 'Der Akku ist leer. — Батарея села.', example: { de: 'Mein Akku ist fast leer.', ru: 'У меня почти села батарея.', cloze: 'Akku' } },
    { id: 'all-a12-05-ladekabel', icon: 'Cable', de: 'Ladekabel', pos: 'noun', article: 'das', plural: 'Ladekabel', ru: 'зарядный кабель', parts: ['Lade', 'kabel'], example: { de: 'Hast du ein Ladekabel für mich?', ru: 'У тебя есть для меня зарядка?', cloze: 'Ladekabel' } },
    { id: 'all-a12-05-kuendigen', icon: 'CircleOff', de: 'kündigen', pos: 'verb', ru: 'расторгать (договор); увольняться', forms: 'er kündigt · hat gekündigt', note: 'Обычно нужно расторгать письменно и заранее.', example: { de: 'Ich möchte meinen Vertrag kündigen.', ru: 'Я хочу расторгнуть договор.', cloze: 'kündigen' } },
    { id: 'all-a12-05-netz', icon: 'Signal', de: 'Netz', pos: 'noun', article: 'das', plural: 'Netze', ru: 'сеть; (о телефоне) связь', note: 'Ich habe kein Netz. — У меня нет связи.', example: { de: 'Im Keller habe ich kein Netz.', ru: 'В подвале у меня нет связи.', cloze: 'Netz' } },
    { id: 'all-a12-05-guthaben', icon: 'Wallet', de: 'Guthaben', pos: 'noun', article: 'das', ru: 'баланс (на счету)', example: { de: 'Ich habe kein Guthaben mehr.', ru: 'У меня закончились деньги на балансе.', cloze: 'Guthaben' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Eine österreichische Nummer',
      de: `Dmytro hat noch seine ukrainische SIM-Karte. Aber Anrufe nach Österreich sind teuer. Er braucht eine österreichische Nummer für sein Handy.

Im Handyshop fragt er: „Was ist billiger, ein Vertrag oder eine Prepaidkarte?“ Der Verkäufer erklärt: „Der Vertrag läuft zwei Jahre. Mit einer Prepaidkarte haben Sie keinen Vertrag. Sie laden das Guthaben einfach im Supermarkt auf.“

Dmytro nimmt eine Prepaidkarte mit einem günstigen Tarif: zwanzig Gigabyte Datenvolumen für zehn Euro im Monat. Für die SIM-Karte braucht er einen Ausweis. Zu Hause hat er WLAN, also reicht das Datenvolumen sicher.`,
      ru: `У Дмитро ещё украинская SIM-карта. Но звонки по Австрии дорогие. Ему нужен австрийский номер для телефона.

В салоне связи он спрашивает: «Что дешевле — контракт или предоплаченная карта?» Продавец объясняет: «Контракт действует два года. С предоплаченной картой у вас нет договора. Баланс вы просто пополняете в супермаркете».

Дмитро берёт предоплаченную карту с выгодным тарифом: двадцать гигабайт трафика за десять евро в месяц. Для SIM-карты ему нужен документ. Дома у него есть Wi-Fi, так что трафика точно хватит.`,
      gloss: { ukrainischen: "украинской", karte: "карта", österreichische: 'австрийский', nummer: 'номер', dmytro: 'Дмитро (имя)', noch: 'ещё', seine: 'свою', ukrainische: 'украинскую', aber: 'но', anrufe: 'звонки', österreich: 'Австрия', teuer: 'дорогой', braucht: 'нужен', handyshop: 'салон связи', fragt: 'спрашивает', billiger: 'дешевле', verkäufer: 'продавец', erklärt: 'объясняет', läuft: 'действует', zwei: 'два', jahre: 'года', keinen: 'никакого', laden: '(laden auf) пополняете', einfach: 'просто', supermarkt: 'супермаркет', auf: '(aufladen) пополнять', nimmt: 'берёт', günstigen: 'выгодный', zwanzig: 'двадцать', gigabyte: 'гигабайт', zehn: 'десять', monat: 'месяц', ausweis: 'удостоверение личности, документ', hause: '(zu Hause) дома', also: 'так что', reicht: 'хватит', sicher: 'точно' },
      questions: [
        { q: 'Warum braucht Dmytro eine österreichische Nummer?', ru: 'Зачем Дмитро австрийский номер?', options: ['Anrufe mit der ukrainischen Karte sind teuer.', 'Sein Handy ist kaputt.', 'Er hat kein WLAN.'], answer: 'Anrufe mit der ukrainischen Karte sind teuer.' },
        { q: 'Wie lange läuft ein Vertrag?', ru: 'Сколько действует контракт?', options: ['Zwei Jahre', 'Einen Monat', 'Zehn Jahre'], answer: 'Zwei Jahre' },
        { q: 'Was braucht Dmytro für die SIM-Karte?', ru: 'Что Дмитро нужно для SIM-карты?', options: ['Einen Ausweis', 'Einen Vertrag', 'Ein neues Handy'], answer: 'Einen Ausweis' },
      ],
      translate: [
        { de: 'Was ist billiger, ein Vertrag oder eine Prepaidkarte?', ru: 'Что дешевле — контракт или предоплаченная карта?', wrongRu: ['Что лучше — контракт или предоплаченная карта?', 'Сколько стоит контракт?'] },
        { de: 'Sie laden das Guthaben im Supermarkt auf.', ru: 'Баланс вы пополняете в супермаркете.', wrongRu: ['Телефон вы заряжаете в супермаркете.', 'Карту вы покупаете в супермаркете.'] },
        { de: 'Zu Hause habe ich WLAN.', ru: 'Дома у меня есть Wi-Fi.', wrongRu: ['Дома у меня нет Wi-Fi.', 'На работе у меня есть Wi-Fi.'] },
      ],
    },
    {
      lesson: 1, title: 'Kein Akku, kein Netz',
      de: `Am Freitag will Dmytro Anna anrufen, aber sein Akku ist fast leer. Er hat sein Ladekabel zu Hause vergessen. Also schickt er schnell eine Nachricht: „Treffen um sieben vor der Oper?“

Dann geht er in den Keller vom Studentenheim, dort ist eine Party. Aber im Keller hat er kein Netz. Anna kann ihm nicht antworten.

Am nächsten Tag ist auch das Guthaben leer. Dmytro ist genervt. Seine alte ukrainische Nummer braucht er nicht mehr, also möchte er dort den Vertrag kündigen.`,
      ru: `В пятницу Дмитро хочет позвонить Анне, но у него почти села батарея. Зарядку он забыл дома. Поэтому он быстро отправляет сообщение: «Встречаемся в семь у Оперы?»

Потом он идёт в подвал студенческого общежития, там вечеринка. Но в подвале у него нет связи. Анна не может ему ответить.

На следующий день заканчиваются и деньги на балансе. Дмитро раздражён. Свой старый украинский номер ему больше не нужен, поэтому он хочет расторгнуть там договор.`,
      gloss: { wg: "WG — квартира, которую снимают вместе", kein: 'нет, никакой', freitag: 'пятница', will: 'хочет', dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', aber: 'но', sein: 'его', fast: 'почти', leer: 'пустой (батарея села)', hause: '(zu Hause) дома', vergessen: 'забыл', also: 'поэтому', schickt: 'отправляет', schnell: 'быстро', treffen: 'встреча; встречаемся', sieben: 'семь', vor: 'перед, у', oper: 'Опера (Венская государственная опера)', dann: 'потом', geht: 'идёт', keller: 'подвал', studentenheim: 'студенческое общежитие', dort: 'там', party: 'вечеринка', kann: 'может', ihm: 'ему', antworten: 'ответить', nächsten: 'следующий', tag: 'день', auch: 'тоже', genervt: 'раздражён', seine: 'свой', alte: 'старый', ukrainische: 'украинский', nummer: 'номер', braucht: 'нужен', mehr: '(nicht mehr) больше не', möchte: 'хотел бы' },
      questions: [
        { q: 'Warum ruft Dmytro Anna nicht an?', ru: 'Почему Дмитро не звонит Анне?', options: ['Sein Akku ist fast leer.', 'Er hat keine Nummer.', 'Anna schläft.'], answer: 'Sein Akku ist fast leer.' },
        { q: 'Wo ist die Party?', ru: 'Где вечеринка?', options: ['Im Keller vom Studentenheim', 'Vor der Oper', 'In der WG'], answer: 'Im Keller vom Studentenheim' },
        { q: 'Was möchte Dmytro kündigen?', ru: 'Что Дмитро хочет расторгнуть?', options: ['Den Vertrag für die ukrainische Nummer', 'Die Prepaidkarte', 'Das WLAN'], answer: 'Den Vertrag für die ukrainische Nummer' },
      ],
      translate: [
        { de: 'Mein Akku ist fast leer.', ru: 'У меня почти села батарея.', wrongRu: ['У меня полностью заряжена батарея.', 'У меня сломался телефон.'] },
        { de: 'Im Keller habe ich kein Netz.', ru: 'В подвале у меня нет связи.', wrongRu: ['В подвале у меня нет Wi-Fi.', 'В подвале у меня хорошая связь.'] },
        { de: 'Ich möchte den Vertrag kündigen.', ru: 'Я хочу расторгнуть договор.', wrongRu: ['Я хочу подписать договор.', 'Я хочу продлить договор.'] },
      ],
    },
  ],
};
