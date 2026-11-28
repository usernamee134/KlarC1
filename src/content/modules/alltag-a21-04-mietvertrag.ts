import type { Module } from '../types.ts';

// A2.1 alltag 04: the tenancy — contract, notice period, utility bill (lesson 0); damage, mould, airing, rent increase (lesson 1).

export const module: Module = {
  id: 'alltag-a21-04-mietvertrag', sphere: 'alltag', level: 'A2.1',
  title: 'Mietvertrag und Betriebskosten', subtitle: 'Договор аренды: срок расторжения, расчёт коммунальных платежей, ремонт, плесень и повышение аренды.',
  words: [
    { id: 'all-a21-04-mietvertrag', icon: 'FileSignature', de: 'Mietvertrag', pos: 'noun', article: 'der', plural: 'Mietverträge', ru: 'договор аренды', parts: ['Miet', 'vertrag'], example: { de: 'Lesen Sie den Mietvertrag genau.', ru: 'Внимательно прочитайте договор аренды.', cloze: 'Mietvertrag' } },
    { id: 'all-a21-04-mieter', icon: 'User', de: 'Mieter', pos: 'noun', article: 'der', plural: 'Mieter', ru: 'арендатор, жилец', note: 'Женщина — die Mieterin. die Mietervereinigung — союз арендаторов в Австрии (бесплатный совет членам).', example: { de: 'Als Mieter haben Sie Rechte.', ru: 'Как у арендатора у вас есть права.', cloze: 'Mieter' } },
    { id: 'all-a21-04-kuendigungsfrist', icon: 'CalendarX', de: 'Kündigungsfrist', pos: 'noun', article: 'die', plural: 'Kündigungsfristen', ru: 'срок уведомления о расторжении', parts: ['Kündigungs', 'frist'], note: 'В Вене договоры часто заключают на три года (befristet); арендатор может расторгнуть его после первого года.', example: { de: 'Die Kündigungsfrist ist drei Monate.', ru: 'Срок уведомления — три месяца.', cloze: 'Kündigungsfrist' } },
    { id: 'all-a21-04-betriebskostenabrechnung', icon: 'Calculator', de: 'Betriebskostenabrechnung', pos: 'noun', article: 'die', plural: 'Betriebskostenabrechnungen', ru: 'годовой расчёт расходов на содержание дома', parts: ['Betriebskosten', 'abrechnung'], note: 'Приходит раз в год: доплата или возврат. В Германии — die Nebenkostenabrechnung.', example: { de: 'Einmal im Jahr kommt die Betriebskostenabrechnung.', ru: 'Раз в год приходит расчёт расходов на дом.', cloze: 'Betriebskostenabrechnung' } },
    { id: 'all-a21-04-nachzahlen', icon: 'Euro', de: 'nachzahlen', pos: 'verb', ru: 'доплачивать', forms: 'er zahlt nach · hat nachgezahlt', note: 'die Nachzahlung — доплата; das Guthaben — переплата, которую вернут.', example: { de: 'Wir müssen hundert Euro nachzahlen.', ru: 'Нам нужно доплатить сто евро.', cloze: 'nachzahlen' } },
    { id: 'all-a21-04-strom', icon: 'Zap', de: 'Strom', pos: 'noun', article: 'der', ru: 'электричество; ток', note: 'Электричество обычно оплачивают отдельно, напрямую поставщику (в Вене часто Wien Energie).', example: { de: 'Den Strom bezahlen wir direkt an den Anbieter.', ru: 'За электричество мы платим напрямую поставщику.', cloze: 'Strom' } },
    { id: 'all-a21-04-zaehlerstand', icon: 'Gauge', de: 'Zählerstand', pos: 'noun', article: 'der', plural: 'Zählerstände', ru: 'показания счётчика', parts: ['Zähler', 'stand'], example: { de: 'Bitte schreiben Sie den Zählerstand auf.', ru: 'Запишите, пожалуйста, показания счётчика.', cloze: 'Zählerstand' } },
    { id: 'all-a21-04-muell', icon: 'Trash2', de: 'Müll', pos: 'noun', article: 'der', ru: 'мусор', note: 'В Вене говорят и der Mist; мусорный бак — der Mistkübel.', example: { de: 'Die Müllabfuhr kommt am Dienstag.', ru: 'Мусоровоз приезжает во вторник.', cloze: 'Müll' } },

    { id: 'all-a21-04-schaden', icon: 'Hammer', de: 'Schaden', pos: 'noun', article: 'der', plural: 'Schäden', ru: 'повреждение, ущерб', example: { de: 'Melden Sie jeden Schaden sofort dem Vermieter.', ru: 'Сообщайте арендодателю о любом повреждении сразу.', cloze: 'Schaden' } },
    { id: 'all-a21-04-reparieren', icon: 'Wrench', de: 'reparieren', pos: 'verb', ru: 'ремонтировать, чинить', forms: 'er repariert · hat repariert', example: { de: 'Wer repariert das Fenster?', ru: 'Кто починит окно?', cloze: 'repariert' } },
    { id: 'all-a21-04-mangel', icon: 'TriangleAlert', de: 'Mangel', pos: 'noun', article: 'der', plural: 'Mängel', ru: 'недостаток, дефект', example: { de: 'Die Wohnung hat einige Mängel.', ru: 'В квартире есть некоторые недостатки.', cloze: 'Mängel' } },
    { id: 'all-a21-04-schimmel', icon: 'Bug', de: 'Schimmel', pos: 'noun', article: 'der', ru: 'плесень', example: { de: 'Im Bad ist Schimmel an der Wand.', ru: 'В ванной на стене плесень.', cloze: 'Schimmel' } },
    { id: 'all-a21-04-lueften', icon: 'Wind', de: 'lüften', pos: 'verb', ru: 'проветривать', forms: 'er lüftet · hat gelüftet', note: 'Против плесени советуют проветривать несколько раз в день по 5–10 минут, окно открыть полностью.', example: { de: 'Lüften Sie dreimal am Tag.', ru: 'Проветривайте три раза в день.', cloze: 'Lüften' } },
    { id: 'all-a21-04-mieterhoehung', icon: 'TrendingUp', de: 'Mieterhöhung', pos: 'noun', article: 'die', plural: 'Mieterhöhungen', ru: 'повышение арендной платы', parts: ['Miet', 'erhöhung'], example: { de: 'Wir haben einen Brief über eine Mieterhöhung bekommen.', ru: 'Мы получили письмо о повышении аренды.', cloze: 'Mieterhöhung' } },
    { id: 'all-a21-04-wohnbeihilfe', icon: 'HandCoins', de: 'Wohnbeihilfe', pos: 'noun', article: 'die', ru: 'жилищная субсидия (Австрия)', parts: ['Wohn', 'beihilfe'], note: 'В Вене её выдаёт город (MA 50) при низком доходе. В Германии — das Wohngeld.', example: { de: 'Mit wenig Einkommen können Sie Wohnbeihilfe beantragen.', ru: 'При низком доходе можно подать на жилищную субсидию.', cloze: 'Wohnbeihilfe' } },
    { id: 'all-a21-04-recht', icon: 'Scale', de: 'Recht', pos: 'noun', article: 'das', plural: 'Rechte', ru: 'право', note: 'Recht haben — быть правым.', example: { de: 'Sie haben das Recht auf eine Reparatur.', ru: 'У вас есть право на ремонт.', cloze: 'Recht' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Den Mietvertrag lesen',
      de: `Bevor Anna den Mietvertrag unterschreibt, liest sie ihn mit Lena genau durch. Der Vertrag ist befristet, auf drei Jahre. „Das ist in Wien ganz normal“, sagt Lena. „Als Mieterin darfst du nach einem Jahr kündigen. Die Kündigungsfrist ist dann drei Monate.“

In der Miete sind die Betriebskosten schon dabei. Einmal im Jahr kommt die Betriebskostenabrechnung. Wenn das Haus mehr für Wasser oder Müll bezahlt hat, muss Anna etwas nachzahlen.

Den Strom bezahlt Anna extra an den Anbieter. Beim Einzug fotografiert sie den Zählerstand. „Das ist wichtig“, sagt Lena, „sonst bezahlst du den Strom von der alten Mieterin.“`,
      ru: `Прежде чем подписать договор аренды, Анна внимательно читает его вместе с Леной. Договор срочный, на три года. «В Вене это совершенно нормально, — говорит Лена. — Как арендатор ты можешь расторгнуть его через год. Срок уведомления тогда — три месяца».

В аренду уже включены расходы на содержание дома. Раз в год приходит их расчёт. Если дом заплатил больше за воду или мусор, Анне придётся немного доплатить.

За электричество Анна платит отдельно поставщику. При въезде она фотографирует показания счётчика. «Это важно, — говорит Лена, — иначе заплатишь за электричество прежней жилички».`,
      gloss: { lesen: 'читать', bevor: 'прежде чем', anna: 'Анна (имя)', unterschreibt: 'подписывает', liest: '(liest durch) прочитывает', ihn: 'его', lena: 'Лена (имя)', genau: 'внимательно', durch: '(durchlesen) прочитать целиком', vertrag: 'договор', befristet: 'срочный, на определённый срок', drei: 'три', jahre: 'года', wien: 'Вена', ganz: 'совершенно', normal: 'нормально', sagt: 'говорит', mieterin: 'арендатор (женщина)', darfst: 'можешь, тебе разрешено', jahr: 'год', kündigen: 'расторгнуть', dann: 'тогда', monate: 'месяца', miete: 'аренда', betriebskosten: 'расходы на содержание дома', schon: 'уже', dabei: 'включены', einmal: 'один раз', wenn: 'если', haus: 'дом', mehr: 'больше', wasser: 'вода', oder: 'или', bezahlt: 'заплатил; платит', muss: 'должна', etwas: 'немного', extra: 'отдельно', anbieter: 'поставщик', einzug: 'въезд', fotografiert: 'фотографирует', wichtig: 'важно', sonst: 'иначе', bezahlst: 'заплатишь', alten: 'прежней' },
      questions: [
        { q: 'Wie lange ist der Mietvertrag befristet?', ru: 'На какой срок заключён договор?', options: ['Auf drei Jahre', 'Auf ein Jahr', 'Er ist unbefristet.'], answer: 'Auf drei Jahre' },
        { q: 'Wann muss Anna etwas nachzahlen?', ru: 'Когда Анне придётся доплатить?', options: ['Wenn das Haus mehr für Wasser oder Müll bezahlt hat', 'Jeden Monat', 'Beim Einzug'], answer: 'Wenn das Haus mehr für Wasser oder Müll bezahlt hat' },
        { q: 'Warum fotografiert Anna den Zählerstand?', ru: 'Зачем Анна фотографирует показания счётчика?', options: ['Sonst bezahlt sie den Strom der alten Mieterin.', 'Der Vermieter will ein Foto.', 'Für die Uni.'], answer: 'Sonst bezahlt sie den Strom der alten Mieterin.' },
      ],
      translate: [
        { de: 'Der Vertrag ist auf drei Jahre befristet.', ru: 'Договор заключён на три года.', wrongRu: ['Договор бессрочный.', 'Договор заключён на один год.'] },
        { de: 'Die Kündigungsfrist ist drei Monate.', ru: 'Срок уведомления — три месяца.', wrongRu: ['Залог — три месячные аренды.', 'Срок уведомления — один месяц.'] },
        { de: 'Sie muss etwas nachzahlen.', ru: 'Ей нужно немного доплатить.', wrongRu: ['Ей вернут немного денег.', 'Ей не нужно ничего платить.'] },
      ],
    },
    {
      lesson: 1, title: 'Schimmel im Bad',
      de: `Im November entdeckt Anna Schimmel im Bad. Er ist an der Wand hinter der Dusche. Das Bad hat kein Fenster, deshalb kann sie nicht gut lüften. Sie meldet den Schaden sofort der Hausverwaltung.

Zwei Wochen passiert nichts. Anna ruft bei der Mietervereinigung an. Die Beraterin sagt: „Schimmel ist ein Mangel. Sie haben das Recht auf eine Reparatur. Schreiben Sie einen Brief und setzen Sie eine Frist.“ Nach dem Brief kommt endlich ein Handwerker und repariert die Lüftung.

Im Jänner kommt der nächste Brief: eine Mieterhöhung, weil die Preise gestiegen sind. Anna rechnet. Mit ihrem kleinen Einkommen kann sie vielleicht Wohnbeihilfe beantragen.`,
      ru: `В ноябре Анна обнаруживает плесень в ванной. Она на стене за душем. В ванной нет окна, поэтому хорошо проветривать нельзя. Она сразу сообщает о повреждении в управляющую компанию.

Две недели ничего не происходит. Анна звонит в союз арендаторов. Консультант говорит: «Плесень — это дефект. У вас есть право на ремонт. Напишите письмо и поставьте срок». После письма наконец приходит мастер и чинит вентиляцию.

В январе приходит следующее письмо: повышение аренды, потому что выросли цены. Анна считает. С её маленьким доходом она, может быть, сможет подать на жилищную субсидию.`,
      gloss: { bad: 'ванная', november: 'ноябрь', entdeckt: 'обнаруживает', anna: 'Анна (имя)', er: 'он (о плесени)', wand: 'стена', hinter: 'за', dusche: 'душ', fenster: 'окно', deshalb: 'поэтому', kann: 'может', gut: 'хорошо', meldet: 'сообщает', sofort: 'сразу', hausverwaltung: 'управляющая компания', zwei: 'две', wochen: 'недели', passiert: 'происходит', nichts: 'ничего', ruft: '(ruft an) звонит', mietervereinigung: 'союз арендаторов (Австрия)', an: '(anrufen) звонить', beraterin: 'консультант (женщина)', sagt: 'говорит', reparatur: 'ремонт', schreiben: 'напишите', brief: 'письмо', setzen: '(eine Frist setzen) поставить срок', frist: 'срок', endlich: 'наконец', handwerker: 'мастер', lüftung: 'вентиляция', jänner: 'январь (австр.)', nächste: 'следующее', weil: 'потому что', preise: 'цены', gestiegen: 'выросли', rechnet: 'считает', ihrem: 'её', kleinen: 'маленьким', einkommen: 'доход', vielleicht: 'может быть', beantragen: 'подать заявление' },
      questions: [
        { q: 'Wo ist der Schimmel?', ru: 'Где плесень?', options: ['An der Wand hinter der Dusche', 'In der Küche', 'Am Fenster im Wohnzimmer'], answer: 'An der Wand hinter der Dusche' },
        { q: 'Was rät die Beraterin der Mietervereinigung?', ru: 'Что советует консультант союза арендаторов?', options: ['Einen Brief schreiben und eine Frist setzen', 'Ausziehen', 'Den Schimmel selbst entfernen'], answer: 'Einen Brief schreiben und eine Frist setzen' },
        { q: 'Warum gibt es eine Mieterhöhung?', ru: 'Почему повышается аренда?', options: ['Die Preise sind gestiegen.', 'Anna hat zu laut gefeiert.', 'Die Wohnung ist größer.'], answer: 'Die Preise sind gestiegen.' },
      ],
      translate: [
        { de: 'Sie meldet den Schaden sofort.', ru: 'Она сразу сообщает о повреждении.', wrongRu: ['Она сразу чинит повреждение.', 'Она не сообщает о повреждении.'] },
        { de: 'Sie haben das Recht auf eine Reparatur.', ru: 'У вас есть право на ремонт.', wrongRu: ['У вас нет права на ремонт.', 'Вы обязаны сделать ремонт.'] },
        { de: 'Lüften Sie dreimal am Tag.', ru: 'Проветривайте три раза в день.', wrongRu: ['Проветривайте раз в неделю.', 'Не открывайте окно.'] },
      ],
    },
  ],
};
