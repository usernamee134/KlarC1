import type { Module } from '../types.ts';

// A1.2 alltag 10: emergencies — 112, fire brigade, ambulance, accident (lesson 0); police, theft, reporting (lesson 1).

export const module: Module = {
  id: 'alltag-a12-10-notruf', sphere: 'alltag', level: 'A1.2',
  title: 'Im Notfall', subtitle: 'Экстренные ситуации: 112 и 110, пожарные, скорая, авария, полиция и кража.',
  words: [
    { id: 'all-a12-10-notruf', icon: 'Phone', de: 'Notruf', pos: 'noun', article: 'der', plural: 'Notrufe', ru: 'экстренный вызов', parts: ['Not', 'ruf'], note: 'В Австрии: 122 — пожарные, 133 — полиция, 144 — скорая; 112 — общеевропейский номер.', example: { de: 'Der Notruf ist eins-eins-zwei.', ru: 'Экстренный номер — сто двенадцать.', cloze: 'Notruf' } },
    { id: 'all-a12-10-feuerwehr', icon: 'FireExtinguisher', imageQuery: 'fire truck germany', de: 'Feuerwehr', pos: 'noun', article: 'die', plural: 'Feuerwehren', ru: 'пожарная служба', parts: ['Feuer', 'wehr'], example: { de: 'Ruf sofort die Feuerwehr!', ru: 'Срочно вызови пожарных!', cloze: 'Feuerwehr' } },
    { id: 'all-a12-10-rettung', icon: 'Ambulance', de: 'Rettung', pos: 'noun', article: 'die', plural: 'Rettungen', ru: 'скорая помощь (австр.); спасение', note: 'В Австрии скорую называют die Rettung, номер — 144. В Германии — der Krankenwagen.', example: { de: 'Die Rettung kommt in zehn Minuten.', ru: 'Скорая приедет через десять минут.', cloze: 'Rettung' } },
    { id: 'all-a12-10-feuer', icon: 'Flame', de: 'Feuer', pos: 'noun', article: 'das', plural: 'Feuer', ru: 'огонь, пожар', note: 'Feuer! — Пожар!', example: { de: 'Im Keller ist Feuer!', ru: 'В подвале пожар!', cloze: 'Feuer' } },
    { id: 'all-a12-10-brennen', icon: 'Flame', de: 'brennen', pos: 'verb', ru: 'гореть', forms: 'es brennt · hat gebrannt', note: 'Es brennt! — Горит!', example: { de: 'Hilfe, es brennt!', ru: 'Помогите, горит!', cloze: 'brennt' } },
    { id: 'all-a12-10-unfall', icon: 'CarFront', de: 'Unfall', pos: 'noun', article: 'der', plural: 'Unfälle', ru: 'несчастный случай, авария', example: { de: 'Auf der Straße ist ein Unfall passiert.', ru: 'На улице произошла авария.', cloze: 'Unfall' } },
    { id: 'all-a12-10-verletzt', icon: 'Bandage', de: 'verletzt', pos: 'adj', ru: 'раненый, травмированный', example: { de: 'Ein Mann ist verletzt.', ru: 'Мужчина ранен.', cloze: 'verletzt' } },
    { id: 'all-a12-10-hilfe', icon: 'LifeBuoy', de: 'Hilfe', pos: 'noun', article: 'die', ru: 'помощь', note: 'Hilfe! — Помогите!', example: { de: 'Wir brauchen Hilfe!', ru: 'Нам нужна помощь!', cloze: 'Hilfe' } },

    { id: 'all-a12-10-polizei', icon: 'Siren', de: 'Polizei', pos: 'noun', article: 'die', ru: 'полиция', note: 'Номер полиции в Австрии — 133. Отделение полиции — die Polizeiinspektion.', example: { de: 'Ich rufe die Polizei.', ru: 'Я вызываю полицию.', cloze: 'Polizei' } },
    { id: 'all-a12-10-stehlen', icon: 'Hand', de: 'stehlen', pos: 'verb', ru: 'красть', forms: 'er stiehlt · hat gestohlen', note: 'Mein Handy wurde gestohlen. — У меня украли телефон.', example: { de: 'Jemand hat mein Fahrrad gestohlen.', ru: 'Кто-то украл мой велосипед.', cloze: 'gestohlen' } },
    { id: 'all-a12-10-dieb', icon: 'UserX', de: 'Dieb', pos: 'noun', article: 'der', plural: 'Diebe', ru: 'вор', example: { de: 'Der Dieb ist weggelaufen.', ru: 'Вор убежал.', cloze: 'Dieb' } },
    { id: 'all-a12-10-melden', icon: 'Megaphone', de: 'melden', pos: 'verb', ru: 'сообщать, заявлять', forms: 'er meldet · hat gemeldet', example: { de: 'Sie müssen den Diebstahl bei der Polizei melden.', ru: 'Вы должны заявить о краже в полицию.', cloze: 'melden' } },
    { id: 'all-a12-10-diebstahl', icon: 'ShieldAlert', de: 'Diebstahl', pos: 'noun', article: 'der', plural: 'Diebstähle', ru: 'кража', example: { de: 'Ich möchte einen Diebstahl anzeigen.', ru: 'Я хочу заявить о краже.', cloze: 'Diebstahl' } },
    { id: 'all-a12-10-gefaehrlich', icon: 'TriangleAlert', de: 'gefährlich', pos: 'adj', ru: 'опасный', example: { de: 'Das ist sehr gefährlich!', ru: 'Это очень опасно!', cloze: 'gefährlich' } },
    { id: 'all-a12-10-notaufnahme', icon: 'Hospital', de: 'Notaufnahme', pos: 'noun', article: 'die', plural: 'Notaufnahmen', ru: 'приёмный покой (экстренное отделение)', parts: ['Not', 'aufnahme'], example: { de: 'Wir fahren in die Notaufnahme.', ru: 'Мы едем в приёмный покой.', cloze: 'Notaufnahme' }, note: 'В Австрии говорят и die Ambulanz — больничное отделение для неотложных случаев.' },
    { id: 'all-a12-10-ruhig-bleiben', icon: 'Leaf', de: 'ruhig bleiben', pos: 'phrase', ru: 'сохранять спокойствие', example: { de: 'Bitte bleiben Sie ruhig.', ru: 'Пожалуйста, сохраняйте спокойствие.', cloze: 'ruhig' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Feuer im Keller',
      de: `Es ist Sonntag, elf Uhr in der Nacht. Dmytro riecht Rauch. Im Stiegenhaus ist es grau. „Hilfe, im Keller brennt es!“, ruft Frau Novak.

Dmytro wählt sofort den Notruf: eins-zwei-zwei für die Feuerwehr. „Wo ist das Feuer?“ – „Favoritenstraße zweiundzwanzig, im Keller. Eine alte Frau ist hier, sie hustet stark.“

Nach sieben Minuten ist die Feuerwehr da. Auch die Rettung kommt. Zum Glück ist niemand schwer verletzt. Frau Novak hat nur zu viel Rauch eingeatmet. Ein Feuerwehrmann sagt: „Das war ein Unfall mit einem alten Kabel.“`,
      ru: `Воскресенье, одиннадцать часов ночи. Дмитро чувствует запах дыма. На лестнице всё серое. «Помогите, в подвале горит!» — кричит госпожа Новак.

Дмитро сразу звонит в экстренную службу: сто двадцать два — пожарные. «Где пожар?» — «Фаворитенштрассе двадцать два, в подвале. Здесь пожилая женщина, она сильно кашляет».

Через семь минут пожарные на месте. Приезжает и скорая. К счастью, никто серьёзно не пострадал. Госпожа Новак только надышалась дыма. Пожарный говорит: «Это был несчастный случай со старым кабелем».`,
      gloss: { 'eins-zwei-zwei': "сто двадцать два (номер пожарных)", 'eins-drei-drei': "сто тридцать три (номер полиции)", 'eins-vier-vier': "сто сорок четыре (номер скорой)", keller: 'подвал', sonntag: 'воскресенье', elf: 'одиннадцать', nacht: 'ночь', dmytro: 'Дмитро (имя)', riecht: 'чувствует запах', rauch: 'дым', stiegenhaus: 'лестничная клетка, подъезд (австр.)', grau: 'серый', ruft: 'кричит, зовёт', frau: 'госпожа; женщина', novak: 'Новак (фамилия)', wählt: 'набирает (номер)', sofort: 'сразу', eins: 'один', zwei: 'два', favoritenstraße: 'Фаворитенштрассе (улица в Вене)', zweiundzwanzig: 'двадцать два', alte: 'пожилая', hustet: 'кашляет', stark: 'сильно', sieben: 'семь', minuten: 'минут', da: 'на месте, здесь', auch: 'тоже', kommt: 'приезжает', glück: '(zum Glück) к счастью', niemand: 'никто', schwer: 'тяжело, серьёзно', nur: 'только', viel: 'много', eingeatmet: 'вдохнула', feuerwehrmann: 'пожарный', sagt: 'говорит', war: 'был', alten: 'старым', kabel: 'кабель' },
      questions: [
        { q: 'Wo brennt es?', ru: 'Где горит?', options: ['Im Keller', 'In der Küche', 'Im Stiegenhaus'], answer: 'Im Keller' },
        { q: 'Welche Nummer wählt Dmytro?', ru: 'Какой номер набирает Дмитро?', options: ['Eins-zwei-zwei', 'Eins-drei-drei', 'Eins-vier-vier'], answer: 'Eins-zwei-zwei' },
        { q: 'Was hat Frau Novak?', ru: 'Что с госпожой Новак?', options: ['Sie hat zu viel Rauch eingeatmet.', 'Sie ist schwer verletzt.', 'Sie hat Fieber.'], answer: 'Sie hat zu viel Rauch eingeatmet.' },
      ],
      translate: [
        { de: 'Hilfe, im Keller brennt es!', ru: 'Помогите, в подвале горит!', wrongRu: ['Помогите, на кухне горит!', 'Осторожно, в подвале темно!'] },
        { de: 'Er ruft die Feuerwehr.', ru: 'Он вызывает пожарных.', wrongRu: ['Он вызывает полицию.', 'Он вызывает скорую.'] },
        { de: 'Zum Glück ist niemand verletzt.', ru: 'К счастью, никто не пострадал.', wrongRu: ['К сожалению, один человек ранен.', 'К счастью, никого нет дома.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Fahrrad ist weg',
      de: `Am Montag will Dmytro mit dem Fahrrad zur Uni fahren. Aber das Fahrrad ist weg! Jemand hat es in der Nacht gestohlen. Nur das Schloss liegt noch da.

Dmytro geht zur Polizei. In der Polizeiinspektion sagt er: „Ich möchte einen Diebstahl melden.“ Der Polizist fragt: „Haben Sie den Dieb gesehen?“ – „Nein, leider nicht.“ Dmytro bekommt eine Bestätigung für die Versicherung.

Am Abend ruft Taras an. Er ist mit dem E-Scooter gestürzt. „Das ist gefährlich, du hattest keinen Helm!“ Dmytro fährt mit ihm in die Notaufnahme. Taras hat Schmerzen, aber er bleibt ruhig. Der Arm ist zum Glück nicht gebrochen.`,
      ru: `В понедельник Дмитро хочет поехать в университет на велосипеде. Но велосипеда нет! Кто-то украл его ночью. Остался лежать только замок.

Дмитро идёт в полицию. В отделении он говорит: «Я хочу заявить о краже». Полицейский спрашивает: «Вы видели вора?» — «Нет, к сожалению». Дмитро получает справку для страховки.

Вечером звонит Тарас. Он упал с электросамоката. «Это опасно, у тебя не было шлема!» Дмитро едет с ним в приёмный покой. Тарасу больно, но он сохраняет спокойствие. Рука, к счастью, не сломана.`,
      gloss: { 'e-scooter': "электросамокат", lena: "Лена (имя)", genommen: "взяла", novak: "Новак (фамилия)", hustet: "кашляет", fahrrad: 'велосипед', weg: 'пропал, нет', montag: 'понедельник', will: 'хочет', dmytro: 'Дмитро (имя)', uni: 'университет', fahren: 'ехать', aber: 'но', jemand: 'кто-то', nacht: 'ночь', gestohlen: 'украл', nur: 'только', schloss: 'замок', liegt: 'лежит', noch: 'ещё', da: 'там', geht: 'идёт', polizeiinspektion: 'отделение полиции (Австрия)', sagt: 'говорит', möchte: 'хотел бы', polizist: 'полицейский', fragt: 'спрашивает', gesehen: 'видели', nein: 'нет', leider: 'к сожалению', bekommt: 'получает', bestätigung: 'подтверждение, справка', versicherung: 'страховка', abend: 'вечер', ruft: '(ruft an) звонит', taras: 'Тарас (имя)', an: '(anrufen) звонить', e: '(E-Scooter) электро-', scooter: '(E-Scooter) самокат', gestürzt: 'упал', hattest: 'имел (du hattest — у тебя был)', keinen: 'никакого', helm: 'шлем', ihm: 'ним', schmerzen: 'боли', bleibt: 'остаётся', arm: 'рука', glück: '(zum Glück) к счастью', gebrochen: 'сломан' },
      questions: [
        { q: 'Was ist mit dem Fahrrad passiert?', ru: 'Что случилось с велосипедом?', options: ['Jemand hat es gestohlen.', 'Es ist kaputt.', 'Lena hat es genommen.'], answer: 'Jemand hat es gestohlen.' },
        { q: 'Was bekommt Dmytro bei der Polizei?', ru: 'Что Дмитро получает в полиции?', options: ['Eine Bestätigung für die Versicherung', 'Ein neues Fahrrad', 'Ein Schloss'], answer: 'Eine Bestätigung für die Versicherung' },
        { q: 'Warum fahren sie in die Notaufnahme?', ru: 'Почему они едут в приёмный покой?', options: ['Taras ist mit dem E-Scooter gestürzt.', 'Dmytro hat Fieber.', 'Frau Novak hustet.'], answer: 'Taras ist mit dem E-Scooter gestürzt.' },
      ],
      translate: [
        { de: 'Ich möchte einen Diebstahl melden.', ru: 'Я хочу заявить о краже.', wrongRu: ['Я хочу заявить об аварии.', 'Я хочу купить замок.'] },
        { de: 'Haben Sie den Dieb gesehen?', ru: 'Вы видели вора?', wrongRu: ['Вы поймали вора?', 'Вы видели аварию?'] },
        { de: 'Bitte bleiben Sie ruhig.', ru: 'Пожалуйста, сохраняйте спокойствие.', wrongRu: ['Пожалуйста, оставайтесь дома.', 'Пожалуйста, говорите тише.'] },
      ],
    },
  ],
};
