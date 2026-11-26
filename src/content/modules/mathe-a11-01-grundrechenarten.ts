import type { Module } from '../types.ts';

// A1.1 mathe 01: the four operations — add, subtract, multiply, divide (lesson 0); sum, difference, product, quotient (lesson 1).

export const module: Module = {
  id: 'mathe-a11-01-grundrechenarten', sphere: 'mathe', level: 'A1.1',
  title: 'Die Grundrechenarten', subtitle: 'Сложить, вычесть, умножить, разделить: четыре действия по-немецки.',
  words: [
    { id: 'mat-a11-01-rechenart', icon: 'Calculator', de: 'Rechenart', pos: 'noun', article: 'die', plural: 'Rechenarten', ru: 'арифметическое действие', parts: ['Rechen', 'art'], note: 'die Grundrechenarten — четыре основных действия.', example: { de: 'Es gibt vier Rechenarten.', ru: 'Есть четыре арифметических действия.', cloze: 'Rechenarten' } },
    { id: 'mat-a11-01-addieren', icon: 'Plus', de: 'addieren', pos: 'verb', ru: 'складывать', forms: 'er addiert · hat addiert', note: 'Разговорно: zusammenzählen, plus rechnen.', example: { de: 'Wir addieren drei und vier.', ru: 'Мы складываем три и четыре.', cloze: 'addieren' } },
    { id: 'mat-a11-01-subtrahieren', icon: 'Minus', de: 'subtrahieren', pos: 'verb', ru: 'вычитать', forms: 'er subtrahiert · hat subtrahiert', note: 'Разговорно: abziehen.', example: { de: 'Subtrahiere zwei von zehn.', ru: 'Вычти два из десяти.', cloze: 'Subtrahiere' } },
    { id: 'mat-a11-01-multiplizieren', icon: 'X', de: 'multiplizieren', pos: 'verb', ru: 'умножать', forms: 'er multipliziert · hat multipliziert', note: 'Разговорно: malnehmen. 3 · 4 читается «drei mal vier».', example: { de: 'Wir multiplizieren fünf mit sechs.', ru: 'Мы умножаем пять на шесть.', cloze: 'multiplizieren' } },
    { id: 'mat-a11-01-dividieren', icon: 'Divide', de: 'dividieren', pos: 'verb', ru: 'делить', forms: 'er dividiert · hat dividiert', note: 'Разговорно: teilen. 12 : 3 читается «zwölf geteilt durch drei».', example: { de: 'Dividiere zwölf durch drei.', ru: 'Раздели двенадцать на три.', cloze: 'Dividiere' } },
    { id: 'mat-a11-01-addition', icon: 'Plus', de: 'Addition', pos: 'noun', article: 'die', plural: 'Additionen', ru: 'сложение', example: { de: 'Die Addition ist leicht.', ru: 'Сложение лёгкое.', cloze: 'Addition' } },
    { id: 'mat-a11-01-subtraktion', icon: 'Minus', de: 'Subtraktion', pos: 'noun', article: 'die', plural: 'Subtraktionen', ru: 'вычитание', example: { de: 'Bei der Subtraktion wird die Zahl kleiner.', ru: 'При вычитании число становится меньше.', cloze: 'Subtraktion' } },
    { id: 'mat-a11-01-multiplikation', icon: 'X', de: 'Multiplikation', pos: 'noun', article: 'die', plural: 'Multiplikationen', ru: 'умножение', example: { de: 'Die Multiplikation kommt vor der Addition.', ru: 'Умножение выполняется раньше сложения.', cloze: 'Multiplikation' } },

    { id: 'mat-a11-01-division', icon: 'Divide', de: 'Division', pos: 'noun', article: 'die', plural: 'Divisionen', ru: 'деление', note: 'Durch null darf man nicht dividieren!', example: { de: 'Die Division durch null geht nicht.', ru: 'Деление на ноль невозможно.', cloze: 'Division' } },
    { id: 'mat-a11-01-summand', icon: 'Plus', de: 'Summand', pos: 'noun', article: 'der', plural: 'Summanden', ru: 'слагаемое', note: 'Summand + Summand = Summe.', example: { de: 'Drei und vier sind die Summanden.', ru: 'Три и четыре — слагаемые.', cloze: 'Summanden' } },
    { id: 'mat-a11-01-differenz', icon: 'Minus', de: 'Differenz', pos: 'noun', article: 'die', plural: 'Differenzen', ru: 'разность', note: 'Также «разница»: die Differenz zwischen … und …', example: { de: 'Die Differenz von zehn und zwei ist acht.', ru: 'Разность десяти и двух равна восьми.', cloze: 'Differenz' } },
    { id: 'mat-a11-01-faktor', icon: 'X', de: 'Faktor', pos: 'noun', article: 'der', plural: 'Faktoren', ru: 'множитель', note: 'Faktor · Faktor = Produkt.', example: { de: 'Fünf und sechs sind die Faktoren.', ru: 'Пять и шесть — множители.', cloze: 'Faktoren' } },
    { id: 'mat-a11-01-produkt', icon: 'X', de: 'Produkt', pos: 'noun', article: 'das', plural: 'Produkte', ru: 'произведение; продукт', example: { de: 'Das Produkt von fünf und sechs ist dreißig.', ru: 'Произведение пяти и шести равно тридцати.', cloze: 'Produkt' } },
    { id: 'mat-a11-01-quotient', icon: 'Divide', de: 'Quotient', pos: 'noun', article: 'der', plural: 'Quotienten', ru: 'частное', note: 'Слабое склонение: den Quotienten.', example: { de: 'Der Quotient von zwölf und drei ist vier.', ru: 'Частное двенадцати и трёх равно четырём.', cloze: 'Quotient' } },
    { id: 'mat-a11-01-ergeben', icon: 'Equal', de: 'ergeben', pos: 'verb', ru: 'давать в результате, равняться', forms: 'es ergibt · hat ergeben', note: 'Drei plus vier ergibt sieben. Синоним: ist (gleich).', example: { de: 'Zwei mal drei ergibt sechs.', ru: 'Два умножить на три — шесть.', cloze: 'ergibt' } },
    { id: 'mat-a11-01-rechenzeichen', icon: 'Calculator', de: 'Rechenzeichen', pos: 'noun', article: 'das', plural: 'Rechenzeichen', ru: 'знак действия (+, −, ·, :)', parts: ['Rechen', 'zeichen'], note: 'В Австрии и Германии умножение — точка (·), деление — двоеточие (:).', example: { de: 'Welches Rechenzeichen fehlt?', ru: 'Какого знака не хватает?', cloze: 'Rechenzeichen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Vier Rechenarten',
      de: `Max ist siebzehn und geht in Wien in die Schule. Er lernt Mathe auf Deutsch. Heute lernt er die vier Rechenarten.

Addieren heißt plus rechnen: Drei plus vier ergibt sieben. Subtrahieren heißt minus rechnen: Zehn minus zwei ergibt acht.

Multiplizieren heißt mal rechnen. In Österreich schreibt man einen Punkt: Fünf mal sechs ergibt dreißig. Dividieren heißt teilen. Man schreibt einen Doppelpunkt: Zwölf geteilt durch drei ergibt vier.`,
      ru: `Максу семнадцать, он ходит в школу в Вене. Он учит математику на немецком. Сегодня он учит четыре арифметических действия.

Addieren значит «считать плюс»: три плюс четыре — семь. Subtrahieren значит «считать минус»: десять минус два — восемь.

Multiplizieren значит «умножать». В Австрии пишут точку: пять умножить на шесть — тридцать. Dividieren значит «делить». Пишут двоеточие: двенадцать разделить на три — четыре.`,
      gloss: { max: 'Макс (имя)', siebzehn: 'семнадцать', geht: '(geht in die Schule) ходит в школу', wien: 'Вена', schule: 'школа', lernt: 'учит', mathe: 'математика', auf: 'на', deutsch: 'немецкий (язык)', heute: 'сегодня', vier: 'четыре', heißt: 'значит', drei: 'три', sieben: 'семь', zehn: 'десять', zwei: 'два', acht: 'восемь', österreich: 'Австрия', schreibt: 'пишет, пишут', man: '(безличное) пишут', punkt: 'точка', fünf: 'пять', sechs: 'шесть', dreißig: 'тридцать', zwölf: 'двенадцать', doppelpunkt: 'двоеточие', durch: 'на (при делении); через', was: 'что', wie: 'как', viel: 'много', welches: 'какое', neun: 'девять', elf: 'одиннадцать', kreuz: 'крестик' },
      questions: [
        { q: 'Wie alt ist Max?', ru: 'Сколько лет Максу?', options: ['Siebzehn', 'Zwanzig', 'Zwölf'], answer: 'Siebzehn' },
        { q: 'Was ergibt zehn minus zwei?', ru: 'Сколько будет десять минус два?', options: ['Acht', 'Zwölf', 'Sieben'], answer: 'Acht' },
        { q: 'Welches Zeichen schreibt man für mal?', ru: 'Какой знак пишут для умножения?', options: ['Einen Punkt', 'Einen Doppelpunkt', 'Ein Kreuz'], answer: 'Einen Punkt' },
      ],
      translate: [
        { de: 'Drei plus vier ergibt sieben.', ru: 'Три плюс четыре — семь.', wrongRu: ['Три плюс четыре — восемь.', 'Три умножить на четыре — семь.'] },
        { de: 'Dividieren heißt teilen.', ru: 'Dividieren значит делить.', wrongRu: ['Dividieren значит умножать.', 'Addieren значит делить.'] },
        { de: 'Heute lernt er die vier Rechenarten.', ru: 'Сегодня он учит четыре арифметических действия.', wrongRu: ['Завтра он учит четыре действия.', 'Сегодня он учит дроби.'] },
      ],
    },
    {
      lesson: 1, title: 'Summe, Differenz, Produkt, Quotient',
      de: `Anna hilft Max. Sie sagt: „Jedes Ergebnis hat einen Namen. Bei der Addition heißt es Summe. Drei und vier sind die Summanden, sieben ist die Summe.“

„Bei der Subtraktion heißt das Ergebnis Differenz. Bei der Multiplikation heißt es Produkt, und die Zahlen sind die Faktoren. Bei der Division heißt es Quotient.“

Max fragt: „Und durch null?“ Anna lacht: „Die Division durch null geht nicht!“`,
      ru: `Анна помогает Максу. Она говорит: «У каждого результата есть название. При сложении это сумма. Три и четыре — слагаемые, семь — сумма».

«При вычитании результат называется разностью. При умножении — произведением, а числа — множители. При делении — частным».

Макс спрашивает: «А на ноль?» Анна смеётся: «На ноль делить нельзя!»`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', hilft: 'помогает', sagt: 'говорит', jedes: 'каждый', hat: 'имеет', einen: 'одно, какое-то', namen: 'название, имя', bei: 'при', heißt: 'называется', es: 'оно, это', drei: 'три', vier: 'четыре', sind: 'являются', sieben: 'семь', zahlen: 'числа', fragt: 'спрашивает', und: 'и, а', durch: 'на (при делении)', null: 'ноль', lacht: 'смеётся', geht: '(geht nicht) невозможно', nicht: 'не', was: 'что', wie: 'как', fünf: 'пять', acht: 'восемь' },
      questions: [
        { q: 'Wie heißt das Ergebnis bei der Addition?', ru: 'Как называется результат сложения?', options: ['Summe', 'Produkt', 'Differenz'], answer: 'Summe' },
        { q: 'Wie heißt das Ergebnis bei der Division?', ru: 'Как называется результат деления?', options: ['Quotient', 'Faktor', 'Summe'], answer: 'Quotient' },
        { q: 'Was geht nicht?', ru: 'Что невозможно?', options: ['Die Division durch null', 'Die Addition', 'Plus rechnen'], answer: 'Die Division durch null' },
      ],
      translate: [
        { de: 'Sieben ist die Summe.', ru: 'Семь — это сумма.', wrongRu: ['Семь — это произведение.', 'Семь — это слагаемое.'] },
        { de: 'Die Zahlen sind die Faktoren.', ru: 'Числа — это множители.', wrongRu: ['Числа — это слагаемые.', 'Числа — это результаты.'] },
        { de: 'Die Division durch null geht nicht.', ru: 'На ноль делить нельзя.', wrongRu: ['На ноль делить можно.', 'Умножение на ноль невозможно.'] },
      ],
    },
  ],
};
