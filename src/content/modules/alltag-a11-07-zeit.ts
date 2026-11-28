import type { Module } from '../types.ts';

// A1.1 alltag 07: time — days, weeks, appointments (lesson 0); birthday, date, calendar (lesson 1).

export const module: Module = {
  id: 'alltag-a11-07-zeit', sphere: 'alltag', level: 'A1.1',
  title: 'Zeit und Termine', subtitle: 'Время: дни, недели, месяцы, встречи, дата и день рождения.',
  words: [
    { id: 'all-a11-07-uhr', icon: 'Clock', de: 'Uhr', pos: 'noun', article: 'die', plural: 'Uhren', ru: 'часы; (о времени) час', note: 'Wie spät ist es? — Es ist drei Uhr.', example: { de: 'Der Kurs beginnt um neun Uhr.', ru: 'Курс начинается в девять часов.', cloze: 'Uhr' } },
    { id: 'all-a11-07-tag', icon: 'Sun', de: 'Tag', pos: 'noun', article: 'der', plural: 'Tage', ru: 'день', note: 'Guten Tag! — Добрый день!', example: { de: 'Jeden Tag lerne ich Deutsch.', ru: 'Каждый день я учу немецкий.', cloze: 'Tag' } },
    { id: 'all-a11-07-woche', icon: 'CalendarDays', de: 'Woche', pos: 'noun', article: 'die', plural: 'Wochen', ru: 'неделя', example: { de: 'Nächste Woche habe ich frei.', ru: 'На следующей неделе я свободен.', cloze: 'Woche' } },
    { id: 'all-a11-07-monat', icon: 'Calendar', de: 'Monat', pos: 'noun', article: 'der', plural: 'Monate', ru: 'месяц', note: 'В Австрии январь — der Jänner (в Германии — Januar).', example: { de: 'Ich bin seit einem Monat in Wien.', ru: 'Я уже месяц в Вене.', cloze: 'Monat' } },
    { id: 'all-a11-07-jahr', icon: 'CalendarRange', de: 'Jahr', pos: 'noun', article: 'das', plural: 'Jahre', ru: 'год', example: { de: 'Ein Jahr hat zwölf Monate.', ru: 'В году двенадцать месяцев.', cloze: 'Jahr' } },
    { id: 'all-a11-07-heute', icon: 'CalendarCheck', de: 'heute', pos: 'adv', ru: 'сегодня', example: { de: 'Heute ist Montag.', ru: 'Сегодня понедельник.', cloze: 'Heute' } },
    { id: 'all-a11-07-morgen', icon: 'ArrowRight', de: 'morgen', pos: 'adv', ru: 'завтра', example: { de: 'Morgen habe ich einen Termin.', ru: 'Завтра у меня встреча.', cloze: 'Morgen' } },
    { id: 'all-a11-07-termin', icon: 'CalendarClock', de: 'Termin', pos: 'noun', article: 'der', plural: 'Termine', ru: 'встреча, приём (в назначенное время)', example: { de: 'Ich habe um zehn Uhr einen Termin beim Arzt.', ru: 'У меня в десять часов приём у врача.', cloze: 'Termin' } },

    { id: 'all-a11-07-gestern', icon: 'ArrowLeft', de: 'gestern', pos: 'adv', ru: 'вчера', example: { de: 'Gestern war ich an der Uni.', ru: 'Вчера я был в университете.', cloze: 'Gestern' } },
    { id: 'all-a11-07-frueh', icon: 'Sunrise', de: 'früh', pos: 'adj', ru: 'рано', example: { de: 'Wir stehen früh auf.', ru: 'Мы рано встаём.', cloze: 'früh' } },
    { id: 'all-a11-07-spaet', icon: 'Sunset', de: 'spät', pos: 'adj', ru: 'поздно', note: 'Wie spät ist es? — Который час?', example: { de: 'Wie spät ist es?', ru: 'Который час?', cloze: 'spät' } },
    { id: 'all-a11-07-puenktlich', icon: 'AlarmClockCheck', de: 'pünktlich', pos: 'adj', ru: 'пунктуальный, вовремя', example: { de: 'Die U-Bahn in Wien ist sehr pünktlich.', ru: 'Метро в Вене очень пунктуальное.', cloze: 'pünktlich' } },
    { id: 'all-a11-07-wochenende', icon: 'Sofa', de: 'Wochenende', pos: 'noun', article: 'das', plural: 'Wochenenden', ru: 'выходные', parts: ['Wochen', 'ende'], example: { de: 'Am Wochenende besuchen wir Freunde.', ru: 'На выходных мы ходим в гости к друзьям.', cloze: 'Wochenende' } },
    { id: 'all-a11-07-geburtstag', icon: 'Cake', de: 'Geburtstag', pos: 'noun', article: 'der', plural: 'Geburtstage', ru: 'день рождения', note: 'Alles Gute zum Geburtstag! — С днём рождения!', example: { de: 'Wann hast du Geburtstag?', ru: 'Когда у тебя день рождения?', cloze: 'Geburtstag' } },
    { id: 'all-a11-07-datum', icon: 'CalendarDays', de: 'Datum', pos: 'noun', article: 'das', plural: 'Daten', ru: 'дата', note: 'Welches Datum ist heute? — Какое сегодня число?', example: { de: 'Welches Datum ist heute?', ru: 'Какое сегодня число?', cloze: 'Datum' } },
    { id: 'all-a11-07-kalender', icon: 'Calendar', de: 'Kalender', pos: 'noun', article: 'der', plural: 'Kalender', ru: 'календарь', example: { de: 'Ich schreibe den Termin in den Kalender.', ru: 'Я записываю встречу в календарь.', cloze: 'Kalender' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein voller Kalender',
      de: `Dmytro ist seit einem Monat in Wien. Jeden Tag hat er Deutschkurs, von neun bis eins. Die Woche ist voll.

Heute ist Montag. Um drei Uhr hat er einen Termin bei der Bank. Morgen um zehn Uhr hat er einen Termin an der TU Wien.

Das Studium beginnt erst nächstes Jahr. „Ein Jahr Deutsch, dann Informatik“, sagt Dmytro. „Das ist mein Plan.“`,
      ru: `Дмитро уже месяц в Вене. Каждый день у него курс немецкого, с девяти до часу. Неделя заполнена.

Сегодня понедельник. В три часа у него встреча в банке. Завтра в десять часов у него встреча в Венском техническом университете.

Учёба начинается только в следующем году. «Год немецкого, потом информатика, — говорит Дмитро. — Это мой план».`,
      gloss: { voller: 'полный', dmytro: 'Дмитро (имя)', seit: 'уже (столько-то), с', wien: 'Вена', deutschkurs: 'курс немецкого', von: 'с, от', neun: 'девять', bis: 'до', eins: 'час (дня), один', voll: 'полный, заполненный', montag: 'понедельник', drei: 'три', bank: 'банк', zehn: 'десять', tu: 'TU Wien — Венский технический университет', studium: 'учёба в вузе', beginnt: 'начинается', erst: 'только (не раньше)', nächstes: 'следующий', deutsch: 'немецкий', dann: 'потом', informatik: 'информатика', plan: 'план' },
      questions: [
        { q: 'Wie lange ist Dmytro schon in Wien?', ru: 'Сколько Дмитро уже в Вене?', options: ['Einen Monat', 'Ein Jahr', 'Eine Woche'], answer: 'Einen Monat' },
        { q: 'Wann hat Dmytro einen Termin bei der Bank?', ru: 'Когда у Дмитро встреча в банке?', options: ['Heute um drei Uhr', 'Morgen um zehn Uhr', 'Am Freitag'], answer: 'Heute um drei Uhr' },
        { q: 'Wann beginnt das Studium?', ru: 'Когда начинается учёба?', options: ['Nächstes Jahr', 'Morgen', 'Nächste Woche'], answer: 'Nächstes Jahr' },
      ],
      translate: [
        { de: 'Heute ist Montag.', ru: 'Сегодня понедельник.', wrongRu: ['Завтра понедельник.', 'Сегодня пятница.'] },
        { de: 'Morgen habe ich einen Termin.', ru: 'Завтра у меня встреча.', wrongRu: ['Сегодня у меня встреча.', 'Завтра у меня нет встречи.'] },
        { de: 'Das ist mein Plan.', ru: 'Это мой план.', wrongRu: ['Это мой паспорт.', 'Это не мой план.'] },
      ],
    },
    {
      lesson: 1, title: 'Lenas Geburtstag',
      de: `Gestern war Lenas Geburtstag. Das Datum war der fünfzehnte Jänner. Dmytro hatte es im Kalender, aber er war spät dran.

Am Morgen ist er früh aufgestanden und hat einen Kuchen gekauft. Um acht Uhr war er pünktlich zu Hause. „Alles Gute zum Geburtstag!“, hat er gesagt.

Lena war sehr froh. „Danke! Am Wochenende machen wir eine Party, ja?“`,
      ru: `Вчера был день рождения Лены. Дата была пятнадцатое января. У Дмитро это было в календаре, но он чуть не опоздал.

Утром он рано встал и купил торт. В восемь часов он вовремя был дома. «С днём рождения!» — сказал он.

Лена очень обрадовалась. «Спасибо! На выходных устроим вечеринку, да?»`,
      gloss: { fünfzehnten: "пятнадцатого", mai: "май", blumen: "цветы", lenas: 'Лены (чей? — Лены)', war: 'был', fünfzehnte: 'пятнадцатое', jänner: 'январь (австр.)', dmytro: 'Дмитро (имя)', hatte: 'имел; hatte es im Kalender — это было у него в календаре', dran: '(spät dran sein) почти опаздывать', morgen: 'утро (am Morgen — утром)', aufgestanden: 'встал', kuchen: 'торт, пирог', gekauft: 'купил', acht: 'восемь', hause: '(zu Hause) дома', alles: 'всё', gute: 'хорошее (Alles Gute — всего хорошего)', gesagt: 'сказал', lena: 'Лена (имя)', froh: 'рад(а)', danke: 'спасибо', machen: 'делаем, устроим', party: 'вечеринка' },
      questions: [
        { q: 'Wann hat Lena Geburtstag?', ru: 'Когда у Лены день рождения?', options: ['Am fünfzehnten Jänner', 'Am ersten Mai', 'Am Wochenende'], answer: 'Am fünfzehnten Jänner' },
        { q: 'Was hat Dmytro gekauft?', ru: 'Что купил Дмитро?', options: ['Einen Kuchen', 'Blumen', 'Einen Kalender'], answer: 'Einen Kuchen' },
        { q: 'Wann machen sie eine Party?', ru: 'Когда они устроят вечеринку?', options: ['Am Wochenende', 'Heute', 'Im Jänner'], answer: 'Am Wochenende' },
      ],
      translate: [
        { de: 'Gestern war Lenas Geburtstag.', ru: 'Вчера был день рождения Лены.', wrongRu: ['Завтра день рождения Лены.', 'Вчера был мой день рождения.'] },
        { de: 'Er ist früh aufgestanden.', ru: 'Он рано встал.', wrongRu: ['Он поздно встал.', 'Он рано лёг спать.'] },
        { de: 'Am Wochenende machen wir eine Party.', ru: 'На выходных мы устроим вечеринку.', wrongRu: ['Сегодня мы устроим вечеринку.', 'На выходных мы идём в кино.'] },
      ],
    },
  ],
};
