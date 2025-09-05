const { useEffect, useMemo, useState, useRef } = React;

const Simulation = ({ groups, timerExpiresAt, examStartedAt, onReview, onHome }) => {
  // Flatten questions for index navigation
  const allQs = useMemo(() => { const a=[]; for(const g of (groups||[])) for(const q of g.questions) a.push(q); return a; }, [groups]);
  const total = allQs.length || 0;
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [usedBreak, setUsedBreak] = useState(false);
  const [breakLeft, setBreakLeft] = useState(0);
  const [pausedRemainSec, setPausedRemainSec] = useState(0);
  const [expiresAt, setExpiresAt] = useState(timerExpiresAt || null);
  // Learn drawer removed
  const curated = {
    'Manage Azure identities and governance': [
      { title: 'RBAC overview', url: 'https://learn.microsoft.com/azure/role-based-access-control/overview' },
      { title: 'Azure Policy overview', url: 'https://learn.microsoft.com/azure/governance/policy/overview' },
      { title: 'Microsoft Entra overview', url: 'https://learn.microsoft.com/entra/fundamentals/whatis' }
    ],
    'Implement and manage storage': [
      { title: 'Storage account overview', url: 'https://learn.microsoft.com/azure/storage/common/storage-account-overview' },
      { title: 'SAS overview', url: 'https://learn.microsoft.com/azure/storage/common/storage-sas-overview' },
      { title: 'Redundancy options', url: 'https://learn.microsoft.com/azure/storage/common/storage-redundancy' }
    ],
    'Deploy and manage Azure compute resources': [
      { title: 'VM overview', url: 'https://learn.microsoft.com/azure/virtual-machines/overview' },
      { title: 'VM Scale Sets', url: 'https://learn.microsoft.com/azure/virtual-machine-scale-sets/overview' },
      { title: 'App Service overview', url: 'https://learn.microsoft.com/azure/app-service/overview' }
    ],
    'Implement and manage virtual networking': [
      { title: 'VNet overview', url: 'https://learn.microsoft.com/azure/virtual-network/virtual-networks-overview' },
      { title: 'NSG overview', url: 'https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview' },
      { title: 'Private Link overview', url: 'https://learn.microsoft.com/azure/private-link/private-endpoint-overview' }
    ],
    'Monitor and maintain Azure resources': [
      { title: 'Azure Monitor overview', url: 'https://learn.microsoft.com/azure/azure-monitor/overview' },
      { title: 'Log Analytics workspace', url: 'https://learn.microsoft.com/azure/azure-monitor/logs/log-analytics-workspace-overview' },
      { title: 'Alerts in Azure Monitor', url: 'https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-overview' }
    ]
  };
  const topicTitles = useMemo(() => {
    const titlesFromGroups = Array.from(new Set((groups||[]).map(g=>g.section))).filter(Boolean);
    const keys = Object.keys(curated);
    // keep curated order but only include topics we have
    const ordered = keys.filter(k => titlesFromGroups.includes(k));
    return ordered.length ? ordered : keys;
  }, [groups]);
  const [selTopic, setSelTopic] = useState('');
  const [selArticleIdx, setSelArticleIdx] = useState(0);
  useEffect(()=>{ if (!selTopic && topicTitles.length) setSelTopic(topicTitles[0]); }, [topicTitles, selTopic]);

  // Prevent navigation away during simulation
  useEffect(() => {
    function beforeUnload(e){ e.preventDefault(); e.returnValue=''; return ''; }
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, []);

  // Periodic save
  useEffect(() => {
    const id = setInterval(()=>{ try{ const s=window.storage.load()||{}; window.storage.save({ ...s, simInner:{ idx, answers, flags, usedBreak, breakLeft, expiresAt } }); }catch{} }, 10000);
    return ()=>clearInterval(id);
  }, [idx, answers, flags, usedBreak, breakLeft, expiresAt]);

  // Keyboard: N/B/F
  useEffect(() => {
    function onKey(e){ const k=(e.key||'').toLowerCase(); if(k==='n') next(); if(k==='b') back(); if(k==='f') toggleFlag(); }
    window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown', onKey);
  }, [idx, answers, flags]);

  const current = allQs[idx] || {};
  const sel = answers[current.id] || [];

  function setSingle(oi){ setAnswers(p=>({ ...p, [current.id]: [oi] })); }
  function setMulti(oi){ setAnswers(p=>{ const s=new Set(p[current.id]||[]); s.has(oi)?s.delete(oi):s.add(oi); return { ...p, [current.id]: [...s] }; }); }
  function next(){ if (idx < total-1) setIdx(idx+1); }
  function back(){ if (idx > 0) setIdx(idx-1); }
  function toggleFlag(){ setFlags(p=>({ ...p, [current.id]: !p[current.id] })); }

  function buildSnapshot(){
    const qs = allQs.map(q=>({ id:q.id, prompt:q.prompt, options:q.options, correct:q.correct, explanation:q.explanation, learn:q.learn, learnTitle:q.learnTitle, _topic:q._topic, flagged:!!flags[q.id], note:'', selected: answers[q.id]||[] }));
    return { createdAt: Date.now(), startedAt: examStartedAt||null, endedAt: Date.now(), difficulty:'realistic', seed:'', order:'topic', timerSec: expiresAt? Math.round((expiresAt-(examStartedAt||Date.now()))/1000): null, remainingSec: expiresAt? Math.max(0, Math.round((expiresAt-Date.now())/1000)) : null, questions: qs };
  }

  function endExam(){ if (window.confirm('End simulation and view your review? You cannot resume this attempt.')) { if (typeof onReview==='function') onReview(buildSnapshot()); } }

  // Break handling: 5 minutes once
  function startBreak(){
    if (usedBreak) return;
    const rem = Math.max(0, Math.floor((expiresAt - Date.now())/1000));
    setUsedBreak(true); setBreakLeft(5*60); setPausedRemainSec(rem); setExpiresAt(null);
    window.breakTimerRefSim && clearInterval(window.breakTimerRefSim);
    window.breakTimerRefSim = setInterval(()=>{
      setBreakLeft(x=>{ if (x<=1){ clearInterval(window.breakTimerRefSim); window.breakTimerRefSim=null; resumeNow(); return 0;} return x-1; });
    },1000);
  }
  function resumeNow(){
    if (window.breakTimerRefSim){ clearInterval(window.breakTimerRefSim); window.breakTimerRefSim=null; }
    const rem = pausedRemainSec || Math.max(0, Math.floor((timerExpiresAt - Date.now())/1000));
    setBreakLeft(0); setPausedRemainSec(0); setExpiresAt(Date.now() + rem*1000);
  }

  const answeredCount = useMemo(()=> Object.keys(answers).length, [answers]);

  // Learn drawer removed

  return (
    <>
      <main className="container py-6">
        <section className="section" style={{marginBottom:'1rem'}}>
          <div className="flex items-center gap-3" style={{flexWrap:'wrap'}}>
            <button className="btn" disabled title="Finish to return home" onClick={onHome}>Home</button>
            <h1 className="text-lg font-semibold tracking-tight" style={{margin:0}}>Simulation</h1>
            <span className="badge">Answered {answeredCount} / {total}</span>
            {expiresAt ? (<window.Timer expiresAt={expiresAt} onExpire={endExam}/>) : (<div className="pill">Break: {String(Math.floor(breakLeft/60)).padStart(2,'0')}:{String(breakLeft%60).padStart(2,'0')}</div>)}
            <div className="spacer"></div>
            {!usedBreak && expiresAt && (<button className="btn" onClick={startBreak}>Take 5‑min break</button>)}
            <button className="btn btn-rose" onClick={endExam}>End & Review</button>
          </div>
        </section>

        {/* Question card */}
        <section className="section">
          <div className="flex items-center justify-between" style={{marginBottom:'.5rem'}}>
            <div className="muted">{current._topic || ''} • Question {idx+1} / {total} {flags[current.id]? '• Flagged' : ''}</div>
            <button className={`btn btn-sm ${flags[current.id]? 'btn-outline':''}`} onClick={toggleFlag}>{flags[current.id] ? 'Unflag' : 'Flag'}</button>
          </div>
          <div className={expiresAt ? '' : 'sim-blur'}>
            <div className="text-base leading-relaxed" style={{marginBottom:'.75rem'}}>{current.prompt}</div>
            <div className="stack" style={{gap:'.5rem'}}>
              {(current.options||[]).map((opt, oi)=>{
                const checked = sel.includes(oi);
                return (
                  <label key={oi} className={`choice ${checked? 'choice--checked':''}`}>
                    <div className="grid" style={{gridTemplateColumns:'auto 1fr', gap:'.6rem', alignItems:'start'}}>
                      <input type={(current.type==='multi')? 'checkbox':'radio'} name={`sim-${current.id}`} className="mt-1 h-4 w-4" checked={checked} onChange={()=> current.type==='multi'? setMulti(oi): setSingle(oi)} />
                      <span><span className="chip mr-2">{window.letter(oi)}</span>{opt}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          <div className="flex items-center justify-between" style={{marginTop:'1rem'}}>
            <button className="btn" onClick={back} disabled={idx===0}>Back</button>
            <button className="btn" onClick={next} disabled={idx>=total-1}>Next</button>
          </div>
        </section>
      </main>

      {!expiresAt && (
        <div className="sim-break-overlay">
          <div className="section" style={{maxWidth:"28rem", margin:"2rem auto"}}>
            <h2 className="mb-2">Break</h2>
            <div className="muted" style={{marginBottom:".5rem"}}>Time paused. You may resume when ready.</div>
            <div className="pill">{String(Math.floor(breakLeft/60)).padStart(2,'0')}:{String(breakLeft%60).padStart(2,'0')}</div>
            <div style={{marginTop:".75rem"}}><button className="btn btn-emerald" onClick={resumeNow}>Resume now</button></div>
          </div>
        </div>
      )}

      {/* Learn drawer removed */}

    </>
  );
};

window.Simulation = Simulation;
