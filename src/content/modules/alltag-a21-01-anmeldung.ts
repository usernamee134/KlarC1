import type { Module } from '../types.ts';

// A2.1 alltag 01: registering an address — Bürgeramt, deadline, landlord confirmation (lesson 0); documents, forms, copies (lesson 1).

export const module: Module = {
  id: 'alltag-a21-01-anmeldung', sphere: 'alltag', level: 'A2.1',
  title: 'Der Meldezettel', subtitle: 'Регистрация по месту жительства в Вене: срок три дня, Meldezettel, районная администрация, документы и копии.',
  words: [
    { id: 'all-a21-01-bezirksamt', icon: 'Landmark', de: 'Bezirksamt', pos: 'noun', article: 'das', plural: 'Bezirksämter', ru: 'районная администрация (в Вене — магистрат района)', parts: ['Bezirks', 'amt'], note: 'Регистрацию в Вене делают в Meldeservice любого магистратского районного управления (Magistratisches Bezirksamt).', example: { de: 'Das Bezirksamt ist gleich neben der U-Bahn.', ru: 'Районная администрация прямо возле метро.', cloze: 'Bezirksamt' } },
    { id: 'all-a21-01-anmeldung', icon: 'ClipboardCheck', de: 'Anmeldung', pos: 'noun', article: 'die', plural: 'Anmeldungen', ru: 'регистрация (по месту жительства)', example: { de: 'Ohne Anmeldung bekommen Sie kein Konto.', ru: 'Без регистрации вам не откроют счёт.', cloze: 'Anmeldung' } },
    { id: 'all-a21-01-anmelden', icon: 'LogIn', de: 'anmelden', pos: 'verb', ru: 'регистрировать; (sich anmelden) регистрироваться', forms: 'er meldet an · hat angemeldet', example: { de: 'Ich muss mich in Wien anmelden.', ru: 'Мне нужно зарегистрироваться в Вене.', cloze: 'anmelden' } },
    { id: 'all-a21-01-frist', icon: 'Hourglass', de: 'Frist', pos: 'noun', article: 'die', plural: 'Fristen', ru: 'срок', note: 'В Австрии зарегистрироваться нужно в течение трёх дней после заселения.', example: { de: 'Die Frist ist drei Tage nach dem Einzug.', ru: 'Срок — три дня после заселения.', cloze: 'Frist' } },
    { id: 'all-a21-01-meldezettel', icon: 'FileCheck', de: 'Meldezettel', pos: 'noun', article: 'der', plural: 'Meldezettel', ru: 'бланк регистрации по месту жительства (Австрия)', parts: ['Melde', 'zettel'], note: 'Его подписывает и тот, кто вас поселил (Unterkunftgeber). В разговоре Meldezettel называют и саму справку о регистрации.', example: { de: 'Den Meldezettel muss auch der Vermieter unterschreiben.', ru: 'Бланк регистрации должен подписать и арендодатель.', cloze: 'Meldezettel' } },
    { id: 'all-a21-01-meldebestaetigung', icon: 'BadgeCheck', de: 'Meldebestätigung', pos: 'noun', article: 'die', plural: 'Meldebestätigungen', ru: 'справка о регистрации (Австрия)', parts: ['Melde', 'bestätigung'], note: 'Нужна для банка, университета, MA 35. В Германии — die Meldebescheinigung.', example: { de: 'Nach der Anmeldung bekommen Sie die Meldebestätigung.', ru: 'После регистрации вы получите справку о регистрации.', cloze: 'Meldebestätigung' } },
    { id: 'all-a21-01-wartenummer', icon: 'Ticket', de: 'Wartenummer', pos: 'noun', article: 'die', plural: 'Wartenummern', ru: 'номер очереди', parts: ['Warte', 'nummer'], example: { de: 'Ziehen Sie bitte eine Wartenummer.', ru: 'Возьмите, пожалуйста, номер очереди.', cloze: 'Wartenummer' } },
    { id: 'all-a21-01-vereinbaren', icon: 'CalendarCheck', de: 'vereinbaren', pos: 'verb', ru: 'договариваться (о встрече)', forms: 'er vereinbart · hat vereinbart', note: 'einen Termin vereinbaren — записаться на приём.', example: { de: 'Den Termin kann man online vereinbaren.', ru: 'Записаться на приём можно онлайн.', cloze: 'vereinbaren' } },

    { id: 'all-a21-01-ausweis', icon: 'IdCard', de: 'Ausweis', pos: 'noun', article: 'der', plural: 'Ausweise', ru: 'удостоверение личности', note: 'der Personalausweis — ID-карта граждан ЕС; иностранцам обычно нужен загранпаспорт.', example: { de: 'Bitte zeigen Sie Ihren Ausweis.', ru: 'Покажите, пожалуйста, ваше удостоверение.', cloze: 'Ausweis' } },
    { id: 'all-a21-01-reisepass', icon: 'BookUser', de: 'Reisepass', pos: 'noun', article: 'der', plural: 'Reisepässe', ru: 'заграничный паспорт', parts: ['Reise', 'pass'], example: { de: 'Mein Reisepass ist noch gültig.', ru: 'Мой загранпаспорт ещё действителен.', cloze: 'Reisepass' } },
    { id: 'all-a21-01-formular', icon: 'FileText', de: 'Formular', pos: 'noun', article: 'das', plural: 'Formulare', ru: 'анкета, бланк', example: { de: 'Das Formular finden Sie auch online.', ru: 'Бланк есть и в интернете.', cloze: 'Formular' } },
    { id: 'all-a21-01-ausfuellen', icon: 'PenLine', de: 'ausfüllen', pos: 'verb', ru: 'заполнять', forms: 'er füllt aus · hat ausgefüllt', example: { de: 'Füllen Sie bitte das Formular aus.', ru: 'Заполните, пожалуйста, анкету.', cloze: 'Füllen' } },
    { id: 'all-a21-01-unterschreiben', icon: 'Signature', de: 'unterschreiben', pos: 'verb', ru: 'подписывать', forms: 'er unterschreibt · hat unterschrieben', example: { de: 'Sie müssen hier unten unterschreiben.', ru: 'Вы должны подписать здесь внизу.', cloze: 'unterschreiben' } },
    { id: 'all-a21-01-kopie', icon: 'Copy', de: 'Kopie', pos: 'noun', article: 'die', plural: 'Kopien', ru: 'копия', example: { de: 'Bringen Sie bitte eine Kopie mit.', ru: 'Принесите, пожалуйста, копию.', cloze: 'Kopie' } },
    { id: 'all-a21-01-original', icon: 'FileBadge', de: 'Original', pos: 'noun', article: 'das', plural: 'Originale', ru: 'оригинал', example: { de: 'Wir brauchen das Original und eine Kopie.', ru: 'Нам нужен оригинал и копия.', cloze: 'Original' } },
    { id: 'all-a21-01-sozialversicherungsnummer', icon: 'Hash', de: 'Sozialversicherungsnummer', pos: 'noun', article: 'die', plural: 'Sozialversicherungsnummern', ru: 'номер социального страхования (Австрия)', parts: ['Sozialversicherungs', 'nummer'], note: 'Десять цифр, напечатан на e-card. Нужен работодателю и врачу.', example: { de: 'Ihre Sozialversicherungsnummer steht auf der e-card.', ru: 'Ваш номер социального страхования указан на e-card.', cloze: 'Sozialversicherungsnummer' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Drei Tage Zeit',
      de: `Am ersten Tag in der WG sagt Lena: „Du musst dich in Wien anmelden, und zwar innerhalb von drei Tagen. Das ist die Frist in Österreich.“

Dmytro lädt den Meldezettel von der Website der Stadt herunter. Lena ist die Hauptmieterin, deshalb unterschreibt sie als Unterkunftgeberin. Online kann man einen Termin vereinbaren, aber der nächste freie Termin ist erst in zwei Wochen. „Geh einfach ohne Termin hin“, sagt Lena. „Du ziehst eine Wartenummer und wartest ein bisschen.“

Am nächsten Morgen fährt Dmytro zum Bezirksamt in Favoriten. Nach vierzig Minuten ist seine Nummer dran. Die Anmeldung dauert nur fünf Minuten, und er bekommt sofort die Meldebestätigung.`,
      ru: `В первый день в квартире Лена говорит: «Тебе нужно зарегистрироваться в Вене, причём в течение трёх дней. Такой срок в Австрии».

Дмитро скачивает бланк регистрации с сайта города. Лена — основной арендатор, поэтому она подписывает как та, кто его поселила. Онлайн можно записаться на приём, но ближайшая свободная запись только через две недели. «Просто иди без записи, — говорит Лена. — Берёшь номер очереди и немного ждёшь».

На следующее утро Дмитро едет в районную администрацию Фаворитена. Через сорок минут подходит его очередь. Регистрация занимает всего пять минут, и он сразу получает справку о регистрации.`,
      gloss: { novak: "Новак (фамилия)", anna: "Анна (имя)", drei: 'три', tage: 'дня', zeit: 'время', ersten: 'первый', tag: 'день', wg: 'WG — квартира, которую снимают вместе', lena: 'Лена (имя)', musst: 'должен', dich: 'себя (sich anmelden)', wien: 'Вена', zwar: '(und zwar) причём', innerhalb: 'в течение', tagen: 'дней', österreich: 'Австрия', dmytro: 'Дмитро (имя)', lädt: '(lädt herunter) скачивает', website: 'сайт', stadt: 'город', herunter: '(herunterladen) скачивать', hauptmieterin: 'основной арендатор (женщина)', deshalb: 'поэтому', unterkunftgeberin: 'та, кто предоставляет жильё', online: 'онлайн', kann: 'можно', man: '(безличное) можно', termin: 'запись на приём', nächste: 'ближайший', freie: 'свободный', erst: 'только', zwei: 'две', wochen: 'недели', geh: 'иди', einfach: 'просто', ohne: 'без', hin: 'туда', ziehst: 'тянешь, берёшь (номер)', wartest: 'ждёшь', bisschen: '(ein bisschen) немного', nächsten: 'следующий', morgen: 'утро', fährt: 'едет', favoriten: 'Фаворитен (10-й район Вены)', vierzig: 'сорок', minuten: 'минут', seine: 'его', nummer: 'номер', dran: '(ist dran) подходит очередь', dauert: 'длится', nur: 'только', fünf: 'пять', bekommt: 'получает', sofort: 'сразу' },
      questions: [
        { q: 'Wie lange ist die Frist für die Anmeldung in Österreich?', ru: 'Какой срок для регистрации в Австрии?', options: ['Drei Tage', 'Zwei Wochen', 'Einen Monat'], answer: 'Drei Tage' },
        { q: 'Wer unterschreibt den Meldezettel als Unterkunftgeberin?', ru: 'Кто подписывает бланк как предоставившая жильё?', options: ['Lena', 'Frau Novak', 'Anna'], answer: 'Lena' },
        { q: 'Wann bekommt Dmytro die Meldebestätigung?', ru: 'Когда Дмитро получает справку о регистрации?', options: ['Sofort', 'In zwei Wochen', 'Per Post'], answer: 'Sofort' },
      ],
      translate: [
        { de: 'Du musst dich innerhalb von drei Tagen anmelden.', ru: 'Тебе нужно зарегистрироваться в течение трёх дней.', wrongRu: ['Тебе нужно зарегистрироваться через три дня.', 'Тебе не нужно регистрироваться.'] },
        { de: 'Der nächste freie Termin ist erst in zwei Wochen.', ru: 'Ближайшая свободная запись только через две недели.', wrongRu: ['Ближайшая свободная запись уже завтра.', 'Свободных записей нет.'] },
        { de: 'Du ziehst eine Wartenummer.', ru: 'Ты берёшь номер очереди.', wrongRu: ['Ты записываешься онлайн.', 'Ты заполняешь бланк.'] },
      ],
    },
    {
      lesson: 1, title: 'Am Schalter',
      de: `Die Beamtin am Schalter nimmt den Meldezettel. „Haben Sie das Formular vollständig ausgefüllt?“ – „Ich glaube schon.“ – „Hier fehlt Ihre Staatsangehörigkeit. Und hier unten müssen Sie noch unterschreiben.“

„Haben Sie einen Ausweis?“ Dmytro hat nur eine Kopie von seinem Reisepass dabei. „Eine Kopie reicht leider nicht, ich brauche das Original.“ Zum Glück hat er den Pass im Rucksack.

Zum Schluss sagt die Beamtin: „Für die Uni und die Bank brauchen Sie die Meldebestätigung. Wenn Sie später arbeiten, brauchen Sie auch eine Sozialversicherungsnummer. Die bekommen Sie von der Krankenversicherung.“`,
      ru: `Служащая за окошком берёт бланк регистрации. «Вы полностью заполнили бланк?» — «Думаю, да». — «Здесь не указано ваше гражданство. И вот здесь внизу вам ещё нужно подписать».

«У вас есть удостоверение личности?» У Дмитро с собой только копия загранпаспорта. «Копии, к сожалению, недостаточно, мне нужен оригинал». К счастью, паспорт у него в рюкзаке.

Под конец служащая говорит: «Для университета и банка вам нужна справка о регистрации. Если вы потом будете работать, вам понадобится и номер социального страхования. Его вы получите в больничной кассе».`,
      gloss: { schalter: 'окошко, стойка', beamtin: 'служащая, чиновница', nimmt: 'берёт', vollständig: 'полностью', glaube: '(ich glaube schon) думаю, да', schon: 'уже; (ich glaube schon) думаю, да', fehlt: 'не хватает, нет', staatsangehörigkeit: 'гражданство', unten: 'внизу', müssen: 'должны', noch: 'ещё', dmytro: 'Дмитро (имя)', nur: 'только', seinem: 'своего', dabei: 'с собой', reicht: 'достаточно', leider: 'к сожалению', brauche: 'нужен (мне)', glück: '(zum Glück) к счастью', pass: 'паспорт', rucksack: 'рюкзак', schluss: '(zum Schluss) под конец', uni: 'университет', bank: 'банк', brauchen: 'нужен', wenn: 'если', später: 'позже', arbeiten: 'работать', bekommen: 'получите', krankenversicherung: 'медицинская страховка, больничная касса' },
      questions: [
        { q: 'Was fehlt auf dem Formular?', ru: 'Чего не хватает в бланке?', options: ['Die Staatsangehörigkeit', 'Die Adresse', 'Das Passfoto'], answer: 'Die Staatsangehörigkeit' },
        { q: 'Warum reicht die Kopie nicht?', ru: 'Почему копии недостаточно?', options: ['Die Beamtin braucht das Original.', 'Die Kopie ist alt.', 'Die Kopie ist zu klein.'], answer: 'Die Beamtin braucht das Original.' },
        { q: 'Woher bekommt man die Sozialversicherungsnummer?', ru: 'Откуда получают номер социального страхования?', options: ['Von der Krankenversicherung', 'Vom Bezirksamt', 'Von der Uni'], answer: 'Von der Krankenversicherung' },
      ],
      translate: [
        { de: 'Haben Sie das Formular ausgefüllt?', ru: 'Вы заполнили бланк?', wrongRu: ['Вы подписали бланк?', 'Вы взяли бланк?'] },
        { de: 'Eine Kopie reicht leider nicht.', ru: 'Копии, к сожалению, недостаточно.', wrongRu: ['Копии, к счастью, достаточно.', 'Оригинала, к сожалению, недостаточно.'] },
        { de: 'Hier unten müssen Sie unterschreiben.', ru: 'Вот здесь внизу вам нужно подписать.', wrongRu: ['Вот здесь вверху вам нужно подписать.', 'Здесь вам не нужно подписывать.'] },
      ],
    },
  ],
};
