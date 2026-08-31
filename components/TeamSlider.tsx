"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Member = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  img: string;
};

const MEMBERS: Member[] = [
  {
    slug: "issa-raji",
    name: "Issa Raji",
    role: "Founder",
    bio:
      "Sets the studio's direction and decides what Rimola builds and, just as often, what it declines. Keeps the team small on purpose and every engagement close to the work.",
    img: "/team/issa-raji.jpg",
  },
  {
    slug: "jamal-akinola",
    name: "Jamal Akinola",
    role: "Backend Engineer",
    bio:
      "Builds the systems underneath the products — payment flows, APIs, and the deployment infrastructure they run on. Self-taught, and responsible for most of what Rimola runs in production.",
    img: "/team/jamal-akinola.jpg",
  },
  {
    slug: "ayyuba-taiwo",
    name: "Ayyuba Taiwo",
    role: "Product Manager",
    bio:
      "Turns messy market reality into scope a small team can actually ship. Owns the roadmap, the release cadence, and the hard conversations about what gets cut.",
    img: "/team/ayyuba-taiwo.jpg",
  },
];

export default function TeamSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /** Width of one card plus the gap — read from the DOM so CSS stays the source of truth. */
  const step = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = step();
    const max = track.scrollWidth - track.clientWidth;
    setIndex(s ? Math.round(track.scrollLeft / s) : 0);
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft >= max - 2);
  }, [step]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollBy = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  const goTo = (i: number) => {
    trackRef.current?.scrollTo({ left: i * step(), behavior: "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); scrollBy(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); scrollBy(-1); }
  };

  return (
    <div className="slider">
      <div
        className="slider__track"
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Rimola Studio team members"
        onKeyDown={onKeyDown}
      >
        {MEMBERS.map((m, i) => (
          <article className="pcard" key={m.slug} aria-roledescription="slide" aria-label={`${i + 1} of ${MEMBERS.length}: ${m.name}`}>
            <div className="pcard__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.img}
                alt={`${m.name}, ${m.role} at Rimola Studio`}
                width={900}
                height={900}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <span className="pcard__idx">{String(i + 1).padStart(2, "0")}</span>
              <div className="pcard__scrim">
                <h3 className="pcard__name">{m.name}</h3>
                <span className="pcard__role">{m.role}</span>
              </div>
            </div>
            <p className="pcard__bio">{m.bio}</p>
          </article>
        ))}
      </div>

      <div className="slider__controls">
        <div className="slider__dots" role="tablist" aria-label="Select team member">
          {MEMBERS.map((m, i) => (
            <button
              key={m.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${m.name}`}
              className="slider__dot"
              data-active={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        <div className="slider__arrows">
          <button
            className="slider__arrow"
            aria-label="Previous team member"
            disabled={atStart}
            onClick={() => scrollBy(-1)}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M19 12H5m7-7-7 7 7 7" />
            </svg>
          </button>
          <button
            className="slider__arrow"
            aria-label="Next team member"
            disabled={atEnd}
            onClick={() => scrollBy(1)}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
