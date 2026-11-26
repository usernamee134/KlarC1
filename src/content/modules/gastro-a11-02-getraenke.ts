import type { Module } from '../types.ts';

// A1.1 gastro 02: drinks at the bar — coffee, tea, water, juice (lesson 0); guests order drinks, cold / warm (lesson 1).

export const module: Module = {
  id: 'gastro-a11-02-getraenke', sphere: 'gastro', level: 'A1.1',
  title: 'Getränke', subtitle: 'Кофе, чай, вода, сок, пиво, вино: назвать напитки и подать их гостям.',
  words: [
    { id: 'gas-a11-02-getraenk', icon: 'CupSoda', imageQuery: 'drinks on bar counter', de: 'Getränk', pos: 'noun', article: 'das', plural: 'Getränke', ru: 'напиток', note: 'die Getränkekarte — карта напитков.', collocation: { de: 'ein Getränk bringen', ru: 'принести напиток' }, example: { de: 'Was möchten Sie als Getränk?', ru: 'Что вы будете пить?', cloze: 'Getränk' } },
    { id: 'gas-a11-02-kaffee', icon: 'Coffee', imageQuery: 'cup of coffee', de: 'Kaffee', pos: 'noun', article: 'der', plural: 'Kaffees', ru: 'кофе', note: 'Ударение в Германии чаще на первый слог: KAffee.', collocation: { de: 'eine Tasse Kaffee', ru: 'чашка кофе' }, example: { de: 'Ein Kaffee, bitte!', ru: 'Один кофе, пожалуйста!', cloze: 'Kaffee' } },
    { id: 'gas-a11-02-tee', icon: 'Coffee', imageQuery: 'cup of tea', de: 'Tee', pos: 'noun', article: 'der', plural: 'Tees', ru: 'чай', note: 'schwarzer Tee — чёрный чай, grüner Tee — зелёный, Pfefferminztee — мятный.', example: { de: 'Der Tee ist sehr heiß.', ru: 'Чай очень горячий.', cloze: 'Tee' } },
    { id: 'gas-a11-02-mineralwasser', icon: 'GlassWater', imageQuery: 'bottle of mineral water', de: 'Mineralwasser', pos: 'noun', article: 'das', ru: 'минеральная вода', parts: ['Mineral', 'wasser'], note: 'В Германии вода в ресторане платная, обычно в бутылке.', example: { de: 'Ein Mineralwasser für Tisch drei.', ru: 'Минеральную воду за третий столик.', cloze: 'Mineralwasser' } },
    { id: 'gas-a11-02-kohlensaeure', icon: 'Sparkles', de: 'Kohlensäure', pos: 'noun', article: 'die', ru: 'газ (в напитке)', parts: ['Kohlen', 'säure'], note: 'mit Kohlensäure — газированная, ohne Kohlensäure / still — без газа.', collocation: { de: 'ohne Kohlensäure', ru: 'без газа' }, example: { de: 'Wasser mit oder ohne Kohlensäure?', ru: 'Воду с газом или без?', cloze: 'Kohlensäure' } },
    { id: 'gas-a11-02-saft', icon: 'Citrus', imageQuery: 'glass of orange juice', de: 'Saft', pos: 'noun', article: 'der', plural: 'Säfte', ru: 'сок', note: 'der Orangensaft, der Apfelsaft. die Apfelschorle — сок с газированной водой.', example: { de: 'Das Kind trinkt einen Apfelsaft.', ru: 'Ребёнок пьёт яблочный сок.', cloze: 'Apfelsaft' } },
    { id: 'gas-a11-02-bier', icon: 'Beer', imageQuery: 'glass of beer', de: 'Bier', pos: 'noun', article: 'das', plural: 'Biere', ru: 'пиво', note: 'Ein Bier vom Fass — разливное пиво.', collocation: { de: 'ein Bier vom Fass', ru: 'разливное пиво' }, example: { de: 'Zwei Bier, bitte!', ru: 'Два пива, пожалуйста!', cloze: 'Bier' } },
    { id: 'gas-a11-02-wein', icon: 'Wine', imageQuery: 'glass of red wine', de: 'Wein', pos: 'noun', article: 'der', plural: 'Weine', ru: 'вино', note: 'der Rotwein — красное, der Weißwein — белое вино.', collocation: { de: 'ein Glas Rotwein', ru: 'бокал красного вина' }, example: { de: 'Möchten Sie ein Glas Wein?', ru: 'Хотите бокал вина?', cloze: 'Wein' } },

    { id: 'gas-a11-02-milch', icon: 'Milk', imageQuery: 'milk jug', de: 'Milch', pos: 'noun', article: 'die', ru: 'молоко', example: { de: 'Kaffee mit Milch, bitte.', ru: 'Кофе с молоком, пожалуйста.', cloze: 'Milch' } },
    { id: 'gas-a11-02-zucker', icon: 'Candy', imageQuery: 'sugar cubes', de: 'Zucker', pos: 'noun', article: 'der', ru: 'сахар', example: { de: 'Mit Zucker oder ohne?', ru: 'С сахаром или без?', cloze: 'Zucker' } },
    { id: 'gas-a11-02-glas', icon: 'GlassWater', imageQuery: 'empty drinking glasses', de: 'Glas', pos: 'noun', article: 'das', plural: 'Gläser', ru: 'стакан, бокал; стекло', collocation: { de: 'ein Glas Wasser', ru: 'стакан воды' }, example: { de: 'Die Gläser sind sauber.', ru: 'Бокалы чистые.', cloze: 'Gläser' } },
    { id: 'gas-a11-02-tasse', icon: 'Coffee', imageQuery: 'empty coffee cup', de: 'Tasse', pos: 'noun', article: 'die', plural: 'Tassen', ru: 'чашка', collocation: { de: 'eine Tasse Tee', ru: 'чашка чая', accept: ['eine Tasse Kaffee'] }, example: { de: 'Ich bringe eine Tasse Tee.', ru: 'Я принесу чашку чая.', cloze: 'Tasse' } },
    { id: 'gas-a11-02-flasche', icon: 'Wine', imageQuery: 'bottle', de: 'Flasche', pos: 'noun', article: 'die', plural: 'Flaschen', ru: 'бутылка', collocation: { de: 'eine Flasche Wasser', ru: 'бутылка воды' }, example: { de: 'Eine Flasche Wasser, bitte.', ru: 'Бутылку воды, пожалуйста.', cloze: 'Flasche' } },
    { id: 'gas-a11-02-kalt', icon: 'Snowflake', de: 'kalt', pos: 'adj', ru: 'холодный', note: 'Das Bier ist schön kalt. — Пиво хорошо охлаждено.', example: { de: 'Das Bier ist kalt.', ru: 'Пиво холодное.', cloze: 'kalt' } },
    { id: 'gas-a11-02-warm', icon: 'Flame', de: 'warm', pos: 'adj', ru: 'тёплый', note: 'heiß — горячий, warm — тёплый.', example: { de: 'Die Milch ist warm.', ru: 'Молоко тёплое.', cloze: 'warm' } },
    { id: 'gas-a11-02-theke', icon: 'Store', imageQuery: 'bar counter', de: 'Theke', pos: 'noun', article: 'die', plural: 'Theken', ru: 'стойка, бар', note: 'an der Theke — у стойки. Также der Tresen.', collocation: { de: 'an der Theke', ru: 'у стойки' }, example: { de: 'Die Getränke stehen an der Theke.', ru: 'Напитки стоят на стойке.', cloze: 'Theke' } },
  ],
  readings: [
    {
      lesson: 0, title: 'An der Theke',
      de: `Mehmet zeigt Oksana die Theke. Hier sind die Getränke. Es gibt Kaffee, Tee, Mineralwasser und Saft. Es gibt auch Bier und Wein.

Mehmet sagt: „Das Wasser ist im Kühlschrank. Es gibt Wasser mit Kohlensäure und ohne Kohlensäure. Der Wein ist auch im Kühlschrank. Das Bier ist immer kalt.“

Die Gläser sind hier, die Tassen sind dort. Die Milch und der Zucker sind neben der Kaffeemaschine. Oksana sagt: „Okay, ich verstehe.“`,
      ru: `Мехмет показывает Оксане стойку. Здесь напитки. Есть кофе, чай, минеральная вода и сок. Есть также пиво и вино.

Мехмет говорит: «Вода в холодильнике. Есть вода с газом и без газа. Вино тоже в холодильнике. Пиво всегда холодное».

Бокалы здесь, чашки там. Молоко и сахар рядом с кофемашиной. Оксана говорит: «Хорошо, понимаю».`,
      gloss: { mehmet: 'Мехмет (имя)', oksana: 'Оксана (имя)', zeigt: 'показывает', hier: 'здесь', sind: 'находятся, есть', gibt: '(es gibt) есть, имеется', auch: 'также, тоже', sagt: 'говорит', im: 'в (in + dem)', kühlschrank: 'холодильник', mit: 'с', ohne: 'без', immer: 'всегда', dort: 'там', neben: 'рядом с', kaffeemaschine: 'кофемашина', okay: 'хорошо, ладно', verstehe: 'понимаю', wo: 'где', was: 'что', wie: 'как, какой', theke: 'стойка' },
      questions: [
        { q: 'Wo ist das Wasser?', ru: 'Где вода?', options: ['Im Kühlschrank', 'An der Theke', 'Neben der Kaffeemaschine'], answer: 'Im Kühlschrank' },
        { q: 'Wie ist das Bier?', ru: 'Какое пиво?', options: ['Immer kalt', 'Warm', 'Heiß'], answer: 'Immer kalt' },
        { q: 'Wo ist der Zucker?', ru: 'Где сахар?', options: ['Neben der Kaffeemaschine', 'Im Kühlschrank', 'Dort'], answer: 'Neben der Kaffeemaschine' },
      ],
      translate: [
        { de: 'Hier sind die Getränke.', ru: 'Здесь напитки.', wrongRu: ['Здесь бокалы.', 'Там напитки.'] },
        { de: 'Das Bier ist immer kalt.', ru: 'Пиво всегда холодное.', wrongRu: ['Пиво всегда тёплое.', 'Вино всегда холодное.'] },
        { de: 'Es gibt Wasser ohne Kohlensäure.', ru: 'Есть вода без газа.', wrongRu: ['Есть вода с газом.', 'Нет воды без газа.'] },
      ],
    },
    {
      lesson: 1, title: 'Was möchten Sie trinken?',
      de: `Am Tisch fünf sitzen drei Gäste. Oksana fragt: „Was möchten Sie trinken?“ Die Frau sagt: „Einen Kaffee mit Milch, bitte. Ohne Zucker.“

Der Mann möchte ein Bier. Das Kind möchte einen Apfelsaft. Oksana fragt: „Und Wasser? Mit oder ohne Kohlensäure?“ Der Mann sagt: „Eine Flasche Wasser ohne Kohlensäure, bitte.“

Oksana geht zur Theke. Mehmet hilft. Sie bringt die Getränke: den Kaffee in der Tasse, das Bier im Glas und die Flasche Wasser. Die Frau sagt: „Danke, der Kaffee ist schön warm.“`,
      ru: `За пятым столиком сидят три гостя. Оксана спрашивает: «Что вы будете пить?» Женщина говорит: «Кофе с молоком, пожалуйста. Без сахара».

Мужчина хочет пиво. Ребёнок хочет яблочный сок. Оксана спрашивает: «А воду? С газом или без?» Мужчина говорит: «Бутылку воды без газа, пожалуйста».

Оксана идёт к стойке. Мехмет помогает. Она приносит напитки: кофе в чашке, пиво в бокале и бутылку воды. Женщина говорит: «Спасибо, кофе приятно тёплый».`,
      gloss: { oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', am: 'за, у (an + dem)', fünf: 'пять', sitzen: 'сидят', drei: 'три', fragt: 'спрашивает', möchten: 'хотите, хотели бы', möchte: 'хочет, хотел бы', trinken: 'пить', frau: 'женщина', mann: 'мужчина', sagt: 'говорит', mit: 'с', ohne: 'без', kind: 'ребёнок', apfelsaft: 'яблочный сок', wasser: 'вода', geht: 'идёт', zur: 'к (zu + der)', hilft: 'помогает', bringt: 'приносит', im: 'в (in + dem)', danke: 'спасибо', schön: 'приятно, красиво', was: 'что', wer: 'кто', wie: 'как, какой', heiß: 'горячий', tee: 'чай' },
      questions: [
        { q: 'Was trinkt das Kind?', ru: 'Что пьёт ребёнок?', options: ['Einen Apfelsaft', 'Ein Bier', 'Einen Kaffee'], answer: 'Einen Apfelsaft' },
        { q: 'Wie möchte die Frau den Kaffee?', ru: 'Какой кофе хочет женщина?', options: ['Mit Milch, ohne Zucker', 'Mit Zucker', 'Ohne Milch'], answer: 'Mit Milch, ohne Zucker' },
        { q: 'Wer hilft Oksana?', ru: 'Кто помогает Оксане?', options: ['Mehmet', 'Die Frau', 'Das Kind'], answer: 'Mehmet' },
      ],
      translate: [
        { de: 'Was möchten Sie trinken?', ru: 'Что вы будете пить?', wrongRu: ['Что вы будете есть?', 'Где вы хотите сесть?'] },
        { de: 'Einen Kaffee mit Milch, bitte.', ru: 'Кофе с молоком, пожалуйста.', wrongRu: ['Чай с молоком, пожалуйста.', 'Кофе без молока, пожалуйста.'] },
        { de: 'Mit oder ohne Kohlensäure?', ru: 'С газом или без?', wrongRu: ['С сахаром или без?', 'Холодную или тёплую?'] },
      ],
    },
  ],
};
