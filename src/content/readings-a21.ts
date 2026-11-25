import type { Reading } from './types.ts';

// Texts that close the A2.1 lessons. Präsens and Perfekt, modal verbs, subordinate clauses
// with weil / dass / wenn, separable verbs; lesson words in natural forms, every other word is glossed.

export const cyberA21Readings: Reading[] = [
  {
    lesson: 0, title: 'Ein Angriff auf die Bibliothek',
    de: `Jonas studiert Informatik an der TU Wien und arbeitet nebenbei in der IT-Abteilung. Am Montag hat es einen Angriff auf den Server der Bibliothek gegeben. Ein Angreifer hat eine Schwachstelle in einer alten Software gefunden und sie ausgenutzt.

Seine Chefin, Frau Berger, erklärt ihm: „Der Angreifer konnte die Sicherheitslücke nur ausnutzen, weil niemand das Update installiert hat.“ Zum Glück waren die Daten sicher, denn die Verschlüsselung hat funktioniert. Der Angreifer hat nur unlesbare Zeichen gesehen.

Jetzt muss das Team alle Systeme prüfen. Frau Berger sagt außerdem, dass alle Studierenden die Zwei-Faktor-Authentifizierung aktivieren sollen. Am Abend schreibt Jonas eine Nachricht an seine Freunde: „Verschlüsselt bitte eure Festplatten und aktiviert die Zwei-Faktor-Authentifizierung! Das dauert nur fünf Minuten.“`,
    ru: `Йонас изучает информатику в TU Wien и подрабатывает в IT-отделе. В понедельник была атака на сервер библиотеки. Злоумышленник нашёл уязвимость в старой программе и воспользовался ею.

Его начальница, госпожа Бергер, объясняет ему: «Злоумышленник смог воспользоваться брешью в безопасности только потому, что никто не установил обновление». К счастью, данные были в безопасности, потому что шифрование сработало. Злоумышленник увидел только нечитаемые символы.

Теперь команда должна проверить все системы. Госпожа Бергер ещё говорит, что все студенты должны включить двухфакторную аутентификацию. Вечером Йонас пишет сообщение друзьям: «Пожалуйста, зашифруйте свои жёсткие диски и включите двухфакторную аутентификацию! Это займёт всего пять минут».`,
    gloss: {
      jonas: 'Йонас (имя)', berger: 'Бергер (фамилия)', informatik: 'информатика', tu: 'TU — Технический университет', wien: 'Вена',
      nebenbei: 'параллельно, в качестве подработки', 'it-abteilung': 'IT-отдел', gegeben: '(es hat … gegeben) было, имелось', bibliothek: 'библиотека', software: 'программа, ПО',
      ausgenutzt: 'воспользовался (ausnutzen)', chefin: 'начальница', glück: 'счастье, удача (zum Glück = к счастью)', unlesbare: 'нечитаемые', zeichen: 'символы, знаки',
      team: 'команда', systeme: 'системы', prüfen: 'проверить', außerdem: 'кроме того', studierenden: 'студенты (Studierende)', aktivieren: 'включить, активировать', aktiviert: 'включите (ihr-форма)',
      verschlüsselt: 'зашифруйте (ihr-форма); зашифрован', dauert: 'длится, занимает', geschlossen: 'закрыта', ausgeschaltet: 'выключил',
    },
    questions: [
      { q: 'Was hat der Angreifer ausgenutzt?', ru: 'Чем воспользовался злоумышленник?', options: ['Eine Schwachstelle in einer alten Software', 'Ein schwaches Passwort von Jonas', 'Einen Fehler in der Firewall'], answer: 'Eine Schwachstelle in einer alten Software' },
      { q: 'Warum konnte der Angreifer die Sicherheitslücke ausnutzen?', ru: 'Почему злоумышленник смог воспользоваться брешью?', options: ['Weil niemand das Update installiert hat.', 'Weil das WLAN unsicher war.', 'Weil Jonas sein Passwort vergessen hat.'], answer: 'Weil niemand das Update installiert hat.' },
      { q: 'Warum waren die Daten sicher?', ru: 'Почему данные были в безопасности?', options: ['Weil die Verschlüsselung funktioniert hat.', 'Weil die Bibliothek geschlossen war.', 'Weil Jonas den Server ausgeschaltet hat.'], answer: 'Weil die Verschlüsselung funktioniert hat.' },
      { q: 'Was sollen alle Studierenden machen?', ru: 'Что должны сделать все студенты?', options: ['Die Zwei-Faktor-Authentifizierung aktivieren', 'Ein neues Konto machen', 'Die alte Software löschen'], answer: 'Die Zwei-Faktor-Authentifizierung aktivieren' },
    ],
    translate: [
      { de: 'Der Angreifer hat eine Schwachstelle gefunden.', ru: 'Злоумышленник нашёл уязвимость.', wrongRu: ['Злоумышленник ищет уязвимость.', 'Админ нашёл уязвимость.', 'Злоумышленник не нашёл уязвимость.'] },
      { de: 'Die Verschlüsselung hat die Daten geschützt.', ru: 'Шифрование защитило данные.', wrongRu: ['Шифрование удалило данные.', 'Файрвол защитил данные.', 'Шифрование не защитило данные.'] },
      { de: 'Bitte aktiviert die Zwei-Faktor-Authentifizierung!', ru: 'Пожалуйста, включите двухфакторную аутентификацию!', wrongRu: ['Пожалуйста, отключите двухфакторную аутентификацию!', 'Пожалуйста, включите шифрование!'] },
    ],
  },
  {
    lesson: 1, title: 'Eine Mail vom Rektorat?',
    de: `Am Freitag bekommt Lena, eine Studentin an der TU Wien, eine E-Mail. Der Absender ist angeblich das Rektorat: „Ihr Zugriff auf TISS endet heute. Klicken Sie auf den Link und geben Sie Ihr Passwort ein!“ Lena wird misstrauisch, weil die Adresse komisch aussieht. Sie denkt: Das ist bestimmt eine Phishing-Mail!

Sie klickt nicht auf den Link, sondern meldet die Mail der IT-Abteilung. Dort arbeitet Jonas. Er erklärt ihr, dass Angreifer mit solchen Mails Passwörter stehlen. Manchmal ist im Anhang auch Schadsoftware. Wenn man den Anhang öffnet, kann ein Angreifer auf den Computer zugreifen.

„Die Firewall blockiert viel, aber nicht alles“, sagt Jonas. „Deshalb ist eine Datensicherung so wichtig.“ Am Abend macht Lena eine Datensicherung von ihrer Festplatte. Jetzt fühlt sie sich viel sicherer.`,
    ru: `В пятницу Лена, студентка TU Wien, получает электронное письмо. Отправитель — якобы ректорат: «Ваш доступ к TISS заканчивается сегодня. Кликните по ссылке и введите свой пароль!» Лена начинает подозревать неладное, потому что адрес выглядит странно. Она думает: это точно фишинговое письмо!

Она не кликает по ссылке, а сообщает о письме в IT-отдел. Там работает Йонас. Он объясняет ей, что злоумышленники с помощью таких писем крадут пароли. Иногда во вложении ещё и вредоносная программа. Если открыть вложение, злоумышленник может получить доступ к компьютеру.

«Файрвол блокирует многое, но не всё», — говорит Йонас. «Поэтому резервная копия так важна». Вечером Лена делает резервную копию своего жёсткого диска. Теперь она чувствует себя гораздо спокойнее.`,
    gloss: {
      lena: 'Лена (имя)', jonas: 'Йонас (имя)', tu: 'TU — Технический университет', wien: 'Вена', freitag: 'пятница', mail: 'письмо (e-mail)', mails: 'письма',
      absender: 'отправитель', angeblich: 'якобы', rektorat: 'ректорат', tiss: 'TISS (учебный портал TU Wien)', endet: 'заканчивается', klicken: 'кликните', link: 'ссылка',
      geben: '(geben … ein) введите', ein: '(eingeben) приставка: ввести; один, какой-то', misstrauisch: 'недоверчивый (wird misstrauisch = начинает подозревать)', wird: 'становится',
      adresse: 'адрес', aussieht: 'выглядит (aussehen)', bestimmt: 'наверняка, точно', meldet: 'сообщает (о чём-то кому-то)', 'it-abteilung': 'IT-отдел', solchen: 'такими',
      anhang: 'вложение (в письме)', blockiert: 'блокирует', fühlt: 'чувствует', sicherer: 'безопаснее, увереннее', englisch: 'английский', geschickt: 'отправил(а)',
    },
    questions: [
      { q: 'Wer hat angeblich die E-Mail geschickt?', ru: 'Кто якобы отправил письмо?', options: ['Das Rektorat', 'Die IT-Abteilung', 'Jonas'], answer: 'Das Rektorat' },
      { q: 'Warum wird Lena misstrauisch?', ru: 'Почему Лена начинает подозревать неладное?', options: ['Weil die Adresse komisch aussieht.', 'Weil die Mail auf Englisch ist.', 'Weil sie kein Konto hat.'], answer: 'Weil die Adresse komisch aussieht.' },
      { q: 'Was macht Lena mit der Mail?', ru: 'Что Лена делает с письмом?', options: ['Sie meldet sie der IT-Abteilung.', 'Sie klickt auf den Link.', 'Sie schickt sie an ihre Freunde.'], answer: 'Sie meldet sie der IT-Abteilung.' },
      { q: 'Was macht Lena am Abend?', ru: 'Что Лена делает вечером?', options: ['Sie macht eine Datensicherung.', 'Sie installiert eine Firewall.', 'Sie ändert ihr Passwort.'], answer: 'Sie macht eine Datensicherung.' },
    ],
    translate: [
      { de: 'Lena meldet die Phishing-Mail der IT-Abteilung.', ru: 'Лена сообщает о фишинговом письме в IT-отдел.', wrongRu: ['Лена пересылает фишинговое письмо друзьям.', 'Йонас сообщает о фишинговом письме в IT-отдел.', 'Лена не сообщает о фишинговом письме в IT-отдел.'] },
      { de: 'Die Angreifer wollen Passwörter stehlen.', ru: 'Злоумышленники хотят украсть пароли.', wrongRu: ['Злоумышленники уже украли пароли.', 'Злоумышленники хотят изменить пароли.', 'Злоумышленники хотят украсть данные.'] },
      { de: 'Die Firewall blockiert nicht alles.', ru: 'Файрвол блокирует не всё.', wrongRu: ['Файрвол блокирует всё.', 'Антивирус блокирует не всё.'] },
    ],
  },
];

export const informatikA21Readings: Reading[] = [
  {
    lesson: 0, title: 'Der erste Arbeitstag',
    de: `Sophie ist Junior-Entwicklerin und hat heute ihren ersten Arbeitstag bei einer IT-Firma in Berlin. Paul aus dem IT-Support gibt ihr einen Laptop. Aber die Verbindung zum Server ist sehr langsam. Paul sagt: „Das Netzwerk hat heute ein Problem. Wir müssen ein bisschen warten.“

Sophie will ein Programm installieren, aber das geht nicht. Auf dem Laptop ist noch ein altes Betriebssystem. Paul erklärt ihr, dass sie zuerst das Betriebssystem aktualisieren muss. Das Update dauert fast eine halbe Stunde.

Danach startet Sophie das Programm, aber es zeigt einen Fehler. Sophie ist nervös, weil um zwölf schon die erste Besprechung ist. Paul schaut sich den Fehler an und lacht: „Du hast nur das falsche Passwort eingegeben!“ Sophie lacht auch. Zum Glück funktioniert jetzt alles.`,
    ru: `Софи — младший разработчик, и сегодня её первый рабочий день в IT-фирме в Берлине. Пауль из IT-поддержки выдаёт ей ноутбук. Но соединение с сервером очень медленное. Пауль говорит: «У сети сегодня проблема. Придётся немного подождать».

Софи хочет установить программу, но не получается. На ноутбуке ещё старая операционная система. Пауль объясняет, что сначала нужно обновить операционную систему. Обновление длится почти полчаса.

Потом Софи запускает программу, но та показывает ошибку. Софи нервничает, потому что уже в двенадцать первое совещание. Пауль смотрит на ошибку и смеётся: «Ты просто ввела неправильный пароль!» Софи тоже смеётся. К счастью, теперь всё работает.`,
    gloss: { 'junior-entwicklerin': 'младший разработчик (женщина)', arbeitstag: 'рабочий день', 'it-firma': 'IT-фирма', kaputter: 'сломанный', sophie: 'Софи (имя)', berlin: 'Берлин', paul: 'Пауль (имя)', 'it-support': 'IT-поддержка', bisschen: 'немного (ein bisschen)', halbe: 'половину', lacht: 'смеётся', glück: 'счастье; (zum Glück) к счастью', geschäft: 'магазин',},
    questions: [
        { q: 'Wo arbeitet Sophie?', ru: 'Где работает Софи?', options: ['Bei einer IT-Firma in Berlin', 'An einer Schule', 'In einem Geschäft'], answer: 'Bei einer IT-Firma in Berlin' },
        { q: 'Was muss Sophie zuerst aktualisieren?', ru: 'Что Софи должна сначала обновить?', options: ['Das Betriebssystem', 'Das Passwort', 'Den Server'], answer: 'Das Betriebssystem' },
        { q: 'Was war der Fehler?', ru: 'В чём была ошибка?', options: ['Das falsche Passwort', 'Ein Virus', 'Ein kaputter Laptop'], answer: 'Das falsche Passwort' },
      ],
    translate: [
        { de: 'Das Netzwerk hat heute ein Problem.', ru: 'У сети сегодня проблема.', wrongRu: ['Сеть сегодня работает отлично.', 'У сервера сегодня выходной.'] },
        { de: 'Ich muss das Betriebssystem aktualisieren.', ru: 'Мне нужно обновить операционную систему.', wrongRu: ['Мне нужно удалить операционную систему.', 'Мне нужно купить новый ноутбук.'] },
        { de: 'Das Programm zeigt einen Fehler.', ru: 'Программа показывает ошибку.', wrongRu: ['Программа работает без ошибок.', 'Программа не запускается.'] },
      ],
  },
  {
    lesson: 1, title: 'Eine App für die Besprechungsräume',
    de: `Mehmet und Sophie programmieren zusammen eine kleine Anwendung für die Firma. Die Anwendung zeigt den Kollegen, welche Besprechungsräume gerade frei sind. Mehmet kennt schon Java, aber für das Projekt nehmen sie Python. Sophie findet, dass Python eine gute Programmiersprache für Anfänger ist.

Am Mittwoch testen sie die App mit zehn Benutzern. Plötzlich erscheint eine Fehlermeldung: „Nicht genug Speicher“. Die Festplatte von Mehmets Laptop ist fast voll, denn er hat dort viele Filme gespeichert.

Sophie lacht und löscht zuerst ein paar alte Dateien. Dann speichern sie die Daten auf dem Server der Firma. Danach funktioniert die Anwendung ohne Probleme, und die Kollegen sind zufrieden. Mehmet sagt: „Nächste Woche räume ich meine Festplatte auf, versprochen!“`,
    ru: `Мехмет и Софи вместе программируют небольшое приложение для фирмы. Приложение показывает коллегам, какие переговорные сейчас свободны. Мехмет уже знает Java, но для проекта они берут Python. Софи считает, что Python — хороший язык программирования для начинающих.

В среду они тестируют приложение с десятью пользователями. Вдруг появляется сообщение об ошибке: «Недостаточно памяти». Жёсткий диск ноутбука Мехмета почти заполнен, потому что он хранит там много фильмов.

Софи смеётся и сначала удаляет несколько старых файлов. Потом они сохраняют данные на сервере фирмы. После этого приложение работает без проблем, и коллеги довольны. Мехмет говорит: «На следующей неделе я разберу свой жёсткий диск, обещаю!»`,
    gloss: { mehmet: 'Мехмет (имя)', besprechungsräume: 'переговорные комнаты', benutzern: 'пользователями', mehmets: 'Мехмета (чей?)', filme: 'фильмы', versprochen: 'обещаю', kantine: 'столовая (на работе)', sophie: 'Софи (имя)', java: 'Java (язык программирования)', python: 'Python (язык программирования)', anfänger: 'начинающие', mittwoch: 'среда', erscheint: 'появляется', genug: 'достаточно', lacht: 'смеётся', paar: 'пара (ein paar = несколько)', zufrieden: 'довольный, довольны', freie: 'свободные', c: 'C (в C++ — язык программирования)',},
    questions: [
        { q: 'Was zeigt die App?', ru: 'Что показывает приложение?', options: ['Freie Besprechungsräume', 'Das Essen in der Kantine', 'Den Zeitplan der Busse'], answer: 'Freie Besprechungsräume' },
        { q: 'Welche Programmiersprache nehmen sie?', ru: 'Какой язык программирования они берут?', options: ['Python', 'Java', 'C++'], answer: 'Python' },
        { q: 'Warum ist Mehmets Festplatte voll?', ru: 'Почему диск Мехмета заполнен?', options: ['Er hat viele Filme gespeichert.', 'Er hat zu viele Programme.', 'Die Festplatte ist kaputt.'], answer: 'Er hat viele Filme gespeichert.' },
      ],
    translate: [
        { de: 'Die Festplatte ist fast voll.', ru: 'Жёсткий диск почти заполнен.', wrongRu: ['Жёсткий диск совсем пустой.', 'Жёсткий диск сломан.'] },
        { de: 'Wir speichern die Daten auf dem Server.', ru: 'Мы сохраняем данные на сервере.', wrongRu: ['Мы удаляем данные с сервера.', 'Мы скачиваем данные с сервера.'] },
        { de: 'Python ist eine gute Programmiersprache.', ru: 'Python — хороший язык программирования.', wrongRu: ['Python — плохой язык программирования.', 'Python — это операционная система.'] },
      ],
  },
];

export const matheA21Readings: Reading[] = [
  {
    lesson: 0, title: 'Die erste Vorlesung',
    de: `Am Montag sitzt Elif zum ersten Mal in der Vorlesung „Analysis 1“. Der Hörsaal ist voll, und der Professor beginnt sofort. Zuerst schreibt er eine Definition an die Tafel: die Menge der natürlichen Zahlen. Dann zeigt er eine Funktion mit einer Variablen.

Danach beweist er einen Satz. Der Beweis ist nur eine halbe Seite lang, aber Elif versteht ihn nicht. Sie denkt: „In der Schule haben wir nur Gleichungen gelöst. Hier müssen wir alles beweisen!“

Nach der Vorlesung spricht sie mit ihrem Studienkollegen Tobias. Er sagt, dass es am Anfang allen so geht. „Wenn du den Beweis zu Hause noch einmal langsam liest, verstehst du ihn bestimmt.“ Am Abend liest Elif ihre Notizen und versteht endlich den Beweis. Sie ist sehr stolz auf sich.`,
    ru: `В понедельник Элиф впервые сидит на лекции «Анализ 1». Аудитория полная, и профессор сразу начинает. Сначала он пишет на доске определение: множество натуральных чисел. Потом он показывает функцию с одной переменной.

После этого он доказывает теорему. Доказательство длиной всего полстраницы, но Элиф его не понимает. Она думает: «В школе мы только решали уравнения. А здесь нам нужно всё доказывать!»

После лекции она говорит со своим однокурсником Тобиасом. Он говорит, что поначалу у всех так. «Если ты дома ещё раз медленно прочитаешь доказательство, то наверняка поймёшь его». Вечером Элиф читает свои записи и наконец понимает доказательство. Она очень гордится собой.`,
    gloss: {
      elif: 'Элиф (имя)', tobias: 'Тобиас (имя)', mal: 'раз (zum ersten Mal = впервые)', analysis: 'математический анализ', hörsaal: 'лекционная аудитория', voll: 'полный',
      professor: 'профессор', tafel: 'доска', natürlichen: 'натуральных', halbe: 'половина (eine halbe Seite = полстраницы)', seite: 'страница', lang: 'длиной',
      spricht: 'говорит, разговаривает', studienkollegen: 'однокурсником (Studienkollege, австр.)', anfang: 'начало (am Anfang = поначалу)', allen: 'всем',
      geht: '(es geht allen so) у всех так', einmal: 'раз (noch einmal = ещё раз)', liest: 'читает; прочитаешь', verstehst: '(ты) понимаешь; поймёшь', bestimmt: 'наверняка',
      notizen: 'записи, конспект', stolz: 'гордый (stolz auf sich = гордится собой)', unendlich: 'бесконечно',
    },
    questions: [
      { q: 'Was schreibt der Professor zuerst an die Tafel?', ru: 'Что профессор сначала пишет на доске?', options: ['Eine Definition', 'Eine Gleichung', 'Einen Beweis'], answer: 'Eine Definition' },
      { q: 'Was hat Elif in der Schule gemacht?', ru: 'Что Элиф делала в школе?', options: ['Sie hat nur Gleichungen gelöst.', 'Sie hat viele Sätze bewiesen.', 'Sie hat Funktionen programmiert.'], answer: 'Sie hat nur Gleichungen gelöst.' },
      { q: 'Was sagt Tobias?', ru: 'Что говорит Тобиас?', options: ['Am Anfang geht es allen so.', 'Der Beweis ist falsch.', 'Die Vorlesung ist zu leicht.'], answer: 'Am Anfang geht es allen so.' },
      { q: 'Wann versteht Elif den Beweis?', ru: 'Когда Элиф понимает доказательство?', options: ['Am Abend zu Hause', 'Sofort in der Vorlesung', 'Am nächsten Tag in der Übung'], answer: 'Am Abend zu Hause' },
    ],
    translate: [
      { de: 'Der Professor beweist einen Satz.', ru: 'Профессор доказывает теорему.', wrongRu: ['Профессор объясняет теорему.', 'Студентка доказывает теорему.', 'Профессор доказал теорему.'] },
      { de: 'Der Beweis ist nur eine halbe Seite lang.', ru: 'Доказательство длиной всего полстраницы.', wrongRu: ['Доказательство длиной целую страницу.', 'Определение длиной всего полстраницы.'] },
      { de: 'Die Menge der natürlichen Zahlen ist unendlich.', ru: 'Множество натуральных чисел бесконечно.', wrongRu: ['Множество натуральных чисел конечно.', 'Множество чётных чисел бесконечно.'] },
    ],
  },
  {
    lesson: 1, title: 'Beispiele für die Übung',
    de: `Jeden Donnerstag hat Elif eine Übung. Dort muss sie manchmal an der Tafel ein Beispiel vorrechnen. Diese Woche hat sie fünf Beispiele bekommen, und sie rechnet sie mit Tobias in der Bibliothek.

Beim ersten Beispiel müssen sie einen Bruch kürzen. Das ist leicht. Beim zweiten Beispiel geht es um eine Wurzel: Ist die Wurzel aus zwei ein Bruch? Tobias weiß es nicht. Elif liest die Definition im Skript noch einmal genau. Dann sagt sie: „Angenommen, es gilt: Die Wurzel aus zwei ist ein Bruch. Daraus folgt ein Widerspruch. Also ist sie kein Bruch!“

Am Donnerstag rechnet Elif genau dieses Beispiel an der Tafel vor. Der Tutor ist zufrieden. Danach geht sie mit Tobias in die Vorlesung, weil sie heute nicht zu spät kommen wollen.`,
    ru: `Каждый четверг у Элиф практическое занятие. Там ей иногда нужно решать задачу у доски. На этой неделе ей дали пять задач, и она решает их с Тобиасом в библиотеке.

В первой задаче им нужно сократить дробь. Это легко. Во второй задаче речь идёт о корне: является ли корень из двух дробью? Тобиас не знает. Элиф ещё раз внимательно читает определение в конспекте. Потом она говорит: «Допустим, выполняется: корень из двух — это дробь. Отсюда следует противоречие. Значит, это не дробь!»

В четверг Элиф решает именно эту задачу у доски. Тьютор доволен. Потом она идёт с Тобиасом на лекцию, потому что сегодня они не хотят опоздать.`,
    gloss: {
      elif: 'Элиф (имя)', tobias: 'Тобиас (имя)', donnerstag: 'четверг', tafel: 'доска', vorrechnen: 'решать (задачу) у доски', vor: '(vorrechnen) решать у доски — приставка', rechnet: 'решает, считает',
      bibliothek: 'библиотека', zweiten: 'втором (zweite)', kürzen: 'сократить (дробь)', geht: 'идёт; es geht um … = речь идёт о …', skript: 'конспект лекций, скрипт',
      einmal: 'раз (noch einmal = ещё раз)', angenommen: 'допустим, предположим', widerspruch: 'противоречие', tutor: 'тьютор (студент-ассистент)', zufrieden: 'доволен',
      spät: 'поздно (zu spät kommen = опоздать)', test: 'контрольная', halten: 'читать (лекцию)', lösung: 'решение', pythagoras: 'Пифагор',
    },
    questions: [
      { q: 'Was muss Elif manchmal in der Übung machen?', ru: 'Что Элиф иногда должна делать на практическом занятии?', options: ['Ein Beispiel an der Tafel vorrechnen', 'Eine Vorlesung halten', 'Einen Test schreiben'], answer: 'Ein Beispiel an der Tafel vorrechnen' },
      { q: 'Mit wem rechnet Elif die Beispiele?', ru: 'С кем Элиф решает задачи?', options: ['Mit Tobias', 'Mit dem Tutor', 'Allein'], answer: 'Mit Tobias' },
      { q: 'Was liest Elif im Skript noch einmal?', ru: 'Что Элиф ещё раз читает в конспекте?', options: ['Die Definition', 'Die Lösung', 'Den Satz des Pythagoras'], answer: 'Die Definition' },
      { q: 'Was zeigt Elif beim zweiten Beispiel?', ru: 'Что Элиф показывает во второй задаче?', options: ['Die Wurzel aus zwei ist kein Bruch.', 'Die Wurzel aus zwei ist ein Bruch.', 'Die Wurzel aus zwei ist eine natürliche Zahl.'], answer: 'Die Wurzel aus zwei ist kein Bruch.' },
    ],
    translate: [
      { de: 'Jeden Donnerstag hat Elif eine Übung.', ru: 'Каждый четверг у Элиф практическое занятие.', wrongRu: ['Каждый четверг у Элиф лекция.', 'Каждую пятницу у Элиф практическое занятие.', 'В этот четверг у Элиф практическое занятие.'] },
      { de: 'Wir müssen einen Bruch kürzen.', ru: 'Нам нужно сократить дробь.', wrongRu: ['Нам нужно извлечь корень.', 'Нам не нужно сокращать дробь.', 'Им нужно сократить дробь.'] },
      { de: 'Daraus folgt ein Widerspruch.', ru: 'Отсюда следует противоречие.', wrongRu: ['Отсюда не следует противоречие.', 'Отсюда следует доказательство.'] },
    ],
  },
];
