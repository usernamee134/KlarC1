import type { Module } from '../types.ts';
// A2.2 alltag 10: plans for the future — goals, recognition of a diploma, vocational training (lesson 0); starting a business (lesson 1).
export const module: Module = {
  id: 'alltag-a22-10-zukunft', sphere: 'alltag', level: 'A2.2',
  title: 'Pläne für die Zukunft', subtitle: 'Цели и мечты: признание диплома, профобучение, своё дело и первые шаги к нему.',
  words: [
    { id: 'all-a22-10-zukunft', icon: 'Telescope', de: 'Zukunft', pos: 'noun', article: 'die', ru: 'будущее', example: { de: 'Wir haben große Pläne für die Zukunft.', ru: 'У нас большие планы на будущее.', cloze: 'Zukunft' } },
    { id: 'all-a22-10-ziel', icon: 'Target', de: 'Ziel', pos: 'noun', article: 'das', plural: 'Ziele', ru: 'цель', example: { de: 'Mein Ziel ist eine feste Arbeit.', ru: 'Моя цель — постоянная работа.', cloze: 'Ziel' } },
    { id: 'all-a22-10-planen', icon: 'ClipboardList', de: 'planen', pos: 'verb', ru: 'планировать', forms: 'er plant · hat geplant', example: { de: 'Leyla plant ihre Zukunft genau.', ru: 'Лейла тщательно планирует своё будущее.', cloze: 'plant' } },
    { id: 'all-a22-10-traum', icon: 'CloudMoon', de: 'Traum', pos: 'noun', article: 'der', plural: 'Träume', ru: 'мечта; сон', example: { de: 'Ein eigenes Restaurant ist sein Traum.', ru: 'Собственный ресторан — его мечта.', cloze: 'Traum' } },
    { id: 'all-a22-10-abschluss', icon: 'ScrollText', de: 'Abschluss', pos: 'noun', article: 'der', plural: 'Abschlüsse', ru: 'диплом, окончание (учёбы)', example: { de: 'Leyla hat einen Abschluss als Lehrerin.', ru: 'У Лейлы диплом учителя.', cloze: 'Abschluss' } },
    { id: 'all-a22-10-anerkennung', icon: 'Award', de: 'Anerkennung', pos: 'noun', article: 'die', plural: 'Anerkennungen', ru: 'признание (диплома)', note: 'Иностранный диплом в Германии часто нужно официально признать.', example: { de: 'Die Anerkennung von ihrem Abschluss dauert lange.', ru: 'Признание её диплома занимает много времени.', cloze: 'Anerkennung' } },
    { id: 'all-a22-10-anerkennen', icon: 'BadgeCheck', de: 'anerkennen', pos: 'verb', ru: 'признавать (диплом)', forms: 'er erkennt an · hat anerkannt', example: { de: 'Ihr Diplom wurde teilweise anerkannt.', ru: 'Её диплом признали частично.', cloze: 'anerkannt' } },
    { id: 'all-a22-10-ausbildung', icon: 'GraduationCap', de: 'Ausbildung', pos: 'noun', article: 'die', plural: 'Ausbildungen', ru: 'профессиональное обучение', note: 'Ausbildung длится 2–3,5 года: учёба плюс работа на предприятии, с зарплатой.', example: { de: 'Er macht eine Ausbildung als Koch.', ru: 'Он учится на повара.', cloze: 'Ausbildung' } },
    { id: 'all-a22-10-selbststaendig', icon: 'Briefcase', de: 'selbstständig', pos: 'adj', ru: 'самостоятельный; работающий на себя', example: { de: 'Amir möchte selbstständig arbeiten.', ru: 'Амир хочет работать на себя.', cloze: 'selbstständig' } },
    { id: 'all-a22-10-gruenden', icon: 'Rocket', de: 'gründen', pos: 'verb', ru: 'основывать, открывать (фирму)', forms: 'er gründet · hat gegründet', example: { de: 'Er will eine Firma gründen.', ru: 'Он хочет открыть фирму.', cloze: 'gründen' } },
    { id: 'all-a22-10-firma', icon: 'Building', de: 'Firma', pos: 'noun', article: 'die', plural: 'Firmen', ru: 'фирма, компания', example: { de: 'Die Firma hat drei Mitarbeiter.', ru: 'В фирме три сотрудника.', cloze: 'Firma' } },
    { id: 'all-a22-10-geschaeftsidee', icon: 'Lightbulb', de: 'Geschäftsidee', pos: 'noun', article: 'die', plural: 'Geschäftsideen', ru: 'бизнес-идея', parts: ['Geschäfts', 'idee'], example: { de: 'Das ist eine gute Geschäftsidee!', ru: 'Это хорошая бизнес-идея!', cloze: 'Geschäftsidee' } },
    { id: 'all-a22-10-gewerbe', icon: 'Store', de: 'Gewerbe', pos: 'noun', article: 'das', plural: 'Gewerbe', ru: 'предпринимательская деятельность, бизнес', note: 'Gewerbe anmelden — зарегистрировать бизнес в Gewerbeamt.', example: { de: 'Vor dem Start muss man ein Gewerbe anmelden.', ru: 'Перед стартом нужно зарегистрировать бизнес.', cloze: 'Gewerbe' } },
    { id: 'all-a22-10-kredit', icon: 'CreditCard', de: 'Kredit', pos: 'noun', article: 'der', plural: 'Kredite', ru: 'кредит', example: { de: 'Für die Küche braucht er einen Kredit.', ru: 'Для кухни ему нужен кредит.', cloze: 'Kredit' } },
    { id: 'all-a22-10-erfolg', icon: 'Trophy', de: 'Erfolg', pos: 'noun', article: 'der', plural: 'Erfolge', ru: 'успех', example: { de: 'Viel Erfolg mit deinem Projekt!', ru: 'Успехов с твоим проектом!', cloze: 'Erfolg' } },
    { id: 'all-a22-10-langfristig', icon: 'CalendarClock', de: 'langfristig', pos: 'adj', ru: 'долгосрочный, в долгосрочной перспективе', parts: ['lang', 'fristig'], example: { de: 'Langfristig wollen wir in Leipzig bleiben.', ru: 'В долгосрочной перспективе мы хотим остаться в Лейпциге.', cloze: 'Langfristig' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Leylas Ziel',
      de: `In Syrien war Leyla Lehrerin für Mathematik. Ihr Ziel ist klar: Sie möchte auch in Deutschland wieder unterrichten. Aber dafür braucht sie die Anerkennung von ihrem Abschluss.
Leyla geht zu einer Beratungsstelle. Die Beraterin erklärt: „Sie schicken Ihre Zeugnisse mit Übersetzung an die zuständige Stelle. Das dauert ein paar Monate.“ Nach vier Monaten kommt die Antwort: Der Abschluss ist nur teilweise anerkannt. Leyla braucht noch Deutsch auf C1 und ein Jahr Praktikum an einer Schule.
Leyla ist zuerst traurig. Dann plant sie: Zuerst macht sie den Deutschkurs, dann das Praktikum. „Langfristig schaffe ich das“, sagt sie. Bis dahin arbeitet sie als Helferin in einer Kita.`,
      ru: `В Сирии Лейла была учительницей математики. Её цель ясна: она хочет снова преподавать и в Германии. Но для этого ей нужно признание диплома.
Лейла идёт в консультационный центр. Консультант объясняет: «Отправьте ваши аттестаты с переводом в соответствующую инстанцию. Это займёт несколько месяцев». Через четыре месяца приходит ответ: диплом признан только частично. Лейле ещё нужен немецкий уровня C1 и год практики в школе.
Сначала Лейла грустит. Потом она составляет план: сначала языковой курс, потом практика. «В долгосрочной перспективе я справлюсь», — говорит она. А пока она работает помощницей в детском саду.`,
      gloss: { übersetzung: 'перевод', traurig: 'грустный', zuständige: 'соответствующая, ответственная', teilweise: 'частично', schaffe: '(schaffe das) справлюсь', helferin: 'помощница', köchin: 'повар (женщина)', syrien: 'Сирия', leyla: 'Лейла (имя)', mathematik: 'математика', klar: 'ясные, понятные', deutschland: 'Германия', unterrichten: 'преподавать', dafür: 'для этого', beraterin: 'консультант (женщина)', paar: 'пара (ein paar = несколько)', monaten: 'месяцев', deutsch: 'немецкий язык', c: 'C (уровень языка C1)', praktikum: 'практика, стажировка', dahin: '(bis dahin) до тех пор', ärztin: 'врач (женщина)',},
      questions: [
        { q: 'Was war Leyla in Syrien?', ru: 'Кем Лейла была в Сирии?', options: ['Lehrerin', 'Ärztin', 'Köchin'], answer: 'Lehrerin' },
        { q: 'Was sagt die Antwort?', ru: 'Что сказано в ответе?', options: ['Der Abschluss ist teilweise anerkannt', 'Der Abschluss ist voll anerkannt', 'Der Abschluss ist nicht gültig'], answer: 'Der Abschluss ist teilweise anerkannt' },
        { q: 'Wo arbeitet Leyla bis dahin?', ru: 'Где Лейла пока работает?', options: ['In einer Kita', 'In einer Schule', 'Im Supermarkt'], answer: 'In einer Kita' },
      ],
      translate: [
        { de: 'Mein Ziel ist klar.', ru: 'Моя цель ясна.', wrongRu: ['Мой план сложный.', 'У меня нет цели.'] },
        { de: 'Der Abschluss ist teilweise anerkannt.', ru: 'Диплом признан частично.', wrongRu: ['Диплом не признан.', 'Диплом признан полностью.'] },
        { de: 'Langfristig schaffe ich das.', ru: 'В долгосрочной перспективе я справлюсь.', wrongRu: ['Я сразу всё сделаю.', 'Я никогда не справлюсь.'] },
      ],
    },
    {
      lesson: 1, title: 'Amirs Traum',
      de: `Amir hat einen Traum: Er möchte eine kleine Firma gründen. Seine Geschäftsidee ist ein Catering mit syrischem Essen für Feste und Büros. Bei der Feier im Sportverein waren alle von seinem Essen begeistert.
Dmytro ist selbstständig und gibt ihm Tipps: „Zuerst brauchst du einen Plan. Wie viel kostet alles? Wie viel kannst du verkaufen? Dann musst du ein Gewerbe anmelden und mit dem Finanzamt sprechen.“
Für eine professionelle Küche braucht Amir einen Kredit. Bei der Handelskammer gibt es eine kostenlose Gründungsberatung. Amir macht einen Termin. Der Berater findet die Idee gut. Amir ist nervös, aber auch glücklich. Leyla sagt: „Viel Erfolg! Ich glaube an dich.“`,
      ru: `У Амира есть мечта: он хочет открыть маленькую фирму. Его бизнес-идея — кейтеринг сирийской еды для праздников и офисов. На празднике в спортивном клубе все были в восторге от его еды.
Дмитрий работает на себя и даёт ему советы: «Сначала тебе нужен план. Сколько всё стоит? Сколько ты сможешь продать? Потом нужно зарегистрировать бизнес и поговорить с налоговой».
Для профессиональной кухни Амиру нужен кредит. В торговой палате есть бесплатная консультация для начинающих предпринимателей. Амир записывается. Консультанту идея нравится. Амир нервничает, но и счастлив. Лейла говорит: «Удачи! Я в тебя верю».`,
      gloss: { catering: 'кейтеринг', syrischem: 'сирийской', büros: 'офисы', professionelle: 'профессиональная', handelskammer: 'торговая палата', gründungsberatung: 'консультация для начинающих предпринимателей', glücklich: 'счастливый', taxi: 'такси', amir: 'Амир (имя)', begeistert: 'в восторге', dmytro: 'Дмитро (имя)', plan: 'расписание, план', kostenlose: 'бесплатное', leyla: 'Лейла (имя)', amirs: 'Амира (чей?)', auto: 'машина',},
      questions: [
        { q: 'Was ist Amirs Geschäftsidee?', ru: 'Какая бизнес-идея у Амира?', options: ['Ein Catering mit syrischem Essen', 'Ein Fitnessstudio', 'Ein Taxi'], answer: 'Ein Catering mit syrischem Essen' },
        { q: 'Was muss Amir anmelden?', ru: 'Что Амиру нужно зарегистрировать?', options: ['Ein Gewerbe', 'Ein Auto', 'Einen Verein'], answer: 'Ein Gewerbe' },
        { q: 'Wofür braucht Amir einen Kredit?', ru: 'Для чего Амиру нужен кредит?', options: ['Für eine professionelle Küche', 'Für ein Auto', 'Für eine Reise'], answer: 'Für eine professionelle Küche' },
      ],
      translate: [
        { de: 'Er möchte eine Firma gründen.', ru: 'Он хочет открыть фирму.', wrongRu: ['Он хочет закрыть фирму.', 'Он хочет работать в фирме.'] },
        { de: 'Das ist eine gute Geschäftsidee.', ru: 'Это хорошая бизнес-идея.', wrongRu: ['Это плохая идея.', 'Это хороший ресторан.'] },
        { de: 'Viel Erfolg mit deiner Firma!', ru: 'Удачи с твоей фирмой!', wrongRu: ['Поздравляю с днём рождения!', 'Береги себя!'] },
      ],
    },
  ],
};
