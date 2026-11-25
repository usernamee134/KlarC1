import type { Module } from '../types.ts';
// A1.1 IT 07: asking for help — questions, understanding (lesson 0); polite words (lesson 1).
export const module: Module = {
  id: 'informatik-a11-07-fragen', sphere: 'informatik', level: 'A1.1',
  title: 'Ich habe eine Frage', subtitle: 'Задать вопрос и попросить помощи: не понял, повторите, спасибо, без проблем.',
  words: [
    { id: 'inf-a11-07-frage', icon: 'CircleHelp', de: 'Frage', pos: 'noun', article: 'die', plural: 'Fragen', ru: 'вопрос', example: { de: 'Ich habe eine Frage.', ru: 'У меня есть вопрос.', cloze: 'Frage' } },
    { id: 'inf-a11-07-fragen', icon: 'MessageCircleQuestion', de: 'fragen', pos: 'verb', ru: 'спрашивать', forms: 'er fragt · hat gefragt', example: { de: 'Darf ich etwas fragen?', ru: 'Можно кое-что спросить?', cloze: 'fragen' } },
    { id: 'inf-a11-07-antworten', icon: 'Reply', de: 'antworten', pos: 'verb', ru: 'отвечать', forms: 'er antwortet · hat geantwortet', example: { de: 'Lena antwortet schnell.', ru: 'Лена быстро отвечает.', cloze: 'antwortet' } },
    { id: 'inf-a11-07-verstehen', icon: 'Lightbulb', de: 'verstehen', pos: 'verb', ru: 'понимать', forms: 'er versteht · hat verstanden', example: { de: 'Ich verstehe das nicht.', ru: 'Я этого не понимаю.', cloze: 'verstehe' } },
    { id: 'inf-a11-07-erklaeren', icon: 'Presentation', de: 'erklären', pos: 'verb', ru: 'объяснять', forms: 'er erklärt · hat erklärt', example: { de: 'Kannst du das erklären?', ru: 'Можешь это объяснить?', cloze: 'erklären' } },
    { id: 'inf-a11-07-zeigen', icon: 'Pointer', de: 'zeigen', pos: 'verb', ru: 'показывать', forms: 'er zeigt · hat gezeigt', example: { de: 'Ich zeige dir das Programm.', ru: 'Я покажу тебе программу.', cloze: 'zeige' } },
    { id: 'inf-a11-07-helfen', icon: 'LifeBuoy', de: 'helfen', pos: 'verb', ru: 'помогать', forms: 'er hilft · hat geholfen', note: 'du hilfst, er hilft. helfen + Dativ: Ich helfe dir.', example: { de: 'Kannst du mir helfen?', ru: 'Можешь мне помочь?', cloze: 'helfen' } },
    { id: 'inf-a11-07-wissen', icon: 'BookOpenCheck', de: 'wissen', pos: 'verb', ru: 'знать', forms: 'er weiß · hat gewusst', note: 'ich weiß, du weißt, er weiß.', example: { de: 'Ich weiß es nicht.', ru: 'Я не знаю.', cloze: 'weiß' } },
    { id: 'inf-a11-07-wie-bitte', icon: 'Ear', de: 'Wie bitte?', pos: 'phrase', ru: 'простите, что? (переспросить)', example: { de: 'Wie bitte? Noch einmal, bitte.', ru: 'Простите, что? Ещё раз, пожалуйста.', cloze: 'Wie bitte' } },
    { id: 'inf-a11-07-entschuldigung', icon: 'HandHeart', de: 'Entschuldigung!', pos: 'phrase', ru: 'извините!', note: 'Также, чтобы обратиться к кому-то.', example: { de: 'Entschuldigung, wo ist Raum zwei?', ru: 'Извините, где комната два?', cloze: 'Entschuldigung' } },
    { id: 'inf-a11-07-danke', icon: 'Heart', de: 'Danke!', pos: 'phrase', ru: 'спасибо!', note: 'Danke schön! / Vielen Dank! — большое спасибо.', example: { de: 'Danke für die Hilfe!', ru: 'Спасибо за помощь!', cloze: 'Danke' } },
    { id: 'inf-a11-07-bitte', icon: 'HandHelping', de: 'Bitte!', pos: 'phrase', ru: 'пожалуйста!', note: 'И в просьбе, и как ответ на Danke.', example: { de: 'Danke! – Bitte!', ru: 'Спасибо! — Пожалуйста!', cloze: 'Bitte' } },
    { id: 'inf-a11-07-noch-einmal', icon: 'Repeat', de: 'noch einmal', pos: 'phrase', ru: 'ещё раз', example: { de: 'Kannst du das noch einmal sagen?', ru: 'Можешь сказать это ещё раз?', cloze: 'noch einmal' } },
    { id: 'inf-a11-07-genau', icon: 'Target', de: 'genau', pos: 'adv', ru: 'точно; именно', example: { de: 'Genau, das ist richtig!', ru: 'Точно, это правильно!', cloze: 'Genau' } },
    { id: 'inf-a11-07-vielleicht', icon: 'CircleDashed', de: 'vielleicht', pos: 'adv', ru: 'может быть', example: { de: 'Vielleicht ist das Kabel kaputt.', ru: 'Может быть, кабель сломан.', cloze: 'Vielleicht' } },
    { id: 'inf-a11-07-kein-problem', icon: 'ThumbsUp', de: 'Kein Problem!', pos: 'phrase', ru: 'без проблем!', example: { de: 'Kein Problem, ich helfe dir.', ru: 'Без проблем, я тебе помогу.', cloze: 'Kein Problem' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ich verstehe das nicht',
      de: `Andrij hat eine Frage. Er versteht das Programm nicht. Er fragt Sophie: „Entschuldigung, kannst du mir helfen?“ – „Kein Problem!“
Sophie zeigt ihm das Programm und erklärt alles. Sie spricht schnell. „Wie bitte? Kannst du das noch einmal sagen?“ Sophie erklärt es noch einmal, langsam. „Ah, jetzt verstehe ich es!“`,
      ru: `У Андрея вопрос. Он не понимает программу. Он спрашивает Софи: «Извини, можешь мне помочь?» — «Без проблем!»
Софи показывает ему программу и всё объясняет. Она говорит быстро. «Прости, что? Можешь сказать это ещё раз?» Софи объясняет ещё раз, медленно. «А, теперь я понимаю!»`,
      gloss: { ah: 'а! (понял)', andrij: 'Андрей (имя)', sophie: 'Софи (имя)', englisch: 'английский язык',},
      questions: [
        { q: 'Was versteht Andrij nicht?', ru: 'Что Андрей не понимает?', options: ['Das Programm', 'Die E-Mail', 'Die Kantine'], answer: 'Das Programm' },
        { q: 'Was sagt Sophie zuerst?', ru: 'Что Софи говорит сначала?', options: ['Kein Problem!', 'Wie bitte?', 'Tschüss!'], answer: 'Kein Problem!' },
        { q: 'Wie erklärt Sophie es das zweite Mal?', ru: 'Как Софи объясняет во второй раз?', options: ['Langsam', 'Schnell', 'Auf Englisch'], answer: 'Langsam' },
      ],
      translate: [
        { de: 'Kannst du mir helfen?', ru: 'Можешь мне помочь?', wrongRu: ['Можно тебе помочь?', 'Ты мне помог?'] },
        { de: 'Ich verstehe das nicht.', ru: 'Я этого не понимаю.', wrongRu: ['Я это понимаю.', 'Я этого не знаю.'] },
        { de: 'Kannst du das noch einmal sagen?', ru: 'Можешь сказать это ещё раз?', wrongRu: ['Можешь сказать это медленно?', 'Можешь написать это ещё раз?'] },
      ],
    },
    {
      lesson: 1, title: 'Danke, Paul!',
      de: `Andrij hat noch eine Frage: Wo ist der Drucker? Er weiß es nicht. Er fragt Paul. Paul antwortet: „Der Drucker ist im zweiten Stock, vielleicht links. Ich zeige es dir.“
Sie gehen zusammen. „Genau, hier ist er!“, sagt Paul. Andrij sagt: „Danke, Paul!“ – „Bitte! Du kannst immer fragen.“`,
      ru: `У Андрея ещё вопрос: где принтер? Он не знает. Он спрашивает Пауля. Пауль отвечает: «Принтер на третьем этаже, может быть, слева. Я тебе покажу».
Они идут вместе. «Точно, вот он!» — говорит Пауль. Андрей говорит: «Спасибо, Пауль!» — «Пожалуйста! Ты всегда можешь спросить».`,
      gloss: { frag: '(frag nicht) не спрашивай', andrij: 'Андрей (имя)', paul: 'Пауль (имя)', lena: 'Лена (имя)',},
      questions: [
        { q: 'Was sucht Andrij?', ru: 'Что ищет Андрей?', options: ['Den Drucker', 'Die Küche', 'Seinen Laptop'], answer: 'Den Drucker' },
        { q: 'Wo ist der Drucker?', ru: 'Где принтер?', options: ['Im zweiten Stock', 'Im Keller', 'Im Büro von Lena'], answer: 'Im zweiten Stock' },
        { q: 'Was sagt Paul am Ende?', ru: 'Что Пауль говорит в конце?', options: ['Du kannst immer fragen.', 'Frag nicht so viel.', 'Ich weiß es nicht.'], answer: 'Du kannst immer fragen.' },
      ],
      translate: [
        { de: 'Ich weiß es nicht.', ru: 'Я не знаю.', wrongRu: ['Я знаю.', 'Я не понимаю.'] },
        { de: 'Ich zeige es dir.', ru: 'Я тебе покажу.', wrongRu: ['Я тебе скажу.', 'Покажи мне.'] },
        { de: 'Du kannst immer fragen.', ru: 'Ты всегда можешь спросить.', wrongRu: ['Ты никогда не спрашиваешь.', 'Ты можешь спросить завтра.'] },
      ],
    },
  ],
};
