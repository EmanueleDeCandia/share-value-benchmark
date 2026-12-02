import { useSim } from "../../context/SimulatorContext";
import { BASELINE, fmtDec, fmtEur, fmtInt, fmtPct } from "../../lib/model";
import { TabbedCard } from "../cards/TabbedCard";
import { Formula, Kpi, Section, SectionHeader, Slider, Bar } from "../ui/Primitives";

const pct = (v: number) => `${Math.round(v * 100)}%`;
const pct1 = (v: number) => fmtPct(v, 1);
const eur = (v: number) => fmtEur(v);
const eur2 = (v: number) => fmtEur(v, 2);
const x = (v: number) => `${fmtDec(v, 2)}×`;

export function Simulatori() {
  const { inputs: i, out: o, set, reset } = useSim();

  /* ================= SIM 1 ================= */
  const sim1Sintesi = (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          <strong>Customer journey.</strong> Google Ads (Search, Performance Max, Retargeting) intercetta la domanda latente per weekend nei borghi
          su un cluster concentrato di {i.N_com} Comuni; le strutture ricettive digitalizzate dalla Startup convertono il traffico in pacchetti soggiorno;
          l'infrastruttura Martech attiva il <em>Referral</em> virale (Member-Get-Member) e il <em>Loyalty Program</em> itinerante tra i borghi.{" "}
          <strong>Nessun Matching Grant</strong> in questa leva. A parità di {fmtInt(o.S_lev1)} spettatori in {i.N_com} Comuni, la spesa necessaria di MArCHESTORIE sarebbe di{" "}
          <strong>{fmtEur(o.Spesa_MS_cluster)}</strong>, con un costo per spettatore di <strong>{eur2(o.CPS_MS_lev1)}</strong> (a titolo di riferimento: su 1.000 spettatori in 10 Comuni = 130,00 €/spettatore).
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Spettatori Leva 1" value={fmtInt(o.S_lev1)} sub={`≈ ${fmtInt(o.S_lev1 / i.N_com)} per Comune`} color="#4b7cb3" />
          <Kpi label="Costo per spettatore B2C" value={eur2(o.CPS_ads)} sub={`${eur2(o.CPS_tot_1)} incluso Martech`} color="#e6d23f" />
        </div>
        <div className="text-[12px] italic text-ink/75 space-y-2">
          <p>
            <strong>Nota metodologica:</strong> il Costo per Spettatore B2C misura solo l'efficienza di acquisizione della Leva 1. Il confronto sui costi
            sottostima la spesa pubblica di MArCHESTORIE, considerando solo la misura del bando di 13.000 € a spettacolo. Per essere corretto dovrebbe
            comprendere anche i costi promozionali non inclusi di competenza di altri enti pubblici: AMAT, Fondazione Marche Cultura. Lo scopo principale non
            è quello dell'efficienza dei costi ma fa riferimento alla maggiore sostenibilità intesa come capacità del nuovo approccio di coinvolgere sia le
            micro imprese ricettive locali che le imprese partner con Voucher di Welfare Aziendale, equilibrando la distribuzione dei costi e dei benefici di
            ogni partecipante nella valorizzazione del proprio apporto nella destinazione locale.
          </p>
          <p>
            Per valutare l'efficienza complessiva è necessario inserire la Leva 2 del Welfare Aziendale: in questo caso il costo degli spettatori addizionali ({fmtInt(o.S_lev2)})
            è di <strong>{eur2(o.CPS_welf_lordo)}</strong> per spettatore del Matching Grant. Su <strong>{fmtInt(o.S_totale)}</strong> spettatori totali, il costo complessivo
            (Ads + Martech + biglietti MG) è di <strong>{eur2(o.CPS_totale_ecosistema)}</strong> rispetto a <strong>{eur2(o.CPS_MS_totale)}</strong> di MArCHESTORIE
            (esempio su 2.000 spettatori = 1.000 Ads + 1.000 Welfare: con 10.000 € Ads + 50.000 € Martech + 10.000 € Matching Grant = 35,00 €/spettatore contro 65,00 € di MArCHESTORIE).
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <Formula
          title="1 · Visite qualificate e utenti unici"
          text={<>Visite Qualificate = Budget Google Ads ÷ Costo per Clic Medio → <strong>{fmtInt(o.V_paid)}</strong>. Utenti Unici = Visite ÷ Sessioni per Utente → <strong>{fmtInt(o.U_paid)}</strong>.</>}
          note="Divide il budget pubblicitario per il costo medio del clic e riduce per la frequenza di ritorno sul sito prima dell'acquisto."
        />
        <Formula
          title="2 · Nuclei primari da pubblicità"
          text={<>Nuclei Primari = Moltiplicatore Rewarding × Σ (Utenti per fascia di distanza × CVR di fascia) → <strong>{fmtInt(o.N_prim)}</strong>.</>}
          note="Gli utenti regionali si ripartiscono tra <25 km, 25–50 km e >50 km; gli extraregionali ricadono oltre 50 km. A ciascuna fascia si applica la probabilità di prenotazione fisica, poi la spinta del rewarding."
        />
        <Formula
          title="3 · Effetto community: referral e loyalty"
          text={<>Nuclei Referral = Nuclei Primari × Coefficiente Referral → <strong>{fmtInt(o.N_ref)}</strong>. Community Attiva = Primari + Referral → <strong>{fmtInt(o.N_comm)}</strong>. Prenotazioni Loyalty = Community × [Retention × (1 + Boost Cluster)] × Spettacoli Extra → <strong>{fmtInt(o.N_loy)}</strong>.</>}
          note="Somma ai prenotati iniziali i nuovi nuclei portati dal passaparola e calcola quante tappe aggiuntive i membri frequentano nei borghi vicini."
        />
        <Formula
          title="4 · Spettatori e costo per spettatore"
          text={<>Totale Nuclei = Community + Loyalty → <strong>{fmtInt(o.N_tot_1)}</strong>. Spettatori = Nuclei × Persone per Nucleo → <strong>{fmtInt(o.S_lev1)}</strong>. Costo Media per Spettatore = Budget Ads ÷ Spettatori → <strong>{eur2(o.CPS_ads)}</strong>; Costo Totale = (Ads + Martech) ÷ Spettatori → <strong>{eur2(o.CPS_tot_1)}</strong>.</>}
          note="Ogni nucleo-spettacolo porta in sala in media le persone del gruppo; il costo unitario divide la spesa per gli spettatori generati."
        />
      </div>
    </div>
  );

  const sim1Dati = (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8">
      <div className="space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold mb-3">Blocco A · Budget e cluster</p>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="Budget media Google Ads" value={i.B_ads} min={0} max={60000} step={500} onChange={(v) => set("B_ads", v)} format={eur} hint="Search, PMax e Retargeting" />
            <Slider label="Numero Comuni / spettacoli" value={i.N_com} min={1} max={25} step={1} onChange={(v) => set("N_com", v)} format={(v) => `${v}`} hint="Comuni contigui del cluster itinerante" />
            <Slider label="Costo per clic medio" value={i.CPC_avg} min={0.5} max={2} step={0.05} onChange={(v) => set("CPC_avg", v)} format={eur2} />
            <Slider label="Sessioni per utente" value={i.r_s} min={1} max={1.6} step={0.01} onChange={(v) => set("r_s", v)} format={(v) => fmtDec(v, 2)} />
          </div>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold mb-3">Blocco B · Geografia audience</p>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="Audience regionale" value={i.q_reg} min={0} max={1} step={0.01} onChange={(v) => set("q_reg", v)} format={pct} hint="Il resto è extraregionale (>50 km)" />
            <Slider label="Quota < 25 km" value={i.d_25} min={0} max={1} step={0.01} onChange={(v) => set("d_25", v)} format={pct} />
            <Slider label="Quota 25–50 km" value={i.d_50} min={0} max={1} step={0.01} onChange={(v) => set("d_50", v)} format={pct} />
            <Slider label="Quota > 50 km (regionale)" value={i.d_oltre} min={0} max={1} step={0.01} onChange={(v) => set("d_oltre", v)} format={pct} />
          </div>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold mb-3">Blocco C · Conversione fisica</p>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="CVR < 25 km" value={i.CVR_25} min={0} max={0.4} step={0.005} onChange={(v) => set("CVR_25", v)} format={pct1} />
            <Slider label="CVR 25–50 km" value={i.CVR_50} min={0} max={0.2} step={0.005} onChange={(v) => set("CVR_50", v)} format={pct1} />
            <Slider label="CVR > 50 km" value={i.CVR_oltre} min={0} max={0.05} step={0.001} onChange={(v) => set("CVR_oltre", v)} format={pct1} />
            <Slider label="Moltiplicatore rewarding" value={i.mu_rew} min={1} max={1.5} step={0.01} onChange={(v) => set("mu_rew", v)} format={x} />
            <Slider label="Persone per nucleo" value={i.P_size} min={1} max={3} step={0.05} onChange={(v) => set("P_size", v)} format={(v) => fmtDec(v, 2)} />
          </div>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold mb-3">Blocco D · Martech, community e sale</p>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            <Slider label="Investimento Martech" value={i.B_tech} min={0} max={80000} step={1000} onChange={(v) => set("B_tech", v)} format={eur} hint="Include digitalizzazione ≥4 PMI e Hub" />
            <Slider label="Coefficiente referral" value={i.K_ref} min={0} max={0.45} step={0.01} onChange={(v) => set("K_ref", v)} format={(v) => fmtDec(v, 2)} />
            <Slider label="Retention loyalty" value={i.R_loy} min={0} max={0.6} step={0.01} onChange={(v) => set("R_loy", v)} format={pct} />
            <Slider label="Boost cluster" value={i.delta_drift} min={0} max={0.6} step={0.01} onChange={(v) => set("delta_drift", v)} format={pct} />
            <Slider label="Spettacoli extra (frequenza)" value={i.F_loy} min={0} max={3} step={0.1} onChange={(v) => set("F_loy", v)} format={(v) => fmtDec(v, 1)} />
            <Slider label="Capienza media sala" value={i.C_sala} min={150} max={400} step={10} onChange={(v) => set("C_sala", v)} format={(v) => `${v} posti`} />
            <Slider label="Repliche per Comune" value={i.R_rep} min={1} max={4} step={1} onChange={(v) => set("R_rep", v)} format={(v) => `${v}`} />
          </div>
        </div>
        <button onClick={reset} className="hand-border-sm px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-crayon-yellow">↺ ripristina tutti i default</button>
      </div>
      <div className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.25em] font-semibold">Card di output dinamico · Leva B2C su {i.N_com} Comuni</p>
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Visite qualificate" value={fmtInt(o.V_paid)} sub={`${fmtInt(o.U_paid)} utenti unici`} color="#4b7cb3" />
          <Kpi label="Nuclei-spettacolo totali" value={fmtInt(o.N_tot_1)} sub={`${fmtInt(o.N_prim)} + ${fmtInt(o.N_ref)} + ${fmtInt(o.N_loy)}`} color="#8bb04c" />
          <Kpi label="Spettatori reali Leva 1" value={fmtInt(o.S_lev1)} sub={`media ${fmtInt(o.S_lev1 / i.N_com)} per Comune`} color="#d85a36" />
          <Kpi label="Costo per spettatore" value={eur2(o.CPS_ads)} sub={`${eur2(o.CPS_tot_1)} con Martech`} color="#e6d23f" />
        </div>
        <div className="hand-border-sm p-4 bg-paper-2 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.2em] font-semibold">Composizione dei nuclei</p>
          <Bar label="Primari (Ads)" value={o.N_prim} max={o.N_tot_1} color="#4b7cb3" display={fmtInt(o.N_prim)} />
          <Bar label="Referral (passaparola)" value={o.N_ref} max={o.N_tot_1} color="#8bb04c" display={fmtInt(o.N_ref)} />
          <Bar label="Loyalty (tappe extra)" value={o.N_loy} max={o.N_tot_1} color="#e6d23f" display={fmtInt(o.N_loy)} />
        </div>
        <div className="hand-border-sm p-4 bg-paper-2 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.2em] font-semibold">Utenti per fascia di distanza</p>
          <Bar label="< 25 km (CVR alta)" value={o.U_25} max={o.U_paid} color="#d85a36" display={fmtInt(o.U_25)} />
          <Bar label="25–50 km" value={o.U_50} max={o.U_paid} color="#d98a3a" display={fmtInt(o.U_50)} />
          <Bar label="> 50 km (attrito vallate)" value={o.U_oltre} max={o.U_paid} color="#8e8c84" display={fmtInt(o.U_oltre)} />
        </div>
        <p className="font-hand text-2xl text-crayon-blue">vs. ≈ {BASELINE.spettatoriWeb} spettatori dal web di MArCHESTORIE</p>
      </div>
    </div>
  );

  /* ================= SIM 2 ================= */
  const sim2Sintesi = (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          <strong>Meccanismo diretto (zero Ads).</strong> Le Imprese Shared Value erogano <strong>Welfare Aziendale</strong>: voucher pernottamento da{" "}
          {fmtEur(i.V_welf)} per 1 addetto. La Startup aggiunge il <strong>Matching Grant</strong> da {fmtEur(i.V_mg)} per 2 persone: 20 € per 2 biglietti
          omaggio + 30 € di Cofanetto Editoriale Interattivo, per chi pernotta con il voucher e per chi pernotta con lui. Spesa pubblicitaria: 0 €.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Voucher attivati" value={fmtInt(o.V_att)} sub={`su ${fmtInt(o.D_tot)} dipendenti raggiunti`} color="#d85a36" />
          <Kpi label="Spettatori & ospiti hotel" value={fmtInt(o.S_lev2)} sub="2 persone per camera" color="#4b7cb3" />
        </div>
        <div className="text-[12px] italic text-ink/75 space-y-2">
          <p>
            <strong>Nota metodologica:</strong> il costo per Spettatore è molto basso ed equivale al biglietto del Matching Grant di{" "}
            <strong>{eur2(o.CPS_welf_lordo)}</strong> ceduto in abbinamento al Voucher di Welfare Aziendale erogato dalle imprese coinvolte dal Promotore Partner
            ({fmtEur(i.F_fond / 2, 2)} netti per la Startup se interviene la Fondazione al {pct(i.theta_fill)} di riempimento). L'aspetto principale della Leva 2 non è tanto
            il ridotto costo rispetto ad altri strumenti di creazione della domanda, ma l'impatto nella generazione di nuove entrate e nella sostenibilità futura.
          </p>
          <p>
            Lo scopo principale non è quello dell'efficienza dei costi ma la maggiore sostenibilità intesa come capacità di coinvolgere sia le micro imprese ricettive locali
            che le imprese partner con Voucher di Welfare Aziendale equilibrando la distribuzione dei costi e dei benefici di ogni partecipante nella valorizzazione del
            proprio apporto nella destinazione locale.
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <Formula title="1 · Dipendenti raggiunti" text={<>Dipendenti Raggiunti = Imprese Aderenti × Dipendenti Medi → <strong>{fmtInt(o.D_tot)}</strong>.</>} note="Platea potenziale del welfare, raggiunta senza alcun costo pubblicitario." />
        <Formula title="2 · Voucher attivati" text={<>Voucher Attivati = Dipendenti Raggiunti × % Conversione Voucher → <strong>{fmtInt(o.V_att)}</strong>.</>} note="Quota di dipendenti che riscatta effettivamente il voucher pernottamento." />
        <Formula title="3 · Budget welfare e matching grant" text={<>Budget Welfare Imprese = Voucher × {fmtEur(i.V_welf)} → <strong>{fmtEur(o.Budget_Welf)}</strong>; Matching Grant nominale = Voucher × {fmtEur(i.V_mg)} → <strong>{fmtEur(o.MG_nominale)}</strong>.</>} note="Il welfare è pagato dalle imprese; il matching grant è il contributo in natura della Startup (biglietti + cofanetto)." />
        <Formula title="4 · Pernottanti e spettatori" text={<>Ospiti Hotel e Spettatori = Voucher Attivati × 2 persone/camera → <strong>{fmtInt(o.S_lev2)}</strong>.</>} note="Ogni voucher attiva una camera doppia: entrambi gli ospiti sono spettatori e pernottanti." />
      </div>
    </div>
  );

  const sim2Dati = (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <Slider label="Imprese aderenti" value={i.N_imp} min={0} max={200} step={1} onChange={(v) => set("N_imp", v)} format={(v) => `${v}`} />
        <Slider label="Dipendenti medi per impresa" value={i.N_dip} min={0} max={500} step={5} onChange={(v) => set("N_dip", v)} format={(v) => `${v}`} />
        <Slider label="Conversione voucher welfare" value={i.CVR_welf} min={0} max={1} step={0.01} onChange={(v) => set("CVR_welf", v)} format={pct} />
        <div className="grid grid-cols-2 gap-3 text-[12px]">
          <div className="hand-border-sm p-3 bg-paper-2"><p className="uppercase tracking-[0.15em] text-[10px] font-semibold">Valore voucher (fisso)</p><p className="font-display text-lg">{fmtEur(i.V_welf)} / 1 addetto</p></div>
          <div className="hand-border-sm p-3 bg-paper-2"><p className="uppercase tracking-[0.15em] text-[10px] font-semibold">Matching grant (fisso)</p><p className="font-display text-lg">{fmtEur(i.V_mg)} / 2 persone</p></div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Dipendenti raggiunti" value={fmtInt(o.D_tot)} color="#8bb04c" />
          <Kpi label="Voucher attivati" value={fmtInt(o.V_att)} color="#d85a36" />
          <Kpi label="Budget welfare imprese" value={fmtEur(o.Budget_Welf)} color="#e6d23f" />
          <Kpi label="Matching grant nominale" value={fmtEur(o.MG_nominale)} color="#4b7cb3" />
          <Kpi label="Pernottanti hotel" value={fmtInt(o.P_hotel_welf)} sub={`${fmtInt(o.V_att)} camere doppie`} color="#d98a3a" />
          <Kpi label="Spettatori Leva 2" value={fmtInt(o.S_lev2)} sub="0 € di pubblicità" color="#9b6a42" />
        </div>
      </div>
    </div>
  );

  return (
    <Section id="simulatori">
      <SectionHeader
        num="04"
        kicker="Doppio simulatore · card con schede interne"
        title="Due leve indipendenti, zero budget mescolati"
        lead="Leva 1: Pubblicità e Marketing Startup (B2C digitale, nessun Matching Grant). Leva 2: Welfare Aziendale e Matching Grant (B2B2C diretto, zero pubblicità). Usa le linguette per alternare la sintesi testuale e i dati modulabili."
        note="tutti i numeri si aggiornano in tempo reale"
        color="#4b7cb3"
      />
      <div className="space-y-12">
        <TabbedCard
          eyebrow="Simulatore 1 · Leva B2C digitale"
          title="Google Ads + Martech + strutture digitalizzate"
          color="#4b7cb3"
          tabs={[
            { id: "s", label: "Sintesi", icon: "✎", content: sim1Sintesi },
            { id: "d", label: "Dati e metriche", icon: "▦", content: sim1Dati },
          ]}
        />
        <TabbedCard
          eyebrow="Simulatore 2 · Leva Welfare + Matching Grant"
          title="Voucher aziendali diretti — zero pubblicità"
          color="#d85a36"
          tabs={[
            { id: "s", label: "Sintesi", icon: "✎", content: sim2Sintesi },
            { id: "d", label: "Dati e metriche", icon: "▦", content: sim2Dati },
          ]}
        />

        {/* Quadro riepilogativo */}
        <div className="border-2 border-ink bg-paper-3 p-5 md:p-8">
          <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-ink/70">Quadro riepilogativo delle due leve indipendenti</p>
          <h3 className="font-display text-xl md:text-2xl mt-1 mb-5">Binding dinamico su {i.N_com} Comuni</h3>
          <div className="overflow-x-auto thin-scroll">
            <table className="tbl w-full text-[13px] min-w-[760px]">
              <thead>
                <tr><th>Indicatore complessivo</th><th>Baseline MArCHESTORIE (10 Comuni)</th><th>Leva 1 (Ads + Martech)</th><th>Leva 2 (Welfare + MG)</th><th className="bg-crayon-yellow/50">Totale nuovo modello</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Budget Ads / Martech / Welfare+MG</td>
                  <td>0 € Ads (130.000 € spesa pubblica)</td>
                  <td>{fmtEur(i.B_ads)} + {fmtEur(i.B_tech)}</td>
                  <td>0 € Ads + {fmtEur(o.Budget_Welf_MG)}</td>
                  <td className="font-display bg-crayon-yellow/30">{fmtEur(o.Investimento_Totale_Ecosistema)}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Spettatori generati</td>
                  <td>≈ {BASELINE.spettatoriWeb} (solo canale web)</td>
                  <td>{fmtInt(o.S_lev1)}</td>
                  <td>{fmtInt(o.S_lev2)}</td>
                  <td className="font-display bg-crayon-yellow/30">{fmtInt(o.S_totale)} spettatori</td>
                </tr>
                <tr>
                  <td className="font-semibold">Costo medio per spettatore</td>
                  <td>{eur2(o.CPS_MS_totale)} (su {fmtInt(o.S_totale)} spett. / {fmtEur(o.Spesa_MS_cluster)}*)</td>
                  <td>{eur2(o.CPS_ads)} Ads ({eur2(o.CPS_tot_1)} con Martech)</td>
                  <td>{eur2(o.CPS_welf_lordo)} (biglietto MG)</td>
                  <td className="font-display bg-crayon-yellow/30">{eur2(o.CPS_totale_ecosistema)} (Ads + Martech + MG)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Copertura teatri ({fmtInt(o.C_max)} posti)</td>
                  <td>1,5% web (98,5% offline)</td>
                  <td>{fmtInt(o.S_b2c_sala)} posti</td>
                  <td>{fmtInt(o.S_welf_sala)} posti</td>
                  <td className="font-display bg-crayon-yellow/30">{fmtPct(o.FillRate, 1)} ({fmtInt(o.S_sala)} / {fmtInt(o.C_max)})</td>
                </tr>
                <tr>
                  <td className="font-semibold">Surplus borghi / pernottamenti hotel</td>
                  <td>0 / 0</td>
                  <td>{fmtInt(Math.max(0, o.S_lev1 - o.S_b2c_sala))} surplus / {fmtInt(o.Camere_B2C)} cam.</td>
                  <td>— / {fmtInt(o.V_att)} cam. ({fmtInt(o.S_lev2)} ospiti)</td>
                  <td className="font-display bg-crayon-yellow/30">{fmtInt(o.Surplus_Borghi)} surplus / {fmtInt(o.Camere_Totali)} camere ({fmtInt(o.Ospiti_Hotel_Totali)} ospiti)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] italic text-ink/70">
            *13.000 € a spettacolo esclusi i costi amministrativi. Spettatori in Sala = min(Capienza Max, Spettatori Welfare) + min(Capienza Residua, Spettatori Ads/Community). Il "surplus borghi" è il pubblico generato
            oltre la capienza: domanda che resta sul territorio (repliche aggiuntive, altri borghi del circuito).
          </p>
        </div>
      </div>
    </Section>
  );
}
