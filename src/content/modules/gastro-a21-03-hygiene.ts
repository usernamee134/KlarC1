import type { Module } from '../types.ts';

// A2.1 gastro 03: kitchen hygiene (HACCP) — rules, temperatures, the cold chain (lesson 0); an inspection by the health office (lesson 1).

export const module: Module = {
  id: 'gastro-a21-03-hygiene', sphere: 'gastro', level: 'A2.1',
  title: 'Hygiene in der Küche', subtitle: 'HACCP простыми словами: температура, дезинфекция, записи и проверка санслужбы.',
  words: [
    { id: 'gas-a21-03-hygiene', icon: 'ShieldCheck', de: 'Hygiene', pos: 'noun', article: 'die', ru: 'гигиена', note: 'HACCP — система контроля безопасности продуктов; в Германии обязательна для всех кухонь.', example: { de: 'In der Küche ist Hygiene sehr wichtig.', ru: 'На кухне гигиена очень важна.', cloze: 'Hygiene' } },
    { id: 'gas-a21-03-vorschrift', icon: 'ScrollText', de: 'Vorschrift', pos: 'noun', article: 'die', plural: 'Vorschriften', ru: 'предписание, правило', note: 'die Hygienevorschriften — санитарные нормы. sich an die Vorschriften halten — соблюдать правила.', collocation: { de: 'sich an die Vorschriften halten', ru: 'соблюдать правила' }, example: { de: 'Alle müssen sich an die Vorschriften halten.', ru: 'Все обязаны соблюдать правила.', cloze: 'Vorschriften' } },
    { id: 'gas-a21-03-temperatur', icon: 'Thermometer', de: 'Temperatur', pos: 'noun', article: 'die', plural: 'Temperaturen', ru: 'температура', collocation: { de: 'die Temperatur messen', ru: 'измерять температуру' }, example: { de: 'Wir messen jeden Morgen die Temperatur.', ru: 'Мы каждое утро измеряем температуру.', cloze: 'Temperatur' } },
    { id: 'gas-a21-03-vergiftung', icon: 'Skull', de: 'Lebensmittelvergiftung', pos: 'noun', article: 'die', plural: 'Lebensmittelvergiftungen', ru: 'пищевое отравление', parts: ['Lebensmittel', 'vergiftung'], note: 'Частая причина — сальмонелла в сырых яйцах и курице.', example: { de: 'Eine Lebensmittelvergiftung kann sehr gefährlich sein.', ru: 'Пищевое отравление может быть очень опасным.', cloze: 'Lebensmittelvergiftung' } },
    { id: 'gas-a21-03-messen', icon: 'Gauge', de: 'messen', pos: 'verb', ru: 'измерять', forms: 'er misst · hat gemessen', example: { de: 'Taras misst die Temperatur vom Fleisch.', ru: 'Тарас измеряет температуру мяса.', cloze: 'misst' } },
    { id: 'gas-a21-03-thermometer', icon: 'Thermometer', imageQuery: 'kitchen probe thermometer', de: 'Thermometer', pos: 'noun', article: 'das', plural: 'Thermometer', ru: 'термометр', note: 'das Einstichthermometer — термощуп (втыкают в продукт).', example: { de: 'Das Thermometer zeigt fünfundsiebzig Grad.', ru: 'Термометр показывает семьдесят пять градусов.', cloze: 'Thermometer' } },
    { id: 'gas-a21-03-bakterie', icon: 'Bug', de: 'Bakterie', pos: 'noun', article: 'die', plural: 'Bakterien', ru: 'бактерия', note: 'Обычно мн. ч.: die Bakterien. Salmonellen — сальмонелла.', example: { de: 'Bei Wärme wachsen Bakterien schnell.', ru: 'В тепле бактерии быстро размножаются.', cloze: 'Bakterien' } },
    { id: 'gas-a21-03-desinfektionsmittel', icon: 'SprayCan', imageQuery: 'disinfectant spray bottle', de: 'Desinfektionsmittel', pos: 'noun', article: 'das', plural: 'Desinfektionsmittel', ru: 'дезинфицирующее средство', parts: ['Desinfektions', 'mittel'], example: { de: 'Das Desinfektionsmittel steht neben dem Waschbecken.', ru: 'Дезсредство стоит рядом с раковиной.', cloze: 'Desinfektionsmittel' } },

    { id: 'gas-a21-03-desinfizieren', icon: 'SprayCan', de: 'desinfizieren', pos: 'verb', ru: 'дезинфицировать', forms: 'er desinfiziert · hat desinfiziert', example: { de: 'Nach dem Fleisch desinfiziert Taras das Brett.', ru: 'После мяса Тарас дезинфицирует доску.', cloze: 'desinfiziert' } },
    { id: 'gas-a21-03-kontrolle', icon: 'ClipboardCheck', de: 'Kontrolle', pos: 'noun', article: 'die', plural: 'Kontrollen', ru: 'проверка, контроль', note: 'kontrollieren — проверять.', example: { de: 'Morgen kommt eine Kontrolle.', ru: 'Завтра придёт проверка.', cloze: 'Kontrolle' } },
    { id: 'gas-a21-03-gesundheitsamt', icon: 'Landmark', de: 'Gesundheitsamt', pos: 'noun', article: 'das', plural: 'Gesundheitsämter', ru: 'служба здравоохранения (санэпидемстанция)', parts: ['Gesundheits', 'amt'], note: 'Перед работой с продуктами нужна инструктаж-справка: die Belehrung nach § 43 Infektionsschutzgesetz — её выдаёт Gesundheitsamt.', example: { de: 'Die Frau vom Gesundheitsamt prüft die Küche.', ru: 'Сотрудница санслужбы проверяет кухню.', cloze: 'Gesundheitsamt' } },
    { id: 'gas-a21-03-eintragen', icon: 'PenLine', de: 'eintragen', pos: 'verb', ru: 'вносить, записывать (в список)', forms: 'er trägt ein · hat eingetragen', note: 'Отделяемая приставка: Ich trage die Temperatur in die Liste ein.', example: { de: 'Bitte tragen Sie die Temperatur in die Liste ein.', ru: 'Пожалуйста, внесите температуру в список.', cloze: 'tragen' } },
    { id: 'gas-a21-03-kuehlkette', icon: 'Link', de: 'Kühlkette', pos: 'noun', article: 'die', ru: 'холодовая цепь', parts: ['Kühl', 'kette'], note: 'Продукт всё время должен оставаться холодным — от поставщика до кухни.', example: { de: 'Die Kühlkette darf nicht unterbrochen werden.', ru: 'Холодовую цепь нельзя прерывать.', cloze: 'Kühlkette' } },
    { id: 'gas-a21-03-schmuck', icon: 'Gem', de: 'Schmuck', pos: 'noun', article: 'der', ru: 'украшения', note: 'На кухне нельзя носить кольца, браслеты, часы.', example: { de: 'In der Küche ist Schmuck verboten.', ru: 'На кухне украшения запрещены.', cloze: 'Schmuck' } },
    { id: 'gas-a21-03-gruendlich', icon: 'Sparkles', de: 'gründlich', pos: 'adj', ru: 'тщательный, тщательно', example: { de: 'Waschen Sie die Hände gründlich!', ru: 'Тщательно мойте руки!', cloze: 'gründlich' } },
    { id: 'gas-a21-03-risiko', icon: 'TriangleAlert', de: 'Risiko', pos: 'noun', article: 'das', plural: 'Risiken', ru: 'риск', example: { de: 'Rohes Hähnchen ist ein großes Risiko.', ru: 'Сырая курица — большой риск.', cloze: 'Risiko' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Regeln',
      de: `Lisa ist neu im Lindenhof. Sie ist Azubi und lernt Köchin. An ihrem ersten Tag erklärt Taras ihr die Hygienevorschriften.

„Zuerst musst du den Schmuck ausziehen: Ringe, Uhr, alles. Dann wäschst du die Hände gründlich und nimmst Desinfektionsmittel.“

Taras zeigt ihr das Thermometer. „Jeden Morgen messen wir die Temperatur in allen Kühlschränken. Im Kühlschrank müssen es unter sieben Grad sein. Wir tragen jede Temperatur in die Liste ein.“

„Warum ist das so wichtig?“, fragt Lisa. Taras sagt: „Weil Bakterien bei Wärme schnell wachsen. Wenn die Ware geliefert wird, darf die Kühlkette nicht unterbrochen werden. Rohes Fleisch ist immer ein Risiko. Deshalb desinfizieren wir die Bretter nach jeder Arbeit.“`,
      ru: `Лиза новенькая в «Линденхофе». Она ученица и учится на повара. В её первый день Тарас объясняет ей санитарные правила.

«Сначала ты должна снять украшения: кольца, часы, всё. Потом тщательно моешь руки и берёшь дезсредство».

Тарас показывает ей термометр. «Каждое утро мы измеряем температуру во всех холодильниках. В холодильнике должно быть ниже семи градусов. Каждую температуру мы вносим в список».

«Почему это так важно?» — спрашивает Лиза. Тарас говорит: «Потому что в тепле бактерии быстро размножаются. Когда доставляют товар, холодовую цепь нельзя прерывать. Сырое мясо — всегда риск. Поэтому после каждой работы мы дезинфицируем доски».`,
      gloss: { lisa: 'Лиза (имя)', taras: 'Тарас (имя)', lindenhof: 'Линденхоф (название)', neu: 'новый, новенькая', azubi: 'ученик(-ца) (на производстве)', lernt: 'учится на', köchin: 'повар (женщина)', an: 'в', ihrem: 'её', ersten: 'первый', tag: 'день', erklärt: 'объясняет', ihr: 'ей', hygienevorschriften: 'санитарные правила', zuerst: 'сначала', musst: 'должен, должна', du: 'ты', ausziehen: 'снять', ringe: 'кольца', uhr: 'часы', alles: 'всё', dann: 'потом', wäschst: 'моешь', hände: 'руки', nimmst: 'берёшь', zeigt: 'показывает', jeden: 'каждое', morgen: 'утро', wir: 'мы', allen: 'всех', kühlschränken: 'холодильниках', kühlschrank: 'холодильник', müssen: 'должны', unter: 'ниже, под', sieben: 'семь', sein: 'быть', tragen: 'вносим (eintragen)', jede: 'каждую', liste: 'список', ein: '(eintragen) вносить', warum: 'почему', wichtig: 'важно', fragt: 'спрашивает', sagt: 'говорит', weil: 'потому что', bei: 'при', wärme: 'тепло', schnell: 'быстро', wachsen: 'растут, размножаются', wenn: 'когда', ware: 'товар', geliefert: 'доставлен', wird: '(wird geliefert) доставляют', darf: 'можно', unterbrochen: 'прервана', werden: '(passiv) быть', rohes: 'сырое', fleisch: 'мясо', immer: 'всегда', deshalb: 'поэтому', bretter: 'доски', nach: 'после', jeder: 'каждой', arbeit: 'работа', was: 'что', wo: 'где', wie: 'как', warm: 'тёплый', über: 'выше', zehn: 'десять', drei: 'три' },
      questions: [
        { q: 'Was muss Lisa zuerst ausziehen?', ru: 'Что Лиза должна снять сначала?', options: ['Den Schmuck', 'Die Kochjacke', 'Die Schuhe'], answer: 'Den Schmuck' },
        { q: 'Wie kalt muss es im Kühlschrank sein?', ru: 'Насколько холодно должно быть в холодильнике?', options: ['Unter sieben Grad', 'Über zehn Grad', 'Drei Grad'], answer: 'Unter sieben Grad' },
        { q: 'Warum ist Hygiene so wichtig?', ru: 'Почему гигиена так важна?', options: ['Weil Bakterien bei Wärme schnell wachsen.', 'Weil Lisa neu ist.', 'Weil das Fleisch teuer ist.'], answer: 'Weil Bakterien bei Wärme schnell wachsen.' },
      ],
      translate: [
        { de: 'Wir messen jeden Morgen die Temperatur.', ru: 'Мы каждое утро измеряем температуру.', wrongRu: ['Мы каждый вечер измеряем температуру.', 'Мы каждое утро записываем время.'] },
        { de: 'In der Küche ist Schmuck verboten.', ru: 'На кухне украшения запрещены.', wrongRu: ['На кухне украшения разрешены.', 'В зале украшения запрещены.'] },
        { de: 'Rohes Fleisch ist immer ein Risiko.', ru: 'Сырое мясо — всегда риск.', wrongRu: ['Сырое мясо никогда не опасно.', 'Сырая рыба — всегда риск.'] },
      ],
    },
    {
      lesson: 1, title: 'Die Kontrolle',
      de: `Am Dienstag kommt eine Frau vom Gesundheitsamt. Die Kontrolle ist nicht angemeldet. Herr Brandt ist ein bisschen nervös, aber er sagt: „Kein Problem. Bei uns ist alles in Ordnung.“

Die Frau prüft zuerst die Kühlschränke. Sie misst die Temperatur mit ihrem eigenen Thermometer: fünf Grad. Gut! Dann möchte sie die Listen sehen. Taras hat jeden Tag alles eingetragen.

Danach schaut sie in die Lagerräume und auf die Arbeitsplätze. Sie fragt Lisa: „Haben Sie die Belehrung vom Gesundheitsamt gemacht?“ Lisa zeigt ihr Papier. Am Ende sagt die Frau: „Sehr gut. Sie halten sich an die Vorschriften.“ Herr Brandt lacht endlich wieder.`,
      ru: `Во вторник приходит женщина из санслужбы. Проверка без предупреждения. Господин Брандт немного нервничает, но говорит: «Без проблем. У нас всё в порядке».

Женщина сначала проверяет холодильники. Она измеряет температуру своим термометром: пять градусов. Хорошо! Потом она хочет посмотреть списки. Тарас каждый день всё записывал.

После этого она заглядывает в кладовые и на рабочие места. Она спрашивает Лизу: «Вы прошли инструктаж в санслужбе?» Лиза показывает свою бумагу. В конце женщина говорит: «Очень хорошо. Вы соблюдаете правила». Господин Брандт наконец снова смеётся.`,
      gloss: { brandt: 'Брандт (фамилия)', taras: 'Тарас (имя)', lisa: 'Лиза (имя)', herr: 'господин', am: 'во, в (an + dem)', dienstag: 'вторник', kommt: 'приходит', frau: 'женщина', vom: 'из (von + dem)', angemeldet: 'объявлена заранее', bisschen: '(ein bisschen) немного', nervös: 'нервный, нервничает', aber: 'но', sagt: 'говорит', kein: 'никакой', problem: 'проблема', bei: 'у', uns: 'нас', alles: 'всё', in: 'в', ordnung: 'порядок', prüft: 'проверяет', zuerst: 'сначала', kühlschränke: 'холодильники', misst: 'измеряет', ihrem: 'своим', eigenen: 'собственным', fünf: 'пять', gut: 'хорошо', dann: 'потом', möchte: 'хочет', listen: 'списки', sehen: 'видеть', hat: '(hat eingetragen) записал', jeden: 'каждый', tag: 'день', eingetragen: 'внесено, записано', danach: 'после этого', schaut: 'смотрит', lagerräume: 'кладовые', arbeitsplätze: 'рабочие места', fragt: 'спрашивает', haben: 'имеете; (haben gemacht) сделали', belehrung: 'инструктаж', gemacht: 'сделано', zeigt: 'показывает', papier: 'бумага', ende: 'конец', sehr: 'очень', halten: '(sich halten an) соблюдать', lacht: 'смеётся', endlich: 'наконец', wieder: 'снова', wann: 'когда', was: 'что', wer: 'кто', wie: 'как', viel: 'много', montag: 'понедельник', freitag: 'пятница', sieben: 'семь', zehn: 'десять' },
      questions: [
        { q: 'Wann kommt die Frau vom Gesundheitsamt?', ru: 'Когда приходит женщина из санслужбы?', options: ['Am Dienstag', 'Am Montag', 'Am Freitag'], answer: 'Am Dienstag' },
        { q: 'Wie viel Grad sind im Kühlschrank?', ru: 'Сколько градусов в холодильнике?', options: ['Fünf Grad', 'Sieben Grad', 'Zehn Grad'], answer: 'Fünf Grad' },
        { q: 'Wer hat die Listen geschrieben?', ru: 'Кто вёл списки?', options: ['Taras', 'Lisa', 'Herr Brandt'], answer: 'Taras' },
      ],
      translate: [
        { de: 'Bei uns ist alles in Ordnung.', ru: 'У нас всё в порядке.', wrongRu: ['У нас ничего не в порядке.', 'У них всё в порядке.'] },
        { de: 'Die Frau prüft die Kühlschränke.', ru: 'Женщина проверяет холодильники.', wrongRu: ['Женщина моет холодильники.', 'Женщина проверяет списки.'] },
        { de: 'Sie halten sich an die Vorschriften.', ru: 'Вы соблюдаете правила.', wrongRu: ['Вы не соблюдаете правила.', 'Вы пишете правила.'] },
      ],
    },
  ],
};
