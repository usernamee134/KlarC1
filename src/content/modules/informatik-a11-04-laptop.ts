import type { Module } from '../types.ts';
// A1.1 IT 04: my work laptop — devices and cables (lesson 0); it does not work (lesson 1).
export const module: Module = {
  id: 'informatik-a11-04-laptop', sphere: 'informatik', level: 'A1.1',
  title: 'Mein Laptop', subtitle: 'Рабочий ноутбук: устройства, кабели, включить и выключить, быстро и медленно.',
  words: [
    { id: 'inf-a11-04-laptop', icon: 'Laptop', de: 'Laptop', pos: 'noun', article: 'der', plural: 'Laptops', ru: 'ноутбук', example: { de: 'Mein Laptop ist neu.', ru: 'Мой ноутбук новый.', cloze: 'Laptop' } },
    { id: 'inf-a11-04-tablet', icon: 'Tablet', de: 'Tablet', pos: 'noun', article: 'das', plural: 'Tablets', ru: 'планшет', example: { de: 'Das Tablet ist für Tests.', ru: 'Планшет — для тестов.', cloze: 'Tablet' } },
    { id: 'inf-a11-04-kabel', icon: 'Cable', de: 'Kabel', pos: 'noun', article: 'das', plural: 'Kabel', ru: 'кабель, провод', example: { de: 'Wo ist das Kabel?', ru: 'Где кабель?', cloze: 'Kabel' } },
    { id: 'inf-a11-04-ladekabel', icon: 'PlugZap', de: 'Ladekabel', pos: 'noun', article: 'das', plural: 'Ladekabel', ru: 'зарядный кабель', parts: ['Lade', 'kabel'], example: { de: 'Ich brauche ein Ladekabel.', ru: 'Мне нужен зарядный кабель.', cloze: 'Ladekabel' } },
    { id: 'inf-a11-04-tasche', icon: 'Briefcase', de: 'Tasche', pos: 'noun', article: 'die', plural: 'Taschen', ru: 'сумка', example: { de: 'Der Laptop ist in der Tasche.', ru: 'Ноутбук в сумке.', cloze: 'Tasche' } },
    { id: 'inf-a11-04-stift', icon: 'Pen', de: 'Stift', pos: 'noun', article: 'der', plural: 'Stifte', ru: 'ручка, карандаш', example: { de: 'Hast du einen Stift?', ru: 'У тебя есть ручка?', cloze: 'Stift' } },
    { id: 'inf-a11-04-papier', icon: 'File', de: 'Papier', pos: 'noun', article: 'das', ru: 'бумага', example: { de: 'Ich schreibe auf Papier.', ru: 'Я пишу на бумаге.', cloze: 'Papier' } },
    { id: 'inf-a11-04-notiz', icon: 'StickyNote', de: 'Notiz', pos: 'noun', article: 'die', plural: 'Notizen', ru: 'заметка', example: { de: 'Ich mache eine Notiz.', ru: 'Я делаю заметку.', cloze: 'Notiz' } },
    { id: 'inf-a11-04-schreiben', icon: 'PenLine', de: 'schreiben', pos: 'verb', ru: 'писать', forms: 'er schreibt · hat geschrieben', example: { de: 'Ich schreibe eine E-Mail.', ru: 'Я пишу письмо.', cloze: 'schreibe' } },
    { id: 'inf-a11-04-lesen', icon: 'BookOpen', de: 'lesen', pos: 'verb', ru: 'читать', forms: 'er liest · hat gelesen', note: 'du liest, er liest.', example: { de: 'Sophie liest die Nachricht.', ru: 'Софи читает сообщение.', cloze: 'liest' } },
    { id: 'inf-a11-04-klicken', icon: 'MousePointerClick', de: 'klicken', pos: 'verb', ru: 'кликать, нажимать (мышью)', forms: 'er klickt · hat geklickt', example: { de: 'Klick hier!', ru: 'Кликни здесь!', cloze: 'Klick' } },
    { id: 'inf-a11-04-an', icon: 'Power', de: 'an', pos: 'adv', ru: 'включён(о)', note: 'Der Laptop ist an. — Ноутбук включён.', example: { de: 'Ist der Laptop an?', ru: 'Ноутбук включён?', cloze: 'an' } },
    { id: 'inf-a11-04-aus', icon: 'PowerOff', de: 'aus', pos: 'adv', ru: 'выключен(о)', example: { de: 'Der Bildschirm ist aus.', ru: 'Экран выключен.', cloze: 'aus' } },
    { id: 'inf-a11-04-funktionieren', icon: 'CircleCheck', de: 'funktionieren', pos: 'verb', ru: 'работать, функционировать (о технике)', forms: 'es funktioniert · hat funktioniert', note: 'Человек arbeitet, техника funktioniert.', example: { de: 'Das Kabel funktioniert nicht.', ru: 'Кабель не работает.', cloze: 'funktioniert' } },
    { id: 'inf-a11-04-schnell', icon: 'Zap', de: 'schnell', pos: 'adj', ru: 'быстрый, быстро', example: { de: 'Der Laptop ist sehr schnell.', ru: 'Ноутбук очень быстрый.', cloze: 'schnell' } },
    { id: 'inf-a11-04-langsam', icon: 'Turtle', de: 'langsam', pos: 'adj', ru: 'медленный, медленно', example: { de: 'Das Internet ist heute langsam.', ru: 'Интернет сегодня медленный.', cloze: 'langsam' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der neue Laptop',
      de: `Andrij hat einen Laptop von der Firma. Er ist neu und sehr schnell. In der Tasche sind auch ein Ladekabel und ein Kabel für den Bildschirm. Auf dem Schreibtisch liegt ein Tablet für Tests.
Andrij hat auch Papier und einen Stift. Er schreibt eine Notiz: „Passwort ändern!“ Dann liest er seine erste E-Mail.`,
      ru: `У Андрея ноутбук от фирмы. Он новый и очень быстрый. В сумке есть ещё зарядный кабель и кабель для монитора. На столе лежит планшет для тестов.
У Андрея есть и бумага, и ручка. Он пишет заметку: «Поменять пароль!» Потом читает своё первое письмо.`,
      gloss: { andrij: 'Андрей (имя)',},
      questions: [
        { q: 'Wie ist der Laptop?', ru: 'Какой ноутбук?', options: ['Neu und schnell', 'Alt und langsam', 'Kaputt'], answer: 'Neu und schnell' },
        { q: 'Was ist in der Tasche?', ru: 'Что в сумке?', options: ['Ein Ladekabel und ein Kabel', 'Ein Tablet', 'Kaffee'], answer: 'Ein Ladekabel und ein Kabel' },
        { q: 'Was schreibt Andrij?', ru: 'Что пишет Андрей?', options: ['Eine Notiz', 'Einen Brief', 'Ein Programm'], answer: 'Eine Notiz' },
      ],
      translate: [
        { de: 'Der Laptop ist sehr schnell.', ru: 'Ноутбук очень быстрый.', wrongRu: ['Ноутбук очень медленный.', 'Планшет очень быстрый.'] },
        { de: 'Ich schreibe eine Notiz.', ru: 'Я пишу заметку.', wrongRu: ['Я читаю заметку.', 'Я пишу письмо.'] },
        { de: 'Hast du einen Stift?', ru: 'У тебя есть ручка?', wrongRu: ['У тебя есть бумага?', 'Это твоя ручка?'] },
      ],
    },
    {
      lesson: 1, title: 'Der Bildschirm ist schwarz',
      de: `Am Dienstag ist der Bildschirm schwarz. Ist der Laptop an? Ja, er ist an. Andrij klickt, aber nichts funktioniert. Das Internet ist auch langsam.
Paul kommt und schaut. „Das Kabel ist nicht richtig drin“, sagt er. Paul steckt das Kabel ein. Jetzt funktioniert der Bildschirm wieder. „Danke, Paul!“`,
      ru: `Во вторник экран чёрный. Ноутбук включён? Да, он включён. Андрей кликает, но ничего не работает. Интернет тоже медленный.
Приходит Пауль и смотрит. «Кабель вставлен неправильно», — говорит он. Пауль вставляет кабель. Теперь экран снова работает. «Спасибо, Пауль!»`,
      gloss: { andrij: 'Андрей (имя)', paul: 'Пауль (имя)', drin: 'внутри, там (разг.)', steckt: 'вставляет (einstecken)',},
      questions: [
        { q: 'Was ist am Dienstag schwarz?', ru: 'Что во вторник чёрное?', options: ['Der Bildschirm', 'Die Tasche', 'Der Kaffee'], answer: 'Der Bildschirm' },
        { q: 'Ist der Laptop aus?', ru: 'Ноутбук выключен?', options: ['Nein, er ist an.', 'Ja, er ist aus.', 'Er ist kaputt.'], answer: 'Nein, er ist an.' },
        { q: 'Was ist das Problem?', ru: 'В чём проблема?', options: ['Das Kabel ist nicht richtig drin.', 'Der Laptop ist alt.', 'Das Passwort ist falsch.'], answer: 'Das Kabel ist nicht richtig drin.' },
      ],
      translate: [
        { de: 'Der Bildschirm ist schwarz.', ru: 'Экран чёрный.', wrongRu: ['Экран белый.', 'Ноутбук чёрный.'] },
        { de: 'Jetzt funktioniert nichts.', ru: 'Сейчас ничего не работает.', wrongRu: ['Сейчас всё работает.', 'Сейчас не работает интернет.'] },
        { de: 'Jetzt funktioniert der Bildschirm.', ru: 'Теперь экран работает.', wrongRu: ['Теперь экран выключен.', 'Экран всё ещё не работает.'] },
      ],
    },
  ],
};
