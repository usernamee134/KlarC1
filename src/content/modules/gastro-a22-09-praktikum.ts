import type { Module } from '../types.ts';

// A2.2 gastro 09: internship — application, CV, cover letter (lesson 0); interview and trial day, acceptance (lesson 1).

export const module: Module = {
  id: 'gastro-a22-09-praktikum', sphere: 'gastro', level: 'A2.2',
  title: 'Praktikum und Bewerbung', subtitle: 'Резюме, сопроводительное письмо, собеседование, пробный день: как попасть на практику в отель.',
  words: [
    { id: 'gas-a22-09-praktikum', icon: 'Briefcase', de: 'Praktikum', pos: 'noun', article: 'das', plural: 'Praktika', ru: 'практика, стажировка', note: 'ein Praktikum machen — проходить практику. Мн. ч.: die Praktika.', collocation: { de: 'ein Praktikum machen', ru: 'проходить практику' }, example: { de: 'Sofiia möchte ein Praktikum im Hotel machen.', ru: 'София хочет пройти практику в отеле.', cloze: 'Praktikum' } },
    { id: 'gas-a22-09-praktikant', icon: 'UserRound', de: 'Praktikant', pos: 'noun', article: 'der', plural: 'Praktikanten', ru: 'практикант, стажёр', note: 'die Praktikantin — практикантка.', example: { de: 'Als Praktikantin lernt sie alle Abteilungen kennen.', ru: 'Как практикантка она знакомится со всеми отделами.', cloze: 'Praktikantin' } },
    { id: 'gas-a22-09-bewerbung', icon: 'Mail', de: 'Bewerbung', pos: 'noun', article: 'die', plural: 'Bewerbungen', ru: 'заявка (на работу), отклик', note: 'Обычно: Anschreiben + Lebenslauf + Zeugnisse.', collocation: { de: 'eine Bewerbung schicken', ru: 'отправить заявку' }, example: { de: 'Sie schickt ihre Bewerbung per E-Mail.', ru: 'Она отправляет заявку по электронной почте.', cloze: 'Bewerbung' } },
    { id: 'gas-a22-09-bewerben', icon: 'Send', de: 'sich bewerben', pos: 'verb', ru: 'подавать заявку (на работу)', forms: 'er bewirbt sich · hat sich beworben', note: 'sich bewerben um + Akk / als: Ich bewerbe mich als Servicekraft.', example: { de: 'Sie bewirbt sich um ein Praktikum.', ru: 'Она подаёт заявку на практику.', cloze: 'bewirbt' } },
    { id: 'gas-a22-09-lebenslauf', icon: 'FileUser', de: 'Lebenslauf', pos: 'noun', article: 'der', plural: 'Lebensläufe', ru: 'резюме, CV', parts: ['Lebens', 'lauf'], note: 'В Германии в таблице, по датам, часто с фото.', example: { de: 'Im Lebenslauf stehen ihre Erfahrungen.', ru: 'В резюме указан её опыт.', cloze: 'Lebenslauf' } },
    { id: 'gas-a22-09-anschreiben', icon: 'FileText', de: 'Anschreiben', pos: 'noun', article: 'das', plural: 'Anschreiben', ru: 'сопроводительное письмо', note: 'Одна страница: почему именно эта работа и эта фирма.', example: { de: 'Im Anschreiben erklärt sie ihre Motivation.', ru: 'В сопроводительном письме она объясняет свою мотивацию.', cloze: 'Anschreiben' } },
    { id: 'gas-a22-09-vorstellungsgespraech', icon: 'MessagesSquare', de: 'Vorstellungsgespräch', pos: 'noun', article: 'das', plural: 'Vorstellungsgespräche', ru: 'собеседование', parts: ['Vorstellungs', 'gespräch'], example: { de: 'Am Dienstag hat sie ein Vorstellungsgespräch.', ru: 'Во вторник у неё собеседование.', cloze: 'Vorstellungsgespräch' } },
    { id: 'gas-a22-09-probearbeiten', icon: 'ChefHat', de: 'Probearbeiten', pos: 'noun', article: 'das', ru: 'пробный рабочий день', parts: ['Probe', 'arbeiten'], note: 'В гастрономии очень распространено: 1 день поработать на пробу.', example: { de: 'Nach dem Gespräch gibt es ein Probearbeiten.', ru: 'После собеседования будет пробный день.', cloze: 'Probearbeiten' } },

    { id: 'gas-a22-09-zeugnis', icon: 'ScrollText', de: 'Zeugnis', pos: 'noun', article: 'das', plural: 'Zeugnisse', ru: 'аттестат; рекомендательная характеристика', note: 'das Schulzeugnis — школьный аттестат, das Arbeitszeugnis — характеристика с работы.', example: { de: 'Ihr Zeugnis aus der Ukraine ist übersetzt.', ru: 'Её аттестат из Украины переведён.', cloze: 'Zeugnis' } },
    { id: 'gas-a22-09-berufserfahrung', icon: 'BriefcaseBusiness', de: 'Berufserfahrung', pos: 'noun', article: 'die', ru: 'опыт работы', parts: ['Berufs', 'erfahrung'], example: { de: 'Sie hat schon etwas Berufserfahrung im Café.', ru: 'У неё уже есть немного опыта работы в кафе.', cloze: 'Berufserfahrung' } },
    { id: 'gas-a22-09-kenntnisse', icon: 'Brain', de: 'Kenntnisse', pos: 'noun', article: 'die', pluralOnly: true, ru: 'знания, навыки', note: 'Sprachkenntnisse — знание языков: Deutsch (B1), Englisch (B2), Ukrainisch (Muttersprache).', example: { de: 'Sie hat gute Englischkenntnisse.', ru: 'У неё хорошее знание английского.', cloze: 'Englischkenntnisse' } },
    { id: 'gas-a22-09-staerke', icon: 'BicepsFlexed', de: 'Stärke', pos: 'noun', article: 'die', plural: 'Stärken', ru: 'сильная сторона', note: 'Типичный вопрос: Was sind Ihre Stärken und Schwächen?', example: { de: 'Ihre Stärke ist die Freundlichkeit.', ru: 'Её сильная сторона — приветливость.', cloze: 'Stärke' } },
    { id: 'gas-a22-09-schwaeche', icon: 'BatteryLow', de: 'Schwäche', pos: 'noun', article: 'die', plural: 'Schwächen', ru: 'слабая сторона', note: 'Лучше назвать реальную слабость и сказать, как вы над ней работаете.', example: { de: 'Meine Schwäche ist noch die Grammatik.', ru: 'Моя слабая сторона — пока ещё грамматика.', cloze: 'Schwäche' } },
    { id: 'gas-a22-09-flexibel', icon: 'Shuffle', de: 'flexibel', pos: 'adj', ru: 'гибкий', note: 'zeitlich flexibel — готов работать в разное время (в гастрономии очень ценится).', example: { de: 'Ich bin zeitlich flexibel.', ru: 'Я могу работать в разное время.', cloze: 'flexibel' } },
    { id: 'gas-a22-09-zusage', icon: 'CircleCheck', de: 'Zusage', pos: 'noun', article: 'die', plural: 'Zusagen', ru: 'положительный ответ, согласие', note: 'eine Zusage bekommen — получить приглашение / «да».', example: { de: 'Nach einer Woche bekommt sie eine Zusage.', ru: 'Через неделю она получает положительный ответ.', cloze: 'Zusage' } },
    { id: 'gas-a22-09-absage', icon: 'CircleX', de: 'Absage', pos: 'noun', article: 'die', plural: 'Absagen', ru: 'отказ', note: 'Отказ — это нормально: Absagen gehören dazu.', example: { de: 'Von zwei Hotels hat sie eine Absage bekommen.', ru: 'От двух отелей она получила отказ.', cloze: 'Absage' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Die Bewerbung',
      de: `Sofiia ist neunzehn und kommt aus Dnipro. Sie lebt seit zwei Jahren in Hamburg und spricht Deutsch auf B1-Niveau. Sie möchte Hotelfachfrau werden, aber zuerst ein Praktikum machen.

Oksana hilft ihr bei der Bewerbung. Der Lebenslauf ist kurz und klar: Schule in der Ukraine, Sprachkurs in Hamburg, ein Minijob im Café. Ihr Zeugnis aus der Ukraine ist schon übersetzt. Unter „Kenntnisse“ schreibt Sofiia: Ukrainisch, Deutsch, gute Englischkenntnisse.

Im Anschreiben erklärt sie, warum sie sich gerade beim Lindenhof bewirbt: „Ich arbeite gern mit Menschen und bin zeitlich flexibel.“ Sie schickt die Bewerbung an drei Hotels. Von zwei Hotels kommt leider eine Absage.`,
      ru: `Софии девятнадцать, она из Днепра. Она два года живёт в Гамбурге и говорит по-немецки на уровне B1. Она хочет стать специалистом гостиничного дела, но сначала пройти практику.

Оксана помогает ей с заявкой. Резюме короткое и ясное: школа в Украине, языковые курсы в Гамбурге, подработка в кафе. Её аттестат из Украины уже переведён. В графе «Навыки» София пишет: украинский, немецкий, хорошее знание английского.

В сопроводительном письме она объясняет, почему подаёт заявку именно в «Линденхоф»: «Я люблю работать с людьми и могу работать в разное время». Она отправляет заявку в три отеля. От двух отелей, к сожалению, приходит отказ.`,
      gloss: { b: 'B (уровень языка B1)', sofiia: 'София (имя)', oksana: 'Оксана (имя)', dnipro: 'Днепр', lindenhof: 'Линденхоф (название)', hamburg: 'Гамбург', neunzehn: 'девятнадцать', lebt: 'живёт', seit: 'уже, с (о времени)', zwei: 'два', jahren: 'лет, года', spricht: 'говорит', deutsch: 'немецкий', niveau: 'уровень', hotelfachfrau: 'специалист гостиничного дела', werden: 'стать', zuerst: 'сначала', hilft: 'помогает', kurz: 'короткий', klar: 'ясный', schule: 'школа', ukraine: 'Украина', sprachkurs: 'языковые курсы', minijob: 'мини-работа (подработка)', café: 'кафе', übersetzt: 'переведён', schreibt: 'пишет', ukrainisch: 'украинский', gute: 'хорошие', erklärt: 'объясняет', warum: 'почему', gerade: 'именно', arbeite: 'работаю', gern: 'охотно, с удовольствием', menschen: 'люди', zeitlich: 'по времени', schickt: 'отправляет', drei: 'три', hotels: 'отели', leider: 'к сожалению', woher: 'откуда', was: 'что', wie: 'как', viele: 'много', odesa: 'Одесса', kiew: 'Киев', englisch: 'английский' },
      questions: [
        { q: 'Woher kommt Sofiia?', ru: 'Откуда София?', options: ['Aus Dnipro', 'Aus Odesa', 'Aus Kiew'], answer: 'Aus Dnipro' },
        { q: 'Was möchte Sofiia zuerst machen?', ru: 'Что София хочет сделать сначала?', options: ['Ein Praktikum', 'Einen Sprachkurs', 'Ein Café eröffnen'], answer: 'Ein Praktikum' },
        { q: 'Wie viele Absagen bekommt sie?', ru: 'Сколько отказов она получает?', options: ['Zwei', 'Drei', 'Keine'], answer: 'Zwei' },
      ],
      translate: [
        { de: 'Sie möchte ein Praktikum machen.', ru: 'Она хочет пройти практику.', wrongRu: ['Она хочет пройти курсы.', 'Она не хочет проходить практику.'] },
        { de: 'Ich bin zeitlich flexibel.', ru: 'Я могу работать в разное время.', wrongRu: ['Я могу работать только утром.', 'У меня нет времени.'] },
        { de: 'Von zwei Hotels kommt eine Absage.', ru: 'От двух отелей приходит отказ.', wrongRu: ['От двух отелей приходит согласие.', 'От трёх отелей приходит отказ.'] },
      ],
    },
    {
      lesson: 1, title: 'Das Vorstellungsgespräch',
      de: `Der Lindenhof lädt Sofiia zu einem Vorstellungsgespräch ein. Sie ist nervös, aber gut vorbereitet. Frau Albers fragt: „Warum möchten Sie in der Hotellerie arbeiten?“ Sofiia antwortet: „Ich mag den Kontakt mit Gästen aus der ganzen Welt.“

Dann kommt die typische Frage: „Was sind Ihre Stärken und Schwächen?“ Sofiia sagt ehrlich: „Meine Stärke ist die Freundlichkeit, ich bleibe auch im Stress ruhig. Meine Schwäche ist noch die Grammatik, aber ich lerne jeden Tag.“

Nach dem Gespräch gibt es ein Probearbeiten. Sofiia hilft Iryna an der Rezeption und Oksana im Frühstücksraum. Eine Woche später kommt die Zusage: drei Monate Praktikum, danach vielleicht eine Ausbildung.`,
      ru: `«Линденхоф» приглашает Софию на собеседование. Она нервничает, но хорошо подготовилась. Госпожа Альберс спрашивает: «Почему вы хотите работать в гостиничной сфере?» София отвечает: «Мне нравится общаться с гостями со всего мира».

Потом следует типичный вопрос: «Каковы ваши сильные и слабые стороны?» София честно говорит: «Моя сильная сторона — приветливость, я остаюсь спокойной даже в стрессе. Моя слабая сторона — пока ещё грамматика, но я учусь каждый день».

После собеседования будет пробный день. София помогает Ирине на ресепшене и Оксане в зале для завтраков. Через неделю приходит положительный ответ: три месяца практики, а потом, возможно, профобучение.`,
      gloss: { sofiias: 'Софии', sofiia: 'София (имя)', albers: 'Альберс (фамилия)', iryna: 'Ирина (имя)', oksana: 'Оксана (имя)', lindenhof: 'Линденхоф (название)', lädt: '(lädt ein) приглашает', ein: '(einladen) приглашать; один', nervös: 'нервничает', vorbereitet: 'подготовлена', fragt: 'спрашивает', warum: 'почему', hotellerie: 'гостиничная сфера', arbeiten: 'работать', antwortet: 'отвечает', mag: 'люблю, нравится', kontakt: 'контакт, общение', gästen: 'гостями', ganzen: 'всего', welt: 'мир', typische: 'типичный', frage: 'вопрос', ehrlich: 'честно', freundlichkeit: 'приветливость', bleibe: 'остаюсь', stress: 'стресс', ruhig: 'спокойный', grammatik: 'грамматика', lerne: 'учусь', jeden: 'каждый', gespräch: 'разговор, собеседование', hilft: 'помогает', rezeption: 'ресепшен', frühstücksraum: 'зал для завтраков', woche: 'неделя', später: 'спустя, позже', drei: 'три', monate: 'месяца', danach: 'потом', vielleicht: 'возможно', ausbildung: 'профобучение', wo: 'где', was: 'что', küche: 'кухня', sechs: 'шесть' },
      questions: [
        { q: 'Was ist Sofiias Schwäche?', ru: 'Какая у Софии слабая сторона?', options: ['Die Grammatik', 'Die Freundlichkeit', 'Der Stress'], answer: 'Die Grammatik' },
        { q: 'Wo hilft Sofiia beim Probearbeiten?', ru: 'Где София помогает в пробный день?', options: ['An der Rezeption und im Frühstücksraum', 'In der Küche', 'Im Büro'], answer: 'An der Rezeption und im Frühstücksraum' },
        { q: 'Wie lange dauert das Praktikum?', ru: 'Сколько длится практика?', options: ['Drei Monate', 'Eine Woche', 'Sechs Monate'], answer: 'Drei Monate' },
      ],
      translate: [
        { de: 'Was sind Ihre Stärken und Schwächen?', ru: 'Каковы ваши сильные и слабые стороны?', wrongRu: ['Каков ваш опыт работы?', 'Почему вы хотите эту работу?'] },
        { de: 'Nach dem Gespräch gibt es ein Probearbeiten.', ru: 'После собеседования будет пробный день.', wrongRu: ['Перед собеседованием будет пробный день.', 'После собеседования будет экзамен.'] },
        { de: 'Eine Woche später kommt die Zusage.', ru: 'Через неделю приходит положительный ответ.', wrongRu: ['Через неделю приходит отказ.', 'Через месяц приходит положительный ответ.'] },
      ],
    },
  ],
};
