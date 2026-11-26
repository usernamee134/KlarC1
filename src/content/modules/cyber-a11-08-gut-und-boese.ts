import type { Module } from '../types.ts';

// A1.1 cyber 08: good and bad online — lies, truth, thieves, checking (lesson 0); a fake message, victim and attacker, being careful (lesson 1).

export const module: Module = {
  id: 'cyber-a11-08-gut-und-boese', sphere: 'cyber', level: 'A1.1',
  title: 'Gut und böse im Netz', subtitle: 'Правда и ложь, вор и жертва: первые слова о безопасности в сети.',
  words: [
    { id: 'cyb-a11-08-gut', icon: 'ThumbsUp', de: 'gut', pos: 'adj', ru: 'хороший; хорошо', note: 'besser — лучше, am besten — лучше всего.', example: { de: 'Das ist eine gute Idee.', ru: 'Это хорошая идея.', cloze: 'gute' } },
    { id: 'cyb-a11-08-schlecht', icon: 'ThumbsDown', de: 'schlecht', pos: 'adj', ru: 'плохой', example: { de: 'Das Passwort ist schlecht.', ru: 'Пароль плохой.', cloze: 'schlecht' } },
    { id: 'cyb-a11-08-boese', icon: 'Skull', de: 'böse', pos: 'adj', ru: 'злой, плохой (о людях)', example: { de: 'Nicht alle Hacker sind böse.', ru: 'Не все хакеры злые.', cloze: 'böse' } },
    { id: 'cyb-a11-08-gefaehrlich', icon: 'TriangleAlert', de: 'gefährlich', pos: 'adj', ru: 'опасный', example: { de: 'Dieser Link ist gefährlich.', ru: 'Эта ссылка опасная.', cloze: 'gefährlich' } },
    { id: 'cyb-a11-08-harmlos', icon: 'Smile', de: 'harmlos', pos: 'adj', ru: 'безвредный, безобидный', example: { de: 'Die Datei ist harmlos.', ru: 'Файл безвредный.', cloze: 'harmlos' } },
    { id: 'cyb-a11-08-sicherheit', icon: 'ShieldCheck', de: 'Sicherheit', pos: 'noun', article: 'die', ru: 'безопасность', note: 'die IT-Sicherheit — IT-безопасность.', example: { de: 'Sicherheit ist wichtig.', ru: 'Безопасность важна.', cloze: 'Sicherheit' } },
    { id: 'cyb-a11-08-schutz', icon: 'Shield', de: 'Schutz', pos: 'noun', article: 'der', ru: 'защита', note: 'schützen — защищать.', example: { de: 'Ein gutes Passwort ist ein Schutz.', ru: 'Хороший пароль — это защита.', cloze: 'Schutz' } },
    { id: 'cyb-a11-08-dieb', icon: 'UserX', de: 'Dieb', pos: 'noun', article: 'der', plural: 'Diebe', ru: 'вор', note: 'die Diebin — воровка. der Datendieb — похититель данных.', example: { de: 'Der Dieb will das Passwort.', ru: 'Вор хочет пароль.', cloze: 'Dieb' } },

    { id: 'cyb-a11-08-opfer', icon: 'UserRound', de: 'Opfer', pos: 'noun', article: 'das', plural: 'Opfer', ru: 'жертва', note: 'Средний род: das Opfer — и про мужчину, и про женщину.', example: { de: 'Jeder kann ein Opfer sein.', ru: 'Каждый может стать жертвой.', cloze: 'Opfer' } },
    { id: 'cyb-a11-08-taeter', icon: 'UserX', de: 'Täter', pos: 'noun', article: 'der', plural: 'Täter', ru: 'преступник, виновник', note: 'die Täterin — преступница.', example: { de: 'Die Polizei sucht den Täter.', ru: 'Полиция ищет преступника.', cloze: 'Täter' } },
    { id: 'cyb-a11-08-luege', icon: 'MessageSquareX', de: 'Lüge', pos: 'noun', article: 'die', plural: 'Lügen', ru: 'ложь', example: { de: 'Die Nachricht ist eine Lüge.', ru: 'Это сообщение — ложь.', cloze: 'Lüge' } },
    { id: 'cyb-a11-08-luegen', icon: 'MessageSquareX', de: 'lügen', pos: 'verb', ru: 'лгать, врать', forms: 'er lügt · hat gelogen', example: { de: 'Der Mann am Telefon lügt.', ru: 'Мужчина по телефону врёт.', cloze: 'lügt' } },
    { id: 'cyb-a11-08-wahrheit', icon: 'BadgeCheck', de: 'Wahrheit', pos: 'noun', article: 'die', ru: 'правда, истина', note: 'die Wahrheit sagen — говорить правду.', collocation: { de: 'die Wahrheit sagen', ru: 'говорить правду' }, example: { de: 'Ist das die Wahrheit?', ru: 'Это правда?', cloze: 'Wahrheit' } },
    { id: 'cyb-a11-08-glauben', icon: 'Heart', de: 'glauben', pos: 'verb', ru: 'верить; думать, полагать', forms: 'er glaubt · hat geglaubt', note: 'Ich glaube … — Я думаю … Glaub das nicht! — Не верь этому!', example: { de: 'Glaub nicht alles im Internet!', ru: 'Не верь всему в интернете!', cloze: 'Glaub' } },
    { id: 'cyb-a11-08-pruefen', icon: 'SearchCheck', de: 'prüfen', pos: 'verb', ru: 'проверять', forms: 'er prüft · hat geprüft', example: { de: 'Prüf den Absender!', ru: 'Проверь отправителя!', cloze: 'Prüf' } },
    { id: 'cyb-a11-08-aufmerksam', icon: 'Eye', de: 'aufmerksam', pos: 'adj', ru: 'внимательный', example: { de: 'Sei immer aufmerksam!', ru: 'Будь всегда внимателен!', cloze: 'aufmerksam' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Gut oder böse?',
      de: `Max fragt Anna: „Sind alle Hacker böse?“ Anna studiert IT-Sicherheit. Sie sagt: „Nein. Manche Hacker sind gut. Sie prüfen Systeme und helfen. Andere Hacker sind Diebe. Sie wollen Geld und Passwörter.“

Max fragt: „Und was ist gefährlich?“ Anna sagt: „Viele Nachrichten im Internet sind Lügen. Glaub nicht alles! Prüf die Informationen. Das ist dein Schutz.“`,
      ru: `Макс спрашивает Анну: «Все хакеры злые?» Анна изучает IT-безопасность. Она говорит: «Нет. Некоторые хакеры хорошие. Они проверяют системы и помогают. Другие хакеры — воры. Им нужны деньги и пароли».

Макс спрашивает: «А что опасно?» Анна говорит: «Многие сообщения в интернете — ложь. Не верь всему! Проверяй информацию. Это твоя защита».`,
      gloss: { bösen: 'злые', max: 'Макс (имя)', anna: 'Анна (имя)', fragt: 'спрашивает', sind: 'являются, есть', alle: 'все', hacker: 'хакер(ы)', studiert: 'изучает (в вузе)', 'it-sicherheit': 'IT-безопасность', sagt: 'говорит', nein: 'нет', manche: 'некоторые', systeme: 'системы', helfen: 'помогают', andere: 'другие', diebe: 'воры', wollen: 'хотят', geld: 'деньги', passwörter: 'пароли', und: 'и, а', was: 'что', viele: 'многие', nachrichten: 'сообщения, новости', im: 'в (in + dem)', internet: 'интернет', lügen: 'ложь (мн.)', nicht: 'не', alles: 'всё', informationen: 'информация', dein: 'твой', wer: 'кто', wie: 'как', mathe: 'математика', musik: 'музыка' },
      questions: [
        { q: 'Was studiert Anna?', ru: 'Что изучает Анна?', options: ['IT-Sicherheit', 'Mathe', 'Musik'], answer: 'IT-Sicherheit' },
        { q: 'Was wollen die bösen Hacker?', ru: 'Чего хотят злые хакеры?', options: ['Geld und Passwörter', 'Helfen', 'Systeme prüfen'], answer: 'Geld und Passwörter' },
        { q: 'Was ist dein Schutz?', ru: 'Что твоя защита?', options: ['Informationen prüfen', 'Alles glauben', 'Viele Nachrichten'], answer: 'Informationen prüfen' },
      ],
      translate: [
        { de: 'Manche Hacker sind gut.', ru: 'Некоторые хакеры хорошие.', wrongRu: ['Все хакеры злые.', 'Некоторые хакеры — воры.'] },
        { de: 'Glaub nicht alles!', ru: 'Не верь всему!', wrongRu: ['Верь всему!', 'Не говори всё!'] },
        { de: 'Das ist dein Schutz.', ru: 'Это твоя защита.', wrongRu: ['Это твоя проблема.', 'Это мой пароль.'] },
      ],
    },
    {
      lesson: 1, title: 'Eine komische SMS',
      de: `Max bekommt eine SMS: „Ihr Paket wartet. Klicken Sie hier und zahlen Sie zwei Euro.“ Max sagt: „Oh, ein Paket! Super!“

Anna sagt: „Halt! Bestellst du ein Paket?“ – „Nein.“ – „Dann ist die SMS eine Lüge. Der Täter lügt. Er ist ein Dieb. Er will deine Kreditkarte.“

Max klickt nicht. Er ist kein Opfer. Anna sagt: „Gut gemacht! Sei immer aufmerksam.“`,
      ru: `Макс получает SMS: «Ваша посылка ждёт. Нажмите здесь и заплатите два евро». Макс говорит: «О, посылка! Супер!»

Анна говорит: «Стоп! Ты заказывал посылку?» — «Нет». — «Тогда это SMS — ложь. Мошенник врёт. Он вор. Ему нужна твоя кредитка».

Макс не нажимает. Он не жертва. Анна говорит: «Молодец! Всегда будь внимателен».`,
      gloss: { max: 'Макс (имя)', anna: 'Анна (имя)', bekommt: 'получает', sms: 'SMS', ihr: 'ваш', paket: 'посылка', wartet: 'ждёт', klicken: 'нажмите', sie: 'вы', hier: 'здесь', und: 'и', zahlen: 'заплатите', zwei: 'два', euro: 'евро', sagt: 'говорит', oh: 'о', super: 'супер', halt: 'стоп', bestellst: 'заказываешь', du: 'ты', nein: 'нет', dann: 'тогда', er: 'он', will: 'хочет', deine: 'твою', kreditkarte: 'кредитная карта', klickt: 'нажимает', nicht: 'не', kein: 'не, никакой', gemacht: 'сделал', sei: 'будь', immer: 'всегда', was: 'что', wer: 'кто', warum: 'почему', komische: 'странная', fünf: 'пять', zehn: 'десять' },
      questions: [
        { q: 'Was bekommt Max?', ru: 'Что получает Макс?', options: ['Eine SMS', 'Ein Paket', 'Zwei Euro'], answer: 'Eine SMS' },
        { q: 'Was will der Täter?', ru: 'Чего хочет мошенник?', options: ['Die Kreditkarte', 'Ein Paket', 'Das Handy'], answer: 'Die Kreditkarte' },
        { q: 'Warum ist Max kein Opfer?', ru: 'Почему Макс не жертва?', options: ['Er klickt nicht.', 'Er zahlt zwei Euro.', 'Er bestellt ein Paket.'], answer: 'Er klickt nicht.' },
      ],
      translate: [
        { de: 'Die SMS ist eine Lüge.', ru: 'Это SMS — ложь.', wrongRu: ['Это SMS — правда.', 'Это письмо — ложь.'] },
        { de: 'Der Täter lügt.', ru: 'Мошенник врёт.', wrongRu: ['Мошенник говорит правду.', 'Жертва врёт.'] },
        { de: 'Sei immer aufmerksam!', ru: 'Всегда будь внимателен!', wrongRu: ['Никогда не будь внимателен!', 'Всегда будь вежлив!'] },
      ],
    },
  ],
};
