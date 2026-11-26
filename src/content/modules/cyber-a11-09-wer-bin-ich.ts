import type { Module } from '../types.ts';

// A1.1 cyber 09: who am I online — name, nickname, age, country, language (lesson 0); a user account, avatar, hobbies, meeting online (lesson 1).

export const module: Module = {
  id: 'cyber-a11-09-wer-bin-ich', sphere: 'cyber', level: 'A1.1',
  title: 'Wer bin ich online?', subtitle: 'Имя, ник, возраст, страна, языки: представиться в сети.',
  words: [
    { id: 'cyb-a11-09-heissen', icon: 'IdCard', de: 'heißen', pos: 'verb', ru: 'зваться, называться', forms: 'er heißt · hat geheißen', note: 'Wie heißt du? — Как тебя зовут? Ich heiße Anna.', example: { de: 'Ich heiße Anna.', ru: 'Меня зовут Анна.', cloze: 'heiße' } },
    { id: 'cyb-a11-09-spitzname', icon: 'AtSign', de: 'Spitzname', pos: 'noun', article: 'der', plural: 'Spitznamen', ru: 'прозвище, ник', parts: ['Spitz', 'name'], note: 'Онлайн также der Nickname.', example: { de: 'Mein Spitzname im Spiel ist „wienfox“.', ru: 'Мой ник в игре — «wienfox».', cloze: 'Spitzname' } },
    { id: 'cyb-a11-09-alter', icon: 'Cake', de: 'Alter', pos: 'noun', article: 'das', ru: 'возраст', note: 'Wie alt bist du? — Сколько тебе лет?', example: { de: 'Das Alter steht im Profil.', ru: 'Возраст указан в профиле.', cloze: 'Alter' } },
    { id: 'cyb-a11-09-alt', icon: 'Hourglass', de: 'alt', pos: 'adj', ru: 'старый; (о возрасте) лет', note: 'Ich bin zwanzig Jahre alt. — Мне двадцать лет.', example: { de: 'Max ist siebzehn Jahre alt.', ru: 'Максу семнадцать лет.', cloze: 'alt' } },
    { id: 'cyb-a11-09-land', icon: 'Flag', de: 'Land', pos: 'noun', article: 'das', plural: 'Länder', ru: 'страна; деревня (на Land)', example: { de: 'Aus welchem Land kommst du?', ru: 'Из какой ты страны?', cloze: 'Land' } },
    { id: 'cyb-a11-09-kommen-aus', icon: 'MapPin', de: 'kommen aus', pos: 'phrase', ru: 'быть родом из', note: 'Ich komme aus der Ukraine. — Я из Украины (с артиклем!). Ich komme aus Österreich.', example: { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', cloze: 'komme aus' } },
    { id: 'cyb-a11-09-oesterreich', icon: 'Flag', de: 'Österreich', pos: 'noun', article: 'das', ru: 'Австрия', note: 'Без артикля: in Österreich, aus Österreich. der Österreicher — австриец.', example: { de: 'Anna wohnt jetzt in Österreich.', ru: 'Анна теперь живёт в Австрии.', cloze: 'Österreich' } },
    { id: 'cyb-a11-09-sprache', icon: 'Languages', de: 'Sprache', pos: 'noun', article: 'die', plural: 'Sprachen', ru: 'язык (речь)', example: { de: 'Anna spricht drei Sprachen.', ru: 'Анна говорит на трёх языках.', cloze: 'Sprachen' } },

    { id: 'cyb-a11-09-stadt', icon: 'Building2', de: 'Stadt', pos: 'noun', article: 'die', plural: 'Städte', ru: 'город', example: { de: 'Wien ist eine große Stadt.', ru: 'Вена — большой город.', cloze: 'Stadt' } },
    { id: 'cyb-a11-09-sich-vorstellen', icon: 'Hand', de: 'sich vorstellen', pos: 'verb', ru: 'представляться', forms: 'er stellt sich vor · hat sich vorgestellt', note: 'Darf ich mich vorstellen? — Разрешите представиться.', example: { de: 'Bitte stell dich kurz vor.', ru: 'Пожалуйста, коротко представься.', cloze: 'stell' } },
    { id: 'cyb-a11-09-nutzer', icon: 'User', de: 'Nutzer', pos: 'noun', article: 'der', plural: 'Nutzer', ru: 'пользователь', note: 'die Nutzerin — пользовательница. Также der Benutzer.', example: { de: 'Das Forum hat tausend Nutzer.', ru: 'На форуме тысяча пользователей.', cloze: 'Nutzer' } },
    { id: 'cyb-a11-09-avatar', icon: 'CircleUserRound', de: 'Avatar', pos: 'noun', article: 'der', plural: 'Avatare', ru: 'аватар', example: { de: 'Mein Avatar ist eine Katze.', ru: 'Мой аватар — кошка.', cloze: 'Avatar' } },
    { id: 'cyb-a11-09-hobby', icon: 'Bike', de: 'Hobby', pos: 'noun', article: 'das', plural: 'Hobbys', ru: 'хобби', example: { de: 'Mein Hobby ist Gitarre spielen.', ru: 'Моё хобби — игра на гитаре.', cloze: 'Hobby' } },
    { id: 'cyb-a11-09-interesse', icon: 'Star', de: 'Interesse', pos: 'noun', article: 'das', plural: 'Interessen', ru: 'интерес', note: 'sich interessieren für + Akk — интересоваться чем-то.', example: { de: 'Meine Interessen sind Mathe und Musik.', ru: 'Мои интересы — математика и музыка.', cloze: 'Interessen' } },
    { id: 'cyb-a11-09-forum', icon: 'MessagesSquare', de: 'Forum', pos: 'noun', article: 'das', plural: 'Foren', ru: 'форум', example: { de: 'Ich frage im Forum.', ru: 'Я спрошу на форуме.', cloze: 'Forum' } },
    { id: 'cyb-a11-09-kennenlernen', icon: 'Handshake', de: 'kennenlernen', pos: 'verb', ru: 'знакомиться', forms: 'er lernt kennen · hat kennengelernt', note: 'Schön, dich kennenzulernen! — Рад(а) знакомству!', example: { de: 'Ich möchte dich kennenlernen.', ru: 'Я хотел бы с тобой познакомиться.', cloze: 'kennenlernen' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Hallo, ich bin Anna',
      de: `Anna schreibt in einem Forum für Studenten. Sie stellt sich vor:

„Hallo! Ich heiße Anna. Ich bin zwanzig Jahre alt. Ich komme aus der Ukraine, aus Lwiw. Jetzt wohne ich in Österreich, in Wien. Wien ist eine schöne Stadt. Ich spreche drei Sprachen: Ukrainisch, Englisch und ein bisschen Deutsch. Mein Spitzname hier ist ‚anna.wien‘.“`,
      ru: `Анна пишет на форуме для студентов. Она представляется:

«Привет! Меня зовут Анна. Мне двадцать лет. Я из Украины, из Львова. Сейчас я живу в Австрии, в Вене. Вена — красивый город. Я говорю на трёх языках: украинском, английском и немного на немецком. Мой ник здесь — „anna.wien“».`,
      gloss: { anna: 'Анна (имя)', schreibt: 'пишет', in: 'в, на', einem: 'одном, каком-то', für: 'для', studenten: 'студенты', stellt: '(stellt sich vor) представляется', sich: 'себя, -ся', vor: '(vorstellen) представлять', hallo: 'привет', bin: 'есть (я); мне (лет)', zwanzig: 'двадцать', jahre: 'лет', ukraine: 'Украина', lwiw: 'Львов', jetzt: 'сейчас', wohne: 'живу', wien: 'Вена', schöne: 'красивый', spreche: 'говорю', drei: 'три', ukrainisch: 'украинский', englisch: 'английский', bisschen: '(ein bisschen) немного', deutsch: 'немецкий', mein: 'мой', hier: 'здесь', wie: 'как', woher: 'откуда', wo: 'где', viele: 'много', was: 'что', graz: 'Грац', kiew: 'Киев', zwei: 'два', vier: 'четыре', 'anna.wien': 'ник Анны' },
      questions: [
        { q: 'Wie alt ist Anna?', ru: 'Сколько лет Анне?', options: ['Zwanzig', 'Siebzehn', 'Drei'], answer: 'Zwanzig' },
        { q: 'Wo wohnt Anna jetzt?', ru: 'Где Анна живёт сейчас?', options: ['In Wien', 'In Lwiw', 'In Graz'], answer: 'In Wien' },
        { q: 'Wie viele Sprachen spricht Anna?', ru: 'На скольких языках говорит Анна?', options: ['Drei', 'Zwei', 'Vier'], answer: 'Drei' },
      ],
      translate: [
        { de: 'Ich komme aus der Ukraine.', ru: 'Я из Украины.', wrongRu: ['Я живу в Украине.', 'Я из Австрии.'] },
        { de: 'Ich bin zwanzig Jahre alt.', ru: 'Мне двадцать лет.', wrongRu: ['Мне тридцать лет.', 'Я учусь двадцать лет.'] },
        { de: 'Wien ist eine schöne Stadt.', ru: 'Вена — красивый город.', wrongRu: ['Вена — большая страна.', 'Львов — красивый город.'] },
      ],
    },
    {
      lesson: 1, title: 'Ein neuer Nutzer',
      de: `Im Forum gibt es einen neuen Nutzer. Sein Spitzname ist „mathe_fox“. Sein Avatar ist ein Fuchs. Er schreibt: „Hallo! Ich bin Dmytro. Ich komme auch aus der Ukraine, aus Kiew. Mein Hobby ist Schach. Meine Interessen sind Mathe und Programmieren.“

Anna antwortet: „Hallo Dmytro! Ich studiere auch an der TU Wien. Schön, dich kennenzulernen!“ Am Freitag trinken die beiden einen Kaffee in der Mensa.`,
      ru: `На форуме новый пользователь. Его ник — «mathe_fox». Его аватар — лиса. Он пишет: «Привет! Я Дмитро. Я тоже из Украины, из Киева. Моё хобби — шахматы. Мои интересы — математика и программирование».

Анна отвечает: «Привет, Дмитро! Я тоже учусь в TU Wien. Приятно познакомиться!» В пятницу они вдвоём пьют кофе в столовой университета.`,
      gloss: { kennenzulernen: 'познакомиться', dmytros: 'Дмитро (чей?)', anna: 'Анна (имя)', dmytro: 'Дмитро (имя)', 'mathe_fox': 'ник Дмитро', mathe: 'математика', fox: 'лиса (англ.)', im: 'в, на (in + dem)', gibt: '(es gibt) есть', es: '(es gibt) есть', neuen: 'нового', sein: 'его', fuchs: 'лиса', schreibt: 'пишет', hallo: 'привет', bin: 'есть (я)', auch: 'тоже', ukraine: 'Украина', kiew: 'Киев', mein: 'моё', schach: 'шахматы', meine: 'мои', programmieren: 'программирование', antwortet: 'отвечает', studiere: 'учусь (в вузе)', an: 'в, при', tu: 'TU (Технический университет)', wien: 'Вена', schön: 'приятно', dich: 'тебя', am: 'в (an + dem)', freitag: 'пятница', trinken: 'пьют', beiden: '(die beiden) оба, вдвоём', kaffee: 'кофе', mensa: 'столовая (в вузе)', was: 'что', woher: 'откуда', wo: 'где', katze: 'кошка', hund: 'собака', lwiw: 'Львов', graz: 'Грац', musik: 'музыка', bibliothek: 'библиотека' },
      questions: [
        { q: 'Was ist Dmytros Avatar?', ru: 'Какой аватар у Дмитро?', options: ['Ein Fuchs', 'Eine Katze', 'Ein Hund'], answer: 'Ein Fuchs' },
        { q: 'Woher kommt Dmytro?', ru: 'Откуда Дмитро?', options: ['Aus Kiew', 'Aus Lwiw', 'Aus Graz'], answer: 'Aus Kiew' },
        { q: 'Wo trinken Anna und Dmytro Kaffee?', ru: 'Где Анна и Дмитро пьют кофе?', options: ['In der Mensa', 'In der Bibliothek', 'Im Forum'], answer: 'In der Mensa' },
      ],
      translate: [
        { de: 'Mein Hobby ist Schach.', ru: 'Моё хобби — шахматы.', wrongRu: ['Моё хобби — музыка.', 'Его хобби — шахматы.'] },
        { de: 'Sein Avatar ist ein Fuchs.', ru: 'Его аватар — лиса.', wrongRu: ['Его аватар — кошка.', 'Её аватар — лиса.'] },
        { de: 'Schön, dich kennenzulernen!', ru: 'Приятно познакомиться!', wrongRu: ['Рад тебя видеть снова!', 'Пока, до завтра!'] },
      ],
    },
  ],
};
