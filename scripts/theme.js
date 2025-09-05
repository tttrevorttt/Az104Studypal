
(function () {
  const KEY = 'theme';
  function prefersDark(){ try { return matchMedia('(prefers-color-scheme: dark)').matches; } catch { return false; } }
  function apply(t){ document.documentElement.classList.toggle('dark', t === 'dark'); }

  window.getTheme = function(){
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return prefersDark() ? 'dark' : 'light';
  };
  window.setTheme = function(next){
    let t = window.getTheme();
    if (next === 'toggle') t = (t === 'dark' ? 'light' : 'dark');
    else if (next === 'light' || next === 'dark') t = next;
    localStorage.setItem(KEY, t);
    apply(t);
    try { document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: t } })); } catch {}
  };

  apply(window.getTheme());

  const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  mq && mq.addEventListener?.('change', () => {
    const saved = localStorage.getItem(KEY);
    if (saved !== 'light' && saved !== 'dark') {
      const next = prefersDark() ? 'dark' : 'light';
      apply(next);
      try { document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } })); } catch {}
    }
  });
})();
