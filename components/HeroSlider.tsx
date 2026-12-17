"use client";

import Link from "next/link";
import { Photo } from "@/components/Photo";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

/** One slide per Elyra product. `accent` is a pair of colours for the gradient word and the progress bar. */
const slides = [
  {
    name: "Shield",
    kind: "Corporate Travel Portal",
    tag: "Corporate · B2E",
    icon: "✈",
    promise: <>Bring your client’s travel spend down by <em>35%</em></>,
    lead: "Policies, approvals and spend control built in, so every trip your teams book follows the rules and costs less.",
    href: "/products/elyra-shield/",
    photo: "tileCorp",
    accent: ["#a78bfa", "#ec4899"],
  },
  {
    name: "Bridge",
    kind: "Business to Business",
    tag: "B2B · Agents",
    icon: "⇄",
    promise: <>One portal for every <em>agent</em> you sell through</>,
    lead: "Credit limits, markups and sub-agents managed in one place, with live flights, hotels and holidays for your partners.",
    href: "/products/elyra-bridge/",
    photo: "d-b2b-travel-portal",
    accent: ["#38bdf8", "#6366f1"],
  },
  {
    name: "Go",
    kind: "Business to Customer",
    tag: "B2C · Travellers",
    icon: "➜",
    promise: <>Let travellers book <em>direct</em>, under your brand</>,
    lead: "A fast, mobile-first booking site for flights, hotels and holidays, with payments built in and your brand on every page.",
    href: "/products/elyra-go/",
    photo: "d-b2c-travel-portal",
    accent: ["#34d399", "#06b6d4"],
  },
  {
    name: "Horizon",
    kind: "For DMC",
    tag: "DMC · Ground handling",
    icon: "◎",
    promise: <>Build, price and sell <em>destination</em> packages</>,
    lead: "Itineraries, departures, costing and supplier contracts in one system, so your team quotes faster and sells more.",
    href: "/products/elyra-horizon/",
    photo: "i-dmcs",
    accent: ["#fbbf24", "#f97316"],
  },
  {
    name: "Reach",
    kind: "Social Media Automation",
    tag: "Marketing · Social",
    icon: "✦",
    promise: <>Put your travel deals in front of <em>more people</em></>,
    lead: "Plan, create and publish posts across your social channels automatically, and turn followers into enquiries.",
    href: "/products/elyra-reach/",
    photo: "d-recharge-utility-api",
    accent: ["#f472b6", "#a855f7"],
  },
  {
    name: "Dwell",
    kind: "Property Management System",
    tag: "PMS · Hotels & stays",
    icon: "⌂",
    promise: <>Run your property from <em>one screen</em></>,
    lead: "Reservations, rates, housekeeping and guest billing together, connected to the channels where guests book.",
    href: "/products/elyra-dwell/",
    photo: "d-hotel-api",
    accent: ["#2dd4bf", "#3b82f6"],
  },
] as const;

const DURATION = 10_000; // each slide stays for 10 seconds

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false); // the visitor pressed pause

  // time already spent on a slide, kept across pauses so the timer and the progress bar agree
  const spent = useRef({ i: 0, ms: 0 });

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);

  useEffect(() => {
    if (spent.current.i !== index) spent.current = { i: index, ms: 0 };
    if (stopped) return;
    const started = performance.now();
    const id = window.setTimeout(() => go(index + 1), Math.max(0, DURATION - spent.current.ms));
    return () => {
      window.clearTimeout(id);
      if (spent.current.i === index) spent.current.ms += performance.now() - started;
    };
  }, [index, stopped, go]);

  const s = slides[index];
  const style = { "--hs-a": s.accent[0], "--hs-b": s.accent[1], "--hs-ms": `${DURATION}ms` } as CSSProperties;

  return (
    <div
      className={`hs${stopped ? " is-paused" : ""}`}
      style={style}
      role="region"
      aria-roledescription="carousel"
      aria-label="Elyra products"
    >
      <div className="hs-stage">
      <div
        className="hs-slide hw-content"
        key={index}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${slides.length}: Elyra ${s.name}`}
        aria-live={stopped ? "polite" : "off"}
      >
        <p className="hw-badge"><span className="hw-gear" aria-hidden="true">{s.icon}</span>{s.tag}</p>
        <h1 className="hw-title">
          <span className="hl hw-product"><span>Elyra <em>{s.name}</em></span></span>
          <span className="hl hw-sub"><span>{s.kind}</span></span>
          <span className="hl hw-promise"><span>{s.promise}</span></span>
        </h1>
        <p className="hw-lead">{s.lead}</p>
        <div className="hw-ctas">
          <Link href="/request-demo/" className="hw-btn hw-btn-primary press">Request a Demo <span className="hw-arrow" aria-hidden="true">↗</span></Link>
          <Link href={s.href} className="hw-btn hw-btn-ghost press">Explore Elyra {s.name}</Link>
        </div>
      </div>

      {/* one photo per product, cross-faded in a frame */}
      <div className="hs-visual" aria-hidden="true">
        <div className="hs-frame">
          {slides.map((t, i) => (
            <div className={`hs-photo${i === index ? " is-on" : ""}`} key={t.name}>
              <Photo name={t.photo} sizes="(min-width: 861px) 42vw, 92vw" priority={i === 0} />
            </div>
          ))}
        </div>
      </div>
      </div>

      <div className="hs-nav">
        <button
          type="button"
          className="hs-pause"
          onClick={() => setStopped((v) => !v)}
          aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
        >
          <span aria-hidden="true">{stopped ? "▶" : "❚❚"}</span>
        </button>
        <ol className="hs-tabs">
          {slides.map((t, i) => (
            <li key={t.name}>
              <button
                type="button"
                className={`hs-tab${i === index ? " is-on" : ""}${i < index ? " is-done" : ""}`}
                onClick={() => go(i)}
                aria-current={i === index ? "true" : undefined}
                aria-label={`Elyra ${t.name}, ${t.kind}`}
              >
                <span className="hs-bar" aria-hidden="true"><i key={i === index ? index : "x"} /></span>
                <span className="hs-num mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <b>Elyra {t.name}</b>
                <small>{t.kind}</small>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
