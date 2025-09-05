const { useEffect, useState } = React;

const App = () => {
  const [view, setView] = useState("home");
  const [groups, setGroups] = useState([]);
  const [timerExpiresAt, setTimerExpiresAt] = useState(null);
  const [examStartedAt, setExamStartedAt] = useState(null);
  const [review, setReview] = useState(null);
  const [showResourcesBefore, setShowResourcesBefore] = useState(false);
  const [difficulty, setDifficulty] = useState("realistic");
  const [seed, setSeed] = useState("");
  const [order, setOrder] = useState("topic");

  // Restore session on load (if present)
  useEffect(() => {
    const s = window.storage.load();
    if (!s) return;
    if (s.view && s.groups && Array.isArray(s.groups)) {
      setView(s.view);
      setGroups(s.groups);
      setDifficulty(s.difficulty || "realistic");
      setShowResourcesBefore(!!s.showResourcesBefore);
      setSeed(s.seed || "");
      setOrder(s.order || "topic");
      setReview(s.review || null);
      if (s.timerExpiresAt) {
        const left = Math.max(0, Math.floor((s.timerExpiresAt - Date.now()) / 1000));
        setTimerExpiresAt(left ? s.timerExpiresAt : null);
      } else {
        setTimerExpiresAt(null);
      }
      setExamStartedAt(s.examStartedAt || null);
    }
  }, []);

  // Ensure we scroll to the very top when entering the exam view
  useEffect(() => {
    if (view === 'exam') {
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch { window.scrollTo(0, 0); }
    }
  }, [view]);

  // Handle direct navigation to Donate/Feedback via URL param
  useEffect(() => {
    if (view !== 'home') return;
    const p = (window.getQueryParam('page') || '').toLowerCase();
    if (p === 'donate') {
      setView('donate');
    } else if (p === 'feedback') {
      setView('feedback');
    }
  }, [view]); // eslint-disable-line

  // Auto-start if URL says so (works even with no localStorage, e.g., private window)
  useEffect(() => {
    if (view !== "home") return;
    if (window.getQueryParam("start") !== "1") return;

    const diff = window.getQueryParam("diff") || "realistic";
    const mode = window.getQueryParam("mode") || "choose";
    const qpt  = window.qs.int(window.getQueryParam("qpt"), 8);
    const timerMin = window.qs.int(window.getQueryParam("timer"), 0);
    const res  = window.qs.bool(window.getQueryParam("res"), false);
    const seed = window.getQueryParam("seed") || "";
    const order = window.getQueryParam("order") === 'shuffle' ? 'shuffle' : 'topic';

    const all = window.TOPICS[diff] || window.TOPICS.realistic;
    let topics = all;
    if (mode === "choose") {
      const sel = new Set(window.qs.list(window.getQueryParam("sel")));
      if (sel.size) topics = all.filter(t => sel.has(t.key));
    }

    if (!topics.length || qpt < 1) return;

    start({
      difficulty: diff,
      topics,
      questionsPerTopic: qpt,
      timer: timerMin > 0 ? timerMin * 60 : null,
      showResourcesBefore: res,
      seed,
      order
    });
  }, [view]); // eslint-disable-line

  const start = async ({ difficulty, topics, questionsPerTopic, timer, showResourcesBefore, seed, order }) => {
    const built = await window.buildExam(topics, questionsPerTopic, difficulty, seed);
    // shape groups based on order preference
    const flat = [];
    for (const g of built) for (const q of g.questions) flat.push(q);
    let shaped = built;
    if (order === 'shuffle') {
      shaped = [{ section: 'All questions', questions: window.seededShuffle(flat, seed) }];
    } else {
      // ensure grouped by topic only
      const map = new Map();
      for (const q of flat) { const k = q._topic || 'Exam'; if (!map.has(k)) map.set(k, []); map.get(k).push(q); }
      shaped = Array.from(map.entries()).map(([section, qs]) => ({ section, questions: qs }));
    }
    setGroups(shaped);
    const expiresAt = timer ? (Date.now() + timer*1000) : null;
    setTimerExpiresAt(expiresAt);
    const startedAt = Date.now();
    setExamStartedAt(startedAt);
    setShowResourcesBefore(showResourcesBefore);
    setDifficulty(difficulty);
    setSeed(seed || "");
    setOrder(order || 'topic');
    setView("exam");

    // keep URL shareable with current params; ensure start=1 is present
    window.setQueryParams({ diff: difficulty }, { replace: true });

    const all = window.TOPICS[difficulty] || [];
    const isComprehensive = topics.length === all.length;
    window.setQueryParams({ mode: isComprehensive ? "comprehensive" : "choose" }, { replace: true });
    if (!isComprehensive) {
      const keys = topics.map(t => t.key).join(",");
      window.setQueryParams({ sel: keys }, { replace: true });
    } else {
      window.setQueryParams({ sel: null }, { replace: true });
    }

    window.setQueryParams({
      qpt: questionsPerTopic,
      timer: timer ? Math.round(timer/60) : null,
      res: showResourcesBefore ? 1 : 0,
      seed: seed || null,
      start: 1,
      order
    }, { replace: true });

    const startContext = { difficulty, topics, questionsPerTopic, timer, showResourcesBefore, seed, order };
    window.storage.save({
      view: "exam",
      groups: built,
      difficulty,
      showResourcesBefore,
      seed: seed || "",
      order: order || 'topic',
      timerExpiresAt: expiresAt,
      examStartedAt: startedAt,
      startContext
    });
  };

  // Start Simulation: 60 Qs (12 per topic, 9 scenario + 3 fundamentals), 100 minutes
  const startSimulation = async () => {
    try {
      const simTopicsR = window.TOPICS.realistic; // scenario-based
      const simTopicsE = window.TOPICS.easy;      // fundamentals
      async function loadBank(def) {
        const bank = await window.loadBankFile(def.file);
        const arr = [];
        for (const g of bank) for (const q of g.questions) arr.push({ ...q, _topic: def.title });
        return arr;
      }
      const perTopic = 12, scenarioPer = 9, easyPer = 3;
      const groups = [];
      for (let i = 0; i < simTopicsR.length; i++) {
        const tr = simTopicsR[i], te = simTopicsE[i];
        const [poolR, poolE] = [await loadBank(tr), await loadBank(te)];
        const shuffle = (a)=>{ const b=[...a]; for(let j=b.length-1;j>0;j--){ const k=Math.floor(Math.random()*(j+1)); [b[j],b[k]]=[b[k],b[j]];} return b; };
        const pick = (pool, n) => shuffle(pool).slice(0, Math.min(n, pool.length));
        let rs = pick(poolR, scenarioPer);
        let es = pick(poolE, easyPer);
        if (rs.length < scenarioPer) es = es.concat(pick(poolE.filter(q=>!es.includes(q)), scenarioPer - rs.length));
        if (es.length < easyPer) rs = rs.concat(pick(poolR.filter(q=>!rs.includes(q)), easyPer - es.length));
        const chosen = shuffle([...rs, ...es]).slice(0, perTopic);
        groups.push({ section: tr.title, questions: chosen });
      }
      setView('simulation');
      setGroups(groups);
      const startedAt = Date.now();
      setExamStartedAt(startedAt);
      const expiresAt = startedAt + (100*60*1000);
      setTimerExpiresAt(expiresAt);
      setDifficulty('realistic');
      setShowResourcesBefore(false);
      setSeed('');
      setOrder('topic');
      const s = window.storage.load() || {};
      window.storage.save({ ...s, view:'simulation', groups, examStartedAt: startedAt, timerExpiresAt: expiresAt });
    } catch (e) { console.error(e); }
  };

  const goHome = () => {
    setView("home");
    window.storage.save({
      view: "home",
      groups: [],
      difficulty,
      showResourcesBefore,
      seed,
      order,
      timerExpiresAt: null,
      examStartedAt: null,
      review: null
    });
    // optional: remove start flag when exiting exam
    window.setQueryParams({ start: null, page: null });
  };

  const goDonate = () => {
    setView('donate');
    const s = window.storage.load() || {};
    window.storage.save({ ...s, view: 'donate' });
    window.setQueryParams({ page: 'donate' });
  };

  const goFeedback = (qid) => {
    setView('feedback');
    const s = window.storage.load() || {};
    window.storage.save({ ...s, view: 'feedback' });
    const qp = qid ? { page: 'feedback', qid } : { page: 'feedback' };
    window.setQueryParams(qp);
  };



  // Navigate to Review with snapshot
  function goReview(snapshot) {
    setReview(snapshot);
    setView('review');
    try {
      const arr = JSON.parse(localStorage.getItem('af_reviews') || '[]');
      arr.unshift(snapshot);
      while (arr.length > 3) arr.pop();
      localStorage.setItem('af_reviews', JSON.stringify(arr));
    } catch {}
    const s = window.storage.load() || {};
    window.storage.save({ ...s, view: 'review', review: snapshot });
  }

  function retryMissedFromSnapshot(snap) {
    const missed = (snap.questions || []).filter(q => !window.arraysEqual(q.selected || [], q.correct || []));
    if (!missed.length) return;
    const shaped = [{ section: 'Retry missed', questions: window.seededShuffle(missed, snap.seed) }];
    setGroups(shaped);
    const startedAt = Date.now();
    setTimerExpiresAt(null);
    setExamStartedAt(startedAt);
    setShowResourcesBefore(false);
    setDifficulty(snap.difficulty);
    setSeed(snap.seed || "");
    setOrder(snap.order || 'topic');
    setView('exam');
    const s = window.storage.load() || {};
    window.storage.save({ ...s, view: 'exam', groups: shaped, timerExpiresAt: null, examStartedAt: startedAt });
  }

  function retakeSameSettings(snap) {
    const ctx = (window.storage.load() || {}).startContext || snap.startContext;
    if (!ctx) return;
    start(ctx);
  }
  // Persist shell
  useEffect(() => {
    const s = window.storage.load() || {};
    window.storage.save({ ...s, view, groups, difficulty, showResourcesBefore, seed, timerExpiresAt, examStartedAt, review });
  }, [view, groups, difficulty, showResourcesBefore, seed, timerExpiresAt, examStartedAt, review]);

  return (
    <>
      <window.Header onHome={goHome} showHome={view === 'donate' || view === 'feedback'} />
      {view === "home" && <window.Home onStart={start} onStartSimulation={startSimulation}/>}
      {view === 'simulation' && (
        <window.Simulation
          groups={groups}
          timerExpiresAt={timerExpiresAt}
          examStartedAt={examStartedAt}
          onReview={goReview}
          onHome={goHome}
        />
      )}
      {view === "exam" && (
        <window.Exam
            groups={groups}
            setGroups={setGroups}
            timerExpiresAt={timerExpiresAt}
            setTimerExpiresAt={setTimerExpiresAt}
            examStartedAt={examStartedAt}
            showResourcesBefore={showResourcesBefore}
            difficulty={difficulty}
            seed={seed}
            order={order}
            onReview={goReview}
            onHome={goHome}
          />
      )}

      {view === 'review' && (
        <window.Review
          snapshot={review}
          onHome={goHome}
          onRetryMissed={() => retryMissedFromSnapshot(review)}
          onRetake={() => retakeSameSettings(review)}
        />
      )}
      {view === 'donate' && (<window.Donate onHome={goHome} />)}
      {view === 'feedback' && (<window.Feedback onHome={goHome} />)}
      <footer className="site-footer">
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} Azure Forge</span>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline" onClick={goFeedback}>Feedback</button>
            <button className="btn btn-outline" onClick={goDonate}>Donate</button>
          </div>
        </div>
      </footer>
    </>
  );
};

window.App = App;
