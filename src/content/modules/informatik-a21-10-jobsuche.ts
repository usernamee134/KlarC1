import type { Module } from '../types.ts';
// A2.1 IT 10: looking for an IT job — job ad, CV, application (lesson 0); video interview, salary, offer (lesson 1).
export const module: Module = {
  id: 'informatik-a21-10-jobsuche', sphere: 'informatik', level: 'A2.1',
  title: 'Jobsuche in der IT', subtitle: 'Вакансия, резюме, отклик и собеседование: как найти первую IT-работу в Германии.',
  words: [
    { id: 'inf-a21-10-stellenanzeige', icon: 'FileSearch', de: 'Stellenanzeige', pos: 'noun', article: 'die', plural: 'Stellenanzeigen', ru: 'объявление о вакансии', parts: ['Stellen', 'anzeige'], note: '(m/w/d) в вакансии значит: для мужчин, женщин и других.', example: { de: 'Andrij liest jeden Tag Stellenanzeigen.', ru: 'Андрей каждый день читает вакансии.', cloze: 'Stellenanzeigen' } },
    { id: 'inf-a21-10-bewerben', icon: 'MousePointerClick', de: 'bewerben', pos: 'verb', ru: '(sich) подаваться (на вакансию)', forms: 'er bewirbt sich · hat sich beworben', note: 'sich um eine Stelle bewerben / sich bei einer Firma bewerben.', example: { de: 'Ich bewerbe mich um die Stelle als Entwickler.', ru: 'Я подаюсь на вакансию разработчика.', cloze: 'bewerbe' } },
    { id: 'inf-a21-10-bewerbung', icon: 'Send', de: 'Bewerbung', pos: 'noun', article: 'die', plural: 'Bewerbungen', ru: 'отклик, заявка на работу', example: { de: 'Er schickt seine Bewerbung online.', ru: 'Он отправляет отклик онлайн.', cloze: 'Bewerbung' } },
    { id: 'inf-a21-10-lebenslauf', icon: 'FileText', de: 'Lebenslauf', pos: 'noun', article: 'der', plural: 'Lebensläufe', ru: 'резюме, CV', parts: ['Lebens', 'lauf'], note: 'В Германии резюме обычно в виде таблицы, 1–2 страницы.', example: { de: 'Im Lebenslauf stehen alle Projekte.', ru: 'В резюме перечислены все проекты.', cloze: 'Lebenslauf' } },
    { id: 'inf-a21-10-anschreiben', icon: 'Mail', de: 'Anschreiben', pos: 'noun', article: 'das', plural: 'Anschreiben', ru: 'сопроводительное письмо', example: { de: 'Das Anschreiben ist nicht länger als eine Seite.', ru: 'Сопроводительное письмо не длиннее одной страницы.', cloze: 'Anschreiben' } },
    { id: 'inf-a21-10-kenntnis', icon: 'BookOpen', de: 'Kenntnis', pos: 'noun', article: 'die', plural: 'Kenntnisse', ru: 'знание', note: 'Обычно во множественном: gute Python-Kenntnisse.', example: { de: 'Sie brauchen gute Kenntnisse in Python.', ru: 'Вам нужны хорошие знания Python.', cloze: 'Kenntnisse' } },
    { id: 'inf-a21-10-berufserfahrung', icon: 'BriefcaseBusiness', de: 'Berufserfahrung', pos: 'noun', article: 'die', ru: 'опыт работы', parts: ['Berufs', 'erfahrung'], example: { de: 'Ich habe zwei Jahre Berufserfahrung.', ru: 'У меня два года опыта работы.', cloze: 'Berufserfahrung' } },
    { id: 'inf-a21-10-berufseinsteiger', icon: 'Sprout', de: 'Berufseinsteiger', pos: 'noun', article: 'der', plural: 'Berufseinsteiger', ru: 'начинающий специалист', parts: ['Berufs', 'einsteiger'], example: { de: 'Die Stelle ist auch für Berufseinsteiger.', ru: 'Вакансия подходит и для начинающих.', cloze: 'Berufseinsteiger' } },
    { id: 'inf-a21-10-vollzeit', icon: 'Clock', de: 'Vollzeit', pos: 'noun', article: 'die', ru: 'полная занятость', parts: ['Voll', 'zeit'], note: 'Teilzeit — частичная занятость.', example: { de: 'Die Stelle ist in Vollzeit, vierzig Stunden pro Woche.', ru: 'Работа на полный день, сорок часов в неделю.', cloze: 'Vollzeit' } },
    { id: 'inf-a21-10-homeoffice', icon: 'House', de: 'Homeoffice', pos: 'noun', article: 'das', ru: 'удалённая работа из дома', parts: ['Home', 'office'], note: 'im Homeoffice arbeiten — работать из дома.', example: { de: 'Zwei Tage pro Woche arbeite ich im Homeoffice.', ru: 'Два дня в неделю я работаю из дома.', cloze: 'Homeoffice' } },
    { id: 'inf-a21-10-arbeitserlaubnis', icon: 'BadgeCheck', de: 'Arbeitserlaubnis', pos: 'noun', article: 'die', plural: 'Arbeitserlaubnisse', ru: 'разрешение на работу', parts: ['Arbeits', 'erlaubnis'], note: 'Работодатель часто спрашивает о нём на собеседовании.', example: { de: 'Haben Sie eine Arbeitserlaubnis?', ru: 'У вас есть разрешение на работу?', cloze: 'Arbeitserlaubnis' } },
    { id: 'inf-a21-10-vorstellungsgespraech', icon: 'Users', de: 'Vorstellungsgespräch', pos: 'noun', article: 'das', plural: 'Vorstellungsgespräche', ru: 'собеседование', parts: ['Vorstellungs', 'gespräch'], example: { de: 'Das Vorstellungsgespräch ist per Video.', ru: 'Собеседование проходит по видео.', cloze: 'Vorstellungsgespräch' } },
    { id: 'inf-a21-10-vorstellen', icon: 'Hand', de: 'vorstellen', pos: 'verb', ru: '(sich) представляться, рассказывать о себе', forms: 'er stellt sich vor · hat sich vorgestellt', example: { de: 'Bitte stellen Sie sich kurz vor.', ru: 'Пожалуйста, коротко расскажите о себе.', cloze: 'stellen' } },
    { id: 'inf-a21-10-gehalt', icon: 'Euro', de: 'Gehalt', pos: 'noun', article: 'das', plural: 'Gehälter', ru: 'зарплата, оклад', note: 'Обычно говорят о годовой сумме брутто: 50 000 Euro brutto im Jahr.', example: { de: 'Was ist Ihre Vorstellung vom Gehalt?', ru: 'Какую зарплату вы ожидаете?', cloze: 'Gehalt' } },
    { id: 'inf-a21-10-probezeit', icon: 'Hourglass', de: 'Probezeit', pos: 'noun', article: 'die', ru: 'испытательный срок', parts: ['Probe', 'zeit'], example: { de: 'Die Probezeit dauert sechs Monate.', ru: 'Испытательный срок длится шесть месяцев.', cloze: 'Probezeit' } },
    { id: 'inf-a21-10-zusage', icon: 'ThumbsUp', de: 'Zusage', pos: 'noun', article: 'die', plural: 'Zusagen', ru: 'положительный ответ, согласие', note: 'Противоположность — die Absage (отказ).', example: { de: 'Nach einer Woche bekommt er eine Zusage.', ru: 'Через неделю он получает положительный ответ.', cloze: 'Zusage' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Stellenanzeige',
      de: `Andrij Kovalenko kommt aus Charkiw. Er ist Entwickler und wohnt seit einem Jahr in Berlin. Jetzt sucht er eine Stelle in der IT. Jeden Tag liest er Stellenanzeigen.
Eine Anzeige gefällt ihm: „Junior-Entwickler (m/w/d), Vollzeit, auch für Berufseinsteiger. Sie haben gute Kenntnisse in Python und JavaScript und sprechen Deutsch auf B1. Zwei Tage Homeoffice pro Woche.“
Andrij hat zwei Jahre Berufserfahrung aus der Ukraine. Er schreibt einen Lebenslauf mit allen Projekten und ein kurzes Anschreiben. Seine Deutschlehrerin liest alles und korrigiert ein paar Fehler. Am Abend schickt er die Bewerbung online. Jetzt muss er warten.`,
      ru: `Андрей Коваленко из Харькова. Он разработчик и уже год живёт в Берлине. Сейчас он ищет работу в IT. Каждый день он читает вакансии.
Одна вакансия ему нравится: «Junior-разработчик (м/ж/д), полная занятость, подходит и для начинающих. У вас хорошие знания Python и JavaScript, вы говорите по-немецки на уровне B1. Два дня в неделю — удалённо».
У Андрея два года опыта работы в Украине. Он пишет резюме со всеми проектами и короткое сопроводительное письмо. Его учительница немецкого всё читает и исправляет несколько ошибок. Вечером он отправляет отклик онлайн. Теперь нужно ждать.`,
      gloss: { andrij: 'Андрей (имя)', charkiw: 'Харьков', gefällt: 'нравится', 'junior-entwickler': 'младший разработчик (junior)', m: '(m/w/d) м — мужчина', w: '(m/w/d) ж — женщина', javascript: 'JavaScript (язык программирования)', deutschlehrerin: 'учительница немецкого', kovalenko: 'Коваленко (фамилия)', berlin: 'Берлин', it: 'IT', d: '(m/w/d) д — divers, другой пол', python: 'Python (язык программирования)', deutsch: 'немецкий язык', b: 'B (уровень языка B1)', ukraine: 'Украина', projekten: 'проектах', kurzes: 'короткий (ср. р.)', paar: 'пара (ein paar = несколько)', wien: 'Вена', englisch: 'английский язык', mathematik: 'математика',},
      questions: [
        { q: 'Woher kommt Andrij?', ru: 'Откуда Андрей?', options: ['Aus Charkiw', 'Aus Berlin', 'Aus Wien'], answer: 'Aus Charkiw' },
        { q: 'Welche Kenntnisse braucht man für die Stelle?', ru: 'Какие знания нужны для вакансии?', options: ['Python und JavaScript', 'Nur Englisch', 'Mathematik'], answer: 'Python und JavaScript' },
        { q: 'Wie viel Berufserfahrung hat Andrij?', ru: 'Сколько опыта работы у Андрея?', options: ['Zwei Jahre', 'Keine', 'Zehn Jahre'], answer: 'Zwei Jahre' },
      ],
      translate: [
        { de: 'Ich suche eine Stelle in der IT.', ru: 'Я ищу работу в IT.', wrongRu: ['Я работаю в IT.', 'Я ищу квартиру в Берлине.'] },
        { de: 'Er schickt die Bewerbung online.', ru: 'Он отправляет отклик онлайн.', wrongRu: ['Он получает отклик онлайн.', 'Он отправляет письмо по почте.'] },
        { de: 'Ich habe zwei Jahre Berufserfahrung.', ru: 'У меня два года опыта работы.', wrongRu: ['Я учусь два года.', 'У меня нет опыта работы.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Vorstellungsgespräch',
      de: `Nach einer Woche kommt eine E-Mail: Die Firma lädt Andrij zum Vorstellungsgespräch ein. Das Gespräch ist per Video. Andrij ist nervös.
Die Teamleiterin heißt Lena. Sie sagt: „Bitte stellen Sie sich kurz vor.“ Andrij erzählt von seinen Projekten in Charkiw. Dann fragt Lena: „Haben Sie eine Arbeitserlaubnis?“ – „Ja, ich habe eine Aufenthaltserlaubnis und darf arbeiten.“ Am Ende fragt sie nach dem Gehalt. Andrij hat vorher im Internet recherchiert und nennt eine realistische Zahl.
Drei Tage später bekommt er eine Zusage! Die Probezeit dauert sechs Monate. Andrij ruft sofort seine Mutter in Charkiw an.`,
      ru: `Через неделю приходит e-mail: фирма приглашает Андрея на собеседование. Разговор проходит по видео. Андрей нервничает.
Тимлида зовут Лена. Она говорит: «Пожалуйста, коротко расскажите о себе». Андрей рассказывает о своих проектах в Харькове. Потом Лена спрашивает: «У вас есть разрешение на работу?» — «Да, у меня есть вид на жительство, и я могу работать». В конце она спрашивает о зарплате. Андрей заранее поискал информацию в интернете и называет реалистичную сумму.
Через три дня он получает положительный ответ! Испытательный срок длится шесть месяцев. Андрей сразу звонит маме в Харьков.`,
      gloss: { gespräch: 'разговор, собеседование', telefon: 'телефон', andrij: 'Андрей (имя)', charkiw: 'Харьков', recherchiert: 'искал информацию', realistische: 'реалистичная', andrijs: 'Андрея (чей?)', teamleiterin: 'руководительница команды', lena: 'Лена (имя)', projekten: 'проектах', vorher: 'раньше', nennt: 'называет', kundin: 'клиентка',},
      questions: [
        { q: 'Wie ist das Vorstellungsgespräch?', ru: 'Как проходит собеседование?', options: ['Per Video', 'In der Firma', 'Am Telefon'], answer: 'Per Video' },
        { q: 'Wer ist Lena?', ru: 'Кто такая Лена?', options: ['Die Teamleiterin', 'Andrijs Mutter', 'Eine Kundin'], answer: 'Die Teamleiterin' },
        { q: 'Wie lange dauert die Probezeit?', ru: 'Сколько длится испытательный срок?', options: ['Sechs Monate', 'Eine Woche', 'Zwei Jahre'], answer: 'Sechs Monate' },
      ],
      translate: [
        { de: 'Bitte stellen Sie sich kurz vor.', ru: 'Пожалуйста, коротко расскажите о себе.', wrongRu: ['Пожалуйста, подождите немного.', 'Пожалуйста, представьте свой проект.'] },
        { de: 'Haben Sie eine Arbeitserlaubnis?', ru: 'У вас есть разрешение на работу?', wrongRu: ['У вас есть опыт работы?', 'У вас есть вопросы?'] },
        { de: 'Er bekommt eine Zusage.', ru: 'Он получает положительный ответ.', wrongRu: ['Он получает отказ.', 'Он отправляет отклик.'] },
      ],
    },
  ],
};
