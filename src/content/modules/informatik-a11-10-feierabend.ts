import type { Module } from '../types.ts';
// A1.1 IT 10: after work — evening at home (lesson 0); the weekend and hobbies (lesson 1).
export const module: Module = {
  id: 'informatik-a11-10-feierabend', sphere: 'informatik', level: 'A1.1',
  title: 'Feierabend!', subtitle: 'После работы: дорога домой, ужин, хобби и выходные.',
  words: [
    { id: 'inf-a11-10-feierabend', icon: 'PartyPopper', de: 'Feierabend', pos: 'noun', article: 'der', plural: 'Feierabende', ru: 'конец рабочего дня; свободный вечер', parts: ['Feier', 'abend'], note: 'Schönen Feierabend! — Хорошего вечера! (коллегам)', example: { de: 'Um fünf habe ich Feierabend.', ru: 'В пять у меня заканчивается работа.', cloze: 'Feierabend' } },
    { id: 'inf-a11-10-nach-hause', icon: 'House', de: 'nach Hause', pos: 'phrase', ru: 'домой', note: 'zu Hause — дома, nach Hause — домой.', example: { de: 'Ich gehe jetzt nach Hause.', ru: 'Я сейчас иду домой.', cloze: 'nach Hause' } },
    { id: 'inf-a11-10-muede', icon: 'BedDouble', de: 'müde', pos: 'adj', ru: 'усталый', example: { de: 'Am Abend bin ich müde.', ru: 'Вечером я уставший.', cloze: 'müde' } },
    { id: 'inf-a11-10-aufstehen', icon: 'AlarmClock', de: 'aufstehen', pos: 'verb', ru: 'вставать', forms: 'er steht auf · ist aufgestanden', example: { de: 'Ich stehe um sieben auf.', ru: 'Я встаю в семь.', cloze: 'stehe' } },
    { id: 'inf-a11-10-fruehstuecken', icon: 'Croissant', de: 'frühstücken', pos: 'verb', ru: 'завтракать', forms: 'er frühstückt · hat gefrühstückt', example: { de: 'Ich frühstücke zu Hause.', ru: 'Я завтракаю дома.', cloze: 'frühstücke' } },
    { id: 'inf-a11-10-kochen', icon: 'ChefHat', de: 'kochen', pos: 'verb', ru: 'готовить (еду)', forms: 'er kocht · hat gekocht', example: { de: 'Am Abend koche ich Borschtsch.', ru: 'Вечером я варю борщ.', cloze: 'koche' } },
    { id: 'inf-a11-10-einkaufen', icon: 'ShoppingCart', de: 'einkaufen', pos: 'verb', ru: 'делать покупки', forms: 'er kauft ein · hat eingekauft', example: { de: 'Nach der Arbeit kaufe ich ein.', ru: 'После работы я хожу за покупками.', cloze: 'kaufe' } },
    { id: 'inf-a11-10-schlafen', icon: 'Moon', de: 'schlafen', pos: 'verb', ru: 'спать', forms: 'er schläft · hat geschlafen', note: 'du schläfst, er schläft.', example: { de: 'Ich schlafe acht Stunden.', ru: 'Я сплю восемь часов.', cloze: 'schlafe' } },
    { id: 'inf-a11-10-hobby', icon: 'Puzzle', de: 'Hobby', pos: 'noun', article: 'das', plural: 'Hobbys', ru: 'хобби', example: { de: 'Mein Hobby ist Gitarre.', ru: 'Моё хобби — гитара.', cloze: 'Hobby' } },
    { id: 'inf-a11-10-sport', icon: 'Dumbbell', de: 'Sport', pos: 'noun', article: 'der', ru: 'спорт', note: 'Sport machen — заниматься спортом.', example: { de: 'Ich mache gern Sport.', ru: 'Я люблю заниматься спортом.', cloze: 'Sport' } },
    { id: 'inf-a11-10-freund', icon: 'UserPlus', de: 'Freund', pos: 'noun', article: 'der', plural: 'Freunde', ru: 'друг; парень', note: 'mein Freund — часто «мой парень»; ein Freund — «один друг».', example: { de: 'Am Samstag treffe ich einen Freund.', ru: 'В субботу я встречаюсь с другом.', cloze: 'Freund' } },
    { id: 'inf-a11-10-freundin', icon: 'UserRoundPlus', de: 'Freundin', pos: 'noun', article: 'die', plural: 'Freundinnen', ru: 'подруга; девушка', example: { de: 'Sophie geht mit einer Freundin ins Kino.', ru: 'Софи идёт в кино с подругой.', cloze: 'Freundin' } },
    { id: 'inf-a11-10-film', icon: 'Clapperboard', de: 'Film', pos: 'noun', article: 'der', plural: 'Filme', ru: 'фильм', example: { de: 'Wir sehen einen Film.', ru: 'Мы смотрим фильм.', cloze: 'Film' } },
    { id: 'inf-a11-10-buch', icon: 'Book', de: 'Buch', pos: 'noun', article: 'das', plural: 'Bücher', ru: 'книга', example: { de: 'Ich lese ein Buch auf Deutsch.', ru: 'Я читаю книгу на немецком.', cloze: 'Buch' } },
    { id: 'inf-a11-10-gern', icon: 'Heart', de: 'gern', pos: 'adv', ru: 'охотно; (делать что-то) любить', note: 'Ich koche gern. — Я люблю готовить.', example: { de: 'Ich spiele gern Gitarre.', ru: 'Я люблю играть на гитаре.', cloze: 'gern' } },
    { id: 'inf-a11-10-familie', icon: 'UsersRound', de: 'Familie', pos: 'noun', article: 'die', plural: 'Familien', ru: 'семья', example: { de: 'Meine Familie wohnt in Charkiw.', ru: 'Моя семья живёт в Харькове.', cloze: 'Familie' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Nach der Arbeit',
      de: `Um fünf Uhr hat Andrij Feierabend. „Schönen Feierabend!“, sagt Lena. Andrij ist müde. Er fährt nach Hause, aber zuerst kauft er im Supermarkt ein.
Zu Hause kocht er Borschtsch, wie seine Mutter. Dann ruft er seine Familie in Charkiw an. Am Abend liest er ein Buch auf Deutsch. Um elf schläft er.`,
      ru: `В пять часов у Андрея заканчивается рабочий день. «Хорошего вечера!» — говорит Лена. Андрей устал. Он едет домой, но сначала заходит в супермаркет за покупками.
Дома он варит борщ, как его мама. Потом звонит семье в Харьков. Вечером он читает книгу на немецком. В одиннадцать он спит.`,
      gloss: { schönen: '(Schönen Feierabend!) хорошего вечера!', borschtsch: 'борщ', andrij: 'Андрей (имя)', lena: 'Лена (имя)', charkiw: 'Харьков', deutsch: 'немецкий язык', pizza: 'пицца', paul: 'Пауль (имя)',},
      questions: [
        { q: 'Wann hat Andrij Feierabend?', ru: 'Когда у Андрея заканчивается рабочий день?', options: ['Um fünf Uhr', 'Um elf Uhr', 'Um zwölf Uhr'], answer: 'Um fünf Uhr' },
        { q: 'Was kocht Andrij?', ru: 'Что готовит Андрей?', options: ['Borschtsch', 'Pizza', 'Nichts'], answer: 'Borschtsch' },
        { q: 'Wen ruft Andrij an?', ru: 'Кому звонит Андрей?', options: ['Seine Familie', 'Lena', 'Paul'], answer: 'Seine Familie' },
      ],
      translate: [
        { de: 'Ich gehe jetzt nach Hause.', ru: 'Я сейчас иду домой.', wrongRu: ['Я сейчас дома.', 'Я иду на работу.'] },
        { de: 'Am Abend bin ich müde.', ru: 'Вечером я уставший.', wrongRu: ['Утром я уставший.', 'Вечером я бодрый.'] },
        { de: 'Ich lese ein Buch auf Deutsch.', ru: 'Я читаю книгу на немецком.', wrongRu: ['Я пишу книгу на немецком.', 'Я читаю книгу на украинском.'] },
      ],
    },
    {
      lesson: 1, title: 'Am Wochenende',
      de: `Am Samstag steht Andrij spät auf, um zehn. Er frühstückt in Ruhe. Dann macht er Sport im Park. Am Nachmittag trifft er einen Freund aus Charkiw. Sie spielen zusammen Gitarre. Das ist Andrijs Hobby.
Am Sonntag kommt Sophie mit einer Freundin. Sie sehen zusammen einen Film auf Deutsch. Andrij versteht schon viel!`,
      ru: `В субботу Андрей встаёт поздно, в десять. Он спокойно завтракает. Потом занимается спортом в парке. Днём он встречается с другом из Харькова. Они вместе играют на гитаре. Это хобби Андрея.
В воскресенье приходит Софи с подругой. Они вместе смотрят фильм на немецком. Андрей уже многое понимает!`,
      gloss: { ruhe: 'покой, тишина', samstag: 'суббота', andrij: 'Андрей (имя)', nachmittag: 'вторая половина дня', charkiw: 'Харьков', gitarre: 'гитара', andrijs: 'Андрея (чей?)', sonntag: 'воскресенье', sophie: 'Софи (имя)', deutsch: 'немецкий язык',},
      questions: [
        { q: 'Wann steht Andrij am Samstag auf?', ru: 'Когда Андрей встаёт в субботу?', options: ['Um zehn', 'Um sieben', 'Um zwölf'], answer: 'Um zehn' },
        { q: 'Was ist Andrijs Hobby?', ru: 'Какое у Андрея хобби?', options: ['Gitarre spielen', 'Kochen', 'Fußball'], answer: 'Gitarre spielen' },
        { q: 'Was machen sie am Sonntag?', ru: 'Что они делают в воскресенье?', options: ['Sie sehen einen Film.', 'Sie arbeiten.', 'Sie kaufen ein.'], answer: 'Sie sehen einen Film.' },
      ],
      translate: [
        { de: 'Am Samstag stehe ich spät auf.', ru: 'В субботу я встаю поздно.', wrongRu: ['В субботу я встаю рано.', 'В субботу я поздно ложусь.'] },
        { de: 'Ich mache gern Sport.', ru: 'Я люблю заниматься спортом.', wrongRu: ['Я не люблю спорт.', 'Я смотрю спорт.'] },
        { de: 'Wir sehen einen Film.', ru: 'Мы смотрим фильм.', wrongRu: ['Мы снимаем фильм.', 'Мы читаем книгу.'] },
      ],
    },
  ],
};
