import type { Module } from '../types.ts';
// A1.1 IT 03: the office — desk, rooms, kitchen (lesson 0); where is…? (lesson 1).
export const module: Module = {
  id: 'informatik-a11-03-buero', sphere: 'informatik', level: 'A1.1',
  title: 'Im Büro', subtitle: 'Офис: рабочее место, кухня, кофе и вопрос «где…?».',
  words: [
    { id: 'inf-a11-03-buero', icon: 'Building2', de: 'Büro', pos: 'noun', article: 'das', plural: 'Büros', ru: 'офис', example: { de: 'Das Büro ist im dritten Stock.', ru: 'Офис на четвёртом этаже.', cloze: 'Büro' } },
    { id: 'inf-a11-03-schreibtisch', icon: 'Monitor', de: 'Schreibtisch', pos: 'noun', article: 'der', plural: 'Schreibtische', ru: 'письменный (рабочий) стол', parts: ['Schreib', 'tisch'], example: { de: 'Das ist dein Schreibtisch.', ru: 'Это твой рабочий стол.', cloze: 'Schreibtisch' } },
    { id: 'inf-a11-03-stuhl', icon: 'Armchair', de: 'Stuhl', pos: 'noun', article: 'der', plural: 'Stühle', ru: 'стул', example: { de: 'Der Stuhl ist bequem.', ru: 'Стул удобный.', cloze: 'Stuhl' } },
    { id: 'inf-a11-03-lampe', icon: 'Lamp', de: 'Lampe', pos: 'noun', article: 'die', plural: 'Lampen', ru: 'лампа', example: { de: 'Die Lampe ist kaputt.', ru: 'Лампа сломана.', cloze: 'Lampe' } },
    { id: 'inf-a11-03-kueche', icon: 'CookingPot', de: 'Küche', pos: 'noun', article: 'die', plural: 'Küchen', ru: 'кухня', example: { de: 'Die Küche ist links.', ru: 'Кухня слева.', cloze: 'Küche' } },
    { id: 'inf-a11-03-kaffee', icon: 'Coffee', de: 'Kaffee', pos: 'noun', article: 'der', ru: 'кофе', example: { de: 'Möchtest du einen Kaffee?', ru: 'Хочешь кофе?', cloze: 'Kaffee' } },
    { id: 'inf-a11-03-tasse', icon: 'CupSoda', de: 'Tasse', pos: 'noun', article: 'die', plural: 'Tassen', ru: 'чашка', example: { de: 'Hier sind die Tassen.', ru: 'Вот чашки.', cloze: 'Tassen' } },
    { id: 'inf-a11-03-wasser', icon: 'GlassWater', de: 'Wasser', pos: 'noun', article: 'das', ru: 'вода', example: { de: 'Das Wasser ist kostenlos.', ru: 'Вода бесплатная.', cloze: 'Wasser' } },
    { id: 'inf-a11-03-raum', icon: 'DoorClosed', de: 'Raum', pos: 'noun', article: 'der', plural: 'Räume', ru: 'помещение, комната', example: { de: 'Der Raum ist für das Meeting.', ru: 'Эта комната для совещания.', cloze: 'Raum' } },
    { id: 'inf-a11-03-stock', icon: 'Building', de: 'Stock', pos: 'noun', article: 'der', plural: 'Stockwerke', ru: 'этаж', note: 'im ersten Stock — на втором этаже (первый этаж — Erdgeschoss).', example: { de: 'Wir sind im zweiten Stock.', ru: 'Мы на третьем этаже.', cloze: 'Stock' } },
    { id: 'inf-a11-03-aufzug', icon: 'ArrowUpDown', de: 'Aufzug', pos: 'noun', article: 'der', plural: 'Aufzüge', ru: 'лифт', example: { de: 'Der Aufzug ist dort.', ru: 'Лифт вон там.', cloze: 'Aufzug' } },
    { id: 'inf-a11-03-toilette', icon: 'Bath', de: 'Toilette', pos: 'noun', article: 'die', plural: 'Toiletten', ru: 'туалет', example: { de: 'Wo ist die Toilette?', ru: 'Где туалет?', cloze: 'Toilette' } },
    { id: 'inf-a11-03-links', icon: 'ArrowLeft', de: 'links', pos: 'adv', ru: 'слева, налево', example: { de: 'Die Küche ist links.', ru: 'Кухня слева.', cloze: 'links' } },
    { id: 'inf-a11-03-rechts', icon: 'ArrowRight', de: 'rechts', pos: 'adv', ru: 'справа, направо', example: { de: 'Die Toilette ist rechts.', ru: 'Туалет справа.', cloze: 'rechts' } },
    { id: 'inf-a11-03-hier', icon: 'MapPin', de: 'hier', pos: 'adv', ru: 'здесь', example: { de: 'Hier ist dein Platz.', ru: 'Здесь твоё место.', cloze: 'Hier' } },
    { id: 'inf-a11-03-dort', icon: 'Navigation', de: 'dort', pos: 'adv', ru: 'там', example: { de: 'Dort ist der Aufzug.', ru: 'Там лифт.', cloze: 'Dort' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Mein Schreibtisch',
      de: `Das Büro von Datenwerk ist im dritten Stock. Andrij fährt mit dem Aufzug. Sophie zeigt ihm das Büro: „Hier ist dein Schreibtisch. Der Stuhl ist neu, die Lampe auch.“
Dann zeigt sie die Küche. „Die Küche ist links. Hier sind die Tassen. Kaffee und Wasser sind kostenlos.“ Andrij freut sich. Er trinkt gern Kaffee.`,
      ru: `Офис «Датенверк» на четвёртом этаже. Андрей едет на лифте. Софи показывает ему офис: «Здесь твой рабочий стол. Стул новый, лампа тоже».
Потом она показывает кухню. «Кухня слева. Здесь чашки. Кофе и вода бесплатные». Андрей рад. Он любит кофе.`,
      gloss: { datenwerk: '«Датенверк» (название фирмы)', dritten: '(im dritten Stock) на третьем этаже — по-русски это четвёртый', andrij: 'Андрей (имя)', sophie: 'Софи (имя)',},
      questions: [
        { q: 'Wo ist das Büro?', ru: 'Где офис?', options: ['Im dritten Stock', 'Im Keller', 'Im ersten Stock'], answer: 'Im dritten Stock' },
        { q: 'Was ist neu?', ru: 'Что новое?', options: ['Der Stuhl und die Lampe', 'Der Aufzug', 'Die Küche'], answer: 'Der Stuhl und die Lampe' },
        { q: 'Was ist kostenlos?', ru: 'Что бесплатно?', options: ['Kaffee und Wasser', 'Das Mittagessen', 'Der Aufzug'], answer: 'Kaffee und Wasser' },
      ],
      translate: [
        { de: 'Hier ist dein Schreibtisch.', ru: 'Здесь твой рабочий стол.', wrongRu: ['Там твой стул.', 'Здесь моя кухня.'] },
        { de: 'Die Küche ist links.', ru: 'Кухня слева.', wrongRu: ['Кухня справа.', 'Туалет слева.'] },
        { de: 'Kaffee ist kostenlos.', ru: 'Кофе бесплатный.', wrongRu: ['Кофе дорогой.', 'Вода бесплатная.'] },
      ],
    },
    {
      lesson: 1, title: 'Wo ist der Raum?',
      de: `Um zehn Uhr hat das Team ein Meeting. Andrij sucht den Raum. Er fragt Paul: „Entschuldigung, wo ist der Raum ‚Spree‘?“ Paul sagt: „Er ist im zweiten Stock. Nimm den Aufzug. Dann rechts.“
Andrij fährt in den zweiten Stock. Er geht nach rechts. Dort ist eine Tür: „Spree“. Lena und Sophie sind schon da. „Hallo, Andrij! Kaffee?“`,
      ru: `В десять у команды совещание. Андрей ищет комнату. Он спрашивает Пауля: «Извини, где комната „Шпре“?» Пауль говорит: «Она на третьем этаже. Поезжай на лифте. Потом направо».
Андрей едет на третий этаж. Он идёт направо. Там дверь: «Шпре». Лена и Софи уже там. «Привет, Андрей! Кофе?»`,
      gloss: { meeting: 'совещание, встреча', spree: 'Шпре (река в Берлине; название комнаты)', andrij: 'Андрей (имя)', paul: 'Пауль (имя)', entschuldigung: 'извините', nimm: 'возьми!', lena: 'Лена (имя)', sophie: 'Софи (имя)', dritten: '(im dritten Stock) на третьем этаже — по-русски это четвёртый',},
      questions: [
        { q: 'Wann ist das Meeting?', ru: 'Когда совещание?', options: ['Um zehn Uhr', 'Um acht Uhr', 'Am Abend'], answer: 'Um zehn Uhr' },
        { q: 'Wo ist der Raum „Spree“?', ru: 'Где комната «Шпре»?', options: ['Im zweiten Stock', 'Im dritten Stock', 'In der Küche'], answer: 'Im zweiten Stock' },
        { q: 'Wer ist schon im Raum?', ru: 'Кто уже в комнате?', options: ['Lena und Sophie', 'Paul', 'Niemand'], answer: 'Lena und Sophie' },
      ],
      translate: [
        { de: 'Wo ist der Raum?', ru: 'Где комната?', wrongRu: ['Где туалет?', 'Где лифт?'] },
        { de: 'Nimm den Aufzug.', ru: 'Поезжай на лифте.', wrongRu: ['Иди пешком.', 'Подожди лифт.'] },
        { de: 'Der Raum ist rechts.', ru: 'Комната справа.', wrongRu: ['Комната слева.', 'Комната здесь.'] },
      ],
    },
  ],
};
