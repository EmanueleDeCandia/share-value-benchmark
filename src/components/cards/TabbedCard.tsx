import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface Tab {
  id: string;
  label: string;
  icon?: string;
  content: ReactNode;
}

/**
 * CARD CON SCHEDE INTERNE (TABBED CARD)
 * Contenitore unico con linguette: alterna la vista testuale ("Sintesi")
 * e quella quantitativa ("Dati e metriche") senza cambiare schermata.
 */
export function TabbedCard({
  eyebrow,
  title,
  tabs,
  color = "#4b7cb3",
}: {
  eyebrow: string;
  title: ReactNode;
  tabs: Tab[];
  color?: string;
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div className="relative">
      {/* linguette */}
      <div className="flex gap-1 pl-4 relative z-10" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "px-4 md:px-5 py-2.5 text-[12px] md:text-sm font-semibold uppercase tracking-[0.12em] border-2 border-ink border-b-0 rounded-t-lg transition-all",
              t.id === active ? "translate-y-[2px] bg-paper-3" : "bg-paper-2 hover:bg-paper-3 opacity-80",
            )}
            style={t.id === active ? { background: color, color: "#f4ede9" } : undefined}
          >
            {t.icon && <span className="mr-1.5">{t.icon}</span>}
            {t.label}
          </button>
        ))}
      </div>
      <div className="border-2 border-ink rounded-md bg-paper-3 p-5 md:p-8 relative">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 border-b border-ink pb-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-ink/70">{eyebrow}</p>
            <h3 className="font-display text-xl md:text-2xl leading-tight mt-1">{title}</h3>
          </div>
          <span className="font-hand text-xl" style={{ color }}>scheda: {current.label}</span>
        </div>
        <div role="tabpanel" key={current.id} className="animate-[fadeIn_.4s_ease]">
          {current.content}
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
