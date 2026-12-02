import { useSim } from "../../context/SimulatorContext";
import { BASELINE, fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { AccordionCard } from "../cards/AccordionCard";
import { CircleMark } from "../ui/Doodles";
import { Section, SectionHeader, Bar } from "../ui/Primitives";

export function Confronto() {
  const { out: o, inputs: i } = useSim();
  const platea = i.C_sala;
  return (
    <Section id="confronto">
      <SectionHeader
        num="05"
        kicker="Confronto a parità di spettatori · card a fisarmonica"
        title={<>Free rider vs. internalizzazione degli spillover</>}
        lead="Non è corretto confrontare l'AVE del traffico organico con il costo per clic di una campagna: due popolazioni e due meccanismi diversi. Il confronto rigoroso si fa a parità di spettatori in sala, con la spesa pubblica reale per spettacolo."
        color="#d85a36"
      />

      {/* Duello dei due numeri */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="hand-border bg-paper-3 p-6 md:p-8 relative overflow-hidden">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-ink/70">MArCHESTORIE · platea piena {fmtInt(platea)} posti</p>
          <p className="font-display text-5xl md:text-6xl mt-3 tabular-nums">{fmtEur(o.Costo_Spett_MS, 2)}</p>
          <p className="text-sm mt-1">per spettatore = {fmtEur(BASELINE.spesaPubblicaSpettacolo)} ÷ {fmtInt(platea)}</p>
          <p className="mt-4 text-[13px] leading-relaxed">10.000 € Regione + 3.000 € Comune (esclusi i costi amministrativi): anche a teatro esaurito la biglietteria non copre i costi. Le attività locali che intercettano qualche cliente sono <strong>free rider</strong> casuali.</p>
        </div>
        <div className="hand-border p-6 md:p-8 relative overflow-hidden" style={{ background: "#8bb04c" }}>
          <CircleMark className="absolute top-10 left-4 w-56 h-28 opacity-80" color="#141414" />
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold">Extended Shared Value · platea piena {fmtInt(platea)} posti</p>
          <p className="font-display text-5xl md:text-6xl mt-3 tabular-nums relative">{fmtEur(o.Costo_Spett_ESV, 2)}</p>
          <p className="text-sm mt-1">per spettatore = ({fmtEur(o.Regione_per_evento)} Regione + {fmtEur(i.O_com)} Comune) ÷ {fmtInt(platea)}</p>
          <p className="mt-4 text-[13px] leading-relaxed">
            Spesa pubblica per spettacolo {fmtEur(o.Spesa_Pubblica_ESV_spett)}: <strong>{fmtEur(o.Diff_Spesa_Pubblica)} ({fmtPct(o.Diff_Spesa_Pubblica_pct, 1)})</strong>, ovvero{" "}
            {fmtEur(o.Costo_Spett_ESV - o.Costo_Spett_MS, 2)} per spettatore. Le PMI locali diventano partner contribuendo ai costi e massimizzando i benefici che gli Spettacoli trainano.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <AccordionCard
          index="A"
          color="#d85a36"
          title="Scenario MArCHESTORIE eccellente: riempimento pieno"
          concept={<>Anche ipotizzando un'iniziativa di massimo successo locale con platea da {fmtInt(platea)} posti esaurita, il costo pubblico per spettatore resta {fmtEur(o.Costo_Spett_MS, 2)}. Clicca per il dettaglio su Baumol e free riding.</>}
        >
          <div className="grid md:grid-cols-2 gap-6 text-sm leading-relaxed">
            <div>
              <p className="font-display text-base">Persistenza della Malattia dei Costi</p>
              <p className="mt-2">Il solo ricavo da biglietteria (o l'ingresso gratuito su prenotazione) non copre strutturalmente i 13.000 € (esclusi i costi amministrativi) di produzione e organizzazione dello spettacolo dal vivo: l'evento resta dipendente dal sussidio pubblico anche a teatro esaurito.</p>
            </div>
            <div>
              <p className="font-display text-base">Free riding delle attività locali</p>
              <p className="mt-2">Ricettivo e ristorazione del borgo beneficiano in modo casuale ed episodico di un'esternalità positiva finanziata dal bilancio pubblico, senza partecipare né al coordinamento dell'offerta né alla copertura dei costi che hanno generato l'afflusso.</p>
            </div>
            <div className="md:col-span-2 space-y-2">
              <Bar label="Costo pubblico per spettatore — MArCHESTORIE" value={o.Costo_Spett_MS} max={Math.max(o.Costo_Spett_MS, o.Costo_Spett_ESV)} color="#d85a36" display={fmtEur(o.Costo_Spett_MS, 2)} />
              <Bar label="Costo pubblico per spettatore — ESV" value={o.Costo_Spett_ESV} max={Math.max(o.Costo_Spett_MS, o.Costo_Spett_ESV)} color="#8bb04c" display={fmtEur(o.Costo_Spett_ESV, 2)} />
            </div>
          </div>
        </AccordionCard>

        <AccordionCard
          index="B"
          color="#8bb04c"
          title="Scenario Extended Shared Value a parità di spettatori"
          concept={<>Le attività locali non sono spettatori passivi: vengono digitalizzate a carico della Startup (≥ 4 per evento, ≥ {fmtInt(4 * i.N_com)} sul cluster) e coordinate nella filiera di 24–36 ore. Clicca per vedere come contribuiscono ai costi.</>}
        >
          <div className="text-sm leading-relaxed space-y-3">
            <p>Essendo strutturalmente preparate per catturare flussi ricettivi e gastronomici più ampi e continuativi, le imprese locali <strong>contribuiscono direttamente alla sostenibilità dell'ecosistema</strong> che le ha avvantaggiate:</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                ["Commissioni hotel", `${Math.round(i.c_welf * 100)}% welfare / ${Math.round(i.c_ads * 100)}% B2C`, fmtEur(o.R_ads_hotel + o.Comm_Welf_Lorda)],
                ["Margini aperitivo-cena", `${fmtEur(i.P_ape - i.C_ape)} a coperto`, fmtEur(o.R_ape)],
                ["Voucher welfare imprese", `${fmtInt(o.V_att)} camere`, fmtEur(o.Budget_Welf)],
                ["Devoluzioni CRM", `${Math.round(i.q_crm * 100)}% × ${fmtEur(i.D_crm)}`, fmtEur(o.R_partner_crm)],
              ].map(([l, s, v]) => (
                <div key={l} className="hand-border-sm p-3 bg-paper-3">
                  <p className="text-[10px] uppercase tracking-[0.15em] font-semibold">{l}</p>
                  <p className="font-display text-lg mt-1">{v}</p>
                  <p className="text-[11px] text-ink/70">{s}</p>
                </div>
              ))}
            </div>
            <p>La spesa pubblica per spettacolo scende a <strong>{fmtEur(o.Spesa_Pubblica_ESV_spett)}</strong> ({fmtEur(o.Regione_per_evento)} Regione + {fmtEur(i.O_com)} Comune), pari a <strong>{fmtEur(o.Costo_Spett_ESV, 2)} per spettatore</strong> su {fmtInt(platea)} posti: risparmio pubblico del <strong>{fmtPct(-o.Diff_Spesa_Pubblica_pct, 1)}</strong> a parità di platea piena.</p>
          </div>
        </AccordionCard>

        <AccordionCard
          index="C"
          color="#e6d23f"
          title="Tabella di confronto a parità di platea"
          concept={<>Il riepilogo strutturale dei due scenari con {fmtInt(platea)} spettatori in sala.</>}
          defaultOpen
        >
          <div className="overflow-x-auto thin-scroll">
            <table className="tbl w-full text-[13px] min-w-[700px]">
              <thead><tr><th>Parametro</th><th>MArCHESTORIE (100%)</th><th>Extended Shared Value (100%)</th><th>Differenziale</th></tr></thead>
              <tbody>
                <tr><td className="font-semibold">Spettatori in sala</td><td>{fmtInt(platea)}</td><td>{fmtInt(platea)}</td><td>Parità di pubblico</td></tr>
                <tr><td className="font-semibold">Spesa pubblica per spettacolo</td><td><strong>{fmtEur(BASELINE.spesaPubblicaSpettacolo)}</strong> (10k Reg. + 3k Com.)</td><td><strong>{fmtEur(o.Spesa_Pubblica_ESV_spett)}</strong> ({fmtEur(o.Regione_per_evento)} Reg. + {fmtEur(i.O_com)} Com.)</td><td className="font-semibold text-crayon-red">{fmtEur(o.Diff_Spesa_Pubblica)} ({fmtPct(o.Diff_Spesa_Pubblica_pct, 1)})</td></tr>
                <tr><td className="font-semibold">Costo pubblico per spettatore</td><td><strong>{fmtEur(o.Costo_Spett_MS, 2)}</strong></td><td><strong>{fmtEur(o.Costo_Spett_ESV, 2)}</strong></td><td className="font-semibold text-crayon-red">{fmtEur(o.Costo_Spett_ESV - o.Costo_Spett_MS, 2)} / spettatore</td></tr>
                <tr><td className="font-semibold">Comportamento attività locali</td><td><em>Free rider</em> (benefici casuali, 0 € contributo)</td><td>Partner co-investitori (≥ {fmtInt(4 * i.N_com)} PMI digitalizzate + Hub)</td><td>Internalizzazione spillover</td></tr>
                <tr><td className="font-semibold">Copertura Malattia dei Costi</td><td>Non risolta (sussidio a fondo perduto)</td><td>Risolta (commissioni hotel, aperitivi, Fondazioni, CRM)</td><td>Autosostenibilità</td></tr>
              </tbody>
            </table>
          </div>
        </AccordionCard>
      </div>
    </Section>
  );
}
