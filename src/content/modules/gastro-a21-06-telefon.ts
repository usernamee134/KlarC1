import type { Module } from '../types.ts';

// A2.1 gastro 06: the phone at reception — putting calls through, taking messages (lesson 0); guests call: wake-up, taxi, room service (lesson 1).

export const module: Module = {
  id: 'gastro-a21-06-telefon', sphere: 'gastro', level: 'A2.1',
  title: 'Am Telefon an der Rezeption', subtitle: 'Соединить с номером, передать сообщение, перезвонить: телефон на ресепшене.',
  words: [
    { id: 'gas-a21-06-leitung', icon: 'Phone', de: 'Leitung', pos: 'noun', article: 'die', plural: 'Leitungen', ru: 'линия (телефонная)', note: 'Die Leitung ist besetzt. — Линия занята. Bleiben Sie bitte in der Leitung. — Оставайтесь на линии.', collocation: { de: 'in der Leitung bleiben', ru: 'оставаться на линии' }, example: { de: 'Bitte bleiben Sie in der Leitung.', ru: 'Пожалуйста, оставайтесь на линии.', cloze: 'Leitung' } },
    { id: 'gas-a21-06-verbinden', icon: 'PhoneForwarded', de: 'verbinden', pos: 'verb', ru: 'соединять', forms: 'er verbindet · hat verbunden', note: 'Ich verbinde Sie mit … — Соединяю вас с …', collocation: { de: 'Ich verbinde Sie.', ru: 'Соединяю вас.' }, example: { de: 'Ich verbinde Sie mit Zimmer zweihundertvier.', ru: 'Соединяю вас с номером двести четыре.', cloze: 'verbinde' } },
    { id: 'gas-a21-06-nachricht', icon: 'MessageSquare', de: 'Nachricht', pos: 'noun', article: 'die', plural: 'Nachrichten', ru: 'сообщение', note: 'eine Nachricht hinterlassen — оставить сообщение. die Nachrichten — также «новости».', collocation: { de: 'eine Nachricht hinterlassen', ru: 'оставить сообщение' }, example: { de: 'Möchten Sie eine Nachricht hinterlassen?', ru: 'Хотите оставить сообщение?', cloze: 'Nachricht' } },
    { id: 'gas-a21-06-ausrichten', icon: 'MessageSquareShare', de: 'ausrichten', pos: 'verb', ru: 'передать (сообщение)', forms: 'er richtet aus · hat ausgerichtet', note: 'Kann ich etwas ausrichten? — Что-нибудь передать?', example: { de: 'Kann ich ihm etwas ausrichten?', ru: 'Ему что-нибудь передать?', cloze: 'ausrichten' } },
    { id: 'gas-a21-06-zurueckrufen', icon: 'PhoneIncoming', de: 'zurückrufen', pos: 'verb', ru: 'перезвонить', forms: 'er ruft zurück · hat zurückgerufen', note: 'Отделяемая приставка: Er ruft Sie zurück.', example: { de: 'Herr Wolf ruft Sie in einer Stunde zurück.', ru: 'Господин Вольф перезвонит вам через час.', cloze: 'ruft' } },
    { id: 'gas-a21-06-erreichen', icon: 'PhoneCall', de: 'erreichen', pos: 'verb', ru: 'дозвониться, застать', forms: 'er erreicht · hat erreicht', note: 'Unter welcher Nummer kann man Sie erreichen? — По какому номеру с вами можно связаться?', example: { de: 'Ich kann den Gast nicht erreichen.', ru: 'Я не могу дозвониться до гостя.', cloze: 'erreichen' } },
    { id: 'gas-a21-06-durchwahl', icon: 'Hash', de: 'Durchwahl', pos: 'noun', article: 'die', plural: 'Durchwahlen', ru: 'добавочный номер', parts: ['Durch', 'wahl'], example: { de: 'Die Durchwahl der Küche ist zwölf.', ru: 'Добавочный номер кухни — двенадцать.', cloze: 'Durchwahl' } },
    { id: 'gas-a21-06-wecken', icon: 'AlarmClock', de: 'wecken', pos: 'verb', ru: 'будить', forms: 'er weckt · hat geweckt', note: 'Können Sie mich um sechs Uhr wecken? — Разбудите меня в шесть?', example: { de: 'Können Sie mich um sechs Uhr wecken?', ru: 'Можете разбудить меня в шесть?', cloze: 'wecken' } },

    { id: 'gas-a21-06-auskunft', icon: 'Info', de: 'Auskunft', pos: 'noun', article: 'die', plural: 'Auskünfte', ru: 'справка, информация', note: 'Auskunft geben — давать справку.', collocation: { de: 'Auskunft geben', ru: 'давать справку' }, example: { de: 'Jonas gibt gern Auskunft über Hamburg.', ru: 'Йонас охотно рассказывает о Гамбурге.', cloze: 'Auskunft' } },
    { id: 'gas-a21-06-wiederholen', icon: 'Repeat', de: 'wiederholen', pos: 'verb', ru: 'повторять', forms: 'er wiederholt · hat wiederholt', note: 'Неотделяемая приставка! Können Sie das bitte wiederholen?', example: { de: 'Können Sie das bitte wiederholen?', ru: 'Можете, пожалуйста, повторить?', cloze: 'wiederholen' } },
    { id: 'gas-a21-06-hoerer', icon: 'Phone', de: 'Hörer', pos: 'noun', article: 'der', plural: 'Hörer', ru: 'трубка (телефона)', note: 'den Hörer abnehmen — снять трубку, auflegen — положить трубку.', example: { de: 'Iryna nimmt den Hörer ab.', ru: 'Ирина снимает трубку.', cloze: 'Hörer' } },
    { id: 'gas-a21-06-warteschleife', icon: 'Music', de: 'Warteschleife', pos: 'noun', article: 'die', plural: 'Warteschleifen', ru: 'режим ожидания (на линии)', parts: ['Warte', 'schleife'], example: { de: 'Der Gast hängt schon lange in der Warteschleife.', ru: 'Гость уже давно ждёт на линии.', cloze: 'Warteschleife' } },
    { id: 'gas-a21-06-apparat', icon: 'Phone', de: 'Apparat', pos: 'noun', article: 'der', plural: 'Apparate', ru: 'аппарат, телефон', note: 'Am Apparat. — У телефона (так представляются).', example: { de: 'Hotel Lindenhof, Jonas am Apparat.', ru: 'Отель «Линденхоф», Йонас у телефона.', cloze: 'Apparat' } },
    { id: 'gas-a21-06-deutlich', icon: 'Volume2', de: 'deutlich', pos: 'adj', ru: 'чётко, ясно', note: 'Sprechen Sie bitte etwas deutlicher. — Говорите, пожалуйста, чуть чётче.', example: { de: 'Am Telefon muss man langsam und deutlich sprechen.', ru: 'По телефону нужно говорить медленно и чётко.', cloze: 'deutlich' } },
    { id: 'gas-a21-06-taxi', icon: 'CarTaxiFront', imageQuery: 'taxi in front of hotel', de: 'Taxi', pos: 'noun', article: 'das', plural: 'Taxis', ru: 'такси', collocation: { de: 'ein Taxi rufen', ru: 'вызвать такси' }, example: { de: 'Können Sie mir ein Taxi rufen?', ru: 'Можете вызвать мне такси?', cloze: 'Taxi' } },
    { id: 'gas-a21-06-zimmerservice', icon: 'ConciergeBell', imageQuery: 'room service tray', de: 'Zimmerservice', pos: 'noun', article: 'der', ru: 'обслуживание в номере, рум-сервис', parts: ['Zimmer', 'service'], example: { de: 'Der Zimmerservice bringt das Essen ins Zimmer.', ru: 'Рум-сервис приносит еду в номер.', cloze: 'Zimmerservice' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Jonas am Apparat',
      de: `Das Telefon an der Rezeption klingelt den ganzen Tag. Jonas nimmt den Hörer ab und sagt: „Hotel Lindenhof, Jonas am Apparat. Was kann ich für Sie tun?“

Eine Frau möchte mit Herrn Wolf sprechen. Er wohnt in Zimmer zweihundertvier. Jonas sagt: „Einen Moment, ich verbinde Sie.“ Aber Herr Wolf geht nicht ans Telefon. Jonas kann ihn nicht erreichen.

„Herr Wolf ist leider nicht im Zimmer. Kann ich ihm etwas ausrichten?“, fragt Jonas. Die Frau hinterlässt eine Nachricht: Herr Wolf soll sie zurückrufen. Jonas schreibt ihre Nummer auf und wiederholt sie langsam und deutlich. Später legt er die Nachricht in das Fach von Zimmer zweihundertvier.`,
      ru: `Телефон на ресепшене звонит целый день. Йонас снимает трубку и говорит: «Отель „Линденхоф“, Йонас у телефона. Чем могу помочь?»

Женщина хочет поговорить с господином Вольфом. Он живёт в номере двести четыре. Йонас говорит: «Минутку, соединяю вас». Но господин Вольф не подходит к телефону. Йонас не может до него дозвониться.

«Господина Вольфа, к сожалению, нет в номере. Ему что-нибудь передать?» — спрашивает Йонас. Женщина оставляет сообщение: господин Вольф должен ей перезвонить. Йонас записывает её номер и повторяет его медленно и чётко. Позже он кладёт сообщение в ячейку номера двести четыре.`,
      gloss: { albers: 'Альберс (фамилия)', jonas: 'Йонас (имя)', lindenhof: 'Линденхоф (название)', wolf: 'Вольф (фамилия)', herrn: 'господином, господину', herr: 'господин', telefon: 'телефон', klingelt: 'звонит', ganzen: 'целый', tag: 'день', nimmt: '(nimmt ab) снимает', ab: '(abnehmen) снимать', sagt: 'говорит', was: 'что', kann: 'могу; может', für: 'для', tun: 'делать', frau: 'женщина', möchte: 'хочет', sprechen: 'говорить', wohnt: 'живёт', zweihundertvier: 'двести четыре', moment: 'момент', aber: 'но', geht: 'идёт, подходит', ans: 'к (an + das)', ihn: 'его', leider: 'к сожалению', ihm: 'ему', etwas: 'что-нибудь', fragt: 'спрашивает', hinterlässt: 'оставляет', soll: 'должен', sie: 'она; её; вы', schreibt: 'пишет; (schreibt auf) записывает', ihre: 'её', nummer: 'номер', auf: '(aufschreiben) записывать', langsam: 'медленно', später: 'позже', legt: 'кладёт', fach: 'ячейка', von: 'от, (von Zimmer) номера', wer: 'кто', wo: 'где', warum: 'почему', dreihundertzwölf: 'триста двенадцать' },
      questions: [
        { q: 'Mit wem möchte die Frau sprechen?', ru: 'С кем хочет поговорить женщина?', options: ['Mit Herrn Wolf', 'Mit Jonas', 'Mit Frau Albers'], answer: 'Mit Herrn Wolf' },
        { q: 'In welchem Zimmer wohnt Herr Wolf?', ru: 'В каком номере живёт господин Вольф?', options: ['Zweihundertvier', 'Dreihundertzwölf', 'Zwölf'], answer: 'Zweihundertvier' },
        { q: 'Was soll Herr Wolf machen?', ru: 'Что должен сделать господин Вольф?', options: ['Die Frau zurückrufen', 'An die Rezeption kommen', 'Ein Taxi rufen'], answer: 'Die Frau zurückrufen' },
      ],
      translate: [
        { de: 'Einen Moment, ich verbinde Sie.', ru: 'Минутку, соединяю вас.', wrongRu: ['Минутку, я вам перезвоню.', 'Извините, я не могу вас соединить.'] },
        { de: 'Kann ich ihm etwas ausrichten?', ru: 'Ему что-нибудь передать?', wrongRu: ['Можно с ним поговорить?', 'Ему что-нибудь принести?'] },
        { de: 'Jonas kann ihn nicht erreichen.', ru: 'Йонас не может до него дозвониться.', wrongRu: ['Йонас может до него дозвониться.', 'Йонас не может его найти в отеле.'] },
      ],
    },
    {
      lesson: 1, title: 'Viele Anrufe',
      de: `Heute arbeitet Iryna zum ersten Mal an der Rezeption, weil Jonas krank ist. Sie ist ein bisschen nervös, denn am Telefon ist Deutsch schwer.

Ein Gast ruft an: „Können Sie mich morgen um sechs Uhr wecken? Und ich brauche um sieben ein Taxi zum Flughafen.“ Iryna versteht ihn nicht gut. Sie fragt: „Entschuldigung, können Sie das bitte wiederholen?“ Dann schreibt sie alles auf.

Dann ruft Zimmer hundertzehn an. Der Gast möchte einen Club-Sandwich vom Zimmerservice. Iryna gibt die Bestellung an die Küche weiter: Die Durchwahl ist zwölf. Am Abend sagt Frau Albers: „Gut gemacht, Iryna! Niemand musste lange in der Warteschleife warten.“`,
      ru: `Сегодня Ирина впервые работает на ресепшене, потому что Йонас заболел. Она немного нервничает, ведь по телефону немецкий даётся трудно.

Звонит гость: «Можете разбудить меня завтра в шесть утра? И мне нужно такси в аэропорт к семи». Ирина плохо его понимает. Она спрашивает: «Извините, можете, пожалуйста, повторить?» Потом она всё записывает.

Потом звонит номер сто десять. Гость хочет клаб-сэндвич из рум-сервиса. Ирина передаёт заказ на кухню: добавочный номер — двенадцать. Вечером госпожа Альберс говорит: «Молодец, Ирина! Никому не пришлось долго ждать на линии».`,
      gloss: { 'club-sandwich': 'клаб-сэндвич', rezeptionistin: 'администратор ресепшена (ж.)', iryna: 'Ирина (имя)', jonas: 'Йонас (имя)', albers: 'Альберс (фамилия)', frau: 'госпожа', heute: 'сегодня', arbeitet: 'работает', zum: '(zum ersten Mal) впервые; в, к', ersten: 'первый', mal: 'раз', weil: 'потому что', krank: 'болен', bisschen: '(ein bisschen) немного', nervös: 'нервничает', denn: 'ведь, потому что', telefon: 'телефон', deutsch: 'немецкий (язык)', schwer: 'трудный', gast: 'гость', ruft: '(ruft an) звонит', an: '(anrufen) звонить; на', können: 'можете', mich: 'меня', morgen: 'завтра', sechs: 'шесть', uhr: 'час(ов)', brauche: 'нужно (мне)', sieben: 'семь', flughafen: 'аэропорт', versteht: 'понимает', ihn: 'его', gut: 'хорошо', fragt: 'спрашивает', entschuldigung: 'извините', dann: 'потом', schreibt: '(schreibt auf) записывает', alles: 'всё', auf: '(aufschreiben) записывать', hundertzehn: 'сто десять', möchte: 'хочет', club: 'клаб (сэндвич)', sandwich: 'сэндвич', vom: 'из (von + dem)', gibt: '(gibt weiter) передаёт', bestellung: 'заказ', küche: 'кухня', weiter: '(weitergeben) передавать', zwölf: 'двенадцать', am: 'в (an + dem)', abend: 'вечер', sagt: 'говорит', gemacht: '(gut gemacht) молодец', niemand: 'никто', musste: 'пришлось', lange: 'долго', warten: 'ждать', warum: 'почему', wann: 'когда', was: 'что', wohin: 'куда', bahnhof: 'вокзал', hafen: 'порт', acht: 'восемь' },
      questions: [
        { q: 'Warum arbeitet Iryna an der Rezeption?', ru: 'Почему Ирина работает на ресепшене?', options: ['Weil Jonas krank ist.', 'Weil sie Rezeptionistin ist.', 'Weil das Hotel voll ist.'], answer: 'Weil Jonas krank ist.' },
        { q: 'Wann möchte der Gast geweckt werden?', ru: 'Когда гостя нужно разбудить?', options: ['Um sechs Uhr', 'Um sieben Uhr', 'Um acht Uhr'], answer: 'Um sechs Uhr' },
        { q: 'Wohin fährt das Taxi?', ru: 'Куда едет такси?', options: ['Zum Flughafen', 'Zum Bahnhof', 'Zum Hafen'], answer: 'Zum Flughafen' },
      ],
      translate: [
        { de: 'Können Sie das bitte wiederholen?', ru: 'Можете, пожалуйста, повторить?', wrongRu: ['Можете, пожалуйста, записать?', 'Можете, пожалуйста, перезвонить?'] },
        { de: 'Können Sie mich um sechs Uhr wecken?', ru: 'Можете разбудить меня в шесть?', wrongRu: ['Можете позвонить мне в шесть?', 'Можете разбудить меня в семь?'] },
        { de: 'Ich brauche ein Taxi zum Flughafen.', ru: 'Мне нужно такси в аэропорт.', wrongRu: ['Мне нужно такси на вокзал.', 'Мне не нужно такси.'] },
      ],
    },
  ],
};
