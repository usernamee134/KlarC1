import type { Module } from '../types.ts';

// A2.2 gastro 07: banquet — planning a wedding for 80 guests (lesson 0); the evening itself: courses, speech, toast, cake (lesson 1).

export const module: Module = {
  id: 'gastro-a22-07-bankett', sphere: 'gastro', level: 'A2.2',
  title: 'Bankett', subtitle: 'Свадьба на 80 гостей: зал, рассадка, план вечера, тосты и торт.',
  words: [
    { id: 'gas-a22-07-bankett', icon: 'PartyPopper', imageQuery: 'banquet hall tables', de: 'Bankett', pos: 'noun', article: 'das', plural: 'Bankette', ru: 'банкет', note: 'die Bankettabteilung — банкетный отдел отеля.', example: { de: 'Am Samstag haben wir ein großes Bankett.', ru: 'В субботу у нас большой банкет.', cloze: 'Bankett' } },
    { id: 'gas-a22-07-hochzeitsgesellschaft', icon: 'Heart', imageQuery: 'wedding reception guests', de: 'Hochzeitsgesellschaft', pos: 'noun', article: 'die', plural: 'Hochzeitsgesellschaften', ru: 'гости свадьбы, свадебное торжество', parts: ['Hochzeits', 'gesellschaft'], note: 'die Gesellschaft — общество; в ресторане: группа гостей на празднике.', example: { de: 'Die Hochzeitsgesellschaft kommt um sechzehn Uhr.', ru: 'Гости свадьбы приходят в шестнадцать часов.', cloze: 'Hochzeitsgesellschaft' } },
    { id: 'gas-a22-07-brautpaar', icon: 'Users', de: 'Brautpaar', pos: 'noun', article: 'das', plural: 'Brautpaare', ru: 'жених и невеста, молодожёны', parts: ['Braut', 'paar'], note: 'die Braut — невеста, der Bräutigam — жених.', example: { de: 'Das Brautpaar sitzt in der Mitte.', ru: 'Молодожёны сидят в центре.', cloze: 'Brautpaar' } },
    { id: 'gas-a22-07-festsaal', icon: 'Building', imageQuery: 'banquet hall', de: 'Festsaal', pos: 'noun', article: 'der', plural: 'Festsäle', ru: 'праздничный зал', parts: ['Fest', 'saal'], example: { de: 'Der Festsaal hat Platz für hundert Personen.', ru: 'Праздничный зал вмещает сто человек.', cloze: 'Festsaal' } },
    { id: 'gas-a22-07-bestuhlung', icon: 'Armchair', de: 'Bestuhlung', pos: 'noun', article: 'die', ru: 'расстановка столов и стульев', note: 'Варианты: Bankettbestuhlung (круглые столы), Reihenbestuhlung (рядами).', example: { de: 'Welche Bestuhlung wünschen Sie?', ru: 'Какую расстановку мебели вы хотите?', cloze: 'Bestuhlung' } },
    { id: 'gas-a22-07-gang', icon: 'ListOrdered', de: 'Gang', pos: 'noun', article: 'der', plural: 'Gänge', ru: 'блюдо (часть меню), перемена блюд', note: 'ein Menü mit vier Gängen — меню из четырёх блюд.', collocation: { de: 'ein Menü mit vier Gängen', ru: 'меню из четырёх блюд' }, example: { de: 'Der zweite Gang ist eine Suppe.', ru: 'Второе блюдо — суп.', cloze: 'Gang' } },
    { id: 'gas-a22-07-tischordnung', icon: 'LayoutGrid', de: 'Tischordnung', pos: 'noun', article: 'die', plural: 'Tischordnungen', ru: 'план рассадки', parts: ['Tisch', 'ordnung'], example: { de: 'Die Tischordnung hängt am Eingang.', ru: 'План рассадки висит у входа.', cloze: 'Tischordnung' } },
    { id: 'gas-a22-07-ablaufplan', icon: 'ClipboardList', de: 'Ablaufplan', pos: 'noun', article: 'der', plural: 'Ablaufpläne', ru: 'план мероприятия (по времени)', parts: ['Ablauf', 'plan'], note: 'Подробный план: кто, что и во сколько делает.', example: { de: 'Im Ablaufplan steht jede Uhrzeit.', ru: 'В плане указано каждое время.', cloze: 'Ablaufplan' } },

    { id: 'gas-a22-07-ansprache', icon: 'Mic', de: 'Ansprache', pos: 'noun', article: 'die', plural: 'Ansprachen', ru: 'обращение, (короткая) речь', note: 'eine Ansprache halten — выступить с речью. Во время речи не подают блюда!', collocation: { de: 'eine Ansprache halten', ru: 'выступить с речью' }, example: { de: 'Der Vater der Braut hält eine Ansprache.', ru: 'Отец невесты выступает с речью.', cloze: 'Ansprache' } },
    { id: 'gas-a22-07-trinkspruch', icon: 'Wine', de: 'Trinkspruch', pos: 'noun', article: 'der', plural: 'Trinksprüche', ru: 'тост', parts: ['Trink', 'spruch'], note: 'einen Trinkspruch ausbringen — произнести тост. Короче: Prost! / Zum Wohl!', example: { de: 'Nach dem Trinkspruch stoßen alle an.', ru: 'После тоста все чокаются.', cloze: 'Trinkspruch' } },
    { id: 'gas-a22-07-gedeck', icon: 'Utensils', imageQuery: 'place setting wedding table', de: 'Gedeck', pos: 'noun', article: 'das', plural: 'Gedecke', ru: 'куверт, сервировка на одного гостя', note: 'Тарелка, приборы, бокалы и салфетка на одно место. achtzig Gedecke — сервировка на 80 гостей.', example: { de: 'Wir brauchen achtzig Gedecke.', ru: 'Нам нужно восемьдесят кувертов.', cloze: 'Gedecke' } },
    { id: 'gas-a22-07-hochzeitstorte', icon: 'CakeSlice', imageQuery: 'wedding cake', de: 'Hochzeitstorte', pos: 'noun', article: 'die', plural: 'Hochzeitstorten', ru: 'свадебный торт', parts: ['Hochzeits', 'torte'], example: { de: 'Um Mitternacht kommt die Hochzeitstorte.', ru: 'В полночь выносят свадебный торт.', cloze: 'Hochzeitstorte' } },
    { id: 'gas-a22-07-blumenschmuck', icon: 'Flower2', de: 'Blumenschmuck', pos: 'noun', article: 'der', ru: 'цветочное оформление', parts: ['Blumen', 'schmuck'], example: { de: 'Der Blumenschmuck ist weiß und gold.', ru: 'Цветочное оформление бело-золотое.', cloze: 'Blumenschmuck' } },
    { id: 'gas-a22-07-gleichzeitig', icon: 'Timer', de: 'gleichzeitig', pos: 'adv', ru: 'одновременно', note: 'На банкете все гости одного стола получают блюдо одновременно.', example: { de: 'Alle Teller kommen gleichzeitig auf den Tisch.', ru: 'Все тарелки ставят на стол одновременно.', cloze: 'gleichzeitig' } },
    { id: 'gas-a22-07-aushilfe', icon: 'UserPlus', de: 'Aushilfe', pos: 'noun', article: 'die', plural: 'Aushilfen', ru: 'временный работник, подработка', note: 'als Aushilfe arbeiten — подрабатывать (часто студенты, Minijob).', example: { de: 'Für das Bankett brauchen wir vier Aushilfen.', ru: 'Для банкета нам нужны четверо временных работников.', cloze: 'Aushilfen' } },
    { id: 'gas-a22-07-empfang', icon: 'DoorOpen', de: 'Empfang', pos: 'noun', article: 'der', plural: 'Empfänge', ru: 'приём, встреча гостей', note: 'Также «ресепшен»: am Empfang. der Sektempfang — фуршет с игристым.', example: { de: 'Der Empfang beginnt um sechzehn Uhr.', ru: 'Встреча гостей начинается в шестнадцать часов.', cloze: 'Empfang' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Eine Hochzeit planen',
      de: `Anna und Kai wollen im Juni im Lindenhof heiraten. Zusammen mit Frau Albers planen sie das Bankett für achtzig Gäste. Der große Festsaal ist perfekt dafür.

Das Brautpaar wünscht runde Tische, also eine Bankettbestuhlung. Der Blumenschmuck soll weiß und gold sein, und sie brauchen achtzig Gedecke. Um sechzehn Uhr beginnt der Empfang mit Sekt auf der Terrasse. Danach gibt es ein Menü mit vier Gängen. Herr Brandt fragt nach Sonderwünschen: Zwei Gäste sind Vegetarier, ein Kind hat eine Nussallergie.

Oksana schreibt einen genauen Ablaufplan: Wann kommt welcher Gang? Wann sind die Ansprachen? Wann kommt die Hochzeitstorte? Für den Abend braucht sie außerdem vier Aushilfen.`,
      ru: `Анна и Кай хотят пожениться в июне в «Линденхофе». Вместе с госпожой Альберс они планируют банкет на восемьдесят гостей. Большой зал для этого идеален.

Молодожёны хотят круглые столы, то есть банкетную расстановку. Цветочное оформление должно быть бело-золотым, и нужно восемьдесят кувертов. В шестнадцать часов начинается встреча гостей с игристым на террасе. Потом будет меню из четырёх блюд. Господин Брандт спрашивает об особых пожеланиях: двое гостей — вегетарианцы, у одного ребёнка аллергия на орехи.

Оксана пишет точный план вечера: когда подаётся какое блюдо? Когда речи? Когда выносят свадебный торт? Кроме того, на вечер ей нужны четыре временных работника.`,
      gloss: { gängen: 'блюд (частей меню)', anna: 'Анна (имя)', kai: 'Кай (имя)', albers: 'Альберс (фамилия)', brandt: 'Брандт (фамилия)', oksana: 'Оксана (имя)', lindenhof: 'Линденхоф (название)', wollen: 'хотят', juni: 'июнь', heiraten: 'пожениться', zusammen: 'вместе', planen: 'планируют', achtzig: 'восемьдесят', großen: 'большой', perfekt: 'идеальный', dafür: 'для этого', wünscht: 'желает', runde: 'круглые', also: 'то есть', bankettbestuhlung: 'банкетная расстановка', soll: 'должен', gold: 'золото, золотой', sechzehn: 'шестнадцать', terrasse: 'терраса', danach: 'после этого', menü: 'меню (из нескольких блюд)', vier: 'четыре', fragt: 'спрашивает', sonderwünschen: 'особые пожелания', zwei: 'два', vegetarier: 'вегетарианцы', kind: 'ребёнок', nussallergie: 'аллергия на орехи', schreibt: 'пишет', genauen: 'точный', welcher: 'какой', reden: 'речи', abend: 'вечер', außerdem: 'кроме того', wie: 'как', viele: 'много', hundert: 'сто', sechs: 'шесть' },
      questions: [
        { q: 'Für wie viele Gäste ist das Bankett?', ru: 'На сколько гостей банкет?', options: ['Für achtzig', 'Für hundert', 'Für vierzig'], answer: 'Für achtzig' },
        { q: 'Was gibt es beim Empfang?', ru: 'Что подают при встрече гостей?', options: ['Sekt', 'Torte', 'Suppe'], answer: 'Sekt' },
        { q: 'Wie viele Aushilfen braucht Oksana?', ru: 'Сколько временных работников нужно Оксане?', options: ['Vier', 'Zwei', 'Sechs'], answer: 'Vier' },
      ],
      translate: [
        { de: 'Das Brautpaar wünscht runde Tische.', ru: 'Молодожёны хотят круглые столы.', wrongRu: ['Молодожёны хотят длинные столы.', 'Гости хотят круглые столы.'] },
        { de: 'Es gibt ein Menü mit vier Gängen.', ru: 'Будет меню из четырёх блюд.', wrongRu: ['Будет меню из трёх блюд.', 'Будет фуршет без меню.'] },
        { de: 'Oksana schreibt einen genauen Ablaufplan.', ru: 'Оксана пишет точный план вечера.', wrongRu: ['Оксана читает план вечера.', 'Оксана пишет меню.'] },
      ],
    },
    {
      lesson: 1, title: 'Der große Abend',
      de: `Am Samstag ist alles bereit. Die Tischordnung hängt am Eingang, damit jeder Gast seinen Platz findet. Um neunzehn Uhr kommt der erste Gang.

Beim Bankett gibt es eine wichtige Regel: Alle Gäste an einem Tisch bekommen ihre Teller gleichzeitig. Deshalb gehen immer vier Kellner zusammen an einen Tisch. Oksana gibt das Zeichen.

Zwischen dem zweiten und dem dritten Gang hält der Vater der Braut eine Ansprache. In dieser Zeit wird nichts serviert und nichts abgeräumt. Nach dem Trinkspruch stoßen alle auf das Brautpaar an. Um Mitternacht kommt die Hochzeitstorte mit Wunderkerzen in den Festsaal. Die Gäste tanzen bis drei Uhr morgens. Erst um vier ist Oksanas Team fertig – müde, aber stolz.`,
      ru: `В субботу всё готово. План рассадки висит у входа, чтобы каждый гость нашёл своё место. В девятнадцать часов подают первое блюдо.

На банкете есть важное правило: все гости за одним столом получают тарелки одновременно. Поэтому к столу всегда подходят четыре официанта вместе. Оксана подаёт знак.

Между вторым и третьим блюдом отец невесты произносит речь. В это время ничего не подают и ничего не убирают. После тоста все поднимают бокалы за молодожёнов. В полночь в зал выносят свадебный торт с бенгальскими огнями. Гости танцуют до трёх часов ночи. Только в четыре команда Оксаны заканчивает — уставшая, но гордая.`,
      gloss: { oksana: 'Оксана (имя)', oksanas: 'Оксаны', samstag: 'суббота', alles: 'всё', bereit: 'готово', hängt: 'висит', eingang: 'вход', damit: 'чтобы', jeder: 'каждый', seinen: 'своё', platz: 'место', findet: 'находит', neunzehn: 'девятнадцать', erste: 'первое', wichtige: 'важное', regel: 'правило', einem: 'одном', bekommen: 'получают', ihre: 'свои', teller: 'тарелки', deshalb: 'поэтому', gehen: 'идут, подходят', immer: 'всегда', vier: 'четыре', kellner: 'официанты', zusammen: 'вместе', zeichen: 'знак', zwischen: 'между', zweiten: 'вторым', dritten: 'третьим', hält: 'произносит, держит', vater: 'отец', braut: 'невеста', dieser: 'это', zeit: 'время', wird: '(wird serviert) подаётся', nichts: 'ничего', serviert: 'подаётся', abgeräumt: 'убирается', danach: 'после этого', mitternacht: 'полночь', wunderkerzen: 'бенгальские огни', tanzen: 'танцуют', drei: 'три', morgens: 'утра; (drei Uhr morgens) три часа ночи', erst: 'только', team: 'команда', fertig: 'готовы; закончили', müde: 'уставшие', stolz: 'гордые', wo: 'где', wer: 'кто', wann: 'когда', zwei: 'два', zwölf: 'двенадцать' },
      questions: [
        { q: 'Wo hängt die Tischordnung?', ru: 'Где висит план рассадки?', options: ['Am Eingang', 'In der Küche', 'An der Bar'], answer: 'Am Eingang' },
        { q: 'Wer hält eine Ansprache?', ru: 'Кто произносит речь?', options: ['Der Vater der Braut', 'Oksana', 'Das Brautpaar'], answer: 'Der Vater der Braut' },
        { q: 'Wann kommt die Hochzeitstorte?', ru: 'Когда выносят торт?', options: ['Um Mitternacht', 'Um neunzehn Uhr', 'Um drei Uhr'], answer: 'Um Mitternacht' },
      ],
      translate: [
        { de: 'Alle bekommen ihre Teller gleichzeitig.', ru: 'Все получают тарелки одновременно.', wrongRu: ['Все получают тарелки по очереди.', 'Никто не получает тарелки.'] },
        { de: 'Der Vater der Braut hält eine Ansprache.', ru: 'Отец невесты произносит речь.', wrongRu: ['Мать невесты произносит речь.', 'Отец жениха произносит речь.'] },
        { de: 'Alle stoßen auf das Brautpaar an.', ru: 'Все поднимают бокалы за молодожёнов.', wrongRu: ['Все танцуют с молодожёнами.', 'Все поздравляют повара.'] },
      ],
    },
  ],
};
