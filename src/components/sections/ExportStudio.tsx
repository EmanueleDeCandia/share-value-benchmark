import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSim } from "../../context/SimulatorContext";
import {
  buildLiveSim,
  FORMATS,
  getDimensions,
  PRE,
  renderToCanvas,
  SC,
  STY,
  type DepliantSide,
  type ExportFields,
  type FormatKey,
  type PresetKey,
  type SocialKind,
  type StyleKey,
} from "../../lib/exportStudio";
import { Section, SectionHeader } from "../ui/Primitives";

function defaultQrUrl(code: string) {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://marchestorie.it";
  return `${origin}/?code=${encodeURIComponent(code || "ESV-2026")}`;
}

function buildFieldsFromPreset(
  k: PresetKey,
  live: ReturnType<typeof buildLiveSim>,
  prevFrom: string,
  prevTo: string,
): ExportFields {
  const base = PRE[k];
  const src = k === "simulatore" ? live : base;
  const code =
    k === "invito" && !base.code
      ? "AMICI-" + Math.random().toString(36).slice(2, 6).toUpperCase()
      : base.code || "ESV-2026";
  return {
    heavy: src.heavy || "",
    light: base.light || "",
    slash: src.slash || "",
    value: src.value || "",
    body: src.body || "",
    place: base.place || "",
    date: base.date || "",
    code,
    qrUrl: defaultQrUrl(code),
    from: prevFrom || "Giulia",
    to: prevTo || "Marco & Sara",
  };
}

function saveCanvas(canvas: HTMLCanvasElement, name: string) {
  return new Promise<void>((res) =>
    canvas.toBlob((b) => {
      if (!b) return res();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      res();
    }, "image/png"),
  );
}

export function ExportStudio() {
  const { inputs, out } = useSim();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fmt, setFmt] = useState<FormatKey>("cartolina");
  const [sty, setSty] = useState<StyleKey>("miro");
  const [pre, setPre] = useState<PresetKey>("catena");
  const [side, setSide] = useState<DepliantSide>("esterno");
  const [soc, setSoc] = useState<SocialKind>("post");
  const [seed, setSeed] = useState<number>(7);
  const [copied, setCopied] = useState(false);
  const [copiedImg, setCopiedImg] = useState(false);
  const [shareHint, setShareHint] = useState("");
  const hintTimerRef = useRef<number | null>(null);
  const [printImgs, setPrintImgs] = useState<string[]>([]);

  const showHint = useCallback((msg: string) => {
    setShareHint(msg);
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => setShareHint(""), 15000);
  }, []);

  const live = useMemo(() => buildLiveSim(inputs, out), [inputs, out]);
  const [fields, setFields] = useState<ExportFields>(() => buildFieldsFromPreset("catena", live, "Giulia", "Marco & Sara"));

  const canShare = typeof navigator !== "undefined" && typeof navigator.canShare === "function";

  const selectPreset = useCallback(
    (k: PresetKey) => {
      setPre(k);
      setFields((prev) => buildFieldsFromPreset(k, live, prev.from, prev.to));
    },
    [live],
  );

  // Aggiorna i campi live quando si è su preset "simulatore" e cambiano gli slider
  useEffect(() => {
    if (pre === "simulatore") {
      setFields((prev) => ({
        ...prev,
        heavy: live.heavy,
        slash: live.slash,
        value: live.value,
        body: live.body,
      }));
    }
  }, [pre, live]);

  const currentContent = useMemo(
    () => ({
      k: PRE[pre].k,
      heavy: fields.heavy.trim(),
      light: fields.light.trim(),
      slash: fields.slash.trim(),
      value: fields.value.trim(),
      body: fields.body.trim(),
      place: fields.place.trim(),
      date: fields.date.trim(),
      code: fields.code.trim() || "ESV-2026",
      qrUrl: fields.qrUrl.trim() || defaultQrUrl(fields.code.trim() || "ESV-2026"),
      from: fields.from.trim(),
      to: fields.to.trim(),
      items: pre === "simulatore" ? live.items : PRE[pre].items,
    }),
    [pre, fields, live.items],
  );

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const raf = requestAnimationFrame(() => {
      renderToCanvas(cv, { fmt, sty, soc, side, seed, ct: currentContent, simOut: out });
    });
    return () => cancelAnimationFrame(raf);
  }, [fmt, sty, soc, side, seed, currentContent, out]);

  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const cv = canvasRef.current;
        if (cv) renderToCanvas(cv, { fmt, sty, soc, side, seed, ct: currentContent, simOut: out });
      });
    }
    const onAfterPrint = () => {
      document.body.classList.remove("p-export");
      setPrintImgs([]);
      const ps = document.getElementById("studio-pagestyle");
      if (ps) ps.textContent = "";
    };
    window.addEventListener("afterprint", onAfterPrint);
    return () => window.removeEventListener("afterprint", onAfterPrint);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const d = getDimensions(fmt, soc);
  const fname = (sfx = "") => `marche-esv-${fmt}${sfx}-${sty}-${pre}.png`;

  const handleDownloadPng = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    const sfx = fmt === "social" ? `-${soc}` : fmt === "depliant" ? `-${side}` : "";
    saveCanvas(cv, fname(sfx));
  };

  const handleDownloadKit = async () => {
    for (const s of ["post", "story", "banner"] as SocialKind[]) {
      const t = document.createElement("canvas");
      renderToCanvas(t, { fmt: "social", sty, soc: s, side, seed, ct: currentContent, simOut: out });
      await saveCanvas(t, `marche-esv-social-${s}-${sty}-${pre}.png`);
      await new Promise((r) => setTimeout(r, 350));
    }
  };

  const handlePrintPdf = () => {
    const pages =
      fmt === "depliant"
        ? (["esterno", "interno"] as DepliantSide[]).map((s) =>
            renderToCanvas(document.createElement("canvas"), {
              fmt: "depliant",
              sty,
              soc,
              side: s,
              seed,
              ct: currentContent,
              simOut: out,
            }),
          )
        : [
            renderToCanvas(document.createElement("canvas"), {
              fmt,
              sty,
              soc,
              side,
              seed,
              ct: currentContent,
              simOut: out,
            }),
          ];
    setPrintImgs(pages.map((p) => p.toDataURL("image/png")));
    let ps = document.getElementById("studio-pagestyle") as HTMLStyleElement | null;
    if (!ps) {
      ps = document.createElement("style");
      ps.id = "studio-pagestyle";
      document.head.appendChild(ps);
    }
    ps.textContent = `@page{size:${d.page};margin:0}`;
    document.body.classList.add("p-export");
    setTimeout(() => window.print(), 250);
  };

  const buildShareText = () => {
    const ct = currentContent;
    return `${ct.heavy} ${ct.light} / ${ct.slash}\n${ct.body}\n${ct.items
      .map((it, n) => `${n + 1}. ${it[0]} — ${it[1]}`)
      .join("\n")}\n📍 ${ct.place} · ${ct.date} · codice ${ct.code}\n🔗 ${ct.qrUrl}\n#ExtendedSharedValue #MArCHESTORIE #BorghiMarche`;
  };

  const handleCopyText = () => {
    const t = buildShareText();
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => prompt("Copia il testo:", t));
    else prompt("Copia il testo:", t);
  };

  const handleCopyImage = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      showHint("Copia immagine non supportata da questo browser: usa ↓ Scarica PNG o tasto destro sull'anteprima.");
      return;
    }
    cv.toBlob(async (b) => {
      if (!b) return;
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": b })]);
        setCopiedImg(true);
        showHint("Immagine copiata: fai tasto destro → Incolla (oppure Ctrl+V) su WhatsApp Web, Gmail o documenti.");
        setTimeout(() => setCopiedImg(false), 2500);
      } catch {
        showHint("Impossibile copiare automaticamente: usa tasto destro sull'anteprima → Copia immagine, oppure ↓ Scarica PNG.");
      }
    }, "image/png");
  };

  const handleDirectShare = (channel: "whatsapp" | "facebook" | "instagram" | "email") => {
    const ct = currentContent;
    const text = buildShareText();
    const url = ct.qrUrl;
    if (channel === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    } else if (channel === "facebook") {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (channel === "email") {
      const subject = `${ct.heavy} ${ct.light} · Extended Shared Value`;
      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    } else if (channel === "instagram") {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showHint("Instagram non supporta l'invio diretto via link: testo copiato negli appunti. Scarica il PNG e caricalo su Instagram.");
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    }
  };

  const handleShare = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    cv.toBlob((b) => {
      if (!b) return;
      const f = new File([b], fname(), { type: "image/png" });
      if (navigator.canShare?.({ files: [f] })) {
        navigator.share({ files: [f], title: "Extended Shared Value · Marche" }).catch(() => {});
      } else {
        saveCanvas(cv, fname());
      }
    });
  };

  const updateField = (key: keyof ExportFields, value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));

  return (
    <Section id="studio" className="noprint">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex-1 min-w-[260px]">
          <SectionHeader
            num="09"
            kicker="client_side_export/canvas+print · offline"
            title="Studio ExportArte"
            lead={
              <>
                Esporta i contenuti dell'analisi in <strong>6 formati</strong> e <strong>4 stili artistici</strong> — Miró, Picasso, Renoir, Bruegel il
                Vecchio — generati proceduralmente sul tuo dispositivo con <code>&lt;canvas&gt;</code> e <code>window.print()</code>. Nessun server,
                nessuna immagine esterna: funziona anche offline.
              </>
            }
            color="#d85a36"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            selectPreset("invito");
            setFmt("invito");
          }}
          className="hand-border-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] bg-paper-3 hover:bg-crayon-yellow transition-colors shrink-0"
        >
          ↗ invita amici
        </button>
      </div>

      <div className="grid lg:grid-cols-[400px_1fr] gap-7 items-start">
        {/* Pannello controlli */}
        <div className="space-y-4">
          {/* 1. Formato */}
          <div className="border-2 border-ink bg-white p-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold mb-2.5">1 · formato</h4>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.entries(FORMATS) as [FormatKey, (typeof FORMATS)[FormatKey]][]).map(([k, f]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFmt(k)}
                  aria-pressed={fmt === k}
                  className={`border-[1.5px] border-ink p-2 text-left text-xs font-semibold leading-tight transition-colors ${
                    fmt === k ? "bg-ink text-white" : "bg-[#f4f3ef] text-ink hover:bg-[#e7e5df]"
                  }`}
                >
                  {f.l}
                  <small className="block font-mono text-[9.5px] font-normal opacity-75 mt-0.5">{f.d}</small>
                </button>
              ))}
            </div>
            {fmt === "depliant" && (
              <div className="flex gap-1.5 mt-2.5">
                {(["esterno", "interno"] as DepliantSide[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSide(s)}
                    aria-pressed={side === s}
                    className={`border-[1.5px] border-ink px-2.5 py-1.5 text-xs font-semibold ${
                      side === s ? "bg-ink text-white" : "bg-[#f4f3ef] text-ink"
                    }`}
                  >
                    Lato {s}
                  </button>
                ))}
              </div>
            )}
            {fmt === "social" && (
              <div className="flex gap-1.5 mt-2.5">
                {(
                  [
                    ["post", "Post 1:1"],
                    ["story", "Story 9:16"],
                    ["banner", "Banner 1200×630"],
                  ] as [SocialKind, string][]
                ).map(([s, label]) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSoc(s)}
                    aria-pressed={soc === s}
                    className={`border-[1.5px] border-ink px-2.5 py-1.5 text-xs font-semibold ${
                      soc === s ? "bg-ink text-white" : "bg-[#f4f3ef] text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. Stile artistico */}
          <div className="border-2 border-ink bg-white p-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold mb-2.5">2 · stile artistico</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.entries(STY) as [StyleKey, (typeof STY)[StyleKey]][]).map(([k, s]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSty(k)}
                  aria-pressed={sty === k}
                  className={`border-[1.5px] border-ink p-2 text-left text-xs font-semibold leading-tight transition-colors ${
                    sty === k ? "bg-ink text-white" : "bg-[#f4f3ef] text-ink hover:bg-[#e7e5df]"
                  }`}
                >
                  {s.n}
                  <small className="block mt-1">
                    {s.acc.map((a) => (
                      <span key={a} className="inline-block w-2.5 h-2.5 mr-0.5" style={{ background: a }} />
                    ))}
                  </small>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Contenuto */}
          <div className="border-2 border-ink bg-white p-4 space-y-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold">3 · contenuto della sezione</h4>
            <label className="block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Sezione sorgente</span>
              <select
                value={pre}
                onChange={(e) => selectPreset(e.target.value as PresetKey)}
                className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
              >
                {(Object.entries(PRE) as [PresetKey, (typeof PRE)[PresetKey]][]).map(([k, p]) => (
                  <option key={k} value={k}>
                    {p.l}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Titolo forte</span>
                <input
                  value={fields.heavy}
                  onChange={(e) => updateField("heavy", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Titolo leggero</span>
                <input
                  value={fields.light}
                  onChange={(e) => updateField("light", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Parola dopo la /</span>
                <input
                  value={fields.slash}
                  onChange={(e) => updateField("slash", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Valore / badge</span>
                <input
                  value={fields.value}
                  onChange={(e) => updateField("value", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
            </div>
            <label className="block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Testo</span>
              <textarea
                value={fields.body}
                onChange={(e) => updateField("body", e.target.value)}
                className="w-full min-h-[64px] resize-y border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Località</span>
                <input
                  value={fields.place}
                  onChange={(e) => updateField("place", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Data</span>
                <input
                  value={fields.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Codice</span>
                <input
                  value={fields.code}
                  onChange={(e) => updateField("code", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
              <label className="block">
                <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Da (invito)</span>
                <input
                  value={fields.from}
                  onChange={(e) => updateField("from", e.target.value)}
                  className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
                />
              </label>
            </div>
            <label className="block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Link QR / URL</span>
              <input
                type="url"
                value={fields.qrUrl}
                onChange={(e) => updateField("qrUrl", e.target.value)}
                placeholder="https://..."
                className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
              />
            </label>
            <label className="block">
              <span className="block font-mono text-[10px] uppercase tracking-[0.05em] mb-1">Per (invito)</span>
              <input
                value={fields.to}
                onChange={(e) => updateField("to", e.target.value)}
                className="w-full border-[1.5px] border-ink bg-[#f4f3ef] px-2.5 py-1.5 text-[13px] text-ink"
              />
            </label>
          </div>
        </div>

        {/* Stage grigio + azioni */}
        <div>
          <div className="border-2 border-ink bg-[#cfcdc7] p-4 md:p-6 grid place-items-center min-h-[420px]">
            <canvas
              ref={canvasRef}
              width={1800}
              height={1200}
              aria-label="Anteprima export"
              className="max-h-[72vh] w-auto h-auto max-w-full bg-white shadow-[6px_8px_0_rgba(0,0,0,0.25)]"
            />
          </div>
          <div className="flex flex-wrap gap-2.5 mt-4">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="border-2 border-ink bg-crayon-red text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:opacity-90"
            >
              ↓ Scarica PNG
            </button>
            {fmt === "social" && (
              <button
                type="button"
                onClick={handleDownloadKit}
                className="border-2 border-ink bg-ink text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:opacity-90"
              >
                ↓ Kit social (3 PNG)
              </button>
            )}
            <button
              type="button"
              onClick={handlePrintPdf}
              className="border-2 border-ink bg-white text-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-crayon-yellow"
            >
              ⎙ Stampa / PDF
            </button>
            <button
              type="button"
              onClick={() => setSeed(Math.floor(Math.random() * 1e6))}
              className="border-2 border-ink bg-white text-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-crayon-yellow"
            >
              ↻ Variante
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="border-2 border-ink bg-white text-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-crayon-yellow"
            >
              {copied ? "✓ copiato" : "⧉ Copia testo"}
            </button>
            <button
              type="button"
              onClick={handleCopyImage}
              className="border-2 border-ink bg-white text-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-crayon-yellow"
              title="Copia l'immagine PNG negli appunti: poi usa Ctrl+V o tasto destro → Incolla"
            >
              {copiedImg ? "✓ immagine copiata" : "📋 Copia immagine"}
            </button>
            {canShare && (
              <button
                type="button"
                onClick={handleShare}
                className="border-2 border-ink bg-white text-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-crayon-yellow"
              >
                ⇪ Condividi
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/70 mr-1">Inoltra diretto:</span>
            <button
              type="button"
              onClick={() => handleDirectShare("whatsapp")}
              className="border-[1.5px] border-ink bg-paper-3 text-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] hover:bg-crayon-yellow transition-colors"
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => handleDirectShare("facebook")}
              className="border-[1.5px] border-ink bg-paper-3 text-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] hover:bg-crayon-yellow transition-colors"
            >
              Facebook
            </button>
            <button
              type="button"
              onClick={() => handleDirectShare("instagram")}
              className="border-[1.5px] border-ink bg-paper-3 text-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] hover:bg-crayon-yellow transition-colors"
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() => handleDirectShare("email")}
              className="border-[1.5px] border-ink bg-paper-3 text-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] hover:bg-crayon-yellow transition-colors"
            >
              Email
            </button>
          </div>
          {shareHint && (
            <p className="mt-2 text-xs font-medium bg-crayon-yellow/40 border border-ink px-3 py-1.5">{shareHint}</p>
          )}
          <p className="text-[13px] leading-snug mt-3.5 border-l-4 border-crayon-red pl-3 py-1">{STY[sty].note}</p>
          <p className="font-mono text-[11px] text-ink/70 mt-1.5">
            {FORMATS[fmt].l}
            {fmt === "social" ? ` · ${soc}` : ""}
            {fmt === "depliant" ? ` · lato ${side}` : ""} — {d.w * SC} × {d.h * SC} px · stile {STY[sty].n}
          </p>
        </div>
      </div>

      {/* Contenitore per stampa PDF */}
      <div id="printbox" className="hidden">
        {printImgs.map((src, idx) => (
          <img key={idx} src={src} alt="export" />
        ))}
      </div>
    </Section>
  );
}
