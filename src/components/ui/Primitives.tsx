import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Underline } from "./Doodles";

/* ---------- Intestazione di sezione ---------- */
export function SectionHeader({
  num,
  kicker,
  title,
  lead,
  note,
  color = "#d85a36",
}: {
  num: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  note?: string;
  color?: string;
}) {
  return (
    <header className="mb-10 md:mb-14">
      <div className="flex items-baseline gap-4 mb-3">
        <span className="font-display text-5xl md:text-7xl leading-none text-ink/90">{num}</span>
        <span className="text-[11px] md:text-xs tracking-[0.3em] uppercase font-medium">{kicker}</span>
      </div>
      <h2 className="font-display text-3xl md:text-5xl lg:text-6xl leading-[0.95] max-w-4xl relative inline-block">
        {title}
        <Underline className="absolute -bottom-3 left-0 w-full h-4" color={color} />
      </h2>
      {lead && <p className="mt-8 max-w-3xl text-base md:text-lg leading-relaxed text-ink/85">{lead}</p>}
      {note && <p className="mt-3 font-hand text-2xl" style={{ color }}>{note}</p>}
    </header>
  );
}

/* ---------- Contenitore sezione ---------- */
export function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("relative px-5 md:px-10 lg:px-16 py-16 md:py-24 max-w-[1400px] mx-auto", className)}>
      {children}
    </section>
  );
}

/* ---------- Etichetta sticker ---------- */
export function Sticker({
  children,
  color = "#e6d23f",
  className,
  rotate = -2,
}: {
  children: ReactNode;
  color?: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      className={cn(
        "inline-block hand-border-sm px-3 py-1 text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] bg-paper-3",
        className,
      )}
      style={{ backgroundColor: color, transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/* ---------- Slider con etichetta ---------- */
export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <span className="text-[13px] font-medium leading-tight">{label}</span>
        <span className="font-display text-base tabular-nums whitespace-nowrap">{format(value)}</span>
      </div>
      <input
        type="range"
        className="naive"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
      {hint && <p className="mt-1 text-[11px] text-ink/60 leading-snug">{hint}</p>}
    </label>
  );
}

/* ---------- Formula in linguaggio chiaro ---------- */
export function Formula({ title, text, note }: { title: string; text: ReactNode; note: string }) {
  return (
    <div className="border-l-[3px] border-ink pl-4 py-1">
      <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-ink/70">{title}</p>
      <p className="mt-1 font-medium text-[15px] leading-snug">{text}</p>
      <p className="mt-1 text-[12px] italic text-ink/70 leading-snug">{note}</p>
    </div>
  );
}

/* ---------- KPI compatto ---------- */
export function Kpi({
  label,
  value,
  sub,
  color = "#e6d23f",
  className,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div className={cn("hand-border-sm p-3 bg-paper-3 relative overflow-hidden", className)}>
      <span className="absolute -right-3 -top-3 w-12 h-12 rounded-full opacity-60" style={{ background: color }} />
      <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-ink/70 relative">{label}</p>
      <p className="font-display text-xl md:text-2xl mt-1 leading-none relative tabular-nums">{value}</p>
      {sub && <p className="text-[11px] mt-1 text-ink/70 relative leading-snug">{sub}</p>}
    </div>
  );
}

/* ---------- Micro barra ---------- */
export function Bar({ label, value, max, color, display }: { label: string; value: number; max: number; color: string; display: string }) {
  const w = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-[11px] mb-0.5">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums">{display}</span>
      </div>
      <div className="h-3 border border-ink rounded-sm overflow-hidden bg-paper-3">
        <div className="h-full transition-all duration-500" style={{ width: `${w}%`, background: color, filter: "url(#crayon-soft)" }} />
      </div>
    </div>
  );
}
