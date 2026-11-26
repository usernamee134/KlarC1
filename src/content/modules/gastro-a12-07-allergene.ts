import type { Module } from '../types.ts';

// A1.2 gastro 07: allergens — nuts, gluten, lactose, the allergen list (lesson 0); a guest with a nut allergy, asking the kitchen (lesson 1).

export const module: Module = {
  id: 'gastro-a12-07-allergene', sphere: 'gastro', level: 'A1.2',
  title: 'Allergene', subtitle: 'Орехи, глютен, лактоза: аллергии гостей, список аллергенов и вопрос на кухню.',
  words: [
    { id: 'gas-a12-07-allergie', icon: 'TriangleAlert', de: 'Allergie', pos: 'noun', article: 'die', plural: 'Allergien', ru: 'аллергия', note: 'eine Allergie gegen Nüsse — аллергия на орехи.', collocation: { de: 'eine Allergie gegen Nüsse', ru: 'аллергия на орехи' }, example: { de: 'Ich habe eine Allergie gegen Nüsse.', ru: 'У меня аллергия на орехи.', cloze: 'Allergie' } },
    { id: 'gas-a12-07-allergisch', icon: 'TriangleAlert', de: 'allergisch', pos: 'adj', ru: 'аллергический; с аллергией', note: 'allergisch gegen + Akk: Ich bin allergisch gegen Milch.', example: { de: 'Mein Sohn ist allergisch gegen Eier.', ru: 'У моего сына аллергия на яйца.', cloze: 'allergisch' } },
    { id: 'gas-a12-07-allergen', icon: 'ListChecks', de: 'Allergen', pos: 'noun', article: 'das', plural: 'Allergene', ru: 'аллерген', note: 'В ЕС 14 главных аллергенов нужно указывать в меню.', example: { de: 'Die Allergene stehen auf der Liste.', ru: 'Аллергены указаны в списке.', cloze: 'Allergene' } },
    { id: 'gas-a12-07-unvertraeglichkeit', icon: 'Frown', de: 'Unverträglichkeit', pos: 'noun', article: 'die', plural: 'Unverträglichkeiten', ru: 'непереносимость', note: 'die Laktoseintoleranz / Laktoseunverträglichkeit — непереносимость лактозы.', example: { de: 'Sie hat eine Unverträglichkeit gegen Laktose.', ru: 'У неё непереносимость лактозы.', cloze: 'Unverträglichkeit' } },
    { id: 'gas-a12-07-nuss', icon: 'Nut', imageQuery: 'mixed nuts', de: 'Nuss', pos: 'noun', article: 'die', plural: 'Nüsse', ru: 'орех', note: 'die Haselnuss — фундук, die Walnuss — грецкий орех.', example: { de: 'Im Kuchen sind Nüsse.', ru: 'В пироге есть орехи.', cloze: 'Nüsse' } },
    { id: 'gas-a12-07-erdnuss', icon: 'Nut', imageQuery: 'peanuts', de: 'Erdnuss', pos: 'noun', article: 'die', plural: 'Erdnüsse', ru: 'арахис', parts: ['Erd', 'nuss'], note: 'Аллергия на арахис бывает очень опасной.', example: { de: 'Die Soße enthält Erdnüsse.', ru: 'Соус содержит арахис.', cloze: 'Erdnüsse' } },
    { id: 'gas-a12-07-gluten', icon: 'Wheat', de: 'Gluten', pos: 'noun', article: 'das', ru: 'глютен', note: 'Есть в пшенице, ржи, ячмене: в хлебе, макаронах, панировке.', example: { de: 'Im Brot ist Gluten.', ru: 'В хлебе есть глютен.', cloze: 'Gluten' } },
    { id: 'gas-a12-07-laktose', icon: 'Milk', de: 'Laktose', pos: 'noun', article: 'die', ru: 'лактоза', note: 'laktosefrei — без лактозы.', example: { de: 'In der Sahne ist Laktose.', ru: 'В сливках есть лактоза.', cloze: 'Laktose' } },

    { id: 'gas-a12-07-weizen', icon: 'Wheat', imageQuery: 'wheat', de: 'Weizen', pos: 'noun', article: 'der', ru: 'пшеница', note: 'das Weizenmehl — пшеничная мука. Также das Weizen — пшеничное пиво.', example: { de: 'Die Panade ist aus Weizenmehl.', ru: 'Панировка из пшеничной муки.', cloze: 'Weizenmehl' } },
    { id: 'gas-a12-07-meeresfruechte', icon: 'Shell', imageQuery: 'seafood platter', de: 'Meeresfrüchte', pos: 'noun', article: 'die', pluralOnly: true, ru: 'морепродукты', parts: ['Meeres', 'früchte'], example: { de: 'In der Pasta sind Meeresfrüchte.', ru: 'В пасте есть морепродукты.', cloze: 'Meeresfrüchte' } },
    { id: 'gas-a12-07-sellerie', icon: 'Leaf', imageQuery: 'celery', de: 'Sellerie', pos: 'noun', article: 'der', ru: 'сельдерей', note: 'Входит в список 14 аллергенов. Часто прячется в супах и соусах.', example: { de: 'In der Suppe ist Sellerie.', ru: 'В супе есть сельдерей.', cloze: 'Sellerie' } },
    { id: 'gas-a12-07-senf', icon: 'Droplet', imageQuery: 'mustard', de: 'Senf', pos: 'noun', article: 'der', ru: 'горчица', example: { de: 'Zur Wurst gibt es Senf.', ru: 'К колбаске подают горчицу.', cloze: 'Senf' } },
    { id: 'gas-a12-07-enthalten', icon: 'PackageSearch', de: 'enthalten', pos: 'verb', ru: 'содержать', forms: 'er enthält · hat enthalten', note: 'Enthält das Gericht Nüsse? — В блюде есть орехи?', example: { de: 'Enthält das Gericht Nüsse?', ru: 'Блюдо содержит орехи?', cloze: 'Enthält' } },
    { id: 'gas-a12-07-sicher', icon: 'ShieldCheck', de: 'sicher', pos: 'adj', ru: 'уверенный; безопасный', note: 'Ich bin nicht sicher — я не уверен(а). Тогда лучше спросить на кухне!', example: { de: 'Ich bin nicht sicher, ich frage in der Küche.', ru: 'Я не уверена, спрошу на кухне.', cloze: 'sicher' } },
    { id: 'gas-a12-07-gefaehrlich', icon: 'Skull', de: 'gefährlich', pos: 'adj', ru: 'опасный', example: { de: 'Eine Allergie kann sehr gefährlich sein.', ru: 'Аллергия может быть очень опасной.', cloze: 'gefährlich' } },
    { id: 'gas-a12-07-nachfragen', icon: 'MessageCircleQuestion', de: 'nachfragen', pos: 'verb', ru: 'уточнить, переспросить', forms: 'er fragt nach · hat nachgefragt', note: 'Ich frage kurz in der Küche nach. — Я быстро уточню на кухне.', example: { de: 'Ich frage kurz in der Küche nach.', ru: 'Я быстро уточню на кухне.', cloze: 'frage' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Allergenliste',
      de: `Frau Albers erklärt Oksana und Lisa die Allergenliste. Lisa ist die neue Auszubildende. „Viele Gäste haben eine Allergie oder eine Unverträglichkeit. Das ist sehr wichtig. Eine Allergie kann gefährlich sein!“

Auf der Liste stehen vierzehn Allergene, zum Beispiel Nüsse, Erdnüsse, Gluten, Laktose, Eier, Fisch, Meeresfrüchte, Sellerie und Senf. Bei jedem Gericht steht, welche Allergene es enthält.

„Im Schnitzel ist Gluten, denn die Panade ist aus Weizenmehl. In der Tomatensuppe ist Sellerie und Laktose.“ Frau Albers sagt: „Wenn ihr nicht sicher seid, fragt immer in der Küche nach!“`,
      ru: `Госпожа Альберс объясняет Оксане и Лизе список аллергенов. Лиза — новая ученица. «У многих гостей аллергия или непереносимость. Это очень важно. Аллергия может быть опасной!»

В списке четырнадцать аллергенов, например орехи, арахис, глютен, лактоза, яйца, рыба, морепродукты, сельдерей и горчица. У каждого блюда указано, какие аллергены оно содержит.

«В шницеле есть глютен, потому что панировка из пшеничной муки. В томатном супе есть сельдерей и лактоза». Госпожа Альберс говорит: «Если вы не уверены, всегда уточняйте на кухне!»`,
      gloss: { chefin: 'начальница', dazu: 'к этому', albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', lisa: 'Лиза (имя)', frau: 'госпожа', erklärt: 'объясняет', allergenliste: 'список аллергенов', neue: 'новая', auszubildende: 'ученица (на производстве), практикантка', viele: 'многие', gäste: 'гости', haben: 'имеют', oder: 'или', sehr: 'очень', wichtig: 'важно', kann: 'может', sein: 'быть', auf: 'на, в', liste: 'список', stehen: 'стоят, указаны', vierzehn: 'четырнадцать', zum: '(zum Beispiel) например', beispiel: 'пример', eier: 'яйца', fisch: 'рыба', bei: 'у, при', jedem: 'каждом', gericht: 'блюдо', steht: 'стоит, указано', welche: 'какие', es: 'оно', im: 'в (in + dem)', schnitzel: 'шницель', denn: 'потому что', panade: 'панировка', aus: 'из', tomatensuppe: 'томатный суп', sagt: 'говорит', wenn: 'если', ihr: 'вы (мн., на «ты»)', nicht: 'не', seid: 'есть (вы)', fragt: '(fragt nach) уточняйте', immer: 'всегда', küche: 'кухня', wer: 'кто', was: 'что', wie: 'как', zehn: 'десять', vierzig: 'сорок', köchin: 'повар (женщина)', suppe: 'суп' },
      questions: [
        { q: 'Wer ist Lisa?', ru: 'Кто такая Лиза?', options: ['Die neue Auszubildende', 'Die Chefin', 'Ein Gast'], answer: 'Die neue Auszubildende' },
        { q: 'Wie viele Allergene stehen auf der Liste?', ru: 'Сколько аллергенов в списке?', options: ['Vierzehn', 'Zehn', 'Vierzig'], answer: 'Vierzehn' },
        { q: 'Warum ist im Schnitzel Gluten?', ru: 'Почему в шницеле есть глютен?', options: ['Die Panade ist aus Weizenmehl.', 'Es gibt Senf dazu.', 'Es ist mit Sahne.'], answer: 'Die Panade ist aus Weizenmehl.' },
      ],
      translate: [
        { de: 'Eine Allergie kann gefährlich sein.', ru: 'Аллергия может быть опасной.', wrongRu: ['Аллергия не опасна.', 'Непереносимость может быть опасной.'] },
        { de: 'In der Suppe ist Sellerie.', ru: 'В супе есть сельдерей.', wrongRu: ['В супе нет сельдерея.', 'В соусе есть сельдерей.'] },
        { de: 'Fragt immer in der Küche nach!', ru: 'Всегда уточняйте на кухне!', wrongRu: ['Никогда не спрашивайте на кухне!', 'Всегда уточняйте у гостя!'] },
      ],
    },
    {
      lesson: 1, title: 'Ist da Nuss drin?',
      de: `Ein junger Mann bestellt einen Salat und als Nachtisch den Schokoladenkuchen. Dann sagt er: „Ich bin allergisch gegen Nüsse. Das ist sehr gefährlich für mich. Enthält der Kuchen Nüsse?“

Lisa ist nicht sicher. Sie sagt: „Einen Moment, bitte. Ich frage kurz in der Küche nach.“ In der Küche sieht Herr Brandt auf das Rezept. „Im Kuchen sind Haselnüsse. Und im Salat-Dressing ist Senf, aber keine Nüsse.“

Lisa geht zurück zum Gast. „Der Salat ist kein Problem. Aber im Kuchen sind leider Nüsse. Ich kann Ihnen ein Eis empfehlen, das ist ohne Nüsse.“ Der Mann sagt: „Danke, dass Sie gefragt haben!“`,
      ru: `Молодой человек заказывает салат и на десерт шоколадный пирог. Потом он говорит: «У меня аллергия на орехи. Это очень опасно для меня. В пироге есть орехи?»

Лиза не уверена. Она говорит: «Минутку, пожалуйста. Я быстро уточню на кухне». На кухне господин Брандт смотрит рецепт. «В пироге фундук. А в заправке для салата горчица, но орехов нет».

Лиза возвращается к гостю. «С салатом проблем нет. Но в пироге, к сожалению, орехи. Могу порекомендовать вам мороженое, оно без орехов». Мужчина говорит: «Спасибо, что вы спросили!»`,
      gloss: { 'salat-dressing': 'заправка для салата', wogegen: 'против чего, на что', lisa: 'Лиза (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', junger: 'молодой', mann: 'мужчина', bestellt: 'заказывает', salat: 'салат', als: 'в качестве, на', nachtisch: 'десерт', schokoladenkuchen: 'шоколадный пирог', dann: 'потом', sagt: 'говорит', gegen: 'против; (allergisch gegen) аллергия на', sehr: 'очень', für: 'для', mich: 'меня', kuchen: 'пирог', nicht: 'не', moment: 'момент', bitte: 'пожалуйста', kurz: 'коротко, быстро', küche: 'кухня', sieht: 'смотрит', auf: 'на', rezept: 'рецепт', im: 'в (in + dem)', haselnüsse: 'фундук', und: 'и, а', dressing: 'заправка', aber: 'но', keine: 'никаких, нет', geht: 'идёт', zurück: 'обратно', zum: 'к (zu + dem)', gast: 'гость', kein: 'никакой', problem: 'проблема', leider: 'к сожалению', kann: 'могу', ihnen: 'вам', eis: 'мороженое', empfehlen: 'рекомендовать', ohne: 'без', danke: 'спасибо', dass: 'что', gefragt: 'спросили', haben: '(вспом. глагол)', drin: 'внутри', da: 'там', was: 'что', wer: 'кто', warum: 'почему', fisch: 'рыба', suppe: 'суп', kaffee: 'кофе' },
      questions: [
        { q: 'Wogegen ist der Mann allergisch?', ru: 'На что у мужчины аллергия?', options: ['Gegen Nüsse', 'Gegen Fisch', 'Gegen Senf'], answer: 'Gegen Nüsse' },
        { q: 'Was ist im Salat-Dressing?', ru: 'Что в заправке для салата?', options: ['Senf', 'Nüsse', 'Sellerie'], answer: 'Senf' },
        { q: 'Was empfiehlt Lisa?', ru: 'Что рекомендует Лиза?', options: ['Ein Eis', 'Den Kuchen', 'Eine Suppe'], answer: 'Ein Eis' },
      ],
      translate: [
        { de: 'Ich bin allergisch gegen Nüsse.', ru: 'У меня аллергия на орехи.', wrongRu: ['У меня аллергия на рыбу.', 'Я люблю орехи.'] },
        { de: 'Enthält der Kuchen Nüsse?', ru: 'В пироге есть орехи?', wrongRu: ['В салате есть орехи?', 'Пирог без орехов?'] },
        { de: 'Ich frage kurz in der Küche nach.', ru: 'Я быстро уточню на кухне.', wrongRu: ['Я быстро принесу из кухни.', 'Я потом спрошу у повара.'] },
      ],
    },
  ],
};
