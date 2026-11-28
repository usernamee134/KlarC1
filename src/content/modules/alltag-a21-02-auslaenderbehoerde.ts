import type { Module } from '../types.ts';

// A2.1 alltag 02: the foreigners' office — residence permit, extension, application (lesson 0); documents, validity, waiting time (lesson 1).

export const module: Module = {
  id: 'alltag-a21-02-auslaenderbehoerde', sphere: 'alltag', level: 'A2.1',
  title: 'Bei der MA 35', subtitle: 'Вид на жительство для студентов в Вене: MA 35, продление, успеваемость, документы и сроки.',
  words: [
    { id: 'all-a21-02-magistratsabteilung', icon: 'Landmark', de: 'Magistratsabteilung', pos: 'noun', article: 'die', plural: 'Magistratsabteilungen', ru: 'отдел венского магистрата (городской администрации)', parts: ['Magistrats', 'abteilung'], note: 'Сокращённо MA. Иностранцами в Вене занимается MA 35 (Einwanderung und Staatsbürgerschaft).', example: { de: 'Für das Visum ist eine Magistratsabteilung zuständig.', ru: 'За визу отвечает один из отделов магистрата.', cloze: 'Magistratsabteilung' } },
    { id: 'all-a21-02-aufenthaltstitel', icon: 'IdCard', de: 'Aufenthaltstitel', pos: 'noun', article: 'der', plural: 'Aufenthaltstitel', ru: 'вид на жительство (документ)', parts: ['Aufenthalts', 'titel'], example: { de: 'Mein Aufenthaltstitel läuft im März ab.', ru: 'Мой вид на жительство истекает в марте.', cloze: 'Aufenthaltstitel' } },
    { id: 'all-a21-02-aufenthaltsbewilligung', icon: 'BadgeCheck', de: 'Aufenthaltsbewilligung', pos: 'noun', article: 'die', plural: 'Aufenthaltsbewilligungen', ru: 'разрешение на временное пребывание (Австрия)', parts: ['Aufenthalts', 'bewilligung'], note: 'Для студентов — Aufenthaltsbewilligung „Studierender“, обычно на год. В Германии — die Aufenthaltserlaubnis.', example: { de: 'Die Aufenthaltsbewilligung gilt ein Jahr.', ru: 'Разрешение на пребывание действует год.', cloze: 'Aufenthaltsbewilligung' } },
    { id: 'all-a21-02-verlaengern', icon: 'CalendarPlus', de: 'verlängern', pos: 'verb', ru: 'продлевать', forms: 'er verlängert · hat verlängert', example: { de: 'Ich muss meinen Aufenthalt verlängern.', ru: 'Мне нужно продлить пребывание.', cloze: 'verlängern' } },
    { id: 'all-a21-02-antrag', icon: 'FileText', de: 'Antrag', pos: 'noun', article: 'der', plural: 'Anträge', ru: 'заявление', collocation: { de: 'einen Antrag stellen', ru: 'подать заявление' }, example: { de: 'Stellen Sie den Antrag rechtzeitig.', ru: 'Подайте заявление вовремя.', cloze: 'Antrag' } },
    { id: 'all-a21-02-beantragen', icon: 'FilePlus', de: 'beantragen', pos: 'verb', ru: 'подавать заявление (на что-то)', forms: 'er beantragt · hat beantragt', example: { de: 'Ich beantrage eine Verlängerung.', ru: 'Я подаю заявление на продление.', cloze: 'beantrage' } },
    { id: 'all-a21-02-bearbeitung', icon: 'Loader', de: 'Bearbeitung', pos: 'noun', article: 'die', ru: 'обработка, рассмотрение', example: { de: 'Die Bearbeitung dauert sechs Wochen.', ru: 'Рассмотрение длится шесть недель.', cloze: 'Bearbeitung' } },
    { id: 'all-a21-02-studienerfolg', icon: 'GraduationCap', de: 'Studienerfolg', pos: 'noun', article: 'der', ru: 'успеваемость в учёбе (сданные экзамены)', parts: ['Studien', 'erfolg'], note: 'Для продления студенческого разрешения нужен Studienerfolgsnachweis — подтверждение сданных курсов (обычно не меньше 16 ECTS за год).', example: { de: 'Für die Verlängerung brauchen Sie einen Nachweis über Ihren Studienerfolg.', ru: 'Для продления вам нужно подтверждение успеваемости.', cloze: 'Studienerfolg' } },

    { id: 'all-a21-02-unterlagen', icon: 'Files', de: 'Unterlagen', pos: 'noun', article: 'die', pluralOnly: true, ru: 'документы, бумаги', example: { de: 'Bringen Sie alle Unterlagen mit.', ru: 'Принесите все документы.', cloze: 'Unterlagen' } },
    { id: 'all-a21-02-nachweis', icon: 'BadgeCheck', de: 'Nachweis', pos: 'noun', article: 'der', plural: 'Nachweise', ru: 'подтверждение, доказательство', example: { de: 'Wir brauchen einen Nachweis über Ihr Einkommen.', ru: 'Нам нужно подтверждение вашего дохода.', cloze: 'Nachweis' } },
    { id: 'all-a21-02-sachbearbeiter', icon: 'UserCheck', de: 'Sachbearbeiter', pos: 'noun', article: 'der', plural: 'Sachbearbeiter', ru: 'сотрудник, ответственный специалист', note: 'Женщина — die Sachbearbeiterin.', example: { de: 'Mein Sachbearbeiter heißt Herr Gruber.', ru: 'Моего специалиста зовут господин Грубер.', cloze: 'Sachbearbeiter' } },
    { id: 'all-a21-02-gueltig', icon: 'CircleCheck', de: 'gültig', pos: 'adj', ru: 'действительный', note: 'ungültig — недействительный.', example: { de: 'Ist Ihr Pass noch gültig?', ru: 'Ваш паспорт ещё действителен?', cloze: 'gültig' } },
    { id: 'all-a21-02-ablaufen', icon: 'Hourglass', de: 'ablaufen', pos: 'verb', ru: 'истекать (о сроке)', forms: 'es läuft ab · ist abgelaufen', example: { de: 'Der Pass ist leider abgelaufen.', ru: 'Паспорт, к сожалению, просрочен.', cloze: 'abgelaufen' } },
    { id: 'all-a21-02-passfoto', icon: 'Camera', imageQuery: 'passport photo', de: 'Passfoto', pos: 'noun', article: 'das', plural: 'Passfotos', ru: 'фото на паспорт', parts: ['Pass', 'foto'], example: { de: 'Ich brauche ein biometrisches Passfoto.', ru: 'Мне нужно биометрическое фото на паспорт.', cloze: 'Passfoto' } },
    { id: 'all-a21-02-biometrisch', icon: 'ScanFace', de: 'biometrisch', pos: 'adj', ru: 'биометрический', example: { de: 'Das Foto muss biometrisch sein.', ru: 'Фото должно быть биометрическим.', cloze: 'biometrisch' } },
    { id: 'all-a21-02-wartezeit', icon: 'Clock', de: 'Wartezeit', pos: 'noun', article: 'die', plural: 'Wartezeiten', ru: 'время ожидания', parts: ['Warte', 'zeit'], example: { de: 'Die Wartezeit für einen Termin ist lang.', ru: 'Ждать записи долго.', cloze: 'Wartezeit' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Bewilligung verlängern',
      de: `Anna studiert seit einem Jahr an der TU Wien. Ihre Aufenthaltsbewilligung als Studentin läuft im Oktober ab. Das Datum steht auf der Karte mit ihrem Aufenthaltstitel. Sie muss die Bewilligung verlängern, und zwar rechtzeitig: Den Antrag stellt man spätestens am letzten Tag der alten Bewilligung.

Zuständig ist in Wien die Magistratsabteilung 35. Alle nennen sie einfach „MA 35“. Die Bearbeitung dauert oft mehrere Monate. „Wenn du den Antrag rechtzeitig stellst, darfst du bis zur Entscheidung in Österreich bleiben“, erklärt ihr eine Kollegin.

Für die Verlängerung braucht Anna einen Nachweis über ihren Studienerfolg. Zum Glück hat sie genug Prüfungen bestanden. Sie beantragt die Verlängerung im Juli – lieber zu früh als zu spät.`,
      ru: `Анна уже год учится в Венском техническом университете. Её разрешение на пребывание как студентки истекает в октябре. Дата указана на карточке с её видом на жительство. Ей нужно продлить разрешение, причём вовремя: заявление подают не позднее последнего дня старого разрешения.

В Вене за это отвечает 35-й отдел магистрата. Все называют его просто «MA 35». Рассмотрение часто длится несколько месяцев. «Если ты подашь заявление вовремя, ты можешь оставаться в Австрии до решения», — объясняет ей однокурсница.

Для продления Анне нужно подтверждение успеваемости. К счастью, она сдала достаточно экзаменов. Она подаёт заявление на продление в июле — лучше слишком рано, чем слишком поздно.`,
      gloss: { glück: "(zum Glück) к счастью", annas: "Анны", dezember: "декабрь", datum: 'дата', steht: 'указана, стоит', karte: 'карточка', ihrem: 'её', bewilligung: 'разрешение', anna: 'Анна (имя)', studiert: 'учится (в вузе)', seit: 'уже (столько-то)', jahr: 'год', tu: 'TU Wien — Венский технический университет', wien: 'Вена', ihre: 'её', studentin: 'студентка', läuft: '(läuft ab) истекает', oktober: 'октябрь', ab: '(ablaufen) истекать', muss: 'должна', sie: 'она; его/её', zwar: '(und zwar) причём', rechtzeitig: 'вовремя, своевременно', stellt: '(einen Antrag stellen) подавать заявление', man: '(безличное) подают', spätestens: 'не позднее', letzten: 'последний', tag: 'день', alten: 'старого', zuständig: 'ответственный, компетентный', alle: 'все', nennen: 'называют', einfach: 'просто', ma: 'MA — отдел магистрата', dauert: 'длится', oft: 'часто', mehrere: 'несколько', monate: 'месяцев', wenn: 'если', stellst: 'подаёшь', darfst: 'можешь, тебе разрешено', bis: 'до', entscheidung: 'решение', österreich: 'Австрия', bleiben: 'оставаться', erklärt: 'объясняет', ihr: 'ей', kollegin: 'коллега, однокурсница', verlängerung: 'продление', braucht: 'нужен', genug: 'достаточно', prüfungen: 'экзамены', bestanden: 'сдала', juli: 'июль', lieber: 'лучше', früh: 'рано', spät: 'поздно' },
      questions: [
        { q: 'Wann läuft Annas Aufenthaltsbewilligung ab?', ru: 'Когда истекает разрешение Анны?', options: ['Im Oktober', 'Im Juli', 'Im Dezember'], answer: 'Im Oktober' },
        { q: 'Wie nennen alle die Magistratsabteilung 35?', ru: 'Как все называют 35-й отдел магистрата?', options: ['MA 35', 'Die Uni', 'Das Bezirksamt'], answer: 'MA 35' },
        { q: 'Was braucht Anna für die Verlängerung?', ru: 'Что нужно Анне для продления?', options: ['Einen Nachweis über ihren Studienerfolg', 'Einen neuen Reisepass', 'Eine Wohnung'], answer: 'Einen Nachweis über ihren Studienerfolg' },
      ],
      translate: [
        { de: 'Sie muss ihre Bewilligung verlängern.', ru: 'Ей нужно продлить своё разрешение.', wrongRu: ['Ей нужно получить новое разрешение.', 'Ей не нужно продлевать разрешение.'] },
        { de: 'Die Bearbeitung dauert mehrere Monate.', ru: 'Рассмотрение длится несколько месяцев.', wrongRu: ['Рассмотрение длится несколько дней.', 'Рассмотрение уже закончено.'] },
        { de: 'Lieber zu früh als zu spät.', ru: 'Лучше слишком рано, чем слишком поздно.', wrongRu: ['Лучше поздно, чем никогда.', 'Слишком рано — тоже плохо.'] },
      ],
    },
    {
      lesson: 1, title: 'Bei der MA 35',
      de: `Der Termin bei der MA 35 ist im September. Die Wartezeit im Gang ist lang, aber endlich ruft der Sachbearbeiter Annas Nummer auf.

„Haben Sie alle Unterlagen?“ Anna gibt ihm den Antrag, die Bestätigung von der Uni, den Mietvertrag, einen Nachweis über ihr Geld und ihre Krankenversicherung. Dazu kommt ein Passfoto. „Das Foto muss biometrisch sein“, sagt Herr Gruber. „Ja, das ist es.“

Dann schaut er in den Reisepass. „Ihr Pass ist nur noch drei Monate gültig. Er läuft im Dezember ab. Bitte kümmern Sie sich bald um einen neuen Pass.“ Anna seufzt: Das bedeutet einen Termin beim Konsulat.`,
      ru: `Приём в MA 35 в сентябре. Ждать в коридоре приходится долго, но наконец специалист вызывает номер Анны.

«У вас есть все документы?» Анна даёт ему заявление, справку из университета, договор аренды, подтверждение денежных средств и медицинскую страховку. К этому — фото на паспорт. «Фото должно быть биометрическим», — говорит господин Грубер. «Да, оно такое».

Потом он смотрит в загранпаспорт. «Ваш паспорт действителен ещё только три месяца. Он истекает в декабре. Пожалуйста, позаботьтесь скорее о новом паспорте». Анна вздыхает: это значит — запись в консульство.`,
      gloss: { juli: "июль", farbig: "цветной", ma: 'MA — отдел магистрата', termin: 'приём, запись', september: 'сентябрь', gang: 'коридор', lang: 'долгий', aber: 'но', endlich: 'наконец', ruft: '(ruft auf) вызывает', annas: 'Анны', nummer: 'номер', auf: '(aufrufen) вызывать', alle: 'все', anna: 'Анна (имя)', gibt: 'даёт', ihm: 'ему', antrag: 'заявление', bestätigung: 'справка, подтверждение', uni: 'университет', mietvertrag: 'договор аренды', ihr: 'её; ваш', geld: 'деньги', ihre: 'её', krankenversicherung: 'медицинская страховка', dazu: 'к этому', kommt: 'добавляется', foto: 'фото', muss: 'должно', sagt: 'говорит', herr: 'господин', gruber: 'Грубер (фамилия)', dann: 'потом', schaut: 'смотрит', reisepass: 'загранпаспорт', pass: 'паспорт', nur: 'только', noch: 'ещё', drei: 'три', monate: 'месяца', läuft: '(läuft ab) истекает', dezember: 'декабрь', kümmern: '(sich kümmern um) позаботиться о', bald: 'скоро', neuen: 'новом', seufzt: 'вздыхает', bedeutet: 'означает', konsulat: 'консульство' },
      questions: [
        { q: 'Wann ist der Termin bei der MA 35?', ru: 'Когда приём в MA 35?', options: ['Im September', 'Im Juli', 'Im Dezember'], answer: 'Im September' },
        { q: 'Wie muss das Passfoto sein?', ru: 'Каким должно быть фото?', options: ['Biometrisch', 'Farbig und groß', 'Ganz alt'], answer: 'Biometrisch' },
        { q: 'Was ist das Problem mit Annas Pass?', ru: 'В чём проблема с паспортом Анны?', options: ['Er läuft bald ab.', 'Er ist schon abgelaufen.', 'Sie hat ihn vergessen.'], answer: 'Er läuft bald ab.' },
      ],
      translate: [
        { de: 'Haben Sie alle Unterlagen?', ru: 'У вас есть все документы?', wrongRu: ['Вы принесли фото?', 'Где ваши документы?'] },
        { de: 'Das Foto muss biometrisch sein.', ru: 'Фото должно быть биометрическим.', wrongRu: ['Фото должно быть цветным.', 'Фото не обязательно.'] },
        { de: 'Ihr Pass ist nur noch drei Monate gültig.', ru: 'Ваш паспорт действителен ещё только три месяца.', wrongRu: ['Ваш паспорт действителен ещё три года.', 'Ваш паспорт уже недействителен.'] },
      ],
    },
  ],
};
