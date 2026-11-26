import type { Module } from '../types.ts';

// A2.2 gastro 03: special diets — gluten- and lactose-free, vegan (lesson 0); a group with diabetic and halal guests (lesson 1).

export const module: Module = {
  id: 'gastro-a22-03-sonderkost', sphere: 'gastro', level: 'A2.2',
  title: 'Sonderkost', subtitle: 'Без глютена, без лактозы, веган, диабет, халяль: особые пожелания гостей.',
  words: [
    { id: 'gas-a22-03-zoeliakie', icon: 'ShieldAlert', de: 'Zöliakie', pos: 'noun', article: 'die', ru: 'целиакия (непереносимость глютена)', note: 'Хроническая болезнь: даже крошки глютена вредны. Ich habe Zöliakie.', example: { de: 'Sie hat Zöliakie und isst glutenfrei.', ru: 'У неё целиакия, и она ест без глютена.', cloze: 'Zöliakie' } },
    { id: 'gas-a22-03-glutenfrei', icon: 'WheatOff', de: 'glutenfrei', pos: 'adj', ru: 'без глютена', note: 'Глютен есть в пшенице, ржи, ячмене. При целиакии (Zöliakie) важны даже крошки.', example: { de: 'Haben Sie glutenfreies Brot?', ru: 'У вас есть хлеб без глютена?', cloze: 'glutenfreies' } },
    { id: 'gas-a22-03-laktosefrei', icon: 'MilkOff', de: 'laktosefrei', pos: 'adj', ru: 'без лактозы', example: { de: 'Wir haben auch laktosefreie Milch.', ru: 'У нас есть и безлактозное молоко.', cloze: 'laktosefreie' } },
    { id: 'gas-a22-03-vegan', icon: 'Vegan', de: 'vegan', pos: 'adj', ru: 'веганский', note: 'Без мяса, рыбы, яиц, молока и мёда. der Veganer / die Veganerin — веган.', example: { de: 'Ist die Soße vegan?', ru: 'Этот соус веганский?', cloze: 'vegan' } },
    { id: 'gas-a22-03-diabetiker', icon: 'Syringe', de: 'Diabetiker', pos: 'noun', article: 'der', plural: 'Diabetiker', ru: 'диабетик', note: 'die Diabetikerin. Diabetes haben — болеть диабетом.', example: { de: 'Herr Schulz ist Diabetiker.', ru: 'Господин Шульц — диабетик.', cloze: 'Diabetiker' } },
    { id: 'gas-a22-03-kohlenhydrate', icon: 'Wheat', de: 'Kohlenhydrate', pos: 'noun', article: 'die', pluralOnly: true, ru: 'углеводы', parts: ['Kohlen', 'hydrate'], note: 'Много углеводов: хлеб, рис, картофель, макароны, сладкое.', example: { de: 'Er muss auf die Kohlenhydrate achten.', ru: 'Ему нужно следить за углеводами.', cloze: 'Kohlenhydrate' } },
    { id: 'gas-a22-03-halal', icon: 'Moon', de: 'halal', pos: 'adj', ru: 'халяльный', note: 'Для мусульман: без свинины и алкоголя, мясо особого забоя.', example: { de: 'Ist das Hähnchen halal?', ru: 'Курица халяльная?', cloze: 'halal' } },
    { id: 'gas-a22-03-schweinefleisch', icon: 'PiggyBank', de: 'Schweinefleisch', pos: 'noun', article: 'das', ru: 'свинина', parts: ['Schweine', 'fleisch'], note: 'Скрытая свинина: Speck (бекон), Gelatine, некоторые колбасы.', example: { de: 'In der Soße ist kein Schweinefleisch.', ru: 'В соусе нет свинины.', cloze: 'Schweinefleisch' } },

    { id: 'gas-a22-03-alkohol', icon: 'Wine', de: 'Alkohol', pos: 'noun', article: 'der', ru: 'алкоголь', note: 'В соусах часто есть вино — об этом надо говорить гостю.', example: { de: 'Ist in dem Dessert Alkohol?', ru: 'В десерте есть алкоголь?', cloze: 'Alkohol' } },
    { id: 'gas-a22-03-religion', icon: 'BookHeart', de: 'Religion', pos: 'noun', article: 'die', plural: 'Religionen', ru: 'религия', note: 'aus religiösen Gründen — по религиозным причинам.', example: { de: 'Er isst aus religiösen Gründen kein Schweinefleisch.', ru: 'Он не ест свинину по религиозным причинам.', cloze: 'religiösen' } },
    { id: 'gas-a22-03-verzichten', icon: 'Ban', de: 'verzichten', pos: 'verb', ru: 'отказываться (от чего-то)', forms: 'er verzichtet · hat verzichtet', note: 'verzichten auf + Akk: Ich verzichte auf Zucker.', example: { de: 'Sie verzichtet auf Fleisch.', ru: 'Она отказывается от мяса.', cloze: 'verzichtet' } },
    { id: 'gas-a22-03-ernaehrung', icon: 'Apple', de: 'Ernährung', pos: 'noun', article: 'die', ru: 'питание', note: 'sich ernähren — питаться. gesunde Ernährung — здоровое питание.', example: { de: 'Gesunde Ernährung ist ihm wichtig.', ru: 'Здоровое питание для него важно.', cloze: 'Ernährung' } },
    { id: 'gas-a22-03-hafermilch', icon: 'Milk', imageQuery: 'oat milk', de: 'Hafermilch', pos: 'noun', article: 'die', ru: 'овсяное молоко', parts: ['Hafer', 'milch'], note: 'Растительное молоко: Hafer-, Soja-, Mandelmilch.', example: { de: 'Einen Cappuccino mit Hafermilch, bitte.', ru: 'Капучино на овсяном молоке, пожалуйста.', cloze: 'Hafermilch' } },
    { id: 'gas-a22-03-ruecksicht', icon: 'HeartHandshake', de: 'Rücksicht', pos: 'noun', article: 'die', ru: 'внимание, учёт (чьих-то нужд)', note: 'Rücksicht nehmen auf + Akk — учитывать, считаться с.', collocation: { de: 'Rücksicht nehmen auf', ru: 'учитывать, считаться с' }, example: { de: 'Wir nehmen Rücksicht auf alle Wünsche.', ru: 'Мы учитываем все пожелания.', cloze: 'Rücksicht' } },
    { id: 'gas-a22-03-spur', icon: 'Footprints', de: 'Spur', pos: 'noun', article: 'die', plural: 'Spuren', ru: 'след', note: 'Kann Spuren von Nüssen enthalten. — Может содержать следы орехов.', example: { de: 'Das Brot kann Spuren von Gluten enthalten.', ru: 'Хлеб может содержать следы глютена.', cloze: 'Spuren' } },
    { id: 'gas-a22-03-sonderwunsch', icon: 'Star', de: 'Sonderwunsch', pos: 'noun', article: 'der', plural: 'Sonderwünsche', ru: 'особое пожелание', parts: ['Sonder', 'wunsch'], example: { de: 'Der Gast hat einen Sonderwunsch.', ru: 'У гостя особое пожелание.', cloze: 'Sonderwunsch' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Glutenfrei und vegan',
      de: `Am Tisch sieben sitzen zwei junge Frauen. Die erste sagt: „Ich habe Zöliakie. Ich darf nichts mit Gluten essen, auch keine Spuren davon. Was ist bei Ihnen glutenfrei?“

Oksana fragt in der Küche nach. Taras, der jetzt Koch ist, erklärt: „Das Risotto ist glutenfrei. Aber ich koche es in einem sauberen Topf, damit kein Mehl hineinkommt.“

Die zweite Frau ernährt sich vegan und hat außerdem eine Laktoseunverträglichkeit. Taras macht das Risotto ohne Butter und ohne Käse, nur mit Olivenöl. Zum Kaffee bringt Oksana Hafermilch. Die Frauen sind begeistert: „Endlich ein Restaurant, das Rücksicht auf uns nimmt!“`,
      ru: `За седьмым столиком сидят две молодые женщины. Первая говорит: «У меня целиакия. Мне нельзя ничего с глютеном, даже следов. Что у вас без глютена?»

Оксана уточняет на кухне. Тарас, который теперь повар, объясняет: «Ризотто без глютена. Но я готовлю его в чистой кастрюле, чтобы туда не попала мука».

Вторая женщина — веганка, и к тому же у неё непереносимость лактозы. Тарас готовит ризотто без сливочного масла и без сыра, только на оливковом масле. К кофе Оксана приносит овсяное молоко. Женщины в восторге: «Наконец-то ресторан, который нас учитывает!»`,
      gloss: { laktoseunverträglichkeit: 'непереносимость лактозы', oksana: 'Оксана (имя)', taras: 'Тарас (имя)', junge: 'молодые', erste: 'первая', zöliakie: 'целиакия', darf: 'можно; (darf nichts) нельзя', nichts: 'ничего', gluten: 'глютен', davon: 'от этого, из этого', fragt: '(fragt nach) уточняет', nach: '(nachfragen) уточнять', erklärt: 'объясняет', risotto: 'ризотто', sauberen: 'чистой', damit: 'чтобы', hineinkommt: 'попадает внутрь', zweite: 'вторая', ernährt: '(ernährt sich) питается', außerdem: 'кроме того', olivenöl: 'оливковое масло', begeistert: 'в восторге', endlich: 'наконец', wer: 'кто' },
      questions: [
        { q: 'Was darf die erste Frau nicht essen?', ru: 'Что нельзя есть первой женщине?', options: ['Gluten', 'Fleisch', 'Zucker'], answer: 'Gluten' },
        { q: 'Warum kocht Taras in einem sauberen Topf?', ru: 'Почему Тарас готовит в чистой кастрюле?', options: ['Damit kein Mehl hineinkommt.', 'Weil der Topf neu ist.', 'Weil es schneller geht.'], answer: 'Damit kein Mehl hineinkommt.' },
        { q: 'Was bringt Oksana zum Kaffee?', ru: 'Что Оксана приносит к кофе?', options: ['Hafermilch', 'Sahne', 'Laktosefreie Butter'], answer: 'Hafermilch' },
      ],
      translate: [
        { de: 'Was ist bei Ihnen glutenfrei?', ru: 'Что у вас без глютена?', wrongRu: ['Что у вас веганское?', 'Что у вас без сахара?'] },
        { de: 'Sie ernährt sich vegan.', ru: 'Она питается по-вегански.', wrongRu: ['Она ест только мясо.', 'Она питается без глютена.'] },
        { de: 'Wir nehmen Rücksicht auf alle Gäste.', ru: 'Мы учитываем пожелания всех гостей.', wrongRu: ['Мы не обращаем внимания на гостей.', 'Мы учитываем только постоянных гостей.'] },
      ],
    },
    {
      lesson: 1, title: 'Eine Gruppe mit Sonderwünschen',
      de: `Morgen kommt eine Firmengruppe mit zwanzig Personen zum Mittagessen. Frau Albers liest die Liste mit den Sonderwünschen vor.

Herr Schulz ist Diabetiker. Er muss auf die Kohlenhydrate achten und verzichtet auf Nachtisch mit Zucker. Für ihn macht Taras frisches Obst statt Kuchen. Drei Gäste essen aus religiösen Gründen nur halal. Das bedeutet: kein Schweinefleisch und kein Alkohol, auch nicht in der Soße. Herr Brandt sagt: „Unser Hähnchen ist halal, aber in der Rahmsoße ist Weißwein. Wir machen für sie eine andere Soße.“

Oksana schreibt alles auf die Bestellzettel. Bei Sonderkost darf es keine Fehler geben, denn für manche Gäste geht es um die Gesundheit oder um ihre Religion.`,
      ru: `Завтра на обед придёт корпоративная группа из двадцати человек. Госпожа Альберс зачитывает список особых пожеланий.

Господин Шульц — диабетик. Ему нужно следить за углеводами, и он отказывается от десерта с сахаром. Для него Тарас готовит свежие фрукты вместо пирога. Трое гостей по религиозным причинам едят только халяльное. Это значит: никакой свинины и никакого алкоголя, даже в соусе. Господин Брандт говорит: «Наша курица халяльная, но в сливочном соусе есть белое вино. Сделаем для них другой соус».

Оксана записывает всё в бланки заказов. При особом питании не должно быть ошибок, ведь для некоторых гостей речь идёт о здоровье или о религии.`,
      gloss: { sonderwünschen: 'особые пожелания', eis: 'мороженое', albers: 'Альберс (фамилия)', schulz: 'Шульц (фамилия)', taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', oksana: 'Оксана (имя)', firmengruppe: 'корпоративная группа', zwanzig: 'двадцать', liest: '(liest vor) зачитывает', liste: 'список', vor: '(vorlesen) зачитывать', achten: 'следить (за), обращать внимание', nachtisch: 'десерт', zucker: 'сахар', ihn: 'него', frisches: 'свежие', obst: 'фрукты', statt: 'вместо', kuchen: 'пирог', drei: 'три', religiösen: 'религиозным', gründen: 'причинам', bedeutet: 'значит', soße: 'соус', unser: 'наш', hähnchen: 'курица', rahmsoße: 'сливочный соус', weißwein: 'белое вино', andere: 'другой', schreibt: 'записывает', bestellzettel: 'бланк заказа', sonderkost: 'особое (диетическое) питание', fehler: 'ошибки', manche: 'некоторые', geht: '(es geht um) речь идёт о', gesundheit: 'здоровье', ihre: 'их' },
      questions: [
        { q: 'Was bekommt Herr Schulz statt Kuchen?', ru: 'Что получает господин Шульц вместо пирога?', options: ['Frisches Obst', 'Eis', 'Nichts'], answer: 'Frisches Obst' },
        { q: 'Wie viele Gäste essen halal?', ru: 'Сколько гостей едят халяльное?', options: ['Drei', 'Zwanzig', 'Einer'], answer: 'Drei' },
        { q: 'Warum machen sie eine andere Soße?', ru: 'Почему они готовят другой соус?', options: ['In der Rahmsoße ist Weißwein.', 'Die Soße ist zu scharf.', 'Die Soße ist nicht frisch.'], answer: 'In der Rahmsoße ist Weißwein.' },
      ],
      translate: [
        { de: 'Er verzichtet auf Nachtisch mit Zucker.', ru: 'Он отказывается от десерта с сахаром.', wrongRu: ['Он хочет десерт с сахаром.', 'Он отказывается от мяса.'] },
        { de: 'In der Soße ist kein Alkohol.', ru: 'В соусе нет алкоголя.', wrongRu: ['В соусе есть алкоголь.', 'В десерте нет алкоголя.'] },
        { de: 'Bei Sonderkost darf es keine Fehler geben.', ru: 'При особом питании не должно быть ошибок.', wrongRu: ['При особом питании ошибки не страшны.', 'При заказе напитков не должно быть ошибок.'] },
      ],
    },
  ],
};
