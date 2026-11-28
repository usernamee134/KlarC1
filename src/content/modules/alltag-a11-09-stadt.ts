import type { Module } from '../types.ts';

// A1.1 alltag 09: in the city — street, left, right, traffic light (lesson 0); bus, tram, ticket (lesson 1).

export const module: Module = {
  id: 'alltag-a11-09-stadt', sphere: 'alltag', level: 'A1.1',
  title: 'In der Stadt', subtitle: 'В городе: спросить дорогу, налево и направо, автобус, трамвай и билет.',
  words: [
    { id: 'all-a11-09-strasse', icon: 'Route', de: 'Straße', pos: 'noun', article: 'die', plural: 'Straßen', ru: 'улица', example: { de: 'Wir wohnen in der Favoritenstraße.', ru: 'Мы живём на Фаворитенштрассе.', cloze: 'straße' } },
    { id: 'all-a11-09-bahnhof', icon: 'TrainFront', imageQuery: 'leipzig train station', de: 'Bahnhof', pos: 'noun', article: 'der', plural: 'Bahnhöfe', ru: 'вокзал', note: 'der Hauptbahnhof — главный вокзал.', example: { de: 'Wo ist der Bahnhof?', ru: 'Где вокзал?', cloze: 'Bahnhof' } },
    { id: 'all-a11-09-haltestelle', icon: 'Signpost', imageQuery: 'bus stop', de: 'Haltestelle', pos: 'noun', article: 'die', plural: 'Haltestellen', ru: 'остановка', parts: ['Halte', 'stelle'], example: { de: 'Die Haltestelle ist hier vorne.', ru: 'Остановка вот здесь, впереди.', cloze: 'Haltestelle' } },
    { id: 'all-a11-09-links', icon: 'ArrowLeft', de: 'links', pos: 'adv', ru: 'налево, слева', example: { de: 'Gehen Sie hier links.', ru: 'Здесь идите налево.', cloze: 'links' } },
    { id: 'all-a11-09-rechts', icon: 'ArrowRight', de: 'rechts', pos: 'adv', ru: 'направо, справа', example: { de: 'Die Apotheke ist rechts.', ru: 'Аптека справа.', cloze: 'rechts' } },
    { id: 'all-a11-09-geradeaus', icon: 'ArrowUp', de: 'geradeaus', pos: 'adv', ru: 'прямо', example: { de: 'Gehen Sie immer geradeaus.', ru: 'Идите всё время прямо.', cloze: 'geradeaus' } },
    { id: 'all-a11-09-ampel', icon: 'TrafficCone', imageQuery: 'traffic light pedestrian', de: 'Ampel', pos: 'noun', article: 'die', plural: 'Ampeln', ru: 'светофор', note: 'Bei Rot nicht gehen! — На красный не ходить!', example: { de: 'An der Ampel gehen Sie links.', ru: 'У светофора поверните налево.', cloze: 'Ampel' } },
    { id: 'all-a11-09-ecke', icon: 'CornerDownRight', de: 'Ecke', pos: 'noun', article: 'die', plural: 'Ecken', ru: 'угол', note: 'um die Ecke — за углом.', example: { de: 'Der Supermarkt ist um die Ecke.', ru: 'Супермаркет за углом.', cloze: 'Ecke' } },

    { id: 'all-a11-09-bus', icon: 'Bus', imageQuery: 'city bus', de: 'Bus', pos: 'noun', article: 'der', plural: 'Busse', ru: 'автобус', example: { de: 'Der Bus kommt alle zehn Minuten.', ru: 'Автобус ходит каждые десять минут.', cloze: 'Bus' } },
    { id: 'all-a11-09-strassenbahn', icon: 'TramFront', imageQuery: 'tram leipzig', de: 'Straßenbahn', pos: 'noun', article: 'die', plural: 'Straßenbahnen', ru: 'трамвай', parts: ['Straßen', 'bahn'], example: { de: 'Ich fahre mit der Straßenbahn.', ru: 'Я еду на трамвае.', cloze: 'Straßenbahn' }, note: 'В Вене трамвай ласково называют die Bim.' },
    { id: 'all-a11-09-u-bahn', icon: 'TrainFront', de: 'U-Bahn', pos: 'noun', article: 'die', plural: 'U-Bahnen', ru: 'метро', note: 'В Лейпциге метро нет, зато есть S-Bahn (городская электричка).', example: { de: 'In Wien fahre ich meistens U-Bahn.', ru: 'В Вене я чаще всего езжу на метро.', cloze: 'U-Bahn' } },
    { id: 'all-a11-09-fahrschein', icon: 'Ticket', de: 'Fahrschein', pos: 'noun', article: 'der', plural: 'Fahrscheine', ru: 'билет (на транспорт)', parts: ['Fahr', 'schein'], note: 'В Вене так говорят чаще всего; в Германии — die Fahrkarte. Покупают в автомате или в приложении Wiener Linien.', example: { de: 'Wo kaufe ich einen Fahrschein?', ru: 'Где купить билет?', cloze: 'Fahrschein' } },
    { id: 'all-a11-09-fahren', icon: 'Car', de: 'fahren', pos: 'verb', ru: 'ехать, ездить', forms: 'er fährt · ist gefahren', note: 'du fährst, er fährt.', example: { de: 'Wir fahren in die Stadt.', ru: 'Мы едем в город.', cloze: 'fahren' } },
    { id: 'all-a11-09-einsteigen', icon: 'LogIn', de: 'einsteigen', pos: 'verb', ru: 'садиться (в транспорт)', forms: 'er steigt ein · ist eingestiegen', example: { de: 'Bitte schnell einsteigen!', ru: 'Пожалуйста, быстрее садитесь!', cloze: 'einsteigen' } },
    { id: 'all-a11-09-aussteigen', icon: 'LogOut', de: 'aussteigen', pos: 'verb', ru: 'выходить (из транспорта)', forms: 'er steigt aus · ist ausgestiegen', example: { de: 'Wo muss ich aussteigen?', ru: 'Где мне выходить?', cloze: 'aussteigen' } },
    { id: 'all-a11-09-weit', icon: 'MoveHorizontal', de: 'weit', pos: 'adj', ru: 'далеко, далёкий', note: 'Ist es weit? — Это далеко? Противоположность — nah.', example: { de: 'Ist es weit bis zum Bahnhof?', ru: 'До вокзала далеко?', cloze: 'weit' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der Weg zur TU',
      de: `Dmytro steht am Karlsplatz. Er sucht die TU Wien. Er fragt eine Frau: „Entschuldigung, wo ist die Technische Universität?“

„Das ist nicht weit. Gehen Sie hier geradeaus bis zur Ampel. An der Ampel gehen Sie links. Dann die zweite Straße rechts.“

„Und dann?“ – „Dann sehen Sie an der Ecke ein großes Haus. Das ist die TU. Die Haltestelle vom Bus ist direkt davor, und der Hauptbahnhof ist auch nicht weit.“`,
      ru: `Дмитро стоит на Карлсплац. Он ищет Венский технический университет. Он спрашивает женщину: «Извините, где Технический университет?»

«Это недалеко. Идите здесь прямо до светофора. У светофора поверните налево. Потом вторая улица направо».

«А потом?» — «Потом на углу вы увидите большое здание. Это и есть TU. Остановка автобуса прямо перед ним, и главный вокзал тоже недалеко».`,
      gloss: { bushaltestelle: "автобусная остановка", weg: 'дорога, путь', zur: 'к (zu der)', tu: 'TU Wien — Венский технический университет', dmytro: 'Дмитро (имя)', steht: 'стоит', karlsplatz: 'Карлсплац (площадь в Вене)', sucht: 'ищет', wien: 'Вена', fragt: 'спрашивает', entschuldigung: 'извините', technische: 'технический', universität: 'университет', gehen: 'идите', bis: 'до', zweite: 'вторая', dann: 'потом', sehen: 'увидите', großes: 'большое', haus: 'дом, здание', direkt: 'прямо', davor: 'перед ним', hauptbahnhof: 'главный вокзал' },
      questions: [
        { q: 'Was sucht Dmytro?', ru: 'Что ищет Дмитро?', options: ['Die TU Wien', 'Den Hauptbahnhof', 'Eine Apotheke'], answer: 'Die TU Wien' },
        { q: 'Wo geht Dmytro links?', ru: 'Где Дмитро поворачивает налево?', options: ['An der Ampel', 'An der Ecke', 'An der Haltestelle'], answer: 'An der Ampel' },
        { q: 'Wo ist die Bushaltestelle?', ru: 'Где автобусная остановка?', options: ['Direkt vor der TU', 'Am Hauptbahnhof', 'Am Karlsplatz'], answer: 'Direkt vor der TU' },
      ],
      translate: [
        { de: 'Das ist nicht weit.', ru: 'Это недалеко.', wrongRu: ['Это очень далеко.', 'Это не здесь.'] },
        { de: 'Gehen Sie hier geradeaus.', ru: 'Идите здесь прямо.', wrongRu: ['Идите здесь налево.', 'Поверните здесь направо.'] },
        { de: 'An der Ampel gehen Sie links.', ru: 'У светофора поверните налево.', wrongRu: ['У светофора поверните направо.', 'На углу поверните налево.'] },
      ],
    },
    {
      lesson: 1, title: 'Mit der U1 zur Uni',
      de: `Jeden Morgen fährt Dmytro mit der U-Bahn zur Uni. Er wohnt in Favoriten, nicht weit vom Reumannplatz. Dort steigt er in die U1 ein.

Nach zehn Minuten steigt er am Karlsplatz aus. Manchmal fährt er auch mit dem Bus oder mit der Straßenbahn. In Wien sagt man zur Straßenbahn „Bim“.

Dmytro kauft nicht jeden Tag einen Fahrschein. Er hat ein Semesterticket. Das ist für Studenten billig und gilt für alle Linien.`,
      ru: `Каждое утро Дмитро едет на метро в университет. Он живёт в Фаворитене, недалеко от Рейманнплац. Там он садится на линию U1.

Через десять минут он выходит на Карлсплац. Иногда он ездит и на автобусе или на трамвае. В Вене трамвай называют «Бим».

Дмитро не покупает билет каждый день. У него есть семестровый проездной. Для студентов он дешёвый и действует на всех линиях.`,
      gloss: { u: "U (U1 — линия метро)", hauptbahnhof: "главный вокзал", rad: "велосипед", u1: 'U1 (линия метро в Вене)', uni: 'университет', jeden: 'каждый', morgen: 'утро', dmytro: 'Дмитро (имя)', wohnt: 'живёт', favoriten: 'Фаворитен (10-й район Вены)', reumannplatz: 'Рейманнплац (площадь в Вене)', dort: 'там', steigt: '(steigt ein / aus) садится / выходит', ein: '(einsteigen) садиться; один', zehn: 'десять', minuten: 'минуты', aus: '(aussteigen) выходить; из', karlsplatz: 'Карлсплац (площадь в Вене)', manchmal: 'иногда', wien: 'Вена', sagt: 'говорит', man: '(безличное) говорят', bim: 'Bim — трамвай (венское)', kauft: 'покупает', semesterticket: 'семестровый проездной', studenten: 'студенты', billig: 'дешёвый', gilt: 'действует', alle: 'все', linien: 'линии' },
      questions: [
        { q: 'Wo steigt Dmytro ein?', ru: 'Где Дмитро садится?', options: ['Am Reumannplatz', 'Am Karlsplatz', 'Am Hauptbahnhof'], answer: 'Am Reumannplatz' },
        { q: 'Wie sagt man in Wien zur Straßenbahn?', ru: 'Как в Вене называют трамвай?', options: ['Bim', 'Bus', 'U1'], answer: 'Bim' },
        { q: 'Warum kauft Dmytro nicht jeden Tag einen Fahrschein?', ru: 'Почему Дмитро не покупает билет каждый день?', options: ['Er hat ein Semesterticket.', 'Er fährt mit dem Rad.', 'Er geht zu Fuß.'], answer: 'Er hat ein Semesterticket.' },
      ],
      translate: [
        { de: 'Er steigt in die U1 ein.', ru: 'Он садится на линию U1.', wrongRu: ['Он выходит из U1.', 'Он ждёт U1.'] },
        { de: 'Am Karlsplatz steigt er aus.', ru: 'На Карлсплац он выходит.', wrongRu: ['На Карлсплац он садится.', 'На Карлсплац он ждёт.'] },
        { de: 'Manchmal fährt er mit dem Bus.', ru: 'Иногда он ездит на автобусе.', wrongRu: ['Он никогда не ездит на автобусе.', 'Иногда он ездит на трамвае.'] },
      ],
    },
  ],
};
