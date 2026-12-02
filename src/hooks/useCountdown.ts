import { useEffect, useState } from "react";

/** the next Friday at 8 pm, in the visitor's own time: drops come out then */
function nextDrop() {
  const t = new Date();
  t.setHours(20, 0, 0, 0);
  t.setDate(t.getDate() + ((5 - t.getDay() + 7) % 7));
  if (t.getTime() <= Date.now()) t.setDate(t.getDate() + 7);
  return t.getTime();
}

const pad = (n: number) => String(n).padStart(2, "0");

export function useCountdown() {
  const [target, setTarget] = useState(nextDrop);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const iv = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(iv);
  }, []);
  const s = Math.max(0, Math.floor((target - now) / 1000));
  useEffect(() => {
    if (s === 0) setTarget(nextDrop());
  }, [s]);
  return { d: pad(Math.floor(s / 86400)), h: pad(Math.floor(s / 3600) % 24), m: pad(Math.floor(s / 60) % 60), s: pad(s % 60) };
}
