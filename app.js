(function () {
  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LEVEL_COLORS = {
    A1: "#FFFFFF",
    A2: "#F1DC99",
    B1: "#FF6F61",
    B2: "#5C6241",
    C1: "#88A2BC",
    C2: "#0ABAB5"
  };

  const WORDS_TO_NEXT_LEVEL = 1500;
  const PAGE_SIZE = 100;
  const QUAL_QUESTIONS_COUNT = 10;
  const QUAL_PASS_SCORE = 8;

  const GOLD_TIERS = [
    { lvl: 1, minDays: 1, name: "Золото I · Искра", alpha: 0.08, border: "rgba(217, 119, 6, 0.25)", glow: "rgba(245, 158, 11, 0.12)", praise: "Отличное начало! Первый шаг сделан ✨" },
    { lvl: 2, minDays: 2, name: "Золото II · Блик", alpha: 0.14, border: "rgba(217, 119, 6, 0.35)", glow: "rgba(245, 158, 11, 0.18)", praise: "Второй день подряд! Отличный ритм 🌟" },
    { lvl: 3, minDays: 4, name: "Золото III · Самородок", alpha: 0.20, border: "rgba(234, 179, 8, 0.45)", glow: "rgba(234, 179, 8, 0.24)", praise: "Мощный темп! Привычка уже работает на тебя 🔥" },
    { lvl: 4, minDays: 7, name: "Золото IV · Слиток", alpha: 0.26, border: "rgba(234, 179, 8, 0.55)", glow: "rgba(234, 179, 8, 0.30)", praise: "Неделя без пропусков! Немецкий становится роднее 🏆" },
    { lvl: 5, minDays: 14, name: "Золото V · Чеканка", alpha: 0.32, border: "rgba(245, 158, 11, 0.65)", glow: "rgba(245, 158, 11, 0.36)", praise: "Две недели стабильности! Сильный результат ⚡" },
    { lvl: 6, minDays: 21, name: "Золото VI · Проба 750", alpha: 0.38, border: "rgba(245, 158, 11, 0.72)", glow: "rgba(245, 158, 11, 0.42)", praise: "21 день! Привычка закреплена железно 💎" },
    { lvl: 7, minDays: 30, name: "Золото VII · Червонное", alpha: 0.44, border: "rgba(250, 204, 21, 0.80)", glow: "rgba(250, 204, 21, 0.48)", praise: "Месяц непрерывного роста! Впечатляет 🦁" },
    { lvl: 8, minDays: 60, name: "Золото VIII · Имперское", alpha: 0.50, border: "rgba(250, 204, 21, 0.88)", glow: "rgba(250, 204, 21, 0.55)", praise: "60 дней подряд! Твоё упорство восхищает 🏛️" },
    { lvl: 9, minDays: 100, name: "Золото IX · Соляр", alpha: 0.56, border: "rgba(253, 224, 71, 0.94)", glow: "rgba(253, 224, 71, 0.62)", praise: "Сотня дней! Ты превратил учёбу в искусство ☀️" },
    { lvl: 10, minDays: 180, name: "Золото X · Корона", alpha: 0.64, border: "rgba(253, 224, 71, 1)", glow: "rgba(253, 224, 71, 0.72)", praise: "Абсолютная легенда! Королевский уровень 👑" }
  ];

  const STREAK_PRAISE = [
    "Серия безошибочных ответов! Ты в потоке 🔥",
    "Безупречная серия! Мозг работает как часы ⚡",
    "Ни одного промаха! Немецкий сдаётся без боя 🏆",
    "Фантастическая точность! Продолжай в том же духе 🌟"
  ];

  const SUPPORT_PHRASES = [
    "Не переживай из-за ошибок — так мозг запоминает лучше всего 💪",
    "Спокойно! Ошибки — это просто ступеньки к свободному языку 🌱",
    "Сделай глубокий вдох: сложные слова требуют пару попыток ☕",
    "Всё получится! Даже носители ошибаются в падежах и роде 🤝"
  ];

  const SESSION_PRAISE = [
    "Ты занимаешься уже долго — отличная выдержка! 🎯",
    "Упорство решает всё: каждая минута приближает тебя к цели 🚀",
    "Отличная сессия! Твой прогресс растёт на глазах ✨"
  ];

  function pickRandom(arr) {
    return arr.at(Math.floor(Math.random() * arr.length));
  }

  const SECTIONS = [
    { id: "words", name: "Слова", icon: "🗂️", desc: "Заучивание слов (порог 1500 на уровень)" },
    { id: "cases", name: "Падежи", icon: "⚖️", desc: "Nominativ, Genitiv, Dativ, Akkusativ" },
    { id: "gender", name: "Род", icon: "🏷️", desc: "der, die или das" },
    { id: "declension", name: "Склонения", icon: "📐", desc: "Артикли и формы слов" },
    { id: "scramble", name: "Перевёртыш", icon: "🔀", desc: "Сборка слова из букв" },
    { id: "speech", name: "Речь", icon: "💬", desc: "Построение предложений" },
    { id: "translate", name: "Перевод", icon: "🌐", desc: "Перевод с поддержкой синонимов" }
  ];

  function build100Achievements() {
    const list = [];
    const wordMilestones = "1,5,10,25,50,75,100,150,200,300,400,500,750,1000,1500,2000,2500,3000,4000,5000,6000,7500,9000,10000,12500,15000,20000,30000,40000,50000".split(",").map(Number);
    wordMilestones.forEach(function (cnt, idx) {
      list.push({
        id: "ach_w_" + cnt,
        icon: idx < 10 ? "🌱" : idx < 20 ? "📚" : "💎",
        title: "Словарь: " + cnt,
        desc: "Выучить " + cnt + " слов",
        check: function (s) { return s.learnedIds.length >= cnt; }
      });
    });

    const streakMilestones = "1,2,3,4,5,7,10,14,21,30,45,60,75,90,100,120,150,180,250,365".split(",").map(Number);
    streakMilestones.forEach(function (days, idx) {
      list.push({
        id: "ach_s_" + days,
        icon: idx < 6 ? "🔥" : idx < 14 ? "🏅" : "👑",
        title: "Серия " + days + " дн.",
        desc: "Заходить в приложение " + days + " дн. подряд",
        check: function (s) { return (s.bestStreak || s.streak || 0) >= days; }
      });
    });

    const firstTryMilestones = "1,5,10,20,30,50,75,100,150,200,300,500,750,1000,2000".split(",").map(Number);
    firstTryMilestones.forEach(function (ft) {
      list.push({
        id: "ach_ft_" + ft,
        icon: "🎯",
        title: "Снайпер ×" + ft,
        desc: ft + " ответов с 1-й попытки",
        check: function (s) { return (s.firstTryCount || 0) >= ft; }
      });
    });

    const solvedMilestones = "1,10,25,50,100,150,250,400,600,800,1000,1500,2000,3000,5000".split(",").map(Number);
    solvedMilestones.forEach(function (sv) {
      list.push({
        id: "ach_sv_" + sv,
        icon: "⚡",
        title: "Практика ×" + sv,
        desc: "Выполнить " + sv + " упражнений",
        check: function (s) { return (s.totalSolved || 0) >= sv; }
      });
    });

    const levelTargets = [
      { id: "lvl_w_a2", icon: "🌼", title: "Слова A2", desc: "Достичь уровня A2 в Словах", fn: function (s) { return LEVELS.indexOf(s.skills.words.level) >= 1; } },
      { id: "lvl_w_b1", icon: "🌺", title: "Слова B1", desc: "Достичь уровня B1 в Словах", fn: function (s) { return LEVELS.indexOf(s.skills.words.level) >= 2; } },
      { id: "lvl_w_b2", icon: "🌿", title: "Слова B2", desc: "Достичь уровня B2 в Словах", fn: function (s) { return LEVELS.indexOf(s.skills.words.level) >= 3; } },
      { id: "lvl_w_c1", icon: "💠", title: "Слова C1", desc: "Достичь уровня C1 в Словах", fn: function (s) { return LEVELS.indexOf(s.skills.words.level) >= 4; } },
      { id: "lvl_w_c2", icon: "💎", title: "Слова C2 Тиффани", desc: "Достичь максимума C2 в Словах", fn: function (s) { return LEVELS.indexOf(s.skills.words.level) >= 5; } },
      { id: "lvl_all_a2", icon: "⭐", title: "Уверенный A2", desc: "Все 7 разделов на уровне A2+", fn: function (s) { return SECTIONS.every(function (sec) { return LEVELS.indexOf(s.skills[sec.id].level) >= 1; }); } },
      { id: "lvl_all_b1", icon: "🌟", title: "Уверенный B1", desc: "Все 7 разделов на уровне B1+", fn: function (s) { return SECTIONS.every(function (sec) { return LEVELS.indexOf(s.skills[sec.id].level) >= 2; }); } },
      { id: "lvl_all_b2", icon: "✨", title: "Уверенный B2", desc: "Все 7 разделов на уровне B2+", fn: function (s) { return SECTIONS.every(function (sec) { return LEVELS.indexOf(s.skills[sec.id].level) >= 3; }); } },
      { id: "lvl_all_c1", icon: "🏆", title: "Мастер C1", desc: "Все 7 разделов на уровне C1+", fn: function (s) { return SECTIONS.every(function (sec) { return LEVELS.indexOf(s.skills[sec.id].level) >= 4; }); } },
      { id: "lvl_all_c2", icon: "👑", title: "Абсолют C2", desc: "Все 7 разделов на уровне C2", fn: function (s) { return SECTIONS.every(function (sec) { return LEVELS.indexOf(s.skills[sec.id].level) >= 5; }); } }
    ];
    levelTargets.forEach(function (lt) {
      list.push({ id: lt.id, icon: lt.icon, title: lt.title, desc: lt.desc, check: lt.fn });
    });

    const customAndModes = [
      { id: "c_1", icon: "✍️", title: "Автор словаря", desc: "Добавить 1 своё слово", fn: function (s) { return s.customWords.length >= 1; } },
      { id: "c_5", icon: "📝", title: "Составитель", desc: "Добавить 5 своих слов", fn: function (s) { return s.customWords.length >= 5; } },
      { id: "c_20", icon: "📖", title: "Лексикограф", desc: "Добавить 20 своих слов", fn: function (s) { return s.customWords.length >= 20; } },
      { id: "c_50", icon: "🏛️", title: "Хранитель слов", desc: "Добавить 50 своих слов", fn: function (s) { return s.customWords.length >= 50; } },
      { id: "m_cases", icon: "⚖️", title: "Знаток падежей", desc: "Поднять Падежи до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.cases.level) >= 1; } },
      { id: "m_gender", icon: "🏷️", title: "Мастер артиклей", desc: "Поднять Род до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.gender.level) >= 1; } },
      { id: "m_decl", icon: "📐", title: "Грамматист", desc: "Поднять Склонения до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.declension.level) >= 1; } },
      { id: "m_scram", icon: "🔀", title: "Дешифровщик", desc: "Поднять Перевёртыш до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.scramble.level) >= 1; } },
      { id: "m_speech", icon: "💬", title: "Собеседник", desc: "Поднять Речь до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.speech.level) >= 1; } },
      { id: "m_trans", icon: "🌐", title: "Переводчик", desc: "Поднять Перевод до A2+", fn: function (s) { return LEVELS.indexOf(s.skills.translate.level) >= 1; } }
    ];
    customAndModes.forEach(function (cm) {
      list.push({ id: cm.id, icon: cm.icon, title: cm.title, desc: cm.desc, check: cm.fn });
    });

    return list;
  }

  const ACHIEVEMENTS_LIST = build100Achievements();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  const STORAGE_KEY = "deutschflow_state_v10";
  let state = loadState();
  let translationCache = {};
  let activeSection = null;
  let currentTask = null;
  let qualTest = null;
let comboCorrect = 0;
let comboErrors = 0;
let sessionActions = 0;
let libLevelFilter = "ALL";
let libStatusFilter = "ALL";
let libVisibleLimit = PAGE_SIZE;
let verifyTargetId = null;
function createDefaultState() {
const skills = {};
SECTIONS.forEach(function (sec) {
skills[sec.id] = { level: "A1", xp: 0, readyForExam: false };
});
return {
skills: skills,
learnedIds: [],
customWords: [],
wordQueue: [],
batchSize: 10,
firstTryCount: 0,
totalSolved: 0,
streak: 1,
bestStreak: 1,
lastVisitDate: ""
};
}
function loadState() {
try {
const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("deutschflow_state_v9");
if (raw) {
const parsed = JSON.parse(raw);
const def = createDefaultState();
const mergedSkills = {};
SECTIONS.forEach(function (sec) {
mergedSkills[sec.id] = Object.assign({ level: "A1", xp: 0, readyForExam: false }, (parsed.skills && parsed.skills[sec.id]) || {});
});
return Object.assign({}, def, parsed, { skills: mergedSkills });
}
} catch (e) {}
return createDefaultState();
}
function openDB() {
return new Promise(function (resolve, reject) {
const req = indexedDB.open("DeutschFlowDB", 2);
req.onupgradeneeded = function () {
const db = req.result;
if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
};
req.onsuccess = function () { resolve(req.result); };
req.onerror = function () { reject(req.error); };
});
}
function saveState() {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
openDB().then(function (db) {
const tx = db.transaction("kv", "readwrite");
tx.objectStore("kv").put(state, "state");
});
} catch (e) {}
updateUIHeaderAndTheme();
}
function loadTranslationCache() {
return openDB().then(function (db) {
return new Promise(function (resolve) {
const tx = db.transaction("kv", "readonly");
const req = tx.objectStore("kv").get("transCache");
tx.oncomplete = function () {
if (req.result && typeof req.result === "object") translationCache = req.result;
resolve();
};
tx.onerror = function () { resolve(); };
});
}).catch(function () {});
}
function saveTranslationCache() {
return openDB().then(function (db) {
const tx = db.transaction("kv", "readwrite");
tx.objectStore("kv").put(translationCache, "transCache");
}).catch(function () {});
}
function getTodayKey() {
const now = new Date();
return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
}
function getYesterdayKey() {
const dt = new Date(Date.now() - 86400000);
return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
}
function getCurrentGoldTier() {
const days = Math.max(1, state.streak || 1);
let chosen = GOLD_TIERS.at(0);
GOLD_TIERS.forEach(function (t) {
if (days >= t.minDays) chosen = t;
});
return chosen;
}
function showPraiseToast(title, text) {
const oldToast = document.querySelector(".welcome-praise-toast");
if (oldToast) oldToast.remove();
const toast = el("div", "welcome-praise-toast");
const left = el("div");
left.appendChild(el("div", "welcome-praise-title", title));
left.appendChild(el("div", "welcome-praise-sub", text));
const closeBtn = el("button", "icon-btn", "✕");
closeBtn.style.width = "32px";
closeBtn.style.height = "32px";
closeBtn.style.flexShrink = "0";
closeBtn.addEventListener("click", function () { toast.remove(); });
toast.appendChild(left);
toast.appendChild(closeBtn);
document.body.appendChild(toast);
setTimeout(function () {
if (toast.parentNode) toast.remove();
}, 5500);
}
function handleDailyCheckIn() {
const today = getTodayKey();
const yesterday = getYesterdayKey();
if (!state.lastVisitDate) {
state.streak = 1;
state.bestStreak = Math.max(1, state.bestStreak || 1);
state.lastVisitDate = today;
saveState();
} else if (state.lastVisitDate !== today) {
state.streak = (state.lastVisitDate === yesterday) ? (state.streak || 1) + 1 : 1;
state.bestStreak = Math.max(state.streak, state.bestStreak || 1);
state.lastVisitDate = today;
saveState();
}
const tier = getCurrentGoldTier();
showPraiseToast("🔥 Серия: " + state.streak + " дн. • " + tier.name, tier.praise);
}
function trackSessionEngagement() {
sessionActions += 1;
if (sessionActions > 0 && sessionActions % 12 === 0) {
showPraiseToast("✨ Отличный темп!", pickRandom(SESSION_PRAISE));
}
}
function requestPersistentStorage() {
const statusEl = document.querySelector(".storage-status");
if (navigator.storage && navigator.storage.persist) {
navigator.storage.persist().then(function (ok) {
if (statusEl) {
statusEl.textContent = ok
? "✅ Постоянное хранилище iOS активно. Прогресс защищён."
: "ℹ️ Локальное хранилище активно. Добавьте сайт на экран «Домой».";
}
});
}
}
    function isValidRussianTranslation(deWord, ruText) {
    if (!ruText) return false;
    const clean = ruText.trim().toLowerCase();
    if (clean.length < 2 || clean.length > 70) return false;
    if (!/[а-яё]{2,}/.test(clean)) return false;
    if (/[0-9a-zA-Z]/.test(clean)) return false;
    if (/(mymemory|warning|invalid|error|query|example|translated)/.test(clean)) return false;
    return true;
  }

  async function fetchGoogleTranslate(text) {
    const host = "translate." + "googleapis" + ".com";
    const u = new URL("https://" + host + "/translate_a/single");
    u.searchParams.set("client", "gtx");
    u.searchParams.set("sl", "de");
    u.searchParams.set("tl", "ru");
    u.searchParams.set("dt", "t");
    u.searchParams.set("dt", "bd");
    u.searchParams.set("q", text);

    const res = await fetch(u.toString());
    if (!res.ok) throw new Error("GT HTTP " + res.status);
    const data = await res.json();

    const results = [];
    // 1. Основной перевод
    if (Array.isArray(data) && Array.isArray(data.at(0)) && Array.isArray(data.at(0).at(0))) {
      const mainTr = String(data.at(0).at(0).at(0) || "").trim().toLowerCase();
      if (mainTr) results.push(mainTr);
    }
    // 2. Словарные значения и синонимы по частям речи (data[1])
    if (Array.isArray(data) && Array.isArray(data.at(1))) {
      data.at(1).forEach(function (group) {
        const terms = Array.isArray(group) ? group.at(1) : null;
        if (Array.isArray(terms)) {
          terms.slice(0, 4).forEach(function (t) {
            const val = String(t || "").trim().toLowerCase();
            if (val && !results.includes(val)) results.push(val);
          });
        }
      });
    }
    return results;
  }

  async function resolveWordTranslation(wordObj) {
    if (wordObj.ru && wordObj.ru.length > 0) return wordObj.ru;
    const key = wordObj.de.toLowerCase();
    if (translationCache[key] && translationCache[key].length > 0) {
      wordObj.ru = translationCache[key];
      return wordObj.ru;
    }

    // Сначала пробуем с заглавной буквы (как существительное), затем в исходном виде
    const variants = [
      wordObj.de.charAt(0).toUpperCase() + wordObj.de.slice(1),
      wordObj.de.toLowerCase()
    ];

    for (let i = 0; i < variants.length; i++) {
      try {
        const rawList = await fetchGoogleTranslate(variants.at(i));
        const validList = rawList.filter(function (s) {
          return isValidRussianTranslation(wordObj.de, s);
        });
        if (validList.length > 0) {
          wordObj.ru = validList.slice(0, 5);
          translationCache[key] = wordObj.ru;
          saveTranslationCache();
          return wordObj.ru;
        }
      } catch (e) {}
    }

    return ["перевод не найден (проверьте сеть)"];
  }

function getAllWords() {
const base = typeof INITIAL_WORDS !== "undefined" && Array.isArray(INITIAL_WORDS) ? INITIAL_WORDS : [];
return base.concat(state.customWords || []);
}
function getLearnedWords() {
const set = new Set(state.learnedIds);
return getAllWords().filter(function (w) { return set.has(w.id); });
}
function getLearnedCountByLevel(lvl) {
const set = new Set(state.learnedIds);
return getAllWords().filter(function (w) { return w.level === lvl && set.has(w.id); }).length;
}
function getTotalCountByLevel(lvl) {
return getAllWords().filter(function (w) { return w.level === lvl; }).length;
}
function getXpForNextLevel(lvl) {
return 150 + LEVELS.indexOf(lvl) * 75;
}
function checkWordsLevelUp() {
const currLvl = state.skills.words.level;
const idx = LEVELS.indexOf(currLvl);
if (idx >= LEVELS.length - 1) return;
if (getLearnedCountByLevel(currLvl) >= WORDS_TO_NEXT_LEVEL) {
state.skills.words.level = LEVELS.at(idx + 1);
state.skills.words.xp = 0;
state.wordQueue = [];
showPraiseToast("🎉 Новый уровень словаря: " + state.skills.words.level + "!", "Открыт следующий уровень во всех тренажёрах!");
}
}
function grantXp(sectionId, points) {
if (sectionId === "words") {
checkWordsLevelUp();
saveState();
return;
}
const sk = state.skills[sectionId];
const wordsIdx = LEVELS.indexOf(state.skills.words.level);
const currIdx = LEVELS.indexOf(sk.level);
const needed = getXpForNextLevel(sk.level);
if (sk.readyForExam) {
saveState();
return;
}
sk.xp += points;
if (sk.xp >= needed) {
sk.xp = needed;
if (currIdx < wordsIdx && currIdx < LEVELS.length - 1) {
sk.readyForExam = true;
}
}
saveState();
}
  function getWordsLevelProgressPct() {
    const currLvl = state.skills.words.level;
    const learnedInCurr = getLearnedCountByLevel(currLvl);
    if (currLvl === "C2") {
      const totalC2 = Math.max(1, getTotalCountByLevel("C2"));
      return Math.min(100, Math.round((learnedInCurr / totalC2) * 100));
    }
    return Math.min(100, Math.round((learnedInCurr / WORDS_TO_NEXT_LEVEL) * 100));
  }

  function getOverallStats() {
    const wordsIdx = LEVELS.indexOf(state.skills.words.level);
    let totalXp = state.learnedIds.length * 10;
    let sumNormalized = 0;

    SECTIONS.forEach(function (sec) {
      const sk = state.skills[sec.id];
      if (sec.id === "words") {
        sumNormalized += wordsIdx * 100 + getWordsLevelProgressPct();
      } else {
        totalXp += sk.xp + LEVELS.indexOf(sk.level) * 200;
        const effIdx = Math.min(LEVELS.indexOf(sk.level), wordsIdx);
        const pct = Math.min(100, Math.round((sk.xp / getXpForNextLevel(sk.level)) * 100));
        sumNormalized += effIdx * 100 + pct;
      }
    });

    const avg = sumNormalized / SECTIONS.length;
    const lvlIdx = Math.min(wordsIdx, Math.floor(avg / 100));
    const pct = Math.min(100, Math.round(avg % 100));
    return {
      level: LEVELS.at(lvlIdx),
      lvlIdx: lvlIdx,
      pct: pct,
      totalXp: totalXp,
      ceiling: state.skills.words.level
    };
  }

  function hexToRgb(hex) {
    const v = parseInt(hex.replace("#", ""), 16);
    return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
  }

  function interpolateColor(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const r = Math.round(a.r + (b.r - a.r) * t);
    const g = Math.round(a.g + (b.g - a.g) * t);
    const bl = Math.round(a.b + (b.b - a.b) * t);
    return "rgb(" + r + ", " + g + ", " + bl + ")";
  }

  function updateUIHeaderAndTheme() {
    const ov = getOverallStats();
    const curCol = LEVEL_COLORS[ov.level];
    const nextCol = LEVEL_COLORS[LEVELS.at(Math.min(5, ov.lvlIdx + 1))];
    const bg = interpolateColor(curCol, nextCol, ov.pct / 100);

    document.documentElement.style.setProperty("--bg-dynamic", bg);
    const rgb = bg.match(/\d+/g).map(Number);
    const luma = ((rgb.at(0) || 255) * 299 + (rgb.at(1) || 255) * 587 + (rgb.at(2) || 255) * 114) / 1000;
    document.documentElement.style.setProperty("--text-main", luma < 135 ? "#FFFFFF" : "#182026");

    const tier = getCurrentGoldTier();
    document.documentElement.style.setProperty("--gold-alpha", String(tier.alpha));
    document.documentElement.style.setProperty("--gold-border", tier.border);
    document.documentElement.style.setProperty("--gold-glow", tier.glow);

    const badge = document.querySelector(".app-badge");
    if (badge) badge.textContent = ov.level;
    const sub = document.querySelector(".app-subtitle");
    if (sub) sub.textContent = "Словарь: " + state.learnedIds.length + " из " + getAllWords().length;

    const actions = document.querySelector(".topbar-actions");
    if (actions) {
      let streakPill = document.getElementById("header-streak-pill");
      if (!streakPill) {
        streakPill = el("span", "gold-streak-pill");
        streakPill.id = "header-streak-pill";
        actions.insertBefore(streakPill, actions.firstChild);
      }
      streakPill.textContent = "🔥 " + (state.streak || 1) + " дн. · Ур." + tier.lvl;
    }
  }

  // === ВКЛАДКА УЧЁБА ===
  function renderStudyGrid() {
    qualTest = null;
    const grid = document.querySelector(".study-grid");
    const arena = document.querySelector(".exercise-arena");
    if (arena) arena.classList.add("hidden");
    if (!grid) return;
    grid.classList.remove("hidden");
    grid.innerHTML = "";

    const wordsLvl = state.skills.words.level;
    const wordsIdx = LEVELS.indexOf(wordsLvl);

    SECTIONS.forEach(function (sec) {
      const sk = state.skills[sec.id];
      const currIdx = LEVELS.indexOf(sk.level);
      const needed = getXpForNextLevel(sk.level);
      const pct = sec.id === "words"
        ? getWordsLevelProgressPct()
        : Math.min(100, Math.round((sk.xp / needed) * 100));

      if (sec.id !== "words" && pct >= 100 && currIdx < wordsIdx && currIdx < LEVELS.length - 1) {
        sk.readyForExam = true;
      }

      const isLockedByCeiling = sec.id !== "words" && currIdx >= wordsIdx && pct >= 100 && currIdx < LEVELS.length - 1;
      const nextLvl = LEVELS.at(Math.min(5, currIdx + 1));
      const barColor = LEVEL_COLORS[nextLvl] === "#FFFFFF" ? "#0ABAB5" : LEVEL_COLORS[nextLvl];

      const card = el("div", "card section-card gold-touched");
      const top = el("div", "section-card-top");

      const titleGroup = el("div", "section-title-group");
      const iconBox = el("div", "section-icon", sec.icon);
      const textWrap = el("div");
      textWrap.appendChild(el("h3", "section-name", sec.name));

      const descText = sec.id === "words"
        ? "Выучено " + getLearnedCountByLevel(wordsLvl) + " / " + (wordsLvl === "C2" ? getTotalCountByLevel("C2") : WORDS_TO_NEXT_LEVEL) + " слов (" + wordsLvl + ")"
        : sec.desc;
      textWrap.appendChild(el("p", "section-desc", descText));
      titleGroup.appendChild(iconBox);
      titleGroup.appendChild(textWrap);

      const rightWrap = el("div");
      rightWrap.style.display = "flex";
      rightWrap.style.flexDirection = "column";
      rightWrap.style.alignItems = "flex-end";
      rightWrap.style.gap = "4px";

      const pill = el("span", "level-pill", sk.level);
      pill.style.backgroundColor = LEVEL_COLORS[sk.level];
      pill.style.color = sk.level === "B2" ? "#ffffff" : "#182026";
      rightWrap.appendChild(pill);

      if (sk.readyForExam) {
        const examBadge = el("span", "ceiling-lock", "🎓 Тест → " + nextLvl);
        examBadge.style.background = "#fef3c7";
        examBadge.style.color = "#92400e";
        rightWrap.appendChild(examBadge);
      } else if (isLockedByCeiling) {
        rightWrap.appendChild(el("span", "ceiling-lock", "Потолок: " + wordsLvl));
      }

      top.appendChild(titleGroup);
      top.appendChild(rightWrap);

      const track = el("div", "progress-track");
      const fill = el("div", "progress-fill");
      fill.style.width = pct + "%";
      fill.style.backgroundColor = barColor;
      track.appendChild(fill);

      card.appendChild(top);
      card.appendChild(track);
      card.addEventListener("click", function () {
        openSection(sec.id);
      });

      grid.appendChild(card);
    });
  }

  function getPoolForSection(secId) {
    const learned = getLearnedWords();
    if (secId === "gender" || secId === "cases" || secId === "declension") {
      return learned.filter(function (w) { return w.pos === "noun" && w.article; });
    }
    if (secId === "speech") {
      return learned.filter(function (w) { return w.sentence && w.sentence.de && w.sentence.de.includes(" "); });
    }
    if (secId === "translate") {
      return learned.filter(function (w) { return (w.ru && w.ru.length > 0) || translationCache[w.de.toLowerCase()]; });
    }
    return learned;
  }

  function openSection(secId) {
    activeSection = secId;
    const grid = document.querySelector(".study-grid");
    const arena = document.querySelector(".exercise-arena");
    grid.classList.add("hidden");
    arena.classList.remove("hidden");

    const rulesBtn = arena.querySelector(".rules-trigger") || document.getElementById("arena-rules-btn");
    if (rulesBtn) {
      rulesBtn.style.visibility = ["cases", "gender", "declension"].includes(secId) ? "visible" : "hidden";
    }
    const pill = arena.querySelector(".pill");
    if (pill) pill.textContent = state.skills[secId].level;

    if (secId === "words") {
      renderWordsMode();
      return;
    }

    const pool = getPoolForSection(secId);
    const card = arena.querySelector(".arena-card");
    const dots = arena.querySelector(".attempts-dots");

    if (pool.length === 0) {
      if (dots) dots.style.visibility = "hidden";
      card.innerHTML = "";
      const box = el("div");
      box.appendChild(el("div", "task-prompt-label", "Недостаточно слов"));
      box.appendChild(el("div", "task-main-word", "Сначала выучите слова"));
      box.appendChild(el("div", "task-sub-hint", "Для этого тренажёра нужны выученные слова подходящей категории в словаре."));
      const goBtn = el("button", "primary-btn", "Перейти в раздел «Слова»");
      goBtn.addEventListener("click", function () { openSection("words"); });
      card.appendChild(box);
      card.appendChild(goBtn);
      return;
    }

    const sk = state.skills[secId];
    if (sk.readyForExam && !qualTest) {
      renderExamIntro(secId, pool);
      return;
    }

    generateTask(secId, pool);
  }

  // === КВАЛИФИКАЦИОННЫЙ ТЕСТ ДЛЯ ПЕРЕХОДА НА СЛЕДУЮЩИЙ УРОВЕНЬ ===
  function renderExamIntro(secId, pool) {
    const arena = document.querySelector(".exercise-arena");
    const card = arena.querySelector(".arena-card");
    const dots = arena.querySelector(".attempts-dots");
    if (dots) dots.style.visibility = "hidden";

    const sk = state.skills[secId];
    const nextLvl = LEVELS.at(Math.min(5, LEVELS.indexOf(sk.level) + 1));

    card.innerHTML = "";
    const box = el("div");
    box.appendChild(el("div", "task-prompt-label", "🎓 Квалификационный тест"));
    box.appendChild(el("div", "task-main-word", sk.level + " → " + nextLvl));
    box.appendChild(el("div", "task-sub-hint", "Ответь правильно минимум на " + QUAL_PASS_SCORE + " из " + QUAL_QUESTIONS_COUNT + " вопросов без подсказок, чтобы открыть уровень " + nextLvl + "."));

    const btnCol = el("div");
    btnCol.style.display = "flex";
    btnCol.style.flexDirection = "column";
    btnCol.style.gap = "8px";

    const startBtn = el("button", "primary-btn", "Начать экзамен (" + QUAL_QUESTIONS_COUNT + " вопросов)");
    startBtn.style.background = "linear-gradient(135deg, #d97706 0%, #b45309 100%)";
startBtn.addEventListener("click", function () {
qualTest = {
secId: secId,
targetLvl: nextLvl,
current: 0,
score: 0
};
generateTask(secId, pool);
});
const practiceBtn = el("button", "secondary-btn", "Потренироваться перед тестом");
practiceBtn.addEventListener("click", function () {
generateTask(secId, pool);
});
btnCol.appendChild(startBtn);
btnCol.appendChild(practiceBtn);
card.appendChild(box);
card.appendChild(btnCol);
}
function finishQualificationTest() {
const arena = document.querySelector(".exercise-arena");
const card = arena.querySelector(".arena-card");
const dots = arena.querySelector(".attempts-dots");
if (dots) dots.style.visibility = "hidden";
const passed = qualTest.score >= QUAL_PASS_SCORE;
const secId = qualTest.secId;
const targetLvl = qualTest.targetLvl;
const score = qualTest.score;
qualTest = null;
card.innerHTML = "";
const box = el("div");
if (passed) {
state.skills[secId].level = targetLvl;
state.skills[secId].xp = 0;
state.skills[secId].readyForExam = false;
saveState();
box.appendChild(el("div", "task-prompt-label", "Экзамен сдан!"));
box.appendChild(el("div", "task-main-word", "Уровень " + targetLvl + " открыт! 🏆"));
box.appendChild(el("div", "task-sub-hint", "Результат: " + score + " из " + QUAL_QUESTIONS_COUNT + ". Поздравляем с переходом на новую ступень!"));
showPraiseToast("🏆 Новый уровень " + targetLvl + "!", "Квалификационный тест пройден (" + score + "/" + QUAL_QUESTIONS_COUNT + ")!");
} else {
box.appendChild(el("div", "task-prompt-label", "Экзамен не сдан"));
box.appendChild(el("div", "task-main-word", score + " из " + QUAL_QUESTIONS_COUNT));
box.appendChild(el("div", "task-sub-hint", "Для перехода на " + targetLvl + " нужно набрать минимум " + QUAL_PASS_SCORE + " баллов. Потренируйся и попробуй снова!"));
showPraiseToast("💪 Почти получилось!", pickRandom(SUPPORT_PHRASES));
}
const backToGridBtn = el("button", "primary-btn", "Вернуться к разделам");
backToGridBtn.addEventListener("click", renderStudyGrid);
card.appendChild(box);
card.appendChild(backToGridBtn);
}
function refillQueue() {
const learnedSet = new Set(state.learnedIds);
state.wordQueue = state.wordQueue.filter(function (id) { return !learnedSet.has(id); });
const curLvl = state.skills.words.level;
const all = getAllWords().filter(function (w) {
return !learnedSet.has(w.id) && !state.wordQueue.includes(w.id);
});
const sorted = all.filter(function (w) { return w.level === curLvl; })
.concat(all.filter(function (w) { return w.level !== curLvl; }));
while (state.wordQueue.length < state.batchSize && sorted.length > 0) {
state.wordQueue.push(sorted.shift().id);
}
}
  function renderWordsMode() {
    const arena = document.querySelector(".exercise-arena");
    const card = arena.querySelector(".arena-card");
    const dots = arena.querySelector(".attempts-dots");
    const pill = arena.querySelector(".pill");
    if (dots) dots.style.visibility = "hidden";
    if (pill) pill.textContent = state.skills.words.level;
    card.innerHTML = "";

    refillQueue();
    if (state.wordQueue.length === 0) {
      const box = el("div");
      box.appendChild(el("div", "task-prompt-label", "Фантастика!"));
      box.appendChild(el("div", "task-main-word", "Все слова выучены! 🎉"));
      box.appendChild(el("div", "task-sub-hint", "Ты покорил весь словарь. Можешь добавить свои слова во вкладке «Словарь»."));
      card.appendChild(box);
      return;
    }

    const currentId = state.wordQueue.at(0);
    const w = getAllWords().find(function (item) { return item.id === currentId; });
    const hasArticle = Boolean(w.article);
    const curLvl = state.skills.words.level;
    const learnedInLvl = getLearnedCountByLevel(curLvl);
    const ruText = (w.ru && w.ru.length > 0) ? w.ru.join(", ") : "перевод отсутствует";

    const topSection = el("div");
    const metaRow = el("div");
    metaRow.style.display = "flex";
    metaRow.style.justifyContent = "space-between";
    metaRow.style.alignItems = "center";
    metaRow.appendChild(el("span", "task-prompt-label", curLvl + ": " + learnedInLvl + "/" + WORDS_TO_NEXT_LEVEL + " • Набор: " + state.wordQueue.length));

    const sizeLabel = el("label", null, "Набор: ");
    sizeLabel.style.fontSize = "12px";
    sizeLabel.style.fontWeight = "700";
    const sizeInp = el("input");
    sizeInp.type = "number";
    sizeInp.min = "2";
    sizeInp.max = "50";
    sizeInp.value = String(state.batchSize);
    sizeInp.style.width = "48px";
    sizeInp.style.padding = "4px";
    sizeInp.style.borderRadius = "6px";
    sizeInp.style.border = "1px solid #cbd5e1";
    sizeInp.addEventListener("change", function () {
      state.batchSize = Math.max(2, Math.min(50, parseInt(sizeInp.value, 10) || 10));
      refillQueue();
      saveState();
      renderWordsMode();
    });
    sizeLabel.appendChild(sizeInp);
    metaRow.appendChild(sizeLabel);

    const wordDisplay = el("div", "task-main-word", hasArticle ? "___ " + w.de : w.de);
    const ruDisplay = el("div", "task-sub-hint", ruText);
    ruDisplay.style.fontSize = "18px";
    ruDisplay.style.fontWeight = "700";
    ruDisplay.style.color = "#0abab5";
    ruDisplay.style.visibility = "hidden";

    topSection.appendChild(metaRow);
    topSection.appendChild(wordDisplay);
    topSection.appendChild(ruDisplay);

    const controls = el("div");
    controls.style.display = "flex";
    controls.style.flexDirection = "column";
    controls.style.gap = "8px";

    let articleGuessed = !hasArticle;

    if (hasArticle) {
      const artHint = el("div", "task-sub-hint", "Выберите правильный артикль:");
      artHint.style.fontSize = "12.5px";
      controls.appendChild(artHint);

      const artRow = el("div", "options-grid");
      artRow.style.gridTemplateColumns = "1fr 1fr 1fr";
      ["der", "die", "das"].forEach(function (art) {
        const b = el("button", "option-btn", art);
        b.addEventListener("click", function () {
          if (art === w.article) {
            b.classList.add("correct");
            articleGuessed = true;
            wordDisplay.textContent = w.article + " " + w.de;
            ruDisplay.style.visibility = "visible";
            learnBtn.disabled = false;
          } else {
            b.classList.add("wrong");
          }
        });
        artRow.appendChild(b);
      });
      controls.appendChild(artRow);
    } else {
      const showBtn = el("button", "secondary-btn", "Показать перевод");
      showBtn.addEventListener("click", function () {
        ruDisplay.style.visibility = "visible";
      });
      controls.appendChild(showBtn);
    }

    const btnRow = el("div", "btn-row");
    const skipBtn = el("button", "secondary-btn", "Ещё учу");
    skipBtn.addEventListener("click", function () {
      state.wordQueue.push(state.wordQueue.shift());
      saveState();
      renderWordsMode();
    });

    const learnBtn = el("button", "primary-btn", "✓ Выучено");
    learnBtn.disabled = !articleGuessed;
    learnBtn.addEventListener("click", function () {
      trackSessionEngagement();
      if (!state.learnedIds.includes(w.id)) {
        state.learnedIds.push(w.id);
        checkWordsLevelUp();
      }
      state.wordQueue = state.wordQueue.filter(function (id) { return id !== w.id; });
      saveState();
      renderWordsMode();
    });

    btnRow.appendChild(skipBtn);
    btnRow.appendChild(learnBtn);
    controls.appendChild(btnRow);

    card.appendChild(topSection);
    card.appendChild(controls);
  }
function updateDots(attemptsLeft) {
const dots = document.querySelectorAll(".attempts-dots .dot");
dots.forEach(function (d, i) {
d.classList.remove("active", "lost");
if (i < attemptsLeft) d.classList.add("active");
else d.classList.add("lost");
});
}
function generateTask(secId, pool) {
const arena = document.querySelector(".exercise-arena");
const dots = arena.querySelector(".attempts-dots");
const pill = arena.querySelector(".pill");
if (qualTest) {
if (dots) dots.style.visibility = "hidden";
if (pill) pill.textContent = "Тест " + (qualTest.current + 1) + "/" + QUAL_QUESTIONS_COUNT;
} else {
if (dots) dots.style.visibility = "visible";
if (pill) pill.textContent = state.skills[secId].level;
}
const w = pool.at(Math.floor(Math.random() * pool.length));
const lvlIdx = LEVELS.indexOf(state.skills[secId].level);
const ruList = (w.ru && w.ru.length > 0) ? w.ru : (translationCache[w.de.toLowerCase()] || [w.de]);
currentTask = { secId: secId, word: w, attempts: qualTest ? 1 : 3, selected: [] };
if (!qualTest) updateDots(3);
const card = arena.querySelector(".arena-card");
card.innerHTML = "";
const fbContainer = el("div");
fbContainer.id = "arena-fb";
const examPrefix = qualTest ? "[Экзамен " + (qualTest.current + 1) + "/" + QUAL_QUESTIONS_COUNT + "] " : "";
if (secId === "gender") {
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Определите род"));
top.appendChild(el("div", "task-main-word", w.de));
top.appendChild(el("div", "task-sub-hint", ruList.join(", ")));
const grid = el("div", "options-grid");
grid.style.gridTemplateColumns = "1fr 1fr 1fr";
["der", "die", "das"].forEach(function (g) {
const b = el("button", "option-btn", g);
b.addEventListener("click", function () {
const ok = g === w.article;
b.classList.add(ok ? "correct" : "wrong");
evaluateAnswer(ok, w.article, fbContainer);
});
grid.appendChild(b);
});
card.appendChild(top);
card.appendChild(grid);
card.appendChild(fbContainer);
} else if (secId === "cases" || secId === "declension") {
const genArt = w.article === "die" ? "der" : "des";
const genEnd = w.article !== "die" ? "s" : "";
const datArt = w.article === "die" ? "der" : "dem";
const akkArt = w.article === "der" ? "den" : w.article;
const forms = [
{ c: "Nominativ", art: w.article, phrase: w.article + " " + w.de },
{ c: "Genitiv", art: genArt, phrase: genArt + " " + w.de + genEnd },
{ c: "Dativ", art: datArt, phrase: datArt + " " + w.de },
{ c: "Akkusativ", art: akkArt, phrase: akkArt + " " + w.de }
];
const pick = forms.at(Math.floor(Math.random() * forms.length));
if (secId === "declension" || (lvlIdx >= 2 && Math.random() > 0.45)) {
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Подберите артикль (" + pick.c + ")"));
top.appendChild(el("div", "task-main-word", "___ " + w.de));
top.appendChild(el("div", "task-sub-hint", "Слово: " + w.article + " " + w.de + " (" + ruList.at(0) + ")"));
const grid = el("div", "options-grid");
["der", "die", "das", "den", "dem", "des"].forEach(function (a) {
const b = el("button", "option-btn", a);
b.addEventListener("click", function () {
const ok = a === pick.art;
b.classList.add(ok ? "correct" : "wrong");
evaluateAnswer(ok, pick.art, fbContainer);
});
grid.appendChild(b);
});
card.appendChild(top);
card.appendChild(grid);
card.appendChild(fbContainer);
} else {
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Какой это падеж?"));
top.appendChild(el("div", "task-main-word", pick.phrase));
top.appendChild(el("div", "task-sub-hint", "Исходная форма: " + w.article + " " + w.de));
const grid = el("div", "options-grid");
["Nominativ", "Genitiv", "Dativ", "Akkusativ"].forEach(function (c) {
const b = el("button", "option-btn", c);
b.addEventListener("click", function () {
const ok = c === pick.c;
b.classList.add(ok ? "correct" : "wrong");
evaluateAnswer(ok, pick.c, fbContainer);
});
grid.appendChild(b);
});
card.appendChild(top);
card.appendChild(grid);
card.appendChild(fbContainer);
}
} else if (secId === "scramble") {
const chars = w.de.split("").sort(function () { return Math.random() - 0.5; });
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Перевёртыш"));
top.appendChild(el("div", "task-sub-hint", "Соберите слово: " + ruList.join(", ")));
const slots = el("div", "builder-slots");
slots.style.marginTop = "12px";
top.appendChild(slots);
const poolBox = el("div", "token-pool");
buildTokenControls(chars, poolBox, slots, w.de, "", null, card, top, fbContainer);
} else if (secId === "speech") {
const tokens = w.sentence.de.split(" ");
const isTranslateBuild = Math.random() > 0.5;
const showManualTail = lvlIdx >= 2 && tokens.length >= 4;
const givenTokens = showManualTail ? tokens.slice(0, tokens.length - 1) : tokens;
const shuffled = givenTokens.slice().sort(function () { return Math.random() - 0.5; });
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Речь"));
top.appendChild(el("div", "task-sub-hint", isTranslateBuild ? "Переведите и соберите: " + w.sentence.ru : "Составьте правильное предложение"));
const slots = el("div", "builder-slots");
slots.style.marginTop = "10px";
top.appendChild(slots);
const poolBox = el("div", "token-pool");
let tailInp = null;
if (showManualTail) {
tailInp = el("input", "text-input");
tailInp.type = "text";
tailInp.placeholder = "Допишите последнее слово...";
}
buildTokenControls(shuffled, poolBox, slots, w.sentence.de, " ", tailInp, card, top, fbContainer);
} else if (secId === "translate") {
const sourceText = (w.sentence && w.sentence.de && w.sentence.de !== w.de) ? w.sentence.de : w.de;
const expectedRu = (w.sentence && w.sentence.ru) ? w.sentence.ru : ruList.join(", ");
const top = el("div");
top.appendChild(el("div", "task-prompt-label", examPrefix + "Перевод"));
top.appendChild(el("div", "task-main-word", sourceText));
top.appendChild(el("div", "task-sub-hint", "Введите перевод на русский (поддерживаются синонимы)"));
const inp = el("input", "text-input");
inp.type = "text";
inp.placeholder = "Введите перевод...";
const checkBtn = el("button", "primary-btn", "Проверить");
checkBtn.addEventListener("click", function () {
const val = inp.value.trim().toLowerCase();
if (!val) return;
const sentOk = expectedRu.toLowerCase().includes(val) && val.length >= 3;
const synOk = ruList.some(function (r) { return val.includes(r.toLowerCase()) || r.toLowerCase().includes(val); });
evaluateAnswer(sentOk || synOk, expectedRu, fbContainer);
});
card.appendChild(top);
card.appendChild(inp);
card.appendChild(checkBtn);
card.appendChild(fbContainer);
}
}
function buildTokenControls(items, poolBox, slots, targetStr, sep, tailInp, card, top, fbContainer) {
const poolButtons = [];
function redrawSlots() {
slots.innerHTML = "";
currentTask.selected.forEach(function (item, pos) {
const sb = el("button", "token-btn selected", item.val);
sb.addEventListener("click", function () {
const removed = currentTask.selected.splice(pos, 1).at(0);
if (removed && poolButtons.at(removed.idx)) {
poolButtons.at(removed.idx).classList.remove("used");
}
redrawSlots();
});
slots.appendChild(sb);
});
}
items.forEach(function (tok, i) {
const btn = el("button", "token-btn", tok);
btn.addEventListener("click", function () {
btn.classList.add("used");
currentTask.selected.push({ idx: i, val: tok });
redrawSlots();
});
poolButtons.push(btn);
poolBox.appendChild(btn);
});
const checkBtn = el("button", "primary-btn", "Проверить");
checkBtn.addEventListener("click", function () {
let built = currentTask.selected.map(function (x) { return x.val; }).join(sep);
if (tailInp) built = (built + " " + tailInp.value.trim()).trim();
const norm = function (s) { return s.toLowerCase().replace(/[.,!?]/g, "").trim(); };
evaluateAnswer(norm(built) === norm(targetStr), targetStr, fbContainer);
});
card.appendChild(top);
card.appendChild(poolBox);
if (tailInp) card.appendChild(tailInp);
card.appendChild(checkBtn);
card.appendChild(fbContainer);
}
function evaluateAnswer(isOk, correctDisplay, fbContainer) {
fbContainer.innerHTML = "";
trackSessionEngagement();
// Режим квалификационного теста
if (qualTest) {
qualTest.current += 1;
if (isOk) {
qualTest.score += 1;
fbContainer.appendChild(el("div", "feedback-banner success", "Верно! (" + qualTest.score + "/" + QUAL_QUESTIONS_COUNT + ")"));
} else {
fbContainer.appendChild(el("div", "feedback-banner error", "Неверно. Ответ: " + correctDisplay));
}
setTimeout(function () {
if (qualTest.current >= QUAL_QUESTIONS_COUNT) {
finishQualificationTest();
} else {
generateTask(qualTest.secId, getPoolForSection(qualTest.secId));
}
}, 750);
return;
}
// Обычный режим тренировки
if (isOk) {
comboCorrect += 1;
comboErrors = 0;
const xpGain = currentTask.attempts === 3 ? 25 : currentTask.attempts === 2 ? 12 : 5;
if (currentTask.attempts === 3) state.firstTryCount = (state.firstTryCount || 0) + 1;
state.totalSolved = (state.totalSolved || 0) + 1;
const isOldWord = LEVELS.indexOf(currentTask.word.level) < LEVELS.indexOf(state.skills.words.level);
const finalXp = isOldWord ? Math.max(2, Math.round(xpGain * 0.5)) : xpGain;
grantXp(currentTask.secId, finalXp);
if (comboCorrect >= 4 && comboCorrect % 4 === 0) {
showPraiseToast("🔥 Серия " + comboCorrect + " подряд!", pickRandom(STREAK_PRAISE));
}
fbContainer.appendChild(el("div", "feedback-banner success", "Верно! +" + finalXp + " XP"));
setTimeout(function () { openSection(currentTask.secId); }, 800);
} else {
comboCorrect = 0;
comboErrors += 1;
currentTask.attempts -= 1;
updateDots(currentTask.attempts);
if (comboErrors >= 3 && comboErrors % 3 === 0) {
showPraiseToast("🤝 Мы рядом!", pickRandom(SUPPORT_PHRASES));
}
if (currentTask.attempts <= 0) {
fbContainer.appendChild(el("div", "feedback-banner error", "Попытки исчерпаны. Ответ: " + correctDisplay));
const nextBtn = el("button", "primary-btn", "Следующее задание");
nextBtn.style.marginTop = "8px";
nextBtn.addEventListener("click", function () { openSection(currentTask.secId); });
fbContainer.appendChild(nextBtn);
} else {
fbContainer.appendChild(el("div", "feedback-banner error", "Ошибка. Осталось попыток: " + currentTask.attempts));
}
}
}
// === СЛОВАРЬ ===
  // === СЛОВАРЬ ===
  function renderLibrary() {
    const listEl = document.querySelector(".word-list");
    const statsEl = document.querySelector(".library-stats");
    const searchInp = document.querySelector(".library-controls input");
    const query = (searchInp ? searchInp.value : "").trim().toLowerCase();

    // Автоматически добавляем кнопку «🔥 Сложные» в панель уровней, если её ещё нет
    const levelChipsBox = document.querySelector("#lib-level-chips") || document.querySelectorAll(".filter-chips").item(0);
    if (levelChipsBox && !levelChipsBox.querySelector("[data-lvl='HARD']")) {
      const hardChip = el("button", "chip", "🔥 Сложные");
      hardChip.dataset.lvl = "HARD";
      hardChip.addEventListener("click", function () {
        levelChipsBox.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
        hardChip.classList.add("active");
        libLevelFilter = "HARD";
        libVisibleLimit = PAGE_SIZE;
        renderLibrary();
      });
      levelChipsBox.appendChild(hardChip);
    }

    const all = getAllWords();
    const learnedSet = new Set(state.learnedIds);

    if (statsEl) {
      if (libLevelFilter === "ALL") {
        statsEl.textContent = "Всего выучено: " + learnedSet.size + " из " + all.length + " слов";
      } else if (libLevelFilter === "HARD") {
        const lvlTotal = getTotalCountByLevel("HARD");
        const lvlLearned = getLearnedCountByLevel("HARD");
        statsEl.textContent = "Сложные составные слова: выучено " + lvlLearned + " из " + lvlTotal;
      } else {
        const lvlTotal = getTotalCountByLevel(libLevelFilter);
        const lvlLearned = getLearnedCountByLevel(libLevelFilter);
        const goalNote = libLevelFilter === "C2" ? "" : " (порог перехода: " + WORDS_TO_NEXT_LEVEL + ")";
        statsEl.textContent = "Уровень " + libLevelFilter + ": выучено " + lvlLearned + " из " + lvlTotal + goalNote;
      }
    }

    const filtered = all.filter(function (w) {
      if (libLevelFilter !== "ALL" && w.level !== libLevelFilter) return false;
      if (libStatusFilter === "LEARNED" && !learnedSet.has(w.id)) return false;
      if (libStatusFilter === "UNLEARNED" && learnedSet.has(w.id)) return false;
      if (query) {
        const ruJoined = (w.ru || []).join(" ").toLowerCase();
        if (!w.de.toLowerCase().includes(query) && !ruJoined.includes(query)) return false;
      }
      return true;
    });

    listEl.innerHTML = "";
    const slice = filtered.slice(0, libVisibleLimit);

    slice.forEach(function (w) {
      const done = learnedSet.has(w.id);
      const prefix = w.article ? w.article + " " : "";
      const cachedRu = (w.ru && w.ru.length > 0) ? w.ru : (translationCache[w.de.toLowerCase()] || []);

      const item = el("div", "word-item" + (done ? " learned" : ""));
      const main = el("div", "word-item-main");
      main.appendChild(el("span", "word-de", prefix + w.de));
      main.appendChild(el("span", "word-ru", done ? (cachedRu.join(", ") || "Выучено") : "Перевод скрыт"));

      const right = el("div", "word-meta-right");
      right.appendChild(el("span", "tag-lvl", w.level === "HARD" ? "Сложное" : w.level));

      if (done) {
        const tick = el("span", null, "✓");
        tick.style.color = "#0abab5";
        tick.style.fontWeight = "800";
        right.appendChild(tick);
      } else {
        const btn = el("button", "check-word-btn", "Знаю");
        btn.addEventListener("click", async function () {
          verifyTargetId = w.id;
          const modal = findModalByHeading("Проверка знания слова");
          if (!modal) return;
          modal.querySelector(".verify-word-box").textContent = prefix + w.de;
          const inp = modal.querySelector("input");
          if (inp) inp.value = "";
          modal.classList.remove("hidden");
          if (!w.ru || w.ru.length === 0) {
            await resolveWordTranslation(w);
          }
        });
        right.appendChild(btn);
      }

      item.appendChild(main);
      item.appendChild(right);
      listEl.appendChild(item);
    });

    if (filtered.length > libVisibleLimit) {
      const moreBtn = el("button", "secondary-btn", "Показать ещё (" + (filtered.length - libVisibleLimit) + " осталось)");
      moreBtn.style.marginTop = "8px";
      moreBtn.addEventListener("click", function () {
        libVisibleLimit += PAGE_SIZE;
        renderLibrary();
      });
      listEl.appendChild(moreBtn);
    }
  }

// === ДОСТИЖЕНИЯ ===
function renderAchievements() {
const ov = getOverallStats();
const ovLvl = document.querySelector(".overall-level");
const xpVal = document.querySelector(".xp-value");
const muted = document.querySelector(".overall-top .muted-label:last-child");
const bar = document.querySelector(".overall-card .progress-fill");
if (ovLvl) ovLvl.textContent = ov.level;
if (xpVal) xpVal.textContent = ov.totalXp + " XP";
if (muted) muted.textContent = "Потолок: " + ov.ceiling;
if (bar) bar.style.width = ov.pct + "%";
const achView = document.getElementById("view-achievements");
const overallCard = document.querySelector(".overall-card");
if (achView && overallCard) {
let goldBox = document.getElementById("gold-status-card");
if (!goldBox) {
goldBox = el("div", "gold-card-box");
goldBox.id = "gold-status-card";
achView.insertBefore(goldBox, overallCard);
}
const tier = getCurrentGoldTier();
const nextTier = GOLD_TIERS.find(function (t) { return t.lvl === tier.lvl + 1; });
const nextNote = nextTier
? "До «" + nextTier.name + "»: " + Math.max(0, nextTier.minDays - (state.streak || 1)) + " дн."
: "Максимальный уровень золота достигнут!";
goldBox.innerHTML = "";
const head = el("div", "gold-card-head");
head.appendChild(el("span", null, "👑 " + tier.name + " (" + tier.lvl + "/10)"));
head.appendChild(el("span", null, "🔥 Серия: " + (state.streak || 1) + " дн. (рекорд: " + (state.bestStreak || 1) + ")"));
const sub = el("div", null, tier.praise + " • " + nextNote);
sub.style.fontSize = "12.5px";
sub.style.opacity = "0.9";
goldBox.appendChild(head);
goldBox.appendChild(sub);
}
const legend = document.querySelector(".levels-legend");
if (legend) {
legend.innerHTML = "";
LEVELS.forEach(function (l) {
const sw = el("div", "legend-swatch", l);
sw.style.backgroundColor = LEVEL_COLORS[l];
sw.style.color = l === "B2" ? "#ffffff" : "#182026";
legend.appendChild(sw);
});
}
const breakdown = document.querySelector(".skills-breakdown");
if (breakdown) {
breakdown.innerHTML = "";
SECTIONS.forEach(function (sec) {
const sk = state.skills[sec.id];
const pct = sec.id === "words"
? getWordsLevelProgressPct()
: Math.min(100, Math.round((sk.xp / getXpForNextLevel(sk.level)) * 100));
const row = el("div", "skill-row");
const head = el("div", "skill-row-head");
head.appendChild(el("span", null, sec.icon + " " + sec.name));
head.appendChild(el("span", null, sk.level + (sk.readyForExam ? " (готов к тесту!)" : " (" + pct + "%)")));
const tr = el("div", "progress-track");
const fl = el("div", "progress-fill");
fl.style.width = pct + "%";
tr.appendChild(fl);
row.appendChild(head);
row.appendChild(tr);
breakdown.appendChild(row);
});
}
const unlockedCount = ACHIEVEMENTS_LIST.filter(function (a) { return a.check(state); }).length;
const headings = Array.from(document.querySelectorAll("#view-achievements .section-heading"));
const achHeading = headings.at(-1);
if (achHeading) {
achHeading.textContent = "Достижения (" + unlockedCount + " / " + ACHIEVEMENTS_LIST.length + ")";
}
const achGrid = document.querySelector(".achievements-grid");
if (achGrid) {
achGrid.innerHTML = "";
ACHIEVEMENTS_LIST.forEach(function (a) {
const unlocked = a.check(state);
const card = el("div", "ach-card" + (unlocked ? " unlocked" : ""));
card.appendChild(el("div", "ach-icon", unlocked ? a.icon : "🔒"));
card.appendChild(el("h4", "ach-title", a.title));
card.appendChild(el("p", "ach-desc", a.desc));
achGrid.appendChild(card);
});
}
}
function findModalByHeading(titlePart) {
return Array.from(document.querySelectorAll(".modal-backdrop")).find(function (m) {
return (m.querySelector("h3")?.textContent || "").includes(titlePart);
});
}
  function fillRulesModal(modal) {
    let body = modal.querySelector("#rules-content");
    if (!body) {
      body = el("div");
      body.id = "rules-content";
      modal.querySelector(".modal-sheet")?.appendChild(body);
    }
    body.innerHTML = "";
    if (activeSection === "cases") {
      body.appendChild(el("p", null, "4 падежа немецкого языка:"));
      body.appendChild(el("p", null, "• Nominativ (Кто? Что?): der / die / das"));
      body.appendChild(el("p", null, "• Genitiv (Чей?): des (+s/es) / der / des (+s/es)"));
      body.appendChild(el("p", null, "• Dativ (Кому? Где?): dem / der / dem"));
      body.appendChild(el("p", null, "• Akkusativ (Кого? Что?): den / die / das"));
    } else if (activeSection === "gender") {
      body.appendChild(el("p", null, "• der: дни недели, месяцы, времена года, окончания -er, -ig, -ling."));
      body.appendChild(el("p", null, "• die: большинство слов на -e, окончания -ung, -heit, -keit, -schaft, -tion."));
      body.appendChild(el("p", null, "• das: уменьшительные -chen, -lein, инфинитивы, окончания -ment, -um."));
    } else {
      body.appendChild(el("p", null, "В мужском роде в Akkusativ артикль меняется на den, в Dativ — на dem, в Genitiv — на des (+ окончание -s/-es)."));
    }
  }

document.addEventListener("DOMContentLoaded", async function () {
await loadTranslationCache();
requestPersistentStorage();
handleDailyCheckIn();
updateUIHeaderAndTheme();
renderStudyGrid();
const navItems = Array.from(document.querySelectorAll(".nav-item"));
const tabViews = Array.from(document.querySelectorAll(".tab-view"));
navItems.forEach(function (btn, idx) {
btn.addEventListener("click", function () {
navItems.forEach(function (n) { n.classList.remove("active"); });
tabViews.forEach(function (v) { v.classList.remove("active"); });
btn.classList.add("active");
const targetTab = tabViews.at(idx);
if (targetTab) targetTab.classList.add("active");
const titleEl = document.querySelector(".app-title");
if (titleEl) titleEl.textContent = btn.textContent.replace(/[🧠📚🏆]/g, "").trim();
if (idx === 0) renderStudyGrid();
if (idx === 1) {
libVisibleLimit = PAGE_SIZE;
renderLibrary();
}
if (idx === 2) renderAchievements();
});
});
const backBtn = document.querySelector(".back-btn");
if (backBtn) backBtn.addEventListener("click", renderStudyGrid);
const rulesBtn = document.querySelector(".rules-trigger") || document.getElementById("arena-rules-btn");
if (rulesBtn) {
rulesBtn.addEventListener("click", function () {
const modal = findModalByHeading("Правила");
if (!modal) return;
fillRulesModal(modal);
modal.classList.remove("hidden");
});
}
const settingsBtn = Array.from(document.querySelectorAll(".topbar .icon-btn")).find(function (b) {
return b.textContent.includes("⚙");
});
if (settingsBtn) {
settingsBtn.addEventListener("click", function () {
const modal = findModalByHeading("Память");
if (modal) modal.classList.remove("hidden");
});
}
        document.querySelectorAll(".modal-backdrop").forEach(function (modal) {
      modal.style.cursor = "pointer";
      function tryClose(e) {
        if (!e.target.closest(".modal-sheet") || e.target.closest("[data-close], .modal-header button, .modal-header .icon-btn")) {
          modal.classList.add("hidden");
        }
      }
      modal.addEventListener("click", tryClose);
      modal.addEventListener("touchend", tryClose);
    });

const filterGroups = Array.from(document.querySelectorAll(".filter-chips"));
const levelChipsBox = filterGroups.at(0);
const statusChipsBox = filterGroups.at(1);
if (levelChipsBox) {
levelChipsBox.querySelectorAll(".chip").forEach(function (ch) {
ch.addEventListener("click", function () {
levelChipsBox.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
ch.classList.add("active");
const txt = ch.textContent.trim();
libLevelFilter = txt === "Все" ? "ALL" : txt;
libVisibleLimit = PAGE_SIZE;
renderLibrary();
});
});
}
if (statusChipsBox) {
statusChipsBox.querySelectorAll(".chip").forEach(function (ch, i) {
ch.addEventListener("click", function () {
statusChipsBox.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
ch.classList.add("active");
libStatusFilter = i === 0 ? "ALL" : i === 1 ? "LEARNED" : "UNLEARNED";
libVisibleLimit = PAGE_SIZE;
renderLibrary();
});
});
}
const libSearch = document.querySelector(".library-controls input");
if (libSearch) {
libSearch.addEventListener("input", function () {
libVisibleLimit = PAGE_SIZE;
renderLibrary();
});
}
const addCustomBtn = document.querySelector(".library-controls .primary-btn");
if (addCustomBtn) {
addCustomBtn.addEventListener("click", function () {
const modal = findModalByHeading("Добавить слово");
if (modal) modal.classList.remove("hidden");
});
}
const addModal = findModalByHeading("Добавить слово");
if (addModal) {
const saveBtn = addModal.querySelector(".primary-btn");
if (saveBtn) {
saveBtn.addEventListener("click", function () {
const selects = Array.from(addModal.querySelectorAll("select"));
const inputs = Array.from(addModal.querySelectorAll("input[type='text']"));
const checkbox = addModal.querySelector("input[type='checkbox']");
const level = selects.at(0)?.value || "A1";
const pos = selects.at(1)?.value || "noun";
const article = pos === "noun" ? (selects.at(2)?.value || "der") : "";
const de = (inputs.at(0)?.value || "").trim();
const plural = (inputs.at(1)?.value || "").trim();
const ruRaw = (inputs.at(2)?.value || "").trim();
if (!de || !ruRaw) return alert("Заполните немецкое слово и перевод");
const ruList = ruRaw.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
const newWord = {
id: "custom_" + Date.now(),
level: level,
pos: pos,
article: article,
de: de,
plural: plural,
ru: ruList,
sentence: { de: (article ? article + " " : "") + de, ru: ruList.at(0) || ruRaw }
};
state.customWords.push(newWord);
if (!checkbox || checkbox.checked) {
state.learnedIds.push(newWord.id);
checkWordsLevelUp();
}
saveState();
inputs.forEach(function (i) { i.value = ""; });
addModal.classList.add("hidden");
renderLibrary();
});
}
}
const verifyModal = findModalByHeading("Проверка знания слова");
if (verifyModal) {
const checkBtn = verifyModal.querySelector(".primary-btn");
if (checkBtn) {
checkBtn.addEventListener("click", async function () {
const w = getAllWords().find(function (x) { return x.id === verifyTargetId; });
const val = (verifyModal.querySelector("input")?.value || "").trim().toLowerCase();
if (!w || !val) return;
const list = await resolveWordTranslation(w);
const ok = list.some(function (r) {
return r.toLowerCase() === val || (val.length >= 3 && r.toLowerCase().includes(val));
});
if (ok) {
if (!state.learnedIds.includes(w.id)) {
state.learnedIds.push(w.id);
checkWordsLevelUp();
saveState();
}
verifyModal.classList.add("hidden");
renderLibrary();
} else {
alert("Не совпало. Правильный перевод: " + list.join(", "));
}
});
}
}
const memModal = findModalByHeading("Память");
if (memModal) {
const exportBtn = memModal.querySelector(".primary-btn");
const fileInp = memModal.querySelector("input[type='file']");
const resetBtn = memModal.querySelector(".danger-btn");
if (exportBtn) {
exportBtn.addEventListener("click", function () {
const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
const a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "deutschflow-backup-" + new Date().toISOString().slice(0, 10) + ".json";
a.click();
});
}
if (fileInp) {
fileInp.addEventListener("change", function (e) {
const f = e.target.files ? e.target.files.item(0) : null;
if (!f) return;
const reader = new FileReader();
reader.onload = function () {
try {
state = Object.assign({}, createDefaultState(), JSON.parse(reader.result));
saveState();
renderStudyGrid();
memModal.classList.add("hidden");
alert("Прогресс восстановлен!");
} catch (err) {
alert("Неверный файл резервной копии");
}
};
reader.readAsText(f);
});
}
if (resetBtn) {
resetBtn.addEventListener("click", function () {
if (confirm("Точно сбросить весь прогресс?")) {
state = createDefaultState();
saveState();
renderStudyGrid();
memModal.classList.add("hidden");
}
});
}
}
});
})();
