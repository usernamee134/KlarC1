import type { Module } from '../types.ts';

// A2.2 gastro 05: night audit — closing the day, occupancy, a cash difference (lesson 0); a night shift with a late arrival and noise (lesson 1).

export const module: Module = {
  id: 'gastro-a22-05-nachtaudit', sphere: 'gastro', level: 'A2.2',
  title: 'Nachtaudit', subtitle: 'Ночная смена на ресепшене: закрытие дня, загрузка отеля, поздний заезд, шум.',
  words: [
    { id: 'gas-a22-05-nachtaudit', icon: 'MoonStar', de: 'Nachtaudit', pos: 'noun', article: 'das', plural: 'Nachtaudits', ru: 'ночной аудит', parts: ['Nacht', 'audit'], note: 'Ночная проверка всех счетов и броней за день в отеле.', example: { de: 'Das Nachtaudit beginnt um Mitternacht.', ru: 'Ночной аудит начинается в полночь.', cloze: 'Nachtaudit' } },
    { id: 'gas-a22-05-nachtportier', icon: 'ConciergeBell', de: 'Nachtportier', pos: 'noun', article: 'der', plural: 'Nachtportiers', ru: 'ночной портье', parts: ['Nacht', 'portier'], note: 'Также Night Auditor. Работает один всю ночь.', example: { de: 'Der Nachtportier ist allein an der Rezeption.', ru: 'Ночной портье один на ресепшене.', cloze: 'Nachtportier' } },
    { id: 'gas-a22-05-tagesabschluss', icon: 'CalendarCheck', de: 'Tagesabschluss', pos: 'noun', article: 'der', plural: 'Tagesabschlüsse', ru: 'закрытие дня', parts: ['Tages', 'abschluss'], collocation: { de: 'den Tagesabschluss machen', ru: 'закрыть день' }, example: { de: 'Iryna macht den Tagesabschluss im System.', ru: 'Ирина закрывает день в системе.', cloze: 'Tagesabschluss' } },
    { id: 'gas-a22-05-auslastung', icon: 'Gauge', de: 'Auslastung', pos: 'noun', article: 'die', ru: 'загрузка (номеров)', note: 'Wir haben neunzig Prozent Auslastung. — Отель загружен на 90 %.', example: { de: 'Die Auslastung liegt heute bei neunzig Prozent.', ru: 'Загрузка сегодня девяносто процентов.', cloze: 'Auslastung' } },
    { id: 'gas-a22-05-umsatz', icon: 'ChartColumn', de: 'Umsatz', pos: 'noun', article: 'der', plural: 'Umsätze', ru: 'выручка, оборот', note: 'Выручка — это не прибыль (Gewinn)!', example: { de: 'Der Umsatz war gestern sehr gut.', ru: 'Выручка вчера была очень хорошей.', cloze: 'Umsatz' } },
    { id: 'gas-a22-05-bericht', icon: 'FileText', de: 'Bericht', pos: 'noun', article: 'der', plural: 'Berichte', ru: 'отчёт', collocation: { de: 'einen Bericht schreiben', ru: 'написать отчёт' }, example: { de: 'Am Morgen liest die Chefin den Bericht.', ru: 'Утром начальница читает отчёт.', cloze: 'Bericht' } },
    { id: 'gas-a22-05-ueberpruefen', icon: 'SearchCheck', de: 'überprüfen', pos: 'verb', ru: 'проверять', forms: 'er überprüft · hat überprüft', note: 'Неотделяемая приставка: ich überprüfe, hat überprüft.', example: { de: 'Sie überprüft alle Rechnungen.', ru: 'Она проверяет все счета.', cloze: 'überprüft' } },
    { id: 'gas-a22-05-abrechnung', icon: 'Receipt', de: 'Abrechnung', pos: 'noun', article: 'die', plural: 'Abrechnungen', ru: 'расчёт, отчёт по кассе', note: 'die Kassenabrechnung — отчёт по кассе.', example: { de: 'Die Abrechnung vom Restaurant stimmt nicht.', ru: 'Расчёт ресторана не сходится.', cloze: 'Abrechnung' } },

    { id: 'gas-a22-05-differenz', icon: 'Diff', de: 'Differenz', pos: 'noun', article: 'die', plural: 'Differenzen', ru: 'разница, расхождение', example: { de: 'In der Kasse gibt es eine Differenz von zwanzig Euro.', ru: 'В кассе расхождение двадцать евро.', cloze: 'Differenz' } },
    { id: 'gas-a22-05-weckruf', icon: 'AlarmClock', de: 'Weckruf', pos: 'noun', article: 'der', plural: 'Weckrufe', ru: 'звонок-побудка', parts: ['Weck', 'ruf'], note: 'wecken — будить.', example: { de: 'Zimmer zwölf möchte einen Weckruf um fünf Uhr.', ru: 'Двенадцатый номер просит разбудить в пять.', cloze: 'Weckruf' } },
    { id: 'gas-a22-05-spaetanreise', icon: 'PlaneLanding', de: 'Spätanreise', pos: 'noun', article: 'die', plural: 'Spätanreisen', ru: 'поздний заезд', parts: ['Spät', 'anreise'], example: { de: 'Wir haben heute zwei Spätanreisen.', ru: 'Сегодня у нас два поздних заезда.', cloze: 'Spätanreisen' } },
    { id: 'gas-a22-05-ruhestoerung', icon: 'VolumeX', de: 'Ruhestörung', pos: 'noun', article: 'die', plural: 'Ruhestörungen', ru: 'нарушение тишины', parts: ['Ruhe', 'störung'], note: 'Ночная тишина (Nachtruhe) — обычно с 22 до 6 часов.', example: { de: 'Ein Gast beschwert sich über Ruhestörung.', ru: 'Гость жалуется на шум.', cloze: 'Ruhestörung' } },
    { id: 'gas-a22-05-sicherheitsdienst', icon: 'ShieldCheck', de: 'Sicherheitsdienst', pos: 'noun', article: 'der', plural: 'Sicherheitsdienste', ru: 'служба охраны', parts: ['Sicherheits', 'dienst'], example: { de: 'Im Notfall ruft sie den Sicherheitsdienst.', ru: 'В экстренном случае она вызывает охрану.', cloze: 'Sicherheitsdienst' } },
    { id: 'gas-a22-05-wach', icon: 'Eye', de: 'wach', pos: 'adj', ru: 'бодрствующий, бодрый', note: 'wach bleiben — не спать. aufwachen — проснуться.', collocation: { de: 'wach bleiben', ru: 'не спать' }, example: { de: 'Um vier Uhr ist es schwer, wach zu bleiben.', ru: 'В четыре часа трудно не уснуть.', cloze: 'wach' } },
    { id: 'gas-a22-05-protokoll', icon: 'NotebookPen', de: 'Protokoll', pos: 'noun', article: 'das', plural: 'Protokolle', ru: 'протокол, журнал', note: 'das Übergabeprotokoll — журнал передачи смены.', example: { de: 'Alles steht im Protokoll.', ru: 'Всё записано в журнале.', cloze: 'Protokoll' } },
    { id: 'gas-a22-05-ausdrucken', icon: 'Printer', de: 'ausdrucken', pos: 'verb', ru: 'распечатывать', forms: 'er druckt aus · hat ausgedruckt', example: { de: 'Sie druckt die Rechnungen für die Abreisen aus.', ru: 'Она распечатывает счета для выезжающих.', cloze: 'druckt' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Mitternacht an der Rezeption',
      de: `Iryna arbeitet heute als Nachtportier. Um Mitternacht beginnt das Nachtaudit. Sie überprüft alle Rechnungen des Tages: Zimmer, Restaurant, Bar und Minibar. Dann macht sie den Tagesabschluss im System.

Heute gibt es ein Problem. Die Abrechnung vom Restaurant stimmt nicht: In der Kasse gibt es eine Differenz von zwanzig Euro. Iryna sucht den Fehler. Nach einer halben Stunde findet sie ihn: Eine Rechnung war doppelt im System.

Am Ende schreibt sie einen Bericht für Frau Albers. Darin stehen der Umsatz und die Auslastung: einundneunzig Prozent. Dann druckt sie die Rechnungen für die Abreisen am Morgen aus.`,
      ru: `Ирина сегодня работает ночным портье. В полночь начинается ночной аудит. Она проверяет все счета за день: номера, ресторан, бар и мини-бар. Потом закрывает день в системе.

Сегодня есть проблема. Расчёт ресторана не сходится: в кассе расхождение двадцать евро. Ирина ищет ошибку. Через полчаса она её находит: один счёт был в системе дважды.

В конце она пишет отчёт для госпожи Альберс. В нём указаны выручка и загрузка: девяносто один процент. Потом она распечатывает счета для утренних выездов.`,
      gloss: { chefin: 'начальница', iryna: 'Ирина (имя)', albers: 'Альберс (фамилия)', heute: 'сегодня', mitternacht: 'полночь', beginnt: 'начинается', rechnungen: 'счета', tages: 'дня', bar: 'бар', minibar: 'мини-бар', system: 'система', problem: 'проблема', stimmt: '(stimmt nicht) не сходится', kasse: 'касса', zwanzig: 'двадцать', sucht: 'ищет', fehler: 'ошибка', halben: 'половины; (halbe Stunde) полчаса', findet: 'находит', ihn: 'его', rechnung: 'счёт', doppelt: 'дважды', ende: 'конец', schreibt: 'пишет', darin: 'в нём', stehen: 'указаны, стоят', einundneunzig: 'девяносто один', prozent: 'процент', abreisen: 'выезды (гостей)', morgen: 'утро; завтра', wann: 'когда', warum: 'почему', zehn: 'десять' },
      questions: [
        { q: 'Wann beginnt das Nachtaudit?', ru: 'Когда начинается ночной аудит?', options: ['Um Mitternacht', 'Am Morgen', 'Um zehn Uhr'], answer: 'Um Mitternacht' },
        { q: 'Warum gibt es eine Differenz?', ru: 'Почему возникло расхождение?', options: ['Eine Rechnung war doppelt im System.', 'Ein Gast hat nicht bezahlt.', 'Iryna hat Geld verloren.'], answer: 'Eine Rechnung war doppelt im System.' },
        { q: 'Wie hoch ist die Auslastung?', ru: 'Какова загрузка?', options: ['Einundneunzig Prozent', 'Zwanzig Prozent', 'Hundert Prozent'], answer: 'Einundneunzig Prozent' },
      ],
      translate: [
        { de: 'Sie überprüft alle Rechnungen.', ru: 'Она проверяет все счета.', wrongRu: ['Она оплачивает все счета.', 'Она проверяет все номера.'] },
        { de: 'Die Abrechnung stimmt nicht.', ru: 'Расчёт не сходится.', wrongRu: ['Расчёт сходится.', 'Отчёт не готов.'] },
        { de: 'Sie schreibt einen Bericht für die Chefin.', ru: 'Она пишет отчёт для начальницы.', wrongRu: ['Она читает отчёт начальницы.', 'Она пишет письмо гостю.'] },
      ],
    },
    {
      lesson: 1, title: 'Eine lange Nacht',
      de: `Um ein Uhr kommt die erste Spätanreise: eine Familie aus Spanien. Ihr Flug hatte Verspätung, alle sind müde. Iryna checkt sie schnell ein und gibt ihnen die Schlüssel.

Um zwei Uhr klingelt das Telefon. Ein Gast aus Zimmer zweihundertvier beschwert sich über Ruhestörung: Im Zimmer nebenan läuft laute Musik. Iryna geht hoch und klopft. Junge Leute feiern einen Geburtstag. Sie bittet sie freundlich, aber bestimmt, leise zu sein. Wenn es nicht hilft, ruft sie den Sicherheitsdienst. Aber die jungen Leute sind sofort ruhig.

Um vier Uhr ist es schwer, wach zu bleiben. Iryna trinkt einen Kaffee und notiert alles im Protokoll. Um fünf Uhr macht sie den Weckruf für Zimmer zwölf. Um sechs Uhr kommt die Frühschicht. Endlich Feierabend!`,
      ru: `В час ночи приезжают первые поздние гости: семья из Испании. Их рейс задержался, все устали. Ирина быстро их заселяет и выдаёт ключи.

В два часа звонит телефон. Гость из номера двести четыре жалуется на шум: в соседнем номере играет громкая музыка. Ирина поднимается и стучит. Молодые люди празднуют день рождения. Она просит их вежливо, но твёрдо вести себя тихо. Если это не поможет, она вызовет охрану. Но молодые люди сразу затихают.

В четыре часа трудно не уснуть. Ирина пьёт кофе и записывает всё в журнал. В пять она звонит в двенадцатый номер, чтобы разбудить гостя. В шесть приходит утренняя смена. Наконец конец рабочего дня!`,
      gloss: { weckrufs: 'звонка-побудки', hamburg: 'Гамбург', wegen: 'из-за', iryna: 'Ирина (имя)', ein: 'один (час)', erste: 'первый', familie: 'семья', spanien: 'Испания', flug: 'рейс, перелёт', verspätung: 'опоздание, задержка', müde: 'усталые', checkt: '(checkt ein) заселяет', schnell: 'быстро', ihnen: 'им', schlüssel: 'ключи', zwei: 'два', klingelt: 'звонит', telefon: 'телефон', zweihundertvier: 'двести четыре', beschwert: '(beschwert sich) жалуется', nebenan: 'по соседству', läuft: 'играет, идёт', laute: 'громкая', musik: 'музыка', geht: '(geht hoch) поднимается', hoch: 'вверх', klopft: 'стучит', junge: 'молодые', leute: 'люди', feiern: 'празднуют', geburtstag: 'день рождения', bittet: 'просит', freundlich: 'вежливо', bestimmt: 'твёрдо, решительно', leise: 'тихо', hilft: 'помогает', ruft: 'вызывает', jungen: 'молодые', sofort: 'сразу', ruhig: 'тихие, спокойные', vier: 'четыре', schwer: 'трудно', bleiben: 'оставаться', trinkt: 'пьёт', kaffee: 'кофе', notiert: 'записывает', fünf: 'пять', zwölf: 'двенадцать', sechs: 'шесть', frühschicht: 'утренняя смена', endlich: 'наконец', feierabend: 'конец рабочего дня', woher: 'откуда', italien: 'Италия' },
      questions: [
        { q: 'Woher kommt die Familie?', ru: 'Откуда семья?', options: ['Aus Spanien', 'Aus Italien', 'Aus Hamburg'], answer: 'Aus Spanien' },
        { q: 'Warum ruft der Gast an?', ru: 'Почему звонит гость?', options: ['Wegen lauter Musik', 'Wegen eines Weckrufs', 'Wegen der Rechnung'], answer: 'Wegen lauter Musik' },
        { q: 'Wann kommt die Frühschicht?', ru: 'Когда приходит утренняя смена?', options: ['Um sechs Uhr', 'Um fünf Uhr', 'Um vier Uhr'], answer: 'Um sechs Uhr' },
      ],
      translate: [
        { de: 'Ein Gast beschwert sich über Ruhestörung.', ru: 'Гость жалуется на шум.', wrongRu: ['Гость жалуется на холод.', 'Гость благодарит за тишину.'] },
        { de: 'Um vier Uhr ist es schwer, wach zu bleiben.', ru: 'В четыре часа трудно не уснуть.', wrongRu: ['В четыре часа легко не спать.', 'В четыре часа трудно проснуться.'] },
        { de: 'Sie notiert alles im Protokoll.', ru: 'Она записывает всё в журнал.', wrongRu: ['Она ничего не записывает.', 'Она распечатывает журнал.'] },
      ],
    },
  ],
};
