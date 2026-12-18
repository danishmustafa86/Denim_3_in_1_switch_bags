"use client";

import Image from "next/image";
import { useState } from "react";

const MODES = [
  {
    id: "backpack",
    label: "Backpack",
    when: "Lecture days",
    title: "Two straps, both hands free.",
    text: "Wear it on your back for the walk to campus and a full day of classes. Adjustable straps spread the weight of books and a laptop.",
    points: ["Adjustable shoulder straps", "Padded laptop compartment", "Secure main zip"],
    img: "/bags/back.jpeg",
    alt: "Back of the denim SWITCHBAG prototype showing both shoulder straps",
  },
  {
    id: "tote",
    label: "Tote",
    when: "Library runs",
    title: "Grab the handle and go.",
    text: "Tuck the straps away and carry it by the top handle. Quick to open on a desk, easy to set down beside your chair.",
    points: ["Top grab handle", "Wide zip opening", "Inside pockets for small things"],
    img: "/bags/angle.jpeg",
    alt: "SWITCHBAG prototype lying open, showing the top handle and zips",
  },
  {
    id: "shoulder",
    label: "Shoulder bag",
    when: "Quick trips home",
    title: "One strap, across the body.",
    text: "Clip a single strap and sling it over one shoulder for the bus ride home or a run to the market.",
    points: ["Single cross-body strap", "Front zip pocket within reach", "Light enough for half-day use"],
    img: "/bags/front.jpeg",
    alt: "Front of the denim SWITCHBAG prototype with front zip pocket",
  },
];

const FEATURES = [
  {
    k: "01",
    title: "Three carrying styles",
    text: "Backpack, tote or shoulder bag. One purchase covers the whole student day.",
    wide: true,
  },
  {
    k: "02",
    title: "Recovered denim",
    text: "Stitched from old jeans, so every piece has a slightly different shade.",
  },
  {
    k: "03",
    title: "Light-rain protection",
    text: "Treated to handle drizzle and splashes. Water-resistant, not waterproof.",
  },
  {
    k: "04",
    title: "Laptop compartment",
    text: "A padded sleeve for your laptop, being confirmed in prototype testing.",
  },
  {
    k: "05",
    title: "Secure zip and pockets",
    text: "A strong main zip and inside pockets for keys, cards and chargers.",
  },
  {
    k: "06",
    title: "Student price",
    text: "Reclaimed fabric, a local tailor and a short feature list keep it at Rs. 1,999.",
    wide: true,
  },
];

const STEPS = [
  { n: "1", title: "Collect", text: "Old jeans and accessories are bought from local sellers." },
  { n: "2", title: "Clean & sort", text: "Washed, checked and sorted by shade." },
  { n: "3", title: "Cut", text: "Panels are cut to our approved pattern." },
  { n: "4", title: "Stitch", text: "A local tailor sews straps, zips and pockets." },
  { n: "5", title: "Treat", text: "A water-repellent treatment is applied." },
  { n: "6", title: "Check & pack", text: "Seams, straps and zip inspected, then dispatched." },
];

const COMPARE = [
  {
    name: "Bazaar / unbranded bags",
    price: "Rs. 1,200 – 2,500",
    note: "Usually one style, mixed stitching, little rain protection",
  },
  {
    name: "Mid-range local brands",
    price: "Rs. 4,000 – 10,000",
    note: "Better quality, but beyond most student budgets",
  },
  {
    name: "Imported brands",
    price: "Rs. 12,000+",
    note: "Excellent bags, far too costly for a student",
  },
];

const ROADMAP = [
  { title: "Research", text: "Survey 50 to 100 students and study similar bags.", state: "done" },
  { title: "Prototype", text: "Pattern and sample bag made, straps adjusted after trying.", state: "now" },
  { title: "Testing", text: "All three styles, heavy load, seams, zips and a splash test.", state: "next" },
  { title: "Pilot batch", text: "20 to 30 bags made and sold on campus.", state: "next" },
];

const FAQ = [
  {
    q: "Is SWITCHBAG waterproof?",
    a: "No. It is water-resistant: the denim is treated to handle light rain and splashes. It is not made to be soaked or submerged.",
  },
  {
    q: "Why does my bag look a little different from the photos?",
    a: "Each bag is cut from recovered jeans, so shades and fades vary. Every piece is slightly different by nature.",
  },
  {
    q: "How do I order?",
    a: "Message us on WhatsApp or Instagram. We confirm your order and you pay cash on delivery. We also sell at campus stalls in Faisalabad.",
  },
  {
    q: "Will my laptop fit?",
    a: "The bag has a padded laptop compartment. The exact size is being confirmed during prototype testing, so tell us your laptop size when you pre-order.",
  },
  {
    q: "When will it be available?",
    a: "We are at the prototype stage. A pilot batch of 20 to 30 bags comes first; pre-orders tell us how many to make.",
  },
];

const PRICES = [1499, 1999, 2499];

const fmt = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;

export default function Home() {
  const [mode, setMode] = useState(0);
  const [price, setPrice] = useState(1999);
  const active = MODES[mode];

  const orderLink = `https://wa.me/?text=${encodeURIComponent(
    `Hi SWITCHBAG! I want to pre-order a 3-in-1 denim bag. A fair price for me would be ${fmt(price)}.`
  )}`;

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="logo" aria-label="SWITCHBAG home">
            <span className="logo-mark" aria-hidden="true" />
            SWITCH<b>BAG</b>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#concept">Concept</a>
            <a href="#switch">3 styles</a>
            <a href="#features">Features</a>
            <a href="#made">How it&apos;s made</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#pricing" className="btn btn-thread btn-sm">
            Pre-order
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero denim">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="pill">
                <i className="dot" /> Pilot batch of 30 · Faisalabad
              </span>
              <h1>
                One bag.
                <br />
                <span className="stitch-text">Three ways</span> to carry it.
              </h1>
              <p className="lede">
                Backpack, tote or shoulder bag. Stitched from old jeans, treated for light rain, and
                priced for students.
              </p>
              <div className="hero-cta">
                <a href="#pricing" className="btn btn-thread">
                  Pre-order for Rs. 1,999
                </a>
                <a href="#switch" className="btn btn-ghost">
                  See it switch
                </a>
              </div>
              <ul className="hero-ticks">
                <li>Cash on delivery</li>
                <li>Upcycled denim</li>
                <li>Water-resistant</li>
              </ul>
            </div>

            <div className="hero-art">
              <div className="photo photo-main">
                <Image
                  src="/bags/front.jpeg"
                  alt="The denim SWITCHBAG prototype, front view"
                  fill
                  priority
                  sizes="(max-width: 900px) 80vw, 420px"
                />
              </div>
              <div className="photo photo-side">
                <Image
                  src="/bags/angle.jpeg"
                  alt="Close view of the prototype's zips and denim"
                  fill
                  sizes="(max-width: 900px) 40vw, 220px"
                />
              </div>
              <div className="sticker" aria-hidden="true">
                <span>Rs.</span>
                <b>1,999</b>
              </div>
              <div className="chip chip-a">3-in-1</div>
              <div className="chip chip-b">Made from old jeans</div>
            </div>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((i) => (
                <span key={i}>
                  Backpack ✦ Tote ✦ Shoulder bag ✦ Upcycled denim ✦ Light-rain ready ✦ Laptop
                  compartment ✦ Cash on delivery ✦&nbsp;
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <div className="wrap stats-grid">
            <div>
              <b>3</b>
              <span>carrying styles in one bag</span>
            </div>
            <div>
              <b>Rs. 1,999</b>
              <span>planned student price</span>
            </div>
            <div>
              <b>30</b>
              <span>bags in the first pilot batch</span>
            </div>
            <div>
              <b>1 of 1</b>
              <span>each denim shade is unique</span>
            </div>
          </div>
        </section>

        {/* PROOF OF CONCEPT */}
        <section className="section alt" id="concept">
          <div className="wrap proof-grid">
            <div className="proof-img">
              <Image
                src="/bags/proof.jpeg"
                alt="SWITCHBAG concept: an old denim bag redesigned into a 3-in-1 bag shown in backpack, shoulder bag and tote modes"
                width={1226}
                height={1280}
                sizes="(max-width: 900px) 100vw, 580px"
              />
            </div>
            <div className="proof-copy">
              <p className="eyebrow">Proof of concept</p>
              <h2>From an old denim bag to three bags in one.</h2>
              <p className="sub">
                We started with a plain denim backpack and redesigned it into a convertible bag.
                Same fabric story, three ways to carry it.
              </p>
              <div className="proof-modes">
                <div>
                  <b>01</b>
                  <span>Backpack mode</span>
                </div>
                <div>
                  <b>02</b>
                  <span>Shoulder bag mode</span>
                </div>
                <div>
                  <b>03</b>
                  <span>Tote bag mode</span>
                </div>
              </div>
              <ul className="checks">
                <li>Upcycled denim</li>
                <li>Water-resistant treatment</li>
                <li>3-in-1 convertible design</li>
              </ul>
              <p className="fine">
                Concept render of the planned design, shown next to our first prototype.
              </p>
            </div>
          </div>
        </section>

        {/* SWITCH */}
        <section className="section" id="switch">
          <div className="wrap">
            <p className="eyebrow">The switch</p>
            <h2>The one bag for your whole student day.</h2>
            <p className="sub">
              Most bags do one job. When your day moves from lecture to library to a quick trip
              home, SWITCHBAG moves with it.
            </p>

            <div className="tabs" role="tablist" aria-label="Carrying styles">
              {MODES.map((m, i) => (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={i === mode}
                  className={i === mode ? "tab on" : "tab"}
                  onClick={() => setMode(i)}
                >
                  <small>{m.when}</small>
                  {m.label}
                </button>
              ))}
            </div>

            <div className="switch-card" key={active.id}>
              <div className="switch-img">
                <Image src={active.img} alt={active.alt} fill sizes="(max-width: 900px) 100vw, 520px" />
                <span className="tag">{active.label} mode</span>
              </div>
              <div className="switch-copy">
                <span className="count">
                  0{mode + 1}
                  <i>/03</i>
                </span>
                <h3>{active.title}</h3>
                <p>{active.text}</p>
                <ul className="checks">
                  {active.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="fine">Photos show our first prototype. Final bags may differ.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="section alt" id="features">
          <div className="wrap">
            <p className="eyebrow">Features</p>
            <h2>A short feature list, done properly.</h2>
            <p className="sub">Function comes first. The denim story is the bonus.</p>
            <div className="bento">
              {FEATURES.map((f) => (
                <article key={f.k} className={f.wide ? "tile wide" : "tile"}>
                  <span className="tile-k">{f.k}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT'S MADE */}
        <section className="section denim dark" id="made">
          <div className="wrap">
            <p className="eyebrow">Old jeans to new bag</p>
            <h2>Six steps, all in Faisalabad.</h2>
            <p className="sub">
              Used jeans and denim offcuts from local sellers. Zips, webbing and buckles from local
              accessory markets. One tailor, one pattern.
            </p>

            <div className="made-grid">
              <div className="made-photos">
                <div className="photo tall">
                  <Image src="/denim/stack.jpg" alt="A stack of folded jeans in different washes" fill sizes="(max-width: 900px) 50vw, 300px" />
                </div>
                <div className="photo">
                  <Image src="/denim/shelf.jpg" alt="Piles of denim jeans on a shelf" fill sizes="(max-width: 900px) 50vw, 300px" />
                </div>
                <div className="photo">
                  <Image src="/denim/patches.jpg" alt="Worn jeans with patches" fill sizes="(max-width: 900px) 50vw, 300px" />
                </div>
              </div>
              <ol className="steps">
                {STEPS.map((s) => (
                  <li key={s.n}>
                    <span className="step-n">{s.n}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="section" id="compare">
          <div className="wrap">
            <p className="eyebrow">Where it fits</p>
            <h2>Between the bazaar bag and the big brand.</h2>
            <p className="sub">Competitor prices are rough estimates, not quotes.</p>

            <div className="compare">
              {COMPARE.map((c) => (
                <div className="row" key={c.name}>
                  <div className="row-name">{c.name}</div>
                  <div className="row-price">{c.price}</div>
                  <div className="row-note">{c.note}</div>
                </div>
              ))}
              <div className="row us">
                <div className="row-name">SWITCHBAG</div>
                <div className="row-price">Rs. 1,999</div>
                <div className="row-note">
                  Three styles, a denim look and light-rain protection at one student price
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="section alt" id="pricing">
          <div className="wrap price-grid">
            <div className="price-card">
              <span className="pill pill-dark">Pre-order · Pilot batch</span>
              <h2>SWITCHBAG 3-in-1</h2>
              <div className="price">
                <span>Rs.</span>1,999
              </div>
              <p className="price-sub">One bag, one price. Cash on delivery.</p>
              <ul className="checks">
                <li>Backpack, tote and shoulder modes</li>
                <li>Upcycled denim, unique shade</li>
                <li>Water-resistant treatment</li>
                <li>Adjustable straps and secure zip</li>
                <li>Inside pockets and laptop compartment</li>
              </ul>
              <a className="btn btn-thread btn-block" href={orderLink} target="_blank" rel="noopener noreferrer">
                Pre-order on WhatsApp
              </a>
              <p className="fine">A small launch offer may apply for early buyers.</p>
            </div>

            <div className="poll">
              <p className="eyebrow">Help us set the price</p>
              <h3>What feels fair for a student?</h3>
              <p>
                We are testing three prices before the pilot batch. Pick one and it goes into your
                pre-order message.
              </p>
              <div className="poll-opts" role="radiogroup" aria-label="Fair price">
                {PRICES.map((p) => (
                  <button
                    key={p}
                    role="radio"
                    aria-checked={p === price}
                    className={p === price ? "opt on" : "opt"}
                    onClick={() => setPrice(p)}
                  >
                    {fmt(p)}
                  </button>
                ))}
              </div>
              <div className="poll-msg">
                <small>Your message</small>
                Hi SWITCHBAG! I want to pre-order a 3-in-1 denim bag. A fair price for me would be{" "}
                <b>{fmt(price)}</b>.
              </div>

              <div className="roadmap">
                {ROADMAP.map((r) => (
                  <div key={r.title} className={`road ${r.state}`}>
                    <span className="road-dot" />
                    <div>
                      <h4>
                        {r.title}
                        {r.state === "now" && <em>We are here</em>}
                      </h4>
                      <p>{r.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section" id="gallery">
          <div className="wrap">
            <p className="eyebrow">Gallery</p>
            <h2>The prototype, up close.</h2>
            <div className="gallery">
              <figure className="g g1">
                <Image src="/bags/front.jpeg" alt="Prototype front view" fill sizes="(max-width: 900px) 100vw, 400px" />
                <figcaption>Prototype · front</figcaption>
              </figure>
              <figure className="g g2">
                <Image src="/bags/back.jpeg" alt="Prototype back view with straps" fill sizes="(max-width: 900px) 50vw, 280px" />
                <figcaption>Prototype · straps</figcaption>
              </figure>
              <figure className="g g3">
                <Image src="/denim/wear.jpg" alt="Light-wash denim jeans" fill sizes="(max-width: 900px) 50vw, 280px" />
                <figcaption>Where the fabric starts</figcaption>
              </figure>
              <figure className="g g4">
                <Image src="/bags/angle.jpeg" alt="Prototype zips and denim texture" fill sizes="(max-width: 900px) 50vw, 280px" />
                <figcaption>Prototype · zips</figcaption>
              </figure>
              <figure className="g g5">
                <Image src="/bags/reference.jpeg" alt="A structured black backpack used as a shape reference" fill sizes="(max-width: 900px) 50vw, 280px" />
                <figcaption>Shape reference for the next sample</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section alt" id="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>Straight answers.</h2>
              <p className="sub">No unproven claims. If we have not tested it yet, we say so.</p>
            </div>
            <div className="faq">
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta denim">
          <div className="wrap cta-in">
            <h2>
              Give old jeans a <span className="stitch-text">second life</span>.
            </h2>
            <p>Reserve one of the first 30 bags. Pay on delivery.</p>
            <a className="btn btn-thread" href={orderLink} target="_blank" rel="noopener noreferrer">
              Pre-order on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <div>
            <div className="logo">
              <span className="logo-mark" aria-hidden="true" />
              SWITCH<b>BAG</b>
            </div>
            <p>Flexible everyday carrying, made from used denim in Faisalabad, Pakistan.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#switch">3 styles</a>
            <a href="#features">Features</a>
            <a href="#made">How it&apos;s made</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <p className="fine">
            Prototype stage. Prices and features are planned and may change. Denim stock photos
            from Unsplash.
          </p>
        </div>
      </footer>
    </>
  );
}
