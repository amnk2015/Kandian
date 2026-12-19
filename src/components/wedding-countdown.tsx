import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { countdown, wedding } from "@/lib/wedding";
import { weddingCopy, type Language } from "@/lib/wedding-copy";

const units = ["days", "hours", "minutes", "seconds"] as const;

/** A jasmine bloom drawn in the invitation's gold, used as a slowly turning ornament. */
function JasmineBloom({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => <ellipse key={angle} cx="100" cy="52" rx="17" ry="44" transform={`rotate(${angle} 100 100)`} />)}
      <circle cx="100" cy="100" r="14" />
    </svg>
  );
}

/** Full-screen countdown to the wedding day, revealed as the guest scrolls to it. */
export function WeddingCountdown({ language }: { language: Language }) {
  const text = weddingCopy[language].countdown;
  const [time, setTime] = useState<ReturnType<typeof countdown> | null>(null);
  const [shown, setShown] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setTime(countdown(wedding.date, Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) { setShown(true); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setShown(true); observer.disconnect(); } }, { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const arrived = time !== null && units.every(unit => time[unit] === 0);
  return (
    <section ref={sectionRef} className="countdown-page" id="countdown" lang={language} data-shown={shown}>
      <JasmineBloom className="countdown-bloom countdown-bloom-large" />
      <JasmineBloom className="countdown-bloom countdown-bloom-small" />
      <div className="countdown-inner">
        <div className="countdown-ornament" aria-hidden="true"><JasmineBloom className="countdown-ornament-bloom" /></div>
        <p className="countdown-eyebrow">{text.eyebrow}</p>
        <h2 className="countdown-title">{text.title}</h2>
        <p className="countdown-date">{text.date}</p>
        {arrived ? <p className="countdown-arrived">{text.arrived}</p> : (
          <div className="countdown-units" role="timer" aria-label={text.label}>
            {units.map((unit, index) => (
              <div className="countdown-card" key={unit} style={{ animationDelay: `${200 + index * 120}ms` }}>
                <strong key={time ? time[unit] : "—"}>{time ? String(time[unit]).padStart(2, "0") : "—"}</strong>
                <span>{text.units[unit]}</span>
              </div>
            ))}
          </div>
        )}
        <p className="countdown-note">{text.note}</p>
      </div>
      <a className="countdown-next" href="#venue" aria-label={text.next}><ChevronDown size={24} strokeWidth={1.4} /></a>
    </section>
  );
}
