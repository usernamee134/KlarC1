import type { Module } from '../types.ts';

// A2.2 gastro 10: own café — Oksana's dream, business plan, loan, location (lesson 0); permits, opening day, regulars (lesson 1).

export const module: Module = {
  id: 'gastro-a22-10-eigenes-cafe', sphere: 'gastro', level: 'A2.2',
  title: 'Ein eigenes Café', subtitle: 'Мечта, бизнес-план, кредит, разрешения: Оксана хочет открыть своё кафе.',
  words: [
    { id: 'gas-a22-10-traum', icon: 'Sparkles', de: 'Traum', pos: 'noun', article: 'der', plural: 'Träume', ru: 'мечта; сон', note: 'träumen von + Dat — мечтать о.', collocation: { de: 'einen Traum haben', ru: 'иметь мечту' }, example: { de: 'Ein eigenes Café ist ihr großer Traum.', ru: 'Своё кафе — её большая мечта.', cloze: 'Traum' } },
    { id: 'gas-a22-10-gruenden', icon: 'Rocket', de: 'gründen', pos: 'verb', ru: 'основывать, открывать (бизнес)', forms: 'er gründet · hat gegründet', note: 'die Gründung — основание. der Gründer — основатель.', collocation: { de: 'eine Firma gründen', ru: 'основать фирму' }, example: { de: 'Sie möchte ein Café gründen.', ru: 'Она хочет открыть кафе.', cloze: 'gründen' } },
    { id: 'gas-a22-10-businessplan', icon: 'FileChartColumn', de: 'Businessplan', pos: 'noun', article: 'der', plural: 'Businesspläne', ru: 'бизнес-план', parts: ['Business', 'plan'], note: 'Нужен банку для кредита: идея, цены, расходы, конкуренция.', example: { de: 'Ohne Businessplan gibt die Bank kein Geld.', ru: 'Без бизнес-плана банк не даст денег.', cloze: 'Businessplan' } },
    { id: 'gas-a22-10-kredit', icon: 'Landmark', de: 'Kredit', pos: 'noun', article: 'der', plural: 'Kredite', ru: 'кредит', note: 'einen Kredit aufnehmen — взять кредит.', collocation: { de: 'einen Kredit aufnehmen', ru: 'взять кредит' }, example: { de: 'Sie braucht einen Kredit von der Bank.', ru: 'Ей нужен кредит в банке.', cloze: 'Kredit' } },
    { id: 'gas-a22-10-miete', icon: 'Key', de: 'Miete', pos: 'noun', article: 'die', plural: 'Mieten', ru: 'арендная плата', note: 'mieten — арендовать. der Mietvertrag — договор аренды.', example: { de: 'Die Miete in der Innenstadt ist sehr hoch.', ru: 'Аренда в центре города очень дорогая.', cloze: 'Miete' } },
    { id: 'gas-a22-10-lage', icon: 'MapPin', de: 'Lage', pos: 'noun', article: 'die', plural: 'Lagen', ru: 'расположение, местоположение', note: 'eine gute Lage — хорошее место. Для кафе это главное.', collocation: { de: 'in guter Lage', ru: 'в хорошем месте' }, example: { de: 'Das Café hat eine gute Lage.', ru: 'У кафе хорошее расположение.', cloze: 'Lage' } },
    { id: 'gas-a22-10-konkurrenz', icon: 'Swords', de: 'Konkurrenz', pos: 'noun', article: 'die', ru: 'конкуренция, конкуренты', example: { de: 'In der Straße gibt es viel Konkurrenz.', ru: 'На этой улице много конкурентов.', cloze: 'Konkurrenz' } },
    { id: 'gas-a22-10-gewerbe', icon: 'Store', de: 'Gewerbe', pos: 'noun', article: 'das', plural: 'Gewerbe', ru: 'промысел, бизнес (как вид деятельности)', note: 'ein Gewerbe anmelden — зарегистрировать бизнес (в Gewerbeamt).', collocation: { de: 'ein Gewerbe anmelden', ru: 'зарегистрировать бизнес' }, example: { de: 'Zuerst muss sie ein Gewerbe anmelden.', ru: 'Сначала ей нужно зарегистрировать бизнес.', cloze: 'Gewerbe' } },

    { id: 'gas-a22-10-genehmigung', icon: 'Stamp', de: 'Genehmigung', pos: 'noun', article: 'die', plural: 'Genehmigungen', ru: 'разрешение', note: 'Для гастрономии нужны разные разрешения — уточнять в ведомстве и IHK.', example: { de: 'Für die Terrasse braucht man eine Genehmigung.', ru: 'Для террасы нужно разрешение.', cloze: 'Genehmigung' } },
    { id: 'gas-a22-10-existenzgruendung', icon: 'TriangleAlert', de: 'Existenzgründung', pos: 'noun', article: 'die', plural: 'Existenzgründungen', ru: 'открытие собственного дела', parts: ['Existenz', 'gründung'], note: 'Для Existenzgründung есть бесплатные консультации (IHK, Gründerzentrum).', example: { de: 'Eine Existenzgründung ist immer ein Risiko.', ru: 'Открытие своего дела — всегда риск.', cloze: 'Existenzgründung' } },
    { id: 'gas-a22-10-stammgast', icon: 'UserRoundCheck', de: 'Stammgast', pos: 'noun', article: 'der', plural: 'Stammgäste', ru: 'постоянный гость', parts: ['Stamm', 'gast'], note: 'der Stammtisch — постоянный столик компании завсегдатаев.', example: { de: 'Herr Meier wird ihr erster Stammgast.', ru: 'Господин Майер становится её первым постоянным гостем.', cloze: 'Stammgast' } },
    { id: 'gas-a22-10-einrichtung', icon: 'Sofa', de: 'Einrichtung', pos: 'noun', article: 'die', plural: 'Einrichtungen', ru: 'обстановка, интерьер', note: 'einrichten — обставлять.', example: { de: 'Die Einrichtung ist gemütlich und hell.', ru: 'Интерьер уютный и светлый.', cloze: 'Einrichtung' } },
    { id: 'gas-a22-10-eroeffnung', icon: 'PartyPopper', de: 'Eröffnung', pos: 'noun', article: 'die', plural: 'Eröffnungen', ru: 'открытие', note: 'eröffnen — открывать (новое заведение).', example: { de: 'Zur Eröffnung kommen alle Kollegen.', ru: 'На открытие приходят все коллеги.', cloze: 'Eröffnung' } },
    { id: 'gas-a22-10-ersparnisse', icon: 'PiggyBank', de: 'Ersparnisse', pos: 'noun', article: 'die', pluralOnly: true, ru: 'сбережения', note: 'sparen — копить, экономить.', example: { de: 'Ihre Ersparnisse reichen nicht.', ru: 'Её сбережений не хватает.', cloze: 'Ersparnisse' } },
    { id: 'gas-a22-10-mutig', icon: 'Flame', de: 'mutig', pos: 'adj', ru: 'смелый', note: 'der Mut — смелость. Mut haben — иметь смелость.', example: { de: 'Das ist sehr mutig von dir!', ru: 'Это очень смело с твоей стороны!', cloze: 'mutig' } },
    { id: 'gas-a22-10-zukunft', icon: 'Telescope', de: 'Zukunft', pos: 'noun', article: 'die', ru: 'будущее', collocation: { de: 'in der Zukunft', ru: 'в будущем' }, example: { de: 'Was bringt die Zukunft?', ru: 'Что принесёт будущее?', cloze: 'Zukunft' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Oksanas Traum',
      de: `Oksana arbeitet seit fünf Jahren im Lindenhof. Sie hat viel gelernt: Service, Einkauf, Kalkulation, Personal. Jetzt hat sie einen großen Traum: ein eigenes kleines Café mit ukrainischem Gebäck und gutem Kaffee.

Aber eine Existenzgründung ist immer ein Risiko. Ihre Ersparnisse reichen nicht, sie braucht einen Kredit. Dafür will die Bank einen Businessplan sehen. Frau Albers hilft ihr: Wie hoch sind die Kosten? Wie viel Umsatz braucht sie pro Tag?

Die Lage ist besonders wichtig. In der Innenstadt ist die Miete zu hoch und es gibt viel Konkurrenz. In Ottensen findet Oksana einen kleinen Laden: ruhige Straße, viele junge Familien, ein Park in der Nähe.`,
      ru: `Оксана уже пять лет работает в «Линденхофе». Она многому научилась: сервис, закупки, калькуляция, персонал. Теперь у неё большая мечта: своё маленькое кафе с украинской выпечкой и хорошим кофе.

Но открытие своего дела — это всегда риск. Её сбережений не хватает, ей нужен кредит. Для этого банк хочет видеть бизнес-план. Госпожа Альберс ей помогает: каковы расходы? Сколько выручки ей нужно в день?

Расположение особенно важно. В центре города аренда слишком дорогая и много конкурентов. В районе Оттензен Оксана находит небольшое помещение: тихая улица, много молодых семей, рядом парк.`,
      gloss: { café: 'кафе', großer: 'большой', oksana: 'Оксана (имя)', oksanas: 'Оксаны', albers: 'Альберс (фамилия)', lindenhof: 'Линденхоф (название)', ottensen: 'Оттензен (район Гамбурга)', seit: 'уже, с (о времени)', fünf: 'пять', jahren: 'лет', viel: 'много', gelernt: 'научилась', service: 'сервис', einkauf: 'закупки', kalkulation: 'калькуляция', personal: 'персонал', großen: 'большую', eigenes: 'своё, собственное', kleines: 'маленькое', ukrainischem: 'украинской', gebäck: 'выпечка', gutem: 'хорошим', kaffee: 'кофе', reichen: 'хватает', dafür: 'для этого', will: 'хочет', bank: 'банк', sehen: 'видеть', hilft: 'помогает', hoch: 'высокий', kosten: 'расходы', umsatz: 'выручка', pro: 'в, за', besonders: 'особенно', wichtig: 'важно', innenstadt: 'центр города', findet: 'находит', kleinen: 'небольшой', laden: 'магазин, помещение', ruhige: 'тихая', straße: 'улица', viele: 'много', junge: 'молодые', familien: 'семьи', park: 'парк', nähe: '(in der Nähe) поблизости', was: 'что', wo: 'где', warum: 'почему', wie: 'как' },
      questions: [
        { q: 'Was ist Oksanas Traum?', ru: 'О чём мечтает Оксана?', options: ['Ein eigenes Café', 'Ein großes Hotel', 'Eine neue Wohnung'], answer: 'Ein eigenes Café' },
        { q: 'Was will die Bank sehen?', ru: 'Что хочет видеть банк?', options: ['Einen Businessplan', 'Ein Zeugnis', 'Die Speisekarte'], answer: 'Einen Businessplan' },
        { q: 'Warum nicht in der Innenstadt?', ru: 'Почему не в центре города?', options: ['Die Miete ist zu hoch.', 'Es gibt keine Gäste.', 'Es ist zu ruhig.'], answer: 'Die Miete ist zu hoch.' },
      ],
      translate: [
        { de: 'Ein eigenes Café ist ihr großer Traum.', ru: 'Своё кафе — её большая мечта.', wrongRu: ['Своё кафе — её большая проблема.', 'Свой отель — её большая мечта.'] },
        { de: 'Ihre Ersparnisse reichen nicht.', ru: 'Её сбережений не хватает.', wrongRu: ['Её сбережений хватает.', 'Её кредита не хватает.'] },
        { de: 'Die Lage ist besonders wichtig.', ru: 'Расположение особенно важно.', wrongRu: ['Расположение неважно.', 'Цена особенно важна.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Eröffnung',
      de: `Der Weg zum eigenen Café ist lang. Oksana muss ein Gewerbe anmelden und viele Genehmigungen beantragen, zum Beispiel für die Terrasse. Sie lässt sich bei der Handelskammer beraten. Die Bank gibt ihr einen Kredit.

Die Einrichtung macht sie mit Taras und Iryna selbst: alte Holztische, viele Pflanzen, gemütliches Licht. Taras backt mit ihr die ersten Rezepte: Syrnyky, Mohnkuchen und Varenyky.

Im Mai ist die Eröffnung. Alle Kollegen aus dem Lindenhof kommen, sogar Herr Brandt. Frau Albers sagt: „Das ist sehr mutig von dir. Ich bin stolz auf dich!“ Am ersten Sonntag kommt Herr Meier mit seiner Frau. Er wird ihr erster Stammgast. Oksana weiß nicht, was die Zukunft bringt. Aber heute ist sie glücklich.`,
      ru: `Путь к собственному кафе долгий. Оксане нужно зарегистрировать бизнес и получить много разрешений, например для террасы. Она консультируется в торговой палате. Банк даёт ей кредит.

Интерьер она делает сама с Тарасом и Ириной: старые деревянные столы, много растений, уютный свет. Тарас печёт с ней первые рецепты: сырники, маковый пирог и вареники.

В мае открытие. Приходят все коллеги из «Линденхофа», даже господин Брандт. Госпожа Альберс говорит: «Это очень смело с твоей стороны. Я тобой горжусь!» В первое воскресенье приходит господин Майер с женой. Он становится её первым постоянным гостем. Оксана не знает, что принесёт будущее. Но сегодня она счастлива.`,
      gloss: { café: 'кафе', erster: 'первый', oksana: 'Оксана (имя)', taras: 'Тарас (имя)', iryna: 'Ирина (имя)', brandt: 'Брандт (фамилия)', albers: 'Альберс (фамилия)', meier: 'Майер (фамилия)', lindenhof: 'Линденхоф (название)', weg: 'путь', zum: 'к (zu + dem)', eigenen: 'собственному', lang: 'долгий', anmelden: 'зарегистрировать', viele: 'много', beantragen: 'подавать заявление на, получать', beispiel: '(zum Beispiel) например', terrasse: 'терраса', lässt: '(lässt sich beraten) консультируется', beraten: 'консультировать', handelskammer: 'торговая палата', bank: 'банк', gibt: 'даёт', ihr: 'ей', selbst: 'сама', alte: 'старые', holztische: 'деревянные столы', pflanzen: 'растения', gemütliches: 'уютный', licht: 'свет', backt: 'печёт', ersten: 'первые; первое', rezepte: 'рецепты', syrnyky: 'сырники', mohnkuchen: 'маковый пирог', varenyky: 'вареники', mai: 'май', alle: 'все', kollegen: 'коллеги', sogar: 'даже', stolz: 'гордая, горжусь', dich: 'тебя, тобой', sonntag: 'воскресенье', seiner: 'своей', frau: 'жена; госпожа', wird: 'становится', weiß: 'знает', bringt: 'принесёт', heute: 'сегодня', glücklich: 'счастлива', wer: 'кто', was: 'что', wann: 'когда', juni: 'июнь', märz: 'март' },
      questions: [
        { q: 'Wer hilft bei der Einrichtung?', ru: 'Кто помогает с интерьером?', options: ['Taras und Iryna', 'Frau Albers', 'Die Bank'], answer: 'Taras und Iryna' },
        { q: 'Wann ist die Eröffnung?', ru: 'Когда открытие?', options: ['Im Mai', 'Im Juni', 'Im März'], answer: 'Im Mai' },
        { q: 'Wer wird der erste Stammgast?', ru: 'Кто становится первым постоянным гостем?', options: ['Herr Meier', 'Herr Brandt', 'Taras'], answer: 'Herr Meier' },
      ],
      translate: [
        { de: 'Sie muss ein Gewerbe anmelden.', ru: 'Ей нужно зарегистрировать бизнес.', wrongRu: ['Ей нужно закрыть бизнес.', 'Ей нужно найти работу.'] },
        { de: 'Das ist sehr mutig von dir.', ru: 'Это очень смело с твоей стороны.', wrongRu: ['Это очень рискованно с твоей стороны.', 'Это очень мило с твоей стороны.'] },
        { de: 'Er wird ihr erster Stammgast.', ru: 'Он становится её первым постоянным гостем.', wrongRu: ['Он становится её первым сотрудником.', 'Он становится её последним гостем.'] },
      ],
    },
  ],
};
