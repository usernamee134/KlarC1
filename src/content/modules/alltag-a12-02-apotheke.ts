import type { Module } from '../types.ts';

// A1.2 alltag 02: at the pharmacy — prescription, over-the-counter, how to take (lesson 0); cold, allergy, emergency pharmacy (lesson 1).

export const module: Module = {
  id: 'alltag-a12-02-apotheke', sphere: 'alltag', level: 'A1.2',
  title: 'In der Apotheke', subtitle: 'В аптеке: лекарства по рецепту и без, как принимать, дежурная аптека.',
  words: [
    { id: 'all-a12-02-apotheke', icon: 'Cross', imageQuery: 'german pharmacy sign', de: 'Apotheke', pos: 'noun', article: 'die', plural: 'Apotheken', ru: 'аптека', note: 'Узнаётся по красной букве A.', example: { de: 'Die Apotheke ist neben dem Supermarkt.', ru: 'Аптека рядом с супермаркетом.', cloze: 'Apotheke' } },
    { id: 'all-a12-02-medikament', icon: 'PillBottle', de: 'Medikament', pos: 'noun', article: 'das', plural: 'Medikamente', ru: 'лекарство', example: { de: 'Dieses Medikament ist für Kinder.', ru: 'Это лекарство для детей.', cloze: 'Medikament' } },
    { id: 'all-a12-02-tablette', icon: 'Pill', de: 'Tablette', pos: 'noun', article: 'die', plural: 'Tabletten', ru: 'таблетка', example: { de: 'Nehmen Sie eine Tablette am Morgen.', ru: 'Принимайте одну таблетку утром.', cloze: 'Tablette' } },
    { id: 'all-a12-02-rezeptfrei', icon: 'BadgeCheck', de: 'rezeptfrei', pos: 'adj', ru: 'без рецепта', note: 'rezeptpflichtig — только по рецепту.', example: { de: 'Diese Tabletten sind rezeptfrei.', ru: 'Эти таблетки продаются без рецепта.', cloze: 'rezeptfrei' } },
    { id: 'all-a12-02-einnehmen', icon: 'Pill', de: 'einnehmen', pos: 'verb', ru: 'принимать (лекарство)', forms: 'er nimmt ein · hat eingenommen', example: { de: 'Wie oft soll ich das einnehmen?', ru: 'Как часто мне это принимать?', cloze: 'einnehmen' } },
    { id: 'all-a12-02-dreimal-taeglich', icon: 'Repeat', de: 'dreimal täglich', pos: 'phrase', ru: 'три раза в день', note: 'einmal / zweimal täglich — раз / два раза в день.', example: { de: 'Nehmen Sie den Saft dreimal täglich.', ru: 'Принимайте сироп три раза в день.', cloze: 'dreimal täglich' } },
    { id: 'all-a12-02-packungsbeilage', icon: 'ScrollText', de: 'Packungsbeilage', pos: 'noun', article: 'die', plural: 'Packungsbeilagen', ru: 'инструкция (вкладыш)', parts: ['Packungs', 'beilage'], note: 'В Австрии чаще говорят der Beipackzettel или der Beipacktext.', example: { de: 'Lesen Sie die Packungsbeilage.', ru: 'Прочитайте инструкцию.', cloze: 'Packungsbeilage' } },
    { id: 'all-a12-02-hustensaft', icon: 'FlaskRound', imageQuery: 'cough syrup', de: 'Hustensaft', pos: 'noun', article: 'der', plural: 'Hustensäfte', ru: 'сироп от кашля', parts: ['Husten', 'saft'], example: { de: 'Der Hustensaft schmeckt süß.', ru: 'Сироп от кашля сладкий на вкус.', cloze: 'Hustensaft' } },

    { id: 'all-a12-02-erkaeltung', icon: 'Thermometer', de: 'Erkältung', pos: 'noun', article: 'die', plural: 'Erkältungen', ru: 'простуда', example: { de: 'Haben Sie etwas gegen eine Erkältung?', ru: 'У вас есть что-нибудь от простуды?', cloze: 'Erkältung' } },
    { id: 'all-a12-02-salbe', icon: 'Pipette', de: 'Salbe', pos: 'noun', article: 'die', plural: 'Salben', ru: 'мазь', example: { de: 'Die Salbe hilft gegen den Juckreiz.', ru: 'Мазь помогает от зуда.', cloze: 'Salbe' } },
    { id: 'all-a12-02-tropfen', icon: 'Droplet', de: 'Tropfen', pos: 'noun', article: 'der', plural: 'Tropfen', ru: 'капля; (мн. ч.) капли', example: { de: 'Ich brauche Tropfen für die Nase.', ru: 'Мне нужны капли для носа.', cloze: 'Tropfen' } },
    { id: 'all-a12-02-spray', icon: 'SprayCan', de: 'Spray', pos: 'noun', article: 'das', plural: 'Sprays', ru: 'спрей', example: { de: 'Das Nasenspray hilft schnell.', ru: 'Спрей для носа быстро помогает.', cloze: 'spray' } },
    { id: 'all-a12-02-pflaster', icon: 'Bandage', de: 'Pflaster', pos: 'noun', article: 'das', plural: 'Pflaster', ru: 'пластырь', example: { de: 'Lena braucht ein Pflaster.', ru: 'Лене нужен пластырь.', cloze: 'Pflaster' } },
    { id: 'all-a12-02-allergie', icon: 'Flower2', de: 'Allergie', pos: 'noun', article: 'die', plural: 'Allergien', ru: 'аллергия', example: { de: 'Im Frühling habe ich eine Allergie.', ru: 'Весной у меня аллергия.', cloze: 'Allergie' } },
    { id: 'all-a12-02-nebenwirkung', icon: 'TriangleAlert', de: 'Nebenwirkung', pos: 'noun', article: 'die', plural: 'Nebenwirkungen', ru: 'побочное действие', parts: ['Neben', 'wirkung'], example: { de: 'Hat das Medikament Nebenwirkungen?', ru: 'У лекарства есть побочные действия?', cloze: 'Nebenwirkungen' } },
    { id: 'all-a12-02-notdienst', icon: 'Moon', de: 'Notdienst', pos: 'noun', article: 'der', plural: 'Notdienste', ru: 'дежурная служба (ночью, в выходные)', parts: ['Not', 'dienst'], note: 'В Австрии дежурную аптеку подскажут по телефону 1455 (Apothekenruf); список висит и на двери каждой аптеки.', example: { de: 'Am Sonntag hat nur eine Apotheke Notdienst.', ru: 'В воскресенье работает только дежурная аптека.', cloze: 'Notdienst' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Mit dem Rezept in die Apotheke',
      de: `Mit dem Rezept geht Lena für Dmytro in die Apotheke. Er liegt mit Grippe im Bett. Die Apothekerin gibt ihr das Medikament: eine Packung Tabletten.

„Wie oft soll er die Tabletten einnehmen?“, fragt Lena. – „Dreimal täglich, nach dem Essen. Lesen Sie auch die Packungsbeilage.“

„Haben Sie auch etwas gegen Husten?“ – „Ja, dieser Hustensaft ist rezeptfrei. Er hilft auch bei einer Erkältung.“ Die Rezeptgebühr kostet etwas über sieben Euro. Lena bezahlt und geht schnell nach Hause.`,
      ru: `С рецептом Лена идёт в аптеку вместо Дмитро. Он лежит с гриппом в постели. Фармацевт даёт ей лекарство: упаковку таблеток.

«Как часто ему принимать таблетки?» — спрашивает Лена. — «Три раза в день, после еды. Прочитайте также инструкцию».

«У вас есть что-нибудь от кашля?» — «Да, этот сироп от кашля продаётся без рецепта. Он помогает и при простуде». Сбор за рецепт стоит чуть больше семи евро. Лена платит и быстро идёт домой.`,
      gloss: { rezept: 'рецепт', geht: 'идёт', lena: 'Лена (имя)', dmytro: 'Дмитро (имя)', liegt: 'лежит', grippe: 'грипп', bett: 'кровать, постель', apothekerin: 'фармацевт (женщина)', gibt: 'даёт', ihr: 'ей', packung: 'упаковка', tabletten: 'таблетки', oft: 'часто', soll: 'должен', fragt: 'спрашивает', nach: 'после', essen: 'еда', lesen: 'прочитайте', auch: 'также', etwas: 'что-нибудь; немного', gegen: 'от, против', husten: 'кашель', dieser: 'этот', hilft: 'помогает', bei: 'при', rezeptgebühr: 'сбор за рецепт (в Австрии около 7 евро)', kostet: 'стоит', über: 'больше, свыше', sieben: 'семь', bezahlt: 'платит', schnell: 'быстро', hause: '(nach Hause) домой' },
      questions: [
        { q: 'Warum geht Lena in die Apotheke?', ru: 'Почему в аптеку идёт Лена?', options: ['Dmytro liegt mit Grippe im Bett.', 'Lena ist krank.', 'Dmytro hat keine Zeit.'], answer: 'Dmytro liegt mit Grippe im Bett.' },
        { q: 'Wie oft soll Dmytro die Tabletten einnehmen?', ru: 'Как часто Дмитро должен принимать таблетки?', options: ['Dreimal täglich', 'Einmal täglich', 'Nur am Abend'], answer: 'Dreimal täglich' },
        { q: 'Was ist rezeptfrei?', ru: 'Что продаётся без рецепта?', options: ['Der Hustensaft', 'Die Tabletten', 'Die Salbe'], answer: 'Der Hustensaft' },
      ],
      translate: [
        { de: 'Wie oft soll er die Tabletten einnehmen?', ru: 'Как часто ему принимать таблетки?', wrongRu: ['Сколько стоят таблетки?', 'Когда ему купить таблетки?'] },
        { de: 'Lesen Sie die Packungsbeilage.', ru: 'Прочитайте инструкцию.', wrongRu: ['Прочитайте рецепт.', 'Выбросьте инструкцию.'] },
        { de: 'Haben Sie etwas gegen Husten?', ru: 'У вас есть что-нибудь от кашля?', wrongRu: ['У вас есть что-нибудь от температуры?', 'У вас есть сироп от кашля без сахара?'] },
      ],
    },
    {
      lesson: 1, title: 'Apotheke am Sonntag',
      de: `Am Sonntag hat Lena ein Problem. Ihre Augen tränen, die Nase läuft, und sie hat einen Ausschlag am Arm. „Das ist sicher meine Allergie“, sagt sie. „Im Frühling ist es immer so.“

Aber am Sonntag sind fast alle Apotheken geschlossen. Dmytro ruft die Nummer 1455 an. So findet er eine Apotheke mit Notdienst am Hauptbahnhof.

Dort kauft Lena Tropfen für die Augen, ein Nasenspray und eine Salbe für den Arm. „Hat die Salbe Nebenwirkungen?“, fragt sie. – „Nein, keine.“ Am Arm hat sie auch eine kleine Wunde. Dafür nimmt sie noch Pflaster mit.`,
      ru: `В воскресенье у Лены проблема. У неё слезятся глаза, течёт из носа, а на руке сыпь. «Это наверняка моя аллергия, — говорит она. — Весной всегда так».

Но в воскресенье почти все аптеки закрыты. Дмитро звонит по номеру 1455. Так он находит дежурную аптеку на главном вокзале.

Там Лена покупает капли для глаз, спрей для носа и мазь для руки. «У мази есть побочные действия?» — спрашивает она. — «Нет, никаких». На руке у неё ещё небольшая ранка. Для неё она берёт ещё пластыри.`,
      gloss: { grippe: "грипп", offene: "открытую", novak: "Новак (фамилия)", arzt: "врач", sonntag: 'воскресенье', lena: 'Лена (имя)', problem: 'проблема', ihre: 'её', augen: 'глаза', tränen: 'слезятся', nase: 'нос', läuft: 'течёт (die Nase läuft — течёт из носа)', ausschlag: 'сыпь', arm: 'рука', sicher: 'наверняка', frühling: 'весна', immer: 'всегда', so: 'так', aber: 'но', fast: 'почти', alle: 'все', apotheken: 'аптеки', geschlossen: 'закрыты', dmytro: 'Дмитро (имя)', ruft: '(ruft an) звонит', nummer: 'номер', findet: 'находит', hauptbahnhof: 'главный вокзал', dort: 'там', kauft: 'покупает', nasenspray: 'спрей для носа', fragt: 'спрашивает', nein: 'нет', keine: 'никаких', kleine: 'маленькая', wunde: 'рана', dafür: 'для этого', nimmt: '(nimmt mit) берёт с собой', noch: 'ещё', mit: 'с; (mitnehmen) брать с собой' },
      questions: [
        { q: 'Was hat Lena?', ru: 'Что у Лены?', options: ['Eine Allergie', 'Eine Grippe', 'Fieber'], answer: 'Eine Allergie' },
        { q: 'Wie findet Dmytro eine offene Apotheke?', ru: 'Как Дмитро находит открытую аптеку?', options: ['Er ruft 1455 an.', 'Er fragt Frau Novak.', 'Er geht zum Arzt.'], answer: 'Er ruft 1455 an.' },
        { q: 'Was kauft Lena für die Augen?', ru: 'Что Лена покупает для глаз?', options: ['Tropfen', 'Eine Salbe', 'Pflaster'], answer: 'Tropfen' },
      ],
      translate: [
        { de: 'Am Sonntag sind fast alle Apotheken geschlossen.', ru: 'В воскресенье почти все аптеки закрыты.', wrongRu: ['В воскресенье все аптеки открыты.', 'В субботу почти все аптеки закрыты.'] },
        { de: 'Das ist sicher meine Allergie.', ru: 'Это наверняка моя аллергия.', wrongRu: ['Это точно не аллергия.', 'Это наверняка простуда.'] },
        { de: 'Hat die Salbe Nebenwirkungen?', ru: 'У мази есть побочные действия?', wrongRu: ['Мазь помогает?', 'Сколько стоит мазь?'] },
      ],
    },
  ],
};
