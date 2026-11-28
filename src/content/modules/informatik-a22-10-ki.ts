import type { Module } from '../types.ts';

// A2.2 informatik 10: training a model in the lab (lesson 0), language models, image recognition and bias (lesson 1).

export const module: Module = {
  id: 'informatik-a22-10-ki', sphere: 'informatik', level: 'A2.2',
  title: 'Künstliche Intelligenz', subtitle: 'Модель, обучение, набор данных, смещение: базовые слова машинного обучения.',
  words: [
    { id: 'inf-a22-10-modell', icon: 'BrainCircuit', de: 'Modell', pos: 'noun', article: 'das', plural: 'Modelle', ru: 'модель', collocation: { de: 'ein Modell trainieren', ru: 'обучить модель', accept: ['das Modell trainieren'] }, example: { de: 'Das Modell erkennt Katzen auf Fotos.', ru: 'Модель распознаёт кошек на фотографиях.', cloze: 'Modell' } },
    { id: 'inf-a22-10-trainieren', icon: 'Dumbbell', de: 'trainieren', pos: 'verb', ru: 'обучать (модель); тренировать(ся)', forms: 'er trainiert · hat trainiert', note: '+ Akk: ein Modell trainieren. Обучение модели — das Training.', example: { de: 'Wir trainieren das Modell die ganze Nacht.', ru: 'Мы обучаем модель всю ночь.', cloze: 'trainieren' } },
    { id: 'inf-a22-10-vorhersage', icon: 'TrendingUp', imageQuery: 'weather forecast', de: 'Vorhersage', pos: 'noun', article: 'die', plural: 'Vorhersagen', ru: 'предсказание, прогноз', collocation: { de: 'eine Vorhersage treffen', ru: 'сделать прогноз', accept: ['eine Vorhersage machen'] }, example: { de: 'Die Vorhersage des Modells war richtig.', ru: 'Предсказание модели было верным.', cloze: 'Vorhersage' } },
    { id: 'inf-a22-10-datensatz', icon: 'Table', imageQuery: 'dataset spreadsheet', de: 'Datensatz', pos: 'noun', article: 'der', plural: 'Datensätze', ru: 'набор данных, датасет; запись (в БД)', parts: ['Daten', 'satz'], note: 'В машинном обучении — набор данных; в базах данных — одна запись.', example: { de: 'Der Datensatz enthält tausend Bilder von Vögeln.', ru: 'Набор данных содержит тысячу изображений птиц.', cloze: 'Datensatz' } },
    { id: 'inf-a22-10-trainingsdaten', icon: 'DatabaseZap', de: 'Trainingsdaten', pos: 'noun', article: 'die', pluralOnly: true, ru: 'обучающие данные', parts: ['Trainings', 'daten'], note: 'Только мн. ч. Пара: die Testdaten — тестовые данные.', example: { de: 'Die Trainingsdaten müssen gut beschriftet sein.', ru: 'Обучающие данные должны быть хорошо размечены.', cloze: 'Trainingsdaten' } },
    { id: 'inf-a22-10-genauigkeit', icon: 'Target', imageQuery: 'target bullseye', de: 'Genauigkeit', pos: 'noun', article: 'die', ru: 'точность', note: 'genau — точный. Обычно без мн. ч.', collocation: { de: 'eine hohe Genauigkeit', ru: 'высокая точность' }, example: { de: 'Die Genauigkeit liegt jetzt bei neunzig Prozent.', ru: 'Точность сейчас составляет девяносто процентов.', cloze: 'Genauigkeit' } },
    { id: 'inf-a22-10-merkmal', icon: 'Tag', de: 'Merkmal', pos: 'noun', article: 'das', plural: 'Merkmale', ru: 'признак, характеристика', example: { de: 'Die Farbe ist ein wichtiges Merkmal.', ru: 'Цвет — важный признак.', cloze: 'Merkmal' } },
    { id: 'inf-a22-10-erkennen', icon: 'ScanEye', de: 'erkennen', pos: 'verb', ru: 'распознавать, узнавать', forms: 'er erkennt · hat erkannt', note: 'Неотделяемая приставка er-. + Akk.', collocation: { de: 'Gesichter erkennen', ru: 'распознавать лица' }, example: { de: 'Das Programm erkennt Gesichter auf Fotos.', ru: 'Программа распознаёт лица на фотографиях.', cloze: 'erkennt' } },

    { id: 'inf-a22-10-kuenstliche-intelligenz', icon: 'Brain', imageQuery: 'humanoid robot', de: 'künstliche Intelligenz', pos: 'noun', article: 'die', ru: 'искусственный интеллект', note: 'Сокращение: die KI (англ. AI). Прилагательное склоняется: der künstlichen Intelligenz.', example: { de: 'Künstliche Intelligenz verändert viele Berufe.', ru: 'Искусственный интеллект меняет многие профессии.', cloze: 'Künstliche Intelligenz' } },
    { id: 'inf-a22-10-neuronales-netz', icon: 'Network', imageQuery: 'artificial neural network diagram', de: 'neuronales Netz', pos: 'noun', article: 'das', plural: 'neuronale Netze', ru: 'нейронная сеть', note: 'Прилагательное склоняется: ein neuronales Netz, das neuronale Netz.', example: { de: 'Ein neuronales Netz besteht aus vielen Schichten.', ru: 'Нейронная сеть состоит из многих слоёв.', cloze: 'neuronales Netz' } },
    { id: 'inf-a22-10-sprachmodell', icon: 'MessagesSquare', de: 'Sprachmodell', pos: 'noun', article: 'das', plural: 'Sprachmodelle', ru: 'языковая модель', parts: ['Sprach', 'modell'], collocation: { de: 'ein großes Sprachmodell', ru: 'большая языковая модель' }, example: { de: 'Ein Sprachmodell schreibt Texte Wort für Wort.', ru: 'Языковая модель пишет тексты слово за словом.', cloze: 'Sprachmodell' } },
    { id: 'inf-a22-10-chatbot', icon: 'Bot', imageQuery: 'chatbot conversation on smartphone', de: 'Chatbot', pos: 'noun', article: 'der', plural: 'Chatbots', ru: 'чат-бот', example: { de: 'Der Chatbot beantwortet Fragen von Kunden.', ru: 'Чат-бот отвечает на вопросы клиентов.', cloze: 'Chatbot' } },
    { id: 'inf-a22-10-bilderkennung', icon: 'ScanFace', imageQuery: 'face recognition', de: 'Bilderkennung', pos: 'noun', article: 'die', ru: 'распознавание изображений', parts: ['Bild', 'erkennung'], example: { de: 'Selbstfahrende Autos brauchen eine gute Bilderkennung.', ru: 'Беспилотным автомобилям нужно хорошее распознавание изображений.', cloze: 'Bilderkennung' } },
    { id: 'inf-a22-10-muster', icon: 'Grid3x3', imageQuery: 'pattern texture', de: 'Muster', pos: 'noun', article: 'das', plural: 'Muster', ru: 'закономерность, шаблон; узор', collocation: { de: 'Muster erkennen', ru: 'распознавать закономерности' }, example: { de: 'Das Modell findet Muster in den Daten.', ru: 'Модель находит закономерности в данных.', cloze: 'Muster' } },
    { id: 'inf-a22-10-verzerrung', icon: 'Scale', de: 'Verzerrung', pos: 'noun', article: 'die', plural: 'Verzerrungen', ru: 'смещение, искажение (bias)', note: 'В ИИ также говорят der Bias.', example: { de: 'Eine Verzerrung in den Daten führt zu unfairen Ergebnissen.', ru: 'Смещение в данных приводит к несправедливым результатам.', cloze: 'Verzerrung' } },
    { id: 'inf-a22-10-auswerten', icon: 'ChartColumn', de: 'auswerten', pos: 'verb', ru: 'анализировать, обрабатывать (результаты)', forms: 'er wertet aus · hat ausgewertet', note: 'Отделяемая приставка: sie wertet die Ergebnisse aus. + Akk.', collocation: { de: 'Ergebnisse auswerten', ru: 'анализировать результаты', accept: ['die Ergebnisse auswerten'] }, example: { de: 'Morgen werten wir die Ergebnisse aus.', ru: 'Завтра мы проанализируем результаты.', cloze: 'werten' } },
  ],
  readings: [
    {
      lesson: 0, title: 'Ein Modell für Vögel',
      de: `Amira arbeitet bei einem Start-up in Freiburg, das Software für Naturschutz entwickelt. Ihr Modell soll auf Fotos Vögel erkennen, zum Beispiel Amseln und Spatzen.

Zuerst brauchte Amira einen guten Datensatz. Freiwillige aus einem Naturschutzverein hatten tausende Fotos gesammelt und auf jedem Foto den Namen des Vogels notiert. Diese Trainingsdaten waren sehr wertvoll.

Dann trainierte Amira das Modell. Es lernte selbst, welche Merkmale wichtig sind: die Farbe, die Form des Schnabels, die Größe. Danach testete sie das Modell mit neuen Fotos, die es noch nie gesehen hatte. Die Genauigkeit war am Anfang nur mittelmäßig, denn viele Vorhersagen waren falsch. Mit mehr Daten wurde das Modell aber deutlich besser.`,
      ru: `Амира работает в стартапе во Фрайбурге, который разрабатывает ПО для охраны природы. Её модель должна распознавать птиц на фотографиях, например дроздов и воробьёв.

Сначала Амире нужен был хороший набор данных. Волонтёры из общества охраны природы собрали тысячи фотографий и на каждой записали название птицы. Эти обучающие данные были очень ценными.

Потом Амира обучила модель. Модель сама научилась, какие признаки важны: цвет, форма клюва, размер. После этого Амира протестировала модель на новых фотографиях, которых та ещё никогда не видела. Точность сначала была средней, потому что многие предсказания были неверными. Но с большим количеством данных модель стала заметно лучше.`,
      gloss: { notiert: 'записывает, записал', besser: 'лучше', amira: 'Амира (имя)', freiburg: 'Фрайбург', naturschutz: 'охрана природы', vögel: 'птицы', amseln: 'дрозды', spatzen: 'воробьи', freiwillige: 'волонтёры', naturschutzverein: 'общество охраны природы', tausende: 'тысячи', vogels: 'птицы (чей?)', wertvoll: 'ценный', trainierte: 'обучила', schnabels: 'клюва', mittelmäßig: 'средний, посредственный', deutlich: 'заметно', amiras: 'Амиры (чей?)', perfekt: 'идеальный', 'start-up': 'стартап', software: 'программа, ПО', brauchte: 'нужен был', lernte: 'училась, научилась', farbe: 'цвет', testete: 'протестировала', anfang: 'начало', autos: 'машины',},
      questions: [
        { q: 'Was soll Amiras Modell erkennen?', ru: 'Что должна распознавать модель Амиры?', options: ['Vögel auf Fotos', 'Gesichter', 'Autos'], answer: 'Vögel auf Fotos' },
        { q: 'Wer hat die Fotos gesammelt?', ru: 'Кто собрал фотографии?', options: ['Freiwillige aus einem Verein', 'Amira allein', 'Ein Chatbot'], answer: 'Freiwillige aus einem Verein' },
        { q: 'Wie war die Genauigkeit am Anfang?', ru: 'Какой была точность сначала?', options: ['Mittelmäßig', 'Perfekt', 'Null'], answer: 'Mittelmäßig' },
      ],
      translate: [
        { de: 'Das Modell erkennt Vögel.', ru: 'Модель распознаёт птиц.', wrongRu: ['Модель рисует птиц.', 'Модель не видит птиц.'] },
        { de: 'Die Trainingsdaten sind wertvoll.', ru: 'Обучающие данные ценные.', wrongRu: ['Обучающие данные бесполезные.', 'Тестовые данные ценные.'] },
        { de: 'Mit mehr Daten wurde das Modell besser.', ru: 'С большим количеством данных модель стала лучше.', wrongRu: ['С большим количеством данных модель стала хуже.', 'Модели не нужны данные.'] },
      ],
    },
    {
      lesson: 1, title: 'Kann man der KI vertrauen?',
      de: `Im Start-up gibt es jeden Monat ein Team-Frühstück mit einem Vortrag. Diesmal ging es um Chancen und Risiken der künstlichen Intelligenz. Tobias zeigte, wie ein Chatbot funktioniert: Dahinter steht ein großes Sprachmodell, also ein neuronales Netz, das mit riesigen Mengen Text trainiert wurde. Es findet Muster in der Sprache und schreibt so neue Sätze.

Dann sprach Amira über Bilderkennung. Ein bekanntes System erkannte Gesichter von Menschen mit heller Haut viel besser als Gesichter von Menschen mit dunkler Haut. Der Grund war eine Verzerrung in den Daten: Es gab fast nur Fotos von hellen Gesichtern.

Die Chefin sagte am Ende: „Man muss die Ergebnisse immer kritisch auswerten. Ein Modell ist nur so gut wie seine Daten.“`,
      ru: `В стартапе каждый месяц бывает командный завтрак с докладом. На этот раз речь шла о возможностях и рисках искусственного интеллекта. Тобиас показал, как работает чат-бот: за ним стоит большая языковая модель, то есть нейронная сеть, обученная на огромных объёмах текста. Она находит закономерности в языке и так пишет новые предложения.

Потом Амира рассказала о распознавании изображений. Одна известная система распознавала лица людей со светлой кожей гораздо лучше, чем лица людей с тёмной кожей. Причиной было смещение в данных: там были почти только фотографии светлых лиц.

В конце начальница сказала: «Результаты всегда нужно оценивать критически. Модель хороша ровно настолько, насколько хороши её данные».`,
      gloss: { haut: 'кожа', besser: 'лучше', grund: 'причина', 'team-frühstück': 'командный завтрак', vortrag: 'доклад', chancen: 'возможности, шансы', künstlichen: 'искусственного', dahinter: 'за этим', riesigen: 'огромными', sprach: 'говорила (sprechen)', amira: 'Амира (имя)', bekanntes: 'известная', dunkler: 'тёмной', hellen: 'светлых', gesichtern: 'лицах, лица', langsamer: 'медленный', ki: 'ИИ (искусственный интеллект)', 'start-up': 'стартап', diesmal: 'на этот раз', tobias: 'Тобиас (имя)', zeigte: 'показала', großes: 'большое', system: 'система', menschen: 'люди', heller: 'светлой', chefin: 'начальница', mensch: 'человек',},
      questions: [
        { q: 'Was steht hinter einem Chatbot?', ru: 'Что стоит за чат-ботом?', options: ['Ein großes Sprachmodell', 'Ein Mensch', 'Eine Datenbank mit Antworten'], answer: 'Ein großes Sprachmodell' },
        { q: 'Was war das Problem bei der Bilderkennung?', ru: 'В чём была проблема распознавания изображений?', options: ['Eine Verzerrung in den Daten', 'Zu wenig Speicher', 'Ein langsamer Server'], answer: 'Eine Verzerrung in den Daten' },
        { q: 'Was sagt die Chefin am Ende?', ru: 'Что говорит начальница в конце?', options: ['Ein Modell ist nur so gut wie seine Daten.', 'KI macht keine Fehler.', 'Man braucht keine Daten.'], answer: 'Ein Modell ist nur so gut wie seine Daten.' },
      ],
      translate: [
        { de: 'Das Modell findet Muster in der Sprache.', ru: 'Модель находит закономерности в языке.', wrongRu: ['Модель находит ошибки в коде.', 'Модель не понимает язык.'] },
        { de: 'Die Daten haben eine Verzerrung.', ru: 'В данных есть смещение.', wrongRu: ['Данные идеальные.', 'Данных нет.'] },
        { de: 'Man muss die Ergebnisse kritisch auswerten.', ru: 'Результаты нужно оценивать критически.', wrongRu: ['Результатам можно всегда доверять.', 'Результаты не нужно проверять.'] },
      ],
    },
  ],
};
