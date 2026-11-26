import type { Module } from '../types.ts';

// A1.2 gastro 10: a guest is unhappy — wrong dish, long wait, too salty (lesson 0); apologising, replacement, a drink on the house (lesson 1).

export const module: Module = {
  id: 'gastro-a12-10-reklamation', sphere: 'gastro', level: 'A1.2',
  title: 'Der Gast ist unzufrieden', subtitle: 'Не то блюдо, долго ждать, пересолено: извиниться и исправить ситуацию.',
  words: [
    { id: 'gas-a12-10-problem', icon: 'CircleAlert', de: 'Problem', pos: 'noun', article: 'das', plural: 'Probleme', ru: 'проблема', note: 'Gibt es ein Problem? — Что-то не так? Kein Problem! — Без проблем!', example: { de: 'Gibt es ein Problem?', ru: 'Что-то не так?', cloze: 'Problem' } },
    { id: 'gas-a12-10-falsch', icon: 'X', de: 'falsch', pos: 'adj', ru: 'неправильный, не тот', note: 'Das ist falsch. — Это не то / неправильно.', example: { de: 'Das ist das falsche Gericht.', ru: 'Это не то блюдо.', cloze: 'falsche' } },
    { id: 'gas-a12-10-vergessen', icon: 'BrainCircuit', de: 'vergessen', pos: 'verb', ru: 'забывать', forms: 'er vergisst · hat vergessen', note: 'e → i: du vergisst, er vergisst.', example: { de: 'Sie haben meinen Salat vergessen.', ru: 'Вы забыли мой салат.', cloze: 'vergessen' } },
    { id: 'gas-a12-10-warten', icon: 'Hourglass', de: 'warten', pos: 'verb', ru: 'ждать', forms: 'er wartet · hat gewartet', note: 'warten auf + Akk: Wir warten auf das Essen.', example: { de: 'Wir warten schon vierzig Minuten.', ru: 'Мы ждём уже сорок минут.', cloze: 'warten' } },
    { id: 'gas-a12-10-wartezeit', icon: 'Clock', de: 'Wartezeit', pos: 'noun', article: 'die', plural: 'Wartezeiten', ru: 'время ожидания', parts: ['Warte', 'zeit'], example: { de: 'Am Samstag ist die Wartezeit lang.', ru: 'В субботу время ожидания долгое.', cloze: 'Wartezeit' } },
    { id: 'gas-a12-10-lange', icon: 'Timer', de: 'lange', pos: 'adv', ru: 'долго', note: 'Wie lange noch? — Ещё долго?', example: { de: 'Wie lange dauert das noch?', ru: 'Сколько ещё ждать?', cloze: 'lange' } },
    { id: 'gas-a12-10-versalzen', icon: 'Sparkle', de: 'versalzen', pos: 'adj', ru: 'пересоленный', note: 'Также: zu salzig.', example: { de: 'Die Suppe ist versalzen.', ru: 'Суп пересолен.', cloze: 'versalzen' } },
    { id: 'gas-a12-10-angebrannt', icon: 'Flame', de: 'angebrannt', pos: 'adj', ru: 'подгоревший', example: { de: 'Das Fleisch ist angebrannt.', ru: 'Мясо подгорело.', cloze: 'angebrannt' } },

    { id: 'gas-a12-10-zaeh', icon: 'Beef', de: 'zäh', pos: 'adj', ru: 'жёсткий (о мясе)', example: { de: 'Das Steak ist sehr zäh.', ru: 'Стейк очень жёсткий.', cloze: 'zäh' } },
    { id: 'gas-a12-10-unzufrieden', icon: 'Frown', de: 'unzufrieden', pos: 'adj', ru: 'недовольный', note: 'unzufrieden mit + Dat: Der Gast ist unzufrieden mit dem Essen.', example: { de: 'Der Gast ist unzufrieden.', ru: 'Гость недоволен.', cloze: 'unzufrieden' } },
    { id: 'gas-a12-10-zufrieden', icon: 'Smile', de: 'zufrieden', pos: 'adj', ru: 'довольный', note: 'Waren Sie zufrieden? — Вы остались довольны?', example: { de: 'Am Ende sind alle zufrieden.', ru: 'В конце все довольны.', cloze: 'zufrieden' } },
    { id: 'gas-a12-10-entschuldigen', icon: 'HeartHandshake', de: 'sich entschuldigen', pos: 'verb', ru: 'извиняться', forms: 'er entschuldigt sich · hat sich entschuldigt', note: 'sich entschuldigen für + Akk. Официант: Entschuldigen Sie bitte!', example: { de: 'Oksana entschuldigt sich für den Fehler.', ru: 'Оксана извиняется за ошибку.', cloze: 'entschuldigt' } },
    { id: 'gas-a12-10-zurueckgehen', icon: 'Undo2', de: 'zurückgehen', pos: 'verb', ru: 'возвращаться; (о блюде) отправляться обратно', forms: 'es geht zurück · ist zurückgegangen', note: 'Das Essen zurückgehen lassen — вернуть блюдо на кухню.', example: { de: 'Der Teller geht zurück in die Küche.', ru: 'Тарелка отправляется обратно на кухню.', cloze: 'geht' } },
    { id: 'gas-a12-10-ersatz', icon: 'Repeat', de: 'Ersatz', pos: 'noun', article: 'der', ru: 'замена', note: 'als Ersatz — взамен.', example: { de: 'Als Ersatz bringen wir ein neues Steak.', ru: 'Взамен мы принесём новый стейк.', cloze: 'Ersatz' } },
    { id: 'gas-a12-10-kostenlos', icon: 'Gift', de: 'kostenlos', pos: 'adj', ru: 'бесплатный', note: 'Синоним: gratis.', example: { de: 'Der Nachtisch ist heute kostenlos.', ru: 'Десерт сегодня бесплатно.', cloze: 'kostenlos' } },
    { id: 'gas-a12-10-aufshaus', icon: 'Gift', de: 'aufs Haus', pos: 'phrase', ru: 'за счёт заведения', note: 'Das geht aufs Haus! — Это за счёт заведения!', example: { de: 'Der Kaffee geht aufs Haus.', ru: 'Кофе за счёт заведения.', cloze: 'aufs Haus' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Gibt es ein Problem?',
      de: `Samstagabend, das Restaurant ist voll. Die Wartezeit ist lang. Am Tisch neun sitzt ein Paar. Der Mann winkt und sieht unzufrieden aus. Oksana geht sofort hin: „Gibt es ein Problem?“

Der Mann sagt: „Ja. Wir warten schon fünfundvierzig Minuten auf das Essen! Und Sie haben meinen Salat vergessen.“ Dann kommt endlich das Essen. Aber es ist falsch: Die Frau hat Fisch bestellt, nicht Hähnchen.

Und das ist nicht alles. Das Steak von dem Mann ist zäh und ein bisschen angebrannt. Die Suppe ist versalzen. Der Mann sagt: „So geht das nicht!“`,
      ru: `Субботний вечер, ресторан полный. Ждать приходится долго. За девятым столиком сидит пара. Мужчина машет рукой и выглядит недовольным. Оксана сразу подходит: «Что-то не так?»

Мужчина говорит: «Да. Мы ждём еду уже сорок пять минут! И вы забыли мой салат». Потом наконец приносят еду. Но это не то: женщина заказала рыбу, а не курицу.

И это ещё не всё. Стейк мужчины жёсткий и немного подгорел. Суп пересолен. Мужчина говорит: «Так не пойдёт!»`,
      gloss: { oksana: 'Оксана (имя)', samstagabend: 'субботний вечер', restaurant: 'ресторан', voll: 'полный', lang: 'долгий', am: 'за, у (an + dem)', neun: 'девять', sitzt: 'сидит', paar: 'пара', mann: 'мужчина', winkt: 'машет', sieht: '(sieht … aus) выглядит', aus: '(aussehen) выглядеть', geht: 'идёт; (so geht das nicht) так не пойдёт', sofort: 'сразу', hin: 'туда', gibt: '(es gibt) есть', sagt: 'говорит', ja: 'да', schon: 'уже', fünfundvierzig: 'сорок пять', minuten: 'минут', auf: 'на; (warten auf) ждать', essen: 'еда', meinen: 'мой', salat: 'салат', dann: 'потом', kommt: 'приходит, приносят', endlich: 'наконец', aber: 'но', es: 'это, оно', frau: 'женщина', hat: '(вспом. глагол)', fisch: 'рыба', bestellt: 'заказала', nicht: 'не', hähnchen: 'курица', alles: 'всё', steak: 'стейк', von: 'от; (von dem Mann) мужчины', bisschen: '(ein bisschen) немного', suppe: 'суп', so: 'так', wie: 'как', was: 'что', lange: 'долго', zwanzig: 'двадцать', vierzig: 'сорок', schnitzel: 'шницель' },
      questions: [
        { q: 'Wie lange wartet das Paar schon?', ru: 'Сколько пара уже ждёт?', options: ['Fünfundvierzig Minuten', 'Zwanzig Minuten', 'Vierzig Minuten'], answer: 'Fünfundvierzig Minuten' },
        { q: 'Was hat die Frau bestellt?', ru: 'Что заказала женщина?', options: ['Fisch', 'Hähnchen', 'Salat'], answer: 'Fisch' },
        { q: 'Wie ist die Suppe?', ru: 'Какой суп?', options: ['Versalzen', 'Kalt', 'Angebrannt'], answer: 'Versalzen' },
      ],
      translate: [
        { de: 'Gibt es ein Problem?', ru: 'Что-то не так?', wrongRu: ['Всё в порядке?', 'Вам понравилось?'] },
        { de: 'Wir warten schon fünfundvierzig Minuten.', ru: 'Мы ждём уже сорок пять минут.', wrongRu: ['Мы ждём только пять минут.', 'Мы ждали сорок пять минут вчера.'] },
        { de: 'Das Steak ist zäh.', ru: 'Стейк жёсткий.', wrongRu: ['Стейк сырой.', 'Стейк очень вкусный.'] },
      ],
    },
    {
      lesson: 1, title: 'Das geht aufs Haus',
      de: `Oksana bleibt ruhig und freundlich. Sie entschuldigt sich: „Das tut mir sehr leid. Ich kläre das sofort.“ Die falschen Teller gehen zurück in die Küche. Herr Brandt brät schnell ein neues Steak und einen Fisch. Als Ersatz für die Suppe bringt Oksana den Salat.

Nach zehn Minuten kommt das richtige Essen. Frau Albers kommt auch an den Tisch. Sie sagt: „Entschuldigen Sie bitte. Heute ist sehr viel los. Der Nachtisch ist für Sie kostenlos, und der Wein geht aufs Haus.“

Am Ende sind die Gäste zufrieden. Der Mann sagt: „Danke, Sie haben das sehr gut gemacht.“`,
      ru: `Оксана остаётся спокойной и вежливой. Она извиняется: «Мне очень жаль. Я сейчас же всё улажу». Неправильные тарелки отправляются обратно на кухню. Господин Брандт быстро жарит новый стейк и рыбу. Взамен супа Оксана приносит салат.

Через десять минут приносят правильную еду. Госпожа Альберс тоже подходит к столу. Она говорит: «Извините, пожалуйста. Сегодня очень много гостей. Десерт для вас бесплатно, а вино за счёт заведения».

В итоге гости довольны. Мужчина говорит: «Спасибо, вы очень хорошо с этим справились».`,
      gloss: { falschen: 'неправильными', oksana: 'Оксана (имя)', brandt: 'Брандт (фамилия)', albers: 'Альберс (фамилия)', herr: 'господин', frau: 'госпожа', bleibt: 'остаётся', ruhig: 'спокойный', freundlich: 'вежливый, дружелюбный', tut: '(das tut mir leid) мне жаль', mir: 'мне', sehr: 'очень', leid: '(es tut mir leid) жаль', kläre: 'улажу, выясню', sofort: 'сразу, сейчас же', teller: 'тарелки', gehen: 'идут, отправляются', küche: 'кухня', brät: 'жарит', schnell: 'быстро', neues: 'новый', steak: 'стейк', fisch: 'рыба', als: 'в качестве', für: 'для; вместо', suppe: 'суп', bringt: 'приносит', salat: 'салат', nach: 'через', zehn: 'десять', minuten: 'минут', kommt: 'приходит, подходит', richtige: 'правильная', essen: 'еда', auch: 'тоже', an: 'к', tisch: 'стол', sagt: 'говорит', entschuldigen: 'извините', bitte: 'пожалуйста', heute: 'сегодня', viel: 'много', los: '(viel los) много народу', nachtisch: 'десерт', sie: 'вы; она', wein: 'вино', am: 'в (an + dem)', ende: 'конец', gäste: 'гости', mann: 'мужчина', danke: 'спасибо', haben: '(вспом. глагол)', gut: 'хорошо', gemacht: 'сделали', was: 'что', wer: 'кто', wie: 'как', kaffee: 'кофе', bier: 'пиво' },
      questions: [
        { q: 'Was bringt Oksana als Ersatz für die Suppe?', ru: 'Что Оксана приносит взамен супа?', options: ['Den Salat', 'Ein Steak', 'Einen Kaffee'], answer: 'Den Salat' },
        { q: 'Was ist kostenlos?', ru: 'Что бесплатно?', options: ['Der Nachtisch', 'Das Steak', 'Der Fisch'], answer: 'Der Nachtisch' },
        { q: 'Was geht aufs Haus?', ru: 'Что за счёт заведения?', options: ['Der Wein', 'Das Bier', 'Der Kaffee'], answer: 'Der Wein' },
      ],
      translate: [
        { de: 'Das tut mir sehr leid.', ru: 'Мне очень жаль.', wrongRu: ['Мне всё равно.', 'Мне очень нравится.'] },
        { de: 'Der Nachtisch ist kostenlos.', ru: 'Десерт бесплатный.', wrongRu: ['Десерт очень дорогой.', 'Кофе бесплатный.'] },
        { de: 'Am Ende sind die Gäste zufrieden.', ru: 'В итоге гости довольны.', wrongRu: ['В итоге гости недовольны.', 'В начале гости довольны.'] },
      ],
    },
  ],
};
