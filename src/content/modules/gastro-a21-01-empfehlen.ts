import type { Module } from '../types.ts';

// A2.1 gastro 01: recommending dishes — specialities, taste, side dishes (lesson 0); a guest who can't decide (lesson 1).

export const module: Module = {
  id: 'gastro-a21-01-empfehlen', sphere: 'gastro', level: 'A2.1',
  title: 'Gerichte empfehlen', subtitle: 'Что вы посоветуете? Описать вкус блюда, гарнир и соус, порекомендовать фирменное блюдо.',
  words: [
    { id: 'gas-a21-01-empfehlen', icon: 'ThumbsUp', de: 'empfehlen', pos: 'verb', ru: 'рекомендовать, советовать', forms: 'er empfiehlt · hat empfohlen', note: 'Was können Sie empfehlen? — Что вы посоветуете? Ich empfehle Ihnen … — Советую вам …', collocation: { de: 'Was können Sie empfehlen?', ru: 'Что вы посоветуете?' }, example: { de: 'Heute empfehle ich Ihnen den Fisch.', ru: 'Сегодня советую вам рыбу.', cloze: 'empfehle' } },
    { id: 'gas-a21-01-empfehlung', icon: 'Star', de: 'Empfehlung', pos: 'noun', article: 'die', plural: 'Empfehlungen', ru: 'рекомендация', note: 'die Empfehlung des Hauses / des Küchenchefs — рекомендация шефа.', collocation: { de: 'die Empfehlung des Küchenchefs', ru: 'рекомендация шеф-повара' }, example: { de: 'Das ist die Empfehlung des Küchenchefs.', ru: 'Это рекомендация шеф-повара.', cloze: 'Empfehlung' } },
    { id: 'gas-a21-01-spezialitaet', icon: 'Award', de: 'Spezialität', pos: 'noun', article: 'die', plural: 'Spezialitäten', ru: 'фирменное блюдо, специальность', note: 'die Spezialität des Hauses — фирменное блюдо заведения.', example: { de: 'Labskaus ist eine Hamburger Spezialität.', ru: 'Лабскаус — гамбургское фирменное блюдо.', cloze: 'Spezialität' } },
    { id: 'gas-a21-01-probieren', icon: 'Utensils', de: 'probieren', pos: 'verb', ru: 'пробовать', forms: 'er probiert · hat probiert', note: 'Без ge- в Perfekt: hat probiert.', example: { de: 'Möchten Sie den Wein zuerst probieren?', ru: 'Хотите сначала попробовать вино?', cloze: 'probieren' } },
    { id: 'gas-a21-01-geschmack', icon: 'Smile', de: 'Geschmack', pos: 'noun', article: 'der', plural: 'Geschmäcker', ru: 'вкус', note: 'Das ist Geschmackssache. — Это дело вкуса.', example: { de: 'Die Soße hat einen sehr feinen Geschmack.', ru: 'У соуса очень тонкий вкус.', cloze: 'Geschmack' } },
    { id: 'gas-a21-01-wuerzig', icon: 'Flame', de: 'würzig', pos: 'adj', ru: 'пряный, ароматный (с приправами)', note: 'scharf — острый, würzig — с яркими специями, но не обязательно острый.', example: { de: 'Die Suppe ist sehr würzig.', ru: 'Суп очень пряный.', cloze: 'würzig' } },
    { id: 'gas-a21-01-zart', icon: 'Feather', de: 'zart', pos: 'adj', ru: 'нежный, мягкий (о мясе)', example: { de: 'Das Rindfleisch ist sehr zart.', ru: 'Говядина очень нежная.', cloze: 'zart' } },
    { id: 'gas-a21-01-knusprig', icon: 'Cookie', de: 'knusprig', pos: 'adj', ru: 'хрустящий', example: { de: 'Die Haut vom Fisch ist schön knusprig.', ru: 'Кожица у рыбы хорошо хрустит.', cloze: 'knusprig' } },

    { id: 'gas-a21-01-saftig', icon: 'Droplet', de: 'saftig', pos: 'adj', ru: 'сочный', example: { de: 'Der Braten ist saftig und zart.', ru: 'Жаркое сочное и нежное.', cloze: 'saftig' } },
    { id: 'gas-a21-01-bratkartoffeln', icon: 'Bean', imageQuery: 'german fried potatoes', de: 'Bratkartoffeln', pos: 'noun', article: 'die', pluralOnly: true, ru: 'жареная картошка', parts: ['Brat', 'kartoffeln'], note: 'Классический гарнир: с луком и шпиком.', example: { de: 'Matjes mit Bratkartoffeln ist typisch für Hamburg.', ru: 'Матьес с жареной картошкой — типичное блюдо Гамбурга.', cloze: 'Bratkartoffeln' } },
    { id: 'gas-a21-01-dressing', icon: 'Salad', imageQuery: 'salad dressing', de: 'Dressing', pos: 'noun', article: 'das', plural: 'Dressings', ru: 'заправка (для салата)', note: 'Essig-Öl-Dressing — уксус и масло, Joghurtdressing — йогуртовая.', example: { de: 'Welches Dressing möchten Sie zum Salat?', ru: 'Какую заправку вы хотите к салату?', cloze: 'Dressing' } },
    { id: 'gas-a21-01-hausgemacht', icon: 'House', de: 'hausgemacht', pos: 'adj', ru: 'домашний, собственного приготовления', example: { de: 'Unsere Nudeln sind hausgemacht.', ru: 'Наша лапша собственного приготовления.', cloze: 'hausgemacht' } },
    { id: 'gas-a21-01-regional', icon: 'MapPin', de: 'regional', pos: 'adj', ru: 'местный, региональный', note: 'regionale Produkte — продукты из региона.', example: { de: 'Wir kochen mit regionalen Produkten.', ru: 'Мы готовим из местных продуктов.', cloze: 'regionalen' } },
    { id: 'gas-a21-01-beliebt', icon: 'Heart', de: 'beliebt', pos: 'adj', ru: 'популярный, любимый', example: { de: 'Das Schnitzel ist bei Kindern sehr beliebt.', ru: 'Шницель очень любят дети.', cloze: 'beliebt' } },
    { id: 'gas-a21-01-leicht', icon: 'Feather', de: 'leicht', pos: 'adj', ru: 'лёгкий', note: 'Также «простой»: Das ist leicht. Противоположное: schwer — тяжёлый, сытный.', example: { de: 'Ich möchte etwas Leichtes essen.', ru: 'Я хочу съесть что-нибудь лёгкое.', cloze: 'Leichtes' } },
    { id: 'gas-a21-01-matjes', icon: 'Fish', imageQuery: 'matjes herring', de: 'Matjes', pos: 'noun', article: 'der', plural: 'Matjes', ru: 'матьес (молодая сельдь)', note: 'Типичное блюдо Северной Германии: Matjes mit Bratkartoffeln.', example: { de: 'Probieren Sie unseren Matjes mit Bratkartoffeln!', ru: 'Попробуйте наш матьес с жареной картошкой!', cloze: 'Matjes' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Was können Sie empfehlen?',
      de: `Oksana arbeitet jetzt schon seit einem Jahr im Lindenhof. Sie kennt die Speisekarte sehr gut. Viele Gäste fragen sie: „Was können Sie empfehlen?“

Heute empfiehlt sie den Matjes mit Bratkartoffeln. Das ist eine Spezialität aus Norddeutschland. Der Fisch ist frisch und hat einen milden Geschmack. Für Gäste, die Fleisch mögen, gibt es einen Rinderbraten. Das Fleisch ist zart und saftig, und die Soße ist hausgemacht.

Herr Brandt kocht gern mit regionalen Produkten. Die Gäste wissen das. Deshalb sind seine Gerichte so beliebt. Wer etwas Leichtes möchte, bekommt einen Salat mit knusprigem Hähnchen. Als Beilage gibt es Brot.`,
      ru: `Оксана работает в «Линденхофе» уже год. Она очень хорошо знает меню. Многие гости спрашивают её: «Что вы посоветуете?»

Сегодня она рекомендует матьес с жареной картошкой. Это фирменное блюдо Северной Германии. Рыба свежая и имеет мягкий вкус. Для гостей, которые любят мясо, есть жаркое из говядины. Мясо нежное и сочное, а соус домашний.

Господин Брандт любит готовить из местных продуктов. Гости это знают. Поэтому его блюда так популярны. Кто хочет чего-нибудь лёгкого, получает салат с хрустящей курицей. На гарнир хлеб.`,
      gloss: { herr: 'господин', günstig: 'недорогой', oksana: 'Оксана (имя)', lindenhof: 'Линденхоф (название)', brandt: 'Брандт (фамилия)', jetzt: 'теперь', schon: 'уже', seit: 'с, уже (о времени)', jahr: 'год', kennt: 'знает', sehr: 'очень', gut: 'хорошо', viele: 'многие', gäste: 'гости', fragen: 'спрашивают', können: 'можете', heute: 'сегодня', empfiehlt: 'рекомендует', bratkartoffeln: 'жареная картошка', norddeutschland: 'Северная Германия', frisch: 'свежий', milden: 'мягкий', mögen: 'любят', rinderbraten: 'жаркое из говядины', fleisch: 'мясо', kocht: 'готовит', gern: 'охотно, любит', produkten: 'продуктами', wissen: 'знают', deshalb: 'поэтому', seine: 'его', gerichte: 'блюда', so: 'так', wer: 'кто', etwas: 'что-нибудь', möchte: 'хочет', bekommt: 'получает', salat: 'салат', knusprigem: 'хрустящей', hähnchen: 'курица', brot: 'хлеб', was: 'что', warum: 'почему', welches: 'какое', süß: 'сладкий', kalt: 'холодный', reis: 'рис', suppe: 'суп', fisch: 'рыба' },
      questions: [
        { q: 'Was empfiehlt Oksana heute?', ru: 'Что Оксана рекомендует сегодня?', options: ['Den Matjes mit Bratkartoffeln', 'Den Rinderbraten', 'Den Salat'], answer: 'Den Matjes mit Bratkartoffeln' },
        { q: 'Wie ist das Fleisch?', ru: 'Какое мясо?', options: ['Zart und saftig', 'Scharf', 'Knusprig'], answer: 'Zart und saftig' },
        { q: 'Warum sind die Gerichte so beliebt?', ru: 'Почему блюда так популярны?', options: ['Herr Brandt kocht mit regionalen Produkten.', 'Sie sind sehr scharf.', 'Sie sind sehr günstig.'], answer: 'Herr Brandt kocht mit regionalen Produkten.' },
      ],
      translate: [
        { de: 'Was können Sie empfehlen?', ru: 'Что вы посоветуете?', wrongRu: ['Что вы будете пить?', 'Что вы не любите?'] },
        { de: 'Das Fleisch ist zart und saftig.', ru: 'Мясо нежное и сочное.', wrongRu: ['Мясо жёсткое и сухое.', 'Рыба нежная и сочная.'] },
        { de: 'Die Soße ist hausgemacht.', ru: 'Соус домашнего приготовления.', wrongRu: ['Соус из магазина.', 'Суп домашнего приготовления.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Gast kann sich nicht entscheiden',
      de: `Am Abend sitzt eine junge Frau allein am Tisch sieben. Sie liest die Speisekarte schon seit zehn Minuten. Dann sagt sie: „Ich kann mich nicht entscheiden. Was ist Ihre Empfehlung?“

Oksana fragt: „Möchten Sie Fleisch, Fisch oder lieber etwas Vegetarisches?“ Die Frau sagt: „Fisch, aber bitte nicht zu schwer. Und ich mag es gern ein bisschen scharf.“

Oksana empfiehlt den Lachs mit Gemüse aus dem Ofen. Sie sagt: „Die Haut ist knusprig, und der Koch kann eine scharfe Soße dazu machen.“ Die Frau probiert es. Später sagt sie: „Das war eine sehr gute Empfehlung! Der Geschmack ist wunderbar.“`,
      ru: `Вечером за седьмым столиком одна сидит молодая женщина. Она читает меню уже десять минут. Потом она говорит: «Не могу решить. Что вы посоветуете?»

Оксана спрашивает: «Хотите мясо, рыбу или лучше что-нибудь вегетарианское?» Женщина говорит: «Рыбу, но, пожалуйста, не слишком сытную. И я люблю немного остренькое».

Оксана рекомендует лосося с овощами из духовки. Она говорит: «Кожица хрустящая, а повар может сделать к нему острый соус». Женщина пробует. Позже она говорит: «Это была очень хорошая рекомендация! Вкус чудесный».`,
      gloss: { oksana: 'Оксана (имя)', am: 'вечером (am Abend); за (an + dem)', abend: 'вечер', sitzt: 'сидит', junge: 'молодая', frau: 'женщина', allein: 'одна, в одиночестве', tisch: 'стол', sieben: 'семь', liest: 'читает', speisekarte: 'меню', schon: 'уже', seit: 'уже (о времени)', zehn: 'десять', minuten: 'минут', dann: 'потом', sagt: 'говорит', kann: 'могу; может', mich: 'себя (sich entscheiden)', entscheiden: 'решить, выбрать', ihre: 'ваша', fragt: 'спрашивает', möchten: 'хотите', fleisch: 'мясо', fisch: 'рыба', lieber: 'лучше, скорее', etwas: 'что-нибудь', vegetarisches: 'вегетарианское', aber: 'но', bitte: 'пожалуйста', zu: 'слишком', schwer: 'тяжёлый, сытный', mag: 'люблю', gern: 'охотно', bisschen: '(ein bisschen) немного', lachs: 'лосось', gemüse: 'овощи', ofen: 'духовка', haut: 'кожа, кожица', koch: 'повар', scharfe: 'острый', dazu: 'к этому', machen: 'сделать', später: 'позже', war: 'была', gute: 'хорошая', wunderbar: 'чудесный', wo: 'где', was: 'что', wie: 'как, какой', warm: 'тёплый', weich: 'мягкий' },
      questions: [
        { q: 'Was möchte die Frau essen?', ru: 'Что хочет съесть женщина?', options: ['Fisch', 'Fleisch', 'Etwas Vegetarisches'], answer: 'Fisch' },
        { q: 'Wie ist die Haut vom Lachs?', ru: 'Какая кожица у лосося?', options: ['Knusprig', 'Weich', 'Scharf'], answer: 'Knusprig' },
        { q: 'Wie findet die Frau die Empfehlung?', ru: 'Как женщина оценивает рекомендацию?', options: ['Sehr gut', 'Zu scharf', 'Zu schwer'], answer: 'Sehr gut' },
      ],
      translate: [
        { de: 'Ich kann mich nicht entscheiden.', ru: 'Я не могу решить.', wrongRu: ['Я уже решила.', 'Я не могу прийти.'] },
        { de: 'Ich mag es gern ein bisschen scharf.', ru: 'Я люблю немного остренькое.', wrongRu: ['Я не люблю острое.', 'Я люблю немного сладкое.'] },
        { de: 'Das war eine sehr gute Empfehlung.', ru: 'Это была очень хорошая рекомендация.', wrongRu: ['Это была плохая рекомендация.', 'Это было очень хорошее блюдо.'] },
      ],
    },
  ],
};
