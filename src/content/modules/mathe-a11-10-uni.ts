import type { Module } from '../types.ts';

// A1.1 mathe 10: the first day at university — timetable, rooms, professor (lesson 0); pencil case, library, canteen (lesson 1).

export const module: Module = {
  id: 'mathe-a11-10-uni', sphere: 'mathe', level: 'A1.1',
  title: 'Der erste Tag an der Uni', subtitle: 'Расписание, аудитория, профессор, библиотека: первый день в университете.',
  words: [
    { id: 'mat-a11-10-universitaet', icon: 'School', de: 'Universität', pos: 'noun', article: 'die', plural: 'Universitäten', ru: 'университет', note: 'Коротко: die Uni. TU — Technische Universität.', example: { de: 'Die Universität ist sehr groß.', ru: 'Университет очень большой.', cloze: 'Universität' } },
    { id: 'mat-a11-10-professor', icon: 'UserRound', de: 'Professor', pos: 'noun', article: 'der', plural: 'Professoren', ru: 'профессор', note: 'die Professorin. В Австрии обращение с титулом: Frau Professor Berger.', example: { de: 'Der Professor erklärt die Aufgabe.', ru: 'Профессор объясняет задачу.', cloze: 'Professor' } },
    { id: 'mat-a11-10-student', icon: 'GraduationCap', de: 'Student', pos: 'noun', article: 'der', plural: 'Studenten', ru: 'студент', note: 'die Studentin — студентка.', example: { de: 'Dmytro ist Student.', ru: 'Дмитро — студент.', cloze: 'Student' } },
    { id: 'mat-a11-10-stundenplan', icon: 'CalendarRange', de: 'Stundenplan', pos: 'noun', article: 'der', plural: 'Stundenpläne', ru: 'расписание (занятий)', parts: ['Stunden', 'plan'], example: { de: 'Der Stundenplan ist im Internet.', ru: 'Расписание в интернете.', cloze: 'Stundenplan' } },
    { id: 'mat-a11-10-raum', icon: 'DoorOpen', de: 'Raum', pos: 'noun', article: 'der', plural: 'Räume', ru: 'помещение, аудитория', example: { de: 'Die Übung ist in Raum zwölf.', ru: 'Практика в аудитории двенадцать.', cloze: 'Raum' } },
    { id: 'mat-a11-10-pause', icon: 'Coffee', de: 'Pause', pos: 'noun', article: 'die', plural: 'Pausen', ru: 'перерыв', example: { de: 'Um zwölf ist eine Pause.', ru: 'В двенадцать перерыв.', cloze: 'Pause' } },
    { id: 'mat-a11-10-bibliothek', icon: 'Library', de: 'Bibliothek', pos: 'noun', article: 'die', plural: 'Bibliotheken', ru: 'библиотека', example: { de: 'In der Bibliothek ist es ruhig.', ru: 'В библиотеке тихо.', cloze: 'Bibliothek' } },
    { id: 'mat-a11-10-mensa', icon: 'Utensils', de: 'Mensa', pos: 'noun', article: 'die', plural: 'Mensen', ru: 'студенческая столовая', example: { de: 'Das Essen in der Mensa ist billig.', ru: 'Еда в столовой дешёвая.', cloze: 'Mensa' } },

    { id: 'mat-a11-10-buch', icon: 'Book', de: 'Buch', pos: 'noun', article: 'das', plural: 'Bücher', ru: 'книга', example: { de: 'Das Buch hat dreihundert Seiten.', ru: 'В книге триста страниц.', cloze: 'Buch' } },
    { id: 'mat-a11-10-lehrbuch', icon: 'BookOpen', de: 'Lehrbuch', pos: 'noun', article: 'das', plural: 'Lehrbücher', ru: 'учебник', parts: ['Lehr', 'buch'], example: { de: 'Das Lehrbuch ist auf Deutsch.', ru: 'Учебник на немецком.', cloze: 'Lehrbuch' } },
    { id: 'mat-a11-10-heft', icon: 'Notebook', de: 'Heft', pos: 'noun', article: 'das', plural: 'Hefte', ru: 'тетрадь', example: { de: 'Ich schreibe alles ins Heft.', ru: 'Я записываю всё в тетрадь.', cloze: 'Heft' } },
    { id: 'mat-a11-10-kugelschreiber', icon: 'PenLine', de: 'Kugelschreiber', pos: 'noun', article: 'der', plural: 'Kugelschreiber', ru: 'шариковая ручка', parts: ['Kugel', 'schreiber'], note: 'Коротко: der Kuli. В Австрии также der Kugelschreiber / Kuli.', example: { de: 'Hast du einen Kugelschreiber?', ru: 'У тебя есть ручка?', cloze: 'Kugelschreiber' } },
    { id: 'mat-a11-10-bleistift', icon: 'Pencil', de: 'Bleistift', pos: 'noun', article: 'der', plural: 'Bleistifte', ru: 'карандаш', parts: ['Blei', 'stift'], example: { de: 'Für Skizzen nehme ich einen Bleistift.', ru: 'Для чертежей я беру карандаш.', cloze: 'Bleistift' } },
    { id: 'mat-a11-10-radiergummi', icon: 'Eraser', de: 'Radiergummi', pos: 'noun', article: 'der', plural: 'Radiergummis', ru: 'ластик', parts: ['Radier', 'gummi'], note: 'В Австрии чаще der Radiergummi, в Германии и der, и das.', example: { de: 'Wo ist mein Radiergummi?', ru: 'Где мой ластик?', cloze: 'Radiergummi' } },
    { id: 'mat-a11-10-papier', icon: 'File', de: 'Papier', pos: 'noun', article: 'das', plural: 'Papiere', ru: 'бумага', note: 'ein Blatt Papier — лист бумаги.', collocation: { de: 'ein Blatt Papier', ru: 'лист бумаги' }, example: { de: 'Ich brauche ein Blatt Papier.', ru: 'Мне нужен лист бумаги.', cloze: 'Papier' } },
    { id: 'mat-a11-10-federpennal', icon: 'Package', de: 'Federpennal', pos: 'noun', article: 'das', plural: 'Federpennale', ru: 'пенал (австр.)', parts: ['Feder', 'pennal'], note: 'В Германии — das Federmäppchen.', example: { de: 'Im Federpennal sind drei Stifte.', ru: 'В пенале три ручки.', cloze: 'Federpennal' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der Stundenplan',
      de: `Heute ist Dmytros erster Tag an der TU Wien. Er studiert Mathematik. Auf dem Stundenplan steht: um acht Uhr Analysis, um zehn Uhr Lineare Algebra, um zwölf Uhr Pause, um vierzehn Uhr Übung in Raum zwölf.

Die Vorlesung ist im großen Hörsaal. Dort sitzen dreihundert Studenten! Der Professor heißt Professor Berger. Er spricht schnell. Dmytro versteht nicht alles. Aber er schreibt alles in sein Heft.`,
      ru: `Сегодня первый день Дмитро в TU Wien. Он изучает математику. В расписании: в восемь — матанализ, в десять — линейная алгебра, в двенадцать — перерыв, в четырнадцать — практика в аудитории двенадцать.

Лекция в большой аудитории. Там сидят триста студентов! Профессора зовут профессор Бергер. Он говорит быстро. Дмитро понимает не всё. Но он записывает всё в тетрадь.`,
      gloss: { dmytro: 'Дмитро (имя)', dmytros: 'Дмитро (чей?)', heute: 'сегодня', ist: 'есть', erster: 'первый', tag: 'день', an: 'в, при', tu: 'TU (Технический университет)', wien: 'Вена', er: 'он', studiert: 'изучает (в вузе)', mathematik: 'математика', auf: 'на, в', steht: 'написано', um: 'в (о времени)', acht: 'восемь', uhr: 'час(ов)', analysis: 'матанализ', zehn: 'десять', lineare: 'линейная', algebra: 'алгебра', zwölf: 'двенадцать', vierzehn: 'четырнадцать', übung: 'практика, упражнение', in: 'в', vorlesung: 'лекция', im: 'в (in + dem)', großen: 'большом', hörsaal: 'аудитория (большая)', dort: 'там', sitzen: 'сидят', dreihundert: 'триста', studenten: 'студенты', heißt: 'зовут', berger: 'Бергер (фамилия)', spricht: 'говорит', schnell: 'быстро', versteht: 'понимает', nicht: 'не', alles: 'всё', aber: 'но', schreibt: 'пишет', sein: 'свою, его', wann: 'когда', was: 'что', wo: 'где', wie: 'как', viele: 'много', informatik: 'информатика', physik: 'физика', hundert: 'сто', langsam: 'медленно' },
      questions: [
        { q: 'Was studiert Dmytro?', ru: 'Что изучает Дмитро?', options: ['Mathematik', 'Informatik', 'Physik'], answer: 'Mathematik' },
        { q: 'Wann ist die Pause?', ru: 'Когда перерыв?', options: ['Um zwölf Uhr', 'Um zehn Uhr', 'Um acht Uhr'], answer: 'Um zwölf Uhr' },
        { q: 'Wie viele Studenten sitzen im Hörsaal?', ru: 'Сколько студентов сидит в аудитории?', options: ['Dreihundert', 'Hundert', 'Zwölf'], answer: 'Dreihundert' },
      ],
      translate: [
        { de: 'Er studiert Mathematik.', ru: 'Он изучает математику.', wrongRu: ['Он преподаёт математику.', 'Она изучает математику.'] },
        { de: 'Die Übung ist in Raum zwölf.', ru: 'Практика в аудитории двенадцать.', wrongRu: ['Лекция в аудитории двенадцать.', 'Практика в двенадцать часов.'] },
        { de: 'Der Professor spricht schnell.', ru: 'Профессор говорит быстро.', wrongRu: ['Профессор говорит медленно.', 'Студент говорит быстро.'] },
      ],
    },
    {
      lesson: 1, title: 'Bibliothek und Mensa',
      de: `In der Pause geht Dmytro in die Bibliothek. Er braucht das Lehrbuch für Analysis. Das Buch hat fünfhundert Seiten! Er leiht es aus.

Dann merkt er: Sein Kugelschreiber ist leer. In seinem Federpennal sind nur ein Bleistift und ein Radiergummi. Anna sitzt neben ihm. Sie sagt: „Hier, nimm meinen Kugelschreiber. Und ein Blatt Papier.“

Um eins essen Anna und Dmytro in der Mensa. Das Essen kostet nur vier Euro fünfzig.`,
      ru: `В перерыв Дмитро идёт в библиотеку. Ему нужен учебник по матанализу. В книге пятьсот страниц! Он берёт её домой.

Потом он замечает: его ручка не пишет. В пенале только карандаш и ластик. Анна сидит рядом. Она говорит: «Вот, возьми мою ручку. И лист бумаги».

В час Анна и Дмитро обедают в студенческой столовой. Еда стоит всего четыре евро пятьдесят.`,
      gloss: { dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', in: 'в', der: 'артикль', geht: 'идёт', braucht: 'нужен, нуждается', das: 'артикль ср. р.', für: 'для, по', analysis: 'матанализ', hat: 'имеет', fünfhundert: 'пятьсот', seiten: 'страниц', leiht: '(leiht aus) берёт (в библиотеке)', es: 'её, его', aus: '(ausleihen) брать на время', dann: 'потом', merkt: 'замечает', er: 'он', sein: 'его', leer: 'пустой (не пишет)', seinem: 'его', sind: 'есть, находятся', nur: 'только', ein: 'один', sitzt: 'сидит', neben: 'рядом с', ihm: 'ним', sie: 'она', sagt: 'говорит', hier: 'вот', nimm: 'возьми', meinen: 'мою', und: 'и', blatt: 'лист', um: 'в (о времени)', eins: 'час (дня)', essen: 'едят, обедают; еда', kostet: 'стоит', vier: 'четыре', euro: 'евро', fünfzig: 'пятьдесят', was: 'что', wo: 'где', wie: 'как', viel: 'много', drei: 'три', hundert: 'сто', zehn: 'десять' },
      questions: [
        { q: 'Was braucht Dmytro in der Bibliothek?', ru: 'Что нужно Дмитро в библиотеке?', options: ['Das Lehrbuch für Analysis', 'Einen Kugelschreiber', 'Papier'], answer: 'Das Lehrbuch für Analysis' },
        { q: 'Was ist leer?', ru: 'Что не пишет?', options: ['Der Kugelschreiber', 'Der Bleistift', 'Das Heft'], answer: 'Der Kugelschreiber' },
        { q: 'Was kostet das Essen in der Mensa?', ru: 'Сколько стоит еда в столовой?', options: ['Vier Euro fünfzig', 'Fünf Euro', 'Drei Euro'], answer: 'Vier Euro fünfzig' },
      ],
      translate: [
        { de: 'Das Buch hat fünfhundert Seiten.', ru: 'В книге пятьсот страниц.', wrongRu: ['В книге пятьдесят страниц.', 'В тетради пятьсот страниц.'] },
        { de: 'Nimm meinen Kugelschreiber.', ru: 'Возьми мою ручку.', wrongRu: ['Дай мне ручку.', 'Возьми мой карандаш.'] },
        { de: 'Das Essen in der Mensa ist billig.', ru: 'Еда в столовой дешёвая.', wrongRu: ['Еда в столовой дорогая.', 'Кофе в столовой дешёвый.'] },
      ],
    },
  ],
};
