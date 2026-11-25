import type { Module } from '../types.ts';
// A1.1 IT 02: a new password — numbers, letters, characters (lesson 0); forgotten password (lesson 1).
export const module: Module = {
  id: 'informatik-a11-02-passwort', sphere: 'informatik', level: 'A1.1',
  title: 'Ein neues Passwort', subtitle: 'Пароль на работе: цифры, буквы, спецсимволы — и что делать, если пароль не подходит.',
  words: [
    { id: 'inf-a11-02-passwort', icon: 'KeyRound', de: 'Passwort', pos: 'noun', article: 'das', plural: 'Passwörter', ru: 'пароль', example: { de: 'Mein Passwort ist geheim.', ru: 'Мой пароль секретный.', cloze: 'Passwort' } },
    { id: 'inf-a11-02-zahl', icon: 'Hash', de: 'Zahl', pos: 'noun', article: 'die', plural: 'Zahlen', ru: 'число', example: { de: 'Das Passwort braucht eine Zahl.', ru: 'В пароле нужно число.', cloze: 'Zahl' } },
    { id: 'inf-a11-02-ziffer', icon: 'Binary', de: 'Ziffer', pos: 'noun', article: 'die', plural: 'Ziffern', ru: 'цифра', note: '0, 1, 2 … 9 — это Ziffern; 25 — это Zahl.', example: { de: 'Die PIN hat vier Ziffern.', ru: 'PIN-код состоит из четырёх цифр.', cloze: 'Ziffern' } },
    { id: 'inf-a11-02-nummer', icon: 'ListOrdered', de: 'Nummer', pos: 'noun', article: 'die', plural: 'Nummern', ru: 'номер', example: { de: 'Wie ist deine Nummer?', ru: 'Какой у тебя номер?', cloze: 'Nummer' } },
    { id: 'inf-a11-02-zeichen', icon: 'Type', de: 'Zeichen', pos: 'noun', article: 'das', plural: 'Zeichen', ru: 'знак, символ', example: { de: 'Das Passwort hat zwölf Zeichen.', ru: 'В пароле двенадцать символов.', cloze: 'Zeichen' } },
    { id: 'inf-a11-02-sonderzeichen', icon: 'Asterisk', de: 'Sonderzeichen', pos: 'noun', article: 'das', plural: 'Sonderzeichen', ru: 'спецсимвол (!, ?, #)', parts: ['Sonder', 'zeichen'], example: { de: 'Ein Sonderzeichen ist zum Beispiel #.', ru: 'Спецсимвол — это, например, #.', cloze: 'Sonderzeichen' } },
    { id: 'inf-a11-02-grossbuchstabe', icon: 'CaseUpper', de: 'Großbuchstabe', pos: 'noun', article: 'der', plural: 'Großbuchstaben', ru: 'заглавная буква', parts: ['Groß', 'buchstabe'], example: { de: 'Bitte schreib einen Großbuchstaben.', ru: 'Пожалуйста, напиши заглавную букву.', cloze: 'Großbuchstaben' } },
    { id: 'inf-a11-02-kleinbuchstabe', icon: 'CaseLower', de: 'Kleinbuchstabe', pos: 'noun', article: 'der', plural: 'Kleinbuchstaben', ru: 'строчная буква', parts: ['Klein', 'buchstabe'], example: { de: 'Hier sind nur Kleinbuchstaben.', ru: 'Здесь только строчные буквы.', cloze: 'Kleinbuchstaben' } },
    { id: 'inf-a11-02-eingeben', icon: 'Keyboard', de: 'eingeben', pos: 'verb', ru: 'вводить', forms: 'er gibt ein · hat eingegeben', example: { de: 'Bitte gib das Passwort ein.', ru: 'Пожалуйста, введи пароль.', cloze: 'gib' } },
    { id: 'inf-a11-02-aendern', icon: 'PenLine', de: 'ändern', pos: 'verb', ru: 'менять, изменять', forms: 'er ändert · hat geändert', example: { de: 'Ich ändere mein Passwort.', ru: 'Я меняю свой пароль.', cloze: 'ändere' } },
    { id: 'inf-a11-02-merken', icon: 'Brain', de: 'merken', pos: 'verb', ru: '(sich) запоминать', forms: 'er merkt sich · hat sich gemerkt', note: 'Ich kann mir das nicht merken. — Я не могу это запомнить.', example: { de: 'Das Passwort kann ich mir nicht merken.', ru: 'Этот пароль я не могу запомнить.', cloze: 'merken' } },
    { id: 'inf-a11-02-richtig', icon: 'Check', de: 'richtig', pos: 'adj', ru: 'правильный, верный', example: { de: 'Das Passwort ist richtig.', ru: 'Пароль верный.', cloze: 'richtig' } },
    { id: 'inf-a11-02-falsch', icon: 'X', de: 'falsch', pos: 'adj', ru: 'неправильный, неверный', example: { de: 'Das Passwort ist falsch.', ru: 'Пароль неверный.', cloze: 'falsch' } },
    { id: 'inf-a11-02-sicher', icon: 'ShieldCheck', de: 'sicher', pos: 'adj', ru: 'надёжный, безопасный; уверенный', example: { de: 'Ist das Passwort sicher?', ru: 'Этот пароль надёжный?', cloze: 'sicher' } },
    { id: 'inf-a11-02-geheim', icon: 'EyeOff', de: 'geheim', pos: 'adj', ru: 'секретный', example: { de: 'Das Passwort bleibt geheim.', ru: 'Пароль остаётся секретным.', cloze: 'geheim' } },
    { id: 'inf-a11-02-lang', icon: 'Ruler', de: 'lang', pos: 'adj', ru: 'длинный', example: { de: 'Das Passwort ist sehr lang.', ru: 'Пароль очень длинный.', cloze: 'lang' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein sicheres Passwort',
      de: `Paul gibt Andrij einen Laptop. „Du brauchst ein neues Passwort“, sagt Paul. „Es muss lang sein: zwölf Zeichen. Es braucht einen Großbuchstaben, Kleinbuchstaben, eine Zahl und ein Sonderzeichen.“
Andrij gibt ein Passwort ein: „berlin2024“. „Nein, das ist nicht sicher“, sagt Paul. Andrij ändert das Passwort. Jetzt ist es gut.`,
      ru: `Пауль даёт Андрею ноутбук. «Тебе нужен новый пароль, — говорит Пауль. — Он должен быть длинным: двенадцать символов. Нужны заглавная буква, строчные буквы, число и спецсимвол».
Андрей вводит пароль: «berlin2024». «Нет, это ненадёжно», — говорит Пауль. Андрей меняет пароль. Теперь он хороший.`,
      gloss: { paul: 'Пауль (имя)', andrij: 'Андрей (имя)', berlin: 'Берлин',},
      questions: [
        { q: 'Wie viele Zeichen braucht das Passwort?', ru: 'Сколько символов нужно в пароле?', options: ['Zwölf', 'Vier', 'Zwei'], answer: 'Zwölf' },
        { q: 'Was sagt Paul über „berlin2024“?', ru: 'Что Пауль говорит о «berlin2024»?', options: ['Es ist nicht sicher.', 'Es ist sehr gut.', 'Es ist zu lang.'], answer: 'Es ist nicht sicher.' },
        { q: 'Was macht Andrij dann?', ru: 'Что Андрей делает потом?', options: ['Er ändert das Passwort.', 'Er geht nach Hause.', 'Er kauft einen Laptop.'], answer: 'Er ändert das Passwort.' },
      ],
      translate: [
        { de: 'Du brauchst ein neues Passwort.', ru: 'Тебе нужен новый пароль.', wrongRu: ['Тебе нужен новый ноутбук.', 'У тебя новый пароль.'] },
        { de: 'Das Passwort ist nicht sicher.', ru: 'Пароль ненадёжный.', wrongRu: ['Пароль очень надёжный.', 'Пароль слишком длинный.'] },
        { de: 'Ich ändere das Passwort.', ru: 'Я меняю пароль.', wrongRu: ['Я забываю пароль.', 'Я ввожу пароль.'] },
      ],
    },
    {
      lesson: 1, title: 'Falsches Passwort',
      de: `Am Montag will Andrij arbeiten. Er gibt sein Passwort ein. Aber der Laptop sagt: „Passwort falsch.“ Andrij gibt das Passwort noch einmal ein. Wieder falsch!
Er ruft Paul an. Paul fragt: „Ist die Taste für Großbuchstaben an?“ Ja, das ist das Problem! Jetzt ist das Passwort richtig. Paul lacht: „Merk dir das: Das Passwort ist geheim, aber die Großbuchstaben sind wichtig.“`,
      ru: `В понедельник Андрей хочет работать. Он вводит свой пароль. Но ноутбук пишет: «Неверный пароль». Андрей вводит пароль ещё раз. Снова неверно!
Он звонит Паулю. Пауль спрашивает: «Включена клавиша для заглавных букв?» Да, в этом проблема! Теперь пароль верный. Пауль смеётся: «Запомни: пароль секретный, но заглавные буквы важны».`,
      gloss: { merk: '(merk dir) запомни!', andrij: 'Андрей (имя)', paul: 'Пауль (имя)', lacht: 'смеётся', lena: 'Лена (имя)',},
      questions: [
        { q: 'Was sagt der Laptop?', ru: 'Что пишет ноутбук?', options: ['Passwort falsch.', 'Guten Morgen!', 'Akku leer.'], answer: 'Passwort falsch.' },
        { q: 'Wen ruft Andrij an?', ru: 'Кому звонит Андрей?', options: ['Paul', 'Lena', 'Seine Mutter'], answer: 'Paul' },
        { q: 'Was ist das Problem?', ru: 'В чём проблема?', options: ['Die Taste für Großbuchstaben ist an.', 'Der Laptop ist kaputt.', 'Das Internet ist langsam.'], answer: 'Die Taste für Großbuchstaben ist an.' },
      ],
      translate: [
        { de: 'Das Passwort ist falsch.', ru: 'Пароль неверный.', wrongRu: ['Пароль верный.', 'Пароль новый.'] },
        { de: 'Er gibt das Passwort noch einmal ein.', ru: 'Он ещё раз вводит пароль.', wrongRu: ['Он ещё раз меняет пароль.', 'Он больше не вводит пароль.'] },
        { de: 'Jetzt ist das Passwort richtig.', ru: 'Теперь пароль верный.', wrongRu: ['Теперь пароль неверный.', 'Теперь пароль секретный.'] },
      ],
    },
  ],
};
