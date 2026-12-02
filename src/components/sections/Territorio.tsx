import { useSim } from "../../context/SimulatorContext";
import { BASELINE, fmtInt, fmtPct } from "../../lib/model";
import { Hills, Sparkle } from "../ui/Doodles";
import { Section, SectionHeader, Sticker } from "../ui/Primitives";

const COMUNI = [
  { n: "Tolentino", tier: 1, teatro: "Politeama / Teatro Vaccaj", col: "#d85a36" },
  { n: "Sarnano", tier: 2, teatro: "Teatro della Vittoria", col: "#e6d23f" },
  { n: "San Ginesio", tier: 2, teatro: "Teatro Giacomo Leopardi", col: "#e6d23f" },
  { n: "Caldarola", tier: 2, teatro: "Teatro Comunale", col: "#e6d23f" },
  { n: "Loro Piceno", tier: 2, teatro: "Teatro Nicola Degli Angeli", col: "#e6d23f" },
  { n: "Serrapetrona", tier: 3, teatro: "Sala polivalente", col: "#4b7cb3" },
  { n: "Belforte del Chienti", tier: 3, teatro: "Teatro Comunale", col: "#4b7cb3" },
  { n: "Colmurano", tier: 3, teatro: "Teatro Comunale", col: "#4b7cb3" },
  { n: "Monte San Martino", tier: 3, teatro: "Spazio civico", col: "#4b7cb3" },
  { n: "Penna San Giovanni", tier: 3, teatro: "Teatro Flora", col: "#4b7cb3" },
];

export function Territorio() {
  const { out, inputs } = useSim();
  const perComuneSala = inputs.N_com > 0 ? out.S_sala / inputs.N_com : 0;
  const perComuneBaseline = BASELINE.spettatoriWeb / BASELINE.comuni;
  const postiComune = inputs.C_sala * inputs.R_rep;
  return (
    <Section id="territorio">
      <SectionHeader
        num="02"
        kicker="Ambito territoriale"
        title="Unione Montana dei Monti Azzurri: il cluster dei 10 Comuni"
        lead="Il perimetro omogeneo di simulazione è un cluster contiguo di 10 borghi dell'Unione Montana dei Monti Azzurri (MC), nell'entroterra maceratese ai piedi dei Sibillini. Ogni borgo conferisce il teatro In Kind e ospita 2 repliche."
        note="cluster ipotizzato per la simulazione · teatri in kind"
        color="#8bb04c"
      />
      <div className="relative border-2 border-ink bg-paper-3 p-5 md:p-8 overflow-hidden">
        <Hills className="absolute inset-x-0 bottom-0 h-28 md:h-40 opacity-60 pointer-events-none" />
        <div className="relative grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {COMUNI.map((c, i) => (
            <div key={c.n} className="hand-border-sm bg-paper p-3 wiggle" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[9px] uppercase tracking-[0.15em] font-semibold px-1.5 border border-ink rounded-full" style={{ background: c.col, color: c.tier === 3 ? "#f4ede9" : "#141414" }}>
                  tier {c.tier}
                </span>
              </div>
              <p className="font-display text-sm md:text-base leading-tight mt-2">{c.n}</p>
              <p className="text-[11px] text-ink/70 leading-snug mt-0.5">{c.teatro}</p>
              <div className="mt-3 pt-2 border-t border-ink/40 text-[11px] leading-snug">
                <p>web MArCHESTORIE: <strong>≈ {fmtInt(perComuneBaseline)}</strong> spett.</p>
                <p>ESV in sala: <strong>≈ {fmtInt(perComuneSala)}</strong> / {fmtInt(postiComune)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="relative mt-8 grid md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Sticker color="#8bb04c">Baseline cluster 10 Comuni</Sticker>
            <p className="mt-3 text-sm leading-relaxed">
              {fmtInt(BASELINE.postiTotali)} posti teatrali totali (10 × 2 repliche × 250). Il portale organico intercetta ≈ {BASELINE.visiteBimestre} visite
              bimestrali, ≈ {BASELINE.utentiUnici} utenti unici e ≈ {BASELINE.nucleiPrenotati} nuclei prenotati: <strong>≈ {BASELINE.spettatoriWeb} spettatori</strong> dal
              canale web, l'<strong>1,5%</strong> dei posti. Il 98,5% dipende dai canali territoriali offline.
            </p>
          </div>
          <div className="hand-border-sm p-3 bg-paper relative">
            <Sparkle className="absolute -top-3 -right-3 w-8" />
            <p className="text-[10px] uppercase tracking-[0.15em] font-semibold">Copertura sale nuovo modello</p>
            <p className="font-display text-3xl mt-1 tabular-nums">{fmtPct(out.FillRate, 0)}</p>
            <p className="text-[11px]">{fmtInt(out.S_sala)} / {fmtInt(out.C_max)} posti su {inputs.N_com} Comuni</p>
          </div>
          <div className="hand-border-sm p-3 bg-paper">
            <p className="text-[10px] uppercase tracking-[0.15em] font-semibold">Spesa pubblica attuale cluster</p>
            <p className="font-display text-3xl mt-1 tabular-nums">{fmtInt(BASELINE.spesaPubblicaCluster / 1000)}k €</p>
            <p className="text-[11px]">10 spettacoli × 13.000 € (Regione + Comune), 0 € Ads</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
