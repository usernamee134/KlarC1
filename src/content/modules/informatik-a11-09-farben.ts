import type { Module } from '../types.ts';
// A1.1 IT 09: colours and shapes on screen — a button (lesson 0); a logo (lesson 1).
export const module: Module = {
  id: 'informatik-a11-09-farben', sphere: 'informatik', level: 'A1.1',
  title: 'Farben und Formen', subtitle: 'Цвета и формы на экране: красная кнопка, синяя линия, вверху, внизу, посередине.',
  words: [
    { id: 'inf-a11-09-farbe', icon: 'Palette', de: 'Farbe', pos: 'noun', article: 'die', plural: 'Farben', ru: 'цвет; краска', example: { de: 'Welche Farbe hat der Button?', ru: 'Какого цвета кнопка?', cloze: 'Farbe' } },
    { id: 'inf-a11-09-rot', icon: 'Circle', de: 'rot', pos: 'adj', ru: 'красный', example: { de: 'Der Fehler ist rot.', ru: 'Ошибка красная.', cloze: 'rot' } },
    { id: 'inf-a11-09-blau', icon: 'Droplet', de: 'blau', pos: 'adj', ru: 'синий, голубой', example: { de: 'Der Link ist blau.', ru: 'Ссылка синяя.', cloze: 'blau' } },
    { id: 'inf-a11-09-gruen', icon: 'Leaf', de: 'grün', pos: 'adj', ru: 'зелёный', example: { de: 'Grün heißt: alles okay.', ru: 'Зелёный значит: всё в порядке.', cloze: 'Grün' } },
    { id: 'inf-a11-09-gelb', icon: 'Sun', de: 'gelb', pos: 'adj', ru: 'жёлтый', example: { de: 'Die Warnung ist gelb.', ru: 'Предупреждение жёлтое.', cloze: 'gelb' } },
    { id: 'inf-a11-09-weiss', icon: 'Square', de: 'weiß', pos: 'adj', ru: 'белый', example: { de: 'Der Hintergrund ist weiß.', ru: 'Фон белый.', cloze: 'weiß' } },
    { id: 'inf-a11-09-grau', icon: 'Cloud', de: 'grau', pos: 'adj', ru: 'серый', example: { de: 'Der Text ist grau.', ru: 'Текст серый.', cloze: 'grau' } },
    { id: 'inf-a11-09-hell', icon: 'SunDim', de: 'hell', pos: 'adj', ru: 'светлый', note: 'hellblau — светло-голубой.', example: { de: 'Das Design ist hell.', ru: 'Дизайн светлый.', cloze: 'hell' } },
    { id: 'inf-a11-09-oben', icon: 'ArrowUp', de: 'oben', pos: 'adv', ru: 'вверху, наверху', example: { de: 'Das Logo ist oben links.', ru: 'Логотип вверху слева.', cloze: 'oben' } },
    { id: 'inf-a11-09-unten', icon: 'ArrowDown', de: 'unten', pos: 'adv', ru: 'внизу', example: { de: 'Der Button ist unten.', ru: 'Кнопка внизу.', cloze: 'unten' } },
    { id: 'inf-a11-09-mitte', icon: 'AlignCenter', de: 'Mitte', pos: 'noun', article: 'die', ru: 'середина, центр', note: 'in der Mitte — посередине.', example: { de: 'Der Text ist in der Mitte.', ru: 'Текст посередине.', cloze: 'Mitte' } },
    { id: 'inf-a11-09-linie', icon: 'Minus', de: 'Linie', pos: 'noun', article: 'die', plural: 'Linien', ru: 'линия', example: { de: 'Unter dem Titel ist eine Linie.', ru: 'Под заголовком линия.', cloze: 'Linie' } },
    { id: 'inf-a11-09-kreis', icon: 'CircleDot', de: 'Kreis', pos: 'noun', article: 'der', plural: 'Kreise', ru: 'круг', example: { de: 'Das Logo ist ein Kreis.', ru: 'Логотип — это круг.', cloze: 'Kreis' } },
    { id: 'inf-a11-09-quadrat', icon: 'SquareDashed', de: 'Quadrat', pos: 'noun', article: 'das', plural: 'Quadrate', ru: 'квадрат', example: { de: 'Das Icon ist ein Quadrat.', ru: 'Иконка — это квадрат.', cloze: 'Quadrat' } },
    { id: 'inf-a11-09-pfeil', icon: 'MoveRight', de: 'Pfeil', pos: 'noun', article: 'der', plural: 'Pfeile', ru: 'стрелка', example: { de: 'Klick auf den Pfeil.', ru: 'Кликни на стрелку.', cloze: 'Pfeil' } },
    { id: 'inf-a11-09-ecke', icon: 'SquareArrowOutUpRight', de: 'Ecke', pos: 'noun', article: 'die', plural: 'Ecken', ru: 'угол', note: 'in der Ecke — в углу.', example: { de: 'Das X ist in der Ecke.', ru: 'Крестик в углу.', cloze: 'Ecke' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der rote Button',
      de: `Andrij arbeitet an einer Webseite. Der Hintergrund ist weiß, der Text ist grau. Oben links ist das Logo. In der Mitte ist ein Bild.
Unten ist ein Button. Er ist rot. Lena sagt: „Rot ist für Fehler. Mach den Button bitte grün oder blau.“ Andrij ändert die Farbe. Jetzt ist der Button blau. „Super!“`,
      ru: `Андрей работает над сайтом. Фон белый, текст серый. Вверху слева логотип. Посередине картинка.
Внизу кнопка. Она красная. Лена говорит: «Красный — для ошибок. Сделай, пожалуйста, кнопку зелёной или синей». Андрей меняет цвет. Теперь кнопка синяя. «Супер!»`,
      gloss: { andrij: 'Андрей (имя)', hintergrund: 'фон', button: 'кнопка', lena: 'Лена (имя)', super: 'супер, отличный',},
      questions: [
        { q: 'Welche Farbe hat der Hintergrund?', ru: 'Какого цвета фон?', options: ['Weiß', 'Grau', 'Rot'], answer: 'Weiß' },
        { q: 'Wo ist das Logo?', ru: 'Где логотип?', options: ['Oben links', 'Unten rechts', 'In der Mitte'], answer: 'Oben links' },
        { q: 'Welche Farbe hat der Button am Ende?', ru: 'Какого цвета кнопка в конце?', options: ['Blau', 'Rot', 'Gelb'], answer: 'Blau' },
      ],
      translate: [
        { de: 'Der Button ist rot.', ru: 'Кнопка красная.', wrongRu: ['Кнопка синяя.', 'Кнопка внизу.'] },
        { de: 'Oben links ist das Logo.', ru: 'Вверху слева логотип.', wrongRu: ['Внизу слева логотип.', 'Вверху справа логотип.'] },
        { de: 'Ich ändere die Farbe.', ru: 'Я меняю цвет.', wrongRu: ['Я меняю текст.', 'Я выбираю цвет.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein neues Logo',
      de: `Die Firma Datenwerk möchte ein neues Logo. Sophie zeigt zwei Ideen. Das erste Logo ist ein blauer Kreis. In der Mitte ist ein weißer Pfeil. Das zweite Logo ist ein gelbes Quadrat mit einer grauen Linie.
Paul findet den Kreis gut. Andrij mag das Quadrat. Am Ende sagt Lena: „Der Kreis! Aber bitte in Hellblau.“`,
      ru: `Фирма «Датенверк» хочет новый логотип. Софи показывает две идеи. Первый логотип — синий круг. Посередине белая стрелка. Второй логотип — жёлтый квадрат с серой линией.
Паулю нравится круг. Андрею нравится квадрат. В конце Лена говорит: «Круг! Но, пожалуйста, светло-голубой».`,
      gloss: { blauer: 'синий', weißer: 'белый', gelbes: 'жёлтый', hellblau: 'светло-голубой', rotes: 'красный', datenwerk: '«Датенверк» (название фирмы)', sophie: 'Софи (имя)', ideen: 'идеи', grauen: 'серой', paul: 'Пауль (имя)', andrij: 'Андрей (имя)', lena: 'Лена (имя)', grüne: 'зелёная',},
      questions: [
        { q: 'Was ist das erste Logo?', ru: 'Какой первый логотип?', options: ['Ein blauer Kreis', 'Ein rotes Quadrat', 'Eine grüne Linie'], answer: 'Ein blauer Kreis' },
        { q: 'Was mag Andrij?', ru: 'Что нравится Андрею?', options: ['Das Quadrat', 'Den Kreis', 'Nichts'], answer: 'Das Quadrat' },
        { q: 'Welche Farbe will Lena?', ru: 'Какой цвет хочет Лена?', options: ['Hellblau', 'Gelb', 'Grau'], answer: 'Hellblau' },
      ],
      translate: [
        { de: 'Das Logo ist ein Kreis.', ru: 'Логотип — это круг.', wrongRu: ['Логотип — это квадрат.', 'Логотип в углу.'] },
        { de: 'In der Mitte ist ein Pfeil.', ru: 'Посередине стрелка.', wrongRu: ['Вверху стрелка.', 'Посередине линия.'] },
        { de: 'Ich mag das Quadrat.', ru: 'Мне нравится квадрат.', wrongRu: ['Мне нравится круг.', 'Мне не нравится квадрат.'] },
      ],
    },
  ],
};
