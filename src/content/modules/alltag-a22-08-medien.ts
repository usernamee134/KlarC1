import type { Module } from '../types.ts';
// A2.2 alltag 08: media — newspaper, TV, radio, broadcasting fee (lesson 0); news in social networks, sources, fake news (lesson 1).
export const module: Module = {
  id: 'alltag-a22-08-medien', sphere: 'alltag', level: 'A2.2',
  title: 'Medien und Nachrichten', subtitle: 'Газеты, телевидение, радио, взнос за вещание, источники и фейковые новости.',
  words: [
    { id: 'all-a22-08-zeitung', icon: 'Newspaper', de: 'Zeitung', pos: 'noun', article: 'die', plural: 'Zeitungen', ru: 'газета', example: { de: 'Herr Krüger liest jeden Morgen die Zeitung.', ru: 'Господин Крюгер каждое утро читает газету.', cloze: 'Zeitung' } },
    { id: 'all-a22-08-artikel', icon: 'FileText', de: 'Artikel', pos: 'noun', article: 'der', plural: 'Artikel', ru: 'статья', example: { de: 'Der Artikel ist in einfacher Sprache.', ru: 'Статья написана простым языком.', cloze: 'Artikel' } },
    { id: 'all-a22-08-schlagzeile', icon: 'Heading', de: 'Schlagzeile', pos: 'noun', article: 'die', plural: 'Schlagzeilen', ru: 'заголовок (новости)', parts: ['Schlag', 'zeile'], example: { de: 'Die Schlagzeile ist sehr groß.', ru: 'Заголовок очень крупный.', cloze: 'Schlagzeile' } },
    { id: 'all-a22-08-fernsehen', icon: 'Tv', de: 'Fernsehen', pos: 'noun', article: 'das', ru: 'телевидение', note: 'fernsehen (глагол) — смотреть телевизор.', example: { de: 'Im Fernsehen kommen um acht die Nachrichten.', ru: 'По телевидению в восемь идут новости.', cloze: 'Fernsehen' } },
    { id: 'all-a22-08-sendung', icon: 'MonitorPlay', de: 'Sendung', pos: 'noun', article: 'die', plural: 'Sendungen', ru: 'передача, программа', example: { de: 'Diese Sendung ist gut für Kinder.', ru: 'Эта передача хороша для детей.', cloze: 'Sendung' } },
    { id: 'all-a22-08-radio', icon: 'Radio', de: 'Radio', pos: 'noun', article: 'das', plural: 'Radios', ru: 'радио', example: { de: 'Im Auto höre ich Radio.', ru: 'В машине я слушаю радио.', cloze: 'Radio' } },
    { id: 'all-a22-08-rundfunkbeitrag', icon: 'Receipt', de: 'Rundfunkbeitrag', pos: 'noun', article: 'der', plural: 'Rundfunkbeiträge', ru: 'взнос за радио и ТВ', parts: ['Rundfunk', 'beitrag'], note: 'Платит каждая квартира, даже без телевизора. Получатели Bürgergeld могут получить освобождение.', example: { de: 'Den Rundfunkbeitrag zahlt jede Wohnung.', ru: 'Взнос за вещание платит каждая квартира.', cloze: 'Rundfunkbeitrag' } },
    { id: 'all-a22-08-befreien', icon: 'Unlock', de: 'befreien', pos: 'verb', ru: 'освобождать (от платы)', forms: 'er befreit · hat befreit', example: { de: 'Mit Bürgergeld kann man sich vom Beitrag befreien lassen.', ru: 'С Bürgergeld можно получить освобождение от взноса.', cloze: 'befreien' } },
    { id: 'all-a22-08-informieren', icon: 'Info', de: 'informieren', pos: 'verb', ru: 'информировать; (sich) узнавать', forms: 'er informiert · hat informiert', example: { de: 'Ich informiere mich im Internet.', ru: 'Я узнаю новости в интернете.', cloze: 'informiere' } },
    { id: 'all-a22-08-aktuell', icon: 'RefreshCw', de: 'aktuell', pos: 'adj', ru: 'актуальный, свежий', note: 'Не «фактический»! aktuell = текущий, свежий.', example: { de: 'Die Nachrichten sind immer aktuell.', ru: 'Новости всегда свежие.', cloze: 'aktuell' } },
    { id: 'all-a22-08-quelle', icon: 'Link', de: 'Quelle', pos: 'noun', article: 'die', plural: 'Quellen', ru: 'источник', example: { de: 'Was ist die Quelle von dieser Nachricht?', ru: 'Каков источник этой новости?', cloze: 'Quelle' } },
    { id: 'all-a22-08-zuverlaessig', icon: 'BadgeCheck', de: 'zuverlässig', pos: 'adj', ru: 'надёжный', example: { de: 'Diese Zeitung ist zuverlässig.', ru: 'Эта газета надёжная.', cloze: 'zuverlässig' } },
    { id: 'all-a22-08-falschmeldung', icon: 'BadgeAlert', de: 'Falschmeldung', pos: 'noun', article: 'die', plural: 'Falschmeldungen', ru: 'ложная новость, фейк', parts: ['Falsch', 'meldung'], note: 'Также говорят Fake News.', example: { de: 'Das war leider eine Falschmeldung.', ru: 'Это, к сожалению, был фейк.', cloze: 'Falschmeldung' } },
    { id: 'all-a22-08-teilen', icon: 'Share2', de: 'teilen', pos: 'verb', ru: 'делиться, пересылать (пост)', forms: 'er teilt · hat geteilt', example: { de: 'Teile keine Nachricht ohne Quelle!', ru: 'Не пересылай новости без источника!', cloze: 'Teile' } },
    { id: 'all-a22-08-meinung', icon: 'MessageCircle', de: 'Meinung', pos: 'noun', article: 'die', plural: 'Meinungen', ru: 'мнение', example: { de: 'Das ist nur eine Meinung, keine Information.', ru: 'Это только мнение, а не информация.', cloze: 'Meinung' } },
    { id: 'all-a22-08-werbung', icon: 'Megaphone', de: 'Werbung', pos: 'noun', article: 'die', ru: 'реклама', example: { de: 'Im Internet gibt es viel Werbung.', ru: 'В интернете много рекламы.', cloze: 'Werbung' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Nachrichten auf Deutsch',
      de: `Amir möchte besser Deutsch verstehen. Seine Lehrerin sagt: „Lesen Sie jeden Tag einen kurzen Artikel. Es gibt Nachrichten in einfacher Sprache, im Internet und im Radio.“
Jetzt liest Amir morgens die Schlagzeilen in der Zeitung. Abends sieht die Familie im Fernsehen die Nachrichten. Für Karim und Nour gibt es eine Sendung mit Nachrichten für Kinder. Leyla hört beim Kochen Radio.
Dann kommt ein Brief: Die Familie soll den Rundfunkbeitrag zahlen, über achtzehn Euro im Monat. „Wir haben doch gar keinen Fernseher im Schlafzimmer!“, sagt Amir. Aber der Beitrag gilt für jede Wohnung. Wer Bürgergeld bekommt, kann sich befreien lassen. Amir füllt den Antrag aus.`,
      ru: `Амир хочет лучше понимать немецкий. Его учительница говорит: «Читайте каждый день короткую статью. Есть новости простым языком — в интернете и по радио».
Теперь Амир по утрам читает заголовки в газете. Вечером семья смотрит новости по телевизору. Для Карима и Нур есть передача с новостями для детей. Лейла слушает радио, пока готовит.
Потом приходит письмо: семья должна платить взнос за вещание — больше восемнадцати евро в месяц. «Но у нас же даже нет телевизора в спальне!» — говорит Амир. Но взнос действует для каждой квартиры. Кто получает Bürgergeld, может получить освобождение. Амир заполняет заявление.`,
      gloss: { bürgergeld: "гражданское пособие (Германия)", besser: 'лучше', fernseher: 'телевизор', fern: '(sieht fern) смотрит телевизор', amir: 'Амир (имя)', deutsch: 'немецкий язык', kurzen: 'короткий', einfacher: 'простой', karim: 'Карим (имя)', nour: 'Нур (имя)', leyla: 'Лейла (имя)', gar: 'вовсе (gar nicht — вообще нет)', lassen: '(sich befreien lassen) получить освобождение', leute: 'люди',},
      questions: [
        { q: 'Was liest Amir morgens?', ru: 'Что Амир читает по утрам?', options: ['Die Schlagzeilen in der Zeitung', 'Ein Buch', 'Seine E-Mails'], answer: 'Die Schlagzeilen in der Zeitung' },
        { q: 'Was macht Leyla beim Kochen?', ru: 'Что Лейла делает, пока готовит?', options: ['Sie hört Radio', 'Sie sieht fern', 'Sie liest die Zeitung'], answer: 'Sie hört Radio' },
        { q: 'Wer zahlt den Rundfunkbeitrag?', ru: 'Кто платит взнос за вещание?', options: ['Jede Wohnung', 'Nur Leute mit Fernseher', 'Niemand'], answer: 'Jede Wohnung' },
      ],
      translate: [
        { de: 'Ich lese jeden Tag einen Artikel.', ru: 'Я каждый день читаю статью.', wrongRu: ['Я каждый день пишу статью.', 'Я каждый день смотрю телевизор.'] },
        { de: 'Abends sehen wir die Nachrichten.', ru: 'Вечером мы смотрим новости.', wrongRu: ['Утром мы читаем газету.', 'Вечером мы слушаем музыку.'] },
        { de: 'Den Beitrag zahlt jede Wohnung.', ru: 'Взнос платит каждая квартира.', wrongRu: ['Взнос никто не платит.', 'Взнос платит только владелец телевизора.'] },
      ],
    },
    {
      lesson: 1, title: 'Stimmt das?',
      de: `In einer WhatsApp-Gruppe liest Leyla eine Nachricht: „Ab Montag gibt es kein Kindergeld mehr für Ausländer!“ Viele Leute teilen die Nachricht. Leyla bekommt Angst und ruft Dmytro an.
Dmytro bleibt ruhig. „Was ist die Quelle?“, fragt er. Leyla sucht, aber sie findet keine. Dmytro sucht auf einer zuverlässigen Seite. Dort steht nichts darüber. Auch die Familienkasse schreibt: Alles bleibt gleich. „Das ist eine Falschmeldung“, sagt Dmytro. „Prüf immer die Quelle, bevor du etwas glaubst.“
Leyla schreibt in die Gruppe: „Bitte teilt keine Nachricht ohne Quelle!“ Sie lernt: Im Internet gibt es aktuelle Informationen, aber auch viele Meinungen, Werbung und Fehler.`,
      ru: `В группе WhatsApp Лейла читает сообщение: «С понедельника иностранцам больше не будут платить Kindergeld!» Многие пересылают это сообщение. Лейла пугается и звонит Дмитрию.
Дмитрий остаётся спокойным. «Какой источник?» — спрашивает он. Лейла ищет, но не находит. Дмитрий ищет на надёжном сайте. Там об этом ничего нет. Семейная касса тоже пишет: всё остаётся по-прежнему. «Это фейк, — говорит Дмитрий. — Всегда проверяй источник, прежде чем чему-то верить».
Лейла пишет в группу: «Пожалуйста, не пересылайте новости без источника!» Она понимает: в интернете есть свежая информация, но и много мнений, рекламы и ошибок.`,
      gloss: { 'whatsapp-gruppe': 'группа в WhatsApp', ausländer: 'иностранцы', zuverlässigen: 'надёжный', familienkasse: 'семейная касса (выплачивает Kindergeld)', prüf: 'проверяй', glaubst: 'веришь', aktuelle: 'актуальные, свежие', wohnst: 'живёшь', leyla: 'Лейла (имя)', leute: 'люди', dmytro: 'Дмитро (имя)', darüber: 'об этом', bevor: 'прежде чем', gruppe: 'группа',},
      questions: [
        { q: 'Was steht in der Nachricht?', ru: 'Что написано в сообщении?', options: ['Kein Kindergeld mehr für Ausländer', 'Mehr Kindergeld für alle', 'Die Schule ist geschlossen'], answer: 'Kein Kindergeld mehr für Ausländer' },
        { q: 'Was fragt Dmytro zuerst?', ru: 'Что Дмитрий спрашивает сначала?', options: ['Was ist die Quelle?', 'Wie viel kostet das?', 'Wo wohnst du?'], answer: 'Was ist die Quelle?' },
        { q: 'Was ist die Nachricht?', ru: 'Чем оказалось сообщение?', options: ['Eine Falschmeldung', 'Eine wichtige Information', 'Werbung'], answer: 'Eine Falschmeldung' },
      ],
      translate: [
        { de: 'Was ist die Quelle?', ru: 'Какой источник?', wrongRu: ['Какая новость?', 'Кто это написал?'] },
        { de: 'Das ist eine Falschmeldung.', ru: 'Это фейк.', wrongRu: ['Это правда.', 'Это реклама.'] },
        { de: 'Bitte teilt keine Nachricht ohne Quelle!', ru: 'Пожалуйста, не пересылайте новости без источника!', wrongRu: ['Пожалуйста, пересылайте все новости!', 'Пожалуйста, пишите в группу чаще!'] },
      ],
    },
  ],
};
