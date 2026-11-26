import type { Module } from '../types.ts';

// A2.1 gastro 04: mise en place — preparing the station: peel, dice, chop, weigh (lesson 0); a busy Friday, a station not ready in time (lesson 1).

export const module: Module = {
  id: 'gastro-a21-04-mise-en-place', sphere: 'gastro', level: 'A2.1',
  title: 'Mise en place', subtitle: 'Подготовка рабочего места до сервиса: чистить, резать кубиком, взвешивать, раскладывать по контейнерам.',
  words: [
    { id: 'gas-a21-04-miseenplace', icon: 'LayoutGrid', imageQuery: 'mise en place kitchen station', de: 'Mise en place', pos: 'noun', article: 'die', ru: 'мизанплас (подготовка всего нужного до начала работы)', note: 'Французский термин, на кухне говорят просто: die Mise en place machen.', example: { de: 'Vor dem Service machen wir die Mise en place.', ru: 'Перед сервисом мы делаем заготовки.', cloze: 'Mise en place' } },
    { id: 'gas-a21-04-vorbereiten', icon: 'ListChecks', de: 'vorbereiten', pos: 'verb', ru: 'готовить заранее, подготавливать', forms: 'er bereitet vor · hat vorbereitet', note: 'Отделяемая приставка: Ich bereite das Gemüse vor. die Vorbereitung — подготовка.', example: { de: 'Taras bereitet das Gemüse für den Abend vor.', ru: 'Тарас готовит овощи на вечер.', cloze: 'bereitet' } },
    { id: 'gas-a21-04-posten', icon: 'MapPin', de: 'Posten', pos: 'noun', article: 'der', plural: 'Posten', ru: 'пост, участок на кухне', note: 'der Saucier — соусный пост, der Entremetier — гарниры, der Patissier — десерты. Kalte Küche — холодный цех.', example: { de: 'Lisa arbeitet heute am Posten für Salate.', ru: 'Лиза сегодня работает на посту салатов.', cloze: 'Posten' } },
    { id: 'gas-a21-04-schaelen', icon: 'Slice', de: 'schälen', pos: 'verb', ru: 'чистить (от кожуры)', forms: 'er schält · hat geschält', note: 'der Sparschäler — овощечистка.', collocation: { de: 'Kartoffeln schälen', ru: 'чистить картошку' }, example: { de: 'Lisa schält zwanzig Kilo Kartoffeln.', ru: 'Лиза чистит двадцать килограммов картошки.', cloze: 'schält' } },
    { id: 'gas-a21-04-wuerfeln', icon: 'Dices', de: 'würfeln', pos: 'verb', ru: 'нарезать кубиками', forms: 'er würfelt · hat gewürfelt', note: 'der Würfel — кубик. in kleine Würfel schneiden — нарезать мелким кубиком.', example: { de: 'Die Zwiebeln werden fein gewürfelt.', ru: 'Лук мелко нарезают кубиками.', cloze: 'gewürfelt' } },
    { id: 'gas-a21-04-hacken', icon: 'Axe', de: 'hacken', pos: 'verb', ru: 'рубить, мелко крошить', forms: 'er hackt · hat gehackt', note: 'gehackte Petersilie — рубленая петрушка.', example: { de: 'Bitte hack die Petersilie ganz fein.', ru: 'Пожалуйста, поруби петрушку совсем мелко.', cloze: 'hack' } },
    { id: 'gas-a21-04-kraut', icon: 'Leaf', imageQuery: 'fresh herbs', de: 'Kraut', pos: 'noun', article: 'das', plural: 'Kräuter', ru: 'трава (пряная), зелень', note: 'Обычно мн. ч.: frische Kräuter — свежая зелень: Petersilie, Dill, Schnittlauch.', example: { de: 'Die frischen Kräuter liegen im Kühlschrank.', ru: 'Свежая зелень лежит в холодильнике.', cloze: 'Kräuter' } },
    { id: 'gas-a21-04-gewuerz', icon: 'Sparkle', imageQuery: 'spices in jars', de: 'Gewürz', pos: 'noun', article: 'das', plural: 'Gewürze', ru: 'специя, приправа', note: 'würzen — приправлять. Paprikapulver, Kümmel, Muskat.', example: { de: 'Die Gewürze stehen im Regal über dem Herd.', ru: 'Специи стоят на полке над плитой.', cloze: 'Gewürze' } },

    { id: 'gas-a21-04-behaelter', icon: 'Box', imageQuery: 'gastronorm containers', de: 'Behälter', pos: 'noun', article: 'der', plural: 'Behälter', ru: 'контейнер, ёмкость', note: 'На кухне часто: GN-Behälter (Gastronorm).', example: { de: 'Leg das Gemüse in einen kleinen Behälter.', ru: 'Положи овощи в маленький контейнер.', cloze: 'Behälter' } },
    { id: 'gas-a21-04-wiegen', icon: 'Scale', de: 'wiegen', pos: 'verb', ru: 'взвешивать; весить', forms: 'er wiegt · hat gewogen', note: 'abwiegen — отвешивать нужное количество.', example: { de: 'Taras wiegt das Mehl genau.', ru: 'Тарас точно взвешивает муку.', cloze: 'wiegt' } },
    { id: 'gas-a21-04-waage', icon: 'Scale', imageQuery: 'kitchen scale', de: 'Waage', pos: 'noun', article: 'die', plural: 'Waagen', ru: 'весы', example: { de: 'Die Waage zeigt fünfhundert Gramm.', ru: 'Весы показывают пятьсот граммов.', cloze: 'Waage' } },
    { id: 'gas-a21-04-sieb', icon: 'Filter', imageQuery: 'kitchen sieve', de: 'Sieb', pos: 'noun', article: 'das', plural: 'Siebe', ru: 'сито, дуршлаг', note: 'durch ein Sieb streichen — протереть через сито.', example: { de: 'Das Sieb hängt über der Spüle.', ru: 'Сито висит над мойкой.', cloze: 'Sieb' } },
    { id: 'gas-a21-04-menge', icon: 'Layers', de: 'Menge', pos: 'noun', article: 'die', plural: 'Mengen', ru: 'количество', note: 'eine Menge — много.', example: { de: 'Für dreißig Gäste brauchen wir die doppelte Menge.', ru: 'На тридцать гостей нам нужно двойное количество.', cloze: 'Menge' } },
    { id: 'gas-a21-04-rechtzeitig', icon: 'AlarmClock', de: 'rechtzeitig', pos: 'adv', ru: 'вовремя, заблаговременно', example: { de: 'Alles muss rechtzeitig fertig sein.', ru: 'Всё должно быть готово вовремя.', cloze: 'rechtzeitig' } },
    { id: 'gas-a21-04-ordentlich', icon: 'AlignJustify', de: 'ordentlich', pos: 'adj', ru: 'аккуратный, в порядке', example: { de: 'Ein ordentlicher Arbeitsplatz spart Zeit.', ru: 'Аккуратное рабочее место экономит время.', cloze: 'ordentlicher' } },
    { id: 'gas-a21-04-folie', icon: 'Layers', imageQuery: 'cling film', de: 'Folie', pos: 'noun', article: 'die', plural: 'Folien', ru: 'плёнка', note: 'die Frischhaltefolie — пищевая плёнка. abdecken — накрывать.', example: { de: 'Deck den Behälter mit Folie ab.', ru: 'Накрой контейнер плёнкой.', cloze: 'Folie' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Vor dem Service',
      de: `Um vierzehn Uhr ist der Mittagsservice vorbei. Jetzt beginnt die Mise en place für den Abend. Jeder Koch bereitet seinen Posten vor.

Lisa ist für die Salate und die Beilagen verantwortlich. Sie schält Kartoffeln und Karotten und würfelt Zwiebeln. Dann hackt sie frische Kräuter. Alles kommt in kleine Behälter. Sie deckt die Behälter mit Folie ab und schreibt das Datum darauf.

Taras macht die Soßen. Er arbeitet immer nach Rezept und wiegt alle Gewürze mit der Waage. Er sagt zu Lisa: „Wenn die Mise en place gut ist, ist der Service einfach. Ein ordentlicher Posten ist das Wichtigste.“`,
      ru: `В четырнадцать часов обеденный сервис закончен. Теперь начинается мизанплас на вечер. Каждый повар готовит свой пост.

Лиза отвечает за салаты и гарниры. Она чистит картошку и морковь и режет кубиками лук. Потом рубит свежую зелень. Всё идёт в маленькие контейнеры. Она накрывает контейнеры плёнкой и пишет на них дату.

Тарас делает соусы. Он всегда работает по рецепту и взвешивает все специи на весах. Он говорит Лизе: «Если заготовки хорошие, сервис простой. Аккуратный пост — самое главное».`,
      gloss: { lisa: 'Лиза (имя)', taras: 'Тарас (имя)', um: 'в (о времени)', vierzehn: 'четырнадцать', uhr: 'час(ов)', mittagsservice: 'обеденный сервис', vorbei: 'закончен, прошёл', jetzt: 'теперь', beginnt: 'начинается', für: 'для, на', abend: 'вечер', jeder: 'каждый', koch: 'повар', seinen: 'свой', salate: 'салаты', beilagen: 'гарниры', verantwortlich: 'ответственный (für — за)', kartoffeln: 'картошка', karotten: 'морковь', zwiebeln: 'лук', dann: 'потом', hackt: 'рубит', frische: 'свежую', alles: 'всё', kommt: 'идёт', kleine: 'маленькие', deckt: '(deckt ab) накрывает', ab: '(abdecken) накрывать', schreibt: 'пишет', datum: 'дата', darauf: 'на них', macht: 'делает', soßen: 'соусы', arbeitet: 'работает', immer: 'всегда', nach: 'по', alle: 'все', sagt: 'говорит', zu: 'к, (sagt zu) говорит кому', wenn: 'если', gut: 'хороший', service: 'сервис, обслуживание', einfach: 'простой', wichtigste: 'самое важное', was: 'что', wer: 'кто', wann: 'когда', wofür: 'за что', desserts: 'десерты', fisch: 'рыба', zwölf: 'двенадцать', achtzehn: 'восемнадцать' },
      questions: [
        { q: 'Wann beginnt die Mise en place für den Abend?', ru: 'Когда начинаются заготовки на вечер?', options: ['Um vierzehn Uhr', 'Um zwölf Uhr', 'Um achtzehn Uhr'], answer: 'Um vierzehn Uhr' },
        { q: 'Wofür ist Lisa verantwortlich?', ru: 'За что отвечает Лиза?', options: ['Für die Salate und die Beilagen', 'Für die Soßen', 'Für die Desserts'], answer: 'Für die Salate und die Beilagen' },
        { q: 'Was schreibt Lisa auf die Behälter?', ru: 'Что Лиза пишет на контейнерах?', options: ['Das Datum', 'Ihren Namen', 'Das Rezept'], answer: 'Das Datum' },
      ],
      translate: [
        { de: 'Jeder Koch bereitet seinen Posten vor.', ru: 'Каждый повар готовит свой пост.', wrongRu: ['Каждый повар убирает свой пост.', 'Шеф-повар готовит все посты.'] },
        { de: 'Sie deckt die Behälter mit Folie ab.', ru: 'Она накрывает контейнеры плёнкой.', wrongRu: ['Она моет контейнеры.', 'Она накрывает тарелки плёнкой.'] },
        { de: 'Er arbeitet immer nach Rezept.', ru: 'Он всегда работает по рецепту.', wrongRu: ['Он никогда не работает по рецепту.', 'Он всегда работает без рецепта.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein stressiger Freitag',
      de: `Am Freitag hat das Restaurant eine Gruppe mit dreißig Gästen. Herr Brandt sagt am Morgen: „Heute brauchen wir die doppelte Menge. Alles muss rechtzeitig fertig sein!“

Aber Lisa hat ein Problem. Sie hat am Nachmittag zu lange für die Kartoffeln gebraucht. Um achtzehn Uhr sind die Kräuter noch nicht gehackt, und die Zwiebeln sind noch nicht gewürfelt. Ihr Posten ist nicht ordentlich.

Taras sieht das und hilft ihr schnell. Nach zehn Minuten ist alles fertig. Später erklärt er: „Mach zuerst eine Liste. Was dauert lange? Was kannst du früh machen? Dann hast du am Abend keinen Stress.“ Lisa sagt: „Danke, das mache ich ab morgen so.“`,
      ru: `В пятницу в ресторане группа из тридцати гостей. Господин Брандт утром говорит: «Сегодня нам нужно двойное количество. Всё должно быть готово вовремя!»

Но у Лизы проблема. Днём она слишком долго возилась с картошкой. В восемнадцать часов зелень ещё не порублена, а лук ещё не нарезан кубиками. Её пост не в порядке.

Тарас это видит и быстро ей помогает. Через десять минут всё готово. Позже он объясняет: «Сначала составь список. Что занимает много времени? Что можно сделать заранее? Тогда вечером у тебя не будет стресса». Лиза говорит: «Спасибо, с завтрашнего дня буду делать так».`,
      gloss: { oksana: 'Оксана (имя)', lisa: 'Лиза (имя)', taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', am: 'в (an + dem)', freitag: 'пятница', hat: 'имеет; (hat gebraucht) потратила', restaurant: 'ресторан', gruppe: 'группа', dreißig: 'тридцать', gästen: 'гостями', sagt: 'говорит', morgen: 'утро; завтра', heute: 'сегодня', doppelte: 'двойное', alles: 'всё', muss: 'должно', fertig: 'готов(о)', sein: 'быть', aber: 'но', problem: 'проблема', nachmittag: 'вторая половина дня', zu: 'слишком', lange: 'долго', kartoffeln: 'картошка', gebraucht: 'потратила (время)', um: 'в (о времени)', achtzehn: 'восемнадцать', uhr: 'час(ов)', kräuter: 'зелень', noch: 'ещё', gehackt: 'порублен(а)', zwiebeln: 'лук', ihr: 'её; ей', sieht: 'видит', hilft: 'помогает', schnell: 'быстро', nach: 'через', zehn: 'десять', minuten: 'минут', später: 'позже', erklärt: 'объясняет', mach: 'сделай', zuerst: 'сначала', liste: 'список', dauert: 'длится, занимает', kannst: 'можешь', früh: 'рано', machen: 'делать', dann: 'тогда', hast: 'имеешь', abend: 'вечер', keinen: 'никакого', stress: 'стресс', danke: 'спасибо', mache: 'буду делать', ab: 'с (о времени)', so: 'так', stressiger: 'напряжённый', wer: 'кто', was: 'что', wie: 'как', viele: 'много', zwanzig: 'двадцать', vierzig: 'сорок', fünf: 'пять' },
      questions: [
        { q: 'Wie viele Gäste hat die Gruppe?', ru: 'Сколько гостей в группе?', options: ['Dreißig', 'Zwanzig', 'Vierzig'], answer: 'Dreißig' },
        { q: 'Was ist um achtzehn Uhr noch nicht fertig?', ru: 'Что в восемнадцать часов ещё не готово?', options: ['Die Kräuter und die Zwiebeln', 'Die Soßen', 'Die Kartoffeln'], answer: 'Die Kräuter und die Zwiebeln' },
        { q: 'Wer hilft Lisa?', ru: 'Кто помогает Лизе?', options: ['Taras', 'Herr Brandt', 'Oksana'], answer: 'Taras' },
      ],
      translate: [
        { de: 'Heute brauchen wir die doppelte Menge.', ru: 'Сегодня нам нужно двойное количество.', wrongRu: ['Сегодня нам нужно половину.', 'Завтра нам нужно двойное количество.'] },
        { de: 'Alles muss rechtzeitig fertig sein.', ru: 'Всё должно быть готово вовремя.', wrongRu: ['Ничего не должно быть готово.', 'Всё должно быть готово завтра.'] },
        { de: 'Mach zuerst eine Liste.', ru: 'Сначала составь список.', wrongRu: ['Потом составь список.', 'Сначала прочитай рецепт.'] },
      ],
    },
  ],
};
