import type { Module } from '../types.ts';

// A2.2 gastro 08: work contract basics — contract, probation, holidays, overtime (lesson 0); payslip: gross / net, surcharges, sick note (lesson 1). General info only.

export const module: Module = {
  id: 'gastro-a22-08-arbeitsrecht', sphere: 'gastro', level: 'A2.2',
  title: 'Arbeitsvertrag und Rechte', subtitle: 'Трудовой договор, испытательный срок, отпуск, сверхурочные, расчётный лист: основы, которые надо понимать.',
  words: [
    { id: 'gas-a22-08-arbeitsvertrag', icon: 'FileSignature', de: 'Arbeitsvertrag', pos: 'noun', article: 'der', plural: 'Arbeitsverträge', ru: 'трудовой договор', parts: ['Arbeits', 'vertrag'], note: 'Договор лучше получить письменно и прочитать до подписи.', example: { de: 'Taras bekommt einen neuen Arbeitsvertrag.', ru: 'Тарас получает новый трудовой договор.', cloze: 'Arbeitsvertrag' } },
    { id: 'gas-a22-08-unterschreiben', icon: 'PenLine', de: 'unterschreiben', pos: 'verb', ru: 'подписывать', forms: 'er unterschreibt · hat unterschrieben', note: 'die Unterschrift — подпись.', example: { de: 'Er liest den Vertrag, bevor er unterschreibt.', ru: 'Он читает договор, прежде чем подписать.', cloze: 'unterschreibt' } },
    { id: 'gas-a22-08-probezeit', icon: 'Hourglass', de: 'Probezeit', pos: 'noun', article: 'die', plural: 'Probezeiten', ru: 'испытательный срок', parts: ['Probe', 'zeit'], note: 'Обычно до шести месяцев.', example: { de: 'Die Probezeit dauert sechs Monate.', ru: 'Испытательный срок длится шесть месяцев.', cloze: 'Probezeit' } },
    { id: 'gas-a22-08-wochenarbeitszeit', icon: 'Clock', de: 'Wochenarbeitszeit', pos: 'noun', article: 'die', ru: 'рабочих часов в неделю', parts: ['Wochen', 'arbeitszeit'], note: 'Vollzeit — обычно 38–40 часов в неделю.', example: { de: 'Die Wochenarbeitszeit beträgt vierzig Stunden.', ru: 'Рабочая неделя — сорок часов.', cloze: 'Wochenarbeitszeit' } },
    { id: 'gas-a22-08-ueberstunde', icon: 'Clock4', de: 'Überstunde', pos: 'noun', article: 'die', plural: 'Überstunden', ru: 'сверхурочный час', parts: ['Über', 'stunde'], note: 'Überstunden machen — работать сверхурочно. Их записывают и оплачивают или дают отгулы (Freizeitausgleich).', collocation: { de: 'Überstunden machen', ru: 'работать сверхурочно' }, example: { de: 'Im Sommer macht Taras viele Überstunden.', ru: 'Летом Тарас много работает сверхурочно.', cloze: 'Überstunden' } },
    { id: 'gas-a22-08-urlaub', icon: 'Palmtree', de: 'Urlaub', pos: 'noun', article: 'der', plural: 'Urlaube', ru: 'отпуск', note: 'Urlaub nehmen — взять отпуск. По закону минимум 4 недели в год (при 5-дневке — 20 дней).', collocation: { de: 'Urlaub nehmen', ru: 'взять отпуск' }, example: { de: 'Im Januar nimmt Taras zwei Wochen Urlaub.', ru: 'В январе Тарас берёт две недели отпуска.', cloze: 'Urlaub' } },
    { id: 'gas-a22-08-kuendigung', icon: 'FileX', de: 'Kündigung', pos: 'noun', article: 'die', plural: 'Kündigungen', ru: 'увольнение; расторжение договора', note: 'kündigen — уволиться / уволить. Только письменно, не по WhatsApp.', example: { de: 'Eine Kündigung muss schriftlich sein.', ru: 'Увольнение должно быть письменным.', cloze: 'Kündigung' } },
    { id: 'gas-a22-08-kuendigungsfrist', icon: 'CalendarX', de: 'Kündigungsfrist', pos: 'noun', article: 'die', plural: 'Kündigungsfristen', ru: 'срок уведомления об увольнении', parts: ['Kündigungs', 'frist'], note: 'Срок, который нужно соблюдать перед уходом. Указан в договоре.', example: { de: 'Wie lang ist die Kündigungsfrist?', ru: 'Какой срок уведомления об увольнении?', cloze: 'Kündigungsfrist' } },

    { id: 'gas-a22-08-mindestlohn', icon: 'Coins', de: 'Mindestlohn', pos: 'noun', article: 'der', ru: 'минимальная оплата труда', parts: ['Mindest', 'lohn'], note: 'В Германии есть установленный законом минимум за час; он регулярно меняется.', example: { de: 'Niemand darf unter dem Mindestlohn verdienen.', ru: 'Никто не должен получать меньше минимальной оплаты.', cloze: 'Mindestlohn' } },
    { id: 'gas-a22-08-lohnabrechnung', icon: 'Receipt', de: 'Lohnabrechnung', pos: 'noun', article: 'die', plural: 'Lohnabrechnungen', ru: 'расчётный лист (по зарплате)', parts: ['Lohn', 'abrechnung'], note: 'Приходит каждый месяц. Синоним: die Gehaltsabrechnung.', example: { de: 'Die Lohnabrechnung kommt jeden Monat.', ru: 'Расчётный лист приходит каждый месяц.', cloze: 'Lohnabrechnung' } },
    { id: 'gas-a22-08-brutto', icon: 'Banknote', de: 'brutto', pos: 'adv', ru: 'брутто (до вычетов)', note: 'Сумма до налогов и соцвзносов.', example: { de: 'Er verdient zweitausendsechshundert Euro brutto.', ru: 'Он зарабатывает две тысячи шестьсот евро брутто.', cloze: 'brutto' } },
    { id: 'gas-a22-08-netto', icon: 'Wallet', de: 'netto', pos: 'adv', ru: 'нетто (на руки)', note: 'Сумма, которая приходит на счёт.', example: { de: 'Netto bleiben ungefähr tausendneunhundert Euro.', ru: 'На руки остаётся примерно тысяча девятьсот евро.', cloze: 'Netto' } },
    { id: 'gas-a22-08-steuer', icon: 'Landmark', de: 'Steuer', pos: 'noun', article: 'die', plural: 'Steuern', ru: 'налог', note: 'die Lohnsteuer — подоходный налог. die Steuerklasse — налоговый класс.', example: { de: 'Vom Bruttolohn gehen Steuern ab.', ru: 'Из зарплаты брутто вычитаются налоги.', cloze: 'Steuern' } },
    { id: 'gas-a22-08-zuschlag', icon: 'CirclePlus', de: 'Zuschlag', pos: 'noun', article: 'der', plural: 'Zuschläge', ru: 'надбавка', note: 'Надбавки за ночь, воскресенье, праздник — если так в договоре.', example: { de: 'Für Nachtarbeit gibt es einen Zuschlag.', ru: 'За ночную работу есть надбавка.', cloze: 'Zuschlag' } },
    { id: 'gas-a22-08-krankschreibung', icon: 'Stethoscope', de: 'Krankschreibung', pos: 'noun', article: 'die', plural: 'Krankschreibungen', ru: 'больничный лист (от врача)', parts: ['Krank', 'schreibung'], note: 'Заболел — сразу сообщить работодателю. Официально: die Arbeitsunfähigkeitsbescheinigung (AU).', example: { de: 'Der Arzt gibt ihm eine Krankschreibung.', ru: 'Врач выписывает ему больничный.', cloze: 'Krankschreibung' } },
    { id: 'gas-a22-08-betriebsrat', icon: 'Users', de: 'Betriebsrat', pos: 'noun', article: 'der', plural: 'Betriebsräte', ru: 'производственный совет (представители сотрудников)', parts: ['Betriebs', 'rat'], note: 'Есть не на каждом предприятии. Также помогает профсоюз (die Gewerkschaft) или консультации для мигрантов.', example: { de: 'Bei Fragen hilft der Betriebsrat.', ru: 'С вопросами помогает производственный совет.', cloze: 'Betriebsrat' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein neuer Vertrag',
      de: `Taras hat seine Ausbildung als Koch abgeschlossen. Jetzt bekommt er einen neuen Arbeitsvertrag. Bevor er unterschreibt, liest er ihn genau – zusammen mit Oksana, denn manche Wörter sind schwer.

Im Vertrag steht: Die Wochenarbeitszeit beträgt vierzig Stunden. Die Probezeit dauert sechs Monate. Taras hat sechsundzwanzig Tage Urlaub im Jahr. Überstunden werden notiert und mit Freizeit oder Geld ausgeglichen.

Am Ende steht die Kündigungsfrist: vier Wochen. Taras fragt: „Was passiert, wenn ich kündigen will?“ Oksana erklärt: „Die Kündigung muss schriftlich sein, mit Unterschrift. Nicht per WhatsApp!“ Wenn etwas unklar ist, kann man eine Beratungsstelle fragen.`,
      ru: `Тарас закончил обучение на повара. Теперь он получает новый трудовой договор. Прежде чем подписать, он внимательно его читает — вместе с Оксаной, потому что некоторые слова трудные.

В договоре написано: рабочее время — сорок часов в неделю. Испытательный срок — шесть месяцев. У Тараса двадцать шесть дней отпуска в год. Сверхурочные записываются и компенсируются отгулами или деньгами.

В конце указан срок уведомления об увольнении: четыре недели. Тарас спрашивает: «Что будет, если я захочу уволиться?» Оксана объясняет: «Заявление должно быть письменным, с подписью. Не через WhatsApp!» Если что-то непонятно, можно спросить в консультационном центре.`,
      gloss: { taras: 'Тарас (имя)', oksana: 'Оксана (имя)', seine: 'своё', ausbildung: 'профобучение', abgeschlossen: 'закончил', bevor: 'прежде чем', liest: 'читает', ihn: 'его', genau: 'внимательно, точно', zusammen: 'вместе', manche: 'некоторые', wörter: 'слова', schwer: 'трудные', vertrag: 'договор', steht: 'написано', beträgt: 'составляет', vierzig: 'сорок', stunden: 'часов', pro: 'в, за', woche: 'неделя', dauert: 'длится', sechs: 'шесть', monate: 'месяцев', sechsundzwanzig: 'двадцать шесть', tage: 'дней', jahr: 'год', werden: '(werden notiert) записываются', notiert: 'записаны', freizeit: 'свободное время, отгулы', geld: 'деньги', ausgeglichen: 'компенсированы', ende: 'конец', vier: 'четыре', wochen: 'недели', fragt: 'спрашивает', passiert: 'происходит', kündigen: 'уволиться', will: 'хочу', erklärt: 'объясняет', schriftlich: 'письменно', unterschrift: 'подпись', per: 'через, по', whatsapp: 'WhatsApp', unklar: 'непонятно', kann: 'может', man: 'можно (безличн.)', beratungsstelle: 'консультационный центр', wie: 'как', viele: 'много', lange: 'долго', was: 'что', zwanzig: 'двадцать', drei: 'три' },
      questions: [
        { q: 'Wie viele Stunden pro Woche arbeitet Taras?', ru: 'Сколько часов в неделю работает Тарас?', options: ['Vierzig', 'Sechsundzwanzig', 'Sechs'], answer: 'Vierzig' },
        { q: 'Wie lange dauert die Probezeit?', ru: 'Сколько длится испытательный срок?', options: ['Sechs Monate', 'Vier Wochen', 'Ein Jahr'], answer: 'Sechs Monate' },
        { q: 'Wie muss eine Kündigung sein?', ru: 'Каким должно быть заявление об увольнении?', options: ['Schriftlich', 'Per WhatsApp', 'Am Telefon'], answer: 'Schriftlich' },
      ],
      translate: [
        { de: 'Er liest den Vertrag, bevor er unterschreibt.', ru: 'Он читает договор, прежде чем подписать.', wrongRu: ['Он подписывает договор, не читая.', 'Он читает договор после подписания.'] },
        { de: 'Die Probezeit dauert sechs Monate.', ru: 'Испытательный срок длится шесть месяцев.', wrongRu: ['Отпуск длится шесть месяцев.', 'Испытательный срок длится шесть недель.'] },
        { de: 'Die Kündigung muss schriftlich sein.', ru: 'Увольнение должно быть письменным.', wrongRu: ['Увольнение может быть устным.', 'Договор должен быть письменным.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Lohnabrechnung',
      de: `Ende März bekommt Taras seine erste Lohnabrechnung als Koch. Er ist überrascht: Brutto steht da zweitausendsiebenhundert Euro, aber netto bekommt er nur ungefähr zweitausend Euro.

Frau Albers erklärt: „Vom Bruttolohn gehen Steuern und Sozialversicherung ab: Krankenversicherung, Rente, Arbeitslosen- und Pflegeversicherung. Das ist in Deutschland normal.“

Dann sieht Taras eine Zeile mit „Zuschläge“. Im März hat er an zwei Sonntagen und an einem Feiertag gearbeitet. Dafür gibt es extra Geld. Die Überstunden stehen auf seinem Zeitkonto.

Im April wird Taras krank. Er ruft sofort im Restaurant an und geht zum Arzt. Der Arzt gibt ihm eine Krankschreibung, und er schickt sie am selben Tag. So bekommt er trotzdem seinen Lohn. Bei Fragen hilft ihm der Betriebsrat.`,
      ru: `В конце марта Тарас получает свой первый расчётный лист как повар. Он удивлён: брутто там две тысячи семьсот евро, а на руки он получает только около двух тысяч евро.

Госпожа Альберс объясняет: «Из зарплаты брутто вычитаются налоги и социальное страхование: медицинская страховка, пенсия, страхование по безработице и по уходу. В Германии это нормально».

Потом Тарас видит строку «Надбавки». В марте он работал в два воскресенья и в один праздник. За это есть дополнительные деньги. Сверхурочные записаны на его счёт рабочего времени.

В апреле Тарас заболевает. Он сразу звонит в ресторан и идёт к врачу. Врач выписывает ему больничный, и он отправляет его в тот же день. Так он всё равно получает зарплату. С вопросами ему помогает производственный совет.`,
      gloss: { taras: 'Тарас (имя)', albers: 'Альберс (фамилия)', ende: 'конец', märz: 'март', seine: 'свой', erste: 'первый', koch: 'повар', überrascht: 'удивлён', steht: 'написано, стоит', da: 'там', zweitausendsiebenhundert: 'две тысячи семьсот', ungefähr: 'примерно', zweitausend: 'две тысячи', erklärt: 'объясняет', bruttolohn: 'зарплата брутто', gehen: '(gehen ab) вычитаются', ab: '(abgehen) вычитаться', sozialversicherung: 'социальное страхование', krankenversicherung: 'медицинская страховка', rente: 'пенсия', arbeitslosen: 'по безработице (страхование)', pflegeversicherung: 'страхование по уходу', deutschland: 'Германия', normal: 'нормально', sieht: 'видит', zeile: 'строка', zuschläge: 'надбавки', zwei: 'два', sonntagen: 'воскресенья', einem: 'одном', feiertag: 'праздник', gearbeitet: 'работал', dafür: 'за это', extra: 'дополнительно', geld: 'деньги', seinem: 'его', zeitkonto: 'счёт рабочего времени', april: 'апрель', wird: 'становится', krank: 'больной', ruft: '(ruft an) звонит', an: '(anrufen) звонить', sofort: 'сразу', geht: 'идёт', arzt: 'врач', schickt: 'отправляет', selben: 'тот же', trotzdem: 'всё равно', lohn: 'зарплата', fragen: 'вопросы', hilft: 'помогает', ihm: 'ему', wie: 'как', viel: 'много', was: 'что', wer: 'кто', warum: 'почему' },
      questions: [
        { q: 'Wie viel bekommt Taras netto?', ru: 'Сколько Тарас получает на руки?', options: ['Ungefähr zweitausend Euro', 'Zweitausendsiebenhundert Euro', 'Tausend Euro'], answer: 'Ungefähr zweitausend Euro' },
        { q: 'Warum bekommt Taras Zuschläge?', ru: 'Почему Тарас получает надбавки?', options: ['Er hat an Sonntagen und einem Feiertag gearbeitet.', 'Er hat eine Prüfung bestanden.', 'Er war krank.'], answer: 'Er hat an Sonntagen und einem Feiertag gearbeitet.' },
        { q: 'Was macht Taras, als er krank wird?', ru: 'Что делает Тарас, когда заболевает?', options: ['Er ruft sofort an und geht zum Arzt.', 'Er bleibt einfach zu Hause.', 'Er arbeitet trotzdem.'], answer: 'Er ruft sofort an und geht zum Arzt.' },
      ],
      translate: [
        { de: 'Vom Bruttolohn gehen Steuern ab.', ru: 'Из зарплаты брутто вычитаются налоги.', wrongRu: ['К зарплате брутто добавляются налоги.', 'Из зарплаты нетто вычитаются налоги.'] },
        { de: 'Für Feiertage gibt es einen Zuschlag.', ru: 'За праздничные дни есть надбавка.', wrongRu: ['За праздничные дни нет надбавки.', 'За выходные дни есть отпуск.'] },
        { de: 'Er schickt die Krankschreibung am selben Tag.', ru: 'Он отправляет больничный в тот же день.', wrongRu: ['Он отправляет больничный через неделю.', 'Он не отправляет больничный.'] },
      ],
    },
  ],
};
