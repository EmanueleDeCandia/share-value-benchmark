import { useSim } from "../../context/SimulatorContext";
import { fmtEur, fmtInt, fmtPct, BASELINE } from "../../lib/model";
import { Flower, Scribble, CircleMark } from "../ui/Doodles";
import { Sticker } from "../ui/Primitives";
import borgo from "../../assets/borgo-crayon.jpg";

const NAV = [
  ["#messaggi", "Messaggi"],
  ["#diagnosi", "Diagnosi"],
  ["#territorio", "Monti Azzurri"],
  ["#filiera", "Filiera 24–36h"],
  ["#simulatori", "Simulatori"],
  ["#confronto", "Confronto"],
  ["#governance", "Governance"],
  ["#sostenibilita", "Sostenibilità"],
  ["#sintesi", "Sintesi"],
];

export function Nav() {
  return (
    <nav className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-ink">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16 flex items-center justify-between h-12">
        <a href="#top" className="font-display text-sm tracking-tight">
          ESV<span className="text-crayon-red">·</span>Marche
        </a>
        <div className="hidden lg:flex gap-5 text-[11px] uppercase tracking-[0.18em] font-medium">
          {NAV.map(([href, l]) => (
            <a key={href} href={href} className="hover:underline underline-offset-4 decoration-2 decoration-crayon-red">
              {l}
            </a>
          ))}
        </div>
        <span className="text-[11px] uppercase tracking-[0.18em] font-medium">governance_lab/2026</span>
      </div>
    </nav>
  );
}

export function Hero() {
  const { out, inputs } = useSim();
  return (
    <header id="top" className="relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16 pt-10 md:pt-14 pb-10">
        {/* Titolo enorme stile poster */}
        <div className="relative">
          <Flower className="absolute -top-6 right-[8%] w-32 md:w-56 opacity-90 pointer-events-none" color="#e6d23f" center="#8bb04c" />
          <Flower className="absolute top-24 right-[28%] w-24 md:w-40 opacity-80 pointer-events-none hidden md:block" color="#4b7cb3" center="#e6d23f" />
          <h1 className="font-display leading-[0.82] text-[17vw] md:text-[13vw] lg:text-[160px] tracking-[-0.05em]">
            MArCHE
            <br />
            <span className="relative inline-block">
              STORIE
              <Scribble className="absolute -bottom-4 -left-4 w-[70%] h-10 pointer-events-none" color="#d85a36" />
            </span>
          </h1>
          <p className="font-hand text-3xl md:text-5xl text-crayon-blue mt-4 md:-mt-2 md:ml-[52%] rotate-[-3deg]">vs. Extended Shared Value</p>
        </div>

        {/* Griglia poster */}
        <div className="mt-8 md:mt-10 border-2 border-ink grid md:grid-cols-[1fr_1.4fr]">
          <div className="p-6 md:p-8 border-b-2 md:border-b-0 md:border-r-2 border-ink flex flex-col justify-between gap-8">
            <div>
              <Sticker color="#e6d23f">Landing comparativa</Sticker>
              <p className="mt-5 text-base md:text-lg leading-relaxed">
                Dal 2021 <strong>MArCHESTORIE</strong> ha costruito un patrimonio identitario nei borghi marchigiani, ma soffre la{" "}
                <span className="hl">Malattia dei Costi</span> (Baumol, 1966): spettacolo serale isolato, pubblico entro 50 km, zero pernottamenti.
                Il <strong>Nuovo Modello di Extended Shared Value</strong> rende lo spettacolo il gradino intermedio di una filiera
                di ospitalità di <span className="hl hl-blue">24–36 ore</span> sotto un'unica regia.
              </p>
              <p className="mt-4 font-hand text-2xl text-crayon-brown">
                ambito: Unione Montana dei Monti Azzurri · {inputs.N_com} Comuni
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="relative">
                <CircleMark className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)]" color="#d85a36" />
                <p className="font-display text-2xl md:text-3xl leading-none tabular-nums">{fmtPct(out.Risparmio_Regione_pct, 0)}</p>
                <p className="text-[10px] uppercase tracking-[0.15em] mt-1 font-semibold">costo Regione</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl leading-none tabular-nums">{fmtInt(out.S_totale)}</p>
                <p className="text-[10px] uppercase tracking-[0.15em] mt-1 font-semibold">spettatori generati</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl leading-none tabular-nums">{fmtEur(out.EBITDA_startup)}</p>
                <p className="text-[10px] uppercase tracking-[0.15em] mt-1 font-semibold">EBITDA startup</p>
              </div>
            </div>
            <p className="text-[11px] text-ink/60 leading-snug">
              I numeri sono calcolati confrontando la Baseline web MArCHESTORIE normalizzata per un cluster di {fmtInt(BASELINE.comuni)} Comuni tipo e{" "}
              {fmtInt(BASELINE.spettatoriWeb)} spettatori che arrivano dal canale web ufficiale (marchestorie.it).
            </p>
          </div>
          <div className="relative min-h-[260px] md:min-h-[420px] overflow-hidden">
            <img src={borgo} alt="Borgo dei Monti Azzurri disegnato a pastello" className="w-full h-full object-cover mix-blend-multiply" />
            <p className="absolute bottom-3 right-4 font-hand text-2xl text-crayon-red rotate-[-4deg]">teatro + cena + notte + mattino</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap justify-between text-[10px] md:text-[11px] uppercase tracking-[0.18em] font-medium text-ink/70 gap-2">
          <span>SimilarWeb 2026 · Ubersuggest 2025–26</span>
          <span>Pay-for-Outcome · Hard Cap artisti · 5 leve autonome</span>
          <span>graphic_design_trends/naive</span>
        </div>
      </div>
    </header>
  );
}
