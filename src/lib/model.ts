/**
 * MOTORE MATEMATICO — Extended Shared Value vs MArCHESTORIE
 * Tutti gli output vengono calcolati in tempo reale dagli input.
 * Gli unici valori fissi sono i dati empirici storici di MArCHESTORIE
 * (SimilarWeb 2026 / Ubersuggest 2025–2026) e i default degli slider.
 */

export interface Inputs {
  // ---- Simulatore 1: Leva B2C (Ads + Martech) ----
  B_ads: number;
  N_com: number;
  CPC_avg: number;
  r_s: number;
  q_reg: number;
  d_25: number;
  d_50: number;
  d_oltre: number;
  CVR_25: number;
  CVR_50: number;
  CVR_oltre: number;
  mu_rew: number;
  P_size: number;
  B_tech: number;
  K_ref: number;
  R_loy: number;
  delta_drift: number;
  F_loy: number;
  C_sala: number;
  R_rep: number;
  // ---- Simulatore 2: Leva Welfare + Matching Grant ----
  N_imp: number;
  N_dip: number;
  CVR_welf: number;
  V_welf: number; // fisso 50
  V_mg: number; // fisso 50
  // ---- Simulatore 3: Sostenibilità ----
  p_ads: number;
  P_cam_ads: number;
  c_ads: number;
  P_cam_welf: number;
  c_welf: number;
  C_tkt: number;
  theta_fill: number;
  F_fond: number;
  C_art_startup: number;
  Cap_artisti_tot: number;
  q_crm: number;
  D_crm: number;
  P_ape: number;
  C_ape: number;
  q_ape: number;
  P_cof: number;
  q_tornei: number;
  Q_cof_b2b: number;
  q_abb: number;
  P_abb: number;
  O_reg_spett: number;
  O_reg_pmi: number;
  N_pmi_com: number;
  O_com: number;
  // ---- Cinque leve autonome artisti (azzerabili) + Biglietti B2C Ads ----
  P_tkt_ads: number;
  q_imp_tb: number;
  P_mod_tb: number;
  Fee_sketch_hotel: number;
  q_sketch_hotel: number;
  Part_ws_borgo: number;
  P_ws_borgo: number;
  Fee_roy_cof: number;
  Q_cof_art_spett: number;
  q_vot_contest: number;
  Imp_don_contest: number;
  Fee_contest_art: number;
}

export const DEFAULTS: Inputs = {
  B_ads: 10000,
  N_com: 10,
  CPC_avg: 1.0,
  r_s: 1.00,
  q_reg: 1.00,
  d_25: 0.30,
  d_50: 0.50,
  d_oltre: 0.20,
  CVR_25: 0.08,
  CVR_50: 0.05,
  CVR_oltre: 0.005,
  mu_rew: 1.0,
  P_size: 2.0,
  B_tech: 50000,
  K_ref: 0.00,
  R_loy: 0.00,
  delta_drift: 0.00,
  F_loy: 1.00,
  C_sala: 200,
  R_rep: 1,
  N_imp: 50,
  N_dip: 50,
  CVR_welf: 0.2,
  V_welf: 50,
  V_mg: 50,
  p_ads: 0.2,
  P_cam_ads: 100,
  c_ads: 0.2,
  P_cam_welf: 100,
  c_welf: 0.2,
  C_tkt: 10,
  theta_fill: 0.65,
  F_fond: 10,
  C_art_startup: 0.00,
  Cap_artisti_tot: 0.00,
  q_crm: 0.10,
  D_crm: 20,
  P_ape: 25,
  C_ape: 10,
  q_ape: 0.3,
  P_cof: 15,
  q_tornei: 0.00,
  Q_cof_b2b: 500,
  q_abb: 0.00,
  P_abb: 29,
  O_reg_spett: 1000,
  O_reg_pmi: 1100,
  N_pmi_com: 1,
  O_com: 3000,
  P_tkt_ads: 15,
  q_imp_tb: 0.05,
  P_mod_tb: 1000,
  Fee_sketch_hotel: 20.00,
  q_sketch_hotel: 0.20,
  Part_ws_borgo: 5.00,
  P_ws_borgo: 25.00,
  Fee_roy_cof: 0.20,
  Q_cof_art_spett: 20,
  q_vot_contest: 0.50,
  Imp_don_contest: 15,
  Fee_contest_art: 0.20,
};

/** Dati empirici fissi MArCHESTORIE (SimilarWeb 2026 / Ubersuggest 2025-2026) */
export const BASELINE = {
  visiteMaggio: 2800,
  visiteAgosto: 2600,
  visiteSettembre: 2411,
  visiteOttobre: 1800,
  varOttVsMag: -35.7,
  varMoM: -25.33,
  pagesMaggio: 1.71,
  pagesOttobre: 1.93,
  pvMaggio: 4788,
  pvOttobre: 3474,
  bounceMaggio: 37.15,
  bounceOttobre: 40.15,
  durataMaggio: 25,
  durataOttobre: 41,
  quotaArchivio: 0.58,
  visiteNetteMese: 755,
  visiteNetteBimestre: 1510,
  localita: 35,
  visitePerComune: 43,
  utentiPerComune: 38,
  cpcAve: 0.85,
  aveTotale: 1283.5,
  avePerComune: 36.67,
  spettatoriPerComuneWeb: 8,
  backlink: 1600,
  domainAuthority: 31,
  // cluster 10 comuni
  comuni: 10,
  postiTotali: 5000,
  visiteBimestre: 430,
  utentiUnici: 380,
  nucleiPrenotati: 33,
  spettatoriWeb: 76,
  quotaWeb: 0.015,
  contributoRegione: 10000,
  contributoComune: 3000,
  voucherDigitalePmi: 11000,
  spesaPubblicaSpettacolo: 13000,
  spesaPubblicaCluster: 130000,
  ubersuggest: [
    { mese: "Ago 25", v: 2800 },
    { mese: "Set 25", v: 1700 },
    { mese: "Ott 25", v: 2100 },
    { mese: "Nov 25", v: 2700 },
    { mese: "Dic 25", v: 3300 },
    { mese: "Gen 26", v: 2900 },
  ],
  similarweb: [
    { mese: "Mag 26", v: 2800 },
    { mese: "Ago 26", v: 2600 },
    { mese: "Set 26", v: 2411 },
    { mese: "Ott 26", v: 1800 },
  ],
};

export function compute(i: Inputs) {
  // ===== SIMULATORE 1 — LEVA B2C =====
  const V_paid = i.B_ads / i.CPC_avg;
  const U_paid = V_paid / i.r_s;
  // Ripartizione geografica: gli utenti regionali si dividono per fascia;
  // gli extra-regionali ricadono tutti oltre 50 km.
  const U_25 = U_paid * i.q_reg * i.d_25;
  const U_50 = U_paid * i.q_reg * i.d_50;
  const U_oltre = U_paid * (i.q_reg * i.d_oltre + (1 - i.q_reg));
  const N_prim = i.mu_rew * (U_25 * i.CVR_25 + U_50 * i.CVR_50 + U_oltre * i.CVR_oltre);
  const N_ref = N_prim * i.K_ref;
  const N_comm = N_prim + N_ref;
  const N_loy = N_comm * (i.R_loy * (1 + i.delta_drift)) * i.F_loy;
  const N_tot_1 = N_comm + N_loy;
  const S_lev1 = N_tot_1 * i.P_size;
  const CPS_ads = S_lev1 > 0 ? i.B_ads / S_lev1 : 0;
  const CPS_tot_1 = S_lev1 > 0 ? (i.B_ads + i.B_tech) / S_lev1 : 0;
  const Spesa_MS_cluster = i.N_com * BASELINE.spesaPubblicaSpettacolo;
  const CPS_MS_lev1 = S_lev1 > 0 ? Spesa_MS_cluster / S_lev1 : 0;
  const C_max = i.N_com * i.R_rep * i.C_sala;

  // ===== SIMULATORE 2 — LEVA WELFARE =====
  const D_tot = i.N_imp * i.N_dip;
  const V_att = D_tot * i.CVR_welf;
  const Budget_Welf = V_att * i.V_welf;
  const MG_nominale = V_att * i.V_mg;
  const Budget_Welf_MG = Budget_Welf + MG_nominale;
  const S_lev2 = V_att * 2;
  const P_hotel_welf = S_lev2;

  // ===== SALA, FILL RATE, HOTEL =====
  const S_welf_sala = Math.min(C_max, S_lev2);
  const S_b2c_sala = Math.min(Math.max(C_max - S_welf_sala, 0), S_lev1);
  const S_sala = S_welf_sala + S_b2c_sala;
  const FillRate = C_max > 0 ? S_sala / C_max : 0;
  const Surplus_Borghi = Math.max(0, S_lev1 - S_b2c_sala) + Math.max(0, S_lev2 - S_welf_sala);
  const Camere_B2C = N_tot_1 * i.p_ads;
  const Ospiti_B2C = Camere_B2C * i.P_size;
  const Camere_Totali = Camere_B2C + V_att;
  const Ospiti_Hotel_Totali = Ospiti_B2C + S_lev2;
  const Investimento_Totale_Ecosistema = i.B_ads + i.B_tech + Budget_Welf_MG;
  const S_totale = S_lev1 + S_lev2;
  const CPS_MS_totale = S_totale > 0 ? Spesa_MS_cluster / S_totale : 0;

  // ===== REMUNERAZIONE BASE ARTISTI (BIGLIETTI MG SEMPRE GARANTITI + QUOTA FISSA DISCREZIONALE CON CAP) =====
  const Biglietti_MG = V_att * 2 * i.C_tkt;
  const Quota_Fissa_Lorda = i.N_com * i.C_art_startup;
  const Compenso_Base_Lordo = Biglietti_MG + Quota_Fissa_Lorda;
  const Cap_eff = i.Cap_artisti_tot * (i.N_com / 10); // tetto discrezionale sulla quota fissa (su 10 spettacoli)
  const Quota_Biglietti_Pagata = Biglietti_MG; // i biglietti MG da voucher welfare spettano sempre agli Artisti
  const CPS_welf_lordo = S_lev2 > 0 ? Biglietti_MG / S_lev2 : i.C_tkt;
  const CPS_totale_ecosistema = S_totale > 0 ? (i.B_ads + i.B_tech + Biglietti_MG) / S_totale : 0;
  const Quota_Fissa_Startup = Math.min(Cap_eff, Quota_Fissa_Lorda);
  const Totale_Artisti_Base = Quota_Biglietti_Pagata + Quota_Fissa_Startup;
  const Cap_attivo = Quota_Fissa_Lorda > Cap_eff;

  // ===== FONDAZIONE BANCARIA =====
  const F_eff = FillRate >= i.theta_fill ? i.F_fond : 0;
  const Rimborso_Fondazioni = Math.min(Quota_Biglietti_Pagata, V_att * F_eff);

  // ===== BIGLIETTI B2C ADS (TRASFERITI AGLI ARTISTI) & CINQUE LEVE AUTONOME =====
  const Biglietti_B2C_Ads = S_b2c_sala * i.P_tkt_ads;
  const Ricavi_Leva_A = i.N_imp * i.q_imp_tb * i.P_mod_tb;
  const Ricavi_Leva_B = Ospiti_Hotel_Totali * i.q_sketch_hotel * i.Fee_sketch_hotel;
  const Ricavi_Leva_C = i.N_com * i.Part_ws_borgo * i.P_ws_borgo;
  const Ricavi_Leva_D = i.N_com * i.Q_cof_art_spett * i.P_cof * i.Fee_roy_cof;
  const Votanti_Contest = (N_comm + V_att) * i.q_vot_contest;
  const Ricavi_Leva_E = Votanti_Contest * i.Imp_don_contest * i.Fee_contest_art;
  const Prevendita_Contest = i.Imp_don_contest > 25;
  const Ricavi_Autonomi_Artisti =
    Ricavi_Leva_A + Ricavi_Leva_B + Ricavi_Leva_C + Ricavi_Leva_D + Ricavi_Leva_E;
  const Remunerazione_Totale_Artisti = Totale_Artisti_Base + Biglietti_B2C_Ads + Ricavi_Autonomi_Artisti;
  const Remunerazione_Artisti_Spett = i.N_com > 0 ? Remunerazione_Totale_Artisti / i.N_com : 0;

  // ===== GOVERNANCE PUBBLICA =====
  const R_reg_evento = i.N_com * i.O_reg_spett;
  const R_reg_pmi = i.N_com * i.N_pmi_com * i.O_reg_pmi;
  const R_reg = R_reg_evento + R_reg_pmi;
  const Costo_Regione_Tradizionale =
    i.N_com * BASELINE.contributoRegione + i.N_com * i.N_pmi_com * BASELINE.voucherDigitalePmi;
  const Risparmio_Regione = Costo_Regione_Tradizionale - R_reg;
  const Risparmio_Regione_pct =
    Costo_Regione_Tradizionale > 0 ? Risparmio_Regione / Costo_Regione_Tradizionale : 0;
  const R_comuni = i.N_com * i.O_com;
  const Regione_per_evento = i.O_reg_spett + i.N_pmi_com * i.O_reg_pmi;
  // Confronto a parità di spettatori (platea piena C_sala)
  const Spesa_Pubblica_ESV_spett = Regione_per_evento + i.O_com;
  const Costo_Spett_MS = BASELINE.spesaPubblicaSpettacolo / i.C_sala;
  const Costo_Spett_ESV = Spesa_Pubblica_ESV_spett / i.C_sala;
  const Diff_Spesa_Pubblica = Spesa_Pubblica_ESV_spett - BASELINE.spesaPubblicaSpettacolo;
  const Diff_Spesa_Pubblica_pct = Diff_Spesa_Pubblica / BASELINE.spesaPubblicaSpettacolo;

  // ===== CONTO ECONOMICO STARTUP =====
  const R_ads_hotel = Camere_B2C * i.P_cam_ads * i.c_ads;
  const Comm_Welf_Lorda = V_att * i.P_cam_welf * i.c_welf;
  const Quota_Biglietti_Netta = Quota_Biglietti_Pagata - Rimborso_Fondazioni; // a carico Startup
  const R_welf_netto = Comm_Welf_Lorda - Quota_Biglietti_Netta;
  const R_partner_crm = N_tot_1 * i.q_crm * i.D_crm;
  const R_ape = S_sala * i.q_ape * (i.P_ape - i.C_ape);
  const R_abb = N_comm * i.q_abb * i.P_abb;
  const R_cof = (N_comm * i.q_tornei + i.Q_cof_b2b) * i.P_cof;
  const R_abb_cof = R_abb + R_cof;
  const Ricavi_Consolidati =
    R_reg + R_comuni + R_ads_hotel + R_welf_netto + R_partner_crm + R_ape + R_abb_cof;
  const Costi_Consolidati = i.B_tech + Quota_Fissa_Startup;
  const EBITDA_startup = Ricavi_Consolidati - Costi_Consolidati;
  const Margine_pct = Ricavi_Consolidati > 0 ? EBITDA_startup / Ricavi_Consolidati : 0;

  return {
    V_paid, U_paid, U_25, U_50, U_oltre, N_prim, N_ref, N_comm, N_loy, N_tot_1, S_lev1,
    CPS_ads, CPS_tot_1, Spesa_MS_cluster, CPS_MS_lev1, CPS_MS_totale, CPS_welf_lordo, CPS_totale_ecosistema, C_max,
    D_tot, V_att, Budget_Welf, MG_nominale, Budget_Welf_MG, S_lev2, P_hotel_welf,
    S_welf_sala, S_b2c_sala, S_sala, FillRate, Surplus_Borghi, Camere_B2C, Ospiti_B2C,
    Camere_Totali, Ospiti_Hotel_Totali, Investimento_Totale_Ecosistema, S_totale,
    F_eff, Rimborso_Fondazioni,
    Biglietti_MG, Quota_Fissa_Lorda, Compenso_Base_Lordo, Cap_eff, Totale_Artisti_Base,
    Quota_Biglietti_Pagata, Quota_Fissa_Startup, Cap_attivo,
    Biglietti_B2C_Ads, Ricavi_Leva_A, Ricavi_Leva_B, Ricavi_Leva_C, Ricavi_Leva_D, Ricavi_Leva_E,
    Votanti_Contest, Prevendita_Contest, Ricavi_Autonomi_Artisti,
    Remunerazione_Totale_Artisti, Remunerazione_Artisti_Spett,
    R_reg_evento, R_reg_pmi, R_reg, Costo_Regione_Tradizionale, Risparmio_Regione,
    Risparmio_Regione_pct, R_comuni, Regione_per_evento,
    Spesa_Pubblica_ESV_spett, Costo_Spett_MS, Costo_Spett_ESV, Diff_Spesa_Pubblica,
    Diff_Spesa_Pubblica_pct,
    R_ads_hotel, Comm_Welf_Lorda, Quota_Biglietti_Netta, R_welf_netto, R_partner_crm,
    R_ape, R_abb, R_cof, R_abb_cof, Ricavi_Consolidati, Costi_Consolidati, EBITDA_startup,
    Margine_pct,
  };
}

export type Outputs = ReturnType<typeof compute>;

/* ---------- Formattazione it-IT ---------- */
export const fmtInt = (n: number) =>
  new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 }).format(Math.round(n));
export const fmtEur = (n: number, dec = 0) =>
  new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  }).format(n);
export const fmtPct = (n: number, dec = 1) =>
  new Intl.NumberFormat("it-IT", { style: "percent", minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
export const fmtDec = (n: number, dec = 2) =>
  new Intl.NumberFormat("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
