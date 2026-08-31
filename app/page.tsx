import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import {
  Arrow, Spark, Avatar, Logo,
  IconCompass, IconLayers, IconPulse, IconChip,
  LogoVercel, LogoStripe, LogoPostgres, LogoAnthropic, LogoDocker, LogoTypescript,
} from "@/components/icons";
import { MockTunnelTweak, MockGenHunt, MockFrenchPath, HeroMesh } from "@/components/mocks";

const YEAR = new Date().getFullYear();

/* ─────────────────────────  content  ───────────────────────── */

type Product = {
  name: string;
  cat: string;
  desc: string;
  href: string;
  tags: string[];
  img?: string;
  mock?: ReactNode;
  wide?: boolean;
};

const products: Product[] = [
  {
    name: "Deployzy",
    cat: "Platform · PaaS",
    desc:
      "A self-hostable Railway alternative. Deploy straight from GitHub, tunnel localhost to a public URL, and run managed Postgres, Redis and MySQL on infrastructure you actually own.",
    href: "https://deployzy.com",
    tags: ["Docker", "Next.js", "Postgres", "Self-hosted"],
    img: "/work/deployzy.png",
    wide: true,
  },
  {
    name: "InventPay",
    cat: "Fintech · Payments",
    desc:
      "Crypto payment infrastructure — accept payments online, run digital storefronts, and settle in BTC, ETH, LTC and USDT with SDKs in three languages.",
    href: "https://inventpay.io",
    tags: ["Express", "Prisma", "SDKs", "Webhooks"],
    img: "/work/inventpay.png",
  },
  {
    name: "ClaWTunnel",
    cat: "Applied AI · Agents",
    desc:
      "Deploy an AI assistant in two minutes that browses the web, automates real tasks, and reaches you on Telegram, WhatsApp or an actual phone call.",
    href: "https://clawtunnel.com",
    tags: ["Agents", "Voice", "Automation"],
    img: "/work/clawtunnel.png",
  },
  {
    name: "TunnelTweak",
    cat: "Consumer · Networking",
    desc:
      "An Android VPN built for fast, private connectivity on unreliable networks — plus a reseller panel businesses white-label as their own product.",
    href: "#",
    tags: ["Android", "WireGuard", "White-label"],
    mock: <MockTunnelTweak />,
  },
  {
    name: "GenHunt",
    cat: "Applied AI · Hiring",
    desc:
      "AI-powered talent matching that reads the whole pipeline, ranks genuine fit over keywords, and cuts first-pass screening from days to minutes.",
    href: "#",
    tags: ["Embeddings", "Ranking", "ATS"],
    mock: <MockGenHunt />,
  },
  {
    name: "FrenchPath AI",
    cat: "Applied AI · Education",
    desc:
      "Conversational French practice that adapts to the learner in real time — corrections in context, not a deck of flashcards.",
    href: "https://frenchpathai.com",
    tags: ["LLM tutoring", "Speech", "Curriculum"],
    mock: <MockFrenchPath />,
  },
];

const metrics = [
  { n: "6", l: "Products shipped" },
  { n: "50K+", l: "People served" },
  { n: "2020", l: "Founded in Lagos" },
  { n: "99.9%", l: "Platform uptime" },
];

const capabilities = [
  "Product strategy", "Interface design", "Design systems", "Payments infrastructure",
  "AI agents & LLM systems", "Platform engineering", "Cloud & DevOps", "SDKs & developer tooling",
  "Data pipelines", "Mobile apps",
];

const steps = [
  {
    n: "01",
    icon: <IconCompass />,
    h: "Frame the real problem",
    p: "We start by narrowing scope, not widening it. A week of hard questions about who this is for and what has to be true — before a single line of code earns its cost.",
  },
  {
    n: "02",
    icon: <IconLayers />,
    h: "Design and build as one motion",
    p: "Interface, architecture, and infrastructure move together in weekly cycles. You see something running at the end of every one, on a real deployment, not a prototype.",
  },
  {
    n: "03",
    icon: <IconPulse />,
    h: "Ship it, then own it",
    p: "Launch is the midpoint. We instrument, monitor and harden what we build — the same discipline we apply to our own products carrying real money.",
  },
];

const team = [
  {
    i: "JA",
    a: "#e2481f", b: "#7c2d12",
    name: "Jamal Akinola Olawale",
    role: "Founder · Lead Engineer",
    bio: "Self-taught engineer building at the intersection of fintech, applied AI and developer infrastructure since 2020. Architected every system Rimola runs in production.",
  },
  {
    i: "AO",
    a: "#0369a1", b: "#1e1b4b",
    name: "Amara Okeke",
    role: "Product Manager",
    bio: "Six years shaping African fintech products, previously at Paystack and Flutterwave. Translates messy market reality into scope a small team can actually ship.",
  },
];

const stack = [
  { el: <LogoTypescript />, k: "ts" },
  { el: <LogoVercel />, k: "vercel" },
  { el: <LogoPostgres />, k: "pg" },
  { el: <LogoStripe />, k: "stripe" },
  { el: <LogoDocker />, k: "docker" },
  { el: <LogoAnthropic />, k: "claude" },
];

/* ─────────────────────────  page  ───────────────────────── */

export default function Home() {
  return (
    <>
      <Nav />

      {/* ───── Hero ───── */}
      <header className="hero" id="top">
        <div className="hero__bg"><HeroMesh /></div>
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <div className="hero__grain" />

        <div className="wrap hero__inner">
          <Reveal className="hero__pill" as="div">
            <span className="pill pill--invert pill--live">
              <span className="dot" /> Lagos, Nigeria · Product studio est. 2020
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="display">
              We build what<br />others only <em>pitch.</em>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__sub">
              Rimola is a product studio grounded in execution. We design and ship software at
              the intersection of fintech, applied AI and developer infrastructure — with the
              polish to earn trust and the depth to survive scale.
            </p>
          </Reveal>

          <Reveal delay={240} className="hero__cta" as="div">
            <a className="btn btn--light" href="#contact">Start a project <Arrow /></a>
            <a className="btn btn--onDark" href="#work">See our work</a>
          </Reveal>

          <Reveal delay={320} className="hero__meta" as="div">
            {metrics.map((m) => (
              <div key={m.l}><strong>{m.n}</strong>{m.l}</div>
            ))}
          </Reveal>
        </div>
      </header>

      {/* ───── Capability marquee ───── */}
      <div className="marquee" aria-hidden>
        {[0, 1].map((dup) => (
          <div className="marquee__track" key={dup}>
            {capabilities.map((c) => (
              <span className="marquee__item" key={c}><IconChip /> {c}</span>
            ))}
          </div>
        ))}
      </div>

      {/* ───── Work ───── */}
      <section className="wrap section" id="work">
        <Reveal className="head head--center" as="div">
          <span className="pill"><span className="dot" /> Selected work</span>
          <h2 className="h2">Six products. All of them live.</h2>
          <p className="lede">
            We are our own hardest client. Everything below was designed, built and shipped
            in-house — and most of it is running in production right now.
          </p>
        </Reveal>

        <div className="work" style={{ marginTop: "clamp(40px, 6vw, 72px)" }}>
          {products.map((p, i) => {
            const external = p.href.startsWith("http");
            return (
              <Reveal
                key={p.name}
                delay={(i % 2) * 90}
                as="article"
                className={p.wide ? "work__card--wide" : ""}
              >
                <a
                  className="card"
                  href={p.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  style={{ height: "100%" }}
                >
                  <div className="card__visual">
                    <div className="chrome">
                      <div className="chrome__bar">
                        <i /><i /><i />
                        <span className="chrome__url">
                          {external ? p.href.replace(/^https?:\/\//, "") : `${p.name.toLowerCase()} · in development`}
                        </span>
                      </div>
                      {p.img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="chrome__shot"
                          src={p.img}
                          alt={`${p.name} product interface`}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="chrome__mock">{p.mock}</div>
                      )}
                    </div>
                  </div>

                  <div className="card__body">
                    <span className="card__cat">{p.cat}</span>
                    <h3 className="card__title">{p.name}</h3>
                    <p className="card__desc">{p.desc}</p>
                    <div className="card__tags">
                      {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                    </div>
                    <div className="card__foot">
                      <span className="tlink">
                        {external ? "Visit the product" : "In development"} <Arrow />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ───── Approach ───── */}
      <section className="section" id="approach" style={{ background: "var(--bg-sunk)", borderBlock: "1px solid var(--line)" }}>
        <div className="wrap">
          <Reveal className="head" as="div">
            <span className="pill"><Spark /> How we work</span>
            <h2 className="h2">Calm, senior execution — strategy through production.</h2>
            <p className="lede">
              No discovery theatre, no bench of juniors, no quarterly disappearing act.
              A small team that treats your product the way it treats its own.
            </p>
          </Reveal>

          <div className="steps" style={{ marginTop: "clamp(40px, 6vw, 68px)" }}>
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 100} as="div" className="step">
                <span className="step__n">{s.n}</span>
                <div className="step__icon">{s.icon}</div>
                <h3 className="h3">{s.h}</h3>
                <p>{s.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Stack (dark band) ───── */}
      <section className="dark section--tight">
        <div className="dark__glow" />
        <div className="wrap">
          <Reveal className="head head--center" as="div">
            <span className="pill"><Spark /> The stack we trust</span>
            <h2 className="h2" style={{ fontSize: "clamp(26px, 3.4vw, 40px)" }}>
              Boring tools, chosen on purpose.
            </h2>
          </Reveal>
          <Reveal delay={120} as="div" style={{ marginTop: 40 }}>
            <div className="logos">
              {stack.map((s) => (
                <div className="logos__cell" key={s.k}>{s.el}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───── Team ───── */}
      <section className="wrap section" id="team">
        <Reveal className="head" as="div">
          <span className="pill"><span className="dot" /> The team</span>
          <h2 className="h2">Small team. Serious craft.</h2>
          <p className="lede">
            The people you meet in the first call are the people who build it. That is the whole model.
          </p>
        </Reveal>

        <div className="team" style={{ marginTop: "clamp(36px, 5vw, 60px)" }}>
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 100} as="div" className="member">
              <Avatar initials={m.i} hueA={m.a} hueB={m.b} />
              <div>
                <div className="member__name">{m.name}</div>
                <div className="member__role">{m.role}</div>
                <p className="member__bio">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="wrap section" id="faq" style={{ paddingTop: 0 }}>
        <div className="faq">
          <Reveal className="head" as="div">
            <span className="pill"><Spark /> FAQs</span>
            <h2 className="h2">Questions we get asked all the time</h2>
            <p className="lede">
              Still unsure whether we are the right fit? Write to us anyway — we will tell you
              honestly if you are better served elsewhere.
            </p>
          </Reveal>
          <Reveal delay={120} as="div">
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="wrap section" id="contact" style={{ paddingTop: 0 }}>
        <Reveal as="div" className="cta">
          <div className="cta__grid" />
          <span className="pill pill--invert"><span className="dot" /> Taking on two projects this quarter</span>
          <h2 className="h2" style={{ marginTop: 26 }}>Let&apos;s build something that lasts.</h2>
          <p className="lede">
            If you are building in fintech, applied AI or infrastructure, tell us what you are
            after. One paragraph is enough to start the conversation.
          </p>
          <div className="cta__actions">
            <a className="btn btn--light" href="mailto:hello@rimola.org">hello@rimola.org <Arrow /></a>
            <a className="btn btn--onDark" href="https://deployzy.com" target="_blank" rel="noopener noreferrer">
              See Deployzy live
            </a>
          </div>
        </Reveal>
      </section>

      {/* ───── Footer ───── */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <Logo />
              <p>
                A product studio in Lagos, Nigeria — designing and shipping software at the
                intersection of fintech, applied AI and developer infrastructure.
              </p>
              <a className="footer__mail" href="mailto:hello@rimola.org">
                hello@rimola.org <Arrow />
              </a>
            </div>

            <div className="footer__col">
              <h4>Products</h4>
              <ul>
                <li><a href="https://deployzy.com" target="_blank" rel="noopener noreferrer">Deployzy</a></li>
                <li><a href="https://inventpay.io" target="_blank" rel="noopener noreferrer">InventPay</a></li>
                <li><a href="https://clawtunnel.com" target="_blank" rel="noopener noreferrer">ClaWTunnel</a></li>
                <li><a href="https://frenchpathai.com" target="_blank" rel="noopener noreferrer">FrenchPath AI</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Studio</h4>
              <ul>
                <li><a href="#work">Work</a></li>
                <li><a href="#approach">Approach</a></li>
                <li><a href="#team">Team</a></li>
                <li><a href="#faq">FAQs</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {YEAR} RIMOLA STUDIO — LAGOS, NIGERIA</span>
            <span>BUILT IN AFRICA. BUILT FOR THE WORLD.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
