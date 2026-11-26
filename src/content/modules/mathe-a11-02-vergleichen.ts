import type { Module } from '../types.ts';

// A1.1 mathe 02: comparing — bigger, smaller, more, less, at least, at most (lesson 0); putting numbers in order, the equals sign (lesson 1).

export const module: Module = {
  id: 'mathe-a11-02-vergleichen', sphere: 'mathe', level: 'A1.1',
  title: 'Größer oder kleiner?', subtitle: 'Больше, меньше, минимум, максимум: сравниваем числа.',
  words: [
    { id: 'mat-a11-02-groesser', icon: 'ChevronRight', de: 'größer', pos: 'adj', ru: 'больше (по размеру, величине)', note: 'größer als — больше чем. 7 > 3: sieben ist größer als drei.', collocation: { de: 'größer als', ru: 'больше чем' }, example: { de: 'Sieben ist größer als drei.', ru: 'Семь больше трёх.', cloze: 'größer' } },
    { id: 'mat-a11-02-kleiner', icon: 'ChevronLeft', de: 'kleiner', pos: 'adj', ru: 'меньше', note: 'kleiner als — меньше чем. 2 < 5.', collocation: { de: 'kleiner als', ru: 'меньше чем' }, example: { de: 'Zwei ist kleiner als fünf.', ru: 'Два меньше пяти.', cloze: 'kleiner' } },
    { id: 'mat-a11-02-gleich-gross', icon: 'Equal', de: 'gleich groß', pos: 'phrase', ru: 'одинакового размера, равны', example: { de: 'Die zwei Zahlen sind gleich groß.', ru: 'Эти два числа равны.', cloze: 'gleich groß' } },
    { id: 'mat-a11-02-mehr', icon: 'Plus', de: 'mehr', pos: 'adv', ru: 'больше (по количеству)', note: 'mehr als — больше чем (о количестве). viel → mehr → am meisten.', example: { de: 'Anna hat mehr Bücher als Max.', ru: 'У Анны больше книг, чем у Макса.', cloze: 'mehr' } },
    { id: 'mat-a11-02-weniger', icon: 'Minus', de: 'weniger', pos: 'adv', ru: 'меньше (по количеству)', note: 'Также «минус» в разговорной речи: zehn weniger zwei.', example: { de: 'Max hat weniger Zeit als Anna.', ru: 'У Макса меньше времени, чем у Анны.', cloze: 'weniger' } },
    { id: 'mat-a11-02-mindestens', icon: 'ArrowUpFromLine', de: 'mindestens', pos: 'adv', ru: 'как минимум, не меньше', example: { de: 'Du brauchst mindestens sechzig Punkte.', ru: 'Тебе нужно минимум шестьдесят баллов.', cloze: 'mindestens' } },
    { id: 'mat-a11-02-hoechstens', icon: 'ArrowDownToLine', de: 'höchstens', pos: 'adv', ru: 'максимум, не больше', example: { de: 'Der Test dauert höchstens eine Stunde.', ru: 'Тест длится максимум час.', cloze: 'höchstens' } },
    { id: 'mat-a11-02-maximal', icon: 'ArrowUp', de: 'maximal', pos: 'adj', ru: 'максимальный; максимум', example: { de: 'Maximal zehn Personen dürfen hinein.', ru: 'Внутрь можно максимум десяти людям.', cloze: 'Maximal' } },

    { id: 'mat-a11-02-minimal', icon: 'ArrowDown', de: 'minimal', pos: 'adj', ru: 'минимальный; минимум', example: { de: 'Der Unterschied ist minimal.', ru: 'Разница минимальная.', cloze: 'minimal' } },
    { id: 'mat-a11-02-unterschied', icon: 'ArrowLeftRight', de: 'Unterschied', pos: 'noun', article: 'der', plural: 'Unterschiede', ru: 'разница, отличие', example: { de: 'Der Unterschied ist drei.', ru: 'Разница — три.', cloze: 'Unterschied' } },
    { id: 'mat-a11-02-vergleich', icon: 'Scale', de: 'Vergleich', pos: 'noun', article: 'der', plural: 'Vergleiche', ru: 'сравнение', note: 'im Vergleich zu — по сравнению с.', example: { de: 'Der Vergleich ist einfach.', ru: 'Сравнение простое.', cloze: 'Vergleich' } },
    { id: 'mat-a11-02-groesse', icon: 'Ruler', de: 'Größe', pos: 'noun', article: 'die', plural: 'Größen', ru: 'размер; рост; величина', note: 'Welche Größe? — Какой размер? (одежда). В математике — величина.', example: { de: 'Die Größe ist wichtig.', ru: 'Размер важен.', cloze: 'Größe' } },
    { id: 'mat-a11-02-ordnen', icon: 'ArrowDownUp', de: 'ordnen', pos: 'verb', ru: 'упорядочивать, располагать по порядку', forms: 'er ordnet · hat geordnet', note: 'der Größe nach ordnen — расположить по величине.', example: { de: 'Ordne die Zahlen der Größe nach.', ru: 'Расположи числа по величине.', cloze: 'Ordne' } },
    { id: 'mat-a11-02-ordnung', icon: 'ListOrdered', de: 'Ordnung', pos: 'noun', article: 'die', plural: 'Ordnungen', ru: 'порядок', note: 'in der richtigen Ordnung — в правильном порядке. Ordnung muss sein! — Порядок прежде всего!', example: { de: 'Die Zahlen sind in der richtigen Ordnung.', ru: 'Числа в правильном порядке.', cloze: 'Ordnung' } },
    { id: 'mat-a11-02-gleichheitszeichen', icon: 'Equal', de: 'Gleichheitszeichen', pos: 'noun', article: 'das', plural: 'Gleichheitszeichen', ru: 'знак равенства (=)', parts: ['Gleichheits', 'zeichen'], example: { de: 'Nach dem Gleichheitszeichen kommt das Ergebnis.', ru: 'После знака равенства идёт результат.', cloze: 'Gleichheitszeichen' } },
    { id: 'mat-a11-02-zwischen', icon: 'Columns3', de: 'zwischen', pos: 'adv', ru: 'между', note: 'Предлог: zwischen drei und sieben — между тремя и семью.', example: { de: 'Fünf liegt zwischen drei und sieben.', ru: 'Пять лежит между тремя и семью.', cloze: 'zwischen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Wer hat mehr?',
      de: `Anna und Max vergleichen. Anna hat zwanzig Bücher. Max hat zwölf Bücher. Anna hat mehr Bücher als Max. Der Unterschied ist acht.

Max sagt: „Aber ich habe mehr Spiele!“ Er hat dreißig Spiele, Anna nur zwei.

Morgen hat Max einen Mathetest. Er braucht mindestens sechzig Punkte. Der Test dauert höchstens eine Stunde. Max ist nervös. Anna sagt: „Der Unterschied zwischen sechzig und siebzig ist minimal. Du schaffst das!“`,
      ru: `Анна и Макс сравнивают. У Анны двадцать книг. У Макса двенадцать книг. У Анны больше книг, чем у Макса. Разница — восемь.

Макс говорит: «Зато у меня больше игр!» У него тридцать игр, у Анны только две.

Завтра у Макса контрольная по математике. Ему нужно минимум шестьдесят баллов. Тест длится максимум час. Макс нервничает. Анна говорит: «Разница между шестьюдесятью и семьюдесятью минимальная. Ты справишься!»`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', vergleichen: 'сравнивают', hat: 'имеет, у него/неё', zwanzig: 'двадцать', bücher: 'книги', zwölf: 'двенадцать', als: 'чем', acht: 'восемь', sagt: 'говорит', aber: 'но, зато', habe: 'имею, у меня', spiele: 'игры', dreißig: 'тридцать', nur: 'только', zwei: 'два', morgen: 'завтра', mathetest: 'контрольная по математике', braucht: 'нужно, нуждается', sechzig: 'шестьдесят', punkte: 'баллы', test: 'тест', dauert: 'длится', stunde: 'час', nervös: 'нервничает', siebzig: 'семьдесят', schaffst: 'справишься', wer: 'кто', wie: 'как', viel: 'много', viele: 'много', was: 'что', vierzig: 'сорок', zehn: 'десять' },
      questions: [
        { q: 'Wer hat mehr Bücher?', ru: 'У кого больше книг?', options: ['Anna', 'Max', 'Beide gleich'], answer: 'Anna' },
        { q: 'Wie groß ist der Unterschied?', ru: 'Какая разница?', options: ['Acht', 'Zwölf', 'Zehn'], answer: 'Acht' },
        { q: 'Wie viele Punkte braucht Max mindestens?', ru: 'Сколько баллов Максу нужно минимум?', options: ['Sechzig', 'Siebzig', 'Vierzig'], answer: 'Sechzig' },
      ],
      translate: [
        { de: 'Anna hat mehr Bücher als Max.', ru: 'У Анны больше книг, чем у Макса.', wrongRu: ['У Макса больше книг, чем у Анны.', 'У Анны меньше книг, чем у Макса.'] },
        { de: 'Der Unterschied ist acht.', ru: 'Разница — восемь.', wrongRu: ['Сумма — восемь.', 'Разница — двенадцать.'] },
        { de: 'Der Test dauert höchstens eine Stunde.', ru: 'Тест длится максимум час.', wrongRu: ['Тест длится минимум час.', 'Тест длится два часа.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Größe nach',
      de: `In der Mathestunde schreibt die Lehrerin Zahlen an die Tafel: neun, zwei, fünfzehn, sieben. Sie sagt: „Ordnet die Zahlen der Größe nach!“

Max schreibt: zwei, sieben, neun, fünfzehn. Die Reihenfolge ist richtig. Zwei ist die kleinste Zahl, fünfzehn die größte.

Dann fragt die Lehrerin: „Welche Zahl liegt zwischen sieben und neun?“ Max sagt: „Acht!“ Sie schreibt: sieben plus eins, Gleichheitszeichen, acht.`,
      ru: `На уроке математики учительница пишет на доске числа: девять, два, пятнадцать, семь. Она говорит: «Расположите числа по величине!»

Макс пишет: два, семь, девять, пятнадцать. Порядок правильный. Два — самое маленькое число, пятнадцать — самое большое.

Потом учительница спрашивает: «Какое число лежит между семью и девятью?» Макс говорит: «Восемь!» Она пишет: семь плюс один, знак равенства, восемь.`,
      gloss: { schüler: 'ученики', max: 'Макс (имя)', in: 'на, в', mathestunde: 'урок математики', schreibt: 'пишет', lehrerin: 'учительница', zahlen: 'числа', an: 'на', tafel: 'доска', neun: 'девять', zwei: 'два', fünfzehn: 'пятнадцать', sieben: 'семь', sagt: 'говорит', ordnet: 'расположите', der: 'артикль', nach: '(der Größe nach) по величине', richtig: 'правильный', kleinste: 'самое маленькое', zahl: 'число', größte: 'самое большое', dann: 'потом', fragt: 'спрашивает', welche: 'какое', liegt: 'лежит, находится', acht: 'восемь', plus: 'плюс', eins: 'один', was: 'что', wie: 'как', wer: 'кто', zehn: 'десять', falsch: 'неправильный' },
      questions: [
        { q: 'Was sollen die Schüler machen?', ru: 'Что должны сделать ученики?', options: ['Die Zahlen der Größe nach ordnen', 'Die Zahlen addieren', 'Die Zahlen löschen'], answer: 'Die Zahlen der Größe nach ordnen' },
        { q: 'Welche Zahl ist die größte?', ru: 'Какое число самое большое?', options: ['Fünfzehn', 'Neun', 'Sieben'], answer: 'Fünfzehn' },
        { q: 'Welche Zahl liegt zwischen sieben und neun?', ru: 'Какое число между семью и девятью?', options: ['Acht', 'Zehn', 'Zwei'], answer: 'Acht' },
      ],
      translate: [
        { de: 'Ordnet die Zahlen der Größe nach!', ru: 'Расположите числа по величине!', wrongRu: ['Сложите числа!', 'Напишите числа на доске!'] },
        { de: 'Die Reihenfolge ist richtig.', ru: 'Порядок правильный.', wrongRu: ['Порядок неправильный.', 'Результат правильный.'] },
        { de: 'Acht liegt zwischen sieben und neun.', ru: 'Восемь лежит между семью и девятью.', wrongRu: ['Восемь больше девяти.', 'Семь лежит между восемью и девятью.'] },
      ],
    },
  ],
};
