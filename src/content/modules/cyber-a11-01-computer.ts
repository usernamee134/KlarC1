import type { Module } from '../types.ts';

// A1.1 cyber 01: the computer — screen, keyboard, mouse (lesson 0); cables, printer, camera and microphone (lesson 1).

export const module: Module = {
  id: 'cyber-a11-01-computer', sphere: 'cyber', level: 'A1.1',
  title: 'Der Computer', subtitle: 'Экран, клавиатура, мышь, кабель: из чего состоит компьютер.',
  words: [
    { id: 'cyb-a11-01-computer', icon: 'Monitor', imageQuery: 'desktop computer', de: 'Computer', pos: 'noun', article: 'der', plural: 'Computer', ru: 'компьютер', note: 'Разговорно также der PC или der Rechner.', example: { de: 'Der Computer ist neu.', ru: 'Компьютер новый.', cloze: 'Computer' } },
    { id: 'cyb-a11-01-bildschirm', icon: 'Monitor', imageQuery: 'computer screen', de: 'Bildschirm', pos: 'noun', article: 'der', plural: 'Bildschirme', ru: 'экран, монитор', parts: ['Bild', 'schirm'], example: { de: 'Der Bildschirm ist sehr groß.', ru: 'Экран очень большой.', cloze: 'Bildschirm' } },
    { id: 'cyb-a11-01-tastatur', icon: 'Keyboard', imageQuery: 'computer keyboard', de: 'Tastatur', pos: 'noun', article: 'die', plural: 'Tastaturen', ru: 'клавиатура', note: 'Немецкая раскладка — QWERTZ: Z и Y поменяны местами!', example: { de: 'Die Tastatur ist deutsch.', ru: 'Клавиатура немецкая.', cloze: 'Tastatur' } },
    { id: 'cyb-a11-01-maus', icon: 'Mouse', imageQuery: 'computer mouse', de: 'Maus', pos: 'noun', article: 'die', plural: 'Mäuse', ru: 'мышь', note: 'Мн. ч. die Mäuse — и для зверьков, и для компьютерных мышей.', example: { de: 'Die Maus ist kaputt.', ru: 'Мышь сломана.', cloze: 'Maus' } },
    { id: 'cyb-a11-01-schreibtisch', icon: 'Table', imageQuery: 'desk with computer', de: 'Schreibtisch', pos: 'noun', article: 'der', plural: 'Schreibtische', ru: 'письменный стол', parts: ['Schreib', 'tisch'], example: { de: 'Der Computer steht auf dem Schreibtisch.', ru: 'Компьютер стоит на письменном столе.', cloze: 'Schreibtisch' } },
    { id: 'cyb-a11-01-tablet', icon: 'Tablet', imageQuery: 'tablet computer', de: 'Tablet', pos: 'noun', article: 'das', plural: 'Tablets', ru: 'планшет', example: { de: 'Max liest auf dem Tablet.', ru: 'Макс читает на планшете.', cloze: 'Tablet' } },
    { id: 'cyb-a11-01-lautsprecher', icon: 'Speaker', imageQuery: 'computer speakers', de: 'Lautsprecher', pos: 'noun', article: 'der', plural: 'Lautsprecher', ru: 'динамик, колонка', parts: ['Laut', 'sprecher'], example: { de: 'Die Lautsprecher sind zu laut.', ru: 'Колонки слишком громкие.', cloze: 'Lautsprecher' } },
    { id: 'cyb-a11-01-laut', icon: 'Volume2', de: 'laut', pos: 'adj', ru: 'громкий', example: { de: 'Die Musik ist laut.', ru: 'Музыка громкая.', cloze: 'laut' } },

    { id: 'cyb-a11-01-leise', icon: 'Volume1', de: 'leise', pos: 'adj', ru: 'тихий', note: 'Bitte leise! — Пожалуйста, потише!', example: { de: 'Bitte mach die Musik leise.', ru: 'Пожалуйста, сделай музыку тише.', cloze: 'leise' } },
    { id: 'cyb-a11-01-kabel', icon: 'Cable', imageQuery: 'computer cable', de: 'Kabel', pos: 'noun', article: 'das', plural: 'Kabel', ru: 'кабель, провод', example: { de: 'Wo ist das Kabel?', ru: 'Где кабель?', cloze: 'Kabel' } },
    { id: 'cyb-a11-01-steckdose', icon: 'PlugZap', imageQuery: 'power socket', de: 'Steckdose', pos: 'noun', article: 'die', plural: 'Steckdosen', ru: 'розетка', parts: ['Steck', 'dose'], example: { de: 'Die Steckdose ist unter dem Tisch.', ru: 'Розетка под столом.', cloze: 'Steckdose' } },
    { id: 'cyb-a11-01-strom', icon: 'Zap', de: 'Strom', pos: 'noun', article: 'der', ru: 'электричество, ток', note: 'Kein Strom! — Нет света / электричества!', example: { de: 'Der Computer braucht Strom.', ru: 'Компьютеру нужно электричество.', cloze: 'Strom' } },
    { id: 'cyb-a11-01-drucker', icon: 'Printer', imageQuery: 'printer', de: 'Drucker', pos: 'noun', article: 'der', plural: 'Drucker', ru: 'принтер', example: { de: 'Der Drucker hat kein Papier.', ru: 'В принтере нет бумаги.', cloze: 'Drucker' } },
    { id: 'cyb-a11-01-drucken', icon: 'Printer', de: 'drucken', pos: 'verb', ru: 'печатать (на принтере)', forms: 'er druckt · hat gedruckt', example: { de: 'Anna druckt ein Dokument.', ru: 'Анна печатает документ.', cloze: 'druckt' } },
    { id: 'cyb-a11-01-kamera', icon: 'Camera', imageQuery: 'webcam', de: 'Kamera', pos: 'noun', article: 'die', plural: 'Kameras', ru: 'камера', example: { de: 'Der Laptop hat eine Kamera.', ru: 'У ноутбука есть камера.', cloze: 'Kamera' } },
    { id: 'cyb-a11-01-mikrofon', icon: 'Mic', imageQuery: 'microphone', de: 'Mikrofon', pos: 'noun', article: 'das', plural: 'Mikrofone', ru: 'микрофон', example: { de: 'Das Mikrofon ist aus.', ru: 'Микрофон выключен.', cloze: 'Mikrofon' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Annas Computer',
      de: `Anna studiert in Wien. Sie hat einen neuen Computer. Der Computer steht auf dem Schreibtisch. Der Bildschirm ist groß.

Die Tastatur ist deutsch. Das Z ist hier, und das Y ist dort. Anna sagt: „Oh! Das ist komisch.“ Die Maus ist klein und schwarz.

Max, ihr Bruder, hat keinen Computer. Er hat ein Tablet. Er liest auf dem Tablet.`,
      ru: `Анна учится в Вене. У неё новый компьютер. Компьютер стоит на письменном столе. Экран большой.

Клавиатура немецкая. Z здесь, а Y там. Анна говорит: «Ой! Это странно». Мышь маленькая и чёрная.

У Макса, её брата, нет компьютера. У него планшет. Он читает на планшете.`,
      gloss: { anna: 'Анна (имя)', annas: 'Анны (чей?)', max: 'Макс (имя)', studiert: 'учится (в вузе)', wien: 'Вена', hat: 'имеет, у неё есть', neuen: 'новый', steht: 'стоит', groß: 'большой', deutsch: 'немецкий', z: 'буква Z', y: 'буква Y', hier: 'здесь', dort: 'там', sagt: 'говорит', oh: 'ой', komisch: 'странно', klein: 'маленький', schwarz: 'чёрный', ihr: 'её', bruder: 'брат', keinen: 'никакого, не', liest: 'читает', wo: 'где', was: 'что', wer: 'кто', wie: 'как, какой', weiß: 'белый' },
      questions: [
        { q: 'Wo steht der Computer?', ru: 'Где стоит компьютер?', options: ['Auf dem Schreibtisch', 'In der Küche', 'Bei Max'], answer: 'Auf dem Schreibtisch' },
        { q: 'Wie ist die Maus?', ru: 'Какая мышь?', options: ['Klein und schwarz', 'Groß und weiß', 'Kaputt'], answer: 'Klein und schwarz' },
        { q: 'Was hat Max?', ru: 'Что есть у Макса?', options: ['Ein Tablet', 'Einen Computer', 'Einen Drucker'], answer: 'Ein Tablet' },
      ],
      translate: [
        { de: 'Der Bildschirm ist groß.', ru: 'Экран большой.', wrongRu: ['Экран маленький.', 'Компьютер большой.'] },
        { de: 'Die Tastatur ist deutsch.', ru: 'Клавиатура немецкая.', wrongRu: ['Клавиатура новая.', 'Мышь немецкая.'] },
        { de: 'Er liest auf dem Tablet.', ru: 'Он читает на планшете.', wrongRu: ['Он пишет на планшете.', 'Она читает на планшете.'] },
      ],
    },
    {
      lesson: 1, title: 'Kein Strom?',
      de: `Anna möchte ein Dokument drucken. Aber der Drucker druckt nicht. Anna sagt: „Hat der Drucker keinen Strom?“

Sie sucht das Kabel. Das Kabel ist da, aber nicht in der Steckdose. Jetzt druckt der Drucker.

Am Abend hat Anna einen Videoanruf. Die Kamera ist an. Aber das Mikrofon ist aus! Max ruft: „Anna, das Mikrofon!“ Und die Lautsprecher sind sehr laut. Anna macht sie leise.`,
      ru: `Анна хочет распечатать документ. Но принтер не печатает. Анна говорит: «У принтера нет электричества?»

Она ищет кабель. Кабель на месте, но не в розетке. Теперь принтер печатает.

Вечером у Анны видеозвонок. Камера включена. Но микрофон выключен! Макс кричит: «Анна, микрофон!» А колонки очень громкие. Анна делает их тише.`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', möchte: 'хочет', dokument: 'документ', aber: 'но', nicht: 'не', sagt: 'говорит', hat: 'имеет', keinen: 'никакого, нет', sucht: 'ищет', da: 'здесь, на месте', jetzt: 'теперь', am: 'в (an + dem)', abend: 'вечер', videoanruf: 'видеозвонок', an: 'включён(а)', aus: 'выключен(о)', ruft: 'кричит, зовёт', sind: 'есть, являются', sehr: 'очень', macht: 'делает', sie: 'их; она', was: 'что', wo: 'где', wie: 'как, какой', papier: 'бумага', kaputt: 'сломан(а)' },
      questions: [
        { q: 'Was möchte Anna drucken?', ru: 'Что Анна хочет распечатать?', options: ['Ein Dokument', 'Ein Foto', 'Eine E-Mail'], answer: 'Ein Dokument' },
        { q: 'Wo ist das Kabel nicht?', ru: 'Где нет кабеля?', options: ['In der Steckdose', 'Auf dem Tisch', 'Im Drucker'], answer: 'In der Steckdose' },
        { q: 'Was ist aus?', ru: 'Что выключено?', options: ['Das Mikrofon', 'Die Kamera', 'Der Drucker'], answer: 'Das Mikrofon' },
      ],
      translate: [
        { de: 'Der Drucker druckt nicht.', ru: 'Принтер не печатает.', wrongRu: ['Принтер печатает.', 'Компьютер не работает.'] },
        { de: 'Das Mikrofon ist aus.', ru: 'Микрофон выключен.', wrongRu: ['Микрофон включён.', 'Камера выключена.'] },
        { de: 'Die Lautsprecher sind sehr laut.', ru: 'Колонки очень громкие.', wrongRu: ['Колонки очень тихие.', 'Музыка очень громкая.'] },
      ],
    },
  ],
};
