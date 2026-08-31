"use client";

import { useEffect, useState } from "react";
import { Arrow, Logo, Menu } from "./icons";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#team", label: "Team" },
  { href: "#faq", label: "FAQs" },
];

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav className="nav" data-stuck={stuck} data-open={open}>
      <div className="wrap nav__inner">
        <a href="#top" aria-label="Rimola Studio — home" onClick={() => setOpen(false)}>
          <Logo invert />
        </a>

        <div className="nav__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        <div className="nav__cta">
          <a className="btn" href="#contact">Start a project <Arrow /></a>
          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Menu open={open} />
          </button>
        </div>
      </div>

      <div className="nav__mobile">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a className="btn" href="#contact" onClick={() => setOpen(false)}>
          Start a project <Arrow />
        </a>
      </div>
    </nav>
  );
}
