import type { Module } from '../types.ts';

// A1.1 mathe 06: saying numbers — hundreds, thousands, the German number twist (lesson 0); addresses, postcode, phone number on the phone (lesson 1).

export const module: Module = {
  id: 'mathe-a11-06-zahlen-sprechen', sphere: 'mathe', level: 'A1.1',
  title: 'Zahlen sprechen', subtitle: 'Сотни, тысячи, «einundzwanzig»: читаем числа вслух, адрес и телефон.',
  words: [
    { id: 'mat-a11-06-hundert', icon: 'Hash', de: 'hundert', pos: 'adj', ru: 'сто', note: '100 — (ein)hundert, 200 — zweihundert, 365 — dreihundertfünfundsechzig.', example: { de: 'Das Buch hat hundert Seiten.', ru: 'В книге сто страниц.', cloze: 'hundert' } },
    { id: 'mat-a11-06-tausend', icon: 'Hash', de: 'tausend', pos: 'adj', ru: 'тысяча', note: '2026 — zweitausendsechsundzwanzig. Тысячи отделяют точкой: 1.000.', example: { de: 'Tausend Meter sind ein Kilometer.', ru: 'Тысяча метров — это километр.', cloze: 'Tausend' } },
    { id: 'mat-a11-06-zahlwort', icon: 'Type', de: 'Zahlwort', pos: 'noun', article: 'das', plural: 'Zahlwörter', ru: 'числительное (число словами)', parts: ['Zahl', 'wort'], example: { de: 'Schreib die Zahl als Zahlwort.', ru: 'Напиши число словами.', cloze: 'Zahlwort' } },
    { id: 'mat-a11-06-zahlendreher', icon: 'Repeat', de: 'Zahlendreher', pos: 'noun', article: 'der', plural: 'Zahlendreher', ru: 'перестановка цифр (ошибка)', parts: ['Zahlen', 'dreher'], note: 'Типичная ошибка из-за «einundzwanzig»: 21 говорят как «один-и-двадцать», и пишут 12.', example: { de: 'Achtung, ein Zahlendreher: Nicht 12, sondern 21!', ru: 'Внимание, цифры перепутаны: не 12, а 21!', cloze: 'Zahlendreher' } },
    { id: 'mat-a11-06-aussprechen', icon: 'Volume2', de: 'aussprechen', pos: 'verb', ru: 'произносить', forms: 'er spricht aus · hat ausgesprochen', example: { de: 'Wie spricht man diese Zahl aus?', ru: 'Как произносится это число?', cloze: 'spricht' } },
    { id: 'mat-a11-06-vorlesen', icon: 'BookOpen', de: 'vorlesen', pos: 'verb', ru: 'зачитывать вслух', forms: 'er liest vor · hat vorgelesen', example: { de: 'Lies bitte die Zahlen vor.', ru: 'Зачитай, пожалуйста, числа.', cloze: 'Lies' } },
    { id: 'mat-a11-06-wiederholen', icon: 'Repeat', de: 'wiederholen', pos: 'verb', ru: 'повторять', forms: 'er wiederholt · hat wiederholt', note: 'Können Sie das bitte wiederholen? — Повторите, пожалуйста.', example: { de: 'Können Sie das bitte wiederholen?', ru: 'Вы можете это повторить?', cloze: 'wiederholen' } },
    { id: 'mat-a11-06-deutlich', icon: 'Megaphone', de: 'deutlich', pos: 'adj', ru: 'чётко, ясно', example: { de: 'Bitte sprechen Sie langsam und deutlich.', ru: 'Пожалуйста, говорите медленно и чётко.', cloze: 'deutlich' } },

    { id: 'mat-a11-06-nummer', icon: 'Hash', de: 'Nummer', pos: 'noun', article: 'die', plural: 'Nummern', ru: 'номер', note: 'die Nummer — номер (телефона, дома), die Zahl — число.', example: { de: 'Welche Nummer hat der Bus?', ru: 'Какой номер у автобуса?', cloze: 'Nummer' } },
    { id: 'mat-a11-06-hausnummer', icon: 'House', de: 'Hausnummer', pos: 'noun', article: 'die', plural: 'Hausnummern', ru: 'номер дома', parts: ['Haus', 'nummer'], example: { de: 'Die Hausnummer ist dreiundzwanzig.', ru: 'Номер дома — двадцать три.', cloze: 'Hausnummer' } },
    { id: 'mat-a11-06-stiege', icon: 'Footprints', de: 'Stiege', pos: 'noun', article: 'die', plural: 'Stiegen', ru: 'подъезд, лестница (австр.)', note: 'Венский адрес: Gasse 23, Stiege 2, Tür 14 — дом 23, подъезд 2, квартира 14.', example: { de: 'Anna wohnt auf Stiege zwei.', ru: 'Анна живёт во втором подъезде.', cloze: 'Stiege' } },
    { id: 'mat-a11-06-postleitzahl', icon: 'Mail', de: 'Postleitzahl', pos: 'noun', article: 'die', plural: 'Postleitzahlen', ru: 'почтовый индекс', parts: ['Post', 'leit', 'zahl'], note: 'Сокращение: PLZ. В Вене: 1040 — четвёртый район (цифры 2–3 = номер района).', example: { de: 'Die Postleitzahl ist zehn-vierzig.', ru: 'Индекс — тысяча сорок.', cloze: 'Postleitzahl' } },
    { id: 'mat-a11-06-telefonnummer', icon: 'Phone', de: 'Telefonnummer', pos: 'noun', article: 'die', plural: 'Telefonnummern', ru: 'номер телефона', parts: ['Telefon', 'nummer'], example: { de: 'Wie ist deine Telefonnummer?', ru: 'Какой у тебя номер телефона?', cloze: 'Telefonnummer' } },
    { id: 'mat-a11-06-vorwahl', icon: 'Phone', de: 'Vorwahl', pos: 'noun', article: 'die', plural: 'Vorwahlen', ru: 'код (телефонный)', parts: ['Vor', 'wahl'], note: 'Österreich: +43, Wien: 01, Ukraine: +380.', example: { de: 'Die Vorwahl von Österreich ist plus dreiundvierzig.', ru: 'Код Австрии — плюс сорок три.', cloze: 'Vorwahl' } },
    { id: 'mat-a11-06-jahreszahl', icon: 'Calendar', de: 'Jahreszahl', pos: 'noun', article: 'die', plural: 'Jahreszahlen', ru: 'год (числом), дата года', parts: ['Jahres', 'zahl'], note: '1995 читается «neunzehnhundertfünfundneunzig», а 2026 — «zweitausendsechsundzwanzig».', example: { de: 'Lies die Jahreszahl vor!', ru: 'Прочитай год вслух!', cloze: 'Jahreszahl' } },
    { id: 'mat-a11-06-zwo', icon: 'Phone', de: 'zwo', pos: 'adj', ru: 'два (по телефону)', note: 'Вместо zwei говорят zwo, чтобы не спутать с drei.', example: { de: 'Meine Nummer endet mit zwo.', ru: 'Мой номер заканчивается на два.', cloze: 'zwo' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Einundzwanzig',
      de: `Max liest Zahlen vor. Hundert ist leicht. Tausend auch. Aber einundzwanzig ist komisch: Man sagt zuerst die Eins, dann die Zwanzig.

Max schreibt zwölf, aber die Lehrerin hat einundzwanzig gesagt. Das ist ein Zahlendreher! Die Lehrerin sagt: „Hör genau zu. Erst die Einer, dann die Zehner.“

Dann liest Max eine Jahreszahl: neunzehnhundertfünfundneunzig. Das ist das Geburtsjahr von seiner Mutter. Und dieses Jahr ist zweitausendsechsundzwanzig.`,
      ru: `Макс зачитывает числа. Сто — легко. Тысяча тоже. Но двадцать один — странное: сначала говорят «один», потом «двадцать».

Макс пишет двенадцать, а учительница сказала двадцать один. Это перестановка цифр! Учительница говорит: «Слушай внимательно. Сначала единицы, потом десятки».

Потом Макс читает год: тысяча девятьсот девяносто пятый. Это год рождения его мамы. А этот год — две тысячи двадцать шестой.`,
      gloss: { hunderter: 'сотни (разряд)', max: 'Макс (имя)', liest: '(liest vor) зачитывает', zahlen: 'числа', vor: '(vorlesen) зачитывать', ist: 'есть', leicht: 'лёгкий', auch: 'тоже', aber: 'но', einundzwanzig: 'двадцать один', komisch: 'странный', man: '(безличное) говорят', sagt: 'говорит', zuerst: 'сначала', eins: 'один, единица', dann: 'потом', zwanzig: 'двадцать', schreibt: 'пишет', zwölf: 'двенадцать', lehrerin: 'учительница', hat: '(вспом. глагол)', gesagt: 'сказала', hör: '(hör zu) слушай', genau: 'внимательно, точно', zu: '(zuhören) слушать', erst: 'сначала', einer: 'единицы', zehner: 'десятки', eine: 'один, какой-то', neunzehnhundertfünfundneunzig: 'тысяча девятьсот девяносто пять', geburtsjahr: 'год рождения', von: 'от, (чей-то)', seiner: 'его', mutter: 'мать', dieses: 'этот', jahr: 'год', zweitausendsechsundzwanzig: 'две тысячи двадцать шесть', was: 'что', wie: 'как', welche: 'какое', wer: 'кто', einundzwanzigste: 'двадцать первый', zehn: 'десять' },
      questions: [
        { q: 'Was hat die Lehrerin gesagt?', ru: 'Что сказала учительница?', options: ['Einundzwanzig', 'Zwölf', 'Hundert'], answer: 'Einundzwanzig' },
        { q: 'Was schreibt Max?', ru: 'Что пишет Макс?', options: ['Zwölf', 'Einundzwanzig', 'Zwanzig'], answer: 'Zwölf' },
        { q: 'Was sagt man zuerst bei einundzwanzig?', ru: 'Что говорят сначала в «einundzwanzig»?', options: ['Die Einer', 'Die Zehner', 'Die Hunderter'], answer: 'Die Einer' },
      ],
      translate: [
        { de: 'Das ist ein Zahlendreher.', ru: 'Это перестановка цифр.', wrongRu: ['Это правильное число.', 'Это год рождения.'] },
        { de: 'Erst die Einer, dann die Zehner.', ru: 'Сначала единицы, потом десятки.', wrongRu: ['Сначала десятки, потом единицы.', 'Сначала сотни, потом тысячи.'] },
        { de: 'Max liest die Zahlen vor.', ru: 'Макс зачитывает числа.', wrongRu: ['Макс пишет числа.', 'Анна зачитывает числа.'] },
      ],
    },
    {
      lesson: 1, title: 'Am Telefon',
      de: `Anna bestellt einen Internetanschluss. Am Telefon fragt der Mann: „Wie ist Ihre Adresse?“ Anna sagt: „Mühlgasse dreiundzwanzig, Stiege zwei, Tür vierzehn. Die Postleitzahl ist zehn-vierzig.“

Der Mann fragt: „Und Ihre Telefonnummer?“ Anna sagt: „Null-sechs-sechs-vier, drei-eins-fünf, zwo-zwo-acht.“ Sie sagt „zwo“, nicht „zwei“. So hört man den Unterschied zu „drei“.

Der Mann sagt: „Können Sie das bitte wiederholen?“ Anna spricht die Nummer langsam und deutlich aus.`,
      ru: `Анна заказывает подключение интернета. По телефону мужчина спрашивает: «Какой у вас адрес?» Анна говорит: «Мюльгассе двадцать три, подъезд два, квартира четырнадцать. Индекс — тысяча сорок».

Мужчина спрашивает: «А ваш номер телефона?» Анна говорит: «Ноль-шесть-шесть-четыре, три-один-пять, два-два-восемь». Она говорит «zwo», а не «zwei». Так слышна разница с «drei».

Мужчина говорит: «Повторите, пожалуйста». Анна произносит номер медленно и чётко.`,
      gloss: { 'zehn-vierzig': 'тысяча сорок (10-40)', 'null-sechs-sechs-vier': 'ноль-шесть-шесть-четыре', 'drei-eins-fünf': 'три-один-пять', 'zwo-zwo-acht': 'два-два-восемь', anna: 'Анна (имя)', bestellt: 'заказывает', internetanschluss: 'подключение интернета', am: 'по, у (an + dem)', telefon: 'телефон', fragt: 'спрашивает', mann: 'мужчина', wie: 'как, какой', ihre: 'ваш', adresse: 'адрес', sagt: 'говорит', mühlgasse: 'Мюльгассе (улица)', dreiundzwanzig: 'двадцать три', zwei: 'два', tür: 'дверь; (в адресе) квартира', vierzehn: 'четырнадцать', zehn: 'десять', vierzig: 'сорок', und: 'и, а', null: 'ноль', sechs: 'шесть', vier: 'четыре', drei: 'три', eins: 'один', fünf: 'пять', acht: 'восемь', nicht: 'не', so: 'так', hört: 'слышит, слышно', man: '(безличное)', unterschied: 'разница', zu: 'с, к', können: 'можете', sie: 'вы; она', das: 'это', bitte: 'пожалуйста', spricht: '(spricht aus) произносит', langsam: 'медленно', aus: '(aussprechen) произносить', was: 'что', welche: 'какой', wo: 'где', schnell: 'быстро', laut: 'громко' },
      questions: [
        { q: 'Was ist die Hausnummer?', ru: 'Какой номер дома?', options: ['Dreiundzwanzig', 'Vierzehn', 'Zwei'], answer: 'Dreiundzwanzig' },
        { q: 'Warum sagt Anna „zwo“?', ru: 'Почему Анна говорит «zwo»?', options: ['So hört man den Unterschied zu „drei“.', 'Das ist schneller.', 'Das ist ihre Postleitzahl.'], answer: 'So hört man den Unterschied zu „drei“.' },
        { q: 'Wie spricht Anna die Nummer am Ende aus?', ru: 'Как Анна произносит номер в конце?', options: ['Langsam und deutlich', 'Schnell', 'Laut'], answer: 'Langsam und deutlich' },
      ],
      translate: [
        { de: 'Wie ist Ihre Adresse?', ru: 'Какой у вас адрес?', wrongRu: ['Какой у вас номер телефона?', 'Как вас зовут?'] },
        { de: 'Die Postleitzahl ist zehn-vierzig.', ru: 'Индекс — тысяча сорок.', wrongRu: ['Номер дома — тысяча сорок.', 'Индекс — сорок.'] },
        { de: 'Können Sie das bitte wiederholen?', ru: 'Вы можете это повторить?', wrongRu: ['Вы можете это записать?', 'Вы можете говорить быстрее?'] },
      ],
    },
  ],
};
