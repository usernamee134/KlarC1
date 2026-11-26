import type { Module } from '../types.ts';

// A1.2 gastro 03: table reservations by phone — date, time, name, spelling (lesson 0); fully booked, cancelling, moving a booking (lesson 1).

export const module: Module = {
  id: 'gastro-a12-03-reservierung', sphere: 'gastro', level: 'A1.2',
  title: 'Die Reservierung', subtitle: 'Бронь столика по телефону: дата, время, фамилия по буквам, отмена и перенос.',
  words: [
    { id: 'gas-a12-03-reservierung', icon: 'CalendarCheck', de: 'Reservierung', pos: 'noun', article: 'die', plural: 'Reservierungen', ru: 'бронь, бронирование', note: 'Табличка на столе: Reserviert.', collocation: { de: 'eine Reservierung haben', ru: 'иметь бронь' }, example: { de: 'Ich habe eine Reservierung auf den Namen Schulz.', ru: 'У меня бронь на фамилию Шульц.', cloze: 'Reservierung' } },
    { id: 'gas-a12-03-reservieren', icon: 'CalendarPlus', de: 'reservieren', pos: 'verb', ru: 'бронировать', forms: 'er reserviert · hat reserviert', collocation: { de: 'einen Tisch reservieren', ru: 'забронировать столик' }, example: { de: 'Ich möchte einen Tisch reservieren.', ru: 'Я хотел бы забронировать столик.', cloze: 'reservieren' } },
    { id: 'gas-a12-03-datum', icon: 'Calendar', de: 'Datum', pos: 'noun', article: 'das', plural: 'Daten', ru: 'дата', note: 'am fünften Mai — пятого мая. Welches Datum? — Какое число?', example: { de: 'Für welches Datum?', ru: 'На какое число?', cloze: 'Datum' } },
    { id: 'gas-a12-03-uhrzeit', icon: 'Clock', de: 'Uhrzeit', pos: 'noun', article: 'die', plural: 'Uhrzeiten', ru: 'время (на часах)', parts: ['Uhr', 'zeit'], note: 'Um wie viel Uhr? — Во сколько?', example: { de: 'Um welche Uhrzeit möchten Sie kommen?', ru: 'Во сколько вы хотите прийти?', cloze: 'Uhrzeit' } },
    { id: 'gas-a12-03-name', icon: 'IdCard', de: 'Name', pos: 'noun', article: 'der', plural: 'Namen', ru: 'имя; фамилия', note: 'auf den Namen … — на имя … der Nachname — фамилия, der Vorname — имя.', collocation: { de: 'auf den Namen', ru: 'на имя' }, example: { de: 'Auf welchen Namen, bitte?', ru: 'На какое имя, пожалуйста?', cloze: 'Namen' } },
    { id: 'gas-a12-03-buchstabieren', icon: 'Type', de: 'buchstabieren', pos: 'verb', ru: 'произносить по буквам', forms: 'er buchstabiert · hat buchstabiert', note: 'Können Sie das bitte buchstabieren? Нужно знать немецкий алфавит!', example: { de: 'Können Sie das bitte buchstabieren?', ru: 'Можете, пожалуйста, продиктовать по буквам?', cloze: 'buchstabieren' } },
    { id: 'gas-a12-03-telefonnummer', icon: 'Phone', de: 'Telefonnummer', pos: 'noun', article: 'die', plural: 'Telefonnummern', ru: 'номер телефона', parts: ['Telefon', 'nummer'], example: { de: 'Wie ist Ihre Telefonnummer?', ru: 'Какой у вас номер телефона?', cloze: 'Telefonnummer' } },
    { id: 'gas-a12-03-anruf', icon: 'PhoneCall', de: 'Anruf', pos: 'noun', article: 'der', plural: 'Anrufe', ru: 'звонок', note: 'anrufen — звонить. Danke für Ihren Anruf!', example: { de: 'Vielen Dank für Ihren Anruf!', ru: 'Большое спасибо за ваш звонок!', cloze: 'Anruf' } },

    { id: 'gas-a12-03-ausgebucht', icon: 'CalendarX', de: 'ausgebucht', pos: 'adj', ru: 'всё забронировано, мест нет', note: 'Am Samstag sind wir leider ausgebucht.', example: { de: 'Am Samstag sind wir leider ausgebucht.', ru: 'В субботу у нас, к сожалению, всё занято.', cloze: 'ausgebucht' } },
    { id: 'gas-a12-03-absagen', icon: 'CalendarMinus', de: 'absagen', pos: 'verb', ru: 'отменять', forms: 'er sagt ab · hat abgesagt', note: 'Также stornieren (о брони в отеле).', example: { de: 'Ich muss meine Reservierung leider absagen.', ru: 'Мне, к сожалению, нужно отменить бронь.', cloze: 'absagen' } },
    { id: 'gas-a12-03-verschieben', icon: 'MoveRight', de: 'verschieben', pos: 'verb', ru: 'переносить (на другое время)', forms: 'er verschiebt · hat verschoben', example: { de: 'Können wir die Reservierung auf Sonntag verschieben?', ru: 'Можем перенести бронь на воскресенье?', cloze: 'verschieben' } },
    { id: 'gas-a12-03-bestaetigen', icon: 'BadgeCheck', de: 'bestätigen', pos: 'verb', ru: 'подтверждать', forms: 'er bestätigt · hat bestätigt', note: 'Ich bestätige: Freitag, neunzehn Uhr, vier Personen.', example: { de: 'Ich bestätige Ihre Reservierung.', ru: 'Подтверждаю вашу бронь.', cloze: 'bestätige' } },
    { id: 'gas-a12-03-terrasse', icon: 'TreePalm', imageQuery: 'restaurant terrace', de: 'Terrasse', pos: 'noun', article: 'die', plural: 'Terrassen', ru: 'терраса', collocation: { de: 'auf der Terrasse', ru: 'на террасе' }, example: { de: 'Wir möchten gern auf der Terrasse sitzen.', ru: 'Мы бы хотели сидеть на террасе.', cloze: 'Terrasse' } },
    { id: 'gas-a12-03-kinderstuhl', icon: 'Baby', imageQuery: 'high chair', de: 'Kinderstuhl', pos: 'noun', article: 'der', plural: 'Kinderstühle', ru: 'детский стульчик', parts: ['Kinder', 'stuhl'], example: { de: 'Brauchen Sie einen Kinderstuhl?', ru: 'Вам нужен детский стульчик?', cloze: 'Kinderstuhl' } },
    { id: 'gas-a12-03-geburtstag', icon: 'Cake', de: 'Geburtstag', pos: 'noun', article: 'der', plural: 'Geburtstage', ru: 'день рождения', note: 'Alles Gute zum Geburtstag! — С днём рождения!', example: { de: 'Wir feiern den Geburtstag von meiner Mutter.', ru: 'Мы празднуем день рождения моей мамы.', cloze: 'Geburtstag' } },
    { id: 'gas-a12-03-kalender', icon: 'CalendarDays', de: 'Kalender', pos: 'noun', article: 'der', plural: 'Kalender', ru: 'календарь; журнал брони', note: 'В ресторане брони часто записывают в Reservierungsbuch или в программу.', example: { de: 'Jonas schaut in den Kalender.', ru: 'Йонас смотрит в журнал броней.', cloze: 'Kalender' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Einen Tisch reservieren',
      de: `Das Telefon klingelt. Oksana sagt: „Restaurant Lindenhof, Melnyk, guten Tag!“ Ein Mann sagt: „Guten Tag, ich möchte einen Tisch reservieren.“ – „Gern. Für welches Datum?“ – „Für Freitag, den zwölften Mai.“

„Um welche Uhrzeit und für wie viele Personen?“ – „Um neunzehn Uhr, für vier Personen. Wir feiern einen Geburtstag.“ Oksana schaut in den Kalender. Am Freitag ist noch ein Tisch frei.

„Auf welchen Namen, bitte?“ – „Schulz.“ – „Können Sie das bitte buchstabieren?“ – „S, C, H, U, L, Z.“ Oksana notiert auch die Telefonnummer. Dann bestätigt sie: „Freitag, neunzehn Uhr, vier Personen. Vielen Dank für Ihren Anruf!“`,
      ru: `Звонит телефон. Оксана говорит: «Ресторан „Линденхоф“, Мельник, добрый день!» Мужчина говорит: «Добрый день, я хотел бы забронировать столик». — «С удовольствием. На какое число?» — «На пятницу, двенадцатое мая».

«Во сколько и на сколько человек?» — «В девятнадцать часов, на четверых. Мы празднуем день рождения». Оксана смотрит в журнал броней. В пятницу ещё есть свободный столик.

«На какую фамилию, пожалуйста?» — «Шульц». — «Можете продиктовать по буквам?» — «Ш-У-Л-Ь-Ц». Оксана записывает и номер телефона. Потом подтверждает: «Пятница, девятнадцать часов, четыре человека. Большое спасибо за ваш звонок!»`,
      gloss: { oksana: 'Оксана (имя)', melnyk: 'Мельник (фамилия)', lindenhof: 'Линденхоф (название)', schulz: 'Шульц (фамилия)', telefon: 'телефон', klingelt: 'звонит', sagt: 'говорит', guten: 'добрый', tag: 'день', mann: 'мужчина', möchte: 'хотел бы', gern: 'охотно, с удовольствием', für: 'на, для', welches: 'какое', freitag: 'пятница', zwölften: 'двенадцатое', mai: 'май', um: 'в (о времени)', welche: 'какое, какую', wie: 'как', viele: 'много', neunzehn: 'девятнадцать', vier: 'четыре', wir: 'мы', feiern: 'празднуем', schaut: 'смотрит', am: 'в (an + dem)', noch: 'ещё', auf: 'на', welchen: 'какое, какую', können: 'можете', s: 'буква S', c: 'буква C', h: 'буква H', u: 'буква U', l: 'буква L', z: 'буква Z', notiert: 'записывает', auch: 'также', dann: 'потом', bestätigt: 'подтверждает', vielen: 'большое', dank: 'спасибо', ihren: 'ваш', wann: 'когда', was: 'что', samstag: 'суббота', sonntag: 'воскресенье', drei: 'три', zwanzig: 'двадцать' },
      questions: [
        { q: 'Wann möchte Herr Schulz kommen?', ru: 'Когда господин Шульц хочет прийти?', options: ['Am Freitag um neunzehn Uhr', 'Am Samstag um neunzehn Uhr', 'Am Freitag um zwanzig Uhr'], answer: 'Am Freitag um neunzehn Uhr' },
        { q: 'Für wie viele Personen ist der Tisch?', ru: 'На сколько человек столик?', options: ['Vier', 'Drei', 'Zwölf'], answer: 'Vier' },
        { q: 'Was feiern sie?', ru: 'Что они празднуют?', options: ['Einen Geburtstag', 'Eine Hochzeit', 'Weihnachten'], answer: 'Einen Geburtstag' },
      ],
      translate: [
        { de: 'Ich möchte einen Tisch reservieren.', ru: 'Я хотел бы забронировать столик.', wrongRu: ['Я хотел бы отменить бронь.', 'Я хотел бы заказать такси.'] },
        { de: 'Auf welchen Namen, bitte?', ru: 'На какое имя, пожалуйста?', wrongRu: ['На какое число, пожалуйста?', 'Во сколько, пожалуйста?'] },
        { de: 'Können Sie das bitte buchstabieren?', ru: 'Можете, пожалуйста, продиктовать по буквам?', wrongRu: ['Можете, пожалуйста, повторить номер?', 'Можете, пожалуйста, говорить громче?'] },
      ],
    },
    {
      lesson: 1, title: 'Leider ausgebucht',
      de: `Am Mittwoch ruft eine Frau an. Sie möchte am Samstag um zwanzig Uhr kommen, mit sechs Personen. Oksana schaut in den Kalender und sagt: „Am Samstag sind wir leider ausgebucht. Am Sonntag ist noch ein Tisch frei, auch auf der Terrasse.“ Die Frau nimmt den Tisch am Sonntag auf der Terrasse. Sie braucht auch einen Kinderstuhl.

Eine Stunde später ruft Herr Schulz wieder an: „Meine Mutter ist krank. Ich muss die Reservierung leider absagen. Oder können wir sie auf nächsten Freitag verschieben?“ Oksana sagt: „Kein Problem. Ich verschiebe die Reservierung auf den neunzehnten Mai.“`,
      ru: `В среду звонит женщина. Она хочет прийти в субботу в двадцать часов, вшестером. Оксана смотрит в журнал броней и говорит: «В субботу у нас, к сожалению, всё занято. В воскресенье ещё есть свободный столик, в том числе на террасе». Женщина берёт столик в воскресенье на террасе. Ей нужен также детский стульчик.

Через час снова звонит господин Шульц: «Моя мама заболела. Мне, к сожалению, нужно отменить бронь. Или мы можем перенести её на следующую пятницу?» Оксана говорит: «Без проблем. Переношу бронь на девятнадцатое мая».`,
      gloss: { oksana: 'Оксана (имя)', schulz: 'Шульц (фамилия)', herr: 'господин', am: 'в (an + dem)', mittwoch: 'среда', ruft: '(ruft an) звонит', an: '(anrufen) звонить', frau: 'женщина', möchte: 'хочет', samstag: 'суббота', um: 'в (о времени)', zwanzig: 'двадцать', kommen: 'прийти', mit: 'с', sechs: 'шесть', schaut: 'смотрит', sagt: 'говорит', sind: 'есть; (wir sind) мы', wir: 'мы', leider: 'к сожалению', sonntag: 'воскресенье', noch: 'ещё', auch: 'также', nimmt: 'берёт', braucht: 'нужен, нуждается', stunde: 'час', später: 'позже', wieder: 'снова', meine: 'моя', mutter: 'мать', krank: 'больной, болен', muss: 'должен', oder: 'или', können: 'можем', sie: 'её; она', nächsten: 'следующий', freitag: 'пятница', kein: 'никакой', problem: 'проблема', verschiebe: 'переношу', neunzehnten: 'девятнадцатое', mai: 'май', wann: 'когда', was: 'что', wo: 'где', warum: 'почему', wohin: 'куда', montag: 'понедельник', zwölften: 'двенадцатое' },
      questions: [
        { q: 'Wo sitzt die Frau am Sonntag?', ru: 'Где сидит женщина в воскресенье?', options: ['Auf der Terrasse', 'Am Fenster', 'An der Theke'], answer: 'Auf der Terrasse' },
        { q: 'Warum sagt Herr Schulz ab?', ru: 'Почему господин Шульц отменяет?', options: ['Seine Mutter ist krank.', 'Er hat keine Zeit.', 'Das Restaurant ist ausgebucht.'], answer: 'Seine Mutter ist krank.' },
        { q: 'Auf wann verschiebt Oksana die Reservierung?', ru: 'На когда Оксана переносит бронь?', options: ['Auf den neunzehnten Mai', 'Auf den zwölften Mai', 'Auf Sonntag'], answer: 'Auf den neunzehnten Mai' },
      ],
      translate: [
        { de: 'Am Samstag sind wir leider ausgebucht.', ru: 'В субботу у нас, к сожалению, всё занято.', wrongRu: ['В субботу у нас, к сожалению, закрыто.', 'В воскресенье у нас всё занято.'] },
        { de: 'Ich muss die Reservierung absagen.', ru: 'Мне нужно отменить бронь.', wrongRu: ['Мне нужно подтвердить бронь.', 'Мне нужно перенести бронь.'] },
        { de: 'Das ist kein Problem.', ru: 'Это не проблема.', wrongRu: ['Это большая проблема.', 'Это не моя проблема.'] },
      ],
    },
  ],
};
