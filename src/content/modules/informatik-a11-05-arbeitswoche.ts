import type { Module } from '../types.ts';
// A1.1 IT 05: the working week — weekdays, today/tomorrow (lesson 0); working from home and the weekend (lesson 1).
export const module: Module = {
  id: 'informatik-a11-05-arbeitswoche', sphere: 'informatik', level: 'A1.1',
  title: 'Die Arbeitswoche', subtitle: 'Рабочая неделя: дни недели, сегодня, завтра, вчера, рано и поздно.',
  words: [
    { id: 'inf-a11-05-montag', icon: 'CalendarDays', de: 'Montag', pos: 'noun', article: 'der', plural: 'Montage', ru: 'понедельник', note: 'am Montag — в понедельник.', example: { de: 'Am Montag haben wir ein Meeting.', ru: 'В понедельник у нас совещание.', cloze: 'Montag' } },
    { id: 'inf-a11-05-dienstag', icon: 'CalendarDays', de: 'Dienstag', pos: 'noun', article: 'der', plural: 'Dienstage', ru: 'вторник', example: { de: 'Am Dienstag arbeite ich zu Hause.', ru: 'Во вторник я работаю дома.', cloze: 'Dienstag' } },
    { id: 'inf-a11-05-mittwoch', icon: 'CalendarDays', de: 'Mittwoch', pos: 'noun', article: 'der', plural: 'Mittwoche', ru: 'среда', example: { de: 'Am Mittwoch bin ich im Büro.', ru: 'В среду я в офисе.', cloze: 'Mittwoch' } },
    { id: 'inf-a11-05-donnerstag', icon: 'CalendarDays', de: 'Donnerstag', pos: 'noun', article: 'der', plural: 'Donnerstage', ru: 'четверг', example: { de: 'Am Donnerstag kommt der Kunde.', ru: 'В четверг придёт клиент.', cloze: 'Donnerstag' } },
    { id: 'inf-a11-05-freitag', icon: 'CalendarDays', de: 'Freitag', pos: 'noun', article: 'der', plural: 'Freitage', ru: 'пятница', example: { de: 'Am Freitag essen wir zusammen.', ru: 'В пятницу мы обедаем вместе.', cloze: 'Freitag' } },
    { id: 'inf-a11-05-wochenende', icon: 'CalendarHeart', de: 'Wochenende', pos: 'noun', article: 'das', plural: 'Wochenenden', ru: 'выходные', parts: ['Wochen', 'ende'], note: 'am Wochenende — на выходных.', example: { de: 'Am Wochenende arbeite ich nicht.', ru: 'На выходных я не работаю.', cloze: 'Wochenende' } },
    { id: 'inf-a11-05-woche', icon: 'CalendarRange', de: 'Woche', pos: 'noun', article: 'die', plural: 'Wochen', ru: 'неделя', example: { de: 'Die Woche hat fünf Arbeitstage.', ru: 'В неделе пять рабочих дней.', cloze: 'Woche' } },
    { id: 'inf-a11-05-tag', icon: 'Sun', de: 'Tag', pos: 'noun', article: 'der', plural: 'Tage', ru: 'день', example: { de: 'Heute ist ein langer Tag.', ru: 'Сегодня длинный день.', cloze: 'Tag' } },
    { id: 'inf-a11-05-stunde', icon: 'Clock', de: 'Stunde', pos: 'noun', article: 'die', plural: 'Stunden', ru: 'час', example: { de: 'Ich arbeite acht Stunden.', ru: 'Я работаю восемь часов.', cloze: 'Stunden' } },
    { id: 'inf-a11-05-arbeit', icon: 'Briefcase', de: 'Arbeit', pos: 'noun', article: 'die', plural: 'Arbeiten', ru: 'работа', example: { de: 'Die Arbeit macht Spaß.', ru: 'Работа приносит удовольствие.', cloze: 'Arbeit' } },
    { id: 'inf-a11-05-heute', icon: 'CalendarCheck', de: 'heute', pos: 'adv', ru: 'сегодня', example: { de: 'Heute ist Montag.', ru: 'Сегодня понедельник.', cloze: 'Heute' } },
    { id: 'inf-a11-05-morgen', icon: 'CalendarPlus', de: 'morgen', pos: 'adv', ru: 'завтра', note: 'der Morgen — утро; morgen — завтра.', example: { de: 'Morgen bin ich im Büro.', ru: 'Завтра я в офисе.', cloze: 'Morgen' } },
    { id: 'inf-a11-05-gestern', icon: 'CalendarMinus', de: 'gestern', pos: 'adv', ru: 'вчера', example: { de: 'Gestern war ich krank.', ru: 'Вчера я был болен.', cloze: 'Gestern' } },
    { id: 'inf-a11-05-jetzt', icon: 'Timer', de: 'jetzt', pos: 'adv', ru: 'сейчас', example: { de: 'Ich habe jetzt keine Zeit.', ru: 'У меня сейчас нет времени.', cloze: 'jetzt' } },
    { id: 'inf-a11-05-frueh', icon: 'Sunrise', de: 'früh', pos: 'adj', ru: 'рано, ранний', example: { de: 'Ich komme früh ins Büro.', ru: 'Я рано прихожу в офис.', cloze: 'früh' } },
    { id: 'inf-a11-05-spaet', icon: 'Moon', de: 'spät', pos: 'adj', ru: 'поздно, поздний', example: { de: 'Es ist schon spät.', ru: 'Уже поздно.', cloze: 'spät' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Andrijs Woche',
      de: `Andrij arbeitet fünf Tage in der Woche, acht Stunden am Tag. Am Montag, Mittwoch und Donnerstag ist er im Büro. Am Dienstag und Freitag arbeitet er zu Hause.
Heute ist Mittwoch. Andrij kommt früh, um acht Uhr. Morgen kommt ein Kunde. Das ist wichtig! Am Wochenende hat Andrij frei.`,
      ru: `Андрей работает пять дней в неделю, восемь часов в день. В понедельник, среду и четверг он в офисе. Во вторник и пятницу работает из дома.
Сегодня среда. Андрей приходит рано, в восемь часов. Завтра придёт клиент. Это важно! На выходных Андрей свободен.`,
      gloss: { andrij: 'Андрей (имя)',},
      questions: [
        { q: 'Wie viele Stunden arbeitet Andrij am Tag?', ru: 'Сколько часов в день работает Андрей?', options: ['Acht', 'Fünf', 'Zehn'], answer: 'Acht' },
        { q: 'Wann arbeitet Andrij zu Hause?', ru: 'Когда Андрей работает дома?', options: ['Am Dienstag und Freitag', 'Am Montag', 'Am Wochenende'], answer: 'Am Dienstag und Freitag' },
        { q: 'Was ist morgen?', ru: 'Что будет завтра?', options: ['Ein Kunde kommt.', 'Andrij hat frei.', 'Das Büro ist zu.'], answer: 'Ein Kunde kommt.' },
      ],
      translate: [
        { de: 'Heute ist Mittwoch.', ru: 'Сегодня среда.', wrongRu: ['Завтра среда.', 'Вчера была среда.'] },
        { de: 'Am Dienstag arbeite ich zu Hause.', ru: 'Во вторник я работаю дома.', wrongRu: ['Во вторник я в офисе.', 'В пятницу я работаю дома.'] },
        { de: 'Am Wochenende habe ich frei.', ru: 'На выходных я свободен.', wrongRu: ['На выходных я работаю.', 'Сегодня я свободен.'] },
      ],
    },
    {
      lesson: 1, title: 'Zu spät',
      de: `Gestern war Donnerstag. Andrij war spät im Büro, erst um zehn Uhr. Die U-Bahn war kaputt. Lena hat gefragt: „Alles okay?“
Heute ist Freitag. Andrij arbeitet zu Hause. Er hat jetzt viel Arbeit, aber er ist froh: Morgen ist Wochenende! Am Montag kommt er wieder ins Büro — früh, um acht.`,
      ru: `Вчера был четверг. Андрей пришёл в офис поздно, только в десять часов. Метро сломалось. Лена спросила: «Всё в порядке?»
Сегодня пятница. Андрей работает из дома. Сейчас у него много работы, но он рад: завтра выходные! В понедельник он снова придёт в офис — рано, в восемь.`,
      gloss: { lust: 'желание (keine Lust haben — не хотеть)', andrij: 'Андрей (имя)', erst: 'только (erst dann — только тогда)', lena: 'Лена (имя)', samstag: 'суббота',},
      questions: [
        { q: 'Warum war Andrij gestern spät?', ru: 'Почему Андрей вчера опоздал?', options: ['Die U-Bahn war kaputt.', 'Er war krank.', 'Er hatte keine Lust.'], answer: 'Die U-Bahn war kaputt.' },
        { q: 'Wo arbeitet Andrij heute?', ru: 'Где Андрей работает сегодня?', options: ['Zu Hause', 'Im Büro', 'Beim Kunden'], answer: 'Zu Hause' },
        { q: 'Wann kommt Andrij wieder ins Büro?', ru: 'Когда Андрей снова придёт в офис?', options: ['Am Montag', 'Am Samstag', 'Morgen'], answer: 'Am Montag' },
      ],
      translate: [
        { de: 'Gestern war ich spät im Büro.', ru: 'Вчера я поздно пришёл в офис.', wrongRu: ['Вчера я рано пришёл в офис.', 'Сегодня я опоздал в офис.'] },
        { de: 'Ich habe jetzt viel Arbeit.', ru: 'У меня сейчас много работы.', wrongRu: ['У меня сейчас нет работы.', 'У меня завтра много работы.'] },
        { de: 'Morgen ist Wochenende.', ru: 'Завтра выходные.', wrongRu: ['Сегодня выходные.', 'Вчера были выходные.'] },
      ],
    },
  ],
};
