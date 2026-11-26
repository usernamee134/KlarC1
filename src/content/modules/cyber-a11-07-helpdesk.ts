import type { Module } from '../types.ts';

// A1.1 cyber 07: the university IT helpdesk — something is broken, asking a question (lesson 0); a ticket, an appointment, a solution (lesson 1).

export const module: Module = {
  id: 'cyber-a11-07-helpdesk', sphere: 'cyber', level: 'A1.1',
  title: 'Beim IT-Helpdesk', subtitle: 'Что-то сломалось: спросить в IT-поддержке университета, тикет, решение.',
  words: [
    { id: 'cyb-a11-07-helpdesk', icon: 'Headset', de: 'Helpdesk', pos: 'noun', article: 'der', plural: 'Helpdesks', ru: 'служба поддержки, хелпдеск', note: 'Также der Support, die IT-Hilfe.', example: { de: 'Der Helpdesk ist im ersten Stock.', ru: 'Служба поддержки на втором этаже.', cloze: 'Helpdesk' } },
    { id: 'cyb-a11-07-it-abteilung', icon: 'Building2', de: 'IT-Abteilung', pos: 'noun', article: 'die', plural: 'IT-Abteilungen', ru: 'IT-отдел', example: { de: 'Die IT-Abteilung hilft allen Studenten.', ru: 'IT-отдел помогает всем студентам.', cloze: 'IT-Abteilung' } },
    { id: 'cyb-a11-07-techniker', icon: 'Wrench', de: 'Techniker', pos: 'noun', article: 'der', plural: 'Techniker', ru: 'техник', note: 'die Technikerin — техник (женщина).', example: { de: 'Der Techniker heißt Herr Huber.', ru: 'Техника зовут господин Хубер.', cloze: 'Techniker' } },
    { id: 'cyb-a11-07-student', icon: 'GraduationCap', de: 'Student', pos: 'noun', article: 'der', plural: 'Studenten', ru: 'студент', note: 'die Studentin — студентка. Нейтрально: die Studierenden.', example: { de: 'Anna ist Studentin an der TU Wien.', ru: 'Анна — студентка Технического университета Вены.', cloze: 'Studentin' } },
    { id: 'cyb-a11-07-studierendenausweis', icon: 'IdCard', de: 'Studierendenausweis', pos: 'noun', article: 'der', plural: 'Studierendenausweise', ru: 'студенческий билет', parts: ['Studierenden', 'ausweis'], example: { de: 'Bitte zeigen Sie Ihren Studierendenausweis.', ru: 'Пожалуйста, покажите студенческий билет.', cloze: 'Studierendenausweis' } },
    { id: 'cyb-a11-07-funktionieren', icon: 'Cog', de: 'funktionieren', pos: 'verb', ru: 'работать (о технике), функционировать', forms: 'es funktioniert · hat funktioniert', note: 'О технике говорят funktionieren, а не arbeiten!', example: { de: 'Mein Laptop funktioniert nicht.', ru: 'Мой ноутбук не работает.', cloze: 'funktioniert' } },
    { id: 'cyb-a11-07-kaputt', icon: 'Unplug', de: 'kaputt', pos: 'adj', ru: 'сломанный', example: { de: 'Die Tastatur ist kaputt.', ru: 'Клавиатура сломана.', cloze: 'kaputt' } },
    { id: 'cyb-a11-07-reparieren', icon: 'Hammer', de: 'reparieren', pos: 'verb', ru: 'чинить, ремонтировать', forms: 'er repariert · hat repariert', example: { de: 'Kann man das reparieren?', ru: 'Это можно починить?', cloze: 'reparieren' } },

    { id: 'cyb-a11-07-frage', icon: 'CircleHelp', de: 'Frage', pos: 'noun', article: 'die', plural: 'Fragen', ru: 'вопрос', note: 'eine Frage haben — иметь вопрос. Ich habe eine Frage.', collocation: { de: 'eine Frage haben', ru: 'иметь вопрос' }, example: { de: 'Ich habe eine Frage.', ru: 'У меня вопрос.', cloze: 'Frage' } },
    { id: 'cyb-a11-07-fragen', icon: 'MessageCircleQuestion', de: 'fragen', pos: 'verb', ru: 'спрашивать', forms: 'er fragt · hat gefragt', example: { de: 'Frag doch den Helpdesk!', ru: 'Спроси же в поддержке!', cloze: 'Frag' } },
    { id: 'cyb-a11-07-antwort', icon: 'MessageSquareReply', de: 'Antwort', pos: 'noun', article: 'die', plural: 'Antworten', ru: 'ответ', example: { de: 'Die Antwort kommt per E-Mail.', ru: 'Ответ придёт по e-mail.', cloze: 'Antwort' } },
    { id: 'cyb-a11-07-ticket', icon: 'Ticket', de: 'Ticket', pos: 'noun', article: 'das', plural: 'Tickets', ru: 'заявка, тикет; билет', note: 'В IT — заявка в поддержку. Также билет на транспорт.', example: { de: 'Ich schreibe ein Ticket.', ru: 'Я создаю заявку.', cloze: 'Ticket' } },
    { id: 'cyb-a11-07-termin', icon: 'CalendarClock', de: 'Termin', pos: 'noun', article: 'der', plural: 'Termine', ru: 'назначенная встреча, приём', note: 'einen Termin haben / machen — записаться на приём.', collocation: { de: 'einen Termin machen', ru: 'записаться на приём' }, example: { de: 'Ich habe morgen einen Termin.', ru: 'У меня завтра приём.', cloze: 'Termin' } },
    { id: 'cyb-a11-07-loesung', icon: 'Lightbulb', de: 'Lösung', pos: 'noun', article: 'die', plural: 'Lösungen', ru: 'решение', example: { de: 'Der Techniker hat eine Lösung.', ru: 'У техника есть решение.', cloze: 'Lösung' } },
    { id: 'cyb-a11-07-buero', icon: 'Building', de: 'Büro', pos: 'noun', article: 'das', plural: 'Büros', ru: 'офис, кабинет', example: { de: 'Das Büro ist heute geschlossen.', ru: 'Офис сегодня закрыт.', cloze: 'Büro' } },
    { id: 'cyb-a11-07-oeffnungszeiten', icon: 'Clock', de: 'Öffnungszeiten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'часы работы', parts: ['Öffnungs', 'zeiten'], example: { de: 'Die Öffnungszeiten stehen an der Tür.', ru: 'Часы работы указаны на двери.', cloze: 'Öffnungszeiten' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Mein Laptop funktioniert nicht',
      de: `Anna ist Studentin an der TU Wien. Heute funktioniert ihr Laptop nicht. Der Bildschirm bleibt schwarz. Ist der Laptop kaputt?

Anna geht zum Helpdesk. Die IT-Abteilung ist im ersten Stock. Die Öffnungszeiten sind von neun bis sechzehn Uhr.

Im Büro sitzt ein Techniker. Er heißt Herr Huber. Anna sagt: „Guten Tag, ich habe eine Frage. Mein Laptop funktioniert nicht.“ Herr Huber fragt: „Darf ich Ihren Studierendenausweis sehen?“`,
      ru: `Анна — студентка Технического университета Вены. Сегодня её ноутбук не работает. Экран остаётся чёрным. Ноутбук сломан?

Анна идёт в службу поддержки. IT-отдел на втором этаже. Часы работы — с девяти до шестнадцати.

В кабинете сидит техник. Его зовут господин Хубер. Анна говорит: «Добрый день, у меня вопрос. Мой ноутбук не работает». Господин Хубер спрашивает: «Можно посмотреть ваш студенческий билет?»`,
      gloss: { annas: 'Анны (чей?)', bibliothek: 'библиотека', max: 'Макс (имя)', dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', huber: 'Хубер (фамилия)', herr: 'господин', an: 'в, при', tu: 'TU (Технический университет)', wien: 'Вена', heute: 'сегодня', ihr: 'её', laptop: 'ноутбук', nicht: 'не', bildschirm: 'экран', bleibt: 'остаётся', schwarz: 'чёрный', geht: 'идёт', zum: 'к, в (zu + dem)', im: 'в, на (in + dem)', ersten: 'первом (по-нашему втором)', stock: 'этаж', sind: 'есть', von: 'с', neun: 'девять', bis: 'до', sechzehn: 'шестнадцать', uhr: 'час(ов)', sitzt: 'сидит', heißt: 'зовут, называется', sagt: 'говорит', guten: 'добрый', tag: 'день', habe: 'имею, у меня', mein: 'мой', darf: 'можно (мне)', ihren: 'ваш', sehen: 'посмотреть', wo: 'где', wie: 'как', was: 'что', zweiten: 'втором', siebzehn: 'семнадцать', zeigen: 'показать' },
      questions: [
        { q: 'Was funktioniert nicht?', ru: 'Что не работает?', options: ['Annas Laptop', 'Das Handy', 'Der Drucker'], answer: 'Annas Laptop' },
        { q: 'Wo ist die IT-Abteilung?', ru: 'Где IT-отдел?', options: ['Im ersten Stock', 'Im zweiten Stock', 'In der Bibliothek'], answer: 'Im ersten Stock' },
        { q: 'Wie heißt der Techniker?', ru: 'Как зовут техника?', options: ['Herr Huber', 'Max', 'Dmytro'], answer: 'Herr Huber' },
      ],
      translate: [
        { de: 'Mein Laptop funktioniert nicht.', ru: 'Мой ноутбук не работает.', wrongRu: ['Мой ноутбук работает.', 'Мой телефон не работает.'] },
        { de: 'Ich habe eine Frage.', ru: 'У меня вопрос.', wrongRu: ['У меня проблема.', 'У меня есть ответ.'] },
        { de: 'Ist der Laptop kaputt?', ru: 'Ноутбук сломан?', wrongRu: ['Ноутбук новый?', 'Ноутбук починили?'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Ticket',
      de: `Herr Huber schaut den Laptop an. Er sagt: „Das kann ich heute nicht reparieren. Bitte schreiben Sie ein Ticket. Dann bekommen Sie einen Termin.“

Anna schreibt am Abend ein Ticket. Am nächsten Morgen bekommt sie eine Antwort per E-Mail: „Ihr Termin: Mittwoch, zehn Uhr.“

Am Mittwoch hat Herr Huber eine Lösung. Das Kabel im Laptop war kaputt. Jetzt funktioniert alles. Anna sagt: „Vielen Dank!“`,
      ru: `Господин Хубер осматривает ноутбук. Он говорит: «Сегодня я не могу это починить. Пожалуйста, создайте заявку. Тогда вам назначат время».

Вечером Анна создаёт заявку. На следующее утро она получает ответ по e-mail: «Ваш приём: среда, десять часов».

В среду у господина Хубера есть решение. Кабель в ноутбуке был сломан. Теперь всё работает. Анна говорит: «Большое спасибо!»`,
      gloss: { anna: 'Анна (имя)', huber: 'Хубер (фамилия)', herr: 'господин', schaut: '(schaut an) осматривает', an: '(anschauen) осматривать', laptop: 'ноутбук', sagt: 'говорит', das: 'это', kann: 'могу', heute: 'сегодня', nicht: 'не', bitte: 'пожалуйста', schreiben: 'напишите, создайте', sie: 'вы; она', dann: 'тогда, потом', bekommen: 'получите', schreibt: 'пишет', am: 'в (an + dem)', abend: 'вечер', nächsten: 'следующий', morgen: 'утро', bekommt: 'получает', per: 'по, через', 'e-mail': 'электронное письмо', ihr: 'ваш', mittwoch: 'среда', zehn: 'десять', uhr: 'час(ов)', hat: 'имеет', kabel: 'кабель', im: 'в (in + dem)', war: 'был', jetzt: 'теперь', alles: 'всё', vielen: 'большое', dank: 'спасибо', was: 'что', wann: 'когда', wie: 'как', montag: 'понедельник', freitag: 'пятница', bildschirm: 'экран', akku: 'батарея' },
      questions: [
        { q: 'Was schreibt Anna?', ru: 'Что пишет Анна?', options: ['Ein Ticket', 'Einen Brief', 'Eine Hausübung'], answer: 'Ein Ticket' },
        { q: 'Wann ist der Termin?', ru: 'Когда приём?', options: ['Am Mittwoch um zehn Uhr', 'Am Montag', 'Am Freitag um neun'], answer: 'Am Mittwoch um zehn Uhr' },
        { q: 'Was war kaputt?', ru: 'Что было сломано?', options: ['Das Kabel', 'Der Bildschirm', 'Der Akku'], answer: 'Das Kabel' },
      ],
      translate: [
        { de: 'Bitte schreiben Sie ein Ticket.', ru: 'Пожалуйста, создайте заявку.', wrongRu: ['Пожалуйста, позвоните мне.', 'Пожалуйста, приходите завтра.'] },
        { de: 'Sie bekommt eine Antwort per E-Mail.', ru: 'Она получает ответ по e-mail.', wrongRu: ['Она отправляет ответ по e-mail.', 'Она получает ответ по телефону.'] },
        { de: 'Jetzt funktioniert alles.', ru: 'Теперь всё работает.', wrongRu: ['Теперь ничего не работает.', 'Теперь всё сломано.'] },
      ],
    },
  ],
};
