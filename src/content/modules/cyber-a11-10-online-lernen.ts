import type { Module } from '../types.ts';

// A1.1 cyber 10: learning online — a course, lessons, exercises (lesson 0); a test, points, levels, a goal (lesson 1).

export const module: Module = {
  id: 'cyber-a11-10-online-lernen', sphere: 'cyber', level: 'A1.1',
  title: 'Online lernen', subtitle: 'Курс, урок, упражнение, тест: учиться онлайн.',
  words: [
    { id: 'cyb-a11-10-lernen', icon: 'GraduationCap', de: 'lernen', pos: 'verb', ru: 'учить, учиться', forms: 'er lernt · hat gelernt', note: 'lernen — учить самому; studieren — учиться в вузе.', example: { de: 'Max lernt Programmieren.', ru: 'Макс учится программированию.', cloze: 'lernt' } },
    { id: 'cyb-a11-10-kurs', icon: 'BookOpen', de: 'Kurs', pos: 'noun', article: 'der', plural: 'Kurse', ru: 'курс', example: { de: 'Der Kurs ist online und gratis.', ru: 'Курс онлайн и бесплатный.', cloze: 'Kurs' } },
    { id: 'cyb-a11-10-plattform', icon: 'Layers', de: 'Plattform', pos: 'noun', article: 'die', plural: 'Plattformen', ru: 'платформа', example: { de: 'Die Plattform hat viele Kurse.', ru: 'На платформе много курсов.', cloze: 'Plattform' } },
    { id: 'cyb-a11-10-lektion', icon: 'Presentation', de: 'Lektion', pos: 'noun', article: 'die', plural: 'Lektionen', ru: 'урок (часть курса)', example: { de: 'Jede Lektion dauert zehn Minuten.', ru: 'Каждый урок длится десять минут.', cloze: 'Lektion' } },
    { id: 'cyb-a11-10-tutorial', icon: 'Video', de: 'Tutorial', pos: 'noun', article: 'das', plural: 'Tutorials', ru: 'обучающее видео, туториал', example: { de: 'Das Tutorial erklärt alles.', ru: 'Туториал всё объясняет.', cloze: 'Tutorial' } },
    { id: 'cyb-a11-10-uebung', icon: 'PencilLine', de: 'Übung', pos: 'noun', article: 'die', plural: 'Übungen', ru: 'упражнение', example: { de: 'Die Übung ist leicht.', ru: 'Упражнение лёгкое.', cloze: 'Übung' } },
    { id: 'cyb-a11-10-aufgabe', icon: 'ListTodo', de: 'Aufgabe', pos: 'noun', article: 'die', plural: 'Aufgaben', ru: 'задание, задача', example: { de: 'Die letzte Aufgabe ist schwierig.', ru: 'Последнее задание трудное.', cloze: 'Aufgabe' } },
    { id: 'cyb-a11-10-einfach', icon: 'CircleCheck', de: 'einfach', pos: 'adj', ru: 'простой, лёгкий; просто', example: { de: 'Der Anfang ist einfach.', ru: 'Начало простое.', cloze: 'einfach' } },

    { id: 'cyb-a11-10-schwierig', icon: 'Mountain', de: 'schwierig', pos: 'adj', ru: 'трудный, сложный', note: 'Синоним: schwer.', example: { de: 'Deutsch ist manchmal schwierig.', ru: 'Немецкий иногда трудный.', cloze: 'schwierig' } },
    { id: 'cyb-a11-10-test', icon: 'ClipboardCheck', de: 'Test', pos: 'noun', article: 'der', plural: 'Tests', ru: 'тест', example: { de: 'Am Ende gibt es einen Test.', ru: 'В конце есть тест.', cloze: 'Test' } },
    { id: 'cyb-a11-10-punktzahl', icon: 'Trophy', de: 'Punktzahl', pos: 'noun', article: 'die', plural: 'Punktzahlen', ru: 'количество баллов', parts: ['Punkt', 'zahl'], example: { de: 'Meine Punktzahl ist achtzig.', ru: 'У меня восемьдесят баллов.', cloze: 'Punktzahl' } },
    { id: 'cyb-a11-10-level', icon: 'BarChart3', de: 'Level', pos: 'noun', article: 'das', plural: 'Level', ru: 'уровень', note: 'Также das Niveau [niˈvoː].', example: { de: 'Max ist jetzt auf Level drei.', ru: 'Макс теперь на третьем уровне.', cloze: 'Level' } },
    { id: 'cyb-a11-10-schaffen', icon: 'BadgeCheck', de: 'schaffen', pos: 'verb', ru: 'справиться, осилить', forms: 'er schafft · hat geschafft', note: 'Geschafft! — Получилось! Du schaffst das! — Ты справишься!', example: { de: 'Du schaffst das!', ru: 'Ты справишься!', cloze: 'schaffst' } },
    { id: 'cyb-a11-10-ziel', icon: 'Target', de: 'Ziel', pos: 'noun', article: 'das', plural: 'Ziele', ru: 'цель', example: { de: 'Mein Ziel ist Deutsch B2.', ru: 'Моя цель — немецкий B2.', cloze: 'Ziel' } },
    { id: 'cyb-a11-10-anfaenger', icon: 'Sprout', de: 'Anfänger', pos: 'noun', article: 'der', plural: 'Anfänger', ru: 'новичок, начинающий', note: 'die Anfängerin — новичок (женщина).', example: { de: 'Der Kurs ist für Anfänger.', ru: 'Курс для начинающих.', cloze: 'Anfänger' } },
    { id: 'cyb-a11-10-profi', icon: 'Award', de: 'Profi', pos: 'noun', article: 'der', plural: 'Profis', ru: 'профи, профессионал', example: { de: 'In einem Jahr bin ich ein Profi.', ru: 'Через год я буду профи.', cloze: 'Profi' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Kurs für Anfänger',
      de: `Max möchte Programmieren lernen. Er findet eine Plattform im Internet. Dort gibt es viele Kurse. Er nimmt einen Kurs für Anfänger. Der Kurs ist gratis.

Jede Lektion hat ein Tutorial und drei Übungen. Das Tutorial dauert zehn Minuten. Die ersten Übungen sind einfach. Aber die letzte Aufgabe ist schwierig. Max braucht eine Stunde. Dann sagt er: „Geschafft!“`,
      ru: `Макс хочет научиться программировать. Он находит платформу в интернете. Там много курсов. Он берёт курс для начинающих. Курс бесплатный.

В каждом уроке есть туториал и три упражнения. Туториал длится десять минут. Первые упражнения простые. Но последнее задание трудное. Максу нужен час. Потом он говорит: «Получилось!»`,
      gloss: { deutsch: 'немецкий язык', max: 'Макс (имя)', möchte: 'хочет', programmieren: 'программирование, программировать', findet: 'находит', im: 'в (in + dem)', internet: 'интернет', dort: 'там', gibt: '(es gibt) есть', es: '(es gibt) есть', viele: 'много', kurse: 'курсы', nimmt: 'берёт', für: 'для', gratis: 'бесплатный', jede: 'каждый', hat: 'имеет', drei: 'три', dauert: 'длится', zehn: 'десять', minuten: 'минут', ersten: 'первые', aber: 'но', letzte: 'последнее', braucht: 'нужно, нуждается', stunde: 'час', dann: 'потом', sagt: 'говорит', geschafft: 'получилось, справился', was: 'что', wie: 'как', lange: 'долго', teuer: 'дорогой', fünf: 'пять', zwanzig: 'двадцать', mathe: 'математика' },
      questions: [
        { q: 'Was möchte Max lernen?', ru: 'Чему хочет научиться Макс?', options: ['Programmieren', 'Deutsch', 'Mathe'], answer: 'Programmieren' },
        { q: 'Wie lange dauert das Tutorial?', ru: 'Сколько длится туториал?', options: ['Zehn Minuten', 'Eine Stunde', 'Fünf Minuten'], answer: 'Zehn Minuten' },
        { q: 'Wie ist die letzte Aufgabe?', ru: 'Какое последнее задание?', options: ['Schwierig', 'Einfach', 'Teuer'], answer: 'Schwierig' },
      ],
      translate: [
        { de: 'Der Kurs ist für Anfänger.', ru: 'Курс для начинающих.', wrongRu: ['Курс для профи.', 'Урок для начинающих.'] },
        { de: 'Die ersten Übungen sind einfach.', ru: 'Первые упражнения простые.', wrongRu: ['Первые упражнения трудные.', 'Последние упражнения простые.'] },
        { de: 'Die letzte Aufgabe ist schwierig.', ru: 'Последнее задание трудное.', wrongRu: ['Первое задание трудное.', 'Последнее задание простое.'] },
      ],
    },
    {
      lesson: 1, title: 'Der Test',
      de: `Am Ende vom Kurs gibt es einen Test. Max hat zwanzig Minuten. Er ist nervös. Anna sagt: „Du schaffst das!“

Nach dem Test sieht Max seine Punktzahl: neunzig von hundert. Er ist jetzt auf Level zwei. Max ist sehr froh.

Anna fragt: „Was ist dein Ziel?“ Max sagt: „In einem Jahr bin ich ein Profi. Dann mache ich eine App.“ Anna lacht: „Und mein Ziel ist Deutsch B2!“`,
      ru: `В конце курса есть тест. У Макса двадцать минут. Он нервничает. Анна говорит: «Ты справишься!»

После теста Макс видит свои баллы: девяносто из ста. Теперь он на втором уровне. Макс очень рад.

Анна спрашивает: «Какая у тебя цель?» Макс говорит: «Через год я буду профи. Тогда я сделаю приложение». Анна смеётся: «А моя цель — немецкий B2!»`,
      gloss: { annas: 'Анны (чей?)', max: 'Макс (имя)', anna: 'Анна (имя)', am: 'в (an + dem)', ende: 'конец', vom: 'от, (чего-то) (von + dem)', gibt: '(es gibt) есть', es: '(es gibt) есть', hat: 'имеет', zwanzig: 'двадцать', minuten: 'минут', nervös: 'нервный, нервничает', sagt: 'говорит', du: 'ты', nach: 'после; через', sieht: 'видит', seine: 'свои', neunzig: 'девяносто', von: 'из', hundert: 'сто', jetzt: 'теперь', auf: 'на', zwei: 'два', sehr: 'очень', froh: 'рад', fragt: 'спрашивает', dein: 'твоя', einem: 'один', jahr: 'год', bin: 'буду (есть я)', dann: 'тогда', mache: 'сделаю', app: 'приложение', lacht: 'смеётся', mein: 'моя', deutsch: 'немецкий', b: 'B (уровень)', wie: 'как', viel: 'много', viele: 'много', was: 'что', drei: 'три', achtzig: 'восемьдесят', eins: 'один', spiel: 'игра', ein: 'один, какой-то' },
      questions: [
        { q: 'Wie viel Zeit hat Max für den Test?', ru: 'Сколько времени у Макса на тест?', options: ['Zwanzig Minuten', 'Eine Stunde', 'Zehn Minuten'], answer: 'Zwanzig Minuten' },
        { q: 'Auf welchem Level ist Max jetzt?', ru: 'На каком уровне теперь Макс?', options: ['Level zwei', 'Level drei', 'Level eins'], answer: 'Level zwei' },
        { q: 'Was ist Annas Ziel?', ru: 'Какая цель у Анны?', options: ['Deutsch B2', 'Eine App', 'Ein Profi sein'], answer: 'Deutsch B2' },
      ],
      translate: [
        { de: 'Du schaffst das!', ru: 'Ты справишься!', wrongRu: ['Ты не справишься!', 'Я справлюсь!'] },
        { de: 'Max ist sehr froh.', ru: 'Макс очень рад.', wrongRu: ['Макс очень устал.', 'Анна очень рада.'] },
        { de: 'Was ist dein Ziel?', ru: 'Какая у тебя цель?', wrongRu: ['Какой у тебя уровень?', 'Где твой курс?'] },
      ],
    },
  ],
};
