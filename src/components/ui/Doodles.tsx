import type { CSSProperties } from "react";

/** Filtro globale pastello: da montare una volta sola nell'app */
export function CrayonFilterDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="crayon" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" result="disp" />
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="3" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0.2" result="gmask" />
          <feComposite in="disp" in2="gmask" operator="in" />
        </filter>
        <filter id="crayon-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
        </filter>
      </defs>
    </svg>
  );
}

type P = { className?: string; style?: CSSProperties; color?: string };

const base = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  filter: "url(#crayon)",
};

export function Flower({ className, style, color = "#d85a36", center = "#e6d23f" }: P & { center?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={7} opacity={0.9}>
        <ellipse cx="100" cy="48" rx="26" ry="36" transform="rotate(-8 100 48)" />
        <ellipse cx="148" cy="80" rx="26" ry="36" transform="rotate(62 148 80)" />
        <ellipse cx="136" cy="140" rx="26" ry="36" transform="rotate(140 136 140)" />
        <ellipse cx="66" cy="142" rx="26" ry="36" transform="rotate(212 66 142)" />
        <ellipse cx="52" cy="82" rx="26" ry="36" transform="rotate(290 52 82)" />
        <path d="M80 60 l22 60 M120 70 l-16 50 M70 120 l34 -16" strokeWidth={5} opacity={0.5} />
      </g>
      <g {...base} stroke={center} strokeWidth={8}>
        <circle cx="100" cy="100" r="20" />
        <path d="M86 92 c10 -4 20 -4 28 2 M84 104 c12 6 22 6 32 0 M92 112 c6 -6 12 -6 18 0" strokeWidth={5} />
      </g>
    </svg>
  );
}

export function Scribble({ className, style, color = "#e6d23f" }: P) {
  return (
    <svg viewBox="0 0 300 120" className={className} style={style} aria-hidden>
      <path
        {...base}
        stroke={color}
        strokeWidth={14}
        opacity={0.75}
        d="M12 70 C 40 20, 70 20, 90 60 S 140 110, 170 60 S 220 10, 250 60 S 285 100, 292 70"
      />
      <path
        {...base}
        stroke={color}
        strokeWidth={9}
        opacity={0.5}
        d="M20 90 C 60 40, 100 50, 120 80 S 180 120, 210 80 S 260 40, 288 86"
      />
    </svg>
  );
}

export function Underline({ className, style, color = "#d85a36" }: P) {
  return (
    <svg viewBox="0 0 400 30" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path {...base} stroke={color} strokeWidth={9} d="M6 18 C 80 6, 160 26, 240 12 S 360 20, 394 10" />
      <path {...base} stroke={color} strokeWidth={6} opacity={0.6} d="M20 26 C 100 14, 200 30, 300 18 S 380 24, 390 20" />
    </svg>
  );
}

export function CircleMark({ className, style, color = "#4b7cb3" }: P) {
  return (
    <svg viewBox="0 0 220 110" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path
        {...base}
        stroke={color}
        strokeWidth={6}
        d="M110 10 C 40 6, 6 30, 10 58 C 14 92, 90 106, 150 98 C 205 90, 220 60, 200 36 C 182 14, 120 4, 70 14"
      />
    </svg>
  );
}

export function Arrow({ className, style, color = "#141414" }: P) {
  return (
    <svg viewBox="0 0 160 60" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={5}>
        <path d="M6 32 C 40 18, 90 44, 150 28" />
        <path d="M128 12 L 152 28 L 126 44" />
      </g>
    </svg>
  );
}

export function Star({ className, style, color = "#e6d23f" }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        {...base}
        stroke={color}
        strokeWidth={7}
        d="M50 8 L 61 38 L 94 38 L 67 57 L 78 90 L 50 70 L 22 90 L 33 57 L 6 38 L 39 38 Z"
      />
      <path {...base} stroke={color} strokeWidth={4} opacity={0.5} d="M40 45 l20 20 M60 45 l-20 20 M50 40 v30" />
    </svg>
  );
}

export function Sun({ className, style, color = "#e6d23f" }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={6}>
        <circle cx="60" cy="60" r="24" />
        <path d="M60 8 v16 M60 96 v16 M8 60 h16 M96 60 h16 M23 23 l11 11 M86 86 l11 11 M97 23 l-11 11 M34 86 l-11 11" />
        <path d="M46 56 c8 -6 20 -6 28 0 M44 66 c8 8 24 8 32 0" strokeWidth={4} opacity={0.6} />
      </g>
    </svg>
  );
}

export function Hills({ className, style }: P) {
  return (
    <svg viewBox="0 0 600 160" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <g {...base} strokeWidth={7}>
        <path stroke="#4b7cb3" opacity={0.7} d="M0 110 C 80 40, 160 40, 240 100 S 400 30, 480 90 S 560 60, 600 80" />
        <path stroke="#8bb04c" opacity={0.8} d="M0 140 C 100 90, 200 100, 300 130 S 480 80, 600 120" />
        <path stroke="#9b6a42" opacity={0.6} strokeWidth={5} d="M250 100 l0 -30 l12 -14 l12 14 l0 30 M262 70 v-12" />
        <path stroke="#d85a36" opacity={0.8} strokeWidth={5} d="M236 100 h52" />
      </g>
    </svg>
  );
}

export function Mask({ className, style, color = "#9b6a42" }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={6}>
        <path d="M20 30 C 30 10, 90 10, 100 30 C 108 70, 90 108, 60 110 C 30 108, 12 70, 20 30 Z" />
        <path d="M36 50 c8 -8 18 -8 26 0 M60 50 c8 -8 18 -8 26 0" />
        <path d="M38 80 c12 14 32 14 44 0" />
      </g>
    </svg>
  );
}

export function Cup({ className, style, color = "#4b7cb3" }: P) {
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={6}>
        <path d="M20 30 h55 l-6 76 h-43 z" />
        <path d="M75 42 c18 0 18 30 0 30" />
        <path d="M30 50 h30 M28 70 h34 M30 90 h28" strokeWidth={4} opacity={0.5} />
      </g>
    </svg>
  );
}

export function Bed({ className, style, color = "#d98a3a" }: P) {
  return (
    <svg viewBox="0 0 140 100" className={className} style={style} aria-hidden>
      <g {...base} stroke={color} strokeWidth={6}>
        <path d="M14 80 V 20 M14 50 h112 v30 M126 50 v-10 M14 70 h112" />
        <ellipse cx="40" cy="42" rx="16" ry="7" />
        <path d="M60 40 h60 v10" />
      </g>
    </svg>
  );
}

export function Sparkle({ className, style, color = "#e6d23f" }: P) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden>
      <path {...base} stroke={color} strokeWidth={5} d="M30 6 C 32 22, 38 28, 54 30 C 38 32, 32 38, 30 54 C 28 38, 22 32, 6 30 C 22 28, 28 22, 30 6 Z" />
    </svg>
  );
}
