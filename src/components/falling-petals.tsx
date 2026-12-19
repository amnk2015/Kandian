import type { CSSProperties } from "react";

// Fixed, deterministic values keep server and browser markup identical.
const petals = [
  { left: 2, size: 27, duration: 15, delay: 12, sway: -32, kind: "flower" },
  { left: 8, size: 22, duration: 14, delay: 11, sway: -59, kind: "petal" },
  { left: 13, size: 30, duration: 16, delay: 1, sway: -43, kind: "flower" },
  { left: 19, size: 19, duration: 14, delay: 7, sway: -47, kind: "petal" },
  { left: 24, size: 28, duration: 13, delay: 18, sway: -60, kind: "flower" },
  { left: 30, size: 17, duration: 13, delay: 18, sway: 31, kind: "petal" },
  { left: 35, size: 25, duration: 13, delay: 17, sway: -39, kind: "flower" },
  { left: 41, size: 19, duration: 15, delay: 17, sway: -48, kind: "petal" },
  { left: 46, size: 26, duration: 15, delay: 3, sway: -41, kind: "flower" },
  { left: 52, size: 16, duration: 14, delay: 18, sway: -49, kind: "petal" },
  { left: 57, size: 25, duration: 20, delay: 17, sway: 54, kind: "flower" },
  { left: 63, size: 18, duration: 20, delay: 18, sway: 41, kind: "petal" },
  { left: 68, size: 26, duration: 16, delay: 5, sway: -32, kind: "flower" },
  { left: 74, size: 20, duration: 17, delay: 16, sway: 58, kind: "petal" },
  { left: 79, size: 27, duration: 20, delay: 9, sway: -33, kind: "flower" },
  { left: 85, size: 20, duration: 19, delay: 5, sway: 34, kind: "petal" },
  { left: 90, size: 29, duration: 19, delay: 1, sway: -54, kind: "flower" },
  { left: 96, size: 20, duration: 18, delay: 10, sway: 49, kind: "petal" },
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
