import type { Module } from '../types.ts';

// A2.1 gastro 08: wine and bar — wine list, dry / sweet, opening a bottle (lesson 0); an evening at the hotel bar (lesson 1).

export const module: Module = {
  id: 'gastro-a21-08-wein-bar', sphere: 'gastro', level: 'A2.1',
  title: 'Wein und Bar', subtitle: 'Сухое или сладкое, какое вино к рыбе, как открыть бутылку и работать за баром.',
  words: [
    { id: 'gas-a21-08-weinkarte', icon: 'BookOpen', imageQuery: 'wine list restaurant', de: 'Weinkarte', pos: 'noun', article: 'die', plural: 'Weinkarten', ru: 'винная карта', parts: ['Wein', 'karte'], example: { de: 'Darf ich Ihnen die Weinkarte bringen?', ru: 'Принести вам винную карту?', cloze: 'Weinkarte' } },
    { id: 'gas-a21-08-rotwein', icon: 'Wine', imageQuery: 'glass of red wine', de: 'Rotwein', pos: 'noun', article: 'der', plural: 'Rotweine', ru: 'красное вино', parts: ['Rot', 'wein'], note: 'Красное подают при комнатной температуре, около 16–18 °C.', example: { de: 'Zum Rindfleisch passt ein kräftiger Rotwein.', ru: 'К говядине подходит насыщенное красное вино.', cloze: 'Rotwein' } },
    { id: 'gas-a21-08-weisswein', icon: 'Wine', imageQuery: 'glass of white wine', de: 'Weißwein', pos: 'noun', article: 'der', plural: 'Weißweine', ru: 'белое вино', parts: ['Weiß', 'wein'], note: 'Белое подают охлаждённым, около 8–10 °C. Riesling — известный немецкий сорт.', example: { de: 'Der Weißwein muss gut gekühlt sein.', ru: 'Белое вино должно быть хорошо охлаждено.', cloze: 'Weißwein' } },
    { id: 'gas-a21-08-trocken', icon: 'Sun', de: 'trocken', pos: 'adj', ru: 'сухой', note: 'trocken — сухое, halbtrocken — полусухое, lieblich / süß — сладкое.', example: { de: 'Ich trinke lieber trockenen Wein.', ru: 'Я предпочитаю сухое вино.', cloze: 'trockenen' } },
    { id: 'gas-a21-08-suess', icon: 'Candy', de: 'süß', pos: 'adj', ru: 'сладкий', example: { de: 'Dieser Wein ist mir zu süß.', ru: 'Это вино для меня слишком сладкое.', cloze: 'süß' } },
    { id: 'gas-a21-08-rebsorte', icon: 'Grape', imageQuery: 'grapes vineyard', de: 'Rebsorte', pos: 'noun', article: 'die', plural: 'Rebsorten', ru: 'сорт винограда', parts: ['Reb', 'sorte'], note: 'Riesling, Grauburgunder, Spätburgunder — немецкие сорта.', example: { de: 'Riesling ist eine typisch deutsche Rebsorte.', ru: 'Рислинг — типично немецкий сорт винограда.', cloze: 'Rebsorte' } },
    { id: 'gas-a21-08-jahrgang', icon: 'Calendar', de: 'Jahrgang', pos: 'noun', article: 'der', plural: 'Jahrgänge', ru: 'год урожая (вина)', parts: ['Jahr', 'gang'], example: { de: 'Welcher Jahrgang ist dieser Wein?', ru: 'Какого года это вино?', cloze: 'Jahrgang' } },
    { id: 'gas-a21-08-korken', icon: 'Circle', imageQuery: 'wine cork', de: 'Korken', pos: 'noun', article: 'der', plural: 'Korken', ru: 'пробка', note: 'Der Wein korkt. — У вина пробковый привкус (брак).', example: { de: 'Der Korken ist abgebrochen.', ru: 'Пробка сломалась.', cloze: 'Korken' } },

    { id: 'gas-a21-08-korkenzieher', icon: 'Wrench', imageQuery: 'waiter corkscrew', de: 'Korkenzieher', pos: 'noun', article: 'der', plural: 'Korkenzieher', ru: 'штопор', parts: ['Korken', 'zieher'], example: { de: 'Jeder Kellner hat einen Korkenzieher in der Tasche.', ru: 'У каждого официанта в кармане штопор.', cloze: 'Korkenzieher' } },
    { id: 'gas-a21-08-einschenken', icon: 'Wine', de: 'einschenken', pos: 'verb', ru: 'наливать (напиток гостю)', forms: 'er schenkt ein · hat eingeschenkt', note: 'Сначала немного наливают тому, кто заказал, — попробовать. Darf ich nachschenken? — Подлить?', example: { de: 'Oksana schenkt zuerst dem Gast ein, der bestellt hat.', ru: 'Оксана сначала наливает гостю, который заказал.', cloze: 'schenkt' } },
    { id: 'gas-a21-08-passen', icon: 'Puzzle', de: 'passen', pos: 'verb', ru: 'подходить (к чему-то)', forms: 'es passt · hat gepasst', note: 'passen zu + Dat: Der Wein passt gut zum Fisch.', collocation: { de: 'gut zum Fisch passen', ru: 'хорошо подходить к рыбе' }, example: { de: 'Welcher Wein passt zum Fisch?', ru: 'Какое вино подходит к рыбе?', cloze: 'passt' } },
    { id: 'gas-a21-08-barkeeper', icon: 'Martini', imageQuery: 'bartender', de: 'Barkeeper', pos: 'noun', article: 'der', plural: 'Barkeeper', ru: 'бармен', note: 'die Barkeeperin. Также говорят der Barmann.', example: { de: 'Der Barkeeper mixt einen Cocktail.', ru: 'Бармен смешивает коктейль.', cloze: 'Barkeeper' } },
    { id: 'gas-a21-08-cocktail', icon: 'Martini', imageQuery: 'cocktail glass', de: 'Cocktail', pos: 'noun', article: 'der', plural: 'Cocktails', ru: 'коктейль', example: { de: 'Am Freitag gibt es Cocktails zum halben Preis.', ru: 'В пятницу коктейли за полцены.', cloze: 'Cocktails' } },
    { id: 'gas-a21-08-eiswuerfel', icon: 'Box', imageQuery: 'ice cubes', de: 'Eiswürfel', pos: 'noun', article: 'der', plural: 'Eiswürfel', ru: 'кубик льда', parts: ['Eis', 'würfel'], note: 'Mit Eis? — Со льдом?', example: { de: 'Möchten Sie Eiswürfel in die Cola?', ru: 'Хотите лёд в колу?', cloze: 'Eiswürfel' } },
    { id: 'gas-a21-08-alkoholfrei', icon: 'GlassWater', de: 'alkoholfrei', pos: 'adj', ru: 'безалкогольный', note: 'Alkoholfreies Bier — популярно в Германии.', example: { de: 'Haben Sie auch alkoholfreie Cocktails?', ru: 'У вас есть и безалкогольные коктейли?', cloze: 'alkoholfreie' } },
    { id: 'gas-a21-08-betrunken', icon: 'TriangleAlert', de: 'betrunken', pos: 'adj', ru: 'пьяный', note: 'Сильно пьяным гостям алкоголь не продают — это требование закона.', example: { de: 'Der Gast ist betrunken und bekommt keinen Alkohol mehr.', ru: 'Гость пьян, и алкоголь ему больше не наливают.', cloze: 'betrunken' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Welcher Wein passt?',
      de: `Herr und Frau Krüger feiern ihren Hochzeitstag. Sie bestellen Lachs und Rinderfilet. Herr Krüger fragt: „Können Sie uns einen Wein empfehlen?“

Oksana bringt die Weinkarte. Sie erklärt: „Zum Fisch passt ein trockener Weißwein, zum Beispiel ein Riesling aus der Pfalz. Zum Rindfleisch empfehle ich einen Rotwein.“ Frau Krüger sagt: „Ich mag keinen süßen Wein. Ist der Riesling wirklich trocken?“ Oksana antwortet: „Ja, er ist trocken und frisch. Der Jahrgang war sehr gut.“

Die Krügers nehmen eine Flasche Riesling. Oksana zeigt die Flasche, öffnet sie vorsichtig mit dem Korkenzieher und legt den Korken auf den Tisch. Dann schenkt sie ein bisschen ein. Herr Krüger probiert und nickt. Erst danach schenkt Oksana beiden ein.`,
      ru: `Господин и госпожа Крюгер празднуют годовщину свадьбы. Они заказывают лосося и говяжье филе. Господин Крюгер спрашивает: «Можете посоветовать нам вино?»

Оксана приносит винную карту. Она объясняет: «К рыбе подходит сухое белое вино, например рислинг из Пфальца. К говядине я советую красное вино». Госпожа Крюгер говорит: «Я не люблю сладкое вино. Рислинг правда сухой?» Оксана отвечает: «Да, он сухой и свежий. Год урожая был очень хороший».

Крюгеры берут бутылку рислинга. Оксана показывает бутылку, осторожно открывает её штопором и кладёт пробку на стол. Потом наливает немного. Господин Крюгер пробует и кивает. Только после этого Оксана наливает обоим.`,
      gloss: { süßer: 'сладкий', krüger: 'Крюгер (фамилия)', krügers: 'Крюгеры (семья)', oksana: 'Оксана (имя)', pfalz: 'Пфальц (винный регион)', riesling: 'рислинг (сорт вина)', herr: 'господин', frau: 'госпожа', feiern: 'празднуют', ihren: 'свою', hochzeitstag: 'годовщина свадьбы', bestellen: 'заказывают', lachs: 'лосось', rinderfilet: 'говяжье филе', fragt: 'спрашивает', können: 'можете', uns: 'нам', wein: 'вино', empfehlen: 'посоветовать', bringt: 'приносит', erklärt: 'объясняет', zum: 'к (zu + dem); (zum Beispiel) например', fisch: 'рыба', trockener: 'сухое', beispiel: 'пример', rindfleisch: 'говядина', empfehle: 'советую', sagt: 'говорит', mag: 'люблю', keinen: 'не, никакого', süßen: 'сладкое', wirklich: 'действительно', antwortet: 'отвечает', ja: 'да', frisch: 'свежий', war: 'был', sehr: 'очень', gut: 'хороший', nehmen: 'берут', flasche: 'бутылка', zeigt: 'показывает', öffnet: 'открывает', vorsichtig: 'осторожно', legt: 'кладёт', tisch: 'стол', dann: 'потом', schenkt: '(schenkt ein) наливает', bisschen: '(ein bisschen) немного', ein: '(einschenken) приставка; один', probiert: 'пробует', nickt: 'кивает', erst: 'только', danach: 'после этого', beiden: 'обоим', was: 'что', wer: 'кто', welcher: 'какой', bier: 'пиво', sekt: 'игристое' },
      questions: [
        { q: 'Was feiern die Krügers?', ru: 'Что празднуют Крюгеры?', options: ['Ihren Hochzeitstag', 'Einen Geburtstag', 'Ein Jubiläum'], answer: 'Ihren Hochzeitstag' },
        { q: 'Welcher Wein passt zum Fisch?', ru: 'Какое вино подходит к рыбе?', options: ['Ein trockener Weißwein', 'Ein süßer Rotwein', 'Sekt'], answer: 'Ein trockener Weißwein' },
        { q: 'Wer probiert den Wein zuerst?', ru: 'Кто первым пробует вино?', options: ['Herr Krüger', 'Frau Krüger', 'Oksana'], answer: 'Herr Krüger' },
      ],
      translate: [
        { de: 'Können Sie uns einen Wein empfehlen?', ru: 'Можете посоветовать нам вино?', wrongRu: ['Можете принести нам пиво?', 'Можете открыть нам вино?'] },
        { de: 'Zum Fisch passt ein trockener Weißwein.', ru: 'К рыбе подходит сухое белое вино.', wrongRu: ['К рыбе подходит сладкое красное вино.', 'К мясу подходит сухое белое вино.'] },
        { de: 'Ich mag keinen süßen Wein.', ru: 'Я не люблю сладкое вино.', wrongRu: ['Я люблю сладкое вино.', 'Я не люблю сухое вино.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Abend an der Bar',
      de: `Am Wochenende hilft Mehmet abends an der Hotelbar. Der Barkeeper heißt Kai. Er zeigt Mehmet, wie man einen Cocktail mixt: Eiswürfel, Rum, Limette und Minze.

Viele Gäste bestellen Bier oder Wein. Eine junge Frau fragt: „Haben Sie auch alkoholfreie Cocktails?“ Kai macht ihr einen Cocktail mit Saft und Ingwer. Sie findet ihn super.

Gegen Mitternacht wird ein Mann laut. Er hat schon sechs Bier getrunken und ist betrunken. Er möchte noch einen Whisky. Kai sagt freundlich, aber klar: „Tut mir leid, für heute ist Schluss. Ich kann Ihnen gern ein Wasser bringen oder ein Taxi rufen.“ Mehmet lernt: Ein guter Barkeeper muss auch Nein sagen können.`,
      ru: `По выходным Мехмет вечерами помогает в баре отеля. Бармена зовут Кай. Он показывает Мехмету, как смешивают коктейль: кубики льда, ром, лайм и мята.

Многие гости заказывают пиво или вино. Молодая женщина спрашивает: «У вас есть и безалкогольные коктейли?» Кай делает ей коктейль с соком и имбирём. Ей очень нравится.

Около полуночи один мужчина начинает шуметь. Он уже выпил шесть кружек пива и пьян. Он хочет ещё виски. Кай говорит вежливо, но ясно: «Мне жаль, на сегодня хватит. Я с удовольствием принесу вам воды или вызову такси». Мехмет понимает: хороший бармен должен уметь и говорить «нет».`,
      gloss: { alkoholfreien: 'безалкогольный', jonas: 'Йонас (имя)', mehmet: 'Мехмет (имя)', kai: 'Кай (имя)', am: 'на (an + dem)', wochenende: 'выходные', hilft: 'помогает', abends: 'по вечерам', an: 'в, у', hotelbar: 'бар отеля', heißt: 'зовут', zeigt: 'показывает', wie: 'как', man: '(безличное) люди, его', mixt: 'смешивает', rum: 'ром', limette: 'лайм', minze: 'мята', viele: 'многие', gäste: 'гости', bestellen: 'заказывают', bier: 'пиво', oder: 'или', wein: 'вино', junge: 'молодая', frau: 'женщина', fragt: 'спрашивает', haben: 'имеете', auch: 'тоже', macht: 'делает', ihr: 'ей', saft: 'сок', ingwer: 'имбирь', findet: 'находит, считает', ihn: 'его', super: 'супер', gegen: 'около', mitternacht: 'полночь', wird: 'становится', mann: 'мужчина', laut: 'громкий, шумный', hat: '(hat getrunken) выпил', schon: 'уже', sechs: 'шесть', getrunken: 'выпито', möchte: 'хочет', noch: 'ещё', whisky: 'виски', sagt: 'говорит', freundlich: 'вежливо, дружелюбно', aber: 'но', klar: 'ясно', tut: '(tut mir leid) мне жаль', mir: 'мне', leid: '(es tut mir leid) жаль', für: 'на, для', heute: 'сегодня', schluss: 'конец, хватит', kann: 'могу', ihnen: 'вам', gern: 'с удовольствием', wasser: 'вода', bringen: 'принести', taxi: 'такси', rufen: 'вызвать', lernt: 'учится, понимает', guter: 'хороший', muss: 'должен', nein: 'нет', sagen: 'говорить', können: 'уметь, мочь', was: 'что', wer: 'кто', vier: 'четыре', acht: 'восемь', kaffee: 'кофе' },
      questions: [
        { q: 'Wie heißt der Barkeeper?', ru: 'Как зовут бармена?', options: ['Kai', 'Mehmet', 'Jonas'], answer: 'Kai' },
        { q: 'Was bekommt die junge Frau?', ru: 'Что получает молодая женщина?', options: ['Einen alkoholfreien Cocktail', 'Einen Whisky', 'Ein Bier'], answer: 'Einen alkoholfreien Cocktail' },
        { q: 'Wie viel Bier hat der Mann getrunken?', ru: 'Сколько пива выпил мужчина?', options: ['Sechs', 'Vier', 'Acht'], answer: 'Sechs' },
      ],
      translate: [
        { de: 'Haben Sie auch alkoholfreie Cocktails?', ru: 'У вас есть и безалкогольные коктейли?', wrongRu: ['У вас есть только безалкогольные коктейли?', 'У вас есть и безалкогольное пиво?'] },
        { de: 'Tut mir leid, für heute ist Schluss.', ru: 'Мне жаль, на сегодня хватит.', wrongRu: ['Мне жаль, мы сегодня закрыты.', 'Отлично, на сегодня всё.'] },
        { de: 'Ich kann Ihnen ein Taxi rufen.', ru: 'Я могу вызвать вам такси.', wrongRu: ['Я не могу вызвать вам такси.', 'Я могу принести вам воды.'] },
      ],
    },
  ],
};
