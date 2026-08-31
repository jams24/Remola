import type { SVGProps } from "react";

type S = SVGProps<SVGSVGElement>;

/* ── UI glyphs ────────────────────────────────────────────── */

export function Arrow(props: S) {
  return (
    <svg className="arr" width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function Spark(props: S) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 0c.5 6.3 5.2 11 11.5 11.5C17.2 12 12.5 16.7 12 23c-.5-6.3-5.2-11-11.5-11.5C6.8 11 11.5 6.3 12 0Z" />
    </svg>
  );
}

export function Menu({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" aria-hidden
      style={{ transform: open ? "rotate(90deg)" : "none" }}>
      {open ? <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></> : <><path d="M3 7h18" /><path d="M3 17h18" /></>}
    </svg>
  );
}

/* ── Rimola wordmark ──────────────────────────────────────── */

export function Logo({ invert = false }: { invert?: boolean }) {
  const fg = invert ? "#0a0a0b" : "#fff";
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 40 40" fill="none" aria-hidden>
        <rect width="40" height="40" rx="11" fill={invert ? "#fff" : "#0d0d0e"} />
        {/* stylised R built from a stroke path */}
        <path d="M14 29V11h7.6a5.4 5.4 0 0 1 0 10.8H14" stroke={fg} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m20.4 21.8 6.2 7.2" stroke="#e2481f" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <span className="logo__text">Rimola<span>&nbsp;Studio</span></span>
    </span>
  );
}

/* ── Approach step icons ──────────────────────────────────── */

const stroke = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconCompass(props: S) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" />
    </svg>
  );
}

export function IconLayers(props: S) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </svg>
  );
}

export function IconPulse(props: S) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M6 13h3l1.8-4 2.4 7 1.8-3H18" />
    </svg>
  );
}

/* ── Capability marquee glyphs ────────────────────────────── */

export function IconChip(props: S) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden {...stroke} {...props}>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" />
    </svg>
  );
}

/* ── Partner / stack logos (vector, monochrome) ───────────── */

export function LogoVercel(props: S) {
  return (
    <svg width="94" height="22" viewBox="0 0 120 28" fill="currentColor" aria-label="Vercel" {...props}>
      <path d="M14 4 27 26H1z" />
      <text x="36" y="21" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="currentColor">Vercel</text>
    </svg>
  );
}

export function LogoStripe(props: S) {
  return (
    <svg width="86" height="22" viewBox="0 0 110 28" fill="currentColor" aria-label="Stripe" {...props}>
      <rect x="0" y="4" width="20" height="20" rx="5" />
      <path d="M6 17c1.4 1 2.8 1.4 4.2 1.4 1.5 0 2.3-.6 2.3-1.4 0-2.3-6.6-1.3-6.6-5.2 0-2 1.7-3.4 4.3-3.4 1.3 0 2.6.3 3.8.9l-.7 2.3c-1-.5-2-.8-3.1-.8-1.3 0-2 .5-2 1.2 0 2.2 6.6 1.2 6.6 5.3 0 2.2-1.8 3.5-4.6 3.5-1.5 0-3-.3-4.2-1z" fill="#0a0a0b" />
      <text x="27" y="21" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="currentColor">Stripe</text>
    </svg>
  );
}

export function LogoPostgres(props: S) {
  return (
    <svg width="112" height="22" viewBox="0 0 140 28" fill="currentColor" aria-label="PostgreSQL" {...props}>
      <ellipse cx="11" cy="8" rx="9" ry="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M2 8v12c0 2.2 4 4 9 4s9-1.8 9-4V8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M2 14c0 2.2 4 4 9 4s9-1.8 9-4" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="27" y="21" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600" fill="currentColor">Postgres</text>
    </svg>
  );
}

export function LogoAnthropic(props: S) {
  return (
    <svg width="104" height="22" viewBox="0 0 130 28" fill="currentColor" aria-label="Claude" {...props}>
      <path d="M11 4 20 24h-4l-1.7-4H7.7L6 24H2zm0 6.5L8.9 17h4.2z" />
      <text x="27" y="21" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="currentColor">Claude</text>
    </svg>
  );
}

export function LogoDocker(props: S) {
  return (
    <svg width="98" height="22" viewBox="0 0 124 28" fill="currentColor" aria-label="Docker" {...props}>
      <rect x="1" y="13" width="5" height="5" rx="1" />
      <rect x="7.5" y="13" width="5" height="5" rx="1" />
      <rect x="14" y="13" width="5" height="5" rx="1" />
      <rect x="7.5" y="7" width="5" height="5" rx="1" />
      <rect x="14" y="7" width="5" height="5" rx="1" />
      <path d="M20 15c2.5-1 4 0 4 0s-.6 5-6 5H4a4 4 0 0 1-4-3z" />
      <text x="30" y="21" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="currentColor">Docker</text>
    </svg>
  );
}

export function LogoTypescript(props: S) {
  return (
    <svg width="118" height="22" viewBox="0 0 148 28" fill="currentColor" aria-label="TypeScript" {...props}>
      <rect x="1" y="4" width="20" height="20" rx="4" />
      <text x="5" y="19" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="800" fill="#0a0a0b">TS</text>
      <text x="27" y="21" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600" fill="currentColor">TypeScript</text>
    </svg>
  );
}

/* ── Team avatars (generated geometric portraits) ─────────── */

export function Avatar({ initials, hueA, hueB }: { initials: string; hueA: string; hueB: string }) {
  const id = `av-${initials}`;
  return (
    <svg className="member__av" viewBox="0 0 68 68" role="img" aria-label={initials}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={hueA} />
          <stop offset="1" stopColor={hueB} />
        </linearGradient>
      </defs>
      <rect width="68" height="68" rx="20" fill={`url(#${id})`} />
      <circle cx="52" cy="16" r="22" fill="#fff" opacity="0.10" />
      <circle cx="14" cy="58" r="18" fill="#000" opacity="0.10" />
      <text x="34" y="34" dominantBaseline="central" textAnchor="middle"
        fontFamily="Inter, sans-serif" fontSize="23" fontWeight="700" fill="#fff" letterSpacing="-0.5">
        {initials}
      </text>
    </svg>
  );
}
