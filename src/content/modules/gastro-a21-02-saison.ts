import type { Module } from '../types.ts';

// A2.1 gastro 02: seasonal menu — asparagus in spring, pumpkin in autumn (lesson 0); the chef changes the menu, the market (lesson 1).

export const module: Module = {
  id: 'gastro-a21-02-saison', sphere: 'gastro', level: 'A2.1',
  title: 'Speisekarte und Saison', subtitle: 'Спаржа весной, тыква осенью: сезонное меню и почему оно меняется.',
  words: [
    { id: 'gas-a21-02-saison', icon: 'CalendarRange', de: 'Saison', pos: 'noun', article: 'die', plural: 'Saisons', ru: 'сезон', note: 'Произносится [zɛˈzɔ̃ː]. die Hochsaison — высокий сезон (в отеле).', collocation: { de: 'in der Saison', ru: 'в сезон' }, example: { de: 'Im Sommer ist im Hotel Hochsaison.', ru: 'Летом в отеле высокий сезон.', cloze: 'Hochsaison' } },
    { id: 'gas-a21-02-saisonal', icon: 'Leaf', de: 'saisonal', pos: 'adj', ru: 'сезонный', example: { de: 'Wir kochen saisonal und regional.', ru: 'Мы готовим из сезонных и местных продуктов.', cloze: 'saisonal' } },
    { id: 'gas-a21-02-spargel', icon: 'Sprout', imageQuery: 'white asparagus', de: 'Spargel', pos: 'noun', article: 'der', ru: 'спаржа', note: 'В Германии культ белой спаржи: сезон с апреля до 24 июня. Spargel mit Sauce hollandaise.', example: { de: 'Im Mai essen alle Deutschen Spargel.', ru: 'В мае все немцы едят спаржу.', cloze: 'Spargel' } },
    { id: 'gas-a21-02-erdbeere', icon: 'Cherry', imageQuery: 'strawberries', de: 'Erdbeere', pos: 'noun', article: 'die', plural: 'Erdbeeren', ru: 'клубника', parts: ['Erd', 'beere'], example: { de: 'Zum Nachtisch gibt es frische Erdbeeren.', ru: 'На десерт свежая клубника.', cloze: 'Erdbeeren' } },
    { id: 'gas-a21-02-kuerbis', icon: 'Circle', imageQuery: 'pumpkin', de: 'Kürbis', pos: 'noun', article: 'der', plural: 'Kürbisse', ru: 'тыква', note: 'die Kürbissuppe — тыквенный суп, типичный осенью.', example: { de: 'Im Herbst gibt es Kürbissuppe.', ru: 'Осенью есть тыквенный суп.', cloze: 'Kürbissuppe' } },
    { id: 'gas-a21-02-pilz', icon: 'Sprout', imageQuery: 'mushrooms', de: 'Pilz', pos: 'noun', article: 'der', plural: 'Pilze', ru: 'гриб', note: 'Шампиньоны — Champignons, лисички — Pfifferlinge.', example: { de: 'Die Pilze kommen aus dem Wald.', ru: 'Грибы из леса.', cloze: 'Pilze' } },
    { id: 'gas-a21-02-wild', icon: 'Trees', imageQuery: 'venison dish', de: 'Wild', pos: 'noun', article: 'das', ru: 'дичь', note: 'der Hirsch — олень, das Reh — косуля, das Wildschwein — кабан. Сезон: осень.', example: { de: 'Im Herbst steht Wild auf der Karte.', ru: 'Осенью в меню дичь.', cloze: 'Wild' } },
    { id: 'gas-a21-02-fruehling', icon: 'Flower2', de: 'Frühling', pos: 'noun', article: 'der', plural: 'Frühlinge', ru: 'весна', collocation: { de: 'im Frühling', ru: 'весной' }, example: { de: 'Im Frühling beginnt die Spargelzeit.', ru: 'Весной начинается сезон спаржи.', cloze: 'Frühling' } },

    { id: 'gas-a21-02-sommer', icon: 'Sun', de: 'Sommer', pos: 'noun', article: 'der', plural: 'Sommer', ru: 'лето', collocation: { de: 'im Sommer', ru: 'летом' }, example: { de: 'Im Sommer sitzen die Gäste draußen.', ru: 'Летом гости сидят на улице.', cloze: 'Sommer' } },
    { id: 'gas-a21-02-herbst', icon: 'Leaf', de: 'Herbst', pos: 'noun', article: 'der', plural: 'Herbste', ru: 'осень', collocation: { de: 'im Herbst', ru: 'осенью' }, example: { de: 'Im Herbst gibt es viele Pilze.', ru: 'Осенью много грибов.', cloze: 'Herbst' } },
    { id: 'gas-a21-02-winter', icon: 'Snowflake', de: 'Winter', pos: 'noun', article: 'der', plural: 'Winter', ru: 'зима', collocation: { de: 'im Winter', ru: 'зимой' }, example: { de: 'Im Winter möchten die Gäste warme Gerichte.', ru: 'Зимой гости хотят горячих блюд.', cloze: 'Winter' } },
    { id: 'gas-a21-02-aendern', icon: 'RefreshCw', de: 'ändern', pos: 'verb', ru: 'менять, изменять', forms: 'er ändert · hat geändert', note: 'sich ändern — меняться. Die Karte ändert sich jede Saison.', example: { de: 'Wir ändern die Speisekarte viermal im Jahr.', ru: 'Мы меняем меню четыре раза в год.', cloze: 'ändern' } },
    { id: 'gas-a21-02-angebot', icon: 'BadgePercent', de: 'Angebot', pos: 'noun', article: 'das', plural: 'Angebote', ru: 'предложение; акция', note: 'im Angebot — по акции. das Mittagsangebot — обеденное предложение.', example: { de: 'Unser Angebot im Mai: Spargel mit Schinken.', ru: 'Наше предложение в мае: спаржа с ветчиной.', cloze: 'Angebot' } },
    { id: 'gas-a21-02-frisch', icon: 'Sparkles', de: 'frisch', pos: 'adj', ru: 'свежий', note: 'frisch gekocht — только что приготовленный.', example: { de: 'Der Spargel ist heute ganz frisch.', ru: 'Спаржа сегодня совсем свежая.', cloze: 'frisch' } },
    { id: 'gas-a21-02-markt', icon: 'Store', imageQuery: 'farmers market vegetables', de: 'Markt', pos: 'noun', article: 'der', plural: 'Märkte', ru: 'рынок', note: 'der Wochenmarkt — рынок по определённым дням недели.', example: { de: 'Herr Brandt kauft das Gemüse auf dem Markt.', ru: 'Господин Брандт покупает овощи на рынке.', cloze: 'Markt' } },
    { id: 'gas-a21-02-ernte', icon: 'Wheat', de: 'Ernte', pos: 'noun', article: 'die', plural: 'Ernten', ru: 'урожай', note: 'ernten — собирать урожай.', example: { de: 'Die Ernte war dieses Jahr gut.', ru: 'Урожай в этом году был хороший.', cloze: 'Ernte' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Jede Saison eine neue Karte',
      de: `Im Lindenhof wechselt die Speisekarte jede Saison. Herr Brandt sagt: „Ich koche saisonal. Das heißt, ich koche mit Gemüse und Obst, das gerade frisch ist.“

Im Frühling ist Spargelzeit. Dann essen die Deutschen sehr viel weißen Spargel, oft mit Kartoffeln und Schinken. Im Sommer gibt es Erdbeeren, Salate und leichte Fischgerichte. Die Gäste sitzen draußen im Garten.

Im Herbst kommen Pilze, Kürbis und Wild auf die Karte. Die Kürbissuppe ist sehr beliebt. Im Winter möchten die Gäste warme und schwere Gerichte, zum Beispiel Gänsebraten mit Rotkohl. Oksana findet das gut: So wird die Arbeit nie langweilig.`,
      ru: `В «Линденхофе» меню меняется каждый сезон. Господин Брандт говорит: «Я готовлю по сезону. Это значит, я готовлю из овощей и фруктов, которые сейчас свежие».

Весной время спаржи. Тогда немцы едят очень много белой спаржи, часто с картофелем и ветчиной. Летом есть клубника, салаты и лёгкие рыбные блюда. Гости сидят на улице в саду.

Осенью в меню появляются грибы, тыква и дичь. Тыквенный суп очень популярен. Зимой гости хотят горячих и сытных блюд, например жареного гуся с красной капустой. Оксане это нравится: так работа никогда не становится скучной.`,
      gloss: { lindenhof: 'Линденхоф (название)', brandt: 'Брандт (фамилия)', oksana: 'Оксана (имя)', herr: 'господин', jede: 'каждый', speisekarte: 'меню', sagt: 'говорит', koche: 'готовлю', heißt: '(das heißt) это значит', gemüse: 'овощи', obst: 'фрукты', gerade: 'сейчас, как раз', spargelzeit: 'сезон спаржи', dann: 'тогда', essen: 'едят', deutschen: 'немцы', sehr: 'очень', viel: 'много', weißen: 'белой', oft: 'часто', kartoffeln: 'картофель', schinken: 'ветчина', salate: 'салаты', leichte: 'лёгкие', fischgerichte: 'рыбные блюда', gäste: 'гости', sitzen: 'сидят', draußen: 'на улице', garten: 'сад', kommen: 'приходят, появляются', karte: 'меню', kürbissuppe: 'тыквенный суп', beliebt: 'популярный', möchten: 'хотят', warme: 'тёплые, горячие', schwere: 'тяжёлые, сытные', gerichte: 'блюда', zum: '(zum Beispiel) например', beispiel: 'пример', gänsebraten: 'жареный гусь', rotkohl: 'красная капуста', findet: 'находит, считает', so: 'так', wird: 'становится', arbeit: 'работа', nie: 'никогда', langweilig: 'скучный', was: 'что', wann: 'когда', wo: 'где', fisch: 'рыба', drinnen: 'внутри' },
      questions: [
        { q: 'Wann ist Spargelzeit?', ru: 'Когда сезон спаржи?', options: ['Im Frühling', 'Im Herbst', 'Im Winter'], answer: 'Im Frühling' },
        { q: 'Was kommt im Herbst auf die Karte?', ru: 'Что появляется в меню осенью?', options: ['Pilze, Kürbis und Wild', 'Erdbeeren', 'Spargel'], answer: 'Pilze, Kürbis und Wild' },
        { q: 'Wo sitzen die Gäste im Sommer?', ru: 'Где сидят гости летом?', options: ['Draußen im Garten', 'An der Theke', 'Drinnen'], answer: 'Draußen im Garten' },
      ],
      translate: [
        { de: 'Die Speisekarte wechselt jede Saison.', ru: 'Меню меняется каждый сезон.', wrongRu: ['Меню никогда не меняется.', 'Меню меняется каждую неделю.'] },
        { de: 'Im Herbst gibt es Kürbissuppe.', ru: 'Осенью есть тыквенный суп.', wrongRu: ['Весной есть тыквенный суп.', 'Осенью есть грибной суп.'] },
        { de: 'Im Winter möchten die Gäste warme Gerichte.', ru: 'Зимой гости хотят горячих блюд.', wrongRu: ['Летом гости хотят горячих блюд.', 'Зимой гости хотят лёгких блюд.'] },
      ],
    },
    {
      lesson: 1, title: 'Auf dem Markt',
      de: `Am Samstag fährt Herr Brandt früh am Morgen auf den Wochenmarkt. Heute darf Taras mitkommen. Taras ist jetzt kein Küchenhelfer mehr, sondern Jungkoch.

Auf dem Markt gibt es viele Stände. Ein Bauer verkauft Pilze und Kürbisse. Er sagt: „Die Ernte war dieses Jahr sehr gut, weil es viel geregnet hat.“ Herr Brandt probiert einen Pilz und kauft zehn Kilo.

Taras fragt: „Warum kaufen wir nicht im Großmarkt? Das ist billiger.“ Herr Brandt antwortet: „Weil die Sachen hier frischer sind. Und die Gäste sehen auf der Karte, dass wir regional kochen. Das ist ein gutes Angebot für sie.“`,
      ru: `В субботу господин Брандт рано утром едет на рынок. Сегодня Тарасу можно поехать с ним. Тарас теперь уже не помощник на кухне, а молодой повар.

На рынке много прилавков. Фермер продаёт грибы и тыквы. Он говорит: «Урожай в этом году был очень хороший, потому что было много дождей». Господин Брандт пробует гриб и покупает десять килограммов.

Тарас спрашивает: «Почему мы не покупаем на оптовом рынке? Там дешевле». Господин Брандт отвечает: «Потому что продукты здесь свежее. И гости видят в меню, что мы готовим из местного. Это хорошее предложение для них».`,
      gloss: { herrn: 'господину, господина', oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', brandt: 'Брандт (фамилия)', taras: 'Тарас (имя)', herr: 'господин', am: 'в (an + dem)', samstag: 'суббота', fährt: 'едет', früh: 'рано', morgen: 'утро', wochenmarkt: 'рынок (раз в неделю)', heute: 'сегодня', darf: 'можно, разрешено', mitkommen: 'пойти/поехать вместе', jetzt: 'теперь', kein: 'не, никакой', küchenhelfer: 'помощник на кухне', mehr: 'больше (kein … mehr — уже не)', sondern: 'а (после отрицания)', jungkoch: 'молодой повар', viele: 'много', stände: 'прилавки', bauer: 'фермер, крестьянин', verkauft: 'продаёт', kürbisse: 'тыквы', sagt: 'говорит', dieses: 'этот', jahr: 'год', sehr: 'очень', weil: 'потому что', viel: 'много', geregnet: '(hat geregnet) шёл дождь', probiert: 'пробует', kauft: 'покупает', zehn: 'десять', kilo: 'килограмм', fragt: 'спрашивает', warum: 'почему', kaufen: 'покупаем', großmarkt: 'оптовый рынок', billiger: 'дешевле', antwortet: 'отвечает', sachen: 'вещи, продукты', hier: 'здесь', frischer: 'свежее', sehen: 'видят', karte: 'меню', dass: 'что (союз)', regional: 'из местных продуктов', kochen: 'готовим', gutes: 'хорошее', für: 'для', wer: 'кто', was: 'что', wie: 'как', fünf: 'пять', zwanzig: 'двадцать', billig: 'дешёвый' },
      questions: [
        { q: 'Wer fährt mit Herrn Brandt auf den Markt?', ru: 'Кто едет с господином Брандтом на рынок?', options: ['Taras', 'Oksana', 'Mehmet'], answer: 'Taras' },
        { q: 'Warum war die Ernte gut?', ru: 'Почему урожай был хорошим?', options: ['Weil es viel geregnet hat.', 'Weil es billig war.', 'Weil der Sommer kurz war.'], answer: 'Weil es viel geregnet hat.' },
        { q: 'Wie viel Kilo Pilze kauft Herr Brandt?', ru: 'Сколько килограммов грибов покупает господин Брандт?', options: ['Zehn', 'Fünf', 'Zwanzig'], answer: 'Zehn' },
      ],
      translate: [
        { de: 'Die Ernte war dieses Jahr sehr gut.', ru: 'Урожай в этом году был очень хороший.', wrongRu: ['Урожай в этом году был плохой.', 'Урожай в прошлом году был очень хороший.'] },
        { de: 'Die Sachen hier sind frischer.', ru: 'Продукты здесь свежее.', wrongRu: ['Продукты здесь дешевле.', 'Продукты там свежее.'] },
        { de: 'Taras ist jetzt Jungkoch.', ru: 'Тарас теперь молодой повар.', wrongRu: ['Тарас теперь шеф-повар.', 'Тарас теперь помощник на кухне.'] },
      ],
    },
  ],
};
