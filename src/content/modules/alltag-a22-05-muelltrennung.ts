import type { Module } from '../types.ts';
// A2.2 alltag 05: waste separation — bins, paper, glass, deposit (lesson 0); bulky waste, environment, saving energy (lesson 1).
export const module: Module = {
  id: 'alltag-a22-05-muelltrennung', sphere: 'alltag', level: 'A2.2',
  title: 'Mülltrennung und Umwelt', subtitle: 'Сортировка мусора, залог за бутылки, крупный мусор и экология в быту.',
  words: [
    { id: 'all-a22-05-muelltrennung', icon: 'Recycle', de: 'Mülltrennung', pos: 'noun', article: 'die', ru: 'сортировка мусора', parts: ['Müll', 'trennung'], note: 'В Германии сортировку мусора соблюдают строго, соседи это замечают.', example: { de: 'Die Mülltrennung ist in Deutschland sehr wichtig.', ru: 'Сортировка мусора в Германии очень важна.', cloze: 'Mülltrennung' } },
    { id: 'all-a22-05-trennen', icon: 'Split', de: 'trennen', pos: 'verb', ru: 'разделять, сортировать', forms: 'er trennt · hat getrennt', example: { de: 'Wir trennen Papier, Plastik und Glas.', ru: 'Мы сортируем бумагу, пластик и стекло.', cloze: 'trennen' } },
    { id: 'all-a22-05-restmuell', icon: 'Trash2', de: 'Restmüll', pos: 'noun', article: 'der', ru: 'несортируемые отходы', parts: ['Rest', 'müll'], note: 'Обычно серый или чёрный бак.', example: { de: 'Windeln kommen in den Restmüll.', ru: 'Подгузники идут в несортируемые отходы.', cloze: 'Restmüll' } },
    { id: 'all-a22-05-biomuell', icon: 'Apple', de: 'Biomüll', pos: 'noun', article: 'der', ru: 'органические отходы', parts: ['Bio', 'müll'], note: 'Обычно коричневый бак: очистки, остатки еды.', example: { de: 'Die Kartoffelschalen gehören in den Biomüll.', ru: 'Картофельные очистки — в органические отходы.', cloze: 'Biomüll' } },
    { id: 'all-a22-05-altpapier', icon: 'Newspaper', de: 'Altpapier', pos: 'noun', article: 'das', ru: 'макулатура', parts: ['Alt', 'papier'], note: 'Обычно синий бак.', example: { de: 'Die Kartons bringen wir zum Altpapier.', ru: 'Коробки мы относим в макулатуру.', cloze: 'Altpapier' } },
    { id: 'all-a22-05-verpackung', icon: 'Package', de: 'Verpackung', pos: 'noun', article: 'die', plural: 'Verpackungen', ru: 'упаковка', note: 'Пластиковые и металлические упаковки — в жёлтый бак или Gelber Sack.', example: { de: 'Verpackungen aus Plastik kommen in die gelbe Tonne.', ru: 'Пластиковая упаковка идёт в жёлтый бак.', cloze: 'Verpackungen' } },
    { id: 'all-a22-05-altglas', icon: 'Wine', de: 'Altglas', pos: 'noun', article: 'das', ru: 'стеклотара (на выброс)', parts: ['Alt', 'glas'], note: 'Стекло сортируют по цвету: белое, зелёное, коричневое.', example: { de: 'Das Altglas bringen wir zum Container.', ru: 'Стекло мы относим к контейнеру.', cloze: 'Altglas' } },
    { id: 'all-a22-05-container', icon: 'Container', de: 'Container', pos: 'noun', article: 'der', plural: 'Container', ru: 'контейнер', example: { de: 'Der Container für Glas steht an der Ecke.', ru: 'Контейнер для стекла стоит на углу.', cloze: 'Container' } },
    { id: 'all-a22-05-pfand', icon: 'Coins', de: 'Pfand', pos: 'noun', article: 'das', ru: 'залог (за бутылку, банку)', note: 'Бутылки с залогом сдают в магазине в автомат и получают деньги обратно.', example: { de: 'Auf die Flasche gibt es fünfundzwanzig Cent Pfand.', ru: 'За бутылку залог двадцать пять центов.', cloze: 'Pfand' } },
    { id: 'all-a22-05-wegwerfen', icon: 'Trash', de: 'wegwerfen', pos: 'verb', ru: 'выбрасывать', forms: 'er wirft weg · hat weggeworfen', example: { de: 'Pfandflaschen wirft man nicht weg.', ru: 'Бутылки с залогом не выбрасывают.', cloze: 'weg' } },
    { id: 'all-a22-05-sperrmuell', icon: 'Sofa', de: 'Sperrmüll', pos: 'noun', article: 'der', ru: 'крупногабаритный мусор', parts: ['Sperr', 'müll'], note: 'Старую мебель нельзя просто выставить на улицу — нужно заказать вывоз Sperrmüll.', example: { de: 'Das alte Sofa ist Sperrmüll.', ru: 'Старый диван — крупногабаритный мусор.', cloze: 'Sperrmüll' } },
    { id: 'all-a22-05-umwelt', icon: 'Leaf', de: 'Umwelt', pos: 'noun', article: 'die', ru: 'окружающая среда', example: { de: 'Mülltrennung ist gut für die Umwelt.', ru: 'Сортировка мусора полезна для окружающей среды.', cloze: 'Umwelt' } },
    { id: 'all-a22-05-schuetzen', icon: 'ShieldCheck', de: 'schützen', pos: 'verb', ru: 'защищать, беречь', forms: 'er schützt · hat geschützt', example: { de: 'Wir wollen die Natur schützen.', ru: 'Мы хотим беречь природу.', cloze: 'schützen' } },
    { id: 'all-a22-05-energie', icon: 'Zap', de: 'Energie', pos: 'noun', article: 'die', ru: 'энергия', example: { de: 'Mit LED-Lampen spart man Energie.', ru: 'Со светодиодными лампами экономят энергию.', cloze: 'Energie' } },
    { id: 'all-a22-05-plastik', icon: 'CupSoda', de: 'Plastik', pos: 'noun', article: 'das', ru: 'пластик', example: { de: 'Ich kaufe weniger Plastik.', ru: 'Я покупаю меньше пластика.', cloze: 'Plastik' } },
    { id: 'all-a22-05-umweltfreundlich', icon: 'Sprout', de: 'umweltfreundlich', pos: 'adj', ru: 'экологичный', parts: ['umwelt', 'freundlich'], example: { de: 'Das Fahrrad ist umweltfreundlich.', ru: 'Велосипед — экологичный транспорт.', cloze: 'umweltfreundlich' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Welche Tonne?',
      de: `Im Hof stehen vier Tonnen in verschiedenen Farben. Amir ist nicht sicher, wohin der Müll gehört. Frau Schulz erklärt ihm die Mülltrennung.
„In die blaue Tonne kommt Altpapier, zum Beispiel Zeitungen und Kartons. In die gelbe Tonne kommen Verpackungen aus Plastik und Metall. Die braune Tonne ist für Biomüll: Obst, Gemüse, Kaffee. Alles andere ist Restmüll und kommt in die graue Tonne.“
„Und Flaschen?“, fragt Amir. „Altglas bringen Sie zum Container an der Ecke. Aber Flaschen mit Pfand nicht wegwerfen! Die bringen Sie in den Supermarkt und bekommen Geld zurück.“ Nour sammelt jetzt alle Pfandflaschen. Mit dem Geld kauft sie Eis.`,
      ru: `Во дворе стоят четыре бака разных цветов. Амир не уверен, куда какой мусор. Госпожа Шульц объясняет ему сортировку.
«В синий бак — макулатура, например газеты и коробки. В жёлтый — упаковка из пластика и металла. Коричневый бак — для органических отходов: фрукты, овощи, кофе. Всё остальное — несортируемые отходы, они идут в серый бак».
«А бутылки?» — спрашивает Амир. «Стекло относите к контейнеру на углу. Но бутылки с залогом не выбрасывайте! Их относят в супермаркет и получают деньги обратно». Теперь Нур собирает все залоговые бутылки. На эти деньги она покупает мороженое.`,
      gloss: { bringen: 'приносить, приводить', tonnen: 'мусорные баки', tonne: 'мусорный бак', kartons: 'картонные коробки', metall: 'металл', graue: 'серый', pfandflaschen: 'бутылки с залогом', verschiedenen: 'разными', farben: 'цвета', amir: 'Амир (имя)', schulz: 'Шульц (фамилия)', blaue: 'синий', gelbe: 'жёлтый', braune: 'коричневый', nour: 'Нур (имя)', eis: 'мороженое', bücher: 'книги',},
      questions: [
        { q: 'Was kommt in die blaue Tonne?', ru: 'Что идёт в синий бак?', options: ['Altpapier', 'Biomüll', 'Altglas'], answer: 'Altpapier' },
        { q: 'Wohin bringt man Pfandflaschen?', ru: 'Куда относят бутылки с залогом?', options: ['In den Supermarkt', 'In die gelbe Tonne', 'Zum Restmüll'], answer: 'In den Supermarkt' },
        { q: 'Was kauft Nour mit dem Geld?', ru: 'Что Нур покупает на эти деньги?', options: ['Eis', 'Bücher', 'Brot'], answer: 'Eis' },
      ],
      translate: [
        { de: 'Wir trennen den Müll.', ru: 'Мы сортируем мусор.', wrongRu: ['Мы выносим мусор.', 'Мы сжигаем мусор.'] },
        { de: 'Pfandflaschen wirft man nicht weg.', ru: 'Бутылки с залогом не выбрасывают.', wrongRu: ['Бутылки с залогом выбрасывают в бак.', 'Бутылки с залогом нельзя сдать.'] },
        { de: 'Die Kartons kommen ins Altpapier.', ru: 'Коробки идут в макулатуру.', wrongRu: ['Коробки идут в органические отходы.', 'Коробки нужно сжечь.'] },
      ],
    },
    {
      lesson: 1, title: 'Das alte Sofa',
      de: `Die Haddads haben ein neues Sofa gekauft. Das alte Sofa ist kaputt. Amir möchte es einfach auf die Straße stellen. „Das geht nicht“, sagt Frau Schulz. „Das ist Sperrmüll. Sie müssen bei der Stadt einen Termin machen.“ Amir meldet den Sperrmüll online an. Nach zehn Tagen holt ein Wagen das Sofa ab.
Leyla möchte auch die Umwelt schützen. Sie kauft weniger Plastik und nimmt eine Stofftasche zum Einkaufen mit. Zu Hause spart die Familie Energie: Sie machen das Licht aus und lüften kurz, aber richtig. Karim fährt mit dem Fahrrad zur Schule. „Das ist umweltfreundlich“, sagt er stolz.`,
      ru: `Хаддады купили новый диван. Старый диван сломан. Амир хочет просто выставить его на улицу. «Так нельзя, — говорит госпожа Шульц. — Это крупногабаритный мусор. Нужно записаться в городскую службу». Амир онлайн заказывает вывоз. Через десять дней машина забирает диван.
Лейла тоже хочет беречь окружающую среду. Она покупает меньше пластика и берёт в магазин тканевую сумку. Дома семья экономит энергию: выключают свет и проветривают коротко, но правильно. Карим ездит в школу на велосипеде. «Это экологично», — гордо говорит он.`,
      gloss: { wagen: 'машина; тележка', stofftasche: 'тканевая сумка', tonne: 'мусорный бак', plastiktüte: 'пластиковый пакет', haddads: 'Хаддадов', sofa: 'диван', amir: 'Амир (имя)', schulz: 'Шульц (фамилия)', stadt: 'город', tagen: 'днях; (in drei Tagen) через три дня', leyla: 'Лейла (имя)', weniger: 'меньше', einkaufen: 'за покупками', karim: 'Карим (имя)', stolz: 'гордо', werfen: 'бросить, выбросить', auto: 'машина',},
      questions: [
        { q: 'Was muss Amir für das Sofa machen?', ru: 'Что Амиру нужно сделать с диваном?', options: ['Einen Termin bei der Stadt machen', 'Es auf die Straße stellen', 'Es in die Tonne werfen'], answer: 'Einen Termin bei der Stadt machen' },
        { q: 'Was nimmt Leyla zum Einkaufen mit?', ru: 'Что Лейла берёт в магазин?', options: ['Eine Stofftasche', 'Eine Plastiktüte', 'Nichts'], answer: 'Eine Stofftasche' },
        { q: 'Wie fährt Karim zur Schule?', ru: 'Как Карим добирается в школу?', options: ['Mit dem Fahrrad', 'Mit dem Auto', 'Mit dem Bus'], answer: 'Mit dem Fahrrad' },
      ],
      translate: [
        { de: 'Das alte Sofa ist Sperrmüll.', ru: 'Старый диван — крупногабаритный мусор.', wrongRu: ['Старый диван — подарок.', 'Новый диван сломан.'] },
        { de: 'Wir wollen die Umwelt schützen.', ru: 'Мы хотим беречь окружающую среду.', wrongRu: ['Мы хотим купить новый диван.', 'Мы хотим экономить деньги.'] },
        { de: 'Die Familie spart Energie.', ru: 'Семья экономит энергию.', wrongRu: ['Семья тратит много энергии.', 'Семья экономит воду.'] },
      ],
    },
  ],
};
