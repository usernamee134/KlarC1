import type { Module } from '../types.ts';

// A1.2 gastro 06: cooking methods — fry, bake, grill, deep-fry, steam (lesson 0); a recipe, degrees and minutes, how a steak is done (lesson 1).

export const module: Module = {
  id: 'gastro-a12-06-zubereitung', sphere: 'gastro', level: 'A1.2',
  title: 'Die Zubereitung', subtitle: 'Жарить, печь, гриль, фритюр, тушить: способы приготовления и рецепт.',
  words: [
    { id: 'gas-a12-06-braten', icon: 'CookingPot', de: 'braten', pos: 'verb', ru: 'жарить', forms: 'er brät · hat gebraten', note: 'a → ä: du brätst, er brät. der Braten — жаркое.', collocation: { de: 'in der Pfanne braten', ru: 'жарить на сковороде' }, example: { de: 'Taras brät das Schnitzel in der Pfanne.', ru: 'Тарас жарит шницель на сковороде.', cloze: 'brät' } },
    { id: 'gas-a12-06-backen', icon: 'Croissant', de: 'backen', pos: 'verb', ru: 'печь', forms: 'er backt · hat gebacken', note: 'der Bäcker — пекарь, die Bäckerei — пекарня.', example: { de: 'Herr Brandt backt einen Apfelkuchen.', ru: 'Господин Брандт печёт яблочный пирог.', cloze: 'backt' } },
    { id: 'gas-a12-06-grillen', icon: 'Flame', de: 'grillen', pos: 'verb', ru: 'жарить на гриле', forms: 'er grillt · hat gegrillt', example: { de: 'Im Sommer grillen wir auf der Terrasse.', ru: 'Летом мы жарим на гриле на террасе.', cloze: 'grillen' } },
    { id: 'gas-a12-06-grill', icon: 'Flame', imageQuery: 'restaurant grill', de: 'Grill', pos: 'noun', article: 'der', plural: 'Grills', ru: 'гриль', example: { de: 'Das Steak liegt auf dem Grill.', ru: 'Стейк лежит на гриле.', cloze: 'Grill' } },
    { id: 'gas-a12-06-frittieren', icon: 'Popcorn', de: 'frittieren', pos: 'verb', ru: 'жарить во фритюре', forms: 'er frittiert · hat frittiert', example: { de: 'Die Pommes frittiert man drei Minuten.', ru: 'Картошку фри жарят во фритюре три минуты.', cloze: 'frittiert' } },
    { id: 'gas-a12-06-fritteuse', icon: 'CookingPot', imageQuery: 'deep fryer', de: 'Fritteuse', pos: 'noun', article: 'die', plural: 'Fritteusen', ru: 'фритюрница', note: 'Произносится [frɪˈtøːzə].', example: { de: 'Das Öl in der Fritteuse ist sehr heiß.', ru: 'Масло во фритюрнице очень горячее.', cloze: 'Fritteuse' } },
    { id: 'gas-a12-06-duensten', icon: 'Cloud', de: 'dünsten', pos: 'verb', ru: 'тушить, готовить на пару', forms: 'er dünstet · hat gedünstet', note: 'Так готовят рыбу и овощи — мягко и с малым количеством жидкости.', example: { de: 'Das Gemüse wird gedünstet.', ru: 'Овощи тушат.', cloze: 'gedünstet' } },
    { id: 'gas-a12-06-backblech', icon: 'RectangleHorizontal', imageQuery: 'baking tray', de: 'Backblech', pos: 'noun', article: 'das', plural: 'Backbleche', ru: 'противень', parts: ['Back', 'blech'], example: { de: 'Die Kartoffeln liegen auf dem Backblech.', ru: 'Картофель лежит на противне.', cloze: 'Backblech' } },

    { id: 'gas-a12-06-umruehren', icon: 'RotateCw', de: 'umrühren', pos: 'verb', ru: 'помешивать', forms: 'er rührt um · hat umgerührt', example: { de: 'Bitte die Soße oft umrühren!', ru: 'Пожалуйста, часто помешивай соус!', cloze: 'umrühren' } },
    { id: 'gas-a12-06-wuerzen', icon: 'Sparkle', de: 'würzen', pos: 'verb', ru: 'приправлять', forms: 'er würzt · hat gewürzt', note: 'das Gewürz — пряность, специя.', example: { de: 'Er würzt das Fleisch mit Salz und Pfeffer.', ru: 'Он приправляет мясо солью и перцем.', cloze: 'würzt' } },
    { id: 'gas-a12-06-rezept', icon: 'ScrollText', de: 'Rezept', pos: 'noun', article: 'das', plural: 'Rezepte', ru: 'рецепт', note: 'Также рецепт от врача.', example: { de: 'Das Rezept ist von Herrn Brandt.', ru: 'Это рецепт господина Брандта.', cloze: 'Rezept' } },
    { id: 'gas-a12-06-grad', icon: 'Thermometer', de: 'Grad', pos: 'noun', article: 'das', plural: 'Grad', ru: 'градус', note: 'После числа без окончания: zweihundert Grad.', example: { de: 'Der Ofen hat zweihundert Grad.', ru: 'В духовке двести градусов.', cloze: 'Grad' } },
    { id: 'gas-a12-06-minute', icon: 'Timer', de: 'Minute', pos: 'noun', article: 'die', plural: 'Minuten', ru: 'минута', example: { de: 'Der Kuchen braucht vierzig Minuten.', ru: 'Пирогу нужно сорок минут.', cloze: 'Minuten' } },
    { id: 'gas-a12-06-roh', icon: 'Beef', de: 'roh', pos: 'adj', ru: 'сырой', note: 'Сырое мясо и готовые блюда хранить отдельно!', example: { de: 'Das Fleisch ist noch roh.', ru: 'Мясо ещё сырое.', cloze: 'roh' } },
    { id: 'gas-a12-06-durch', icon: 'CircleCheck', de: 'gut durch', pos: 'phrase', ru: 'хорошо прожаренный (well done)', note: 'О стейке: blutig — с кровью, medium — средний, durch — прожаренный.', example: { de: 'Das Steak bitte gut durch!', ru: 'Стейк, пожалуйста, хорошо прожаренный!', cloze: 'gut durch' } },
    { id: 'gas-a12-06-blutig', icon: 'Droplet', de: 'blutig', pos: 'adj', ru: 'с кровью (о мясе)', note: 'Англ. rare. Иногда говорят englisch.', example: { de: 'Der Gast möchte das Steak blutig.', ru: 'Гость хочет стейк с кровью.', cloze: 'blutig' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Wie kochen wir das?',
      de: `Taras arbeitet jetzt seit drei Monaten im Lindenhof. Herr Brandt zeigt ihm die verschiedenen Methoden.

Das Schnitzel brät man in der Pfanne mit viel Öl. Die Pommes frittiert man in der Fritteuse. Vorsicht, das Öl ist sehr heiß! Die Steaks grillt Herr Brandt auf dem Grill. Den Fisch und das Gemüse dünstet man. So bleibt das Essen leicht und gesund.

Am Nachmittag backt Herr Brandt Kuchen. Die Kartoffeln für das Abendessen liegen auf dem Backblech im Ofen. Taras sagt: „In der Ukraine braten wir viel. Hier lerne ich viel Neues!“`,
      ru: `Тарас работает в «Линденхофе» уже три месяца. Господин Брандт показывает ему разные способы.

Шницель жарят на сковороде с большим количеством масла. Картошку фри жарят во фритюрнице. Осторожно, масло очень горячее! Стейки господин Брандт жарит на гриле. Рыбу и овощи тушат. Так еда остаётся лёгкой и полезной.

Во второй половине дня господин Брандт печёт пироги. Картофель на ужин лежит на противне в духовке. Тарас говорит: «В Украине мы много жарим. Здесь я узнаю много нового!»`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', lindenhof: 'Линденхоф (название)', herr: 'господин', arbeitet: 'работает', jetzt: 'теперь', seit: 'уже, с (о времени)', drei: 'три', monaten: 'месяцев', im: 'в (in + dem)', zeigt: 'показывает', ihm: 'ему', verschiedenen: 'разные', methoden: 'способы, методы', man: '(безличное) жарят, готовят', mit: 'с', viel: 'много', vorsicht: 'осторожно', sehr: 'очень', steaks: 'стейки', grillt: 'жарит на гриле', fisch: 'рыба', gemüse: 'овощи', dünstet: 'тушит', so: 'так', bleibt: 'остаётся', essen: 'еда', leicht: 'лёгкий', gesund: 'полезный, здоровый', am: 'в (an + dem)', nachmittag: 'вторая половина дня', kuchen: 'пирог(и)', kartoffeln: 'картофель', für: 'для, на', abendessen: 'ужин', liegen: 'лежат', ofen: 'духовка', sagt: 'говорит', ukraine: 'Украина', braten: 'жарим', hier: 'здесь', lerne: 'учу, узнаю', neues: 'нового', wie: 'как', was: 'что', wo: 'где', lange: 'долго', schnitzel: 'шницель', pommes: 'картошка фри' },
      questions: [
        { q: 'Wie macht man die Pommes?', ru: 'Как готовят картошку фри?', options: ['Man frittiert sie.', 'Man grillt sie.', 'Man dünstet sie.'], answer: 'Man frittiert sie.' },
        { q: 'Was dünstet man?', ru: 'Что тушат?', options: ['Den Fisch und das Gemüse', 'Das Schnitzel', 'Die Steaks'], answer: 'Den Fisch und das Gemüse' },
        { q: 'Wo liegen die Kartoffeln?', ru: 'Где лежит картофель?', options: ['Auf dem Backblech im Ofen', 'In der Fritteuse', 'Auf dem Grill'], answer: 'Auf dem Backblech im Ofen' },
      ],
      translate: [
        { de: 'Das Schnitzel brät man in der Pfanne.', ru: 'Шницель жарят на сковороде.', wrongRu: ['Шницель жарят на гриле.', 'Рыбу жарят на сковороде.'] },
        { de: 'Vorsicht, das Öl ist sehr heiß!', ru: 'Осторожно, масло очень горячее!', wrongRu: ['Осторожно, плита очень горячая!', 'Масло уже холодное.'] },
        { de: 'Am Nachmittag backt Herr Brandt Kuchen.', ru: 'Во второй половине дня господин Брандт печёт пироги.', wrongRu: ['Утром господин Брандт печёт пироги.', 'Во второй половине дня господин Брандт жарит стейки.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Rezept',
      de: `Heute macht Taras zum ersten Mal Gulasch. Herr Brandt gibt ihm sein Rezept. Zuerst brät Taras das Fleisch und die Zwiebeln. Dann würzt er alles mit Salz, Pfeffer und Paprika. Danach kommt Wasser dazu. Das Gulasch kocht neunzig Minuten. Taras muss oft umrühren.

Am Abend bestellt ein Gast ein Steak. Mehmet ruft: „Ein Steak, medium, bitte!“ Ein anderer Gast möchte sein Steak blutig, und eine Frau möchte es gut durch. Herr Brandt sagt: „Taras, das Fleisch für das Gulasch ist noch roh! Der Ofen muss zweihundert Grad haben.“`,
      ru: `Сегодня Тарас впервые готовит гуляш. Господин Брандт даёт ему свой рецепт. Сначала Тарас обжаривает мясо и лук. Потом приправляет всё солью, перцем и паприкой. После этого добавляют воду. Гуляш варится девяносто минут. Тарасу нужно часто помешивать.

Вечером гость заказывает стейк. Мехмет кричит: «Один стейк, медиум, пожалуйста!» Другой гость хочет стейк с кровью, а одна женщина — хорошо прожаренный. Господин Брандт говорит: «Тарас, мясо для гуляша ещё сырое! В духовке должно быть двести градусов».`,
      gloss: { kuchen: 'торт, пирог', taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', mehmet: 'Мехмет (имя)', herr: 'господин', heute: 'сегодня', macht: 'делает, готовит', zum: '(zum ersten Mal) впервые', ersten: 'первый', mal: 'раз', gulasch: 'гуляш', gibt: 'даёт', ihm: 'ему', sein: 'свой, его', zuerst: 'сначала', fleisch: 'мясо', zwiebeln: 'лук', dann: 'потом', alles: 'всё', mit: 'с', salz: 'соль', pfeffer: 'перец', paprika: 'паприка', danach: 'после этого', kommt: 'идёт, добавляется', wasser: 'вода', dazu: 'к этому', kocht: 'варится', neunzig: 'девяносто', muss: 'должен', oft: 'часто', am: 'в (an + dem)', abend: 'вечер', bestellt: 'заказывает', gast: 'гость', steak: 'стейк', ruft: 'кричит', medium: 'медиум (средней прожарки)', bitte: 'пожалуйста', anderer: 'другой', möchte: 'хочет', frau: 'женщина', es: 'его, это', gut: 'хорошо', sagt: 'говорит', für: 'для', noch: 'ещё', ofen: 'духовка', zweihundert: 'двести', haben: 'иметь', was: 'что', wie: 'как', lange: 'долго', sechzig: 'шестьдесят' },
      questions: [
        { q: 'Was kocht Taras heute zum ersten Mal?', ru: 'Что Тарас сегодня впервые готовит?', options: ['Gulasch', 'Steak', 'Kuchen'], answer: 'Gulasch' },
        { q: 'Wie lange kocht das Gulasch?', ru: 'Сколько варится гуляш?', options: ['Neunzig Minuten', 'Sechzig Minuten', 'Zweihundert Minuten'], answer: 'Neunzig Minuten' },
        { q: 'Wie möchte die Frau ihr Steak?', ru: 'Какой стейк хочет женщина?', options: ['Gut durch', 'Blutig', 'Medium'], answer: 'Gut durch' },
      ],
      translate: [
        { de: 'Taras muss oft umrühren.', ru: 'Тарасу нужно часто помешивать.', wrongRu: ['Тарасу нужно часто пробовать.', 'Тарасу не нужно помешивать.'] },
        { de: 'Das Fleisch ist noch roh.', ru: 'Мясо ещё сырое.', wrongRu: ['Мясо уже готово.', 'Рыба ещё сырая.'] },
        { de: 'Der Gast möchte sein Steak blutig.', ru: 'Гость хочет стейк с кровью.', wrongRu: ['Гость хочет хорошо прожаренный стейк.', 'Гость не хочет стейк.'] },
      ],
    },
  ],
};
