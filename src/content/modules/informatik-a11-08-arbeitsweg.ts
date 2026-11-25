import type { Module } from '../types.ts';
// A1.1 IT 08: the way to work — transport (lesson 0); a delay (lesson 1).
export const module: Module = {
  id: 'informatik-a11-08-arbeitsweg', sphere: 'informatik', level: 'A1.1',
  title: 'Der Weg zur Arbeit', subtitle: 'Дорога на работу: автобус, метро, велосипед, остановка, билет и опоздание.',
  words: [
    { id: 'inf-a11-08-weg', icon: 'Route', de: 'Weg', pos: 'noun', article: 'der', plural: 'Wege', ru: 'путь, дорога', note: 'der Weg zur Arbeit — дорога на работу.', example: { de: 'Der Weg zur Arbeit ist kurz.', ru: 'Дорога на работу короткая.', cloze: 'Weg' } },
    { id: 'inf-a11-08-bus', icon: 'Bus', de: 'Bus', pos: 'noun', article: 'der', plural: 'Busse', ru: 'автобус', example: { de: 'Ich fahre mit dem Bus.', ru: 'Я езжу на автобусе.', cloze: 'Bus' } },
    { id: 'inf-a11-08-bahn', icon: 'TrainFront', de: 'Bahn', pos: 'noun', article: 'die', plural: 'Bahnen', ru: 'поезд, электричка; железная дорога', note: 'S-Bahn — городская электричка.', example: { de: 'Die Bahn kommt gleich.', ru: 'Поезд сейчас придёт.', cloze: 'Bahn' } },
    { id: 'inf-a11-08-u-bahn', icon: 'TramFront', de: 'U-Bahn', pos: 'noun', article: 'die', plural: 'U-Bahnen', ru: 'метро', example: { de: 'Die U-Bahn ist schnell.', ru: 'Метро быстрое.', cloze: 'U-Bahn' } },
    { id: 'inf-a11-08-fahrrad', icon: 'Bike', de: 'Fahrrad', pos: 'noun', article: 'das', plural: 'Fahrräder', ru: 'велосипед', note: 'mit dem Fahrrad fahren — ехать на велосипеде.', example: { de: 'Sophie fährt mit dem Fahrrad.', ru: 'Софи ездит на велосипеде.', cloze: 'Fahrrad' } },
    { id: 'inf-a11-08-auto', icon: 'Car', de: 'Auto', pos: 'noun', article: 'das', plural: 'Autos', ru: 'машина, автомобиль', example: { de: 'Ich habe kein Auto.', ru: 'У меня нет машины.', cloze: 'Auto' } },
    { id: 'inf-a11-08-zu-fuss', icon: 'Footprints', de: 'zu Fuß', pos: 'phrase', ru: 'пешком', example: { de: 'Paul geht zu Fuß.', ru: 'Пауль ходит пешком.', cloze: 'zu Fuß' } },
    { id: 'inf-a11-08-haltestelle', icon: 'Signpost', de: 'Haltestelle', pos: 'noun', article: 'die', plural: 'Haltestellen', ru: 'остановка', parts: ['Halte', 'stelle'], example: { de: 'Die Haltestelle ist vor dem Büro.', ru: 'Остановка перед офисом.', cloze: 'Haltestelle' } },
    { id: 'inf-a11-08-ticket', icon: 'Ticket', de: 'Ticket', pos: 'noun', article: 'das', plural: 'Tickets', ru: 'билет', note: 'Официально: die Fahrkarte.', example: { de: 'Hast du ein Ticket?', ru: 'У тебя есть билет?', cloze: 'Ticket' } },
    { id: 'inf-a11-08-fahren', icon: 'Navigation', de: 'fahren', pos: 'verb', ru: 'ехать, ездить', forms: 'er fährt · ist gefahren', note: 'du fährst, er fährt.', example: { de: 'Ich fahre mit der U-Bahn.', ru: 'Я езжу на метро.', cloze: 'fahre' } },
    { id: 'inf-a11-08-ankommen', icon: 'MapPinCheck', de: 'ankommen', pos: 'verb', ru: 'прибывать, приезжать', forms: 'er kommt an · ist angekommen', example: { de: 'Ich komme um neun an.', ru: 'Я приезжаю в девять.', cloze: 'an' } },
    { id: 'inf-a11-08-strasse', icon: 'Milestone', de: 'Straße', pos: 'noun', article: 'die', plural: 'Straßen', ru: 'улица', parts: ['Straße'], example: { de: 'Das Büro ist in der Kantstraße.', ru: 'Офис на Кантштрассе.', cloze: 'Kantstraße' } },
    { id: 'inf-a11-08-weit', icon: 'MoveHorizontal', de: 'weit', pos: 'adj', ru: 'далеко, далёкий', example: { de: 'Ist das weit?', ru: 'Это далеко?', cloze: 'weit' } },
    { id: 'inf-a11-08-nah', icon: 'Minimize2', de: 'nah', pos: 'adj', ru: 'близко, близкий', note: 'in der Nähe — поблизости.', example: { de: 'Das Büro ist ganz nah.', ru: 'Офис совсем близко.', cloze: 'nah' } },
    { id: 'inf-a11-08-verspaetung', icon: 'AlarmClockOff', de: 'Verspätung', pos: 'noun', article: 'die', plural: 'Verspätungen', ru: 'опоздание, задержка', note: 'Die Bahn hat Verspätung. — Поезд опаздывает.', example: { de: 'Der Bus hat zehn Minuten Verspätung.', ru: 'Автобус опаздывает на десять минут.', cloze: 'Verspätung' } },
    { id: 'inf-a11-08-kilometer', icon: 'Gauge', de: 'Kilometer', pos: 'noun', article: 'der', plural: 'Kilometer', ru: 'километр', example: { de: 'Es sind fünf Kilometer.', ru: 'Это пять километров.', cloze: 'Kilometer' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Wie kommst du zur Arbeit?',
      de: `Andrij wohnt nicht weit vom Büro, nur fünf Kilometer. Er fährt mit der U-Bahn. Die Haltestelle ist ganz nah. Er hat ein Ticket für den Monat.
Sophie fährt mit dem Fahrrad. Paul wohnt sehr nah, er geht zu Fuß. Lena hat ein Auto, aber sie fährt oft mit der Bahn. „Das ist billig und schnell“, sagt sie.`,
      ru: `Андрей живёт недалеко от офиса, всего в пяти километрах. Он ездит на метро. Остановка совсем близко. У него проездной на месяц.
Софи ездит на велосипеде. Пауль живёт очень близко, он ходит пешком. У Лены есть машина, но она часто ездит на поезде. «Это дёшево и быстро», — говорит она.`,
      gloss: { andrij: 'Андрей (имя)', sophie: 'Софи (имя)', paul: 'Пауль (имя)', lena: 'Лена (имя)',},
      questions: [
        { q: 'Wie fährt Andrij zur Arbeit?', ru: 'Как Андрей добирается до работы?', options: ['Mit der U-Bahn', 'Mit dem Auto', 'Mit dem Fahrrad'], answer: 'Mit der U-Bahn' },
        { q: 'Wer geht zu Fuß?', ru: 'Кто ходит пешком?', options: ['Paul', 'Sophie', 'Lena'], answer: 'Paul' },
        { q: 'Warum fährt Lena mit der Bahn?', ru: 'Почему Лена ездит на поезде?', options: ['Das ist billig und schnell.', 'Sie hat kein Auto.', 'Sie mag kein Fahrrad.'], answer: 'Das ist billig und schnell.' },
      ],
      translate: [
        { de: 'Ich fahre mit der U-Bahn.', ru: 'Я езжу на метро.', wrongRu: ['Я хожу пешком.', 'Я езжу на автобусе.'] },
        { de: 'Die Haltestelle ist ganz nah.', ru: 'Остановка совсем близко.', wrongRu: ['Остановка очень далеко.', 'Офис совсем близко.'] },
        { de: 'Sie fährt mit dem Fahrrad.', ru: 'Она ездит на велосипеде.', wrongRu: ['Она ездит на машине.', 'Он ездит на велосипеде.'] },
      ],
    },
    {
      lesson: 1, title: 'Die U-Bahn hat Verspätung',
      de: `Am Montag steht Andrij an der Haltestelle. Die U-Bahn kommt nicht. Sie hat zwanzig Minuten Verspätung! Das Meeting beginnt um halb zehn.
Andrij schreibt Lena: „Die U-Bahn hat Verspätung. Ich komme um zehn an.“ Lena antwortet: „Kein Problem!“ Dann nimmt Andrij den Bus. Um zehn vor zehn kommt er im Büro an.`,
      ru: `В понедельник Андрей стоит на остановке. Метро не приходит. Оно опаздывает на двадцать минут! Совещание начинается в половине десятого.
Андрей пишет Лене: «Метро опаздывает. Я буду в десять». Лена отвечает: «Без проблем!» Потом Андрей садится на автобус. Без десяти десять он приезжает в офис.`,
      gloss: { andrij: 'Андрей (имя)', lena: 'Лена (имя)', paul: 'Пауль (имя)', sophie: 'Софи (имя)',},
      questions: [
        { q: 'Wie viel Verspätung hat die U-Bahn?', ru: 'На сколько опаздывает метро?', options: ['Zwanzig Minuten', 'Fünf Minuten', 'Eine Stunde'], answer: 'Zwanzig Minuten' },
        { q: 'Wem schreibt Andrij?', ru: 'Кому пишет Андрей?', options: ['Lena', 'Paul', 'Sophie'], answer: 'Lena' },
        { q: 'Wann kommt Andrij im Büro an?', ru: 'Когда Андрей приезжает в офис?', options: ['Um zehn vor zehn', 'Um halb zehn', 'Um elf'], answer: 'Um zehn vor zehn' },
      ],
      translate: [
        { de: 'Die U-Bahn hat Verspätung.', ru: 'Метро опаздывает.', wrongRu: ['Метро приходит вовремя.', 'Автобус опаздывает.'] },
        { de: 'Ich komme um zehn an.', ru: 'Я приеду в десять.', wrongRu: ['Я уезжаю в десять.', 'Я приду в одиннадцать.'] },
        { de: 'Dann nimmt er den Bus.', ru: 'Потом он садится на автобус.', wrongRu: ['Потом он идёт пешком.', 'Потом он ждёт метро.'] },
      ],
    },
  ],
};
