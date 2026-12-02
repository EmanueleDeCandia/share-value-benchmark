import { BASELINE, fmtInt } from "../../lib/model";
import { BookCard, type BookPage } from "../cards/BookCard";
import { Section, SectionHeader } from "../ui/Primitives";

function MiniLine({ data, color, label }: { data: { mese: string; v: number }[]; color: string; label: string }) {
  const max = Math.max(...data.map((d) => d.v));
  const min = Math.min(...data.map((d) => d.v)) * 0.8;
  const w = 260, h = 90;
  const pts = data.map((d, i) => {
    const x = 10 + (i * (w - 20)) / (data.length - 1);
    const y = h - 10 - ((d.v - min) / (max - min)) * (h - 25);
    return [x, y] as const;
  });
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-ink/70">{label}</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24">
        <polyline fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" filter="url(#crayon-soft)" points={pts.map((p) => p.join(",")).join(" ")} />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={4} fill="#141414" />
            <text x={x} y={h - 1} fontSize={8} textAnchor="middle" fontFamily="Jost">{data[i].mese}</text>
            <text x={x} y={y - 7} fontSize={8} textAnchor="middle" fontFamily="Jost" fontWeight={600}>{fmtInt(data[i].v)}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Diagnosi() {
  const b = BASELINE;
  const pages: BookPage[] = [
    {
      title: "Traffico web 2026: la curva anomala del trimestre di lancio",
      content: (
        <>
          <p>
            In un media plan fisiologico il traffico cresce nel trimestre di avvicinamento. I dati <strong>SimilarWeb 2026</strong> per{" "}
            <code>marchestorie.it</code> mostrano invece una flessione continua da maggio ({fmtInt(b.visiteMaggio)} visite off-season) fino
            a <strong>{fmtInt(b.visiteOttobre)} visite</strong> a ottobre (lancio VI edizione il 18 ottobre): <strong>{b.varMoM}%</strong> mese su mese.
          </p>
          <MiniLine data={b.similarweb} color="#d85a36" label="SimilarWeb 2026 — visite mensili" />
          <table className="tbl w-full mt-2 text-[12px]">
            <thead><tr><th>Metrica</th><th>Mag 26</th><th>Ott 26</th><th>Δ</th></tr></thead>
            <tbody>
              <tr><td>Visite mensili</td><td>{fmtInt(b.visiteMaggio)}</td><td><strong>{fmtInt(b.visiteOttobre)}</strong></td><td className="text-crayon-red font-semibold">{b.varOttVsMag}%</td></tr>
              <tr><td>Pagine per visita</td><td>{b.pagesMaggio}</td><td>{b.pagesOttobre}</td><td>+12,9%</td></tr>
              <tr><td>Pageviews stimate</td><td>{fmtInt(b.pvMaggio)}</td><td>{fmtInt(b.pvOttobre)}</td><td>−27,4%</td></tr>
              <tr><td>Bounce rate</td><td>{b.bounceMaggio}%</td><td>{b.bounceOttobre}%</td><td>+3,0 p.p.</td></tr>
              <tr><td>Durata media sessione</td><td>00:00:{b.durataMaggio}</td><td>00:00:{b.durataOttobre}</td><td>+64%</td></tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      title: "Confronto con la serie storica Ubersuggest (V edizione)",
      content: (
        <>
          <p>
            Nel ciclo precedente, dopo il minimo di settembre 2025 (≈ 1.700 visite), il traffico organico era risalito fino a dicembre 2025 (≈ 3.300).
            Nel trimestre agosto–ottobre 2026 la contrazione prosegue invece fino al lancio.
          </p>
          <MiniLine data={b.ubersuggest} color="#4b7cb3" label="Ubersuggest ago 2025 – gen 2026 — visite organiche" />
          <p className="font-semibold mt-2">Quattro cause:</p>
          <ol className="list-decimal pl-5 space-y-1 mt-1">
            <li>Assenza totale di <em>Paid Media</em>.</li>
            <li>Picco primaverile di maggio dovuto a ricerche turistiche generiche.</li>
            <li>Cannibalizzazione SEO da URL d'archivio 2021–2025: assorbono il <strong>58%</strong> del traffico, lasciando fuori dalla Top 10 le schede 2026.</li>
            <li>Volumi assoluti troppo bassi nonostante il buon tempo di permanenza a ottobre ({b.durataOttobre} s).</li>
          </ol>
        </>
      ),
    },
    {
      title: "Cannibalizzazione da Archivio Storico (2021–2025)",
      content: (
        <>
          <p>
            Il <strong>57,0%</strong> del traffico organico italiano (<strong>1.238</strong> visite su <strong>2.172</strong>) si concentra su appena{" "}
            <strong>10 URL</strong>. Escludendo la homepage (<strong>95</strong> visite, che accentra <strong>1.180 backlink</strong> contro{" "}
            <strong>0 backlink</strong> sulle singole schede borgo), tutte le prime 9 pagine-borgo per traffico appartengono alle edizioni 2022–2025.
          </p>
          <div className="overflow-x-auto thin-scroll mt-2">
            <table className="tbl w-full text-[11px]">
              <thead>
                <tr><th>#</th><th>Scheda borgo (Top 9)</th><th>Edizione</th><th className="text-right">Visite</th></tr>
              </thead>
              <tbody>
                {[
                  ["1", "Porchia", "2023", "249"],
                  ["2", "Acqualagna", "2022", "165"],
                  ["3", "Montelupone", "2024", "129"],
                  ["4", "Camerata Picena", "2025", "126"],
                  ["5", "Genga", "2025", "116"],
                  ["6", "Sefro", "2022", "92"],
                  ["7", "Monte San Pietrangeli", "2023", "90"],
                  ["8", "Ostra Vetere", "2024", "89"],
                  ["9", "Monsano", "2025", "87"],
                ].map(([pos, borgo, anno, visite]) => (
                  <tr key={pos}>
                    <td className="font-semibold">{pos}</td>
                    <td>{borgo}</td>
                    <td>{anno}</td>
                    <td className="text-right font-display tabular-nums">{visite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 text-[12px]">
            La creazione di URL annualizzati anziché schede permanentemente aggiornate ha disperso la <em>link equity</em> e relegato le pagine del
            programma 2026 fuori dalla Top 10.
          </p>
        </>
      ),
    },
    {
      title: "Disaggregazione per Comune e Media Value (AVE)",
      content: (
        <>
          <p>
            Depurando le {fmtInt(b.visiteOttobre)} visite mensili dalla quota d'archivio (≈ 58%) restano ≈ {fmtInt(b.visiteNetteMese)} visite/mese
            (≈ {fmtInt(b.visiteNetteBimestre)} nel bimestre ottobre–novembre su {b.localita} località), pari a{" "}
            <strong>≈ {b.visitePerComune} visite</strong> e <strong>≈ {b.utentiPerComune} utenti unici per Comune</strong>.
          </p>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[
              ["CPC medio", `${b.cpcAve.toFixed(2).replace(".", ",")} €`],
              ["AVE bimestre totale", "1.283,50 €"],
              ["AVE per Comune", "36,67 €"],
            ].map(([l, v]) => (
              <div key={l} className="hand-border-sm p-2 bg-paper-2">
                <p className="text-[9px] uppercase tracking-[0.15em] font-semibold">{l}</p>
                <p className="font-display text-base mt-1">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-3">
            <strong>Funnel fisico e isocrona 50 km:</strong> con audience all'80% marchigiana, l'attrito delle vallate "a pettine" abbatte le
            conversioni oltre i 50 km (CVR 1%, contro 18% entro 25 km e 6,5% tra 25 e 50 km). Con 2,3 persone/nucleo il sito genera{" "}
            <strong>≈ {b.spettatoriPerComuneWeb} spettatori reali per Comune</strong> (≈ 260–310 in totale).
          </p>
        </>
      ),
    },
    {
      title: "Cluster territoriali e conversione fisica (35 località 2026)",
      content: (
        <div className="overflow-x-auto thin-scroll">
          <table className="tbl w-full text-[11px] min-w-[460px]">
            <thead>
              <tr><th>Cluster</th><th>Visite / Comune</th><th>Capienza</th><th>Pubblico (LF 55%)</th><th>Dal web</th><th>Quota web</th><th>Da reperire offline</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Tier 1</strong> Poli costieri (20%)</td><td>90–130</td><td>290–400</td><td>160–220</td><td>10–22</td><td>6–10%</td><td>150–198</td></tr>
              <tr><td><strong>Tier 2</strong> Borghi intermedi (40%)</td><td>35–50</td><td>250</td><td>135–140</td><td>7–9</td><td>≈ 6%</td><td>128–131</td></tr>
              <tr><td><strong>Tier 3</strong> Borghi interni / montani (40%)</td><td>12–22</td><td>150–200</td><td>85–110</td><td>2–4</td><td>≈ 3%</td><td>82–106</td></tr>
              <tr className="font-semibold bg-crayon-yellow/40"><td>Media ponderata</td><td>≈ 43</td><td>≈ 250</td><td>≈ 135–150</td><td>≈ 8</td><td>≈ 6%</td><td>≈ 127–142</td></tr>
            </tbody>
          </table>
          <p className="mt-3 text-[12px]">
            Sul perimetro omogeneo di <strong>10 Comuni</strong> ({fmtInt(b.postiTotali)} posti = 10 × 2 repliche × 250): ≈ {b.visiteBimestre} visite bimestrali,
            ≈ {b.utentiUnici} utenti unici, ≈ {b.nucleiPrenotati} nuclei prenotati, <strong>≈ {b.spettatoriWeb} spettatori reali dal web</strong> (1,5% dei posti;
            il 98,5% dipende dai canali offline).
          </p>
        </div>
      ),
    },
    {
      title: "Effetto trascinamento 2021 e Malattia dei Costi di Baumol",
      content: (
        <>
          <p>
            Pur vantando <strong>{fmtInt(b.backlink)} backlink</strong> e una <strong>Domain Authority di {b.domainAuthority}</strong> accumulati dal 2021 (che alimentano
            una positiva disintermediazione locale via Pro Loco), MArCHESTORIE sconta la <span className="hl hl-red">Malattia dei Costi di Baumol</span>:
            la produttività dello spettacolo dal vivo è rigida e, isolando la rappresentazione serale senza servizi pre/post evento, il pubblico
            rientra a casa in serata (&lt; 50 km), perpetuando la dipendenza dai sussidi pubblici.
          </p>
          <div className="mt-4 hand-border-sm p-3 bg-paper-2">
            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold">Spesa pubblica per spettacolo (dato storico)</p>
            <p className="font-display text-2xl mt-1">13.000 €</p>
            <p className="text-[11px]">10.000 € Regione Marche + 3.000 € Comune (esclusi i costi amministrativi) — anche a teatro esaurito la biglietteria non copre i costi.</p>
          </div>
          <p className="mt-3 font-hand text-2xl text-crayon-blue">→ serve una filiera, non solo una serata</p>
        </>
      ),
    },
  ];

  return (
    <Section id="diagnosi">
      <SectionHeader
        num="01"
        kicker="Base analitica · card a libro sfogliabile"
        title="Audit digitale, capacità teatrale e limiti strutturali"
        lead="Un piccolo volume da sfogliare: copertina con il tema, pagine interne con i dati empirici SimilarWeb 2026 e Ubersuggest 2025–2026 di marchestorie.it."
        color="#4b7cb3"
      />
      <BookCard title="Audit MArCHESTORIE 2021–2026" subtitle="Traffico web, media value, cannibalizzazione SEO, funnel fisico per Comune e malattia dei costi: sei pagine di dati fissi." pages={pages} coverColor="#4b7cb3" />
    </Section>
  );
}
