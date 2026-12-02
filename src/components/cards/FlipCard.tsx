import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * CARD FRONTE-RETRO (FLIP CARD)
 * Fronte: informazione principale e contesto.
 * Retro: sintesi dei dati e indicatori essenziali.
 * Fronte e retro condividono la stessa cella di griglia: l'altezza
 * della card segue sempre il contenuto più alto.
 */
export function FlipCard({
  front,
  back,
  color = "#e6d23f",
  className,
  minHeight = 360,
  label = "ruota la card",
}: {
  front: ReactNode;
  back: ReactNode;
  color?: string;
  className?: string;
  minHeight?: number;
  label?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={cn("perspective w-full", className)}>
      <div
        className="grid w-full preserve-3d transition-transform duration-700 ease-in-out cursor-pointer"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", minHeight }}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        aria-pressed={flipped}
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFlipped((f) => !f)}
      >
        {/* FRONTE */}
        <div className="relative col-start-1 row-start-1 backface-hidden hand-border bg-paper-3 p-6 md:p-7 flex flex-col overflow-hidden" style={{ minHeight }}>
          <span className="absolute -right-8 -top-8 w-28 h-28 rounded-full opacity-70 pointer-events-none" style={{ background: color }} />
          <div className="relative flex-1">{front}</div>
          <div className="relative mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-semibold text-ink/60">
            <span>fronte · contesto</span>
            <span className="font-hand normal-case tracking-normal text-lg text-ink">↻ {label}</span>
          </div>
        </div>
        {/* RETRO */}
        <div
          className="col-start-1 row-start-1 backface-hidden hand-border p-6 md:p-7 flex flex-col overflow-hidden"
          style={{ transform: "rotateY(180deg)", background: color, minHeight }}
          aria-hidden={!flipped}
        >
          <div className="relative flex-1">{back}</div>
          <div className="relative mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-semibold text-ink/70">
            <span>retro · dati e indicatori</span>
            <span className="font-hand normal-case tracking-normal text-lg text-ink">↻ torna al fronte</span>
          </div>
        </div>
      </div>
    </div>
  );
}
