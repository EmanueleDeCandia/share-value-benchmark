import { useSim } from "../../context/SimulatorContext";
import { fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { Flower, Scribble, Star } from "../ui/Doodles";
import { Section, SectionHeader } from "../ui/Primitives";

const pct = (v: number) => `${Math.round(v * 100)}%`;

export function Sintesi() {
  const { inputs: i, out: o } = useSim();
  const rows = [
    ["Modello & risposta a Baumol", "Evento serale isolato; dipendente da sussidi pubblici", `Filiera 24–36 ore; rimborso Fondazioni (≥ ${pct(i.theta_fill)}), commissioni hotel e aperitivi`, "Neutralizza la Malattia dei Costi"],
    [`Confronto a parità di spettatori (${fmtInt(i.C_sala)} posti)`, `${fmtEur(o.Costo_Spett_MS, 2)} / spettatore (13.000 € spesa pubblica, esclusi costi amministrativi); attività locali free rider`, `${fmtEur(o.Costo_Spett_ESV, 2)} / spettatore (${fmtEur(o.Spesa_Pubblica_ESV_spett)} spesa pubblica); PMI coinvolte e co-finanziatrici`, `${fmtPct(o.Diff_Spesa_Pubblica_pct, 1)} costo pubblico a parità di sala`],
    ["Infrastruttura ricettiva Aree Interne", "Nessun intervento digitale su Agriturismi, B&B e Hotel", `≥ ${fmtInt(4 * i.N_com)} PMI digitalizzate a carico Startup + Hub digitale permanente`, "Supera il collo di bottiglia dei posti letto"],
    ["Remunerazione compagnie e artisti", "Cachet rigido da sussidio pubblico; zero incentivi promozionali", `Base con Hard Cap (${fmtEur(o.Totale_Artisti_Base)}) + biglietti B2C Ads (${fmtEur(o.Biglietti_B2C_Ads)}) + 5 leve autonome (${fmtEur(o.Ricavi_Autonomi_Artisti)})`, "Compatibilità incentivi, 0 € aggravio su budget"],
    ["Costo Regione (somma voci)", "10.000 € evento + 11.000 € PMI = 21.000 € (fondo perduto)", `${fmtEur(i.O_reg_spett)} evento + ${fmtEur(i.O_reg_pmi)} PMI (Pay-for-Outcome, somma ${fmtEur(o.R_reg)})`, `−${fmtPct(o.Risparmio_Regione_pct, 0)} sulla somma`],
    ["Costo Comuni & sostenibilità", "3.000 €/evento; nessun supporto ricettivo", `${fmtEur(i.O_com)}/evento alla Startup + Teatro In Kind; EBITDA Startup ${fmtEur(o.EBITDA_startup)}`, "Invarianza spesa e autosufficienza"],
  ];
  const punti = [
    { t: "Superamento del limite fisico e del free riding", d: <>A parità di spettatori ({fmtInt(i.C_sala)} posti) MArCHESTORIE costa <strong>{fmtEur(o.Costo_Spett_MS, 2)} a spettatore</strong> anche a platea piena, con le attività locali free rider. Nel nuovo modello la digitalizzazione a carico della Startup di almeno 4 imprese ricettive per evento (booking engine, Marketing Automation, Loyalty Card, Hub) coinvolge gli operatori nella cattura e nella sostenibilità dei flussi.</> },
    { t: "Coordinamento degli spillover", d: <>Collegando social dining, spettacolo, sketch in hotel, team building welfare ed E-commerce as a Service per i Partner CRM, l'evento culturale attiva ricavi diretti su tutta la filiera locale: {fmtInt(o.Camere_Totali)} camere, {fmtInt(o.S_sala * i.q_ape)} coperti, {fmtEur(o.R_partner_crm)} di devoluzioni.</> },
    { t: `Efficienza pubblica (−${fmtPct(o.Risparmio_Regione_pct, 0)})`, d: <>La Regione paga solo a risultato verificato la somma di {fmtEur(i.O_reg_spett)}/spettacolo + {fmtEur(i.O_reg_pmi)}/PMI (totale <strong>{fmtEur(o.R_reg)}</strong>), mentre i Comuni mantengono invariati i {fmtEur(i.O_com)} versati alla Startup conferendo In Kind il teatro.</> },
    { t: "Tripla sostenibilità: artisti + eventi + Startup", d: <>Bloccando la remunerazione base entro il tetto di {fmtEur(i.Cap_artisti_tot)} (su 10 spettacoli) e aggiungendo i biglietti B2C Ads (<strong>{fmtEur(o.Biglietti_B2C_Ads)}</strong>) più le cinque leve autonome (<strong>{fmtEur(o.Ricavi_Autonomi_Artisti)}</strong>) senza gravare sugli assetti esistenti, il compenso complessivo delle compagnie sale a <strong>{fmtEur(o.Remunerazione_Totale_Artisti)}</strong> e la Startup realizza un <strong>EBITDA di {fmtEur(o.EBITDA_startup)}</strong> dopo la copertura integrale del Martech ({fmtEur(i.B_tech)}).</> },
  ];
  return (
    <Section id="sintesi">
      <SectionHeader
        num="08"
        kicker="Sintesi comparativa e decisionale"
        title="MArCHESTORIE vs. Extended Shared Value, in una tabella"
        lead="Tutti i valori del nuovo modello riflettono gli input impostati nei simulatori. Modifica uno slider e la tabella si riscrive."
        color="#e6d23f"
      />
      <div className="border-2 border-ink bg-paper-3 overflow-x-auto thin-scroll">
        <table className="tbl w-full text-[13px] min-w-[820px]">
          <thead>
            <tr>
              <th>Dimensione di analisi</th>
              <th>MArCHESTORIE (2021–2026)</th>
              <th className="bg-crayon-green/40">Nuovo modello Extended Shared Value (dinamico)</th>
              <th>Valore aggiunto</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c, d]) => (
              <tr key={a}>
                <td className="font-semibold">{a}</td>
                <td className="text-ink/80">{b}</td>
                <td className="bg-crayon-green/15 font-medium">{c}</td>
                <td className="font-hand text-lg leading-tight text-crayon-red">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-16 relative">
        <Flower className="absolute -top-10 -right-4 w-40 opacity-80 pointer-events-none hidden md:block" color="#d85a36" center="#e6d23f" />
        <h3 className="font-display text-2xl md:text-4xl leading-tight relative inline-block">
          Sintesi esplicativa per la governance
          <Scribble className="absolute -bottom-3 left-0 w-1/2 h-8" color="#8bb04c" />
        </h3>
        <ol className="mt-10 grid md:grid-cols-2 gap-5">
          {punti.map((p, idx) => (
            <li key={p.t} className="hand-border bg-paper-3 p-6 relative">
              <Star className="absolute -top-4 -left-4 w-10" color={["#e6d23f", "#d85a36", "#4b7cb3", "#8bb04c"][idx]} />
              <span className="font-display text-4xl text-ink/20 absolute right-5 top-3">{idx + 1}</span>
              <p className="font-display text-base md:text-lg leading-tight pr-10">{p.t}</p>
              <p className="mt-3 text-sm leading-relaxed">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Footer() {
  const { reset } = useSim();
  return (
    <footer className="border-t-2 border-ink mt-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16 py-10">
        <p className="font-display text-[14vw] md:text-[9vw] leading-[0.85] tracking-[-0.05em]">SHARED<br />VALUE</p>
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-[11px] uppercase tracking-[0.18em] font-medium text-ink/70">
          <span>Unione Montana dei Monti Azzurri · Regione Marche</span>
          <span>Dati fissi: SimilarWeb 2026 · Ubersuggest 2025–26 · default slider</span>
          <button onClick={reset} className="underline underline-offset-4 decoration-crayon-red decoration-2">↺ ripristina default</button>
        </div>
        <p className="mt-4 text-[11px] text-ink/60 max-w-3xl leading-relaxed">
          Landing comparativa a scopo di analisi e simulazione. Tutti gli output (spettatori, nuclei, coperture, pernottamenti, ricavi, costi, rimborsi, margini) sono
          calcolati in tempo reale dagli input e non sono mai fissati staticamente. Il cluster dei 10 Comuni è un'ipotesi di lavoro sul perimetro dell'Unione Montana.
        </p>
      </div>
    </footer>
  );
}
