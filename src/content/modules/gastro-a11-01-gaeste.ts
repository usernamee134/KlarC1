import type { Module } from '../types.ts';

// A1.1 gastro 01: first day in the restaurant, greeting guests (lesson 0); free / occupied tables, seats (lesson 1).

export const module: Module = {
  id: 'gastro-a11-01-gaeste', sphere: 'gastro', level: 'A1.1',
  title: 'Gäste begrüßen', subtitle: 'Первый день в ресторане: поздороваться с гостями и проводить их к столу.',
  words: [
    { id: 'gas-a11-01-gast', icon: 'Users', imageQuery: 'restaurant guests at table', de: 'Gast', pos: 'noun', article: 'der', plural: 'Gäste', ru: 'гость', note: 'Мн. ч. die Gäste. Гости ресторана и отеля — тоже Gäste.', collocation: { de: 'Gäste begrüßen', ru: 'приветствовать гостей' }, example: { de: 'Heute kommen viele Gäste.', ru: 'Сегодня придёт много гостей.', cloze: 'Gäste' } },
    { id: 'gas-a11-01-restaurant', icon: 'Store', imageQuery: 'restaurant interior', de: 'Restaurant', pos: 'noun', article: 'das', plural: 'Restaurants', ru: 'ресторан', note: 'Произносится по-французски: [rɛstoˈrɑ̃ː].', collocation: { de: 'im Restaurant arbeiten', ru: 'работать в ресторане' }, example: { de: 'Oksana arbeitet im Restaurant.', ru: 'Оксана работает в ресторане.', cloze: 'Restaurant' } },
    { id: 'gas-a11-01-kellner', icon: 'ConciergeBell', imageQuery: 'waiter', de: 'Kellner', pos: 'noun', article: 'der', plural: 'Kellner', ru: 'официант', note: 'die Kellnerin — официантка. В вакансиях часто: Servicekraft.', example: { de: 'Mehmet ist Kellner.', ru: 'Мехмет — официант.', cloze: 'Kellner' } },
    { id: 'gas-a11-01-servicekraft', icon: 'UserRound', de: 'Servicekraft', pos: 'noun', article: 'die', plural: 'Servicekräfte', ru: 'сотрудник(-ца) зала, официант(ка)', parts: ['Service', 'kraft'], note: 'Нейтральное слово из вакансий: Servicekraft (m/w/d) gesucht.', example: { de: 'Ich bin die neue Servicekraft.', ru: 'Я новая официантка.', cloze: 'Servicekraft' } },
    { id: 'gas-a11-01-tisch', icon: 'Table', imageQuery: 'restaurant table set', de: 'Tisch', pos: 'noun', article: 'der', plural: 'Tische', ru: 'стол, столик', collocation: { de: 'einen Tisch für zwei', ru: 'столик на двоих' }, example: { de: 'Der Tisch am Fenster ist schön.', ru: 'Столик у окна красивый.', cloze: 'Tisch' } },
    { id: 'gas-a11-01-platz', icon: 'Armchair', de: 'Platz', pos: 'noun', article: 'der', plural: 'Plätze', ru: 'место', note: 'Platz nehmen — садиться. Nehmen Sie Platz! — Присаживайтесь!', collocation: { de: 'Platz nehmen', ru: 'садиться, занимать место' }, example: { de: 'Bitte nehmen Sie Platz.', ru: 'Пожалуйста, присаживайтесь.', cloze: 'Platz' } },
    { id: 'gas-a11-01-begruessen', icon: 'Hand', de: 'begrüßen', pos: 'verb', ru: 'приветствовать, здороваться', forms: 'er begrüßt · hat begrüßt', example: { de: 'Oksana begrüßt die Gäste.', ru: 'Оксана приветствует гостей.', cloze: 'begrüßt' } },
    { id: 'gas-a11-01-willkommen', icon: 'PartyPopper', de: 'herzlich willkommen', pos: 'phrase', ru: 'добро пожаловать', note: 'Herzlich willkommen im Restaurant Lindenhof!', example: { de: 'Herzlich willkommen im Lindenhof!', ru: 'Добро пожаловать в «Линденхоф»!', cloze: 'willkommen' } },

    { id: 'gas-a11-01-speisekarte', icon: 'BookOpen', imageQuery: 'restaurant menu card', de: 'Speisekarte', pos: 'noun', article: 'die', plural: 'Speisekarten', ru: 'меню', parts: ['Speise', 'karte'], note: 'Не путать: das Menü — комплексный обед из нескольких блюд.', collocation: { de: 'die Speisekarte bringen', ru: 'принести меню' }, example: { de: 'Hier ist die Speisekarte.', ru: 'Вот меню.', cloze: 'Speisekarte' } },
    { id: 'gas-a11-01-frei', icon: 'CircleCheck', de: 'frei', pos: 'adj', ru: 'свободный', note: 'Ist der Tisch frei? — Этот столик свободен?', example: { de: 'Ist der Tisch noch frei?', ru: 'Столик ещё свободен?', cloze: 'frei' } },
    { id: 'gas-a11-01-besetzt', icon: 'CircleX', de: 'besetzt', pos: 'adj', ru: 'занятый', example: { de: 'Der Tisch ist leider besetzt.', ru: 'Столик, к сожалению, занят.', cloze: 'besetzt' } },
    { id: 'gas-a11-01-person', icon: 'User', de: 'Person', pos: 'noun', article: 'die', plural: 'Personen', ru: 'человек, персона', note: 'Für wie viele Personen? — На сколько человек?', collocation: { de: 'für zwei Personen', ru: 'на двух человек' }, example: { de: 'Für wie viele Personen?', ru: 'На сколько человек?', cloze: 'Personen' } },
    { id: 'gas-a11-01-fenster', icon: 'AppWindow', imageQuery: 'restaurant window table', de: 'Fenster', pos: 'noun', article: 'das', plural: 'Fenster', ru: 'окно', collocation: { de: 'am Fenster', ru: 'у окна' }, example: { de: 'Wir möchten am Fenster sitzen.', ru: 'Мы хотим сесть у окна.', cloze: 'Fenster' } },
    { id: 'gas-a11-01-kollege', icon: 'Handshake', de: 'Kollege', pos: 'noun', article: 'der', plural: 'Kollegen', ru: 'коллега', note: 'die Kollegin — коллега (женщина).', example: { de: 'Das ist mein Kollege Mehmet.', ru: 'Это мой коллега Мехмет.', cloze: 'Kollege' } },
    { id: 'gas-a11-01-moment', icon: 'Hourglass', de: 'Moment', pos: 'noun', article: 'der', plural: 'Momente', ru: 'момент, минутка', note: 'Einen Moment, bitte! — Минутку, пожалуйста!', collocation: { de: 'Einen Moment, bitte!', ru: 'Минутку, пожалуйста!' }, example: { de: 'Einen Moment, bitte, ich komme gleich.', ru: 'Минутку, пожалуйста, я сейчас подойду.', cloze: 'Moment' } },
    { id: 'gas-a11-01-appetit', icon: 'Utensils', de: 'guten Appetit', pos: 'phrase', ru: 'приятного аппетита', note: 'Официант говорит, когда приносит блюдо. Ответ: Danke!', example: { de: 'Hier ist Ihre Suppe. Guten Appetit!', ru: 'Вот ваш суп. Приятного аппетита!', cloze: 'Appetit' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der erste Tag',
      de: `Oksana kommt aus Lwiw. Sie wohnt in Hamburg. Heute ist ihr erster Tag im Restaurant Lindenhof. Sie ist die neue Servicekraft.

Frau Albers ist die Chefin. Sie sagt: „Herzlich willkommen, Oksana! Das ist Mehmet. Er ist Kellner.“ Mehmet sagt: „Hallo, Oksana! Ich bin dein Kollege.“

Um zwölf Uhr kommen die Gäste. Mehmet begrüßt die Gäste: „Guten Tag! Herzlich willkommen!“ Dann bringt er die Speisekarte. Oksana hört gut zu.`,
      ru: `Оксана из Львова. Она живёт в Гамбурге. Сегодня её первый день в ресторане «Линденхоф». Она новая официантка.

Госпожа Альберс — начальница. Она говорит: «Добро пожаловать, Оксана! Это Мехмет. Он официант». Мехмет говорит: «Привет, Оксана! Я твой коллега».

В двенадцать часов приходят гости. Мехмет приветствует гостей: «Добрый день! Добро пожаловать!» Потом он приносит меню. Оксана внимательно слушает.`,
      gloss: { oksana: 'Оксана (имя)', lwiw: 'Львов', hamburg: 'Гамбург', lindenhof: 'Линденхоф (название)', albers: 'Альберс (фамилия)', mehmet: 'Мехмет (имя)', frau: 'госпожа', chefin: 'начальница', wohnt: 'живёт', heute: 'сегодня', erster: 'первый', neue: 'новая', sagt: 'говорит', hallo: 'привет', zwölf: 'двенадцать', uhr: 'час(ов)', kommen: 'приходят', guten: 'добрый', tag: 'день', dann: 'потом', bringt: 'приносит', hört: 'слушает', zu: '(zuhören) слушать', gut: 'хорошо', wer: 'кто', was: 'что', wann: 'когда', woher: 'откуда', kiew: 'Киев' },
      questions: [
        { q: 'Woher kommt Oksana?', ru: 'Откуда Оксана?', options: ['Aus Lwiw', 'Aus Hamburg', 'Aus Kiew'], answer: 'Aus Lwiw' },
        { q: 'Wer ist die Chefin?', ru: 'Кто начальница?', options: ['Frau Albers', 'Oksana', 'Mehmet'], answer: 'Frau Albers' },
        { q: 'Was bringt Mehmet?', ru: 'Что приносит Мехмет?', options: ['Die Speisekarte', 'Die Suppe', 'Den Tisch'], answer: 'Die Speisekarte' },
      ],
      translate: [
        { de: 'Ich bin die neue Servicekraft.', ru: 'Я новая официантка.', wrongRu: ['Я новая начальница.', 'Я старая официантка.'] },
        { de: 'Herzlich willkommen im Restaurant!', ru: 'Добро пожаловать в ресторан!', wrongRu: ['До свидания, ресторан!', 'Добро пожаловать в отель!'] },
        { de: 'Mehmet begrüßt die Gäste.', ru: 'Мехмет приветствует гостей.', wrongRu: ['Мехмет провожает гостей.', 'Гости приветствуют Мехмета.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Tisch für zwei',
      de: `Ein Mann und eine Frau kommen ins Restaurant. Oksana sagt: „Guten Tag! Für wie viele Personen?“ Der Mann sagt: „Für zwei Personen, bitte. Ist der Tisch am Fenster frei?“

Oksana sieht: Der Tisch am Fenster ist leider besetzt. Sie sagt: „Einen Moment, bitte.“ Dann sagt sie: „Der Tisch hier ist frei. Bitte nehmen Sie Platz.“

Sie bringt die Speisekarte. Später bringt Mehmet zwei Suppen. Er sagt: „Guten Appetit!“ Die Gäste sagen: „Danke!“`,
      ru: `В ресторан заходят мужчина и женщина. Оксана говорит: «Добрый день! На сколько человек?» Мужчина говорит: «На двоих, пожалуйста. Столик у окна свободен?»

Оксана видит: столик у окна, к сожалению, занят. Она говорит: «Минутку, пожалуйста». Потом она говорит: «Вот этот столик свободен. Пожалуйста, присаживайтесь».

Она приносит меню. Позже Мехмет приносит два супа. Он говорит: «Приятного аппетита!» Гости говорят: «Спасибо!»`,
      gloss: { oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', mann: 'мужчина', frau: 'женщина', kommen: 'приходят', ins: 'в (in + das)', sagt: 'говорит', sagen: 'говорят', guten: 'добрый', tag: 'день', wie: 'как', viele: 'много', zwei: 'два', bitte: 'пожалуйста', am: 'у, на (an + dem)', sieht: 'видит', leider: 'к сожалению', dann: 'потом', hier: 'здесь, тут', nehmen: 'берите (Platz nehmen — садиться)', bringt: 'приносит', später: 'позже', suppen: 'супы', danke: 'спасибо', wo: 'где', drei: 'три', was: 'что' },
      questions: [
        { q: 'Für wie viele Personen ist der Tisch?', ru: 'На сколько человек столик?', options: ['Für zwei Personen', 'Für drei Personen', 'Für eine Person'], answer: 'Für zwei Personen' },
        { q: 'Wie ist der Tisch am Fenster?', ru: 'Какой столик у окна?', options: ['Besetzt', 'Frei', 'Neu'], answer: 'Besetzt' },
        { q: 'Was sagt Mehmet?', ru: 'Что говорит Мехмет?', options: ['Guten Appetit!', 'Einen Moment, bitte!', 'Herzlich willkommen!'], answer: 'Guten Appetit!' },
      ],
      translate: [
        { de: 'Für wie viele Personen?', ru: 'На сколько человек?', wrongRu: ['На какое время?', 'Сколько стоит?'] },
        { de: 'Der Tisch am Fenster ist besetzt.', ru: 'Столик у окна занят.', wrongRu: ['Столик у окна свободен.', 'Столик у двери занят.'] },
        { de: 'Bitte nehmen Sie Platz.', ru: 'Пожалуйста, присаживайтесь.', wrongRu: ['Пожалуйста, подождите.', 'Пожалуйста, уходите.'] },
      ],
    },
  ],
};
