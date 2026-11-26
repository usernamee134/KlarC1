import type { Module } from '../types.ts';

// A1.2 gastro 09: the rota — early and late shift, break, end of work (lesson 0); swapping shifts, calling in sick, covering for a colleague (lesson 1).

export const module: Module = {
  id: 'gastro-a12-09-dienstplan', sphere: 'gastro', level: 'A1.2',
  title: 'Der Dienstplan', subtitle: 'График смен: ранняя и поздняя смена, перерыв, обмен сменами, больничный.',
  words: [
    { id: 'gas-a12-09-dienstplan', icon: 'CalendarRange', imageQuery: 'work schedule on wall', de: 'Dienstplan', pos: 'noun', article: 'der', plural: 'Dienstpläne', ru: 'график смен', parts: ['Dienst', 'plan'], note: 'Обычно висит в комнате персонала или приходит в приложении.', example: { de: 'Der neue Dienstplan hängt in der Küche.', ru: 'Новый график висит на кухне.', cloze: 'Dienstplan' } },
    { id: 'gas-a12-09-schicht', icon: 'Clock', de: 'Schicht', pos: 'noun', article: 'die', plural: 'Schichten', ru: 'смена', note: 'die Doppelschicht — двойная смена. Schicht haben — работать в смену.', example: { de: 'Meine Schicht beginnt um zehn Uhr.', ru: 'Моя смена начинается в десять.', cloze: 'Schicht' } },
    { id: 'gas-a12-09-fruehschicht', icon: 'Sunrise', de: 'Frühschicht', pos: 'noun', article: 'die', plural: 'Frühschichten', ru: 'ранняя смена', parts: ['Früh', 'schicht'], example: { de: 'Iryna hat diese Woche Frühschicht.', ru: 'У Ирины на этой неделе ранняя смена.', cloze: 'Frühschicht' } },
    { id: 'gas-a12-09-spaetschicht', icon: 'Sunset', de: 'Spätschicht', pos: 'noun', article: 'die', plural: 'Spätschichten', ru: 'поздняя смена', parts: ['Spät', 'schicht'], example: { de: 'Die Spätschicht endet um Mitternacht.', ru: 'Поздняя смена заканчивается в полночь.', cloze: 'Spätschicht' } },
    { id: 'gas-a12-09-pause', icon: 'Coffee', de: 'Pause', pos: 'noun', article: 'die', plural: 'Pausen', ru: 'перерыв', note: 'Pause machen — делать перерыв. По закону после 6 часов — минимум 30 минут.', collocation: { de: 'Pause machen', ru: 'делать перерыв' }, example: { de: 'Ich mache jetzt dreißig Minuten Pause.', ru: 'Я сейчас делаю перерыв на тридцать минут.', cloze: 'Pause' } },
    { id: 'gas-a12-09-feierabend', icon: 'Beer', de: 'Feierabend', pos: 'noun', article: 'der', plural: 'Feierabende', ru: 'конец рабочего дня', parts: ['Feier', 'abend'], note: 'Schönen Feierabend! — Хорошего вечера (после работы)!', collocation: { de: 'Schönen Feierabend!', ru: 'Хорошего вечера после работы!' }, example: { de: 'Um dreiundzwanzig Uhr habe ich Feierabend.', ru: 'В двадцать три часа я заканчиваю работу.', cloze: 'Feierabend' } },
    { id: 'gas-a12-09-arbeitszeit', icon: 'Timer', de: 'Arbeitszeit', pos: 'noun', article: 'die', plural: 'Arbeitszeiten', ru: 'рабочее время', parts: ['Arbeits', 'zeit'], example: { de: 'Die Arbeitszeiten in der Gastronomie sind oft am Abend.', ru: 'Рабочее время в гастрономии часто вечером.', cloze: 'Arbeitszeiten' } },
    { id: 'gas-a12-09-anfangen', icon: 'Play', de: 'anfangen', pos: 'verb', ru: 'начинать(ся)', forms: 'er fängt an · hat angefangen', note: 'a → ä: du fängst an. Синоним: beginnen.', example: { de: 'Wann fängt deine Schicht an?', ru: 'Когда начинается твоя смена?', cloze: 'fängt' } },

    { id: 'gas-a12-09-puenktlich', icon: 'AlarmClock', de: 'pünktlich', pos: 'adj', ru: 'пунктуальный, вовремя', note: 'В Германии опоздание на работу — серьёзная проблема.', example: { de: 'Bitte sei pünktlich!', ru: 'Пожалуйста, приходи вовремя!', cloze: 'pünktlich' } },
    { id: 'gas-a12-09-tauschen', icon: 'ArrowLeftRight', de: 'tauschen', pos: 'verb', ru: 'меняться, обменивать', forms: 'er tauscht · hat getauscht', collocation: { de: 'die Schicht tauschen', ru: 'поменяться сменой' }, example: { de: 'Können wir am Samstag tauschen?', ru: 'Мы можем поменяться в субботу?', cloze: 'tauschen' } },
    { id: 'gas-a12-09-einspringen', icon: 'UserPlus', de: 'einspringen', pos: 'verb', ru: 'подменить (коллегу)', forms: 'er springt ein · ist eingesprungen', note: 'Kannst du heute einspringen? — Можешь сегодня подменить?', example: { de: 'Kannst du heute für Mehmet einspringen?', ru: 'Можешь сегодня подменить Мехмета?', cloze: 'einspringen' } },
    { id: 'gas-a12-09-krank', icon: 'Thermometer', de: 'krank', pos: 'adj', ru: 'больной', note: 'Ich bin krank. — Я заболел(а).', example: { de: 'Mehmet ist heute krank.', ru: 'Мехмет сегодня болен.', cloze: 'krank' } },
    { id: 'gas-a12-09-krankmeldung', icon: 'FileHeart', de: 'Krankmeldung', pos: 'noun', article: 'die', plural: 'Krankmeldungen', ru: 'больничный (справка)', parts: ['Krank', 'meldung'], note: 'Сообщить нужно сразу утром. Справку от врача (AU) часто нужно с 3-го дня.', example: { de: 'Er schickt die Krankmeldung an Frau Albers.', ru: 'Он отправляет больничный госпоже Альберс.', cloze: 'Krankmeldung' } },
    { id: 'gas-a12-09-vollzeit', icon: 'CircleDot', de: 'Vollzeit', pos: 'noun', article: 'die', ru: 'полная занятость', parts: ['Voll', 'zeit'], note: 'in Vollzeit arbeiten — работать полный день (около 40 часов).', collocation: { de: 'in Vollzeit arbeiten', ru: 'работать на полную ставку' }, example: { de: 'Oksana arbeitet in Vollzeit.', ru: 'Оксана работает на полную ставку.', cloze: 'Vollzeit' } },
    { id: 'gas-a12-09-teilzeit', icon: 'CircleDashed', de: 'Teilzeit', pos: 'noun', article: 'die', ru: 'неполная занятость', parts: ['Teil', 'zeit'], example: { de: 'Lisa möchte in Teilzeit arbeiten.', ru: 'Лиза хочет работать неполный день.', cloze: 'Teilzeit' } },
    { id: 'gas-a12-09-minijob', icon: 'Coins', de: 'Minijob', pos: 'noun', article: 'der', plural: 'Minijobs', ru: 'мини-джоб (подработка)', note: 'Подработка с маленьким доходом без налогов для работника. Частая в гастрономии.', example: { de: 'Am Wochenende hat sie einen Minijob in einer Bar.', ru: 'На выходных у неё подработка в баре.', cloze: 'Minijob' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Der neue Dienstplan',
      de: `Am Donnerstag hängt Frau Albers den neuen Dienstplan in die Küche. Oksana arbeitet in Vollzeit, fünf Tage pro Woche. Nächste Woche hat sie von Dienstag bis Donnerstag Spätschicht und am Samstag und Sonntag Frühschicht.

Die Frühschicht fängt um sieben Uhr an und endet um fünfzehn Uhr. Die Spätschicht beginnt um fünfzehn Uhr. In der Mitte hat man dreißig Minuten Pause.

Mehmet arbeitet in Teilzeit, denn er studiert noch. Frau Albers sagt: „Bitte seid immer pünktlich! Und wer Feierabend hat, macht die Kasse richtig.“`,
      ru: `В четверг госпожа Альберс вешает на кухне новый график. Оксана работает на полную ставку, пять дней в неделю. На следующей неделе у неё со вторника по четверг поздняя смена, а в субботу и воскресенье — ранняя.

Ранняя смена начинается в семь и заканчивается в пятнадцать часов. Поздняя смена начинается в пятнадцать. Посередине — тридцать минут перерыва.

Мехмет работает неполный день, потому что он ещё учится. Госпожа Альберс говорит: «Пожалуйста, всегда приходите вовремя! И у кого конец смены — правильно закрывает кассу».`,
      gloss: { albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', frau: 'госпожа', am: 'в (an + dem)', donnerstag: 'четверг', hängt: 'вешает', neuen: 'новый', küche: 'кухня', arbeitet: 'работает', fünf: 'пять', tage: 'дней', pro: 'в, за', nächste: 'следующей', hat: 'имеет', von: 'с, от', dienstag: 'вторник', bis: 'до, по', samstag: 'суббота', endet: 'заканчивается', fünfzehn: 'пятнадцать', beginnt: 'начинается', mitte: 'середина', man: '(безличное) у всех', dreißig: 'тридцать', minuten: 'минут', denn: 'потому что', studiert: 'учится (в вузе)', noch: 'ещё', sagt: 'говорит', seid: 'будьте', immer: 'всегда', wer: 'кто', macht: 'делает; (Kasse machen) закрывает кассу', kasse: 'касса', richtig: 'правильно', wann: 'когда', wie: 'как', viele: 'много', warum: 'почему', vier: 'четыре', sechs: 'шесть', zwanzig: 'двадцать', vierzig: 'сорок', montag: 'понедельник' },
      questions: [
        { q: 'Wie viele Tage pro Woche arbeitet Oksana?', ru: 'Сколько дней в неделю работает Оксана?', options: ['Fünf', 'Vier', 'Sechs'], answer: 'Fünf' },
        { q: 'Wann fängt die Frühschicht an?', ru: 'Когда начинается ранняя смена?', options: ['Um sieben Uhr', 'Um fünfzehn Uhr', 'Um zehn Uhr'], answer: 'Um sieben Uhr' },
        { q: 'Warum arbeitet Mehmet in Teilzeit?', ru: 'Почему Мехмет работает неполный день?', options: ['Er studiert noch.', 'Er ist krank.', 'Er hat einen Minijob.'], answer: 'Er studiert noch.' },
      ],
      translate: [
        { de: 'Oksana arbeitet in Vollzeit.', ru: 'Оксана работает на полную ставку.', wrongRu: ['Оксана работает неполный день.', 'Оксана не работает.'] },
        { de: 'Die Frühschicht fängt um sieben Uhr an.', ru: 'Ранняя смена начинается в семь часов.', wrongRu: ['Поздняя смена начинается в семь часов.', 'Ранняя смена заканчивается в семь часов.'] },
        { de: 'Bitte seid immer pünktlich!', ru: 'Пожалуйста, всегда приходите вовремя!', wrongRu: ['Пожалуйста, никогда не опаздывайте на перерыв!', 'Пожалуйста, всегда уходите вовремя!'] },
      ],
    },
    {
      lesson: 1, title: 'Kannst du einspringen?',
      de: `Am Freitag um acht Uhr ruft Mehmet bei Frau Albers an: „Ich bin krank. Ich habe Fieber und kann heute nicht arbeiten.“ Frau Albers sagt: „Gute Besserung! Bitte schick mir die Krankmeldung vom Arzt.“

Jetzt fehlt ein Kellner für die Spätschicht. Frau Albers fragt Oksana: „Kannst du heute für Mehmet einspringen?“ Oksana hat heute frei. Aber sie sagt: „Okay, ich komme. Aber dann möchte ich am Sonntag frei haben.“

Lisa hat am Sonntag keine Schicht. Sie sagt: „Wir können tauschen. Ich arbeite am Sonntag.“ Frau Albers ist froh und ändert den Dienstplan.`,
      ru: `В пятницу в восемь утра Мехмет звонит госпоже Альберс: «Я заболел. У меня температура, и я не могу сегодня работать». Госпожа Альберс говорит: «Выздоравливай! Пожалуйста, пришли мне больничный от врача».

Теперь не хватает официанта на позднюю смену. Госпожа Альберс спрашивает Оксану: «Можешь сегодня подменить Мехмета?» У Оксаны сегодня выходной. Но она говорит: «Хорошо, приду. Но тогда я хочу выходной в воскресенье».

У Лизы в воскресенье нет смены. Она говорит: «Мы можем поменяться. Я поработаю в воскресенье». Госпожа Альберс рада и меняет график.`,
      gloss: { taras: 'Тарас (имя)', mehmet: 'Мехмет (имя)', albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', lisa: 'Лиза (имя)', frau: 'госпожа', am: 'в (an + dem)', freitag: 'пятница', um: 'в (о времени)', acht: 'восемь', ruft: '(ruft an) звонит', bei: 'у, к', an: '(anrufen) звонить', habe: 'имею, у меня', fieber: 'температура, жар', kann: 'могу', heute: 'сегодня', nicht: 'не', arbeiten: 'работать', sagt: 'говорит', gute: 'хорошее', besserung: 'выздоровление; (Gute Besserung!) выздоравливай!', bitte: 'пожалуйста', schick: 'пришли', mir: 'мне', vom: 'от (von + dem)', arzt: 'врач', jetzt: 'теперь', fehlt: 'не хватает', kellner: 'официант', für: 'на, для; вместо', fragt: 'спрашивает', kannst: 'можешь', du: 'ты', hat: 'имеет', frei: 'свободный; (frei haben) иметь выходной', aber: 'но', okay: 'хорошо', komme: 'приду', dann: 'тогда', möchte: 'хочу', sonntag: 'воскресенье', haben: 'иметь', keine: 'никакой, нет', wir: 'мы', können: 'можем', arbeite: 'работаю', froh: 'рад(а)', ändert: 'меняет', wer: 'кто', was: 'что', wann: 'когда', samstag: 'суббота', montag: 'понедельник', kopfschmerzen: 'головная боль' },
      questions: [
        { q: 'Was hat Mehmet?', ru: 'Что у Мехмета?', options: ['Fieber', 'Kopfschmerzen', 'Frei'], answer: 'Fieber' },
        { q: 'Wer springt für Mehmet ein?', ru: 'Кто подменяет Мехмета?', options: ['Oksana', 'Lisa', 'Taras'], answer: 'Oksana' },
        { q: 'Wann arbeitet Lisa?', ru: 'Когда работает Лиза?', options: ['Am Sonntag', 'Am Freitag', 'Am Samstag'], answer: 'Am Sonntag' },
      ],
      translate: [
        { de: 'Ich bin krank und kann nicht arbeiten.', ru: 'Я заболел и не могу работать.', wrongRu: ['Я устал и не хочу работать.', 'Я здоров и могу работать.'] },
        { de: 'Kannst du heute einspringen?', ru: 'Можешь сегодня подменить?', wrongRu: ['Можешь сегодня прийти пораньше?', 'Можешь завтра подменить?'] },
        { de: 'Wir können tauschen.', ru: 'Мы можем поменяться.', wrongRu: ['Мы не можем поменяться.', 'Мы можем поработать вместе.'] },
      ],
    },
  ],
};
