import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * CARD ESPANDIBILE A FISARMONICA
 * In primo piano il concetto guida; al clic si estende verticalmente
 * rivelando il riquadro con dati di dettaglio e confronti.
 */
export function AccordionCard({
  index,
  title,
  concept,
  children,
  color = "#8bb04c",
  defaultOpen = false,
  badge,
}: {
  index?: string;
  title: string;
  concept: ReactNode;
  children: ReactNode;
  color?: string;
  defaultOpen?: boolean;
  badge?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="hand-border bg-paper-3 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-5 md:p-6 flex gap-4 items-start hover:bg-paper-2/60 transition-colors"
        aria-expanded={open}
      >
        {index && (
          <span className="font-display text-2xl md:text-3xl leading-none shrink-0 w-12 h-12 flex items-center justify-center rounded-full border-2 border-ink" style={{ background: color }}>
            {index}
          </span>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-lg md:text-xl leading-tight">{title}</h4>
            {badge && <span className="text-[10px] uppercase tracking-[0.2em] font-semibold px-2 py-0.5 border border-ink rounded-full">{badge}</span>}
          </div>
          <div className="mt-2 text-sm md:text-[15px] leading-relaxed text-ink/85">{concept}</div>
        </div>
        <span
          className={cn("shrink-0 font-display text-2xl transition-transform duration-500 w-8 text-center", open && "rotate-45")}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-in-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="px-5 md:px-6 pb-6 pt-1">
            <div className="border-2 border-ink border-dashed rounded-md p-4 md:p-5 bg-paper-2/50">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
