import type { Module } from '../types.ts';

// A1.1 gastro 10: the hotel room — bed, bathroom, towels (lesson 0); reception, key, floor, lift (lesson 1).

export const module: Module = {
  id: 'gastro-a11-10-hotelzimmer', sphere: 'gastro', level: 'A1.1',
  title: 'Das Hotelzimmer', subtitle: 'Кровать, ванная, полотенца, ключ: номер в отеле глазами горничной.',
  words: [
    { id: 'gas-a11-10-hotel', icon: 'Hotel', imageQuery: 'hotel building', de: 'Hotel', pos: 'noun', article: 'das', plural: 'Hotels', ru: 'гостиница, отель', collocation: { de: 'im Hotel arbeiten', ru: 'работать в отеле' }, example: { de: 'Das Hotel hat vierzig Zimmer.', ru: 'В отеле сорок номеров.', cloze: 'Hotel' } },
    { id: 'gas-a11-10-zimmer', icon: 'DoorClosed', imageQuery: 'hotel room', de: 'Zimmer', pos: 'noun', article: 'das', plural: 'Zimmer', ru: 'номер (в отеле), комната', note: 'Zimmer frei — есть свободные номера.', example: { de: 'Das Zimmer ist im zweiten Stock.', ru: 'Номер на втором этаже.', cloze: 'Zimmer' } },
    { id: 'gas-a11-10-einzelzimmer', icon: 'User', imageQuery: 'single hotel room', de: 'Einzelzimmer', pos: 'noun', article: 'das', plural: 'Einzelzimmer', ru: 'одноместный номер', parts: ['Einzel', 'zimmer'], example: { de: 'Ein Einzelzimmer kostet neunzig Euro.', ru: 'Одноместный номер стоит девяносто евро.', cloze: 'Einzelzimmer' } },
    { id: 'gas-a11-10-doppelzimmer', icon: 'Users', imageQuery: 'double hotel room', de: 'Doppelzimmer', pos: 'noun', article: 'das', plural: 'Doppelzimmer', ru: 'двухместный номер', parts: ['Doppel', 'zimmer'], example: { de: 'Wir haben noch ein Doppelzimmer frei.', ru: 'У нас ещё есть свободный двухместный номер.', cloze: 'Doppelzimmer' } },
    { id: 'gas-a11-10-bett', icon: 'BedDouble', imageQuery: 'hotel bed', de: 'Bett', pos: 'noun', article: 'das', plural: 'Betten', ru: 'кровать', note: 'das Bett machen — заправлять кровать.', collocation: { de: 'das Bett machen', ru: 'заправить кровать' }, example: { de: 'Iryna macht die Betten.', ru: 'Ирина заправляет кровати.', cloze: 'Betten' } },
    { id: 'gas-a11-10-kissen', icon: 'Square', imageQuery: 'pillow', de: 'Kissen', pos: 'noun', article: 'das', plural: 'Kissen', ru: 'подушка', note: 'das Kopfkissen — подушка для сна.', example: { de: 'Auf dem Bett liegen zwei Kissen.', ru: 'На кровати лежат две подушки.', cloze: 'Kissen' } },
    { id: 'gas-a11-10-bettdecke', icon: 'BedDouble', imageQuery: 'duvet', de: 'Bettdecke', pos: 'noun', article: 'die', plural: 'Bettdecken', ru: 'одеяло', parts: ['Bett', 'decke'], example: { de: 'Der Gast möchte eine zweite Bettdecke.', ru: 'Гость хочет второе одеяло.', cloze: 'Bettdecke' } },
    { id: 'gas-a11-10-handtuch', icon: 'Layers', imageQuery: 'stack of white towels', de: 'Handtuch', pos: 'noun', article: 'das', plural: 'Handtücher', ru: 'полотенце', parts: ['Hand', 'tuch'], note: 'das Badetuch — большое банное полотенце.', example: { de: 'Bitte bringen Sie frische Handtücher.', ru: 'Пожалуйста, принесите свежие полотенца.', cloze: 'Handtücher' } },

    { id: 'gas-a11-10-bad', icon: 'Bath', imageQuery: 'hotel bathroom', de: 'Bad', pos: 'noun', article: 'das', plural: 'Bäder', ru: 'ванная комната', note: 'Также das Badezimmer.', example: { de: 'Das Bad ist sehr sauber.', ru: 'Ванная очень чистая.', cloze: 'Bad' } },
    { id: 'gas-a11-10-dusche', icon: 'ShowerHead', imageQuery: 'shower', de: 'Dusche', pos: 'noun', article: 'die', plural: 'Duschen', ru: 'душ', note: 'duschen — принимать душ.', example: { de: 'Die Dusche funktioniert nicht.', ru: 'Душ не работает.', cloze: 'Dusche' } },
    { id: 'gas-a11-10-toilette', icon: 'Toilet', de: 'Toilette', pos: 'noun', article: 'die', plural: 'Toiletten', ru: 'туалет', note: 'Вопрос гостя: Wo sind die Toiletten? — Где туалеты?', example: { de: 'Iryna putzt die Toilette.', ru: 'Ирина моет туалет.', cloze: 'Toilette' } },
    { id: 'gas-a11-10-seife', icon: 'Droplets', imageQuery: 'hotel soap', de: 'Seife', pos: 'noun', article: 'die', plural: 'Seifen', ru: 'мыло', note: 'das Duschgel — гель для душа.', example: { de: 'Im Bad gibt es Seife und Duschgel.', ru: 'В ванной есть мыло и гель для душа.', cloze: 'Seife' } },
    { id: 'gas-a11-10-schluessel', icon: 'KeyRound', imageQuery: 'hotel key card', de: 'Schlüssel', pos: 'noun', article: 'der', plural: 'Schlüssel', ru: 'ключ', note: 'В отелях часто die Schlüsselkarte — ключ-карта.', example: { de: 'Hier ist Ihr Schlüssel.', ru: 'Вот ваш ключ.', cloze: 'Schlüssel' } },
    { id: 'gas-a11-10-rezeption', icon: 'ConciergeBell', imageQuery: 'hotel reception desk', de: 'Rezeption', pos: 'noun', article: 'die', plural: 'Rezeptionen', ru: 'ресепшен, стойка регистрации', collocation: { de: 'an der Rezeption', ru: 'на ресепшене' }, example: { de: 'Jonas arbeitet an der Rezeption.', ru: 'Йонас работает на ресепшене.', cloze: 'Rezeption' } },
    { id: 'gas-a11-10-stock', icon: 'Building', de: 'Stock', pos: 'noun', article: 'der', ru: 'этаж', note: 'im ersten Stock — на втором этаже (по-нашему)! Первый этаж — das Erdgeschoss. Синоним: die Etage.', collocation: { de: 'im dritten Stock', ru: 'на третьем этаже (по нем. счёту)' }, example: { de: 'Ihr Zimmer ist im dritten Stock.', ru: 'Ваш номер на четвёртом этаже.', cloze: 'Stock' } },
    { id: 'gas-a11-10-aufzug', icon: 'ArrowUpDown', imageQuery: 'hotel elevator', de: 'Aufzug', pos: 'noun', article: 'der', plural: 'Aufzüge', ru: 'лифт', note: 'Синоним: der Fahrstuhl, der Lift.', example: { de: 'Der Aufzug ist dort links.', ru: 'Лифт там слева.', cloze: 'Aufzug' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Iryna macht die Zimmer',
      de: `Iryna kommt aus Charkiw. Sie arbeitet im Hotel Lindenhof. Das Hotel hat vierzig Zimmer: Einzelzimmer und Doppelzimmer. Iryna ist Zimmermädchen.

Jeden Tag macht sie zwölf Zimmer. Zuerst macht sie das Bett: Sie legt die Bettdecke und die Kissen schön hin. Dann putzt sie das Bad, die Dusche und die Toilette.

Iryna bringt frische Handtücher und neue Seife. Am Ende sieht sie noch einmal ins Zimmer. Alles ist sauber. Das nächste Zimmer, bitte!`,
      ru: `Ирина из Харькова. Она работает в отеле «Линденхоф». В отеле сорок номеров: одноместные и двухместные. Ирина — горничная.

Каждый день она убирает двенадцать номеров. Сначала она заправляет кровать: красиво раскладывает одеяло и подушки. Потом моет ванную, душ и туалет.

Ирина приносит свежие полотенца и новое мыло. В конце она ещё раз осматривает номер. Всё чисто. Следующий номер, пожалуйста!`,
      gloss: { iryna: 'Ирина (имя)', charkiw: 'Харьков', lindenhof: 'Линденхоф (название)', arbeitet: 'работает', hat: 'имеет', vierzig: 'сорок', zimmermädchen: 'горничная', jeden: 'каждый', tag: 'день', macht: 'делает; (Zimmer machen) убирает номер', zwölf: 'двенадцать', zuerst: 'сначала', legt: 'кладёт', hin: '(hinlegen) класть', schön: 'красиво', dann: 'потом', putzt: 'моет, чистит', bringt: 'приносит', frische: 'свежие', neue: 'новое', am: 'в (an + dem)', ende: 'конец', sieht: 'смотрит', noch: 'ещё', einmal: 'раз', ins: 'в (in + das)', alles: 'всё', sauber: 'чистый', nächste: 'следующий', bitte: 'пожалуйста', woher: 'откуда', was: 'что', wie: 'как', viele: 'много', zehn: 'десять', odesa: 'Одесса', lwiw: 'Львов' },
      questions: [
        { q: 'Woher kommt Iryna?', ru: 'Откуда Ирина?', options: ['Aus Charkiw', 'Aus Odesa', 'Aus Lwiw'], answer: 'Aus Charkiw' },
        { q: 'Wie viele Zimmer macht Iryna jeden Tag?', ru: 'Сколько номеров Ирина убирает каждый день?', options: ['Zwölf', 'Vierzig', 'Zehn'], answer: 'Zwölf' },
        { q: 'Was macht Iryna zuerst?', ru: 'Что Ирина делает сначала?', options: ['Das Bett', 'Das Bad', 'Die Dusche'], answer: 'Das Bett' },
      ],
      translate: [
        { de: 'Das Hotel hat vierzig Zimmer.', ru: 'В отеле сорок номеров.', wrongRu: ['В отеле четырнадцать номеров.', 'В ресторане сорок мест.'] },
        { de: 'Zuerst macht sie das Bett.', ru: 'Сначала она заправляет кровать.', wrongRu: ['Потом она заправляет кровать.', 'Сначала она моет ванную.'] },
        { de: 'Iryna bringt frische Handtücher.', ru: 'Ирина приносит свежие полотенца.', wrongRu: ['Ирина забирает грязные полотенца.', 'Ирина приносит свежее мыло.'] },
      ],
    },
    {
      lesson: 1, title: 'An der Rezeption',
      de: `Jonas arbeitet an der Rezeption. Ein Gast kommt: „Guten Abend! Ich habe ein Einzelzimmer für zwei Nächte.“ Jonas sagt: „Herzlich willkommen! Hier ist Ihr Schlüssel. Ihr Zimmer ist im dritten Stock, Zimmer dreihundertzwölf. Der Aufzug ist dort links.“

Nach zehn Minuten ruft der Gast an: „Die Dusche funktioniert nicht. Und ich habe nur ein Handtuch.“ Jonas sagt: „Oh, Entschuldigung! Iryna kommt sofort.“

Iryna bringt zwei Handtücher. Dann ruft sie den Techniker. Jetzt funktioniert die Dusche.`,
      ru: `Йонас работает на ресепшене. Приходит гость: «Добрый вечер! У меня одноместный номер на две ночи». Йонас говорит: «Добро пожаловать! Вот ваш ключ. Ваш номер на четвёртом этаже, номер триста двенадцать. Лифт там слева».

Через десять минут гость звонит: «Душ не работает. И у меня только одно полотенце». Йонас говорит: «Ой, извините! Ирина сейчас придёт».

Ирина приносит два полотенца. Потом она вызывает техника. Теперь душ работает.`,
      gloss: { jonas: 'Йонас (имя)', iryna: 'Ирина (имя)', arbeitet: 'работает', an: 'на, у', gast: 'гость', kommt: 'приходит', guten: 'добрый', abend: 'вечер', habe: 'имею, у меня', für: 'на, для', zwei: 'два', nächte: 'ночи', sagt: 'говорит', herzlich: 'сердечно', willkommen: 'добро пожаловать', hier: 'вот', ihr: 'ваш', im: 'в, на (in + dem)', dritten: 'третьем', dreihundertzwölf: 'триста двенадцать', dort: 'там', links: 'слева', nach: 'через', zehn: 'десять', minuten: 'минут', ruft: 'звонит; вызывает', funktioniert: 'работает (о технике)', nicht: 'не', nur: 'только', oh: 'ой', entschuldigung: 'извините', sofort: 'сразу, сейчас', bringt: 'приносит', dann: 'потом', techniker: 'техник', jetzt: 'теперь', wo: 'где', was: 'что', wer: 'кто', wie: 'как', viele: 'много', drei: 'три', ersten: 'первом', rechts: 'справа', bett: 'кровать' },
      questions: [
        { q: 'Wo ist das Zimmer?', ru: 'Где номер?', options: ['Im dritten Stock', 'Im ersten Stock', 'Links'], answer: 'Im dritten Stock' },
        { q: 'Was funktioniert nicht?', ru: 'Что не работает?', options: ['Die Dusche', 'Der Aufzug', 'Der Schlüssel'], answer: 'Die Dusche' },
        { q: 'Wie viele Handtücher bringt Iryna?', ru: 'Сколько полотенец приносит Ирина?', options: ['Zwei', 'Drei', 'Eins'], answer: 'Zwei' },
      ],
      translate: [
        { de: 'Hier ist Ihr Schlüssel.', ru: 'Вот ваш ключ.', wrongRu: ['Вот ваш номер.', 'Где ваш ключ?'] },
        { de: 'Der Aufzug ist dort links.', ru: 'Лифт там слева.', wrongRu: ['Лифт там справа.', 'Ресепшен там слева.'] },
        { de: 'Die Dusche funktioniert nicht.', ru: 'Душ не работает.', wrongRu: ['Душ работает.', 'Туалет не работает.'] },
      ],
    },
  ],
};
