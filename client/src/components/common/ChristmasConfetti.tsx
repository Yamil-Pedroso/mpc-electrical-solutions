import { useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Snowflake, Star, TreePine } from "lucide-react";

const shapes = [Snowflake, Star, TreePine];
const colors = ["#8ed9ee", "#e9b74e", "#439771", "#e46468"];

function createPieces(durationMs: number) {
  const waveCount = 8;
  const piecesPerWave = Math.min(6, Math.max(3, Math.ceil(window.innerWidth / 240)));
  const count = waveCount * piecesPerWave;
  return Array.from({ length: count }, (_, i) => {
    const wave = Math.floor(i / piecesPerWave);
    const lane = i % piecesPerWave;
    const delay = wave * 680 + Math.random() * 240;
    const remaining = durationMs - delay;
    const fallTime = i === count - 1 ? remaining : Math.min(remaining, 2800 + Math.random() * 1150);
    const size = Math.round(22 + Math.random() * 28);
    return {
      Shape: shapes[i % shapes.length],
      size,
      style: {
        left: `calc((100% - ${size}px) * ${(lane + Math.random()) / piecesPerWave})`,
        top: -size,
        color: colors[i % colors.length],
        animationDelay: `${delay}ms`,
        animationDuration: `${fallTime}ms`,
        "--drift": `${(Math.random() - 0.5) * 64}px`,
        "--spin": `${(Math.random() - 0.5) * 420}deg`,
      } as CSSProperties,
    };
  });
}

export default function ChristmasConfetti({ durationMs }: { durationMs: number }) {
  const [pieces] = useState(() => createPieces(durationMs));
  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden">
      {pieces.map(({ Shape, size, style }, i) => (
        <Shape key={i} size={size} style={style} className="christmas-confetti-piece absolute" />
      ))}
    </div>,
    document.body,
  );
}
