import QRCode from "qrcode";
import { fmtEur, fmtInt, fmtPct, type Inputs, type Outputs } from "./model";

export type FormatKey = "cartolina" | "voucher" | "depliant" | "poster" | "invito" | "social";
export type StyleKey = "miro" | "picasso" | "renoir" | "bruegel";
export type PresetKey =
  | "catena"
  | "welfare"
  | "governance"
  | "simulatore"
  | "audit"
  | "baumol"
  | "matrice"
  | "invito";
export type DepliantSide = "esterno" | "interno";
export type SocialKind = "post" | "story" | "banner";

export interface ExportFields {
  heavy: string;
  light: string;
  slash: string;
  value: string;
  body: string;
  place: string;
  date: string;
  code: string;
  qrUrl: string;
  from: string;
  to: string;
}

export interface StudioContent extends ExportFields {
  k: string;
  items: [string, string][];
}

export const SC = 2;

export const FORMATS: Record<
  FormatKey,
  { l: string; d: string; w?: number; h?: number; page: string }
> = {
  cartolina: { l: "Cartolina", d: "15×10 cm", w: 900, h: 600, page: "150mm 100mm" },
  voucher: { l: "Voucher", d: "ticket 21×9", w: 1000, h: 430, page: "210mm 90mm" },
  depliant: { l: "Depliant", d: "A4 a 3 ante", w: 1188, h: 840, page: "297mm 210mm" },
  poster: { l: "Poster", d: "A3 verticale", w: 700, h: 990, page: "297mm 420mm" },
  invito: { l: "Invito amici", d: "4:5 referral", w: 800, h: 1000, page: "128mm 160mm" },
  social: { l: "Kit social", d: "post · story · banner", page: "" },
};

export const SOC: Record<SocialKind, { w: number; h: number; page: string }> = {
  post: { w: 540, h: 540, page: "120mm 120mm" },
  story: { w: 540, h: 960, page: "90mm 160mm" },
  banner: { w: 600, h: 315, page: "200mm 105mm" },
};

export const STY: Record<StyleKey, { n: string; acc: string[]; note: string }> = {
  miro: {
    n: "Joan Miró",
    acc: ["#d7261e", "#1f4fbf", "#f2c014", "#1b8a4c"],
    note: "Joan Miró — surrealismo organico: forme biomorfe nei primari puri, costellazioni, lune, occhi e segno calligrafico nero. Evoca la magia notturna del borgo.",
  },
  picasso: {
    n: "Pablo Picasso",
    acc: ["#b5651d", "#2f4f6f", "#8c2f1b", "#d9a441"],
    note: "Pablo Picasso — cubismo sintetico: piani sfaccettati, collage di giornale, venature del legno, puntinato e losanghe d'Arlecchino, maschera e mandolino: il teatro scomposto.",
  },
  renoir: {
    n: "Pierre-Auguste Renoir",
    acc: ["#e0735f", "#3f8f86", "#c99a3c", "#8a6fb8"],
    note: "Pierre-Auguste Renoir — impressionismo conviviale: luce dorata a chiazze, lanterne, tavole apparecchiate e figure in festa. Il social dining come Bal du moulin de la Galette.",
  },
  bruegel: {
    n: "Pieter Bruegel il Vecchio",
    acc: ["#9e3b22", "#5b6b3a", "#c9a35b", "#3d4a5a"],
    note: "Pieter Bruegel il Vecchio — paesaggio fiammingo panoramico: colline a campi, borgo con campanile, uccelli in volo e una folla di minuscole figure alla festa di paese.",
  },
};

export interface PresetDef extends Omit<ExportFields, "from" | "to" | "qrUrl"> {
  l: string;
  k: string;
  items: [string, string][];
}

export const PRE: Record<PresetKey, PresetDef> = {
  catena: {
    l: "Catena 24–36h",
    k: "catena_esperienziale/24–36h",
    heavy: "Una notte",
    light: "nel borgo",
    slash: "24h",
    value: "24–36h",
    body: "Aperitivo-cena con social dining, spettacolo, sketch in hotel, pernottamento welfare e team building il giorno dopo: una sola regia.",
    items: [
      ["19:00", "Social dining curato"],
      ["21:15", "Spettacolo dal vivo"],
      ["23:00", "Sketch in hotel"],
      ["09:30", "Team building day-after"],
    ],
    place: "Caldarola · Borghi maceratesi",
    date: "Autunno 2026",
    code: "BORGO-24H",
  },
  welfare: {
    l: "Welfare & Matching Grant",
    k: "welfare_aziendale/matching_grant",
    heavy: "Voucher",
    light: "Welfare",
    slash: "2x1",
    value: "€50 + €50",
    body: "Voucher pernottamento da €50 dell'impresa per 1 addetto + Matching Grant da €50 della startup per 2 persone: biglietti allo spettacolo e servizi locali inclusi.",
    items: [
      ["€50", "Voucher impresa · 1 addetto"],
      ["€50", "Matching grant · 2 persone"],
      ["2", "Biglietti spettacolo"],
      ["1", "Camera nel borgo"],
    ],
    place: "Rete 10 borghi marchigiani",
    date: "Weekend autunno 2026",
    code: "WELF-2X1",
  },
  governance: {
    l: "Pay-for-Outcome",
    k: "governance/pay_for_outcome",
    heavy: "Pay-for",
    light: "Outcome",
    slash: "1/10",
    value: "-90%",
    body: "La Regione paga solo risultati verificati: €1.000 per spettacolo (da €10.000) e €1.100 per PMI digitalizzata (da €11.000). Comuni invariati a €3.000.",
    items: [
      ["€1.000", "per spettacolo (da €10.000)"],
      ["€1.100", "per PMI digitalizzata (da €11.000)"],
      ["€3.000", "Comuni · a outcome"],
      ["×10", "impatto a parità di spesa"],
    ],
    place: "Regione Marche",
    date: "Programmazione 2026–2027",
    code: "P4O-1-10",
  },
  simulatore: {
    l: "Risultati simulatori (live)",
    k: "simulatori/leva_1+leva_2",
    heavy: "",
    light: "spettatori",
    slash: "",
    value: "",
    body: "",
    items: [],
    place: "Cluster di Comuni contigui",
    date: "Bimestre ottobre–novembre",
    code: "SIM-ESV",
  },
  audit: {
    l: "Audit digitale",
    k: "audit_digitale/marchestorie.it",
    heavy: "Audit",
    light: "Digitale",
    slash: "-35,7%",
    value: "1.800",
    body: "Al lancio della VI edizione il portale scende a 1.800 visite/mese; il 57% del traffico organico finisce sulle schede d'archivio 2021–2025.",
    items: [
      ["1.800", "visite/mese a ottobre 2026"],
      ["57%", "traffico su 10 URL d'archivio"],
      ["~8", "spettatori web per Comune"],
      ["€36,67", "media value per Comune"],
    ],
    place: "marchestorie.it",
    date: "Maggio – Ottobre 2026",
    code: "AUDIT-26",
  },
  baumol: {
    l: "Malattia dei Costi",
    k: "cost_disease/baumol_bowen_1966",
    heavy: "Cost",
    light: "Disease",
    slash: "Baumol",
    value: "50 km",
    body: "Lo spettacolo isolato non genera permanenza: il pubblico resta entro 50 km e rientra a casa. Il nuovo modello lo trasforma nel gradino intermedio di una filiera.",
    items: [
      ["1966", "Performing Arts: The Economic Dilemma"],
      ["<50 km", "isocrona del pubblico serale"],
      ["90–94%", "presenze da passaparola locale"],
      ["24–36h", "la nuova sequenza"],
    ],
    place: "Regione Marche",
    date: "2021–2026",
    code: "BAUMOL-66",
  },
  matrice: {
    l: "Matrice comparativa",
    k: "benchmark/marchestorie_vs_esv",
    heavy: "Da evento",
    light: "a filiera",
    slash: "ESV",
    value: "1/10",
    body: "MArCHESTORIE conserva la missione culturale; l'Extended Shared Value sostituisce il motore economico con CSR, welfare, social dining e costo per outcome.",
    items: [
      ["Output isolato", "→ gradino intermedio"],
      ["<50 km", "→ 2 giorni nel borgo"],
      ["0 paid media", "→ ads CSR + tech"],
      ["Fondo perduto", "→ costo per outcome"],
    ],
    place: "MArCHESTORIE vs ESV",
    date: "2021 → 2027",
    code: "ESV-MATRIX",
  },
  invito: {
    l: "Invito amici (referral)",
    k: "community/member_get_member",
    heavy: "Ti invito",
    light: "nel borgo",
    slash: "2x",
    value: "vantaggio x2",
    body: "Usa il mio codice: tavolo di social dining prioritario e vantaggi per entrambi. Teatro, cena conviviale e una notte da ricordare nei borghi delle Marche.",
    items: [
      ["01", "Tavolo social dining prioritario"],
      ["02", "Posti allo spettacolo"],
      ["03", "Sketch riservato in hotel"],
      ["04", "Punti loyalty per entrambi"],
    ],
    place: "Borghi storici delle Marche",
    date: "Valido autunno 2026",
    code: "",
  },
};

export function buildLiveSim(i: Inputs, o: Outputs) {
  return {
    heavy: fmtInt(o.S_totale),
    slash: `${i.N_com} Comuni`,
    value: fmtPct(Math.min(1, o.FillRate), 0),
    body: `Leva 1 (ads ${fmtEur(i.B_ads)} + martech ${fmtEur(i.B_tech)}) genera ${fmtInt(o.S_lev1)} spettatori; Leva 2 (welfare + grant, zero ads) ${fmtInt(o.S_lev2)} spettatori e ${fmtInt(o.P_hotel_welf)} pernottamenti.`,
    items: [
      [fmtInt(o.S_lev1), "spettatori Leva 1 · ads & martech"],
      [fmtInt(o.S_lev2), "spettatori Leva 2 · welfare 2x1"],
      [fmtInt(o.P_hotel_welf), "pernottamenti certificati"],
      [fmtEur(o.CPS_ads, 2), "costo per spettatore (ads)"],
    ] as [string, string][],
  };
}

export function getDimensions(fmt: FormatKey, soc: SocialKind) {
  if (fmt === "social") return SOC[soc];
  const f = FORMATS[fmt];
  return { w: f.w ?? 900, h: f.h ?? 600, page: f.page };
}

const F = {
  h: '"Archivo Black", Archivo, "Arial Black", Arial, sans-serif',
  b: 'Jost, "Space Grotesk", Arial, sans-serif',
  m: 'ui-monospace, "Space Mono", monospace',
};

const font = (c: CanvasRenderingContext2D, w: number, s: number, f: string) => {
  c.font = `${w} ${s}px ${f}`;
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function blob(c: CanvasRenderingContext2D, x: number, y: number, r: number, R: () => number, n = 8) {
  const p: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.62 + R() * 0.55);
    p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  c.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = p[i % n];
    const b = p[(i + 1) % n];
    const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (i === 0) c.moveTo(m[0], m[1]);
    else c.quadraticCurveTo(a[0], a[1], m[0], m[1]);
  }
  c.closePath();
}

function poly(c: CanvasRenderingContext2D, pts: [number, number][]) {
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.closePath();
}

function star(c: CanvasRenderingContext2D, x: number, y: number, r: number, lw: number) {
  c.save();
  c.lineWidth = lw;
  c.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4;
    c.beginPath();
    c.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    c.stroke();
  }
  c.restore();
}

function paintMiro(c: CanvasRenderingContext2D, w: number, h: number, R: () => number) {
  const m = Math.min(w, h);
  c.fillStyle = "#f2ead6";
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    const g = c.createRadialGradient(R() * w, R() * h, 0, R() * w, R() * h, m * 0.5);
    g.addColorStop(0, "rgba(190,150,100,.10)");
    g.addColorStop(1, "rgba(190,150,100,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }
  const cols = ["#d7261e", "#1f4fbf", "#f2c014", "#1b8a4c", "#111"];
  for (let i = 0; i < 6; i++) {
    c.fillStyle = cols[i % 5];
    blob(c, R() * w, R() * h, m * (0.06 + R() * 0.12), R);
    c.fill();
  }
  c.strokeStyle = "#111";
  c.fillStyle = "#111";
  c.lineWidth = Math.max(2, m / 170);
  c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const x0 = R() * w * 0.3;
    const y0 = R() * h;
    const x3 = w * (0.7 + R() * 0.3);
    const y3 = R() * h;
    c.beginPath();
    c.moveTo(x0, y0);
    c.bezierCurveTo(R() * w, R() * h, R() * w, R() * h, x3, y3);
    c.stroke();
    [
      [x0, y0],
      [x3, y3],
    ].forEach((p) => {
      c.beginPath();
      c.arc(p[0], p[1], m / 70, 0, 7);
      c.fill();
    });
  }
  for (let i = 0; i < 6; i++) star(c, R() * w, R() * h, m * (0.015 + R() * 0.03), Math.max(1.5, m / 220));
  const mx = w * (0.15 + R() * 0.7);
  const my = h * (0.1 + R() * 0.3);
  const mr = m * 0.07;
  const off = mr * 0.9;
  const hh = Math.sqrt(mr * mr - (off * off) / 4);
  const ph = Math.atan2(hh, off / 2);
  c.fillStyle = "#111";
  c.beginPath();
  c.arc(mx, my, mr, -ph, ph, true);
  c.arc(mx + off, my, mr, Math.PI - ph, Math.PI + ph, false);
  c.closePath();
  c.fill();
  const ex = w * (0.2 + R() * 0.6);
  const ey = h * (0.3 + R() * 0.5);
  const er = m * 0.035;
  c.lineWidth = Math.max(1.5, m / 260);
  c.beginPath();
  c.ellipse(ex, ey, er * 1.6, er, 0, 0, 7);
  c.stroke();
  c.beginPath();
  c.arc(ex, ey, er * 0.45, 0, 7);
  c.fill();
  const lx = w * (0.05 + R() * 0.85);
  const ly = h * 0.5;
  c.beginPath();
  c.moveTo(lx, ly);
  c.lineTo(lx, ly + m * 0.25);
  c.moveTo(lx + m * 0.04, ly);
  c.lineTo(lx + m * 0.04, ly + m * 0.25);
  for (let k = 1; k < 6; k++) {
    c.moveTo(lx, ly + k * m * 0.042);
    c.lineTo(lx + m * 0.04, ly + k * m * 0.042);
  }
  c.stroke();
  for (let i = 0; i < 26; i++) {
    c.fillStyle = cols[Math.floor(R() * 5)];
    c.beginPath();
    c.arc(R() * w, R() * h, m * (0.004 + R() * 0.01), 0, 7);
    c.fill();
  }
}

function clipPaint(c: CanvasRenderingContext2D, pathFn: () => void, paintFn: () => void) {
  c.save();
  pathFn();
  c.clip();
  paintFn();
  c.restore();
}

function paintPicasso(c: CanvasRenderingContext2D, w: number, h: number, R: () => number) {
  const m = Math.min(w, h);
  const pal = ["#c68b59", "#2f4f6f", "#8c2f1b", "#d9a441", "#6b7b8c", "#e8dcc0", "#4a3b2a", "#a7b0a0"];
  c.fillStyle = "#e6dcc4";
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 15; i++) {
    const x = R() * w;
    const y = R() * h;
    const s = m * (0.18 + R() * 0.35);
    const n = 3 + Math.floor(R() * 3);
    const pts: [number, number][] = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 6.283 + R() * 0.8;
      pts.push([x + Math.cos(a) * s * (0.5 + R() * 0.6), y + Math.sin(a) * s * (0.5 + R() * 0.6)]);
    }
    const tex = R();
    c.globalAlpha = 0.9;
    c.fillStyle = pal[Math.floor(R() * pal.length)];
    poly(c, pts);
    c.fill();
    c.globalAlpha = 1;
    clipPaint(
      c,
      () => poly(c, pts),
      () => {
        if (tex < 0.2) {
          c.fillStyle = "rgba(20,15,10,.75)";
          for (let yy = y - s; yy < y + s; yy += 7)
            for (let xx = x - s; xx < x + s; xx += 7) {
              c.beginPath();
              c.arc(xx, yy, 1.6, 0, 7);
              c.fill();
            }
        } else if (tex < 0.38) {
          c.strokeStyle = "rgba(60,35,15,.55)";
          c.lineWidth = 1.2;
          for (let k = -s; k < s; k += 6) {
            c.beginPath();
            c.moveTo(x - s, y + k);
            c.bezierCurveTo(x - s / 3, y + k + 8, x + s / 3, y + k - 8, x + s, y + k + 3);
            c.stroke();
          }
        } else if (tex < 0.52) {
          c.fillStyle = "#efe7d3";
          c.fillRect(x - s, y - s, s * 2, s * 2);
          c.fillStyle = "#222";
          font(c, 900, m * 0.045, F.h);
          c.fillText("CORRIERE MARCHE", x - s * 0.7, y - s * 0.3);
          c.fillStyle = "rgba(40,40,40,.45)";
          for (let k = 0; k < 14; k++) c.fillRect(x - s * 0.7, y - s * 0.2 + k * 7, s * (1 + R() * 0.4), 2.2);
        } else if (tex < 0.64) {
          const d = m * 0.05;
          for (let yy = y - s, r0 = 0; yy < y + s; yy += d, r0++)
            for (let xx = x - s, k0 = 0; xx < x + s; xx += d, k0++) {
              c.fillStyle = (r0 + k0) % 2 ? "#8c2f1b" : "#2f4f6f";
              poly(c, [
                [xx, yy - d / 2],
                [xx + d / 2, yy],
                [xx, yy + d / 2],
                [xx - d / 2, yy],
              ]);
              c.fill();
            }
        }
      },
    );
    c.strokeStyle = "#1d1a17";
    c.lineWidth = Math.max(1.5, m / 300);
    poly(c, pts);
    c.stroke();
  }
  c.save();
  c.translate(w * (0.3 + R() * 0.4), h * (0.35 + R() * 0.3));
  c.rotate(-0.5 + R());
  const g = m * 0.09;
  c.fillStyle = "#b5651d";
  c.strokeStyle = "#1d1a17";
  c.lineWidth = 3;
  c.beginPath();
  c.arc(0, g * 0.9, g, 0, 7);
  c.fill();
  c.stroke();
  c.beginPath();
  c.arc(0, -g * 0.2, g * 0.72, 0, 7);
  c.fill();
  c.stroke();
  c.fillStyle = "#1d1a17";
  c.beginPath();
  c.arc(0, g * 0.55, g * 0.3, 0, 7);
  c.fill();
  c.fillRect(-g * 0.12, -g * 2.6, g * 0.24, g * 1.8);
  c.strokeStyle = "#efe7d3";
  c.lineWidth = 1;
  for (let k = -1; k <= 1; k++) {
    c.beginPath();
    c.moveTo(k * 5, -g * 2.5);
    c.lineTo(k * 5, g * 1.4);
    c.stroke();
  }
  c.restore();
  c.save();
  c.translate(w * (0.15 + R() * 0.7), h * (0.2 + R() * 0.5));
  const f = m * 0.12;
  c.strokeStyle = "#1d1a17";
  c.lineWidth = 3;
  c.fillStyle = "#e8dcc0";
  c.beginPath();
  c.moveTo(0, -f);
  c.bezierCurveTo(f * 0.9, -f, f, f * 0.2, f * 0.3, f * 0.4);
  c.lineTo(f * 0.55, f * 0.7);
  c.lineTo(0, f);
  c.closePath();
  c.fill();
  c.stroke();
  c.beginPath();
  c.ellipse(f * 0.3, -f * 0.35, f * 0.22, f * 0.1, -0.2, 0, 7);
  c.stroke();
  c.fillStyle = "#1d1a17";
  c.beginPath();
  c.arc(f * 0.3, -f * 0.35, f * 0.06, 0, 7);
  c.fill();
  c.restore();
}

function paintRenoir(c: CanvasRenderingContext2D, w: number, h: number, R: () => number) {
  const m = Math.min(w, h);
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#cfe0e0");
  g.addColorStop(0.45, "#f6dcc0");
  g.addColorStop(1, "#efc3b0");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = R() * w;
    const y = R() * h * 0.45;
    const r = m * (0.04 + R() * 0.09);
    const rg = c.createRadialGradient(x, y, 0, x, y, r);
    const col = R() < 0.6 ? "90,140,110" : "60,120,125";
    rg.addColorStop(0, `rgba(${col},.32)`);
    rg.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = rg;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.strokeStyle = "rgba(80,60,40,.5)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(0, h * 0.2);
  c.quadraticCurveTo(w / 2, h * 0.32, w, h * 0.18);
  c.stroke();
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const x = t * w;
    const y = h * 0.2 + Math.sin(t * Math.PI) * h * 0.09;
    const rg = c.createRadialGradient(x, y, 0, x, y, m * 0.06);
    rg.addColorStop(0, "rgba(255,240,180,.95)");
    rg.addColorStop(0.25, "rgba(255,200,120,.55)");
    rg.addColorStop(1, "rgba(255,200,120,0)");
    c.fillStyle = rg;
    c.fillRect(x - m * 0.06, y - m * 0.06, m * 0.12, m * 0.12);
  }
  for (let i = 0; i < 4; i++) {
    const x = w * (0.12 + i * 0.26 + R() * 0.05);
    const y = h * (0.68 + R() * 0.12);
    const tw = m * 0.2;
    c.fillStyle = "rgba(255,255,250,.9)";
    c.beginPath();
    c.ellipse(x, y, tw, tw * 0.3, 0, 0, 7);
    c.fill();
    c.fillStyle = "rgba(120,150,200,.25)";
    c.beginPath();
    c.ellipse(x, y + tw * 0.12, tw * 0.9, tw * 0.16, 0, 0, Math.PI);
    c.fill();
    for (let k = 0; k < 3; k++) {
      const fx = x + (k - 1) * tw * 0.7;
      const fy = y - tw * 0.45;
      const sk = ["#f2c9a8", "#e8b48f", "#f5d3b6"][k];
      c.fillStyle = ["#2f4a7a", "#c4574a", "#3f6e5a", "#8a6fb8"][(i + k) % 4];
      c.beginPath();
      c.ellipse(fx, fy + tw * 0.32, tw * 0.16, tw * 0.3, 0, 0, 7);
      c.fill();
      c.fillStyle = sk;
      c.beginPath();
      c.arc(fx, fy, tw * 0.1, 0, 7);
      c.fill();
      if ((i + k) % 2) {
        c.fillStyle = "rgba(230,200,120,.95)";
        c.beginPath();
        c.ellipse(fx, fy - tw * 0.08, tw * 0.17, tw * 0.05, 0, 0, 7);
        c.fill();
      }
    }
  }
  const pal = [
    "rgba(255,236,170,.35)",
    "rgba(240,140,110,.25)",
    "rgba(230,120,160,.22)",
    "rgba(150,200,170,.28)",
    "rgba(160,140,210,.22)",
    "rgba(255,255,255,.45)",
  ];
  c.lineCap = "round";
  for (let i = 0; i < 700; i++) {
    const x = R() * w;
    const y = R() * h;
    const l = m * (0.01 + R() * 0.025);
    const a = -0.7 + R() * 0.5;
    c.strokeStyle = pal[Math.floor(R() * pal.length)];
    c.lineWidth = m * (0.004 + R() * 0.008);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    c.stroke();
  }
}

function paintBruegel(c: CanvasRenderingContext2D, w: number, h: number, R: () => number) {
  const m = Math.min(w, h);
  const g = c.createLinearGradient(0, 0, 0, h * 0.5);
  g.addColorStop(0, "#b9c3b0");
  g.addColorStop(1, "#ebe2c8");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "#2a2016";
  c.lineWidth = 1.2;
  for (let i = 0; i < 14; i++) {
    const x = R() * w;
    const y = R() * h * 0.3;
    const s = m * (0.008 + R() * 0.01);
    c.beginPath();
    c.moveTo(x - s, y - s * 0.5);
    c.quadraticCurveTo(x - s * 0.4, y - s, x, y);
    c.quadraticCurveTo(x + s * 0.4, y - s, x + s, y - s * 0.5);
    c.stroke();
  }
  c.fillStyle = "#9aa7a6";
  c.beginPath();
  c.moveTo(0, h * 0.42);
  for (let x = 0; x <= w; x += w / 10) c.lineTo(x, h * (0.3 + R() * 0.1));
  c.lineTo(w, h * 0.5);
  c.lineTo(0, h * 0.5);
  c.fill();
  const bands = ["#8d8f5a", "#6f7a43", "#a08a52", "#5b6b3a"];
  bands.forEach((col, bi) => {
    const y0 = h * (0.42 + bi * 0.13);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, y0 + R() * 20);
    c.bezierCurveTo(w * 0.3, y0 - h * 0.06, w * 0.6, y0 + h * 0.06, w, y0 - R() * 20);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.fill();
    for (let k = 0; k < 9; k++) {
      const px = R() * w;
      const py = y0 + h * 0.03 + R() * h * 0.08;
      const pw = w * (0.06 + R() * 0.1);
      c.fillStyle = ["#b7a065", "#7f8b4c", "#c9b27a", "#6d5c3a"][Math.floor(R() * 4)];
      poly(c, [
        [px, py],
        [px + pw, py - 6],
        [px + pw * 1.1, py + h * 0.03],
        [px + 6, py + h * 0.035],
      ]);
      c.fill();
      c.strokeStyle = "rgba(42,32,22,.3)";
      c.lineWidth = 0.8;
      for (let f = 0; f < 5; f++) {
        c.beginPath();
        c.moveTo(px + 4, py + f * 4 + 3);
        c.lineTo(px + pw, py + f * 4 - 2);
        c.stroke();
      }
    }
  });
  const vx = w * (0.35 + R() * 0.3);
  const vy = h * 0.56;
  for (let i = 0; i < 16; i++) {
    const hx = vx + (R() - 0.5) * w * 0.4;
    const hy = vy + (R() - 0.3) * h * 0.1;
    const hw = m * (0.025 + R() * 0.02);
    c.fillStyle = "#e3d6b8";
    c.fillRect(hx, hy, hw, hw * 0.8);
    c.fillStyle = R() < 0.6 ? "#9e3b22" : "#5a4632";
    poly(c, [
      [hx - 2, hy],
      [hx + hw / 2, hy - hw * 0.7],
      [hx + hw + 2, hy],
    ]);
    c.fill();
    c.strokeStyle = "#2a2016";
    c.lineWidth = 0.8;
    c.strokeRect(hx, hy, hw, hw * 0.8);
  }
  c.fillStyle = "#d9cfb5";
  c.fillRect(vx, vy - m * 0.1, m * 0.035, m * 0.14);
  c.fillStyle = "#3d4a5a";
  poly(c, [
    [vx - 3, vy - m * 0.1],
    [vx + m * 0.0175, vy - m * 0.2],
    [vx + m * 0.035 + 3, vy - m * 0.1],
  ]);
  c.fill();
  c.strokeStyle = "#2a2016";
  c.lineCap = "round";
  const tree = (x: number, y: number, l: number, a: number, d: number) => {
    if (d === 0) return;
    const x2 = x + Math.cos(a) * l;
    const y2 = y + Math.sin(a) * l;
    c.lineWidth = d * 0.9;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.stroke();
    tree(x2, y2, l * 0.72, a - 0.4 - R() * 0.2, d - 1);
    tree(x2, y2, l * 0.72, a + 0.35 + R() * 0.2, d - 1);
  };
  tree(w * 0.08, h, m * 0.16, -Math.PI / 2, 6);
  tree(w * 0.9, h, m * 0.12, -Math.PI / 2 + 0.1, 5);
  for (let i = 0; i < 80; i++) {
    const x = R() * w;
    const y = h * (0.78 + R() * 0.2);
    const s = m * (0.006 + R() * 0.004);
    c.fillStyle = ["#9e3b22", "#efe7d3", "#1d1a17", "#c9a35b", "#3d4a5a"][Math.floor(R() * 5)];
    c.fillRect(x - s, y - s * 2.6, s * 2, s * 3);
    c.fillStyle = "#e8c9a0";
    c.beginPath();
    c.arc(x, y - s * 3.2, s * 0.8, 0, 7);
    c.fill();
  }
  const v = c.createRadialGradient(w / 2, h / 2, m * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
  v.addColorStop(0, "rgba(60,40,20,0)");
  v.addColorStop(1, "rgba(60,40,20,.35)");
  c.fillStyle = v;
  c.fillRect(0, 0, w, h);
}

const PAINT: Record<StyleKey, (c: CanvasRenderingContext2D, w: number, h: number, R: () => number) => void> = {
  miro: paintMiro,
  picasso: paintPicasso,
  renoir: paintRenoir,
  bruegel: paintBruegel,
};

function art(c: CanvasRenderingContext2D, sty: StyleKey, x: number, y: number, w: number, h: number, seed: number) {
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  PAINT[sty](c, w, h, rng(seed));
  c.restore();
}

function grain(c: CanvasRenderingContext2D, w: number, h: number, R: () => number, a = 0.05) {
  c.fillStyle = `rgba(0,0,0,${a})`;
  for (let i = 0; i < (w * h) / 90; i++) c.fillRect(R() * w, R() * h, 1, 1);
}

function cutPts(x: number, y: number, w: number, h: number, R: () => number, j = 0.06): [number, number][] {
  return [
    [x + w * R() * j, y + h * R() * j],
    [x + w * (0.5 + R() * 0.2), y],
    [x + w - w * R() * j, y + h * R() * j * 2],
    [x + w, y + h * (0.5 + R() * 0.2)],
    [x + w - w * R() * j, y + h - h * R() * j],
    [x + w * (0.4 + R() * 0.2), y + h],
    [x + w * R() * j, y + h - h * R() * j * 2],
    [x, y + h * (0.4 + R() * 0.2)],
  ];
}

function panel(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  R: () => number,
  o: { j?: number; fill?: string; line?: boolean } = {},
) {
  const p = cutPts(x, y, w, h, R, o.j || 0.025);
  c.save();
  c.shadowColor = "rgba(0,0,0,.22)";
  c.shadowBlur = 14;
  c.shadowOffsetY = 5;
  c.fillStyle = o.fill || "#fbfaf6";
  poly(c, p);
  c.fill();
  c.restore();
  if (o.line !== false) {
    c.strokeStyle = "#111";
    c.lineWidth = 1.2;
    poly(
      c,
      p.map((q) => [q[0] + (R() - 0.5) * 10, q[1] + (R() - 0.5) * 10]),
    );
    c.stroke();
  }
  return p;
}

function tape(c: CanvasRenderingContext2D, x: number, y: number, l: number, a: number) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  const t = 26;
  const z: [number, number][] = [];
  for (let i = 0; i <= 8; i++) z.push([-l / 2 + (i % 2 ? 4 : 0), -t / 2 + (i * t) / 8]);
  for (let i = 8; i >= 0; i--) z.push([l / 2 - (i % 2 ? 4 : 0), -t / 2 + (i * t) / 8]);
  c.fillStyle = "rgba(255,255,255,.55)";
  poly(c, z);
  c.fill();
  c.strokeStyle = "rgba(0,0,0,.08)";
  c.stroke();
  c.strokeStyle = "rgba(120,120,120,.18)";
  c.lineWidth = 1;
  for (let i = -l / 2 + 12; i < l / 2; i += 17) {
    c.beginPath();
    c.moveTo(i, -t / 2);
    c.lineTo(i + 5, t / 2);
    c.stroke();
  }
  c.restore();
}

function brush(c: CanvasRenderingContext2D, x: number, y: number, l: number, th: number, a: number, col: string, R: () => number) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.globalCompositeOperation = "multiply";
  c.strokeStyle = col;
  c.lineCap = "round";
  for (let i = 0; i < th / 1.6; i++) {
    const yy = -th / 2 + i * 1.6 + (R() - 0.5) * 2;
    c.globalAlpha = 0.45 + R() * 0.5;
    c.lineWidth = 1.2 + R() * 2.4;
    const s = -l / 2 + R() * l * 0.08;
    const e = l / 2 - R() * l * 0.12;
    c.beginPath();
    c.moveTo(s, yy);
    c.bezierCurveTo(s + l * 0.3, yy + (R() - 0.5) * 6, e - l * 0.3, yy + (R() - 0.5) * 6, e, yy + (R() - 0.5) * 4);
    c.stroke();
  }
  c.restore();
}

function stip(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, R: () => number, dir = "v", shape = "rect") {
  c.save();
  c.beginPath();
  if (shape === "circle") c.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, 7);
  else c.rect(x, y, w, h);
  c.clip();
  c.fillStyle = "#0d0d0d";
  const n = w * h * 0.5;
  for (let i = 0; i < n; i++) {
    const px = R();
    const py = R();
    const t = dir === "v" ? py : dir === "h" ? px : (px + py) / 2;
    if (R() > t * 1.05) c.fillRect(x + px * w, y + py * h, 1.3, 1.3);
  }
  c.restore();
}

function slashBar(c: CanvasRenderingContext2D, x: number, y: number, s: number, hgt: number) {
  c.fillStyle = "#0d0d0d";
  poly(c, [
    [x + s * 0.55, y],
    [x + s * 0.9, y],
    [x + s * 0.35, y + hgt],
    [x, y + hgt],
  ]);
  c.fill();
}

function drawTitle(c: CanvasRenderingContext2D, x: number, y: number, maxW: number, ct: StudioContent, s0: number, col = "#0d0d0d") {
  let s = s0;
  const m = () => {
    font(c, 900, s, F.h);
    const a = c.measureText(ct.heavy).width;
    font(c, 300, s, F.h);
    const b = c.measureText(ct.light).width;
    font(c, 900, s, F.h);
    const d = ct.slash ? c.measureText(ct.slash).width : 0;
    return { a, b, d, tot: Math.max(a, b) + (ct.slash ? s * 0.95 + d : 0) };
  };
  let mm = m();
  while (mm.tot > maxW && s > 12) {
    s -= 1;
    mm = m();
  }
  c.fillStyle = col;
  c.textBaseline = "alphabetic";
  font(c, 900, s, F.h);
  c.fillText(ct.heavy, x, y + s * 0.82);
  font(c, 300, s, F.h);
  c.fillText(ct.light, x, y + s * 1.68);
  if (ct.slash) {
    const sx = x + Math.max(mm.a, mm.b) + s * 0.08;
    slashBar(c, sx, y - s * 0.05, s * 0.78, s * 1.95);
    font(c, 900, s, F.h);
    c.fillText(ct.slash, sx + s * 0.82, y + s * 1.68);
  }
  return { s, h: s * 1.95 };
}

function wrap(c: CanvasRenderingContext2D, t: string, maxW: number) {
  const ws = (t || "").split(/\s+/);
  const L: string[] = [];
  let line = "";
  ws.forEach((wd) => {
    const tt = line ? line + " " + wd : wd;
    if (c.measureText(tt).width > maxW && line) {
      L.push(line);
      line = wd;
    } else line = tt;
  });
  if (line) L.push(line);
  return L;
}

function para(
  c: CanvasRenderingContext2D,
  t: string,
  x: number,
  y: number,
  maxW: number,
  s: number,
  lh: number,
  w = 400,
  f = F.b,
  align: CanvasTextAlign = "left",
  maxL = 9,
) {
  font(c, w, s, f);
  c.textAlign = align;
  const L = wrap(c, t, maxW).slice(0, maxL);
  L.forEach((l, i) => c.fillText(l, x, y + i * lh));
  c.textAlign = "left";
  return L.length * lh;
}

function qrCode(c: CanvasRenderingContext2D, x: number, y: number, sz: number, data: string) {
  c.fillStyle = "#fff";
  c.fillRect(x - 5, y - 5, sz + 10, sz + 10);
  try {
    const qr = QRCode.create(data || "ESV-2026", { errorCorrectionLevel: "M" });
    const n = qr.modules.size;
    const st = sz / n;
    c.fillStyle = "#0d0d0d";
    for (let r = 0; r < n; r++) {
      for (let k = 0; k < n; k++) {
        if (qr.modules.get(r, k)) {
          c.fillRect(x + k * st, y + r * st, Math.ceil(st), Math.ceil(st));
        }
      }
    }
  } catch {
    c.fillStyle = "#0d0d0d";
    c.fillRect(x, y, sz, sz);
  }
}

function mono(
  c: CanvasRenderingContext2D,
  t: string,
  x: number,
  y: number,
  s = 11,
  w = 400,
  col = "#0d0d0d",
  al: CanvasTextAlign = "left",
) {
  font(c, w, s, F.m);
  c.fillStyle = col;
  c.textAlign = al;
  c.fillText(t, x, y);
  c.textAlign = "left";
}

function stamp(c: CanvasRenderingContext2D, x: number, y: number, r: number, t1: string, t2: string, col: string) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.2);
  c.fillStyle = col;
  c.beginPath();
  c.arc(0, 0, r, 0, 7);
  c.fill();
  c.strokeStyle = "#fbfaf6";
  c.lineWidth = 4;
  c.beginPath();
  c.arc(0, 0, r + 3, 0, 7);
  c.stroke();
  c.fillStyle = "#fff";
  c.textAlign = "center";
  font(c, 900, r * 0.42, F.h);
  c.fillText(t1, 0, r * 0.12, r * 1.7);
  font(c, 500, r * 0.17, F.b);
  c.fillText(t2, 0, r * 0.45, r * 1.6);
  c.restore();
  c.textAlign = "left";
}

function drawItems(
  c: CanvasRenderingContext2D,
  list: [string, string][],
  x: number,
  y: number,
  w: number,
  s: number,
  gap: number,
  acc: string,
) {
  list.slice(0, 4).forEach((it, i) => {
    const yy = y + i * gap;
    font(c, 200, s * 1.6, F.h);
    c.fillStyle = "#0d0d0d";
    c.fillText(i + 1 + ".", x, yy + s * 1.2);
    font(c, 800, s * 1.05, F.h);
    c.fillStyle = acc;
    c.fillText(it[0], x + s * 2.4, yy + s * 0.5, w - s * 2.4);
    font(c, 400, s * 0.85, F.b);
    c.fillStyle = "#0d0d0d";
    c.fillText(it[1], x + s * 2.4, yy + s * 1.65, w - s * 2.4);
  });
}

export interface RenderParams {
  fmt: FormatKey;
  sty: StyleKey;
  soc: SocialKind;
  side: DepliantSide;
  seed: number;
  ct: StudioContent;
  simOut: Outputs;
}

function fCartolina(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) {
  const { ct, sty, seed } = p;
  const A = STY[sty].acc;
  art(c, sty, 0, 0, W, H, seed);
  c.strokeStyle = "#fbfaf6";
  c.lineWidth = 28;
  c.strokeRect(0, 0, W, H);
  stip(c, 470, 300, 150, 220, R, "v");
  panel(c, 40, 250, 470, 310, R);
  tape(c, 130, 255, 120, -0.18);
  tape(c, 470, 520, 110, 0.5);
  mono(c, ct.k, 68, 292, 11);
  drawTitle(c, 66, 306, 420, ct, 58);
  c.fillStyle = "#0d0d0d";
  para(c, ct.body, 68, 448, 410, 13.5, 18, 400, F.b, "left", 4);
  mono(c, (ct.place + " · " + ct.date).toUpperCase(), 68, 540, 10, 700);
  c.save();
  c.translate(W - 190, 40);
  c.rotate(0.04);
  c.fillStyle = "#fbfaf6";
  c.fillRect(-8, -8, 156, 186);
  art(c, sty, 0, 0, 140, 170, seed + 9);
  c.fillStyle = "#fbfaf6";
  for (let i = 0; i <= 14; i++) {
    [
      [i * 10, -8],
      [i * 10, 178],
    ].forEach((pt) => {
      c.beginPath();
      c.arc(pt[0], pt[1], 4, 0, 7);
      c.fill();
    });
  }
  for (let i = 0; i <= 17; i++) {
    [
      [-8, i * 10],
      [148, i * 10],
    ].forEach((pt) => {
      c.beginPath();
      c.arc(pt[0], pt[1], 4, 0, 7);
      c.fill();
    });
  }
  c.fillStyle = "rgba(251,250,246,.88)";
  c.fillRect(0, 128, 140, 42);
  font(c, 900, 22, F.h);
  c.fillStyle = A[0];
  c.fillText(ct.value || "1/10", 8, 156, 124);
  c.restore();
  c.save();
  c.strokeStyle = "rgba(13,13,13,.7)";
  c.lineWidth = 2;
  c.beginPath();
  c.arc(W - 220, 200, 46, 0, 7);
  c.stroke();
  c.beginPath();
  c.arc(W - 220, 200, 36, 0, 7);
  c.stroke();
  for (let k = 0; k < 4; k++) {
    c.beginPath();
    for (let x = 0; x <= 170; x += 5) c.lineTo(W - 175 + x, 180 + k * 12 + Math.sin(x / 9) * 4);
    c.stroke();
  }
  c.restore();
  mono(c, "MARCHE · 2026", W - 220, 204, 9, 700, "#0d0d0d", "center");
  const it = ct.items.slice(0, 4);
  if (it.length) {
    panel(c, 560, 300, 300, 250, R);
    drawItems(c, it, 584, 326, 260, 15, 54, A[0]);
  }
  brush(c, 300, 238, 300, 26, -0.06, A[1], R);
  font(c, 300, 18, F.b);
  c.fillStyle = "#0d0d0d";
  c.fillText("1.", 28, 240);
}

function fVoucher(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, _R: () => number) {
  const { ct, sty, seed } = p;
  const A = STY[sty].acc;
  art(c, sty, 0, 0, W, H, seed);
  const x0 = 330;
  const sx = W - 230;
  c.save();
  c.fillStyle = "#fbfaf6";
  c.beginPath();
  c.moveTo(x0, 22);
  c.lineTo(sx - 16, 22);
  c.arc(sx, 22, 16, Math.PI, 0, false);
  c.lineTo(W - 22, 22);
  c.lineTo(W - 22, H - 22);
  c.lineTo(sx + 16, H - 22);
  c.arc(sx, H - 22, 16, 0, Math.PI, true);
  c.lineTo(x0, H - 22);
  c.closePath();
  c.shadowColor = "rgba(0,0,0,.25)";
  c.shadowBlur = 16;
  c.fill();
  c.restore();
  c.strokeStyle = "#0d0d0d";
  c.setLineDash([6, 6]);
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(sx, 44);
  c.lineTo(sx, H - 44);
  c.stroke();
  c.setLineDash([]);
  stamp(c, 170, H / 2, 86, ct.value || "2x1", "matching grant", A[0]);
  tape(c, x0 + 4, 40, 120, -0.5);
  mono(c, "VOUCHER · " + ct.k, x0 + 30, 62, 10.5, 700);
  drawTitle(c, x0 + 28, 76, sx - x0 - 60, ct, 44);
  c.fillStyle = "#0d0d0d";
  para(c, ct.body, x0 + 30, 196, sx - x0 - 60, 12.5, 17, 400, F.b, "left", 3);
  ct.items.slice(0, 4).forEach((it, i) => {
    const xx = x0 + 30 + (i % 2) * ((sx - x0 - 60) / 2);
    const yy = 270 + Math.floor(i / 2) * 50;
    font(c, 900, 20, F.h);
    c.fillStyle = A[i % 2 ? 1 : 0];
    c.fillText(it[0], xx, yy, 170);
    font(c, 400, 11.5, F.b);
    c.fillStyle = "#0d0d0d";
    c.fillText(it[1], xx, yy + 17, 190);
  });
  mono(c, (ct.place + " · " + ct.date).toUpperCase(), x0 + 30, H - 40, 9.5, 700);
  mono(c, "N° " + ct.code, sx + 22, 66, 12, 700);
  qrCode(c, sx + 50, 92, 110, ct.qrUrl || ct.code);
  mono(c, "codice di riscatto", sx + 22, 232, 9);
  mono(c, "valido 1 camera · 2 persone", sx + 22, 248, 9);
  for (let i = 0; i < 34; i++) {
    c.fillStyle = "#0d0d0d";
    c.fillRect(sx + 22 + i * 5.3, H - 92, ((i * 7) % 3) + 1, 44);
  }
}

function fDepliant(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) {
  const { ct, sty, side, seed, simOut } = p;
  const A = STY[sty].acc;
  const pw = W / 3;
  c.fillStyle = "#efeee9";
  c.fillRect(0, 0, W, H);
  grain(c, W, H, R, 0.05);
  if (side === "esterno") {
    art(c, sty, pw * 2, 0, pw, H, seed);
    panel(c, pw * 2 + 36, H - 330, pw - 72, 270, R);
    tape(c, pw * 2 + pw / 2, H - 330, 120, -0.08);
    mono(c, ct.k, pw * 2 + 60, H - 290, 10);
    drawTitle(c, pw * 2 + 58, H - 276, pw - 120, ct, 52);
    mono(c, "REGIONE MARCHE · MARCHE/ESV", pw * 2 + 60, H - 84, 9.5, 700);
    art(c, sty, pw + 30, 30, pw - 60, 160, seed + 3);
    mono(c, "RETRO · CONTATTI E GOVERNANCE", pw + 30, 230, 10, 700);
    font(c, 900, 30, F.h);
    c.fillStyle = "#0d0d0d";
    c.fillText("Pay-for-Outcome", pw + 30, 272, pw - 60);
    [
      ["€1.000", "Regione · per spettacolo (da €10.000)"],
      ["€1.100", "Regione · per PMI digitalizzata (da €11.000)"],
      ["€3.000", "Comune · a outcome, invariato"],
    ].forEach((r, i) => {
      font(c, 900, 26, F.h);
      c.fillStyle = A[i % 2];
      c.fillText(r[0], pw + 30, 330 + i * 64);
      font(c, 400, 13, F.b);
      c.fillStyle = "#0d0d0d";
      c.fillText(r[1], pw + 30, 350 + i * 64, pw - 60);
    });
    qrCode(c, pw + 30, H - 210, 120, ct.qrUrl || ct.code);
    mono(c, ct.code, pw + 170, H - 190, 12, 700);
    mono(c, ct.place, pw + 170, H - 170, 10);
    mono(c, ct.date, pw + 170, H - 154, 10);
    mono(c, "ANTA INTERNA · PERCHÉ", 30, 60, 10, 700);
    font(c, 900, 34, F.h);
    c.fillStyle = "#0d0d0d";
    c.fillText("Cost Disease", 30, 104, pw - 60);
    font(c, 300, 34, F.h);
    c.fillText("Baumol 1966", 30, 140, pw - 60);
    para(
      c,
      "Lo spettacolo dal vivo, concepito come prodotto isolato, non genera pernottamenti: il pubblico resta entro 50 km e rientra a casa. Il costo per poltrona cresce o richiede sussidi crescenti.",
      30,
      190,
      pw - 60,
      14,
      20,
      400,
      F.b,
      "left",
      8,
    );
    stip(c, 40, H - 300, 200, 200, R, "d", "circle");
    stamp(c, pw / 2 + 40, H - 190, 74, "50 km", "isocrona del pubblico", A[0]);
    brush(c, pw / 2, H - 70, pw - 80, 24, -0.05, A[1], R);
  } else {
    for (let i = 0; i < 3; i++) art(c, sty, i * pw + 24, 24, pw - 48, 120, seed + 20 + i);
    mono(c, "01 · " + ct.k, 30, 186, 10, 700);
    drawTitle(c, 30, 200, pw - 60, ct, 40);
    drawItems(c, ct.items, 30, 320, pw - 60, 17, 92, A[0]);
    mono(c, "02 · LA SEQUENZA 24–36H", pw + 30, 186, 10, 700);
    c.fillStyle = "#0d0d0d";
    para(c, ct.body, pw + 30, 220, pw - 60, 14.5, 21, 400, F.b, "left", 6);
    [
      ["19:00", "Aperitivo-cena · social dining"],
      ["21:15", "Spettacolo · core event"],
      ["23:00", "Sketch in hotel"],
      ["09:30", "Team building day-after"],
    ].forEach((r, i) => {
      const yy = 380 + i * 86;
      c.fillStyle = A[i % 4];
      c.fillRect(pw + 30, yy, 8, 60);
      font(c, 900, 28, F.h);
      c.fillStyle = "#0d0d0d";
      c.fillText(r[0], pw + 50, yy + 30);
      font(c, 400, 13, F.b);
      c.fillText(r[1], pw + 50, yy + 50, pw - 90);
    });
    mono(c, "03 · NUMERI CHIAVE (SIMULATORI)", pw * 2 + 30, 186, 10, 700);
    [
      [fmtInt(simOut.S_totale), "spettatori totali (Leva 1 + Leva 2)"],
      [fmtInt(simOut.P_hotel_welf), "pernottamenti certificati"],
      [fmtEur(simOut.CPS_ads, 2), "costo per spettatore (ads)"],
      [fmtPct(simOut.Diff_Spesa_Pubblica_pct, 1), "costo pubblico per outcome"],
    ].forEach((r, i) => {
      const yy = 240 + i * 120;
      font(c, 900, 46, F.h);
      c.fillStyle = i === 3 ? A[0] : "#0d0d0d";
      c.fillText(r[0], pw * 2 + 30, yy, pw - 60);
      font(c, 400, 13, F.b);
      c.fillStyle = "#0d0d0d";
      c.fillText(r[1], pw * 2 + 30, yy + 24, pw - 60);
    });
    brush(c, pw * 2 + pw / 2, H - 70, pw - 80, 22, -0.04, A[1], R);
  }
  c.strokeStyle = "rgba(13,13,13,.55)";
  c.setLineDash([5, 6]);
  c.lineWidth = 1;
  [pw, pw * 2].forEach((x) => {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, H);
    c.stroke();
  });
  c.setLineDash([]);
}

function fPoster(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) {
  const { ct, sty, seed } = p;
  const A = STY[sty].acc;
  c.fillStyle = "#e6e5e1";
  c.fillRect(0, 0, W, H);
  grain(c, W, H, R, 0.07);
  const top = 34;
  const r1 = 290;
  const mid = r1 + 330;
  const bot = H - 34;
  const cw = W / 3;
  c.strokeStyle = "#0d0d0d";
  c.lineWidth = 1.5;
  [r1, mid].forEach((y) => {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  });
  [cw, cw * 2].forEach((x) => {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, r1);
    c.moveTo(x, mid);
    c.lineTo(x, H);
    c.stroke();
  });
  const cells: [number, number, number][] = [
    [0, top, r1],
    [1, top, r1],
    [2, top, r1],
    [0, mid, bot],
    [1, mid, bot],
    [2, mid, bot],
  ];
  cells.forEach(([k, y0, y1], i) => {
    const x = k * cw + 24 + R() * 14;
    const y = y0 + 22 + R() * 10;
    const w = cw - 56;
    const h = y1 - y0 - 50;
    if (i % 2) stip(c, x + w * 0.45, y - 10, w * 0.6, h * 0.55, R, "d", i % 3 ? "rect" : "circle");
    const pts = cutPts(x, y, w, h, R, 0.08);
    c.save();
    poly(c, pts);
    c.clip();
    PAINT[sty](c, W, H, rng(seed + i * 13));
    c.restore();
    c.strokeStyle = "#111";
    c.lineWidth = 1.2;
    poly(
      c,
      pts.map((q) => [q[0] + (R() - 0.5) * 12, q[1] + (R() - 0.5) * 12]),
    );
    c.stroke();
    brush(c, x + w / 2, y + h * (0.55 + R() * 0.25), w * 0.9, 34, -0.15 + R() * 0.3, A[i % 4], R);
    tape(c, x + w * (0.3 + R() * 0.4), y, 90, -0.4 + R() * 0.8);
    font(c, 300, 15, F.b);
    c.fillStyle = "#0d0d0d";
    c.fillText(i + 1 + ".", k * cw + 10, y1 - 10);
  });
  font(c, 600, 18, F.h);
  c.fillStyle = "#0d0d0d";
  c.fillText("▰ marche/esv", 60, r1 + 52);
  drawTitle(c, 60, r1 + 66, W - 120, ct, 84);
  mono(c, ct.k, 64, r1 + 66 + 172, 11);
  c.fillStyle = "#0d0d0d";
  para(c, ct.body, W - 60, r1 + 270, 300, 13, 17, 400, F.b, "right", 4);
  font(c, 300, 11, F.b);
  c.textAlign = "center";
  const strip =
    "REGIONE MARCHE · MARCHESTORIE 2021–2026 · EXTENDED SHARED VALUE · PAY-FOR-OUTCOME · " +
    (ct.place || "").toUpperCase();
  c.fillText(strip, W / 2, 22, W - 40);
  c.fillText(strip, W / 2, H - 12, W - 40);
  c.textAlign = "left";
}

function fInvito(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) {
  const { ct, sty, seed } = p;
  const A = STY[sty].acc;
  c.fillStyle = "#e6e5e1";
  c.fillRect(0, 0, W, H);
  grain(c, W, H, R, 0.06);
  const pts = cutPts(40, 40, W - 80, 470, R, 0.05);
  stip(c, W - 260, 380, 220, 200, R, "v");
  c.save();
  poly(c, pts);
  c.clip();
  PAINT[sty](c, W, 560, rng(seed));
  c.restore();
  c.strokeStyle = "#111";
  c.lineWidth = 1.2;
  poly(
    c,
    pts.map((q) => [q[0] + (R() - 0.5) * 12, q[1] + (R() - 0.5) * 12]),
  );
  c.stroke();
  tape(c, 140, 44, 140, -0.2);
  tape(c, W - 140, 60, 130, 0.35);
  brush(c, W / 2, 500, W * 0.7, 40, -0.06, A[0], R);
  mono(c, "INVITO · " + ct.k, 52, 572, 11, 700);
  drawTitle(c, 50, 588, W - 300, ct, 62);
  font(c, 300, 20, F.b);
  c.fillStyle = "#0d0d0d";
  c.fillText("Da: ", 52, 760);
  font(c, 700, 20, F.b);
  c.fillText(ct.from || "—", 92, 760, 250);
  font(c, 300, 20, F.b);
  c.fillText("Per: ", 52, 790);
  font(c, 700, 20, F.b);
  c.fillText(ct.to || "—", 100, 790, 300);
  c.fillStyle = "#0d0d0d";
  para(c, ct.body, 52, 830, 420, 13.5, 19, 400, F.b, "left", 4);
  stamp(c, W - 150, 690, 92, ct.value || "2x", "vantaggio per entrambi", A[1]);
  c.strokeStyle = "#0d0d0d";
  c.setLineDash([6, 6]);
  c.beginPath();
  c.moveTo(500, 790);
  c.lineTo(W - 40, 790);
  c.stroke();
  c.setLineDash([]);
  mono(c, "CODICE INVITO", 520, 820, 10, 700);
  font(c, 900, 30, F.h);
  c.fillStyle = A[0];
  c.fillText(ct.code, 520, 856, 200);
  qrCode(c, W - 150, 810, 100, ct.qrUrl || ct.code);
  mono(c, (ct.place + " · " + ct.date).toUpperCase(), 52, H - 30, 9.5, 700);
  font(c, 300, 18, F.b);
  c.fillStyle = "#0d0d0d";
  c.fillText("1.", W - 70, 560);
}

function fSocial(c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) {
  const { ct, sty, soc, seed } = p;
  const A = STY[sty].acc;
  const tags = "#ExtendedSharedValue #MArCHESTORIE #BorghiMarche";
  if (soc === "post") {
    art(c, sty, 0, 0, W, H, seed);
    panel(c, 30, H - 290, W - 60, 250, R);
    tape(c, 120, H - 290, 120, -0.15);
    mono(c, ct.k, 56, H - 252, 10);
    drawTitle(c, 54, H - 240, W - 220, ct, 54);
    c.fillStyle = "#0d0d0d";
    para(c, ct.body, 56, H - 110, W - 230, 12, 16, 400, F.b, "left", 3);
    mono(c, tags, 56, H - 56, 9.5, 700);
    stamp(c, W - 100, H - 170, 62, ct.value || "24h", ct.place.split(" ·")[0], A[0]);
  } else if (soc === "story") {
    const pts = cutPts(24, 60, W - 48, 470, R, 0.05);
    c.fillStyle = "#e6e5e1";
    c.fillRect(0, 0, W, H);
    grain(c, W, H, R, 0.06);
    c.save();
    poly(c, pts);
    c.clip();
    PAINT[sty](c, W, 560, rng(seed));
    c.restore();
    c.strokeStyle = "#111";
    poly(
      c,
      pts.map((q) => [q[0] + (R() - 0.5) * 10, q[1] + (R() - 0.5) * 10]),
    );
    c.stroke();
    tape(c, W / 2, 64, 140, -0.1);
    brush(c, W / 2, 520, W * 0.8, 36, -0.08, A[0], R);
    mono(c, ct.k, 30, 590, 10);
    drawTitle(c, 28, 604, W - 56, ct, 64);
    drawItems(c, ct.items, 30, 760, W - 60, 13, 40, A[1]);
    font(c, 800, 16, F.h);
    c.fillStyle = "#0d0d0d";
    c.textAlign = "center";
    c.fillText("↑ link in bio · " + ct.code, W / 2, H - 30);
    c.textAlign = "left";
  } else {
    art(c, sty, W * 0.52, 0, W * 0.48, H, seed);
    c.fillStyle = "#e6e5e1";
    c.fillRect(0, 0, W * 0.52, H);
    grain(c, W * 0.52, H, R, 0.06);
    c.strokeStyle = "#0d0d0d";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(W * 0.52, 0);
    c.lineTo(W * 0.52, H);
    c.stroke();
    mono(c, ct.k, 24, 40, 9);
    drawTitle(c, 22, 54, W * 0.46, ct, 46);
    c.fillStyle = "#0d0d0d";
    para(c, ct.body, 24, 200, W * 0.45, 10.5, 14, 400, F.b, "left", 4);
    mono(c, tags, 24, H - 20, 8, 700);
    tape(c, W * 0.52, 30, 100, 0.5);
    stamp(c, W * 0.78, H / 2, 58, ct.value || "1/10", "regione marche", A[0]);
  }
}

const RENDER: Record<FormatKey, (c: CanvasRenderingContext2D, W: number, H: number, p: RenderParams, R: () => number) => void> = {
  cartolina: fCartolina,
  voucher: fVoucher,
  depliant: fDepliant,
  poster: fPoster,
  invito: fInvito,
  social: fSocial,
};

export function renderToCanvas(canvas: HTMLCanvasElement, params: RenderParams) {
  const d = getDimensions(params.fmt, params.soc);
  canvas.width = d.w * SC;
  canvas.height = d.h * SC;
  const c = canvas.getContext("2d");
  if (!c) return canvas;
  c.setTransform(SC, 0, 0, SC, 0, 0);
  c.clearRect(0, 0, d.w, d.h);
  c.textBaseline = "alphabetic";
  try {
    RENDER[params.fmt](c, d.w, d.h, params, rng(params.seed * 7 + 3));
  } catch (err) {
    console.error(err);
  }
  return canvas;
}
