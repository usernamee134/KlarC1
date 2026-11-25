import type { Module } from '../types.ts';

// A2.1 informatik 09: storing data in the cloud (lesson 0), sharing and restoring files (lesson 1).

export const module: Module = {
  id: 'informatik-a21-09-cloud', sphere: 'informatik', level: 'A2.1',
  title: 'Cloud', subtitle: 'Облако, аккаунт, синхронизация и резервные копии: где живут наши файлы.',
  words: [
    { id: 'inf-a21-09-cloud', icon: 'Cloud', imageQuery: 'cloud computing data center', de: 'Cloud', pos: 'noun', article: 'die', plural: 'Clouds', ru: 'облако (облачное хранилище)', note: 'Произносится как по-английски [klaʊt].', collocation: { de: 'in der Cloud speichern', ru: 'сохранять в облаке', accept: ['etwas in der Cloud speichern'] }, example: { de: 'Meine Fotos sind alle in der Cloud.', ru: 'Все мои фотографии в облаке.', cloze: 'Cloud' } },
    { id: 'inf-a21-09-dienst', icon: 'Building2', de: 'Dienst', pos: 'noun', article: 'der', plural: 'Dienste', ru: 'сервис, служба', note: 'Часто в композитах: der Cloud-Dienst, der Online-Dienst.', example: { de: 'Welchen Dienst nutzt du für deine Dateien?', ru: 'Каким сервисом ты пользуешься для своих файлов?', cloze: 'Dienst' } },
    { id: 'inf-a21-09-rechenzentrum', icon: 'ServerCog', imageQuery: 'data center server racks', de: 'Rechenzentrum', pos: 'noun', article: 'das', plural: 'Rechenzentren', ru: 'дата-центр, вычислительный центр', parts: ['Rechen', 'zentrum'], example: { de: 'Das Rechenzentrum steht in Frankfurt.', ru: 'Дата-центр находится во Франкфурте.', cloze: 'Rechenzentrum' } },
    { id: 'inf-a21-09-konto', icon: 'CircleUser', imageQuery: 'bank account card', de: 'Konto', pos: 'noun', article: 'das', plural: 'Konten', ru: 'аккаунт, учётная запись; счёт', note: 'Синоним в IT: der Account. Мн. ч.: die Konten.', collocation: { de: 'ein Konto erstellen', ru: 'создать аккаунт', accept: ['ein Konto anlegen', 'ein Konto eröffnen'] }, example: { de: 'Ich habe ein neues Konto erstellt.', ru: 'Я создал новый аккаунт.', cloze: 'Konto' } },
    { id: 'inf-a21-09-speicherplatz', icon: 'HardDrive', imageQuery: 'hard disk drive', de: 'Speicherplatz', pos: 'noun', article: 'der', plural: 'Speicherplätze', ru: 'место для хранения, свободная память', parts: ['Speicher', 'platz'], collocation: { de: 'genug Speicherplatz haben', ru: 'иметь достаточно места', accept: ['genügend Speicherplatz haben'] }, example: { de: 'Ich habe kaum noch freien Speicherplatz.', ru: 'У меня почти не осталось свободного места.', cloze: 'Speicherplatz' } },
    { id: 'inf-a21-09-kostenpflichtig', icon: 'CreditCard', de: 'kostenpflichtig', pos: 'adj', ru: 'платный', parts: ['kosten', 'pflichtig'], note: 'Антоним: kostenlos — бесплатный.', example: { de: 'Mehr Speicherplatz ist leider kostenpflichtig.', ru: 'Дополнительное место, к сожалению, платное.', cloze: 'kostenpflichtig' } },
    { id: 'inf-a21-09-abo', icon: 'CreditCard', de: 'Abo', pos: 'noun', article: 'das', plural: 'Abos', ru: 'подписка', note: 'Сокращение от das Abonnement.', example: { de: 'Das Abo kostet drei Euro im Monat.', ru: 'Подписка стоит три евро в месяц.', cloze: 'Abo' } },
    { id: 'inf-a21-09-synchronisieren', icon: 'RefreshCw', de: 'synchronisieren', pos: 'verb', ru: 'синхронизировать', forms: 'er synchronisiert · hat synchronisiert', collocation: { de: 'Dateien synchronisieren', ru: 'синхронизировать файлы', accept: ['die Dateien synchronisieren'] }, example: { de: 'Das Handy synchronisiert die Fotos automatisch.', ru: 'Телефон автоматически синхронизирует фотографии.', cloze: 'synchronisiert' } },

    { id: 'inf-a21-09-freigeben', icon: 'Share', de: 'freigeben', pos: 'verb', ru: 'открывать доступ (к файлу, папке), расшаривать', forms: 'er gibt frei · hat freigegeben', note: 'Отделяемая приставка: ich gebe den Ordner frei; etwas für + Akk freigeben.', collocation: { de: 'einen Ordner freigeben', ru: 'открыть доступ к папке', accept: ['den Ordner freigeben'] }, example: { de: 'Kannst du den Ordner für mich freigeben?', ru: 'Можешь открыть мне доступ к папке?', cloze: 'freigeben' } },
    { id: 'inf-a21-09-berechtigung', icon: 'LockOpen', de: 'Berechtigung', pos: 'noun', article: 'die', plural: 'Berechtigungen', ru: 'право доступа, разрешение', collocation: { de: 'keine Berechtigung haben', ru: 'не иметь прав доступа' }, example: { de: 'Du hast keine Berechtigung für diese Datei.', ru: 'У тебя нет прав доступа к этому файлу.', cloze: 'Berechtigung' } },
    { id: 'inf-a21-09-gleichzeitig', icon: 'Layers', de: 'gleichzeitig', pos: 'adv', ru: 'одновременно', example: { de: 'Wir bearbeiten das Dokument gleichzeitig.', ru: 'Мы редактируем документ одновременно.', cloze: 'gleichzeitig' } },
    { id: 'inf-a21-09-verfuegbar', icon: 'CircleCheck', de: 'verfügbar', pos: 'adj', ru: 'доступный, имеющийся (в наличии)', note: 'verfügbar sein — быть доступным для использования.', example: { de: 'Die Dateien sind auf allen Geräten verfügbar.', ru: 'Файлы доступны на всех устройствах.', cloze: 'verfügbar' } },
    { id: 'inf-a21-09-internetverbindung', icon: 'WifiOff', imageQuery: 'ethernet cable', de: 'Internetverbindung', pos: 'noun', article: 'die', plural: 'Internetverbindungen', ru: 'подключение к интернету', parts: ['Internet', 'verbindung'], example: { de: 'Im Zug gibt es keine Internetverbindung.', ru: 'В поезде нет подключения к интернету.', cloze: 'Internetverbindung' } },
    { id: 'inf-a21-09-sicherungskopie', icon: 'DatabaseBackup', imageQuery: 'external hard drive', de: 'Sicherungskopie', pos: 'noun', article: 'die', plural: 'Sicherungskopien', ru: 'резервная копия', parts: ['Sicherungs', 'kopie'], note: 'Sicherung + s + Kopie; синоним: das Backup.', collocation: { de: 'eine Sicherungskopie machen', ru: 'сделать резервную копию', accept: ['eine Sicherungskopie erstellen'] }, example: { de: 'Mach jede Woche eine Sicherungskopie!', ru: 'Делай резервную копию каждую неделю!', cloze: 'Sicherungskopie' } },
    { id: 'inf-a21-09-wiederherstellen', icon: 'ArchiveRestore', de: 'wiederherstellen', pos: 'verb', ru: 'восстанавливать', forms: 'er stellt wieder her · hat wiederhergestellt', note: 'Отделяемая приставка wieder-her-: ich stelle die Datei wieder her.', example: { de: 'Kann man gelöschte Dateien wiederherstellen?', ru: 'Можно ли восстановить удалённые файлы?', cloze: 'wiederherstellen' } },
    { id: 'inf-a21-09-datenschutz', icon: 'ShieldCheck', de: 'Datenschutz', pos: 'noun', article: 'der', ru: 'защита (персональных) данных', parts: ['Daten', 'schutz'], note: 'Без мн. ч.', example: { de: 'Beim Datenschutz ist die EU sehr streng.', ru: 'В вопросах защиты данных ЕС очень строг.', cloze: 'Datenschutz' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Kein Platz mehr',
      de: `Felix arbeitet in einem kleinen Architekturbüro in Köln. Er macht viele Fotos auf Baustellen und speichert alle Unterlagen in der Cloud. Aber heute bekommt er eine Nachricht: „Ihr Speicherplatz ist fast voll.“

Mehr Speicherplatz ist bei seinem Dienst kostenpflichtig. Seine Kollegin Clara erklärt ihm, dass die Firma eine eigene Cloud hat. Die Daten liegen in einem Rechenzentrum in Frankfurt und nicht in Amerika. Das ist wichtig für den Datenschutz.

Felix meldet sich mit seinem Konto der Firma an. Dann installiert er die App auf dem Laptop und auf dem Handy. Jetzt synchronisiert die App seine Dateien automatisch. Felix freut sich, weil er überall Zugriff auf seine Unterlagen hat.`,
      ru: `Феликс работает в небольшом архитектурном бюро в Кёльне. Он делает много фото на стройках и хранит все документы в облаке. Но сегодня он получает сообщение: «Ваше хранилище почти заполнено».

Больше места в его сервисе — платно. Его коллега Клара объясняет, что у фирмы есть собственное облако. Данные хранятся в дата-центре во Франкфурте, а не в Америке. Это важно для защиты данных.

Феликс входит со своим рабочим аккаунтом. Потом устанавливает приложение на ноутбук и на телефон. Теперь приложение автоматически синхронизирует его файлы. Феликс рад, потому что у него везде есть доступ к документам.`,
      gloss: { architekturbüro: 'архитектурное бюро', baustellen: 'стройки', frankfurt: 'Франкфурт', amerika: 'Америка', 'firmen-cloud': 'облако фирмы', felix: 'Феликс (имя)', kleinen: 'маленьких', köln: 'Кёльн', clara: 'Клара (имя)', überall: 'везде',},
      questions: [
        { q: 'Was ist das Problem?', ru: 'В чём проблема?', options: ['Der Speicherplatz ist fast voll.', 'Das Handy ist kaputt.', 'Das Internet ist langsam.'], answer: 'Der Speicherplatz ist fast voll.' },
        { q: 'Wo liegen die Daten der Firmen-Cloud?', ru: 'Где хранятся данные облака фирмы?', options: ['In Frankfurt', 'In Amerika', 'Auf Felix’ Handy'], answer: 'In Frankfurt' },
        { q: 'Was macht die App jetzt automatisch?', ru: 'Что приложение теперь делает автоматически?', options: ['Sie synchronisiert die Dateien.', 'Sie löscht alte Fotos.', 'Sie schreibt E-Mails.'], answer: 'Sie synchronisiert die Dateien.' },
      ],
      translate: [
        { de: 'Mein Speicherplatz ist fast voll.', ru: 'Моё хранилище почти заполнено.', wrongRu: ['Моё хранилище совсем пустое.', 'Мой телефон почти разряжен.'] },
        { de: 'Mehr Speicherplatz ist kostenpflichtig.', ru: 'Больше места — платно.', wrongRu: ['Больше места — бесплатно.', 'Места больше нет.'] },
        { de: 'Ich habe überall Zugriff auf meine Daten.', ru: 'У меня везде есть доступ к моим данным.', wrongRu: ['У меня нигде нет доступа к данным.', 'Мои данные удалены.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Bericht ist weg',
      de: `Für einen Kunden schreiben Felix und Clara zusammen einen Bericht. Felix gibt den Ordner in der Cloud für Clara frei. Sie bekommt die Berechtigung, die Dateien zu bearbeiten. So können beide gleichzeitig am Bericht arbeiten.

Am Abend sitzt Clara im Zug nach Leipzig. Dort gibt es keine Internetverbindung, aber sie kann offline weiterschreiben. In Leipzig passiert ein Fehler: Clara löscht den Bericht aus Versehen.

Felix bleibt ruhig, weil die Cloud alte Versionen einen Monat lang speichert. Er kann die Datei schnell wiederherstellen, und nach einer Minute ist der Bericht wieder verfügbar. Trotzdem macht er jetzt jeden Freitag eine Sicherungskopie.`,
      ru: `Для клиента Феликс и Клара вместе пишут отчёт. Феликс открывает Кларе доступ к папке в облаке. Она получает право редактировать файлы. Так оба могут одновременно работать над отчётом.

Вечером Клара едет в поезде в Лейпциг. Там нет интернета, но она может продолжать писать офлайн. В Лейпциге происходит ошибка: Клара случайно удаляет отчёт.

Феликс сохраняет спокойствие, потому что облако хранит старые версии месяц. Он быстро восстанавливает файл, и через минуту отчёт снова доступен. Тем не менее теперь он каждую пятницу делает резервную копию.`,
      gloss: { bearbeiten: 'редактировать', weiterschreiben: 'продолжать писать', felix: 'Феликс (имя)', clara: 'Клара (имя)', leipzig: 'Лейпциг', freitag: 'пятница', gebe: 'дам, даю',},
      questions: [
        { q: 'Für wen schreiben Felix und Clara den Bericht?', ru: 'Для кого Феликс и Клара пишут отчёт?', options: ['Für einen Kunden', 'Für die Uni', 'Für die Zeitung'], answer: 'Für einen Kunden' },
        { q: 'Was passiert in Leipzig?', ru: 'Что происходит в Лейпциге?', options: ['Clara löscht den Bericht.', 'Clara verliert ihr Handy.', 'Der Zug ist kaputt.'], answer: 'Clara löscht den Bericht.' },
        { q: 'Wie lange speichert die Cloud alte Versionen?', ru: 'Как долго облако хранит старые версии?', options: ['Einen Monat', 'Eine Woche', 'Ein Jahr'], answer: 'Einen Monat' },
      ],
      translate: [
        { de: 'Ich gebe den Ordner für dich frei.', ru: 'Я открываю тебе доступ к папке.', wrongRu: ['Я удаляю папку.', 'Я закрываю тебе доступ к папке.'] },
        { de: 'Clara löscht den Bericht aus Versehen.', ru: 'Клара случайно удаляет отчёт.', wrongRu: ['Клара специально удаляет отчёт.', 'Клара сохраняет отчёт.'] },
        { de: 'Er kann die Datei wiederherstellen.', ru: 'Он может восстановить файл.', wrongRu: ['Он не может найти файл.', 'Он может удалить файл.'] },
      ],
    },
  ],
};
