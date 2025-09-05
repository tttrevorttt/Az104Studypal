// Bank loader (cached). Each bank script defines window.QUESTION_BANK.
const bankCache = new Map();

window.loadBankFile = function(file) {
  if (bankCache.has(file)) return Promise.resolve(bankCache.get(file));
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = file;
    s.async = true;
    s.onload = () => {
      try {
        const bank = window.QUESTION_BANK;
        if (!Array.isArray(bank)) throw new Error("QUESTION_BANK not found in " + file);
        const cloned = JSON.parse(JSON.stringify(bank));
        bankCache.set(file, cloned);
        try { delete window.QUESTION_BANK; } catch(_) { window.QUESTION_BANK = undefined; }
        resolve(cloned);
      } catch (e) { reject(e); }
    };
    s.onerror = () => reject(new Error("Failed to load " + file));
    document.head.appendChild(s);
  });
};
