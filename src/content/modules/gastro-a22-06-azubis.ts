import type { Module } from '../types.ts';

// A2.2 gastro 06: training apprentices — Lisa's first week, checklist and routine (lesson 0); feedback, exam and progress (lesson 1).

export const module: Module = {
  id: 'gastro-a22-06-azubis', sphere: 'gastro', level: 'A2.2',
  title: 'Azubis einarbeiten', subtitle: 'Ученик (Azubi), профучилище, обратная связь: Оксана вводит в работу новенькую.',
  words: [
    { id: 'gas-a22-06-azubi', icon: 'GraduationCap', de: 'Azubi', pos: 'noun', article: 'der', plural: 'Azubis', ru: 'ученик, стажёр (на профобучении)', note: 'Сокращение от der/die Auszubildende. Для девушки: die Azubi.', example: { de: 'Lisa ist unsere neue Azubi.', ru: 'Лиза — наша новая ученица.', cloze: 'Azubi' } },
    { id: 'gas-a22-06-ausbildung', icon: 'School', de: 'Ausbildung', pos: 'noun', article: 'die', plural: 'Ausbildungen', ru: 'профессиональное обучение', note: 'Дуальная система: 3–4 дня на работе, 1–2 дня в Berufsschule. Обычно 3 года.', collocation: { de: 'eine Ausbildung machen', ru: 'проходить профобучение' }, example: { de: 'Sie macht eine Ausbildung zur Restaurantfachfrau.', ru: 'Она учится на специалиста ресторанного сервиса.', cloze: 'Ausbildung' } },
    { id: 'gas-a22-06-einarbeiten', icon: 'UserPlus', de: 'einarbeiten', pos: 'verb', ru: 'вводить в работу, обучать на месте', forms: 'er arbeitet ein · hat eingearbeitet', note: 'sich einarbeiten — осваиваться на новой работе.', example: { de: 'Oksana arbeitet die neue Kollegin ein.', ru: 'Оксана вводит в работу новую коллегу.', cloze: 'arbeitet' } },
    { id: 'gas-a22-06-ausbilder', icon: 'UserCheck', de: 'Ausbilder', pos: 'noun', article: 'der', plural: 'Ausbilder', ru: 'наставник, инструктор', note: 'die Ausbilderin. Отвечает за обучение Azubi на предприятии.', example: { de: 'Frau Albers ist die Ausbilderin.', ru: 'Госпожа Альберс — наставница.', cloze: 'Ausbilderin' } },
    { id: 'gas-a22-06-berufsschule', icon: 'Building2', de: 'Berufsschule', pos: 'noun', article: 'die', plural: 'Berufsschulen', ru: 'профессиональное училище', parts: ['Berufs', 'schule'], example: { de: 'Am Montag ist Lisa in der Berufsschule.', ru: 'В понедельник Лиза в училище.', cloze: 'Berufsschule' } },
    { id: 'gas-a22-06-lehrjahr', icon: 'CalendarRange', de: 'Lehrjahr', pos: 'noun', article: 'das', plural: 'Lehrjahre', ru: 'год обучения', parts: ['Lehr', 'jahr'], note: 'im ersten Lehrjahr — на первом году обучения.', example: { de: 'Sie ist im ersten Lehrjahr.', ru: 'Она на первом году обучения.', cloze: 'Lehrjahr' } },
    { id: 'gas-a22-06-pruefung', icon: 'ClipboardCheck', de: 'Prüfung', pos: 'noun', article: 'die', plural: 'Prüfungen', ru: 'экзамен', note: 'eine Prüfung bestehen — сдать экзамен. die Zwischenprüfung — промежуточный экзамен.', collocation: { de: 'eine Prüfung bestehen', ru: 'сдать экзамен' }, example: { de: 'Im Frühling hat sie eine Prüfung.', ru: 'Весной у неё экзамен.', cloze: 'Prüfung' } },
    { id: 'gas-a22-06-rueckmeldung', icon: 'MessagesSquare', de: 'Rückmeldung', pos: 'noun', article: 'die', plural: 'Rückmeldungen', ru: 'обратная связь, отзыв', note: 'Синоним: das Feedback.', collocation: { de: 'Rückmeldung geben', ru: 'давать обратную связь' }, example: { de: 'Jeden Freitag gibt Oksana ihr eine Rückmeldung.', ru: 'Каждую пятницу Оксана даёт ей обратную связь.', cloze: 'Rückmeldung' } },

    { id: 'gas-a22-06-selbststaendig', icon: 'Footprints', de: 'selbstständig', pos: 'adj', ru: 'самостоятельный, самостоятельно', note: 'Также: работающий на себя (sich selbstständig machen — открыть своё дело).', example: { de: 'Nach drei Wochen arbeitet sie selbstständig.', ru: 'Через три недели она работает самостоятельно.', cloze: 'selbstständig' } },
    { id: 'gas-a22-06-vorbild', icon: 'Star', de: 'Vorbild', pos: 'noun', article: 'das', plural: 'Vorbilder', ru: 'пример для подражания', parts: ['Vor', 'bild'], example: { de: 'Für Lisa ist Oksana ein Vorbild.', ru: 'Для Лизы Оксана — пример для подражания.', cloze: 'Vorbild' } },
    { id: 'gas-a22-06-checkliste', icon: 'ListChecks', de: 'Checkliste', pos: 'noun', article: 'die', plural: 'Checklisten', ru: 'чек-лист', example: { de: 'Auf der Checkliste stehen alle Aufgaben.', ru: 'В чек-листе все задачи.', cloze: 'Checkliste' } },
    { id: 'gas-a22-06-ablauf', icon: 'Workflow', de: 'Ablauf', pos: 'noun', article: 'der', plural: 'Abläufe', ru: 'порядок действий, процесс', note: 'die Arbeitsabläufe — рабочие процессы.', example: { de: 'Zuerst lernt sie den Ablauf im Service.', ru: 'Сначала она изучает порядок работы в зале.', cloze: 'Ablauf' } },
    { id: 'gas-a22-06-erklaeren', icon: 'CircleHelp', de: 'erklären', pos: 'verb', ru: 'объяснять', forms: 'er erklärt · hat erklärt', note: 'erklären + Dat + Akk: Ich erkläre dir den Ablauf.', example: { de: 'Oksana erklärt den Ablauf langsam.', ru: 'Оксана медленно объясняет порядок действий.', cloze: 'erklärt' } },
    { id: 'gas-a22-06-motivieren', icon: 'Rocket', de: 'motivieren', pos: 'verb', ru: 'мотивировать', forms: 'er motiviert · hat motiviert', note: 'motiviert sein — быть мотивированным.', example: { de: 'Lob motiviert mehr als Kritik.', ru: 'Похвала мотивирует больше, чем критика.', cloze: 'motiviert' } },
    { id: 'gas-a22-06-fortschritt', icon: 'TrendingUp', de: 'Fortschritt', pos: 'noun', article: 'der', plural: 'Fortschritte', ru: 'прогресс, успех', note: 'Fortschritte machen — делать успехи.', collocation: { de: 'Fortschritte machen', ru: 'делать успехи' }, example: { de: 'Lisa macht große Fortschritte.', ru: 'Лиза делает большие успехи.', cloze: 'Fortschritte' } },
    { id: 'gas-a22-06-verantwortung', icon: 'Shield', de: 'Verantwortung', pos: 'noun', article: 'die', ru: 'ответственность', note: 'Verantwortung übernehmen — брать на себя ответственность.', collocation: { de: 'Verantwortung übernehmen', ru: 'взять ответственность' }, example: { de: 'Jetzt übernimmt sie mehr Verantwortung.', ru: 'Теперь она берёт на себя больше ответственности.', cloze: 'Verantwortung' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Lisas erste Woche',
      de: `Lisa ist siebzehn und die neue Azubi im Lindenhof. Sie macht eine Ausbildung zur Restaurantfachfrau. Die Ausbildung dauert drei Jahre. Montags und dienstags ist sie in der Berufsschule, an den anderen Tagen im Betrieb.

Frau Albers ist offiziell die Ausbilderin, aber im Alltag arbeitet Oksana Lisa ein. Oksana erinnert sich an ihren eigenen ersten Tag. Damals hatte sie Angst und verstand nur wenig.

Deshalb hat sie eine Checkliste geschrieben: Tische eindecken, Getränke vorbereiten, Bestellungen ins System eingeben. Sie erklärt den Ablauf langsam und sagt: „Wenn du etwas nicht verstehst, frag immer nach. Fehler sind am Anfang normal.“`,
      ru: `Лизе семнадцать, она новая ученица в «Линденхофе». Она учится на специалиста ресторанного сервиса. Обучение длится три года. По понедельникам и вторникам она в училище, в остальные дни — на предприятии.

Официально наставница — госпожа Альберс, но в повседневной работе Лизу обучает Оксана. Оксана вспоминает свой собственный первый день. Тогда ей было страшно, и она мало что понимала.

Поэтому она написала чек-лист: накрыть столы, подготовить напитки, вводить заказы в систему. Она медленно объясняет порядок действий и говорит: «Если что-то не понимаешь — всегда переспрашивай. Ошибки в начале — это нормально».`,
      gloss: { frag: 'спрашивай; (frag nach) переспроси', taras: 'Тарас (имя)', lisa: 'Лиза (имя)', lisas: 'Лизы', oksana: 'Оксана (имя)', albers: 'Альберс (фамилия)', lindenhof: 'Линденхоф (название)', siebzehn: 'семнадцать', restaurantfachfrau: 'специалист ресторанного сервиса', dauert: 'длится', drei: 'три', jahre: 'года', montags: 'по понедельникам', dienstags: 'по вторникам', anderen: 'остальных, других', tagen: 'днях', betrieb: 'предприятие', offiziell: 'официально', alltag: 'повседневность', erinnert: '(erinnert sich) вспоминает', ihren: 'свой', eigenen: 'собственный', damals: 'тогда', angst: 'страх', verstand: 'понимала', wenig: 'мало', deshalb: 'поэтому', geschrieben: 'написала', eindecken: 'накрывать', vorbereiten: 'подготовить', bestellungen: 'заказы', system: 'система', eingeben: 'вводить', erklärt: 'объясняет', langsam: 'медленно', verstehst: 'понимаешь', immer: 'всегда', fehler: 'ошибки', anfang: 'начало', normal: 'нормально', wie: 'как', lange: 'долго', wer: 'кто', jahr: 'год', vier: 'четыре' },
      questions: [
        { q: 'Wie lange dauert die Ausbildung?', ru: 'Сколько длится обучение?', options: ['Drei Jahre', 'Ein Jahr', 'Vier Jahre'], answer: 'Drei Jahre' },
        { q: 'Wann ist Lisa in der Berufsschule?', ru: 'Когда Лиза в училище?', options: ['Montags und dienstags', 'Am Wochenende', 'Jeden Tag'], answer: 'Montags und dienstags' },
        { q: 'Wer arbeitet Lisa im Alltag ein?', ru: 'Кто обучает Лизу в повседневной работе?', options: ['Oksana', 'Frau Albers', 'Taras'], answer: 'Oksana' },
      ],
      translate: [
        { de: 'Die Ausbildung dauert drei Jahre.', ru: 'Обучение длится три года.', wrongRu: ['Обучение длится три месяца.', 'Экзамен длится три часа.'] },
        { de: 'Wenn du etwas nicht verstehst, frag nach.', ru: 'Если что-то не понимаешь — переспроси.', wrongRu: ['Если всё понимаешь — не спрашивай.', 'Если что-то не знаешь — молчи.'] },
        { de: 'Fehler sind am Anfang normal.', ru: 'Ошибки в начале — это нормально.', wrongRu: ['Ошибки в начале недопустимы.', 'Ошибки в конце — это нормально.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Feedback-Gespräch',
      de: `Jeden Freitag gibt Oksana Lisa eine Rückmeldung. Sie beginnt immer mit etwas Positivem: „Du bist pünktlich, freundlich zu den Gästen und lernst schnell. Du machst große Fortschritte.“

Dann kommt die Kritik, aber konkret und ruhig: „Beim Abräumen trägst du noch zu viele Teller. Das ist gefährlich. Lieber zweimal gehen.“ Lisa nickt. Oksana weiß: Lob motiviert mehr als lautes Schimpfen.

Nach zwei Monaten arbeitet Lisa schon selbstständig an vier Tischen. Im Frühling hat sie ihre Zwischenprüfung. Frau Albers sagt zu Oksana: „Du bist eine gute Ausbilderin. Willst du nicht offiziell mehr Verantwortung übernehmen?“ Für Lisa ist Oksana schon längst ein Vorbild.`,
      ru: `Каждую пятницу Оксана даёт Лизе обратную связь. Она всегда начинает с чего-то хорошего: «Ты пунктуальна, приветлива с гостями и быстро учишься. Ты делаешь большие успехи».

Потом идёт критика, но конкретная и спокойная: «Когда убираешь со стола, ты всё ещё носишь слишком много тарелок. Это опасно. Лучше сходить два раза». Лиза кивает. Оксана знает: похвала мотивирует больше, чем громкая ругань.

Через два месяца Лиза уже самостоятельно обслуживает четыре столика. Весной у неё промежуточный экзамен. Госпожа Альберс говорит Оксане: «Ты хорошая наставница. Не хочешь официально взять на себя больше ответственности?» Для Лизы Оксана уже давно пример для подражания.`,
      gloss: { gästen: 'гостям', machst: 'делаешь', oksana: 'Оксана (имя)', lisa: 'Лиза (имя)', albers: 'Альберс (фамилия)', feedback: 'обратная связь', gespräch: 'разговор', jeden: 'каждую', freitag: 'пятница', beginnt: 'начинает', immer: 'всегда', etwas: 'что-то', positivem: 'хорошим, позитивным', pünktlich: 'пунктуальный', freundlich: 'приветливый', lernst: 'учишься', schnell: 'быстро', große: 'большие', konkret: 'конкретно', ruhig: 'спокойно', abräumen: 'убирать со стола', trägst: 'носишь', viele: 'много', teller: 'тарелки', gefährlich: 'опасно', lieber: 'лучше', zweimal: 'два раза', gehen: 'ходить', nickt: 'кивает', weiß: 'знает', lob: 'похвала', lautes: 'громкое', schimpfen: 'ругань', zwei: 'два', monaten: 'месяцев', schon: 'уже', vier: 'четыре', tischen: 'столиках', frühling: 'весна', zwischenprüfung: 'промежуточный экзамен', willst: 'хочешь', offiziell: 'официально', übernehmen: 'взять на себя', längst: 'давно', womit: 'с чего', was: 'что', drei: 'три', kritik: 'критика' },
      questions: [
        { q: 'Womit beginnt Oksana das Gespräch?', ru: 'С чего Оксана начинает разговор?', options: ['Mit etwas Positivem', 'Mit Kritik', 'Mit der Prüfung'], answer: 'Mit etwas Positivem' },
        { q: 'Was macht Lisa beim Abräumen falsch?', ru: 'Что Лиза делает неправильно при уборке со стола?', options: ['Sie trägt zu viele Teller.', 'Sie ist zu langsam.', 'Sie vergisst das Besteck.'], answer: 'Sie trägt zu viele Teller.' },
        { q: 'Was hat Lisa im Frühling?', ru: 'Что у Лизы весной?', options: ['Ihre Zwischenprüfung', 'Urlaub', 'Ihren Geburtstag'], answer: 'Ihre Zwischenprüfung' },
      ],
      translate: [
        { de: 'Du machst große Fortschritte.', ru: 'Ты делаешь большие успехи.', wrongRu: ['Ты делаешь много ошибок.', 'Ты делаешь небольшие успехи.'] },
        { de: 'Lob motiviert mehr als Schimpfen.', ru: 'Похвала мотивирует больше, чем ругань.', wrongRu: ['Ругань мотивирует больше, чем похвала.', 'Похвала совсем не мотивирует.'] },
        { de: 'Sie arbeitet schon selbstständig.', ru: 'Она уже работает самостоятельно.', wrongRu: ['Она ещё не работает самостоятельно.', 'Она уже работает на кухне.'] },
      ],
    },
  ],
};
