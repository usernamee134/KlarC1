import type { Module } from '../types.ts';

// A1.1 gastro 09: work clothes — apron, chef's jacket, shoes, name badge (lesson 0); changing room, locker, hair and gloves (lesson 1).

export const module: Module = {
  id: 'gastro-a11-09-arbeitskleidung', sphere: 'gastro', level: 'A1.1',
  title: 'Arbeitskleidung', subtitle: 'Фартук, китель, обувь, бейдж: что носят в зале и на кухне.',
  words: [
    { id: 'gas-a11-09-arbeitskleidung', icon: 'Shirt', imageQuery: 'restaurant staff uniform', de: 'Arbeitskleidung', pos: 'noun', article: 'die', ru: 'рабочая одежда', parts: ['Arbeits', 'kleidung'], note: 'Часто работодатель даёт одежду: Die Arbeitskleidung bekommst du von uns.', example: { de: 'Die Arbeitskleidung ist im Spind.', ru: 'Рабочая одежда в шкафчике.', cloze: 'Arbeitskleidung' } },
    { id: 'gas-a11-09-schuerze', icon: 'Shirt', imageQuery: 'black waiter apron', de: 'Schürze', pos: 'noun', article: 'die', plural: 'Schürzen', ru: 'фартук', example: { de: 'Oksana trägt eine schwarze Schürze.', ru: 'Оксана носит чёрный фартук.', cloze: 'Schürze' } },
    { id: 'gas-a11-09-kochjacke', icon: 'Shirt', imageQuery: 'white chef jacket', de: 'Kochjacke', pos: 'noun', article: 'die', plural: 'Kochjacken', ru: 'поварской китель', parts: ['Koch', 'jacke'], example: { de: 'Die Kochjacke ist weiß.', ru: 'Поварской китель белый.', cloze: 'Kochjacke' } },
    { id: 'gas-a11-09-hemd', icon: 'Shirt', imageQuery: 'white shirt', de: 'Hemd', pos: 'noun', article: 'das', plural: 'Hemden', ru: 'рубашка (мужская)', note: 'die Bluse — блузка.', example: { de: 'Mehmet trägt ein weißes Hemd.', ru: 'Мехмет носит белую рубашку.', cloze: 'Hemd' } },
    { id: 'gas-a11-09-hose', icon: 'RectangleVertical', imageQuery: 'black trousers', de: 'Hose', pos: 'noun', article: 'die', plural: 'Hosen', ru: 'брюки, штаны', note: 'Одно слово в ед. ч.: eine Hose — одни брюки.', example: { de: 'Die Hose ist schwarz.', ru: 'Брюки чёрные.', cloze: 'Hose' } },
    { id: 'gas-a11-09-schuh', icon: 'Footprints', imageQuery: 'black work shoes', de: 'Schuh', pos: 'noun', article: 'der', plural: 'Schuhe', ru: 'ботинок, туфля', note: 'die Sicherheitsschuhe — защитная обувь (на кухне, нескользящая).', example: { de: 'In der Küche braucht man feste Schuhe.', ru: 'На кухне нужна закрытая обувь.', cloze: 'Schuhe' } },
    { id: 'gas-a11-09-muetze', icon: 'HardHat', imageQuery: 'chef hat', de: 'Mütze', pos: 'noun', article: 'die', plural: 'Mützen', ru: 'шапка; поварской колпак', note: 'die Kochmütze — поварской колпак.', example: { de: 'Taras trägt eine Mütze.', ru: 'Тарас носит колпак.', cloze: 'Mütze' } },
    { id: 'gas-a11-09-handschuh', icon: 'Hand', imageQuery: 'disposable kitchen gloves', de: 'Handschuh', pos: 'noun', article: 'der', plural: 'Handschuhe', ru: 'перчатка', parts: ['Hand', 'schuh'], note: 'die Einweghandschuhe — одноразовые перчатки.', example: { de: 'Für das Fleisch trägt er Handschuhe.', ru: 'Для работы с мясом он надевает перчатки.', cloze: 'Handschuhe' } },

    { id: 'gas-a11-09-haar', icon: 'Scissors', de: 'Haar', pos: 'noun', article: 'das', plural: 'Haare', ru: 'волос; волосы', note: 'Обычно мн. ч.: die Haare. Lange Haare zusammenbinden! — Длинные волосы собрать!', example: { de: 'Lange Haare sind in der Küche ein Problem.', ru: 'Длинные волосы на кухне — проблема.', cloze: 'Haare' } },
    { id: 'gas-a11-09-namensschild', icon: 'IdCard', imageQuery: 'name badge', de: 'Namensschild', pos: 'noun', article: 'das', plural: 'Namensschilder', ru: 'бейдж', parts: ['Namens', 'schild'], example: { de: 'Auf dem Namensschild steht „Oksana“.', ru: 'На бейдже написано «Оксана».', cloze: 'Namensschild' } },
    { id: 'gas-a11-09-umkleide', icon: 'DoorOpen', de: 'Umkleide', pos: 'noun', article: 'die', plural: 'Umkleiden', ru: 'раздевалка', note: 'Полное слово: der Umkleideraum.', example: { de: 'Die Umkleide ist im Keller.', ru: 'Раздевалка в подвале.', cloze: 'Umkleide' } },
    { id: 'gas-a11-09-spind', icon: 'Archive', imageQuery: 'staff lockers', de: 'Spind', pos: 'noun', article: 'der', plural: 'Spinde', ru: 'шкафчик (в раздевалке)', example: { de: 'Jeder Mitarbeiter hat einen Spind.', ru: 'У каждого сотрудника есть шкафчик.', cloze: 'Spind' } },
    { id: 'gas-a11-09-tragen', icon: 'Shirt', de: 'tragen', pos: 'verb', ru: 'носить (одежду); нести', forms: 'er trägt · hat getragen', note: 'a → ä: du trägst, er trägt.', example: { de: 'Im Service tragen alle Schwarz.', ru: 'В зале все носят чёрное.', cloze: 'tragen' } },
    { id: 'gas-a11-09-anziehen', icon: 'Shirt', de: 'anziehen', pos: 'verb', ru: 'надевать; (sich ~) одеваться', forms: 'er zieht an · hat angezogen', note: 'Ich ziehe die Schürze an. Обратное: ausziehen — снимать.', example: { de: 'Ich ziehe die Kochjacke an.', ru: 'Я надеваю китель.', cloze: 'ziehe' } },
    { id: 'gas-a11-09-schwarz', icon: 'Circle', de: 'schwarz', pos: 'adj', ru: 'чёрный', example: { de: 'Die Schuhe sind schwarz.', ru: 'Обувь чёрная.', cloze: 'schwarz' } },
    { id: 'gas-a11-09-weiss', icon: 'CircleDashed', de: 'weiß', pos: 'adj', ru: 'белый; (ich weiß) знаю', note: 'Не путать с ich weiß — я знаю.', example: { de: 'Die Kochjacke muss immer weiß sein.', ru: 'Китель всегда должен быть белым.', cloze: 'weiß' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Was trage ich?',
      de: `Oksana fragt Frau Albers: „Was trage ich bei der Arbeit?“ Frau Albers sagt: „Im Service tragen alle Schwarz: eine schwarze Hose, schwarze Schuhe und eine schwarze Schürze. Die Männer tragen ein weißes Hemd, die Frauen eine weiße Bluse.“

Frau Albers gibt Oksana ein Namensschild. Darauf steht „Oksana“.

In der Küche ist es anders. Herr Brandt und Taras tragen eine weiße Kochjacke, eine Hose und eine Mütze. Die Schuhe sind fest und rutschen nicht.`,
      ru: `Оксана спрашивает госпожу Альберс: «Что мне носить на работе?» Госпожа Альберс говорит: «В зале все носят чёрное: чёрные брюки, чёрную обувь и чёрный фартук. Мужчины носят белую рубашку, женщины — белую блузку».

Госпожа Альберс даёт Оксане бейдж. На нём написано «Оксана».

На кухне по-другому. Господин Брандт и Тарас носят белый китель, брюки и колпак. Обувь закрытая и не скользит.`,
      gloss: { oksana: 'Оксана (имя)', albers: 'Альберс (фамилия)', brandt: 'Брандт (фамилия)', taras: 'Тарас (имя)', frau: 'госпожа', herr: 'господин', fragt: 'спрашивает', trage: 'ношу', bei: 'на, при', arbeit: 'работа', sagt: 'говорит', im: 'в (in + dem)', service: 'зал, обслуживание', alle: 'все', schwarze: 'чёрная, чёрные', männer: 'мужчины', weißes: 'белую', frauen: 'женщины', weiße: 'белая, белую', bluse: 'блузка', gibt: 'даёт', darauf: 'на нём', steht: 'написано', küche: 'кухня', anders: 'по-другому', fest: 'прочный, закрытый', rutschen: 'скользят', nicht: 'не', was: 'что', wer: 'кто', wie: 'как, какой', rot: 'красный', blau: 'синий' },
      questions: [
        { q: 'Welche Farbe trägt man im Service?', ru: 'Какого цвета одежду носят в зале?', options: ['Schwarz', 'Weiß', 'Blau'], answer: 'Schwarz' },
        { q: 'Was gibt Frau Albers Oksana?', ru: 'Что госпожа Альберс даёт Оксане?', options: ['Ein Namensschild', 'Eine Kochjacke', 'Eine Mütze'], answer: 'Ein Namensschild' },
        { q: 'Wie ist die Kochjacke?', ru: 'Какой китель?', options: ['Weiß', 'Schwarz', 'Rot'], answer: 'Weiß' },
      ],
      translate: [
        { de: 'Im Service tragen alle Schwarz.', ru: 'В зале все носят чёрное.', wrongRu: ['На кухне все носят чёрное.', 'В зале все носят белое.'] },
        { de: 'Die Kochjacke ist weiß.', ru: 'Поварской китель белый.', wrongRu: ['Поварской китель чёрный.', 'Фартук белый.'] },
        { de: 'Die Männer tragen ein weißes Hemd.', ru: 'Мужчины носят белую рубашку.', wrongRu: ['Женщины носят белую рубашку.', 'Мужчины носят чёрную рубашку.'] },
      ],
    },
    {
      lesson: 1, title: 'In der Umkleide',
      de: `Taras kommt um sieben Uhr. Zuerst geht er in die Umkleide. Die Umkleide ist im Keller. Jeder Mitarbeiter hat einen Spind.

Taras zieht die Kochjacke und die Hose an. Dann zieht er die Schuhe an. Seine Jacke und seine Tasche bleiben im Spind.

Herr Brandt sagt: „Taras, deine Haare sind lang. Bitte trag immer eine Mütze!“ Für das Fleisch trägt Taras auch Handschuhe. Das ist Hygiene. Nach der Arbeit kommt die schmutzige Kochjacke in die Wäsche.`,
      ru: `Тарас приходит в семь часов. Сначала он идёт в раздевалку. Раздевалка в подвале. У каждого сотрудника есть шкафчик.

Тарас надевает китель и брюки. Потом надевает обувь. Его куртка и сумка остаются в шкафчике.

Господин Брандт говорит: «Тарас, у тебя длинные волосы. Пожалуйста, всегда носи колпак!» Для работы с мясом Тарас надевает и перчатки. Это гигиена. После работы грязный китель отправляется в стирку.`,
      gloss: { taras: 'Тарас (имя)', brandt: 'Брандт (фамилия)', herr: 'господин', kommt: 'приходит; попадает', sieben: 'семь', uhr: 'час(ов)', zuerst: 'сначала', geht: 'идёт', im: 'в (in + dem)', keller: 'подвал', jeder: 'каждый', mitarbeiter: 'сотрудник', hat: 'имеет', zieht: 'надевает (anziehen)', an: '(anziehen) надевать', dann: 'потом', seine: 'его', jacke: 'куртка', tasche: 'сумка', bleiben: 'остаются', sagt: 'говорит', deine: 'твои', lang: 'длинные', bitte: 'пожалуйста', trag: 'носи', immer: 'всегда', für: 'для', fleisch: 'мясо', trägt: 'носит, надевает', auch: 'также', hygiene: 'гигиена', nach: 'после', arbeit: 'работа', schmutzige: 'грязный', wäsche: 'стирка', wo: 'где', was: 'что', wann: 'когда', acht: 'восемь', küche: 'кухня' },
      questions: [
        { q: 'Wo ist die Umkleide?', ru: 'Где раздевалка?', options: ['Im Keller', 'In der Küche', 'Im Restaurant'], answer: 'Im Keller' },
        { q: 'Was bleibt im Spind?', ru: 'Что остаётся в шкафчике?', options: ['Die Jacke und die Tasche', 'Die Kochjacke', 'Die Handschuhe'], answer: 'Die Jacke und die Tasche' },
        { q: 'Was trägt Taras für das Fleisch?', ru: 'Что надевает Тарас для работы с мясом?', options: ['Handschuhe', 'Eine Schürze', 'Ein Namensschild'], answer: 'Handschuhe' },
      ],
      translate: [
        { de: 'Taras zieht die Kochjacke an.', ru: 'Тарас надевает китель.', wrongRu: ['Тарас снимает китель.', 'Тарас надевает фартук.'] },
        { de: 'Jeder Mitarbeiter hat einen Spind.', ru: 'У каждого сотрудника есть шкафчик.', wrongRu: ['Не у каждого сотрудника есть шкафчик.', 'У каждого сотрудника есть бейдж.'] },
        { de: 'Bitte trag immer eine Mütze!', ru: 'Пожалуйста, всегда носи колпак!', wrongRu: ['Пожалуйста, никогда не носи колпак!', 'Пожалуйста, всегда носи перчатки!'] },
      ],
    },
  ],
};
