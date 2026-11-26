import type { Module } from '../types.ts';

// A1.1 cyber 03: letters and symbols — keys, upper / lower case (lesson 0); dictating an e-mail address: @, dot, dash, underscore (lesson 1).

export const module: Module = {
  id: 'cyber-a11-03-zeichen', sphere: 'cyber', level: 'A1.1',
  title: 'Buchstaben und Zeichen', subtitle: 'Буквы, цифры, @, точка, дефис: как продиктовать e-mail и пароль по-немецки.',
  words: [
    { id: 'cyb-a11-03-zeichen', icon: 'AtSign', de: 'Zeichen', pos: 'noun', article: 'das', plural: 'Zeichen', ru: 'знак, символ', example: { de: 'Das Passwort hat zwölf Zeichen.', ru: 'В пароле двенадцать символов.', cloze: 'Zeichen' } },
    { id: 'cyb-a11-03-buchstabe', icon: 'CaseSensitive', de: 'Buchstabe', pos: 'noun', article: 'der', plural: 'Buchstaben', ru: 'буква', note: 'Слабое склонение: den Buchstaben, mit dem Buchstaben.', example: { de: 'Das Wort hat fünf Buchstaben.', ru: 'В слове пять букв.', cloze: 'Buchstaben' } },
    { id: 'cyb-a11-03-zahl', icon: 'Hash', de: 'Zahl', pos: 'noun', article: 'die', plural: 'Zahlen', ru: 'число, цифра', note: 'Точнее: die Ziffer — цифра (0–9), die Zahl — число.', example: { de: 'Am Ende steht eine Zahl.', ru: 'В конце стоит цифра.', cloze: 'Zahl' } },
    { id: 'cyb-a11-03-taste', icon: 'Keyboard', de: 'Taste', pos: 'noun', article: 'die', plural: 'Tasten', ru: 'клавиша', example: { de: 'Drück die Taste!', ru: 'Нажми клавишу!', cloze: 'Taste' } },
    { id: 'cyb-a11-03-tippen', icon: 'Keyboard', de: 'tippen', pos: 'verb', ru: 'набирать (текст), печатать', forms: 'er tippt · hat getippt', example: { de: 'Anna tippt sehr schnell.', ru: 'Анна печатает очень быстро.', cloze: 'tippt' } },
    { id: 'cyb-a11-03-leertaste', icon: 'Space', de: 'Leertaste', pos: 'noun', article: 'die', plural: 'Leertasten', ru: 'пробел (клавиша)', parts: ['Leer', 'taste'], example: { de: 'Die Leertaste ist ganz groß.', ru: 'Клавиша пробела очень большая.', cloze: 'Leertaste' } },
    { id: 'cyb-a11-03-eingabetaste', icon: 'CornerDownLeft', de: 'Eingabetaste', pos: 'noun', article: 'die', plural: 'Eingabetasten', ru: 'клавиша Enter', parts: ['Eingabe', 'taste'], note: 'Часто просто: Enter.', example: { de: 'Drück die Eingabetaste.', ru: 'Нажми Enter.', cloze: 'Eingabetaste' } },
    { id: 'cyb-a11-03-kleinbuchstabe', icon: 'CaseLower', de: 'Kleinbuchstabe', pos: 'noun', article: 'der', plural: 'Kleinbuchstaben', ru: 'строчная (маленькая) буква', parts: ['Klein', 'buchstabe'], note: 'der Großbuchstabe — заглавная буква. В немецком все существительные пишутся с заглавной!', example: { de: 'Die E-Mail-Adresse hat nur Kleinbuchstaben.', ru: 'В адресе почты только маленькие буквы.', cloze: 'Kleinbuchstaben' } },

    { id: 'cyb-a11-03-komma', icon: 'Dot', de: 'Komma', pos: 'noun', article: 'das', plural: 'Kommas', ru: 'запятая', example: { de: 'Vor „aber“ steht ein Komma.', ru: 'Перед «aber» стоит запятая.', cloze: 'Komma' } },
    { id: 'cyb-a11-03-at', icon: 'AtSign', de: 'At-Zeichen', pos: 'noun', article: 'das', plural: 'At-Zeichen', ru: 'знак @ («собака»)', note: 'Читается «эт». Разговорно также der Klammeraffe.', example: { de: 'Nach dem Namen kommt das At-Zeichen.', ru: 'После имени идёт знак @.', cloze: 'At-Zeichen' } },
    { id: 'cyb-a11-03-punkt', icon: 'Dot', de: 'Punkt', pos: 'noun', article: 'der', plural: 'Punkte', ru: 'точка', note: 'В адресах: «gmail Punkt com».', example: { de: 'Am Ende kommt „Punkt at“.', ru: 'В конце идёт «точка at».', cloze: 'Punkt' } },
    { id: 'cyb-a11-03-bindestrich', icon: 'Minus', de: 'Bindestrich', pos: 'noun', article: 'der', plural: 'Bindestriche', ru: 'дефис', parts: ['Binde', 'strich'], note: 'Разговорно: der Strich, das Minus.', example: { de: 'Zwischen den Namen steht ein Bindestrich.', ru: 'Между именами стоит дефис.', cloze: 'Bindestrich' } },
    { id: 'cyb-a11-03-unterstrich', icon: 'Underline', de: 'Unterstrich', pos: 'noun', article: 'der', plural: 'Unterstriche', ru: 'нижнее подчёркивание (_)', parts: ['Unter', 'strich'], example: { de: 'Mein Benutzername hat einen Unterstrich.', ru: 'В моём логине есть нижнее подчёркивание.', cloze: 'Unterstrich' } },
    { id: 'cyb-a11-03-schraegstrich', icon: 'Slash', de: 'Schrägstrich', pos: 'noun', article: 'der', plural: 'Schrägstriche', ru: 'косая черта (/)', parts: ['Schräg', 'strich'], note: 'Англ. «slash» тоже понимают.', example: { de: 'Im Link sind viele Schrägstriche.', ru: 'В ссылке много косых черт.', cloze: 'Schrägstriche' } },
    { id: 'cyb-a11-03-doppelpunkt', icon: 'EllipsisVertical', de: 'Doppelpunkt', pos: 'noun', article: 'der', plural: 'Doppelpunkte', ru: 'двоеточие', parts: ['Doppel', 'punkt'], example: { de: 'Nach „https“ kommt ein Doppelpunkt.', ru: 'После «https» идёт двоеточие.', cloze: 'Doppelpunkt' } },
    { id: 'cyb-a11-03-fragezeichen', icon: 'CircleHelp', de: 'Fragezeichen', pos: 'noun', article: 'das', plural: 'Fragezeichen', ru: 'вопросительный знак', parts: ['Frage', 'zeichen'], example: { de: 'Am Ende der Frage steht ein Fragezeichen.', ru: 'В конце вопроса стоит вопросительный знак.', cloze: 'Fragezeichen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die deutsche Tastatur',
      de: `Anna tippt einen Text auf Deutsch. Auf der Tastatur gibt es Buchstaben, Zahlen und Zeichen. Es gibt auch Tasten für Ä, Ö und Ü.

Im Deutschen schreibt man alle Nomen groß: der Computer, die Maus, das Internet. Anna vergisst das oft.

Die Leertaste ist ganz unten. Sie ist sehr lang. Am Ende drückt Anna die Eingabetaste. Fertig!`,
      ru: `Анна набирает текст на немецком. На клавиатуре есть буквы, цифры и знаки. Есть также клавиши для Ä, Ö и Ü.

В немецком все существительные пишут с большой буквы: der Computer, die Maus, das Internet. Анна часто это забывает.

Пробел в самом низу. Он очень длинный. В конце Анна нажимает Enter. Готово!`,
      gloss: { anna: 'Анна (имя)', text: 'текст', auf: 'на', deutsch: 'немецкий', gibt: '(es gibt) есть', es: 'это; (es gibt) есть', auch: 'также', für: 'для', ä: 'буква Ä', ö: 'буква Ö', ü: 'буква Ü', im: 'в (in + dem)', deutschen: 'немецком', man: '(безличное) пишут', alle: 'все', nomen: 'существительные', computer: 'компьютер', maus: 'мышь', internet: 'интернет', oft: 'часто', ganz: 'совсем, в самом', unten: 'внизу', sehr: 'очень', lang: 'длинный', am: 'в (an + dem)', ende: 'конец', drückt: 'нажимает', was: 'что', wo: 'где', wie: 'как', oben: 'вверху', kurz: 'короткий', klein: 'маленький, с маленькой буквы', groß: 'большой, с большой буквы' },
      questions: [
        { q: 'Wie schreibt man Nomen im Deutschen?', ru: 'Как пишут существительные в немецком?', options: ['Groß', 'Klein', 'Mit Punkt'], answer: 'Groß' },
        { q: 'Wo ist die Leertaste?', ru: 'Где пробел?', options: ['Ganz unten', 'Ganz oben', 'Links'], answer: 'Ganz unten' },
        { q: 'Was drückt Anna am Ende?', ru: 'Что Анна нажимает в конце?', options: ['Die Eingabetaste', 'Die Leertaste', 'Ä'], answer: 'Die Eingabetaste' },
      ],
      translate: [
        { de: 'Anna tippt einen Text.', ru: 'Анна набирает текст.', wrongRu: ['Анна читает текст.', 'Анна печатает фото.'] },
        { de: 'Die Leertaste ist sehr lang.', ru: 'Пробел очень длинный.', wrongRu: ['Пробел очень короткий.', 'Клавиатура очень длинная.'] },
        { de: 'Man schreibt alle Nomen groß.', ru: 'Все существительные пишут с большой буквы.', wrongRu: ['Все существительные пишут с маленькой буквы.', 'Все слова пишут с большой буквы.'] },
      ],
    },
    {
      lesson: 1, title: 'Meine E-Mail-Adresse',
      de: `Anna ruft die Uni an. Die Frau fragt: „Wie ist Ihre E-Mail-Adresse?“ Anna sagt: „Anna Unterstrich Koval, at-Zeichen, gmx Punkt at. Alles klein.“

Die Frau fragt: „Mit Bindestrich oder mit Unterstrich?“ – „Mit Unterstrich.“ – „Und Koval mit K oder mit C?“ – „Mit K.“

Dann sagt die Frau: „Danke! Ich schicke Ihnen einen Link.“ Der Link hat einen Doppelpunkt und viele Schrägstriche.`,
      ru: `Анна звонит в университет. Женщина спрашивает: «Какой у вас адрес электронной почты?» Анна говорит: «Anna, нижнее подчёркивание, Koval, собака, gmx точка at. Всё маленькими».

Женщина спрашивает: «С дефисом или с нижним подчёркиванием?» — «С подчёркиванием». — «А Koval с K или с C?» — «С K».

Потом женщина говорит: «Спасибо! Я пришлю вам ссылку». В ссылке двоеточие и много косых черт.`,
      gloss: { q: 'буква Q', anna: 'Анна (имя)', koval: 'Коваль (фамилия)', ruft: '(ruft an) звонит', uni: 'университет', an: '(anrufen) звонить', frau: 'женщина', fragt: 'спрашивает', wie: 'как, какой', ihre: 'ваш', 'e-mail-adresse': 'адрес электронной почты', sagt: 'говорит', at: 'at (австрийский домен)', gmx: 'GMX (почтовый сервис)', alles: 'всё', klein: 'с маленькой буквы', mit: 'с', oder: 'или', k: 'буква K', c: 'буква C', dann: 'потом', danke: 'спасибо', schicke: 'пришлю', ihnen: 'вам', viele: 'много', was: 'что', welcher: 'какой', groß: 'с большой буквы', punkt: 'точка' },
      questions: [
        { q: 'Was ist zwischen „Anna“ und „Koval“?', ru: 'Что стоит между «Anna» и «Koval»?', options: ['Ein Unterstrich', 'Ein Bindestrich', 'Ein Punkt'], answer: 'Ein Unterstrich' },
        { q: 'Wie schreibt man die Adresse?', ru: 'Как пишется адрес?', options: ['Alles klein', 'Alles groß', 'Mit Bindestrich'], answer: 'Alles klein' },
        { q: 'Mit welchem Buchstaben schreibt man Koval?', ru: 'С какой буквы пишется Koval?', options: ['Mit K', 'Mit C', 'Mit Q'], answer: 'Mit K' },
      ],
      translate: [
        { de: 'Wie ist Ihre E-Mail-Adresse?', ru: 'Какой у вас адрес электронной почты?', wrongRu: ['Какой у вас номер телефона?', 'Где вы живёте?'] },
        { de: 'Mit Bindestrich oder mit Unterstrich?', ru: 'С дефисом или с нижним подчёркиванием?', wrongRu: ['С точкой или с запятой?', 'С большой или с маленькой буквы?'] },
        { de: 'Ich schicke Ihnen einen Link.', ru: 'Я пришлю вам ссылку.', wrongRu: ['Я пришлю вам письмо.', 'Вы пришлёте мне ссылку.'] },
      ],
    },
  ],
};
