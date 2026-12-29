import type { CSSProperties, ReactNode } from "react";

// Splits a heading into masked lines that slide up (one array item per line).
export function Lines({ lines, step = 0.09, start = 0 }: { lines: ReactNode[]; step?: number; start?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="line">
          <span style={{ "--d": `${start + i * step}s` } as CSSProperties}>{l}</span>
        </span>
      ))}
    </>
  );
}

// Hero headline: every word "settles" in (rises, untilts, fades in), one after another.
// Strings are split into words; anything else (like the rotating word) settles as one piece.
export function Settle({ lines, step = 0.07, start = 0 }: { lines: ReactNode[]; step?: number; start?: number }) {
  let n = 0;
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {(typeof l === "string" ? l.split(" ") : [l]).map((w, j, all) => (
            <span key={j} className="sw" style={{ "--d": `${start + n++ * step}s` } as CSSProperties}>
              {w}{typeof l === "string" && j < all.length - 1 ? "\u00a0" : null}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

// Wraps every word so the scroll scrub can light them up one by one.
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w">{w} </span>
      ))}
    </>
  );
}

// Big wordmark whose letters rise in when it scrolls into view.
export function Wordmark({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`wordmark flex overflow-clip ${className}`} data-inview aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden style={{ "--i": i } as CSSProperties}>{c === " " ? "\u00a0" : c}</span>
      ))}
    </span>
  );
}
