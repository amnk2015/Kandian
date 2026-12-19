import type { CSSProperties } from "react";

// Fixed, deterministic values keep server and browser markup identical.
const petals = [
  { left: 4, size: 18, duration: 22, delay: 3, sway: 28, kind: "flower" },
  { left: 14, size: 13, duration: 24, delay: 14, sway: -24, kind: "petal" },
  { left: 27, size: 16, duration: 26, delay: 8, sway: 22, kind: "flower" },
  { left: 41, size: 12, duration: 25, delay: 19, sway: -20, kind: "petal" },
  { left: 59, size: 12, duration: 25, delay: 6, sway: 20, kind: "petal" },
  { left: 73, size: 16, duration: 26, delay: 17, sway: -22, kind: "flower" },
  { left: 86, size: 13, duration: 24, delay: 11, sway: 24, kind: "petal" },
  { left: 96, size: 18, duration: 22, delay: 21, sway: -28, kind: "flower" },
] as const;

function Jasmine() {
  return (
    <svg viewBox="0 0 24 24">
      {[0, 72, 144, 216, 288].map(angle => <ellipse key={angle} cx="12" cy="6.5" rx="3.4" ry="5.6" transform={`rotate(${angle} 12 12)`} />)}
      <circle cx="12" cy="12" r="1.6" className="falling-petal-heart" />
    </svg>
  );
}

function Petal() {
  return <svg viewBox="0 0 24 24"><path d="M12 2C17 7 18 14 12 22C6 14 7 7 12 2Z" /></svg>;
}

export function FallingPetals() {
  return (
    <div className="falling-petals" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={index}
          className="falling-petal"
          style={{
            left: `${petal.left}%`,
            "--petal-size": `${petal.size}px`,
            "--petal-duration": `${petal.duration}s`,
            "--petal-delay": `-${petal.delay}s`,
            "--petal-sway": `${petal.sway}px`,
          } as CSSProperties}
        >
          {petal.kind === "flower" ? <Jasmine /> : <Petal />}
        </span>
      ))}
    </div>
  );
}
