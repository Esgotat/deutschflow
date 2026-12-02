const STARTER_RAW = [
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
  ["A2", "noun", "der", "Bahnhof", "вокзал", "Der Zug steht am Bahnhof", "Поезд стоит на вокзале"],
  ["A2", "noun", "die", "Reise", "путешествие, поездка", "Die Reise nach Wien war schön", "Поездка в Вену была прекрасной"],
  ["A2", "noun", "das", "Geschenk", "подарок", "Danke für das schöne Geschenk", "Спасибо за прекрасный подарок"],
  ["A2", "noun", "der", "Arzt", "врач, доктор", "Morgen gehe ich zum Arzt", "Завтра я иду к врачу"],
  ["A2", "verb", "", "verstehen", "понимать", "Ich verstehe diese Frage nicht", "Я не понимаю этот вопрос"],
  ["A2", "adj", "", "wichtig", "важный, важно", "Das ist eine wichtige Aufgabe", "Это важная задача"],
  ["B1", "noun", "die", "Erfahrung", "опыт", "Er hat viel Erfahrung im Beruf", "У него большой опыт в профессии"],
  ["B1", "noun", "der", "Erfolg", "успех", "Wir wünschen dir viel Erfolg", "Мы желаем тебе большого успеха"],
  ["B1", "noun", "das", "Ziel", "цель", "Mein Ziel ist fließend Deutsch", "Моя цель — свободный немецкий"],
  ["B1", "verb", "", "entscheiden", "решать, принимать решение", "Wir müssen uns schnell entscheiden", "Нам нужно быстро принять решение"],
  ["B2", "noun", "die", "Voraussetzung", "условие, предпосылка", "Gute Kenntnisse sind eine Voraussetzung", "Хорошие знания — обязательное условие"],
  ["B2", "noun", "der", "Zusammenhang", "связь, взаимосвязь, контекст", "Ich sehe hier keinen Zusammenhang", "Я не вижу здесь никакой связи"],
  ["B2", "noun", "das", "Verhalten", "поведение", "Sein Verhalten hat alle überrascht", "Его поведение всех удивило"],
  ["B2", "verb", "", "berücksichtigen", "учитывать, принимать во внимание", "Man muss alle Faktoren berücksichtigen", "Нужно учитывать все факторы"],
  ["C1", "noun", "die", "Auseinandersetzung", "дискуссия, разбирательство, спор", "Eine sachliche Auseinandersetzung ist nötig", "Необходима предметная дискуссия"],
  ["C1", "noun", "der", "Schwerpunkt", "акцент, основное направление", "Der Schwerpunkt liegt auf der Praxis", "Основной акцент делается на практике"],
  ["C1", "noun", "das", "Bewusstsein", "сознание, осознание", "Das Bewusstsein für Gesundheit wächst", "Осознание важности здоровья растёт"],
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

function normalizeGermanCase(w) {
  const low = w.toLowerCase();
  if (/(ung|heit|keit|schaft|tion|tät|ment|tum|nis|ling|ismus)$/.test(low)) {
    return low.charAt(0).toUpperCase() + low.slice(1);
  }
  return w;
}

const STOP_WORDS = new Set([
  "nicht","mit","auf","dass","aber","für","von","wenn","auch","schon","als","sein","mal","jetzt",
  "dann","aus","wird","doch","alles","keine","oder","nach","nichts","man","muss","werden","will",
  "geht","etwas","mehr","bei","also","immer","warum","vor","los","können","wieder","sehr","alle",
  "denn","zum","über","gibt","müssen","soll","werde","nie","wirklich","kein","viel","weg","würde",
  "tut","des","weil","willst","damit","ganz","wäre","wollte","nun","bis","wurde","kannst","zur",
  "lass","wohl","sollte","sagte","durch","keinen","raus","paar","mach","musst","wieso","selbst",
  "ohne","her","hin","gute","wirst","lange","natürlich","gar","ins","sei","dort","weiter","seit",
  "gleich","recht","vom","davon","dafür","geh","wegen","sollten","sollen","viele","drei","unter",
  "habt","andere","darf","erst","rein","eines","gegen","sonst","seid","dabei","niemand","sofort",
  "bevor","einmal","wann","halt","allein","beim","beide","warst","gern","konnte","darüber","dazu",
  "daran","könnten","würden","fall","egal","mache","sage","mag","sieh","echt","gib","eigentlich",
  "jeden","gab","kleine","später","all","darauf","bald","meinst","eins","vielen","bereit","weit",
  "bisschen","eure","stehen","hätten","draußen","kenne","fast","runter","vorbei","gerne","dran",
  "wurden","neue","ging","hinter","einzige","darum","drin","ruhig","sah","ganzen","spät","ziemlich",
  "solltest","sogar","kurz","liegt","woher","lang","keiner","hört","überhaupt","große","gewesen",
  "oben","gestern","etwa","läuft","anders","musste","fünf","lässt","erste","wenig","deshalb",
  "welche","bestimmt","hoch","vier","niemals","wollten","beste","denen","bleibt","würdest",
  "manchmal","lasst","zwischen","eben","während","ersten","guter","kleinen","anderes","allen",
  "wären","euer","falls","neuen","bloß","unten","beiden","kleiner","oft","tust","einige","dies",
  "unseren","alte","alt","bleib","wen","drauf","möglich","irgendwie","reicht","fest","besten",
  "kaum","irgendwas","sondern","alten","früher","jungen","wohin","außer","früh","zuerst",
  "wahrscheinlich","dürfen","jede","kennst","großen","hierher","wär","wollt","allem","bereits",
  "sechs","meines","nächsten","gebe","leider","trotzdem","voll","überall","direkt","wolltest",
  "tat","neues","wem","danach","hattest","völlig","kleines","könnt","eigenen","richtige",
  "unserem","zwar","groß","jedes","verstehst","froh","indem","sodass","wobei","obwohl",
  "einen","einem","einer","eines","dieser","diese","dieses","diesen","diesem","jener","jene",
  "jenes","jenen","jenem","welcher","welche","welches","welchen","welchem","solcher","solche",
  "meine","meinen","meinem","meiner","deine","deinen","deinem","deiner","seine","seinen",
  "ihre","ihren","ihrem","ihrer","unsere","unserem","unserer","eure","euren","eurem","eurer",
  "ihnen","euch","sich","mich","dich","jemand","jemanden","jemandem","niemand","niemanden",
  "the","you","and","sir","hey","dad","mom","miss","yes","yeah","wow","okay","cool","sorry",
  "what","when","where","why","who","how","with","from","that","this","have","there","here",
  "love","life","time","night","day","way","good","bad","big","little","new","old","man",
  "john","jack","sam","frank","mike","charlie","joe","michael","jim","jimmy","billy","bob",
  "tony","sarah","danny","james","mary","jane","clark","johnny","ray","thomas","eddie",
  "claire","kate","amanda","steve","roger","carter","emily","walter","dan","chuck","luke",
  "dean","rachel","lord","commander","captain","lieutenant","sergeant","officer","detective",
  "sheriff","doctor","mister","mrs","lady","madame","monsieur","fuck","fucking","shit","bitch",
  "bastard","dick","pussy","cock","nigger","whore","slut","motherfucker","bullshit","scheiße",
  "arschloch","fotze","wichser","hurensohn","schwuchtel","ficken","gefickt","bumsen","pimmel"
]);

function isLikelyRealGermanWord(w) {
  if (!w || w.length < 4 || w.length > 30) return false;
  if (!/^[A-Za-zÄÖÜäöüß]+$/.test(w)) return false;
  const low = w.toLowerCase();
  if (STOP_WORDS.has(low)) return false;
  if (/(st)$/.test(low) && !/(ast|est|ist|ost|ust|angst|dienst|kunst|ernst|herbst|durst|frost|trost|verlust|geist|rest|test|gast|fest|post|west|ost)$/.test(low)) {
    return false;
  }
  return true;
}

if (typeof WORDS_50K !== "undefined" && Array.isArray(WORDS_50K)) {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const normalWords = [];
  const hardWords = [];

  WORDS_50K.forEach(function (rawW) {
    if (!isLikelyRealGermanWord(rawW)) return;
    const w = normalizeGermanCase(rawW);
    if (w.length >= 14) {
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