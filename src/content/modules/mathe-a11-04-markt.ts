import type { Module } from '../types.ts';

// A1.1 mathe 04: at the Naschmarkt — kilo, deka, price per kilo (lesson 0); the shopping list, adding up at the till (lesson 1).

export const module: Module = {
  id: 'mathe-a11-04-markt', sphere: 'mathe', level: 'A1.1',
  title: 'Am Naschmarkt', subtitle: 'Кило, дека, цена за килограмм: считаем на венском рынке.',
  words: [
    { id: 'mat-a11-04-markt', icon: 'Store', imageQuery: 'vienna naschmarkt', de: 'Markt', pos: 'noun', article: 'der', plural: 'Märkte', ru: 'рынок', note: 'Der Naschmarkt — самый известный рынок Вены.', example: { de: 'Am Samstag gehen wir auf den Markt.', ru: 'В субботу мы идём на рынок.', cloze: 'Markt' } },
    { id: 'mat-a11-04-stand', icon: 'Store', de: 'Stand', pos: 'noun', article: 'der', plural: 'Stände', ru: 'прилавок, ларёк', note: 'der Marktstand — прилавок на рынке.', example: { de: 'Der Stand hat frisches Obst.', ru: 'На прилавке свежие фрукты.', cloze: 'Stand' } },
    { id: 'mat-a11-04-euro', icon: 'Euro', de: 'Euro', pos: 'noun', article: 'der', plural: 'Euro', ru: 'евро', note: 'После числа без -s: drei Euro. 2,50 € — zwei Euro fünfzig.', example: { de: 'Das kostet drei Euro.', ru: 'Это стоит три евро.', cloze: 'Euro' } },
    { id: 'mat-a11-04-cent', icon: 'Coins', de: 'Cent', pos: 'noun', article: 'der', plural: 'Cent', ru: 'цент', note: 'Ein Euro hat hundert Cent.', example: { de: 'Ein Euro hat hundert Cent.', ru: 'В евро сто центов.', cloze: 'Cent' } },
    { id: 'mat-a11-04-preis', icon: 'Tag', de: 'Preis', pos: 'noun', article: 'der', plural: 'Preise', ru: 'цена', note: 'der Kilopreis — цена за килограмм.', example: { de: 'Der Preis steht auf dem Schild.', ru: 'Цена написана на табличке.', cloze: 'Preis' } },
    { id: 'mat-a11-04-kilo', icon: 'Weight', de: 'Kilo', pos: 'noun', article: 'das', plural: 'Kilo', ru: 'килограмм, кило', note: 'Сокращение от das Kilogramm. После числа: zwei Kilo.', example: { de: 'Ein Kilo Äpfel kostet zwei Euro.', ru: 'Килограмм яблок стоит два евро.', cloze: 'Kilo' } },
    { id: 'mat-a11-04-deka', icon: 'Weight', de: 'Deka', pos: 'noun', article: 'das', plural: 'Deka', ru: 'дека (10 грамм, австр.)', note: 'Только в Австрии! 10 dag = 100 g. «Zwanzig Deka Käse» = 200 г сыра.', example: { de: 'Zwanzig Deka Käse, bitte.', ru: 'Двести грамм сыра, пожалуйста.', cloze: 'Deka' } },
    { id: 'mat-a11-04-paradeiser', icon: 'Cherry', imageQuery: 'tomatoes market', de: 'Paradeiser', pos: 'noun', article: 'der', plural: 'Paradeiser', ru: 'помидор (австр.)', note: 'В Германии — die Tomate.', example: { de: 'Die Paradeiser sind heute billig.', ru: 'Помидоры сегодня дешёвые.', cloze: 'Paradeiser' } },

    { id: 'mat-a11-04-erdapfel', icon: 'Bean', imageQuery: 'potatoes', de: 'Erdapfel', pos: 'noun', article: 'der', plural: 'Erdäpfel', ru: 'картофель (австр.)', parts: ['Erd', 'apfel'], note: 'В Германии — die Kartoffel.', example: { de: 'Zwei Kilo Erdäpfel, bitte.', ru: 'Два килограмма картошки, пожалуйста.', cloze: 'Erdäpfel' } },
    { id: 'mat-a11-04-obst', icon: 'Apple', imageQuery: 'fruit market stall', de: 'Obst', pos: 'noun', article: 'das', ru: 'фрукты', note: 'В немецком единственное число: das Obst ist frisch.', example: { de: 'Das Obst ist frisch.', ru: 'Фрукты свежие.', cloze: 'Obst' } },
    { id: 'mat-a11-04-gemuese', icon: 'Carrot', imageQuery: 'vegetables market', de: 'Gemüse', pos: 'noun', article: 'das', ru: 'овощи', example: { de: 'Anna kauft Gemüse.', ru: 'Анна покупает овощи.', cloze: 'Gemüse' } },
    { id: 'mat-a11-04-packung', icon: 'Package', de: 'Packung', pos: 'noun', article: 'die', plural: 'Packungen', ru: 'упаковка, пачка', example: { de: 'Eine Packung Reis kostet einen Euro.', ru: 'Пачка риса стоит один евро.', cloze: 'Packung' } },
    { id: 'mat-a11-04-einkaufsliste', icon: 'ListChecks', de: 'Einkaufsliste', pos: 'noun', article: 'die', plural: 'Einkaufslisten', ru: 'список покупок', parts: ['Einkaufs', 'liste'], example: { de: 'Die Einkaufsliste ist im Handy.', ru: 'Список покупок в телефоне.', cloze: 'Einkaufsliste' } },
    { id: 'mat-a11-04-kassa', icon: 'Calculator', de: 'Kassa', pos: 'noun', article: 'die', plural: 'Kassen', ru: 'касса (австр.)', note: 'В Австрии die Kassa, в Германии die Kasse.', example: { de: 'An der Kassa zahlt Anna mit Karte.', ru: 'На кассе Анна платит картой.', cloze: 'Kassa' } },
    { id: 'mat-a11-04-rechnung', icon: 'Receipt', de: 'Rechnung', pos: 'noun', article: 'die', plural: 'Rechnungen', ru: 'счёт; вычисление', note: 'Два значения: счёт (в ресторане) и расчёт. Die Rechnung stimmt. — Расчёт верный.', example: { de: 'Max macht die Rechnung im Kopf.', ru: 'Макс считает в уме.', cloze: 'Rechnung' } },
    { id: 'mat-a11-04-angebot', icon: 'BadgePercent', de: 'Angebot', pos: 'noun', article: 'das', plural: 'Angebote', ru: 'предложение; акция', note: 'im Angebot — по акции.', example: { de: 'Die Erdäpfel sind im Angebot.', ru: 'Картофель по акции.', cloze: 'Angebot' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Kilo und Deka',
      de: `Am Samstag gehen Anna und Max auf den Naschmarkt. Dort gibt es viele Stände mit Obst und Gemüse.

Ein Kilo Paradeiser kostet drei Euro. Die Erdäpfel sind im Angebot: ein Kilo für einen Euro zwanzig. Max sagt: „Paradeiser? Erdäpfel? Das sind doch Tomaten und Kartoffeln!“ Anna lacht: „Wir sind in Österreich.“

Dann kauft Anna Käse. Sie sagt: „Zwanzig Deka, bitte.“ Zwanzig Deka sind zweihundert Gramm.`,
      ru: `В субботу Анна и Макс идут на Нашмаркт. Там много прилавков с фруктами и овощами.

Килограмм помидоров стоит три евро. Картофель по акции: килограмм за один евро двадцать. Макс говорит: «Paradeiser? Erdäpfel? Это же помидоры и картошка!» Анна смеётся: «Мы в Австрии».

Потом Анна покупает сыр. Она говорит: «Двадцать дека, пожалуйста». Двадцать дека — это двести грамм.`,
      gloss: { zweitausend: 'две тысячи', anna: 'Анна (имя)', max: 'Макс (имя)', naschmarkt: 'Нашмаркт (рынок в Вене)', am: 'в (an + dem)', samstag: 'суббота', gehen: 'идут', auf: 'на', dort: 'там', gibt: '(es gibt) есть', es: '(es gibt) есть', viele: 'много', stände: 'прилавки', mit: 'с', kostet: 'стоит', drei: 'три', sind: 'есть, являются', im: 'в (in + dem)', für: 'за', einen: 'один', zwanzig: 'двадцать', sagt: 'говорит', das: 'это', doch: 'же', tomaten: 'помидоры', kartoffeln: 'картофель', lacht: 'смеётся', wir: 'мы', österreich: 'Австрия', dann: 'потом', kauft: 'покупает', käse: 'сыр', bitte: 'пожалуйста', zweihundert: 'двести', gramm: 'грамм', was: 'что', wie: 'как', viel: 'много', wann: 'когда', zwei: 'два', vier: 'четыре', sonntag: 'воскресенье', montag: 'понедельник' },
      questions: [
        { q: 'Was kostet ein Kilo Paradeiser?', ru: 'Сколько стоит килограмм помидоров?', options: ['Drei Euro', 'Einen Euro zwanzig', 'Zwei Euro'], answer: 'Drei Euro' },
        { q: 'Was ist im Angebot?', ru: 'Что по акции?', options: ['Die Erdäpfel', 'Die Paradeiser', 'Der Käse'], answer: 'Die Erdäpfel' },
        { q: 'Wie viel Gramm sind zwanzig Deka?', ru: 'Сколько грамм в двадцати дека?', options: ['Zweihundert', 'Zwanzig', 'Zweitausend'], answer: 'Zweihundert' },
      ],
      translate: [
        { de: 'Ein Kilo Paradeiser kostet drei Euro.', ru: 'Килограмм помидоров стоит три евро.', wrongRu: ['Килограмм картошки стоит три евро.', 'Килограмм помидоров стоит два евро.'] },
        { de: 'Die Erdäpfel sind im Angebot.', ru: 'Картофель по акции.', wrongRu: ['Картофель дорогой.', 'Помидоры по акции.'] },
        { de: 'Zwanzig Deka sind zweihundert Gramm.', ru: 'Двадцать дека — это двести грамм.', wrongRu: ['Двадцать дека — это двадцать грамм.', 'Двадцать кило — это двести грамм.'] },
      ],
    },
    {
      lesson: 1, title: 'An der Kassa',
      de: `Auf der Einkaufsliste stehen: zwei Kilo Erdäpfel, ein Kilo Paradeiser, Obst und eine Packung Reis.

An der Kassa rechnet Max im Kopf: Zwei Kilo Erdäpfel kosten zwei Euro vierzig. Ein Kilo Paradeiser kostet drei Euro. Das Obst kostet vier Euro. Die Packung Reis kostet einen Euro sechzig. Insgesamt sind das elf Euro.

Die Frau an der Kassa sagt: „Elf Euro, bitte.“ Max ist stolz: „Meine Rechnung stimmt!“`,
      ru: `В списке покупок: два килограмма картофеля, килограмм помидоров, фрукты и пачка риса.

На кассе Макс считает в уме: два килограмма картофеля стоят два евро сорок. Килограмм помидоров — три евро. Фрукты — четыре евро. Пачка риса — один евро шестьдесят. Всего одиннадцать евро.

Женщина на кассе говорит: «Одиннадцать евро, пожалуйста». Макс гордится: «Мой расчёт верный!»`,
      gloss: { max: 'Макс (имя)', auf: 'в, на', stehen: 'стоят, записаны', zwei: 'два', ein: 'один', und: 'и', eine: 'одна', reis: 'рис', an: 'на, у', rechnet: 'считает', im: 'в (in + dem)', kopf: 'голова; (im Kopf) в уме', kosten: 'стоят', vierzig: 'сорок', kostet: 'стоит', drei: 'три', vier: 'четыре', einen: 'один', sechzig: 'шестьдесят', insgesamt: 'всего, итого', sind: 'составляет', das: 'это', elf: 'одиннадцать', frau: 'женщина', sagt: 'говорит', bitte: 'пожалуйста', ist: 'есть', stolz: 'гордый, гордится', meine: 'мой', stimmt: 'верный, сходится', was: 'что', wie: 'как', viel: 'много', wer: 'кто', zehn: 'десять', zwölf: 'двенадцать', anna: 'Анна (имя)', käse: 'сыр' },
      questions: [
        { q: 'Was kostet das Obst?', ru: 'Сколько стоят фрукты?', options: ['Vier Euro', 'Drei Euro', 'Elf Euro'], answer: 'Vier Euro' },
        { q: 'Wie viel kostet alles zusammen?', ru: 'Сколько стоит всё вместе?', options: ['Elf Euro', 'Zehn Euro', 'Zwölf Euro'], answer: 'Elf Euro' },
        { q: 'Wer rechnet im Kopf?', ru: 'Кто считает в уме?', options: ['Max', 'Anna', 'Die Frau an der Kassa'], answer: 'Max' },
      ],
      translate: [
        { de: 'Max rechnet im Kopf.', ru: 'Макс считает в уме.', wrongRu: ['Макс считает на калькуляторе.', 'Анна считает в уме.'] },
        { de: 'Insgesamt sind das elf Euro.', ru: 'Всего одиннадцать евро.', wrongRu: ['Всего десять евро.', 'Каждый стоит одиннадцать евро.'] },
        { de: 'Meine Rechnung stimmt!', ru: 'Мой расчёт верный!', wrongRu: ['Мой расчёт неверный!', 'Твой расчёт верный!'] },
      ],
    },
  ],
};
