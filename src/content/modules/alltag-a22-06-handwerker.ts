import type { Module } from '../types.ts';
// A2.2 alltag 06: repairs at home — blocked pipe, dripping tap, plumber (lesson 0); socket, electrician, quote and costs (lesson 1).
export const module: Module = {
  id: 'alltag-a22-06-handwerker', sphere: 'alltag', level: 'A2.2',
  title: 'Der Handwerker kommt', subtitle: 'Ремонт в квартире: засор, кран, розетка, сантехник, электрик, смета и расходы.',
  words: [
    { id: 'all-a22-06-handwerker', icon: 'Wrench', de: 'Handwerker', pos: 'noun', article: 'der', plural: 'Handwerker', ru: 'мастер, ремонтник', parts: ['Hand', 'werker'], example: { de: 'Morgen kommt der Handwerker.', ru: 'Завтра придёт мастер.', cloze: 'Handwerker' } },
    { id: 'all-a22-06-klempner', icon: 'Pipette', de: 'Klempner', pos: 'noun', article: 'der', plural: 'Klempner', ru: 'сантехник', note: 'Также говорят Installateur.', example: { de: 'Der Klempner repariert das Rohr.', ru: 'Сантехник чинит трубу.', cloze: 'Klempner' } },
    { id: 'all-a22-06-elektriker', icon: 'Zap', de: 'Elektriker', pos: 'noun', article: 'der', plural: 'Elektriker', ru: 'электрик', example: { de: 'Für die Steckdose brauchen wir einen Elektriker.', ru: 'Для розетки нам нужен электрик.', cloze: 'Elektriker' } },
    { id: 'all-a22-06-rohr', icon: 'Cylinder', de: 'Rohr', pos: 'noun', article: 'das', plural: 'Rohre', ru: 'труба', example: { de: 'Das Rohr unter der Spüle ist kaputt.', ru: 'Труба под мойкой сломана.', cloze: 'Rohr' } },
    { id: 'all-a22-06-verstopft', icon: 'Ban', de: 'verstopft', pos: 'adj', ru: 'засорённый', example: { de: 'Das Waschbecken ist verstopft.', ru: 'Раковина засорилась.', cloze: 'verstopft' } },
    { id: 'all-a22-06-wasserhahn', icon: 'Droplets', de: 'Wasserhahn', pos: 'noun', article: 'der', plural: 'Wasserhähne', ru: 'водопроводный кран', parts: ['Wasser', 'hahn'], example: { de: 'Der Wasserhahn in der Küche tropft.', ru: 'Кран на кухне капает.', cloze: 'Wasserhahn' } },
    { id: 'all-a22-06-tropfen', icon: 'Droplet', de: 'tropfen', pos: 'verb', ru: 'капать', forms: 'es tropft · hat getropft', example: { de: 'Das Wasser tropft die ganze Nacht.', ru: 'Вода капает всю ночь.', cloze: 'tropft' } },
    { id: 'all-a22-06-wasserschaden', icon: 'Waves', de: 'Wasserschaden', pos: 'noun', article: 'der', plural: 'Wasserschäden', ru: 'ущерб от воды, затопление', parts: ['Wasser', 'schaden'], example: { de: 'Bei einem Wasserschaden sofort den Vermieter informieren!', ru: 'При затоплении сразу сообщите арендодателю!', cloze: 'Wasserschaden' } },
    { id: 'all-a22-06-steckdose', icon: 'PlugZap', de: 'Steckdose', pos: 'noun', article: 'die', plural: 'Steckdosen', ru: 'розетка', example: { de: 'Die Steckdose im Bad funktioniert nicht.', ru: 'Розетка в ванной не работает.', cloze: 'Steckdose' } },
    { id: 'all-a22-06-gluehbirne', icon: 'Lightbulb', de: 'Glühbirne', pos: 'noun', article: 'die', plural: 'Glühbirnen', ru: 'лампочка', example: { de: 'Eine Glühbirne kann man selbst wechseln.', ru: 'Лампочку можно поменять самому.', cloze: 'Glühbirne' } },
    { id: 'all-a22-06-werkzeug', icon: 'Hammer', de: 'Werkzeug', pos: 'noun', article: 'das', plural: 'Werkzeuge', ru: 'инструмент(ы)', example: { de: 'Hast du Werkzeug zu Hause?', ru: 'У тебя дома есть инструменты?', cloze: 'Werkzeug' } },
    { id: 'all-a22-06-austauschen', icon: 'RefreshCw', de: 'austauschen', pos: 'verb', ru: 'заменять', forms: 'er tauscht aus · hat ausgetauscht', example: { de: 'Der Elektriker hat die Steckdose ausgetauscht.', ru: 'Электрик заменил розетку.', cloze: 'ausgetauscht' } },
    { id: 'all-a22-06-dringend', icon: 'Siren', de: 'dringend', pos: 'adj', ru: 'срочный, срочно', example: { de: 'Es ist dringend, das Wasser läuft!', ru: 'Это срочно, вода течёт!', cloze: 'dringend' } },
    { id: 'all-a22-06-kostenvoranschlag', icon: 'Calculator', de: 'Kostenvoranschlag', pos: 'noun', article: 'der', plural: 'Kostenvoranschläge', ru: 'смета (предварительный расчёт)', parts: ['Kosten', 'voranschlag'], note: 'Перед большим ремонтом просите Kostenvoranschlag.', example: { de: 'Können Sie mir einen Kostenvoranschlag schicken?', ru: 'Можете прислать мне смету?', cloze: 'Kostenvoranschlag' } },
    { id: 'all-a22-06-anfahrt', icon: 'Truck', de: 'Anfahrt', pos: 'noun', article: 'die', plural: 'Anfahrten', ru: 'выезд (мастера), дорога', example: { de: 'Die Anfahrt kostet dreißig Euro.', ru: 'Выезд стоит тридцать евро.', cloze: 'Anfahrt' } },
    { id: 'all-a22-06-stundenlohn', icon: 'Clock', de: 'Stundenlohn', pos: 'noun', article: 'der', plural: 'Stundenlöhne', ru: 'почасовая оплата', parts: ['Stunden', 'lohn'], example: { de: 'Der Stundenlohn ist fünfzig Euro.', ru: 'Почасовая оплата — пятьдесят евро.', cloze: 'Stundenlohn' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Wasser in der Küche',
      de: `Am Sonntagabend ist das Waschbecken in der Küche verstopft. Das Wasser läuft nicht ab. Außerdem tropft der Wasserhahn die ganze Nacht. Leyla hat Angst vor einem Wasserschaden.
Am Montag ruft Amir den Hausmeister an. Er sagt: „Für das Rohr brauchen Sie einen Klempner. Ich sage dem Vermieter Bescheid. Er bezahlt die Reparatur.“
Am Dienstag kommt der Klempner. Er hat viel Werkzeug dabei. Er öffnet das Rohr unter der Spüle und findet das Problem: Essensreste und Fett. „Bitte kein Fett ins Waschbecken gießen!“, sagt er. Dann repariert er auch den Wasserhahn. Nach einer Stunde ist alles fertig.`,
      ru: `В воскресенье вечером на кухне засорилась раковина. Вода не уходит. К тому же кран капает всю ночь. Лейла боится затопления.
В понедельник Амир звонит коменданту. Тот говорит: «Для трубы нужен сантехник. Я сообщу арендодателю. Ремонт оплачивает он».
Во вторник приходит сантехник. У него с собой много инструментов. Он открывает трубу под мойкой и находит проблему: остатки еды и жир. «Пожалуйста, не лейте жир в раковину!» — говорит он. Потом он чинит и кран. Через час всё готово.`,
      gloss: { hausmeister: "завхоз, управдом", haare: 'волосы', sonntagabend: 'воскресный вечер', spüle: 'мойка', essensreste: 'остатки еды', gießen: 'лить', spielzeug: 'игрушка, игрушки', waschbecken: 'раковина', außerdem: 'кроме того', nacht: 'ночь', leyla: 'Лейла (имя)', amir: 'Амир (имя)', dienstag: 'вторник',},
      questions: [
        { q: 'Was ist in der Küche kaputt?', ru: 'Что сломано на кухне?', options: ['Das Waschbecken ist verstopft', 'Die Steckdose', 'Das Fenster'], answer: 'Das Waschbecken ist verstopft' },
        { q: 'Wer bezahlt die Reparatur?', ru: 'Кто оплачивает ремонт?', options: ['Der Vermieter', 'Amir', 'Der Hausmeister'], answer: 'Der Vermieter' },
        { q: 'Was war im Rohr?', ru: 'Что было в трубе?', options: ['Essensreste und Fett', 'Ein Spielzeug', 'Haare'], answer: 'Essensreste und Fett' },
      ],
      translate: [
        { de: 'Das Waschbecken ist verstopft.', ru: 'Раковина засорилась.', wrongRu: ['Раковина чистая.', 'Окно сломано.'] },
        { de: 'Der Wasserhahn tropft die ganze Nacht.', ru: 'Кран капает всю ночь.', wrongRu: ['Кран сломан весь день.', 'Вода не идёт.'] },
        { de: 'Wir brauchen einen Klempner.', ru: 'Нам нужен сантехник.', wrongRu: ['Нам нужен электрик.', 'Нам нужен врач.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Steckdose im Bad',
      de: `Eine Woche später funktioniert die Steckdose im Bad nicht mehr. Leyla kann sich die Haare nicht föhnen. Eine Glühbirne kann Amir selbst wechseln, aber Strom ist gefährlich. Das ist eine Arbeit für einen Elektriker.
Der Vermieter sagt: „Es ist nicht dringend. Bitte holen Sie zuerst einen Kostenvoranschlag.“ Amir ruft zwei Firmen an. Die erste Firma will sechzig Euro für die Anfahrt und einen Stundenlohn von siebzig Euro. Die zweite Firma ist günstiger: dreißig Euro Anfahrt und fünfzig Euro pro Stunde.
Am Donnerstag kommt der Elektriker von der zweiten Firma. Er tauscht die Steckdose aus. Die Rechnung schickt er direkt an den Vermieter.`,
      ru: `Через неделю перестаёт работать розетка в ванной. Лейла не может высушить волосы феном. Лампочку Амир может поменять сам, но электричество — это опасно. Это работа для электрика.
Арендодатель говорит: «Это не срочно. Пожалуйста, сначала возьмите смету». Амир звонит в две фирмы. Первая хочет шестьдесят евро за выезд и семьдесят евро в час. Вторая дешевле: тридцать евро за выезд и пятьдесят евро в час.
В четверг приходит электрик из второй фирмы. Он заменяет розетку. Счёт он отправляет прямо арендодателю.`,
      gloss: { haare: 'волосы', föhnen: 'сушить феном', günstigere: 'более дешёвая', leyla: 'Лейла (имя)', amir: 'Амир (имя)', arbeit: 'работа', donnerstag: 'четверг',},
      questions: [
        { q: 'Was funktioniert im Bad nicht?', ru: 'Что не работает в ванной?', options: ['Die Steckdose', 'Der Wasserhahn', 'Die Heizung'], answer: 'Die Steckdose' },
        { q: 'Was möchte der Vermieter zuerst?', ru: 'Что арендодатель хочет сначала?', options: ['Einen Kostenvoranschlag', 'Eine Mahnung', 'Ein Foto'], answer: 'Einen Kostenvoranschlag' },
        { q: 'Welche Firma kommt?', ru: 'Какая фирма приходит?', options: ['Die zweite, günstigere Firma', 'Die erste Firma', 'Keine Firma'], answer: 'Die zweite, günstigere Firma' },
      ],
      translate: [
        { de: 'Die Steckdose funktioniert nicht.', ru: 'Розетка не работает.', wrongRu: ['Розетка новая.', 'Лампочка не работает.'] },
        { de: 'Der Elektriker tauscht die Steckdose aus.', ru: 'Электрик заменяет розетку.', wrongRu: ['Электрик чинит кран.', 'Электрик покупает розетку.'] },
        { de: 'Die Anfahrt kostet dreißig Euro.', ru: 'Выезд стоит тридцать евро.', wrongRu: ['Час работы стоит тридцать евро.', 'Выезд бесплатный.'] },
      ],
    },
  ],
};
