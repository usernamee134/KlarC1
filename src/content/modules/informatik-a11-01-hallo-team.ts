import type { Module } from '../types.ts';
// A1.1 IT 01: first day — greetings, name, origin (lesson 0); languages and the team (lesson 1).
export const module: Module = {
  id: 'informatik-a11-01-hallo-team', sphere: 'informatik', level: 'A1.1',
  title: 'Hallo, Team!', subtitle: 'Первый день в IT-команде: поздороваться, представиться, сказать, откуда ты и на каких языках говоришь.',
  words: [
    { id: 'inf-a11-01-hallo', icon: 'Hand', de: 'Hallo', pos: 'phrase', ru: 'привет, здравствуйте', note: 'Нейтрально, подходит и для коллег.', example: { de: 'Hallo, ich bin Andrij.', ru: 'Привет, я Андрей.', cloze: 'Hallo' } },
    { id: 'inf-a11-01-guten-morgen', icon: 'Sunrise', de: 'Guten Morgen!', pos: 'phrase', ru: 'доброе утро!', note: 'До обеда. Потом — Guten Tag!', example: { de: 'Guten Morgen, Lena!', ru: 'Доброе утро, Лена!', cloze: 'Guten Morgen' } },
    { id: 'inf-a11-01-tschuess', icon: 'DoorOpen', de: 'Tschüss!', pos: 'phrase', ru: 'пока!', note: 'Неформально. Официально — Auf Wiedersehen!', example: { de: 'Tschüss, bis morgen!', ru: 'Пока, до завтра!', cloze: 'Tschüss' } },
    { id: 'inf-a11-01-freut-mich', icon: 'Smile', de: 'Freut mich!', pos: 'phrase', ru: 'очень приятно!', example: { de: 'Ich bin Sophie. – Freut mich!', ru: 'Я Софи. — Очень приятно!', cloze: 'Freut mich' } },
    { id: 'inf-a11-01-heissen', icon: 'MessageCircle', de: 'heißen', pos: 'verb', ru: 'зваться', forms: 'er heißt · hat geheißen', note: 'Ich heiße … — меня зовут …', example: { de: 'Wie heißt du?', ru: 'Как тебя зовут?', cloze: 'heißt' } },
    { id: 'inf-a11-01-name', icon: 'IdCard', de: 'Name', pos: 'noun', article: 'der', plural: 'Namen', ru: 'имя; фамилия', note: 'Vorname — имя, Nachname — фамилия.', example: { de: 'Mein Name ist Kovalenko.', ru: 'Моя фамилия Коваленко.', cloze: 'Name' } },
    { id: 'inf-a11-01-kommen', icon: 'Plane', de: 'kommen', pos: 'verb', ru: 'приходить; (kommen aus) быть родом из', forms: 'er kommt · ist gekommen', note: 'Woher kommst du? — Откуда ты?', example: { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', cloze: 'komme' } },
    { id: 'inf-a11-01-wohnen', icon: 'House', de: 'wohnen', pos: 'verb', ru: 'жить, проживать', forms: 'er wohnt · hat gewohnt', example: { de: 'Ich wohne in Berlin.', ru: 'Я живу в Берлине.', cloze: 'wohne' } },
    { id: 'inf-a11-01-arbeiten', icon: 'Laptop', de: 'arbeiten', pos: 'verb', ru: 'работать', forms: 'er arbeitet · hat gearbeitet', example: { de: 'Ich arbeite bei Datenwerk.', ru: 'Я работаю в «Датенверк».', cloze: 'arbeite' } },
    { id: 'inf-a11-01-sprechen', icon: 'MessagesSquare', de: 'sprechen', pos: 'verb', ru: 'говорить', forms: 'er spricht · hat gesprochen', note: 'du sprichst, er spricht — меняется гласная.', example: { de: 'Sprichst du Englisch?', ru: 'Ты говоришь по-английски?', cloze: 'Sprichst' } },
    { id: 'inf-a11-01-sprache', icon: 'Languages', de: 'Sprache', pos: 'noun', article: 'die', plural: 'Sprachen', ru: 'язык (речь)', example: { de: 'Deutsch ist eine schwere Sprache.', ru: 'Немецкий — трудный язык.', cloze: 'Sprache' } },
    { id: 'inf-a11-01-land', icon: 'Globe', de: 'Land', pos: 'noun', article: 'das', plural: 'Länder', ru: 'страна', example: { de: 'Aus welchem Land kommst du?', ru: 'Из какой ты страны?', cloze: 'Land' } },
    { id: 'inf-a11-01-kollege', icon: 'User', de: 'Kollege', pos: 'noun', article: 'der', plural: 'Kollegen', ru: 'коллега (мужчина)', example: { de: 'Paul ist mein Kollege.', ru: 'Пауль — мой коллега.', cloze: 'Kollege' } },
    { id: 'inf-a11-01-kollegin', icon: 'UserRound', de: 'Kollegin', pos: 'noun', article: 'die', plural: 'Kolleginnen', ru: 'коллега (женщина)', example: { de: 'Sophie ist meine Kollegin.', ru: 'Софи — моя коллега.', cloze: 'Kollegin' } },
    { id: 'inf-a11-01-team', icon: 'Users', de: 'Team', pos: 'noun', article: 'das', plural: 'Teams', ru: 'команда', example: { de: 'Unser Team hat fünf Leute.', ru: 'В нашей команде пять человек.', cloze: 'Team' } },
    { id: 'inf-a11-01-neu', icon: 'Sparkles', de: 'neu', pos: 'adj', ru: 'новый', example: { de: 'Ich bin neu hier.', ru: 'Я здесь новенький.', cloze: 'neu' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der erste Tag',
      de: `Heute ist Andrij neu im Büro. Eine Frau kommt: „Guten Morgen! Ich bin Lena. Ich bin die Teamleiterin.“
„Guten Morgen, Lena! Ich heiße Andrij. Mein Name ist Kovalenko.“ – „Freut mich! Woher kommst du?“ – „Ich komme aus der Ukraine, aus Charkiw. Jetzt wohne ich in Berlin.“`,
      ru: `Сегодня Андрей новенький в офисе. Подходит женщина: «Доброе утро! Я Лена. Я руководитель команды».
«Доброе утро, Лена! Меня зовут Андрей. Моя фамилия Коваленко». — «Очень приятно! Откуда ты?» — «Я из Украины, из Харькова. Сейчас я живу в Берлине».`,
      gloss: { kommst: '(ты) приходишь; (woher kommst du) откуда ты', andrij: 'Андрей (имя)', lena: 'Лена (имя)', teamleiterin: 'руководительница команды', kovalenko: 'Коваленко (фамилия)', ukraine: 'Украина', charkiw: 'Харьков', berlin: 'Берлин', kundin: 'клиентка', andrijs: 'Андрея (чей?)', polen: 'Польша', wien: 'Вена',},
      questions: [
        { q: 'Wer ist Lena?', ru: 'Кто такая Лена?', options: ['Die Teamleiterin', 'Eine Kundin', 'Andrijs Schwester'], answer: 'Die Teamleiterin' },
        { q: 'Woher kommt Andrij?', ru: 'Откуда Андрей?', options: ['Aus der Ukraine', 'Aus Berlin', 'Aus Polen'], answer: 'Aus der Ukraine' },
        { q: 'Wo wohnt Andrij jetzt?', ru: 'Где сейчас живёт Андрей?', options: ['In Berlin', 'In Charkiw', 'In Wien'], answer: 'In Berlin' },
      ],
      translate: [
        { de: 'Ich heiße Andrij.', ru: 'Меня зовут Андрей.', wrongRu: ['Я Андрей из Берлина.', 'Его зовут Андрей.'] },
        { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', wrongRu: ['Я живу в Украине.', 'Я еду в Украину.'] },
        { de: 'Ich wohne in Berlin.', ru: 'Я живу в Берлине.', wrongRu: ['Я работаю в Берлине.', 'Я из Берлина.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Team',
      de: `Lena zeigt Andrij das Team. „Das ist Paul, unser Kollege aus dem IT-Support. Und das ist Sophie. Sie arbeitet auch als Entwicklerin.“
Sophie fragt: „Sprichst du Deutsch?“ – „Ja, ein bisschen. Ich spreche auch Englisch und Ukrainisch.“ – „Super! Im Team sprechen wir Deutsch und Englisch.“ Am Abend sagt Andrij: „Tschüss, bis morgen!“`,
      ru: `Лена показывает Андрею команду. «Это Пауль, наш коллега из IT-поддержки. А это Софи. Она тоже работает разработчицей».
Софи спрашивает: «Ты говоришь по-немецки?» — «Да, немного. Ещё я говорю по-английски и по-украински». — «Отлично! В команде мы говорим по-немецки и по-английски». Вечером Андрей говорит: «Пока, до завтра!»`,
      gloss: { ukrainisch: 'украинский язык', verkauf: 'отдел продаж, продажа', französisch: 'французский язык', lena: 'Лена (имя)', andrij: 'Андрей (имя)', paul: 'Пауль (имя)', 'it-support': 'IT-поддержка', sophie: 'Софи (имя)', entwicklerin: 'разработчица', deutsch: 'немецкий язык', bisschen: 'немного (ein bisschen)', englisch: 'английский язык', super: 'супер, отличный',},
      questions: [
        { q: 'Wo arbeitet Paul?', ru: 'Где работает Пауль?', options: ['Im IT-Support', 'In der Küche', 'Im Verkauf'], answer: 'Im IT-Support' },
        { q: 'Welche Sprachen spricht Andrij?', ru: 'На каких языках говорит Андрей?', options: ['Deutsch, Englisch und Ukrainisch', 'Nur Ukrainisch', 'Französisch'], answer: 'Deutsch, Englisch und Ukrainisch' },
        { q: 'Was sagt Andrij am Abend?', ru: 'Что Андрей говорит вечером?', options: ['Tschüss, bis morgen!', 'Guten Morgen!', 'Freut mich!'], answer: 'Tschüss, bis morgen!' },
      ],
      translate: [
        { de: 'Das ist mein Kollege.', ru: 'Это мой коллега.', wrongRu: ['Это моя коллега.', 'Это мой начальник.'] },
        { de: 'Sprichst du Deutsch?', ru: 'Ты говоришь по-немецки?', wrongRu: ['Ты учишь немецкий?', 'Он говорит по-немецки?'] },
        { de: 'Im Team sprechen wir Englisch.', ru: 'В команде мы говорим по-английски.', wrongRu: ['В команде мы учим английский.', 'В команде никто не говорит по-английски.'] },
      ],
    },
  ],
};
