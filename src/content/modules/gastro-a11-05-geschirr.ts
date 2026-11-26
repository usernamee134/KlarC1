import type { Module } from '../types.ts';

// A1.1 gastro 05: tableware — plates, cutlery, napkins, setting the table (lesson 0); clearing the table, clean / dirty (lesson 1).

export const module: Module = {
  id: 'gastro-a11-05-geschirr', sphere: 'gastro', level: 'A1.1',
  title: 'Geschirr und Besteck', subtitle: 'Тарелки, вилки, ножи, салфетки: накрыть стол и убрать посуду.',
  words: [
    { id: 'gas-a11-05-geschirr', icon: 'CookingPot', imageQuery: 'stack of plates dishes', de: 'Geschirr', pos: 'noun', article: 'das', ru: 'посуда', note: 'Собирательное слово, единственное число: das Geschirr ist sauber.', example: { de: 'Das Geschirr ist in der Spülmaschine.', ru: 'Посуда в посудомоечной машине.', cloze: 'Geschirr' } },
    { id: 'gas-a11-05-besteck', icon: 'Utensils', imageQuery: 'cutlery set', de: 'Besteck', pos: 'noun', article: 'das', ru: 'столовые приборы', note: 'Собирательное: вилка, нож, ложка вместе.', example: { de: 'Bitte bringen Sie neues Besteck.', ru: 'Пожалуйста, принесите новые приборы.', cloze: 'Besteck' } },
    { id: 'gas-a11-05-teller', icon: 'Circle', imageQuery: 'white dinner plate', de: 'Teller', pos: 'noun', article: 'der', plural: 'Teller', ru: 'тарелка', note: 'der Suppenteller — глубокая тарелка, der Dessertteller — десертная.', example: { de: 'Der Teller ist noch heiß.', ru: 'Тарелка ещё горячая.', cloze: 'Teller' } },
    { id: 'gas-a11-05-gabel', icon: 'Utensils', imageQuery: 'fork', de: 'Gabel', pos: 'noun', article: 'die', plural: 'Gabeln', ru: 'вилка', note: 'Вилка лежит слева от тарелки.', example: { de: 'Die Gabel liegt links.', ru: 'Вилка лежит слева.', cloze: 'Gabel' } },
    { id: 'gas-a11-05-messer', icon: 'Slice', imageQuery: 'table knife', de: 'Messer', pos: 'noun', article: 'das', plural: 'Messer', ru: 'нож', note: 'Нож лежит справа, лезвием к тарелке.', example: { de: 'Das Messer liegt rechts.', ru: 'Нож лежит справа.', cloze: 'Messer' } },
    { id: 'gas-a11-05-loeffel', icon: 'Utensils', imageQuery: 'spoon', de: 'Löffel', pos: 'noun', article: 'der', plural: 'Löffel', ru: 'ложка', note: 'der Teelöffel — чайная ложка, der Suppenlöffel — столовая.', example: { de: 'Für die Suppe braucht man einen Löffel.', ru: 'Для супа нужна ложка.', cloze: 'Löffel' } },
    { id: 'gas-a11-05-serviette', icon: 'Square', imageQuery: 'folded napkin', de: 'Serviette', pos: 'noun', article: 'die', plural: 'Servietten', ru: 'салфетка', example: { de: 'Die Serviette liegt auf dem Teller.', ru: 'Салфетка лежит на тарелке.', cloze: 'Serviette' } },
    { id: 'gas-a11-05-schuessel', icon: 'Soup', imageQuery: 'serving bowl', de: 'Schüssel', pos: 'noun', article: 'die', plural: 'Schüsseln', ru: 'миска, салатник', example: { de: 'Der Salat ist in der Schüssel.', ru: 'Салат в миске.', cloze: 'Schüssel' } },

    { id: 'gas-a11-05-tablett', icon: 'RectangleHorizontal', imageQuery: 'waiter tray', de: 'Tablett', pos: 'noun', article: 'das', plural: 'Tabletts', ru: 'поднос', note: 'Не путать с die Tablette — таблетка!', example: { de: 'Mehmet trägt vier Gläser auf dem Tablett.', ru: 'Мехмет несёт четыре бокала на подносе.', cloze: 'Tablett' } },
    { id: 'gas-a11-05-tischdecke', icon: 'Grid3x3', imageQuery: 'white tablecloth', de: 'Tischdecke', pos: 'noun', article: 'die', plural: 'Tischdecken', ru: 'скатерть', parts: ['Tisch', 'decke'], example: { de: 'Die Tischdecke ist weiß.', ru: 'Скатерть белая.', cloze: 'Tischdecke' } },
    { id: 'gas-a11-05-kerze', icon: 'Flame', imageQuery: 'candle on restaurant table', de: 'Kerze', pos: 'noun', article: 'die', plural: 'Kerzen', ru: 'свеча', example: { de: 'Am Abend stehen Kerzen auf den Tischen.', ru: 'Вечером на столах стоят свечи.', cloze: 'Kerzen' } },
    { id: 'gas-a11-05-decken', icon: 'LayoutGrid', de: 'decken', pos: 'verb', ru: 'накрывать (стол)', forms: 'er deckt · hat gedeckt', note: 'den Tisch decken — накрыть на стол. eindecken — сервировать.', collocation: { de: 'den Tisch decken', ru: 'накрыть на стол' }, example: { de: 'Oksana deckt den Tisch.', ru: 'Оксана накрывает на стол.', cloze: 'deckt' } },
    { id: 'gas-a11-05-abraeumen', icon: 'Eraser', de: 'abräumen', pos: 'verb', ru: 'убирать со стола', forms: 'er räumt ab · hat abgeräumt', note: 'Отделяемая приставка: Ich räume den Tisch ab. Darf ich abräumen? — Можно убрать?', example: { de: 'Darf ich abräumen?', ru: 'Можно убрать?', cloze: 'abräumen' } },
    { id: 'gas-a11-05-sauber', icon: 'Sparkles', de: 'sauber', pos: 'adj', ru: 'чистый', example: { de: 'Die Gläser müssen sauber sein.', ru: 'Бокалы должны быть чистыми.', cloze: 'sauber' } },
    { id: 'gas-a11-05-schmutzig', icon: 'Droplets', de: 'schmutzig', pos: 'adj', ru: 'грязный', example: { de: 'Das Messer ist schmutzig.', ru: 'Нож грязный.', cloze: 'schmutzig' } },
    { id: 'gas-a11-05-spuelmaschine', icon: 'WashingMachine', imageQuery: 'commercial dishwasher', de: 'Spülmaschine', pos: 'noun', article: 'die', plural: 'Spülmaschinen', ru: 'посудомоечная машина', parts: ['Spül', 'maschine'], note: 'spülen — мыть посуду.', example: { de: 'Taras stellt die Teller in die Spülmaschine.', ru: 'Тарас ставит тарелки в посудомойку.', cloze: 'Spülmaschine' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Den Tisch decken',
      de: `Es ist zehn Uhr. Um zwölf Uhr kommen die Gäste. Oksana und Mehmet decken die Tische. Zuerst kommt die Tischdecke. Sie ist weiß und sauber.

Mehmet erklärt: „Der Teller steht in der Mitte. Die Gabel liegt links. Das Messer und der Löffel liegen rechts. Die Serviette liegt auf dem Teller. Das Glas steht rechts oben.“

Oksana deckt zehn Tische. Am Ende stellt sie eine Kerze auf jeden Tisch. Mehmet sagt: „Super! Das sieht sehr schön aus.“`,
      ru: `Десять часов. В двенадцать придут гости. Оксана и Мехмет накрывают столы. Сначала скатерть. Она белая и чистая.

Мехмет объясняет: «Тарелка стоит в середине. Вилка лежит слева. Нож и ложка лежат справа. Салфетка лежит на тарелке. Бокал стоит справа вверху».

Оксана накрывает десять столов. В конце она ставит на каждый стол свечу. Мехмет говорит: «Супер! Выглядит очень красиво».`,
      gloss: { oksana: 'Оксана (имя)', mehmet: 'Мехмет (имя)', zehn: 'десять', uhr: 'час(ов)', zwölf: 'двенадцать', kommen: 'приходят', zuerst: 'сначала', kommt: 'идёт, приходит', weiß: 'белый', erklärt: 'объясняет', steht: 'стоит', mitte: 'середина', liegt: 'лежит', liegen: 'лежат', links: 'слева', rechts: 'справа', oben: 'вверху', glas: 'бокал, стакан', am: 'в, на (an + dem)', ende: 'конец', stellt: 'ставит', jeden: 'каждый', sagt: 'говорит', super: 'супер', sieht: '(sieht … aus) выглядит', aus: '(aussehen) выглядеть', sehr: 'очень', schön: 'красиво', wo: 'где', was: 'что', wie: 'как', viele: 'много', fünf: 'пять' },
      questions: [
        { q: 'Wo liegt die Gabel?', ru: 'Где лежит вилка?', options: ['Links', 'Rechts', 'Auf dem Teller'], answer: 'Links' },
        { q: 'Was liegt auf dem Teller?', ru: 'Что лежит на тарелке?', options: ['Die Serviette', 'Das Messer', 'Die Kerze'], answer: 'Die Serviette' },
        { q: 'Wie viele Tische deckt Oksana?', ru: 'Сколько столов накрывает Оксана?', options: ['Zehn', 'Zwölf', 'Fünf'], answer: 'Zehn' },
      ],
      translate: [
        { de: 'Die Gabel liegt links.', ru: 'Вилка лежит слева.', wrongRu: ['Вилка лежит справа.', 'Нож лежит слева.'] },
        { de: 'Oksana deckt die Tische.', ru: 'Оксана накрывает столы.', wrongRu: ['Оксана убирает со столов.', 'Оксана моет столы.'] },
        { de: 'Die Tischdecke ist sauber.', ru: 'Скатерть чистая.', wrongRu: ['Скатерть грязная.', 'Салфетка чистая.'] },
      ],
    },
    {
      lesson: 1, title: 'Darf ich abräumen?',
      de: `Die Gäste am Tisch vier sind fertig. Oksana fragt: „Darf ich abräumen?“ Der Gast sagt: „Ja, gern.“ Oksana nimmt die Teller und das Besteck. Sie stellt alles auf ein Tablett.

In der Küche arbeitet Taras. Er kommt aus Odesa. Er stellt das schmutzige Geschirr in die Spülmaschine. Die Gläser spült er mit der Hand.

Dann kommt ein Gast und sagt: „Entschuldigung, mein Messer ist schmutzig.“ Oksana sagt: „Oh, Entschuldigung! Ich bringe sofort ein sauberes Messer.“`,
      ru: `Гости за четвёртым столиком закончили. Оксана спрашивает: «Можно убрать?» Гость говорит: «Да, пожалуйста». Оксана забирает тарелки и приборы. Она ставит всё на поднос.

На кухне работает Тарас. Он из Одессы. Он ставит грязную посуду в посудомоечную машину. Бокалы он моет руками.

Потом подходит гость и говорит: «Извините, мой нож грязный». Оксана говорит: «Ой, извините! Я сейчас же принесу чистый нож».`,
      gloss: { oksana: 'Оксана (имя)', taras: 'Тарас (имя)', odesa: 'Одесса', am: 'за, у (an + dem)', vier: 'четыре', fertig: 'готовы; (sind fertig) закончили', fragt: 'спрашивает', darf: 'можно (мне)', sagt: 'говорит', ja: 'да', gern: 'охотно, пожалуйста', nimmt: 'берёт', stellt: 'ставит', alles: 'всё', küche: 'кухня', arbeitet: 'работает', kommt: 'приходит; (kommt aus) родом из', schmutzige: 'грязную', spült: 'моет (посуду)', hand: 'рука', dann: 'потом', entschuldigung: 'извините', oh: 'ой', bringe: 'принесу', sofort: 'сейчас же, сразу', sauberes: 'чистый', wer: 'кто', was: 'что', woher: 'откуда', wie: 'как', lwiw: 'Львов', hamburg: 'Гамбург' },
      questions: [
        { q: 'Wer arbeitet in der Küche?', ru: 'Кто работает на кухне?', options: ['Taras', 'Oksana', 'Der Gast'], answer: 'Taras' },
        { q: 'Woher kommt Taras?', ru: 'Откуда Тарас?', options: ['Aus Odesa', 'Aus Lwiw', 'Aus Hamburg'], answer: 'Aus Odesa' },
        { q: 'Was ist schmutzig?', ru: 'Что грязное?', options: ['Das Messer', 'Die Gabel', 'Der Teller'], answer: 'Das Messer' },
      ],
      translate: [
        { de: 'Darf ich abräumen?', ru: 'Можно убрать?', wrongRu: ['Можно принести?', 'Можно сесть?'] },
        { de: 'Mein Messer ist schmutzig.', ru: 'Мой нож грязный.', wrongRu: ['Мой нож чистый.', 'Моя вилка грязная.'] },
        { de: 'Ich bringe sofort ein sauberes Messer.', ru: 'Я сейчас же принесу чистый нож.', wrongRu: ['Я сейчас же принесу чистую вилку.', 'Я потом принесу чистый нож.'] },
      ],
    },
  ],
};
