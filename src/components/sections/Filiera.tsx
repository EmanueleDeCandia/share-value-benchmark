import { useSim } from "../../context/SimulatorContext";
import { fmtEur, fmtInt } from "../../lib/model";
import { FlipCard } from "../cards/FlipCard";
import { Cup, Mask, Bed, Sun, Arrow } from "../ui/Doodles";
import { Section, SectionHeader } from "../ui/Primitives";

export function Filiera() {
  const { out, inputs } = useSim();
  const fasi = [
    {
      k: "1", t: "Pre-spettacolo · Social Dining", icon: <Cup className="w-12" />, color: "#e6d23f",
      front: "Aperitivo-cena nei ristoranti partner con tavoli di affinità (stile Timeleft) per abbattere la barriera allo spostamento individuale.",
      data: [
        ["Spettatori in sala", fmtInt(out.S_sala)],
        ["Adesioni Aperitivo-Cena", `${Math.round(inputs.q_ape * 100)}%`],
        ["Coperti stimati", fmtInt(out.S_sala * inputs.q_ape)],
        ["Margine Startup", fmtEur(out.R_ape)],
      ],
    },
    {
      k: "2", t: "Core Event · Spettacolo nel borgo", icon: <Mask className="w-12" />, color: "#d85a36",
      front: "La rappresentazione teatrale nel teatro conferito In Kind dal Comune: il perno centrale della filiera, non più un evento isolato.",
      data: [
        ["Comuni / repliche", `${inputs.N_com} × ${inputs.R_rep}`],
        ["Capienza totale", fmtInt(out.C_max)],
        ["Spettatori B2C in sala", fmtInt(out.S_b2c_sala)],
        ["Spettatori Welfare in sala", fmtInt(out.S_welf_sala)],
      ],
    },
    {
      k: "3", t: "Post-spettacolo · Sketch in Hotel", icon: <Bed className="w-14" />, color: "#4b7cb3",
      front: "Brevi sketch e incontri riservati agli ospiti direttamente nelle strutture ricettive partner, incentivando il pernottamento.",
      data: [
        ["Camere Welfare", fmtInt(out.V_att)],
        ["Camere B2C", fmtInt(out.Camere_B2C)],
        ["Ospiti hotel totali", fmtInt(out.Ospiti_Hotel_Totali)],
        ["Fee sketch → artisti", fmtEur(out.Ricavi_Leva_B)],
      ],
    },
    {
      k: "4", t: "Day-After · Team Building & Workshop", icon: <Sun className="w-12" />, color: "#8bb04c",
      front: "Team building teatrale per le aziende, workshop mattutini per i turisti e visita guidata del borgo il mattino seguente.",
      data: [
        ["Imprese con team building", fmtInt(inputs.N_imp * inputs.q_imp_tb)],
        ["Ricavi team building", fmtEur(out.Ricavi_Leva_A)],
        ["Partecipanti workshop", fmtInt(inputs.N_com * inputs.Part_ws_borgo)],
        ["Ricavi workshop", fmtEur(out.Ricavi_Leva_C)],
      ],
    },
  ];
  return (
    <Section id="filiera">
      <SectionHeader
        num="03"
        kicker="Il nuovo modello · card fronte-retro"
        title="La catena esperienziale continua di 24–36 ore"
        lead="Lo spettacolo diventa il perno di quattro fasi coordinate sotto un'unica regia. Ogni card ruota: fronte = la fase, retro = i numeri che quella fase muove nel simulatore."
        color="#d85a36"
      />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 relative">
        {fasi.map((f, i) => (
          <div key={f.k} className="relative">
            {i < fasi.length - 1 && <Arrow className="hidden xl:block absolute -right-7 top-1/2 w-12 z-10 -translate-y-1/2" color="#9b6a42" />}
            <FlipCard
              color={f.color}
              minHeight={330}
              label="dati"
              front={
                <div>
                  <div className="flex items-start justify-between">
                    {f.icon}
                    <span className="font-display text-4xl leading-none">{f.k}</span>
                  </div>
                  <h3 className="font-display text-base md:text-lg leading-tight mt-3">{f.t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed">{f.front}</p>
                </div>
              }
              back={
                <div className={f.color === "#4b7cb3" || f.color === "#d85a36" ? "text-paper-3" : ""}>
                  <p className="text-[10px] uppercase tracking-[0.25em] font-semibold">Fase {f.k} · indicatori</p>
                  <ul className="mt-3 space-y-2">
                    {f.data.map(([l, v]) => (
                      <li key={l} className="flex justify-between gap-2 border-b border-ink/30 pb-1.5">
                        <span className="text-[12px]">{l}</span>
                        <span className="font-display text-sm tabular-nums">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              }
            />
          </div>
        ))}
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-5 text-sm leading-relaxed">
        <div className="hand-border-sm p-4 bg-paper-3">
          <p className="font-display text-base">Leva Corporate CSR</p>
          <p className="mt-2">Le imprese CSR investono budget media in Paid Ads ({fmtEur(inputs.B_ads)}) per visibilità reputazionale; la Startup co-investe in creatività, digitalizzazione delle PMI e piattaforme Martech ({fmtEur(inputs.B_tech)}).</p>
        </div>
        <div className="hand-border-sm p-4 bg-paper-3">
          <p className="font-display text-base">Leva Welfare &amp; Matching Grant (2×1)</p>
          <p className="mt-2">Il voucher pernottamento (50 € per 1 addetto) attiva una camera doppia (2 persone); il Matching Grant della Startup (50 € per coppia) copre 2 biglietti omaggio (20 €) e il Cofanetto Editoriale Interattivo (30 €).</p>
        </div>
        <div className="hand-border-sm p-4 bg-paper-3">
          <p className="font-display text-base">Digitalizzazione ricettiva</p>
          <p className="mt-2">Almeno 4 strutture per evento (≥ {fmtInt(4 * inputs.N_com)} sul cluster) con sito, booking engine, Marketing Automation e Loyalty Card, riunite in un Hub digitale condiviso.</p>
        </div>
      </div>
    </Section>
  );
}
