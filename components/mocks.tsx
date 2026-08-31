/* Vector product mockups — stand in for screenshots on unreleased products.
   Drawn at 800×450 and scaled to fill the card's browser chrome. */

const FONT = "Inter, -apple-system, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function Frame({ children, from, to, id }: { children: React.ReactNode; from: string; to: string; id: string }) {
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.8" cy="0.1" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}-bg)`} />
      <rect width="800" height="450" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

/* ── TunnelTweak — VPN client ─────────────────────────────── */
export function MockTunnelTweak() {
  return (
    <Frame id="tt" from="#312e81" to="#1e1b4b">
      {/* phone shell */}
      <rect x="300" y="46" width="200" height="380" rx="30" fill="#0b0a1f" stroke="#ffffff" strokeOpacity="0.16" />
      <rect x="308" y="54" width="184" height="364" rx="24" fill="#141334" />
      <rect x="368" y="62" width="64" height="8" rx="4" fill="#ffffff" fillOpacity="0.18" />

      {/* shield */}
      <path d="M400 118c22 12 40 14 40 14v40c0 30-20 48-40 58-20-10-40-28-40-58v-40s18-2 40-14Z"
        fill="#22c55e" fillOpacity="0.16" stroke="#22c55e" strokeWidth="2" />
      <path d="m386 168 10 11 20-22" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      <text x="400" y="266" textAnchor="middle" fontFamily={FONT} fontSize="21" fontWeight="700" fill="#fff">Connected</text>
      <text x="400" y="288" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="#a5b4fc" letterSpacing="1.4">LAGOS · NG — 42 MS</text>

      {/* throughput bars */}
      {[
        [340, 26], [356, 44], [372, 34], [388, 58], [404, 40], [420, 66], [436, 30], [452, 48],
      ].map(([x, h]) => (
        <rect key={x} x={x} y={370 - h} width="9" height={h} rx="3" fill="#818cf8" fillOpacity="0.75" />
      ))}
      <line x1="332" y1="374" x2="470" y2="374" stroke="#fff" strokeOpacity="0.14" />
      <text x="332" y="394" fontFamily={MONO} fontSize="9.5" fill="#c7d2fe" letterSpacing="1.2">AES-256 · WIREGUARD</text>

      {/* side stat chips */}
      <g opacity="0.9">
        <rect x="60" y="120" width="190" height="62" rx="14" fill="#ffffff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.12" />
        <text x="78" y="146" fontFamily={MONO} fontSize="9.5" fill="#c7d2fe" letterSpacing="1.4">RESELLERS</text>
        <text x="78" y="170" fontFamily={FONT} fontSize="22" fontWeight="700" fill="#fff">1,284</text>

        <rect x="60" y="196" width="190" height="62" rx="14" fill="#ffffff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.12" />
        <text x="78" y="222" fontFamily={MONO} fontSize="9.5" fill="#c7d2fe" letterSpacing="1.4">UPTIME</text>
        <text x="78" y="246" fontFamily={FONT} fontSize="22" fontWeight="700" fill="#fff">99.97%</text>
      </g>

      {/* globe arcs */}
      <g stroke="#818cf8" strokeOpacity="0.4" fill="none">
        <circle cx="646" cy="200" r="86" />
        <ellipse cx="646" cy="200" rx="38" ry="86" />
        <ellipse cx="646" cy="200" rx="86" ry="34" />
        <path d="M566 178h160M566 226h160" />
      </g>
      <circle cx="616" cy="164" r="5" fill="#22c55e" />
      <circle cx="686" cy="238" r="5" fill="#e2481f" />
      <path d="M616 164q40 20 70 74" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.6" fill="none" strokeDasharray="4 4" />
    </Frame>
  );
}

/* ── GenHunt — AI recruiting ──────────────────────────────── */
export function MockGenHunt() {
  const rows = [
    { y: 150, name: "Adaeze N.", role: "Senior Backend · Go", score: 96, w: 232 },
    { y: 214, name: "Marcus B.", role: "Platform SRE · K8s", score: 91, w: 220 },
    { y: 278, name: "Yusuf O.", role: "ML Engineer · PyTorch", score: 87, w: 210 },
    { y: 342, name: "Chidera E.", role: "Frontend · React", score: 82, w: 198 },
  ];
  return (
    <Frame id="gh" from="#7f1d1d" to="#431407">
      <text x="56" y="76" fontFamily={MONO} fontSize="10.5" fill="#fca5a5" letterSpacing="1.8">PIPELINE · SENIOR BACKEND</text>
      <text x="56" y="112" fontFamily={FONT} fontSize="28" fontWeight="700" fill="#fff" letterSpacing="-0.8">418 screened in 6 minutes</text>

      {rows.map((r) => (
        <g key={r.name}>
          <rect x="56" y={r.y} width="440" height="50" rx="13" fill="#ffffff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.11" />
          <circle cx="86" cy={r.y + 25} r="14" fill="#fb923c" fillOpacity="0.28" stroke="#fb923c" strokeOpacity="0.6" />
          <text x="112" y={r.y + 21} fontFamily={FONT} fontSize="13.5" fontWeight="650" fill="#fff">{r.name}</text>
          <text x="112" y={r.y + 38} fontFamily={MONO} fontSize="9.5" fill="#fda4af" letterSpacing="0.8">{r.role}</text>
          <rect x="272" y={r.y + 21} width="140" height="7" rx="3.5" fill="#fff" fillOpacity="0.14" />
          <rect x="272" y={r.y + 21} width={(r.score / 100) * 140} height="7" rx="3.5" fill="#fb923c" />
          <text x="452" y={r.y + 30} textAnchor="end" fontFamily={FONT} fontSize="14" fontWeight="700" fill="#fff">{r.score}%</text>
        </g>
      ))}

      {/* right rail: match radar */}
      <rect x="536" y="150" width="212" height="242" rx="18" fill="#ffffff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.12" />
      <text x="558" y="180" fontFamily={MONO} fontSize="9.5" fill="#fca5a5" letterSpacing="1.6">FIT BREAKDOWN</text>
      <g stroke="#fff" strokeOpacity="0.18" fill="none">
        <polygon points="642,206 706,250 682,326 602,326 578,250" />
        <polygon points="642,230 684,258 668,314 616,314 600,258" />
      </g>
      <polygon points="642,212 700,252 672,318 610,308 588,252"
        fill="#fb923c" fillOpacity="0.34" stroke="#fb923c" strokeWidth="2" />
      <text x="558" y="368" fontFamily={FONT} fontSize="12" fill="#fff" fillOpacity="0.7">Screening time ↓ 94%</text>
    </Frame>
  );
}

/* ── FrenchPath AI — language tutor ───────────────────────── */
export function MockFrenchPath() {
  return (
    <Frame id="fp" from="#0c4a6e" to="#1e3a8a">
      <text x="56" y="78" fontFamily={MONO} fontSize="10.5" fill="#7dd3fc" letterSpacing="1.8">LEÇON 12 · LE FUTUR SIMPLE</text>
      <text x="56" y="116" fontFamily={FONT} fontSize="28" fontWeight="700" fill="#fff" letterSpacing="-0.8">Conversation adaptative</text>

      {/* chat bubbles */}
      <g>
        <rect x="56" y="152" width="300" height="62" rx="18" fill="#ffffff" fillOpacity="0.10" />
        <text x="78" y="180" fontFamily={FONT} fontSize="14" fill="#fff">Bonjour ! Qu&apos;est-ce que vous</text>
        <text x="78" y="200" fontFamily={FONT} fontSize="14" fill="#fff">ferez demain ?</text>

        <rect x="196" y="230" width="300" height="46" rx="18" fill="#38bdf8" fillOpacity="0.85" />
        <text x="218" y="258" fontFamily={FONT} fontSize="14" fill="#04263a">Je visiterai le musée.</text>

        <rect x="56" y="292" width="340" height="62" rx="18" fill="#ffffff" fillOpacity="0.10" />
        <text x="78" y="320" fontFamily={FONT} fontSize="14" fill="#fff">Parfait ! Accord correct.</text>
        <text x="78" y="340" fontFamily={MONO} fontSize="10.5" fill="#7dd3fc" letterSpacing="0.8">+12 XP · PRÉCISION 94%</text>
      </g>

      {/* progress rail */}
      <rect x="536" y="152" width="212" height="202" rx="18" fill="#ffffff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.12" />
      <text x="558" y="182" fontFamily={MONO} fontSize="9.5" fill="#7dd3fc" letterSpacing="1.6">NIVEAU</text>
      <text x="558" y="216" fontFamily={FONT} fontSize="27" fontWeight="700" fill="#fff">A2 → B1</text>
      <rect x="558" y="234" width="168" height="8" rx="4" fill="#fff" fillOpacity="0.16" />
      <rect x="558" y="234" width="116" height="8" rx="4" fill="#38bdf8" />

      {/* streak dots */}
      <text x="558" y="276" fontFamily={MONO} fontSize="9.5" fill="#7dd3fc" letterSpacing="1.6">SÉRIE · 14 JOURS</text>
      {Array.from({ length: 7 }).map((_, i) => (
        <circle key={i} cx={566 + i * 26} cy={300} r="8"
          fill={i < 6 ? "#38bdf8" : "#ffffff"} fillOpacity={i < 6 ? 1 : 0.18} />
      ))}
      <text x="558" y="336" fontFamily={FONT} fontSize="12" fill="#fff" fillOpacity="0.7">2 400 phrases pratiquées</text>
    </Frame>
  );
}

/* ── Hero backdrop: topographic mesh ──────────────────────── */
export function HeroMesh() {
  const lines = Array.from({ length: 22 });
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="mesh-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#mesh-fade)" fill="none" strokeWidth="1">
        {lines.map((_, i) => {
          const y = 120 + i * 38;
          const amp = 26 + i * 3.4;
          return (
            <path
              key={i}
              d={`M-40 ${y} C 300 ${y - amp}, 560 ${y + amp}, 860 ${y - amp * 0.6} S 1300 ${y + amp * 0.8}, 1480 ${y - amp * 0.3}`}
            />
          );
        })}
      </g>
      {/* vertical rhythm */}
      <g stroke="#fff" strokeOpacity="0.05" strokeWidth="1">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={120 * i} y1="0" x2={120 * i} y2="900" />
        ))}
      </g>
    </svg>
  );
}
