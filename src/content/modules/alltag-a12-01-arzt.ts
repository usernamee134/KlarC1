import type { Module } from '../types.ts';

// A1.2 alltag 01: at the doctor's — practice, appointment, waiting room (lesson 0); symptoms, sick note, get well (lesson 1).

export const module: Module = {
  id: 'alltag-a12-01-arzt', sphere: 'alltag', level: 'A1.2',
  title: 'Beim Arzt', subtitle: 'У врача: записаться, приёмные часы, симптомы и больничный.',
  words: [
    { id: 'all-a12-01-ordination', icon: 'Stethoscope', de: 'Ordination', pos: 'noun', article: 'die', plural: 'Ordinationen', ru: 'кабинет врача, частная практика (австр.)', note: 'В Германии — die Arztpraxis. Ordinationszeiten — часы приёма.', example: { de: 'Die Ordination ist im ersten Stock.', ru: 'Кабинет врача на втором этаже.', cloze: 'Ordination' } },
    { id: 'all-a12-01-hausarzt', icon: 'Stethoscope', de: 'Hausarzt', pos: 'noun', article: 'der', plural: 'Hausärzte', ru: 'семейный врач, терапевт', parts: ['Haus', 'arzt'], note: 'Женщина — die Hausärztin. Сначала идут к нему, потом по направлению к специалисту.', example: { de: 'Ich suche einen Hausarzt.', ru: 'Я ищу семейного врача.', cloze: 'Hausarzt' } },
    { id: 'all-a12-01-sprechstunde', icon: 'Clock', de: 'Sprechstunde', pos: 'noun', article: 'die', plural: 'Sprechstunden', ru: 'приёмные часы', parts: ['Sprech', 'stunde'], example: { de: 'Die Sprechstunde ist von acht bis zwölf.', ru: 'Приём с восьми до двенадцати.', cloze: 'Sprechstunde' } },
    { id: 'all-a12-01-wartezimmer', icon: 'Armchair', de: 'Wartezimmer', pos: 'noun', article: 'das', plural: 'Wartezimmer', ru: 'приёмная, комната ожидания', parts: ['Warte', 'zimmer'], example: { de: 'Bitte nehmen Sie im Wartezimmer Platz.', ru: 'Пожалуйста, присядьте в приёмной.', cloze: 'Wartezimmer' } },
    { id: 'all-a12-01-krank', icon: 'Frown', de: 'krank', pos: 'adj', ru: 'больной', example: { de: 'Mein Mitbewohner ist krank.', ru: 'Мой сосед по квартире болен.', cloze: 'krank' } },
    { id: 'all-a12-01-e-card', icon: 'CreditCard', de: 'e-card', pos: 'noun', article: 'die', plural: 'e-cards', ru: 'e-card, карта медицинского страхования (Австрия)', note: 'Её показывают у каждого врача. В Германии — die Versichertenkarte.', example: { de: 'Ihre e-card, bitte.', ru: 'Вашу e-card, пожалуйста.', cloze: 'e-card' } },
    { id: 'all-a12-01-rezept', icon: 'FileText', de: 'Rezept', pos: 'noun', article: 'das', plural: 'Rezepte', ru: 'рецепт', example: { de: 'Der Arzt gibt mir ein Rezept.', ru: 'Врач даёт мне рецепт.', cloze: 'Rezept' } },
    { id: 'all-a12-01-krankmeldung', icon: 'FileHeart', de: 'Krankmeldung', pos: 'noun', article: 'die', plural: 'Krankmeldungen', ru: 'больничный лист', parts: ['Krank', 'meldung'], note: 'Официально: Arbeitsunfähigkeitsbescheinigung (AU). Работодателю — с 4-го дня болезни, часто раньше.', example: { de: 'Ich brauche eine Krankmeldung für die Arbeit.', ru: 'Мне нужен больничный для работы.', cloze: 'Krankmeldung' } },

    { id: 'all-a12-01-fieber', icon: 'Thermometer', de: 'Fieber', pos: 'noun', article: 'das', ru: 'жар, температура', example: { de: 'Lena hat seit gestern Fieber.', ru: 'У Лены со вчерашнего дня температура.', cloze: 'Fieber' } },
    { id: 'all-a12-01-husten', icon: 'Wind', de: 'Husten', pos: 'noun', article: 'der', ru: 'кашель', example: { de: 'Der Husten ist nachts schlimm.', ru: 'Ночью кашель сильный.', cloze: 'Husten' } },
    { id: 'all-a12-01-schmerz', icon: 'Zap', de: 'Schmerz', pos: 'noun', article: 'der', plural: 'Schmerzen', ru: 'боль', example: { de: 'Ich habe Schmerzen im Bauch.', ru: 'У меня болит живот.', cloze: 'Schmerzen' } },
    { id: 'all-a12-01-wehtun', icon: 'Zap', de: 'wehtun', pos: 'verb', ru: 'болеть (о части тела)', forms: 'es tut weh · hat wehgetan', note: 'Mir tut der Kopf weh. — У меня болит голова.', example: { de: 'Mir tut der Hals weh.', ru: 'У меня болит горло.', cloze: 'tut' } },
    { id: 'all-a12-01-kopfschmerzen', icon: 'Brain', de: 'Kopfschmerzen', pos: 'noun', article: 'die', pluralOnly: true, ru: 'головная боль', parts: ['Kopf', 'schmerzen'], example: { de: 'Ich habe starke Kopfschmerzen.', ru: 'У меня сильно болит голова.', cloze: 'Kopfschmerzen' } },
    { id: 'all-a12-01-halsschmerzen', icon: 'Thermometer', de: 'Halsschmerzen', pos: 'noun', article: 'die', pluralOnly: true, ru: 'боль в горле', parts: ['Hals', 'schmerzen'], example: { de: 'Sie hat Halsschmerzen und Husten.', ru: 'У неё болит горло и кашель.', cloze: 'Halsschmerzen' } },
    { id: 'all-a12-01-untersuchen', icon: 'ScanSearch', de: 'untersuchen', pos: 'verb', ru: 'обследовать, осматривать', forms: 'er untersucht · hat untersucht', example: { de: 'Die Ärztin untersucht das Kind.', ru: 'Врач осматривает ребёнка.', cloze: 'untersucht' } },
    { id: 'all-a12-01-gute-besserung', icon: 'HeartPulse', de: 'Gute Besserung!', pos: 'phrase', ru: 'Выздоравливайте!', example: { de: 'Gute Besserung, Lena!', ru: 'Выздоравливай, Лена!', cloze: 'Gute Besserung' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Dmytro ist krank',
      de: `Am Montag fühlt sich Dmytro schlecht. Er ist krank und kann nicht in den Deutschkurs gehen. Lena sagt: „Ruf beim Hausarzt an! Unsere Hausärztin, Frau Doktor Huber, hat ihre Ordination gleich in der Quellenstraße.“

Die Sprechstunde beginnt um acht Uhr. Dmytro ruft an und bekommt einen Termin um zehn. In der Ordination zeigt er seine e-card. Dann wartet er im Wartezimmer. Es ist voll, alle husten.

Am Ende bekommt er ein Rezept für Tabletten. Für den Deutschkurs braucht er eine Krankmeldung. „Kein Problem“, sagt die Ärztin, „die schreibe ich Ihnen.“`,
      ru: `В понедельник Дмитро плохо себя чувствует. Он болен и не может пойти на курс немецкого. Лена говорит: «Позвони семейному врачу! У нашей врача, доктора Хубер, кабинет прямо на Квелленштрассе».

Приём начинается в восемь часов. Дмитро звонит и получает запись на десять. В кабинете он показывает свою e-card. Потом он ждёт в приёмной. Там полно людей, все кашляют.

В конце он получает рецепт на таблетки. Для курса немецкого ему нужна справка о болезни. «Без проблем, — говорит врач, — я вам её выпишу».`,
      gloss: { dmytro: 'Дмитро (имя)', montag: 'понедельник', fühlt: '(fühlt sich) чувствует себя', schlecht: 'плохо', kann: 'может', deutschkurs: 'курс немецкого', lena: 'Лена (имя)', ruf: '(ruf an) позвони', an: '(anrufen) звонить', unsere: 'наша', hausärztin: 'семейный врач (женщина)', doktor: 'доктор', huber: 'Хубер (фамилия)', gleich: 'прямо, совсем рядом', quellenstraße: 'Квелленштрассе (улица в Вене)', beginnt: 'начинается', acht: 'восемь', ruft: '(ruft an) звонит', bekommt: 'получает', termin: 'запись, приём', zehn: 'десять', zeigt: 'показывает', seine: 'свою', dann: 'потом', wartet: 'ждёт', voll: 'полный', alle: 'все', husten: 'кашляют', ende: 'конец', tabletten: 'таблетки', kein: 'никакой (kein Problem — без проблем)', problem: 'проблема', ärztin: 'врач (женщина)', schreibe: 'выпишу, напишу', ihnen: 'вам' },
      questions: [
        { q: 'Warum geht Dmytro nicht in den Deutschkurs?', ru: 'Почему Дмитро не идёт на курс немецкого?', options: ['Er ist krank.', 'Er hat keine Zeit.', 'Der Kurs fällt aus.'], answer: 'Er ist krank.' },
        { q: 'Was zeigt Dmytro in der Ordination?', ru: 'Что Дмитро показывает в кабинете врача?', options: ['Seine e-card', 'Seinen Reisepass', 'Ein Rezept'], answer: 'Seine e-card' },
        { q: 'Wofür braucht Dmytro eine Krankmeldung?', ru: 'Для чего Дмитро нужна справка о болезни?', options: ['Für den Deutschkurs', 'Für die Arbeit', 'Für die Apotheke'], answer: 'Für den Deutschkurs' },
      ],
      translate: [
        { de: 'Er ist krank.', ru: 'Он болен.', wrongRu: ['Он здоров.', 'Она больна.'] },
        { de: 'Ihre e-card, bitte.', ru: 'Вашу e-card, пожалуйста.', wrongRu: ['Ваш паспорт, пожалуйста.', 'Ваш рецепт, пожалуйста.'] },
        { de: 'Er wartet im Wartezimmer.', ru: 'Он ждёт в приёмной.', wrongRu: ['Он ждёт на улице.', 'Он сидит в кабинете врача.'] },
      ],
    },
    {
      lesson: 1, title: 'Bei Frau Doktor Huber',
      de: `„Was fehlt Ihnen?“, fragt Frau Doktor Huber. – „Ich habe seit zwei Tagen Fieber und Husten. Und ich habe Kopfschmerzen.“

„Tut Ihnen der Hals weh?“ – „Ja, ich habe starke Halsschmerzen. Und manchmal habe ich Schmerzen in der Brust, wenn ich huste.“

Die Ärztin untersucht ihn. „Das ist eine Grippe. Trinken Sie viel Tee und bleiben Sie eine Woche zu Hause.“ Beim Gehen sagt sie: „Gute Besserung, Herr Bondarenko!“`,
      ru: `«На что жалуетесь?» — спрашивает доктор Хубер. — «У меня уже два дня температура и кашель. И у меня болит голова».

«Горло у вас болит?» — «Да, у меня сильно болит горло. И иногда у меня боль в груди, когда я кашляю».

Врач осматривает его. «Это грипп. Пейте много чая и оставайтесь неделю дома». На прощание она говорит: «Выздоравливайте, господин Бондаренко!»`,
      gloss: { dmytro: "Дмитро (имя)", bauch: "живот", bein: "нога", frau: 'госпожа', doktor: 'доктор', huber: 'Хубер (фамилия)', fehlt: '(was fehlt Ihnen?) на что жалуетесь?', ihnen: 'вам', fragt: 'спрашивает', seit: 'уже (столько-то)', zwei: 'два', tagen: 'дней', tut: '(tut weh) болит', hals: 'горло', weh: '(wehtun) болеть', starke: 'сильные', manchmal: 'иногда', brust: 'грудь', wenn: 'когда', huste: 'кашляю', ärztin: 'врач (женщина)', ihn: 'его', grippe: 'грипп', trinken: 'пейте', viel: 'много', tee: 'чай', bleiben: 'оставайтесь', woche: 'неделя', hause: '(zu Hause) дома', gehen: '(beim Gehen) уходя, на прощание', herr: 'господин', bondarenko: 'Бондаренко (фамилия)' },
      questions: [
        { q: 'Seit wann hat Dmytro Fieber?', ru: 'Как давно у Дмитро температура?', options: ['Seit zwei Tagen', 'Seit einer Woche', 'Seit heute'], answer: 'Seit zwei Tagen' },
        { q: 'Was tut Dmytro weh?', ru: 'Что болит у Дмитро?', options: ['Der Hals', 'Der Bauch', 'Das Bein'], answer: 'Der Hals' },
        { q: 'Was soll Dmytro machen?', ru: 'Что должен делать Дмитро?', options: ['Viel Tee trinken und zu Hause bleiben', 'In den Kurs gehen', 'Sport machen'], answer: 'Viel Tee trinken und zu Hause bleiben' },
      ],
      translate: [
        { de: 'Ich habe Fieber und Husten.', ru: 'У меня температура и кашель.', wrongRu: ['У меня насморк и кашель.', 'У него температура и кашель.'] },
        { de: 'Tut Ihnen der Hals weh?', ru: 'У вас болит горло?', wrongRu: ['У вас болит голова?', 'У вас болит живот?'] },
        { de: 'Bleiben Sie eine Woche zu Hause.', ru: 'Оставайтесь неделю дома.', wrongRu: ['Оставайтесь два дня дома.', 'Приходите через неделю.'] },
      ],
    },
  ],
};
