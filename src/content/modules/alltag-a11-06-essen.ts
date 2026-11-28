import type { Module } from '../types.ts';

// A1.1 alltag 06: food — breakfast, bread, cheese, eggs (lesson 0); lunch, fruit, vegetables, rice, fish (lesson 1).

export const module: Module = {
  id: 'alltag-a11-06-essen', sphere: 'alltag', level: 'A1.1',
  title: 'Essen und Trinken', subtitle: 'Еда: завтрак, обед и ужин, хлеб, сыр, яйца, фрукты, овощи, мясо и рыба.',
  words: [
    { id: 'all-a11-06-fruehstueck', icon: 'Croissant', de: 'Frühstück', pos: 'noun', article: 'das', plural: 'Frühstücke', ru: 'завтрак', example: { de: 'Zum Frühstück gibt es Brot.', ru: 'На завтрак хлеб.', cloze: 'Frühstück' } },
    { id: 'all-a11-06-kaffee', icon: 'Coffee', de: 'Kaffee', pos: 'noun', article: 'der', plural: 'Kaffees', ru: 'кофе', example: { de: 'Ich trinke morgens Kaffee.', ru: 'Утром я пью кофе.', cloze: 'Kaffee' } },
    { id: 'all-a11-06-tee', icon: 'Coffee', de: 'Tee', pos: 'noun', article: 'der', plural: 'Tees', ru: 'чай', example: { de: 'Möchtest du einen Tee?', ru: 'Хочешь чаю?', cloze: 'Tee' } },
    { id: 'all-a11-06-brot', icon: 'Wheat', de: 'Brot', pos: 'noun', article: 'das', plural: 'Brote', ru: 'хлеб', example: { de: 'Das Brot ist frisch.', ru: 'Хлеб свежий.', cloze: 'Brot' } },
    { id: 'all-a11-06-kaese', icon: 'Pizza', imageQuery: 'cheese', de: 'Käse', pos: 'noun', article: 'der', ru: 'сыр', example: { de: 'Ich esse gern Käse.', ru: 'Я люблю сыр.', cloze: 'Käse' } },
    { id: 'all-a11-06-wurst', icon: 'Beef', imageQuery: 'sausage', de: 'Wurst', pos: 'noun', article: 'die', plural: 'Würste', ru: 'колбаса, сосиска', example: { de: 'Wir essen keine Wurst.', ru: 'Мы не едим колбасу.', cloze: 'Wurst' } },
    { id: 'all-a11-06-ei', icon: 'Egg', imageQuery: 'eggs', de: 'Ei', pos: 'noun', article: 'das', plural: 'Eier', ru: 'яйцо', example: { de: 'Zum Frühstück esse ich ein Ei.', ru: 'На завтрак я ем яйцо.', cloze: 'Ei' } },
    { id: 'all-a11-06-essen', icon: 'Utensils', de: 'essen', pos: 'verb', ru: 'есть', forms: 'er isst · hat gegessen', note: 'du isst, er isst.', example: { de: 'Was isst du gern?', ru: 'Что ты любишь есть?', cloze: 'isst' } },

    { id: 'all-a11-06-mittagessen', icon: 'UtensilsCrossed', de: 'Mittagessen', pos: 'noun', article: 'das', plural: 'Mittagessen', ru: 'обед', parts: ['Mittag', 'essen'], example: { de: 'Das Mittagessen ist um eins.', ru: 'Обед в час.', cloze: 'Mittagessen' } },
    { id: 'all-a11-06-abendessen', icon: 'Moon', de: 'Abendessen', pos: 'noun', article: 'das', plural: 'Abendessen', ru: 'ужин', parts: ['Abend', 'essen'], example: { de: 'Zum Abendessen gibt es Suppe.', ru: 'На ужин суп.', cloze: 'Abendessen' } },
    { id: 'all-a11-06-obst', icon: 'Apple', de: 'Obst', pos: 'noun', article: 'das', ru: 'фрукты', example: { de: 'Kinder brauchen viel Obst.', ru: 'Детям нужно много фруктов.', cloze: 'Obst' } },
    { id: 'all-a11-06-gemuese', icon: 'Carrot', de: 'Gemüse', pos: 'noun', article: 'das', ru: 'овощи', example: { de: 'Das Gemüse ist vom Markt.', ru: 'Овощи с рынка.', cloze: 'Gemüse' } },
    { id: 'all-a11-06-fleisch', icon: 'Beef', imageQuery: 'meat butcher', de: 'Fleisch', pos: 'noun', article: 'das', ru: 'мясо', note: 'Rindfleisch — говядина, Hähnchen — курица, Schweinefleisch — свинина.', example: { de: 'Lena isst kein Fleisch.', ru: 'Лена не ест мясо.', cloze: 'Fleisch' } },
    { id: 'all-a11-06-fisch', icon: 'Fish', imageQuery: 'fresh fish', de: 'Fisch', pos: 'noun', article: 'der', plural: 'Fische', ru: 'рыба', example: { de: 'Am Freitag gibt es Fisch.', ru: 'В пятницу рыба.', cloze: 'Fisch' } },
    { id: 'all-a11-06-reis', icon: 'Wheat', imageQuery: 'rice bowl', de: 'Reis', pos: 'noun', article: 'der', ru: 'рис', example: { de: 'Lena kocht Reis mit Gemüse.', ru: 'Лена готовит рис с овощами.', cloze: 'Reis' } },
    { id: 'all-a11-06-lecker', icon: 'Smile', de: 'lecker', pos: 'adj', ru: 'вкусный', example: { de: 'Das Essen ist sehr lecker!', ru: 'Еда очень вкусная!', cloze: 'lecker' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Frühstück am Sonntag',
      de: `Am Sonntag frühstücken Dmytro und Lena zusammen. Lena trinkt Kaffee, eine Melange. Dmytro trinkt lieber Tee.

Auf dem Tisch gibt es Brot, Semmeln, Butter, Käse und Wurst. Dmytro macht für jeden ein Ei.

„Isst du jeden Tag so viel zum Frühstück?“, fragt Lena. – „Nein, nur am Sonntag! Unter der Woche esse ich nur schnell ein Brot.“`,
      ru: `В воскресенье Дмитро и Лена завтракают вместе. Лена пьёт кофе — меланж. Дмитро больше любит чай.

На столе хлеб, булочки, масло, сыр и колбаса. Дмитро готовит каждому по яйцу.

«Ты каждый день столько ешь на завтрак?» — спрашивает Лена. — «Нет, только в воскресенье! В будни я просто быстро съедаю бутерброд».`,
      gloss: { milch: "молоко", sonntag: 'воскресенье', frühstücken: 'завтракают', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', zusammen: 'вместе', trinkt: 'пьёт', melange: 'меланж (венский кофе с молочной пеной)', lieber: 'охотнее, больше любит', tisch: 'стол', gibt: '(es gibt) есть, имеется', semmeln: 'булочки (австр.)', butter: 'сливочное масло', macht: 'делает', jeden: 'каждого; каждый', isst: 'ешь', viel: 'много', nein: 'нет', nur: 'только', unter: '(unter der Woche) в будни', woche: 'неделя', esse: 'ем', schnell: 'быстро' },
      questions: [
        { q: 'Was trinkt Lena?', ru: 'Что пьёт Лена?', options: ['Kaffee', 'Tee', 'Milch'], answer: 'Kaffee' },
        { q: 'Was macht Dmytro für jeden?', ru: 'Что Дмитро готовит каждому?', options: ['Ein Ei', 'Einen Tee', 'Eine Wurst'], answer: 'Ein Ei' },
        { q: 'Wann isst Dmytro so viel zum Frühstück?', ru: 'Когда Дмитро так много ест на завтрак?', options: ['Nur am Sonntag', 'Jeden Tag', 'Nie'], answer: 'Nur am Sonntag' },
      ],
      translate: [
        { de: 'Dmytro trinkt lieber Tee.', ru: 'Дмитро больше любит чай.', wrongRu: ['Дмитро не пьёт чай.', 'Дмитро больше любит кофе.'] },
        { de: 'Auf dem Tisch gibt es Brot und Käse.', ru: 'На столе хлеб и сыр.', wrongRu: ['На столе хлеб и колбаса.', 'На столе нет хлеба.'] },
        { de: 'Isst du jeden Tag so viel?', ru: 'Ты каждый день столько ешь?', wrongRu: ['Ты каждый день столько пьёшь?', 'Ты сегодня много ел?'] },
      ],
    },
    {
      lesson: 1, title: 'Kochen in der WG',
      de: `Lena ist Vegetarierin. Sie isst kein Fleisch und keinen Fisch. Zum Mittagessen in der Mensa nimmt sie meistens Gemüse und Reis.

Am Abend kochen die beiden zusammen. Dmytro macht Borschtsch, aber ohne Fleisch. Lena probiert und sagt: „Mmm, das ist lecker!“

Zum Abendessen gibt es auch Obst: Äpfel und Marillen. „Marillen?“, fragt Dmytro. „So sagt man in Österreich zu Aprikosen“, lacht Lena.`,
      ru: `Лена вегетарианка. Она не ест ни мяса, ни рыбы. На обед в студенческой столовой она чаще всего берёт овощи и рис.

Вечером они вдвоём готовят. Дмитро варит борщ, но без мяса. Лена пробует и говорит: «Ммм, как вкусно!»

На ужин есть и фрукты: яблоки и мариллен. «Мариллен?» — спрашивает Дмитро. «Так в Австрии называют абрикосы», — смеётся Лена.`,
      gloss: { lena: 'Лена (имя)', vegetarierin: 'вегетарианка', isst: 'ест', keinen: 'никакой, ни', mensa: 'студенческая столовая', nimmt: 'берёт', meistens: 'чаще всего', abend: 'вечер', kochen: 'готовят', beiden: '(die beiden) они оба, вдвоём', zusammen: 'вместе', dmytro: 'Дмитро (имя)', macht: 'делает, варит', borschtsch: 'борщ', ohne: 'без', probiert: 'пробует', sagt: 'говорит', mmm: 'ммм', gibt: '(es gibt) есть', äpfel: 'яблоки', marillen: 'абрикосы (австр.)', so: 'так', man: '(безличное) говорят', österreich: 'Австрия', aprikosen: 'абрикосы', lacht: 'смеётся' },
      questions: [
        { q: 'Was isst Lena nicht?', ru: 'Чего не ест Лена?', options: ['Fleisch und Fisch', 'Gemüse', 'Reis'], answer: 'Fleisch und Fisch' },
        { q: 'Was kocht Dmytro?', ru: 'Что готовит Дмитро?', options: ['Borschtsch ohne Fleisch', 'Fisch mit Reis', 'Eier mit Wurst'], answer: 'Borschtsch ohne Fleisch' },
        { q: 'Was sind Marillen?', ru: 'Что такое мариллен?', options: ['Aprikosen', 'Äpfel', 'Paradeiser'], answer: 'Aprikosen' },
      ],
      translate: [
        { de: 'Sie isst kein Fleisch.', ru: 'Она не ест мясо.', wrongRu: ['Она не ест рыбу.', 'Она ест только мясо.'] },
        { de: 'Am Abend kochen die beiden zusammen.', ru: 'Вечером они вдвоём готовят.', wrongRu: ['Утром они вдвоём готовят.', 'Вечером они едят в столовой.'] },
        { de: 'Das ist lecker!', ru: 'Это вкусно!', wrongRu: ['Это невкусно!', 'Это дорого!'] },
      ],
    },
  ],
};
