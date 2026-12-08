import { setLang, type LangParams } from "@/lib/i18n";
import Link from "next/link";
import { Chev } from "@/components/Brand";
import { Photo } from "@/components/Photo";
import { HeroWave } from "@/components/HeroWave";
import { FaqBlock, JsonLd, ProcessTable, Statement, Lines } from "@/components/sections";
import {
  travelBusinesses, travelExpertise, travelFaq, travelMarquee, travelRows, travelSteps, travelWhy,
} from "@/lib/home";
import { apis, services } from "@/lib/site";
import { faqSchema, metaFor, siteDescription } from "@/lib/seo";

export const generateMetadata = metaFor({
  description: siteDescription,
  path: "/",
});

const pad = (i: number) => String(i + 1).padStart(2, "0");

export default async function HomePage({ params }: LangParams) {
  setLang((await params).lang);
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero hw" id="hero">
        <div className="hw-bg" aria-hidden="true" />
        <HeroWave />
        <div className="hw-content">
          <p className="hw-badge"><span className="hw-gear" aria-hidden="true">✈</span>Corporate (B2E) · B2B · B2C · DMC</p>
          <h1 className="hw-title">
            <span className="hl hw-product"><span>Elyra <em>Shield</em></span></span>
            <span className="hl hw-sub"><span>Corporate Travel Portal</span></span>
            <span className="hl hw-promise"><span>Bring your client’s travel spend down by <em>35%</em></span></span>
          </h1>
          <p className="hw-lead">Elyra builds customized travel projects for corporate travel (B2E), B2B, B2C and DMC, with built-in rules and approvals that bring down your travel expenses.</p>
          <div className="hw-ctas">
            <Link href="/request-demo/" className="hw-btn hw-btn-primary press">Request a Demo <span className="hw-arrow" aria-hidden="true">↗</span></Link>
            <a href="#expertise" className="hw-btn hw-btn-ghost press"><span className="hw-play" aria-hidden="true" />Explore what we do</a>
          </div>
        </div>
      </section>

      {/* ============ STATEMENT ============ */}
      <section className="statement">
        <Statement text="Travel businesses lose bookings to slow, disconnected systems. We give you one platform for flights, hotels, holidays and payments, under your brand, so you can sell more and spend less time keeping it running." />
        <div className="cta-row reveal">
          <Link href="/contact/" className="btn-pill press">Let&apos;s talk <Chev /></Link>
          <a href="#expertise" className="link">Explore what we do <Chev /></a>
        </div>
      </section>

      {/* ============ EXPERTISE ============ */}
      <section className="expertise container" id="expertise">
        <div className="split-head">
          <h2 className="h2 reveal">Everything a travel<br />business runs on</h2>
          <p className="reveal">Most travel businesses need more than one of these. We handle all four, so you don&apos;t have to coordinate separate suppliers.</p>
        </div>
        <div className="api-grid two">
          {travelExpertise.map(([t, d]) => <article className="api reveal" key={t}><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      {/* ============ READY-TO-USE SOLUTIONS: one split card per area ============ */}
      <section className="products" id="solutions">
        <div className="products-head container">
          <h2 className="h2 reveal">Ready-made travel<br />platforms</h2>
          <div className="products-intro reveal">
            <p>Ready-to-deploy travel platforms get you selling sooner, and we can tailor them to the way you work.</p>
            <Link href="/solutions/" className="link">Compare all solutions <Chev /></Link>
          </div>
        </div>

        <div className="product-rows container">
          {travelRows.map((row, i) => (
            <article className="prow reveal" key={row.title}>
              <Link href={row.href} className="prow-media press" aria-label={row.title}>
                <Photo name={row.photo} sizes="(min-width: 861px) 56vw, 92vw" className="tile-bg" />
                <ul className="tile-hl">
                  {row.points.map(([t, d], j) => <li key={t}><span className="mono">{pad(j)}</span><b>{t}</b><p>{d}</p></li>)}
                </ul>
              </Link>
              <div className="prow-copy">
                <span className="prow-num mono">{pad(i)}</span>
                <h3 className="prow-title">{row.title}</h3>
                <p>{row.desc}</p>
                <Link href={row.href} className="link">Explore {row.title.toLowerCase()} <Chev /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CUSTOM DEVELOPMENT: photo expands to full screen ============ */}
      {/* Pinned stages sit inside a section: GSAP wraps whatever it pins, and React must still
          find each top-level section directly in <main> when it swaps pages. */}
      <section className="bleed-sec" id="custom">
      <div className="bleed xp" data-expand>
        <div className="xp-frame bleed-frame">
          <div className="bleed-media"><Photo name="bleed" className="media-bg" /></div>
          <div className="cd-layout">
            <div className="cd-head">
              <p className="eyebrow light">Custom travel development</p>
              <h2 className="bleed-title">Have a travel idea?<br />Let&apos;s build it.</h2>
              <p className="cd-text">When a ready-made platform doesn&apos;t fit the way you sell travel, we&apos;ll build what does. We stay with you from planning and design through development and launch.</p>
              <Link href="/contact/" className="btn-pill press cd-cta">Build your travel platform with us <Chev /></Link>
            </div>
            <ul className="cd-grid">
              {services.map((sv, i) => (
                <li key={sv.slug}>
                  <Link href={`/custom-development/${sv.slug}/`} className="cd-item press"><span className="mono">{pad(i)}</span><b>{sv.name}</b><small>{sv.short}</small><Chev /></Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </section>

      {/* ============ INTEGRATION ============ */}
      <section className="marquee-sec" id="integrations">
        <div className="split-head container">
          <h2 className="h2 reveal">Every supplier,<br />one platform</h2>
          <p className="reveal">Flights, hotels, transfers, insurance and payments, connected through the supplier APIs you choose, so your customers book everything in one place.</p>
        </div>
        <div className="marquee" aria-label="Suppliers we connect">
          {[0, 1].map((copy) => (
            <div className="marquee-track" aria-hidden={copy === 1 || undefined} key={copy}>
              {travelMarquee.map((m) => <span key={m}>{m}</span>)}
            </div>
          ))}
        </div>
        <div className="api-grid container">
          {apis.map((a) => <Link href={`/api-integrations/${a.slug}/`} className="api reveal" key={a.slug}><h3>{a.name}</h3><p>{a.short}</p></Link>)}
        </div>
        <p className="fineprint">
          <Link className="link" href="/api-integrations/">View the integration directory <Chev /></Link><br />
          Some integrations depend on access and agreements with the third-party provider.
        </p>
      </section>

      {/* ============ INDUSTRIES: pinned gallery ============ */}
      <section className="carousel-sec" id="industries">
        <p className="eyebrow-serif">Travel businesses we power</p>
        <div className="carousel xp" data-hscroll>
          <button className="car-arrow prev press" aria-label="Previous">‹</button>
          <div className="car-viewport xp-frame">
            <div className="car-track">
              {travelBusinesses.map((m) => (
                <article className="car-slide" style={{ "--g1": m.g1, "--g2": m.g2 } as React.CSSProperties} key={m.tag}>
                  <div className="car-art"><Photo name={m.photo} sizes="100vw" /></div>
                  <div className="car-glass"><small>{m.tag}</small><h3>{m.title}</h3><p>{m.text}</p></div>
                </article>
              ))}
            </div>
          </div>
          <button className="car-arrow next press" aria-label="Next">›</button>
          <div className="car-dots" role="tablist" aria-label="Choose a travel business">
            {travelBusinesses.map((m, i) => (
              <button key={m.tag} role="tab" aria-label={`${m.tag} (${i + 1} of ${travelBusinesses.length})`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY ELYRA ============ */}
      <section className="why container" id="why">
        <h2 className="h2 center reveal">We understand technology.<br />We understand travel.</h2>
        <div className="why-grid">
          {travelWhy.map(([t, d], i) => (
            <article className="why-item reveal" key={t}><span className="mono">{pad(i)}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      {/* ============ THE ELYRA DIFFERENCE ============ */}
      <section className="effect-sec">
      <div className="effect xp" data-expand>
        <div className="effect-media xp-frame" id="effectMedia">
          <Photo name="d-custom-software-integrations" className="media-bg" />
          <svg className="routes" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="rg" cx="50%" cy="55%" r="60%">
                <stop offset="0" stopColor="#1546b0" />
                <stop offset="1" stopColor="#071a4d" />
              </radialGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#rg)" opacity=".55" />
            <g className="rings" fill="none" stroke="rgba(252,215,122,.18)">
              <circle cx="600" cy="400" r="120" /><circle cx="600" cy="400" r="210" /><circle cx="600" cy="400" r="310" /><circle cx="600" cy="400" r="420" />
            </g>
            <g className="arcs" fill="none" stroke="rgba(253,226,160,.7)" strokeWidth="1.4">
              <path d="M120 520 Q 360 120 600 400" /><path d="M600 400 Q 860 80 1080 300" />
              <path d="M220 200 Q 420 300 600 400" /><path d="M600 400 Q 820 620 1040 560" />
              <path d="M600 400 Q 640 120 760 90" />
            </g>
            <g fill="#e8eefb">
              <circle cx="120" cy="520" r="5" /><circle cx="1080" cy="300" r="5" /><circle cx="220" cy="200" r="5" />
              <circle cx="1040" cy="560" r="5" /><circle cx="760" cy="90" r="5" /><circle cx="600" cy="400" r="8" />
            </g>
          </svg>
          <h2 className="effect-title"><Lines text="Simple<br />by<br />design" /></h2>
          <div className="effect-copy">
            <p>You don&apos;t always need a new platform. Sometimes it&apos;s a matter of connecting a new supplier, or adding a portal for your agents. Sometimes a full booking platform is the right answer. We help you choose, without technology for its own sake.</p>
            <Link href="/contact/" className="link light">Talk it through with us <Chev /></Link>
          </div>
        </div>
      </div>
      </section>

      <ProcessTable steps={travelSteps} title="How we launch your travel business" />
      <FaqBlock faq={travelFaq} />
      <JsonLd data={faqSchema(travelFaq)} />
    </>
  );
}
