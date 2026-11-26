import type { Module } from '../types.ts';

// A1.1 cyber 06: the smartphone — apps, display, swipe, alarm (lesson 0); battery empty, charging cable, ringtone and volume (lesson 1).

export const module: Module = {
  id: 'cyber-a11-06-smartphone', sphere: 'cyber', level: 'A1.1',
  title: 'Mein Smartphone', subtitle: 'Приложения, экран, будильник, зарядка: всё о смартфоне.',
  words: [
    { id: 'cyb-a11-06-smartphone', icon: 'Smartphone', imageQuery: 'smartphone', de: 'Smartphone', pos: 'noun', article: 'das', plural: 'Smartphones', ru: 'смартфон', note: 'В разговоре чаще das Handy.', example: { de: 'Das Smartphone ist neu.', ru: 'Смартфон новый.', cloze: 'Smartphone' } },
    { id: 'cyb-a11-06-app', icon: 'LayoutGrid', de: 'App', pos: 'noun', article: 'die', plural: 'Apps', ru: 'приложение', example: { de: 'Die App ist gratis.', ru: 'Приложение бесплатное.', cloze: 'App' } },
    { id: 'cyb-a11-06-display', icon: 'Smartphone', de: 'Display', pos: 'noun', article: 'das', plural: 'Displays', ru: 'экран (телефона)', example: { de: 'Das Display ist kaputt.', ru: 'Экран разбит.', cloze: 'Display' } },
    { id: 'cyb-a11-06-wischen', icon: 'Hand', de: 'wischen', pos: 'verb', ru: 'смахивать, провести пальцем; вытирать', forms: 'er wischt · hat gewischt', note: 'nach links wischen — смахнуть влево.', example: { de: 'Wisch nach links!', ru: 'Смахни влево!', cloze: 'Wisch' } },
    { id: 'cyb-a11-06-wecker', icon: 'AlarmClock', de: 'Wecker', pos: 'noun', article: 'der', plural: 'Wecker', ru: 'будильник', note: 'den Wecker stellen — поставить будильник.', collocation: { de: 'den Wecker stellen', ru: 'поставить будильник' }, example: { de: 'Der Wecker klingelt um sieben.', ru: 'Будильник звонит в семь.', cloze: 'Wecker' } },
    { id: 'cyb-a11-06-kalender', icon: 'CalendarDays', de: 'Kalender', pos: 'noun', article: 'der', plural: 'Kalender', ru: 'календарь', example: { de: 'Im Kalender steht: Montag, Uni.', ru: 'В календаре написано: понедельник, университет.', cloze: 'Kalender' } },
    { id: 'cyb-a11-06-galerie', icon: 'Images', de: 'Galerie', pos: 'noun', article: 'die', plural: 'Galerien', ru: 'галерея (фото)', example: { de: 'In der Galerie sind tausend Fotos.', ru: 'В галерее тысяча фото.', cloze: 'Galerie' } },
    { id: 'cyb-a11-06-taschenlampe', icon: 'Flashlight', de: 'Taschenlampe', pos: 'noun', article: 'die', plural: 'Taschenlampen', ru: 'фонарик', parts: ['Taschen', 'lampe'], example: { de: 'Das Handy hat eine Taschenlampe.', ru: 'В телефоне есть фонарик.', cloze: 'Taschenlampe' } },

    { id: 'cyb-a11-06-aufladen', icon: 'BatteryCharging', de: 'aufladen', pos: 'verb', ru: 'заряжать', forms: 'er lädt auf · hat aufgeladen', note: 'a → ä: du lädst auf, er lädt auf.', example: { de: 'Ich muss das Handy aufladen.', ru: 'Мне нужно зарядить телефон.', cloze: 'aufladen' } },
    { id: 'cyb-a11-06-ladekabel', icon: 'Cable', imageQuery: 'phone charging cable', de: 'Ladekabel', pos: 'noun', article: 'das', plural: 'Ladekabel', ru: 'зарядный кабель', parts: ['Lade', 'kabel'], example: { de: 'Hast du ein Ladekabel?', ru: 'У тебя есть зарядка?', cloze: 'Ladekabel' } },
    { id: 'cyb-a11-06-voll', icon: 'BatteryFull', de: 'voll', pos: 'adj', ru: 'полный', example: { de: 'Der Akku ist voll.', ru: 'Батарея полностью заряжена.', cloze: 'voll' } },
    { id: 'cyb-a11-06-leer', icon: 'BatteryLow', de: 'leer', pos: 'adj', ru: 'пустой; разряженный', example: { de: 'Mein Akku ist leer.', ru: 'У меня сел телефон.', cloze: 'leer' } },
    { id: 'cyb-a11-06-klingelton', icon: 'BellRing', de: 'Klingelton', pos: 'noun', article: 'der', plural: 'Klingeltöne', ru: 'рингтон', parts: ['Klingel', 'ton'], example: { de: 'Der Klingelton ist sehr laut.', ru: 'Рингтон очень громкий.', cloze: 'Klingelton' } },
    { id: 'cyb-a11-06-lautstaerke', icon: 'Volume2', de: 'Lautstärke', pos: 'noun', article: 'die', ru: 'громкость', parts: ['Laut', 'stärke'], example: { de: 'Mach die Lautstärke leiser!', ru: 'Убавь громкость!', cloze: 'Lautstärke' } },
    { id: 'cyb-a11-06-vibrieren', icon: 'Vibrate', de: 'vibrieren', pos: 'verb', ru: 'вибрировать', forms: 'es vibriert · hat vibriert', example: { de: 'Das Handy vibriert in der Tasche.', ru: 'Телефон вибрирует в кармане.', cloze: 'vibriert' } },
    { id: 'cyb-a11-06-huelle', icon: 'Shield', imageQuery: 'phone case', de: 'Hülle', pos: 'noun', article: 'die', plural: 'Hüllen', ru: 'чехол', note: 'die Handyhülle — чехол для телефона.', example: { de: 'Die Hülle schützt das Handy.', ru: 'Чехол защищает телефон.', cloze: 'Hülle' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Annas Morgen',
      de: `Um sieben Uhr klingelt der Wecker. Anna nimmt ihr Smartphone. Sie wischt nach links und öffnet den Kalender. Im Kalender steht: Montag, neun Uhr, Mathe.

Dann öffnet sie die App von den Wiener Linien. Die U-Bahn kommt in zehn Minuten.

Auf dem Display ist ein Foto von Max. In der Galerie sind tausend Fotos! Anna lacht. Dann geht sie los.`,
      ru: `В семь часов звонит будильник. Анна берёт смартфон. Она смахивает влево и открывает календарь. В календаре написано: понедельник, девять часов, математика.

Потом она открывает приложение Wiener Linien. Метро будет через десять минут.

На экране фото Макса. В галерее тысяча фото! Анна смеётся. Потом она выходит из дома.`,
      gloss: { anna: 'Анна (имя)', annas: 'Анны (чей?)', max: 'Макс (имя)', um: 'в (о времени)', sieben: 'семь', uhr: 'час(ов)', klingelt: 'звонит', nimmt: 'берёт', ihr: 'свой, её', nach: 'в сторону; через', links: 'налево, влево', öffnet: 'открывает', im: 'в (in + dem)', steht: 'написано', montag: 'понедельник', neun: 'девять', mathe: 'математика', dann: 'потом', von: 'от; (чей-то)', den: 'артикль (дат. мн.)', wiener: 'венские', linien: 'линии', 'u-bahn': 'метро', kommt: 'приходит', in: 'в; через', zehn: 'десять', minuten: 'минут', auf: 'на', foto: 'фото', tausend: 'тысяча', fotos: 'фото (мн.)', lacht: 'смеётся', geht: '(geht los) выходит, отправляется', los: '(losgehen) отправляться', wann: 'когда', was: 'что', wo: 'где', acht: 'восемь', zug: 'поезд', bus: 'автобус' },
      questions: [
        { q: 'Wann klingelt der Wecker?', ru: 'Когда звонит будильник?', options: ['Um sieben Uhr', 'Um neun Uhr', 'Um acht Uhr'], answer: 'Um sieben Uhr' },
        { q: 'Was steht im Kalender?', ru: 'Что написано в календаре?', options: ['Montag, neun Uhr, Mathe', 'Max, Foto', 'U-Bahn'], answer: 'Montag, neun Uhr, Mathe' },
        { q: 'Was kommt in zehn Minuten?', ru: 'Что будет через десять минут?', options: ['Die U-Bahn', 'Max', 'Der Bus'], answer: 'Die U-Bahn' },
      ],
      translate: [
        { de: 'Um sieben Uhr klingelt der Wecker.', ru: 'В семь часов звонит будильник.', wrongRu: ['В девять часов звонит будильник.', 'В семь часов звонит телефон.'] },
        { de: 'Sie öffnet den Kalender.', ru: 'Она открывает календарь.', wrongRu: ['Она закрывает календарь.', 'Она открывает галерею.'] },
        { de: 'In der Galerie sind tausend Fotos.', ru: 'В галерее тысяча фото.', wrongRu: ['В галерее сто фото.', 'В календаре тысяча фото.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Akku ist leer',
      de: `Am Nachmittag ist Anna in der Bibliothek. Ihr Handy vibriert. Der Akku ist fast leer! Anna hat kein Ladekabel.

Sie fragt eine Studentin: „Entschuldigung, hast du ein Ladekabel?“ Die Studentin sagt: „Ja, hier.“ Jetzt kann Anna das Handy aufladen.

Dann klingelt das Handy. Der Klingelton ist sehr laut! Alle schauen. Anna macht schnell die Lautstärke leiser. Nach einer Stunde ist der Akku wieder voll.`,
      ru: `Днём Анна в библиотеке. Её телефон вибрирует. Батарея почти разряжена! У Анны нет зарядки.

Она спрашивает студентку: «Извини, у тебя есть зарядка?» Студентка говорит: «Да, вот». Теперь Анна может зарядить телефон.

Потом телефон звонит. Рингтон очень громкий! Все смотрят. Анна быстро убавляет громкость. Через час батарея снова полная.`,
      gloss: { anna: 'Анна (имя)', am: 'в (an + dem)', nachmittag: 'вторая половина дня', in: 'в', bibliothek: 'библиотека', ihr: 'её', handy: 'мобильный телефон', akku: 'аккумулятор, батарея', fast: 'почти', hat: 'имеет', kein: 'нет, никакой', fragt: 'спрашивает', studentin: 'студентка', entschuldigung: 'извини(те)', hast: 'есть ли у тебя', du: 'ты', sagt: 'говорит', ja: 'да', hier: 'вот, здесь', jetzt: 'теперь', kann: 'может', dann: 'потом', klingelt: 'звонит', sehr: 'очень', laut: 'громкий', alle: 'все', schauen: 'смотрят', macht: 'делает', schnell: 'быстро', leiser: 'тише', nach: 'через', einer: 'одного', stunde: 'час', wieder: 'снова', wo: 'где', was: 'что', wie: 'как, какой', mensa: 'столовая (в вузе)', uni: 'университет', wohnung: 'квартира' },
      questions: [
        { q: 'Wo ist Anna am Nachmittag?', ru: 'Где Анна днём?', options: ['In der Bibliothek', 'In der Mensa', 'In der Wohnung'], answer: 'In der Bibliothek' },
        { q: 'Was hat Anna nicht?', ru: 'Чего нет у Анны?', options: ['Ein Ladekabel', 'Ein Handy', 'Eine Hülle'], answer: 'Ein Ladekabel' },
        { q: 'Wie ist der Klingelton?', ru: 'Какой рингтон?', options: ['Sehr laut', 'Leise', 'Lustig'], answer: 'Sehr laut' },
      ],
      translate: [
        { de: 'Der Akku ist fast leer.', ru: 'Батарея почти разряжена.', wrongRu: ['Батарея полностью заряжена.', 'Телефон почти сломан.'] },
        { de: 'Hast du ein Ladekabel?', ru: 'У тебя есть зарядка?', wrongRu: ['У тебя есть телефон?', 'Где моя зарядка?'] },
        { de: 'Der Akku ist wieder voll.', ru: 'Батарея снова полная.', wrongRu: ['Батарея снова пустая.', 'Телефон снова звонит.'] },
      ],
    },
  ],
};
