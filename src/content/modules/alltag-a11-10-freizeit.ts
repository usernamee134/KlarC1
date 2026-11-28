import type { Module } from '../types.ts';

// A1.1 alltag 10: free time — hobbies, sport, music (lesson 0); park, friends, bike, cooking together (lesson 1).

export const module: Module = {
  id: 'alltag-a11-10-freizeit', sphere: 'alltag', level: 'A1.1',
  title: 'Freizeit', subtitle: 'Свободное время: хобби, спорт, музыка, кино, парк, друзья и велосипед.',
  words: [
    { id: 'all-a11-10-freizeit', icon: 'Smile', de: 'Freizeit', pos: 'noun', article: 'die', ru: 'свободное время', parts: ['Frei', 'zeit'], example: { de: 'Was machst du in deiner Freizeit?', ru: 'Что ты делаешь в свободное время?', cloze: 'Freizeit' } },
    { id: 'all-a11-10-hobby', icon: 'Palette', de: 'Hobby', pos: 'noun', article: 'das', plural: 'Hobbys', ru: 'хобби', example: { de: 'Mein Hobby ist Fußball.', ru: 'Моё хобби — футбол.', cloze: 'Hobby' } },
    { id: 'all-a11-10-sport', icon: 'Dumbbell', de: 'Sport', pos: 'noun', article: 'der', ru: 'спорт', note: 'Sport machen — заниматься спортом.', example: { de: 'Ich mache zweimal pro Woche Sport.', ru: 'Я занимаюсь спортом два раза в неделю.', cloze: 'Sport' } },
    { id: 'all-a11-10-fussball', icon: 'Volleyball', imageQuery: 'football kids', de: 'Fußball', pos: 'noun', article: 'der', ru: 'футбол; футбольный мяч', example: { de: 'Maksym spielt gern Fußball.', ru: 'Максим любит играть в футбол.', cloze: 'Fußball' } },
    { id: 'all-a11-10-schwimmen', icon: 'Waves', de: 'schwimmen', pos: 'verb', ru: 'плавать', forms: 'er schwimmt · ist geschwommen', example: { de: 'Im Sommer schwimmen wir in der Alten Donau.', ru: 'Летом мы плаваем в Старом Дунае.', cloze: 'schwimmen' } },
    { id: 'all-a11-10-lesen', icon: 'BookOpen', de: 'lesen', pos: 'verb', ru: 'читать', forms: 'er liest · hat gelesen', note: 'du liest, er liest.', example: { de: 'Lena liest gern Bücher.', ru: 'Лена любит читать книги.', cloze: 'liest' } },
    { id: 'all-a11-10-musik', icon: 'Music', de: 'Musik', pos: 'noun', article: 'die', ru: 'музыка', example: { de: 'Dmytro hört gern ukrainische Musik.', ru: 'Дмитро любит слушать украинскую музыку.', cloze: 'Musik' } },
    { id: 'all-a11-10-kino', icon: 'Clapperboard', de: 'Kino', pos: 'noun', article: 'das', plural: 'Kinos', ru: 'кино(театр)', example: { de: 'Am Samstag gehen wir ins Kino.', ru: 'В субботу мы идём в кино.', cloze: 'Kino' } },

    { id: 'all-a11-10-park', icon: 'Trees', imageQuery: 'city park', de: 'Park', pos: 'noun', article: 'der', plural: 'Parks', ru: 'парк', example: { de: 'Der Park ist ganz in der Nähe.', ru: 'Парк совсем рядом.', cloze: 'Park' } },
    { id: 'all-a11-10-spazieren-gehen', icon: 'Footprints', de: 'spazieren gehen', pos: 'phrase', ru: 'гулять', note: 'Ich gehe spazieren. — Я гуляю.', example: { de: 'Am Sonntag gehen wir spazieren.', ru: 'В воскресенье мы гуляем.', cloze: 'spazieren' } },
    { id: 'all-a11-10-freund', icon: 'Users', de: 'Freund', pos: 'noun', article: 'der', plural: 'Freunde', ru: 'друг; парень', note: 'Подруга — die Freundin. mein Freund — иногда «мой парень».', example: { de: 'Das ist mein Freund Taras.', ru: 'Это мой друг Тарас.', cloze: 'Freund' } },
    { id: 'all-a11-10-treffen', icon: 'Handshake', de: 'treffen', pos: 'verb', ru: 'встречать; (sich treffen) встречаться', forms: 'er trifft · hat getroffen', note: 'du triffst, er trifft.', example: { de: 'Wir treffen uns um drei im Park.', ru: 'Мы встречаемся в три в парке.', cloze: 'treffen' } },
    { id: 'all-a11-10-gern', icon: 'Heart', de: 'gern', pos: 'adv', ru: 'охотно; (с глаголом) любить делать', note: 'Ich lese gern. — Я люблю читать.', example: { de: 'Ich koche gern.', ru: 'Я люблю готовить.', cloze: 'gern' } },
    { id: 'all-a11-10-fahrrad', icon: 'Bike', imageQuery: 'bicycle', de: 'Fahrrad', pos: 'noun', article: 'das', plural: 'Fahrräder', ru: 'велосипед', note: 'Разговорно: das Rad.', example: { de: 'Ich fahre mit dem Fahrrad zum Kurs.', ru: 'Я езжу на курс на велосипеде.', cloze: 'Fahrrad' } },
    { id: 'all-a11-10-kochen', icon: 'CookingPot', de: 'kochen', pos: 'verb', ru: 'готовить (еду); варить', forms: 'er kocht · hat gekocht', example: { de: 'Am Abend kochen wir zusammen.', ru: 'Вечером мы готовим вместе.', cloze: 'kochen' } },
    { id: 'all-a11-10-spielen', icon: 'Gamepad2', de: 'spielen', pos: 'verb', ru: 'играть', forms: 'er spielt · hat gespielt', example: { de: 'Die Kinder spielen im Park.', ru: 'Дети играют в парке.', cloze: 'spielen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Was machst du gern?',
      de: `In der Freizeit macht Dmytro viel Sport. Sein Hobby ist Fußball. Jeden Mittwoch spielt er mit Studenten im Augarten.

Lena geht lieber schwimmen. Im Winter schwimmt sie im Hallenbad, im Sommer in der Alten Donau. Am Abend liest sie gern Bücher.

Beide hören gern Musik. Am Freitag gehen sie zusammen ins Kino. Der Film ist auf Deutsch, und Dmytro versteht nicht alles. „Aber die Musik war super“, sagt er.`,
      ru: `В свободное время Дмитро много занимается спортом. Его хобби — футбол. Каждую среду он играет со студентами в Аугартене.

Лена больше любит плавать. Зимой она плавает в крытом бассейне, летом — в Старом Дунае. По вечерам она любит читать книги.

Оба любят слушать музыку. В пятницу они вместе идут в кино. Фильм на немецком, и Дмитро понимает не всё. «Но музыка была супер», — говорит он.`,
      gloss: { dmytros: "Дмитро (чей? — Дмитро)", machst: 'делаешь', gern: 'охотно, с удовольствием', dmytro: 'Дмитро (имя)', viel: 'много', mittwoch: 'среда', spielt: 'играет', studenten: 'студентами', augarten: 'Аугартен (парк в Вене)', lena: 'Лена (имя)', geht: 'идёт', lieber: 'охотнее', winter: 'зима', schwimmt: 'плавает', hallenbad: 'крытый бассейн', sommer: 'лето', alten: 'Старом (Alte Donau — Старый Дунай)', donau: 'Дунай', abend: 'вечер', liest: 'читает', bücher: 'книги', beide: 'оба', hören: 'слушают', freitag: 'пятница', gehen: 'идут', zusammen: 'вместе', film: 'фильм', deutsch: 'немецкий', versteht: 'понимает', alles: 'всё', aber: 'но', war: 'была', super: 'супер', sagt: 'говорит' },
      questions: [
        { q: 'Was ist Dmytros Hobby?', ru: 'Какое хобби у Дмитро?', options: ['Fußball', 'Schwimmen', 'Lesen'], answer: 'Fußball' },
        { q: 'Wo schwimmt Lena im Sommer?', ru: 'Где Лена плавает летом?', options: ['In der Alten Donau', 'Im Hallenbad', 'Im Augarten'], answer: 'In der Alten Donau' },
        { q: 'Was machen beide am Freitag?', ru: 'Что они оба делают в пятницу?', options: ['Sie gehen ins Kino.', 'Sie spielen Fußball.', 'Sie lesen Bücher.'], answer: 'Sie gehen ins Kino.' },
      ],
      translate: [
        { de: 'Sein Hobby ist Fußball.', ru: 'Его хобби — футбол.', wrongRu: ['Его хобби — плавание.', 'Он не любит футбол.'] },
        { de: 'Lena liest gern Bücher.', ru: 'Лена любит читать книги.', wrongRu: ['Лена не любит читать.', 'Лена любит писать книги.'] },
        { de: 'Am Freitag gehen sie ins Kino.', ru: 'В пятницу они идут в кино.', wrongRu: ['В субботу они идут в кино.', 'В пятницу они смотрят телевизор.'] },
      ],
    },
    {
      lesson: 1, title: 'Sonntag im Prater',
      de: `Am Sonntag treffen sich Dmytro und Anna im Prater. Der Prater ist ein großer Park in Wien. Dmytro fährt mit dem Fahrrad hin, Anna kommt mit der U-Bahn.

Zuerst gehen sie spazieren. Kinder spielen auf der Wiese, und viele Leute machen ein Picknick. Dann fahren sie mit dem Riesenrad.

Am Abend kocht Dmytro für seine Freunde Wareniki. Anna, Lena und Taras essen alles auf. „Du kochst sehr gern, oder?“, fragt Anna. – „Ja, und ich esse noch lieber!“`,
      ru: `В воскресенье Дмитро и Анна встречаются в Пратере. Пратер — большой парк в Вене. Дмитро едет туда на велосипеде, Анна приезжает на метро.

Сначала они гуляют. Дети играют на лужайке, и многие устраивают пикник. Потом они катаются на колесе обозрения.

Вечером Дмитро готовит для друзей вареники. Анна, Лена и Тарас съедают всё. «Ты очень любишь готовить, да?» — спрашивает Анна. — «Да, а есть я люблю ещё больше!»`,
      gloss: { 'u-bahn-station': "станция метро", borschtsch: "борщ", pizza: "пицца", sonntag: 'воскресенье', prater: 'Пратер (парк в Вене)', dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', großer: 'большой', wien: 'Вена', hin: 'туда', kommt: 'приезжает', zuerst: 'сначала', gehen: 'идут', kinder: 'дети', wiese: 'лужайка, луг', viele: 'многие', leute: 'люди', machen: 'делают, устраивают', picknick: 'пикник', dann: 'потом', riesenrad: 'колесо обозрения', abend: 'вечер', kocht: 'готовит', seine: 'своих', freunde: 'друзья', wareniki: 'вареники', lena: 'Лена (имя)', taras: 'Тарас (имя)', essen: '(essen auf) съедают', alles: 'всё', auf: '(aufessen) съесть всё', kochst: 'готовишь', oder: 'или; (в конце вопроса) да?', fragt: 'спрашивает', esse: 'ем', noch: 'ещё', lieber: 'охотнее' },
      questions: [
        { q: 'Was ist der Prater?', ru: 'Что такое Пратер?', options: ['Ein großer Park', 'Ein Kino', 'Eine U-Bahn-Station'], answer: 'Ein großer Park' },
        { q: 'Wie kommt Dmytro in den Prater?', ru: 'Как Дмитро добирается до Пратера?', options: ['Mit dem Fahrrad', 'Mit der U-Bahn', 'Mit dem Bus'], answer: 'Mit dem Fahrrad' },
        { q: 'Was kocht Dmytro am Abend?', ru: 'Что Дмитро готовит вечером?', options: ['Wareniki', 'Borschtsch', 'Eine Pizza'], answer: 'Wareniki' },
      ],
      translate: [
        { de: 'Sie treffen sich im Park.', ru: 'Они встречаются в парке.', wrongRu: ['Они гуляют в парке.', 'Они встречаются в кафе.'] },
        { de: 'Zuerst gehen sie spazieren.', ru: 'Сначала они гуляют.', wrongRu: ['Потом они гуляют.', 'Сначала они едят.'] },
        { de: 'Du kochst sehr gern, oder?', ru: 'Ты очень любишь готовить, да?', wrongRu: ['Ты совсем не любишь готовить?', 'Ты очень любишь есть, да?'] },
      ],
    },
  ],
};
