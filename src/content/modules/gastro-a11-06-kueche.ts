import type { Module } from '../types.ts';

// A1.1 gastro 06: the kitchen — stove, oven, pots, fridge (lesson 0); kitchen helper's tasks: wash, cut, help (lesson 1).

export const module: Module = {
  id: 'gastro-a11-06-kueche', sphere: 'gastro', level: 'A1.1',
  title: 'In der Küche', subtitle: 'Плита, духовка, кастрюля, сковорода: первый день помощника на кухне.',
  words: [
    { id: 'gas-a11-06-kueche', icon: 'ChefHat', imageQuery: 'restaurant kitchen', de: 'Küche', pos: 'noun', article: 'die', plural: 'Küchen', ru: 'кухня', note: 'Также «кухня» как стиль: die deutsche Küche.', collocation: { de: 'in der Küche arbeiten', ru: 'работать на кухне' }, example: { de: 'Taras arbeitet in der Küche.', ru: 'Тарас работает на кухне.', cloze: 'Küche' } },
    { id: 'gas-a11-06-koch', icon: 'ChefHat', imageQuery: 'chef cooking', de: 'Koch', pos: 'noun', article: 'der', plural: 'Köche', ru: 'повар', note: 'die Köchin — повар (женщина). der Küchenchef — шеф-повар.', example: { de: 'Herr Brandt ist der Koch.', ru: 'Господин Брандт — повар.', cloze: 'Koch' } },
    { id: 'gas-a11-06-kuechenhilfe', icon: 'HandHelping', de: 'Küchenhilfe', pos: 'noun', article: 'die', plural: 'Küchenhilfen', ru: 'помощник(-ца) на кухне', parts: ['Küchen', 'hilfe'], note: 'Частая вакансия без опыта: Küchenhilfe (m/w/d).', example: { de: 'Taras ist Küchenhilfe.', ru: 'Тарас — помощник на кухне.', cloze: 'Küchenhilfe' } },
    { id: 'gas-a11-06-kochen', icon: 'CookingPot', de: 'kochen', pos: 'verb', ru: 'готовить; варить', forms: 'er kocht · hat gekocht', note: 'Wasser kochen — кипятить воду.', example: { de: 'Herr Brandt kocht eine Suppe.', ru: 'Господин Брандт варит суп.', cloze: 'kocht' } },
    { id: 'gas-a11-06-herd', icon: 'Heater', imageQuery: 'commercial kitchen stove', de: 'Herd', pos: 'noun', article: 'der', plural: 'Herde', ru: 'плита', collocation: { de: 'auf dem Herd', ru: 'на плите' }, example: { de: 'Der Topf steht auf dem Herd.', ru: 'Кастрюля стоит на плите.', cloze: 'Herd' } },
    { id: 'gas-a11-06-ofen', icon: 'Microwave', imageQuery: 'kitchen oven', de: 'Ofen', pos: 'noun', article: 'der', plural: 'Öfen', ru: 'духовка, печь', note: 'der Backofen — духовка.', collocation: { de: 'im Ofen', ru: 'в духовке' }, example: { de: 'Der Kuchen ist im Ofen.', ru: 'Пирог в духовке.', cloze: 'Ofen' } },
    { id: 'gas-a11-06-topf', icon: 'CookingPot', imageQuery: 'large cooking pot', de: 'Topf', pos: 'noun', article: 'der', plural: 'Töpfe', ru: 'кастрюля', example: { de: 'Der Topf ist sehr groß.', ru: 'Кастрюля очень большая.', cloze: 'Topf' } },
    { id: 'gas-a11-06-pfanne', icon: 'CookingPot', imageQuery: 'frying pan', de: 'Pfanne', pos: 'noun', article: 'die', plural: 'Pfannen', ru: 'сковорода', example: { de: 'Das Schnitzel ist in der Pfanne.', ru: 'Шницель на сковороде.', cloze: 'Pfanne' } },

    { id: 'gas-a11-06-kuehlschrank', icon: 'Refrigerator', imageQuery: 'commercial refrigerator', de: 'Kühlschrank', pos: 'noun', article: 'der', plural: 'Kühlschränke', ru: 'холодильник', parts: ['Kühl', 'schrank'], note: 'Большой холодильник-комната: das Kühlhaus.', example: { de: 'Die Milch ist im Kühlschrank.', ru: 'Молоко в холодильнике.', cloze: 'Kühlschrank' } },
    { id: 'gas-a11-06-brett', icon: 'RectangleHorizontal', imageQuery: 'cutting board', de: 'Schneidebrett', pos: 'noun', article: 'das', plural: 'Schneidebretter', ru: 'разделочная доска', parts: ['Schneide', 'brett'], note: 'На кухнях доски разных цветов: для мяса, рыбы, овощей.', example: { de: 'Das rote Schneidebrett ist für Fleisch.', ru: 'Красная доска — для мяса.', cloze: 'Schneidebrett' } },
    { id: 'gas-a11-06-schneiden', icon: 'Slice', de: 'schneiden', pos: 'verb', ru: 'резать', forms: 'er schneidet · hat geschnitten', collocation: { de: 'Gemüse schneiden', ru: 'резать овощи' }, example: { de: 'Taras schneidet Gemüse.', ru: 'Тарас режет овощи.', cloze: 'schneidet' } },
    { id: 'gas-a11-06-waschen', icon: 'Droplets', de: 'waschen', pos: 'verb', ru: 'мыть', forms: 'er wäscht · hat gewaschen', note: 'sich die Hände waschen — мыть руки.', collocation: { de: 'sich die Hände waschen', ru: 'мыть руки' }, example: { de: 'Er wäscht den Salat.', ru: 'Он моет салат.', cloze: 'wäscht' } },
    { id: 'gas-a11-06-spuele', icon: 'Bath', imageQuery: 'kitchen sink', de: 'Spüle', pos: 'noun', article: 'die', plural: 'Spülen', ru: 'мойка (раковина)', example: { de: 'Die Töpfe sind in der Spüle.', ru: 'Кастрюли в мойке.', cloze: 'Spüle' } },
    { id: 'gas-a11-06-muelleimer', icon: 'Trash2', imageQuery: 'kitchen trash bin', de: 'Mülleimer', pos: 'noun', article: 'der', plural: 'Mülleimer', ru: 'мусорное ведро', parts: ['Müll', 'eimer'], example: { de: 'Der Mülleimer ist voll.', ru: 'Мусорное ведро полное.', cloze: 'Mülleimer' } },
    { id: 'gas-a11-06-heiss', icon: 'Flame', de: 'heiß', pos: 'adj', ru: 'горячий', note: 'Vorsicht, heiß! — Осторожно, горячо!', collocation: { de: 'Vorsicht, heiß!', ru: 'Осторожно, горячо!' }, example: { de: 'Vorsicht, die Pfanne ist heiß!', ru: 'Осторожно, сковорода горячая!', cloze: 'heiß' } },
    { id: 'gas-a11-06-helfen', icon: 'HandHelping', de: 'helfen', pos: 'verb', ru: 'помогать', forms: 'er hilft · hat geholfen', note: 'helfen + Dat: Ich helfe dir. Kann ich helfen?', example: { de: 'Kann ich Ihnen helfen?', ru: 'Могу я вам помочь?', cloze: 'helfen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Küche im Lindenhof',
      de: `Taras ist neu im Lindenhof. Er ist Küchenhilfe. Herr Brandt, der Koch, zeigt ihm die Küche.

Hier ist der Herd. Auf dem Herd stehen zwei große Töpfe. Dort ist der Ofen. Die Pfannen hängen an der Wand. Der Kühlschrank ist sehr groß. Das Fleisch, der Fisch und die Milch sind im Kühlschrank.

Herr Brandt sagt: „Die Schneidebretter haben Farben. Rot ist für Fleisch, blau für Fisch, grün für Gemüse. Das ist wichtig!“ Taras sagt: „Okay, Chef!“`,
      ru: `Тарас новенький в «Линденхофе». Он помощник на кухне. Господин Брандт, повар, показывает ему кухню.

Вот плита. На плите стоят две большие кастрюли. Там духовка. Сковороды висят на стене. Холодильник очень большой. Мясо, рыба и молоко в холодильнике.

Господин Брандт говорит: «Разделочные доски разных цветов. Красная — для мяса, синяя — для рыбы, зелёная — для овощей. Это важно!» Тарас говорит: «Хорошо, шеф!»`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', lindenhof: 'Линденхоф (название)', herr: 'господин', neu: 'новый, новенький', im: 'в (in + dem)', zeigt: 'показывает', ihm: 'ему', hier: 'здесь, вот', stehen: 'стоят', zwei: 'два', große: 'большие', dort: 'там', hängen: 'висят', an: 'на', wand: 'стена', sehr: 'очень', groß: 'большой', sagt: 'говорит', haben: 'имеют', farben: 'цвета', rot: 'красный', für: 'для', blau: 'синий', grün: 'зелёный', wichtig: 'важно', okay: 'хорошо', chef: 'шеф', wo: 'где', was: 'что', welche: 'какая', farbe: 'цвет', gelb: 'жёлтый' },
      questions: [
        { q: 'Was ist Taras?', ru: 'Кто Тарас по профессии?', options: ['Küchenhilfe', 'Koch', 'Kellner'], answer: 'Küchenhilfe' },
        { q: 'Wo hängen die Pfannen?', ru: 'Где висят сковороды?', options: ['An der Wand', 'Auf dem Herd', 'Im Kühlschrank'], answer: 'An der Wand' },
        { q: 'Welche Farbe ist für Fisch?', ru: 'Какой цвет для рыбы?', options: ['Blau', 'Rot', 'Grün'], answer: 'Blau' },
      ],
      translate: [
        { de: 'Auf dem Herd stehen zwei Töpfe.', ru: 'На плите стоят две кастрюли.', wrongRu: ['На плите стоят две сковороды.', 'В духовке стоят две кастрюли.'] },
        { de: 'Der Fisch ist im Kühlschrank.', ru: 'Рыба в холодильнике.', wrongRu: ['Мясо в холодильнике.', 'Рыба в духовке.'] },
        { de: 'Rot ist für Fleisch.', ru: 'Красная — для мяса.', wrongRu: ['Синяя — для мяса.', 'Красная — для рыбы.'] },
      ],
    },
    {
      lesson: 1, title: 'Taras hilft',
      de: `Am Morgen wäscht Taras zuerst die Hände. Dann wäscht er den Salat und schneidet Gemüse: Karotten, Zwiebeln und Paprika.

Herr Brandt kocht eine Suppe. Er sagt: „Taras, bitte hilf mir. Bring mir den großen Topf!“ Taras bringt den Topf. Herr Brandt sagt: „Vorsicht, der Herd ist heiß!“

Am Nachmittag ist viel Arbeit. Taras wäscht die Töpfe und die Pfannen in der Spüle. Er bringt auch den Müll raus, denn der Mülleimer ist voll.`,
      ru: `Утром Тарас сначала моет руки. Потом он моет салат и режет овощи: морковь, лук и перец.

Господин Брандт варит суп. Он говорит: «Тарас, пожалуйста, помоги мне. Принеси мне большую кастрюлю!» Тарас приносит кастрюлю. Господин Брандт говорит: «Осторожно, плита горячая!»

Во второй половине дня много работы. Тарас моет кастрюли и сковороды в мойке. Он также выносит мусор, потому что мусорное ведро полное.`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', am: 'в, на (an + dem)', morgen: 'утро', zuerst: 'сначала', hände: 'руки', dann: 'потом', salat: 'салат', gemüse: 'овощи', karotten: 'морковь', zwiebeln: 'лук (луковицы)', paprika: 'перец (сладкий)', suppe: 'суп', sagt: 'говорит', bitte: 'пожалуйста', hilf: 'помоги', mir: 'мне', bring: 'принеси', großen: 'большую', bringt: 'приносит; (bringt raus) выносит', vorsicht: 'осторожно', nachmittag: 'вторая половина дня', viel: 'много', arbeit: 'работа', auch: 'также', müll: 'мусор', raus: 'наружу', denn: 'потому что', voll: 'полный', was: 'что', wann: 'когда', wie: 'как, какой', leer: 'пустой', abend: 'вечер', fisch: 'рыба', fleisch: 'мясо' },
      questions: [
        { q: 'Was macht Taras zuerst?', ru: 'Что Тарас делает сначала?', options: ['Er wäscht die Hände.', 'Er kocht eine Suppe.', 'Er bringt den Müll raus.'], answer: 'Er wäscht die Hände.' },
        { q: 'Was kocht Herr Brandt?', ru: 'Что варит господин Брандт?', options: ['Eine Suppe', 'Fisch', 'Fleisch'], answer: 'Eine Suppe' },
        { q: 'Wie ist der Mülleimer?', ru: 'Какое мусорное ведро?', options: ['Voll', 'Leer', 'Heiß'], answer: 'Voll' },
      ],
      translate: [
        { de: 'Taras schneidet Gemüse.', ru: 'Тарас режет овощи.', wrongRu: ['Тарас моет овощи.', 'Тарас режет мясо.'] },
        { de: 'Vorsicht, der Herd ist heiß!', ru: 'Осторожно, плита горячая!', wrongRu: ['Осторожно, плита холодная!', 'Осторожно, духовка горячая!'] },
        { de: 'Bitte hilf mir.', ru: 'Пожалуйста, помоги мне.', wrongRu: ['Пожалуйста, принеси мне.', 'Спасибо за помощь.'] },
      ],
    },
  ],
};
