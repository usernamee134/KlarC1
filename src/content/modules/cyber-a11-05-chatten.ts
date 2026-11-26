import type { Module } from '../types.ts';

// A1.1 cyber 05: chatting — send, get, answer, groups (lesson 0); voice messages, emojis, muting a group (lesson 1).

export const module: Module = {
  id: 'cyber-a11-05-chatten', sphere: 'cyber', level: 'A1.1',
  title: 'Chatten', subtitle: 'Отправить, получить, ответить: переписка в мессенджерах.',
  words: [
    { id: 'cyb-a11-05-chat', icon: 'MessagesSquare', de: 'Chat', pos: 'noun', article: 'der', plural: 'Chats', ru: 'чат', note: 'chatten — переписываться в чате.', example: { de: 'Der Chat ist sehr lang.', ru: 'Чат очень длинный.', cloze: 'Chat' } },
    { id: 'cyb-a11-05-messenger', icon: 'MessageCircle', de: 'Messenger', pos: 'noun', article: 'der', plural: 'Messenger', ru: 'мессенджер', example: { de: 'Welchen Messenger benutzt du?', ru: 'Каким мессенджером ты пользуешься?', cloze: 'Messenger' } },
    { id: 'cyb-a11-05-schicken', icon: 'Send', de: 'schicken', pos: 'verb', ru: 'отправлять, присылать', forms: 'er schickt · hat geschickt', note: 'Синоним: senden.', example: { de: 'Ich schicke dir ein Foto.', ru: 'Я пришлю тебе фото.', cloze: 'schicke' } },
    { id: 'cyb-a11-05-bekommen', icon: 'Inbox', de: 'bekommen', pos: 'verb', ru: 'получать', forms: 'er bekommt · hat bekommen', note: 'Ложный друг: bekommen — получать, а не «становиться»!', example: { de: 'Anna bekommt viele Nachrichten.', ru: 'Анна получает много сообщений.', cloze: 'bekommt' } },
    { id: 'cyb-a11-05-antworten', icon: 'Reply', de: 'antworten', pos: 'verb', ru: 'отвечать', forms: 'er antwortet · hat geantwortet', example: { de: 'Max antwortet nicht.', ru: 'Макс не отвечает.', cloze: 'antwortet' } },
    { id: 'cyb-a11-05-gruppe', icon: 'Users', de: 'Gruppe', pos: 'noun', article: 'die', plural: 'Gruppen', ru: 'группа', note: 'der Gruppenchat — групповой чат.', example: { de: 'Die Gruppe hat zwanzig Leute.', ru: 'В группе двадцать человек.', cloze: 'Gruppe' } },
    { id: 'cyb-a11-05-freund', icon: 'UserRound', de: 'Freund', pos: 'noun', article: 'der', plural: 'Freunde', ru: 'друг', note: 'die Freundin — подруга. mein Freund — может значить и «мой парень».', example: { de: 'Das ist mein Freund Dmytro.', ru: 'Это мой друг Дмитро.', cloze: 'Freund' } },
    { id: 'cyb-a11-05-anrufen', icon: 'Phone', de: 'anrufen', pos: 'verb', ru: 'звонить', forms: 'er ruft an · hat angerufen', note: 'Отделяемая приставка: Ich rufe dich an.', example: { de: 'Ich rufe dich morgen an.', ru: 'Я позвоню тебе завтра.', cloze: 'rufe' } },

    { id: 'cyb-a11-05-sprachnachricht', icon: 'Mic', de: 'Sprachnachricht', pos: 'noun', article: 'die', plural: 'Sprachnachrichten', ru: 'голосовое сообщение', parts: ['Sprach', 'nachricht'], example: { de: 'Max schickt immer Sprachnachrichten.', ru: 'Макс всегда шлёт голосовые.', cloze: 'Sprachnachrichten' } },
    { id: 'cyb-a11-05-emoji', icon: 'Smile', de: 'Emoji', pos: 'noun', article: 'das', plural: 'Emojis', ru: 'эмодзи', example: { de: 'Anna schickt ein Emoji.', ru: 'Анна отправляет эмодзи.', cloze: 'Emoji' } },
    { id: 'cyb-a11-05-stumm', icon: 'BellOff', de: 'stumm', pos: 'adj', ru: 'без звука; немой', note: 'stumm schalten — выключить звук (уведомлений).', collocation: { de: 'stumm schalten', ru: 'выключить звук' }, example: { de: 'Ich schalte die Gruppe stumm.', ru: 'Я выключаю звук в группе.', cloze: 'stumm' } },
    { id: 'cyb-a11-05-lustig', icon: 'Laugh', de: 'lustig', pos: 'adj', ru: 'смешной, весёлый', example: { de: 'Das Foto ist sehr lustig.', ru: 'Фото очень смешное.', cloze: 'lustig' } },
    { id: 'cyb-a11-05-schnell', icon: 'Zap', de: 'schnell', pos: 'adj', ru: 'быстрый, быстро', example: { de: 'Anna antwortet immer schnell.', ru: 'Анна всегда быстро отвечает.', cloze: 'schnell' } },
    { id: 'cyb-a11-05-spaeter', icon: 'Clock', de: 'später', pos: 'adv', ru: 'позже', note: 'Bis später! — До скорого!', example: { de: 'Ich antworte später.', ru: 'Я отвечу позже.', cloze: 'später' } },
    { id: 'cyb-a11-05-gruss', icon: 'Hand', de: 'Gruß', pos: 'noun', article: 'der', plural: 'Grüße', ru: 'привет (в письме), приветствие', note: 'Liebe Grüße (LG) — с любовью / всего доброго. Viele Grüße — с уважением (нейтрально).', example: { de: 'Liebe Grüße aus Wien!', ru: 'Привет из Вены!', cloze: 'Grüße' } },
    { id: 'cyb-a11-05-tschuess', icon: 'Hand', de: 'tschüss', pos: 'phrase', ru: 'пока', note: 'В Австрии часто: Baba! или Servus! (и привет, и пока).', example: { de: 'Tschüss, bis morgen!', ru: 'Пока, до завтра!', cloze: 'Tschüss' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Gruppe',
      de: `Anna ist in einer Gruppe im Messenger. Die Gruppe heißt „Mathe 1“. Es sind zwanzig Studenten in der Gruppe.

Am Abend bekommt Anna eine Nachricht von ihrem Freund Dmytro: „Hast du die Hausübung?“ Anna antwortet schnell: „Ja! Ich schicke sie dir.“

Dann schickt Dmytro ein lustiges Foto in die Gruppe. Alle schicken Emojis. Anna lacht.`,
      ru: `Анна состоит в группе в мессенджере. Группа называется «Mathe 1». В группе двадцать студентов.

Вечером Анна получает сообщение от своего друга Дмитро: «У тебя есть домашка?» Анна быстро отвечает: «Да! Сейчас пришлю».

Потом Дмитро отправляет в группу смешное фото. Все отправляют эмодзи. Анна смеётся.`,
      gloss: { wien: 'Вена', anna: 'Анна (имя)', dmytro: 'Дмитро (имя)', in: 'в', einer: 'одной, какой-то', im: 'в (in + dem)', heißt: 'называется', mathe: 'математика', es: '(es sind) есть', sind: 'есть, находятся', zwanzig: 'двадцать', studenten: 'студенты', am: 'в (an + dem)', abend: 'вечер', nachricht: 'сообщение', von: 'от', ihrem: 'своего', hast: 'есть ли у тебя', hausübung: 'домашнее задание (австр.)', ja: 'да', sie: 'её; она', dir: 'тебе', dann: 'потом', lustiges: 'смешное', foto: 'фото', alle: 'все', emojis: 'эмодзи (мн.)', lacht: 'смеётся', wie: 'как', viele: 'много', was: 'что', wer: 'кто', zehn: 'десять', langsam: 'медленно' },
      questions: [
        { q: 'Wie heißt die Gruppe?', ru: 'Как называется группа?', options: ['Mathe 1', 'Wien', 'Dmytro'], answer: 'Mathe 1' },
        { q: 'Wie viele Studenten sind in der Gruppe?', ru: 'Сколько студентов в группе?', options: ['Zwanzig', 'Zehn', 'Zwei'], answer: 'Zwanzig' },
        { q: 'Wie antwortet Anna?', ru: 'Как отвечает Анна?', options: ['Schnell', 'Später', 'Langsam'], answer: 'Schnell' },
      ],
      translate: [
        { de: 'Anna bekommt eine Nachricht.', ru: 'Анна получает сообщение.', wrongRu: ['Анна отправляет сообщение.', 'Анна читает книгу.'] },
        { de: 'Ich schicke sie dir.', ru: 'Я пришлю её тебе.', wrongRu: ['Ты пришлёшь её мне.', 'Я покажу её тебе.'] },
        { de: 'Alle schicken Emojis.', ru: 'Все отправляют эмодзи.', wrongRu: ['Никто не отправляет эмодзи.', 'Все отправляют фото.'] },
      ],
    },
    {
      lesson: 1, title: 'Zu viele Nachrichten',
      de: `Max schickt immer Sprachnachrichten. Sie sind oft fünf Minuten lang. Anna sagt: „Max, bitte schreib! Oder ruf mich an!“

In der Gruppe „Mathe 1“ sind heute hundert Nachrichten. Anna kann nicht lernen. Sie schaltet die Gruppe stumm.

Später schreibt sie Dmytro: „Ich bin jetzt offline. Ich lerne. Liebe Grüße!“ Dmytro antwortet: „Okay, tschüss!“`,
      ru: `Макс всегда шлёт голосовые. Они часто по пять минут. Анна говорит: «Макс, пожалуйста, пиши! Или позвони мне!»

В группе «Mathe 1» сегодня сто сообщений. Анна не может учиться. Она выключает звук в группе.

Позже она пишет Дмитро: «Я теперь офлайн. Я учусь. Привет!» Дмитро отвечает: «Окей, пока!»`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', dmytro: 'Дмитро (имя)', immer: 'всегда', sie: 'они; она', sind: 'есть, являются', oft: 'часто', fünf: 'пять', minuten: 'минут', lang: 'длинный, длиной', sagt: 'говорит', bitte: 'пожалуйста', schreib: 'пиши', oder: 'или', ruf: '(ruf an) позвони', mich: 'мне, меня', an: '(anrufen) звонить', in: 'в', gruppe: 'группа', mathe: 'математика', heute: 'сегодня', hundert: 'сто', nachrichten: 'сообщения', kann: 'может', nicht: 'не', lernen: 'учиться', schaltet: '(stumm schalten) выключает звук', schreibt: 'пишет', ich: 'я', bin: 'есть (я)', jetzt: 'теперь', offline: 'офлайн', lerne: 'учусь', liebe: 'с любовью, дорогие', okay: 'окей, хорошо', was: 'что', wie: 'как', lange: 'долго', zehn: 'десять', fotos: 'фото (мн.)' },
      questions: [
        { q: 'Was schickt Max immer?', ru: 'Что Макс всегда отправляет?', options: ['Sprachnachrichten', 'Emojis', 'Fotos'], answer: 'Sprachnachrichten' },
        { q: 'Wie viele Nachrichten sind heute in der Gruppe?', ru: 'Сколько сообщений сегодня в группе?', options: ['Hundert', 'Zehn', 'Fünf'], answer: 'Hundert' },
        { q: 'Was macht Anna mit der Gruppe?', ru: 'Что Анна делает с группой?', options: ['Sie schaltet sie stumm.', 'Sie löscht sie.', 'Sie ruft sie an.'], answer: 'Sie schaltet sie stumm.' },
      ],
      translate: [
        { de: 'Ruf mich an!', ru: 'Позвони мне!', wrongRu: ['Напиши мне!', 'Не звони мне!'] },
        { de: 'Sie schaltet die Gruppe stumm.', ru: 'Она выключает звук в группе.', wrongRu: ['Она выходит из группы.', 'Она включает звук в группе.'] },
        { de: 'Ich bin jetzt offline.', ru: 'Я теперь офлайн.', wrongRu: ['Я теперь онлайн.', 'Я завтра офлайн.'] },
      ],
    },
  ],
};
