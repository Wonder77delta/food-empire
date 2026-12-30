import { useRef, useState, type PointerEvent } from "react";
import { Photo } from "@/components/photo";

export function CakeStage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    setTilt({ x: py * -6, y: px * 8 });
  }

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-full w-full rounded-lg border border-cocoa/40" />
      <div
        ref={frame}
        className="relative overflow-hidden rounded-lg bg-paper"
        style={{ perspective: "1200px" }}
        onPointerMove={move}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 180ms ease-out",
          }}
        >
          <Photo src={src} alt={alt} priority={priority} className="aspect-square w-full object-cover" />
        </div>
      </div>
    </div>
  );
}
