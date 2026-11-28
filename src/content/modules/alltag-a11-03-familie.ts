import type { Module } from '../types.ts';

// A1.1 alltag 03: family — parents, children, siblings (lesson 0); grandparents, baby (lesson 1).

export const module: Module = {
  id: 'alltag-a11-03-familie', sphere: 'alltag', level: 'A1.1',
  title: 'Meine Familie', subtitle: 'Семья: родители, дети, братья и сёстры, бабушка и дедушка.',
  words: [
    { id: 'all-a11-03-familie', icon: 'Users', de: 'Familie', pos: 'noun', article: 'die', plural: 'Familien', ru: 'семья', example: { de: 'Meine Familie ist groß.', ru: 'У меня большая семья.', cloze: 'Familie' } },
    { id: 'all-a11-03-eltern', icon: 'Users', de: 'Eltern', pos: 'noun', article: 'die', pluralOnly: true, ru: 'родители', example: { de: 'Meine Eltern wohnen in Damaskus.', ru: 'Мои родители живут в Дамаске.', cloze: 'Eltern' } },
    { id: 'all-a11-03-mutter', icon: 'UserRound', de: 'Mutter', pos: 'noun', article: 'die', plural: 'Mütter', ru: 'мать', note: 'Разговорно: die Mama.', example: { de: 'Meine Mutter heißt Samira.', ru: 'Мою маму зовут Самира.', cloze: 'Mutter' } },
    { id: 'all-a11-03-vater', icon: 'UserRound', de: 'Vater', pos: 'noun', article: 'der', plural: 'Väter', ru: 'отец', note: 'Разговорно: der Papa.', example: { de: 'Mein Vater ist sechzig.', ru: 'Моему отцу шестьдесят.', cloze: 'Vater' } },
    { id: 'all-a11-03-kind', icon: 'Baby', de: 'Kind', pos: 'noun', article: 'das', plural: 'Kinder', ru: 'ребёнок', example: { de: 'Haben Sie Kinder?', ru: 'У вас есть дети?', cloze: 'Kinder' } },
    { id: 'all-a11-03-sohn', icon: 'User', de: 'Sohn', pos: 'noun', article: 'der', plural: 'Söhne', ru: 'сын', example: { de: 'Unser Sohn ist fünf.', ru: 'Нашему сыну пять.', cloze: 'Sohn' } },
    { id: 'all-a11-03-tochter', icon: 'User', de: 'Tochter', pos: 'noun', article: 'die', plural: 'Töchter', ru: 'дочь', example: { de: 'Unsere Tochter geht in die Schule.', ru: 'Наша дочь ходит в школу.', cloze: 'Tochter' } },
    { id: 'all-a11-03-geschwister', icon: 'Users', de: 'Geschwister', pos: 'noun', article: 'die', pluralOnly: true, ru: 'братья и сёстры', example: { de: 'Hast du Geschwister?', ru: 'У тебя есть братья или сёстры?', cloze: 'Geschwister' } },

    { id: 'all-a11-03-bruder', icon: 'User', de: 'Bruder', pos: 'noun', article: 'der', plural: 'Brüder', ru: 'брат', example: { de: 'Mein Bruder wohnt noch in Kiew.', ru: 'Мой брат ещё живёт в Киеве.', cloze: 'Bruder' } },
    { id: 'all-a11-03-schwester', icon: 'User', de: 'Schwester', pos: 'noun', article: 'die', plural: 'Schwestern', ru: 'сестра', note: 'В больнице раньше так называли медсестру (Krankenschwester).', example: { de: 'Ich habe zwei Schwestern.', ru: 'У меня две сестры.', cloze: 'Schwestern' } },
    { id: 'all-a11-03-mann', icon: 'UserRound', de: 'Mann', pos: 'noun', article: 'der', plural: 'Männer', ru: 'муж; мужчина', example: { de: 'Das ist mein Mann.', ru: 'Это мой муж.', cloze: 'Mann' } },
    { id: 'all-a11-03-frau', icon: 'UserRound', de: 'Frau', pos: 'noun', article: 'die', plural: 'Frauen', ru: 'жена; женщина; госпожа', example: { de: 'Meine Frau kommt aus Graz.', ru: 'Моя жена из Граца.', cloze: 'Frau' } },
    { id: 'all-a11-03-baby', icon: 'Baby', de: 'Baby', pos: 'noun', article: 'das', plural: 'Babys', ru: 'младенец', example: { de: 'Das Baby schläft.', ru: 'Малыш спит.', cloze: 'Baby' } },
    { id: 'all-a11-03-grosseltern', icon: 'Users', de: 'Großeltern', pos: 'noun', article: 'die', pluralOnly: true, ru: 'бабушка и дедушка', parts: ['Groß', 'eltern'], example: { de: 'Die Großeltern besuchen uns oft.', ru: 'Бабушка с дедушкой часто нас навещают.', cloze: 'Großeltern' } },
    { id: 'all-a11-03-oma', icon: 'UserRound', de: 'Oma', pos: 'noun', article: 'die', plural: 'Omas', ru: 'бабушка', note: 'Официально — die Großmutter.', example: { de: 'Meine Oma kocht sehr gut.', ru: 'Моя бабушка очень хорошо готовит.', cloze: 'Oma' } },
    { id: 'all-a11-03-opa', icon: 'UserRound', de: 'Opa', pos: 'noun', article: 'der', plural: 'Opas', ru: 'дедушка', note: 'Официально — der Großvater.', example: { de: 'Der Opa spielt mit den Kindern.', ru: 'Дедушка играет с детьми.', cloze: 'Opa' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Dmytros Familie',
      de: `Dmytro zeigt Lena ein Foto. „Das ist meine Familie in Kiew. Das sind meine Eltern. Meine Mutter ist Lehrerin, mein Vater ist Ingenieur.“

„Hast du Geschwister?“, fragt Lena. – „Ja, einen Bruder und eine Schwester. Meine Eltern haben also drei Kinder: zwei Söhne und eine Tochter. Mein Bruder Maksym ist fünfzehn. Er ist noch ein Kind und spielt den ganzen Tag Fußball.“

Lena lacht: „Ich habe keine Geschwister. Ich bin die einzige Tochter.“`,
      ru: `Дмитро показывает Лене фото. «Это моя семья в Киеве. Это мои родители. Моя мама учительница, мой папа инженер».

«У тебя есть братья или сёстры?» — спрашивает Лена. — «Да, брат и сестра. То есть у моих родителей трое детей: два сына и дочь. Моему брату Максиму пятнадцать. Он ещё ребёнок и целый день играет в футбол».

Лена смеётся: «А у меня нет ни братьев, ни сестёр. Я единственная дочь».`,
      gloss: { wien: "Вена", lwiw: "Львов", ingenieurin: "инженер (женщина)", ärztin: "врач (женщина)", dmytros: 'Дмитро (чей? — Дмитро)', dmytro: 'Дмитро (имя)', lena: 'Лена (имя)', zeigt: 'показывает', foto: 'фото', kiew: 'Киев', lehrerin: 'учительница', ingenieur: 'инженер', hast: '(ты) имеешь; hast du — у тебя есть', also: 'то есть, значит', söhne: 'сыновья', maksym: 'Максим (имя)', fünfzehn: 'пятнадцать', spielt: 'играет', ganzen: 'целый', fußball: 'футбол', lacht: 'смеётся', keine: 'никаких, нет', einzige: 'единственная' },
      questions: [
        { q: 'Wo wohnt Dmytros Familie?', ru: 'Где живёт семья Дмитро?', options: ['In Kiew', 'In Wien', 'In Lwiw'], answer: 'In Kiew' },
        { q: 'Was ist Dmytros Mutter von Beruf?', ru: 'Кто по профессии мама Дмитро?', options: ['Lehrerin', 'Ingenieurin', 'Ärztin'], answer: 'Lehrerin' },
        { q: 'Wie viele Kinder haben Dmytros Eltern?', ru: 'Сколько детей у родителей Дмитро?', options: ['Drei', 'Zwei', 'Eins'], answer: 'Drei' },
      ],
      translate: [
        { de: 'Das sind meine Eltern.', ru: 'Это мои родители.', wrongRu: ['Это мои дети.', 'Это мои бабушка и дедушка.'] },
        { de: 'Hast du Geschwister?', ru: 'У тебя есть братья или сёстры?', wrongRu: ['У тебя есть дети?', 'У тебя есть родители?'] },
        { de: 'Ich bin die einzige Tochter.', ru: 'Я единственная дочь.', wrongRu: ['Я старшая дочь.', 'У меня есть дочь.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein Anruf am Sonntag',
      de: `Am Sonntag ruft Dmytro seine Schwester an. Olha wohnt mit ihrem Mann in Graz. Ihr Mann heißt Markus, er ist Österreicher. Sie haben ein Baby, die kleine Sofia.

Markus sagt: „Komm doch bald nach Graz! Meine Frau vermisst dich.“ Dmytro sagt: „Gern, vielleicht im Mai.“

Dann ruft Dmytro auch seine Großeltern an. Oma und Opa wohnen in einem Dorf bei Kiew. Die Oma fragt: „Isst du genug?“ Der Opa lacht: „Lern fleißig Deutsch!“`,
      ru: `В воскресенье Дмитро звонит сестре. Ольга живёт с мужем в Граце. Её мужа зовут Маркус, он австриец. У них есть малышка, маленькая София.

Маркус говорит: «Приезжай скорее в Грац! Моя жена по тебе скучает». Дмитро говорит: «С удовольствием, может быть, в мае».

Потом Дмитро звонит ещё бабушке и дедушке. Бабушка и дедушка живут в селе под Киевом. Бабушка спрашивает: «Ты достаточно ешь?» Дедушка смеётся: «Учи немецкий старательно!»`,
      gloss: { wien: "Вена", lena: "Лена (имя)", dmytro: 'Дмитро (имя)', sonntag: 'воскресенье', ruft: '(ruft an) звонит', an: 'у, на; (anrufen) звонить', olha: 'Ольга (имя)', ihrem: 'её', graz: 'Грац (город в Австрии)', markus: 'Маркус (имя)', österreicher: 'австриец', kleine: 'маленькая', sofia: 'София (имя)', komm: 'приезжай, приходи', doch: '(усиление) же, всё-таки', bald: 'скоро', vermisst: 'скучает (по)', dich: 'тебя', gern: 'охотно', vielleicht: 'может быть', mai: 'май', dorf: 'деревня, село', bei: 'возле, под', kiew: 'Киев', isst: 'ешь, ест', genug: 'достаточно', lacht: 'смеётся', lern: 'учи', fleißig: 'старательно', deutsch: 'немецкий', dann: 'потом', auch: 'также, ещё' },
      questions: [
        { q: 'Wo wohnt Olha?', ru: 'Где живёт Ольга?', options: ['In Graz', 'In Kiew', 'In Wien'], answer: 'In Graz' },
        { q: 'Wie heißt das Baby?', ru: 'Как зовут малышку?', options: ['Sofia', 'Olha', 'Lena'], answer: 'Sofia' },
        { q: 'Wo wohnen die Großeltern?', ru: 'Где живут бабушка и дедушка?', options: ['In einem Dorf bei Kiew', 'In Graz', 'In Wien'], answer: 'In einem Dorf bei Kiew' },
      ],
      translate: [
        { de: 'Meine Schwester wohnt in Graz.', ru: 'Моя сестра живёт в Граце.', wrongRu: ['Мой брат живёт в Граце.', 'Моя сестра работает в Граце.'] },
        { de: 'Sie haben ein Baby.', ru: 'У них есть малыш.', wrongRu: ['У неё есть малыш.', 'У них нет детей.'] },
        { de: 'Oma und Opa wohnen in einem Dorf.', ru: 'Бабушка и дедушка живут в деревне.', wrongRu: ['Бабушка и дедушка живут в городе.', 'Мама и папа живут в деревне.'] },
      ],
    },
  ],
};
