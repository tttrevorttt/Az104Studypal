const { useEffect, useState } = React;

const Feedback = ({ onHome }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [qid, setQid] = useState('');
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');

  useEffect(() => {
    const preQ = window.getQueryParam && window.getQueryParam('qid');
    if (preQ) setQid(preQ);
  }, []);

  function buildMailto() {
    const to = 'trevor.w.gorham@gmail.com';
    const subj = `Azure Forge Feedback${qid ? ` (Question ${qid})` : ''}`;
    const body = [
      `Name: ${name || '—'}`,
      `Email: ${email || '—'}`,
      `Question ID: ${qid || '—'}`,
      '',
      comments || '',
      '',
      `Device: ${navigator.userAgent}`,
    ].join('\n');
    return `mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  }

  function submit(e) {
    e.preventDefault();
    setError(''); setOk('');
    // light validation
    if (!comments.trim()) { setError('Please include your comments.'); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email or leave it blank.'); return; }
    const href = buildMailto();
    try {
      window.location.href = href;
      setOk('Opening your email app… If nothing happens, use Copy message below.');
    } catch {
      setError('Could not open your email app. Try Copy message below.');
    }
  }

  function copyMessage() {
    const text = decodeURIComponent(buildMailto().split('body=')[1] || '');
    navigator.clipboard.writeText(text).then(()=>setOk('Message copied. Paste into your email to send.')).catch(()=>setError('Copy failed.'));
  }

  return (
    <main className="container py-8 anim-slide-up">
      <div className="section" style={{marginBottom:'1rem'}}>
        <h1 className="text-2xl font-semibold tracking-tight">Submit feedback</h1>
        <p className="muted" style={{marginTop:'.5rem'}}>We appreciate detailed feedback — it helps us improve questions and explanations.</p>
      </div>

      <div className="section">
        {error && (<div className="rounded-lg" style={{border:'1px solid var(--err-border)', padding:'.5rem 0.75rem', color:'var(--text-1)', marginBottom:'.75rem'}}>⛔ {error}</div>)}
        {ok && (<div className="rounded-lg" style={{border:'1px solid var(--ok-border)', padding:'.5rem 0.75rem', color:'var(--text-1)', marginBottom:'.75rem'}}>✅ {ok}</div>)}

        <form className="stack" onSubmit={submit} style={{gap:'.75rem'}}>
          <div className="stack">
            <label className="text-sm label" htmlFor="fb-name">Name (optional)</label>
            <input id="fb-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="stack">
            <label className="text-sm label" htmlFor="fb-email">Email (optional)</label>
            <input id="fb-email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="stack">
            <label className="text-sm label" htmlFor="fb-qid">Question ID (optional)</label>
            <input id="fb-qid" value={qid} onChange={e=>setQid(e.target.value)} placeholder="e.g. 14012" />
          </div>
          <div className="stack">
            <label className="text-sm label" htmlFor="fb-comments">Comments</label>
            <textarea id="fb-comments" value={comments} onChange={e=>setComments(e.target.value)} rows={6} placeholder="Share what worked, what didn’t, or what needs fixing."></textarea>
          </div>
          <div className="flex items-center gap-3" style={{flexWrap:'wrap'}}>
            <button type="submit" className="btn btn-emerald">Open email</button>
            <button type="button" className="btn btn-outline" onClick={copyMessage}>Copy message</button>
            <button type="button" className="btn" onClick={onHome}>Back to Home</button>
          </div>
        </form>
      </div>
    </main>
  );
};

window.Feedback = Feedback;
