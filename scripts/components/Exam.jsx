const { useEffect, useMemo, useState } = React;

const Exam = ({
  groups, setGroups, timerExpiresAt, setTimerExpiresAt,
  examStartedAt,
  showResourcesBefore, difficulty, seed, order: initialOrder = 'topic', onReview, onHome
}) => {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [flags, setFlags]   = useState({});
  const [notes, setNotes]   = useState({});
  const [locked, setLocked] = useState(false);
  const [expired, setExpired] = useState(false);
  const [filter, setFilter] = useState("all");
  const [order, setOrder] = useState(initialOrder);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const s = window.storage.load();
    if (!s || !s.examInner) return;
    const { answers, checked, flags, notes, locked, expired, filter } = s.examInner;
    if (answers) setAnswers(answers);
    if (checked) setChecked(checked);
    if (flags) setFlags(flags);
    if (notes) setNotes(notes);
    if (typeof locked === "boolean") setLocked(locked);
    if (typeof expired === "boolean") setExpired(expired);
    if (filter) setFilter(filter);
  }, []);

  useEffect(() => {
    const shell = window.storage.load() || {};
    window.storage.save({ ...shell, examInner: { answers, checked, flags, notes, locked, expired, filter, order } });
  }, [answers, checked, flags, notes, locked, expired, filter, order]);

  // Show a back-to-top button after the user scrolls > 10% down the page
  useEffect(() => {
    function onScroll() {
      try {
        const maxScroll = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight;
        const ratio = maxScroll > 0 ? (window.scrollY / maxScroll) : 0;
        setShowTop(ratio > 0.10);
      } catch {}
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // reorder questions by view preference (shuffle vs topic)
  function applyOrder(nextOrder) {
    setOrder(nextOrder);
    const flat = [];
    for (const g of groups) for (const q of g.questions) flat.push(q);
    if (nextOrder === 'shuffle') {
      const shaped = [{ section: 'All questions', questions: window.seededShuffle(flat, seed) }];
      setGroups(shaped);
    } else {
      const map = new Map();
      for (const q of flat) { const k = q._topic || 'Exam'; if (!map.has(k)) map.set(k, []); map.get(k).push(q); }
      setGroups(Array.from(map.entries()).map(([section, qs]) => ({ section, questions: qs })));
    }
    // keep URL shareable for current view
    window.setQueryParams({ order: nextOrder }, { replace: true });
  }

  const totals = useMemo(() => {
    let c = 0, t = 0;
    for (const g of groups) for (const q of g.questions) { t++; if (window.arraysEqual(answers[q.id] || [], q.correct)) c++; }
    return { correct: c, total: t };
  }, [answers, groups]);

  const handleSingle = (qid, idx) => { if (!locked) setAnswers(p => ({ ...p, [qid]: [idx] })); };
  const handleMulti  = (qid, idx) => { if (locked) return; setAnswers(p => { const s = new Set(p[qid] || []); s.has(idx) ? s.delete(idx) : s.add(idx); return { ...p, [qid]: [...s] }; }); };
  const checkQ = (qid) => setChecked(p => ({ ...p, [qid]: true }));

  const revealSection = (section) => {
    const up = {}, ck = {}; for (const q of section.questions) { up[q.id] = [...q.correct]; ck[q.id] = true; }
    setAnswers(p => ({ ...p, ...up })); setChecked(p => ({ ...p, ...ck }));
  };
  const resetSection = (section) => {
    const up = {}, ck = {}; for (const q of section.questions) { up[q.id] = []; ck[q.id] = false; }
    setAnswers(p => ({ ...p, ...up })); setChecked(p => ({ ...p, ...ck }));
  };
  const revealAll = () => {
    const up = {}, ck = {}; for (const g of groups) for (const q of g.questions) { up[q.id] = [...(q.correct || [])]; ck[q.id] = true; }
    setAnswers(up); setChecked(ck);
  };
  const resetAll = () => { setAnswers({}); setChecked({}); setFlags({}); setNotes({}); setLocked(false); setExpired(false); setFilter("all"); };
  function buildSnapshot() {
    const flat = []; for (const g of groups) for (const q of g.questions) flat.push(q);
    const snapshotQs = flat.map(q => ({
      id: q.id, prompt: q.prompt, options: q.options, correct: q.correct,
      explanation: q.explanation, learn: q.learn, learnTitle: q.learnTitle,
      _topic: q._topic, flagged: !!flags[q.id], note: notes[q.id] || '', selected: answers[q.id] || []
    }));
    return {
      createdAt: Date.now(), startedAt: examStartedAt || null, endedAt: Date.now(),
      difficulty, seed, order: initialOrder,
      timerSec: timerExpiresAt ? Math.round((timerExpiresAt - (examStartedAt||Date.now()))/1000) : null,
      remainingSec: timerExpiresAt ? Math.max(0, Math.round((timerExpiresAt - Date.now())/1000)) : null,
      questions: snapshotQs
    };
  }

  const onExpire = () => {
    setExpired(true); setLocked(true); const ck = {}; for (const g of groups) for (const q of g.questions) ck[q.id] = true; setChecked(ck);
    if (typeof onReview === 'function') onReview(buildSnapshot());
  };

  function retryMissed() {
    const missed = [];
    for (const g of groups) for (const q of g.questions) { const sel = answers[q.id] || []; if (!window.arraysEqual(sel, q.correct)) missed.push(q); }
    if (!missed.length) return;
    const mini = [{ section: "Retry missed", questions: window.seededShuffle(missed, seed) }];
    setGroups(mini); setTimerExpiresAt(null);
    setAnswers({}); setChecked({}); setFlags({}); setNotes({}); setLocked(false); setExpired(false); setFilter("all");
    const shell = window.storage.load() || {};
    window.storage.save({ ...shell, view: "exam", groups: mini, difficulty, showResourcesBefore, seed, timerExpiresAt: null,
      examInner: { answers: {}, checked: {}, flags: {}, notes: {}, locked: false, expired: false, filter: "all" }});
  }

  const badge =
    difficulty === "easy"  ? <span className="badge">Difficulty: Fundamentals</span> :
    difficulty === "mixed" ? <span className="badge">Difficulty: Mixed</span> :
                             <span className="badge">Difficulty: Scenario‑based</span>;

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner" style={{flexWrap:'wrap', rowGap:'.5rem'}}>
          <div className="flex items-center gap-3">
            <button onClick={onHome} className="btn">Home</button>
            <h1 className="text-lg font-semibold tracking-tight" style={{margin:0}}>Exam</h1>
            {badge}
          </div>
          <div className="exam-toolbar">
            <div className="toolbar-group text-sm">
              <div className="pill">Score: <span className="font-semibold">{totals.correct}</span> / {totals.total}</div>
              {timerExpiresAt ? <window.Timer expiresAt={timerExpiresAt} onExpire={onExpire}/> : null}
              <button className="btn btn-rose btn-sm" onClick={() => { const ck = {}; for (const g of groups) for (const q of g.questions) ck[q.id] = true; setChecked(ck); setLocked(true); setExpired(true); if (typeof onReview === 'function') onReview(buildSnapshot()); }}>End exam</button>
            </div>
            <div className="toolbar-group">
              <span className="text-xs muted" style={{paddingLeft:'.25rem'}}>Order</span>
              <div className="segmented">
                <label className="seg-btn text-xs"><input type="radio" name="ord" checked={order==='topic'} onChange={()=>applyOrder('topic')} /> Topic</label>
                <label className="seg-btn text-xs"><input type="radio" name="ord" checked={order==='shuffle'} onChange={()=>applyOrder('shuffle')} /> Shuffle</label>
              </div>
            </div>
            <span className="spacer"></span>
            <button className="btn btn-sm" onClick={() => { navigator.clipboard.writeText(location.href); }} title="Copy shareable link">Copy link</button>
          </div>
        </div>
        {expired && (
          <div className="container" style={{paddingTop:'.25rem', paddingBottom:'.5rem'}}>
            <div className="rounded-lg border px-3 py-2 text-sm"
                 style={{ background:'var(--err-bg)', borderColor:'var(--err-border)', color:'var(--text-1)'}}>
              Time’s up. Answers are now locked; you can review explanations below.
            </div>
          </div>
        )}
      </header>

      <main className="container py-6">
        <div className="mb-4 flex items-center justify-between gap-3 overflow-x-auto">
          {/* Left: filters */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-sm label">Show:</span>
            <button
              onClick={()=>setFilter('all')}
              className={`btn ${filter==='all'?'btn-sky':''}`}
            >All</button>
            <button
              onClick={()=>setFilter('missed')}
              className={`btn ${filter==='missed'?'btn-sky':''}`}
            >Missed</button>
            <button
              onClick={()=>setFilter('flagged')}
              className={`btn ${filter==='flagged'?'btn-sky':''}`}
            >Flagged</button>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={revealAll} className="btn btn-emerald">Reveal all answers</button>
            <button onClick={resetAll} className="btn">Reset all</button>
            <button onClick={() => { const ck = {}; for (const g of groups) for (const q of g.questions) ck[q.id] = true; setChecked(ck); setLocked(true); setExpired(true); if (typeof onReview === 'function') onReview(buildSnapshot()); }} className="btn">End exam</button>
            <button onClick={retryMissed} className="btn btn-outline">Retry missed</button>
          </div>
        </div>

        <div className="stack" style={{gap:'1rem'}}>
          {groups.map((group, gi) => {
            const filteredQs = group.questions.filter(q => {
              if (filter === 'all') return true;
              if (filter === 'flagged') return !!flags[q.id];
              if (filter === 'missed') return checked[q.id] && !window.arraysEqual(answers[q.id] || [], q.correct);
              return true;
            });
            if (!filteredQs.length) return null;

            return (
              <section key={gi} className="section anim-slide-up">
                <div className="flex items-center justify-between gap-2 border-b p-4 -m-5 mb-0 rounded-t-[1rem]"
                     style={{borderColor:'var(--border)', flexWrap:'wrap'}}>
                  <h2 className="text-lg font-semibold tracking-tight">{group.section}</h2>
                </div>

                <ol className="stack" style={{gap:'.75rem', paddingTop:'1rem'}}>
                  {filteredQs.map((q) => {
                    const sel = answers[q.id] || [];
                    return (
                      <li key={`g${gi}-q${q.id}`} className="stack" style={{gap:'.5rem'}}>
                        <div className="text-sm muted">
                          Question {q.id} • {q.type === "multi" ? "Multi-select" : "Single choice"}
                        </div>
                        <div className="text-base leading-relaxed">{q.prompt}</div>

                        {showResourcesBefore && q.learn && (
                          <div>
                            <a href={q.learn} target="_blank" rel="noreferrer noopener" className="btn btn-outline text-xs">
                              Learn more: {q.learnTitle || window.deriveArticleTitle(q.learn)}
                            </a>
                          </div>
                        )}

                        <div className="stack">
                          {q.options.map((opt, oi) => {
                            const isChecked = sel.includes(oi);
                            const isCorrect = (q.correct || []).includes(oi);

                            let cls = "choice";
                            if (checked[q.id]) {
                              if (window.arraysEqual(sel, q.correct)) {
                                if (isChecked) cls += " choice--correct";
                              } else {
                                cls += isChecked ? " choice--wrong" : (isCorrect ? " choice--correct" : "");
                              }
                            } else if (isChecked) { cls += " choice--checked"; }

                            return (
                              <label key={oi} className={`${cls} cursor-pointer text-sm`}>
                                <div className="grid" style={{gridTemplateColumns:'auto 1fr', gap:'.6rem', alignItems:'start'}}>
                                  <input type={q.type === "multi" ? "checkbox" : "radio"} name={`q-${q.id}`}
                                         className="mt-1 h-4 w-4" disabled={locked} checked={isChecked}
                                         onChange={() => q.type === "multi" ? handleMulti(q.id, oi) : handleSingle(q.id, oi)} />
                                  <span>
                                    <span className="chip mr-2">{window.letter(oi)}</span>
                                    {opt}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>

                        <div className="flex items-center gap-3" style={{flexWrap:'wrap'}}>
                          <button onClick={()=>checkQ(q.id)} className="btn">Check</button>
                          {checked[q.id] && (
                            <window.ResultPill ok={window.arraysEqual(sel, q.correct)} expected={q.correct} selected={sel} />
                          )}
                        </div>

                        <div className="flex items-center gap-3" style={{flexWrap:'wrap'}}>
                          <button type="button" onClick={()=> setFlags(p => ({ ...p, [q.id]: !p[q.id] }))}
                                  className={`btn text-xs ${flags[q.id] ? 'btn-outline' : ''}`}>
                            {flags[q.id] ? 'Flagged' : 'Flag'}
                          </button>
                          <div className="flex items-center gap-2" style={{width:'100%', maxWidth:'28rem'}}>
                            <span className="text-xs muted">Note:</span>
                            <input type="text" value={notes[q.id] || ""} onChange={e => setNotes(p => ({ ...p, [q.id]: e.target.value }))}
                                   placeholder="optional" className="w-full text-xs" />
                          </div>
                        </div>

                        {checked[q.id] && (
                          <div className="expl-panel text-sm leading-relaxed shadow-sm anim-slide-up">
                            <div className="mb-1 font-medium">Explanation</div>
                            <div className="mb-2">{q.explanation}</div>
                            <div className="mb-2 text-xs muted">Correct: {(q.correct||[]).map(window.letter).join(", ")}</div>
                            {q.learn && (
                              <a href={q.learn} target="_blank" rel="noreferrer noopener" className="btn btn-outline text-xs">
                                Learn more: {q.learnTitle || window.deriveArticleTitle(q.learn)}
                              </a>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      </main>

      {showTop && (
        <button
          aria-label="Back to top"
          className="back-to-top btn"
          title="Back to top"
          onClick={() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch { window.scrollTo(0,0); } }}
        >
          ▲
        </button>
      )}
    </>
  );
};

window.Exam = Exam;
