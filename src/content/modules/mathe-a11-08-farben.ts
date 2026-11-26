import type { Module } from '../types.ts';

// A1.1 mathe 08: colours and patterns — red, blue, light, dark (lesson 0); stripes, checks, tiles and a mosaic (lesson 1).

export const module: Module = {
  id: 'mathe-a11-08-farben', sphere: 'mathe', level: 'A1.1',
  title: 'Farben und Muster', subtitle: 'Цвета, полоски, клетка, плитка: цвета и узоры.',
  words: [
    { id: 'mat-a11-08-farbe', icon: 'Palette', de: 'Farbe', pos: 'noun', article: 'die', plural: 'Farben', ru: 'цвет; краска', example: { de: 'Welche Farbe hat das Quadrat?', ru: 'Какого цвета квадрат?', cloze: 'Farbe' } },
    { id: 'mat-a11-08-rot', icon: 'Circle', de: 'rot', pos: 'adj', ru: 'красный', note: 'Rot-Weiß-Rot — цвета флага Австрии.', example: { de: 'Die Flagge von Österreich ist rot-weiß-rot.', ru: 'Флаг Австрии красно-бело-красный.', cloze: 'rot' } },
    { id: 'mat-a11-08-blau', icon: 'Circle', de: 'blau', pos: 'adj', ru: 'синий, голубой', note: 'Разговорно blau — пьяный!', example: { de: 'Das Dreieck ist blau.', ru: 'Треугольник синий.', cloze: 'blau' } },
    { id: 'mat-a11-08-gruen', icon: 'Circle', de: 'grün', pos: 'adj', ru: 'зелёный', example: { de: 'Der Kreis ist grün.', ru: 'Круг зелёный.', cloze: 'grün' } },
    { id: 'mat-a11-08-gelb', icon: 'Circle', de: 'gelb', pos: 'adj', ru: 'жёлтый', example: { de: 'Die Sonne ist gelb.', ru: 'Солнце жёлтое.', cloze: 'gelb' } },
    { id: 'mat-a11-08-schwarz', icon: 'Circle', de: 'schwarz', pos: 'adj', ru: 'чёрный', example: { de: 'Die Tafel ist schwarz.', ru: 'Доска чёрная.', cloze: 'schwarz' } },
    { id: 'mat-a11-08-grau', icon: 'Circle', de: 'grau', pos: 'adj', ru: 'серый', example: { de: 'Der Himmel ist heute grau.', ru: 'Небо сегодня серое.', cloze: 'grau' } },
    { id: 'mat-a11-08-orange', icon: 'Circle', de: 'orange', pos: 'adj', ru: 'оранжевый', note: 'Произносится [oˈrɑ̃ːʒə]. Также die Orange — апельсин.', example: { de: 'Die Linie U1 ist rot, die U3 ist orange.', ru: 'Линия U1 красная, U3 — оранжевая.', cloze: 'orange' } },

    { id: 'mat-a11-08-bunt', icon: 'Rainbow', de: 'bunt', pos: 'adj', ru: 'разноцветный, пёстрый', example: { de: 'Das Bild ist sehr bunt.', ru: 'Картина очень яркая.', cloze: 'bunt' } },
    { id: 'mat-a11-08-hell', icon: 'Sun', de: 'hell', pos: 'adj', ru: 'светлый', note: 'hellblau — светло-голубой.', example: { de: 'Das Zimmer ist hell.', ru: 'Комната светлая.', cloze: 'hell' } },
    { id: 'mat-a11-08-dunkel', icon: 'Moon', de: 'dunkel', pos: 'adj', ru: 'тёмный', note: 'dunkelgrün — тёмно-зелёный.', example: { de: 'Im Winter ist es früh dunkel.', ru: 'Зимой рано темнеет.', cloze: 'dunkel' } },
    { id: 'mat-a11-08-streifen', icon: 'Rows3', de: 'Streifen', pos: 'noun', article: 'der', plural: 'Streifen', ru: 'полоса, полоска', example: { de: 'Die Flagge hat drei Streifen.', ru: 'У флага три полосы.', cloze: 'Streifen' } },
    { id: 'mat-a11-08-gestreift', icon: 'Rows3', de: 'gestreift', pos: 'adj', ru: 'полосатый', example: { de: 'Max trägt ein gestreiftes T-Shirt.', ru: 'Макс носит полосатую футболку.', cloze: 'gestreiftes' } },
    { id: 'mat-a11-08-kariert', icon: 'Grid3x3', de: 'kariert', pos: 'adj', ru: 'в клетку, клетчатый', note: 'Тетрадь по математике — kariert, по языку — liniert (в линейку).', example: { de: 'Für Mathe braucht man ein kariertes Heft.', ru: 'Для математики нужна тетрадь в клетку.', cloze: 'kariertes' } },
    { id: 'mat-a11-08-fliese', icon: 'Grid2x2', de: 'Fliese', pos: 'noun', article: 'die', plural: 'Fliesen', ru: 'плитка (кафельная)', example: { de: 'Im Bad sind weiße Fliesen.', ru: 'В ванной белая плитка.', cloze: 'Fliesen' } },
    { id: 'mat-a11-08-mosaik', icon: 'LayoutDashboard', de: 'Mosaik', pos: 'noun', article: 'das', plural: 'Mosaike', ru: 'мозаика', example: { de: 'Das Mosaik hat viele kleine Dreiecke.', ru: 'В мозаике много маленьких треугольников.', cloze: 'Mosaik' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Farben der U-Bahn',
      de: `In Wien hat jede U-Bahn-Linie eine Farbe. Die U1 ist rot, die U2 ist lila, die U3 ist orange, die U4 ist grün und die U6 ist braun.

Max fragt: „Und die U5?“ Anna lacht: „Die U5 ist türkis. Aber sie ist noch nicht fertig!“

Die Flagge von Österreich hat drei Streifen: rot, weiß, rot. Die Flagge der Ukraine hat zwei Streifen: oben blau, unten gelb. Max sagt: „Blau und gelb, das sind meine Farben.“`,
      ru: `В Вене у каждой линии метро свой цвет. U1 — красная, U2 — фиолетовая, U3 — оранжевая, U4 — зелёная, а U6 — коричневая.

Макс спрашивает: «А U5?» Анна смеётся: «U5 — бирюзовая. Но она ещё не готова!»

У флага Австрии три полосы: красная, белая, красная. У флага Украины две полосы: сверху синяя, снизу жёлтая. Макс говорит: «Синий и жёлтый — это мои цвета».`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', in: 'в', wien: 'Вена', hat: 'имеет', jede: 'каждая', 'u-bahn-linie': 'линия метро', eine: 'один, свой', u: 'U (линия метро)', ist: 'есть, является', lila: 'фиолетовый', braun: 'коричневый', fragt: 'спрашивает', lacht: 'смеётся', türkis: 'бирюзовый', aber: 'но', sie: 'она', noch: 'ещё', nicht: 'не', fertig: 'готовый', flagge: 'флаг', von: '(чего-то)', österreich: 'Австрия', drei: 'три', weiß: 'белый', der: '(чего-то) артикль', ukraine: 'Украина', zwei: 'два', oben: 'сверху', unten: 'снизу', sagt: 'говорит', das: 'это', sind: 'являются', meine: 'мои', welche: 'какой', was: 'что', wie: 'как', viele: 'много' },
      questions: [
        { q: 'Welche Farbe hat die U1?', ru: 'Какого цвета U1?', options: ['Rot', 'Grün', 'Orange'], answer: 'Rot' },
        { q: 'Wie viele Streifen hat die Flagge von Österreich?', ru: 'Сколько полос на флаге Австрии?', options: ['Drei', 'Zwei', 'Vier'], answer: 'Drei' },
        { q: 'Was ist oben auf der Flagge der Ukraine?', ru: 'Что сверху на флаге Украины?', options: ['Blau', 'Gelb', 'Rot'], answer: 'Blau' },
      ],
      translate: [
        { de: 'Die U4 ist grün.', ru: 'U4 зелёная.', wrongRu: ['U4 красная.', 'U3 зелёная.'] },
        { de: 'Die Flagge hat drei Streifen.', ru: 'У флага три полосы.', wrongRu: ['У флага две полосы.', 'У флага три цвета.'] },
        { de: 'Blau und gelb sind meine Farben.', ru: 'Синий и жёлтый — мои цвета.', wrongRu: ['Красный и белый — мои цвета.', 'Синий и жёлтый — его цвета.'] },
      ],
    },
    {
      lesson: 1, title: 'Muster',
      de: `Anna hat ein kariertes Heft für Mathe. Sie zeichnet ein Muster: ein Quadrat rot, ein Quadrat schwarz, ein Quadrat rot, ein Quadrat schwarz.

Im Bad sind die Fliesen hell und dunkel. Sie sehen aus wie ein Schachbrett. Max trägt heute ein gestreiftes T-Shirt: grau und weiß.

Am Abend sehen Anna und Max ein Mosaik im Museum. Es hat tausend kleine Dreiecke. Es ist sehr bunt. Max sagt: „Das ist Mathe und Kunst zusammen!“`,
      ru: `У Анны тетрадь в клетку для математики. Она рисует узор: квадрат красный, квадрат чёрный, квадрат красный, квадрат чёрный.

В ванной плитка светлая и тёмная. Она выглядит как шахматная доска. Макс сегодня в полосатой футболке: серой с белым.

Вечером Анна и Макс смотрят мозаику в музее. В ней тысяча маленьких треугольников. Она очень яркая. Макс говорит: «Это математика и искусство вместе!»`,
      gloss: { 'liniertes': 'в линейку', 'buntes': 'разноцветная', anna: 'Анна (имя)', max: 'Макс (имя)', hat: 'имеет', heft: 'тетрадь', für: 'для', mathe: 'математика', zeichnet: 'рисует', im: 'в (in + dem)', bad: 'ванная', sind: 'являются', sehen: 'выглядят; смотрят', aus: '(aussehen) выглядеть', wie: 'как', schachbrett: 'шахматная доска', trägt: 'носит', heute: 'сегодня', 't-shirt': 'футболка', weiß: 'белый', am: 'в (an + dem)', abend: 'вечер', museum: 'музей', es: 'оно', tausend: 'тысяча', kleine: 'маленькие', dreiecke: 'треугольники', sehr: 'очень', sagt: 'говорит', das: 'это', kunst: 'искусство', zusammen: 'вместе', was: 'что', wo: 'где', welche: 'какой', liniert: 'в линейку', blau: 'синий', schule: 'школа', küche: 'кухня' },
      questions: [
        { q: 'Was für ein Heft hat Anna?', ru: 'Какая тетрадь у Анны?', options: ['Ein kariertes Heft', 'Ein liniertes Heft', 'Ein buntes Heft'], answer: 'Ein kariertes Heft' },
        { q: 'Wie ist Max’ T-Shirt?', ru: 'Какая футболка у Макса?', options: ['Gestreift', 'Kariert', 'Blau'], answer: 'Gestreift' },
        { q: 'Wo sehen Anna und Max das Mosaik?', ru: 'Где Анна и Макс видят мозаику?', options: ['Im Museum', 'Im Bad', 'In der Schule'], answer: 'Im Museum' },
      ],
      translate: [
        { de: 'Anna hat ein kariertes Heft.', ru: 'У Анны тетрадь в клетку.', wrongRu: ['У Анны тетрадь в линейку.', 'У Макса тетрадь в клетку.'] },
        { de: 'Die Fliesen sind hell und dunkel.', ru: 'Плитка светлая и тёмная.', wrongRu: ['Плитка белая и чёрная.', 'Окна светлые и тёмные.'] },
        { de: 'Das Mosaik ist sehr bunt.', ru: 'Мозаика очень яркая.', wrongRu: ['Мозаика очень тёмная.', 'Картина очень яркая.'] },
      ],
    },
  ],
};
