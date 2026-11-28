import type { Module } from '../types.ts';
// A2.2 alltag 04: letters from authorities — decision, rejection, objection and deadline (lesson 0); payment reminders and who is responsible (lesson 1).
export const module: Module = {
  id: 'alltag-a22-04-behoerdenbriefe', sphere: 'alltag', level: 'A2.2',
  title: 'Briefe von Behörden', subtitle: 'Письма из ведомств: решение, отказ, возражение, сроки и напоминания об оплате.',
  words: [
    { id: 'all-a22-04-behoerde', icon: 'Landmark', de: 'Behörde', pos: 'noun', article: 'die', plural: 'Behörden', ru: 'ведомство, госучреждение', example: { de: 'Von der Behörde kommt ein langer Brief.', ru: 'Из ведомства приходит длинное письмо.', cloze: 'Behörde' } },
    { id: 'all-a22-04-bescheid', icon: 'FileCheck', de: 'Bescheid', pos: 'noun', article: 'der', plural: 'Bescheide', ru: 'официальное решение (письмом)', note: 'Bescheid — письменное решение ведомства: одобрение или отказ.', example: { de: 'Wir haben den Bescheid vom Jobcenter bekommen.', ru: 'Мы получили решение из Jobcenter.', cloze: 'Bescheid' } },
    { id: 'all-a22-04-amtsdeutsch', icon: 'BookText', de: 'Amtsdeutsch', pos: 'noun', article: 'das', ru: 'канцелярский немецкий', parts: ['Amts', 'deutsch'], note: 'Так называют сложный язык официальных писем — его не понимают даже многие немцы.', example: { de: 'Das Amtsdeutsch ist sehr schwer zu verstehen.', ru: 'Канцелярский немецкий очень трудно понять.', cloze: 'Amtsdeutsch' } },
    { id: 'all-a22-04-ablehnen', icon: 'ThumbsDown', de: 'ablehnen', pos: 'verb', ru: 'отклонять, отказывать', forms: 'er lehnt ab · hat abgelehnt', example: { de: 'Die Behörde hat den Antrag abgelehnt.', ru: 'Ведомство отклонило заявление.', cloze: 'abgelehnt' } },
    { id: 'all-a22-04-genehmigen', icon: 'ThumbsUp', de: 'genehmigen', pos: 'verb', ru: 'одобрять, разрешать', forms: 'er genehmigt · hat genehmigt', example: { de: 'Der Antrag wurde genehmigt.', ru: 'Заявление одобрили.', cloze: 'genehmigt' } },
    { id: 'all-a22-04-begruendung', icon: 'MessageSquareText', de: 'Begründung', pos: 'noun', article: 'die', plural: 'Begründungen', ru: 'обоснование, причина', example: { de: 'Die Begründung steht auf Seite zwei.', ru: 'Обоснование написано на второй странице.', cloze: 'Begründung' } },
    { id: 'all-a22-04-widerspruch', icon: 'FileX', de: 'Widerspruch', pos: 'noun', article: 'der', plural: 'Widersprüche', ru: 'возражение (обжалование решения)', note: 'Против решения ведомства можно подать Widerspruch — обычно в течение месяца.', example: { de: 'Gegen den Bescheid können Sie Widerspruch einlegen.', ru: 'Против решения вы можете подать возражение.', cloze: 'Widerspruch' } },
    { id: 'all-a22-04-einlegen', icon: 'Send', de: 'einlegen', pos: 'verb', ru: 'подавать (возражение, жалобу)', forms: 'er legt ein · hat eingelegt', note: 'Widerspruch einlegen — подать возражение.', example: { de: 'Amir hat Widerspruch eingelegt.', ru: 'Амир подал возражение.', cloze: 'eingelegt' } },
    { id: 'all-a22-04-aktenzeichen', icon: 'FolderOpen', de: 'Aktenzeichen', pos: 'noun', article: 'das', plural: 'Aktenzeichen', ru: 'номер дела', parts: ['Akten', 'zeichen'], note: 'Всегда указывайте его в ответном письме.', example: { de: 'Schreiben Sie immer das Aktenzeichen in den Brief.', ru: 'Всегда пишите номер дела в письме.', cloze: 'Aktenzeichen' } },
    { id: 'all-a22-04-zustaendig', icon: 'UserCheck', de: 'zuständig', pos: 'adj', ru: 'ответственный (за что-то), компетентный', example: { de: 'Wer ist für meinen Antrag zuständig?', ru: 'Кто отвечает за моё заявление?', cloze: 'zuständig' } },
    { id: 'all-a22-04-fristgerecht', icon: 'CalendarCheck', de: 'fristgerecht', pos: 'adj', ru: 'в срок, своевременно', parts: ['frist', 'gerecht'], example: { de: 'Der Widerspruch muss fristgerecht ankommen.', ru: 'Возражение должно прийти в срок.', cloze: 'fristgerecht' } },
    { id: 'all-a22-04-mahnung', icon: 'BellRing', de: 'Mahnung', pos: 'noun', article: 'die', plural: 'Mahnungen', ru: 'требование об оплате (просрочка)', note: 'После Mahnung часто добавляют сборы — платить лучше сразу.', example: { de: 'Wir haben eine Mahnung bekommen.', ru: 'Мы получили требование об оплате.', cloze: 'Mahnung' } },
    { id: 'all-a22-04-zahlungserinnerung', icon: 'Bell', de: 'Zahlungserinnerung', pos: 'noun', article: 'die', plural: 'Zahlungserinnerungen', ru: 'напоминание об оплате', parts: ['Zahlungs', 'erinnerung'], example: { de: 'Zuerst kommt eine Zahlungserinnerung, dann die Mahnung.', ru: 'Сначала приходит напоминание об оплате, потом требование.', cloze: 'Zahlungserinnerung' } },
    { id: 'all-a22-04-unterschrift', icon: 'PenLine', de: 'Unterschrift', pos: 'noun', article: 'die', plural: 'Unterschriften', ru: 'подпись', example: { de: 'Ohne Unterschrift ist der Widerspruch nicht gültig.', ru: 'Без подписи возражение недействительно.', cloze: 'Unterschrift' } },
    { id: 'all-a22-04-beratungsstelle', icon: 'LifeBuoy', de: 'Beratungsstelle', pos: 'noun', article: 'die', plural: 'Beratungsstellen', ru: 'консультационный центр', parts: ['Beratungs', 'stelle'], note: 'Для мигрантов есть бесплатные консультации, например Migrationsberatung.', example: { de: 'Die Beratungsstelle hilft kostenlos bei Briefen.', ru: 'Консультационный центр бесплатно помогает с письмами.', cloze: 'Beratungsstelle' } },
    { id: 'all-a22-04-erhalten', icon: 'Inbox', de: 'erhalten', pos: 'verb', ru: 'получать (офиц.)', forms: 'er erhält · hat erhalten', note: 'В письмах вместо bekommen пишут erhalten.', example: { de: 'Sie erhalten diesen Bescheid per Post.', ru: 'Вы получаете это решение по почте.', cloze: 'erhalten' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Brief vom Amt',
      de: `Amir öffnet den Briefkasten. Ein Brief von der Wohngeldstelle! Er liest den Bescheid, aber er versteht das Amtsdeutsch kaum. Leyla liest auch. Dann verstehen sie: Die Behörde hat den Antrag auf Wohngeld abgelehnt.
Die Begründung ist kurz: Ein Kontoauszug fehlt. Amir ist sauer, denn er hat alle Unterlagen geschickt. Unten im Brief steht: „Gegen diesen Bescheid können Sie innerhalb eines Monats Widerspruch einlegen.“
Amir geht zur Beratungsstelle. Die Beraterin hilft ihm. Sie schreiben zusammen einen kurzen Widerspruch mit Aktenzeichen und Unterschrift. Amir legt den Kontoauszug noch einmal bei. Er bringt den Brief persönlich zur Behörde, so kommt er fristgerecht an.`,
      ru: `Амир открывает почтовый ящик. Письмо из отдела жилищной субсидии! Он читает решение, но почти не понимает канцелярский немецкий. Лейла тоже читает. Потом они понимают: ведомство отклонило заявление на жилищную субсидию.
Обоснование короткое: не хватает выписки со счёта. Амир злится, ведь он отправил все документы. Внизу письма написано: «Против этого решения вы можете подать возражение в течение месяца».
Амир идёт в консультационный центр. Консультант ему помогает. Вместе они пишут короткое возражение с номером дела и подписью. Амир ещё раз прикладывает выписку. Он лично относит письмо в ведомство — так оно придёт в срок.`,
      gloss: { wohngeld: "жилищная субсидия", wohngeldstelle: 'отдел жилищной субсидии', innerhalb: 'в течение', monats: '(eines Monats) месяца', amir: 'Амир (имя)', kaum: 'почти не', leyla: 'Лейла (имя)', sauer: 'злой, сердитый; кислый', unten: 'внизу', beraterin: 'консультант (женщина)', kurzen: 'короткий',},
      questions: [
        { q: 'Was hat die Behörde gemacht?', ru: 'Что сделало ведомство?', options: ['Sie hat den Antrag abgelehnt', 'Sie hat den Antrag genehmigt', 'Sie hat Geld geschickt'], answer: 'Sie hat den Antrag abgelehnt' },
        { q: 'Was fehlt laut Begründung?', ru: 'Чего не хватает, согласно обоснованию?', options: ['Ein Kontoauszug', 'Ein Reisepass', 'Ein Mietvertrag'], answer: 'Ein Kontoauszug' },
        { q: 'Wie lange hat Amir Zeit für den Widerspruch?', ru: 'Сколько времени у Амира на возражение?', options: ['Einen Monat', 'Eine Woche', 'Ein Jahr'], answer: 'Einen Monat' },
      ],
      translate: [
        { de: 'Die Behörde hat den Antrag abgelehnt.', ru: 'Ведомство отклонило заявление.', wrongRu: ['Ведомство одобрило заявление.', 'Ведомство потеряло заявление.'] },
        { de: 'Wir legen Widerspruch ein.', ru: 'Мы подаём возражение.', wrongRu: ['Мы подаём заявление.', 'Мы платим штраф.'] },
        { de: 'Ich verstehe das Amtsdeutsch nicht.', ru: 'Я не понимаю канцелярский немецкий.', wrongRu: ['Я хорошо понимаю канцелярский немецкий.', 'Я не понимаю этого чиновника.'] },
      ],
    },
    {
      lesson: 1, title: 'Eine Mahnung',
      de: `Drei Wochen später erhält Leyla wieder Post. Diesmal ist es eine Mahnung vom Stromanbieter. Sie soll sechzig Euro zahlen und fünf Euro Gebühr. Leyla ist überrascht. Sie hat keine Zahlungserinnerung bekommen.
Sie ruft den Kundenservice an. „Wer ist für meine Rechnung zuständig?“, fragt sie. Der Mitarbeiter sucht lange. Dann sagt er: „Sie haben recht. Sie haben schon im März bezahlt. Die Mahnung ist ein Fehler. Sie müssen nichts zahlen.“
Am Freitag kommt noch ein Brief, diesmal von der Wohngeldstelle. Leyla öffnet ihn schnell. Der Widerspruch war erfolgreich! Das Wohngeld ist genehmigt. Amir und Leyla feiern mit einem Kuchen.`,
      ru: `Три недели спустя Лейла снова получает почту. На этот раз это требование об оплате от поставщика электроэнергии. Она должна заплатить шестьдесят евро и пять евро сбора. Лейла удивлена. Она не получала напоминания об оплате.
Она звонит в службу поддержки. «Кто отвечает за мой счёт?» — спрашивает она. Сотрудник долго ищет. Потом говорит: «Вы правы. Вы уже заплатили в марте. Требование — ошибка. Вам ничего не нужно платить».
В пятницу приходит ещё одно письмо, на этот раз из отдела жилищной субсидии. Лейла быстро его открывает. Возражение было успешным! Субсидия одобрена. Амир и Лейла празднуют с тортом.`,
      gloss: { wohngeld: "жилищная субсидия", jobcenter: "Jobcenter (центр занятости)", wohngeldstelle: 'отдел жилищной субсидии', erfolgreich: 'успешный, успешно', leyla: 'Лейла (имя)', diesmal: 'на этот раз', stromanbieter: 'поставщик электроэнергии', überrascht: 'удивлена', märz: 'март', freitag: 'пятница', amir: 'Амир (имя)', kuchen: 'торт, пирог',},
      questions: [
        { q: 'Von wem kommt die Mahnung?', ru: 'От кого пришло требование об оплате?', options: ['Vom Stromanbieter', 'Vom Jobcenter', 'Vom Vermieter'], answer: 'Vom Stromanbieter' },
        { q: 'Warum muss Leyla nichts zahlen?', ru: 'Почему Лейле не нужно платить?', options: ['Sie hat schon bezahlt', 'Sie hat kein Geld', 'Der Strom ist kostenlos'], answer: 'Sie hat schon bezahlt' },
        { q: 'Was ist mit dem Wohngeld?', ru: 'Что с жилищной субсидией?', options: ['Es ist genehmigt', 'Es ist wieder abgelehnt', 'Es gibt keine Antwort'], answer: 'Es ist genehmigt' },
      ],
      translate: [
        { de: 'Die Mahnung ist ein Fehler.', ru: 'Требование об оплате — ошибка.', wrongRu: ['Счёт правильный.', 'Напоминание пришло вовремя.'] },
        { de: 'Wer ist für meine Rechnung zuständig?', ru: 'Кто отвечает за мой счёт?', wrongRu: ['Кто оплатил мой счёт?', 'Где мой счёт?'] },
        { de: 'Das Wohngeld ist genehmigt.', ru: 'Жилищная субсидия одобрена.', wrongRu: ['Жилищная субсидия отклонена.', 'Квартплата повышена.'] },
      ],
    },
  ],
};
