import type { Module } from '../types.ts';

// A1.2 alltag 03: travelling by train — platform, departure, delay (lesson 0); changing trains, return ticket, Deutschlandticket (lesson 1).

export const module: Module = {
  id: 'alltag-a12-03-bahn', sphere: 'alltag', level: 'A1.2',
  title: 'Mit dem Zug fahren', subtitle: 'Поездки на поезде: путь, отправление, опоздание, пересадка и Deutschlandticket.',
  words: [
    { id: 'all-a12-03-zug', icon: 'TrainFront', imageQuery: 'ICE train germany', de: 'Zug', pos: 'noun', article: 'der', plural: 'Züge', ru: 'поезд', example: { de: 'Der Zug nach Graz fährt um zehn.', ru: 'Поезд в Грац отправляется в десять.', cloze: 'Zug' } },
    { id: 'all-a12-03-gleis', icon: 'Rows3', de: 'Gleis', pos: 'noun', article: 'das', plural: 'Gleise', ru: 'путь (номер пути)', example: { de: 'Der Zug fährt von Gleis drei.', ru: 'Поезд отправляется с третьего пути.', cloze: 'Gleis' } },
    { id: 'all-a12-03-bahnsteig', icon: 'Signpost', de: 'Bahnsteig', pos: 'noun', article: 'der', plural: 'Bahnsteige', ru: 'платформа, перрон', parts: ['Bahn', 'steig'], example: { de: 'Wir warten auf dem Bahnsteig.', ru: 'Мы ждём на платформе.', cloze: 'Bahnsteig' } },
    { id: 'all-a12-03-abfahrt', icon: 'LogOut', de: 'Abfahrt', pos: 'noun', article: 'die', plural: 'Abfahrten', ru: 'отправление', example: { de: 'Die Abfahrt ist um zehn Uhr fünf.', ru: 'Отправление в десять ноль пять.', cloze: 'Abfahrt' } },
    { id: 'all-a12-03-ankunft', icon: 'LogIn', de: 'Ankunft', pos: 'noun', article: 'die', plural: 'Ankünfte', ru: 'прибытие', example: { de: 'Die Ankunft in Graz ist um zwölf Uhr.', ru: 'Прибытие в Грац в двенадцать.', cloze: 'Ankunft' } },
    { id: 'all-a12-03-verspaetung', icon: 'Timer', de: 'Verspätung', pos: 'noun', article: 'die', plural: 'Verspätungen', ru: 'опоздание, задержка', note: 'Der Zug hat Verspätung. — Поезд опаздывает.', example: { de: 'Der Zug hat zwanzig Minuten Verspätung.', ru: 'Поезд опаздывает на двадцать минут.', cloze: 'Verspätung' } },
    { id: 'all-a12-03-durchsage', icon: 'Megaphone', de: 'Durchsage', pos: 'noun', article: 'die', plural: 'Durchsagen', ru: 'объявление (по громкой связи)', example: { de: 'Hören Sie die Durchsage?', ru: 'Вы слышите объявление?', cloze: 'Durchsage' } },
    { id: 'all-a12-03-ausfallen', icon: 'CircleOff', de: 'ausfallen', pos: 'verb', ru: 'отменяться (о поезде, уроке)', forms: 'er fällt aus · ist ausgefallen', example: { de: 'Der Zug fällt heute aus.', ru: 'Поезд сегодня отменён.', cloze: 'fällt' } },

    { id: 'all-a12-03-umsteigen', icon: 'ArrowLeftRight', de: 'umsteigen', pos: 'verb', ru: 'делать пересадку', forms: 'er steigt um · ist umgestiegen', example: { de: 'In Linz müssen wir umsteigen.', ru: 'В Линце нам нужно пересесть.', cloze: 'umsteigen' } },
    { id: 'all-a12-03-anschluss', icon: 'Link', de: 'Anschluss', pos: 'noun', article: 'der', plural: 'Anschlüsse', ru: 'пересадка, стыковка', note: 'den Anschluss verpassen — опоздать на пересадку.', example: { de: 'Wir haben den Anschluss verpasst.', ru: 'Мы опоздали на пересадку.', cloze: 'Anschluss' } },
    { id: 'all-a12-03-fahrplan', icon: 'CalendarClock', de: 'Fahrplan', pos: 'noun', article: 'der', plural: 'Fahrpläne', ru: 'расписание', parts: ['Fahr', 'plan'], example: { de: 'Ich schaue in der App auf den Fahrplan.', ru: 'Я смотрю расписание в приложении.', cloze: 'Fahrplan' } },
    { id: 'all-a12-03-einfach', icon: 'ArrowRight', de: 'einfach', pos: 'adj', ru: 'простой; (о билете) в одну сторону', note: 'Einmal einfach, bitte. — Один билет в одну сторону.', example: { de: 'Einmal nach Salzburg, einfach.', ru: 'Один до Зальцбурга, в одну сторону.', cloze: 'einfach' } },
    { id: 'all-a12-03-rueckfahrkarte', icon: 'ArrowLeftRight', de: 'Rückfahrkarte', pos: 'noun', article: 'die', plural: 'Rückfahrkarten', ru: 'билет туда и обратно', parts: ['Rück', 'fahr', 'karte'], note: 'В Австрии в разговоре: einmal Graz und retour — до Граца и обратно.', example: { de: 'Eine Rückfahrkarte ist oft billiger.', ru: 'Билет туда и обратно часто дешевле.', cloze: 'Rückfahrkarte' } },
    { id: 'all-a12-03-klimaticket', icon: 'Ticket', de: 'Klimaticket', pos: 'noun', article: 'das', plural: 'Klimatickets', ru: 'KlimaTicket (годовой проездной по Австрии)', parts: ['Klima', 'ticket'], note: 'Действует год на все поезда ÖBB, автобусы и городской транспорт по всей Австрии; для молодёжи до 26 — дешевле.', example: { de: 'Mit dem Klimaticket fahre ich mit allen Zügen in Österreich.', ru: 'С KlimaTicket я езжу на всех поездах по Австрии.', cloze: 'Klimaticket' } },
    { id: 'all-a12-03-platz', icon: 'Armchair', de: 'Platz', pos: 'noun', article: 'der', plural: 'Plätze', ru: 'место; площадь', note: 'Ist hier noch frei? — Здесь свободно?', example: { de: 'Ist dieser Platz noch frei?', ru: 'Это место ещё свободно?', cloze: 'Platz' } },
    { id: 'all-a12-03-erreichen', icon: 'Target', de: 'erreichen', pos: 'verb', ru: 'успеть (на поезд), достичь', forms: 'er erreicht · hat erreicht', example: { de: 'Wir erreichen den Zug noch.', ru: 'Мы ещё успеваем на поезд.', cloze: 'erreichen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Mit dem Railjet nach Graz',
      de: `Am Freitag fährt Dmytro zu seiner Schwester nach Graz. Er ist früh am Hauptbahnhof. Auf der Anzeige steht: Railjet nach Graz, Abfahrt 10:28, Gleis 9.

Er wartet auf dem Bahnsteig. Dann kommt eine Durchsage: „Der Railjet nach Graz hat circa fünfzehn Minuten Verspätung.“ Viele Leute sind genervt. Der Regionalzug nach Wiener Neustadt fällt heute sogar ganz aus.

Endlich kommt der Zug. Die Fahrt ist schön, durch die Berge am Semmering. Die Ankunft in Graz ist um eins. Olha wartet schon mit dem Baby am Bahnsteig.`,
      ru: `В пятницу Дмитро едет к сестре в Грац. Он рано приходит на главный вокзал. На табло написано: Railjet до Граца, отправление 10:28, путь 9.

Он ждёт на платформе. Потом объявление: «Railjet до Граца опаздывает примерно на пятнадцать минут». Многие раздражены. Региональный поезд до Винер-Нойштадта сегодня вообще отменён.

Наконец поезд приходит. Поездка красивая, через горы на Земмеринге. Прибытие в Грац в час. Ольга с малышкой уже ждёт на платформе.`,
      gloss: { u: "U (U1 — линия метро)", railjet: 'Railjet (скоростной поезд ÖBB)', graz: 'Грац', freitag: 'пятница', fährt: 'едет', dmytro: 'Дмитро (имя)', seiner: 'своей', schwester: 'сестра', früh: 'рано', hauptbahnhof: 'главный вокзал', anzeige: 'табло', steht: 'написано', wartet: 'ждёт', dann: 'потом', kommt: 'приходит', circa: 'примерно', fünfzehn: 'пятнадцать', minuten: 'минут', viele: 'многие', leute: 'люди', genervt: 'раздражены', regionalzug: 'региональный поезд', wiener: 'Винер- (Wiener Neustadt — город)', neustadt: 'Нойштадт (Wiener Neustadt — город)', fällt: '(fällt aus) отменяется', heute: 'сегодня', sogar: 'даже', ganz: 'совсем', endlich: 'наконец', fahrt: 'поездка', schön: 'красивая', durch: 'через', berge: 'горы', semmering: 'Земмеринг (горный перевал)', eins: 'час (дня)', olha: 'Ольга (имя)', schon: 'уже', baby: 'малыш' },
      questions: [
        { q: 'Von welchem Gleis fährt der Railjet?', ru: 'С какого пути отправляется Railjet?', options: ['Gleis 9', 'Gleis 1', 'Gleis 19'], answer: 'Gleis 9' },
        { q: 'Wie viel Verspätung hat der Zug?', ru: 'На сколько опаздывает поезд?', options: ['Circa fünfzehn Minuten', 'Eine Stunde', 'Keine'], answer: 'Circa fünfzehn Minuten' },
        { q: 'Welcher Zug fällt aus?', ru: 'Какой поезд отменён?', options: ['Der Regionalzug nach Wiener Neustadt', 'Der Railjet nach Graz', 'Die U1'], answer: 'Der Regionalzug nach Wiener Neustadt' },
      ],
      translate: [
        { de: 'Er wartet auf dem Bahnsteig.', ru: 'Он ждёт на платформе.', wrongRu: ['Он ждёт в поезде.', 'Он стоит у кассы.'] },
        { de: 'Der Zug hat fünfzehn Minuten Verspätung.', ru: 'Поезд опаздывает на пятнадцать минут.', wrongRu: ['Поезд приходит на пятнадцать минут раньше.', 'Поезд отменён.'] },
        { de: 'Die Ankunft in Graz ist um eins.', ru: 'Прибытие в Грац в час.', wrongRu: ['Отправление в Грац в час.', 'Прибытие в Грац в одиннадцать.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Klimaticket',
      de: `Anna fährt im Sommer gern durch Österreich. Sie hat ein Klimaticket. Damit kann sie ein Jahr lang mit allen Zügen und Bussen fahren. Für junge Leute unter 26 ist es billiger.

Dmytro hat kein Klimaticket. Am Schalter fragt er: „Einmal nach Salzburg, bitte.“ – „Einfach oder Rückfahrkarte?“ – „Hin und retour, bitte.“

Im Zug sucht er einen Platz. „Ist dieser Platz noch frei?“ In der App schaut er auf den Fahrplan: In Linz muss er nicht umsteigen, der Zug fährt direkt. Aber Anna will noch nach Hallstatt. Dafür muss sie in Attnang umsteigen, und sie hat nur sieben Minuten. „Wir erreichen den Anschluss sicher!“, sagt sie.`,
      ru: `Летом Анна любит ездить по Австрии. У неё есть KlimaTicket. С ним она может целый год ездить на всех поездах и автобусах. Для молодёжи до 26 лет он дешевле.

У Дмитро нет KlimaTicket. В кассе он спрашивает: «Один до Зальцбурга, пожалуйста». — «В одну сторону или туда и обратно?» — «Туда и обратно, пожалуйста».

В поезде он ищет место. «Это место ещё свободно?» В приложении он смотрит расписание: в Линце пересаживаться не надо, поезд идёт напрямую. Но Анна хочет ещё в Гальштат. Для этого ей нужно пересесть в Аттнанге, а у неё всего семь минут. «Мы точно успеем на пересадку!» — говорит она.`,
      gloss: { karte: "билет; карта", klimaticket: 'KlimaTicket (годовой проездной по Австрии)', anna: 'Анна (имя)', fährt: 'ездит', sommer: 'лето', gern: 'охотно', durch: 'по, через', österreich: 'Австрия', damit: 'с ним', kann: 'может', lang: '(ein Jahr lang) целый год', allen: 'всех', zügen: 'поездах', bussen: 'автобусах', junge: 'молодые', leute: 'люди', unter: 'до, младше', billiger: 'дешевле', dmytro: 'Дмитро (имя)', schalter: 'касса, окошко', fragt: 'спрашивает', einmal: 'один (билет)', salzburg: 'Зальцбург', oder: 'или', hin: 'туда', retour: 'обратно (австр.)', zug: 'поезд', sucht: 'ищет', dieser: 'это', frei: 'свободно', app: 'приложение', schaut: 'смотрит', linz: 'Линц', muss: 'должен', direkt: 'напрямую', aber: 'но', will: 'хочет', hallstatt: 'Гальштат (городок в Австрии)', dafür: 'для этого', attnang: 'Аттнанг (станция)', nur: 'только', sieben: 'семь', minuten: 'минут', sicher: 'точно', sagt: 'говорит' },
      questions: [
        { q: 'Wie lange gilt das Klimaticket?', ru: 'Сколько действует KlimaTicket?', options: ['Ein Jahr', 'Einen Monat', 'Eine Woche'], answer: 'Ein Jahr' },
        { q: 'Was kauft Dmytro am Schalter?', ru: 'Что Дмитро покупает в кассе?', options: ['Eine Rückfahrkarte nach Salzburg', 'Ein Klimaticket', 'Eine Karte nach Hallstatt'], answer: 'Eine Rückfahrkarte nach Salzburg' },
        { q: 'Wo muss Anna umsteigen?', ru: 'Где Анне нужно пересесть?', options: ['In Attnang', 'In Linz', 'In Salzburg'], answer: 'In Attnang' },
      ],
      translate: [
        { de: 'Ist dieser Platz noch frei?', ru: 'Это место ещё свободно?', wrongRu: ['Это место занято?', 'Где моё место?'] },
        { de: 'In Linz muss er nicht umsteigen.', ru: 'В Линце ему не нужно пересаживаться.', wrongRu: ['В Линце ему нужно пересесть.', 'В Линце ему нужно выйти.'] },
        { de: 'Wir erreichen den Anschluss sicher.', ru: 'Мы точно успеем на пересадку.', wrongRu: ['Мы точно опоздаем на пересадку.', 'Мы точно найдём место.'] },
      ],
    },
  ],
};
