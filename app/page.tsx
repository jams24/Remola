import type { ReactNode } from "react";

const YEAR = new Date().getFullYear();

function Arrow() {
  return (
    <svg className="arr" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

type Product = {
  name: string;
  cat: string;
  desc: string;
  href: string;
  grad: string;
  preview: ReactNode;
};

const products: Product[] = [
  {
    name: "InventPay",
    cat: "Fintech",
    desc: "Invoicing and billing infrastructure — crypto-native payments, storefronts, and payout rails for modern businesses.",
    href: "https://inventpay.io",
    grad: "linear-gradient(135deg,#0f766e,#065f46)",
    preview: (
      <div className="mock-body">
        <div className="k">Invoice · #INV-2049</div>
        <div className="h">$1,240.00</div>
        <div className="row"><span className="chip">Paid</span><span className="chip">USDT</span><span className="chip">Auto-settle</span></div>
      </div>
    ),
  },
  {
    name: "TunnelTweak",
    cat: "Consumer · VPN",
    desc: "An Android VPN for fast, private, secure connectivity — with a reseller panel businesses can white-label.",
    href: "#",
    grad: "linear-gradient(135deg,#4338ca,#6d28d9)",
    preview: (
      <div className="mock-body">
        <div className="k">Secure tunnel</div>
        <div className="h">Connected</div>
        <div className="row"><span className="chip">🇳🇬 Lagos</span><span className="chip">42 ms</span><span className="chip">AES-256</span></div>
      </div>
    ),
  },
  {
    name: "ClaWTunnel",
    cat: "Developer tooling",
    desc: "Secure tunneling infrastructure — expose localhost, inspect traffic, and test webhooks without deploying.",
    href: "#",
    grad: "linear-gradient(135deg,#1e293b,#334155)",
    preview: (
      <div className="mock-body" style={{ fontFamily: "var(--font-sans)" }}>
        <div className="k">$ claw http 3000</div>
        <div className="h" style={{ fontSize: 18 }}>→ https://a1b2.claw.dev</div>
        <div className="row"><span className="chip">200 OK</span><span className="chip">12 ms</span></div>
      </div>
    ),
  },
  {
    name: "GenHunt",
    cat: "AI · Hiring",
    desc: "AI-powered recruiting and talent matching — surface the right candidates and cut screening time to minutes.",
    href: "#",
    grad: "linear-gradient(135deg,#be123c,#c2410c)",
    preview: (
      <div className="mock-body">
        <div className="k">Match score</div>
        <div className="h">96% fit</div>
        <div className="bars"><b style={{ height: "40%" }} /><b style={{ height: "70%" }} /><b style={{ height: "96%" }} /><b style={{ height: "58%" }} /><b style={{ height: "82%" }} /></div>
      </div>
    ),
  },
  {
    name: "Deployzy",
    cat: "Platform · PaaS",
    desc: "A self-hostable Railway alternative — deploy from GitHub, tunnel localhost, and run managed databases on your own VPS.",
    href: "https://deployzy.com",
    grad: "linear-gradient(135deg,#065f46,#0b3d2e)",
    preview: (
      <div className="mock-body" style={{ fontFamily: "var(--font-sans)" }}>
        <div className="k">Deploy · main</div>
        <div className="h" style={{ fontSize: 18 }}>✓ Build successful</div>
        <div className="row"><span className="chip">running</span><span className="chip">app.deployzy.app</span></div>
      </div>
    ),
  },
  {
    name: "FrenchPath AI",
    cat: "AI · Education",
    desc: "A language-learning platform that adapts to you — conversational French practice powered by AI tutoring.",
    href: "#",
    grad: "linear-gradient(135deg,#0369a1,#2563eb)",
    preview: (
      <div className="mock-body">
        <div className="k">Leçon 12 · Le futur</div>
        <div className="h">Bonjour 👋</div>
        <div className="row"><span className="chip">Streak · 14</span><span className="chip">A2 → B1</span></div>
      </div>
    ),
  },
];

const stats = [
  { num: "5+", lbl: "Products shipped" },
  { num: "50K+", lbl: "Users served" },
  { num: "2020", lbl: "Founded in Lagos" },
  { num: "3", lbl: "Domains: fintech · AI · infra" },
];

const principles = [
  { n: "01", h: "Infrastructure-grade quality", p: "We build products that earn trust — the kind of reliability people quietly depend on. Polish on the surface, depth underneath." },
  { n: "02", h: "Calm execution", p: "A lean senior team that ships. No noise, no theatre — just steady, deliberate progress from strategy to production." },
  { n: "03", h: "AI with intention", p: "We use AI to move faster and build sharper, never as a gimmick. Applied where it compounds real leverage." },
];

const team = [
  { i: "JA", name: "Jamal Akinola Olawale", role: "Founder & Lead Engineer", bio: "Self-taught engineer building at the intersection of fintech, AI, and developer infrastructure since 2020." },
  { i: "AO", name: "Amara Okeke", role: "Product Manager", bio: "6+ years shaping African fintech products — previously at Paystack and Flutterwave." },
];

export default function Home() {
  return (
    <>
      {/* Nav */}
      <nav className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">R</span> Rimola
          </a>
          <div className="nav-links">
            <a className="hide-sm" href="#work">Work</a>
            <a className="hide-sm" href="#approach">Approach</a>
            <a className="hide-sm" href="#team">Team</a>
            <a className="btn btn-ghost" href="#contact">Get in touch <Arrow /></a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="wrap hero" id="top">
        <div className="reveal">
          <span className="hero-badge"><span className="dot" /> Lagos, Nigeria · Product studio est. 2020</span>
          <h1 className="serif">
            Built in Africa.<br />Built for <em>the world.</em>
          </h1>
          <p className="hero-sub">
            Rimola is a product studio grounded in execution, not noise. We design and ship
            software at the intersection of fintech, AI, and developer tooling — with the
            polish to earn trust and the depth to scale.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">Start a project <Arrow /></a>
            <a className="btn btn-ghost" href="#work">See our work</a>
          </div>
          <div className="hero-meta">
            <span>◆ Fintech</span><span>◆ Applied AI</span><span>◆ Developer infrastructure</span>
          </div>
        </div>

        {/* Stats */}
        <div className="stats reveal" style={{ animationDelay: "0.08s" }}>
          {stats.map((s) => (
            <div className="stat" key={s.lbl}>
              <div className="num serif">{s.num}</div>
              <div className="lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Work */}
      <section className="wrap section" id="work">
        <div className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="serif">Products we&apos;ve designed, built, and shipped.</h2>
          <p>A lean senior team with an Africa-to-world perspective — five-plus products serving tens of thousands of people.</p>
        </div>
        <div className="work-grid">
          {products.map((p) => {
            const external = p.href.startsWith("http");
            return (
              <a className="work-card" key={p.name} href={p.href} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>
                <div className="work-preview" style={{ background: p.grad, color: "#fff" }}>
                  <div className="mock">
                    <div className="mock-bar"><i /><i /><i /></div>
                    {p.preview}
                  </div>
                </div>
                <div className="work-body">
                  <div className="work-cat">{p.cat}</div>
                  <div className="work-title">{p.name}</div>
                  <p className="work-desc">{p.desc}</p>
                  <span className="work-link">{external ? "Visit product" : "Learn more"} <Arrow /></span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Approach */}
      <section className="wrap section" id="approach" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">How we work</span>
          <h2 className="serif">Calm, senior execution — from strategy to production.</h2>
          <p>We collaborate on product strategy, experience design, and engineering delivery across product, data, and infrastructure.</p>
        </div>
        <div className="approach-grid">
          {principles.map((pr) => (
            <div className="principle" key={pr.n}>
              <div className="n">{pr.n}</div>
              <h3>{pr.h}</h3>
              <p>{pr.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="wrap section" id="team" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">The team</span>
          <h2 className="serif">Small team. Serious craft.</h2>
        </div>
        <div className="team-grid">
          {team.map((m) => (
            <div className="member" key={m.name}>
              <div className="av serif">{m.i}</div>
              <div>
                <div className="name">{m.name}</div>
                <div className="role">{m.role}</div>
                <p className="bio">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="wrap section" id="contact" style={{ paddingTop: 0 }}>
        <div className="cta">
          <h2 className="serif">Let&apos;s build something that lasts.</h2>
          <p>Have a product in fintech, AI, or infrastructure? We partner with a small number of teams at a time.</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="mailto:hello@rimola.org">hello@rimola.org <Arrow /></a>
            <a className="btn btn-ghost" href="https://deployzy.com" target="_blank" rel="noopener">See Deployzy live</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="brand"><span className="brand-mark">R</span> Rimola Studio</div>
          <div className="footer-links">
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a href="#team">Team</a>
            <a href="mailto:hello@rimola.org">Contact</a>
          </div>
          <div className="muted">© {YEAR} Rimola Studio · Lagos, Nigeria</div>
        </div>
      </footer>
    </>
  );
}
