import type { Module } from '../types.ts';

// A1.1 mathe 09: getting around Vienna — districts, stops, lines (lesson 0); directions, distance, on foot or by tram (lesson 1).

export const module: Module = {
  id: 'mathe-a11-09-wege', sphere: 'mathe', level: 'A1.1',
  title: 'Wege in Wien', subtitle: 'Районы, остановки, налево, направо: как далеко и как добраться.',
  words: [
    { id: 'mat-a11-09-bezirk', icon: 'Map', de: 'Bezirk', pos: 'noun', article: 'der', plural: 'Bezirke', ru: 'район (города)', note: 'В Вене 23 района с номерами: der 4. Bezirk (Wieden). Индекс 1040 = 4-й район.', example: { de: 'Anna wohnt im vierten Bezirk.', ru: 'Анна живёт в четвёртом районе.', cloze: 'Bezirk' } },
    { id: 'mat-a11-09-haltestelle', icon: 'BusFront', de: 'Haltestelle', pos: 'noun', article: 'die', plural: 'Haltestellen', ru: 'остановка', parts: ['Halte', 'stelle'], example: { de: 'Die Haltestelle ist vor dem Haus.', ru: 'Остановка перед домом.', cloze: 'Haltestelle' } },
    { id: 'mat-a11-09-station', icon: 'TrainFront', de: 'Station', pos: 'noun', article: 'die', plural: 'Stationen', ru: 'станция; остановка', note: 'Wie viele Stationen? — Сколько остановок?', example: { de: 'Es sind noch drei Stationen.', ru: 'Ещё три остановки.', cloze: 'Stationen' } },
    { id: 'mat-a11-09-u-bahn', icon: 'TrainFront', de: 'U-Bahn', pos: 'noun', article: 'die', plural: 'U-Bahnen', ru: 'метро', example: { de: 'Die U-Bahn kommt alle fünf Minuten.', ru: 'Метро ходит каждые пять минут.', cloze: 'U-Bahn' } },
    { id: 'mat-a11-09-strassenbahn', icon: 'TramFront', de: 'Straßenbahn', pos: 'noun', article: 'die', plural: 'Straßenbahnen', ru: 'трамвай', parts: ['Straßen', 'bahn'], note: 'В Вене разговорно: die Bim.', example: { de: 'Die Straßenbahn fährt über den Ring.', ru: 'Трамвай едет по Рингу.', cloze: 'Straßenbahn' } },
    { id: 'mat-a11-09-bus', icon: 'Bus', de: 'Bus', pos: 'noun', article: 'der', plural: 'Busse', ru: 'автобус', example: { de: 'Der Bus ist voll.', ru: 'Автобус полный.', cloze: 'Bus' } },
    { id: 'mat-a11-09-stadtplan', icon: 'Map', de: 'Stadtplan', pos: 'noun', article: 'der', plural: 'Stadtpläne', ru: 'карта города', parts: ['Stadt', 'plan'], example: { de: 'Auf dem Stadtplan ist die Uni klein.', ru: 'На карте города университет маленький.', cloze: 'Stadtplan' } },
    { id: 'mat-a11-09-kreuzung', icon: 'Plus', de: 'Kreuzung', pos: 'noun', article: 'die', plural: 'Kreuzungen', ru: 'перекрёсток', example: { de: 'An der Kreuzung gehst du links.', ru: 'На перекрёстке иди налево.', cloze: 'Kreuzung' } },

    { id: 'mat-a11-09-links', icon: 'ArrowLeft', de: 'links', pos: 'adv', ru: 'налево, слева', example: { de: 'Dann gehst du links.', ru: 'Потом иди налево.', cloze: 'links' } },
    { id: 'mat-a11-09-rechts', icon: 'ArrowRight', de: 'rechts', pos: 'adv', ru: 'направо, справа', example: { de: 'Die Uni ist rechts.', ru: 'Университет справа.', cloze: 'rechts' } },
    { id: 'mat-a11-09-geradeaus', icon: 'ArrowUp', de: 'geradeaus', pos: 'adv', ru: 'прямо', example: { de: 'Geh hundert Meter geradeaus.', ru: 'Иди сто метров прямо.', cloze: 'geradeaus' } },
    { id: 'mat-a11-09-weit', icon: 'MoveHorizontal', de: 'weit', pos: 'adj', ru: 'далёкий, далеко', note: 'Wie weit ist es? — Как далеко?', example: { de: 'Ist es weit?', ru: 'Это далеко?', cloze: 'weit' } },
    { id: 'mat-a11-09-nah', icon: 'MapPin', de: 'nah', pos: 'adj', ru: 'близкий, близко', note: 'in der Nähe — поблизости.', example: { de: 'Die Haltestelle ist ganz nah.', ru: 'Остановка совсем близко.', cloze: 'nah' } },
    { id: 'mat-a11-09-entfernung', icon: 'Ruler', de: 'Entfernung', pos: 'noun', article: 'die', plural: 'Entfernungen', ru: 'расстояние', example: { de: 'Die Entfernung ist zwei Kilometer.', ru: 'Расстояние — два километра.', cloze: 'Entfernung' } },
    { id: 'mat-a11-09-zu-fuss', icon: 'Footprints', de: 'zu Fuß', pos: 'phrase', ru: 'пешком', note: 'zu Fuß gehen — идти пешком.', example: { de: 'Wir gehen zu Fuß.', ru: 'Мы идём пешком.', cloze: 'zu Fuß' } },
    { id: 'mat-a11-09-umweg', icon: 'Route', de: 'Umweg', pos: 'noun', article: 'der', plural: 'Umwege', ru: 'обход, крюк', parts: ['Um', 'weg'], note: 'einen Umweg machen — сделать крюк.', example: { de: 'Das ist ein Umweg von zehn Minuten.', ru: 'Это крюк в десять минут.', cloze: 'Umweg' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Dreiundzwanzig Bezirke',
      de: `Wien hat dreiundzwanzig Bezirke. Jeder Bezirk hat eine Nummer. Der erste Bezirk ist die Innere Stadt. Anna wohnt im vierten Bezirk. Ihre Postleitzahl ist zehn-vierzig: Die Zahlen in der Mitte sind der Bezirk.

Die TU Wien ist auch im vierten Bezirk. Anna fährt mit der U-Bahn, nur zwei Stationen. Max wohnt im zehnten Bezirk. Er fährt mit dem Bus und dann mit der Straßenbahn.

Auf dem Stadtplan zählt Max die Haltestellen: elf!`,
      ru: `В Вене двадцать три района. У каждого района есть номер. Первый район — Внутренний город. Анна живёт в четвёртом районе. Её индекс — 1040: цифры в середине — это номер района.

TU Wien тоже в четвёртом районе. Анна едет на метро, всего две остановки. Макс живёт в десятом районе. Он едет на автобусе, а потом на трамвае.

На карте города Макс считает остановки: одиннадцать!`,
      gloss: { 'zehn-vierzig': 'тысяча сорок (10-40)', anna: 'Анна (имя)', max: 'Макс (имя)', wien: 'Вена', hat: 'имеет', dreiundzwanzig: 'двадцать три', jeder: 'каждый', eine: 'один, свой', nummer: 'номер', erste: 'первый', innere: 'внутренний', stadt: 'город', wohnt: 'живёт', im: 'в (in + dem)', vierten: 'четвёртом', ihre: 'её', postleitzahl: 'почтовый индекс', zehn: 'десять', vierzig: 'сорок', zahlen: 'цифры, числа', in: 'в', mitte: 'середина', sind: 'являются', tu: 'TU (Технический университет)', auch: 'тоже', fährt: 'едет', mit: 'на, с', nur: 'только', zwei: 'два', zehnten: 'десятом', er: 'он', dann: 'потом', auf: 'на', zählt: 'считает', elf: 'одиннадцать', wie: 'как', viele: 'много', wo: 'где', was: 'что', drei: 'три', dritten: 'третьем', zwanzig: 'двадцать' },
      questions: [
        { q: 'Wie viele Bezirke hat Wien?', ru: 'Сколько районов в Вене?', options: ['Dreiundzwanzig', 'Zwanzig', 'Zehn'], answer: 'Dreiundzwanzig' },
        { q: 'Wo wohnt Anna?', ru: 'Где живёт Анна?', options: ['Im vierten Bezirk', 'Im zehnten Bezirk', 'Im dritten Bezirk'], answer: 'Im vierten Bezirk' },
        { q: 'Wie viele Haltestellen zählt Max?', ru: 'Сколько остановок насчитал Макс?', options: ['Elf', 'Zwei', 'Drei'], answer: 'Elf' },
      ],
      translate: [
        { de: 'Wien hat dreiundzwanzig Bezirke.', ru: 'В Вене двадцать три района.', wrongRu: ['В Вене двадцать районов.', 'В Граце двадцать три района.'] },
        { de: 'Anna fährt mit der U-Bahn.', ru: 'Анна едет на метро.', wrongRu: ['Анна едет на трамвае.', 'Макс едет на метро.'] },
        { de: 'Er fährt mit dem Bus.', ru: 'Он едет на автобусе.', wrongRu: ['Он идёт пешком.', 'Она едет на автобусе.'] },
      ],
    },
    {
      lesson: 1, title: 'Wie weit ist es?',
      de: `Ein Tourist fragt Max: „Entschuldigung, wie weit ist es zum Stephansdom?“ Max sagt: „Nicht weit. Die Entfernung ist ungefähr ein Kilometer. Sie können zu Fuß gehen.“

„Gehen Sie hier geradeaus bis zur Kreuzung. Dann gehen Sie links. Nach zweihundert Metern gehen Sie rechts. Dann sehen Sie den Dom.“

Der Tourist fragt: „Und mit der Straßenbahn?“ Max sagt: „Das ist ein Umweg. Zu Fuß sind es nur fünfzehn Minuten.“`,
      ru: `Турист спрашивает Макса: «Извините, далеко до собора Святого Стефана?» Макс говорит: «Недалеко. Расстояние — примерно километр. Можно пешком».

«Идите прямо до перекрёстка. Потом налево. Через двести метров — направо. Тогда вы увидите собор».

Турист спрашивает: «А на трамвае?» Макс говорит: «Это крюк. Пешком всего пятнадцать минут».`,
      gloss: { max: 'Макс (имя)', tourist: 'турист', fragt: 'спрашивает', entschuldigung: 'извините', wie: 'как', es: 'это', zum: 'до, к (zu + dem)', stephansdom: 'собор Святого Стефана', sagt: 'говорит', nicht: 'не', ungefähr: 'примерно', ein: 'один', kilometer: 'километр', sie: 'вы', können: 'можете', gehen: 'идти; идите', hier: 'здесь', bis: 'до', zur: 'до, к (zu + der)', dann: 'потом, тогда', nach: 'через', zweihundert: 'двести', metern: 'метров', sehen: 'увидите', dom: 'собор', und: 'и, а', mit: 'на, с', das: 'это', sind: 'составляет', nur: 'только', fünfzehn: 'пятнадцать', minuten: 'минут', was: 'что', wohin: 'куда', zuerst: 'сначала', zehn: 'десять', zwanzig: 'двадцать', bahnhof: 'вокзал', uni: 'университет' },
      questions: [
        { q: 'Wohin möchte der Tourist?', ru: 'Куда хочет турист?', options: ['Zum Stephansdom', 'Zur Uni', 'Zum Bahnhof'], answer: 'Zum Stephansdom' },
        { q: 'Wie geht man zuerst?', ru: 'Куда идти сначала?', options: ['Geradeaus', 'Links', 'Rechts'], answer: 'Geradeaus' },
        { q: 'Wie lange dauert es zu Fuß?', ru: 'Сколько времени пешком?', options: ['Fünfzehn Minuten', 'Zehn Minuten', 'Zwanzig Minuten'], answer: 'Fünfzehn Minuten' },
      ],
      translate: [
        { de: 'Wie weit ist es zum Stephansdom?', ru: 'Далеко до собора Святого Стефана?', wrongRu: ['Где собор Святого Стефана?', 'Близко ли до вокзала?'] },
        { de: 'Gehen Sie hier geradeaus.', ru: 'Идите здесь прямо.', wrongRu: ['Идите здесь налево.', 'Поезжайте здесь прямо.'] },
        { de: 'Sie können zu Fuß gehen.', ru: 'Можно пешком.', wrongRu: ['Нужно ехать на трамвае.', 'Нельзя идти пешком.'] },
      ],
    },
  ],
};
