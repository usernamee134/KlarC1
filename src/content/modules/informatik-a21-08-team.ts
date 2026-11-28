import type { Module } from '../types.ts';

// A2.1 informatik 08: planning a team project (lesson 0) and working together until the result (lesson 1).

export const module: Module = {
  id: 'informatik-a21-08-team', sphere: 'informatik', level: 'A2.1',
  title: 'Arbeiten im Team', subtitle: 'Проект, совещание, сроки и обратная связь: как работает IT-команда.',
  words: [
    { id: 'inf-a21-08-projekt', icon: 'FolderKanban', imageQuery: 'project team meeting', de: 'Projekt', pos: 'noun', article: 'das', plural: 'Projekte', ru: 'проект', collocation: { de: 'an einem Projekt arbeiten', ru: 'работать над проектом', accept: ['am Projekt arbeiten', 'an dem Projekt arbeiten'] }, example: { de: 'Unser Projekt beginnt nächste Woche.', ru: 'Наш проект начинается на следующей неделе.', cloze: 'Projekt' } },
    { id: 'inf-a21-08-teammitglied', icon: 'Users', imageQuery: 'software team working together at desk', de: 'Teammitglied', pos: 'noun', article: 'das', plural: 'Teammitglieder', ru: 'член команды', parts: ['Team', 'mitglied'], note: 'Das Mitglied — член (клуба, команды); род средний.', example: { de: 'Jedes Teammitglied hat eine eigene Aufgabe.', ru: 'У каждого члена команды своя задача.', cloze: 'Teammitglied' } },
    { id: 'inf-a21-08-besprechung', icon: 'MessagesSquare', imageQuery: 'business meeting around table', de: 'Besprechung', pos: 'noun', article: 'die', plural: 'Besprechungen', ru: 'совещание, рабочая встреча', collocation: { de: 'an einer Besprechung teilnehmen', ru: 'участвовать в совещании', accept: ['an der Besprechung teilnehmen'] }, example: { de: 'Die Besprechung beginnt um neun Uhr.', ru: 'Совещание начинается в девять часов.', cloze: 'Besprechung' } },
    { id: 'inf-a21-08-teamleiter', icon: 'ClipboardList', imageQuery: 'team leader meeting', de: 'Teamleiter', pos: 'noun', article: 'der', plural: 'Teamleiter', ru: 'руководитель команды, тимлид', parts: ['Team', 'leiter'], note: 'Женский род: die Teamleiterin. Leiten — руководить.', example: { de: 'Der Teamleiter plant die nächste Woche.', ru: 'Руководитель команды планирует следующую неделю.', cloze: 'Teamleiter' } },
    { id: 'inf-a21-08-verteilen', icon: 'Shuffle', de: 'verteilen', pos: 'verb', ru: 'распределять, раздавать', forms: 'er verteilt · hat verteilt', note: 'Приставка ver- неотделяемая; etwas an + Akk verteilen: die Aufgaben an das Team verteilen.', collocation: { de: 'Aufgaben verteilen', ru: 'распределять задачи', accept: ['die Aufgaben verteilen'] }, example: { de: 'Die Teamleiterin verteilt heute die Aufgaben.', ru: 'Руководитель команды сегодня распределяет задачи.', cloze: 'verteilt' } },
    { id: 'inf-a21-08-zustaendig', icon: 'UserCheck', de: 'zuständig', pos: 'adj', ru: 'ответственный (за что-л.), отвечающий', note: 'zuständig für + Akk: Wer ist dafür zuständig? — Кто за это отвечает?', collocation: { de: 'für die Datenbank zuständig sein', ru: 'отвечать за базу данных' }, example: { de: 'Wer ist für die Datenbank zuständig?', ru: 'Кто отвечает за базу данных?', cloze: 'zuständig' } },
    { id: 'inf-a21-08-zeitplan', icon: 'CalendarRange', imageQuery: 'gantt chart', de: 'Zeitplan', pos: 'noun', article: 'der', plural: 'Zeitpläne', ru: 'график, план по срокам', parts: ['Zeit', 'plan'], collocation: { de: 'den Zeitplan einhalten', ru: 'соблюдать график', accept: ['einen Zeitplan einhalten'] }, example: { de: 'Wir machen zuerst einen Zeitplan.', ru: 'Сначала мы составляем график.', cloze: 'Zeitplan' } },
    { id: 'inf-a21-08-frist', icon: 'AlarmClock', imageQuery: 'deadline clock', de: 'Frist', pos: 'noun', article: 'die', plural: 'Fristen', ru: 'срок (крайний), дедлайн', note: 'eine Frist verpassen — пропустить срок; die Abgabefrist — срок сдачи.', collocation: { de: 'die Frist einhalten', ru: 'уложиться в срок', accept: ['eine Frist einhalten'] }, example: { de: 'Die Frist endet am Montag.', ru: 'Срок истекает в понедельник.', cloze: 'Frist' } },

    { id: 'inf-a21-08-zusammenarbeiten', icon: 'Handshake', imageQuery: 'colleagues working together on laptop', de: 'zusammenarbeiten', pos: 'verb', ru: 'работать вместе, сотрудничать', forms: 'er arbeitet zusammen · hat zusammengearbeitet', note: 'Отделяемая приставка: wir arbeiten gut zusammen; zusammenarbeiten mit + Dat.', collocation: { de: 'gut zusammenarbeiten', ru: 'хорошо работать вместе' }, example: { de: 'Im Projekt müssen alle gut zusammenarbeiten.', ru: 'В проекте все должны хорошо работать вместе.', cloze: 'zusammenarbeiten' } },
    { id: 'inf-a21-08-videokonferenz', icon: 'Video', imageQuery: 'video conference on laptop screen', de: 'Videokonferenz', pos: 'noun', article: 'die', plural: 'Videokonferenzen', ru: 'видеоконференция', parts: ['Video', 'konferenz'], example: { de: 'Die Videokonferenz startet in fünf Minuten.', ru: 'Видеоконференция начнётся через пять минут.', cloze: 'Videokonferenz' } },
    { id: 'inf-a21-08-feedback', icon: 'MessageSquareReply', imageQuery: 'feedback meeting', de: 'Feedback', pos: 'noun', article: 'das', ru: 'обратная связь, отзыв', note: 'Из английского; обычно без мн. ч. Немецкий синоним: die Rückmeldung.', collocation: { de: 'Feedback geben', ru: 'давать обратную связь', accept: ['ein Feedback geben'] }, example: { de: 'Danke für dein schnelles Feedback!', ru: 'Спасибо за твой быстрый отзыв!', cloze: 'Feedback' } },
    { id: 'inf-a21-08-fortschritt', icon: 'TrendingUp', imageQuery: 'progress bar', de: 'Fortschritt', pos: 'noun', article: 'der', plural: 'Fortschritte', ru: 'прогресс, продвижение', collocation: { de: 'Fortschritte machen', ru: 'продвигаться, делать успехи', accept: ['gute Fortschritte machen'] }, example: { de: 'Das Team macht gute Fortschritte.', ru: 'Команда хорошо продвигается.', cloze: 'Fortschritte' } },
    { id: 'inf-a21-08-erledigen', icon: 'CircleCheckBig', de: 'erledigen', pos: 'verb', ru: 'выполнять, доделывать (дело, задачу)', forms: 'er erledigt · hat erledigt', note: 'Приставка er- неотделяемая; + Akk.', collocation: { de: 'eine Aufgabe erledigen', ru: 'выполнить задачу', accept: ['die Aufgabe erledigen'] }, example: { de: 'Ich habe meine Aufgabe schon erledigt.', ru: 'Я уже выполнил свою задачу.', cloze: 'erledigt' } },
    { id: 'inf-a21-08-praesentieren', icon: 'Presentation', imageQuery: 'student giving presentation', de: 'präsentieren', pos: 'verb', ru: 'представлять, презентовать', forms: 'er präsentiert · hat präsentiert', collocation: { de: 'die Ergebnisse präsentieren', ru: 'представить результаты', accept: ['das Ergebnis präsentieren'] }, example: { de: 'Morgen präsentieren wir unser Projekt.', ru: 'Завтра мы представляем наш проект.', cloze: 'präsentieren' } },
    { id: 'inf-a21-08-verantwortung', icon: 'BadgeCheck', de: 'Verantwortung', pos: 'noun', article: 'die', ru: 'ответственность', note: 'die Verantwortung für + Akk; обычно без мн. ч.', collocation: { de: 'Verantwortung übernehmen', ru: 'брать на себя ответственность', accept: ['die Verantwortung übernehmen'] }, example: { de: 'Sie trägt die Verantwortung für den Server.', ru: 'Она несёт ответственность за сервер.', cloze: 'Verantwortung' } },
    { id: 'inf-a21-08-meilenstein', icon: 'Target', imageQuery: 'milestone stone', de: 'Meilenstein', pos: 'noun', article: 'der', plural: 'Meilensteine', ru: 'этап, веха (в проекте)', parts: ['Meilen', 'stein'], note: 'Букв. «верстовой камень»; в проектах — важная промежуточная цель.', collocation: { de: 'einen Meilenstein erreichen', ru: 'достичь этапа (вехи)', accept: ['den Meilenstein erreichen'] }, example: { de: 'Den ersten Meilenstein haben wir schon erreicht.', ru: 'Первого этапа мы уже достигли.', cloze: 'Meilenstein' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die erste Besprechung',
      de: `Elif arbeitet seit Oktober als Entwicklerin in einer Agentur in Frankfurt. Ihr Team entwickelt eine App für eine Bäckerei mit zehn Filialen. Am Montag haben sie die erste Besprechung zum Projekt.

Niklas ist der Teamleiter. Er sagt: „Die Frist ist Ende Januar. Wir brauchen einen Zeitplan, sonst schaffen wir das nicht.“ Dann verteilt er die Aufgaben. Elif ist für die Datenbank zuständig, weil sie das schon in ihrer alten Firma gemacht hat. Mara macht das Design, und Niklas schreibt den Code für den Server.

Jedes Teammitglied schreibt jeden Freitag eine kurze Nachricht über seine Arbeit. Am Ende der Besprechung sind alle zufrieden, weil die Aufgaben jetzt klar sind.`,
      ru: `С октября Элиф работает разработчицей в агентстве во Франкфурте. Её команда разрабатывает приложение для пекарни с десятью филиалами. В понедельник у них первое совещание по проекту.

Никлас — руководитель команды. Он говорит: «Срок — конец января. Нам нужен план, иначе мы не успеем». Потом он распределяет задачи. Элиф отвечает за базу данных, потому что уже делала это на прошлой работе. Мара делает дизайн, а Никлас пишет код для сервера.

Каждый участник команды по пятницам пишет короткое сообщение о своей работе. В конце совещания все довольны, потому что задачи теперь понятны.`,
      gloss: { krankenhaus: 'больница', entwicklerin: 'разработчица', agentur: 'агентство', frankfurt: 'Франкфурт', niklas: 'Никлас (имя)', mara: 'Мара (имя)', design: 'дизайн', elif: 'Элиф (имя)', oktober: 'октябрь', filialen: 'филиалы', januar: 'январь', sonst: 'иначе', freitag: 'пятница', kurze: 'короткое', arbeit: 'работа', zufrieden: 'довольный, довольны', klar: 'ясно',},
      questions: [
        { q: 'Für wen entwickelt das Team eine App?', ru: 'Для кого команда разрабатывает приложение?', options: ['Für eine Bäckerei', 'Für eine Schule', 'Für ein Krankenhaus'], answer: 'Für eine Bäckerei' },
        { q: 'Wann ist die Frist?', ru: 'Когда срок?', options: ['Ende Januar', 'Ende Oktober', 'Am Freitag'], answer: 'Ende Januar' },
        { q: 'Wofür ist Elif zuständig?', ru: 'За что отвечает Элиф?', options: ['Für die Datenbank', 'Für das Design', 'Für den Server'], answer: 'Für die Datenbank' },
      ],
      translate: [
        { de: 'Wir brauchen einen Zeitplan.', ru: 'Нам нужен план по срокам.', wrongRu: ['Нам нужен новый офис.', 'Нам не нужен план.'] },
        { de: 'Elif ist für die Datenbank zuständig.', ru: 'Элиф отвечает за базу данных.', wrongRu: ['Элиф отвечает за дизайн.', 'Элиф не любит базы данных.'] },
        { de: 'Die Aufgaben sind jetzt klar.', ru: 'Задачи теперь понятны.', wrongRu: ['Задачи ещё непонятны.', 'Задач больше нет.'] },
      ],
    },
    {
      lesson: 1, title: 'Kurz vor der Frist',
      de: `Drei Wochen später hat das Team eine Videokonferenz, weil Mara krank ist. Niklas fragt nach dem Fortschritt, denn bald ist der erste Meilenstein. Elif hat ihre Aufgabe schon erledigt: Die Datenbank funktioniert. Aber Mara ist mit dem Design noch nicht fertig.

Niklas ist nervös, denn er trägt die Verantwortung für das ganze Projekt. Elif sagt: „Kein Problem, ich helfe Mara. Wenn wir zusammenarbeiten, schaffen wir das bis Freitag.“

Am Freitag schickt Mara das Design. Die Kundin von der Bäckerei gibt dem Team Feedback: Die App ist schön, aber der Login ist zu langsam. Niklas repariert den Fehler am Wochenende. Ende Januar präsentiert das Team das Ergebnis. Die Chefin der Bäckerei ist sehr zufrieden und bestellt gleich ein zweites Projekt.`,
      ru: `Через три недели у команды видеоконференция, потому что Мара заболела. Никлас спрашивает о прогрессе, ведь скоро первый этап. Элиф уже выполнила свою задачу: база данных работает. Но Мара ещё не закончила дизайн.

Никлас нервничает, ведь он отвечает за весь проект. Элиф говорит: «Не проблема, я помогу Маре. Если будем работать вместе, успеем к пятнице».

В пятницу Мара присылает дизайн. Заказчица из пекарни даёт команде обратную связь: приложение красивое, но вход слишком медленный. Никлас исправляет ошибку на выходных. В конце января команда презентует результат. Владелица пекарни очень довольна и сразу заказывает второй проект.`,
      gloss: { mara: 'Мара (имя)', niklas: 'Никлас (имя)', design: 'дизайн', hässlich: 'некрасивый', elif: 'Элиф (имя)', freitag: 'пятница', kundin: 'клиентка', schön: 'красивый', login: 'вход в систему', januar: 'январь', chefin: 'начальница', zufrieden: 'довольный, довольны', zweites: 'второй', büro: 'офис',},
      questions: [
        { q: 'Warum hat das Team eine Videokonferenz?', ru: 'Почему у команды видеоконференция?', options: ['Mara ist krank.', 'Niklas ist im Urlaub.', 'Das Büro ist geschlossen.'], answer: 'Mara ist krank.' },
        { q: 'Was ist das Problem mit der App?', ru: 'Какая проблема с приложением?', options: ['Der Login ist zu langsam.', 'Das Design ist hässlich.', 'Die Datenbank ist leer.'], answer: 'Der Login ist zu langsam.' },
        { q: 'Was macht die Chefin der Bäckerei am Ende?', ru: 'Что делает владелица пекарни в конце?', options: ['Sie bestellt ein zweites Projekt.', 'Sie kündigt den Vertrag.', 'Sie schreibt eine Beschwerde.'], answer: 'Sie bestellt ein zweites Projekt.' },
      ],
      translate: [
        { de: 'Ich habe meine Aufgabe schon erledigt.', ru: 'Я уже выполнил свою задачу.', wrongRu: ['Я ещё не начал свою задачу.', 'Я забыл свою задачу.'] },
        { de: 'Wenn wir zusammenarbeiten, schaffen wir das.', ru: 'Если будем работать вместе, мы справимся.', wrongRu: ['Если будем работать вместе, мы не успеем.', 'Мы справимся без команды.'] },
        { de: 'Die Kundin gibt uns Feedback.', ru: 'Заказчица даёт нам обратную связь.', wrongRu: ['Заказчица платит нам деньги.', 'Заказчица не отвечает.'] },
      ],
    },
  ],
};
