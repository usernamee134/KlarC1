import type { Module } from '../types.ts';

// A2.2 gastro 01: difficult complaints — an angry guest after a long wait (lesson 0); a misunderstanding at reception, solution and voucher (lesson 1).

export const module: Module = {
  id: 'gastro-a22-01-beschwerden', sphere: 'gastro', level: 'A2.2',
  title: 'Schwierige Beschwerden', subtitle: 'Злой гость, долгое ожидание, недоразумение: сохранить спокойствие и найти решение.',
  words: [
    { id: 'gas-a22-01-veraergert', icon: 'Angry', de: 'verärgert', pos: 'adj', ru: 'рассерженный, раздражённый', note: 'Мягче, чем wütend (в ярости).', example: { de: 'Der Gast ist sehr verärgert.', ru: 'Гость очень рассержен.', cloze: 'verärgert' } },
    { id: 'gas-a22-01-verzoegerung', icon: 'Hourglass', de: 'Verzögerung', pos: 'noun', article: 'die', plural: 'Verzögerungen', ru: 'задержка', note: 'sich verzögern — задерживаться. Es gibt leider eine Verzögerung in der Küche.', collocation: { de: 'eine Verzögerung in der Küche', ru: 'задержка на кухне' }, example: { de: 'Wir entschuldigen uns für die Verzögerung.', ru: 'Приносим извинения за задержку.', cloze: 'Verzögerung' } },
    { id: 'gas-a22-01-missverstaendnis', icon: 'MessageCircleQuestion', de: 'Missverständnis', pos: 'noun', article: 'das', plural: 'Missverständnisse', ru: 'недоразумение', note: 'Das ist ein Missverständnis. — Это недоразумение.', example: { de: 'Das war leider ein Missverständnis.', ru: 'К сожалению, это было недоразумение.', cloze: 'Missverständnis' } },
    { id: 'gas-a22-01-zuhoeren', icon: 'Ear', de: 'zuhören', pos: 'verb', ru: 'слушать (внимательно)', forms: 'er hört zu · hat zugehört', note: 'zuhören + Dat: Ich höre Ihnen zu. Первое правило при жалобе — дать гостю договорить.', example: { de: 'Oksana hört dem Gast ruhig zu.', ru: 'Оксана спокойно выслушивает гостя.', cloze: 'hört' } },
    { id: 'gas-a22-01-verstaendnis', icon: 'HeartHandshake', de: 'Verständnis', pos: 'noun', article: 'das', ru: 'понимание', note: 'Ich habe Verständnis für Ihren Ärger. — Я понимаю ваше недовольство.', collocation: { de: 'Verständnis haben', ru: 'относиться с пониманием' }, example: { de: 'Ich habe vollkommen Verständnis dafür.', ru: 'Я это полностью понимаю.', cloze: 'Verständnis' } },
    { id: 'gas-a22-01-loesung', icon: 'Lightbulb', de: 'Lösung', pos: 'noun', article: 'die', plural: 'Lösungen', ru: 'решение', collocation: { de: 'eine Lösung finden', ru: 'найти решение' }, example: { de: 'Wir finden sicher eine Lösung.', ru: 'Мы обязательно найдём решение.', cloze: 'Lösung' } },
    { id: 'gas-a22-01-anbieten', icon: 'HandPlatter', de: 'anbieten', pos: 'verb', ru: 'предлагать', forms: 'er bietet an · hat angeboten', collocation: { de: 'etwas kostenlos anbieten', ru: 'предложить что-то бесплатно' }, example: { de: 'Darf ich Ihnen einen Kaffee anbieten?', ru: 'Можно предложить вам кофе?', cloze: 'anbieten' } },
    { id: 'gas-a22-01-gutschein', icon: 'Ticket', imageQuery: 'gift voucher', de: 'Gutschein', pos: 'noun', article: 'der', plural: 'Gutscheine', ru: 'ваучер, подарочный сертификат', note: 'einen Gutschein einlösen — воспользоваться ваучером.', example: { de: 'Als Entschuldigung bekommen Sie einen Gutschein.', ru: 'В качестве извинения вы получаете ваучер.', cloze: 'Gutschein' } },

    { id: 'gas-a22-01-gratis', icon: 'BadgePercent', de: 'gratis', pos: 'adv', ru: 'бесплатно', note: 'Синонимы: kostenlos, umsonst. «Aufs Haus» — за счёт заведения.', example: { de: 'Die Getränke sind heute gratis.', ru: 'Напитки сегодня бесплатно.', cloze: 'gratis' } },
    { id: 'gas-a22-01-unhoeflich', icon: 'Frown', de: 'unhöflich', pos: 'adj', ru: 'невежливый, грубый', note: 'höflich — вежливый.', example: { de: 'Der Gast war sehr unhöflich.', ru: 'Гость был очень груб.', cloze: 'unhöflich' } },
    { id: 'gas-a22-01-laut', icon: 'Volume2', de: 'laut', pos: 'adj', ru: 'громкий, громко', note: 'laut werden — повысить голос. leise — тихий.', collocation: { de: 'laut werden', ru: 'повысить голос' }, example: { de: 'Der Mann wird immer lauter.', ru: 'Мужчина говорит всё громче.', cloze: 'lauter' } },
    { id: 'gas-a22-01-ton', icon: 'Speech', de: 'Ton', pos: 'noun', article: 'der', plural: 'Töne', ru: 'тон', note: 'in ruhigem Ton — спокойным тоном. Der Ton macht die Musik. — Важно, как сказать.', collocation: { de: 'in ruhigem Ton', ru: 'спокойным тоном' }, example: { de: 'Sie antwortet in ruhigem Ton.', ru: 'Она отвечает спокойным тоном.', cloze: 'Ton' } },
    { id: 'gas-a22-01-ernstnehmen', icon: 'ShieldCheck', de: 'ernst nehmen', pos: 'phrase', ru: 'принимать всерьёз', note: 'Wir nehmen Ihre Beschwerde ernst. — Мы серьёзно относимся к вашей жалобе.', example: { de: 'Wir nehmen das sehr ernst.', ru: 'Мы относимся к этому очень серьёзно.', cloze: 'ernst' } },
    { id: 'gas-a22-01-entschaedigung', icon: 'RefreshCw', de: 'Entschädigung', pos: 'noun', article: 'die', plural: 'Entschädigungen', ru: 'компенсация', note: 'als Entschädigung — в качестве компенсации.', collocation: { de: 'als Entschädigung', ru: 'в качестве компенсации' }, example: { de: 'Als Entschädigung bekommen Sie ein Getränk.', ru: 'В качестве компенсации вы получаете напиток.', cloze: 'Entschädigung' } },
    { id: 'gas-a22-01-geduld', icon: 'Timer', de: 'Geduld', pos: 'noun', article: 'die', ru: 'терпение', note: 'Vielen Dank für Ihre Geduld! — Спасибо за терпение!', collocation: { de: 'Geduld haben', ru: 'иметь терпение' }, example: { de: 'Vielen Dank für Ihre Geduld.', ru: 'Большое спасибо за ваше терпение.', cloze: 'Geduld' } },
    { id: 'gas-a22-01-vorfall', icon: 'TriangleAlert', de: 'Vorfall', pos: 'noun', article: 'der', plural: 'Vorfälle', ru: 'инцидент, случай', note: 'Серьёзные случаи записывают и передают руководству.', example: { de: 'Oksana schreibt den Vorfall auf.', ru: 'Оксана записывает инцидент.', cloze: 'Vorfall' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Fünfzig Minuten',
      de: `Es ist Samstagabend, das Restaurant ist voll. Oksana ist jetzt Schichtleiterin. Ein Gast an Tisch neun winkt und ist sichtlich verärgert. Er sagt laut: „Wir warten seit fünfzig Minuten auf unser Essen! Das ist eine Frechheit!“

Oksana bleibt ruhig. Sie hört ihm zu und unterbricht ihn nicht. Dann sagt sie in ruhigem Ton: „Ich habe vollkommen Verständnis dafür. Die Verzögerung in der Küche ist heute wirklich zu lang. Das tut mir leid.“

Sie geht sofort in die Küche. Taras sagt, das Essen kommt in fünf Minuten. Als Entschädigung bietet Oksana den Gästen gratis Getränke an. Am Ende sagt der Mann: „Danke, dass Sie uns ernst nehmen.“`,
      ru: `Субботний вечер, ресторан полон. Оксана теперь старшая смены. Гость за девятым столиком машет рукой и явно рассержен. Он громко говорит: «Мы ждём еду уже пятьдесят минут! Это наглость!»

Оксана сохраняет спокойствие. Она выслушивает его и не перебивает. Потом говорит спокойным тоном: «Я вас полностью понимаю. Задержка на кухне сегодня действительно слишком долгая. Мне очень жаль».

Она сразу идёт на кухню. Тарас говорит, что еда будет через пять минут. В качестве компенсации Оксана предлагает гостям бесплатные напитки. В конце мужчина говорит: «Спасибо, что отнеслись к нам всерьёз».`,
      gloss: { ruhigem: 'спокойным', gästen: 'гостям', albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', taras: 'Тарас (имя)', samstagabend: 'субботний вечер', schichtleiterin: 'старшая смены', winkt: 'машет', sichtlich: 'явно', warten: 'ждём', seit: 'уже (с какого-то времени)', fünfzig: 'пятьдесят', frechheit: 'наглость', bleibt: 'остаётся', unterbricht: 'перебивает', vollkommen: 'полностью', dafür: 'для этого, это', wirklich: 'действительно', tut: '(tut mir leid) мне жаль', leid: '(es tut mir leid) мне жаль', sofort: 'сразу', getränke: 'напитки', ende: 'конец' },
      questions: [
        { q: 'Wie lange wartet der Gast schon?', ru: 'Сколько гость уже ждёт?', options: ['Fünfzig Minuten', 'Fünf Minuten', 'Eine Stunde'], answer: 'Fünfzig Minuten' },
        { q: 'Was macht Oksana zuerst?', ru: 'Что Оксана делает сначала?', options: ['Sie hört ruhig zu.', 'Sie wird auch laut.', 'Sie ruft Frau Albers.'], answer: 'Sie hört ruhig zu.' },
        { q: 'Was bekommen die Gäste gratis?', ru: 'Что гости получают бесплатно?', options: ['Getränke', 'Das Essen', 'Einen Gutschein'], answer: 'Getränke' },
      ],
      translate: [
        { de: 'Die Verzögerung ist heute zu lang.', ru: 'Задержка сегодня слишком долгая.', wrongRu: ['Задержка сегодня короткая.', 'Еда сегодня слишком холодная.'] },
        { de: 'Ich habe vollkommen Verständnis dafür.', ru: 'Я вас полностью понимаю.', wrongRu: ['Я этого совсем не понимаю.', 'Я с этим не согласна.'] },
        { de: 'Danke, dass Sie uns ernst nehmen.', ru: 'Спасибо, что отнеслись к нам всерьёз.', wrongRu: ['Спасибо, что быстро нас обслужили.', 'Жаль, что вы нас не слушаете.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Missverständnis an der Rezeption',
      de: `Iryna arbeitet jetzt an der Rezeption. Um Mitternacht kommt Herr Kowalski. Er ist müde und unhöflich: „Ich habe ein Zimmer mit Blick auf den Hafen gebucht! Dieses Zimmer zeigt auf den Parkplatz!“

Iryna prüft die Reservierung. Es war ein Missverständnis: Das Reisebüro hat ein Standardzimmer gebucht. Trotzdem sagt sie: „Ich verstehe Ihren Ärger. Lassen Sie uns eine Lösung finden.“

Morgen ist ein Zimmer mit Hafenblick frei. Als Entschädigung für heute bekommt Herr Kowalski einen Gutschein für das Frühstück. Er sagt: „Na gut. Vielen Dank für Ihre Geduld.“ Danach schreibt Iryna den Vorfall für Frau Albers auf.`,
      ru: `Ирина теперь работает на ресепшене. В полночь приезжает господин Ковальски. Он устал и груб: «Я бронировал номер с видом на порт! А этот номер выходит на парковку!»

Ирина проверяет бронь. Это было недоразумение: турагентство забронировало стандартный номер. Тем не менее она говорит: «Я понимаю ваше недовольство. Давайте найдём решение».

Завтра освобождается номер с видом на порт. В качестве компенсации за сегодня господин Ковальски получает ваучер на завтрак. Он говорит: «Ну ладно. Большое спасибо за ваше терпение». После этого Ирина записывает инцидент для госпожи Альберс.`,
      gloss: { ruhiges: 'спокойный', dank: '(vielen Dank) спасибо', kostenloses: 'бесплатный', iryna: 'Ирина (имя)', kowalski: 'Ковальски (фамилия)', albers: 'Альберс (фамилия)', mitternacht: 'полночь', müde: 'усталый', blick: 'вид', hafen: 'порт, гавань', gebucht: 'забронировал', dieses: 'этот', zeigt: 'выходит (окнами), показывает', parkplatz: 'парковка', prüft: 'проверяет', reservierung: 'бронь, бронирование', reisebüro: 'турагентство', standardzimmer: 'стандартный номер', trotzdem: 'тем не менее', verstehe: 'понимаю', ärger: 'недовольство, досада', lassen: '(lassen Sie uns) давайте', hafenblick: 'вид на порт', bekommt: 'получает', frühstück: 'завтрак', na: 'ну', danach: 'после этого', schreibt: '(schreibt auf) записывает', auf: 'на; (aufschreiben) записывать' },
      questions: [
        { q: 'Was möchte Herr Kowalski?', ru: 'Чего хочет господин Ковальски?', options: ['Ein Zimmer mit Hafenblick', 'Ein ruhiges Zimmer', 'Ein Doppelzimmer'], answer: 'Ein Zimmer mit Hafenblick' },
        { q: 'Wer hat das Standardzimmer gebucht?', ru: 'Кто забронировал стандартный номер?', options: ['Das Reisebüro', 'Iryna', 'Herr Kowalski'], answer: 'Das Reisebüro' },
        { q: 'Was bekommt Herr Kowalski als Entschädigung?', ru: 'Что господин Ковальски получает взамен?', options: ['Einen Gutschein für das Frühstück', 'Geld zurück', 'Ein kostenloses Zimmer'], answer: 'Einen Gutschein für das Frühstück' },
      ],
      translate: [
        { de: 'Es war ein Missverständnis.', ru: 'Это было недоразумение.', wrongRu: ['Это была ошибка гостя.', 'Это была хорошая идея.'] },
        { de: 'Lassen Sie uns eine Lösung finden.', ru: 'Давайте найдём решение.', wrongRu: ['Давайте найдём другой отель.', 'Мы не можем найти решение.'] },
        { de: 'Vielen Dank für Ihre Geduld.', ru: 'Большое спасибо за ваше терпение.', wrongRu: ['Большое спасибо за ваш звонок.', 'Простите за ожидание.'] },
      ],
    },
  ],
};
