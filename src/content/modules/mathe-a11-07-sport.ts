import type { Module } from '../types.ts';

// A1.1 mathe 07: numbers in sport — score, team, goals (lesson 0); a race, start and finish, first place, record (lesson 1).

export const module: Module = {
  id: 'mathe-a11-07-sport', sphere: 'mathe', level: 'A1.1',
  title: 'Sport und Zahlen', subtitle: 'Счёт, команда, рекорд, первое место: числа в спорте.',
  words: [
    { id: 'mat-a11-07-sport', icon: 'Dumbbell', de: 'Sport', pos: 'noun', article: 'der', ru: 'спорт', note: 'Sport machen — заниматься спортом.', collocation: { de: 'Sport machen', ru: 'заниматься спортом' }, example: { de: 'Max macht jeden Tag Sport.', ru: 'Макс каждый день занимается спортом.', cloze: 'Sport' } },
    { id: 'mat-a11-07-mannschaft', icon: 'Users', de: 'Mannschaft', pos: 'noun', article: 'die', plural: 'Mannschaften', ru: 'команда', note: 'Также das Team.', example: { de: 'Die Mannschaft hat elf Spieler.', ru: 'В команде одиннадцать игроков.', cloze: 'Mannschaft' } },
    { id: 'mat-a11-07-tor', icon: 'Goal', de: 'Tor', pos: 'noun', article: 'das', plural: 'Tore', ru: 'гол; ворота', note: 'ein Tor schießen — забить гол.', collocation: { de: 'ein Tor schießen', ru: 'забить гол' }, example: { de: 'Rapid schießt zwei Tore.', ru: '«Рапид» забивает два гола.', cloze: 'Tore' } },
    { id: 'mat-a11-07-spielstand', icon: 'Goal', de: 'Spielstand', pos: 'noun', article: 'der', plural: 'Spielstände', ru: 'счёт (в игре)', parts: ['Spiel', 'stand'], note: '2:1 читается «zwei zu eins».', example: { de: 'Der Spielstand ist zwei zu eins.', ru: 'Счёт два — один.', cloze: 'Spielstand' } },
    { id: 'mat-a11-07-runde', icon: 'RotateCw', de: 'Runde', pos: 'noun', article: 'die', plural: 'Runden', ru: 'круг; раунд', example: { de: 'Max läuft fünf Runden.', ru: 'Макс бежит пять кругов.', cloze: 'Runden' } },
    { id: 'mat-a11-07-lauf', icon: 'Footprints', de: 'Lauf', pos: 'noun', article: 'der', plural: 'Läufe', ru: 'забег, бег', note: 'laufen — бегать (и разг. «идти»). der Vienna City Marathon.', example: { de: 'Der Lauf ist zehn Kilometer lang.', ru: 'Забег — десять километров.', cloze: 'Lauf' } },
    { id: 'mat-a11-07-start', icon: 'Flag', de: 'Start', pos: 'noun', article: 'der', plural: 'Starts', ru: 'старт', example: { de: 'Der Start ist um neun Uhr.', ru: 'Старт в девять часов.', cloze: 'Start' } },
    { id: 'mat-a11-07-ziel', icon: 'FlagTriangleRight', de: 'Ziel', pos: 'noun', article: 'das', plural: 'Ziele', ru: 'финиш; цель', note: 'ins Ziel kommen — финишировать.', example: { de: 'Max kommt nach fünfzig Minuten ins Ziel.', ru: 'Макс финиширует через пятьдесят минут.', cloze: 'Ziel' } },

    { id: 'mat-a11-07-schnell', icon: 'Zap', de: 'schnell', pos: 'adj', ru: 'быстрый, быстро', note: 'schneller — быстрее, am schnellsten — быстрее всех.', example: { de: 'Anna ist schneller als Max.', ru: 'Анна быстрее Макса.', cloze: 'schneller' } },
    { id: 'mat-a11-07-langsam', icon: 'Turtle', de: 'langsam', pos: 'adj', ru: 'медленный, медленно', example: { de: 'Heute läuft Max langsam.', ru: 'Сегодня Макс бежит медленно.', cloze: 'langsam' } },
    { id: 'mat-a11-07-platz', icon: 'Medal', de: 'Platz', pos: 'noun', article: 'der', plural: 'Plätze', ru: 'место (в рейтинге); площадь', note: 'der erste Platz — первое место. Также площадь в городе: der Heldenplatz.', example: { de: 'Anna ist auf Platz drei.', ru: 'Анна на третьем месте.', cloze: 'Platz' } },
    { id: 'mat-a11-07-sieger', icon: 'Crown', de: 'Sieger', pos: 'noun', article: 'der', plural: 'Sieger', ru: 'победитель', note: 'die Siegerin — победительница.', example: { de: 'Der Sieger bekommt einen Pokal.', ru: 'Победитель получает кубок.', cloze: 'Sieger' } },
    { id: 'mat-a11-07-medaille', icon: 'Medal', de: 'Medaille', pos: 'noun', article: 'die', plural: 'Medaillen', ru: 'медаль', note: 'Произносится [meˈdaljə].', example: { de: 'Alle bekommen eine Medaille.', ru: 'Все получают медаль.', cloze: 'Medaille' } },
    { id: 'mat-a11-07-pokal', icon: 'Trophy', de: 'Pokal', pos: 'noun', article: 'der', plural: 'Pokale', ru: 'кубок', example: { de: 'Der Pokal steht im Regal.', ru: 'Кубок стоит на полке.', cloze: 'Pokal' } },
    { id: 'mat-a11-07-rekord', icon: 'Award', de: 'Rekord', pos: 'noun', article: 'der', plural: 'Rekorde', ru: 'рекорд', note: 'einen Rekord brechen — побить рекорд.', example: { de: 'Das ist ein neuer Rekord!', ru: 'Это новый рекорд!', cloze: 'Rekord' } },
    { id: 'mat-a11-07-wettkampf', icon: 'Swords', de: 'Wettkampf', pos: 'noun', article: 'der', plural: 'Wettkämpfe', ru: 'соревнование', parts: ['Wett', 'kampf'], example: { de: 'Der Wettkampf ist am Sonntag.', ru: 'Соревнование в воскресенье.', cloze: 'Wettkampf' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Das Fußballspiel',
      de: `Am Samstag schauen Max und Dmytro ein Fußballspiel im Stadion. Rapid Wien spielt gegen Sturm Graz. Jede Mannschaft hat elf Spieler.

Nach zwanzig Minuten schießt Rapid ein Tor. Der Spielstand ist eins zu null. Dann schießt Graz zwei Tore: eins zu zwei. Max ist traurig.

Aber in der neunzigsten Minute schießt Rapid noch zwei Tore. Der Spielstand am Ende: drei zu zwei. Max und Dmytro jubeln.`,
      ru: `В субботу Макс и Дмитро смотрят футбольный матч на стадионе. «Рапид Вена» играет против «Штурм Грац». В каждой команде одиннадцать игроков.

Через двадцать минут «Рапид» забивает гол. Счёт один — ноль. Потом Грац забивает два гола: один — два. Макс грустит.

Но на девяностой минуте «Рапид» забивает ещё два гола. Итоговый счёт: три — два. Макс и Дмитро ликуют.`,
      gloss: { 'toren': 'голов', max: 'Макс (имя)', dmytro: 'Дмитро (имя)', am: 'в (an + dem)', samstag: 'суббота', schauen: 'смотрят', fußballspiel: 'футбольный матч', im: 'на, в (in + dem)', stadion: 'стадион', rapid: '«Рапид» (футбольный клуб)', wien: 'Вена', spielt: 'играет', gegen: 'против', sturm: '«Штурм» (футбольный клуб)', graz: 'Грац', jede: 'каждая', hat: 'имеет', elf: 'одиннадцать', spieler: 'игроки', nach: 'через', zwanzig: 'двадцать', minuten: 'минут', schießt: 'забивает', eins: 'один', zu: '(в счёте) к, на', null: 'ноль', dann: 'потом', zwei: 'два', traurig: 'грустный', aber: 'но', neunzigsten: 'девяностой', minute: 'минута', noch: 'ещё', ende: 'конец', drei: 'три', jubeln: 'ликуют', was: 'что', wie: 'как', viele: 'много', wer: 'кто', froh: 'рад', zehn: 'десять' },
      questions: [
        { q: 'Wie viele Spieler hat eine Mannschaft?', ru: 'Сколько игроков в команде?', options: ['Elf', 'Zehn', 'Zwanzig'], answer: 'Elf' },
        { q: 'Wie ist der Spielstand nach den zwei Toren von Graz?', ru: 'Какой счёт после двух голов Граца?', options: ['Eins zu zwei', 'Zwei zu eins', 'Drei zu zwei'], answer: 'Eins zu zwei' },
        { q: 'Wie ist der Spielstand am Ende?', ru: 'Какой итоговый счёт?', options: ['Drei zu zwei', 'Eins zu null', 'Zwei zu zwei'], answer: 'Drei zu zwei' },
      ],
      translate: [
        { de: 'Rapid schießt ein Tor.', ru: '«Рапид» забивает гол.', wrongRu: ['«Рапид» пропускает гол.', 'Грац забивает гол.'] },
        { de: 'Der Spielstand ist eins zu null.', ru: 'Счёт один — ноль.', wrongRu: ['Счёт ноль — один.', 'Счёт два — один.'] },
        { de: 'Jede Mannschaft hat elf Spieler.', ru: 'В каждой команде одиннадцать игроков.', wrongRu: ['В каждой команде десять игроков.', 'На стадионе одиннадцать игроков.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Lauf im Prater',
      de: `Am Sonntag ist ein Wettkampf im Prater: ein Lauf über zehn Kilometer. Der Start ist um neun Uhr. Eine Runde ist zwei Kilometer lang. Alle laufen fünf Runden.

Anna läuft schnell. Max ist langsamer. Anna kommt nach achtundvierzig Minuten ins Ziel. Das ist ein Rekord für sie! Sie ist auf Platz drei.

Der Sieger braucht nur zweiunddreißig Minuten. Er bekommt einen Pokal. Alle anderen bekommen eine Medaille, auch Max.`,
      ru: `В воскресенье в Пратере соревнование: забег на десять километров. Старт в девять часов. Один круг — два километра. Все бегут пять кругов.

Анна бежит быстро. Макс медленнее. Анна финиширует через сорок восемь минут. Это рекорд для неё! Она на третьем месте.

Победителю нужно всего тридцать две минуты. Он получает кубок. Все остальные получают медаль, и Макс тоже.`,
      gloss: { anna: 'Анна (имя)', max: 'Макс (имя)', am: 'в (an + dem)', sonntag: 'воскресенье', im: 'в (in + dem)', prater: 'Пратер (парк в Вене)', über: 'на (о расстоянии)', zehn: 'десять', kilometer: 'километр(ов)', um: 'в (о времени)', neun: 'девять', uhr: 'час(ов)', eine: 'один', lang: 'длиной', alle: 'все', laufen: 'бегут', fünf: 'пять', läuft: 'бежит', langsamer: 'медленнее', kommt: '(ins Ziel kommen) финиширует', nach: 'через', achtundvierzig: 'сорок восемь', minuten: 'минут', ins: 'в (in + das)', für: 'для', sie: 'неё; она', auf: 'на', drei: 'три', braucht: 'нужно', nur: 'только', zweiunddreißig: 'тридцать два', bekommt: 'получает', anderen: 'остальные', bekommen: 'получают', auch: 'тоже', was: 'что', wie: 'как', viele: 'много', wann: 'когда', zwei: 'два', zwölf: 'двенадцать', acht: 'восемь', eins: 'один' },
      questions: [
        { q: 'Wie lang ist eine Runde?', ru: 'Какая длина одного круга?', options: ['Zwei Kilometer', 'Zehn Kilometer', 'Fünf Kilometer'], answer: 'Zwei Kilometer' },
        { q: 'Auf welchem Platz ist Anna?', ru: 'На каком месте Анна?', options: ['Auf Platz drei', 'Auf Platz eins', 'Auf Platz zwölf'], answer: 'Auf Platz drei' },
        { q: 'Was bekommt der Sieger?', ru: 'Что получает победитель?', options: ['Einen Pokal', 'Eine Medaille', 'Einen Rekord'], answer: 'Einen Pokal' },
      ],
      translate: [
        { de: 'Der Start ist um neun Uhr.', ru: 'Старт в девять часов.', wrongRu: ['Финиш в девять часов.', 'Старт в десять часов.'] },
        { de: 'Das ist ein Rekord für sie.', ru: 'Это рекорд для неё.', wrongRu: ['Это рекорд для него.', 'Это медаль для неё.'] },
        { de: 'Alle bekommen eine Medaille.', ru: 'Все получают медаль.', wrongRu: ['Никто не получает медаль.', 'Все получают кубок.'] },
      ],
    },
  ],
};
