import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * CARD A PANNELLO SCORREVOLE (SLIDE-OVER / DRAWER)
 * L'informazione principale occupa lo spazio di base; un pannello
 * scorrevole dal basso si sovrappone su richiesta con percentuali e micro-grafici.
 */
export function DrawerCard({
  title,
  headline,
  description,
  drawer,
  color = "#d85a36",
  className,
  drawerTitle = "Percentuali e micro-grafici",
}: {
  title: string;
  headline: string;
  description: ReactNode;
  drawer: ReactNode;
  color?: string;
  className?: string;
  drawerTitle?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("relative hand-border bg-paper-3 overflow-hidden flex flex-col min-h-[300px]", className)}>
      {/* base */}
      <div className="p-5 md:p-6 flex-1 flex flex-col">
        <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-ink/65">{title}</p>
        <p className="font-display text-3xl md:text-4xl leading-none mt-3 tabular-nums">{headline}</p>
        <div className="mt-3 text-[13px] leading-relaxed text-ink/85 flex-1">{description}</div>
        <button
          onClick={() => setOpen(true)}
          className="mt-4 self-start hand-border-sm px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:translate-y-[-2px] transition-transform"
          style={{ background: color, color: "#f4ede9" }}
        >
          ▲ apri pannello dati
        </button>
      </div>
      {/* drawer dal basso */}
      <div
        className="absolute inset-x-0 bottom-0 top-8 border-t-2 border-ink rounded-t-xl p-5 md:p-6 transition-transform duration-500 ease-in-out flex flex-col"
        style={{ transform: open ? "translateY(0)" : "translateY(102%)", background: "#f4ede9" }}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold" style={{ color }}>{drawerTitle}</span>
          <button onClick={() => setOpen(false)} className="font-display text-lg leading-none w-8 h-8 border-2 border-ink rounded-full hover:bg-crayon-yellow" aria-label="Chiudi pannello">
            ×
          </button>
        </div>
        <div className="flex-1 overflow-auto thin-scroll space-y-3 pr-1">{drawer}</div>
      </div>
    </div>
  );
}
