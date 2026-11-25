import type { Module } from '../types.ts';

// A2.2 informatik 02: lists and arrays (lesson 0), stacks, queues and trees (lesson 1).

export const module: Module = {
  id: 'informatik-a22-02-datenstrukturen', sphere: 'informatik', level: 'A2.2',
  title: 'Datenstrukturen', subtitle: 'Список, массив, индекс, стек, дерево: базовые структуры данных в работе разработчика.',
  words: [
    { id: 'inf-a22-02-datenstruktur', icon: 'Boxes', de: 'Datenstruktur', pos: 'noun', article: 'die', plural: 'Datenstrukturen', ru: 'структура данных', parts: ['Daten', 'struktur'], collocation: { de: 'eine Datenstruktur wählen', ru: 'выбрать структуру данных', accept: ['die Datenstruktur wählen'] }, example: { de: 'Für diese Aufgabe brauchen wir eine passende Datenstruktur.', ru: 'Для этой задачи нам нужна подходящая структура данных.', cloze: 'Datenstruktur' } },
    { id: 'inf-a22-02-liste', icon: 'List', imageQuery: 'shopping list', de: 'Liste', pos: 'noun', article: 'die', plural: 'Listen', ru: 'список', example: { de: 'Die Liste enthält die Namen aller Kunden.', ru: 'Список содержит имена всех клиентов.', cloze: 'Liste' } },
    { id: 'inf-a22-02-feld', icon: 'Brackets', de: 'Feld', pos: 'noun', article: 'das', plural: 'Felder', ru: 'массив (array); поле', note: 'В программировании das Feld = массив фиксированной длины; часто говорят и das Array.', example: { de: 'Ein Feld hat in Java eine feste Länge.', ru: 'Массив в Java имеет фиксированную длину.', cloze: 'Feld' } },
    { id: 'inf-a22-02-index', icon: 'Hash', de: 'Index', pos: 'noun', article: 'der', plural: 'Indizes', ru: 'индекс', note: 'Мн. ч.: die Indizes (в IT обычно) или die Indexe.', example: { de: 'Der erste Index ist null, nicht eins.', ru: 'Первый индекс — ноль, а не один.', cloze: 'Index' } },
    { id: 'inf-a22-02-element', icon: 'Box', de: 'Element', pos: 'noun', article: 'das', plural: 'Elemente', ru: 'элемент', collocation: { de: 'ein Element hinzufügen', ru: 'добавить элемент', accept: ['das Element hinzufügen'] }, example: { de: 'Wir fügen ein neues Element am Ende hinzu.', ru: 'Мы добавляем новый элемент в конец.', cloze: 'Element' } },
    { id: 'inf-a22-02-laenge', icon: 'MoveHorizontal', imageQuery: 'measuring tape', de: 'Länge', pos: 'noun', article: 'die', plural: 'Längen', ru: 'длина', example: { de: 'Die Länge der Liste ändert sich ständig.', ru: 'Длина списка постоянно меняется.', cloze: 'Länge' } },
    { id: 'inf-a22-02-sortieren', icon: 'ArrowDownAZ', de: 'sortieren', pos: 'verb', ru: 'сортировать', forms: 'er sortiert · hat sortiert', note: 'sortieren nach + Dat: nach Namen sortieren — сортировать по именам.', collocation: { de: 'eine Liste sortieren', ru: 'отсортировать список', accept: ['die Liste sortieren'] }, example: { de: 'Das Programm sortiert die Namen alphabetisch.', ru: 'Программа сортирует имена по алфавиту.', cloze: 'sortiert' } },
    { id: 'inf-a22-02-zugreifen', icon: 'MousePointerClick', de: 'zugreifen', pos: 'verb', ru: 'обращаться (к данным), получать доступ', forms: 'er greift zu · hat zugegriffen', note: 'Отделяемая приставка; zugreifen auf + Akk: auf ein Element zugreifen.', collocation: { de: 'auf ein Element zugreifen', ru: 'обратиться к элементу', accept: ['auf das Element zugreifen'] }, example: { de: 'Mit dem Index greift man direkt auf Elemente zu.', ru: 'По индексу можно напрямую обращаться к элементам.', cloze: 'greift' } },

    { id: 'inf-a22-02-stapel', icon: 'Layers', imageQuery: 'stack of plates', de: 'Stapel', pos: 'noun', article: 'der', plural: 'Stapel', ru: 'стек; стопка', note: 'В IT также der Stack. Принцип LIFO: последним пришёл — первым вышел.', example: { de: 'Das letzte Element auf dem Stapel kommt zuerst heraus.', ru: 'Последний элемент в стеке выходит первым.', cloze: 'Stapel' } },
    { id: 'inf-a22-02-warteschlange', icon: 'ListEnd', imageQuery: 'people waiting in line', de: 'Warteschlange', pos: 'noun', article: 'die', plural: 'Warteschlangen', ru: 'очередь', parts: ['Warte', 'schlange'], note: 'warten (ждать) + die Schlange (змея; очередь). В IT также die Queue, принцип FIFO.', example: { de: 'In der Warteschlange ist das erste Element zuerst dran.', ru: 'В очереди первый элемент обрабатывается первым.', cloze: 'Warteschlange' } },
    { id: 'inf-a22-02-baum', icon: 'Network', imageQuery: 'binary tree diagram', de: 'Baum', pos: 'noun', article: 'der', plural: 'Bäume', ru: 'дерево (в т. ч. структура данных)', example: { de: 'Ein Baum speichert Daten auf mehreren Ebenen.', ru: 'Дерево хранит данные на нескольких уровнях.', cloze: 'Baum' } },
    { id: 'inf-a22-02-knoten', icon: 'CircleDot', imageQuery: 'knot rope', de: 'Knoten', pos: 'noun', article: 'der', plural: 'Knoten', ru: 'узел', example: { de: 'Jeder Knoten speichert einen Wert.', ru: 'Каждый узел хранит значение.', cloze: 'Knoten' } },
    { id: 'inf-a22-02-wurzel', icon: 'Sprout', imageQuery: 'tree roots', de: 'Wurzel', pos: 'noun', article: 'die', plural: 'Wurzeln', ru: 'корень (дерева)', note: 'В информатике дерево рисуют «вверх ногами»: корень наверху.', example: { de: 'In der Informatik steht die Wurzel ganz oben.', ru: 'В информатике корень находится в самом верху.', cloze: 'Wurzel' } },
    { id: 'inf-a22-02-zeiger', icon: 'MoveRight', imageQuery: 'clock hand', de: 'Zeiger', pos: 'noun', article: 'der', plural: 'Zeiger', ru: 'указатель (pointer); стрелка (часов)', note: 'Zeiger auf + Akk: ein Zeiger auf den Knoten.', collocation: { de: 'einen Zeiger setzen', ru: 'установить указатель', accept: ['den Zeiger setzen'] }, example: { de: 'Der Zeiger zeigt auf den nächsten Knoten.', ru: 'Указатель указывает на следующий узел.', cloze: 'Zeiger' } },
    { id: 'inf-a22-02-entfernen', icon: 'ListX', de: 'entfernen', pos: 'verb', ru: 'удалять, убирать', forms: 'er entfernt · hat entfernt', note: 'Приставка ent- неотделяемая; + Akk, entfernen aus + Dat.', collocation: { de: 'ein Element entfernen', ru: 'удалить элемент', accept: ['das Element entfernen'] }, example: { de: 'Sie entfernt das oberste Element vom Stapel.', ru: 'Она удаляет верхний элемент из стека.', cloze: 'entfernt' } },
    { id: 'inf-a22-02-durchsuchen', icon: 'SearchCode', de: 'durchsuchen', pos: 'verb', ru: 'искать (по всему), просматривать', forms: 'er durchsucht · hat durchsucht', note: 'Неотделяемая приставка: er durchsucht die Liste; durchsuchen nach + Dat.', collocation: { de: 'eine Liste durchsuchen', ru: 'выполнить поиск по списку', accept: ['die Liste durchsuchen'] }, example: { de: 'Wir durchsuchen den Baum nach einem Namen.', ru: 'Мы ищем в дереве имя.', cloze: 'durchsuchen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Liste oder Feld?',
      de: `Mira arbeitet als Entwicklerin bei einer Logistikfirma in Dortmund. Letzte Woche sollte sie eine einfache Datenstruktur bauen: eine Liste mit den Namen aller Fahrer, die heute Pakete ausliefern.

Zuerst wollte Mira ein Feld benutzen. Ein Feld hat aber eine feste Länge, und es kamen immer neue Fahrer dazu. Deshalb hat sie eine Liste genommen, denn ihre Länge kann sich ändern.

Jedes Element der Liste hat einen Index. Der erste Index ist null, nicht eins. Das war für Mira am Anfang komisch. Mit dem Index kann man direkt auf ein Element zugreifen.

Danach musste sie die Namen alphabetisch sortieren. Ihr Kollege Jonas hat ihr gezeigt, dass Python dafür schon eine fertige Funktion hat.`,
      ru: `Мира работает разработчицей в логистической фирме в Дортмунде. На прошлой неделе ей нужно было создать простую структуру данных: список с именами всех водителей, которые сегодня развозят посылки.

Сначала Мира хотела использовать массив. Но у массива фиксированная длина, а водителей становилось всё больше. Поэтому она взяла список — его длина может меняться.

У каждого элемента списка есть индекс. Первый индекс — ноль, а не один. Для Миры это сначала было странно. С помощью индекса можно напрямую обратиться к элементу.

Потом ей нужно было отсортировать имена по алфавиту. Её коллега Йонас показал, что в Python для этого уже есть готовая функция.`,
      gloss: { dortmund: 'Дортмунд', aller: 'всех', fahrer: 'водители; водитель', genommen: 'взяла (nehmen)', fertige: 'готовая', miras: 'Миры (чей?)', mira: 'Мира (имя)', entwicklerin: 'разработчица', logistikfirma: 'логистическая фирма', bauen: 'создать, построить', kamen: '(kamen dazu) добавлялись', dazu: 'к этому', anfang: 'начало', musste: 'пришлось, должен был', jonas: 'Йонас (имя)', python: 'Python (язык программирования)', dafür: 'для этого',},
      questions: [
        { q: 'Was steht in Miras Liste?', ru: 'Что в списке Миры?', options: ['Die Namen der Fahrer', 'Die Preise der Pakete', 'Die Adressen der Kunden'], answer: 'Die Namen der Fahrer' },
        { q: 'Warum nimmt Mira kein Feld?', ru: 'Почему Мира не берёт массив?', options: ['Ein Feld hat eine feste Länge.', 'Ein Feld ist zu langsam.', 'Python hat keine Felder.'], answer: 'Ein Feld hat eine feste Länge.' },
        { q: 'Welcher ist der erste Index?', ru: 'Какой первый индекс?', options: ['Null', 'Eins', 'Zehn'], answer: 'Null' },
      ],
      translate: [
        { de: 'Die Liste kann ihre Länge ändern.', ru: 'Список может менять свою длину.', wrongRu: ['Список не может менять длину.', 'Массив может менять длину.'] },
        { de: 'Der erste Index ist null.', ru: 'Первый индекс — ноль.', wrongRu: ['Первый индекс — один.', 'Последний индекс — ноль.'] },
        { de: 'Python hat dafür eine fertige Funktion.', ru: 'В Python для этого есть готовая функция.', wrongRu: ['В Python для этого нет функции.', 'Для этого нужен другой язык.'] },
      ],
    },
    {
      lesson: 1, title: 'Teller, Kasse und Bäume',
      de: `Jeden Freitag gibt es in Miras Firma einen kurzen Vortrag für alle Entwickler. Diesmal ging es um weitere Datenstrukturen. Die Kollegin Frau Wagner begann mit einem Beispiel aus dem Alltag: In der Kantine steht ein Stapel Teller. Man nimmt immer den obersten Teller. So funktioniert auch ein Stapel im Computer: Das letzte Element wird zuerst entfernt.

Bei einer Warteschlange ist es umgekehrt. Wer zuerst kommt, ist zuerst dran – wie an der Kasse im Supermarkt.

Danach zeichnete sie einen Baum auf das Whiteboard. Ganz oben war die Wurzel, darunter kamen weitere Knoten. Jeder Knoten hatte einen Zeiger auf seine Kinder.

Jonas fragte: „Warum braucht man so einen Baum?“ Frau Wagner antwortete: „Einen sortierten Baum kann man viel schneller durchsuchen als eine lange Liste.“`,
      ru: `Каждую пятницу в фирме Миры бывает короткий доклад для всех разработчиков. На этот раз речь шла о других структурах данных. Коллега госпожа Вагнер начала с примера из жизни: в столовой стоит стопка тарелок. Всегда берут верхнюю тарелку. Так же работает и стек в компьютере: последний элемент удаляется первым.

С очередью наоборот. Кто пришёл первым, того и обслуживают первым — как на кассе в супермаркете.

Потом она нарисовала на доске дерево. Наверху был корень, под ним — другие узлы. У каждого узла был указатель на его потомков.

Йонас спросил: «Зачем нужно такое дерево?» Госпожа Вагнер ответила: «Отсортированное дерево можно просматривать гораздо быстрее, чем длинный список».`,
      gloss: { miras: 'Миры (чей?)', vortrag: 'доклад', alltag: 'повседневная жизнь', obersten: 'самую верхнюю', zeichnete: 'нарисовала', whiteboard: 'доска (маркерная)', sortierten: 'отсортированный', freitag: 'пятница', kurzen: 'короткий', diesmal: 'на этот раз', weitere: 'ещё, дополнительные', wagner: 'Вагнер (фамилия)', begann: 'начала', kantine: 'столовая (на работе)', teller: 'тарелка', umgekehrt: 'наоборот', oben: 'вверху', darunter: 'под этим', kamen: 'шли, располагались', jonas: 'Йонас (имя)', fragte: 'спросил(а)', antwortete: 'ответил', blatt: 'лист',},
      questions: [
        { q: 'Welches Beispiel gibt Frau Wagner für einen Stapel?', ru: 'Какой пример стека приводит госпожа Вагнер?', options: ['Teller in der Kantine', 'Die Kasse im Supermarkt', 'Einen Baum im Park'], answer: 'Teller in der Kantine' },
        { q: 'Wie funktioniert eine Warteschlange?', ru: 'Как работает очередь?', options: ['Wer zuerst kommt, ist zuerst dran.', 'Das letzte Element kommt zuerst.', 'Alle kommen gleichzeitig.'], answer: 'Wer zuerst kommt, ist zuerst dran.' },
        { q: 'Was ist ganz oben im Baum?', ru: 'Что на самом верху дерева?', options: ['Die Wurzel', 'Ein Blatt', 'Der Zeiger'], answer: 'Die Wurzel' },
      ],
      translate: [
        { de: 'Das letzte Element wird zuerst entfernt.', ru: 'Последний элемент удаляется первым.', wrongRu: ['Первый элемент удаляется последним.', 'Последний элемент никогда не удаляется.'] },
        { de: 'Wer zuerst kommt, ist zuerst dran.', ru: 'Кто пришёл первым, того и обслуживают первым.', wrongRu: ['Кто пришёл последним, того обслуживают первым.', 'Здесь никого не обслуживают.'] },
        { de: 'Ganz oben ist die Wurzel.', ru: 'На самом верху — корень.', wrongRu: ['В самом низу — корень.', 'На самом верху — список.'] },
      ],
    },
  ],
};
