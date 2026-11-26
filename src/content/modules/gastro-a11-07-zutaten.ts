import type { Module } from '../types.ts';

// A1.1 gastro 07: ingredients — vegetables, salt, oil, eggs (lesson 0); a recipe and a shopping list for the kitchen (lesson 1).

export const module: Module = {
  id: 'gastro-a11-07-zutaten', sphere: 'gastro', level: 'A1.1',
  title: 'Zutaten', subtitle: 'Лук, помидоры, соль, масло, яйца: продукты на кухне и список закупок.',
  words: [
    { id: 'gas-a11-07-zutat', icon: 'ListChecks', de: 'Zutat', pos: 'noun', article: 'die', plural: 'Zutaten', ru: 'ингредиент', note: 'Обычно во мн. ч.: die Zutaten für die Suppe.', example: { de: 'Wir brauchen alle Zutaten für die Suppe.', ru: 'Нам нужны все ингредиенты для супа.', cloze: 'Zutaten' } },
    { id: 'gas-a11-07-zwiebel', icon: 'Circle', imageQuery: 'onions', de: 'Zwiebel', pos: 'noun', article: 'die', plural: 'Zwiebeln', ru: 'лук (луковица)', example: { de: 'Taras schneidet zehn Zwiebeln.', ru: 'Тарас режет десять луковиц.', cloze: 'Zwiebeln' } },
    { id: 'gas-a11-07-tomate', icon: 'Cherry', imageQuery: 'tomatoes', de: 'Tomate', pos: 'noun', article: 'die', plural: 'Tomaten', ru: 'помидор', example: { de: 'Die Tomaten sind sehr rot.', ru: 'Помидоры очень красные.', cloze: 'Tomaten' } },
    { id: 'gas-a11-07-karotte', icon: 'Carrot', imageQuery: 'carrots', de: 'Karotte', pos: 'noun', article: 'die', plural: 'Karotten', ru: 'морковь', note: 'Синоним: die Möhre (на севере Германии).', example: { de: 'Für die Suppe brauche ich Karotten.', ru: 'Для супа мне нужна морковь.', cloze: 'Karotten' } },
    { id: 'gas-a11-07-knoblauch', icon: 'Sprout', imageQuery: 'garlic', de: 'Knoblauch', pos: 'noun', article: 'der', ru: 'чеснок', note: 'eine Knoblauchzehe — зубчик чеснока.', example: { de: 'Ist Knoblauch in der Soße?', ru: 'В соусе есть чеснок?', cloze: 'Knoblauch' } },
    { id: 'gas-a11-07-salz', icon: 'Sparkle', imageQuery: 'salt', de: 'Salz', pos: 'noun', article: 'das', ru: 'соль', note: 'salzig — солёный. Die Suppe ist zu salzig. — Суп пересолен.', collocation: { de: 'Salz und Pfeffer', ru: 'соль и перец' }, example: { de: 'Die Suppe braucht noch Salz.', ru: 'В суп нужно ещё соли.', cloze: 'Salz' } },
    { id: 'gas-a11-07-pfeffer', icon: 'Dot', imageQuery: 'black pepper', de: 'Pfeffer', pos: 'noun', article: 'der', ru: 'перец (молотый)', note: 'Овощной перец — die Paprika.', example: { de: 'Bringen Sie bitte Salz und Pfeffer.', ru: 'Принесите, пожалуйста, соль и перец.', cloze: 'Pfeffer' } },
    { id: 'gas-a11-07-oel', icon: 'Droplet', imageQuery: 'olive oil bottle', de: 'Öl', pos: 'noun', article: 'das', plural: 'Öle', ru: 'масло (растительное)', note: 'das Olivenöl, das Sonnenblumenöl. Сливочное масло — die Butter.', example: { de: 'Etwas Öl in die Pfanne, bitte.', ru: 'Немного масла на сковороду, пожалуйста.', cloze: 'Öl' } },

    { id: 'gas-a11-07-butter', icon: 'Square', imageQuery: 'butter', de: 'Butter', pos: 'noun', article: 'die', ru: 'сливочное масло', note: 'В немецком женский род: die Butter.', example: { de: 'Die Butter ist im Kühlschrank.', ru: 'Масло в холодильнике.', cloze: 'Butter' } },
    { id: 'gas-a11-07-ei', icon: 'Egg', imageQuery: 'eggs', de: 'Ei', pos: 'noun', article: 'das', plural: 'Eier', ru: 'яйцо', note: 'das Spiegelei — яичница-глазунья, das Rührei — омлет-болтунья.', example: { de: 'Für den Kuchen brauchen wir sechs Eier.', ru: 'Для пирога нам нужно шесть яиц.', cloze: 'Eier' } },
    { id: 'gas-a11-07-kaese', icon: 'Triangle', imageQuery: 'cheese', de: 'Käse', pos: 'noun', article: 'der', ru: 'сыр', example: { de: 'Auf die Pizza kommt Käse.', ru: 'На пиццу кладут сыр.', cloze: 'Käse' } },
    { id: 'gas-a11-07-mehl', icon: 'Wheat', imageQuery: 'flour', de: 'Mehl', pos: 'noun', article: 'das', ru: 'мука', example: { de: 'Das Mehl ist im Regal.', ru: 'Мука на полке.', cloze: 'Mehl' } },
    { id: 'gas-a11-07-sahne', icon: 'Milk', imageQuery: 'whipped cream', de: 'Sahne', pos: 'noun', article: 'die', ru: 'сливки', note: 'die Schlagsahne — взбитые сливки. Kuchen mit Sahne!', example: { de: 'Die Soße ist mit Sahne.', ru: 'Соус со сливками.', cloze: 'Sahne' } },
    { id: 'gas-a11-07-reis', icon: 'Wheat', imageQuery: 'rice', de: 'Reis', pos: 'noun', article: 'der', ru: 'рис', example: { de: 'Der Reis kocht zwanzig Minuten.', ru: 'Рис варится двадцать минут.', cloze: 'Reis' } },
    { id: 'gas-a11-07-zitrone', icon: 'Citrus', imageQuery: 'lemons', de: 'Zitrone', pos: 'noun', article: 'die', plural: 'Zitronen', ru: 'лимон', example: { de: 'Zum Fisch gibt es Zitrone.', ru: 'К рыбе подают лимон.', cloze: 'Zitrone' } },
    { id: 'gas-a11-07-brauchen', icon: 'ShoppingBasket', de: 'brauchen', pos: 'verb', ru: 'нуждаться, нужно', forms: 'er braucht · hat gebraucht', note: 'Ich brauche … — Мне нужно …', example: { de: 'Wir brauchen mehr Tomaten.', ru: 'Нам нужно больше помидоров.', cloze: 'brauchen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Suppe des Tages',
      de: `Heute gibt es Tomatensuppe. Herr Brandt sagt: „Taras, wir brauchen die Zutaten. Wir brauchen Tomaten, Zwiebeln, Karotten und Knoblauch.“

Taras holt das Gemüse. Er schneidet die Zwiebeln und den Knoblauch. Dann kommt etwas Öl in den Topf. Herr Brandt kocht das Gemüse. Am Ende kommen Salz, Pfeffer und etwas Sahne in die Suppe.

Herr Brandt probiert die Suppe. Er sagt: „Noch etwas Salz. Ja, jetzt ist sie perfekt!“`,
      ru: `Сегодня томатный суп. Господин Брандт говорит: «Тарас, нам нужны ингредиенты. Нам нужны помидоры, лук, морковь и чеснок».

Тарас приносит овощи. Он режет лук и чеснок. Потом в кастрюлю идёт немного масла. Господин Брандт варит овощи. В конце в суп добавляют соль, перец и немного сливок.

Господин Брандт пробует суп. Он говорит: «Ещё немного соли. Да, теперь он идеальный!»`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', heute: 'сегодня', gibt: '(es gibt) есть, имеется', tomatensuppe: 'томатный суп', sagt: 'говорит', wir: 'мы', holt: 'приносит, берёт', gemüse: 'овощи', dann: 'потом', kommt: 'идёт, кладётся', kommen: 'идут, кладутся', etwas: 'немного', topf: 'кастрюля', kocht: 'варит', am: 'в (an + dem)', ende: 'конец', suppe: 'суп', probiert: 'пробует', noch: 'ещё', ja: 'да', jetzt: 'теперь', perfekt: 'идеальный', was: 'что', wer: 'кто', fisch: 'рыба', eier: 'яйца', mehl: 'мука', pfanne: 'сковорода', kuchen: 'пирог' },
      questions: [
        { q: 'Was gibt es heute?', ru: 'Что сегодня?', options: ['Tomatensuppe', 'Fisch', 'Kuchen'], answer: 'Tomatensuppe' },
        { q: 'Was schneidet Taras?', ru: 'Что режет Тарас?', options: ['Zwiebeln und Knoblauch', 'Tomaten', 'Käse'], answer: 'Zwiebeln und Knoblauch' },
        { q: 'Was kommt am Ende in die Suppe?', ru: 'Что кладут в суп в конце?', options: ['Salz, Pfeffer und Sahne', 'Öl', 'Reis'], answer: 'Salz, Pfeffer und Sahne' },
      ],
      translate: [
        { de: 'Wir brauchen Tomaten und Zwiebeln.', ru: 'Нам нужны помидоры и лук.', wrongRu: ['У нас есть помидоры и лук.', 'Нам нужны помидоры и морковь.'] },
        { de: 'Die Suppe braucht noch Salz.', ru: 'В суп нужно ещё соли.', wrongRu: ['В супе слишком много соли.', 'В суп нужно ещё перца.'] },
        { de: 'Etwas Öl in den Topf.', ru: 'Немного масла в кастрюлю.', wrongRu: ['Немного соли в кастрюлю.', 'Немного масла на сковороду.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Einkaufsliste',
      de: `Am Freitag schreibt Herr Brandt eine Einkaufsliste. Morgen kommen viele Gäste. Er braucht zwanzig Eier, fünf Kilo Mehl, zwei Kilo Butter und drei Liter Sahne.

Taras fragt: „Brauchen wir auch Käse?“ Herr Brandt sieht in den Kühlschrank. „Ja, zwei Kilo Käse. Und zehn Zitronen für den Fisch.“

Dann fragt Taras: „Und Reis?“ Herr Brandt sagt: „Nein, Reis haben wir genug.“ Taras gibt die Liste Frau Albers. Sie bestellt alles.`,
      ru: `В пятницу господин Брандт пишет список покупок. Завтра придёт много гостей. Ему нужно двадцать яиц, пять килограммов муки, два килограмма сливочного масла и три литра сливок.

Тарас спрашивает: «Нам нужен и сыр?» Господин Брандт заглядывает в холодильник. «Да, два килограмма сыра. И десять лимонов для рыбы».

Потом Тарас спрашивает: «А рис?» Господин Брандт говорит: «Нет, риса у нас достаточно». Тарас отдаёт список госпоже Альберс. Она всё заказывает.`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', albers: 'Альберс (фамилия)', herr: 'господин', frau: 'госпожа', am: 'в (an + dem)', freitag: 'пятница', schreibt: 'пишет', einkaufsliste: 'список покупок', morgen: 'завтра', kommen: 'придут', viele: 'много', gäste: 'гости', zwanzig: 'двадцать', fünf: 'пять', kilo: 'килограмм', zwei: 'два', drei: 'три', liter: 'литр', fragt: 'спрашивает', wir: 'мы', auch: 'тоже', sieht: 'смотрит', kühlschrank: 'холодильник', ja: 'да', zehn: 'десять', für: 'для', fisch: 'рыба', dann: 'потом', sagt: 'говорит', nein: 'нет', haben: 'имеем', genug: 'достаточно', gibt: 'даёт, отдаёт', liste: 'список', bestellt: 'заказывает', alles: 'всё', wie: 'как', viel: 'много', wer: 'кто', was: 'что', vier: 'четыре', sechs: 'шесть' },
      questions: [
        { q: 'Wie viele Eier braucht Herr Brandt?', ru: 'Сколько яиц нужно господину Брандту?', options: ['Zwanzig', 'Zehn', 'Sechs'], answer: 'Zwanzig' },
        { q: 'Was braucht er für den Fisch?', ru: 'Что ему нужно для рыбы?', options: ['Zitronen', 'Sahne', 'Mehl'], answer: 'Zitronen' },
        { q: 'Wer bestellt alles?', ru: 'Кто всё заказывает?', options: ['Frau Albers', 'Taras', 'Herr Brandt'], answer: 'Frau Albers' },
      ],
      translate: [
        { de: 'Brauchen wir auch Käse?', ru: 'Нам нужен и сыр?', wrongRu: ['У нас есть сыр?', 'Нам нужно и масло?'] },
        { de: 'Reis haben wir genug.', ru: 'Риса у нас достаточно.', wrongRu: ['Риса у нас нет.', 'Муки у нас достаточно.'] },
        { de: 'Er braucht zwanzig Eier.', ru: 'Ему нужно двадцать яиц.', wrongRu: ['Ему нужно десять яиц.', 'Ему нужно двадцать лимонов.'] },
      ],
    },
  ],
};
