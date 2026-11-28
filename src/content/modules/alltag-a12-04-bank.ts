import type { Module } from '../types.ts';

// A1.2 alltag 04: the bank — opening an account, cash machine, money (lesson 0); transfers, IBAN, fees, direct debit (lesson 1).

export const module: Module = {
  id: 'alltag-a12-04-bank', sphere: 'alltag', level: 'A1.2',
  title: 'Auf der Bank', subtitle: 'Банк: открыть счёт, снять деньги, перевод, IBAN, комиссии и автосписание.',
  words: [
    { id: 'all-a12-04-bank', icon: 'Landmark', de: 'Bank', pos: 'noun', article: 'die', plural: 'Banken', ru: 'банк', note: 'Но: die Bank, die Bänke — скамейка!', example: { de: 'Die Bank ist bis sechzehn Uhr offen.', ru: 'Банк открыт до шестнадцати часов.', cloze: 'Bank' } },
    { id: 'all-a12-04-konto', icon: 'Wallet', de: 'Konto', pos: 'noun', article: 'das', plural: 'Konten', ru: 'счёт (в банке)', note: 'das Girokonto — текущий счёт.', example: { de: 'Ich möchte ein Konto eröffnen.', ru: 'Я хочу открыть счёт.', cloze: 'Konto' } },
    { id: 'all-a12-04-eroeffnen', icon: 'FolderOpen', de: 'eröffnen', pos: 'verb', ru: 'открывать (счёт, магазин)', forms: 'er eröffnet · hat eröffnet', example: { de: 'Für ein Konto eröffnen brauchen Sie Ihren Pass.', ru: 'Чтобы открыть счёт, вам нужен паспорт.', cloze: 'eröffnen' } },
    { id: 'all-a12-04-geld', icon: 'Banknote', de: 'Geld', pos: 'noun', article: 'das', ru: 'деньги', note: 'Без мн. ч.', example: { de: 'Ich habe kein Geld dabei.', ru: 'У меня нет с собой денег.', cloze: 'Geld' } },
    { id: 'all-a12-04-bankomat', icon: 'Landmark', de: 'Bankomat', pos: 'noun', article: 'der', plural: 'Bankomaten', ru: 'банкомат (австр.)', note: 'В Германии — der Geldautomat.', example: { de: 'Wo ist der nächste Bankomat?', ru: 'Где ближайший банкомат?', cloze: 'Bankomat' } },
    { id: 'all-a12-04-abheben', icon: 'ArrowDownToLine', de: 'abheben', pos: 'verb', ru: 'снимать (деньги)', forms: 'er hebt ab · hat abgehoben', example: { de: 'Ich hebe hundert Euro ab.', ru: 'Я снимаю сто евро.', cloze: 'hebe' } },
    { id: 'all-a12-04-bankomatkarte', icon: 'CreditCard', de: 'Bankomatkarte', pos: 'noun', article: 'die', plural: 'Bankomatkarten', ru: 'банковская (дебетовая) карта (австр.)', parts: ['Bankomat', 'karte'], note: 'В Германии — die Bankkarte / EC-Karte.', example: { de: 'Die Bankomatkarte kommt per Post.', ru: 'Банковская карта придёт по почте.', cloze: 'Bankomatkarte' } },
    { id: 'all-a12-04-pin', icon: 'KeyRound', de: 'PIN', pos: 'noun', article: 'die', plural: 'PINs', ru: 'ПИН-код', example: { de: 'Geben Sie bitte Ihre PIN ein.', ru: 'Введите, пожалуйста, ваш ПИН-код.', cloze: 'PIN' } },

    { id: 'all-a12-04-ueberweisung', icon: 'ArrowRightLeft', de: 'Überweisung', pos: 'noun', article: 'die', plural: 'Überweisungen', ru: 'банковский перевод', example: { de: 'Die Miete bezahle ich per Überweisung.', ru: 'Аренду я оплачиваю переводом.', cloze: 'Überweisung' } },
    { id: 'all-a12-04-ueberweisen', icon: 'Send', de: 'überweisen', pos: 'verb', ru: 'переводить (деньги)', forms: 'er überweist · hat überwiesen', example: { de: 'Ich überweise das Geld heute.', ru: 'Я переведу деньги сегодня.', cloze: 'überweise' } },
    { id: 'all-a12-04-iban', icon: 'Hash', de: 'IBAN', pos: 'noun', article: 'die', plural: 'IBANs', ru: 'IBAN (номер счёта)', note: 'Немецкий IBAN начинается с DE и имеет 22 знака.', example: { de: 'Wie ist Ihre IBAN?', ru: 'Какой у вас IBAN?', cloze: 'IBAN' } },
    { id: 'all-a12-04-kontoauszug', icon: 'ScrollText', de: 'Kontoauszug', pos: 'noun', article: 'der', plural: 'Kontoauszüge', ru: 'выписка со счёта', parts: ['Konto', 'auszug'], example: { de: 'Auf dem Kontoauszug sehe ich alle Zahlungen.', ru: 'В выписке я вижу все платежи.', cloze: 'Kontoauszug' } },
    { id: 'all-a12-04-gebuehr', icon: 'Coins', de: 'Gebühr', pos: 'noun', article: 'die', plural: 'Gebühren', ru: 'плата, комиссия', example: { de: 'Das Konto kostet keine Gebühr.', ru: 'За счёт нет никакой платы.', cloze: 'Gebühr' } },
    { id: 'all-a12-04-lastschrift', icon: 'Repeat', de: 'Lastschrift', pos: 'noun', article: 'die', plural: 'Lastschriften', ru: 'автоматическое списание', parts: ['Last', 'schrift'], note: 'Так часто оплачивают страховку, связь, электричество.', example: { de: 'Den Strom bezahle ich per Lastschrift.', ru: 'Электричество у меня списывается автоматически.', cloze: 'Lastschrift' } },
    { id: 'all-a12-04-online-banking', icon: 'Smartphone', de: 'Online-Banking', pos: 'noun', article: 'das', ru: 'онлайн-банк', example: { de: 'Mit Online-Banking geht alles schneller.', ru: 'С онлайн-банком всё быстрее.', cloze: 'Online-Banking' } },
    { id: 'all-a12-04-sparen', icon: 'PiggyBank', de: 'sparen', pos: 'verb', ru: 'копить, экономить', forms: 'er spart · hat gespart', example: { de: 'Ich spare für eine Reise nach Kiew.', ru: 'Я коплю на поездку в Киев.', cloze: 'spare' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Konto für Studenten',
      de: `Dmytro braucht ein österreichisches Konto. Mit seiner ukrainischen Karte zahlt er bei jedem Bankomat eine Gebühr. Also geht er zur Bank in der Favoritenstraße.

„Ich möchte ein Konto eröffnen“, sagt er. Die Beraterin erklärt: „Für Studenten haben wir ein Konto ohne Gebühren. Ich brauche Ihren Pass und den Meldezettel.“

Nach zwanzig Minuten ist alles fertig. „Die Bankomatkarte kommt in einer Woche per Post. Die PIN schicken wir extra.“ Bis dahin hebt Dmytro noch Geld mit der alten Karte ab.`,
      ru: `Дмитро нужен австрийский счёт. С украинской картой он платит комиссию в каждом банкомате. Поэтому он идёт в банк на Фаворитенштрассе.

«Я хочу открыть счёт», — говорит он. Консультант объясняет: «Для студентов у нас есть счёт без комиссий. Мне нужны ваш паспорт и Meldezettel (справка о регистрации)».

Через двадцать минут всё готово. «Банковская карта придёт через неделю по почте. ПИН-код мы пришлём отдельно». До тех пор Дмитро ещё снимает деньги старой картой.`,
      gloss: { lena: "Лена (имя)", studenten: 'студенты', dmytro: 'Дмитро (имя)', braucht: 'нужен', österreichisches: 'австрийский', seiner: 'своей', ukrainischen: 'украинской', karte: 'карта', zahlt: 'платит', jedem: 'каждом', gebühr: 'комиссия, сбор', also: 'поэтому', geht: 'идёт', favoritenstraße: 'Фаворитенштрассе (улица в Вене)', möchte: 'хотел бы', sagt: 'говорит', beraterin: 'консультант (женщина)', erklärt: 'объясняет', ohne: 'без', gebühren: 'комиссии', pass: 'паспорт', meldezettel: 'Meldezettel — подтверждение регистрации по месту жительства (Австрия)', zwanzig: 'двадцать', minuten: 'минут', alles: 'всё', fertig: 'готово', woche: 'неделя', post: 'почта', schicken: 'пришлём', extra: 'отдельно', bis: '(bis dahin) до тех пор', dahin: '(bis dahin) до тех пор', hebt: '(hebt ab) снимает', noch: 'ещё', alten: 'старой', ab: '(abheben) снимать' },
      questions: [
        { q: 'Warum braucht Dmytro ein österreichisches Konto?', ru: 'Зачем Дмитро австрийский счёт?', options: ['Er zahlt mit seiner Karte immer eine Gebühr.', 'Er hat kein Geld.', 'Lena möchte es.'], answer: 'Er zahlt mit seiner Karte immer eine Gebühr.' },
        { q: 'Was braucht die Beraterin?', ru: 'Что нужно консультанту?', options: ['Den Pass und den Meldezettel', 'Nur die PIN', 'Eine Bankomatkarte'], answer: 'Den Pass und den Meldezettel' },
        { q: 'Wann kommt die Bankomatkarte?', ru: 'Когда придёт банковская карта?', options: ['In einer Woche', 'Sofort', 'In einem Monat'], answer: 'In einer Woche' },
      ],
      translate: [
        { de: 'Ich möchte ein Konto eröffnen.', ru: 'Я хочу открыть счёт.', wrongRu: ['Я хочу закрыть счёт.', 'Я хочу снять деньги.'] },
        { de: 'Die Bankomatkarte kommt per Post.', ru: 'Банковская карта придёт по почте.', wrongRu: ['ПИН-код придёт по почте.', 'Банковскую карту выдают сразу.'] },
        { de: 'Er hebt Geld ab.', ru: 'Он снимает деньги.', wrongRu: ['Он кладёт деньги на счёт.', 'Он копит деньги.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Miete überweisen',
      de: `Jeden Monat überweist Dmytro die Miete an die Vermieterin. Er macht die Überweisung mit dem Online-Banking am Handy. Er braucht nur ihre IBAN und den Betrag.

Den Strom bezahlt die WG per Lastschrift. Das Geld geht automatisch vom Konto weg. Am Ende des Monats schaut Dmytro auf den Kontoauszug. „Schon wieder eine Gebühr!“ Er hat aus Versehen mit der alten Karte bezahlt.

Jetzt möchte Dmytro jeden Monat fünfzig Euro sparen. Im Sommer will er nach Kiew fahren.`,
      ru: `Каждый месяц Дмитро переводит аренду хозяйке квартиры. Он делает перевод через онлайн-банкинг в телефоне. Ему нужны только её IBAN и сумма.

За электричество квартира платит автоматическим списанием. Деньги уходят со счёта сами. В конце месяца Дмитро смотрит выписку по счёту. «Опять комиссия!» Он по ошибке заплатил старой картой.

Теперь Дмитро хочет каждый месяц откладывать пятьдесят евро. Летом он хочет поехать в Киев.`,
      gloss: { monats: "месяца", bar: "наличными", miete: 'аренда', jeden: 'каждый', monat: 'месяц', dmytro: 'Дмитро (имя)', vermieterin: 'хозяйка квартиры, арендодательница', macht: 'делает', handy: 'мобильный телефон', braucht: 'нужен', nur: 'только', ihre: 'её', betrag: 'сумма', strom: 'электричество', bezahlt: 'платит', wg: 'WG — квартира, которую снимают вместе', geht: '(geht weg) уходит', automatisch: 'автоматически', konto: 'счёт', weg: 'прочь', ende: 'конец', schaut: 'смотрит', schon: 'уже', wieder: 'снова', aus: '(aus Versehen) по ошибке', versehen: '(aus Versehen) по ошибке', alten: 'старой', karte: 'карта', jetzt: 'теперь', möchte: 'хотел бы', fünfzig: 'пятьдесят', sommer: 'лето', will: 'хочет', kiew: 'Киев', fahren: 'ехать' },
      questions: [
        { q: 'Wie überweist Dmytro die Miete?', ru: 'Как Дмитро переводит аренду?', options: ['Mit dem Online-Banking am Handy', 'Bar bei der Vermieterin', 'Am Bankomat'], answer: 'Mit dem Online-Banking am Handy' },
        { q: 'Wie bezahlt die WG den Strom?', ru: 'Как квартира платит за электричество?', options: ['Per Lastschrift', 'Bar', 'Mit der alten Karte'], answer: 'Per Lastschrift' },
        { q: 'Wofür spart Dmytro?', ru: 'На что копит Дмитро?', options: ['Für eine Reise nach Kiew', 'Für ein Handy', 'Für die Miete'], answer: 'Für eine Reise nach Kiew' },
      ],
      translate: [
        { de: 'Er überweist die Miete.', ru: 'Он переводит аренду.', wrongRu: ['Он получает аренду.', 'Он платит аренду наличными.'] },
        { de: 'Wie ist Ihre IBAN?', ru: 'Какой у вас IBAN?', wrongRu: ['Какой у вас ПИН-код?', 'Где ваш банк?'] },
        { de: 'Er möchte jeden Monat Geld sparen.', ru: 'Он хочет каждый месяц откладывать деньги.', wrongRu: ['Он хочет каждый месяц тратить деньги.', 'Он хочет один раз отложить деньги.'] },
      ],
    },
  ],
};
