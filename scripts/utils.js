// Utilities exported on window (no module bundler required)

// letters
window.letter = (i) => String.fromCharCode(65 + i);

// compare arrays ignoring order (multi-select correctness)
window.arraysEqual = (a, b) => {
  if (!a || !b || a.length !== b.length) return false;
  const aa = [...a].sort(), bb = [...b].sort();
  for (let i = 0; i < aa.length; i++) if (aa[i] !== bb[i]) return false;
  return true;
};

// shuffle (non-seeded)
window.shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// derive title from Learn URLs
window.deriveArticleTitle = function(url) {
  try {
    const u = new URL(url);
    const parts = u.pathname.split('/').filter(Boolean);
    let last = parts[parts.length - 1] || '';
    last = last.replace(/\.[a-z]+$/i, '');
    let title = decodeURIComponent(last).replace(/-/g, ' ');
    title = title.replace(/\b\w/g, c => c.toUpperCase());
    if (u.hash) {
      const anchor = decodeURIComponent(u.hash.slice(1)).replace(/-/g, ' ');
      title += ' — ' + anchor;
    }
    return title || 'Microsoft Learn article';
  } catch {
    return 'Microsoft Learn article';
  }
};

// Seeded RNG + seeded shuffle (reproducible exams)
function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < String(str).length; i++) {
    h ^= String(str).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}
window.seededShuffle = (arr, seed) => {
  if (!seed) return window.shuffle(arr);
  const rng = mulberry32(hashSeed(seed));
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// localStorage helpers
const LS_KEY = "az104_exam_state_v1";
window.storage = {
  save(obj) { try { localStorage.setItem(LS_KEY, JSON.stringify(obj)); } catch(_){} },
  load() { try { return JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch(_) { return null; } },
  clear() { try { localStorage.removeItem(LS_KEY); } catch(_){} }
};

// Exam builder (uses window.loadBankFile from bankLoader.js)
window.buildExam = async function(selectedTopics, questionsPerTopic, difficulty, seed) {
  const sectionGroups = [];
  const flatMixed = [];

  const flattenBank = (bank, topicTitle) => {
    const arr = [];
    for (const g of bank) for (const q of g.questions) {
      arr.push({ ...q, _section: g.section, _topic: topicTitle });
    }
    return arr;
  };

  for (const t of selectedTopics) {
    if (t.files && Array.isArray(t.files)) {
      // Mixed: even 50/50 per topic, borrow if short, then interleave
      const [bankReal, bankEasy] = [
        await window.loadBankFile(t.files[0]),
        await window.loadBankFile(t.files[1]),
      ];
      const poolReal = flattenBank(bankReal, t.title);
      const poolEasy = flattenBank(bankEasy, t.title);

      const totalAvailable = poolReal.length + poolEasy.length;
      const pickN = Math.min(questionsPerTopic, totalAvailable);

      let nReal = Math.floor(pickN / 2);
      let nEasy = pickN - nReal;

      if (poolReal.length < nReal) { nEasy += (nReal - poolReal.length); nReal = poolReal.length; }
      if (poolEasy.length < nEasy) { nReal += (nEasy - poolEasy.length); nEasy = poolEasy.length; }
      if (nReal + nEasy > pickN) {
        const extra = nReal + nEasy - pickN;
        if (nReal >= nEasy) nReal -= extra; else nEasy -= extra;
      }

      const chosen = [
        ...window.seededShuffle(poolReal, seed).slice(0, nReal),
        ...window.seededShuffle(poolEasy, seed).slice(0, nEasy),
      ];

      if (difficulty === 'mixed') {
        flatMixed.push(...chosen);
      } else {
        // Group by topic only (no subtopic in exam sections)
        const map = new Map();
        for (const q of window.seededShuffle(chosen, seed)) {
          const key = q._topic;
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(q);
        }
        for (const [section, qs] of map.entries()) sectionGroups.push({ section, questions: qs });
      }
    } else {
      // Realistic or Easy (single bank)
      const bank = await window.loadBankFile(t.file);
      const allQs = flattenBank(bank, t.title);
      const pickN = Math.min(questionsPerTopic, allQs.length);
      const chosen = window.seededShuffle(allQs, seed).slice(0, pickN);

      const map = new Map();
      for (const q of chosen) {
        const key = q._topic; // group by topic only
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(q);
      }
      for (const [section, qs] of map.entries()) sectionGroups.push({ section, questions: qs });
    }
  }

  if (difficulty === 'mixed') {
    // Group mixed questions by topic as well
    const byTopic = new Map();
    for (const q of window.seededShuffle(flatMixed, seed)) {
      const key = q._topic;
      if (!byTopic.has(key)) byTopic.set(key, []);
      byTopic.get(key).push(q);
    }
    const groups = [];
    for (const [section, qs] of byTopic.entries()) groups.push({ section, questions: qs });
    return window.seededShuffle(groups, seed);
  }
  return window.seededShuffle(sectionGroups, seed);
};
