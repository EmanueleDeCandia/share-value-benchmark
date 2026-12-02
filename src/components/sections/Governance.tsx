import { useSim } from "../../context/SimulatorContext";
import { BASELINE, fmtDec, fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { AccordionCard } from "../cards/AccordionCard";
import { Formula, Section, SectionHeader, Slider, Bar, Kpi } from "../ui/Primitives";

export function Governance() {
  const { inputs: i, out: o, set } = useSim();
  const eur = (v: number) => fmtEur(v);
  return (
    <Section id="governance">
      <SectionHeader
        num="06"
        kicker="Governance pubblica · card a fisarmonica"
        title="Il passaggio al Costo per Outcome"
        lead="La Regione Marche passa dal contributo a fondo perduto al Pay-for-Outcome, riducendo l'impegno unitario a 1/10 su due linee indipendenti la cui spesa totale è data dalla loro somma. I Comuni mantengono invariata la sola uscita monetaria di 3.000 € a Outcome."
        color="#8bb04c"
      />
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-4">
          <AccordionCard
            index="R"
            color="#8bb04c"
            title="Regione Marche: somma di due linee indipendenti"
            badge="−90% · 1/10"
            concept={
              <>
                Costo Totale Regione = (Numero Spettacoli × Outcome Evento) + (Numero PMI Digitalizzate × Outcome PMI) → <strong>{fmtEur(o.R_reg)}</strong> contro{" "}
                <strong>{fmtEur(o.Costo_Regione_Tradizionale)}</strong> nei bandi tradizionali.
              </>
            }
            defaultOpen
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Formula title="Linea 1 · Evento" text={<>{i.N_com} spettacoli × {fmtEur(i.O_reg_spett)} = <strong>{fmtEur(o.R_reg_evento)}</strong> (vs {fmtEur(BASELINE.contributoRegione)} a spettacolo in MArCHESTORIE)</>} note="Outcome pagato solo a spettacolo realizzato e verificato." />
                <Formula title="Linea 2 · PMI" text={<>{i.N_com} × {fmtDec(i.N_pmi_com, 1)} PMI × {fmtEur(i.O_reg_pmi)} = <strong>{fmtEur(o.R_reg_pmi)}</strong> (vs {fmtEur(BASELINE.voucherDigitalePmi)} Voucher Digitali tradizionali)</>} note="Outcome per PMI digitalizzata e attiva su Ads e Voucher Welfare." />
                <Formula title="Per 1 evento + 1 PMI" text={<>{fmtEur(i.O_reg_spett)} + {fmtEur(i.N_pmi_com * i.O_reg_pmi)} = <strong>{fmtEur(o.Regione_per_evento)}</strong> contro 21.000 € (10.000 + 11.000)</>} note="La Regione diventa Partner Co-Promotore di un ecosistema co-finanziato da capitali privati." />
              </div>
              <div className="space-y-3">
                <Bar label="Bandi tradizionali (fondo perduto)" value={o.Costo_Regione_Tradizionale} max={o.Costo_Regione_Tradizionale} color="#d85a36" display={fmtEur(o.Costo_Regione_Tradizionale)} />
                <Bar label="Pay-for-Outcome (ESV)" value={o.R_reg} max={o.Costo_Regione_Tradizionale} color="#8bb04c" display={fmtEur(o.R_reg)} />
                <Kpi label="Risparmio Regione sul cluster" value={fmtEur(o.Risparmio_Regione)} sub={`−${fmtPct(o.Risparmio_Regione_pct, 0)} sulla somma delle due linee`} color="#8bb04c" />
              </div>
            </div>
          </AccordionCard>

          <AccordionCard
            index="C"
            color="#e6d23f"
            title="Comuni: spesa invariata, Teatro In Kind"
            badge="3.000 € a outcome"
            concept={<>Unica uscita monetaria: {fmtEur(i.O_com)} per evento corrisposti interamente alla Startup → <strong>{fmtEur(o.R_comuni)}</strong> su {i.N_com} eventi. Nessun altro costo diretto (né cachet né service).</>}
          >
            <div className="grid md:grid-cols-2 gap-6 text-sm leading-relaxed">
              <div>
                <p className="font-display text-base">Cosa conferiscono</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>{fmtEur(i.O_com)} a Outcome → Startup</li>
                  <li>Il Teatro <strong>In Kind</strong></li>
                </ul>
              </div>
              <div>
                <p className="font-display text-base">Cosa ricevono</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Paid Ads sul borgo ({fmtEur(i.B_ads / i.N_com)} media equivalente per Comune)</li>
                  <li>Pernottamenti welfare (≈ {fmtInt(o.V_att / i.N_com)} camere per Comune)</li>
                  <li>Digitalizzazione di ≥ 4 strutture ricettive locali</li>
                  <li>Inserimento nell'Hub promozionale permanente</li>
                </ul>
              </div>
            </div>
          </AccordionCard>
        </div>

        <aside className="hand-border bg-paper-3 p-5 space-y-5 self-start">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold">Blocco 4 · Parametri Outcome</p>
          <Slider label="Outcome Regione per evento" value={i.O_reg_spett} min={0} max={10000} step={100} onChange={(v) => set("O_reg_spett", v)} format={eur} />
          <Slider label="Outcome Regione per PMI" value={i.O_reg_pmi} min={0} max={11000} step={100} onChange={(v) => set("O_reg_pmi", v)} format={eur} />
          <Slider label="Moltiplicatore PMI per spettacolo" value={i.N_pmi_com} min={0} max={4} step={0.5} onChange={(v) => set("N_pmi_com", v)} format={(v) => fmtDec(v, 1)} hint="PMI digitalizzate riconosciute a outcome per evento" />
          <Slider label="Outcome Comune per evento" value={i.O_com} min={0} max={5000} step={100} onChange={(v) => set("O_com", v)} format={eur} />
          <div className="pt-3 border-t border-ink space-y-2">
            <div className="flex justify-between text-sm"><span>Totale Regione</span><span className="font-display">{fmtEur(o.R_reg)}</span></div>
            <div className="flex justify-between text-sm"><span>Totale Comuni</span><span className="font-display">{fmtEur(o.R_comuni)}</span></div>
            <div className="flex justify-between text-sm"><span>Spesa pubblica cluster</span><span className="font-display">{fmtEur(o.R_reg + o.R_comuni)}</span></div>
            <p className="font-hand text-xl text-crayon-brown">vs. 130.000 € + voucher PMI oggi</p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
