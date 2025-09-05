const { useEffect, useState } = React;

const Donate = ({ onHome }) => {
  const [isDark, setIsDark] = useState(() => (typeof window.getTheme === 'function' ? window.getTheme() === 'dark' : false));
  useEffect(() => {
    const onChange = (e) => setIsDark((e?.detail?.theme || window.getTheme?.()) === 'dark');
    document.addEventListener('themechange', onChange);
    return () => document.removeEventListener('themechange', onChange);
  }, []);
  const logoSrc = isDark ? '/assets/azure-forge-logo.svg' : '/assets/azure-forge-logo-light.svg';
  return (
    <main className="container py-8 anim-fade-in">
      <div className="section" style={{marginBottom:'1rem'}}>
        <div style={{display:'flex', justifyContent:'center', marginBottom:'1rem'}}>
          <img src={logoSrc} alt="Azure Forge" style={{height:'96px', width:'auto'}} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Support Azure Forge</h1>
        <p className="label" style={{marginTop:'.5rem'}}>Practice smarter. Pass harder.</p>
        <p className="muted" style={{marginTop:'.5rem'}}>
          If this project helped you learn faster or feel more confident for the exam, please consider a small donation.
          It keeps the site fast, ad‑free, and regularly updated. Thank you for even thinking about it — your support truly helps.
        </p>
      </div>

      <div className="section" style={{marginBottom:'1rem'}}>
        <h2 className="mb-2">Donate via PayPal</h2>
        <p className="label">100% of donations go towards hosting costs and writing new questions.</p>
        <form action="https://www.paypal.com/donate" method="post" target="_top" className="stack" style={{marginTop:'1rem'}}>
          <input type="hidden" name="hosted_button_id" value="7WGDWMR5WQWDE" />
          <button type="submit" className="btn btn-emerald" style={{width:'fit-content'}}>
            <span style={{display:'inline-flex',alignItems:'center',gap:'.5rem'}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 20H5.6c-.5 0-.9-.5-.8-1l2.2-14c.1-.6.6-1 1.2-1H15c2.4 0 3.8 1.2 3.4 3.4-.3 1.7-1.6 2.7-3.4 2.7h-2.8c-.3 0-.6.2-.6.5l-.5 3.2c0 .3.2.5.5.5h2.1c1.9 0 3 .8 2.7 2.6-.3 1.7-1.5 2.6-3.3 2.6H9c-.5 0-.9.4-1 .9l-.1.6z"/></svg>
              Donate with PayPal
            </span>
          </button>
          <small className="muted">You’ll be taken to PayPal to complete your donation securely.</small>
        </form>
      </div>

      <div className="section">
        <h2 className="mb-2">Other ways to help</h2>
        <ul className="stack" style={{marginTop:'.5rem'}}>
          <li className="muted">- Share Azure Forge with a colleague preparing for AZ‑104.</li>
          <li className="muted">- Send feedback or question suggestions — accuracy matters.</li>
          <li className="muted">- Come back after your exam and tell us what helped the most.</li>
        </ul>
        <div style={{marginTop:'1rem'}}>
          <button className="btn" onClick={onHome}>Back to Home</button>
        </div>
      </div>
    </main>
  );
};

window.Donate = Donate;
