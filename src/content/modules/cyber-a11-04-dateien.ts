import type { Module } from '../types.ts';

// A1.1 cyber 04: files — open, close, click, desktop (lesson 0); copy, paste, rename, recycle bin (lesson 1).

export const module: Module = {
  id: 'cyber-a11-04-dateien', sphere: 'cyber', level: 'A1.1',
  title: 'Dateien', subtitle: 'Открыть, закрыть, скопировать, вставить: работа с файлами.',
  words: [
    { id: 'cyb-a11-04-datei', icon: 'File', de: 'Datei', pos: 'noun', article: 'die', plural: 'Dateien', ru: 'файл', note: 'Не путать: die Daten — данные.', example: { de: 'Die Datei ist sehr groß.', ru: 'Файл очень большой.', cloze: 'Datei' } },
    { id: 'cyb-a11-04-dokument', icon: 'FileText', de: 'Dokument', pos: 'noun', article: 'das', plural: 'Dokumente', ru: 'документ', example: { de: 'Das Dokument hat drei Seiten.', ru: 'В документе три страницы.', cloze: 'Dokument' } },
    { id: 'cyb-a11-04-bild', icon: 'Image', de: 'Bild', pos: 'noun', article: 'das', plural: 'Bilder', ru: 'картинка, изображение', example: { de: 'Das Bild ist von Max.', ru: 'Картинка от Макса.', cloze: 'Bild' } },
    { id: 'cyb-a11-04-oeffnen', icon: 'FolderOpen', de: 'öffnen', pos: 'verb', ru: 'открывать', forms: 'er öffnet · hat geöffnet', example: { de: 'Anna öffnet die Datei.', ru: 'Анна открывает файл.', cloze: 'öffnet' } },
    { id: 'cyb-a11-04-schliessen', icon: 'FolderClosed', de: 'schließen', pos: 'verb', ru: 'закрывать', forms: 'er schließt · hat geschlossen', example: { de: 'Bitte schließ das Fenster.', ru: 'Пожалуйста, закрой окно.', cloze: 'schließ' } },
    { id: 'cyb-a11-04-klicken', icon: 'MousePointerClick', de: 'klicken', pos: 'verb', ru: 'кликать, нажимать', forms: 'er klickt · hat geklickt', note: 'klicken auf + Akk: Klick auf den Button!', example: { de: 'Klick hier!', ru: 'Нажми здесь!', cloze: 'Klick' } },
    { id: 'cyb-a11-04-doppelklick', icon: 'MousePointerClick', de: 'Doppelklick', pos: 'noun', article: 'der', plural: 'Doppelklicks', ru: 'двойной клик', parts: ['Doppel', 'klick'], example: { de: 'Mit einem Doppelklick öffnest du die Datei.', ru: 'Двойным кликом ты откроешь файл.', cloze: 'Doppelklick' } },
    { id: 'cyb-a11-04-desktop', icon: 'MonitorSmartphone', de: 'Desktop', pos: 'noun', article: 'der', plural: 'Desktops', ru: 'рабочий стол (на экране)', example: { de: 'Auf dem Desktop sind viele Dateien.', ru: 'На рабочем столе много файлов.', cloze: 'Desktop' } },

    { id: 'cyb-a11-04-symbol', icon: 'Shapes', de: 'Symbol', pos: 'noun', article: 'das', plural: 'Symbole', ru: 'значок, иконка', note: 'Также das Icon.', example: { de: 'Das Symbol ist blau.', ru: 'Значок синий.', cloze: 'Symbol' } },
    { id: 'cyb-a11-04-fenster', icon: 'AppWindow', de: 'Fenster', pos: 'noun', article: 'das', plural: 'Fenster', ru: 'окно', example: { de: 'Es sind zu viele Fenster offen.', ru: 'Открыто слишком много окон.', cloze: 'Fenster' } },
    { id: 'cyb-a11-04-menue', icon: 'Menu', de: 'Menü', pos: 'noun', article: 'das', plural: 'Menüs', ru: 'меню', example: { de: 'Oben ist das Menü.', ru: 'Вверху меню.', cloze: 'Menü' } },
    { id: 'cyb-a11-04-kopieren', icon: 'Copy', de: 'kopieren', pos: 'verb', ru: 'копировать', forms: 'er kopiert · hat kopiert', note: 'Strg + C — копировать (Strg = Ctrl на немецкой клавиатуре).', example: { de: 'Ich kopiere den Text.', ru: 'Я копирую текст.', cloze: 'kopiere' } },
    { id: 'cyb-a11-04-einfuegen', icon: 'ClipboardPaste', de: 'einfügen', pos: 'verb', ru: 'вставлять', forms: 'er fügt ein · hat eingefügt', note: 'Strg + V — вставить.', example: { de: 'Jetzt füge ich den Text ein.', ru: 'Теперь я вставляю текст.', cloze: 'füge' } },
    { id: 'cyb-a11-04-ausschneiden', icon: 'Scissors', de: 'ausschneiden', pos: 'verb', ru: 'вырезать', forms: 'er schneidet aus · hat ausgeschnitten', note: 'Strg + X — вырезать.', example: { de: 'Schneide das Bild aus.', ru: 'Вырежи картинку.', cloze: 'Schneide' } },
    { id: 'cyb-a11-04-umbenennen', icon: 'PencilLine', de: 'umbenennen', pos: 'verb', ru: 'переименовывать', forms: 'er benennt um · hat umbenannt', example: { de: 'Ich muss die Datei umbenennen.', ru: 'Мне нужно переименовать файл.', cloze: 'umbenennen' } },
    { id: 'cyb-a11-04-papierkorb', icon: 'Trash2', de: 'Papierkorb', pos: 'noun', article: 'der', plural: 'Papierkörbe', ru: 'корзина (для удалённых файлов)', parts: ['Papier', 'korb'], example: { de: 'Die Datei ist im Papierkorb.', ru: 'Файл в корзине.', cloze: 'Papierkorb' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Viele Fenster',
      de: `Auf Annas Desktop sind viele Symbole und Dateien. Anna sucht ein Dokument für die Uni. Mit einem Doppelklick öffnet sie die Datei. Aber es ist das falsche Dokument!

Sie klickt oben im Menü auf „Datei“ und dann auf „Öffnen“. Jetzt hat sie das richtige Dokument.

Aber jetzt sind zehn Fenster offen. Max sagt: „Schließ ein paar Fenster! Der Computer ist so langsam.“`,
      ru: `На рабочем столе у Анны много значков и файлов. Анна ищет документ для университета. Двойным кликом она открывает файл. Но это не тот документ!

Она нажимает вверху в меню «Файл», а потом «Открыть». Теперь у неё нужный документ.

Но теперь открыто десять окон. Макс говорит: «Закрой несколько окон! Компьютер такой медленный».`,
      gloss: { anna: 'Анна (имя)', annas: 'Анны (чей?)', max: 'Макс (имя)', auf: 'на', viele: 'много', sucht: 'ищет', für: 'для', uni: 'университет', mit: 'с, при помощи', einem: 'одним', aber: 'но', es: 'это', falsche: 'неправильный, не тот', oben: 'вверху', im: 'в (in + dem)', dann: 'потом', jetzt: 'теперь', hat: 'имеет', richtige: 'правильный, нужный', zehn: 'десять', offen: 'открыт(ы)', sagt: 'говорит', paar: '(ein paar) несколько', computer: 'компьютер', so: 'такой, так', langsam: 'медленный', was: 'что', wie: 'как', schnell: 'быстрый', zwei: 'два' },
      questions: [
        { q: 'Was sucht Anna?', ru: 'Что ищет Анна?', options: ['Ein Dokument für die Uni', 'Ein Bild', 'Ein Spiel'], answer: 'Ein Dokument für die Uni' },
        { q: 'Wie viele Fenster sind offen?', ru: 'Сколько окон открыто?', options: ['Zehn', 'Zwei', 'Viele Symbole'], answer: 'Zehn' },
        { q: 'Wie ist der Computer?', ru: 'Какой компьютер?', options: ['Langsam', 'Schnell', 'Neu'], answer: 'Langsam' },
      ],
      translate: [
        { de: 'Anna öffnet die Datei.', ru: 'Анна открывает файл.', wrongRu: ['Анна закрывает файл.', 'Анна удаляет файл.'] },
        { de: 'Das ist das falsche Dokument.', ru: 'Это не тот документ.', wrongRu: ['Это правильный документ.', 'Это не тот файл.'] },
        { de: 'Schließ ein paar Fenster!', ru: 'Закрой несколько окон!', wrongRu: ['Открой несколько окон!', 'Закрой все окна!'] },
      ],
    },
    {
      lesson: 1, title: 'Kopieren und einfügen',
      de: `Anna schreibt eine E-Mail an ihre Professorin. Sie kopiert einen Text aus dem Dokument. Dann fügt sie den Text in die E-Mail ein. Das geht schnell: Strg und C, dann Strg und V.

Die Datei heißt „Neu 1“. Das ist kein guter Name. Anna benennt die Datei um: „Hausübung Mathe“.

Dann sieht sie ein altes Bild auf dem Desktop. Sie braucht es nicht. Das Bild kommt in den Papierkorb.`,
      ru: `Анна пишет письмо своей преподавательнице. Она копирует текст из документа. Потом вставляет текст в письмо. Это быстро: Ctrl и C, потом Ctrl и V.

Файл называется «Neu 1». Это нехорошее название. Анна переименовывает файл: «Hausübung Mathe».

Потом она видит на рабочем столе старую картинку. Она ей не нужна. Картинка отправляется в корзину.`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', schreibt: 'пишет', an: 'к, кому', ihre: 'своей', professorin: 'преподавательница, профессор', aus: 'из', dann: 'потом', fügt: '(fügt ein) вставляет', ein: '(einfügen) вставлять; один', das: 'это', geht: '(das geht schnell) это быстро', schnell: 'быстро', strg: 'Ctrl (клавиша)', c: 'буква C', v: 'буква V', heißt: 'называется', neu: 'новый', kein: 'нет, не', guter: 'хороший', name: 'название, имя', benennt: '(benennt um) переименовывает', um: '(umbenennen) переименовывать', hausübung: 'домашнее задание (австр.)', mathe: 'математика', sieht: 'видит', altes: 'старую', auf: 'на', braucht: 'нужно, нуждается', es: 'его, это', nicht: 'не', kommt: 'попадает, идёт', in: 'в', was: 'что', wie: 'как', wohin: 'куда', wem: 'кому', professor: 'профессор', bruder: 'брат', ordner: 'папка' },
      questions: [
        { q: 'Wem schreibt Anna?', ru: 'Кому пишет Анна?', options: ['Ihrer Professorin', 'Ihrem Bruder', 'Max'], answer: 'Ihrer Professorin' },
        { q: 'Wie heißt die Datei jetzt?', ru: 'Как теперь называется файл?', options: ['Hausübung Mathe', 'Neu 1', 'Bild'], answer: 'Hausübung Mathe' },
        { q: 'Wohin kommt das Bild?', ru: 'Куда отправляется картинка?', options: ['In den Papierkorb', 'In die E-Mail', 'In den Ordner'], answer: 'In den Papierkorb' },
      ],
      translate: [
        { de: 'Sie kopiert einen Text.', ru: 'Она копирует текст.', wrongRu: ['Она удаляет текст.', 'Она пишет текст.'] },
        { de: 'Anna benennt die Datei um.', ru: 'Анна переименовывает файл.', wrongRu: ['Анна открывает файл.', 'Анна удаляет файл.'] },
        { de: 'Das Bild kommt in den Papierkorb.', ru: 'Картинка отправляется в корзину.', wrongRu: ['Картинка отправляется в письмо.', 'Документ отправляется в корзину.'] },
      ],
    },
  ],
};
