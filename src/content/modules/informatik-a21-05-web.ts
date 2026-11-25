import type { Module } from '../types.ts';

// A2.1 informatik 05: surfing the web (lesson 0) and uploading / publishing (lesson 1).
// Browser, Webseite, Link, Suchmaschine, Lesezeichen, Tab belong to informatik A1.2 02, so they are not repeated here.

export const module: Module = {
  id: 'informatik-a21-05-web', sphere: 'informatik', level: 'A2.1',
  title: 'Im Web', subtitle: 'Адресная строка, история, реклама, формы и загрузка файлов.',
  words: [
    { id: 'inf-a21-05-webadresse', icon: 'Link', de: 'Webadresse', pos: 'noun', article: 'die', plural: 'Webadressen', ru: 'адрес сайта, веб-адрес', parts: ['Web', 'adresse'], note: 'Синоним: die URL.', collocation: { de: 'die Webadresse eingeben', ru: 'ввести адрес сайта', accept: ['eine Webadresse eingeben'] }, example: { de: 'Gib die Webadresse oben im Browser ein.', ru: 'Введи адрес сайта вверху в браузере.', cloze: 'Webadresse' } },
    { id: 'inf-a21-05-aufrufen', icon: 'MousePointerClick', de: 'aufrufen', pos: 'verb', ru: 'открывать (страницу), вызывать', forms: 'er ruft auf · hat aufgerufen', note: 'Отделяемая приставка; + Akk: eine Seite aufrufen.', collocation: { de: 'eine Seite aufrufen', ru: 'открыть страницу', accept: ['die Seite aufrufen', 'eine Webseite aufrufen'] }, example: { de: 'Ich rufe die Seite der Uni auf.', ru: 'Я открываю страницу университета.', cloze: 'rufe' } },
    { id: 'inf-a21-05-startseite', icon: 'House', imageQuery: 'homepage on screen', de: 'Startseite', pos: 'noun', article: 'die', plural: 'Startseiten', ru: 'главная страница (сайта)', parts: ['Start', 'seite'], collocation: { de: 'auf der Startseite', ru: 'на главной странице' }, example: { de: 'Die Termine stehen auf der Startseite.', ru: 'Даты указаны на главной странице.', cloze: 'Startseite' } },
    { id: 'inf-a21-05-adressleiste', icon: 'PanelTop', imageQuery: 'web browser address bar', de: 'Adressleiste', pos: 'noun', article: 'die', plural: 'Adressleisten', ru: 'адресная строка (браузера)', parts: ['Adress', 'leiste'], note: 'Die Leiste — панель, полоса.', collocation: { de: 'in der Adressleiste', ru: 'в адресной строке' }, example: { de: 'Schreib die Webadresse in die Adressleiste.', ru: 'Напиши адрес сайта в адресной строке.', cloze: 'Adressleiste' } },
    { id: 'inf-a21-05-werbung', icon: 'Megaphone', imageQuery: 'billboard advertising', de: 'Werbung', pos: 'noun', article: 'die', plural: 'Werbungen', ru: 'реклама', note: 'В значении «реклама вообще» обычно без мн. ч.', collocation: { de: 'Werbung blockieren', ru: 'блокировать рекламу' }, example: { de: 'Auf dieser Seite ist zu viel Werbung.', ru: 'На этой странице слишком много рекламы.', cloze: 'Werbung' } },
    { id: 'inf-a21-05-suchergebnis', icon: 'FileSearch', de: 'Suchergebnis', pos: 'noun', article: 'das', plural: 'Suchergebnisse', ru: 'результат поиска', parts: ['Such', 'ergebnis'], example: { de: 'Das erste Suchergebnis passt nicht zur Frage.', ru: 'Первый результат поиска не подходит к вопросу.', cloze: 'Suchergebnis' } },
    { id: 'inf-a21-05-verlauf', icon: 'History', de: 'Verlauf', pos: 'noun', article: 'der', ru: 'история (браузера)', note: 'Здесь без мн. ч.; в общем значении «ход, течение» — die Verläufe.', collocation: { de: 'den Verlauf löschen', ru: 'очистить историю' }, example: { de: 'Im Verlauf findest du alle besuchten Seiten.', ru: 'В истории ты найдёшь все посещённые страницы.', cloze: 'Verlauf' } },
    { id: 'inf-a21-05-scrollen', icon: 'ChevronsDown', imageQuery: 'scrolling smartphone', de: 'scrollen', pos: 'verb', ru: 'прокручивать, листать (экран)', forms: 'er scrollt · hat gescrollt', collocation: { de: 'nach unten scrollen', ru: 'прокрутить вниз' }, example: { de: 'Scroll nach unten, dort ist das Formular.', ru: 'Прокрути вниз, там форма.', cloze: 'Scroll' } },

    { id: 'inf-a21-05-hochladen', icon: 'Upload', de: 'hochladen', pos: 'verb', ru: 'загружать (на сервер, на сайт)', forms: 'er lädt hoch · hat hochgeladen', note: 'Отделяемая приставка. Противоположность: herunterladen.', collocation: { de: 'eine Datei hochladen', ru: 'загрузить файл', accept: ['die Datei hochladen'] }, example: { de: 'Ich lade das Foto auf die Seite hoch.', ru: 'Я загружаю фото на сайт.', cloze: 'lade' } },
    { id: 'inf-a21-05-formular', icon: 'ClipboardList', imageQuery: 'online registration form', de: 'Formular', pos: 'noun', article: 'das', plural: 'Formulare', ru: 'форма, бланк, анкета', collocation: { de: 'ein Formular ausfüllen', ru: 'заполнить форму', accept: ['das Formular ausfüllen'] }, example: { de: 'Das Formular hat leider sehr viele Felder.', ru: 'В форме, к сожалению, очень много полей.', cloze: 'Formular' } },
    { id: 'inf-a21-05-ausfuellen', icon: 'PenLine', imageQuery: 'filling out form', de: 'ausfüllen', pos: 'verb', ru: 'заполнять (форму, анкету)', forms: 'er füllt aus · hat ausgefüllt', note: 'Отделяемая приставка; + Akk.', example: { de: 'Hast du das Formular schon ausgefüllt?', ru: 'Ты уже заполнил форму?', cloze: 'ausgefüllt' } },
    { id: 'inf-a21-05-pflichtfeld', icon: 'Asterisk', imageQuery: 'web form', de: 'Pflichtfeld', pos: 'noun', article: 'das', plural: 'Pflichtfelder', ru: 'обязательное поле', parts: ['Pflicht', 'feld'], note: 'Die Pflicht — обязанность. Обычно помечено звёздочкой.', example: { de: 'Die E-Mail-Adresse ist ein Pflichtfeld.', ru: 'Адрес электронной почты — обязательное поле.', cloze: 'Pflichtfeld' } },
    { id: 'inf-a21-05-dateigroesse', icon: 'Weight', de: 'Dateigröße', pos: 'noun', article: 'die', plural: 'Dateigrößen', ru: 'размер файла', parts: ['Datei', 'größe'], example: { de: 'Die Dateigröße ist für den Upload zu groß.', ru: 'Размер файла слишком большой для загрузки.', cloze: 'Dateigröße' } },
    { id: 'inf-a21-05-inhalt', icon: 'Newspaper', de: 'Inhalt', pos: 'noun', article: 'der', plural: 'Inhalte', ru: 'содержание, контент', collocation: { de: 'neue Inhalte', ru: 'новый контент' }, example: { de: 'Der Inhalt der Seite ist leider alt.', ru: 'Содержание страницы, к сожалению, устарело.', cloze: 'Inhalt' } },
    { id: 'inf-a21-05-veroeffentlichen', icon: 'Send', de: 'veröffentlichen', pos: 'verb', ru: 'публиковать', forms: 'er veröffentlicht · hat veröffentlicht', note: 'Приставка ver- неотделяемая, в Perfekt без ge-.', collocation: { de: 'einen Text veröffentlichen', ru: 'опубликовать текст', accept: ['den Text veröffentlichen'] }, example: { de: 'Wir veröffentlichen den Artikel morgen.', ru: 'Мы опубликуем статью завтра.', cloze: 'veröffentlichen' } },
    { id: 'inf-a21-05-beitrag', icon: 'StickyNote', imageQuery: 'newspaper article', de: 'Beitrag', pos: 'noun', article: 'der', plural: 'Beiträge', ru: 'пост, публикация; статья', collocation: { de: 'einen Beitrag schreiben', ru: 'написать пост', accept: ['einen Beitrag posten'] }, example: { de: 'Ihr Beitrag im Forum hat viele Kommentare.', ru: 'У её поста на форуме много комментариев.', cloze: 'Beitrag' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Zu viele Tabs',
      de: `Nora ist fünfunddreißig und arbeitet in einem Büro in Bremen. Sie möchte eine Weiterbildung zur Webentwicklerin machen. Am Abend sucht sie im Internet Informationen. Sie gibt die Webadresse einer Schule in die Adressleiste ein und ruft die Startseite auf.

Die Seite ist lang, Nora muss viel scrollen. Jede interessante Seite öffnet sie in einem neuen Tab. Nach zehn Minuten hat sie zwölf Tabs offen und findet nichts mehr.

Ihr Bruder Max lacht: „Speicher die wichtigen Seiten als Lesezeichen, dann kannst du die Tabs schließen.“

Am nächsten Tag weiß Nora nicht mehr, wo sie die Infos über die Kosten gelesen hat. Zum Glück gibt es den Verlauf. Dort findet sie alle Seiten von gestern. Dann sucht sie noch einmal. Die ersten zwei Suchergebnisse sind nur Werbung, aber das dritte ist richtig.`,
      ru: `Норе тридцать пять, она работает в офисе в Бремене. Она хочет пройти курс повышения квалификации и стать веб-разработчицей. Вечером она ищет информацию в интернете. Она вводит веб-адрес одной школы в адресную строку и открывает главную страницу.

Страница длинная, Норе приходится много прокручивать. Каждую интересную страницу она открывает в новой вкладке. Через десять минут у неё открыто двенадцать вкладок, и она больше ничего не может найти.

Её брат Макс смеётся: «Сохрани важные страницы в закладки, тогда сможешь закрыть вкладки».

На следующий день Нора уже не помнит, где читала информацию о стоимости. К счастью, есть история. Там она находит все вчерашние страницы. Потом она ищет ещё раз. Первые два результата поиска — просто реклама, а третий — правильный.`,
      gloss: { bremen: 'Бремен', webentwicklerin: 'веб-разработчица', interessante: 'интересную', infos: 'информация (разг.)', nora: 'Нора (имя)', fünfunddreißig: 'тридцать пять', büro: 'офис', offen: 'открыт(ы)', max: 'Макс (имя)', lacht: 'смеётся', wichtigen: 'важной', glück: 'счастье; (zum Glück) к счастью', studium: 'учёба (в вузе)', wien: 'Вена',},
      questions: [
        { q: 'Was möchte Nora machen?', ru: 'Что хочет сделать Нора?', options: ['Eine Weiterbildung zur Webentwicklerin', 'Ein Studium in Wien', 'Einen Deutschkurs'], answer: 'Eine Weiterbildung zur Webentwicklerin' },
        { q: 'Was rät Max?', ru: 'Что советует Макс?', options: ['Lesezeichen speichern', 'Den Computer neu starten', 'Einen neuen Browser kaufen'], answer: 'Lesezeichen speichern' },
        { q: 'Wo findet Nora die Seiten von gestern?', ru: 'Где Нора находит вчерашние страницы?', options: ['Im Verlauf', 'In der Werbung', 'In den Lesezeichen'], answer: 'Im Verlauf' },
      ],
      translate: [
        { de: 'Ich habe zu viele Tabs offen.', ru: 'У меня открыто слишком много вкладок.', wrongRu: ['У меня закрыты все вкладки.', 'У меня слишком много закладок.'] },
        { de: 'Speicher die Seite als Lesezeichen.', ru: 'Сохрани страницу в закладки.', wrongRu: ['Удали страницу из закладок.', 'Открой страницу в новой вкладке.'] },
        { de: 'Die ersten Suchergebnisse sind Werbung.', ru: 'Первые результаты поиска — реклама.', wrongRu: ['Первые результаты поиска правильные.', 'Результатов поиска нет.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Anmeldung zur Weiterbildung',
      de: `Die Schule bietet ab September einen Kurs für Webentwicklung an. Nora will mitmachen und muss online ein Formular ausfüllen. Sie schreibt ihren Namen, ihre Adresse und ihre E-Mail-Adresse. Ein Feld vergisst sie, aber es ist ein Pflichtfeld. Die Seite zeigt eine rote Meldung, und Nora füllt das Feld noch aus.

Dann soll sie ihr Zeugnis hochladen. Leider ist die Dateigröße zu groß. Max hilft ihr, die Datei kleiner zu machen, und jetzt klappt es.

Nach dem ersten Monat schreibt Nora einen Beitrag für den Blog der Schule. Sie erzählt, dass der Inhalt des Kurses spannend ist. Die Kursleiterin liest den Text und veröffentlicht ihn am Freitag.`,
      ru: `С сентября школа предлагает курс веб-разработки. Нора хочет участвовать, и ей нужно заполнить онлайн-форму. Она пишет имя, адрес и e-mail. Одно поле она забывает, но оно обязательное. Страница показывает красное сообщение, и Нора заполняет поле.

Потом нужно загрузить аттестат. К сожалению, файл слишком большой. Макс помогает ей уменьшить файл, и теперь всё получается.

После первого месяца Нора пишет пост для блога школы. Она рассказывает, что содержание курса интересное. Руководительница курса читает текст и публикует его в пятницу.`,
      gloss: { webentwicklung: 'веб-разработка', meldung: 'сообщение', klappt: 'получается', blog: 'блог', kurses: 'курса', spannend: 'интересный, захватывающий', kursleiterin: 'руководительница курса', noras: 'Норы (чей?)', bietet: 'предлагает (anbieten)', september: 'сентябрь', nora: 'Нора (имя)', mitmachen: 'участвовать, присоединиться', 'e-mail-adresse': 'адрес электронной почты', rote: 'красные', max: 'Макс (имя)', kleiner: 'меньше', freitag: 'пятница',},
      questions: [
        { q: 'Was muss Nora online ausfüllen?', ru: 'Что Нора должна заполнить онлайн?', options: ['Ein Formular', 'Einen Vertrag', 'Einen Test'], answer: 'Ein Formular' },
        { q: 'Was ist das Problem mit dem Zeugnis?', ru: 'Какая проблема с аттестатом?', options: ['Die Datei ist zu groß.', 'Das Zeugnis ist alt.', 'Die Datei ist leer.'], answer: 'Die Datei ist zu groß.' },
        { q: 'Wer veröffentlicht Noras Beitrag?', ru: 'Кто публикует пост Норы?', options: ['Die Kursleiterin', 'Max', 'Nora selbst'], answer: 'Die Kursleiterin' },
      ],
      translate: [
        { de: 'Das ist ein Pflichtfeld.', ru: 'Это обязательное поле.', wrongRu: ['Это необязательное поле.', 'Это пустое поле.'] },
        { de: 'Die Datei ist zu groß.', ru: 'Файл слишком большой.', wrongRu: ['Файл слишком маленький.', 'Файл удалён.'] },
        { de: 'Sie lädt ihr Zeugnis hoch.', ru: 'Она загружает свой аттестат.', wrongRu: ['Она скачивает свой аттестат.', 'Она удаляет свой аттестат.'] },
      ],
    },
  ],
};
