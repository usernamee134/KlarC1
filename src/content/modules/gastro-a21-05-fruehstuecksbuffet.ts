import type { Module } from '../types.ts';

// A2.1 gastro 05: the breakfast buffet — what's on it, setting it up (lesson 0); a busy Sunday morning with hotel guests (lesson 1).

export const module: Module = {
  id: 'gastro-a21-05-fruehstuecksbuffet', sphere: 'gastro', level: 'A2.1',
  title: 'Das Frühstücksbuffet', subtitle: 'Булочки, нарезка, мюсли, яичница: подготовить шведский стол и следить за ним утром.',
  words: [
    { id: 'gas-a21-05-buffet', icon: 'LayoutList', imageQuery: 'hotel breakfast buffet', de: 'Buffet', pos: 'noun', article: 'das', plural: 'Buffets', ru: 'шведский стол, буфет', note: 'Произносится [bʏˈfeː]. das Frühstücksbuffet — завтрак «шведский стол».', example: { de: 'Das Buffet ist von sechs bis zehn Uhr geöffnet.', ru: 'Шведский стол работает с шести до десяти.', cloze: 'Buffet' } },
    { id: 'gas-a21-05-broetchen', icon: 'Croissant', imageQuery: 'german bread rolls', de: 'Brötchen', pos: 'noun', article: 'das', plural: 'Brötchen', ru: 'булочка', note: 'Типичный немецкий завтрак — Brötchen с маслом и джемом или нарезкой.', example: { de: 'Die Brötchen kommen jeden Morgen frisch vom Bäcker.', ru: 'Булочки каждое утро свежие от пекаря.', cloze: 'Brötchen' } },
    { id: 'gas-a21-05-aufschnitt', icon: 'Layers', imageQuery: 'cold cuts platter', de: 'Aufschnitt', pos: 'noun', article: 'der', ru: 'нарезка (колбаса, сыр)', note: 'der Käseaufschnitt — сырная нарезка, der Wurstaufschnitt — колбасная.', example: { de: 'Der Aufschnitt liegt auf einer großen Platte.', ru: 'Нарезка лежит на большом блюде.', cloze: 'Aufschnitt' } },
    { id: 'gas-a21-05-wurst', icon: 'Sandwich', imageQuery: 'sausages', de: 'Wurst', pos: 'noun', article: 'die', plural: 'Würste', ru: 'колбаса; сосиска', note: 'das Würstchen — сосиска.', example: { de: 'Zum Frühstück gibt es auch warme Würstchen.', ru: 'На завтрак есть и горячие сосиски.', cloze: 'Würstchen' } },
    { id: 'gas-a21-05-speck', icon: 'Beef', imageQuery: 'crispy bacon', de: 'Speck', pos: 'noun', article: 'der', ru: 'бекон, шпик', example: { de: 'Der Speck ist schön knusprig.', ru: 'Бекон хорошо хрустящий.', cloze: 'Speck' } },
    { id: 'gas-a21-05-ruehrei', icon: 'Egg', imageQuery: 'scrambled eggs', de: 'Rührei', pos: 'noun', article: 'das', ru: 'омлет-болтунья, яичница-болтунья', parts: ['Rühr', 'ei'], note: 'das Spiegelei — глазунья, das gekochte Ei — варёное яйцо.', example: { de: 'Das Rührei muss immer warm sein.', ru: 'Болтунья всегда должна быть горячей.', cloze: 'Rührei' } },
    { id: 'gas-a21-05-marmelade', icon: 'Cherry', imageQuery: 'jam jars', de: 'Marmelade', pos: 'noun', article: 'die', plural: 'Marmeladen', ru: 'варенье, джем', example: { de: 'Es gibt Marmelade aus Erdbeeren und Kirschen.', ru: 'Есть клубничный и вишнёвый джем.', cloze: 'Marmelade' } },
    { id: 'gas-a21-05-honig', icon: 'Droplet', imageQuery: 'honey jar', de: 'Honig', pos: 'noun', article: 'der', ru: 'мёд', example: { de: 'Der Honig kommt von einem Imker aus der Region.', ru: 'Мёд от пчеловода из этого региона.', cloze: 'Honig' } },

    { id: 'gas-a21-05-muesli', icon: 'Wheat', imageQuery: 'muesli bowl', de: 'Müsli', pos: 'noun', article: 'das', plural: 'Müslis', ru: 'мюсли', example: { de: 'Viele Gäste essen Müsli mit Joghurt.', ru: 'Многие гости едят мюсли с йогуртом.', cloze: 'Müsli' } },
    { id: 'gas-a21-05-joghurt', icon: 'Milk', imageQuery: 'yogurt bowl', de: 'Joghurt', pos: 'noun', article: 'der', plural: 'Joghurts', ru: 'йогурт', note: 'Встречается и das Joghurt — оба рода правильны.', example: { de: 'Der Joghurt steht im Kühlregal.', ru: 'Йогурт стоит на холодильной витрине.', cloze: 'Joghurt' } },
    { id: 'gas-a21-05-obst', icon: 'Apple', imageQuery: 'fruit platter', de: 'Obst', pos: 'noun', article: 'das', ru: 'фрукты', note: 'Собирательное, ед. ч.: das Obst ist frisch. der Obstsalat — фруктовый салат.', example: { de: 'Iryna schneidet frisches Obst.', ru: 'Ирина режет свежие фрукты.', cloze: 'Obst' } },
    { id: 'gas-a21-05-nachfuellen', icon: 'RefreshCw', de: 'nachfüllen', pos: 'verb', ru: 'пополнять, доливать', forms: 'er füllt nach · hat nachgefüllt', note: 'Отделяемая приставка: Ich fülle den Kaffee nach.', example: { de: 'Oksana füllt die Brötchen nach.', ru: 'Оксана пополняет булочки.', cloze: 'füllt' } },
    { id: 'gas-a21-05-fruehstuecksraum', icon: 'Coffee', imageQuery: 'hotel breakfast room', de: 'Frühstücksraum', pos: 'noun', article: 'der', plural: 'Frühstücksräume', ru: 'зал для завтраков', parts: ['Frühstücks', 'raum'], example: { de: 'Der Frühstücksraum ist im Erdgeschoss.', ru: 'Зал для завтраков на первом этаже.', cloze: 'Frühstücksraum' } },
    { id: 'gas-a21-05-bedienen', icon: 'HandPlatter', de: 'sich bedienen', pos: 'verb', ru: 'брать самому, обслуживать себя', forms: 'er bedient sich · hat sich bedient', note: 'Bitte bedienen Sie sich! — Угощайтесь! / Берите сами! (bedienen — обслуживать гостя).', example: { de: 'Bitte bedienen Sie sich am Buffet!', ru: 'Пожалуйста, берите сами со шведского стола!', cloze: 'bedienen' } },
    { id: 'gas-a21-05-kanne', icon: 'Coffee', imageQuery: 'coffee pot', de: 'Kanne', pos: 'noun', article: 'die', plural: 'Kannen', ru: 'кофейник, чайник (для подачи)', note: 'die Kaffeekanne, die Teekanne.', example: { de: 'Möchten Sie eine Kanne Kaffee an den Tisch?', ru: 'Принести вам кофейник к столу?', cloze: 'Kanne' } },
    { id: 'gas-a21-05-zimmernummer', icon: 'Hash', de: 'Zimmernummer', pos: 'noun', article: 'die', plural: 'Zimmernummern', ru: 'номер комнаты', parts: ['Zimmer', 'nummer'], note: 'На завтраке гостя спрашивают: Wie ist Ihre Zimmernummer?', example: { de: 'Darf ich nach Ihrer Zimmernummer fragen?', ru: 'Можно узнать номер вашей комнаты?', cloze: 'Zimmernummer' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Um halb sechs',
      de: `Im Hotel Lindenhof beginnt das Frühstück um halb sieben. Aber Oksana und Iryna sind schon um halb sechs im Frühstücksraum. Sie bauen das Buffet auf.

Zuerst kommen die Brötchen. Ein Bäcker bringt sie jeden Morgen frisch. Dann legt Iryna den Aufschnitt auf große Platten: Käse, Schinken und Wurst. Daneben stehen Marmelade, Honig und Butter. Auf einem anderen Tisch gibt es Müsli, Joghurt und frisches Obst.

Das Rührei, den Speck und die Würstchen macht Taras in der Küche. Sie müssen immer warm sein. Zum Schluss kocht Oksana Kaffee und füllt die Kannen. Um halb sieben ist alles fertig, und die ersten Gäste kommen.`,
      ru: `В отеле «Линденхоф» завтрак начинается в половине седьмого. Но Оксана и Ирина уже в половине шестого в зале для завтраков. Они накрывают шведский стол.

Сначала булочки. Пекарь привозит их каждое утро свежими. Потом Ирина раскладывает нарезку на большие блюда: сыр, ветчину и колбасу. Рядом стоят джем, мёд и масло. На другом столе есть мюсли, йогурт и свежие фрукты.

Болтунью, бекон и сосиски делает Тарас на кухне. Они всегда должны быть горячими. В конце Оксана варит кофе и наполняет кофейники. В половине седьмого всё готово, и приходят первые гости.`,
      gloss: { lindenhof: 'Линденхоф (название)', oksana: 'Оксана (имя)', iryna: 'Ирина (имя)', taras: 'Тарас (имя)', beginnt: 'начинается', frühstück: 'завтрак', halb: 'половина (halb sieben — полседьмого)', sieben: 'семь', sechs: 'шесть', aber: 'но', schon: 'уже', bauen: '(bauen auf) накрывают, устанавливают', auf: 'на; (aufbauen) устанавливать', zuerst: 'сначала', kommen: 'идут; приходят', bäcker: 'пекарь', bringt: 'приносит, привозит', jeden: 'каждое', morgen: 'утро', frisch: 'свежий', dann: 'потом', legt: 'кладёт', große: 'большие', platten: 'блюда, подносы', schinken: 'ветчина', daneben: 'рядом', stehen: 'стоят', anderen: 'другом', frisches: 'свежие', macht: 'делает', küche: 'кухня', müssen: 'должны', immer: 'всегда', sein: 'быть', zum: '(zum Schluss) в конце', schluss: 'конец', kocht: 'варит', kaffee: 'кофе', füllt: 'наполняет', alles: 'всё', fertig: 'готово', ersten: 'первые', gäste: 'гости', was: 'что', wann: 'когда', wer: 'кто', acht: 'восемь', zehn: 'десять', fünf: 'пять' },
      questions: [
        { q: 'Wann beginnt das Frühstück?', ru: 'Когда начинается завтрак?', options: ['Um halb sieben', 'Um halb sechs', 'Um acht'], answer: 'Um halb sieben' },
        { q: 'Wer bringt die Brötchen?', ru: 'Кто привозит булочки?', options: ['Ein Bäcker', 'Taras', 'Iryna'], answer: 'Ein Bäcker' },
        { q: 'Was macht Taras in der Küche?', ru: 'Что Тарас делает на кухне?', options: ['Rührei, Speck und Würstchen', 'Kaffee', 'Müsli'], answer: 'Rührei, Speck und Würstchen' },
      ],
      translate: [
        { de: 'Sie bauen das Buffet auf.', ru: 'Они накрывают шведский стол.', wrongRu: ['Они убирают шведский стол.', 'Они едят со шведского стола.'] },
        { de: 'Das Rührei muss immer warm sein.', ru: 'Болтунья всегда должна быть горячей.', wrongRu: ['Болтунья может быть холодной.', 'Кофе всегда должен быть горячим.'] },
        { de: 'Um halb sieben ist alles fertig.', ru: 'В половине седьмого всё готово.', wrongRu: ['В половине шестого всё готово.', 'В семь часов ничего не готово.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein voller Sonntag',
      de: `Am Sonntag ist das Hotel voll. Um neun Uhr sind alle Tische im Frühstücksraum besetzt. Oksana begrüßt die Gäste und fragt nach der Zimmernummer. Dann sagt sie: „Bitte bedienen Sie sich am Buffet. Möchten Sie eine Kanne Kaffee oder Tee an den Tisch?“

Die Brötchen sind schnell weg. Oksana füllt sie dreimal nach. Ein Mann fragt: „Gibt es noch Rührei?“ Oksana sagt: „Einen Moment, bitte. Ich hole frisches aus der Küche.“

Eine Familie mit Kindern möchte Müsli, aber der Joghurt ist leer. Iryna bringt neuen Joghurt aus dem Kühlraum. Um elf Uhr ist das Frühstück vorbei. Oksana ist müde, aber die Gäste waren zufrieden.`,
      ru: `В воскресенье отель полон. В девять часов все столики в зале для завтраков заняты. Оксана приветствует гостей и спрашивает номер комнаты. Потом она говорит: «Пожалуйста, берите сами со шведского стола. Принести вам к столу кофейник кофе или чая?»

Булочки быстро заканчиваются. Оксана пополняет их три раза. Мужчина спрашивает: «Болтунья ещё есть?» Оксана говорит: «Минутку, пожалуйста. Я принесу свежую из кухни».

Семья с детьми хочет мюсли, но йогурт закончился. Ирина приносит новый йогурт из холодильной камеры. В одиннадцать часов завтрак заканчивается. Оксана устала, но гости остались довольны.`,
      gloss: { oksana: 'Оксана (имя)', iryna: 'Ирина (имя)', am: 'в (an + dem); у', sonntag: 'воскресенье', hotel: 'отель', voll: 'полный', neun: 'девять', uhr: 'час(ов)', alle: 'все', tische: 'столы', besetzt: 'заняты', begrüßt: 'приветствует', gäste: 'гости', fragt: 'спрашивает', nach: 'о (fragen nach — спрашивать о)', dann: 'потом', sagt: 'говорит', bitte: 'пожалуйста', möchten: 'хотите', kaffee: 'кофе', tee: 'чай', tisch: 'стол', schnell: 'быстро', weg: 'нет, закончились', dreimal: 'три раза', mann: 'мужчина', gibt: '(es gibt) есть', noch: 'ещё', moment: 'момент', hole: 'принесу', frisches: 'свежее', küche: 'кухня', familie: 'семья', kindern: 'детьми', möchte: 'хочет', aber: 'но', leer: 'пустой', bringt: 'приносит', neuen: 'новый', kühlraum: 'холодильная камера', elf: 'одиннадцать', frühstück: 'завтрак', vorbei: 'закончился', müde: 'усталая', waren: 'были', zufrieden: 'довольны', wie: 'как', oft: 'часто', was: 'что', woher: 'откуда', wann: 'когда', zweimal: 'два раза', viermal: 'четыре раза', zehn: 'десять' },
      questions: [
        { q: 'Wie oft füllt Oksana die Brötchen nach?', ru: 'Сколько раз Оксана пополняет булочки?', options: ['Dreimal', 'Zweimal', 'Viermal'], answer: 'Dreimal' },
        { q: 'Was ist leer?', ru: 'Что закончилось?', options: ['Der Joghurt', 'Der Kaffee', 'Das Müsli'], answer: 'Der Joghurt' },
        { q: 'Wann ist das Frühstück vorbei?', ru: 'Когда заканчивается завтрак?', options: ['Um elf Uhr', 'Um neun Uhr', 'Um zehn Uhr'], answer: 'Um elf Uhr' },
      ],
      translate: [
        { de: 'Bitte bedienen Sie sich am Buffet.', ru: 'Пожалуйста, берите сами со шведского стола.', wrongRu: ['Пожалуйста, не подходите к шведскому столу.', 'Пожалуйста, садитесь за стол.'] },
        { de: 'Gibt es noch Rührei?', ru: 'Болтунья ещё есть?', wrongRu: ['Болтуньи больше нет?', 'Бекон ещё есть?'] },
        { de: 'Die Gäste waren zufrieden.', ru: 'Гости были довольны.', wrongRu: ['Гости были недовольны.', 'Гости были голодны.'] },
      ],
    },
  ],
};
