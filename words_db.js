const STARTER_RAW = [
  // A1
  ["A1", "noun", "der", "Hund", "собака, пёс", "Der Hund spielt im Park", "Собака играет в парке"],
  ["A1", "noun", "die", "Katze", "кошка, кот", "Die Katze trinkt Milch", "Кошка пьёт молоко"],
  ["A1", "noun", "das", "Haus", "дом", "Das Haus ist sehr groß", "Дом очень большой"],
  ["A1", "noun", "der", "Tisch", "стол", "Das Buch liegt auf dem Tisch", "Книга лежит на столе"],
  ["A1", "noun", "das", "Buch", "книга", "Ich lese ein gutes Buch", "Я читаю хорошую книгу"],
  ["A1", "noun", "die", "Frau", "женщина, жена", "Die Frau arbeitet heute", "Женщина сегодня работает"],
  ["A1", "noun", "der", "Mann", "мужчина, муж", "Der Mann kauft Brot", "Мужчина покупает хлеб"],
  ["A1", "noun", "das", "Kind", "ребёнок", "Das Kind lernt Deutsch", "Ребёнок учит немецкий"],
  ["A1", "noun", "das", "Wasser", "вода", "Ich trinke kaltes Wasser", "Я пью холодную воду"],
  ["A1", "noun", "der", "Apfel", "яблоко", "Der Apfel ist rot", "Яблоко красное"],
  ["A1", "verb", "", "machen", "делать", "Was machst du heute", "Что ты делаешь сегодня"],
  ["A1", "verb", "", "gehen", "идти, ходить", "Wir gehen nach Hause", "Мы идём домой"],
  // A2
  ["A2", "noun", "der", "Bahnhof", "вокзал", "Der Zug steht am Bahnhof", "Поезд стоит на вокзале"],
  ["A2", "noun", "die", "Reise", "путешествие, поездка", "Die Reise nach Wien war schön", "Поездка в Вену была прекрасной"],
  ["A2", "noun", "das", "Geschenk", "подарок", "Danke für das schöne Geschenk", "Спасибо за прекрасный подарок"],
  ["A2", "noun", "der", "Arzt", "врач, доктор", "Morgen gehe ich zum Arzt", "Завтра я иду к врачу"],
  ["A2", "verb", "", "verstehen", "понимать", "Ich verstehe diese Frage nicht", "Я не понимаю этот вопрос"],
  ["A2", "adj", "", "wichtig", "важный, важно", "Das ist eine wichtige Aufgabe", "Это важная задача"],
  // B1
  ["B1", "noun", "die", "Erfahrung", "опыт", "Er hat viel Erfahrung im Beruf", "У него большой опыт в профессии"],
  ["B1", "noun", "der", "Erfolg", "успех", "Wir wünschen dir viel Erfolg", "Мы желаем тебе большого успеха"],
  ["B1", "noun", "das", "Ziel", "цель", "Mein Ziel ist fließend Deutsch", "Моя цель — свободный немецкий"],
  ["B1", "verb", "", "entscheiden", "решать, принимать решение", "Wir müssen uns schnell entscheiden", "Нам нужно быстро принять решение"],
  // B2
  ["B2", "noun", "die", "Voraussetzung", "условие, предпосылка", "Gute Kenntnisse sind eine Voraussetzung", "Хорошие знания — обязательное условие"],
  ["B2", "noun", "der", "Zusammenhang", "связь, взаимосвязь, контекст", "Ich sehe hier keinen Zusammenhang", "Я не вижу здесь никакой связи"],
  ["B2", "noun", "das", "Verhalten", "поведение", "Sein Verhalten hat alle überrascht", "Его поведение всех удивило"],
  ["B2", "verb", "", "berücksichtigen", "учитывать, принимать во внимание", "Man muss alle Faktoren berücksichtigen", "Нужно учитывать все факторы"],
  // C1
  ["C1", "noun", "die", "Auseinandersetzung", "дискуссия, разбирательство, спор", "Eine sachliche Auseinandersetzung ist nötig", "Необходима предметная дискуссия"],
  ["C1", "noun", "der", "Schwerpunkt", "акцент, основное направление", "Der Schwerpunkt liegt auf der Praxis", "Основной акцент делается на практике"],
  ["C1", "noun", "das", "Bewusstsein", "сознание, осознание", "Das Bewusstsein für Gesundheit wächst", "Осознание важности здоровья растёт"],
  // C2
  ["C2", "noun", "die", "Unzulänglichkeit", "недостаточность, несовершенство", "Menschliche Unzulänglichkeit ist ganz normal", "Человеческое несовершенство совершенно нормально"],
  ["C2", "noun", "der", "Trugschluss", "ложный вывод, заблуждение", "Diese Annahme erwies sich als Trugschluss", "Это предположение оказалось ложным выводом"],
  ["C2", "noun", "das", "Fingerspitzengefühl", "чутьё, такт, деликатность", "Diese Lage erfordert viel Fingerspitzengefühl", "Эта ситуация требует большой деликатности"]
];

const INITIAL_WORDS = STARTER_RAW.map(function (item, idx) {
  const lvl = item.at(0);
  const pos = item.at(1);
  const article = item.at(2);
  const de = item.at(3);
  const ruList = item.at(4).split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  return {
    id: "starter_" + (idx + 1),
    level: lvl,
    pos: pos,
    article: article,
    de: de,
    plural: "",
    ru: ruList,
    sentence: { de: item.at(5), ru: item.at(6) }
  };
});

function guessGermanArticle(word) {
  const w = word.toLowerCase();
  if (/(chen|lein|ment|um|tum)$/.test(w)) return "das";
  if (/(ung|heit|keit|schaft|tion|tät|ik|ur|anz|enz|ie|ei)$/.test(w)) return "die";
  if (/(ling|ismus|ig|ich|or|er)$/.test(w)) return "der";
  return "";
}

// Фильтр отсеивает имена собственные, города, устаревшие/мусорные формы из Wiktionary
function isLikelyRealGermanWord(w) {
  if (!w || w.length < 4 || w.length > 42) return false;
  if (!/^[A-Za-zÄÖÜäöüß]+$/.test(w)) return false;
  // Отсеиваем имена/топонимы с типичными не-словарными окончаниями и двойными гласными в начале
  if (/^(Aa|Ee|Oo|Uu|Ii)/.test(w) && !/^(Aal|Aas)/.test(w)) return false;
  if (/(dorf|hausen|heim|stadt|burg|bach|berg|feld|stein|thal|tal|ingen|weiler|rode|itz|ow|sk|grad|abad|pur|stan|shire|ville|town|ford|port|land|stan|ien|er|erin)$/i.test(w)) {
    // Оставляем слова с типичными немецкими суффиксами существительных/глаголов
    if (!/(ung|heit|keit|schaft|tion|tät|ment|tum|nis|sal|er|erin|en|ern|eln)$/.test(w)) return false;
  }
  // Для слов с большой буквы требуем хотя бы один характерный немецкий корень/суффикс или длину >= 6
  if (/^[A-ZÄÖÜ]/.test(w) && w.length < 6) {
    if (!/(ung|heit|keit|schaft|nis|tum|sal|bau|zug|weg|tag|zeit|welt|wort|werk|haus|hand|kopf|land|luft|licht|buch|bild|geld|jahr|kind|mann|frau)$/.test(w.toLowerCase())) {
      return false;
    }
  }
  return true;
}

if (typeof WORDS_50K !== "undefined" && Array.isArray(WORDS_50K)) {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const normalWords = [];
  const hardWords = [];

  WORDS_50K.forEach(function (w) {
    if (!isLikelyRealGermanWord(w)) return;
    if (w.length >= 16) {
      hardWords.push(w);
    } else {
      normalWords.push(w);
    }
  });

  const perLevel = Math.ceil(normalWords.length / 6);
  normalWords.forEach(function (w, i) {
    const lvl = levels.at(Math.min(5, Math.floor(i / perLevel)));
    const isCap = /^[A-ZÄÖÜ]/.test(w);
    INITIAL_WORDS.push({
      id: "w50k_" + (i + 1),
      level: lvl,
      pos: isCap ? "noun" : "other",
      article: isCap ? guessGermanArticle(w) : "",
      de: w,
      plural: "",
      ru: [],
      sentence: { de: w, ru: "" }
    });
  });

  // Сложные составные слова (16+ букв) идут в отдельную категорию HARD
  hardWords.forEach(function (w, i) {
    const isCap = /^[A-ZÄÖÜ]/.test(w);
    INITIAL_WORDS.push({
      id: "hard_" + (i + 1),
      level: "HARD",
      pos: isCap ? "noun" : "other",
      article: isCap ? guessGermanArticle(w) : "",
      de: w,
      plural: "",
      ru: [],
      sentence: { de: w, ru: "" }
    });
  });
}
