import type { Module } from '../types.ts';

// A2.2 informatik 07: operating systems in depth — processes and threads (lesson 0), memory and file system (lesson 1).

export const module: Module = {
  id: 'informatik-a22-07-betriebssysteme', sphere: 'informatik', level: 'A2.2',
  title: 'Betriebssysteme vertieft', subtitle: 'Процессы, потоки, память и файловая система: как устроена операционная система.',
  words: [
    { id: 'inf-a22-07-prozess', icon: 'Activity', imageQuery: 'task manager', de: 'Prozess', pos: 'noun', article: 'der', plural: 'Prozesse', ru: 'процесс (запущенная программа)', collocation: { de: 'einen Prozess starten', ru: 'запустить процесс', accept: ['den Prozess starten'] }, example: { de: 'Jedes Programm läuft als eigener Prozess.', ru: 'Каждая программа работает как отдельный процесс.', cloze: 'Prozess' } },
    { id: 'inf-a22-07-thread', icon: 'Spline', imageQuery: 'thread spool', de: 'Thread', pos: 'noun', article: 'der', plural: 'Threads', ru: 'поток (выполнения)', note: 'В немецком обычно английское слово; реже — der Ausführungsstrang.', example: { de: 'Ein Prozess kann mehrere Threads haben.', ru: 'У процесса может быть несколько потоков.', cloze: 'Threads' } },
    { id: 'inf-a22-07-rechenzeit', icon: 'Hourglass', de: 'Rechenzeit', pos: 'noun', article: 'die', ru: 'процессорное (вычислительное) время', parts: ['Rechen', 'zeit'], note: 'Обычно без мн. ч.', example: { de: 'Das Spiel braucht sehr viel Rechenzeit.', ru: 'Игре нужно очень много процессорного времени.', cloze: 'Rechenzeit' } },
    { id: 'inf-a22-07-beenden', icon: 'CircleStop', de: 'beenden', pos: 'verb', ru: 'завершать, закрывать', forms: 'er beendet · hat beendet', note: 'Приставка be- неотделяемая; + Akk.', collocation: { de: 'einen Prozess beenden', ru: 'завершить процесс', accept: ['den Prozess beenden'] }, example: { de: 'Ich beende den hängenden Prozess im Terminal.', ru: 'Я завершаю зависший процесс в терминале.', cloze: 'beende' } },
    { id: 'inf-a22-07-treiber', icon: 'Cog', imageQuery: 'driver installation CD', de: 'Treiber', pos: 'noun', article: 'der', plural: 'Treiber', ru: 'драйвер', note: 'Мн. ч. совпадает с ед.: die Treiber.', example: { de: 'Für den neuen Drucker brauche ich einen Treiber.', ru: 'Для нового принтера мне нужен драйвер.', cloze: 'Treiber' } },
    { id: 'inf-a22-07-kern', icon: 'Atom', de: 'Kern', pos: 'noun', article: 'der', plural: 'Kerne', ru: 'ядро (процессора или ОС)', note: 'Ядро процессора — der Prozessorkern; ядро ОС — der Kernel / der Betriebssystemkern.', imageQuery: 'multi-core processor die', example: { de: 'Jeder Kern bearbeitet einen eigenen Thread.', ru: 'Каждое ядро обрабатывает свой поток.', cloze: 'Kern' } },
    { id: 'inf-a22-07-prioritaet', icon: 'ListOrdered', de: 'Priorität', pos: 'noun', article: 'die', plural: 'Prioritäten', ru: 'приоритет', collocation: { de: 'eine hohe Priorität haben', ru: 'иметь высокий приоритет', accept: ['hohe Priorität haben'] }, example: { de: 'Dieser Prozess hat eine hohe Priorität.', ru: 'У этого процесса высокий приоритет.', cloze: 'Priorität' } },
    { id: 'inf-a22-07-terminal', icon: 'Terminal', de: 'Terminal', pos: 'noun', article: 'das', plural: 'Terminals', ru: 'терминал', imageQuery: 'linux terminal window', example: { de: 'Im Terminal siehst du alle laufenden Prozesse.', ru: 'В терминале ты видишь все запущенные процессы.', cloze: 'Terminal' } },

    { id: 'inf-a22-07-speicherverwaltung', icon: 'MemoryStick', de: 'Speicherverwaltung', pos: 'noun', article: 'die', ru: 'управление памятью', parts: ['Speicher', 'verwaltung'], note: 'Speicher (память) + Verwaltung (управление). Обычно без мн. ч.', example: { de: 'Die Speicherverwaltung ist eine Aufgabe des Betriebssystems.', ru: 'Управление памятью — задача операционной системы.', cloze: 'Speicherverwaltung' } },
    { id: 'inf-a22-07-dateisystem', icon: 'FolderTree', de: 'Dateisystem', pos: 'noun', article: 'das', plural: 'Dateisysteme', ru: 'файловая система', parts: ['Datei', 'system'], example: { de: 'Linux und Windows verwenden verschiedene Dateisysteme.', ru: 'Linux и Windows используют разные файловые системы.', cloze: 'Dateisysteme' } },
    { id: 'inf-a22-07-zuweisen', icon: 'ArrowRightToLine', de: 'zuweisen', pos: 'verb', ru: 'выделять, назначать', forms: 'er weist zu · hat zugewiesen', note: 'Отделяемая приставка; jemandem (Dat) etwas (Akk) zuweisen.', collocation: { de: 'Speicher zuweisen', ru: 'выделить память', accept: ['den Speicher zuweisen'] }, example: { de: 'Das System weist dem Prozess Speicher zu.', ru: 'Система выделяет процессу память.', cloze: 'weist' } },
    { id: 'inf-a22-07-verzeichnis', icon: 'FolderOpen', imageQuery: 'file folders', de: 'Verzeichnis', pos: 'noun', article: 'das', plural: 'Verzeichnisse', ru: 'каталог, директория', note: 'В быту чаще: der Ordner (папка).', example: { de: 'Wechsle mit cd in ein anderes Verzeichnis.', ru: 'Перейди с помощью cd в другой каталог.', cloze: 'Verzeichnis' } },
    { id: 'inf-a22-07-pfad', icon: 'Route', imageQuery: 'footpath', de: 'Pfad', pos: 'noun', article: 'der', plural: 'Pfade', ru: 'путь (к файлу)', collocation: { de: 'den Pfad angeben', ru: 'указать путь', accept: ['einen Pfad angeben'] }, example: { de: 'Gib den vollständigen Pfad zur Datei an.', ru: 'Укажи полный путь к файлу.', cloze: 'Pfad' } },
    { id: 'inf-a22-07-systemaufruf', icon: 'Cpu', de: 'Systemaufruf', pos: 'noun', article: 'der', plural: 'Systemaufrufe', ru: 'системный вызов', parts: ['System', 'aufruf'], example: { de: 'Das Programm macht einen Systemaufruf.', ru: 'Программа делает системный вызов.', cloze: 'Systemaufruf' } },
    { id: 'inf-a22-07-hochfahren', icon: 'Power', imageQuery: 'computer booting', de: 'hochfahren', pos: 'verb', ru: 'загружаться, запускаться (о компьютере)', forms: 'er fährt hoch · ist hochgefahren', note: 'Den Rechner hochfahren (hat) — включить; der Rechner fährt hoch (ist) — загружается. Противоположность: herunterfahren.', example: { de: 'Der Rechner fährt in zwanzig Sekunden hoch.', ru: 'Компьютер загружается за двадцать секунд.', cloze: 'fährt' } },
    { id: 'inf-a22-07-virtuell', icon: 'Boxes', de: 'virtuell', pos: 'adj', ru: 'виртуальный', collocation: { de: 'virtueller Speicher', ru: 'виртуальная память', accept: ['der virtuelle Speicher'] }, example: { de: 'Jeder Prozess bekommt seinen eigenen virtuellen Speicher.', ru: 'Каждый процесс получает собственную виртуальную память.', cloze: 'virtuellen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Warum ist der Laptop so langsam?',
      de: `Tobias und Aylin arbeiten am Abend noch zusammen an einem wichtigen Update für die Verleih-App. Plötzlich wurde Tobias' Laptop sehr langsam, und der Lüfter war laut.

Aylin öffnete das Terminal und gab den Befehl top ein. Jetzt konnten sie alle Prozesse sehen. Ein Prozess brauchte fast die gesamte Rechenzeit: ein altes Programm, das Tobias vergessen hatte. „Es läuft mit hoher Priorität und benutzt alle Kerne gleichzeitig“, erklärte Aylin.

Tobias wollte wissen, ob ein Prozess mehrere Aufgaben gleichzeitig erledigen kann. „Ja, dafür gibt es Threads“, sagte Aylin. „Ein Prozess kann viele Threads haben, und das Betriebssystem verteilt sie auf die Kerne.“ Dann beendete sie den Prozess mit dem Befehl kill. Nach wenigen Sekunden war der Laptop wieder schnell.`,
      ru: `Вечером Тобиас и Айлин ещё вместе работают над важным обновлением приложения проката. Вдруг ноутбук Тобиаса стал очень медленным, а вентилятор шумел.

Айлин открыла терминал и ввела команду top. Теперь они видели все процессы. Один процесс занимал почти всё процессорное время: старая программа, о которой Тобиас забыл. «Он работает с высоким приоритетом и использует все ядра одновременно», — объяснила Айлин.

Тобиас хотел знать, может ли процесс выполнять несколько задач одновременно. «Да, для этого есть потоки, — сказала Айлин. — У процесса может быть много потоков, и операционная система распределяет их по ядрам». Потом она завершила процесс командой kill. Через несколько секунд ноутбук снова работал быстро.`,
      gloss: { 'verleih-app': 'приложение проката', top: 'top (команда Linux)', gesamte: 'весь, всё', mehrere: 'несколько', beendete: 'завершила', kill: 'kill (команда завершения процесса)', präsentation: 'презентация', tobias: 'Тобиас (имя)', aylin: 'Айлин (имя)', wichtigen: 'важной', öffnete: 'открыла', konnten: 'могли', brauchte: 'занимал, использовал', hoher: 'высоком', dafür: 'для этого', wenigen: 'немногих, нескольких', woran: 'по чему, как',},
      questions: [
        { q: 'Woran arbeiten Tobias und Aylin am Abend?', ru: 'Над чем Тобиас и Айлин работают вечером?', options: ['An einem Update für die App', 'An einer Präsentation', 'An einem neuen Laptop'], answer: 'An einem Update für die App' },
        { q: 'Was zeigt der Befehl top?', ru: 'Что показывает команда top?', options: ['Alle Prozesse', 'Alle Dateien', 'Alle Benutzer'], answer: 'Alle Prozesse' },
        { q: 'Wie beendet Aylin den Prozess?', ru: 'Как Айлин завершает процесс?', options: ['Mit dem Befehl kill', 'Sie startet den Laptop neu.', 'Sie löscht das Programm.'], answer: 'Mit dem Befehl kill' },
      ],
      translate: [
        { de: 'Der Prozess braucht die gesamte Rechenzeit.', ru: 'Процесс занимает всё процессорное время.', wrongRu: ['Процесс почти не использует процессор.', 'Процесс занимает всю память диска.'] },
        { de: 'Ein Prozess kann viele Threads haben.', ru: 'У процесса может быть много потоков.', wrongRu: ['У процесса может быть только один поток.', 'У потока может быть много процессов.'] },
        { de: 'Sie beendet den Prozess.', ru: 'Она завершает процесс.', wrongRu: ['Она запускает процесс.', 'Она копирует процесс.'] },
      ],
    },
    {
      lesson: 1, title: 'Speicher und Dateien',
      de: `Am nächsten Tag gab es in der Firma eine Schulung für neue Mitarbeiter. Die Administratorin Frau Krause erklärte, dass jeder Prozess seinen eigenen virtuellen Speicher bekommt. Das Betriebssystem weist ihm Speicher zu, und wenn der Prozess endet, wird der Speicher wieder freigegeben. Ein Prozess darf nicht einfach den Speicher eines anderen Prozesses lesen.

Danach sprach sie über das Dateisystem. Dateien liegen in Verzeichnissen, und jede Datei hat einen Pfad, der zeigt, wo sie liegt. Außerdem hat jede Datei Berechtigungen: Sie bestimmen, wer die Datei lesen oder ändern darf.

Am Nachmittag wollte Tobias auf dem Server eine Datei im Verzeichnis eines anderen Benutzers öffnen. Das System zeigte nur eine Fehlermeldung, weil er keine Berechtigung hatte. Aylin lachte: „Das ist kein Fehler, das ist Sicherheit!“`,
      ru: `На следующий день в фирме было обучение для новых сотрудников. Администратор госпожа Краузе объяснила, что каждый процесс получает собственную виртуальную память. Операционная система выделяет ему память, а когда процесс завершается, память снова освобождается. Процесс не может просто так читать память другого процесса.

Потом она рассказала о файловой системе. Файлы лежат в каталогах, и у каждого файла есть путь, который показывает, где он находится. Кроме того, у каждого файла есть права доступа: они определяют, кто может читать или изменять файл.

После обеда Тобиас хотел открыть на сервере файл в каталоге другого пользователя. Система показала только сообщение об ошибке, потому что у него не было прав. Айлин засмеялась: «Это не ошибка, это безопасность!»`,
      gloss: { administratorin: 'администратор (женщина)', krause: 'Краузе (фамилия)', prozesses: 'процесса', sprach: 'говорила (sprechen)', verzeichnissen: 'каталогах', bestimmen: 'определяют', benutzers: 'пользователя', sicherheit: 'безопасность', eigenen: 'собственные', endet: 'заканчивается', außerdem: 'кроме того', nachmittag: 'вторая половина дня', tobias: 'Тобиас (имя)', system: 'система', zeigte: 'показала', aylin: 'Айлин (имя)', lachte: 'засмеялся / засмеялась',},
      questions: [
        { q: 'Wer erklärt die Speicherverwaltung?', ru: 'Кто объясняет управление памятью?', options: ['Die Administratorin Frau Krause', 'Aylin', 'Ein Kunde'], answer: 'Die Administratorin Frau Krause' },
        { q: 'Was zeigt der Pfad?', ru: 'Что показывает путь?', options: ['Wo eine Datei liegt', 'Wie groß eine Datei ist', 'Wer die Datei geschrieben hat'], answer: 'Wo eine Datei liegt' },
        { q: 'Warum kann Tobias die Datei nicht öffnen?', ru: 'Почему Тобиас не может открыть файл?', options: ['Er hat keine Berechtigung.', 'Die Datei ist leer.', 'Der Server ist aus.'], answer: 'Er hat keine Berechtigung.' },
      ],
      translate: [
        { de: 'Jeder Prozess bekommt eigenen Speicher.', ru: 'Каждый процесс получает собственную память.', wrongRu: ['Все процессы используют одну память.', 'Процесс не получает памяти.'] },
        { de: 'Jede Datei hat einen Pfad.', ru: 'У каждого файла есть путь.', wrongRu: ['У каждого файла есть пароль.', 'У каталога нет пути.'] },
        { de: 'Ich habe keine Berechtigung.', ru: 'У меня нет прав доступа.', wrongRu: ['У меня есть все права.', 'У меня нет пароля.'] },
      ],
    },
  ],
};
