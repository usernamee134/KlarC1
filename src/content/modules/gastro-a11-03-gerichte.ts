import type { Module } from '../types.ts';

// A1.1 gastro 03: dishes on the menu — starter, main course, dessert (lesson 0); meat, fish, vegetarian (lesson 1).

export const module: Module = {
  id: 'gastro-a11-03-gerichte', sphere: 'gastro', level: 'A1.1',
  title: 'Gerichte', subtitle: 'Закуска, основное блюдо, десерт: что есть в меню ресторана.',
  words: [
    { id: 'gas-a11-03-gericht', icon: 'UtensilsCrossed', imageQuery: 'restaurant dish plate', de: 'Gericht', pos: 'noun', article: 'das', plural: 'Gerichte', ru: 'блюдо', note: 'das Tagesgericht — блюдо дня. Не путать с das Gericht — суд.', collocation: { de: 'das Gericht des Tages', ru: 'блюдо дня' }, example: { de: 'Das Gericht ist sehr beliebt.', ru: 'Это блюдо очень популярно.', cloze: 'Gericht' } },
    { id: 'gas-a11-03-vorspeise', icon: 'Salad', imageQuery: 'starter appetizer plate', de: 'Vorspeise', pos: 'noun', article: 'die', plural: 'Vorspeisen', ru: 'закуска (первое блюдо)', parts: ['Vor', 'speise'], example: { de: 'Als Vorspeise gibt es Suppe.', ru: 'На закуску есть суп.', cloze: 'Vorspeise' } },
    { id: 'gas-a11-03-hauptgericht', icon: 'Drumstick', imageQuery: 'main course plate', de: 'Hauptgericht', pos: 'noun', article: 'das', plural: 'Hauptgerichte', ru: 'основное блюдо', parts: ['Haupt', 'gericht'], example: { de: 'Das Hauptgericht kommt gleich.', ru: 'Основное блюдо сейчас будет.', cloze: 'Hauptgericht' } },
    { id: 'gas-a11-03-nachtisch', icon: 'IceCreamBowl', imageQuery: 'dessert plate', de: 'Nachtisch', pos: 'noun', article: 'der', plural: 'Nachtische', ru: 'десерт', parts: ['Nach', 'tisch'], note: 'Синонимы: das Dessert, die Nachspeise.', example: { de: 'Möchten Sie noch einen Nachtisch?', ru: 'Хотите ещё десерт?', cloze: 'Nachtisch' } },
    { id: 'gas-a11-03-suppe', icon: 'Soup', imageQuery: 'bowl of soup', de: 'Suppe', pos: 'noun', article: 'die', plural: 'Suppen', ru: 'суп', note: 'die Tomatensuppe, die Kartoffelsuppe.', example: { de: 'Die Suppe des Tages ist Tomatensuppe.', ru: 'Суп дня — томатный суп.', cloze: 'Suppe' } },
    { id: 'gas-a11-03-salat', icon: 'Salad', imageQuery: 'green salad bowl', de: 'Salat', pos: 'noun', article: 'der', plural: 'Salate', ru: 'салат', collocation: { de: 'ein kleiner Salat', ru: 'небольшой салат' }, example: { de: 'Ich nehme einen Salat.', ru: 'Я возьму салат.', cloze: 'Salat' } },
    { id: 'gas-a11-03-fleisch', icon: 'Beef', imageQuery: 'steak meat dish', de: 'Fleisch', pos: 'noun', article: 'das', ru: 'мясо', note: 'das Rindfleisch — говядина, das Schweinefleisch — свинина.', example: { de: 'Ich esse kein Fleisch.', ru: 'Я не ем мясо.', cloze: 'Fleisch' } },
    { id: 'gas-a11-03-fisch', icon: 'Fish', imageQuery: 'fish fillet dish', de: 'Fisch', pos: 'noun', article: 'der', plural: 'Fische', ru: 'рыба', note: 'В Гамбурге популярны Fischbrötchen — булочки с рыбой.', example: { de: 'Heute gibt es frischen Fisch.', ru: 'Сегодня есть свежая рыба.', cloze: 'Fisch' } },

    { id: 'gas-a11-03-haehnchen', icon: 'Drumstick', imageQuery: 'roast chicken dish', de: 'Hähnchen', pos: 'noun', article: 'das', plural: 'Hähnchen', ru: 'курица (блюдо)', note: 'Также das Huhn — курица (птица).', example: { de: 'Das Hähnchen kommt mit Reis.', ru: 'Курица подаётся с рисом.', cloze: 'Hähnchen' } },
    { id: 'gas-a11-03-schnitzel', icon: 'Beef', imageQuery: 'schnitzel', de: 'Schnitzel', pos: 'noun', article: 'das', plural: 'Schnitzel', ru: 'шницель', note: 'Wiener Schnitzel — из телятины, Schnitzel Wiener Art — из свинины.', example: { de: 'Ein Schnitzel mit Pommes, bitte.', ru: 'Шницель с картошкой фри, пожалуйста.', cloze: 'Schnitzel' } },
    { id: 'gas-a11-03-kartoffel', icon: 'Bean', imageQuery: 'boiled potatoes', de: 'Kartoffel', pos: 'noun', article: 'die', plural: 'Kartoffeln', ru: 'картофель, картошка', note: 'die Bratkartoffeln — жареная картошка, das Kartoffelpüree — пюре.', example: { de: 'Der Fisch kommt mit Kartoffeln.', ru: 'Рыба подаётся с картошкой.', cloze: 'Kartoffeln' } },
    { id: 'gas-a11-03-pommes', icon: 'Popcorn', imageQuery: 'french fries', de: 'Pommes', pos: 'noun', article: 'die', pluralOnly: true, ru: 'картошка фри', note: 'Полностью: Pommes frites. Разговорно: Pommes [ˈpɔməs].', example: { de: 'Das Kind möchte Pommes.', ru: 'Ребёнок хочет картошку фри.', cloze: 'Pommes' } },
    { id: 'gas-a11-03-gemuese', icon: 'Carrot', imageQuery: 'vegetables side dish', de: 'Gemüse', pos: 'noun', article: 'das', ru: 'овощи', note: 'В немецком единственное число: das Gemüse ist frisch.', example: { de: 'Das Gemüse ist frisch.', ru: 'Овощи свежие.', cloze: 'Gemüse' } },
    { id: 'gas-a11-03-vegetarisch', icon: 'Leaf', de: 'vegetarisch', pos: 'adj', ru: 'вегетарианский', note: 'vegan — веганский (без продуктов животного происхождения).', collocation: { de: 'ein vegetarisches Gericht', ru: 'вегетарианское блюдо' }, example: { de: 'Haben Sie auch etwas Vegetarisches?', ru: 'У вас есть что-нибудь вегетарианское?', cloze: 'Vegetarisches' } },
    { id: 'gas-a11-03-lecker', icon: 'Smile', de: 'lecker', pos: 'adj', ru: 'вкусный', example: { de: 'Das Schnitzel ist sehr lecker!', ru: 'Шницель очень вкусный!', cloze: 'lecker' } },
    { id: 'gas-a11-03-nehmen', icon: 'HandPlatter', de: 'nehmen', pos: 'verb', ru: 'брать, взять (заказать)', forms: 'er nimmt · hat genommen', note: 'В ресторане: Ich nehme … — Я возьму …', example: { de: 'Ich nehme den Fisch.', ru: 'Я возьму рыбу.', cloze: 'nehme' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Speisekarte',
      de: `Oksana liest die Speisekarte. Sie möchte alle Gerichte kennen. Als Vorspeise gibt es Tomatensuppe und Salat. Es gibt vier Hauptgerichte: Schnitzel mit Pommes, Hähnchen mit Reis, Fisch mit Kartoffeln und ein vegetarisches Gericht mit Gemüse.

Als Nachtisch gibt es Eis und Apfelkuchen. Herr Brandt ist der Koch. Er sagt: „Heute ist der Fisch sehr frisch. Und die Suppe ist lecker!“

Oksana fragt: „Welches Gericht ist vegetarisch?“ Herr Brandt sagt: „Die Suppe, der Salat und das Gemüse.“`,
      ru: `Оксана читает меню. Она хочет знать все блюда. На закуску есть томатный суп и салат. Есть четыре основных блюда: шницель с картошкой фри, курица с рисом, рыба с картофелем и вегетарианское блюдо с овощами.

На десерт есть мороженое и яблочный пирог. Господин Брандт — повар. Он говорит: «Сегодня рыба очень свежая. А суп вкусный!»

Оксана спрашивает: «Какое блюдо вегетарианское?» Господин Брандт говорит: «Суп, салат и овощи».`,
      gloss: { oksana: 'Оксана (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', liest: 'читает', möchte: 'хочет', alle: 'все', kennen: 'знать', als: 'в качестве, на', gibt: '(es gibt) есть, имеется', tomatensuppe: 'томатный суп', vier: 'четыре', mit: 'с', reis: 'рис', eis: 'мороженое', apfelkuchen: 'яблочный пирог', koch: 'повар', sagt: 'говорит', heute: 'сегодня', sehr: 'очень', frisch: 'свежий', fragt: 'спрашивает', welches: 'какое', was: 'что', wer: 'кто', wie: 'как', viele: 'много', drei: 'три', zwei: 'два', kaffee: 'кофе' },
      questions: [
        { q: 'Wie viele Hauptgerichte gibt es?', ru: 'Сколько основных блюд?', options: ['Vier', 'Drei', 'Zwei'], answer: 'Vier' },
        { q: 'Wer ist Herr Brandt?', ru: 'Кто господин Брандт?', options: ['Der Koch', 'Der Kellner', 'Ein Gast'], answer: 'Der Koch' },
        { q: 'Was gibt es als Nachtisch?', ru: 'Что есть на десерт?', options: ['Eis und Apfelkuchen', 'Suppe und Salat', 'Kaffee'], answer: 'Eis und Apfelkuchen' },
      ],
      translate: [
        { de: 'Als Vorspeise gibt es Salat.', ru: 'На закуску есть салат.', wrongRu: ['На десерт есть салат.', 'На закуску есть суп.'] },
        { de: 'Heute ist der Fisch sehr frisch.', ru: 'Сегодня рыба очень свежая.', wrongRu: ['Сегодня мясо очень свежее.', 'Вчера рыба была свежая.'] },
        { de: 'Welches Gericht ist vegetarisch?', ru: 'Какое блюдо вегетарианское?', wrongRu: ['Какое блюдо острое?', 'Где вегетарианское блюдо?'] },
      ],
    },
    {
      lesson: 1, title: 'Ich nehme das Schnitzel',
      de: `Am Tisch zwei sitzen Herr und Frau Meier. Oksana bringt die Speisekarte. Nach fünf Minuten kommt sie wieder. Herr Meier sagt: „Ich nehme das Schnitzel mit Pommes.“

Frau Meier sagt: „Ich esse kein Fleisch. Haben Sie auch etwas Vegetarisches?“ Oksana sagt: „Ja, das Gemüse mit Kartoffeln. Oder den Salat.“ Frau Meier nimmt das Gemüse.

Nach dem Essen fragt Oksana: „Hat es geschmeckt?“ Herr Meier sagt: „Ja, das Schnitzel war sehr lecker!“ Frau Meier möchte noch einen Nachtisch.`,
      ru: `За вторым столиком сидят господин и госпожа Майер. Оксана приносит меню. Через пять минут она подходит снова. Господин Майер говорит: «Я возьму шницель с картошкой фри».

Госпожа Майер говорит: «Я не ем мясо. У вас есть что-нибудь вегетарианское?» Оксана говорит: «Да, овощи с картофелем. Или салат». Госпожа Майер берёт овощи.

После еды Оксана спрашивает: «Вам понравилось?» Господин Майер говорит: «Да, шницель был очень вкусный!» Госпожа Майер хочет ещё десерт.`,
      gloss: { oksana: 'Оксана (имя)', meier: 'Майер (фамилия)', herr: 'господин', frau: 'госпожа', am: 'за, у (an + dem)', zwei: 'два', sitzen: 'сидят', bringt: 'приносит', nach: 'через; после', fünf: 'пять', minuten: 'минут', kommt: 'приходит, подходит', wieder: 'снова', sagt: 'говорит', esse: 'ем', haben: 'имеете', auch: 'также', etwas: 'что-нибудь', ja: 'да', oder: 'или', essen: 'еда; есть', fragt: 'спрашивает', hat: '(hat … geschmeckt) понравилось', geschmeckt: '(было) вкусно', war: 'был', sehr: 'очень', möchte: 'хочет', noch: 'ещё', was: 'что', wer: 'кто', isst: 'ест', wie: 'как, какой', eis: 'мороженое' },
      questions: [
        { q: 'Was isst Herr Meier?', ru: 'Что ест господин Майер?', options: ['Das Schnitzel mit Pommes', 'Das Gemüse', 'Den Fisch'], answer: 'Das Schnitzel mit Pommes' },
        { q: 'Was isst Frau Meier nicht?', ru: 'Что не ест госпожа Майер?', options: ['Fleisch', 'Gemüse', 'Kartoffeln'], answer: 'Fleisch' },
        { q: 'Wer möchte einen Nachtisch?', ru: 'Кто хочет десерт?', options: ['Frau Meier', 'Herr Meier', 'Oksana'], answer: 'Frau Meier' },
      ],
      translate: [
        { de: 'Ich nehme das Schnitzel mit Pommes.', ru: 'Я возьму шницель с картошкой фри.', wrongRu: ['Я возьму рыбу с картошкой фри.', 'Я не хочу шницель.'] },
        { de: 'Ich esse kein Fleisch.', ru: 'Я не ем мясо.', wrongRu: ['Я ем только мясо.', 'Я не ем рыбу.'] },
        { de: 'Das Schnitzel war sehr lecker.', ru: 'Шницель был очень вкусный.', wrongRu: ['Шницель был холодный.', 'Суп был очень вкусный.'] },
      ],
    },
  ],
};
