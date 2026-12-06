import { useEffect, useId, useRef, useState } from "react";
import { useAppearance } from "@/lib/appearance";

const branches = Array.from({ length: 17 }, (_, i) => {
  const x = i * 20;
  return { x, y: 18 + Math.abs(Math.sin((x / 160) * Math.PI)) * 32 };
});
const bulbPositions = [18, 52, 112, 145, 180, 210, 270, 304];
const bulbColors = ["#ffe9a8", "#ff998a", "#b7f0c6"];
const bulbY = (x: number) => 27 + Math.abs(Math.sin((x / 160) * Math.PI)) * 32;

export default function ChristmasGarland() {
  const { christmasEnabled } = useAppearance();
  const id = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(8);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setRepeatCount(Math.max(1, Math.ceil(entry.contentRect.width / 320)));
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [christmasEnabled]);

  if (!christmasEnabled) return null;

  return (
    <div ref={containerRef} id="christmas-garland" className="christmas-garland relative w-full scroll-mt-28 overflow-hidden border-b border-amber-100/15 bg-[#030a12]">
      <svg aria-hidden="true" focusable="false" className="block h-28 w-full sm:h-32" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`${id}-red`} cx="30%" cy="25%">
            <stop offset="0" stopColor="#f99183" /><stop offset="0.45" stopColor="#cf353d" /><stop offset="1" stopColor="#8a182c" />
          </radialGradient>
          <radialGradient id={`${id}-gold`} cx="30%" cy="25%">
            <stop offset="0" stopColor="#fff5c5" /><stop offset="0.5" stopColor="#ddb66b" /><stop offset="1" stopColor="#9b6a31" />
          </radialGradient>
          <pattern id={`${id}-pine`} width="320" height="128" patternUnits="userSpaceOnUse">
            <path d="M-20 4 Q80 98 160 18 Q240 98 340 4" fill="none" stroke="#153c2c" strokeWidth="16" />
            <path d="M-20 4 Q80 98 160 18 Q240 98 340 4" fill="none" stroke="#346644" strokeWidth="5" />
            {branches.map(({ x, y }, i) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${i % 2 ? -18 : 18})`} fill="none" strokeLinecap="round">
                <path d="M-17 -13 L0 1 L17 -13 M-20 -5 L0 4 L20 -5 M-18 5 L0 8 L18 5 M-10 14 L0 10 L10 14" stroke="#245b3b" strokeWidth="3" />
                <path d="M-13 -9 L0 1 L13 -9 M-15 0 L0 5 L15 0 M-10 9 L0 9 L10 9" stroke="#55865a" strokeWidth="1.4" />
              </g>
            ))}
            {[80, 240].map((x, i) => (
              <g key={x}>
                <path d={`M${x} 52 v18`} stroke="#b19050" strokeWidth="1" />
                <rect x={x - 4} y="69" width="8" height="5" rx="1" fill="#a8813c" />
                <circle cx={x} cy="85" r="12" fill={`url(#${id}-${i ? "gold" : "red"})`} />
                <path d={`M${x - 7} 78 Q${x - 3} 74 ${x + 1} 75`} stroke="#fff7dc" strokeWidth="1.5" opacity="0.6" fill="none" />
              </g>
            ))}
            <g transform="translate(160 20)">
              <path d="M0 0 C-28 -28 -36 12 -4 6 C-14 17 -18 24 -20 30 L0 18 L20 30 C18 20 12 12 4 6 C36 12 28 -28 0 0" fill="#b72c39" />
              <circle r="5" fill="#e2bc70" />
            </g>
            {bulbPositions.map((x) => {
              const y = bulbY(x);
              return (
                <g key={x}>
                  <path d={`M${x} ${y - 9} v7`} stroke="#ab945a" strokeWidth="1.5" />
                  <ellipse cx={x} cy={y} rx="3" ry="4.5" fill="#71664b" />
                </g>
              );
            })}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id}-pine)`} />
        {/* Animate actual SVG nodes: lights inside a pattern may not repaint consistently. */}
        {Array.from({ length: repeatCount }, (_, tile) => (
          <g key={tile} transform={`translate(${tile * 320} 0)`}>
            {bulbPositions.map((x, index) => {
              const y = bulbY(x);
              const color = bulbColors[index % bulbColors.length];
              return (
                <g key={x} className="garland-light" style={{ animationDelay: `${-(index * 0.27 + (tile % 3) * 0.4)}s` }}>
                  <circle cx={x} cy={y} r="14" fill={color} opacity="0.18" />
                  <circle cx={x} cy={y} r="8" fill={color} opacity="0.3" />
                  <ellipse cx={x} cy={y} rx="3" ry="4.5" fill={color} />
                  <ellipse cx={x - 0.6} cy={y - 0.7} rx="1" ry="2.2" fill="#fffbe9" opacity="0.85" />
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <p className="christmas-caption relative -mt-2 pb-4 text-center text-2xl leading-none text-[#ffe3a3] sm:text-3xl">Making the Season Brighter</p>
    </div>
  );
}
