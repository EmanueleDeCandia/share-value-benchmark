import { useSim } from "../../context/SimulatorContext";
import { fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { AccordionCard } from "../cards/AccordionCard";
import { DrawerCard } from "../cards/DrawerCard";
import { Arrow, Sparkle } from "../ui/Doodles";
import { Bar, Formula, Section, SectionHeader, Slider, Sticker } from "../ui/Primitives";

const pct = (v: number) => `${Math.round(v * 100)}%`;
const pct2 = (v: number) => fmtPct(v, 2);
const eur = (v: number) => fmtEur(v);

export function Sostenibilita() {
  const { inputs: i, out: o, set } = useSim();
  const leve = [
    { k: "A", n: "Team Building Day-After", v: o.Ricavi_Leva_A, c: "#8bb04c" },
    { k: "B", n: "Sketch post-spettacolo in Hotel", v: o.Ricavi_Leva_B, c: "#4b7cb3" },
    { k: "C", n: "Workshop mattutini nei borghi", v: o.Ricavi_Leva_C, c: "#e6d23f" },
    { k: "D", n: "Royalty Cofanetto Editoriale", v: o.Ricavi_Leva_D, c: "#d98a3a" },
    { k: "E", n: "Contest video & micro-donazioni", v: o.Ricavi_Leva_E, c: "#d85a36" },
  ];
  const ricavi = [
    ["Outcome Regione (evento + PMI)", o.R_reg, "#8bb04c"],
    ["Outcome Comuni", o.R_comuni, "#e6d23f"],
    ["Commissioni hotel B2C", o.R_ads_hotel, "#4b7cb3"],
    ["Ricavo netto welfare", o.R_welf_netto, "#d98a3a"],
    ["Devoluzioni partner CRM", o.R_partner_crm, "#9b6a42"],
    ["Margine aperitivi-cena", o.R_ape, "#d85a36"],
    ["Abbonamenti + licenze cofanetto", o.R_abb_cof, "#8e8c84"],
  ] as const;
  const maxRic = Math.max(...ricavi.map((r) => r[1]), 1);

  return (
    <Section id="sostenibilita">
      <SectionHeader
        num="07"
        kicker="Sostenibilità finanziaria · card a pannello scorrevole"
        title="Hard Cap artisti, cinque leve autonome, EBITDA Startup"
        lead="La remunerazione base garantita a compagnie e artisti rispetta un tetto rigido di 20.000 € su 10 spettacoli; cinque canali autonomi, tutti azzerabili, la integrano senza gravare su Regione, Comuni, Fondazioni o Startup. Apri i pannelli per percentuali e micro-grafici."
        note="ogni leva può essere azzerata singolarmente"
        color="#d85a36"
      />

      {/* ===== DRAWER KPI ===== */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-12">
        <DrawerCard
          title="Remunerazione complessiva artisti"
          headline={fmtEur(o.Remunerazione_Totale_Artisti)}
          color="#d85a36"
          description={<>Base garantita entro il tetto ({fmtEur(o.Totale_Artisti_Base)}) + biglietti B2C Ads ({fmtEur(o.Biglietti_B2C_Ads)}) + ricavi autonomi ({fmtEur(o.Ricavi_Autonomi_Artisti)}). Media {fmtEur(o.Remunerazione_Artisti_Spett)} per spettacolo.</>}
          drawer={
            <>
              <Bar label="Base garantita (cap)" value={o.Totale_Artisti_Base} max={o.Remunerazione_Totale_Artisti} color="#141414" display={fmtPct(o.Totale_Artisti_Base / Math.max(o.Remunerazione_Totale_Artisti, 1), 0)} />
              <Bar label="Biglietti B2C Ads" value={o.Biglietti_B2C_Ads} max={o.Remunerazione_Totale_Artisti} color="#9b6a42" display={fmtEur(o.Biglietti_B2C_Ads)} />
              {leve.map((l) => (
                <Bar key={l.k} label={`Leva ${l.k} · ${l.n}`} value={l.v} max={o.Remunerazione_Totale_Artisti} color={l.c} display={fmtEur(l.v)} />
              ))}
              <p className="text-[11px] italic">Biglietti MG {fmtEur(o.Biglietti_MG)} (sempre riconosciuti) + quota fissa Startup {fmtEur(o.Quota_Fissa_Startup)} (lordo {fmtEur(o.Quota_Fissa_Lorda)} vs tetto {fmtEur(o.Cap_eff)}: {o.Cap_attivo ? "tetto attivo, eccedenza non pagata" : "sotto il tetto"}).</p>
            </>
          }
        />
        <DrawerCard
          title="Margine operativo netto Startup"
          headline={fmtEur(o.EBITDA_startup)}
          color="#4b7cb3"
          description={<>Ricavi consolidati {fmtEur(o.Ricavi_Consolidati)} − costi {fmtEur(o.Costi_Consolidati)} (Martech {fmtEur(i.B_tech)} + quota fissa artisti {fmtEur(o.Quota_Fissa_Startup)}). Margine {fmtPct(o.Margine_pct, 1)}.</>}
          drawer={
            <>
              {ricavi.map(([l, v, c]) => (
                <Bar key={l} label={l} value={v} max={maxRic} color={c} display={fmtEur(v)} />
              ))}
              <Bar label="Costi totali Startup" value={o.Costi_Consolidati} max={Math.max(maxRic, o.Costi_Consolidati)} color="#141414" display={fmtEur(o.Costi_Consolidati)} />
            </>
          }
        />
        <DrawerCard
          title="Riempimento sale e Fondazione"
          headline={fmtPct(o.FillRate, 0)}
          color="#8bb04c"
          description={<>{fmtInt(o.S_sala)} spettatori in sala su {fmtInt(o.C_max)} posti. Soglia Fondazione Bancaria {pct(i.theta_fill)}: {o.F_eff > 0 ? <strong>raggiunta → rimborso {fmtEur(o.Rimborso_Fondazioni)}</strong> : <strong>non raggiunta → rimborso 0 €</strong>}.</>}
          drawer={
            <>
              <Bar label="Spettatori welfare in sala" value={o.S_welf_sala} max={o.C_max} color="#d85a36" display={fmtPct(o.S_welf_sala / Math.max(o.C_max, 1), 0)} />
              <Bar label="Spettatori B2C in sala" value={o.S_b2c_sala} max={o.C_max} color="#4b7cb3" display={fmtPct(o.S_b2c_sala / Math.max(o.C_max, 1), 0)} />
              <Bar label="Soglia fondazione" value={i.theta_fill * o.C_max} max={o.C_max} color="#8bb04c" display={pct(i.theta_fill)} />
              <p className="text-[11px] italic">Rimborso per coppia = {fmtEur(i.F_fond)} se riempimento ≥ {pct(i.theta_fill)}, altrimenti 0 €. Su {fmtInt(o.V_att)} coppie: {fmtEur(o.Rimborso_Fondazioni)}.</p>
            </>
          }
        />
        <DrawerCard
          title="Investimento totale ecosistema"
          headline={fmtEur(o.Investimento_Totale_Ecosistema)}
          color="#e6d23f"
          description={<>Ads {fmtEur(i.B_ads)} (imprese CSR) + Martech {fmtEur(i.B_tech)} (Startup) + Welfare e Matching Grant {fmtEur(o.Budget_Welf_MG)}. Spesa pubblica a outcome: {fmtEur(o.R_reg + o.R_comuni)}.</>}
          drawer={
            <>
              <Bar label="Budget Ads (CSR)" value={i.B_ads} max={o.Investimento_Totale_Ecosistema} color="#4b7cb3" display={fmtPct(i.B_ads / Math.max(o.Investimento_Totale_Ecosistema, 1), 0)} />
              <Bar label="Martech + digitalizzazione (Startup)" value={i.B_tech} max={o.Investimento_Totale_Ecosistema} color="#d85a36" display={fmtPct(i.B_tech / Math.max(o.Investimento_Totale_Ecosistema, 1), 0)} />
              <Bar label="Welfare imprese" value={o.Budget_Welf} max={o.Investimento_Totale_Ecosistema} color="#8bb04c" display={fmtPct(o.Budget_Welf / Math.max(o.Investimento_Totale_Ecosistema, 1), 0)} />
              <Bar label="Matching grant (Startup, in natura)" value={o.MG_nominale} max={o.Investimento_Totale_Ecosistema} color="#d98a3a" display={fmtPct(o.MG_nominale / Math.max(o.Investimento_Totale_Ecosistema, 1), 0)} />
              <Bar label="Spesa pubblica a outcome" value={o.R_reg + o.R_comuni} max={o.Investimento_Totale_Ecosistema} color="#141414" display={fmtEur(o.R_reg + o.R_comuni)} />
            </>
          }
        />
      </div>

      {/* ===== INPUT BLOCCHI (ACCORDION) ===== */}
      <div className="grid lg:grid-cols-2 gap-5 mb-12">
        <AccordionCard index="1" color="#4b7cb3" title="Blocco 1 · Hotel: pernottamenti e commissioni" concept={<>Ricavo diretto Startup su prenotazioni B2C ({fmtEur(o.R_ads_hotel)}) e commissione welfare lorda ({fmtEur(o.Comm_Welf_Lorda)}).</>}>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="% nuclei Ads che pernottano" value={i.p_ads} min={0} max={0.5} step={0.01} onChange={(v) => set("p_ads", v)} format={pct} />
            <Slider label="Tariffa camera B2C" value={i.P_cam_ads} min={0} max={200} step={5} onChange={(v) => set("P_cam_ads", v)} format={eur} />
            <Slider label="Commissione Ads" value={i.c_ads} min={0} max={0.5} step={0.01} onChange={(v) => set("c_ads", v)} format={pct} />
            <Slider label="Tariffa camera welfare" value={i.P_cam_welf} min={0} max={180} step={5} onChange={(v) => set("P_cam_welf", v)} format={eur} hint="50 € voucher + 50 € accompagnatore" />
            <Slider label="Commissione hotel welfare" value={i.c_welf} min={0} max={0.5} step={0.01} onChange={(v) => set("c_welf", v)} format={pct} hint="Copre prima la quota biglietto MG a carico Startup" />
          </div>
        </AccordionCard>
        <AccordionCard index="2" color="#d85a36" title="Blocco 2 · Biglietti MG, Fondazione e Quota fissa artisti" concept={<>Biglietti MG {fmtEur(o.Biglietti_MG)} (sempre garantiti: Fondazione {fmtEur(o.Rimborso_Fondazioni)} + Startup {fmtEur(o.Quota_Biglietti_Netta)}) + quota fissa Startup {fmtEur(o.Quota_Fissa_Startup)} (tetto {fmtEur(o.Cap_eff)} su {i.N_com} spettacoli) → Totale {fmtEur(o.Totale_Artisti_Base)}.</>}>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="Costo biglietto MG" value={i.C_tkt} min={0} max={25} step={1} onChange={(v) => set("C_tkt", v)} format={eur} />
            <Slider label="Soglia riempimento Fondazione" value={i.theta_fill} min={0} max={0.8} step={0.01} onChange={(v) => set("theta_fill", v)} format={pct} />
            <Slider label="Rimborso Fondazione per coppia" value={i.F_fond} min={0} max={20} step={1} onChange={(v) => set("F_fond", v)} format={eur} />
            <Slider label="Compenso fisso Startup per spettacolo" value={i.C_art_startup} min={0} max={3000} step={50} onChange={(v) => set("C_art_startup", v)} format={eur} />
            <Slider label="Tetto quota fissa discrezionale (per 10 spettacoli)" value={i.Cap_artisti_tot} min={0} max={30000} step={500} onChange={(v) => set("Cap_artisti_tot", v)} format={eur} hint={`Riparametrato su ${i.N_com} spettacoli: ${fmtEur(o.Cap_eff)}`} />
          </div>
        </AccordionCard>
        <AccordionCard index="3" color="#e6d23f" title="Blocco 3 · Partner CRM, aperitivi, cofanetto, abbonamenti" concept={<>Ricavi Startup: CRM {fmtEur(o.R_partner_crm)} · aperitivi {fmtEur(o.R_ape)} · cofanetto {fmtEur(o.R_cof)} · abbonamenti {fmtEur(o.R_abb)}.</>}>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="Partner CRM: % acquisto su conversioni Ads" value={i.q_crm} min={0} max={0.5} step={0.01} onChange={(v) => set("q_crm", v)} format={pct} />
            <Slider label="Devoluzione unitaria partner" value={i.D_crm} min={0} max={100} step={1} onChange={(v) => set("D_crm", v)} format={eur} />
            <Slider label="Aperitivo-cena: prezzo" value={i.P_ape} min={0} max={50} step={1} onChange={(v) => set("P_ape", v)} format={eur} />
            <Slider label="Aperitivo-cena: costo" value={i.C_ape} min={0} max={25} step={1} onChange={(v) => set("C_ape", v)} format={eur} />
            <Slider label="Aperitivo-cena: quota spettatori" value={i.q_ape} min={0} max={0.8} step={0.01} onChange={(v) => set("q_ape", v)} format={pct} />
            <Slider label="Cofanetto: prezzo" value={i.P_cof} min={0} max={50} step={1} onChange={(v) => set("P_cof", v)} format={eur} />
            <Slider label="Cofanetto: quota tornei community" value={i.q_tornei} min={0} max={0.5} step={0.01} onChange={(v) => set("q_tornei", v)} format={pct} />
            <Slider label="Cofanetto: volumi B2B / B2G" value={i.Q_cof_b2b} min={0} max={3000} step={50} onChange={(v) => set("Q_cof_b2b", v)} format={(v) => `${fmtInt(v)} pz`} />
            <Slider label="Abbonati community: % conversione" value={i.q_abb} min={0} max={0.4} step={0.0025} onChange={(v) => set("q_abb", v)} format={pct2} />
            <Slider label="Canone annuo abbonamento" value={i.P_abb} min={0} max={100} step={1} onChange={(v) => set("P_abb", v)} format={eur} />
          </div>
        </AccordionCard>
        <AccordionCard index="5" color="#8bb04c" title="Blocco 5 · Biglietti Ads e cinque leve autonome artisti" concept={<>Biglietti B2C Ads <strong>{fmtEur(o.Biglietti_B2C_Ads)}</strong> + ricavi autonomi <strong>{fmtEur(o.Ricavi_Autonomi_Artisti)}</strong> con 0 € di aggravio su enti pubblici e Startup.</>} defaultOpen>
          <div className="space-y-5">
            <div>
              <Sticker color="#9b6a42" rotate={1}><span className="text-paper-3">Biglietti · Spettatori Ads (B2C)</span></Sticker>
              <div className="grid sm:grid-cols-1 gap-x-6 gap-y-3 mt-3">
                <Slider label="Prezzo biglietto B2C / Ads (trasferito ad Artisti)" value={i.P_tkt_ads} min={0} max={100} step={1} onChange={(v) => set("P_tkt_ads", v)} format={eur} hint={`${fmtInt(o.S_b2c_sala)} spettatori B2C in sala → ${fmtEur(o.Biglietti_B2C_Ads)}`} />
              </div>
            </div>
            <div>
              <Sticker color="#8bb04c" rotate={-1}>Leva A · Team building</Sticker>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-3">
                <Slider label="% imprese welfare che acquistano" value={i.q_imp_tb} min={0} max={1} step={0.01} onChange={(v) => set("q_imp_tb", v)} format={pct} />
                <Slider label="Prezzo modulo team building" value={i.P_mod_tb} min={0} max={3000} step={50} onChange={(v) => set("P_mod_tb", v)} format={eur} />
              </div>
            </div>
            <div>
              <Sticker color="#4b7cb3" rotate={1}><span className="text-paper-3">Leva B · Sketch in hotel</span></Sticker>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-3">
                <Slider label="Fee sketch per persona (no aperitivo)" value={i.Fee_sketch_hotel} min={0} max={50} step={1} onChange={(v) => set("Fee_sketch_hotel", v)} format={eur} />
                <Slider label="% ospiti hotel aderenti" value={i.q_sketch_hotel} min={0} max={1} step={0.01} onChange={(v) => set("q_sketch_hotel", v)} format={pct} />
              </div>
            </div>
            <div>
              <Sticker color="#e6d23f" rotate={-1}>Leva C · Workshop borgo</Sticker>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-3">
                <Slider label="Gruppi partecipanti (10 persone per Impresa)" value={i.Part_ws_borgo} min={0} max={50} step={1} onChange={(v) => set("Part_ws_borgo", v)} format={(v) => `${v}`} />
                <Slider label="Prezzo workshop" value={i.P_ws_borgo} min={0} max={100} step={1} onChange={(v) => set("P_ws_borgo", v)} format={eur} />
              </div>
            </div>
            <div>
              <Sticker color="#d98a3a" rotate={1}>Leva D · Royalty cofanetto</Sticker>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-3">
                <Slider label="% fee royalty sul prezzo cofanetto" value={i.Fee_roy_cof} min={0} max={0.5} step={0.01} onChange={(v) => set("Fee_roy_cof", v)} format={pct} />
                <Slider label="Unità vendute per spettacolo" value={i.Q_cof_art_spett} min={0} max={200} step={1} onChange={(v) => set("Q_cof_art_spett", v)} format={(v) => `${v}`} />
              </div>
            </div>
            <div>
              <Sticker color="#d85a36" rotate={-1}><span className="text-paper-3">Leva E · Contest video</span></Sticker>
              <div className="grid sm:grid-cols-3 gap-x-6 gap-y-3 mt-3">
                <Slider label="% votanti (community + welfare)" value={i.q_vot_contest} min={0} max={1} step={0.01} onChange={(v) => set("q_vot_contest", v)} format={pct} />
                <Slider label="Donazione media" value={i.Imp_don_contest} min={0} max={50} step={1} onChange={(v) => set("Imp_don_contest", v)} format={eur} hint={o.Prevendita_Contest ? "> 25 €: vale come prevendita del biglietto" : "≤ 25 €: micro-donazione semplice"} />
                <Slider label="% fee artisti sulle donazioni" value={i.Fee_contest_art} min={0} max={1} step={0.01} onChange={(v) => set("Fee_contest_art", v)} format={pct} />
              </div>
            </div>
          </div>
        </AccordionCard>
      </div>

      {/* ===== FORMULE TRASPARENTI ===== */}
      <div className="border-2 border-ink bg-paper-3 p-5 md:p-8 mb-12">
        <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-ink/70">Formule trasparenti della sostenibilità</p>
        <h3 className="font-display text-xl md:text-2xl mt-1 mb-6">Come vengono calcolati i numeri (in parole)</h3>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
          <Formula title="1 · Riempimento e rimborso condizionale" text={<>Tasso di Riempimento = Spettatori in Sala ÷ Capienza Max = {fmtInt(o.S_sala)} ÷ {fmtInt(o.C_max)} = <strong>{fmtPct(o.FillRate, 1)}</strong>. Rimborso Fondazione per coppia = {fmtEur(i.F_fond)} se ≥ {pct(i.theta_fill)}, altrimenti 0 € → <strong>{fmtEur(o.F_eff)}</strong>.</>} note="Gli spettatori welfare entrano per primi, poi la community B2C riempie la capienza residua." />
          <Formula title="2 · Biglietti MG e quota fissa discrezionale" text={<>Biglietti MG (sempre riconosciuti) = Voucher {fmtInt(o.V_att)} × 2 × {fmtEur(i.C_tkt)} = <strong>{fmtEur(o.Biglietti_MG)}</strong>. Quota Fissa Startup = min(Tetto {fmtEur(o.Cap_eff)}, {i.N_com} spettacoli × {fmtEur(i.C_art_startup)}) = <strong>{fmtEur(o.Quota_Fissa_Startup)}</strong>. Totale = <strong>{fmtEur(o.Totale_Artisti_Base)}</strong>.</>} note="I biglietti MG da voucher welfare spettano sempre agli Artisti (coperti da Startup e Fondazione), indipendentemente dal tetto discrezionale sulla quota fissa." />
          <Formula title="2b · Biglietti B2C Ads (→ Artisti)" text={<>Spettatori B2C in sala ({fmtInt(o.S_b2c_sala)}) × Prezzo biglietto ({fmtEur(i.P_tkt_ads)}) = <strong>{fmtEur(o.Biglietti_B2C_Ads)}</strong>.</>} note="Entrata da biglietteria generata dagli spettatori provenienti da Advertising effettivamente in sala (entro la capienza residua) e trasferita integralmente agli Artisti (fuori Hard Cap, 0 € su Startup e fondi pubblici)." />
          <Formula title="3 · Leva A — Team building" text={<>(Imprese {i.N_imp} × {pct(i.q_imp_tb)}) × {fmtEur(i.P_mod_tb)} = <strong>{fmtEur(o.Ricavi_Leva_A)}</strong></>} note="Pagato dal budget HR/formazione delle aziende del circuito welfare, il mattino seguente." />
          <Formula title="3 · Leva B — Sketch in hotel" text={<>(Ospiti hotel {fmtInt(o.Ospiti_Hotel_Totali)} × {pct(i.q_sketch_hotel)}) × {fmtEur(i.Fee_sketch_hotel)} = <strong>{fmtEur(o.Ricavi_Leva_B)}</strong></>} note="Costo aggiuntivo per persona applicato dall'hotel e devoluto agli artisti; l'aperitivo-cena resta alla Startup." />
          <Formula title="3 · Leva C — Workshop nei borghi" text={<>{i.N_com} Comuni × {i.Part_ws_borgo} partecipanti × {fmtEur(i.P_ws_borgo)} = <strong>{fmtEur(o.Ricavi_Leva_C)}</strong></>} note="Laboratori pratici aperti a turisti e community il mattino dopo lo spettacolo." />
          <Formula title="3 · Leva D — Royalty cofanetto" text={<>({i.N_com} × {i.Q_cof_art_spett} unità) × ({fmtEur(i.P_cof)} × {pct(i.Fee_roy_cof)}) = <strong>{fmtEur(o.Ricavi_Leva_D)}</strong></>} note="Fee percentuale sul prezzo del Cofanetto per ogni edizione venduta al proprio pubblico via e-commerce già attivo." />
          <Formula title="3 · Leva E — Contest video" text={<>Votanti = (Community {fmtInt(o.N_comm)} + Voucher {fmtInt(o.V_att)}) × {pct(i.q_vot_contest)} = <strong>{fmtInt(o.Votanti_Contest)}</strong>. Ricavi = Votanti × {fmtEur(i.Imp_don_contest)} × {pct(i.Fee_contest_art)} = <strong>{fmtEur(o.Ricavi_Leva_E)}</strong></>} note="Quando la donazione media supera i 25 €, il contributo include automaticamente la prevendita del biglietto teatrale." />
          <Formula title="4 · Ricavo netto welfare e CRM" text={<>Ricavo Netto Welfare = Commissione hotel ({fmtEur(o.Comm_Welf_Lorda)}) − quota biglietti MG a carico Startup al netto Fondazione ({fmtEur(o.Quota_Biglietti_Netta)}) = <strong>{fmtEur(o.R_welf_netto)}</strong>. Partner CRM = Nuclei Ads {fmtInt(o.N_tot_1)} × {pct(i.q_crm)} × {fmtEur(i.D_crm)} = <strong>{fmtEur(o.R_partner_crm)}</strong>.</>} note="Sulla camera welfare da 100 € la commissione del 20% copre prima i biglietti omaggio, il residuo è ricavo netto Startup." />
          <Formula title="4 · EBITDA Startup" text={<>Ricavi Totali = Regione + Comuni + Comm. B2C + Netto Welfare + CRM + Aperitivi + Abbonamenti + Cofanetto = <strong>{fmtEur(o.Ricavi_Consolidati)}</strong>. Costi = Martech {fmtEur(i.B_tech)} + quota fissa artisti {fmtEur(o.Quota_Fissa_Startup)} = <strong>{fmtEur(o.Costi_Consolidati)}</strong>. EBITDA = <strong>{fmtEur(o.EBITDA_startup)}</strong>.</>} note="I biglietti MG verso gli artisti sono già dedotti nel Ricavo Netto Welfare: nei costi resta solo la quota fissa per spettacolo (entro il cap)." />
        </div>
      </div>

      {/* ===== MATRICE PIANO A / PIANO B ===== */}
      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <div className="hand-border bg-paper-3 p-5 md:p-6">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-crayon-red">Piano A · Remunerazione compagnie e artisti</p>
          <table className="w-full text-[13px] mt-4">
            <tbody>
              <tr className="border-b-2 border-ink"><td className="py-2 font-semibold">Livello 1: Biglietti MG + Quota fissa (cap ≤ {fmtEur(o.Cap_eff)})</td><td className="py-2 text-right font-display">+{fmtEur(o.Totale_Artisti_Base)}</td></tr>
              <tr className="border-b border-ink/40 italic text-ink/70"><td className="py-1.5 pl-3">di cui rimborso Fondazioni (se fill ≥ {pct(i.theta_fill)})</td><td className="py-1.5 text-right">+{fmtEur(o.Rimborso_Fondazioni)}</td></tr>
              <tr className="border-b border-ink/40 italic text-ink/70"><td className="py-1.5 pl-3">di cui biglietti MG a carico Startup</td><td className="py-1.5 text-right">+{fmtEur(o.Quota_Biglietti_Netta)}</td></tr>
              <tr className="border-b border-ink/40 italic text-ink/70"><td className="py-1.5 pl-3">di cui quota fissa discrezionale Startup</td><td className="py-1.5 text-right">+{fmtEur(o.Quota_Fissa_Startup)}</td></tr>
              <tr className="border-b border-ink/40 font-semibold"><td className="py-1.5">Biglietti B2C Ads ({fmtInt(o.S_b2c_sala)} × {fmtEur(i.P_tkt_ads)})</td><td className="py-1.5 text-right tabular-nums">+{fmtEur(o.Biglietti_B2C_Ads)}</td></tr>
              {leve.map((l) => (
                <tr key={l.k} className="border-b border-ink/40"><td className="py-1.5"><span className="inline-block w-5 h-5 rounded-full border border-ink text-[10px] font-display text-center leading-[18px] mr-2" style={{ background: l.c }}>{l.k}</span>{l.n}</td><td className="py-1.5 text-right tabular-nums">+{fmtEur(l.v)}</td></tr>
              ))}
              <tr className="border-b-2 border-ink font-semibold"><td className="py-2">Totale ricavi autonomi (zero aggravio budget)</td><td className="py-2 text-right font-display">+{fmtEur(o.Ricavi_Autonomi_Artisti)}</td></tr>
              <tr className="bg-crayon-red/30"><td className="py-3 font-display">REMUNERAZIONE COMPLESSIVA ARTISTI</td><td className="py-3 text-right font-display text-xl">{fmtEur(o.Remunerazione_Totale_Artisti)}</td></tr>
              <tr className="italic text-ink/70"><td className="py-1.5">media per singolo spettacolo</td><td className="py-1.5 text-right">{fmtEur(o.Remunerazione_Artisti_Spett)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="hand-border bg-paper-3 p-5 md:p-6">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-crayon-blue">Piano B · Conto economico consolidato Startup</p>
          <table className="w-full text-[13px] mt-4">
            <tbody>
              {ricavi.map(([l, v]) => (
                <tr key={l} className="border-b border-ink/40"><td className="py-1.5">{l}</td><td className="py-1.5 text-right tabular-nums">+{fmtEur(v)}</td></tr>
              ))}
              <tr className="border-b-2 border-ink font-semibold"><td className="py-2">Totale ricavi consolidati Startup</td><td className="py-2 text-right font-display">+{fmtEur(o.Ricavi_Consolidati)}</td></tr>
              <tr className="border-b border-ink/40"><td className="py-1.5">(−) Martech {fmtEur(i.B_tech)} + costo netto base artisti {fmtEur(o.Quota_Fissa_Startup)}</td><td className="py-1.5 text-right tabular-nums">−{fmtEur(o.Costi_Consolidati)}</td></tr>
              <tr className="bg-crayon-blue/30"><td className="py-3 font-display">MARGINE OPERATIVO NETTO (EBITDA)</td><td className="py-3 text-right font-display text-xl">{fmtEur(o.EBITDA_startup)}</td></tr>
              <tr className="italic text-ink/70"><td className="py-1.5">margine sui ricavi</td><td className="py-1.5 text-right">{fmtPct(o.Margine_pct, 1)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== FLUSSI ===== */}
      <div className="border-2 border-ink bg-paper-3 p-5 md:p-8 relative overflow-hidden">
        <Sparkle className="absolute right-6 top-6 w-10" />
        <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-ink/70">Matrice dei flussi trasparenti</p>
        <h3 className="font-display text-xl md:text-2xl mt-1 mb-6">Chi eroga → chi riceve</h3>
        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-[13px]">
          {[
            ["Regione Marche", `${fmtEur(o.Regione_per_evento)}/evento (somma due linee)`, "Startup"],
            ["Comuni", `${fmtEur(i.O_com)}/evento, unica uscita + Teatro In Kind`, "Startup"],
            ["Imprese CSR", `${fmtEur(i.B_ads)} budget media`, "Google Ads"],
            ["Imprese Welfare + Accompagnatori", "50 € + 50 € per camera", "Hotel Partner"],
            ["Hotel Partner", `${pct(i.c_welf)} / ${pct(i.c_ads)} commissione`, "Startup"],
            ["Hotel Partner", `fee sketch ${fmtEur(i.Fee_sketch_hotel)}/persona`, "Artisti"],
            ["Fondazione Bancaria", `${fmtEur(i.F_fond)}/coppia se fill ≥ ${pct(i.theta_fill)}`, "Startup"],
            ["Startup", `base garantita ${fmtEur(o.Totale_Artisti_Base)}`, "Artisti"],
            ["Spettatori B2C (Ads)", `${fmtInt(o.S_b2c_sala)} × ${fmtEur(i.P_tkt_ads)} = ${fmtEur(o.Biglietti_B2C_Ads)}`, "Artisti"],
            ["Startup", `≥ ${fmtInt(4 * i.N_com)} PMI: sito, booking, automation, loyalty, Hub`, "PMI ricettive"],
            ["Startup", "Cofanetto Editoriale 30 € omaggio", "Dipendenti Welfare"],
            ["Nuova domanda autonoma", `${fmtEur(o.Ricavi_Autonomi_Artisti)} con 0 € di aggravio`, "Artisti"],
            ["Partner Shared Value CRM", `${pct(i.q_crm)} conversioni × ${fmtEur(i.D_crm)}`, "Startup"],
          ].map(([a, b, c], idx) => (
            <li key={idx} className="flex items-center gap-2 border-b border-ink/30 pb-2">
              <span className="font-semibold whitespace-nowrap">{a}</span>
              <span className="text-[11px] text-ink/70 flex-1 leading-snug">{b}</span>
              <Arrow className="w-10 shrink-0" color="#d85a36" />
              <span className="font-display text-[12px] whitespace-nowrap">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
