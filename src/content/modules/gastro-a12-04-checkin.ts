import type { Module } from '../types.ts';

// A1.2 gastro 04: check-in at the hotel — passport, registration form, signature (lesson 0); luggage, Wi-Fi, parking, check-out (lesson 1).

export const module: Module = {
  id: 'gastro-a12-04-checkin', sphere: 'gastro', level: 'A1.2',
  title: 'Der Check-in', subtitle: 'Заселение в отель: паспорт, регистрационная карта, подпись, багаж, Wi-Fi и выезд.',
  words: [
    { id: 'gas-a12-04-anreise', icon: 'PlaneLanding', de: 'Anreise', pos: 'noun', article: 'die', plural: 'Anreisen', ru: 'заезд, прибытие', parts: ['An', 'reise'], note: 'der Anreisetag — день заезда.', example: { de: 'Die Anreise ist ab vierzehn Uhr möglich.', ru: 'Заезд возможен с четырнадцати часов.', cloze: 'Anreise' } },
    { id: 'gas-a12-04-abreise', icon: 'PlaneTakeoff', de: 'Abreise', pos: 'noun', article: 'die', plural: 'Abreisen', ru: 'отъезд, выезд', parts: ['Ab', 'reise'], example: { de: 'Am Tag der Abreise ist das Zimmer bis elf Uhr frei.', ru: 'В день отъезда номер нужно освободить до одиннадцати.', cloze: 'Abreise' } },
    { id: 'gas-a12-04-einchecken', icon: 'LogIn', de: 'einchecken', pos: 'verb', ru: 'заселяться, регистрироваться', forms: 'er checkt ein · hat eingecheckt', example: { de: 'Ich möchte einchecken.', ru: 'Я хотел бы заселиться.', cloze: 'einchecken' } },
    { id: 'gas-a12-04-auschecken', icon: 'LogOut', de: 'auschecken', pos: 'verb', ru: 'выезжать (из отеля)', forms: 'er checkt aus · hat ausgecheckt', note: 'Bis wann muss ich auschecken? — До скольки нужно выехать?', example: { de: 'Bis wann muss ich auschecken?', ru: 'До скольки мне нужно выехать?', cloze: 'auschecken' } },
    { id: 'gas-a12-04-ausweis', icon: 'IdCard', imageQuery: 'identity card', de: 'Ausweis', pos: 'noun', article: 'der', plural: 'Ausweise', ru: 'удостоверение личности', note: 'der Personalausweis — немецкое ID. der Reisepass — загранпаспорт.', example: { de: 'Darf ich Ihren Ausweis sehen?', ru: 'Можно посмотреть ваше удостоверение?', cloze: 'Ausweis' } },
    { id: 'gas-a12-04-reisepass', icon: 'BookUser', imageQuery: 'passport', de: 'Reisepass', pos: 'noun', article: 'der', plural: 'Reisepässe', ru: 'загранпаспорт', parts: ['Reise', 'pass'], example: { de: 'Die Gäste aus Kanada zeigen ihren Reisepass.', ru: 'Гости из Канады показывают загранпаспорт.', cloze: 'Reisepass' } },
    { id: 'gas-a12-04-meldeschein', icon: 'FileText', de: 'Meldeschein', pos: 'noun', article: 'der', plural: 'Meldescheine', ru: 'регистрационная карта гостя', parts: ['Melde', 'schein'], note: 'В Германии гость отеля обязан заполнить Meldeschein.', example: { de: 'Bitte füllen Sie den Meldeschein aus.', ru: 'Пожалуйста, заполните регистрационную карту.', cloze: 'Meldeschein' } },
    { id: 'gas-a12-04-ausfuellen', icon: 'PenLine', de: 'ausfüllen', pos: 'verb', ru: 'заполнять (бланк)', forms: 'er füllt aus · hat ausgefüllt', example: { de: 'Der Gast füllt das Formular aus.', ru: 'Гость заполняет бланк.', cloze: 'füllt' } },

    { id: 'gas-a12-04-unterschrift', icon: 'Signature', de: 'Unterschrift', pos: 'noun', article: 'die', plural: 'Unterschriften', ru: 'подпись', note: 'unterschreiben — подписывать. Hier bitte Ihre Unterschrift.', example: { de: 'Hier bitte Ihre Unterschrift.', ru: 'Здесь, пожалуйста, ваша подпись.', cloze: 'Unterschrift' } },
    { id: 'gas-a12-04-nacht', icon: 'Moon', de: 'Nacht', pos: 'noun', article: 'die', plural: 'Nächte', ru: 'ночь', note: 'für drei Nächte — на три ночи.', example: { de: 'Wir bleiben drei Nächte.', ru: 'Мы останемся на три ночи.', cloze: 'Nächte' } },
    { id: 'gas-a12-04-uebernachtung', icon: 'BedDouble', de: 'Übernachtung', pos: 'noun', article: 'die', plural: 'Übernachtungen', ru: 'ночёвка, проживание', note: 'Übernachtung mit Frühstück — проживание с завтраком.', collocation: { de: 'Übernachtung mit Frühstück', ru: 'проживание с завтраком' }, example: { de: 'Eine Übernachtung kostet hundert Euro.', ru: 'Одна ночь стоит сто евро.', cloze: 'Übernachtung' } },
    { id: 'gas-a12-04-gepaeck', icon: 'Luggage', imageQuery: 'hotel luggage', de: 'Gepäck', pos: 'noun', article: 'das', ru: 'багаж', note: 'Собирательное, ед. ч. das Gepäck. der Gepäckraum — камера хранения.', example: { de: 'Sie können Ihr Gepäck hier lassen.', ru: 'Вы можете оставить багаж здесь.', cloze: 'Gepäck' } },
    { id: 'gas-a12-04-koffer', icon: 'Luggage', imageQuery: 'suitcase', de: 'Koffer', pos: 'noun', article: 'der', plural: 'Koffer', ru: 'чемодан', example: { de: 'Der Koffer ist sehr schwer.', ru: 'Чемодан очень тяжёлый.', cloze: 'Koffer' } },
    { id: 'gas-a12-04-wlan', icon: 'Wifi', de: 'WLAN', pos: 'noun', article: 'das', ru: 'Wi-Fi', note: 'Произносится [ˈveːlaːn]. Das WLAN-Passwort — пароль от Wi-Fi.', example: { de: 'Das WLAN ist kostenlos.', ru: 'Wi-Fi бесплатный.', cloze: 'WLAN' } },
    { id: 'gas-a12-04-passwort', icon: 'KeyRound', de: 'Passwort', pos: 'noun', article: 'das', plural: 'Passwörter', ru: 'пароль', example: { de: 'Das Passwort steht auf der Karte.', ru: 'Пароль написан на карточке.', cloze: 'Passwort' } },
    { id: 'gas-a12-04-parkplatz', icon: 'SquareParking', imageQuery: 'hotel parking', de: 'Parkplatz', pos: 'noun', article: 'der', plural: 'Parkplätze', ru: 'парковка, место для парковки', parts: ['Park', 'platz'], note: 'die Tiefgarage — подземный паркинг.', example: { de: 'Haben Sie einen Parkplatz?', ru: 'У вас есть парковка?', cloze: 'Parkplatz' } },
  ],
  readings: [
    {
      lesson: 0, title: 'An der Rezeption',
      de: `Heute arbeitet Iryna zum ersten Mal an der Rezeption. Jonas hilft ihr. Um fünfzehn Uhr kommen Herr und Frau Lang. Sie möchten einchecken.

Iryna sagt: „Guten Tag! Herzlich willkommen im Hotel Lindenhof. Haben Sie eine Reservierung?“ – „Ja, auf den Namen Lang. Ein Doppelzimmer für drei Nächte.“

Iryna findet die Reservierung im Computer. „Darf ich Ihren Ausweis sehen?“ Herr Lang gibt ihr seinen Personalausweis. Dann gibt Iryna ihm den Meldeschein. „Bitte füllen Sie den Meldeschein aus. Hier bitte Ihre Unterschrift.“ Die Übernachtung ist mit Frühstück. Jonas lächelt: „Sehr gut, Iryna!“`,
      ru: `Сегодня Ирина впервые работает на ресепшене. Йонас ей помогает. В пятнадцать часов приходят господин и госпожа Ланг. Они хотят заселиться.

Ирина говорит: «Добрый день! Добро пожаловать в отель „Линденхоф“. У вас есть бронь?» — «Да, на фамилию Ланг. Двухместный номер на три ночи».

Ирина находит бронь в компьютере. «Можно посмотреть ваше удостоверение?» Господин Ланг даёт ей свой паспорт. Потом Ирина даёт ему регистрационную карту. «Пожалуйста, заполните карту. Здесь, пожалуйста, ваша подпись». Проживание с завтраком. Йонас улыбается: «Очень хорошо, Ирина!»`,
      gloss: { iryna: 'Ирина (имя)', jonas: 'Йонас (имя)', lang: 'Ланг (фамилия)', lindenhof: 'Линденхоф (название)', heute: 'сегодня', arbeitet: 'работает', zum: '(zum ersten Mal) впервые', ersten: 'первый', mal: 'раз', hilft: 'помогает', ihr: 'ей', um: 'в (о времени)', fünfzehn: 'пятнадцать', kommen: 'приходят', herr: 'господин', frau: 'госпожа', möchten: 'хотят', sagt: 'говорит', guten: 'добрый', tag: 'день', herzlich: 'сердечно', haben: 'имеете', ja: 'да', drei: 'три', findet: 'находит', computer: 'компьютер', darf: 'можно (мне)', ihren: 'ваш', sehen: 'посмотреть', gibt: 'даёт', seinen: 'свой', personalausweis: 'удостоверение личности (ID)', dann: 'потом', ihm: 'ему', bitte: 'пожалуйста', füllen: '(ausfüllen) заполнять', hier: 'здесь', mit: 'с', frühstück: 'завтрак', lächelt: 'улыбается', sehr: 'очень', gut: 'хорошо', wann: 'когда', wer: 'кто', was: 'что', wie: 'как', viele: 'много', zwei: 'два', vier: 'четыре', vierzehn: 'четырнадцать', zimmer: 'номер' },
      questions: [
        { q: 'Wann kommen Herr und Frau Lang?', ru: 'Когда приходят господин и госпожа Ланг?', options: ['Um fünfzehn Uhr', 'Um vierzehn Uhr', 'Um elf Uhr'], answer: 'Um fünfzehn Uhr' },
        { q: 'Wie viele Nächte bleiben sie?', ru: 'Сколько ночей они остаются?', options: ['Drei', 'Zwei', 'Vier'], answer: 'Drei' },
        { q: 'Was füllt Herr Lang aus?', ru: 'Что заполняет господин Ланг?', options: ['Den Meldeschein', 'Die Rechnung', 'Den Reisepass'], answer: 'Den Meldeschein' },
      ],
      translate: [
        { de: 'Darf ich Ihren Ausweis sehen?', ru: 'Можно посмотреть ваше удостоверение?', wrongRu: ['Можно посмотреть ваш номер?', 'Можно взять ваш чемодан?'] },
        { de: 'Bitte füllen Sie den Meldeschein aus.', ru: 'Пожалуйста, заполните регистрационную карту.', wrongRu: ['Пожалуйста, подпишите счёт.', 'Пожалуйста, покажите регистрационную карту.'] },
        { de: 'Hier bitte Ihre Unterschrift.', ru: 'Здесь, пожалуйста, ваша подпись.', wrongRu: ['Здесь, пожалуйста, ваш ключ.', 'Там, пожалуйста, ваша подпись.'] },
      ],
    },
    {
      lesson: 1, title: 'Gepäck, WLAN und Parkplatz',
      de: `Frau Lang fragt: „Wir haben viel Gepäck. Gibt es einen Aufzug?“ Iryna sagt: „Ja, natürlich. Jonas bringt Ihre Koffer gern ins Zimmer.“

Herr Lang fragt: „Haben Sie einen Parkplatz? Unser Auto steht vor dem Hotel.“ – „Ja, wir haben eine Tiefgarage. Ein Parkplatz kostet zwölf Euro pro Nacht.“

„Und gibt es WLAN?“ – „Ja, das WLAN ist kostenlos. Das Passwort steht hier auf der Karte.“ Zum Schluss fragt Frau Lang: „Bis wann müssen wir am Tag der Abreise auschecken?“ Iryna sagt: „Bis elf Uhr. Aber Sie können Ihr Gepäck danach noch hier lassen.“`,
      ru: `Госпожа Ланг спрашивает: «У нас много багажа. Есть лифт?» Ирина говорит: «Да, конечно. Йонас с удовольствием отнесёт ваши чемоданы в номер».

Господин Ланг спрашивает: «У вас есть парковка? Наша машина стоит перед отелем». — «Да, у нас есть подземный паркинг. Одно место стоит двенадцать евро за ночь».

«А Wi-Fi есть?» — «Да, Wi-Fi бесплатный. Пароль написан вот здесь, на карточке». Под конец госпожа Ланг спрашивает: «До скольки нам нужно выехать в день отъезда?» Ирина говорит: «До одиннадцати. Но после этого вы ещё можете оставить багаж здесь».`,
      gloss: { 'wlan-passwort': 'пароль от Wi-Fi', lang: 'Ланг (фамилия)', iryna: 'Ирина (имя)', jonas: 'Йонас (имя)', frau: 'госпожа', herr: 'господин', fragt: 'спрашивает', wir: 'мы', haben: 'имеем, имеете', viel: 'много', gibt: '(es gibt) есть', aufzug: 'лифт', sagt: 'говорит', ja: 'да', natürlich: 'конечно', bringt: 'приносит, отнесёт', ihre: 'ваши', gern: 'охотно', ins: 'в (in + das)', zimmer: 'номер', unser: 'наш', auto: 'машина', steht: 'стоит; написано', vor: 'перед', hotel: 'отель', tiefgarage: 'подземный паркинг', kostet: 'стоит', zwölf: 'двенадцать', pro: 'за', und: 'и, а', kostenlos: 'бесплатный', hier: 'здесь', auf: 'на', karte: 'карточка', zum: '(zum Schluss) под конец', schluss: 'конец', bis: 'до', wann: 'когда', müssen: 'должны', am: 'в (an + dem)', tag: 'день', elf: 'одиннадцать', aber: 'но', können: 'можете', ihr: 'ваш', danach: 'после этого', noch: 'ещё', lassen: 'оставить', was: 'что', wo: 'где', wie: 'как', zehn: 'десять', vierzehn: 'четырнадцать', fenster: 'окно' },
      questions: [
        { q: 'Was kostet ein Parkplatz pro Nacht?', ru: 'Сколько стоит место на парковке за ночь?', options: ['Zwölf Euro', 'Elf Euro', 'Nichts'], answer: 'Zwölf Euro' },
        { q: 'Wo steht das WLAN-Passwort?', ru: 'Где написан пароль от Wi-Fi?', options: ['Auf der Karte', 'Im Zimmer', 'Am Fenster'], answer: 'Auf der Karte' },
        { q: 'Bis wann müssen die Gäste auschecken?', ru: 'До скольки гости должны выехать?', options: ['Bis elf Uhr', 'Bis zehn Uhr', 'Bis vierzehn Uhr'], answer: 'Bis elf Uhr' },
      ],
      translate: [
        { de: 'Haben Sie einen Parkplatz?', ru: 'У вас есть парковка?', wrongRu: ['У вас есть лифт?', 'У вас есть свободный номер?'] },
        { de: 'Das WLAN ist kostenlos.', ru: 'Wi-Fi бесплатный.', wrongRu: ['Wi-Fi платный.', 'Парковка бесплатная.'] },
        { de: 'Bis wann muss ich auschecken?', ru: 'До скольки мне нужно выехать?', wrongRu: ['Когда я могу заселиться?', 'Где мне нужно выехать?'] },
      ],
    },
  ],
};
