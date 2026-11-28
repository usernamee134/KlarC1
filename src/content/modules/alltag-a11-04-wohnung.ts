import type { Module } from '../types.ts';

// A1.1 alltag 04: the flat — rooms, kitchen, balcony (lesson 0); rent, floor, key, neighbours (lesson 1).

export const module: Module = {
  id: 'alltag-a11-04-wohnung', sphere: 'alltag', level: 'A1.1',
  title: 'Die Wohnung', subtitle: 'Квартира: комнаты, кухня, балкон, аренда, этаж, ключ и соседи.',
  words: [
    { id: 'all-a11-04-wohnung', icon: 'Building', de: 'Wohnung', pos: 'noun', article: 'die', plural: 'Wohnungen', ru: 'квартира', example: { de: 'Unsere Wohnung hat drei Zimmer.', ru: 'В нашей квартире три комнаты.', cloze: 'Wohnung' } },
    { id: 'all-a11-04-zimmer', icon: 'DoorOpen', de: 'Zimmer', pos: 'noun', article: 'das', plural: 'Zimmer', ru: 'комната', example: { de: 'Das Zimmer ist klein.', ru: 'Комната маленькая.', cloze: 'Zimmer' } },
    { id: 'all-a11-04-kueche', icon: 'CookingPot', imageQuery: 'small kitchen', de: 'Küche', pos: 'noun', article: 'die', plural: 'Küchen', ru: 'кухня', example: { de: 'Die Küche ist neu.', ru: 'Кухня новая.', cloze: 'Küche' } },
    { id: 'all-a11-04-bad', icon: 'Bath', de: 'Bad', pos: 'noun', article: 'das', plural: 'Bäder', ru: 'ванная', example: { de: 'Das Bad hat kein Fenster.', ru: 'В ванной нет окна.', cloze: 'Bad' } },
    { id: 'all-a11-04-schlafzimmer', icon: 'BedDouble', de: 'Schlafzimmer', pos: 'noun', article: 'das', plural: 'Schlafzimmer', ru: 'спальня', parts: ['Schlaf', 'zimmer'], example: { de: 'Das Schlafzimmer ist ruhig.', ru: 'Спальня тихая.', cloze: 'Schlafzimmer' } },
    { id: 'all-a11-04-wohnzimmer', icon: 'Sofa', imageQuery: 'living room', de: 'Wohnzimmer', pos: 'noun', article: 'das', plural: 'Wohnzimmer', ru: 'гостиная', parts: ['Wohn', 'zimmer'], example: { de: 'Im Wohnzimmer steht ein Sofa.', ru: 'В гостиной стоит диван.', cloze: 'Wohnzimmer' } },
    { id: 'all-a11-04-balkon', icon: 'Fence', imageQuery: 'balcony flowers', de: 'Balkon', pos: 'noun', article: 'der', plural: 'Balkone', ru: 'балкон', example: { de: 'Die Wohnung hat einen Balkon.', ru: 'В квартире есть балкон.', cloze: 'Balkon' } },
    { id: 'all-a11-04-hell', icon: 'Sun', de: 'hell', pos: 'adj', ru: 'светлый', note: 'Противоположность — dunkel.', example: { de: 'Das Wohnzimmer ist schön hell.', ru: 'Гостиная приятно светлая.', cloze: 'hell' } },

    { id: 'all-a11-04-gross', icon: 'Maximize2', de: 'groß', pos: 'adj', ru: 'большой', example: { de: 'Die Küche ist groß.', ru: 'Кухня большая.', cloze: 'groß' } },
    { id: 'all-a11-04-klein', icon: 'Minimize2', de: 'klein', pos: 'adj', ru: 'маленький', example: { de: 'Das Bad ist sehr klein.', ru: 'Ванная очень маленькая.', cloze: 'klein' } },
    { id: 'all-a11-04-miete', icon: 'Euro', de: 'Miete', pos: 'noun', article: 'die', plural: 'Mieten', ru: 'арендная плата', example: { de: 'Die Miete für mein Zimmer ist vierhundert Euro.', ru: 'Аренда моей комнаты — четыреста евро.', cloze: 'Miete' } },
    { id: 'all-a11-04-stock', icon: 'Layers', de: 'Stock', pos: 'noun', article: 'der', plural: 'Stockwerke', ru: 'этаж', note: 'im ersten Stock — на втором этаже (по-русски), т.к. первый — Erdgeschoss.', example: { de: 'Wir wohnen im vierten Stock.', ru: 'Мы живём на пятом этаже.', cloze: 'Stock' } },
    { id: 'all-a11-04-haus', icon: 'Home', de: 'Haus', pos: 'noun', article: 'das', plural: 'Häuser', ru: 'дом', example: { de: 'Das Haus ist alt, aber schön.', ru: 'Дом старый, но красивый.', cloze: 'Haus' } },
    { id: 'all-a11-04-nachbar', icon: 'Users', de: 'Nachbar', pos: 'noun', article: 'der', plural: 'Nachbarn', ru: 'сосед', note: 'Соседка — die Nachbarin. Особое склонение: den Nachbarn.', example: { de: 'Unser Nachbar ist sehr nett.', ru: 'Наш сосед очень милый.', cloze: 'Nachbar' } },
    { id: 'all-a11-04-schluessel', icon: 'Key', de: 'Schlüssel', pos: 'noun', article: 'der', plural: 'Schlüssel', ru: 'ключ', example: { de: 'Hier ist der Schlüssel für die Wohnung.', ru: 'Вот ключ от квартиры.', cloze: 'Schlüssel' } },
    { id: 'all-a11-04-moebel', icon: 'Armchair', de: 'Möbel', pos: 'noun', article: 'die', pluralOnly: true, ru: 'мебель', note: 'Обычно мн. ч.; один предмет — das Möbelstück.', example: { de: 'Wir brauchen noch Möbel.', ru: 'Нам ещё нужна мебель.', cloze: 'Möbel' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die WG in Favoriten',
      de: `Dmytro zeigt seiner Mutter die Wohnung per Video. „Unsere WG ist in Favoriten. Sie hat drei Zimmer, eine Küche und ein Bad.“

„Lena hat das Schlafzimmer mit Balkon. Ich habe das kleine Zimmer. Das Wohnzimmer ist für uns beide. Es ist schön hell.“

„Und die Küche?“, fragt die Mutter. – „Die Küche ist alt, aber wir kochen oft zusammen. Das Bad ist ohne Fenster, aber sauber.“`,
      ru: `Дмитро показывает маме квартиру по видео. «Наша квартира в Фаворитене. В ней три комнаты, кухня и ванная».

«У Лены спальня с балконом. У меня маленькая комната. Гостиная — для нас обоих. Она приятно светлая».

«А кухня?» — спрашивает мама. — «Кухня старая, но мы часто готовим вместе. Ванная без окна, но чистая».`,
      gloss: { dmytro: 'Дмитро (имя)', zeigt: 'показывает', seiner: 'своей', video: 'видео', wg: 'WG — квартира, которую снимают вместе', favoriten: 'Фаворитен (10-й район Вены)', lena: 'Лена (имя)', kleine: 'маленькую', beide: '(uns beide) нас обоих', schön: 'красиво; (schön hell) приятно', mutter: 'мама', alt: 'старая', kochen: 'готовим', oft: 'часто', zusammen: 'вместе', ohne: 'без', fenster: 'окно', sauber: 'чистый' },
      questions: [
        { q: 'Wie viele Zimmer hat die WG?', ru: 'Сколько комнат в квартире?', options: ['Drei', 'Zwei', 'Vier'], answer: 'Drei' },
        { q: 'Wer hat das Zimmer mit Balkon?', ru: 'У кого комната с балконом?', options: ['Lena', 'Dmytro', 'Die Mutter'], answer: 'Lena' },
        { q: 'Wie ist das Wohnzimmer?', ru: 'Какая гостиная?', options: ['Hell', 'Dunkel', 'Klein'], answer: 'Hell' },
      ],
      translate: [
        { de: 'Die Wohnung hat drei Zimmer.', ru: 'В квартире три комнаты.', wrongRu: ['В квартире две комнаты.', 'В доме три квартиры.'] },
        { de: 'Das Wohnzimmer ist schön hell.', ru: 'Гостиная приятно светлая.', wrongRu: ['Спальня приятно светлая.', 'Гостиная довольно тёмная.'] },
        { de: 'Wir kochen oft zusammen.', ru: 'Мы часто готовим вместе.', wrongRu: ['Мы редко готовим вместе.', 'Мы часто едим вместе.'] },
      ],
    },
    {
      lesson: 1, title: 'Ohne Schlüssel',
      de: `Das Haus ist alt und groß. Die WG ist im vierten Stock, und es gibt keinen Lift. Die Miete ist nicht billig: Dmytro zahlt vierhundert Euro für sein Zimmer. Das Zimmer ist klein, und er hat noch wenig Möbel: ein Bett, einen Tisch und einen Stuhl.

Am ersten Abend findet Dmytro seinen Schlüssel nicht. Lena ist an der Uni. Er klingelt bei der Nachbarin, Frau Novak. Sie ist schon achtzig, aber sehr nett. „Kommen Sie herein! Ich koche Tee. Lena kommt sicher bald.“`,
      ru: `Дом старый и большой. Квартира на пятом этаже, и лифта нет. Аренда недешёвая: Дмитро платит четыреста евро за свою комнату. Комната маленькая, и мебели у него пока мало: кровать, стол и стул.

В первый вечер Дмитро не может найти свой ключ. Лена в университете. Он звонит в дверь соседке, госпоже Новак. Ей уже восемьдесят, но она очень милая. «Заходите! Я заварю чай. Лена наверняка скоро придёт».`,
      gloss: { zehnten: "десятом", achthundert: "восемьсот", alt: 'старый', wg: 'WG — квартира, которую снимают вместе', vierten: 'четвёртом (в Австрии — пятый этаж по-нашему)', lift: 'лифт', billig: 'дешёвый', dmytro: 'Дмитро (имя)', zahlt: 'платит', vierhundert: 'четыреста', wenig: 'мало', bett: 'кровать', tisch: 'стол', stuhl: 'стул', ersten: 'первый', abend: 'вечер', findet: 'находит', lena: 'Лена (имя)', uni: 'университет', klingelt: 'звонит (в дверь)', nachbarin: 'соседка', novak: 'Новак (фамилия)', schon: 'уже', achtzig: 'восемьдесят', nett: 'милый, приятный', herein: 'внутрь (kommen Sie herein — заходите)', koche: 'готовлю, варю', sicher: 'наверняка', bald: 'скоро' },
      questions: [
        { q: 'In welchem Stock ist die WG?', ru: 'На каком этаже квартира?', options: ['Im vierten Stock', 'Im ersten Stock', 'Im zehnten Stock'], answer: 'Im vierten Stock' },
        { q: 'Wie viel zahlt Dmytro für sein Zimmer?', ru: 'Сколько Дмитро платит за комнату?', options: ['Vierhundert Euro', 'Achthundert Euro', 'Achtzig Euro'], answer: 'Vierhundert Euro' },
        { q: 'Was findet Dmytro nicht?', ru: 'Что Дмитро не может найти?', options: ['Seinen Schlüssel', 'Sein Bett', 'Den Lift'], answer: 'Seinen Schlüssel' },
      ],
      translate: [
        { de: 'Das Haus ist alt und groß.', ru: 'Дом старый и большой.', wrongRu: ['Дом новый и большой.', 'Дом старый и маленький.'] },
        { de: 'Er hat noch wenig Möbel.', ru: 'У него пока мало мебели.', wrongRu: ['У него уже много мебели.', 'У него нет мебели.'] },
        { de: 'Die Nachbarin ist sehr nett.', ru: 'Соседка очень милая.', wrongRu: ['Соседка очень строгая.', 'Сосед очень милый.'] },
      ],
    },
  ],
};
