import type { Module } from '../types.ts';

// A1.1 cyber 02: on the internet — search, pages, videos (lesson 0); online / offline, browser and bookmarks (lesson 1).

export const module: Module = {
  id: 'cyber-a11-02-internet', sphere: 'cyber', level: 'A1.1',
  title: 'Im Internet', subtitle: 'Искать, смотреть, читать: первые слова про интернет и браузер.',
  words: [
    { id: 'cyb-a11-02-internet', icon: 'Globe', imageQuery: 'internet browsing laptop', de: 'Internet', pos: 'noun', article: 'das', ru: 'интернет', note: 'im Internet — в интернете.', collocation: { de: 'im Internet', ru: 'в интернете' }, example: { de: 'Ich suche das im Internet.', ru: 'Я поищу это в интернете.', cloze: 'Internet' } },
    { id: 'cyb-a11-02-online', icon: 'Wifi', de: 'online', pos: 'adj', ru: 'онлайн, в сети', note: 'Bist du online? — Ты в сети?', example: { de: 'Max ist jeden Abend online.', ru: 'Макс каждый вечер онлайн.', cloze: 'online' } },
    { id: 'cyb-a11-02-offline', icon: 'WifiOff', de: 'offline', pos: 'adj', ru: 'офлайн, не в сети', example: { de: 'Im Zug bin ich oft offline.', ru: 'В поезде я часто без интернета.', cloze: 'offline' } },
    { id: 'cyb-a11-02-surfen', icon: 'Waves', de: 'surfen', pos: 'verb', ru: 'сидеть в интернете, сёрфить', forms: 'er surft · hat gesurft', note: 'im Internet surfen — бродить по интернету.', example: { de: 'Max surft gern im Internet.', ru: 'Макс любит сидеть в интернете.', cloze: 'surft' } },
    { id: 'cyb-a11-02-suchen', icon: 'Search', de: 'suchen', pos: 'verb', ru: 'искать', forms: 'er sucht · hat gesucht', example: { de: 'Anna sucht eine Wohnung in Wien.', ru: 'Анна ищет квартиру в Вене.', cloze: 'sucht' } },
    { id: 'cyb-a11-02-suchmaschine', icon: 'SearchCode', de: 'Suchmaschine', pos: 'noun', article: 'die', plural: 'Suchmaschinen', ru: 'поисковая система, поисковик', parts: ['Such', 'maschine'], example: { de: 'Die Suchmaschine findet viele Seiten.', ru: 'Поисковик находит много страниц.', cloze: 'Suchmaschine' } },
    { id: 'cyb-a11-02-seite', icon: 'FileText', de: 'Seite', pos: 'noun', article: 'die', plural: 'Seiten', ru: 'страница; сторона', note: 'die Internetseite — страница в интернете.', example: { de: 'Die Seite ist auf Deutsch.', ru: 'Страница на немецком.', cloze: 'Seite' } },
    { id: 'cyb-a11-02-startseite', icon: 'House', de: 'Startseite', pos: 'noun', article: 'die', plural: 'Startseiten', ru: 'главная страница', parts: ['Start', 'seite'], example: { de: 'Klick auf die Startseite.', ru: 'Нажми на главную страницу.', cloze: 'Startseite' } },

    { id: 'cyb-a11-02-browser', icon: 'AppWindow', de: 'Browser', pos: 'noun', article: 'der', plural: 'Browser', ru: 'браузер', example: { de: 'Welchen Browser hast du?', ru: 'Какой у тебя браузер?', cloze: 'Browser' } },
    { id: 'cyb-a11-02-lesezeichen', icon: 'Bookmark', de: 'Lesezeichen', pos: 'noun', article: 'das', plural: 'Lesezeichen', ru: 'закладка', parts: ['Lese', 'zeichen'], example: { de: 'Ich mache ein Lesezeichen für die Seite.', ru: 'Я делаю закладку для страницы.', cloze: 'Lesezeichen' } },
    { id: 'cyb-a11-02-video', icon: 'Video', de: 'Video', pos: 'noun', article: 'das', plural: 'Videos', ru: 'видео', example: { de: 'Das Video ist lustig.', ru: 'Видео смешное.', cloze: 'Video' } },
    { id: 'cyb-a11-02-musik', icon: 'Music', de: 'Musik', pos: 'noun', article: 'die', ru: 'музыка', example: { de: 'Max hört Musik im Internet.', ru: 'Макс слушает музыку в интернете.', cloze: 'Musik' } },
    { id: 'cyb-a11-02-spiel', icon: 'Gamepad2', de: 'Spiel', pos: 'noun', article: 'das', plural: 'Spiele', ru: 'игра', note: 'das Computerspiel, das Onlinespiel.', example: { de: 'Das Spiel ist neu.', ru: 'Игра новая.', cloze: 'Spiel' } },
    { id: 'cyb-a11-02-spielen', icon: 'Gamepad2', de: 'spielen', pos: 'verb', ru: 'играть', forms: 'er spielt · hat gespielt', example: { de: 'Max spielt am Computer.', ru: 'Макс играет на компьютере.', cloze: 'spielt' } },
    { id: 'cyb-a11-02-schauen', icon: 'Eye', de: 'schauen', pos: 'verb', ru: 'смотреть', forms: 'er schaut · hat geschaut', note: 'В Австрии и на юге чаще schauen, на севере Германии — gucken.', example: { de: 'Wir schauen ein Video.', ru: 'Мы смотрим видео.', cloze: 'schauen' } },
    { id: 'cyb-a11-02-lesen', icon: 'BookOpen', de: 'lesen', pos: 'verb', ru: 'читать', forms: 'er liest · hat gelesen', note: 'e → ie: du liest, er liest.', example: { de: 'Anna liest die Nachrichten.', ru: 'Анна читает новости.', cloze: 'liest' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Anna sucht eine Wohnung',
      de: `Anna sucht eine Wohnung in Wien. Sie öffnet den Browser. Dann schreibt sie „Wohnung Wien“ in die Suchmaschine.

Die Suchmaschine findet viele Seiten. Eine Seite ist gut. Anna macht ein Lesezeichen. Dann schaut sie ein Video über die Wohnung.

Max sitzt neben Anna. Er surft auch im Internet. Er hört Musik und spielt ein Spiel.`,
      ru: `Анна ищет квартиру в Вене. Она открывает браузер. Потом пишет в поисковике «Wohnung Wien».

Поисковик находит много страниц. Одна страница хорошая. Анна делает закладку. Потом она смотрит видео о квартире.

Макс сидит рядом с Анной. Он тоже сидит в интернете. Он слушает музыку и играет в игру.`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', wohnung: 'квартира', wien: 'Вена', öffnet: 'открывает', dann: 'потом', schreibt: 'пишет', findet: 'находит', viele: 'много', gut: 'хороший', macht: 'делает', über: 'о, про', sitzt: 'сидит', neben: 'рядом с', auch: 'тоже', hört: 'слушает', was: 'что', wer: 'кто', wie: 'как', schlecht: 'плохой' },
      questions: [
        { q: 'Was sucht Anna?', ru: 'Что ищет Анна?', options: ['Eine Wohnung', 'Ein Spiel', 'Musik'], answer: 'Eine Wohnung' },
        { q: 'Was macht Anna für die gute Seite?', ru: 'Что Анна делает для хорошей страницы?', options: ['Ein Lesezeichen', 'Ein Video', 'Ein Spiel'], answer: 'Ein Lesezeichen' },
        { q: 'Wer spielt ein Spiel?', ru: 'Кто играет в игру?', options: ['Max', 'Anna', 'Die Suchmaschine'], answer: 'Max' },
      ],
      translate: [
        { de: 'Anna sucht eine Wohnung.', ru: 'Анна ищет квартиру.', wrongRu: ['Анна нашла квартиру.', 'Макс ищет квартиру.'] },
        { de: 'Die Suchmaschine findet viele Seiten.', ru: 'Поисковик находит много страниц.', wrongRu: ['Поисковик ничего не находит.', 'Браузер находит много видео.'] },
        { de: 'Er hört Musik.', ru: 'Он слушает музыку.', wrongRu: ['Он смотрит видео.', 'Она слушает музыку.'] },
      ],
    },
    {
      lesson: 1, title: 'Online und offline',
      de: `Max ist jeden Tag online. Am Morgen liest er die Nachrichten. Am Abend schaut er Videos.

Heute fährt Max mit dem Zug nach Graz. Im Zug hat er kein Internet. Er ist offline. Max sagt: „Oh nein! Was mache ich jetzt?“

Anna lacht. Sie sagt: „Lies ein Buch!“ Max liest ein Buch. Das Buch ist gut. Nach zwei Stunden ist er in Graz.`,
      ru: `Макс каждый день онлайн. Утром он читает новости. Вечером смотрит видео.

Сегодня Макс едет на поезде в Грац. В поезде у него нет интернета. Он офлайн. Макс говорит: «О нет! Что мне теперь делать?»

Анна смеётся. Она говорит: «Почитай книгу!» Макс читает книгу. Книга хорошая. Через два часа он в Граце.`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', jeden: 'каждый', tag: 'день', am: 'в (an + dem)', morgen: 'утро', nachrichten: 'новости', abend: 'вечер', videos: 'видео (мн.)', heute: 'сегодня', fährt: 'едет', mit: 'с, на', zug: 'поезд', nach: 'в (о городе); через', graz: 'Грац (город в Австрии)', im: 'в (in + dem)', hat: 'имеет', kein: 'нет, никакой', sagt: 'говорит', oh: 'о', nein: 'нет', mache: 'делаю', jetzt: 'теперь', lacht: 'смеётся', lies: 'читай', buch: 'книга', gut: 'хороший', zwei: 'два', stunden: 'часа(ов)', wann: 'когда', wo: 'где', wohin: 'куда', wie: 'как', wien: 'Вена', linz: 'Линц (город)', schlecht: 'плохой' },
      questions: [
        { q: 'Wann schaut Max Videos?', ru: 'Когда Макс смотрит видео?', options: ['Am Abend', 'Am Morgen', 'Im Zug'], answer: 'Am Abend' },
        { q: 'Wohin fährt Max?', ru: 'Куда едет Макс?', options: ['Nach Graz', 'Nach Wien', 'Nach Linz'], answer: 'Nach Graz' },
        { q: 'Wie ist das Buch?', ru: 'Какая книга?', options: ['Gut', 'Schlecht', 'Neu'], answer: 'Gut' },
      ],
      translate: [
        { de: 'Max ist jeden Tag online.', ru: 'Макс каждый день онлайн.', wrongRu: ['Макс никогда не бывает онлайн.', 'Анна каждый день онлайн.'] },
        { de: 'Im Zug hat er kein Internet.', ru: 'В поезде у него нет интернета.', wrongRu: ['В поезде у него хороший интернет.', 'Дома у него нет интернета.'] },
        { de: 'Am Abend schaut er Videos.', ru: 'Вечером он смотрит видео.', wrongRu: ['Утром он смотрит видео.', 'Вечером он читает новости.'] },
      ],
    },
  ],
};
