import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });

const title = "Import, Export & Wholesale Food Services in Dubai | A2Z Trading";
const description =
  "A2Z Trading LLC offers fruit and vegetable import, export, wholesale distribution and food commodity trading in Dubai, UAE, plus grocery delivery via A2Z E-commerce.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website" },
  twitter: { card: "summary", title, description },
};

const services = [
  ["Fresh produce import", "Fruits and vegetables brought into the UAE by sea and air from trusted growers and exporters.", ["Sea shipments", "Air shipments"]],
  ["Export and international trade", "We connect suppliers and buyers across regional and international markets from our UAE base.", ["Supplier links", "Trade sourcing"]],
  ["Wholesale and distribution", "Supply from Al Aweer market for businesses that buy regularly or in volume.", ["Supermarkets", "Wholesalers", "Hotels", "Restaurants"]],
  ["Food commodity trading", "Beyond produce, we trade everyday food lines for retail and hospitality.", ["Dairy", "Eggs", "Edible oils", "Fats"]],
  ["Grocery delivery with A2Z E-commerce", "Households in Dubai order groceries on the A2Z E-commerce website and mobile app.", ["Website", "Mobile app", "Home delivery"]],
];
const photos = {
  0: ["/images/produce-shipment-uae-service-page-2.webp", "Shipping containers bringing fresh produce to the UAE"],
  2: ["/images/produce-shipment-uae-service-page-1.webp", "Fruit and vegetable wholesale supply in Dubai"],
};
const origins = ["India", "Vietnam", "China", "Iran", "Pakistan", "Bangladesh"];
const ticker = ["Fresh fruits", "Vegetables", "Dairy products", "Eggs", "Edible oils", "Food and beverages"];
const steps = [
  ["Share your list", "Tell us the items, quantity and delivery location."],
  ["Get a quote", "We reply with price and availability."],
  ["We source it", "Your order is arranged from our supply network."],
  ["Receive it", "The goods are delivered or made ready for you."],
];
const faqs = [
  ["Do you supply restaurants and hotels?", "Yes. We supply supermarkets, wholesalers, hotels and restaurants."],
  ["Which countries do you source from?", `Our sources include ${origins.join(", ")}.`],
  ["Can I order for my home?", "Yes, through A2Z E-commerce, our associated grocery delivery brand in Dubai."],
];

export default function ServicesPage() {
  const base = siteConfig.url ?? "";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        itemListElement: services.map(([name, text], i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Service", name, description: text, areaServed: "AE", provider: { "@type": "Organization", name: siteConfig.legalName } },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services` },
        ],
      },
    ],
  };

  return (
    <main className={`svc ${display.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <header className="hero">
        <div className="plane" aria-hidden="true">
          <i />
          <svg viewBox="0 0 24 24"><path transform="rotate(90 12 12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.500 1v-1.500L13 19v-5.500z" /></svg>
        </div>
        <div className="intro">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Services</span></nav>
          <h1>{"Fresh produce and food trading services in Dubai".split(" ").map((w, i) => [<span key={i} style={{ "--w": i }}>{w}</span>, " "])}</h1>
          <p>Import, export, wholesale and delivery from A2Z Trading LLC, trading since 2024.</p>
          <Link href="/contact" className="btn">Request a quote</Link>
        </div>
        <div className="visual">
          <div className="photo">
            <Image src="/images/produce-shipment-uae-service-page.webp" alt="Fresh fruits and vegetables at a wholesale market in Dubai" fill sizes="(max-width: 860px) 90vw, 500px" loading="eager" fetchPriority="high" />
            <span className="orbit" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path transform="rotate(90 12 12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" /></svg>
            </span>
            <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="58" />
              <path id="ring" d="M60 16a44 44 0 1 1-.1 0" />
              <text><textPath href="#ring" textLength="268">A2Z TRADING LLC, DUBAI, SINCE 2024</textPath></text>
              <text className="mid" x="60" y="69" textAnchor="middle">A2Z</text>
            </svg>
          </div>
          <div className="board">
            <p>Sourcing to Dubai from</p>
            <div className="flaps" aria-hidden="true">
              {origins.map((c, n) => (
                <div key={c}>
                  {[...c.toUpperCase().padEnd(10, "\u00a0")].map((ch, k) => <b key={k} style={{ "--t": `${n * 2.8 + k * 0.06}s` }}>{ch}</b>)}
                </div>
              ))}
            </div>
            <span className="sr">{origins.join(", ")}</span>
          </div>
        </div>
        <div className="sea" aria-hidden="true">
          <div className="ship">
            <svg viewBox="0 0 220 90">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <rect key={n} x={60 + (n % 5) * 28} y={n < 5 ? 37 : 19} width="28" height="18" fill={["#ffca28", "#0598b4", "#fff"][n % 3]} stroke="#07475a" strokeWidth="2" />
              ))}
              <path d="M16 55V16h30v39" fill="#fff" stroke="#07475a" strokeWidth="3" />
              <path d="M22 26h18" stroke="#07475a" strokeWidth="6" />
              <path d="M5 55h210l-22 32H24z" fill="#07475a" />
            </svg>
          </div>
        </div>
      </header>

      <div className="tapes">
        {[ticker, origins].map((list, row) => (
          <div className="ticker" key={row}>
            <div>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={row > 0 || copy > 0}>
                  {[...list, ...list].map((t, k) => <li key={k} aria-hidden={k >= list.length}>{t}</li>)}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <dl className="stats">
        {[["sea shipments", 100], ["air shipments", 50]].map(([label, n]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><span className="count" style={{ "--to": n }} aria-hidden="true" /><span className="sr">{n}+</span></dd>
          </div>
        ))}
        <div><dt>trading since</dt><dd>2024</dd></div>
      </dl>

      <section className="stack" aria-label="Our services">
        {services.map(([name, text, points], i) => (
          <article key={name} style={{ "--i": i }}>
            <div className="copy">
              <h2>{name}</h2>
              <p>{text}</p>
              {photos[i] && <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </div>
            <div className="art">
              {photos[i] ? (
                <Image src={photos[i][0]} alt={photos[i][1]} fill sizes="(max-width: 860px) 90vw, 440px" />
              ) : (
                <div className="reel">
                  <ul style={{ "--len": points.length }}>
                    {Array(6).fill(points).flat().map((p, k) => <li key={k} aria-hidden={k >= points.length}>{p}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="block">
        <h2>How an order works</h2>
        <div className="road" aria-hidden="true">
          <svg viewBox="0 0 100 60">
            <path d="M2 6h60v40H2z" fill="#0598b4" />
            <path d="M66 18h18l14 16v12H66z" fill="#ffca28" />
            <circle cx="20" cy="49" r="10" />
            <circle cx="80" cy="49" r="10" />
            <circle className="wheel" cx="20" cy="49" r="4" />
            <circle className="wheel" cx="80" cy="49" r="4" />
          </svg>
        </div>
        <ol className="steps">
          {steps.map(([name, text]) => (
            <li key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="block">
        <h2>Questions about our services</h2>
        {faqs.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>

      <section className="cta">
        <h2>Need regular supply?</h2>
        <Link href="/contact" className="btn">Request a quote</Link>
      </section>
    </main>
  );
}

const css = `
.svc { --ink: #07475a; --teal: #0598b4; --deep: #04768d; --sun: #ffca28; --mist: #e8f7fa; --pad: max(20px, calc((100% - 1140px) / 2)); color: var(--ink); background: #fff; overflow-x: clip; }
.svc h1, .svc h2, .svc h3 { font-family: var(--display), sans-serif; font-weight: 800; margin: 0; letter-spacing: -0.02em; text-wrap: balance; }
.svc h2 { font-size: clamp(2rem, 5vw, 3.6rem); line-height: 1.02; }
.svc p { margin: 0; line-height: 1.7; }
.svc ul, .svc ol { list-style: none; margin: 0; padding: 0; }
.svc a:focus-visible, .svc summary:focus-visible { outline: 3px solid var(--teal); outline-offset: 3px; }
.svc .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.svc .btn { display: inline-flex; align-items: center; gap: 20px; padding: 8px 8px 8px 30px; border-radius: 99px; background: #fff; color: var(--ink); font-weight: 800; letter-spacing: .06em; text-transform: uppercase; box-shadow: 0 12px 26px #0003; transition: translate .2s; }
.svc .btn::after { content: "→"; content: "→" / ""; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--sun); font-size: 1.4rem; transition: rotate .25s; animation: svc-ping 1.8s infinite; }
.svc .btn:hover { translate: 0 -4px; }
.svc .btn:hover::after { rotate: -45deg; }

.svc .hero { position: relative; overflow: hidden; display: grid; grid-template-columns: 1.1fr .9fr; gap: 56px; align-items: center; padding: 96px var(--pad) 180px; background: var(--teal); color: #fff; }
.svc .intro { display: grid; gap: 24px; justify-items: start; }
.svc nav a { color: inherit; text-decoration: underline; }
.svc h1 { font-size: clamp(2.7rem, 6.2vw, 5.2rem); line-height: .96; }
.svc h1 span { display: inline-block; animation: svc-word .8s cubic-bezier(.2,.9,.2,1.2) both; animation-delay: calc(var(--w) * 90ms); }
.svc .visual { display: grid; gap: 30px; min-width: 0; }
.svc .photo { position: relative; aspect-ratio: 4 / 3; border: 4px solid var(--ink); border-radius: 16px; box-shadow: 14px 14px 0 var(--teal); rotate: 2deg; transition: rotate .4s, scale .4s; }
.svc .photo:hover { rotate: -1deg; scale: 1.03; }
.svc .photo img { object-fit: cover; border-radius: 12px; }
.svc .stamp { position: absolute; z-index: 1; width: 130px; left: -46px; bottom: -34px; fill: var(--teal); animation: svc-spin 16s linear infinite; }
.svc .stamp path { fill: none; }
.svc .stamp text { fill: #fff; font-size: 11px; font-weight: 800; }
.svc .stamp .mid { font-size: 24px; }
.svc .board { padding: 16px; border-radius: 12px; background: var(--ink); color: #fff; }
.svc .board p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-size: .9rem; font-variant-numeric: tabular-nums; }
.svc .flaps { display: grid; perspective: 400px; }
.svc .flaps > div { grid-area: 1 / 1; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px; }
.svc .flaps b { padding: 8px 0; border-radius: 4px; text-align: center; background: linear-gradient(#0a5c73 49%, #042f3c 50%, #084d61 52%); color: var(--sun); font: 800 clamp(1.1rem, 2.4vw, 1.8rem)/1.3 var(--display), sans-serif; animation: svc-flap 16.8s var(--t) infinite both; }
.svc .plane { position: absolute; top: 24px; left: 0; display: flex; align-items: center; pointer-events: none; animation: svc-fly 14s linear infinite; }
.svc .plane i { width: 130px; border-top: 3px dashed var(--ink); }
.svc .plane svg { width: 44px; fill: var(--ink); }
.svc .sea { position: absolute; left: 0; right: 0; bottom: 0; height: 120px; pointer-events: none; }
.svc .sea::before, .svc .sea::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 46px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='46'%3E%3Cpath d='M0 14Q20 0 40 14T80 14V46H0Z' fill='%23fff'/%3E%3C/svg%3E") repeat-x; animation: svc-wave 2s linear infinite; }
.svc .ship { position: absolute; left: 0; bottom: 28px; width: 220px; animation: svc-sail 22s linear -8s infinite; }
.svc .ship svg { display: block; width: 100%; animation: svc-bob 2s ease-in-out infinite alternate; }

.svc .tapes { position: relative; height: 160px; }
.svc .ticker { position: absolute; top: 50px; left: -4%; width: 108%; overflow: hidden; padding: 12px 0; background: var(--ink); color: var(--sun); font: 800 1.4rem var(--display), sans-serif; rotate: -3deg; }
.svc .ticker > div { display: flex; width: max-content; animation: svc-slide 40s linear infinite; }
.svc .ticker ul { display: flex; }
.svc .ticker li { padding: 0 26px; white-space: nowrap; }
.svc .ticker + .ticker { rotate: 3deg; background: var(--sun); color: var(--ink); }
.svc .ticker + .ticker > div { animation-direction: reverse; }

.svc .stats { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; padding: 48px var(--pad); text-align: center; }
.svc .stats div { display: flex; flex-direction: column-reverse; }
.svc .stats dd { margin: 0; font: 800 clamp(2.6rem, 9vw, 7rem)/1 var(--display), sans-serif; color: var(--teal); }
.svc .count { --svc-n: var(--to); counter-reset: n var(--svc-n); animation: svc-count 2.5s ease-out; }
.svc .count::after { content: counter(n) "+"; }

.svc .stack { padding: 48px var(--pad); }
.svc article { position: sticky; top: calc(72px + var(--i) * 16px); display: grid; grid-template-columns: 1.2fr .8fr; gap: 36px; align-items: center; min-height: 400px; margin-bottom: 56px; padding: clamp(24px, 5vw, 56px); border: 4px solid var(--ink); border-radius: 32px; overflow: clip; background: var(--deep); color: #fff; }
.svc article:nth-child(2) { background: var(--sun); color: var(--ink); }
.svc article:nth-child(3) { background: var(--mist); color: var(--ink); }
.svc article:nth-child(4) { background: var(--ink); }
.svc article:nth-child(5) { background: #fff; color: var(--ink); }
.svc .copy { display: grid; gap: 18px; }
.svc .copy ul { display: flex; flex-wrap: wrap; gap: 8px; }
.svc .copy li { padding: 5px 12px; border: 2px solid currentColor; border-radius: 6px; font-weight: 700; }
.svc .art { position: relative; height: 300px; overflow: hidden; border-radius: 14px; }
.svc .art img { object-fit: cover; transition: scale .6s; }
.svc article:hover img { scale: 1.1; }
.svc .reel { height: 100%; overflow: hidden; mask-image: linear-gradient(transparent, #000 25% 75%, transparent); }
.svc .reel ul { animation: svc-reel calc(var(--len) * 6s) linear infinite; }
.svc .reel li { font: 800 clamp(1.8rem, 3.4vw, 2.8rem)/1.5 var(--display), sans-serif; white-space: nowrap; }

.svc .block { padding: 64px var(--pad); }
.svc .road { position: relative; height: 80px; margin-bottom: 28px; border-bottom: 4px dashed var(--ink); }
.svc .road svg { position: absolute; left: 0; bottom: 0; width: 100px; animation: svc-drive 7s ease-in-out infinite alternate; }
@supports (animation-timeline: view()) { .svc .road svg { animation: svc-drive linear both; animation-timeline: view(); animation-range: cover 15% cover 65%; } }
.svc .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; counter-reset: step; }
.svc .steps li { padding: 22px; border: 3px solid var(--ink); border-radius: 12px; transition: translate .25s, box-shadow .25s; }
.svc .steps li:hover { translate: -6px -6px; box-shadow: 8px 8px 0 var(--sun); }
.svc .steps li::before { counter-increment: step; content: counter(step); display: block; font: 800 3.5rem/1.1 var(--display), sans-serif; color: var(--teal); }
.svc details { padding: 20px 0; border-bottom: 3px solid var(--ink); }
.svc summary { margin-top: 4px; cursor: pointer; font-weight: 800; font-size: 1.15rem; }
.svc details p { padding-top: 10px; }
.svc details[open] p { animation: svc-drop .4s ease; }
.svc .cta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px; padding: 110px var(--pad); background: var(--teal); color: #fff; }
.svc .cta h2 { font-size: clamp(3rem, 8vw, 6.5rem); }

@property --svc-n { syntax: "<integer>"; inherits: false; initial-value: 0; }
@keyframes svc-count { from { --svc-n: 0; } }
@keyframes svc-word { from { opacity: 0; transform: translateY(60px) rotate(8deg); } }
@keyframes svc-spin { to { rotate: 360deg; } }
@keyframes svc-flap { 0% { opacity: 0; transform: rotateX(-90deg); } 0.1% { opacity: 1; } 2.5% { transform: rotateX(0); } 16.66% { opacity: 1; } 16.67%, 100% { opacity: 0; } }
@keyframes svc-wipe { from { clip-path: inset(-10% 100% -10% 0); } to { clip-path: inset(-10% 0); } }
@supports (animation-timeline: view()) {
  .svc .art, .svc .block h2, .svc .cta h2 { animation: svc-wipe linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
  .svc .count { display: inline-block; animation: svc-count linear both; animation-timeline: view(); animation-range: entry 0% cover 25%; }
}
@keyframes svc-fly { from { transform: translate(-200px, 36px); } to { transform: translate(100vw, -8px); } }
@keyframes svc-sail { from { transform: translateX(-240px); } to { transform: translateX(100vw); } }
@keyframes svc-bob { from { transform: translateY(-3px) rotate(-1.5deg); } to { transform: translateY(4px) rotate(1.5deg); } }
@keyframes svc-wave { to { background-position-x: 80px; } }
@keyframes svc-slide { to { transform: translateX(-50%); } }
@keyframes svc-reel { to { transform: translateY(-50%); } }
@keyframes svc-drive { to { left: calc(100% - 100px); } }
@keyframes svc-drop { from { opacity: 0; transform: translateY(-10px); } }

.svc .intro p { font-size: 1.2rem; font-weight: 700; }
.svc .hero a:focus-visible, .svc .cta a:focus-visible { outline-color: var(--sun); }
.svc .visual { gap: 56px; }
.svc .photo { justify-self: center; width: min(100% - 60px, 380px); aspect-ratio: 1; margin-top: 28px; border: 10px solid #fff; border-radius: 50%; box-shadow: 0 0 0 10px var(--sun); rotate: none; }
.svc .photo:hover { rotate: none; }
.svc .photo img { border-radius: 50%; }
.svc .orbit { position: absolute; inset: -40px; border: 3px dashed #fff; border-radius: 50%; pointer-events: none; animation: svc-spin 10s linear infinite; }
.svc .orbit svg { position: absolute; top: -22px; left: calc(50% - 22px); width: 44px; fill: var(--sun); }
.svc .stamp { left: -34px; bottom: -14px; fill: var(--sun); }
.svc .stamp text { fill: var(--ink); }
.svc .plane i { border-color: var(--sun); }
.svc .plane svg { fill: var(--sun); }
.svc .sea::before { bottom: 14px; opacity: .45; animation-direction: reverse; animation-duration: 3.5s; }
.svc .cta { position: relative; overflow: clip; }
.svc .hero::before, .svc article::after, .svc .cta::after { content: ""; position: absolute; top: -10%; left: -30%; width: 40px; height: 120%; background: currentColor; box-shadow: 62px 0 0 currentColor; opacity: .1; transform: skewX(-24deg); pointer-events: none; animation: svc-sweep 7s ease-in-out infinite; }
.svc .stats { background: var(--mist); }
.svc .stats div { position: relative; justify-content: center; width: min(230px, 100%); aspect-ratio: 1; margin: auto; }
.svc .stats div::before { content: ""; position: absolute; inset: 0; border: 4px dashed var(--teal); border-radius: 50%; animation: svc-spin 20s linear infinite; }
.svc .stats dd { font-size: clamp(2.8rem, 5vw, 4.2rem); }
.svc .copy li { border-radius: 99px; }
.svc .road { border-bottom: 0; }
.svc .road::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 4px; background: linear-gradient(90deg, var(--ink) 60%, transparent 0) 0 0 / 40px 100%; animation: svc-road .6s linear infinite; }
.svc .wheel { fill: none; stroke: #fff; stroke-width: 3; stroke-dasharray: 8 4; transform-box: fill-box; transform-origin: center; animation: svc-spin .8s linear infinite; }
.svc .steps li::before { display: grid; place-items: center; width: 60px; height: 60px; margin-bottom: 12px; border-radius: 50%; background: var(--sun); color: var(--ink); font-size: 1.6rem; animation: svc-hop 4s ease infinite; }
.svc .steps li:nth-child(2)::before { animation-delay: 1s; }
.svc .steps li:nth-child(3)::before { animation-delay: 2s; }
.svc .steps li:nth-child(4)::before { animation-delay: 3s; }
@keyframes svc-sweep { 60%, 100% { left: 125%; } }
@keyframes svc-road { to { background-position-x: -40px; } }
@keyframes svc-hop { 0%, 30%, 100% { transform: none; } 15% { transform: translateY(-14px) scale(1.15); background: var(--teal); color: #fff; } }
@keyframes svc-ping { from { box-shadow: 0 0 0 0 #ffca28cc; } 70%, to { box-shadow: 0 0 0 14px #ffca2800; } }
@keyframes svc-swing { from { transform: translateX(-130px) rotate(-6deg) scale(.9); } }
@keyframes svc-swing-r { from { transform: translateX(130px) rotate(6deg) scale(.9); } }
@keyframes svc-bar { from { transform: scaleX(0); } }
@supports (animation-timeline: view()) {
  .svc article { animation: svc-swing linear both; animation-timeline: view(); animation-range: entry 0% entry 90%; }
  .svc article:nth-child(even) { animation-name: svc-swing-r; }
  .svc::before { content: ""; position: fixed; inset: 0 0 auto; height: 5px; z-index: 999; background: var(--sun); transform-origin: left; animation: svc-bar linear; animation-timeline: scroll(); }
}

@media (max-width: 860px) {
  .svc .hero, .svc article { grid-template-columns: minmax(0, 1fr); }
  .svc .stamp { width: 96px; left: -8px; }
  .svc .stats { grid-template-columns: 1fr; gap: 24px; }
  .svc article { gap: 20px; }
  .svc .art { height: 200px; }
  .svc .steps { grid-template-columns: 1fr; }
}
@media (max-height: 700px) { .svc article { position: static; } }
@media (prefers-reduced-motion: reduce) {
  .svc *, .svc *::before, .svc *::after, .svc::before { animation: none !important; transition: none !important; }
  .svc .plane, .svc .flaps > div + div { display: none; }
}
`;