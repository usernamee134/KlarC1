import type { Module } from '../types.ts';
// A2.2 alltag 09: volunteering — food bank, donations, helping (lesson 0); clubs, membership, community (lesson 1).
export const module: Module = {
  id: 'alltag-a22-09-ehrenamt', sphere: 'alltag', level: 'A2.2',
  title: 'Ehrenamt und Vereine', subtitle: 'Волонтёрство, пожертвования, клубы и членство — как стать частью сообщества.',
  words: [
    { id: 'all-a22-09-ehrenamt', icon: 'HeartHandshake', de: 'Ehrenamt', pos: 'noun', article: 'das', plural: 'Ehrenämter', ru: 'волонтёрство, общественная работа', parts: ['Ehren', 'amt'], note: 'В Германии миллионы людей работают бесплатно в Ehrenamt.', example: { de: 'Viele Menschen in Deutschland machen ein Ehrenamt.', ru: 'Многие люди в Германии занимаются волонтёрством.', cloze: 'Ehrenamt' } },
    { id: 'all-a22-09-ehrenamtlich', icon: 'Heart', de: 'ehrenamtlich', pos: 'adj', ru: 'на общественных началах, бесплатно', example: { de: 'Amir arbeitet ehrenamtlich bei der Tafel.', ru: 'Амир работает волонтёром в продуктовом банке.', cloze: 'ehrenamtlich' } },
    { id: 'all-a22-09-tafel', icon: 'ShoppingBasket', de: 'Tafel', pos: 'noun', article: 'die', plural: 'Tafeln', ru: 'продуктовый банк', note: 'Tafel раздаёт бесплатно или дёшево продукты людям с маленьким доходом.', example: { de: 'Die Tafel verteilt Lebensmittel an arme Menschen.', ru: 'Продуктовый банк раздаёт еду бедным людям.', cloze: 'Tafel' } },
    { id: 'all-a22-09-helfer', icon: 'UserCheck', de: 'Helfer', pos: 'noun', article: 'der', plural: 'Helfer', ru: 'помощник, волонтёр', note: 'Женщина — die Helferin.', example: { de: 'Die Tafel sucht neue Helfer.', ru: 'Продуктовый банк ищет новых помощников.', cloze: 'Helfer' } },
    { id: 'all-a22-09-unterstuetzen', icon: 'HandHelping', de: 'unterstützen', pos: 'verb', ru: 'поддерживать, помогать', forms: 'er unterstützt · hat unterstützt', example: { de: 'Wir unterstützen Familien in der Nachbarschaft.', ru: 'Мы поддерживаем семьи по соседству.', cloze: 'unterstützen' } },
    { id: 'all-a22-09-spenden', icon: 'HandCoins', de: 'spenden', pos: 'verb', ru: 'жертвовать', forms: 'er spendet · hat gespendet', example: { de: 'Wir spenden Kleidung für Kinder.', ru: 'Мы жертвуем одежду для детей.', cloze: 'spenden' } },
    { id: 'all-a22-09-spende', icon: 'Gift', de: 'Spende', pos: 'noun', article: 'die', plural: 'Spenden', ru: 'пожертвование', example: { de: 'Der Verein lebt von Spenden.', ru: 'Клуб живёт на пожертвования.', cloze: 'Spenden' } },
    { id: 'all-a22-09-nachbarschaftshilfe', icon: 'Home', de: 'Nachbarschaftshilfe', pos: 'noun', article: 'die', ru: 'соседская помощь', parts: ['Nachbarschafts', 'hilfe'], example: { de: 'Die Nachbarschaftshilfe kauft für alte Menschen ein.', ru: 'Соседская помощь делает покупки для пожилых.', cloze: 'Nachbarschaftshilfe' } },
    { id: 'all-a22-09-verein', icon: 'Users', de: 'Verein', pos: 'noun', article: 'der', plural: 'Vereine', ru: 'клуб, объединение, общество', note: 'Verein — основа общественной жизни в Германии: спорт, музыка, сад, культура.', example: { de: 'In unserem Dorf gibt es viele Vereine.', ru: 'В нашей деревне много клубов.', cloze: 'Vereine' } },
    { id: 'all-a22-09-sportverein', icon: 'Trophy', de: 'Sportverein', pos: 'noun', article: 'der', plural: 'Sportvereine', ru: 'спортивный клуб', parts: ['Sport', 'verein'], example: { de: 'Karim spielt im Sportverein Fußball.', ru: 'Карим играет в футбол в спортивном клубе.', cloze: 'Sportverein' } },
    { id: 'all-a22-09-mitglied', icon: 'UserPlus', de: 'Mitglied', pos: 'noun', article: 'das', plural: 'Mitglieder', ru: 'член (клуба)', example: { de: 'Ich bin Mitglied im Verein.', ru: 'Я член клуба.', cloze: 'Mitglied' } },
    { id: 'all-a22-09-mitgliedsbeitrag', icon: 'Wallet', de: 'Mitgliedsbeitrag', pos: 'noun', article: 'der', plural: 'Mitgliedsbeiträge', ru: 'членский взнос', parts: ['Mitglieds', 'beitrag'], example: { de: 'Der Mitgliedsbeitrag ist fünf Euro im Monat.', ru: 'Членский взнос — пять евро в месяц.', cloze: 'Mitgliedsbeitrag' } },
    { id: 'all-a22-09-trainer', icon: 'Medal', de: 'Trainer', pos: 'noun', article: 'der', plural: 'Trainer', ru: 'тренер', example: { de: 'Der Trainer arbeitet ehrenamtlich.', ru: 'Тренер работает бесплатно.', cloze: 'Trainer' } },
    { id: 'all-a22-09-engagieren', icon: 'Sparkles', de: 'engagieren', pos: 'verb', ru: '(sich) активно участвовать', forms: 'er engagiert sich · hat sich engagiert', example: { de: 'Leyla engagiert sich in der Schule.', ru: 'Лейла активно участвует в жизни школы.', cloze: 'engagiert' } },
    { id: 'all-a22-09-gemeinschaft', icon: 'UsersRound', de: 'Gemeinschaft', pos: 'noun', article: 'die', plural: 'Gemeinschaften', ru: 'сообщество, общность', example: { de: 'Im Verein fühlt man sich als Teil einer Gemeinschaft.', ru: 'В клубе чувствуешь себя частью сообщества.', cloze: 'Gemeinschaft' } },
    { id: 'all-a22-09-dankbar', icon: 'Smile', de: 'dankbar', pos: 'adj', ru: 'благодарный', example: { de: 'Wir sind sehr dankbar für eure Hilfe.', ru: 'Мы очень благодарны за вашу помощь.', cloze: 'dankbar' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Amir hilft bei der Tafel',
      de: `Als die Haddads nach Leipzig gekommen sind, haben viele Menschen ihnen geholfen. Frau Schulz hat Möbel gebracht, und Helfer von der Nachbarschaftshilfe haben beim Umzug unterstützt. Amir ist sehr dankbar.
Jetzt möchte er auch etwas zurückgeben. Er macht ein Ehrenamt bei der Tafel. Jeden Samstag arbeitet er dort ehrenamtlich. Die Tafel bekommt Lebensmittel von Supermärkten und gibt sie an Menschen mit wenig Geld weiter.
Amir sortiert Obst und Gemüse und trägt Kisten. Er spricht mit vielen Leuten, auch mit Deutschen. So lernt er schnell neue Wörter. Leyla und die Kinder spenden alte Kleidung und Spielzeug. Für Amir ist das Ehrenamt ein Stück Heimat geworden.`,
      ru: `Когда Хаддады приехали в Лейпциг, им помогали многие люди. Госпожа Шульц принесла мебель, а помощники из соседской помощи поддержали их при переезде. Амир очень благодарен.
Теперь он тоже хочет что-то вернуть. Он стал волонтёром в продуктовом банке. Каждую субботу он работает там бесплатно. Продуктовый банк получает еду от супермаркетов и раздаёт её людям с маленьким доходом.
Амир сортирует фрукты и овощи и носит ящики. Он разговаривает со многими людьми, в том числе с немцами. Так он быстро учит новые слова. Лейла и дети жертвуют старую одежду и игрушки. Для Амира волонтёрство стало частичкой дома.`,
      gloss: { jobcenter: "Jobcenter (центр занятости)", gebracht: 'принёс, принесли', kleidung: 'одежда', lebensmittel: 'продукты питания', supermärkten: 'супермаркеты', kisten: 'ящики', leuten: 'людьми', deutschen: 'немцами; немецкий', spielzeug: 'игрушка, игрушки', heimat: 'родина, дом', haddads: 'Хаддадов', leipzig: 'Лейпциг', menschen: 'люди', schulz: 'Шульц (фамилия)', amir: 'Амир (имя)', samstag: 'суббота', leyla: 'Лейла (имя)', sommer: 'лето', garten: 'сад',},
      questions: [
        { q: 'Wann arbeitet Amir bei der Tafel?', ru: 'Когда Амир работает в продуктовом банке?', options: ['Jeden Samstag', 'Jeden Tag', 'Nur im Sommer'], answer: 'Jeden Samstag' },
        { q: 'Woher bekommt die Tafel die Lebensmittel?', ru: 'Откуда продуктовый банк получает еду?', options: ['Von Supermärkten', 'Vom Jobcenter', 'Aus dem Garten'], answer: 'Von Supermärkten' },
        { q: 'Was spenden Leyla und die Kinder?', ru: 'Что жертвуют Лейла и дети?', options: ['Kleidung und Spielzeug', 'Geld', 'Möbel'], answer: 'Kleidung und Spielzeug' },
      ],
      translate: [
        { de: 'Amir macht ein Ehrenamt.', ru: 'Амир занимается волонтёрством.', wrongRu: ['Амир ищет работу.', 'Амир получает зарплату.'] },
        { de: 'Wir spenden alte Kleidung.', ru: 'Мы жертвуем старую одежду.', wrongRu: ['Мы покупаем старую одежду.', 'Мы выбрасываем старую одежду.'] },
        { de: 'Ich bin sehr dankbar.', ru: 'Я очень благодарен.', wrongRu: ['Я очень устал.', 'Я очень занят.'] },
      ],
    },
    {
      lesson: 1, title: 'Im Sportverein',
      de: `Karim liebt Fußball. Im Hof spielt er jeden Tag, aber er möchte richtig trainieren. Herr Krüger erzählt: „In Deutschland gibt es fast überall Vereine. Im Sportverein kann Karim zweimal pro Woche trainieren.“
Die Familie geht zum Sportverein im Stadtteil. Karim wird Mitglied. Der Mitgliedsbeitrag ist nur fünf Euro im Monat, weil der Verein Spenden bekommt. Der Trainer heißt Jonas. Er ist Student und arbeitet ehrenamtlich.
Bald braucht der Verein Hilfe beim Sommerfest. Leyla engagiert sich: Sie backt syrischen Kuchen und verkauft ihn. Alle finden ihn lecker. Die Familie lernt viele andere Eltern kennen. Leyla sagt: „Jetzt sind wir ein Teil der Gemeinschaft.“`,
      ru: `Карим обожает футбол. Во дворе он играет каждый день, но хочет тренироваться по-настоящему. Господин Крюгер рассказывает: «В Германии почти везде есть клубы. В спортивном клубе Карим сможет тренироваться два раза в неделю».
Семья идёт в спортивный клуб в своём районе. Карим становится членом клуба. Членский взнос — всего пять евро в месяц, потому что клуб получает пожертвования. Тренера зовут Йонас. Он студент и работает бесплатно.
Вскоре клубу нужна помощь с летним праздником. Лейла активно участвует: печёт сирийский торт и продаёт его. Всем он нравится. Семья знакомится со многими другими родителями. Лейла говорит: «Теперь мы часть сообщества».`,
      gloss: { niedrig: 'низкий', stadtteil: 'район города', sommerfest: 'летний праздник', syrischen: 'сирийский', karim: 'Карим (имя)', liebt: 'любит', krüger: 'Крюгер (фамилия)', deutschland: 'Германия', überall: 'везде', zweimal: 'два раза', jonas: 'Йонас (имя)', leyla: 'Лейла (имя)', backt: 'печёт', kuchen: 'торт, пирог', reich: 'богатый', trainerin: 'тренер (женщина)',},
      questions: [
        { q: 'Wie oft trainiert Karim?', ru: 'Как часто тренируется Карим?', options: ['Zweimal pro Woche', 'Jeden Tag', 'Einmal im Monat'], answer: 'Zweimal pro Woche' },
        { q: 'Warum ist der Beitrag so niedrig?', ru: 'Почему взнос такой низкий?', options: ['Der Verein bekommt Spenden', 'Der Trainer ist reich', 'Karim spielt gut'], answer: 'Der Verein bekommt Spenden' },
        { q: 'Was macht Leyla beim Sommerfest?', ru: 'Что Лейла делает на летнем празднике?', options: ['Sie backt und verkauft Kuchen', 'Sie spielt Fußball', 'Sie ist Trainerin'], answer: 'Sie backt und verkauft Kuchen' },
      ],
      translate: [
        { de: 'Karim wird Mitglied im Verein.', ru: 'Карим становится членом клуба.', wrongRu: ['Карим уходит из клуба.', 'Карим становится тренером.'] },
        { de: 'Der Trainer arbeitet ehrenamtlich.', ru: 'Тренер работает бесплатно.', wrongRu: ['Тренер получает большую зарплату.', 'Тренер не работает.'] },
        { de: 'Wir sind ein Teil der Gemeinschaft.', ru: 'Мы часть сообщества.', wrongRu: ['Мы здесь чужие.', 'Мы члены семьи.'] },
      ],
    },
  ],
};
