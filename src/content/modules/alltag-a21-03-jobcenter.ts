import type { Module } from '../types.ts';

// A2.1 alltag 03: job centre and job search — benefits, adviser, applications (lesson 0); full-time, part-time, interview (lesson 1).

export const module: Module = {
  id: 'alltag-a21-03-jobcenter', sphere: 'alltag', level: 'A2.1',
  title: 'Nebenjob und AMS', subtitle: 'Подработка и служба занятости AMS: пособие, консультант, отклики, частичная занятость и мини-подработка, собеседование.',
  words: [
    { id: 'all-a21-03-ams', icon: 'Building2', de: 'AMS', pos: 'noun', article: 'das', ru: 'AMS — служба занятости Австрии', note: 'Полностью: das Arbeitsmarktservice. Помогает искать работу, платит пособие по безработице, оплачивает курсы.', example: { de: 'Morgen habe ich einen Termin beim AMS.', ru: 'Завтра у меня приём в службе занятости.', cloze: 'AMS' } },
    { id: 'all-a21-03-nebenjob', icon: 'Briefcase', de: 'Nebenjob', pos: 'noun', article: 'der', plural: 'Nebenjobs', ru: 'подработка', parts: ['Neben', 'job'], note: 'Студентам из третьих стран в Австрии разрешено работать до 20 часов в неделю.', example: { de: 'Viele Studenten haben einen Nebenjob.', ru: 'У многих студентов есть подработка.', cloze: 'Nebenjob' } },
    { id: 'all-a21-03-arbeitslos', icon: 'UserMinus', de: 'arbeitslos', pos: 'adj', ru: 'безработный', example: { de: 'Ich bin seit drei Monaten arbeitslos.', ru: 'Я безработный уже три месяца.', cloze: 'arbeitslos' } },
    { id: 'all-a21-03-arbeitslosengeld', icon: 'HandCoins', de: 'Arbeitslosengeld', pos: 'noun', article: 'das', ru: 'пособие по безработице', parts: ['Arbeitslosen', 'geld'], note: 'В Австрии его платит AMS, если до этого вы работали и платили взносы.', example: { de: 'Er bekommt Arbeitslosengeld vom AMS.', ru: 'Он получает пособие по безработице от AMS.', cloze: 'Arbeitslosengeld' } },
    { id: 'all-a21-03-berater', icon: 'UserCheck', de: 'Berater', pos: 'noun', article: 'der', plural: 'Berater', ru: 'консультант', note: 'Женщина — die Beraterin.', example: { de: 'Mein Berater beim AMS ist sehr nett.', ru: 'Мой консультант в службе занятости очень приятный.', cloze: 'Berater' } },
    { id: 'all-a21-03-bewerbung', icon: 'Send', de: 'Bewerbung', pos: 'noun', article: 'die', plural: 'Bewerbungen', ru: 'отклик, заявка на работу', example: { de: 'Ich habe schon zehn Bewerbungen geschrieben.', ru: 'Я уже написал десять откликов.', cloze: 'Bewerbungen' } },
    { id: 'all-a21-03-bewerben', icon: 'Send', de: 'bewerben', pos: 'verb', ru: '(sich bewerben) подавать заявку, откликаться', forms: 'er bewirbt sich · hat sich beworben', note: 'sich bewerben um eine Stelle / bei einer Firma.', example: { de: 'Ich bewerbe mich bei einer IT-Firma.', ru: 'Я подаю заявку в IT-фирму.', cloze: 'bewerbe' } },
    { id: 'all-a21-03-lebenslauf', icon: 'FileUser', de: 'Lebenslauf', pos: 'noun', article: 'der', plural: 'Lebensläufe', ru: 'резюме', parts: ['Lebens', 'lauf'], note: 'В Австрии в резюме часто добавляют фото.', example: { de: 'Im Lebenslauf steht meine Berufserfahrung.', ru: 'В резюме указан мой опыт работы.', cloze: 'Lebenslauf' } },

    { id: 'all-a21-03-stelle', icon: 'Briefcase', de: 'Stelle', pos: 'noun', article: 'die', plural: 'Stellen', ru: 'место, вакансия; место (вообще)', example: { de: 'Die Firma hat eine freie Stelle.', ru: 'У фирмы есть вакансия.', cloze: 'Stelle' } },
    { id: 'all-a21-03-vollzeit', icon: 'Clock', de: 'Vollzeit', pos: 'noun', article: 'die', ru: 'полная занятость', parts: ['Voll', 'zeit'], example: { de: 'Ich möchte in Vollzeit arbeiten.', ru: 'Я хочу работать полный день.', cloze: 'Vollzeit' } },
    { id: 'all-a21-03-teilzeit', icon: 'Clock3', de: 'Teilzeit', pos: 'noun', article: 'die', ru: 'частичная занятость', parts: ['Teil', 'zeit'], example: { de: 'Lena arbeitet in Teilzeit in einem Café.', ru: 'Лена работает неполный день в кафе.', cloze: 'Teilzeit' } },
    { id: 'all-a21-03-geringfuegig', icon: 'Coins', de: 'geringfügig', pos: 'adj', ru: 'незначительный; (geringfügig beschäftigt) с минимальной зарплатой', note: 'Geringfügige Beschäftigung — подработка до лимита (около 550 € в месяц); почти без отчислений.', example: { de: 'Am Wochenende arbeitet sie geringfügig.', ru: 'По выходным она работает на минимальной подработке.', cloze: 'geringfügig' } },
    { id: 'all-a21-03-gehalt', icon: 'Banknote', de: 'Gehalt', pos: 'noun', article: 'das', plural: 'Gehälter', ru: 'зарплата, оклад', note: 'brutto — до налогов, netto — после.', example: { de: 'Das Gehalt ist zweitausend Euro brutto.', ru: 'Зарплата — две тысячи евро до вычета налогов.', cloze: 'Gehalt' } },
    { id: 'all-a21-03-vorstellungsgespraech', icon: 'MessagesSquare', de: 'Vorstellungsgespräch', pos: 'noun', article: 'das', plural: 'Vorstellungsgespräche', ru: 'собеседование', parts: ['Vorstellungs', 'gespräch'], example: { de: 'Am Freitag habe ich ein Vorstellungsgespräch.', ru: 'В пятницу у меня собеседование.', cloze: 'Vorstellungsgespräch' } },
    { id: 'all-a21-03-weiterbildung', icon: 'GraduationCap', de: 'Weiterbildung', pos: 'noun', article: 'die', plural: 'Weiterbildungen', ru: 'повышение квалификации', parts: ['Weiter', 'bildung'], example: { de: 'Das AMS bezahlt eine Weiterbildung.', ru: 'AMS оплачивает повышение квалификации.', cloze: 'Weiterbildung' } },
    { id: 'all-a21-03-berufserfahrung', icon: 'Award', de: 'Berufserfahrung', pos: 'noun', article: 'die', ru: 'опыт работы', parts: ['Berufs', 'erfahrung'], example: { de: 'Ich habe zehn Jahre Berufserfahrung.', ru: 'У меня десять лет опыта работы.', cloze: 'Berufserfahrung' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Taras beim AMS',
      de: `Taras arbeitet seit zwei Jahren in Wien als Koch. Im Frühling schließt das Restaurant, und plötzlich ist er arbeitslos. Er meldet sich sofort beim AMS, dem Arbeitsmarktservice.

Seine Beraterin, Frau Hofer, erklärt ihm: „Weil Sie lange gearbeitet haben, bekommen Sie Arbeitslosengeld. Aber Sie müssen aktiv eine neue Stelle suchen.“ Taras soll jeden Monat mindestens fünf Bewerbungen schreiben.

„Ihr Lebenslauf ist zu kurz“, sagt Frau Hofer. „Schreiben Sie auch Ihre Erfahrung aus der Ukraine hinein.“ Dmytro hilft Taras am Abend mit dem Lebenslauf. Er selbst sucht übrigens einen Nebenjob. „Bewirb dich doch auch in einer Küche!“, lacht Taras.`,
      ru: `Тарас уже два года работает в Вене поваром. Весной ресторан закрывается, и он вдруг оказывается безработным. Он сразу встаёт на учёт в AMS — службе занятости.

Его консультант, госпожа Хофер, объясняет: «Поскольку вы долго работали, вы получаете пособие по безработице. Но вы должны активно искать новое место». Тарас должен каждый месяц писать не меньше пяти откликов.

«Ваше резюме слишком короткое, — говорит госпожа Хофер. — Впишите туда и ваш опыт из Украины». Вечером Дмитро помогает Тарасу с резюме. Сам он, кстати, ищет подработку. «Так подай заявку тоже на кухню!» — смеётся Тарас.`,
      gloss: { taras: 'Тарас (имя)', arbeitet: 'работает', seit: 'уже (столько-то)', zwei: 'два', jahren: 'года', wien: 'Вена', koch: 'повар', frühling: 'весна', schließt: 'закрывается', restaurant: 'ресторан', plötzlich: 'вдруг', meldet: '(sich melden) встаёт на учёт', sofort: 'сразу', dem: 'то есть', arbeitsmarktservice: 'служба занятости (Австрия)', seine: 'его', beraterin: 'консультант (женщина)', frau: 'госпожа', hofer: 'Хофер (фамилия)', erklärt: 'объясняет', ihm: 'ему', weil: 'потому что', lange: 'долго', gearbeitet: 'работали', bekommen: 'получаете', aber: 'но', müssen: 'должны', aktiv: 'активно', neue: 'новое', suchen: 'искать', soll: 'должен', jeden: 'каждый', monat: 'месяц', mindestens: 'не меньше', fünf: 'пять', schreiben: 'писать; впишите', ihr: 'ваше', kurz: 'короткий', sagt: 'говорит', auch: 'тоже', ihre: 'ваш', erfahrung: 'опыт', ukraine: 'Украина', hinein: 'туда, внутрь', dmytro: 'Дмитро (имя)', hilft: 'помогает', abend: 'вечер', selbst: 'сам', sucht: 'ищет', übrigens: 'кстати', bewirb: 'подай заявку', dich: 'себя', doch: '(усиление) же, так', küche: 'кухня', lacht: 'смеётся' },
      questions: [
        { q: 'Warum ist Taras arbeitslos?', ru: 'Почему Тарас безработный?', options: ['Das Restaurant schließt.', 'Er ist krank.', 'Er studiert jetzt.'], answer: 'Das Restaurant schließt.' },
        { q: 'Wie viele Bewerbungen soll Taras jeden Monat schreiben?', ru: 'Сколько откликов Тарас должен писать каждый месяц?', options: ['Mindestens fünf', 'Genau zwei', 'Keine'], answer: 'Mindestens fünf' },
        { q: 'Was sucht Dmytro?', ru: 'Что ищет Дмитро?', options: ['Einen Nebenjob', 'Eine Wohnung', 'Einen Koch'], answer: 'Einen Nebenjob' },
      ],
      translate: [
        { de: 'Er meldet sich beim AMS.', ru: 'Он встаёт на учёт в службе занятости.', wrongRu: ['Он увольняется с работы.', 'Он звонит в ресторан.'] },
        { de: 'Sie müssen eine neue Stelle suchen.', ru: 'Вы должны искать новое место.', wrongRu: ['Вы можете не искать работу.', 'Вы нашли новое место.'] },
        { de: 'Ihr Lebenslauf ist zu kurz.', ru: 'Ваше резюме слишком короткое.', wrongRu: ['Ваше резюме слишком длинное.', 'Ваше заявление слишком короткое.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Job im Computergeschäft',
      de: `Dmytro findet eine Anzeige: Ein Computergeschäft in der Mariahilfer Straße sucht eine Aushilfe, geringfügig, acht Stunden pro Woche. Vollzeit kann er nicht arbeiten, er hat ja den Deutschkurs. Aber Teilzeit oder geringfügig geht.

Beim Vorstellungsgespräch fragt der Chef: „Haben Sie Berufserfahrung?“ – „Nicht viel, aber ich repariere seit Jahren Computer für Familie und Freunde.“ Das Gehalt ist nicht hoch, aber die Stelle passt perfekt zum Studium.

Auch Taras hat gute Nachrichten. Das AMS bezahlt ihm eine Weiterbildung: einen Deutschkurs für die Gastronomie. „Mit besserem Deutsch finde ich schneller eine Stelle“, sagt er.`,
      ru: `Дмитро находит объявление: компьютерный магазин на Марияхильфер-штрассе ищет помощника на мини-подработку, восемь часов в неделю. Полный день он работать не может, у него ведь курс немецкого. Но частичная занятость или мини-подработка подходит.

На собеседовании начальник спрашивает: «У вас есть опыт работы?» — «Немного, но я уже много лет чиню компьютеры родным и друзьям». Зарплата невысокая, но место отлично подходит к учёбе.

У Тараса тоже хорошие новости. AMS оплачивает ему повышение квалификации: курс немецкого для гастрономии. «С лучшим немецким я быстрее найду место», — говорит он.`,
      gloss: { deutsch: "немецкий", job: 'работа', computergeschäft: 'компьютерный магазин', dmytro: 'Дмитро (имя)', findet: 'находит', anzeige: 'объявление', mariahilfer: '(Mariahilfer Straße) Марияхильфер-штрассе (улица в Вене)', straße: 'улица', sucht: 'ищет', aushilfe: 'временный помощник', acht: 'восемь', stunden: 'часов', pro: 'в (pro Woche — в неделю)', woche: 'неделя', kann: 'может', arbeiten: 'работать', ja: '(усиление) ведь', deutschkurs: 'курс немецкого', aber: 'но', oder: 'или', geht: 'подходит, можно', fragt: 'спрашивает', chef: 'начальник', viel: 'много', repariere: 'чиню', jahren: 'лет', computer: 'компьютеры', familie: 'семья', freunde: 'друзья', hoch: 'высокий', passt: 'подходит', perfekt: 'отлично', studium: 'учёба', auch: 'тоже', taras: 'Тарас (имя)', gute: 'хорошие', nachrichten: 'новости', bezahlt: 'оплачивает', ihm: 'ему', gastronomie: 'гастрономия, ресторанное дело', besserem: 'лучшим', finde: 'найду', schneller: 'быстрее', sagt: 'говорит' },
      questions: [
        { q: 'Wie viele Stunden pro Woche soll Dmytro arbeiten?', ru: 'Сколько часов в неделю Дмитро должен работать?', options: ['Acht', 'Vierzig', 'Zwanzig'], answer: 'Acht' },
        { q: 'Warum kann Dmytro nicht Vollzeit arbeiten?', ru: 'Почему Дмитро не может работать полный день?', options: ['Er hat den Deutschkurs.', 'Er ist krank.', 'Er hat keine Berufserfahrung.'], answer: 'Er hat den Deutschkurs.' },
        { q: 'Was bezahlt das AMS für Taras?', ru: 'Что AMS оплачивает Тарасу?', options: ['Einen Deutschkurs für die Gastronomie', 'Eine Wohnung', 'Ein Studium'], answer: 'Einen Deutschkurs für die Gastronomie' },
      ],
      translate: [
        { de: 'Haben Sie Berufserfahrung?', ru: 'У вас есть опыт работы?', wrongRu: ['У вас есть резюме?', 'У вас есть высшее образование?'] },
        { de: 'Das Gehalt ist nicht hoch.', ru: 'Зарплата невысокая.', wrongRu: ['Зарплата очень высокая.', 'Аренда невысокая.'] },
        { de: 'Die Stelle passt perfekt zum Studium.', ru: 'Место отлично подходит к учёбе.', wrongRu: ['Место совсем не подходит к учёбе.', 'Учёба отлично подходит к работе.'] },
      ],
    },
  ],
};
