import { useId } from "react";

const sparkles = [
  [8, 21], [17, 12], [27, 34], [35, 18], [43, 28], [52, 11], [61, 32],
  [71, 17], [82, 28], [92, 12], [13, 71], [24, 84], [38, 67], [49, 88],
  [63, 73], [76, 86], [88, 67], [95, 78], [5, 50], [56, 52], [11, 39],
  [31, 57], [46, 75], [68, 9], [78, 54], [90, 44], [19, 91], [58, 94],
  [99, 31], [3, 82], [40, 7], [72, 95], [84, 4], [29, 92], [65, 45],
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
      <path d="M-15 202c61-35 72-91 134-92s80 40 125 31 87-54 130-25 83 17 144-11" fill="none" stroke="#FF9FE5" strokeOpacity=".1" strokeWidth="3" strokeLinecap="round" />
      <path d="M-10 324c62-7 83-42 142-25s91 48 151 28 88-49 147-38 105 10 181-22" fill="none" stroke="#FCF5A7" strokeOpacity=".18" strokeWidth="3" strokeLinecap="round" />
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
    <path d="M17 102c3-13 12-21 27-23l6 8 7-8c15 2 24 10 27 23M44 78v-8m13 8v-8" />
    <path d="M30 48c0 18 6 31 20 34 14-3 20-16 20-34m-39 9c3 2 7 2 10 0m18 0c3 2 7 2 10 0m-25 13c4 2 8 2 12 0" />
    <path d="M29 47c-2-22 5-35 21-35s23 13 21 35l-5-4-2-13c-9 6-19 9-32 8l-1 9-2 0Z" />
    <path d="M34 39c4-12 11-18 20-18 7 0 12 3 16 10M22 102h56" />
  </svg>;
  return <svg className="hair-portrait" viewBox="0 0 100 110" fill="none" aria-hidden="true">
    <path d="M25 101V56c0-22 10-36 25-36s25 14 25 36v45M27 65c-8-5-10-15-6-20 3-4 7-3 10 1m38 19c8-5 10-15 6-20-3-4-7-3-10 1" />
    <path d="M34 47c0 19 5 33 16 35 11-2 16-16 16-35m-31 9c3 2 6 2 9 0m7 0c3 2 6 2 9 0m-16 12c3 3 7 3 10 0" />
    <path d="M26 44c2-18 10-29 24-29s22 11 24 29c-8-2-13-8-15-17-7 8-17 12-31 11m-5-4c-5-5-11-4-12 1-1 5 4 10 12 11m52-12c5-5 11-4 12 1 1 5-4 10-12 11" />
    <path d="M35 84c4 4 10 7 15 7s11-3 15-7M40 93h20" />
  </svg>;
}