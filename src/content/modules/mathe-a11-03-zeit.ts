import type { Module } from '../types.ts';

// A1.1 mathe 03: time and the calendar — day, week, month, year (lesson 0); dates, leap year, seasons (lesson 1).

export const module: Module = {
  id: 'mathe-a11-03-zeit', sphere: 'mathe', level: 'A1.1',
  title: 'Tage, Wochen, Jahre', subtitle: 'День, неделя, месяц, год: считаем время по календарю.',
  words: [
    { id: 'mat-a11-03-tag', icon: 'Sun', de: 'Tag', pos: 'noun', article: 'der', plural: 'Tage', ru: 'день', note: 'Ein Tag hat vierundzwanzig Stunden.', example: { de: 'Eine Woche hat sieben Tage.', ru: 'В неделе семь дней.', cloze: 'Tage' } },
    { id: 'mat-a11-03-woche', icon: 'CalendarRange', de: 'Woche', pos: 'noun', article: 'die', plural: 'Wochen', ru: 'неделя', example: { de: 'Das Semester hat fünfzehn Wochen.', ru: 'В семестре пятнадцать недель.', cloze: 'Wochen' } },
    { id: 'mat-a11-03-monat', icon: 'CalendarDays', de: 'Monat', pos: 'noun', article: 'der', plural: 'Monate', ru: 'месяц', example: { de: 'Ein Jahr hat zwölf Monate.', ru: 'В году двенадцать месяцев.', cloze: 'Monate' } },
    { id: 'mat-a11-03-jahr', icon: 'Calendar', de: 'Jahr', pos: 'noun', article: 'das', plural: 'Jahre', ru: 'год', example: { de: 'Ein Jahr hat dreihundertfünfundsechzig Tage.', ru: 'В году триста шестьдесят пять дней.', cloze: 'Jahr' } },
    { id: 'mat-a11-03-stunde', icon: 'Timer', de: 'Stunde', pos: 'noun', article: 'die', plural: 'Stunden', ru: 'час (длительность); урок', note: 'die Mathestunde — урок математики.', example: { de: 'Der Film dauert zwei Stunden.', ru: 'Фильм длится два часа.', cloze: 'Stunden' } },
    { id: 'mat-a11-03-minute', icon: 'Timer', de: 'Minute', pos: 'noun', article: 'die', plural: 'Minuten', ru: 'минута', example: { de: 'Eine Stunde hat sechzig Minuten.', ru: 'В часе шестьдесят минут.', cloze: 'Minuten' } },
    { id: 'mat-a11-03-kalender', icon: 'CalendarDays', de: 'Kalender', pos: 'noun', article: 'der', plural: 'Kalender', ru: 'календарь', example: { de: 'Der Kalender hängt an der Wand.', ru: 'Календарь висит на стене.', cloze: 'Kalender' } },
    { id: 'mat-a11-03-datum', icon: 'CalendarCheck', de: 'Datum', pos: 'noun', article: 'das', plural: 'Daten', ru: 'дата', note: 'Welches Datum ist heute? — Какое сегодня число? Пишут: 5.3. = der fünfte März.', example: { de: 'Welches Datum ist heute?', ru: 'Какое сегодня число?', cloze: 'Datum' } },

    { id: 'mat-a11-03-wochentag', icon: 'CalendarDays', de: 'Wochentag', pos: 'noun', article: 'der', plural: 'Wochentage', ru: 'день недели', parts: ['Wochen', 'tag'], note: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.', example: { de: 'Welcher Wochentag ist heute?', ru: 'Какой сегодня день недели?', cloze: 'Wochentag' } },
    { id: 'mat-a11-03-jaenner', icon: 'Snowflake', de: 'Jänner', pos: 'noun', article: 'der', ru: 'январь (австр.)', note: 'В Австрии говорят Jänner, в Германии — Januar. Feber (австр.) = Februar.', example: { de: 'Im Jänner ist es in Wien kalt.', ru: 'В январе в Вене холодно.', cloze: 'Jänner' } },
    { id: 'mat-a11-03-jahreszeit', icon: 'Leaf', de: 'Jahreszeit', pos: 'noun', article: 'die', plural: 'Jahreszeiten', ru: 'время года', parts: ['Jahres', 'zeit'], note: 'der Frühling, der Sommer, der Herbst, der Winter.', example: { de: 'Es gibt vier Jahreszeiten.', ru: 'Есть четыре времени года.', cloze: 'Jahreszeiten' } },
    { id: 'mat-a11-03-schaltjahr', icon: 'CalendarPlus', de: 'Schaltjahr', pos: 'noun', article: 'das', plural: 'Schaltjahre', ru: 'високосный год', parts: ['Schalt', 'jahr'], note: 'Im Schaltjahr hat der Februar neunundzwanzig Tage.', example: { de: 'Ein Schaltjahr hat dreihundertsechsundsechzig Tage.', ru: 'В високосном году триста шестьдесят шесть дней.', cloze: 'Schaltjahr' } },
    { id: 'mat-a11-03-jahrhundert', icon: 'Hourglass', de: 'Jahrhundert', pos: 'noun', article: 'das', plural: 'Jahrhunderte', ru: 'век, столетие', parts: ['Jahr', 'hundert'], example: { de: 'Ein Jahrhundert hat hundert Jahre.', ru: 'В веке сто лет.', cloze: 'Jahrhundert' } },
    { id: 'mat-a11-03-gestern', icon: 'Undo2', de: 'gestern', pos: 'adv', ru: 'вчера', note: 'vorgestern — позавчера.', example: { de: 'Gestern war Sonntag.', ru: 'Вчера было воскресенье.', cloze: 'Gestern' } },
    { id: 'mat-a11-03-uebermorgen', icon: 'Redo2', de: 'übermorgen', pos: 'adv', ru: 'послезавтра', note: 'morgen — завтра (но der Morgen — утро!).', example: { de: 'Übermorgen ist die Prüfung.', ru: 'Послезавтра экзамен.', cloze: 'Übermorgen' } },
    { id: 'mat-a11-03-zaehlen-bis', icon: 'ListOrdered', de: 'zählen bis', pos: 'phrase', ru: 'считать до', note: 'Zähl bis zehn! — Посчитай до десяти!', example: { de: 'Max zählt bis hundert.', ru: 'Макс считает до ста.', cloze: 'zählt bis' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Wie viele Tage?',
      de: `Max rechnet mit der Zeit. Eine Stunde hat sechzig Minuten. Ein Tag hat vierundzwanzig Stunden. Eine Woche hat sieben Tage. Ein Jahr hat zwölf Monate und dreihundertfünfundsechzig Tage.

Max fragt: „Wie viele Minuten hat ein Tag?“ Er rechnet: vierundzwanzig mal sechzig. Das ergibt tausendvierhundertvierzig.

Anna sagt: „Und das Semester an der TU hat fünfzehn Wochen. Das sind hundertfünf Tage. Die Prüfung ist übermorgen!“`,
      ru: `Макс считает время. В часе шестьдесят минут. В дне двадцать четыре часа. В неделе семь дней. В году двенадцать месяцев и триста шестьдесят пять дней.

Макс спрашивает: «Сколько минут в дне?» Он считает: двадцать четыре умножить на шестьдесят. Получается тысяча четыреста сорок.

Анна говорит: «А семестр в TU длится пятнадцать недель. Это сто пять дней. Экзамен послезавтра!»`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', rechnet: 'считает', mit: 'с', zeit: 'время', eine: 'одна', hat: 'имеет', sechzig: 'шестьдесят', ein: 'один', vierundzwanzig: 'двадцать четыре', sieben: 'семь', zwölf: 'двенадцать', dreihundertfünfundsechzig: 'триста шестьдесят пять', fragt: 'спрашивает', wie: 'как', viele: 'много', mal: 'умножить на', ergibt: 'получается', tausendvierhundertvierzig: 'тысяча четыреста сорок', sagt: 'говорит', semester: 'семестр', an: 'в, при', tu: 'TU (Технический университет)', fünfzehn: 'пятнадцать', sind: 'есть, составляет', hundertfünf: 'сто пять', prüfung: 'экзамен', was: 'что', wann: 'когда', morgen: 'завтра', heute: 'сегодня', zehn: 'десять', dreißig: 'тридцать' },
      questions: [
        { q: 'Wie viele Stunden hat ein Tag?', ru: 'Сколько часов в дне?', options: ['Vierundzwanzig', 'Zwölf', 'Sechzig'], answer: 'Vierundzwanzig' },
        { q: 'Wie viele Wochen hat das Semester?', ru: 'Сколько недель в семестре?', options: ['Fünfzehn', 'Zwölf', 'Zehn'], answer: 'Fünfzehn' },
        { q: 'Wann ist die Prüfung?', ru: 'Когда экзамен?', options: ['Übermorgen', 'Morgen', 'Heute'], answer: 'Übermorgen' },
      ],
      translate: [
        { de: 'Eine Stunde hat sechzig Minuten.', ru: 'В часе шестьдесят минут.', wrongRu: ['В минуте шестьдесят секунд.', 'В часе тридцать минут.'] },
        { de: 'Ein Jahr hat zwölf Monate.', ru: 'В году двенадцать месяцев.', wrongRu: ['В году десять месяцев.', 'В месяце двенадцать недель.'] },
        { de: 'Die Prüfung ist übermorgen.', ru: 'Экзамен послезавтра.', wrongRu: ['Экзамен завтра.', 'Экзамен был вчера.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Kalender',
      de: `In Annas Küche hängt ein Kalender. Heute ist der zehnte Jänner. In Österreich sagt man „Jänner“, nicht „Januar“. Gestern war Sonntag. Welcher Wochentag ist heute? Montag!

Max fragt: „Hat der Februar immer achtundzwanzig Tage?“ Anna sagt: „Nein. Im Schaltjahr hat er neunundzwanzig. Ein Schaltjahr kommt alle vier Jahre.“

Max zählt bis vier und lacht: „Dann ist mein Geburtstag am neunundzwanzigsten Februar nur alle vier Jahre!“`,
      ru: `На кухне у Анны висит календарь. Сегодня десятое января. В Австрии говорят «Jänner», а не «Januar». Вчера было воскресенье. Какой сегодня день недели? Понедельник!

Макс спрашивает: «В феврале всегда двадцать восемь дней?» Анна говорит: «Нет. В високосный год — двадцать девять. Високосный год бывает раз в четыре года».

Макс считает до четырёх и смеётся: «Значит, мой день рождения двадцать девятого февраля — только раз в четыре года!»`,
      gloss: { anna: 'Анна (имя)', annas: 'Анны (чей?)', max: 'Макс (имя)', in: 'в, на', küche: 'кухня', hängt: 'висит', heute: 'сегодня', zehnte: 'десятое', österreich: 'Австрия', sagt: 'говорит', man: '(безличное) говорят', nicht: 'не', januar: 'январь', war: 'был(о)', sonntag: 'воскресенье', welcher: 'какой', montag: 'понедельник', fragt: 'спрашивает', hat: 'имеет', februar: 'февраль', immer: 'всегда', achtundzwanzig: 'двадцать восемь', nein: 'нет', im: 'в (in + dem)', er: 'он', neunundzwanzig: 'двадцать девять', kommt: 'бывает, приходит', alle: '(alle vier Jahre) каждые', vier: 'четыре', zählt: 'считает', bis: 'до', lacht: 'смеётся', dann: 'тогда, значит', mein: 'мой', geburtstag: 'день рождения', am: '(о дате) -го', neunundzwanzigsten: 'двадцать девятого', nur: 'только', was: 'что', wie: 'как', oft: 'часто', dienstag: 'вторник', samstag: 'суббота', zwei: 'два', jedes: 'каждый', dreißig: 'тридцать' },
      questions: [
        { q: 'Welcher Wochentag ist heute?', ru: 'Какой сегодня день недели?', options: ['Montag', 'Sonntag', 'Dienstag'], answer: 'Montag' },
        { q: 'Wie viele Tage hat der Februar im Schaltjahr?', ru: 'Сколько дней в феврале в високосный год?', options: ['Neunundzwanzig', 'Achtundzwanzig', 'Dreißig'], answer: 'Neunundzwanzig' },
        { q: 'Wie oft kommt ein Schaltjahr?', ru: 'Как часто бывает високосный год?', options: ['Alle vier Jahre', 'Jedes Jahr', 'Alle zwei Jahre'], answer: 'Alle vier Jahre' },
      ],
      translate: [
        { de: 'Heute ist der zehnte Jänner.', ru: 'Сегодня десятое января.', wrongRu: ['Сегодня десятое февраля.', 'Вчера было десятое января.'] },
        { de: 'Gestern war Sonntag.', ru: 'Вчера было воскресенье.', wrongRu: ['Завтра воскресенье.', 'Вчера была суббота.'] },
        { de: 'Ein Schaltjahr kommt alle vier Jahre.', ru: 'Високосный год бывает раз в четыре года.', wrongRu: ['Високосный год бывает каждый год.', 'Високосный год бывает раз в два года.'] },
      ],
    },
  ],
};
