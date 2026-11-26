import type { Module } from '../types.ts';

// A2.2 gastro 04: online reviews — reading a bad review (lesson 0); answering factually, praise and improvement (lesson 1).

export const module: Module = {
  id: 'gastro-a22-04-bewertungen', sphere: 'gastro', level: 'A2.2',
  title: 'Online-Bewertungen', subtitle: 'Звёзды, отзывы, критика: прочитать отзыв в интернете и вежливо ответить.',
  words: [
    { id: 'gas-a22-04-bewertung', icon: 'MessageSquareText', de: 'Bewertung', pos: 'noun', article: 'die', plural: 'Bewertungen', ru: 'отзыв, оценка', note: 'eine Bewertung schreiben — написать отзыв.', collocation: { de: 'eine Bewertung schreiben', ru: 'написать отзыв' }, example: { de: 'Wir haben eine neue Bewertung bekommen.', ru: 'Мы получили новый отзыв.', cloze: 'Bewertung' } },
    { id: 'gas-a22-04-bewerten', icon: 'ThumbsUp', de: 'bewerten', pos: 'verb', ru: 'оценивать', forms: 'er bewertet · hat bewertet', example: { de: 'Die Gäste bewerten das Hotel im Internet.', ru: 'Гости оценивают отель в интернете.', cloze: 'bewerten' } },
    { id: 'gas-a22-04-stern', icon: 'Star', de: 'Stern', pos: 'noun', article: 'der', plural: 'Sterne', ru: 'звезда', note: 'ein Hotel mit vier Sternen — четырёхзвёздочный отель.', example: { de: 'Der Gast hat nur einen Stern gegeben.', ru: 'Гость поставил только одну звезду.', cloze: 'Stern' } },
    { id: 'gas-a22-04-kommentar', icon: 'MessageCircle', de: 'Kommentar', pos: 'noun', article: 'der', plural: 'Kommentare', ru: 'комментарий', example: { de: 'Unter dem Foto steht ein langer Kommentar.', ru: 'Под фото длинный комментарий.', cloze: 'Kommentar' } },
    { id: 'gas-a22-04-kritik', icon: 'MessageSquareWarning', de: 'Kritik', pos: 'noun', article: 'die', ru: 'критика', note: 'Kritik ernst nehmen — серьёзно относиться к критике.', collocation: { de: 'Kritik üben', ru: 'критиковать' }, example: { de: 'Wir danken Ihnen für Ihre Kritik.', ru: 'Благодарим вас за критику.', cloze: 'Kritik' } },
    { id: 'gas-a22-04-lob', icon: 'Award', de: 'Lob', pos: 'noun', article: 'das', ru: 'похвала', note: 'loben — хвалить.', example: { de: 'Über das Lob freut sich das ganze Team.', ru: 'Похвале радуется вся команда.', cloze: 'Lob' } },
    { id: 'gas-a22-04-positiv', icon: 'CirclePlus', de: 'positiv', pos: 'adj', ru: 'положительный', example: { de: 'Die meisten Bewertungen sind positiv.', ru: 'Большинство отзывов положительные.', cloze: 'positiv' } },
    { id: 'gas-a22-04-negativ', icon: 'CircleMinus', de: 'negativ', pos: 'adj', ru: 'отрицательный', example: { de: 'Eine negative Bewertung ist kein Weltuntergang.', ru: 'Отрицательный отзыв — это не конец света.', cloze: 'negative' } },

    { id: 'gas-a22-04-ruf', icon: 'Megaphone', de: 'Ruf', pos: 'noun', article: 'der', ru: 'репутация', note: 'einen guten Ruf haben — иметь хорошую репутацию.', collocation: { de: 'einen guten Ruf haben', ru: 'иметь хорошую репутацию' }, example: { de: 'Das Hotel hat einen guten Ruf.', ru: 'У отеля хорошая репутация.', cloze: 'Ruf' } },
    { id: 'gas-a22-04-veroeffentlichen', icon: 'Send', de: 'veröffentlichen', pos: 'verb', ru: 'публиковать', forms: 'er veröffentlicht · hat veröffentlicht', example: { de: 'Frau Albers veröffentlicht eine Antwort.', ru: 'Госпожа Альберс публикует ответ.', cloze: 'veröffentlicht' } },
    { id: 'gas-a22-04-sachlich', icon: 'Scale', de: 'sachlich', pos: 'adj', ru: 'по существу, деловой, без эмоций', note: 'Отвечать на критику нужно sachlich und freundlich.', example: { de: 'Die Antwort muss sachlich bleiben.', ru: 'Ответ должен оставаться деловым.', cloze: 'sachlich' } },
    { id: 'gas-a22-04-erfahrung', icon: 'BookOpen', de: 'Erfahrung', pos: 'noun', article: 'die', plural: 'Erfahrungen', ru: 'опыт; впечатление', note: 'Gäste teilen ihre Erfahrungen — гости делятся впечатлениями.', example: { de: 'Es tut uns leid, dass Sie diese Erfahrung gemacht haben.', ru: 'Нам жаль, что у вас остались такие впечатления.', cloze: 'Erfahrung' } },
    { id: 'gas-a22-04-empfehlenswert', icon: 'ThumbsUp', de: 'empfehlenswert', pos: 'adj', ru: 'стоящий, рекомендуемый', note: 'Sehr empfehlenswert! — Очень рекомендую!', example: { de: 'Das Frühstück ist sehr empfehlenswert.', ru: 'Завтрак очень рекомендую.', cloze: 'empfehlenswert' } },
    { id: 'gas-a22-04-plattform', icon: 'Globe', de: 'Plattform', pos: 'noun', article: 'die', plural: 'Plattformen', ru: 'платформа, сайт', note: 'Bewertungsplattformen: Google, Tripadvisor, Booking.', example: { de: 'Auf welcher Plattform steht die Bewertung?', ru: 'На какой платформе этот отзыв?', cloze: 'Plattform' } },
    { id: 'gas-a22-04-ehrlich', icon: 'BadgeCheck', de: 'ehrlich', pos: 'adj', ru: 'честный, честно', example: { de: 'Ehrlich gesagt, hat der Gast recht.', ru: 'Честно говоря, гость прав.', cloze: 'Ehrlich' } },
    { id: 'gas-a22-04-verbessern', icon: 'TrendingUp', de: 'verbessern', pos: 'verb', ru: 'улучшать', forms: 'er verbessert · hat verbessert', note: 'sich verbessern — улучшаться.', example: { de: 'Wir wollen unseren Service verbessern.', ru: 'Мы хотим улучшить наш сервис.', cloze: 'verbessern' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Stern',
      de: `Am Montagmorgen liest Frau Albers die neuen Bewertungen. Die meisten sind positiv: „Super Fischgerichte, freundliches Personal, sehr empfehlenswert!“ Ein Gast lobt besonders Oksana.

Aber eine Bewertung ist negativ. Ein Gast hat nur einen Stern gegeben und schreibt: „Das Essen war kalt, die Kellnerin war unfreundlich und das Zimmer war laut. Nie wieder!“

Frau Albers ist zuerst sauer. Dann ruft sie das Team zusammen. Ehrlich gesagt: Am Samstag waren zwei Kollegen krank, und alle hatten zu viel Stress. „Auf dieser Plattform lesen jeden Tag Hunderte Menschen“, sagt sie. „Unser Ruf ist wichtig. Wir müssen antworten, aber sachlich.“`,
      ru: `В понедельник утром госпожа Альберс читает новые отзывы. Большинство положительные: «Отличные рыбные блюда, приветливый персонал, очень рекомендую!» Один гость особенно хвалит Оксану.

Но один отзыв отрицательный. Гость поставил только одну звезду и пишет: «Еда была холодной, официантка была неприветливой, а в номере было шумно. Больше никогда!»

Сначала госпожа Альберс злится. Потом она собирает команду. Честно говоря, в субботу двое коллег были больны, и у всех было слишком много стресса. «Эту платформу каждый день читают сотни людей, — говорит она. — Наша репутация важна. Мы должны ответить, но по существу».`,
      gloss: { kritisiert: 'критикует', super: 'супер, отличный', samstag: 'суббота', albers: 'Альберс (фамилия)', oksana: 'Оксана (имя)', montagmorgen: 'утро понедельника', liest: 'читает', meisten: 'большинство', fischgerichte: 'рыбные блюда', freundliches: 'приветливый', personal: 'персонал', lobt: 'хвалит', besonders: 'особенно', gegeben: 'дал, поставил', schreibt: 'пишет', kalt: 'холодный', kellnerin: 'официантка', unfreundlich: 'неприветливый', laut: 'шумный, громкий', nie: 'никогда', wieder: 'снова', zuerst: 'сначала', sauer: 'злой, сердитый', ruft: '(ruft zusammen) собирает', zusammen: 'вместе; (zusammenrufen) созывать', team: 'команда', gesagt: 'сказано; (ehrlich gesagt) честно говоря', zwei: 'два', kollegen: 'коллеги', krank: 'больной', alle: 'все', stress: 'стресс', dieser: 'этой', hunderte: 'сотни', menschen: 'люди', unser: 'наш', wichtig: 'важный', antworten: 'отвечать' },
      questions: [
        { q: 'Wie sind die meisten Bewertungen?', ru: 'Какие большинство отзывов?', options: ['Positiv', 'Negativ', 'Sachlich'], answer: 'Positiv' },
        { q: 'Was kritisiert der Gast nicht?', ru: 'Что гость не критикует?', options: ['Den Preis', 'Das Essen', 'Das Zimmer'], answer: 'Den Preis' },
        { q: 'Warum gab es am Samstag Probleme?', ru: 'Почему в субботу были проблемы?', options: ['Zwei Kollegen waren krank.', 'Die Küche war geschlossen.', 'Frau Albers war im Urlaub.'], answer: 'Zwei Kollegen waren krank.' },
      ],
      translate: [
        { de: 'Die meisten Bewertungen sind positiv.', ru: 'Большинство отзывов положительные.', wrongRu: ['Большинство отзывов отрицательные.', 'Все отзывы положительные.'] },
        { de: 'Der Gast hat nur einen Stern gegeben.', ru: 'Гость поставил только одну звезду.', wrongRu: ['Гость поставил пять звёзд.', 'Гость не написал отзыв.'] },
        { de: 'Unser Ruf ist wichtig.', ru: 'Наша репутация важна.', wrongRu: ['Наша кухня важна.', 'Наша репутация неважна.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Antwort',
      de: `Oksana hilft Frau Albers, eine Antwort zu schreiben. Sie wollen nicht streiten und keine Ausreden suchen.

„Sehr geehrter Gast, vielen Dank für Ihre ehrliche Kritik. Es tut uns sehr leid, dass Sie am Samstag diese Erfahrung gemacht haben. An diesem Abend hatten wir leider zu wenig Personal. Das ist keine Entschuldigung, aber eine Erklärung. Wir haben mit dem Team gesprochen und wollen unseren Service verbessern. Gern laden wir Sie zu einem Abendessen ein. Herzliche Grüße, Birgit Albers.“

Frau Albers veröffentlicht die Antwort. Eine Woche später kommt der Gast wieder. Danach ändert er seine Bewertung: vier Sterne. In seinem neuen Kommentar steht: „Sie nehmen Kritik ernst. Das ist selten!“`,
      ru: `Оксана помогает госпоже Альберс написать ответ. Они не хотят спорить и искать оправдания.

«Уважаемый гость, большое спасибо за вашу честную критику. Нам очень жаль, что у вас остались такие впечатления от субботы. В тот вечер у нас, к сожалению, было слишком мало персонала. Это не оправдание, а объяснение. Мы поговорили с командой и хотим улучшить наш сервис. Будем рады пригласить вас на ужин. С сердечным приветом, Биргит Альберс».

Госпожа Альберс публикует ответ. Через неделю гость приходит снова. После этого он меняет свой отзыв: четыре звезды. В новом комментарии написано: «Вы серьёзно относитесь к критике. Это редкость!»`,
      gloss: { ehrliche: 'честную', samstag: 'суббота', oksana: 'Оксана (имя)', albers: 'Альберс (фамилия)', birgit: 'Биргит (имя)', hilft: 'помогает', antwort: 'ответ', schreiben: 'писать', wollen: 'хотят', streiten: 'спорить', ausreden: 'отговорки, оправдания', suchen: 'искать', geehrter: 'уважаемый', dank: '(vielen Dank) спасибо', tut: '(es tut uns leid) нам жаль', leid: '(es tut … leid) жаль', diesem: 'этом, том', abend: 'вечер', wenig: 'мало', personal: 'персонал', entschuldigung: 'оправдание, извинение', erklärung: 'объяснение', team: 'команда', gesprochen: 'поговорили', unseren: 'наш', service: 'сервис', laden: '(laden … ein) приглашаем', abendessen: 'ужин', ein: '(einladen) приглашать; один', herzliche: 'сердечные', grüße: 'приветы', woche: 'неделя', später: 'позже, спустя', danach: 'после этого', ändert: 'меняет', seine: 'свой', vier: 'четыре', seinem: 'его, своём', neuen: 'новом', steht: 'написано', nehmen: '(ernst nehmen) принимать всерьёз', ernst: 'серьёзно', selten: 'редкость, редко' },
      questions: [
        { q: 'Was wollen Oksana und Frau Albers nicht?', ru: 'Чего не хотят Оксана и госпожа Альберс?', options: ['Streiten', 'Antworten', 'Den Gast einladen'], answer: 'Streiten' },
        { q: 'Was war das Problem am Samstag?', ru: 'Какая была проблема в субботу?', options: ['Zu wenig Personal', 'Zu viele Gäste im Hotel', 'Kein Strom'], answer: 'Zu wenig Personal' },
        { q: 'Wie viele Sterne gibt der Gast am Ende?', ru: 'Сколько звёзд гость ставит в конце?', options: ['Vier', 'Einen', 'Fünf'], answer: 'Vier' },
      ],
      translate: [
        { de: 'Vielen Dank für Ihre ehrliche Kritik.', ru: 'Большое спасибо за вашу честную критику.', wrongRu: ['Большое спасибо за вашу похвалу.', 'Мы не согласны с вашей критикой.'] },
        { de: 'Wir wollen unseren Service verbessern.', ru: 'Мы хотим улучшить наш сервис.', wrongRu: ['Мы не хотим менять наш сервис.', 'Мы хотим улучшить нашу кухню.'] },
        { de: 'Sie nehmen Kritik ernst.', ru: 'Вы серьёзно относитесь к критике.', wrongRu: ['Вы не слушаете критику.', 'Вы серьёзно относитесь к гостям.'] },
      ],
    },
  ],
};
