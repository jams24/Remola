"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "What kind of work do you take on?",
    a: "End-to-end product engagements in fintech, applied AI, and developer infrastructure — the same three domains our own products live in. That usually means taking something from a rough strategy to a production system: architecture, interface design, backend, infrastructure, and the deploy pipeline that keeps it running.",
  },
  {
    q: "How is a studio different from an agency?",
    a: "We build and operate our own products, so we carry real operational scars — payments that must reconcile, agents that must not hallucinate a transfer, servers that must survive a Monday. You get a team that has already made the expensive mistakes on its own money.",
  },
  {
    q: "How long does an engagement take?",
    a: "A focused v1 typically ships in 6–10 weeks. Larger platform work runs in monthly cycles with something demonstrable at the end of every one. We do not disappear for a quarter and return with a slide deck.",
  },
  {
    q: "What does it cost?",
    a: "Every scope is different, so we quote per engagement rather than per hour. Send us a paragraph on what you are building and we will come back with a fixed scope, a timeline, and a number — usually within two working days.",
  },
  {
    q: "Do you work with teams outside Nigeria?",
    a: "Most of them are. We are Lagos-based and work across European and North American time zones with a deliberate overlap window each day. Async by default, with a standing weekly call.",
  },
  {
    q: "Who actually writes the code?",
    a: "The people you meet in the first call. We stay deliberately small and take a limited number of engagements at a time — there is no bench of juniors behind the pitch.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="acc">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="acc__item" key={item.q} data-open={isOpen}>
            <h3>
              <button
                className="acc__q"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.q}
                <span className="acc__icon" aria-hidden />
              </button>
            </h3>
            <div
              className="acc__panel"
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
