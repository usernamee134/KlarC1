import type { Module } from '../types.ts';

// A1.1 alltag 05: shopping — supermarket, till, bag, offer (lesson 0); bottle, can, bakery, receipt (lesson 1).

export const module: Module = {
  id: 'alltag-a11-05-einkaufen', sphere: 'alltag', level: 'A1.1',
  title: 'Im Supermarkt', subtitle: 'Покупки: супермаркет, касса, пакет, бутылки и банки, булочная и чек.',
  words: [
    { id: 'all-a11-05-supermarkt', icon: 'Store', imageQuery: 'supermarket aisle', de: 'Supermarkt', pos: 'noun', article: 'der', plural: 'Supermärkte', ru: 'супермаркет', example: { de: 'Der Supermarkt ist gleich um die Ecke.', ru: 'Супермаркет прямо за углом.', cloze: 'Supermarkt' } },
    { id: 'all-a11-05-kaufen', icon: 'ShoppingCart', de: 'kaufen', pos: 'verb', ru: 'покупать', forms: 'er kauft · hat gekauft', note: 'einkaufen — делать покупки.', example: { de: 'Ich kaufe Milch und Brot.', ru: 'Я покупаю молоко и хлеб.', cloze: 'kaufe' } },
    { id: 'all-a11-05-einkaufswagen', icon: 'ShoppingCart', imageQuery: 'shopping cart', de: 'Einkaufswagen', pos: 'noun', article: 'der', plural: 'Einkaufswagen', ru: 'тележка для покупок', parts: ['Einkaufs', 'wagen'], note: 'Часто нужна монета 1 € или жетон.', example: { de: 'Für den Einkaufswagen brauche ich einen Euro.', ru: 'Для тележки мне нужен один евро.', cloze: 'Einkaufswagen' } },
    { id: 'all-a11-05-kassa', icon: 'Calculator', de: 'Kassa', pos: 'noun', article: 'die', plural: 'Kassen', ru: 'касса (австр.)', note: 'В Германии — die Kasse.', example: { de: 'An der Kassa ist eine lange Schlange.', ru: 'На кассе длинная очередь.', cloze: 'Kassa' } },
    { id: 'all-a11-05-sackerl', icon: 'ShoppingBag', de: 'Sackerl', pos: 'noun', article: 'das', plural: 'Sackerl', ru: 'пакет (австр.)', note: 'В Германии — die Tüte.', example: { de: 'Brauchen Sie ein Sackerl?', ru: 'Вам нужен пакет?', cloze: 'Sackerl' } },
    { id: 'all-a11-05-angebot', icon: 'BadgePercent', de: 'Angebot', pos: 'noun', article: 'das', plural: 'Angebote', ru: 'предложение; акция, скидка', note: 'im Angebot — по акции.', example: { de: 'Der Käse ist heute im Angebot.', ru: 'Сыр сегодня по акции.', cloze: 'Angebot' } },
    { id: 'all-a11-05-kilo', icon: 'Weight', de: 'Kilo', pos: 'noun', article: 'das', plural: 'Kilos', ru: 'килограмм', note: 'После числа: zwei Kilo.', example: { de: 'Ein Kilo Erdäpfel, bitte.', ru: 'Килограмм картошки, пожалуйста.', cloze: 'Kilo' } },
    { id: 'all-a11-05-packung', icon: 'Package', de: 'Packung', pos: 'noun', article: 'die', plural: 'Packungen', ru: 'упаковка, пачка', example: { de: 'Eine Packung Reis kostet zwei Euro.', ru: 'Пачка риса стоит два евро.', cloze: 'Packung' } },

    { id: 'all-a11-05-flasche', icon: 'Milk', de: 'Flasche', pos: 'noun', article: 'die', plural: 'Flaschen', ru: 'бутылка', note: 'das Pfand — залог за бутылку; бутылки сдают в автомат.', example: { de: 'Eine Flasche Wasser, bitte.', ru: 'Бутылку воды, пожалуйста.', cloze: 'Flasche' } },
    { id: 'all-a11-05-dose', icon: 'Cylinder', de: 'Dose', pos: 'noun', article: 'die', plural: 'Dosen', ru: 'банка (жестяная)', example: { de: 'Ich kaufe eine Dose Bohnen.', ru: 'Я покупаю банку фасоли.', cloze: 'Dose' } },
    { id: 'all-a11-05-liter', icon: 'GlassWater', de: 'Liter', pos: 'noun', article: 'der', plural: 'Liter', ru: 'литр', example: { de: 'Ein Liter Milch kostet einen Euro.', ru: 'Литр молока стоит один евро.', cloze: 'Liter' } },
    { id: 'all-a11-05-gramm', icon: 'Scale', de: 'Gramm', pos: 'noun', article: 'das', plural: 'Gramm', ru: 'грамм', example: { de: 'Zweihundert Gramm Käse, bitte.', ru: 'Двести грамм сыра, пожалуйста.', cloze: 'Gramm' } },
    { id: 'all-a11-05-baeckerei', icon: 'Croissant', imageQuery: 'german bakery', de: 'Bäckerei', pos: 'noun', article: 'die', plural: 'Bäckereien', ru: 'булочная, пекарня', example: { de: 'Die Bäckerei öffnet um sechs Uhr.', ru: 'Пекарня открывается в шесть.', cloze: 'Bäckerei' } },
    { id: 'all-a11-05-semmel', icon: 'Croissant', de: 'Semmel', pos: 'noun', article: 'die', plural: 'Semmeln', ru: 'булочка (австр.)', note: 'В Германии — das Brötchen.', example: { de: 'Ich nehme vier Semmeln.', ru: 'Я возьму четыре булочки.', cloze: 'Semmeln' } },
    { id: 'all-a11-05-bon', icon: 'Receipt', de: 'Bon', pos: 'noun', article: 'der', plural: 'Bons', ru: 'чек', note: 'Также: der Kassenbon, die Quittung.', example: { de: 'Möchten Sie den Bon?', ru: 'Вам нужен чек?', cloze: 'Bon' } },
    { id: 'all-a11-05-brauchen', icon: 'ListChecks', de: 'brauchen', pos: 'verb', ru: 'нуждаться, нужно', forms: 'er braucht · hat gebraucht', example: { de: 'Was brauchen wir noch?', ru: 'Что нам ещё нужно?', cloze: 'brauchen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Beim Supermarkt ums Eck',
      de: `Dmytro und Lena gehen in den Supermarkt ums Eck. Lena nimmt einen Einkaufswagen. Heute ist Kaffee im Angebot.

Sie kaufen zwei Packungen Kaffee, ein Kilo Erdäpfel und Paradeiser. An der Kassa fragt die Kassiererin: „Brauchen Sie ein Sackerl?“ – „Nein danke, wir haben einen Rucksack.“

Draußen lacht Lena: „Siehst du? In Wien sagt man Sackerl, nicht Tüte. Und Erdäpfel, nicht Kartoffeln!“`,
      ru: `Дмитро и Лена идут в супермаркет за углом. Лена берёт тележку. Сегодня кофе по акции.

Они покупают две пачки кофе, килограмм картошки и помидоры. На кассе кассирша спрашивает: «Вам нужен пакет?» — «Нет, спасибо, у нас есть рюкзак».

На улице Лена смеётся: «Видишь? В Вене говорят Sackerl, а не Tüte. И Erdäpfel, а не Kartoffeln!»`,
      gloss: { milch: "молоко", großes: "большой", dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', gehen: 'идут', ums: '(ums Eck, австр.) за углом', eck: 'угол (австр.; в Германии — Ecke)', nimmt: 'берёт', heute: 'сегодня', kaffee: 'кофе', packungen: 'пачки', erdäpfel: 'картофель (австр.)', paradeiser: 'помидоры (австр.)', kassiererin: 'кассирша', nein: 'нет', danke: 'спасибо', rucksack: 'рюкзак', draußen: 'на улице, снаружи', lacht: 'смеётся', siehst: 'видишь', wien: 'Вена', sagt: 'говорит', man: '(безличное) говорят, люди', tüte: 'пакет (в Германии)', kartoffeln: 'картофель (в Германии)' },
      questions: [
        { q: 'Was ist heute im Angebot?', ru: 'Что сегодня по акции?', options: ['Kaffee', 'Erdäpfel', 'Milch'], answer: 'Kaffee' },
        { q: 'Brauchen Dmytro und Lena ein Sackerl?', ru: 'Нужен ли Дмитро и Лене пакет?', options: ['Nein, sie haben einen Rucksack.', 'Ja, zwei Sackerl.', 'Ja, ein großes Sackerl.'], answer: 'Nein, sie haben einen Rucksack.' },
        { q: 'Wie sagt man in Wien zu Kartoffeln?', ru: 'Как в Вене называют картошку?', options: ['Erdäpfel', 'Paradeiser', 'Semmeln'], answer: 'Erdäpfel' },
      ],
      translate: [
        { de: 'Heute ist Kaffee im Angebot.', ru: 'Сегодня кофе по акции.', wrongRu: ['Сегодня кофе нет.', 'Завтра кофе по акции.'] },
        { de: 'Brauchen Sie ein Sackerl?', ru: 'Вам нужен пакет?', wrongRu: ['Вам нужен чек?', 'У вас есть пакет?'] },
        { de: 'Wir haben einen Rucksack.', ru: 'У нас есть рюкзак.', wrongRu: ['У нас нет рюкзака.', 'Нам нужен рюкзак.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Einkaufsliste',
      de: `Am Samstag schreibt Dmytro eine Einkaufsliste. Was brauchen sie noch? Zwei Flaschen Wasser, einen Liter Milch, eine Dose Bohnen und zweihundert Gramm Käse.

Dann geht er in die Bäckerei. Er kauft sechs Semmeln für das Frühstück. Die Verkäuferin fragt: „Möchten Sie den Bon?“ – „Ja, bitte. Wir teilen das Geld in der WG.“

Zu Hause legt Dmytro den Bon auf den Tisch. Lena rechnet: „Du bekommst vier Euro von mir.“`,
      ru: `В субботу Дмитро пишет список покупок. Что им ещё нужно? Две бутылки воды, литр молока, банка фасоли и двести грамм сыра.

Потом он идёт в пекарню. Он покупает шесть булочек на завтрак. Продавщица спрашивает: «Вам нужен чек?» — «Да, пожалуйста. Мы делим деньги в квартире».

Дома Дмитро кладёт чек на стол. Лена считает: «Ты получаешь от меня четыре евро».`,
      gloss: { samstag: 'суббота', schreibt: 'пишет', dmytro: 'Дмитро (имя)', einkaufsliste: 'список покупок', noch: 'ещё', wasser: 'вода', milch: 'молоко', bohnen: 'фасоль', zweihundert: 'двести', käse: 'сыр', dann: 'потом', geht: 'идёт', kauft: 'покупает', sechs: 'шесть', frühstück: 'завтрак', verkäuferin: 'продавщица', möchten: 'хотели бы', teilen: 'делим', geld: 'деньги', wg: 'WG — квартира, которую снимают вместе', hause: '(zu Hause) дома', legt: 'кладёт', tisch: 'стол', lena: 'Лена (имя)', rechnet: 'считает', bekommst: 'получаешь', vier: 'четыре', mir: 'меня (von mir — от меня)' },
      questions: [
        { q: 'Wie viel Käse brauchen sie?', ru: 'Сколько сыра им нужно?', options: ['Zweihundert Gramm', 'Ein Kilo', 'Zwei Liter'], answer: 'Zweihundert Gramm' },
        { q: 'Wie viele Semmeln kauft Dmytro?', ru: 'Сколько булочек покупает Дмитро?', options: ['Sechs', 'Vier', 'Zwei'], answer: 'Sechs' },
        { q: 'Warum möchte Dmytro den Bon?', ru: 'Зачем Дмитро нужен чек?', options: ['Sie teilen das Geld in der WG.', 'Er sammelt Bons.', 'Die Semmeln sind alt.'], answer: 'Sie teilen das Geld in der WG.' },
      ],
      translate: [
        { de: 'Was brauchen wir noch?', ru: 'Что нам ещё нужно?', wrongRu: ['Что у нас уже есть?', 'Что ты купил?'] },
        { de: 'Er kauft sechs Semmeln.', ru: 'Он покупает шесть булочек.', wrongRu: ['Он ест шесть булочек.', 'Он покупает шесть яиц.'] },
        { de: 'Möchten Sie den Bon?', ru: 'Вам нужен чек?', wrongRu: ['Вам нужен пакет?', 'Вы хотите заплатить?'] },
      ],
    },
  ],
};
