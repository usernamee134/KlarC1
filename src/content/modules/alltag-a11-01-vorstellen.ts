import type { Module } from '../types.ts';

// A1.1 alltag 01 (Vienna: Dmytro from Kyiv moves into a flat share and starts a German course): introducing yourself — name, country, language (lesson 0); family status, job, German course (lesson 1).

export const module: Module = {
  id: 'alltag-a11-01-vorstellen', sphere: 'alltag', level: 'A1.1',
  title: 'Sich vorstellen', subtitle: 'Представиться: имя, страна, язык, семейное положение и профессия.',
  words: [
    { id: 'all-a11-01-hallo', icon: 'Hand', de: 'Hallo', pos: 'phrase', ru: 'привет, здравствуйте', note: 'Нейтрально. Официальнее — Grüß Gott / Guten Tag. В Вене между своими часто: Servus!', example: { de: 'Hallo, ich bin Dmytro.', ru: 'Привет, я Дмитро.', cloze: 'Hallo' } },
    { id: 'all-a11-01-heissen', icon: 'MessageCircle', de: 'heißen', pos: 'verb', ru: 'зваться', forms: 'er heißt · hat geheißen', note: 'Wie heißen Sie? — Как вас зовут? Ich heiße … — Меня зовут …', example: { de: 'Wie heißen Sie?', ru: 'Как вас зовут?', cloze: 'heißen' } },
    { id: 'all-a11-01-name', icon: 'IdCard', de: 'Name', pos: 'noun', article: 'der', plural: 'Namen', ru: 'имя; фамилия', note: 'Vorname — имя, Nachname — фамилия.', example: { de: 'Mein Name ist Dmytro Bondarenko.', ru: 'Меня зовут Дмитро Бондаренко.', cloze: 'Name' } },
    { id: 'all-a11-01-kommen', icon: 'Plane', de: 'kommen', pos: 'verb', ru: 'приходить; (kommen aus) быть родом из', forms: 'er kommt · ist gekommen', note: 'Woher kommen Sie? — Откуда вы?', example: { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', cloze: 'komme' } },
    { id: 'all-a11-01-land', icon: 'Globe', de: 'Land', pos: 'noun', article: 'das', plural: 'Länder', ru: 'страна; деревня (за городом)', example: { de: 'Aus welchem Land kommen Sie?', ru: 'Из какой вы страны?', cloze: 'Land' } },
    { id: 'all-a11-01-wohnen', icon: 'Home', de: 'wohnen', pos: 'verb', ru: 'жить (где-то)', forms: 'er wohnt · hat gewohnt', example: { de: 'Wir wohnen jetzt in Wien.', ru: 'Мы теперь живём в Вене.', cloze: 'wohnen' } },
    { id: 'all-a11-01-sprache', icon: 'Languages', de: 'Sprache', pos: 'noun', article: 'die', plural: 'Sprachen', ru: 'язык', example: { de: 'Ich spreche drei Sprachen.', ru: 'Я говорю на трёх языках.', cloze: 'Sprachen' } },
    { id: 'all-a11-01-sprechen', icon: 'MessagesSquare', de: 'sprechen', pos: 'verb', ru: 'говорить', forms: 'er spricht · hat gesprochen', note: 'du sprichst, er spricht.', example: { de: 'Sprechen Sie Englisch?', ru: 'Вы говорите по-английски?', cloze: 'Sprechen' } },

    { id: 'all-a11-01-verheiratet', icon: 'Heart', de: 'verheiratet', pos: 'adj', ru: 'женатый, замужем', example: { de: 'Meine Schwester ist verheiratet.', ru: 'Моя сестра замужем.', cloze: 'verheiratet' } },
    { id: 'all-a11-01-ledig', icon: 'User', de: 'ledig', pos: 'adj', ru: 'холост, не замужем', example: { de: 'Mein Bruder ist ledig.', ru: 'Мой брат холост.', cloze: 'ledig' } },
    { id: 'all-a11-01-alt', icon: 'Cake', de: 'alt', pos: 'adj', ru: 'старый; (о возрасте) … лет', note: 'Wie alt sind Sie? — Сколько вам лет? Ich bin 30 Jahre alt.', example: { de: 'Ich bin neunzehn Jahre alt.', ru: 'Мне девятнадцать лет.', cloze: 'alt' } },
    { id: 'all-a11-01-beruf', icon: 'Briefcase', de: 'Beruf', pos: 'noun', article: 'der', plural: 'Berufe', ru: 'профессия', note: 'Was sind Sie von Beruf? — Кто вы по профессии?', example: { de: 'Was sind Sie von Beruf?', ru: 'Кто вы по профессии?', cloze: 'Beruf' } },
    { id: 'all-a11-01-deutschkurs', icon: 'BookOpen', de: 'Deutschkurs', pos: 'noun', article: 'der', plural: 'Deutschkurse', ru: 'курс немецкого', parts: ['Deutsch', 'kurs'], example: { de: 'Ich mache einen Deutschkurs.', ru: 'Я хожу на курс немецкого.', cloze: 'Deutschkurs' } },
    { id: 'all-a11-01-lernen', icon: 'GraduationCap', de: 'lernen', pos: 'verb', ru: 'учить, учиться', forms: 'er lernt · hat gelernt', example: { de: 'Ich lerne jeden Tag Deutsch.', ru: 'Я учу немецкий каждый день.', cloze: 'lerne' } },
    { id: 'all-a11-01-freuen', icon: 'Smile', de: 'Freut mich!', pos: 'phrase', ru: 'Очень приятно!', note: 'При знакомстве. Полностью: Es freut mich, Sie kennenzulernen.', example: { de: 'Freut mich, Frau Novak!', ru: 'Очень приятно, госпожа Новак!', cloze: 'Freut mich' } },
    { id: 'all-a11-01-tschuess', icon: 'Hand', de: 'Tschüss', pos: 'phrase', ru: 'пока', note: 'Неформально. Официально — Auf Wiedersehen. По-венски: Baba! или Servus!', example: { de: 'Tschüss, bis morgen!', ru: 'Пока, до завтра!', cloze: 'Tschüss' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die neue WG',
      de: `Dmytro steht vor der Tür. Eine junge Frau macht auf. „Hallo! Ich bin Lena. Du bist der neue Mitbewohner, oder?“

„Ja, hallo! Ich heiße Dmytro. Mein Name ist Bondarenko.“ – „Woher kommst du?“ – „Ich komme aus der Ukraine, aus Kiew. Jetzt wohne ich hier in Wien.“

„Welche Sprachen sprichst du?“, fragt Lena. „Ukrainisch, Englisch und ein bisschen Deutsch.“ – „Super, dann sprechen wir Deutsch!“`,
      ru: `Дмитро стоит у двери. Молодая женщина открывает. «Привет! Я Лена. Ты новый сосед по квартире, да?»

«Да, привет! Меня зовут Дмитро. Моя фамилия Бондаренко». — «Откуда ты?» — «Я из Украины, из Киева. Теперь я живу здесь, в Вене».

«На каких языках ты говоришь?» — спрашивает Лена. «По-украински, по-английски и немного по-немецки». — «Супер, тогда говорим по-немецки!»`,
      gloss: { kommst: "(ты) приходишь; woher kommst du — откуда ты", mitbewohnerin: "соседка по квартире", anna: "Анна (имя)", novak: "Новак (фамилия)", polen: "Польша", dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', bondarenko: 'Бондаренко (фамилия)', wg: 'WG — квартира, которую снимают вместе', tür: 'дверь', junge: 'молодая', macht: '(macht auf) открывает', mitbewohner: 'сосед по квартире', oder: 'или; (в конце вопроса) да?', woher: 'откуда', ukraine: 'Украина', kiew: 'Киев', wien: 'Вена', welche: 'какие', ukrainisch: 'украинский', englisch: 'английский', bisschen: '(ein bisschen) немного', deutsch: 'немецкий', super: 'супер', dann: 'тогда' },
      questions: [
        { q: 'Wie heißt die Mitbewohnerin?', ru: 'Как зовут соседку по квартире?', options: ['Lena', 'Anna', 'Frau Novak'], answer: 'Lena' },
        { q: 'Woher kommt Dmytro?', ru: 'Откуда Дмитро?', options: ['Aus der Ukraine', 'Aus Wien', 'Aus Polen'], answer: 'Aus der Ukraine' },
        { q: 'Welche Sprachen spricht Dmytro?', ru: 'На каких языках говорит Дмитро?', options: ['Ukrainisch, Englisch und ein bisschen Deutsch', 'Nur Deutsch', 'Nur Englisch'], answer: 'Ukrainisch, Englisch und ein bisschen Deutsch' },
      ],
      translate: [
        { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', wrongRu: ['Я живу в Украине.', 'Она из Украины.'] },
        { de: 'Wie heißt du?', ru: 'Как тебя зовут?', wrongRu: ['Откуда ты?', 'Где ты живёшь?'] },
        { de: 'Ich wohne jetzt in Wien.', ru: 'Я теперь живу в Вене.', wrongRu: ['Я раньше жил в Вене.', 'Я учусь в Вене.'] },
      ],
    },
    {
      lesson: 1, title: 'Der erste Tag im Deutschkurs',
      de: `Heute ist Dmytros erster Tag im Deutschkurs an der Uni. Die Lehrerin fragt: „Wie alt sind Sie? Sind Sie verheiratet?“

Dmytro sagt: „Ich bin neunzehn Jahre alt. Ich bin ledig.“ Neben ihm sitzt Anna aus Lwiw. Sie ist zwanzig und auch ledig.

„Was sind Sie von Beruf?“ – „Ich habe noch keinen Beruf. Ich lerne Deutsch, und dann studiere ich Informatik an der TU Wien.“ Nach dem Kurs sagt Anna: „Freut mich! Tschüss, bis morgen!“`,
      ru: `Сегодня первый день Дмитро на курсе немецкого в университете. Учительница спрашивает: «Сколько вам лет? Вы женаты?»

Дмитро говорит: «Мне девятнадцать лет. Я холост». Рядом с ним сидит Анна из Львова. Ей двадцать, и она тоже не замужем.

«Кто вы по профессии?» — «У меня ещё нет профессии. Я учу немецкий, а потом буду изучать информатику в Венском техническом университете». После курса Анна говорит: «Очень приятно! Пока, до завтра!»`,
      gloss: { kiew: "Киев", medizin: "медицина", dmytros: 'Дмитро (чей? — Дмитро)', dmytro: 'Дмитро (имя)', erster: 'первый', uni: 'университет', lehrerin: 'учительница', neben: 'рядом с', ihm: 'ним', sitzt: 'сидит', anna: 'Анна (имя)', lwiw: 'Львов', zwanzig: 'двадцать', neunzehn: 'девятнадцать', keinen: 'никакой, нет (kein)', studiere: 'буду учиться (в вузе)', informatik: 'информатика', tu: 'TU Wien — Венский технический университет', wien: 'Вена', kurs: 'курс', bis: 'до', deutsch: 'немецкий' },
      questions: [
        { q: 'Wie alt ist Dmytro?', ru: 'Сколько лет Дмитро?', options: ['Neunzehn', 'Zwanzig', 'Dreißig'], answer: 'Neunzehn' },
        { q: 'Woher kommt Anna?', ru: 'Откуда Анна?', options: ['Aus Lwiw', 'Aus Kiew', 'Aus Wien'], answer: 'Aus Lwiw' },
        { q: 'Was möchte Dmytro studieren?', ru: 'Что Дмитро хочет изучать?', options: ['Informatik', 'Medizin', 'Deutsch'], answer: 'Informatik' },
      ],
      translate: [
        { de: 'Ich bin ledig.', ru: 'Я холост.', wrongRu: ['Я женат.', 'Он холост.'] },
        { de: 'Was sind Sie von Beruf?', ru: 'Кто вы по профессии?', wrongRu: ['Где вы работаете?', 'Сколько вам лет?'] },
        { de: 'Ich lerne jetzt Deutsch.', ru: 'Я теперь учу немецкий.', wrongRu: ['Я уже знаю немецкий.', 'Я преподаю немецкий.'] },
      ],
    },
  ],
};
