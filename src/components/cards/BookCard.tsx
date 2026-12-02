import { useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Flower, Star } from "../ui/Doodles";

export interface BookPage {
  title: string;
  content: ReactNode;
}

/**
 * CARD A LIBRO SFOGLIABILE
 * Copertina con titolo del tema; aprendo il volume si sfogliano
 * in sequenza le pagine interne con informazioni e dati chiave.
 */
export function BookCard({
  title,
  subtitle,
  pages,
  coverColor = "#4b7cb3",
}: {
  title: string;
  subtitle: string;
  pages: BookPage[];
  coverColor?: string;
}) {
  // step 0 = chiuso; step k = pagina k-1 visibile a destra
  const [step, setStep] = useState(0);
  const isOpen = step > 0;
  const current = Math.max(0, step - 1);

  const next = () => setStep((s) => Math.min(pages.length, s + 1));
  const prev = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="w-full">
      <div className="perspective mx-auto w-full max-w-6xl">
        <div
          className={cn(
            "relative flex transition-transform duration-700 ease-in-out",
            isOpen ? "translate-x-0" : "md:-translate-x-1/4",
          )}
        >
          {/* Lato sinistro (interno copertina / indice) */}
          <div
            className={cn(
              "hidden md:flex w-1/2 min-h-[600px] bg-paper-2 border-2 border-ink border-r-0 rounded-l-md p-8 flex-col justify-between relative overflow-hidden transition-opacity duration-500",
              isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
            )}
          >
            <Flower className="absolute -right-6 -bottom-8 w-44 opacity-60" color="#8bb04c" center="#e6d23f" />
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-ink/70">Indice del volume</p>
              <ol className="mt-5 space-y-2">
                {pages.map((p, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => setStep(idx + 1)}
                      className={cn(
                        "text-left flex gap-3 items-baseline w-full group",
                        idx === current && isOpen ? "font-semibold" : "text-ink/75",
                      )}
                    >
                      <span className="font-display text-sm w-6">{String(idx + 1).padStart(2, "0")}</span>
                      <span className={cn("text-sm leading-snug", idx === current && isOpen && "hl")}>{p.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <p className="font-hand text-2xl text-crayon-brown relative">sfoglia con le frecce →</p>
          </div>

          {/* Lato destro: pila di pagine + copertina */}
          <div className="relative w-full md:w-1/2 min-h-[600px]">
            {/* pagine interne: la pagina corrente in alto */}
            {pages.map((p, idx) => {
              const flipped = idx < current;
              const visible = isOpen && idx === current;
              return (
                <div
                  key={idx}
                  className={cn(
                    "absolute inset-0 bg-paper-3 border-2 border-ink rounded-r-md md:rounded-l-none rounded-l-md p-6 md:p-8 origin-left transition-transform duration-700 ease-in-out preserve-3d backface-hidden overflow-hidden",
                  )}
                  style={{
                    transform: flipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                    zIndex: flipped ? idx : pages.length - idx,
                    pointerEvents: flipped || !isOpen ? "none" : "auto",
                    opacity: isOpen ? 1 : 0,
                  }}
                  aria-hidden={!visible}
                >
                  <div className="h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] tracking-[0.3em] uppercase font-semibold text-ink/60">
                        pagina {idx + 1} / {pages.length}
                      </span>
                      <span className="font-hand text-xl" style={{ color: coverColor }}>{title}</span>
                    </div>
                    <h4 className="font-display text-lg md:text-xl leading-tight mb-4">{p.title}</h4>
                    <div className="text-[13px] leading-relaxed flex-1 overflow-auto thin-scroll pr-1">{p.content}</div>
                  </div>
                </div>
              );
            })}

            {/* Copertina */}
            <button
              onClick={() => (isOpen ? setStep(0) : setStep(1))}
              className={cn(
                "absolute inset-0 border-2 border-ink rounded-r-md rounded-l-md md:rounded-l-none p-8 text-left origin-left transition-transform duration-700 ease-in-out preserve-3d backface-hidden overflow-hidden",
              )}
              style={{
                background: coverColor,
                transform: isOpen ? "rotateY(-180deg)" : "rotateY(0deg)",
                zIndex: isOpen ? 0 : pages.length + 5,
                pointerEvents: isOpen ? "none" : "auto",
              }}
              aria-label="Apri il volume"
            >
              <Star className="absolute right-6 top-6 w-14 opacity-90" color="#e6d23f" />
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-ink/20" />
              <div className="h-full flex flex-col justify-between pl-4">
                <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-paper-3/90">Card a libro · {pages.length} pagine</p>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl leading-[0.95] text-paper-3">{title}</h3>
                  <p className="mt-4 text-paper-3/90 text-sm md:text-base max-w-sm">{subtitle}</p>
                </div>
                <span className="font-hand text-2xl text-paper-3">clicca per aprire il libro ✎</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Controlli */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={prev} disabled={step === 0} className="hand-border-sm px-4 py-2 text-sm font-semibold bg-paper-3 disabled:opacity-30 hover:bg-crayon-yellow transition-colors">
          ← indietro
        </button>
        <span className="font-display text-sm tabular-nums w-20 text-center">
          {isOpen ? `${current + 1} / ${pages.length}` : "chiuso"}
        </span>
        <button onClick={next} disabled={step === pages.length} className="hand-border-sm px-4 py-2 text-sm font-semibold bg-paper-3 disabled:opacity-30 hover:bg-crayon-yellow transition-colors">
          {isOpen ? "sfoglia →" : "apri il libro →"}
        </button>
      </div>
    </div>
  );
}
