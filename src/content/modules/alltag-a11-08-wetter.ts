import type { Module } from '../types.ts';

// A1.1 alltag 08: weather — sun, rain, snow, cold (lesson 0); clothes for the weather (lesson 1).

export const module: Module = {
  id: 'alltag-a11-08-wetter', sphere: 'alltag', level: 'A1.1',
  title: 'Wetter und Kleidung', subtitle: 'Погода и одежда: солнце, дождь, снег, куртка, шапка и зонт.',
  words: [
    { id: 'all-a11-08-wetter', icon: 'CloudSun', de: 'Wetter', pos: 'noun', article: 'das', ru: 'погода', note: 'Wie ist das Wetter? — Какая погода?', example: { de: 'Wie ist das Wetter heute?', ru: 'Какая сегодня погода?', cloze: 'Wetter' } },
    { id: 'all-a11-08-sonne', icon: 'Sun', de: 'Sonne', pos: 'noun', article: 'die', plural: 'Sonnen', ru: 'солнце', note: 'Die Sonne scheint. — Светит солнце.', example: { de: 'Heute scheint die Sonne.', ru: 'Сегодня светит солнце.', cloze: 'Sonne' } },
    { id: 'all-a11-08-regen', icon: 'CloudRain', de: 'Regen', pos: 'noun', article: 'der', ru: 'дождь', example: { de: 'Im Herbst gibt es viel Regen.', ru: 'Осенью много дождя.', cloze: 'Regen' } },
    { id: 'all-a11-08-regnen', icon: 'CloudRain', de: 'regnen', pos: 'verb', ru: 'идти (о дожде)', forms: 'es regnet · hat geregnet', example: { de: 'Es regnet schon wieder.', ru: 'Опять идёт дождь.', cloze: 'regnet' } },
    { id: 'all-a11-08-schnee', icon: 'Snowflake', de: 'Schnee', pos: 'noun', article: 'der', ru: 'снег', note: 'Es schneit. — Идёт снег.', example: { de: 'Die Kinder spielen im Schnee.', ru: 'Дети играют в снегу.', cloze: 'Schnee' } },
    { id: 'all-a11-08-kalt', icon: 'ThermometerSnowflake', de: 'kalt', pos: 'adj', ru: 'холодный, холодно', example: { de: 'Im Winter ist es kalt.', ru: 'Зимой холодно.', cloze: 'kalt' } },
    { id: 'all-a11-08-warm', icon: 'ThermometerSun', de: 'warm', pos: 'adj', ru: 'тёплый, тепло', example: { de: 'Im Sommer ist es warm.', ru: 'Летом тепло.', cloze: 'warm' } },
    { id: 'all-a11-08-grad', icon: 'Thermometer', de: 'Grad', pos: 'noun', article: 'das', plural: 'Grad', ru: 'градус', note: 'minus fünf Grad — минус пять.', example: { de: 'Es sind minus fünf Grad.', ru: 'Минус пять градусов.', cloze: 'Grad' } },

    { id: 'all-a11-08-jacke', icon: 'Shirt', imageQuery: 'winter jacket', de: 'Jacke', pos: 'noun', article: 'die', plural: 'Jacken', ru: 'куртка', example: { de: 'Zieh deine Jacke an!', ru: 'Надень куртку!', cloze: 'Jacke' } },
    { id: 'all-a11-08-mantel', icon: 'Shirt', imageQuery: 'winter coat', de: 'Mantel', pos: 'noun', article: 'der', plural: 'Mäntel', ru: 'пальто', example: { de: 'Der Mantel ist sehr warm.', ru: 'Пальто очень тёплое.', cloze: 'Mantel' } },
    { id: 'all-a11-08-pullover', icon: 'Shirt', imageQuery: 'knit sweater', de: 'Pullover', pos: 'noun', article: 'der', plural: 'Pullover', ru: 'свитер', note: 'Разговорно: der Pulli.', example: { de: 'Ich trage einen dicken Pullover.', ru: 'Я ношу толстый свитер.', cloze: 'Pullover' } },
    { id: 'all-a11-08-haube', icon: 'HardHat', imageQuery: 'winter hat', de: 'Haube', pos: 'noun', article: 'die', plural: 'Hauben', ru: 'шапка (австр.)', note: 'В Германии — die Mütze.', example: { de: 'Ohne Haube ist es zu kalt.', ru: 'Без шапки слишком холодно.', cloze: 'Haube' } },
    { id: 'all-a11-08-schuh', icon: 'Footprints', imageQuery: 'winter boots', de: 'Schuh', pos: 'noun', article: 'der', plural: 'Schuhe', ru: 'ботинок, туфля', example: { de: 'Ich brauche neue Schuhe für den Winter.', ru: 'Мне нужна новая обувь на зиму.', cloze: 'Schuhe' } },
    { id: 'all-a11-08-hose', icon: 'Shirt', de: 'Hose', pos: 'noun', article: 'die', plural: 'Hosen', ru: 'брюки, штаны', example: { de: 'Die Hose ist zu kurz.', ru: 'Брюки слишком короткие.', cloze: 'Hose' } },
    { id: 'all-a11-08-regenschirm', icon: 'Umbrella', imageQuery: 'umbrella rain', de: 'Regenschirm', pos: 'noun', article: 'der', plural: 'Regenschirme', ru: 'зонт', parts: ['Regen', 'schirm'], example: { de: 'Nimm einen Regenschirm mit!', ru: 'Возьми с собой зонт!', cloze: 'Regenschirm' } },
    { id: 'all-a11-08-tragen', icon: 'Shirt', de: 'tragen', pos: 'verb', ru: 'носить (одежду); нести', forms: 'er trägt · hat getragen', example: { de: 'Im Winter trage ich eine Haube.', ru: 'Зимой я ношу шапку.', cloze: 'trage' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Winter in Wien',
      de: `Im Herbst war das Wetter in Wien schön. Die Sonne hat oft geschienen, und es war warm. Nur im November gab es viel Regen. Aber jetzt ist Jänner.

Heute ist es kalt, es sind minus fünf Grad. Gestern hat es geregnet, und heute liegt Schnee. Der Wind ist sehr stark.

„In Kiew ist es noch kälter“, sagt Dmytro zu Lena. „Minus fünfzehn Grad und viel Schnee!“ – „Dann ist das hier für dich ja Frühling“, lacht Lena.`,
      ru: `Осенью погода в Вене была хорошая. Часто светило солнце, и было тепло. Только в ноябре было много дождей. Но теперь январь.

Сегодня холодно, минус пять градусов. Вчера шёл дождь, а сегодня лежит снег. Ветер очень сильный.

«В Киеве ещё холоднее, — говорит Дмитро Лене. — Минус пятнадцать градусов и много снега!» — «Тогда здесь для тебя прямо весна», — смеётся Лена.`,
      gloss: { nass: "мокрый, сыро", geschneit: "шёл снег", graz: "Грац", nur: 'только', november: 'ноябрь', gab: '(es gab) было', herbst: 'осень', war: 'было', wien: 'Вена', schön: 'хороший, красивый', oft: 'часто', geschienen: 'светило', aber: 'но', jetzt: 'сейчас', jänner: 'январь (австр.)', heute: 'сегодня', minus: 'минус', fünf: 'пять', gestern: 'вчера', geregnet: 'шёл дождь', liegt: 'лежит', wind: 'ветер', stark: 'сильный', kiew: 'Киев', noch: 'ещё', kälter: 'холоднее', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', fünfzehn: 'пятнадцать', viel: 'много', dann: 'тогда', dich: 'тебя', ja: '(усиление) же, прямо', frühling: 'весна', lacht: 'смеётся' },
      questions: [
        { q: 'Wie war das Wetter im Herbst?', ru: 'Какая была погода осенью?', options: ['Schön und warm', 'Kalt und nass', 'Es hat geschneit.'], answer: 'Schön und warm' },
        { q: 'Wie kalt ist es heute in Wien?', ru: 'Насколько холодно сегодня в Вене?', options: ['Minus fünf Grad', 'Minus fünfzehn Grad', 'Plus fünf Grad'], answer: 'Minus fünf Grad' },
        { q: 'Wo ist es noch kälter?', ru: 'Где ещё холоднее?', options: ['In Kiew', 'In Wien', 'In Graz'], answer: 'In Kiew' },
      ],
      translate: [
        { de: 'Heute ist es kalt.', ru: 'Сегодня холодно.', wrongRu: ['Сегодня тепло.', 'Вчера было холодно.'] },
        { de: 'Gestern hat es geregnet.', ru: 'Вчера шёл дождь.', wrongRu: ['Вчера шёл снег.', 'Сегодня идёт дождь.'] },
        { de: 'Heute liegt Schnee.', ru: 'Сегодня лежит снег.', wrongRu: ['Сегодня нет снега.', 'Вчера лежал снег.'] },
      ],
    },
    {
      lesson: 1, title: 'Was ziehe ich an?',
      de: `Dmytro hat keine warme Kleidung. Er trägt nur eine dünne Jacke, eine Hose und alte Schuhe. Er friert.

Am Samstag geht er mit Lena einkaufen. Er kauft einen warmen Pullover, einen langen Mantel und eine Haube. „In Wien sagt man Haube, nicht Mütze“, erklärt Lena.

„Und einen Regenschirm brauchst du auch“, sagt sie. „Im Frühling regnet es in Wien oft.“`,
      ru: `У Дмитро нет тёплой одежды. На нём только тонкая куртка, брюки и старые ботинки. Он мёрзнет.

В субботу он идёт с Леной за покупками. Он покупает тёплый свитер, длинное пальто и шапку. «В Вене говорят Haube, а не Mütze», — объясняет Лена.

«И зонт тебе тоже нужен, — говорит она. — Весной в Вене часто идут дожди».`,
      gloss: { offen: "открыто", winter: "зима", ziehe: '(ziehe an) надеваю', an: 'на; (anziehen) надевать', dmytro: 'Дмитро (имя)', keine: 'никакой, нет', warme: 'тёплую', kleidung: 'одежда', trägt: 'носит, на нём', nur: 'только', dünne: 'тонкую', alte: 'старые', friert: 'мёрзнет', samstag: 'суббота', geht: 'идёт', lena: 'Лена (имя)', einkaufen: '(einkaufen gehen) идти за покупками', kauft: 'покупает', warmen: 'тёплый', langen: 'длинный', wien: 'Вена', sagt: 'говорит', man: '(безличное) говорят', mütze: 'шапка (в Германии)', erklärt: 'объясняет', brauchst: 'нужен (тебе)', frühling: 'весна', regnet: 'идёт дождь', oft: 'часто' },
      questions: [
        { q: 'Warum friert Dmytro?', ru: 'Почему Дмитро мёрзнет?', options: ['Er hat keine warme Kleidung.', 'Er ist krank.', 'Das Fenster ist offen.'], answer: 'Er hat keine warme Kleidung.' },
        { q: 'Was kauft Dmytro nicht?', ru: 'Чего Дмитро не покупает?', options: ['Schuhe', 'Einen Pullover', 'Eine Haube'], answer: 'Schuhe' },
        { q: 'Wann regnet es in Wien oft?', ru: 'Когда в Вене часто идёт дождь?', options: ['Im Frühling', 'Im Winter', 'Nie'], answer: 'Im Frühling' },
      ],
      translate: [
        { de: 'Er trägt eine dünne Jacke.', ru: 'На нём тонкая куртка.', wrongRu: ['На нём тёплая куртка.', 'Он покупает тонкую куртку.'] },
        { de: 'Er kauft einen warmen Pullover.', ru: 'Он покупает тёплый свитер.', wrongRu: ['Он покупает тонкий свитер.', 'Он носит тёплый свитер.'] },
        { de: 'Du brauchst einen Regenschirm.', ru: 'Тебе нужен зонт.', wrongRu: ['Тебе не нужен зонт.', 'У тебя есть зонт.'] },
      ],
    },
  ],
};
