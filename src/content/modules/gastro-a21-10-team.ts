import type { Module } from '../types.ts';

// A2.1 gastro 10: working in a team — a quarrel between kitchen and service (lesson 0); the team meeting and new agreements (lesson 1).

export const module: Module = {
  id: 'gastro-a21-10-team', sphere: 'gastro', level: 'A2.1',
  title: 'Im Team arbeiten', subtitle: 'Ссора кухни и зала, извинение, договорённости: как работать в команде.',
  words: [
    { id: 'gas-a21-10-team', icon: 'Users', de: 'Team', pos: 'noun', article: 'das', plural: 'Teams', ru: 'команда', note: 'Произносится по-английски [tiːm]. im Team arbeiten — работать в команде.', collocation: { de: 'im Team arbeiten', ru: 'работать в команде' }, example: { de: 'Im Lindenhof arbeitet ein internationales Team.', ru: 'В «Линденхофе» работает интернациональная команда.', cloze: 'Team' } },
    { id: 'gas-a21-10-absprache', icon: 'Handshake', de: 'Absprache', pos: 'noun', article: 'die', plural: 'Absprachen', ru: 'договорённость', note: 'Ohne Absprache — без согласования.', example: { de: 'Wir brauchen klare Absprachen.', ru: 'Нам нужны чёткие договорённости.', cloze: 'Absprachen' } },
    { id: 'gas-a21-10-absprechen', icon: 'MessagesSquare', de: 'absprechen', pos: 'verb', ru: 'согласовывать, договариваться', forms: 'er spricht ab · hat abgesprochen', note: 'etwas mit jemandem absprechen — согласовать что-то с кем-то.', example: { de: 'Bitte sprich das mit Herrn Brandt ab.', ru: 'Пожалуйста, согласуй это с господином Брандтом.', cloze: 'sprich' } },
    { id: 'gas-a21-10-konflikt', icon: 'Swords', de: 'Konflikt', pos: 'noun', article: 'der', plural: 'Konflikte', ru: 'конфликт', note: 'einen Konflikt lösen — разрешить конфликт.', collocation: { de: 'einen Konflikt lösen', ru: 'разрешить конфликт' }, example: { de: 'Zwischen Küche und Service gibt es oft Konflikte.', ru: 'Между кухней и залом часто бывают конфликты.', cloze: 'Konflikte' } },
    { id: 'gas-a21-10-streit', icon: 'Zap', de: 'Streit', pos: 'noun', article: 'der', ru: 'ссора, спор', example: { de: 'Der Streit war laut, aber kurz.', ru: 'Ссора была громкой, но короткой.', cloze: 'Streit' } },
    { id: 'gas-a21-10-streiten', icon: 'Zap', de: 'sich streiten', pos: 'verb', ru: 'ссориться, спорить', forms: 'er streitet sich · hat sich gestritten', example: { de: 'Mehmet und Taras haben sich gestritten.', ru: 'Мехмет и Тарас поссорились.', cloze: 'gestritten' } },
    { id: 'gas-a21-10-vertragen', icon: 'HeartHandshake', de: 'sich vertragen', pos: 'verb', ru: 'ладить; помириться', forms: 'er verträgt sich · hat sich vertragen', note: 'sich wieder vertragen — помириться.', example: { de: 'Nach dem Streit vertragen sich die beiden wieder.', ru: 'После ссоры они снова мирятся.', cloze: 'vertragen' } },
    { id: 'gas-a21-10-aerger', icon: 'Angry', de: 'Ärger', pos: 'noun', article: 'der', ru: 'злость; неприятности', note: 'Ärger bekommen — получить нагоняй. sich ärgern — злиться.', example: { de: 'Wegen der Verspätung gibt es Ärger mit der Chefin.', ru: 'Из-за опоздания будут неприятности с начальницей.', cloze: 'Ärger' } },

    { id: 'gas-a21-10-stress', icon: 'Activity', de: 'Stress', pos: 'noun', article: 'der', ru: 'стресс', note: 'im Stress sein — быть в напряжении. stressig — напряжённый.', example: { de: 'Am Samstagabend haben alle viel Stress.', ru: 'В субботу вечером у всех много стресса.', cloze: 'Stress' } },
    { id: 'gas-a21-10-besprechung', icon: 'Presentation', de: 'Besprechung', pos: 'noun', article: 'die', plural: 'Besprechungen', ru: 'совещание, планёрка', note: 'die Teambesprechung — собрание команды.', example: { de: 'Die Besprechung beginnt um fünfzehn Uhr.', ru: 'Планёрка начинается в пятнадцать часов.', cloze: 'Besprechung' } },
    { id: 'gas-a21-10-aufgabe', icon: 'ListTodo', de: 'Aufgabe', pos: 'noun', article: 'die', plural: 'Aufgaben', ru: 'задача, обязанность', example: { de: 'Jeder im Team hat seine Aufgaben.', ru: 'У каждого в команде свои задачи.', cloze: 'Aufgaben' } },
    { id: 'gas-a21-10-unterstuetzen', icon: 'HandHelping', de: 'unterstützen', pos: 'verb', ru: 'поддерживать, помогать', forms: 'er unterstützt · hat unterstützt', note: 'Неотделяемая приставка: Wir unterstützen uns gegenseitig. — Мы поддерживаем друг друга.', example: { de: 'Im Team unterstützen wir uns gegenseitig.', ru: 'В команде мы поддерживаем друг друга.', cloze: 'unterstützen' } },
    { id: 'gas-a21-10-zuverlaessig', icon: 'ShieldCheck', de: 'zuverlässig', pos: 'adj', ru: 'надёжный', example: { de: 'Iryna ist sehr zuverlässig.', ru: 'Ирина очень надёжная.', cloze: 'zuverlässig' } },
    { id: 'gas-a21-10-gemeinsam', icon: 'Users', de: 'gemeinsam', pos: 'adv', ru: 'вместе, сообща', example: { de: 'Wir finden gemeinsam eine Lösung.', ru: 'Мы вместе найдём решение.', cloze: 'gemeinsam' } },
    { id: 'gas-a21-10-vertrauen', icon: 'Heart', de: 'Vertrauen', pos: 'noun', article: 'das', ru: 'доверие', note: 'vertrauen + Dat — доверять кому-то.', example: { de: 'Ohne Vertrauen funktioniert kein Team.', ru: 'Без доверия ни одна команда не работает.', cloze: 'Vertrauen' } },
    { id: 'gas-a21-10-ruhig', icon: 'Smile', de: 'ruhig', pos: 'adj', ru: 'спокойный, спокойно', note: 'ruhig bleiben — сохранять спокойствие.', collocation: { de: 'ruhig bleiben', ru: 'сохранять спокойствие' }, example: { de: 'Auch im Stress muss man ruhig bleiben.', ru: 'Даже в стрессе нужно сохранять спокойствие.', cloze: 'ruhig' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Streit am Pass',
      de: `Es ist Samstagabend, und das Restaurant ist voll. Alle haben viel Stress. Mehmet wartet schon zehn Minuten am Pass auf zwei Schnitzel für Tisch neun. Die Gäste sind schon unzufrieden.

Er ruft in die Küche: „Taras, wo bleiben die Schnitzel? Das dauert zu lange!“ Taras antwortet laut: „Ich habe nur zwei Hände! Du hast die Bestellung zu spät gebracht!“ Die beiden streiten sich vor allen Kollegen.

Herr Brandt sagt: „Ruhe! Wir reden später. Jetzt arbeiten wir.“ Nach dem Service geht Taras zu Mehmet und entschuldigt sich: „Es tut mir leid. Ich war im Stress.“ Mehmet sagt: „Mir auch. Der Bon war wirklich zu spät, das war mein Fehler.“`,
      ru: `Вечер субботы, ресторан полон. У всех много стресса. Мехмет уже десять минут ждёт у раздачи два шницеля для девятого столика. Гости уже недовольны.

Он кричит на кухню: «Тарас, где шницели? Это слишком долго!» Тарас громко отвечает: «У меня только две руки! Ты слишком поздно принёс заказ!» Они ссорятся на глазах у всех коллег.

Господин Брандт говорит: «Тихо! Поговорим потом. Сейчас работаем». После сервиса Тарас подходит к Мехмету и извиняется: «Прости. Я был в стрессе». Мехмет говорит: «Я тоже. Чек действительно был поздно, это моя ошибка».`,
      gloss: { mehmet: 'Мехмет (имя)', taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', samstagabend: 'вечер субботы', restaurant: 'ресторан', voll: 'полный', alle: 'все', haben: 'имеют', viel: 'много', wartet: 'ждёт', schon: 'уже', zehn: 'десять', minuten: 'минут', pass: 'раздача (окно выдачи блюд)', zwei: 'два', schnitzel: 'шницели', für: 'для', tisch: 'стол', neun: 'девять', gäste: 'гости', unzufrieden: 'недовольны', ruft: 'кричит', küche: 'кухня', wo: 'где', bleiben: '(wo bleiben …?) где же', dauert: 'длится', zu: 'слишком; к', lange: 'долго', antwortet: 'отвечает', laut: 'громко', habe: 'имею', nur: 'только', hände: 'руки', du: 'ты', hast: '(hast gebracht) принёс', bestellung: 'заказ', spät: 'поздно', gebracht: 'принёс', beiden: 'оба', vor: 'перед, на глазах у', allen: 'всеми', kollegen: 'коллеги', sagt: 'говорит', ruhe: 'тишина', wir: 'мы', reden: 'поговорим', später: 'потом', jetzt: 'сейчас', arbeiten: 'работаем', nach: 'после', service: 'сервис', geht: 'идёт', tut: '(es tut mir leid) мне жаль', mir: 'мне', leid: 'жаль', war: 'был', auch: 'тоже', bon: 'чек заказа (для кухни)', wirklich: 'действительно', mein: 'мой', fehler: 'ошибка', wer: 'кто', was: 'что', worauf: 'чего, на что', salat: 'салат', suppe: 'суп' },
      questions: [
        { q: 'Worauf wartet Mehmet?', ru: 'Чего ждёт Мехмет?', options: ['Auf zwei Schnitzel', 'Auf eine Suppe', 'Auf einen Salat'], answer: 'Auf zwei Schnitzel' },
        { q: 'Was sagt Herr Brandt?', ru: 'Что говорит господин Брандт?', options: ['Wir reden später.', 'Taras hat recht.', 'Mehmet geht nach Hause.'], answer: 'Wir reden später.' },
        { q: 'Wer entschuldigt sich zuerst?', ru: 'Кто первым извиняется?', options: ['Taras', 'Mehmet', 'Herr Brandt'], answer: 'Taras' },
      ],
      translate: [
        { de: 'Alle haben viel Stress.', ru: 'У всех много стресса.', wrongRu: ['Ни у кого нет стресса.', 'У всех много работы дома.'] },
        { de: 'Die beiden streiten sich.', ru: 'Они ссорятся.', wrongRu: ['Они мирятся.', 'Они работают вместе.'] },
        { de: 'Das war mein Fehler.', ru: 'Это была моя ошибка.', wrongRu: ['Это была твоя ошибка.', 'Это не моя ошибка.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Teambesprechung',
      de: `Am Montag ist Ruhetag, aber am Dienstag um fünfzehn Uhr gibt es eine Besprechung. Frau Albers sagt: „Am Samstag gab es einen Konflikt zwischen Küche und Service. Das passiert in jedem Restaurant. Aber wir müssen darüber sprechen.“

Mehmet erklärt das Problem: Die Bons kommen manchmal zu spät in die Küche. Taras sagt: „Und in der Küche wissen wir oft nicht, welcher Tisch zuerst dran ist.“

Zusammen finden sie neue Absprachen. Der Service bringt jeden Bon sofort. Bei großen Tischen spricht der Kellner die Reihenfolge mit dem Koch ab. Frau Albers ist zufrieden: „Jeder hat seine Aufgaben, aber wir sind ein Team. Wir unterstützen uns gegenseitig. Und wir bleiben ruhig, auch im Stress.“`,
      ru: `В понедельник выходной, но во вторник в пятнадцать часов планёрка. Госпожа Альберс говорит: «В субботу был конфликт между кухней и залом. Такое бывает в каждом ресторане. Но нам нужно об этом поговорить».

Мехмет объясняет проблему: чеки иногда приходят на кухню слишком поздно. Тарас говорит: «А на кухне мы часто не знаем, какой столик идёт первым».

Вместе они находят новые договорённости. Зал приносит каждый чек сразу. Для больших столов официант согласует очерёдность с поваром. Госпожа Альберс довольна: «У каждого свои задачи, но мы одна команда. Мы поддерживаем друг друга. И мы сохраняем спокойствие, даже в стрессе».`,
      gloss: { albers: 'Альберс (фамилия)', mehmet: 'Мехмет (имя)', taras: 'Тарас (имя)', frau: 'госпожа', am: 'в (an + dem)', montag: 'понедельник', ruhetag: 'выходной', aber: 'но', dienstag: 'вторник', um: 'в (о времени)', fünfzehn: 'пятнадцать', uhr: 'час(ов)', gibt: '(es gibt) есть, будет', sagt: 'говорит', samstag: 'суббота', gab: '(es gab) был', zwischen: 'между', küche: 'кухня', service: 'зал, обслуживание', passiert: 'случается', jedem: 'каждом', restaurant: 'ресторан', müssen: 'должны', darüber: 'об этом', sprechen: 'говорить', erklärt: 'объясняет', problem: 'проблема', bons: 'чеки заказов', kommen: 'приходят', manchmal: 'иногда', zu: 'слишком', spät: 'поздно', wissen: 'знаем', oft: 'часто', welcher: 'какой', tisch: 'стол', zuerst: 'первым', dran: '(dran sein) быть на очереди', zusammen: 'вместе', finden: 'находят', neue: 'новые', bringt: 'приносит', jeden: 'каждый', bon: 'чек заказа', sofort: 'сразу', bei: 'при, у', großen: 'больших', tischen: 'столах', spricht: '(spricht ab) согласует', kellner: 'официант', reihenfolge: 'очерёдность', mit: 'с', koch: 'повар', ab: '(absprechen) приставка', zufrieden: 'довольна', jeder: 'каждый', hat: 'имеет', seine: 'свои', sind: 'есть, являемся', wir: 'мы', uns: 'нас, друг друга', gegenseitig: 'взаимно, друг друга', bleiben: 'остаёмся', auch: 'даже, тоже', wann: 'когда', was: 'что', wer: 'кто', freitag: 'пятница', neun: 'девять', küchenchef: 'шеф-повар', rezeption: 'ресепшен' },
      questions: [
        { q: 'Wann ist die Besprechung?', ru: 'Когда планёрка?', options: ['Am Dienstag um fünfzehn Uhr', 'Am Montag', 'Am Samstag'], answer: 'Am Dienstag um fünfzehn Uhr' },
        { q: 'Was ist das Problem?', ru: 'В чём проблема?', options: ['Die Bons kommen zu spät.', 'Die Küche ist zu klein.', 'Es gibt zu viele Gäste.'], answer: 'Die Bons kommen zu spät.' },
        { q: 'Mit wem spricht der Kellner die Reihenfolge ab?', ru: 'С кем официант согласует очерёдность?', options: ['Mit dem Koch', 'Mit dem Gast', 'Mit der Rezeption'], answer: 'Mit dem Koch' },
      ],
      translate: [
        { de: 'Wir müssen darüber sprechen.', ru: 'Нам нужно об этом поговорить.', wrongRu: ['Нам не нужно об этом говорить.', 'Нам нужно об этом забыть.'] },
        { de: 'Wir unterstützen uns gegenseitig.', ru: 'Мы поддерживаем друг друга.', wrongRu: ['Мы мешаем друг другу.', 'Мы работаем по отдельности.'] },
        { de: 'Wir bleiben ruhig, auch im Stress.', ru: 'Мы сохраняем спокойствие, даже в стрессе.', wrongRu: ['Мы нервничаем, даже без стресса.', 'Мы молчим, даже в стрессе.'] },
      ],
    },
  ],
};
