const { useEffect, useRef, useState } = React;

const Timer = ({ seconds, expiresAt, onExpire }) => {
  const initialLeft = () => (expiresAt ? Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)) : (seconds ?? 0));
  const [left, setLeft] = useState(initialLeft);
  const called = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      const next = expiresAt ? Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)) : Math.max(0, left - 1);
      setLeft(next);
      if (next <= 0 && !called.current) { called.current = true; onExpire?.(); }
    }, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]); // eslint-disable-line

  const m = Math.max(0, Math.floor(left / 60));
  const s = Math.max(0, left % 60);
  const cls = left > 60 ? "timer timer--ok" : left > 10 ? "timer timer--warn" : "timer timer--crit";

  return (
    <div className={cls}>
      Time left: <span className="tabular-nums font-mono">{String(m).padStart(2,'0')}:{String(s).padStart(2,'0')}</span>
    </div>
  );
};

window.Timer = Timer;
