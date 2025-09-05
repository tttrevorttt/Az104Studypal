const { useEffect, useState } = React;

(function ensureThemeAPI(){
  if (typeof window.setTheme === 'function') return;

  const KEY = 'theme';
  function apply(t) {
    const root = document.documentElement;
    if (t === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }
  window.getTheme = function () {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    // system
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  window.setTheme = function (next) {
    let t = window.getTheme();
    if (next === 'toggle') t = (t === 'dark' ? 'light' : 'dark');
    else if (next === 'dark' || next === 'light') t = next;
    localStorage.setItem(KEY, t);
    apply(t);
  };
  apply(window.getTheme());
})();

const ThemeSwitch = () => {
  const [isDark, setIsDark] = useState(() => window.getTheme() === 'dark');
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setIsDark(window.getTheme() === 'dark');
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  function onToggle() {
    window.setTheme('toggle');
    setIsDark(prev => !prev);
  }

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      onClick={onToggle}
      className="btn"
      style={{display:'inline-flex', alignItems:'center', gap:'.5rem'}}
    >
      {/* Simple sun/moon glyphs (no deps) */}
      <span aria-hidden="true" style={{display:'inline-block', width:'1rem', height:'1rem'}}>
        {isDark ? (
          /* moon */
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79z"/></svg>
        ) : (
          /* sun */
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.79 1.8-1.79zM1 13h3v-2H1v2zm10 10h2v-3h-2v3zm7.03-3.03l1.79 1.79 1.79-1.79-1.79-1.79-1.79 1.79zM20 11h3v2h-3v-2zM12 1h2v3h-2V1zM4.84 19.16l1.79-1.79-1.8-1.79-1.79 1.79 1.8 1.79zM12 7a5 5 0 100 10A5 5 0 0012 7z"/></svg>
        )}
      </span>
      <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
};

const Header = ({ onHome, showHome = false }) => {
  const [isDark, setIsDark] = useState(() => (typeof window.getTheme === 'function' ? window.getTheme() === 'dark' : false));
  useEffect(() => {
    const onChange = (e) => setIsDark((e?.detail?.theme || window.getTheme?.()) === 'dark');
    document.addEventListener('themechange', onChange);
    return () => document.removeEventListener('themechange', onChange);
  }, []);
  // Measure header height for fixed offset
  useEffect(() => {
    const setH = () => {
      try {
        const hdr = document.querySelector('.site-header');
        const h = (hdr?.offsetHeight || 64) + 'px';
        document.documentElement.style.setProperty('--header-h', h);
      } catch {}
    };
    setH();
    window.addEventListener('resize', setH);
    return () => window.removeEventListener('resize', setH);
  }, []);
  const logoSrc = isDark ? '/assets/azure-forge-logo.svg' : '/assets/azure-forge-logo-light.svg';
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" className="brand" onClick={(e) => { e.preventDefault(); if (typeof onHome === 'function') onHome(); }}>
          <img src={logoSrc} alt="Azure Forge" />
        </a>
        <div style={{display:'inline-flex', gap:'.5rem', alignItems:'center'}}>
          {showHome && (
            <button type="button" className="btn" onClick={onHome}>Home</button>
          )}
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
};

window.Header = Header;
