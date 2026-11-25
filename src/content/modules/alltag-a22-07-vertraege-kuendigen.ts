import type { Module } from '../types.ts';
// A2.2 alltag 07: contracts and subscriptions — gym, term, automatic renewal (lesson 0); switching provider, mobile contract, confirmation (lesson 1).
export const module: Module = {
  id: 'alltag-a22-07-vertraege-kuendigen', sphere: 'alltag', level: 'A2.2',
  title: 'Verträge und Abos kündigen', subtitle: 'Подписки и договоры: срок, условия, смена провайдера и подтверждение расторжения.',
  words: [
    { id: 'all-a22-07-abo', icon: 'Repeat2', de: 'Abo', pos: 'noun', article: 'das', plural: 'Abos', ru: 'подписка', note: 'Сокращение от Abonnement.', example: { de: 'Ich habe zu viele Abos.', ru: 'У меня слишком много подписок.', cloze: 'Abos' } },
    { id: 'all-a22-07-anbieter', icon: 'Building2', de: 'Anbieter', pos: 'noun', article: 'der', plural: 'Anbieter', ru: 'провайдер, поставщик услуг', example: { de: 'Wir suchen einen günstigeren Anbieter.', ru: 'Мы ищем более дешёвого провайдера.', cloze: 'Anbieter' } },
    { id: 'all-a22-07-abschliessen', icon: 'Handshake', de: 'abschließen', pos: 'verb', ru: 'заключать (договор)', forms: 'er schließt ab · hat abgeschlossen', example: { de: 'Leyla hat einen Vertrag mit dem Fitnessstudio abgeschlossen.', ru: 'Лейла заключила договор с фитнес-клубом.', cloze: 'abgeschlossen' } },
    { id: 'all-a22-07-fitnessstudio', icon: 'Dumbbell', de: 'Fitnessstudio', pos: 'noun', article: 'das', plural: 'Fitnessstudios', ru: 'фитнес-клуб', parts: ['Fitness', 'studio'], example: { de: 'Das Fitnessstudio kostet dreißig Euro im Monat.', ru: 'Фитнес-клуб стоит тридцать евро в месяц.', cloze: 'Fitnessstudio' } },
    { id: 'all-a22-07-laufzeit', icon: 'Hourglass', de: 'Laufzeit', pos: 'noun', article: 'die', plural: 'Laufzeiten', ru: 'срок действия (договора)', parts: ['Lauf', 'zeit'], example: { de: 'Der Vertrag hat eine Laufzeit von zwölf Monaten.', ru: 'Срок действия договора — двенадцать месяцев.', cloze: 'Laufzeit' } },
    { id: 'all-a22-07-mindestlaufzeit', icon: 'Timer', de: 'Mindestlaufzeit', pos: 'noun', article: 'die', plural: 'Mindestlaufzeiten', ru: 'минимальный срок договора', parts: ['Mindest', 'laufzeit'], note: 'До конца этого срока расторгнуть договор обычно нельзя.', example: { de: 'Die Mindestlaufzeit ist zwei Jahre.', ru: 'Минимальный срок договора — два года.', cloze: 'Mindestlaufzeit' } },
    { id: 'all-a22-07-probemonat', icon: 'Gift', de: 'Probemonat', pos: 'noun', article: 'der', plural: 'Probemonate', ru: 'пробный месяц', parts: ['Probe', 'monat'], example: { de: 'Der erste Probemonat ist kostenlos.', ru: 'Первый пробный месяц бесплатный.', cloze: 'Probemonat' } },
    { id: 'all-a22-07-kostenlos', icon: 'BadgePercent', de: 'kostenlos', pos: 'adj', ru: 'бесплатный, бесплатно', example: { de: 'Die Beratung ist kostenlos.', ru: 'Консультация бесплатная.', cloze: 'kostenlos' } },
    { id: 'all-a22-07-bedingung', icon: 'ListChecks', de: 'Bedingung', pos: 'noun', article: 'die', plural: 'Bedingungen', ru: 'условие', note: 'Vertragsbedingungen — условия договора. Читайте их до подписи!', example: { de: 'Lies die Bedingungen genau!', ru: 'Читай условия внимательно!', cloze: 'Bedingungen' } },
    { id: 'all-a22-07-schriftlich', icon: 'PenLine', de: 'schriftlich', pos: 'adj', ru: 'письменный, письменно', example: { de: 'Sie müssen schriftlich kündigen.', ru: 'Вы должны расторгнуть договор письменно.', cloze: 'schriftlich' } },
    { id: 'all-a22-07-vertragsende', icon: 'CalendarX', de: 'Vertragsende', pos: 'noun', article: 'das', ru: 'окончание договора', parts: ['Vertrags', 'ende'], example: { de: 'Das Vertragsende ist am dreißigsten Juni.', ru: 'Договор заканчивается тридцатого июня.', cloze: 'Vertragsende' } },
    { id: 'all-a22-07-handyvertrag', icon: 'Smartphone', de: 'Handyvertrag', pos: 'noun', article: 'der', plural: 'Handyverträge', ru: 'договор на мобильную связь', parts: ['Handy', 'vertrag'], example: { de: 'Mein Handyvertrag ist zu teuer.', ru: 'Мой мобильный тариф слишком дорогой.', cloze: 'Handyvertrag' } },
    { id: 'all-a22-07-wechseln', icon: 'ArrowLeftRight', de: 'wechseln', pos: 'verb', ru: 'менять, переходить (к другому)', forms: 'er wechselt · hat gewechselt', example: { de: 'Wir wechseln den Stromanbieter.', ru: 'Мы меняем поставщика электроэнергии.', cloze: 'wechseln' } },
    { id: 'all-a22-07-kundennummer', icon: 'Hash', de: 'Kundennummer', pos: 'noun', article: 'die', plural: 'Kundennummern', ru: 'номер клиента', parts: ['Kunden', 'nummer'], example: { de: 'Die Kundennummer steht oben auf der Rechnung.', ru: 'Номер клиента написан вверху счёта.', cloze: 'Kundennummer' } },
    { id: 'all-a22-07-kuendigungsbestaetigung', icon: 'MailCheck', de: 'Kündigungsbestätigung', pos: 'noun', article: 'die', plural: 'Kündigungsbestätigungen', ru: 'подтверждение расторжения', parts: ['Kündigungs', 'bestätigung'], note: 'Сохраняйте его — это доказательство, что договор расторгнут.', example: { de: 'Ich warte noch auf die Kündigungsbestätigung.', ru: 'Я ещё жду подтверждения расторжения.', cloze: 'Kündigungsbestätigung' } },
    { id: 'all-a22-07-sonderkuendigungsrecht', icon: 'Gavel', de: 'Sonderkündigungsrecht', pos: 'noun', article: 'das', ru: 'право досрочного расторжения', parts: ['Sonder', 'kündigungsrecht'], note: 'Например, если провайдер повышает цену, можно расторгнуть договор раньше.', example: { de: 'Bei einer Preiserhöhung haben Sie ein Sonderkündigungsrecht.', ru: 'При повышении цены у вас есть право досрочного расторжения.', cloze: 'Sonderkündigungsrecht' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Das Fitnessstudio',
      de: `Im Januar hat Leyla einen Vertrag mit einem Fitnessstudio abgeschlossen. Der Probemonat war kostenlos, danach kostet es dreißig Euro im Monat. Leider geht Leyla jetzt kaum noch hin. Sie hat keine Zeit.
Sie möchte kündigen. Aber im Vertrag steht eine Mindestlaufzeit von zwölf Monaten. Dmytro sagt: „Lies die Bedingungen genau! Oft verlängert sich der Vertrag automatisch, wenn man nicht rechtzeitig kündigt.“
Leyla liest: Die Kündigungsfrist ist ein Monat vor dem Vertragsende. Sie schreibt sofort eine Kündigung, schriftlich, mit Datum und Unterschrift. Sie schickt sie per Einschreiben. Jetzt muss sie bis Dezember zahlen, aber danach ist Schluss.`,
      ru: `В январе Лейла заключила договор с фитнес-клубом. Пробный месяц был бесплатным, потом это стоит тридцать евро в месяц. К сожалению, теперь Лейла почти не ходит туда. У неё нет времени.
Она хочет расторгнуть договор. Но в договоре указан минимальный срок — двенадцать месяцев. Дмитрий говорит: «Читай условия внимательно! Часто договор продлевается автоматически, если не расторгнуть его вовремя».
Лейла читает: срок уведомления о расторжении — месяц до окончания договора. Она сразу пишет заявление о расторжении — письменно, с датой и подписью. Отправляет заказным письмом. Теперь ей нужно платить до декабря, но потом — всё.`,
      gloss: { whatsapp: 'WhatsApp (мессенджер)', januar: 'январь', leyla: 'Лейла (имя)', kaum: 'почти не', hin: '(legt … hin) кладёт, стелет', monaten: 'месяцев', dmytro: 'Дмитро (имя)', lies: 'читай!', dezember: 'декабрь', schluss: 'конец (zum Schluss — под конец)',},
      questions: [
        { q: 'Wie viel kostet das Fitnessstudio im Monat?', ru: 'Сколько стоит фитнес-клуб в месяц?', options: ['Dreißig Euro', 'Zehn Euro', 'Nichts'], answer: 'Dreißig Euro' },
        { q: 'Wie lange ist die Mindestlaufzeit?', ru: 'Какой минимальный срок договора?', options: ['Zwölf Monate', 'Ein Monat', 'Zwei Jahre'], answer: 'Zwölf Monate' },
        { q: 'Wie schickt Leyla die Kündigung?', ru: 'Как Лейла отправляет заявление?', options: ['Per Einschreiben', 'Per WhatsApp', 'Sie ruft an'], answer: 'Per Einschreiben' },
      ],
      translate: [
        { de: 'Der Probemonat ist kostenlos.', ru: 'Пробный месяц бесплатный.', wrongRu: ['Пробный месяц стоит дорого.', 'Пробного месяца нет.'] },
        { de: 'Lies die Bedingungen genau!', ru: 'Читай условия внимательно!', wrongRu: ['Подпиши договор быстро!', 'Не читай условия!'] },
        { de: 'Sie müssen schriftlich kündigen.', ru: 'Вы должны расторгнуть договор письменно.', wrongRu: ['Вы можете расторгнуть договор по телефону.', 'Вы должны продлить договор.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein neuer Handyvertrag',
      de: `Amirs Handyvertrag ist teuer: vierzig Euro im Monat. Ein anderer Anbieter bietet das Gleiche für fünfzehn Euro an. Amir möchte wechseln. Die Laufzeit von seinem alten Vertrag endet im Mai.
Dann bekommt Amir einen Brief: Der alte Anbieter erhöht den Preis um fünf Euro. „Super!“, sagt Dmytro. „Bei einer Preiserhöhung hast du ein Sonderkündigungsrecht. Du kannst sofort kündigen.“
Amir schreibt eine Kündigung mit seiner Kundennummer. Seine Telefonnummer möchte er behalten, das ist kein Problem. Nach einer Woche kommt die Kündigungsbestätigung per E-Mail. Amir speichert sie gut. Er schließt den neuen Vertrag ab und spart jetzt jeden Monat fünfundzwanzig Euro.`,
      ru: `Мобильный тариф Амира дорогой: сорок евро в месяц. Другой провайдер предлагает то же самое за пятнадцать евро. Амир хочет перейти. Срок его старого договора заканчивается в мае.
Потом Амир получает письмо: старый провайдер повышает цену на пять евро. «Супер! — говорит Дмитрий. — При повышении цены у тебя есть право досрочного расторжения. Ты можешь расторгнуть договор сразу».
Амир пишет заявление о расторжении со своим номером клиента. Номер телефона он хочет сохранить — это не проблема. Через неделю по e-mail приходит подтверждение расторжения. Амир хорошо его сохраняет. Он заключает новый договор и теперь экономит двадцать пять евро каждый месяц.`,
      gloss: { preiserhöhung: 'повышение цены', amirs: 'Амира (чей?)', anderer: 'другой', bietet: 'предлагает (anbieten)', gleiche: 'тот же самый, одинаковый', amir: 'Амир (имя)', endet: 'завершается', mai: 'май', super: 'супер, отличный', dmytro: 'Дмитро (имя)', behalten: 'сохранить, оставить', sms: 'SMS', nennen: 'назовите, называть',},
      questions: [
        { q: 'Wie viel kostet der neue Vertrag?', ru: 'Сколько стоит новый договор?', options: ['Fünfzehn Euro', 'Vierzig Euro', 'Fünfundzwanzig Euro'], answer: 'Fünfzehn Euro' },
        { q: 'Warum kann Amir sofort kündigen?', ru: 'Почему Амир может расторгнуть договор сразу?', options: ['Der Anbieter erhöht den Preis', 'Er zieht um', 'Das Handy ist kaputt'], answer: 'Der Anbieter erhöht den Preis' },
        { q: 'Wie kommt die Kündigungsbestätigung?', ru: 'Как приходит подтверждение?', options: ['Per E-Mail', 'Per Einschreiben', 'Per SMS'], answer: 'Per E-Mail' },
      ],
      translate: [
        { de: 'Amir möchte den Anbieter wechseln.', ru: 'Амир хочет сменить провайдера.', wrongRu: ['Амир хочет купить новый телефон.', 'Амир хочет продлить договор.'] },
        { de: 'Ich warte auf die Kündigungsbestätigung.', ru: 'Я жду подтверждения расторжения.', wrongRu: ['Я жду новый счёт.', 'Я получил подтверждение заказа.'] },
        { de: 'Bitte nennen Sie Ihre Kundennummer.', ru: 'Пожалуйста, назовите номер клиента.', wrongRu: ['Пожалуйста, назовите номер телефона.', 'Пожалуйста, назовите ваш адрес.'] },
      ],
    },
  ],
};
