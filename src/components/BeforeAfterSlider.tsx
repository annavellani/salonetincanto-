import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeftRight } from "lucide-react";
import { ImagePlaceholder } from "./Primitives";

export function BeforeAfterSlider({ before, after, title }: { before?: string; after?: string; title: string }) {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const update = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = frame.current?.getBoundingClientRect();
    if (bounds) setPosition(Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)));
  };
  const handleRangeKey = (event: KeyboardEvent<HTMLInputElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
    if (event.key === "Home") { event.preventDefault(); setPosition(0); }
    else if (event.key === "End") { event.preventDefault(); setPosition(100); }
    else if (steps[event.key]) { event.preventDefault(); setPosition((current) => Math.max(0, Math.min(100, current + steps[event.key]))); }
  };
  return <div className="transformation-card">
    <div ref={frame} className="before-after" onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); update(event); }} onPointerMove={(event) => { if (event.buttons === 1 || event.pressure > 0) update(event); }}>
      <ImagePlaceholder src={before} label="PRIMA" className="before-after__before" />
      <div className="before-after__after" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><ImagePlaceholder src={after} label="DOPO" /></div>
      <div className="before-after__divider" style={{ left: `${position}%` }} aria-hidden="true"><span><ArrowLeftRight size={16} /></span></div>
      <input className="before-after__range" type="range" min="0" max="100" value={position} aria-label={`Confronto prima e dopo: ${title}`} onChange={(event) => setPosition(Number(event.target.value))} onKeyDown={handleRangeKey} />
    </div>
    <h3>{title}</h3>
  </div>;
}
