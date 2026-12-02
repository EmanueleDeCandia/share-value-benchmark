import { useSim } from "../../context/SimulatorContext";
import { fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { FlipCard } from "../cards/FlipCard";
import { Section, SectionHeader, Sticker } from "../ui/Primitives";
import { Mask, Bed } from "../ui/Doodles";

export function Messaggi() {
  const { out, inputs } = useSim();
  return (
    <Section id="messaggi">
      <SectionHeader
        num="00"
        kicker="Messaggi chiave · card fronte-retro"
        title="Due idee che cambiano la governance"
        lead="Clicca su ciascuna card per ruotarla: sul fronte il contesto, sul retro gli indicatori essenziali calcolati dai simulatori."
        note="ruota le card ↻"
      />
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        <FlipCard
          color="#e6d23f"
          minHeight={420}
          front={
            <div>
              <Mask className="w-14 mb-3" />
              <Sticker rotate={-1} color="#f4ede9">Governance Innovation</Sticker>
              <h3 className="font-display text-xl md:text-2xl mt-4 leading-tight">Dalla cultura come spesa alla cultura come volano coordinato</h3>
              <p className="mt-3 text-sm leading-relaxed">
                La cultura da sola genera esternalità positive (<em>spillover</em>) catturate in modo casuale da altri operatori.
                Senza coordinamento tra i benefici collaterali e l'allocazione dei costi su chi monetizza, l'equilibrio resta
                sub-ottimale. Il modello salda lo spettacolo in una filiera esperienziale continua di <strong>24–36 ore</strong>:
                aperitivo-cena <em>social dining</em>, spettacolo, sketch post-evento in hotel, pernottamento welfare e team
                building il giorno dopo, sotto un'unica regia.
              </p>
            </div>
          }
          back={
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] font-semibold">Indicatori della regia unica</p>
              <ul className="mt-4 space-y-3">
                <li className="flex justify-between border-b border-ink pb-2">
                  <span className="text-sm">Spesa Regione per 1 evento + 1 PMI</span>
                  <span className="font-display tabular-nums">{fmtEur(out.Regione_per_evento)} <span className="text-xs font-body line-through opacity-60">21.000 €</span></span>
                </li>
                <li className="flex justify-between border-b border-ink pb-2">
                  <span className="text-sm">Riduzione costo Regione</span>
                  <span className="font-display tabular-nums">−{fmtPct(out.Risparmio_Regione_pct, 0)}</span>
                </li>
                <li className="flex justify-between border-b border-ink pb-2">
                  <span className="text-sm">Spettatori Leva B2C + Welfare</span>
                  <span className="font-display tabular-nums">{fmtInt(out.S_totale)}</span>
                </li>
                <li className="flex justify-between border-b border-ink pb-2">
                  <span className="text-sm">Pernottamenti (camere) attivati</span>
                  <span className="font-display tabular-nums">{fmtInt(out.Camere_Totali)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-sm">Fasi coordinate della filiera</span>
                  <span className="font-display tabular-nums">4</span>
                </li>
              </ul>
              <p className="mt-4 font-hand text-2xl">spillover internalizzati, non più casuali</p>
            </div>
          }
        />
        <FlipCard
          color="#4b7cb3"
          minHeight={420}
          front={
            <div>
              <Bed className="w-16 mb-3" />
              <Sticker rotate={1.5} color="#f4ede9">Valore aggiunto ceduto dalla Startup</Sticker>
              <h3 className="font-display text-xl md:text-2xl mt-4 leading-tight">Almeno 4 imprese ricettive digitalizzate per evento</h3>
              <p className="mt-3 text-sm leading-relaxed">
                Nelle Aree Interne il collo di bottiglia sono i posti letto di Agriturismi, B&amp;B, Country House e Hotel.
                Perché le campagne convertano in permanenza turistica, la Startup realizza a proprio carico per ciascuna impresa
                un sito web con pacchetti integrati, <strong>booking engine</strong>, <strong>Marketing Automation</strong> e{" "}
                <strong>Loyalty Card</strong>. A fine evento confluiscono in un <strong>Hub digitale permanente</strong>, riutilizzabile
                a costo marginale nullo per ogni iniziativa successiva.
              </p>
            </div>
          }
          back={
            <div className="text-paper-3">
              <p className="text-[11px] uppercase tracking-[0.25em] font-semibold">Dati dell'infrastruttura ricettiva</p>
              <ul className="mt-4 space-y-3">
                <li className="flex justify-between border-b border-paper-3/60 pb-2">
                  <span className="text-sm">PMI digitalizzate (min. 4 × {inputs.N_com} Comuni)</span>
                  <span className="font-display tabular-nums">≥ {fmtInt(4 * inputs.N_com)}</span>
                </li>
                <li className="flex justify-between border-b border-paper-3/60 pb-2">
                  <span className="text-sm">Investimento Martech + digitalizzazione</span>
                  <span className="font-display tabular-nums">{fmtEur(inputs.B_tech)}</span>
                </li>
                <li className="flex justify-between border-b border-paper-3/60 pb-2">
                  <span className="text-sm">Camere B2C da Ads</span>
                  <span className="font-display tabular-nums">{fmtInt(out.Camere_B2C)}</span>
                </li>
                <li className="flex justify-between border-b border-paper-3/60 pb-2">
                  <span className="text-sm">Camere Welfare (voucher)</span>
                  <span className="font-display tabular-nums">{fmtInt(out.V_att)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-sm">Ospiti in hotel totali</span>
                  <span className="font-display tabular-nums">{fmtInt(out.Ospiti_Hotel_Totali)}</span>
                </li>
              </ul>
              <p className="mt-4 font-hand text-2xl">hub riusabile a costo marginale zero</p>
            </div>
          }
        />
      </div>
    </Section>
  );
}
