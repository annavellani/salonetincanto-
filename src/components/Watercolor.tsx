import { useId } from "react";

const sparkles = [
  [8, 21], [17, 12], [27, 34], [35, 18], [43, 28], [52, 11], [61, 32],
  [71, 17], [82, 28], [92, 12], [13, 71], [24, 84], [38, 67], [49, 88],
  [63, 73], [76, 86], [88, 67], [95, 78], [5, 50], [56, 52],
];

export function Watercolor({ className = "" }: { className?: string }) {
  const id = useId().replaceAll(":", "");
  return <div className={`watercolor ${className}`} aria-hidden="true">
    <svg className="watercolor__wash" viewBox="0 0 600 420" preserveAspectRatio="none">
      <defs>
        <radialGradient id={`${id}-pink`} cx="48%" cy="48%" r="58%">
          <stop offset="0" stopColor="#FF9FE5" stopOpacity=".63" />
          <stop offset=".7" stopColor="#FFD4D1" stopOpacity=".45" />
          <stop offset="1" stopColor="#FFD4D1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-gold`} cx="50%" cy="50%" r="55%">
          <stop offset="0" stopColor="#FCF5A7" stopOpacity=".55" />
          <stop offset=".72" stopColor="#FCF5A7" stopOpacity=".32" />
          <stop offset="1" stopColor="#FCF5A7" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="8" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path d="M-28 135C24 66 80 98 135 48S244 33 285 73s98 12 140 47 101 13 152-1v187c-74-38-112-9-166-19s-81 15-127-2-79 8-133-19-100 13-189 2Z" fill={`url(#${id}-pink)`} filter={`url(#${id}-soft)`} />
      <path d="M-25 314c73-54 100-5 157-53s94-28 132 4 82 10 125-32 125-16 240 25v185H-25Z" fill={`url(#${id}-gold)`} filter={`url(#${id}-soft)`} />
      <path d="M-15 202c61-35 72-91 134-92s80 40 125 31 87-54 130-25 83 17 144-11" fill="none" stroke="#FF9FE5" strokeOpacity=".4" strokeWidth="9" strokeLinecap="round" />
      <path d="M-10 324c62-7 83-42 142-25s91 48 151 28 88-49 147-38 105 10 181-22" fill="none" stroke="#FCF5A7" strokeOpacity=".74" strokeWidth="8" strokeLinecap="round" />
    </svg>
    <span className="watercolor__glitter">{sparkles.map(([x, y], index) => <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(index % 7) * -0.42}s` }} />)}</span>
  </div>;
}

export function HairPortrait({ type }: { type: "woman" | "man" | "child" }) {
  if (type === "woman") return <svg className="hair-portrait" viewBox="0 0 100 110" fill="none" aria-hidden="true">
    <path d="M22 101c-4-20-5-48 1-66C29 15 39 8 51 8c16 0 25 12 27 28 2 19-1 44 2 65M21 51c-9 9-11 24-8 39 1 5 5 8 10 8m57-47c9 10 11 26 7 40-2 5-5 7-10 7" />
    <path d="M31 43c-2 19 3 33 19 37 14-4 20-18 19-37m-38 3c4-13 12-21 22-21 8 0 14 4 18 13M38 53c3 2 6 2 9 0m9 0c3 2 6 2 9 0m-18 13c4 3 9 3 13 0" />
    <path d="M25 35c4-20 17-29 29-29 17 0 28 16 28 35-7-7-12-15-14-24-6 10-19 16-36 15m-9 7c-3 14-2 25 3 33M77 42c4 15 3 29-1 39" />
  </svg>;
  if (type === "man") return <svg className="hair-portrait" viewBox="0 0 100 110" fill="none" aria-hidden="true">
    <path d="M24 101V58c0-24 10-39 27-39s27 15 27 39v43M25 69c-8-7-10-18-5-23 3-3 6-3 9 0m46 23c8-7 10-18 5-23-3-3-6-3-9 0" />
    <path d="M33 48c0 20 5 34 18 36 13-2 18-16 18-36m-32 7c3 2 6 2 9 0m9 0c3 2 6 2 9 0m-18 12c4 3 8 3 12 0" />
    <path d="M25 46c1-20 10-33 26-33 16 0 25 12 26 32-5-4-8-10-10-18-8 8-21 12-39 11" />
  </svg>;
  return <svg className="hair-portrait" viewBox="0 0 100 110" fill="none" aria-hidden="true">
    <path d="M24 101V55c0-23 10-37 26-37s26 14 26 37v46M25 67c-8-7-9-18-4-23 3-3 6-3 9 0m45 23c8-7 9-18 4-23-3-3-6-3-9 0" />
    <path d="M34 46c0 20 5 34 16 36 12-2 17-16 17-36m-31 9c3 2 6 2 9 0m8 0c3 2 6 2 9 0m-17 12c3 3 8 3 11 0" />
    <path d="M25 45c1-18 10-31 25-31 16 0 25 13 26 31-8-3-13-9-16-17-8 7-18 10-34 9" />
  </svg>;
}