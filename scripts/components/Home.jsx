const { useEffect, useState } = React;

const Home = ({ onStart, onStartSimulation }) => {
  const topicsByDifficulty = window.TOPICS;

  // read initial values from URL (with sane defaults)
  const [difficulty, setDifficulty] = useState(() => window.getQueryParam("diff") || "realistic");
  const [mode, setMode] = useState(() => window.getQueryParam("mode") || "choose");
  const [perTopic, setPerTopic] = useState(() => window.qs.int(window.getQueryParam("qpt"), 8));
  const [useTimer, setUseTimer]   = useState(() => window.qs.int(window.getQueryParam("timer"), 0) > 0);
  const [minutes, setMinutes]     = useState(() => Math.max(0, window.qs.int(window.getQueryParam("timer"), 60)));
  const [showResourcesBefore, setShowResourcesBefore] =
    useState(() => window.qs.bool(window.getQueryParam("res"), false));
  const [seed, setSeed] = useState(() => window.getQueryParam("seed") || "");
  const [order, setOrder] = useState(() => window.getQueryParam("order") === 'shuffle' ? 'shuffle' : 'topic');
  const [isDark, setIsDark] = useState(() => (typeof window.getTheme === 'function' ? window.getTheme() === 'dark' : false));
  const [showHelp, setShowHelp] = useState(true);
  const [exam, setExam] = useState(() => window.getQueryParam("exam") || 'az-104');
  useEffect(() => {
    const onChange = (e) => setIsDark((e?.detail?.theme || window.getTheme?.()) === 'dark');
    document.addEventListener('themechange', onChange);
    return () => document.removeEventListener('themechange', onChange);
  }, []);
  // Auto-hide instructions for frequent users; persist preference if user toggles
  useEffect(() => {
    try {
      const pref = localStorage.getItem('af_tips');
      if (pref === 'show' || pref === 'hide') {
        setShowHelp(pref === 'show');
        return;
      }
      const v = parseInt(localStorage.getItem('af_visits') || '0', 10) || 0;
      const shouldShow = v < 2; // Show tips for first two visits
      setShowHelp(shouldShow);
      localStorage.setItem('af_visits', String(v + 1));
    } catch {}
  }, []);
  const logoSrc = isDark ? '/assets/azure-forge-logo.svg' : '/assets/azure-forge-logo-light.svg';

  const topics =
    difficulty === "easy"  ? topicsByDifficulty.easy  :
    difficulty === "mixed" ? topicsByDifficulty.mixed :
                             topicsByDifficulty.realistic;

  // dynamic cap for questions-per-topic based on difficulty
  const maxPerTopic = difficulty === 'mixed' ? 80 : 40;

  // selected topics from URL when mode=choose, else all
  const [selected, setSelected] = useState(() => {
    const selKeys = new Set(window.qs.list(window.getQueryParam("sel")));
    if (selKeys.size) return selKeys;
    const base =
      difficulty === "easy"  ? topicsByDifficulty.easy  :
      difficulty === "mixed" ? topicsByDifficulty.mixed :
                               topicsByDifficulty.realistic;
    return new Set(base.map(t => t.key));
  });

  // reconcile selections if difficulty changes while in "choose"
  useEffect(() => {
    if (mode === "comprehensive") return;
    const allowed = new Set(topics.map(t => t.key));
    setSelected(prev => {
      const next = new Set();
      for (const k of prev) if (allowed.has(k)) next.add(k);
      if (next.size === 0) topics.forEach(t => next.add(t.key));
      return next;
    });
  }, [difficulty]); // eslint-disable-line

  // keep perTopic within bounds on difficulty change
  useEffect(() => {
    setPerTopic(p => Math.min(Math.max(1, p), maxPerTopic));
  }, [difficulty]); // eslint-disable-line

  // write-through updates to the URL
  useEffect(() => { window.setQueryParams({ diff: difficulty }, { replace: true }); }, [difficulty]);
  useEffect(() => { window.setQueryParams({ mode }, { replace: true }); }, [mode]);
  useEffect(() => { window.setQueryParams({ qpt: perTopic }, { replace: true }); }, [perTopic]);
  useEffect(() => { window.setQueryParams({ timer: useTimer ? minutes : null }, { replace: true }); }, [useTimer, minutes]);
  useEffect(() => { window.setQueryParams({ res: showResourcesBefore ? 1 : 0 }, { replace: true }); }, [showResourcesBefore]);
  useEffect(() => { window.setQueryParams({ seed: seed || null }, { replace: true }); }, [seed]);
  useEffect(() => { window.setQueryParams({ order }, { replace: true }); }, [order]);
  useEffect(() => { window.setQueryParams({ exam }, { replace: true }); }, [exam]);
  useEffect(() => {
    if (mode === "choose") {
      window.setQueryParams({ sel: [...selected].join(",") }, { replace: true });
    } else {
      window.setQueryParams({ sel: null }, { replace: true });
    }
  }, [selected, mode]);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const effectiveTopics = mode === "comprehensive" ? topics : topics.filter(t => selected.has(t.key));
  const canStart = effectiveTopics.length > 0 && perTopic > 0 && (!useTimer || minutes > 0);

  const toggle = (key) => setSelected(prev => {
    const n = new Set(prev);
    n.has(key) ? n.delete(key) : n.add(key);
    return n;
  });

  async function handleStart() {
    if (!canStart) return;
    setBusy(true); setError("");
    try {
      await onStart({
        difficulty,
        topics: effectiveTopics,
        questionsPerTopic: perTopic,
        timer: useTimer ? (minutes * 60) : null,
        showResourcesBefore,
        seed
      });
      // set a flag so a shared link can auto-start
      window.setQueryParams({ start: 1 }, { replace: true });
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container py-6">
      <div className="section anim-slide-up">
        <div className="flex items-center gap-3" style={{alignItems:'center'}}>
          <img src={logoSrc} alt="Azure Forge" style={{height:'28px', width:'auto'}} />
          <p className="label" style={{margin:0}}>Practice smarter. Pass harder.</p>
          <span className="spacer" />
          <button
            type="button"
            className="btn btn-outline"
            aria-expanded={showHelp}
            onClick={() => {
              setShowHelp(s => {
                const next = !s; try { localStorage.setItem('af_tips', next ? 'show' : 'hide'); } catch {}
                return next;
              });
            }}
          >
            {showHelp ? 'Hide details' : 'Show details'}
          </button>
        </div>
        {showHelp && (
        <ul className="muted" style={{marginTop:'.5rem', paddingLeft:'1rem', listStyle:'disc'}}>
          <li>Difficulty: Scenario‑based, Mixed, or Fundamentals.</li>
          <li>Mode: Select specific topics or run a comprehensive exam across all topics.</li>
          <li>Questions per topic: up to 40 (up to 80 in Mixed). Your total appears in the exam header.</li>
          <li>Timer (optional): When time ends, answers lock — you can still review explanations.</li>
          <li>Order: Group questions by topic or shuffle everything into one stream.</li>
          <li>Seed (optional): Use a seed to get a reproducible question order for re‑drills.</li>
          <li>Resources (optional): Show “Learn more” links before answering for just‑in‑time study.</li>
          <li>Privacy: Progress is saved in your browser only; nothing is sent to a server.</li>
        </ul>
        )}
        <div className="stack mt-4">
          <h2 className="mb-1">Choose your exam</h2>
          <div className="stack" style={{gap:'.5rem'}}>
            <label className="option-card" title="Microsoft Azure Administrator (AZ-104)">
              <input type="radio" name="exam" checked={exam==='az-104'} onChange={()=>setExam('az-104')} />
              <div>
                <div className="font-medium">Microsoft Azure Administrator (AZ-104)</div>
                <small className="muted">Manage identities, storage, compute, networking, and monitoring.</small>
              </div>
            </label>
            <label className="option-card" style={{opacity:.6, cursor:'not-allowed'}} title="Coming soon">
              <input type="radio" name="exam" disabled />
              <div>
                <div className="font-medium">Azure Developer Associate (AZ-204)</div>
                <small className="muted">Coming soon — build and maintain cloud apps on Azure.</small>
              </div>
            </label>
            <label className="option-card" style={{opacity:.6, cursor:'not-allowed'}} title="Coming soon">
              <input type="radio" name="exam" disabled />
              <div>
                <div className="font-medium">Azure Security Engineer Associate (AZ-500)</div>
                <small className="muted">Coming soon — security controls, identity, and data protection.</small>
              </div>
            </label>
            <label className="option-card" style={{opacity:.6, cursor:'not-allowed'}} title="Coming soon">
              <input type="radio" name="exam" disabled />
              <div>
                <div className="font-medium">Azure Data Engineer Associate (DP-203)</div>
                <small className="muted">Coming soon — data storage, processing, and security solutions.</small>
              </div>
            </label>
            <label className="option-card" style={{opacity:.6, cursor:'not-allowed'}} title="Coming soon">
              <input type="radio" name="exam" disabled />
              <div>
                <div className="font-medium">Azure Database Administrator Associate (DP-300)</div>
                <small className="muted">Coming soon — manage relational databases on Azure.</small>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="stack mt-6" style={{gap:'1rem'}}>
        {/* Difficulty */}
        <section className="section">
          <h2 className="mb-3">Difficulty</h2>
          <div className="stack" style={{gap:'.75rem'}}>
            <label className="option-card">
              <input type="radio" name="difficulty" checked={difficulty==='realistic'} onChange={()=>setDifficulty('realistic')}/>
              <div>
                <div className="font-medium">Scenario‑based</div>
                <small className="muted">Best if you’re comfortable with Azure basics and want real‑world, multi‑step scenarios similar to exam wording.</small>
              </div>
            </label>
            <label className="option-card">
              <input type="radio" name="difficulty" checked={difficulty==='mixed'} onChange={()=>setDifficulty('mixed')}/>
              <div>
                <div className="font-medium">Mixed</div>
                <small className="muted">Balanced blend of fundamentals and scenario questions — great for varied practice sessions.</small>
              </div>
            </label>
            <label className="option-card">
              <input type="radio" name="difficulty" checked={difficulty==='easy'} onChange={()=>setDifficulty('easy')}/>
              <div>
                <div className="font-medium">Fundamentals</div>
                <small className="muted">Ideal if you’re still learning core concepts and terminology; shorter, more direct questions.</small>
              </div>
            </label>
          </div>
        </section>

        {/* Mode */}
        <section className="section">
          <h2 className="mb-3">Mode</h2>
          <div className="stack" style={{gap:'.75rem'}}>
            <label className="option-card">
              <input type="radio" name="mode" checked={mode==='choose'} onChange={()=>setMode('choose')}/>
              <span>Select specific topics</span>
            </label>
            <label className="option-card">
              <input type="radio" name="mode" checked={mode==='comprehensive'} onChange={()=>setMode('comprehensive')}/>
              <span>Comprehensive exam (all topics)</span>
            </label>
            <label className="option-card">
              <input type="radio" name="mode" checked={mode==='simulation'} onChange={()=>setMode('simulation')}/>
              <span>Exam simulation (proctored style)</span>
            </label>
          </div>

          {mode === 'choose' && (
            <div className="stack mt-4">
              {topics.map(t => (
                <label key={t.key} className="flex items-center justify-between rounded-xl border p-3"
                       style={{borderColor:'var(--border)', background:'var(--bg-surface)'}}>
                  <span>{t.title}</span>
                  <input type="checkbox" checked={selected.has(t.key)} onChange={()=>toggle(t.key)} />
                </label>
              ))}
            </div>
          )}
          {mode === 'simulation' && (
            <div className="stack mt-4">
              <div className="muted">Simulation runs 60 questions (12 per topic), 100 minutes, one optional 5‑minute break. No explanations until the end.</div>
            </div>
          )}
        </section>

        {/* Options (sliders + seed) */}
        <section className="section">
          <h2 className="mb-3">Exam options</h2>
          <div className={`stack-md ${mode==='simulation' ? 'slider-disabled' : ''}`}>
            {/* Order mode */}
            <div>
              <div className="flex items-center gap-3">
                <span className="text-sm label">Question order</span>
                <div className="segmented">
                  <label className="seg-btn">
                    <input type="radio" name="order" checked={order==='topic'} onChange={()=>setOrder('topic')} disabled={mode==='simulation'} />
                    <span>Group by topic</span>
                  </label>
                  <label className="seg-btn">
                    <input type="radio" name="order" checked={order==='shuffle'} onChange={()=>setOrder('shuffle')} disabled={mode==='simulation'} />
                    <span>Shuffle all</span>
                  </label>
                </div>
              </div>
            </div>
            {/* Questions per topic slider */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm label" id="qpt" htmlFor="qpt">Questions per topic</label>
                <span className="slider-value" aria-live="polite">{perTopic}</span>
              </div>
              <div className="slider-wrap mt-2">
                <input
                  id="qpt"
                  type="range"
                  min="1"
                  max={maxPerTopic}
                  step="1"
                  value={perTopic}
                  onChange={e => setPerTopic(Number(e.target.value))}
                  aria-valuemin={1} aria-valuemax={maxPerTopic} aria-valuenow={perTopic} disabled={mode==='simulation'}
                />
              </div>
            </div>

            {/* Timer toggle + minutes slider */}
            <div>
              <div className="flex items-center gap-3">
                <label className="text-sm label" htmlFor="timer">Enable timer</label>
                <input id="timer" type="checkbox" checked={useTimer} onChange={e=>setUseTimer(e.target.checked)} disabled={mode==='simulation'} />
                <span className="text-sm muted">(minutes)</span>
                <span className="slider-value" aria-live="polite">{useTimer ? minutes : '—'}</span>
              </div>

              <div className={`slider-wrap mt-2 ${useTimer ? '' : 'slider-disabled'}`}>
                <input
                  id="minutes"
                  type="range"
                  min="10"
                  max="180"
                  step="5"
                  value={useTimer ? minutes : 60}
                  onChange={e => useTimer && setMinutes(Number(e.target.value))}
                  disabled={!useTimer || mode==='simulation'}
                  aria-disabled={!useTimer || mode==='simulation'}
                  aria-valuemin={10} aria-valuemax={180} aria-valuenow={useTimer ? minutes : 60}
                />
              </div>
            </div>

            {/* Seed */}
            <div className="stack">
              <label className="text-sm label" htmlFor="seed">Random seed (optional)</label>
              <input
                id="seed"
                type="text"
                placeholder="e.g. practice-1"
                value={seed}
                onChange={e => setSeed(e.target.value)} disabled={mode==='simulation'}
                className="w-full"
              />
            </div>

            {/* Resources toggle */}
            <div className="flex items-center gap-3">
              <label className="text-sm label" htmlFor="resBefore">Show resource link before answering</label>
              <input id="resBefore" type="checkbox" checked={showResourcesBefore} onChange={e=>setShowResourcesBefore(e.target.checked)} disabled={mode==='simulation'} />
            </div>
          </div>
        </section>

        {error && (
          <div className="section" style={{borderColor:'var(--err-border)', background:'var(--err-bg)'}}>
            <div style={{color:'var(--text-1)'}}>{error}</div>
          </div>
        )}

        {/* Loading skeletons while building */}
        {busy && (
          <div className="section" aria-hidden>
            <div className="skeleton" style={{height:'14px', marginBottom:'.5rem'}}></div>
            <div className="skeleton" style={{height:'14px', marginBottom:'.5rem'}}></div>
            <div className="skeleton" style={{height:'14px'}}></div>
          </div>
        )}

        <div className="sticky-cta">
          <button
            onClick={mode==='simulation' ? ()=> onStartSimulation && onStartSimulation() : handleStart}
            disabled={(mode!=='simulation' && (!canStart || busy)) || busy}
            className="btn btn-emerald"
          >
            {busy ? "Building exam…" : (mode==='simulation' ? 'Start simulation' : 'Start exam')}
          </button>
        </div>
      </div>
    </div>
  );
};

window.Home = Home;
