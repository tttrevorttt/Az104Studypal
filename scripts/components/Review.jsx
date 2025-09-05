const { useMemo, useState } = React;

const Review = ({ snapshot, onHome, onRetryMissed, onRetake }) => {
  if (!snapshot) {
    return (
      <main className="container py-8">
        <div className="section">
          <h1 className="text-lg font-semibold">No review available</h1>
          <p className="muted">Finish an exam to view its review summary.</p>
          <div style={{marginTop:'1rem'}}>
            <button className="btn" onClick={onHome}>Back to Home</button>
          </div>
        </div>
      </main>
    );
  }

  const [filter, setFilter] = useState('missed');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('topic'); // topic | answered | missed

  const stats = useMemo(() => {
    const byTopic = new Map();
    let correct = 0;
    for (const q of snapshot.questions) {
      const ok = window.arraysEqual(q.selected || [], q.correct || []);
      if (ok) correct++;
      const t = q._topic || 'Exam';
      if (!byTopic.has(t)) byTopic.set(t, { correct:0, total:0 });
      const o = byTopic.get(t); o.total++; if (ok) o.correct++;
    }
    return { correct, total: snapshot.questions.length, byTopic };
  }, [snapshot]);

  const passPct = Math.round((stats.correct / Math.max(1, stats.total)) * 100);

  const topicsArray = useMemo(() => {
    return Array.from(stats.byTopic.entries()).map(([topic, v]) => ({ topic, ...v, pct: Math.round((v.correct/Math.max(1,v.total))*100) }))
      .sort((a,b)=> a.pct - b.pct); // weakest first
  }, [stats]);

  const filtered = useMemo(() => {
    let arr = snapshot.questions;
    if (filter === 'missed') arr = arr.filter(q => !window.arraysEqual(q.selected || [], q.correct || []));
    else if (filter === 'flagged') arr = arr.filter(q => !!q.flagged);
    else if (filter === 'correct') arr = arr.filter(q => window.arraysEqual(q.selected || [], q.correct || []));
    if (query) {
      const ql = query.toLowerCase();
      arr = arr.filter(q => (q.prompt || '').toLowerCase().includes(ql)
        || (q.options||[]).some(o => (o||'').toLowerCase().includes(ql))
        || (q.explanation||'').toLowerCase().includes(ql));
    }
    if (sort === 'missed') {
      arr = [...arr].sort((a,b)=>{
        const am = window.arraysEqual(a.selected||[], a.correct||[]) ? 1 : 0;
        const bm = window.arraysEqual(b.selected||[], b.correct||[]) ? 1 : 0;
        return bm - am;
      });
    } else if (sort === 'topic') {
      arr = [...arr].sort((a,b)=> (a._topic||'').localeCompare(b._topic||''));
    }
    return arr;
  }, [snapshot, filter, query, sort]);

  function exportCSV() {
    const rows = [
      ['QuestionId','Topic','Prompt','Selected','Correct','Flagged','Note','Learn']
    ];
    for (const q of snapshot.questions) {
      rows.push([
        q.id,
        q._topic || '',
        (q.prompt||'').replace(/\s+/g,' ').slice(0,800),
        (q.selected||[]).map(window.letter).join(''),
        (q.correct||[]).map(window.letter).join(''),
        q.flagged ? 'yes':'no',
        (q.note||'').replace(/\s+/g,' ').slice(0,800),
        q.learn||''
      ]);
    }
    const csv = rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'azure-forge-notes.csv'; a.click(); URL.revokeObjectURL(a.href);
  }

  const timeUsedSec = Math.max(0, Math.round(((snapshot.endedAt||Date.now()) - (snapshot.startedAt||Date.now()))/1000));
  const dur = snapshot.timerSec || null;
  const mins = s=> `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  return (
    <>
      <main className="container py-6">
        <section className="section" style={{marginBottom:'1rem'}}>
          <div className="flex items-center gap-3" style={{flexWrap:'wrap'}}>
            <button onClick={onHome} className="btn">Home</button>
            <h1 className="text-lg font-semibold tracking-tight" style={{margin:0}}>Review</h1>
            <span className="badge">Score: {stats.correct} / {stats.total} ({passPct}%)</span>
          </div>
          <div className="exam-toolbar" style={{marginTop:'.5rem'}}>
            <div className="toolbar-group text-sm">
              <div className="pill">Difficulty: {snapshot.difficulty === 'easy' ? 'Fundamentals' : (snapshot.difficulty === 'mixed' ? 'Mixed' : 'Scenario‑based')}</div>
              <div className="pill">Seed: {snapshot.seed || '—'}</div>
              <div className="pill">Time: {dur ? `${mins(dur - Math.max(0, snapshot.remainingSec||0))} / ${mins(dur)}` : `${mins(timeUsedSec)} (no timer)`}</div>
            </div>
            <span className="spacer"></span>
            <button className="btn btn-emerald" onClick={onRetryMissed}>Retry missed</button>
            <button className="btn" onClick={onRetake}>Retake</button>
            <button className="btn" onClick={()=>window.print()}>Print</button>
            <button className="btn btn-outline" onClick={exportCSV}>Export notes</button>
          </div>
        </section>
        <section className="section">
          <h2 className="mb-3">Topic breakdown</h2>
          <div className="stack-md">
            {topicsArray.map(t => (
              <div key={t.topic} className="stack" style={{gap:'.25rem'}}>
                <div className="flex items-center justify-between">
                  <strong>{t.topic}</strong>
                  <span className="muted">{t.correct}/{t.total} ({t.pct}%)</span>
                </div>
                <div style={{height:'8px', background:'var(--bg-surface-2)', border:'1px solid var(--border)', borderRadius:'999px', overflow:'hidden'}}>
                  <div style={{width:`${t.pct}%`, height:'100%', background:'var(--accent)'}}></div>
                </div>
                <div>
                  <button className="btn btn-outline btn-sm" onClick={()=>{ setFilter('missed'); setQuery(''); setSort('topic'); window.scrollTo({top:document.body.scrollTop+400, behavior:'smooth'}); }}>Show missed in this topic</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" style={{marginTop:'1rem'}}>
          <div className="flex items-center gap-2" style={{flexWrap:'wrap', marginBottom:'.5rem'}}>
            <div className="segmented">
              <label className="seg-btn"><input type="radio" name="rf" checked={filter==='all'} onChange={()=>setFilter('all')} /> All</label>
              <label className="seg-btn"><input type="radio" name="rf" checked={filter==='missed'} onChange={()=>setFilter('missed')} /> Missed</label>
              <label className="seg-btn"><input type="radio" name="rf" checked={filter==='flagged'} onChange={()=>setFilter('flagged')} /> Flagged</label>
              <label className="seg-btn"><input type="radio" name="rf" checked={filter==='correct'} onChange={()=>setFilter('correct')} /> Correct</label>
            </div>
            <div className="segmented">
              <label className="seg-btn"><input type="radio" name="rs" checked={sort==='topic'} onChange={()=>setSort('topic')} /> Topic</label>
              <label className="seg-btn"><input type="radio" name="rs" checked={sort==='answered'} onChange={()=>setSort('answered')} /> As answered</label>
              <label className="seg-btn"><input type="radio" name="rs" checked={sort==='missed'} onChange={()=>setSort('missed')} /> Missed first</label>
            </div>
            <input type="text" placeholder="Search prompt, options, explanation" value={query} onChange={e=>setQuery(e.target.value)} className="w-full" style={{maxWidth:'22rem'}} />
          </div>

          <ol className="stack" style={{gap:'.75rem'}}>
            {filtered.map((q, idx) => {
              const ok = window.arraysEqual(q.selected||[], q.correct||[]);
              return (
                <li key={q.id+':'+idx} className="stack" style={{gap:'.5rem'}}>
                  <div className="flex items-center justify-between">
                    <div className="text-sm muted">{q._topic || 'Exam'} • Q{q.id} {ok ? '• Correct' : '• Missed'} {q.flagged ? '• Flagged' : ''}</div>
                    <div className="pill">{ok ? 'Correct' : 'Missed'}</div>
                  </div>
                  <div className="text-base leading-relaxed">{q.prompt}</div>
                  <div className="stack">
                    {(q.options||[]).map((opt, oi) => {
                      const sel = (q.selected||[]).includes(oi);
                      const isC = (q.correct||[]).includes(oi);
                      let cls = 'choice';
                      if (sel && isC) cls += ' choice--correct';
                      else if (sel && !isC) cls += ' choice--wrong';
                      else if (isC) cls += ' choice--correct';
                      return (
                        <div key={oi} className={`${cls} text-sm`}>
                          <span className="chip mr-2">{window.letter(oi)}</span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>
                  <div className="expl-panel text-sm leading-relaxed shadow-sm anim-slide-up">
                    <div className="mb-1 font-medium">Explanation</div>
                    <div className="mb-2">{q.explanation || '—'}</div>
                    <div className="mb-2 text-xs muted">Correct: {(q.correct||[]).map(window.letter).join(", ")}</div>
                    {q.learn && (
                      <a href={q.learn} target="_blank" rel="noreferrer noopener" className="btn btn-outline text-xs">
                        Learn more: {q.learnTitle || window.deriveArticleTitle(q.learn)}
                      </a>
                    )}
                  </div>
                  {(q.note || q.flagged) && (
                    <div className="text-xs muted">{q.flagged ? 'Flagged. ' : ''}{q.note ? `Note: ${q.note}` : ''}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </main>
    </>
  );
};

window.Review = Review;
