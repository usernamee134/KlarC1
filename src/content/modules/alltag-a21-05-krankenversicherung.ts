import type { Module } from '../types.ts';

// A2.1 alltag 05: health insurance — statutory/private, contribution, co-payment (lesson 0); specialists, dentist, vaccinations, check-ups (lesson 1).

export const module: Module = {
  id: 'alltag-a21-05-krankenversicherung', sphere: 'alltag', level: 'A2.1',
  title: 'Die Krankenversicherung', subtitle: 'Медицинская страховка: государственная и частная, взносы, доплаты, специалисты, прививки и профилактика.',
  words: [
    { id: 'all-a21-05-krankenversicherung', icon: 'ShieldPlus', de: 'Krankenversicherung', pos: 'noun', article: 'die', plural: 'Krankenversicherungen', ru: 'медицинская страховка', parts: ['Kranken', 'versicherung'], note: 'В Австрии медстраховка обязательна; без неё не продлят студенческое разрешение.', example: { de: 'In Österreich ist eine Krankenversicherung Pflicht.', ru: 'В Австрии медицинская страховка обязательна.', cloze: 'Krankenversicherung' } },
    { id: 'all-a21-05-krankenkasse', icon: 'Building2', de: 'Krankenkasse', pos: 'noun', article: 'die', plural: 'Krankenkassen', ru: 'больничная касса (страховщик)', parts: ['Kranken', 'kasse'], note: 'Самая большая в Австрии — ÖGK (Österreichische Gesundheitskasse). В разговоре просто: die Kasse.', example: { de: 'Bei welcher Krankenkasse sind Sie?', ru: 'В какой больничной кассе вы застрахованы?', cloze: 'Krankenkasse' } },
    { id: 'all-a21-05-versichert', icon: 'ShieldCheck', de: 'versichert', pos: 'adj', ru: 'застрахованный', note: 'mitversichert — застрахован вместе с родителем или супругом.', example: { de: 'Das Baby ist bei Olha mitversichert.', ru: 'Малышка застрахована вместе с Ольгой.', cloze: 'versichert' } },
    { id: 'all-a21-05-gesetzlich', icon: 'Scale', de: 'gesetzlich', pos: 'adj', ru: 'законный, государственный (о страховке)', note: 'В Австрии все работающие застрахованы gesetzlich; частная страховка — обычно дополнительная.', example: { de: 'Die meisten Menschen sind gesetzlich versichert.', ru: 'Большинство людей застрахованы в государственной системе.', cloze: 'gesetzlich' } },
    { id: 'all-a21-05-privat', icon: 'Lock', de: 'privat', pos: 'adj', ru: 'частный, личный', example: { de: 'Eine private Zusatzversicherung ist teuer.', ru: 'Частная дополнительная страховка дорогая.', cloze: 'privat' } },
    { id: 'all-a21-05-beitrag', icon: 'Percent', de: 'Beitrag', pos: 'noun', article: 'der', plural: 'Beiträge', ru: 'взнос', note: 'Взнос делят работник и работодатель.', example: { de: 'Den Beitrag zahlt man direkt vom Gehalt.', ru: 'Взнос платится прямо из зарплаты.', cloze: 'Beitrag' } },
    { id: 'all-a21-05-selbstbehalt', icon: 'Wallet', de: 'Selbstbehalt', pos: 'noun', article: 'der', plural: 'Selbstbehalte', ru: 'доля расходов, которую платит пациент (австр.)', parts: ['Selbst', 'behalt'], note: 'Например, Rezeptgebühr за лекарство по рецепту. В Германии — die Zuzahlung.', example: { de: 'Beim Wahlarzt haben Sie einen hohen Selbstbehalt.', ru: 'У частного врача вы сами платите большую часть.', cloze: 'Selbstbehalt' } },
    { id: 'all-a21-05-wahlarzt', icon: 'Stethoscope', de: 'Wahlarzt', pos: 'noun', article: 'der', plural: 'Wahlärzte', ru: 'частный врач без договора с кассой (австр.)', parts: ['Wahl', 'arzt'], note: 'Платите сами, касса возвращает часть (обычно около 80 % от своего тарифа). Женщина — die Wahlärztin.', example: { de: 'Der Wahlarzt hat schneller einen Termin frei.', ru: 'У частного врача быстрее есть свободная запись.', cloze: 'Wahlarzt' } },

    { id: 'all-a21-05-facharzt', icon: 'Stethoscope', de: 'Facharzt', pos: 'noun', article: 'der', plural: 'Fachärzte', ru: 'врач-специалист', parts: ['Fach', 'arzt'], example: { de: 'Beim Facharzt wartet man oft lange.', ru: 'К специалисту часто долго ждать.', cloze: 'Facharzt' } },
    { id: 'all-a21-05-zahnarzt', icon: 'Smile', de: 'Zahnarzt', pos: 'noun', article: 'der', plural: 'Zahnärzte', ru: 'стоматолог', parts: ['Zahn', 'arzt'], note: 'Женщина — die Zahnärztin.', example: { de: 'Zweimal im Jahr gehe ich zum Zahnarzt.', ru: 'Два раза в год я хожу к стоматологу.', cloze: 'Zahnarzt' } },
    { id: 'all-a21-05-kinderarzt', icon: 'Baby', de: 'Kinderarzt', pos: 'noun', article: 'der', plural: 'Kinderärzte', ru: 'педиатр', parts: ['Kinder', 'arzt'], example: { de: 'Der Kinderarzt untersucht Sofia.', ru: 'Педиатр осматривает Софию.', cloze: 'Kinderarzt' } },
    { id: 'all-a21-05-impfung', icon: 'Syringe', de: 'Impfung', pos: 'noun', article: 'die', plural: 'Impfungen', ru: 'прививка', note: 'der Impfpass — прививочный сертификат.', example: { de: 'Die Impfung gegen Masern ist wichtig.', ru: 'Прививка от кори важна.', cloze: 'Impfung' } },
    { id: 'all-a21-05-impfen', icon: 'Syringe', de: 'impfen', pos: 'verb', ru: 'делать прививку', forms: 'er impft · hat geimpft', example: { de: 'Ist Ihr Kind schon geimpft?', ru: 'Ваш ребёнок уже привит?', cloze: 'geimpft' } },
    { id: 'all-a21-05-vorsorge', icon: 'HeartPulse', de: 'Vorsorge', pos: 'noun', article: 'die', ru: 'профилактика, профилактический осмотр', note: 'Vorsorgeuntersuchung — бесплатный ежегодный осмотр для взрослых в Австрии; для детей — Mutter-Kind-Pass (Eltern-Kind-Pass).', example: { de: 'Die Vorsorge bezahlt die Krankenkasse.', ru: 'Профилактику оплачивает больничная касса.', cloze: 'Vorsorge' } },
    { id: 'all-a21-05-kassenarzt', icon: 'BadgeCheck', de: 'Kassenarzt', pos: 'noun', article: 'der', plural: 'Kassenärzte', ru: 'врач, работающий по договору с больничной кассой', parts: ['Kassen', 'arzt'], note: 'С e-card — бесплатно, но очереди длиннее. Женщина — die Kassenärztin.', example: { de: 'Beim Kassenarzt zahlen Sie nichts.', ru: 'У врача по страховке вы ничего не платите.', cloze: 'Kassenarzt' } },
    { id: 'all-a21-05-pflicht', icon: 'ClipboardCheck', de: 'Pflicht', pos: 'noun', article: 'die', plural: 'Pflichten', ru: 'обязанность', example: { de: 'Die Schule ist in Österreich Pflicht.', ru: 'Школа в Австрии обязательна.', cloze: 'Pflicht' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Versichert bei der ÖGK',
      de: `Für die Aufenthaltsbewilligung braucht Dmytro eine Krankenversicherung. In Österreich ist sie Pflicht. Die meisten Menschen sind gesetzlich versichert, oft bei der ÖGK, der größten Krankenkasse.

Studenten können sich dort selbst versichern. Der Beitrag ist ungefähr fünfundsiebzig Euro im Monat. „Ist das nicht teuer?“, fragt Dmytro. „Eine private Versicherung ist viel teurer“, sagt Lena.

Lena erklärt ihm auch den Unterschied zwischen Kassenarzt und Wahlarzt. „Beim Kassenarzt zeigst du die e-card und zahlst nichts. Beim Wahlarzt bekommst du schneller einen Termin, aber du bezahlst zuerst selbst. Die Kasse gibt dir nur einen Teil zurück. Der Selbstbehalt ist hoch.“`,
      ru: `Для разрешения на пребывание Дмитро нужна медицинская страховка. В Австрии она обязательна. Большинство людей застрахованы в государственной системе, часто в ÖGK — крупнейшей больничной кассе.

Студенты могут застраховаться там сами. Взнос — примерно семьдесят пять евро в месяц. «Разве это не дорого?» — спрашивает Дмитро. «Частная страховка гораздо дороже», — говорит Лена.

Лена объясняет ему и разницу между врачом по страховке и частным врачом. «У врача по страховке ты показываешь e-card и ничего не платишь. У частного врача запись дают быстрее, но сначала ты платишь сам. Касса возвращает тебе только часть. Доля, которую платишь сам, высокая».`,
      gloss: { private: "частная", vorteil: "преимущество", gratis: "бесплатно", ögk: 'ÖGK — Австрийская больничная касса', aufenthaltsbewilligung: 'разрешение на пребывание', braucht: 'нужна', dmytro: 'Дмитро (имя)', österreich: 'Австрия', sie: 'она', meisten: 'большинство', menschen: 'людей', oft: 'часто', der: '(der größten) крупнейшей', größten: 'крупнейшей', studenten: 'студенты', können: 'могут', dort: 'там', selbst: 'сам(и)', versichern: 'застраховаться', ungefähr: 'примерно', fünfundsiebzig: 'семьдесят пять', monat: 'месяц', teuer: 'дорого', fragt: 'спрашивает', versicherung: 'страховка', viel: 'гораздо', teurer: 'дороже', sagt: 'говорит', lena: 'Лена (имя)', erklärt: 'объясняет', ihm: 'ему', auch: 'и, также', unterschied: 'разница', zwischen: 'между', zeigst: 'показываешь', zahlst: 'платишь', nichts: 'ничего', bekommst: 'получаешь', schneller: 'быстрее', termin: 'запись', aber: 'но', bezahlst: 'платишь', zuerst: 'сначала', kasse: 'касса (больничная)', gibt: '(gibt zurück) возвращает', dir: 'тебе', nur: 'только', teil: 'часть', zurück: '(zurückgeben) возвращать', hoch: 'высокий' },
      questions: [
        { q: 'Warum braucht Dmytro eine Krankenversicherung?', ru: 'Зачем Дмитро медицинская страховка?', options: ['Für die Aufenthaltsbewilligung', 'Für den Nebenjob', 'Für die Bank'], answer: 'Für die Aufenthaltsbewilligung' },
        { q: 'Wie hoch ist der Beitrag ungefähr?', ru: 'Каков примерно взнос?', options: ['Fünfundsiebzig Euro im Monat', 'Fünf Euro im Monat', 'Tausend Euro im Jahr'], answer: 'Fünfundsiebzig Euro im Monat' },
        { q: 'Was ist ein Vorteil vom Wahlarzt?', ru: 'В чём плюс частного врача?', options: ['Man bekommt schneller einen Termin.', 'Er ist gratis.', 'Man braucht keine e-card.'], answer: 'Man bekommt schneller einen Termin.' },
      ],
      translate: [
        { de: 'In Österreich ist die Krankenversicherung Pflicht.', ru: 'В Австрии медицинская страховка обязательна.', wrongRu: ['В Австрии медицинская страховка необязательна.', 'В Австрии страховка бесплатная.'] },
        { de: 'Der Beitrag ist ungefähr fünfundsiebzig Euro.', ru: 'Взнос — примерно семьдесят пять евро.', wrongRu: ['Взнос — ровно семьдесят пять евро в год.', 'Доплата — примерно семьдесят пять евро.'] },
        { de: 'Beim Kassenarzt zahlst du nichts.', ru: 'У врача по страховке ты ничего не платишь.', wrongRu: ['У частного врача ты ничего не платишь.', 'У врача по страховке ты платишь много.'] },
      ],
    },
    {
      lesson: 1, title: 'Zecken, Zähne und Vorsorge',
      de: `Im Frühling will Dmytro mit Anna im Wienerwald wandern. Lena warnt: „In Österreich gibt es viele Zecken. Bist du gegen FSME geimpft?“ Dmytro hat keine Impfung. Er lässt sich beim Hausarzt impfen; für die Impfung bezahlt er nur einen Teil.

Dann hat er Zahnschmerzen. Beim Zahnarzt mit Kassenvertrag wartet er drei Wochen auf einen Termin. Für ein Problem mit den Augen braucht er einen Facharzt.

Olha erzählt am Telefon: „Sofia war heute beim Kinderarzt. Alle Untersuchungen im Eltern-Kind-Pass sind Pflicht.“ Und die Vorsorge für Erwachsene? „Einmal im Jahr kannst du gratis zur Vorsorgeuntersuchung gehen“, sagt Lena.`,
      ru: `Весной Дмитро хочет пойти с Анной в поход по Венскому лесу. Лена предупреждает: «В Австрии много клещей. У тебя есть прививка от клещевого энцефалита?» Прививки у Дмитро нет. Он делает её у семейного врача; за прививку он платит только часть.

Потом у него болит зуб. У стоматолога с договором с кассой он ждёт записи три недели. С проблемой глаз ему нужен врач-специалист.

Ольга рассказывает по телефону: «Сегодня Софья была у педиатра. Все осмотры по детской медкнижке (Eltern-Kind-Pass) обязательны». А профилактика для взрослых? «Раз в год можно бесплатно пройти профилактический осмотр», — говорит Лена.`,
      gloss: { 'eltern-kind-pass': "детская медкнижка (Австрия)", wogegen: "против чего", lassen: "(sich impfen lassen) сделать себе прививку", grippe: "грипп", masern: "корь", zecken: 'клещи', zähne: 'зубы', frühling: 'весна', will: 'хочет', dmytro: 'Дмитро (имя)', anna: 'Анна (имя)', wienerwald: 'Венский лес', wandern: 'ходить в поход', lena: 'Лена (имя)', warnt: 'предупреждает', österreich: 'Австрия', gibt: '(es gibt) есть', viele: 'много', bist: 'ты (есть)', gegen: 'от, против', fsme: 'FSME — клещевой энцефалит', keine: 'никакой, нет', lässt: '(sich impfen lassen) делать себе прививку', hausarzt: 'семейный врач', bezahlt: 'платит', nur: 'только', teil: 'часть', dann: 'потом', zahnschmerzen: 'зубная боль', kassenvertrag: 'договор с больничной кассой', wartet: 'ждёт', drei: 'три', wochen: 'недели', termin: 'запись', problem: 'проблема', augen: 'глаза', braucht: 'нужен', olha: 'Ольга (имя)', erzählt: 'рассказывает', telefon: 'телефон', sofia: 'София (имя)', war: 'была', heute: 'сегодня', alle: 'все', untersuchungen: 'осмотры', eltern: 'родители (Eltern-Kind-Pass — детская медкнижка)', kind: 'ребёнок', pass: 'паспорт, книжка', erwachsene: 'взрослые', einmal: 'один раз', jahr: 'год', kannst: 'можешь', gratis: 'бесплатно', vorsorgeuntersuchung: 'профилактический осмотр', gehen: 'пойти', sagt: 'говорит' },
      questions: [
        { q: 'Wogegen soll sich Dmytro impfen lassen?', ru: 'Против чего Дмитро должен сделать прививку?', options: ['Gegen FSME', 'Gegen Grippe', 'Gegen Masern'], answer: 'Gegen FSME' },
        { q: 'Wie lange wartet Dmytro auf einen Termin beim Zahnarzt?', ru: 'Сколько Дмитро ждёт записи к стоматологу?', options: ['Drei Wochen', 'Drei Tage', 'Drei Monate'], answer: 'Drei Wochen' },
        { q: 'Wie oft kann man gratis zur Vorsorgeuntersuchung gehen?', ru: 'Как часто можно бесплатно пройти профилактический осмотр?', options: ['Einmal im Jahr', 'Jeden Monat', 'Nie'], answer: 'Einmal im Jahr' },
      ],
      translate: [
        { de: 'Bist du gegen FSME geimpft?', ru: 'У тебя есть прививка от клещевого энцефалита?', wrongRu: ['Тебя укусил клещ?', 'Ты болел энцефалитом?'] },
        { de: 'Er braucht einen Facharzt.', ru: 'Ему нужен врач-специалист.', wrongRu: ['Ему нужен стоматолог.', 'Ему не нужен врач.'] },
        { de: 'Die Untersuchungen sind Pflicht.', ru: 'Осмотры обязательны.', wrongRu: ['Осмотры бесплатны.', 'Осмотры необязательны.'] },
      ],
    },
  ],
};
