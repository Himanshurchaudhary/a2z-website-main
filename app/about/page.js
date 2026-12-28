import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });

// A2Z ki apni e-commerce website
const shopUrl = "https://a2ztradinguae.shop/";
const shopLink = <a href={shopUrl} target="_blank" rel="noopener">a2ztradinguae.shop</a>;

const title = "About A2Z Trading LLC | Fruit & Vegetable Supplier in Dubai, UAE";
const description =
  "A2Z Trading LLC imports and supplies fresh fruits, vegetables and food products in the UAE since 2024. Wholesale from Dubai, shop online at a2ztradinguae.shop.";
const image = "/images/fresh-fruits-vegetables-dubai-about.webp";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const stats = [["100+", "sea shipments"], ["50+", "air shipments"], ["7+", "countries"], ["2024", "trading since"]];
const origins = ["India", "Vietnam", "China", "Iran", "Pakistan", "Bangladesh"];
const goods = [
  ["Fresh fruits and vegetables", "Our core trade, supplied from Al Aweer market in Dubai."],
  ["Food and beverages", "Everyday food lines for retail and hospitality."],
  ["Dairy products and eggs", "Kitchen staples for shops, hotels and homes."],
  ["Edible oils and fats", "Cooking essentials for trade buyers."],
  ["Other food commodities", "Ask us about the item you need."],
];
const details = [
  ["Legal name", "A2Z Trading LLC"],
  ["Company type", "Limited Liability Company"],
  ["Registered location", "Sharjah Media City (Shams), Entry E88, Sharjah, UAE"],
  ["Market location", "Al Aweer Central Fruits & Vegetable Market, Ras Al Khor, Dubai"],
  ["Trading since", "2024"],
  ["Online store", shopLink],
  ["Grocery brand", "CPNA Foods"],
];
const faqs = [
  ["Where is A2Z Trading LLC located?", "We are registered in Sharjah Media City (Shams) and trade from Al Aweer Central Fruits & Vegetable Market in Dubai."],
  ["Who do you supply?", "Supermarkets, wholesalers, hotels, restaurants and home delivery customers."],
  ["Can households order from you?", <>Yes. You can order online from our own e-commerce website, {shopLink}.</>],
];

export default function AboutPage() {
  const base = siteConfig.url ?? "";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: title,
        description,
        url: `${base}/about`,
        mainEntity: {
          "@type": "Organization",
          name: siteConfig.legalName,
          foundingDate: "2024",
          areaServed: "AE",
          brand: { "@type": "Brand", name: "CPNA Foods" },
          address: [
            { "@type": "PostalAddress", streetAddress: "Al Aweer Central Fruits & Vegetable Market, Ras Al Khor", addressLocality: "Dubai", addressCountry: "AE" },
            { "@type": "PostalAddress", streetAddress: "Sharjah Media City (Shams), Entry E88", addressLocality: "Sharjah", addressCountry: "AE" },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "About us", item: `${base}/about` },
        ],
      },
    ],
  };

  return (
    <main className={`abt ${display.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <header className="hero">
        <div className="heroText">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> / <span aria-current="page">About us</span>
          </nav>
          <h1>Fresh produce supplier in Dubai, UAE</h1>
          <p>A2Z Trading LLC brings fruits, vegetables and food products from trusted growers and exporters to businesses and homes across the region.</p>
          <div className="actions">
            <Link href="/contact" className="primary">Request a quote</Link>
            {/* <a href="#what-we-trade" className="secondary">See what we trade</a> */}
          </div>
        </div>
        <div className="heroPhoto">
          <Image src={image} alt="Fresh fruits and vegetables at a wholesale market in Dubai" fill sizes="(max-width: 860px) 100vw, 50vw" loading="eager" fetchPriority="high" />
        </div>
      </header>

      <dl className="stats">
        {stats.map(([n, label]) => (
          <div key={label}><dt>{label}</dt><dd>{n}</dd></div>
        ))}
      </dl>

      <section className="section split">
        <h2>Who we are</h2>
        <div className="prose">
          <p>We are a UAE import and export company focused on fresh produce and food commodities. Our daily work connects suppliers with distributors, wholesalers and retailers.</p>
          <p>The UAE links markets in Asia, Africa, Europe and the Middle East. From this hub we build long-term supplier relationships, widen our distribution network and keep quality at the centre of every order.</p>
          <p>Alongside wholesale trade, we run our own online store, {shopLink}.</p>
        </div>
      </section>

      <section className="route">
        <div>
          <h2>Where our produce comes from</h2>
          <ul>
            {origins.map((c) => (
              <li key={c}><span>{c}</span><i aria-hidden="true" /><span>UAE</span></li>
            ))}
          </ul>
        </div>
        <div className="routePhoto">
          <Image src="/images/produce-shipment-uae-service.webp" alt="Shipping containers bringing fresh produce to the UAE" fill sizes="(max-width: 860px) 100vw, 40vw" />
        </div>
      </section>

      <section id="what-we-trade" className="section split">
        <h2>What we trade</h2>
        <ul className="goods">
          {goods.map(([name, text]) => (
            <li key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="shop">
        <div>
          <h2>Doorstep Delivery? Shop online</h2>
          <p>Order from A2Z Trading’s own e-commerce website: food, beverages and household goods.</p>
        </div>
        <a href={shopUrl} className="shopBtn" target="_blank" rel="noopener">
          a2ztradinguae.shop <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="section split">
        <h2>Company details</h2>
        <dl className="details">
          {details.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section split">
        <h2>Common questions</h2>
        <div className="faq">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Tell us what you need supplied</h2>
        <Link href="/contact" className="primary">Request a quote</Link>
      </section>
    </main>
  );
}

const css = `
.abt { --teal: var(--primary, #0398b3); --ink: var(--navy, #0b2a3c); --sun: #ffc928; --mist: #e8f7fa; --pad: max(20px, calc((100% - 1140px) / 2)); color: var(--ink); background: #fff; overflow: clip; }
.abt h1, .abt h2, .abt h3, .abt .stats dd { font-family: var(--display), sans-serif; text-wrap: balance; margin: 0; }
.abt h2 { font-size: clamp(1.8rem, 3.6vw, 2.8rem); line-height: 1.1; }
.abt p { line-height: 1.7; margin: 0; }
.abt ul { list-style: none; margin: 0; padding: 0; }
.abt dl, .abt dd { margin: 0; }
.abt a:focus-visible, .abt summary:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }

.abt .hero { display: grid; grid-template-columns: 1.1fr 0.9fr; background: var(--ink); color: #fff; min-height: 600px; }
.abt .heroText { padding: 64px 48px 64px var(--pad); align-self: center; display: grid; gap: 24px; animation: abt-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1); }
.abt .hero h1 { font-size: clamp(2.5rem, 5.6vw, 4.6rem); line-height: 1; letter-spacing: -0.02em; }
.abt .heroText p { max-width: 52ch; color: #cfe3ea; }
.abt .crumbs { font-size: 0.85rem; }
.abt .crumbs a { color: var(--sun); }
.abt .heroPhoto { position: relative; min-height: 320px; clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%); }
.abt .heroPhoto img, .abt .routePhoto img { object-fit: cover; }

.abt .actions { display: flex; flex-wrap: wrap; gap: 12px; }
.abt .primary, .abt .secondary { padding: 14px 26px; border-radius: 6px; font-weight: 700; text-align: center; transition: transform 0.2s, background 0.2s; }
.abt .primary { background: var(--sun); color: var(--ink); }
.abt .secondary { border: 2px solid currentColor; }
.abt .primary:hover, .abt .secondary:hover { transform: translateY(-2px); }

.abt .stats { display: grid; grid-template-columns: repeat(4, 1fr); padding: 0 var(--pad); background: var(--sun); }
.abt .stats div { display: flex; flex-direction: column-reverse; padding: 28px 16px; border-left: 1px solid #0b2a3c33; }
.abt .stats dd { font-size: clamp(2rem, 4.5vw, 3.4rem); font-weight: 800; }

.abt .section { padding: 88px var(--pad); }
.abt .split { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 48px; align-items: start; }
.abt .split > h2 { position: sticky; top: 100px; }
.abt .prose { display: grid; gap: 18px; max-width: 65ch; font-size: 1.08rem; }
.abt .prose a, .abt .details a, .abt .faq a { color: #036f86; font-weight: 700; text-decoration: underline; }

.abt .route { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr); gap: 56px; padding: 80px var(--pad); background: var(--mist); }
.abt .route ul { margin-top: 28px; }
.abt .route li { display: grid; grid-template-columns: 8.5rem 1fr auto; align-items: center; gap: 14px; padding: 15px 0; font-weight: 700; border-bottom: 1px solid #0b2a3c1f; }
.abt .route i { position: relative; height: 2px; background: var(--teal); transform-origin: left; }
.abt .route i::after { content: ""; position: absolute; right: 0; top: -4px; width: 10px; height: 10px; border-radius: 50%; background: var(--sun); }
.abt .routePhoto { position: relative; min-height: 360px; border-radius: 200px 200px 8px 8px; overflow: hidden; }

.abt .goods li { padding: 22px 0; border-bottom: 1px solid #0b2a3c26; transition: padding 0.25s, box-shadow 0.25s; }
.abt .goods li:first-child { padding-top: 0; }
.abt .goods li:hover { padding-left: 16px; box-shadow: inset 4px 0 var(--sun); }
.abt .goods h3 { font-size: 1.35rem; }

.abt .shop { padding: 80px var(--pad); background: var(--teal); color: #fff; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; align-items: center; }
.abt .shop div { display: grid; gap: 14px; max-width: 52ch; }
.abt .shopBtn { display: inline-flex; align-items: center; gap: 16px; padding: 10px 10px 10px 30px; border-radius: 99px; background: var(--sun); color: var(--ink); font-weight: 700; font-size: clamp(1.1rem, 2.6vw, 1.8rem); animation: abt-pulse 2s ease-out infinite; }
.abt .shopBtn span { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: var(--ink); color: #fff; transition: rotate 0.3s; }
.abt .shopBtn:hover span { rotate: -45deg; }
.abt .shopBtn:focus-visible { outline-color: var(--ink); }

.abt .details div { display: grid; grid-template-columns: 11rem 1fr; gap: 16px; padding: 16px 0; border-bottom: 1px solid #0b2a3c1f; }
.abt .details dt { font-weight: 700; }
.abt .faq details { border-bottom: 1px solid #0b2a3c26; padding: 18px 0; }
.abt .faq summary { cursor: pointer; font-weight: 700; }
.abt .faq p { padding-top: 10px; }

.abt .cta { padding: 72px var(--pad); background: var(--ink); color: #fff; display: flex; flex-wrap: wrap; gap: 24px; justify-content: space-between; align-items: center; }

@keyframes abt-pulse { from { box-shadow: 0 0 0 0 rgb(255 201 40 / 0.7); } 70%, to { box-shadow: 0 0 0 18px rgb(255 201 40 / 0); } }
@keyframes abt-rise { from { transform: translateY(28px); } }
@keyframes abt-draw { from { transform: scaleX(0); } }
@keyframes abt-reveal { from { clip-path: inset(30% 0 0 0); } to { clip-path: inset(0); } }

/* Scroll animation: bina JavaScript ke; purane browser me content seedha dikhega */
@supports (animation-timeline: view()) {
  .abt .route i { animation: abt-draw linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
  .abt .routePhoto { animation: abt-reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; }
}

@media (max-width: 860px) {
  .abt .hero, .abt .split, .abt .route { grid-template-columns: minmax(0, 1fr); }
  .abt .heroText { padding: 48px 20px; }
  .abt .heroPhoto { clip-path: none; min-height: 300px; }
  .abt .split { gap: 28px; }
  .abt .split > h2 { position: static; }
  .abt .section { padding-block: 56px; }
  .abt .stats { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 520px) {
  .abt .primary, .abt .secondary { width: 100%; }
  .abt .details div { grid-template-columns: 1fr; gap: 4px; }
  .abt .route li { grid-template-columns: 6.5rem 1fr auto; }
}
@media (prefers-reduced-motion: reduce) {
  .abt *, .abt *::after { animation: none !important; transition: none !important; }
}
`;