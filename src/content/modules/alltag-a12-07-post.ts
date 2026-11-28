import type { Module } from '../types.ts';

// A1.2 alltag 07: the post — letter, stamp, parcel (lesson 0); delivery notice, parcel locker, registered letter (lesson 1).

export const module: Module = {
  id: 'alltag-a12-07-post', sphere: 'alltag', level: 'A1.2',
  title: 'Post und Pakete', subtitle: 'Почта: письмо, марка, посылка, уведомление, постамат и заказное письмо.',
  words: [
    { id: 'all-a12-07-post', icon: 'Mail', de: 'Post', pos: 'noun', article: 'die', ru: 'почта (учреждение и письма)', example: { de: 'Heute ist keine Post gekommen.', ru: 'Сегодня почты не было.', cloze: 'Post' } },
    { id: 'all-a12-07-brief', icon: 'Mail', de: 'Brief', pos: 'noun', article: 'der', plural: 'Briefe', ru: 'письмо', example: { de: 'Ich schreibe einen Brief an meine Mutter.', ru: 'Я пишу письмо маме.', cloze: 'Brief' } },
    { id: 'all-a12-07-briefmarke', icon: 'Stamp', imageQuery: 'postage stamp', de: 'Briefmarke', pos: 'noun', article: 'die', plural: 'Briefmarken', ru: 'почтовая марка', parts: ['Brief', 'marke'], example: { de: 'Eine Briefmarke für die Ukraine, bitte.', ru: 'Марку для Украины, пожалуйста.', cloze: 'Briefmarke' } },
    { id: 'all-a12-07-umschlag', icon: 'Mail', de: 'Umschlag', pos: 'noun', article: 'der', plural: 'Umschläge', ru: 'конверт', example: { de: 'Ich brauche einen großen Umschlag.', ru: 'Мне нужен большой конверт.', cloze: 'Umschlag' } },
    { id: 'all-a12-07-briefkasten', icon: 'Mailbox', imageQuery: 'yellow mailbox germany', de: 'Briefkasten', pos: 'noun', article: 'der', plural: 'Briefkästen', ru: 'почтовый ящик', parts: ['Brief', 'kasten'], note: 'Немецкие уличные почтовые ящики — жёлтые.', example: { de: 'Der Briefkasten ist gelb.', ru: 'Почтовый ящик жёлтый.', cloze: 'Briefkasten' } },
    { id: 'all-a12-07-paket', icon: 'Package', imageQuery: 'parcel box', de: 'Paket', pos: 'noun', article: 'das', plural: 'Pakete', ru: 'посылка', example: { de: 'Ich schicke ein Paket in die Ukraine.', ru: 'Я отправляю посылку в Украину.', cloze: 'Paket' } },
    { id: 'all-a12-07-absender', icon: 'ArrowUpRight', de: 'Absender', pos: 'noun', article: 'der', plural: 'Absender', ru: 'отправитель', example: { de: 'Schreiben Sie den Absender oben links.', ru: 'Напишите отправителя слева вверху.', cloze: 'Absender' } },
    { id: 'all-a12-07-empfaenger', icon: 'ArrowDownLeft', de: 'Empfänger', pos: 'noun', article: 'der', plural: 'Empfänger', ru: 'получатель', example: { de: 'Der Empfänger wohnt in Kiew.', ru: 'Получатель живёт в Киеве.', cloze: 'Empfänger' } },

    { id: 'all-a12-07-abholen', icon: 'Hand', de: 'abholen', pos: 'verb', ru: 'забирать', forms: 'er holt ab · hat abgeholt', example: { de: 'Ich hole das Paket morgen ab.', ru: 'Я заберу посылку завтра.', cloze: 'hole' } },
    { id: 'all-a12-07-benachrichtigung', icon: 'Bell', de: 'Benachrichtigung', pos: 'noun', article: 'die', plural: 'Benachrichtigungen', ru: 'уведомление', note: 'Если вас нет дома, кладут уведомление в ящик. В Австрии в разговоре — der gelbe Zettel (жёлтая бумажка).', example: { de: 'Im Briefkasten ist eine Benachrichtigung.', ru: 'В ящике уведомление.', cloze: 'Benachrichtigung' } },
    { id: 'all-a12-07-abholstation', icon: 'Grid3x3', imageQuery: 'parcel locker', de: 'Abholstation', pos: 'noun', article: 'die', plural: 'Abholstationen', ru: 'постамат, пункт выдачи посылок', parts: ['Abhol', 'station'], note: 'В Австрии у Post AG — Abholstation / Post Empfangsbox; в Германии — die Packstation.', example: { de: 'Das Paket liegt in der Abholstation.', ru: 'Посылка лежит в постамате.', cloze: 'Abholstation' } },
    { id: 'all-a12-07-postamt', icon: 'Building', de: 'Postamt', pos: 'noun', article: 'das', plural: 'Postämter', ru: 'почтовое отделение', parts: ['Post', 'amt'], note: 'Официально — die Postfiliale; часто почту принимает Post-Partner — магазин или киоск.', example: { de: 'Das Postamt ist am Samstag geschlossen.', ru: 'Почтовое отделение в субботу закрыто.', cloze: 'Postamt' } },
    { id: 'all-a12-07-sendungsnummer', icon: 'Barcode', de: 'Sendungsnummer', pos: 'noun', article: 'die', plural: 'Sendungsnummern', ru: 'трек-номер', parts: ['Sendungs', 'nummer'], example: { de: 'Mit der Sendungsnummer sehe ich, wo das Paket ist.', ru: 'По трек-номеру я вижу, где посылка.', cloze: 'Sendungsnummer' } },
    { id: 'all-a12-07-einschreiben', icon: 'FileCheck', de: 'Einschreiben', pos: 'noun', article: 'das', plural: 'Einschreiben', ru: 'заказное письмо', note: 'Важные письма (расторжение договора) лучше отправлять заказным.', example: { de: 'Die Kündigung schicke ich per Einschreiben.', ru: 'Расторжение я отправлю заказным письмом.', cloze: 'Einschreiben' } },
    { id: 'all-a12-07-zustellen', icon: 'Truck', de: 'zustellen', pos: 'verb', ru: 'доставлять', forms: 'er stellt zu · hat zugestellt', example: { de: 'Das Paket wird morgen zugestellt.', ru: 'Посылку доставят завтра.', cloze: 'zugestellt' } },
    { id: 'all-a12-07-wiegen', icon: 'Scale', de: 'wiegen', pos: 'verb', ru: 'весить; взвешивать', forms: 'er wiegt · hat gewogen', example: { de: 'Das Paket wiegt drei Kilo.', ru: 'Посылка весит три килограмма.', cloze: 'wiegt' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Paket für die Oma',
      de: `Bald ist Weihnachten, und Dmytro möchte seiner Oma in Kiew ein Paket schicken. Er packt Schokolade, Kaffee und eine warme Haube ein. Dazu schreibt er einen Brief.

Auf der Post füllt er ein Formular aus. Oben links steht der Absender: Dmytro Bondarenko, Favoritenstraße 22, 1100 Wien. Der Empfänger ist seine Oma in Kiew.

Für die Weihnachtskarte an Olha in Graz kauft er noch einen Umschlag und eine Briefmarke. Den Brief wirft er vor der Post in den gelben Briefkasten.`,
      ru: `Скоро Рождество, и Дмитро хочет отправить бабушке в Киев посылку. Он упаковывает шоколад, кофе и тёплую шапку. К этому он пишет письмо.

На почте он заполняет бланк. Слева вверху указан отправитель: Дмитро Бондаренко, Фаворитенштрассе 22, 1100 Вена. Получатель — его бабушка в Киеве.

Для рождественской открытки Ольге в Грац он покупает ещё конверт и марку. Письмо он бросает в жёлтый почтовый ящик перед почтой.`,
      gloss: { lena: "Лена (имя)", oma: 'бабушка', bald: 'скоро', weihnachten: 'Рождество', dmytro: 'Дмитро (имя)', möchte: 'хочет', seiner: 'своей', kiew: 'Киев', schicken: 'отправить', packt: '(packt ein) упаковывает', schokolade: 'шоколад', kaffee: 'кофе', warme: 'тёплую', haube: 'шапка (австр.)', ein: '(einpacken) упаковывать', dazu: 'к этому', schreibt: 'пишет', füllt: '(füllt aus) заполняет', formular: 'бланк', aus: '(ausfüllen) заполнять', oben: 'вверху', links: 'слева', steht: 'стоит, указан', bondarenko: 'Бондаренко (фамилия)', favoritenstraße: 'Фаворитенштрассе (улица в Вене)', wien: 'Вена', seine: 'его', weihnachtskarte: 'рождественская открытка', olha: 'Ольга (имя)', graz: 'Грац', kauft: 'покупает', noch: 'ещё', wirft: 'бросает', vor: 'перед', gelben: 'жёлтый' },
      questions: [
        { q: 'Wem schickt Dmytro das Paket?', ru: 'Кому Дмитро отправляет посылку?', options: ['Seiner Oma in Kiew', 'Seiner Schwester in Graz', 'Lena'], answer: 'Seiner Oma in Kiew' },
        { q: 'Was packt Dmytro nicht ein?', ru: 'Что Дмитро не кладёт в посылку?', options: ['Ein Buch', 'Schokolade', 'Eine Haube'], answer: 'Ein Buch' },
        { q: 'Wo steht der Absender?', ru: 'Где указан отправитель?', options: ['Oben links', 'Unten rechts', 'In der Mitte'], answer: 'Oben links' },
      ],
      translate: [
        { de: 'Er möchte ein Paket schicken.', ru: 'Он хочет отправить посылку.', wrongRu: ['Он хочет получить посылку.', 'Он хочет забрать посылку.'] },
        { de: 'Der Empfänger ist seine Oma.', ru: 'Получатель — его бабушка.', wrongRu: ['Отправитель — его бабушка.', 'Получатель — его сестра.'] },
        { de: 'Er kauft eine Briefmarke.', ru: 'Он покупает марку.', wrongRu: ['Он покупает конверт.', 'Он наклеивает марку.'] },
      ],
    },
    {
      lesson: 1, title: 'Der gelbe Zettel',
      de: `Dmytros Mutter schickt ihm wichtige Dokumente aus Kiew: sein Schulzeugnis für die TU Wien. Sie schickt sie per Einschreiben. Mit der Sendungsnummer sieht Dmytro: Das Paket wird heute zugestellt.

Aber am Abend liegt nur ein gelber Zettel im Briefkasten – eine Benachrichtigung. Niemand war zu Hause. „Sie können die Sendung ab morgen im Postamt abholen“, steht darauf.

Am nächsten Tag geht Dmytro zum Postamt. Die Frau am Schalter wiegt ein anderes Paket für ihn: „Das liegt schon seit drei Tagen in der Abholstation. Haben Sie die SMS nicht bekommen?“`,
      ru: `Мама Дмитро присылает ему из Киева важные документы: его школьный аттестат для TU Wien. Она отправляет их заказным письмом. По трек-номеру Дмитро видит: посылку доставят сегодня.

Но вечером в почтовом ящике лежит только жёлтая бумажка — уведомление. Никого не было дома. «Вы можете забрать отправление с завтрашнего дня в почтовом отделении», — написано на ней.

На следующий день Дмитро идёт на почту. Женщина за окошком взвешивает для него ещё одну посылку: «Она уже три дня лежит в постамате. Вы не получили SMS?»`,
      gloss: { schokolade: "шоколад", olha: "Ольга (имя)", novak: "Новак (фамилия)", gelbe: 'жёлтая', zettel: 'записка, бумажка', dmytros: 'Дмитро (чей? — Дмитро)', mutter: 'мама', schickt: 'присылает', ihm: 'ему', wichtige: 'важные', dokumente: 'документы', kiew: 'Киев', sein: 'его', schulzeugnis: 'школьный аттестат', tu: 'TU Wien — Венский технический университет', wien: 'Вена', sie: 'она; их', sieht: 'видит', dmytro: 'Дмитро (имя)', wird: '(wird zugestellt) будет доставлено', heute: 'сегодня', aber: 'но', abend: 'вечер', liegt: 'лежит', nur: 'только', gelber: 'жёлтая', niemand: 'никто', war: 'был', hause: '(zu Hause) дома', können: 'можете', sendung: 'отправление', ab: 'с (ab morgen — с завтрашнего дня)', morgen: 'завтра', darauf: 'на ней', nächsten: 'следующий', tag: 'день', geht: 'идёт', frau: 'женщина', schalter: 'окошко', anderes: 'другую', ihn: 'него', schon: 'уже', seit: 'уже (столько-то)', drei: 'три', tagen: 'дней', sms: 'SMS', bekommen: 'получили' },
      questions: [
        { q: 'Was schickt die Mutter?', ru: 'Что присылает мама?', options: ['Das Schulzeugnis', 'Eine Haube', 'Schokolade'], answer: 'Das Schulzeugnis' },
        { q: 'Was liegt am Abend im Briefkasten?', ru: 'Что вечером лежит в почтовом ящике?', options: ['Ein gelber Zettel', 'Das Paket', 'Ein Brief von Olha'], answer: 'Ein gelber Zettel' },
        { q: 'Wo liegt das andere Paket?', ru: 'Где лежит другая посылка?', options: ['In der Abholstation', 'Im Briefkasten', 'Bei Frau Novak'], answer: 'In der Abholstation' },
      ],
      translate: [
        { de: 'Sie schickt die Dokumente per Einschreiben.', ru: 'Она отправляет документы заказным письмом.', wrongRu: ['Она отправляет документы обычным письмом.', 'Она забирает документы на почте.'] },
        { de: 'Niemand war zu Hause.', ru: 'Никого не было дома.', wrongRu: ['Все были дома.', 'Он был дома.'] },
        { de: 'Er holt das Paket im Postamt ab.', ru: 'Он забирает посылку на почте.', wrongRu: ['Он отправляет посылку с почты.', 'Он ждёт посылку дома.'] },
      ],
    },
  ],
};
