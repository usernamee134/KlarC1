import type { Module } from '../types.ts';

// A1.1 alltag 02: numbers — phone number, address, spelling (lesson 0); prices, paying (lesson 1).

export const module: Module = {
  id: 'alltag-a11-02-zahlen', sphere: 'alltag', level: 'A1.1',
  title: 'Zahlen und Buchstaben', subtitle: 'Номер телефона, адрес, произнести по буквам; цены и оплата.',
  words: [
    { id: 'all-a11-02-zahl', icon: 'Hash', de: 'Zahl', pos: 'noun', article: 'die', plural: 'Zahlen', ru: 'число, цифра', example: { de: 'Die Zahlen von eins bis zehn sind leicht.', ru: 'Числа от одного до десяти — лёгкие.', cloze: 'Zahlen' } },
    { id: 'all-a11-02-telefonnummer', icon: 'Phone', de: 'Telefonnummer', pos: 'noun', article: 'die', plural: 'Telefonnummern', ru: 'номер телефона', parts: ['Telefon', 'nummer'], example: { de: 'Wie ist Ihre Telefonnummer?', ru: 'Какой у вас номер телефона?', cloze: 'Telefonnummer' } },
    { id: 'all-a11-02-adresse', icon: 'MapPin', de: 'Adresse', pos: 'noun', article: 'die', plural: 'Adressen', ru: 'адрес', example: { de: 'Meine Adresse ist Lindenstraße zwölf.', ru: 'Мой адрес — Линденштрассе, двенадцать.', cloze: 'Adresse' } },
    { id: 'all-a11-02-hausnummer', icon: 'Home', de: 'Hausnummer', pos: 'noun', article: 'die', plural: 'Hausnummern', ru: 'номер дома', parts: ['Haus', 'nummer'], note: 'В Германии номер дома пишут после улицы: Lindenstraße 12.', example: { de: 'Die Hausnummer ist zwölf.', ru: 'Номер дома — двенадцать.', cloze: 'Hausnummer' } },
    { id: 'all-a11-02-postleitzahl', icon: 'Mail', de: 'Postleitzahl', pos: 'noun', article: 'die', plural: 'Postleitzahlen', ru: 'почтовый индекс', parts: ['Post', 'leit', 'zahl'], note: 'Сокращённо PLZ. В Германии — 5 цифр, пишется перед городом.', example: { de: 'Wie ist die Postleitzahl?', ru: 'Какой почтовый индекс?', cloze: 'Postleitzahl' } },
    { id: 'all-a11-02-buchstabe', icon: 'Type', de: 'Buchstabe', pos: 'noun', article: 'der', plural: 'Buchstaben', ru: 'буква', note: 'Особое склонение: den / dem Buchstaben.', example: { de: 'Das Wort hat fünf Buchstaben.', ru: 'В слове пять букв.', cloze: 'Buchstaben' } },
    { id: 'all-a11-02-buchstabieren', icon: 'Type', de: 'buchstabieren', pos: 'verb', ru: 'произносить по буквам', forms: 'er buchstabiert · hat buchstabiert', example: { de: 'Können Sie das bitte buchstabieren?', ru: 'Можете произнести это по буквам?', cloze: 'buchstabieren' } },
    { id: 'all-a11-02-e-mail', icon: 'AtSign', de: 'E-Mail', pos: 'noun', article: 'die', plural: 'E-Mails', ru: 'электронная почта, письмо', note: '@ читается «ät».', example: { de: 'Schreiben Sie mir eine E-Mail.', ru: 'Напишите мне письмо.', cloze: 'E-Mail' } },

    { id: 'all-a11-02-preis', icon: 'Tag', de: 'Preis', pos: 'noun', article: 'der', plural: 'Preise', ru: 'цена; приз', example: { de: 'Der Preis ist gut.', ru: 'Цена хорошая.', cloze: 'Preis' } },
    { id: 'all-a11-02-euro', icon: 'Euro', de: 'Euro', pos: 'noun', article: 'der', plural: 'Euro', ru: 'евро', note: 'После числа мн. ч. не меняется: zwei Euro.', example: { de: 'Das kostet drei Euro.', ru: 'Это стоит три евро.', cloze: 'Euro' } },
    { id: 'all-a11-02-cent', icon: 'Coins', de: 'Cent', pos: 'noun', article: 'der', plural: 'Cent', ru: 'цент', example: { de: 'Die Semmel kostet fünfzig Cent.', ru: 'Булочка стоит пятьдесят центов.', cloze: 'Cent' } },
    { id: 'all-a11-02-kosten', icon: 'Banknote', de: 'kosten', pos: 'verb', ru: 'стоить', forms: 'es kostet · hat gekostet', note: 'Was kostet das? — Сколько это стоит?', example: { de: 'Was kostet der Kaffee?', ru: 'Сколько стоит кофе?', cloze: 'kostet' } },
    { id: 'all-a11-02-wie-viel', icon: 'CircleHelp', de: 'wie viel', pos: 'phrase', ru: 'сколько', note: 'wie viel (неисчисл.) / wie viele (исчисл.): Wie viele Kinder?', example: { de: 'Wie viel kostet das?', ru: 'Сколько это стоит?', cloze: 'Wie viel' } },
    { id: 'all-a11-02-billig', icon: 'TrendingDown', de: 'billig', pos: 'adj', ru: 'дешёвый', note: 'Нейтральнее — günstig.', example: { de: 'Das T-Shirt ist billig.', ru: 'Футболка дешёвая.', cloze: 'billig' } },
    { id: 'all-a11-02-teuer', icon: 'TrendingUp', de: 'teuer', pos: 'adj', ru: 'дорогой', example: { de: 'Die Wohnung ist zu teuer.', ru: 'Квартира слишком дорогая.', cloze: 'teuer' } },
    { id: 'all-a11-02-bezahlen', icon: 'CreditCard', de: 'bezahlen', pos: 'verb', ru: 'платить, оплачивать', forms: 'er bezahlt · hat bezahlt', note: 'bar bezahlen — наличными, mit Karte — картой.', example: { de: 'Kann ich mit Karte bezahlen?', ru: 'Можно заплатить картой?', cloze: 'bezahlen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Im Büro der Uni',
      de: `Dmytro ist im Büro der Uni. Die Frau am Schalter fragt: „Wie ist Ihr Name, bitte? Können Sie das buchstabieren?“ – „B-O-N-D-A-R-E-N-K-O.“

„Und Ihre Adresse?“ – „Favoritenstraße, Hausnummer zweiundzwanzig, Stiege zwei, Tür vierzehn. Die Postleitzahl ist eins, eins, null, null.“

„Haben Sie auch eine Telefonnummer und eine E-Mail?“ – „Ja, die Zahlen schreibe ich hier auf.“ Ein Buchstabe ist falsch, aber die Frau sieht es sofort.`,
      ru: `Дмитро в офисе университета. Женщина за стойкой спрашивает: «Как ваша фамилия? Можете продиктовать по буквам?» — «Б-О-Н-Д-А-Р-Е-Н-К-О».

«А ваш адрес?» — «Фаворитенштрассе, дом двадцать два, подъезд два, квартира четырнадцать. Почтовый индекс — один, один, ноль, ноль».

«У вас есть ещё номер телефона и электронная почта?» — «Да, цифры я напишу здесь». Одна буква неправильная, но женщина сразу это видит.`,
      gloss: { 'b-o-n-d-a-r-e-n-k-o': "Бондаренко по буквам", mariahilfer: "(Mariahilfer Straße) Марияхильфер-штрассе (улица в Вене)", brunnengasse: "Бруннен-гассе (улица в Вене)", dmytro: 'Дмитро (имя)', büro: 'офис, бюро', uni: 'университет', schalter: 'окошко, стойка', können: 'можете', favoritenstraße: 'Фаворитенштрассе (улица в Вене)', zweiundzwanzig: 'двадцать два', stiege: 'лестница; (в адресе, австр.) подъезд', tür: 'дверь; (в адресе) квартира', vierzehn: 'четырнадцать', eins: 'один', null: 'ноль', schreibe: '(schreibe auf) записываю', auf: 'на; (aufschreiben) записывать', falsch: 'неправильный', sieht: 'видит', sofort: 'сразу' },
      questions: [
        { q: 'Wo ist Dmytro?', ru: 'Где Дмитро?', options: ['Im Büro der Uni', 'Im Supermarkt', 'Zu Hause'], answer: 'Im Büro der Uni' },
        { q: 'Wie heißt die Straße?', ru: 'Как называется улица?', options: ['Favoritenstraße', 'Mariahilfer Straße', 'Brunnengasse'], answer: 'Favoritenstraße' },
        { q: 'Was buchstabiert Dmytro?', ru: 'Что Дмитро диктует по буквам?', options: ['Seinen Namen', 'Seine Adresse', 'Seine Telefonnummer'], answer: 'Seinen Namen' },
      ],
      translate: [
        { de: 'Können Sie das buchstabieren?', ru: 'Можете продиктовать это по буквам?', wrongRu: ['Можете это записать?', 'Можете это повторить?'] },
        { de: 'Wie ist Ihre Adresse?', ru: 'Какой у вас адрес?', wrongRu: ['Какой у вас номер телефона?', 'Как вас зовут?'] },
        { de: 'Ein Buchstabe ist falsch.', ru: 'Одна буква неправильная.', wrongRu: ['Одна цифра неправильная.', 'Все буквы правильные.'] },
      ],
    },
    {
      lesson: 1, title: 'Auf dem Brunnenmarkt',
      de: `Dmytro ist mit Lena auf dem Brunnenmarkt. Er fragt: „Wie viel kosten die Paradeiser?“ – „Zwei Euro fünfzig das Kilo.“ – „Das ist billig!“

Dann sieht er Erdbeeren. Der Preis: sechs Euro neunzig. „Das ist aber teuer“, sagt Lena. Dmytro kauft nur Paradeiser und zwei Semmeln. Eine Semmel kostet fünfzig Cent.

Er möchte mit Karte bezahlen. „Tut mir leid, nur bar“, sagt der Verkäufer. Zum Glück hat Lena Geld dabei.`,
      ru: `Дмитро с Леной на рынке Бруненмаркт. Он спрашивает: «Сколько стоят помидоры?» — «Два евро пятьдесят за килограмм». — «Это дёшево!»

Потом он видит клубнику. Цена: шесть евро девяносто. «А вот это дорого», — говорит Лена. Дмитро покупает только помидоры и две булочки. Одна булочка стоит пятьдесят центов.

Он хочет заплатить картой. «Извините, только наличными», — говорит продавец. К счастью, у Лены с собой есть деньги.`,
      gloss: { dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', brunnenmarkt: 'Бруненмаркт (рынок в Вене)', paradeiser: 'помидоры (австр.)', kilo: 'килограмм', erdbeeren: 'клубника', sechs: 'шесть', neunzig: 'девяносто', fünfzig: 'пятьдесят', aber: 'но; (усиление) же, вот', kauft: 'покупает', semmeln: 'булочки (австр.)', semmel: 'булочка (австр.)', möchte: 'хотел бы', karte: 'карта (банковская)', tut: '(tut mir leid) извините', leid: '(tut mir leid) мне жаль', bar: 'наличными', verkäufer: 'продавец', glück: '(zum Glück) к счастью', geld: 'деньги', dabei: '(dabeihaben) иметь с собой', dann: 'потом' },
      questions: [
        { q: 'Wie viel kostet ein Kilo Paradeiser?', ru: 'Сколько стоит килограмм помидоров?', options: ['Zwei Euro fünfzig', 'Sechs Euro neunzig', 'Fünfzig Cent'], answer: 'Zwei Euro fünfzig' },
        { q: 'Was ist teuer?', ru: 'Что дорого?', options: ['Die Erdbeeren', 'Die Paradeiser', 'Die Semmeln'], answer: 'Die Erdbeeren' },
        { q: 'Wer bezahlt am Ende?', ru: 'Кто в конце платит?', options: ['Lena', 'Dmytro', 'Der Verkäufer'], answer: 'Lena' },
      ],
      translate: [
        { de: 'Wie viel kosten die Paradeiser?', ru: 'Сколько стоят помидоры?', wrongRu: ['Где помидоры?', 'Сколько стоит клубника?'] },
        { de: 'Das ist aber teuer.', ru: 'А вот это дорого.', wrongRu: ['Это же дёшево.', 'Это не дорого.'] },
        { de: 'Ich möchte mit Karte bezahlen.', ru: 'Я хочу заплатить картой.', wrongRu: ['Я хочу заплатить наличными.', 'Я не хочу платить.'] },
      ],
    },
  ],
};
