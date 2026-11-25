import type { Module } from '../types.ts';

// A2.2 informatik 06: SQL — first queries (lesson 0), keys and joins (lesson 1).

export const module: Module = {
  id: 'informatik-a22-06-sql', sphere: 'informatik', level: 'A2.2',
  title: 'SQL', subtitle: 'Запросы, столбцы, ключи и связи: язык реляционных баз данных.',
  words: [
    { id: 'inf-a22-06-abfrage', icon: 'FileSearch', de: 'Abfrage', pos: 'noun', article: 'die', plural: 'Abfragen', ru: 'запрос (к базе данных)', note: 'Abfrage — к базе данных; Anfrage — к серверу (HTTP).', collocation: { de: 'eine Abfrage schreiben', ru: 'написать запрос', accept: ['die Abfrage schreiben'] }, example: { de: 'Diese Abfrage zeigt alle Kunden aus Berlin.', ru: 'Этот запрос показывает всех клиентов из Берлина.', cloze: 'Abfrage' } },
    { id: 'inf-a22-06-spalte', icon: 'Columns3', imageQuery: 'column architecture', de: 'Spalte', pos: 'noun', article: 'die', plural: 'Spalten', ru: 'столбец', note: 'Пара: die Zeile — строка.', example: { de: 'Die Spalte enthält die Namen der Kunden.', ru: 'Столбец содержит имена клиентов.', cloze: 'Spalte' } },
    { id: 'inf-a22-06-filtern', icon: 'Filter', de: 'filtern', pos: 'verb', ru: 'фильтровать', forms: 'er filtert · hat gefiltert', note: '+ Akk; nach etwas filtern — фильтровать по чему-то. В SQL — WHERE.', collocation: { de: 'nach dem Datum filtern', ru: 'фильтровать по дате' }, example: { de: 'Wir filtern die Ergebnisse nach dem Datum.', ru: 'Мы фильтруем результаты по дате.', cloze: 'filtern' } },
    { id: 'inf-a22-06-absteigend', icon: 'ArrowDownWideNarrow', de: 'absteigend', pos: 'adj', ru: 'по убыванию', note: 'В SQL: DESC. Противоположность: aufsteigend (ASC).', example: { de: 'Die Liste ist absteigend nach Preis sortiert.', ru: 'Список отсортирован по цене по убыванию.', cloze: 'absteigend' } },
    { id: 'inf-a22-06-primaerschluessel', icon: 'KeyRound', imageQuery: 'key', de: 'Primärschlüssel', pos: 'noun', article: 'der', plural: 'Primärschlüssel', ru: 'первичный ключ', parts: ['Primär', 'schlüssel'], note: 'der Schlüssel — ключ (мн. ч. тоже Schlüssel).', example: { de: 'Der Primärschlüssel ist für jede Zeile eindeutig.', ru: 'Первичный ключ уникален для каждой строки.', cloze: 'Primärschlüssel' } },
    { id: 'inf-a22-06-aufsteigend', icon: 'ArrowUpNarrowWide', de: 'aufsteigend', pos: 'adj', ru: 'по возрастанию', note: 'Пара: absteigend — по убыванию.', collocation: { de: 'aufsteigend sortieren', ru: 'сортировать по возрастанию' }, example: { de: 'Die Liste ist aufsteigend nach Namen sortiert.', ru: 'Список отсортирован по именам по возрастанию.', cloze: 'aufsteigend' } },
    { id: 'inf-a22-06-duplikat', icon: 'Copy', imageQuery: 'twins', de: 'Duplikat', pos: 'noun', article: 'das', plural: 'Duplikate', ru: 'дубликат', example: { de: 'In der Tabelle gibt es ein Duplikat.', ru: 'В таблице есть дубликат.', cloze: 'Duplikat' } },
    { id: 'inf-a22-06-abfragesprache', icon: 'Code', de: 'Abfragesprache', pos: 'noun', article: 'die', plural: 'Abfragesprachen', ru: 'язык запросов', parts: ['Abfrage', 'sprache'], example: { de: 'SQL ist die bekannteste Abfragesprache.', ru: 'SQL — самый известный язык запросов.', cloze: 'Abfragesprache' } },

    { id: 'inf-a22-06-fremdschluessel', icon: 'Key', de: 'Fremdschlüssel', pos: 'noun', article: 'der', plural: 'Fremdschlüssel', ru: 'внешний ключ', parts: ['Fremd', 'schlüssel'], note: 'Ссылается на первичный ключ другой таблицы.', example: { de: 'Der Fremdschlüssel zeigt auf eine andere Tabelle.', ru: 'Внешний ключ указывает на другую таблицу.', cloze: 'Fremdschlüssel' } },
    { id: 'inf-a22-06-verknuepfen', icon: 'Link2', de: 'verknüpfen', pos: 'verb', ru: 'связывать, соединять', forms: 'er verknüpft · hat verknüpft', note: 'etwas mit etwas (Dat) verknüpfen; в SQL — JOIN.', collocation: { de: 'zwei Tabellen verknüpfen', ru: 'связать две таблицы', accept: ['die Tabellen verknüpfen'] }, example: { de: 'Wir verknüpfen die Tabellen über die Kundennummer.', ru: 'Мы связываем таблицы по номеру клиента.', cloze: 'verknüpfen' } },
    { id: 'inf-a22-06-beziehung', icon: 'Network', de: 'Beziehung', pos: 'noun', article: 'die', plural: 'Beziehungen', ru: 'связь, отношение', example: { de: 'Zwischen Kunden und Bestellungen gibt es eine Beziehung.', ru: 'Между клиентами и заказами есть связь.', cloze: 'Beziehung' } },
    { id: 'inf-a22-06-eindeutig', icon: 'Fingerprint', de: 'eindeutig', pos: 'adj', ru: 'однозначный, уникальный', example: { de: 'Jede Matrikelnummer ist eindeutig.', ru: 'Каждый номер студенческого уникален.', cloze: 'eindeutig' } },
    { id: 'inf-a22-06-redundanz', icon: 'Copy', de: 'Redundanz', pos: 'noun', article: 'die', plural: 'Redundanzen', ru: 'избыточность (дублирование данных)', collocation: { de: 'Redundanz vermeiden', ru: 'избегать избыточности' }, example: { de: 'Ein guter Entwurf vermeidet Redundanz.', ru: 'Хорошая структура избегает избыточности.', cloze: 'Redundanz' } },
    { id: 'inf-a22-06-nullwert', icon: 'CircleOff', de: 'Nullwert', pos: 'noun', article: 'der', plural: 'Nullwerte', ru: 'значение NULL, пустое значение', parts: ['Null', 'wert'], example: { de: 'Ein Nullwert bedeutet: Hier fehlt ein Wert.', ru: 'Значение NULL означает: здесь нет значения.', cloze: 'Nullwert' } },
    { id: 'inf-a22-06-gruppieren', icon: 'Group', de: 'gruppieren', pos: 'verb', ru: 'группировать', forms: 'er gruppiert · hat gruppiert', note: '+ Akk; nach etwas gruppieren. В SQL — GROUP BY.', example: { de: 'Wir gruppieren die Bestellungen nach dem Monat.', ru: 'Мы группируем заказы по месяцу.', cloze: 'gruppieren' } },
    { id: 'inf-a22-06-schema', icon: 'LayoutGrid', de: 'Schema', pos: 'noun', article: 'das', plural: 'Schemas', ru: 'схема (структура базы данных)', note: 'Мн. ч.: Schemas или Schemata.', example: { de: 'Das Schema beschreibt alle Tabellen der Datenbank.', ru: 'Схема описывает все таблицы базы данных.', cloze: 'Schema' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die erste Abfrage',
      de: `Selin arbeitet seit einem Monat als Datenanalystin bei einem Online-Buchhandel in Hamburg. Dort lernt sie SQL, die bekannteste Abfragesprache.

Ihre Kollegin Katharina hatte eine Tabelle mit allen Büchern im Shop vorbereitet. Jede Zeile hatte einen Primärschlüssel, und in den Spalten standen Titel, Autor und Jahr. Die erste Aufgabe war einfach: Selin sollte nur den Titel und das Jahr auswählen.

Danach wurde es schwieriger. Selin musste alle Bücher nach dem Jahr filtern und das Ergebnis aufsteigend sortieren. Ihre erste Abfrage war falsch, weil sie WHERE vergessen hatte. Das Ergebnis war deshalb viel zu lang. Beim zweiten Versuch funktionierte alles, und Selin war stolz.`,
      ru: `Селин уже месяц работает аналитиком данных в онлайн-книжном магазине в Гамбурге. Там она изучает SQL — самый известный язык запросов.

Её коллега Катарина подготовила таблицу со всеми книгами магазина. У каждой строки был первичный ключ, а в столбцах стояли название, автор и год. Первое задание было простым: Селин нужно было выбрать только название и год.

Потом стало сложнее. Селин должна была отфильтровать все книги по году и отсортировать результат по возрастанию. Её первый запрос был неправильным, потому что она забыла WHERE. Поэтому результат получился слишком длинным. Со второй попытки всё заработало, и Селин гордилась собой.`,
      gloss: { datenanalystin: 'аналитик данных (женщина)', 'online-buchhandel': 'онлайн-книжный магазин', sql: 'SQL (язык запросов)', bekannteste: 'самый известный', standen: 'стояли', where: 'WHERE (условие в SQL)', sortiere: 'отсортируй', selin: 'Селин (имя)', hamburg: 'Гамбург', katharina: 'Катарина (имя)', büchern: 'книгами', shop: 'магазин', titel: 'название', autor: 'автор', schwieriger: 'сложнее', musste: 'пришлось, должен был', bücher: 'книг', funktionierte: 'работало', stolz: 'гордый (stolz auf sich = гордится собой)', bibliothek: 'библиотека', farbe: 'цвет',},
      questions: [
        { q: 'Wo arbeitet Selin?', ru: 'Где работает Селин?', options: ['Bei einem Online-Buchhandel', 'In einer Bibliothek', 'In einer Bank'], answer: 'Bei einem Online-Buchhandel' },
        { q: 'Was steht in den Spalten?', ru: 'Что стоит в столбцах?', options: ['Titel, Autor und Jahr', 'Name und Adresse', 'Preis und Farbe'], answer: 'Titel, Autor und Jahr' },
        { q: 'Warum war die erste Abfrage falsch?', ru: 'Почему первый запрос был неправильным?', options: ['Selin hatte WHERE vergessen.', 'Die Tabelle war leer.', 'Der Server war kaputt.'], answer: 'Selin hatte WHERE vergessen.' },
      ],
      translate: [
        { de: 'Jede Zeile hat einen Primärschlüssel.', ru: 'У каждой строки есть первичный ключ.', wrongRu: ['У каждого столбца есть первичный ключ.', 'У строки нет ключа.'] },
        { de: 'Sortiere das Ergebnis aufsteigend.', ru: 'Отсортируй результат по возрастанию.', wrongRu: ['Отсортируй результат по убыванию.', 'Удали результат.'] },
        { de: 'Die Abfrage war falsch.', ru: 'Запрос был неправильным.', wrongRu: ['Запрос был правильным.', 'Таблица была неправильной.'] },
      ],
    },
    {
      lesson: 1, title: 'Zwei Tabellen verknüpfen',
      de: `In der nächsten Woche ging es um mehrere Tabellen. Katharina erklärte: „Wenn man alle Daten in eine einzige Tabelle schreibt, entsteht Redundanz. Der Name eines Autors steht dann zum Beispiel hundertmal in der Tabelle.“

Deshalb sollte Selin ein neues Schema entwerfen. Autoren und Bücher kamen in zwei getrennte Tabellen. Zwischen den Tabellen gibt es eine Beziehung: Jedes Buch hat einen Fremdschlüssel, der auf die Autorennummer zeigt. Diese Nummer muss natürlich eindeutig sein.

Am Ende musste Selin die beiden Tabellen mit JOIN verknüpfen und die Bücher nach Autor gruppieren. Bei einigen Büchern stand im Feld für den Autor ein Nullwert, weil der Autor unbekannt war. Diese Bücher fehlten im Ergebnis, und Selin musste herausfinden, warum.`,
      ru: `На следующей неделе речь шла о нескольких таблицах. Катарина объяснила: «Если записать все данные в одну таблицу, возникает избыточность. Имя автора тогда, например, стоит в таблице сто раз».

Поэтому Селин должна была спроектировать новую схему. Авторы и книги попали в две отдельные таблицы. Между таблицами есть связь: у каждой книги есть внешний ключ, который указывает на номер автора. Этот номер, конечно, должен быть уникальным.

В конце Селин нужно было связать обе таблицы с помощью JOIN и сгруппировать книги по автору. У некоторых книг в поле автора стояло пустое значение, потому что автор был неизвестен. Этих книг не было в результате, и Селин должна была выяснить почему.`,
      gloss: { mehrere: 'несколько', einzige: 'единственный, одна', autors: 'автора', entwerfen: 'спроектировать', autoren: 'авторы', getrennte: 'отдельные', autorennummer: 'номер автора', join: 'JOIN (соединение таблиц в SQL)', fehlten: 'отсутствовали', herausfinden: 'выяснить', katharina: 'Катарина (имя)', entsteht: 'возникает', hundertmal: 'сто раз', selin: 'Селин (имя)', bücher: 'книг', kamen: 'попали', musste: 'пришлось, должен был', beiden: 'оба', autor: 'автор', einigen: 'нескольких', büchern: 'книгами', worauf: 'на чём', titel: 'название',},
      questions: [
        { q: 'Was entsteht, wenn alle Daten in einer Tabelle sind?', ru: 'Что возникает, если все данные в одной таблице?', options: ['Redundanz', 'Ein Fremdschlüssel', 'Ein Nullwert'], answer: 'Redundanz' },
        { q: 'Worauf zeigt der Fremdschlüssel?', ru: 'На что указывает внешний ключ?', options: ['Auf die Autorennummer', 'Auf das Jahr', 'Auf den Titel'], answer: 'Auf die Autorennummer' },
        { q: 'Warum fehlten einige Bücher im Ergebnis?', ru: 'Почему некоторых книг не было в результате?', options: ['Im Feld für den Autor stand ein Nullwert.', 'Die Bücher waren zu alt.', 'Die Tabelle war gelöscht.'], answer: 'Im Feld für den Autor stand ein Nullwert.' },
      ],
      translate: [
        { de: 'Wir verknüpfen zwei Tabellen.', ru: 'Мы связываем две таблицы.', wrongRu: ['Мы удаляем две таблицы.', 'Мы копируем одну таблицу.'] },
        { de: 'Die Nummer muss eindeutig sein.', ru: 'Номер должен быть уникальным.', wrongRu: ['Номер может повторяться.', 'Номер должен быть пустым.'] },
        { de: 'Wir gruppieren die Bücher nach Autor.', ru: 'Мы группируем книги по автору.', wrongRu: ['Мы сортируем книги по цене.', 'Мы удаляем книги автора.'] },
      ],
    },
  ],
};
