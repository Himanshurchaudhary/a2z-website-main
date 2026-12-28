import { cacheLife } from "next/cache";
import Link from "next/link";
import Script from "next/script";
import { certifications } from "@/lib/certifications";
import { siteConfig } from "@/lib/siteConfig";

const title = "Trade License & VAT Registration | A2Z Trading LLC, UAE";
const description =
  "A2Z Trading LLC holds Sharjah Media City (Shams) business license 2429837.01 and is VAT registered in the UAE under TRN 104346859200003.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/certifications" },
  openGraph: { title, description, url: "/certifications", type: "website" },
};

const LICENSE_END = "2030-04-29T23:59:59+04:00";
const docs = [
  { tone: "teal", title: "Business License", issuer: "Sharjah Media City (Shams) Free Zone", label: "License No.", number: "2429837.01", stamp: "Active", note: "Licensed for wholesale food trading along with general trading.", until: LICENSE_END },
  { tone: "yellow", title: "VAT Registration", issuer: "Federal Tax Authority, United Arab Emirates", label: "Tax Registration Number", number: "104346859200003", stamp: "Registered", note: "A2Z Trading LLC is registered for Value Added Tax in the UAE." },
];
const activities = ["Food and beverages", "Fruit and vegetables", "Dairy", "Meat", "Fishery", "Coffee, tea and spices", "General trading"];
const faqs = [
  ["How can I check the VAT number?", "Copy the Tax Registration Number and enter it in the TRN verification tool on the Federal Tax Authority website, tax.gov.ae."],
  ["Who issued the business license?", "Sharjah Media City (Shams) Free Zone in Sharjah, UAE."],
  ["Can I ask for a copy of a document?", "Contact us and tell us which document you need."],
];

export default async function CertificationsPage() {
  "use cache";
  cacheLife("hours");

  const left = Math.max(0, Math.floor((Date.parse(LICENSE_END) - Date.now()) / 1000));
  const time = [["days", Math.floor(left / 86400)], ["hours", Math.floor(left / 3600) % 24], ["minutes", Math.floor(left / 60) % 60], ["seconds", left % 60]];
  const base = siteConfig.url ?? "";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: siteConfig.legalName, vatID: "104346859200003", identifier: "2429837.01" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Certifications", item: `${base}/certifications` },
        ],
      },
    ],
  };

  return (
    <main className="crt">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <header className="hero">
        <div>
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Certifications</span></nav>
          <h1>{"Licensed to trade food and fresh produce in the UAE".split(" ").map((w, i) => [<span key={i} style={{ "--i": i }}>{w}</span>, " "])}</h1>
          <p>Our license and VAT numbers are public. Copy them, check them and trade with confidence.</p>
        </div>
        <svg className="seal" viewBox="0 0 150 150" aria-hidden="true">
          <path id="crt-ring" d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0" />
          <circle cx="75" cy="75" r="70" />
          <circle cx="75" cy="75" r="43" />
          <g className="spin"><text><textPath href="#crt-ring" textLength="344">A2Z TRADING LLC • SHARJAH • UAE •</textPath></text></g>
          <text className="small" x="75" y="66">SINCE</text>
          <text className="year" x="75" y="94">2024</text>
        </svg>
      </header>

      <section className="docs" aria-label="Official registrations">
        {docs.map((d) => (
          <article key={d.title} className={d.tone}>
            <div className="band"><h2>{d.title}</h2><p>{d.issuer}</p></div>
            <div className="sheet">
              <p>{d.label}</p>
              <p className="num">
                <span className="sr">{d.number}</span>
                <span aria-hidden="true">
                  {[...d.number].map((c, i) => c === "." ? <span key={i} className="dot">.</span> : <span key={i} className="digit"><i style={{ "--d": c, "--i": i }} /></span>)}
                </span>
              </p>
              <button type="button" data-copy={d.number}>Copy</button>
              <p className="note">{d.note}</p>
              {d.until && (
                <div className="timer" data-until={d.until}>
                  {/* <p>Valid until 29 April 2030</p> */}
                  <ul>{time.map(([unit, v]) => <li key={unit}><b>{v}</b>{unit}</li>)}</ul>
                </div>
              )}
              <strong className="stamp">{d.until && left === 0 ? "Renewal due" : d.stamp}</strong>
            </div>
          </article>
        ))}
      </section>

      <section className="acts">
        <h2>What our license covers</h2>
        <ul>{activities.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>

      {certifications.length > 0 && (
        <div className="ticker">
          <div>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0}>
                {[0, 1, 2, 3].flatMap((r) => certifications.map((c) => <li key={`${r}-${c.name}`}>{c.name}</li>))}
              </ul>
            ))}
          </div>
        </div>
      )}

      <section className="faq">
        <h2>Checking our details</h2>
        <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className="cta">
        <h2>Ready to trade with us?</h2>
        <Link href="/contact" className="quote">Request a quote <span aria-hidden="true">→</span></Link>
      </section>

      <Script id="crt-live">{live}</Script>
    </main>
  );
}

/* Copy button aur license ka live countdown */
const live = `
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-copy]");
  if (!b) return;
  navigator.clipboard.writeText(b.dataset.copy).then(function () {
    b.textContent = "Copied";
    setTimeout(function () { b.textContent = "Copy"; }, 1800);
  });
});
setInterval(function () {
  document.querySelectorAll("[data-until]").forEach(function (el) {
    var s = Math.max(0, Math.floor((Date.parse(el.dataset.until) - Date.now()) / 1000));
    var v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    el.querySelectorAll("b").forEach(function (n, i) { n.textContent = v[i]; });
  });
}, 1000);
`;

const css = `
.crt { --teal: var(--primary, #0398b3); --deep: #036f86; --yellow: #ffc928; --mist: #e8f7fa; --ink: var(--navy, #0b2a3c); --pad: max(20px, calc((100% - 1100px) / 2)); color: var(--ink); background: var(--mist); overflow-x: clip; }
.crt h1, .crt h2, .crt p, .crt ul { margin: 0; padding: 0; }
.crt ul { list-style: none; }
.crt h2 { font-size: clamp(1.6rem, 3.5vw, 2.6rem); line-height: 1.15; }
.crt a:focus-visible, .crt button:focus-visible, .crt summary:focus-visible { outline: 3px solid var(--yellow); outline-offset: 3px; }
.crt .hero { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 72px var(--pad) 160px; background: var(--deep); color: #fff; }
.crt .hero::before { content: ""; position: absolute; z-index: -1; inset: 0 -12% 0 62%; background: linear-gradient(90deg, var(--teal) 0 45%, transparent 45% 50%, #fff 50% 52%, transparent 52% 57%, var(--yellow) 57%); transform: skewX(-24deg); animation: crt-stripes 1.2s cubic-bezier(0.7, 0, 0.2, 1) both; }
.crt nav a { color: var(--yellow); }
.crt h1 { max-width: 14ch; margin: 18px 0; font-size: clamp(2.3rem, 5.4vw, 4.4rem); line-height: 1.1; }
.crt h1 span { display: inline-block; animation: crt-up 0.8s calc(var(--i) * 80ms) cubic-bezier(0.16, 1, 0.3, 1) both; }
.crt .hero p { max-width: 46ch; line-height: 1.7; }
.crt .seal { flex: none; width: min(250px, 30vw); border-radius: 50%; background: #fff; box-shadow: 0 24px 50px #0004; fill: var(--ink); animation: crt-seal 0.9s 0.5s cubic-bezier(0.3, 1.4, 0.5, 1) both; }
.crt .seal circle { fill: none; stroke: var(--teal); stroke-width: 1.5; }
.crt .seal path { fill: none; }
.crt .seal text { font-size: 11px; font-weight: 700; }
.crt .seal .small, .crt .seal .year { text-anchor: middle; }
.crt .seal .year { font-size: 28px; fill: var(--deep); }
.crt .spin { transform-origin: 75px 75px; animation: crt-spin 22s linear infinite; }
.crt .docs { position: relative; display: grid; grid-template-columns: 1fr 1fr; align-items: start; gap: 32px; margin-top: -90px; padding: 0 var(--pad) 80px; }
.crt article { overflow: hidden; border-radius: 24px; background: #fff; box-shadow: 0 30px 60px #0b2a3c24; rotate: -1.2deg; transition: rotate 0.4s, translate 0.4s; }
.crt article:nth-child(2) { rotate: 1.2deg; }
.crt article:hover { rotate: 0deg; translate: 0 -8px; }
.crt .band { padding: 24px 28px; background: var(--deep); color: #fff; }
.crt .yellow .band { background: var(--yellow); color: var(--ink); }
.crt .sheet { display: grid; justify-items: start; gap: 14px; margin: 10px; padding: 26px; border: 1px solid #0398b355; border-radius: 16px; background: repeating-radial-gradient(circle at 100% 100%, transparent 0 9px, #0398b314 9px 10px); }
.crt .num { font-size: clamp(1.4rem, 3.2vw, 2.1rem); font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.2em; }
.crt .digit { display: inline-block; width: 1ch; height: 1.2em; overflow: hidden; vertical-align: top; }
.crt .digit i { display: block; font-style: normal; white-space: pre; translate: 0 calc(var(--d) * -1.2em); animation: crt-roll 2s calc(var(--i) * 70ms) cubic-bezier(0.16, 1, 0.3, 1) both; }
.crt .digit i::before { content: "0\\A 1\\A 2\\A 3\\A 4\\A 5\\A 6\\A 7\\A 8\\A 9"; }
.crt .dot { display: inline-block; vertical-align: top; }
.crt button { padding: 7px 20px; border: 2px solid var(--teal); border-radius: 99px; background: #fff; color: var(--deep); font-weight: 700; cursor: pointer; }
.crt button:hover { background: var(--yellow); }
.crt .note { line-height: 1.65; }
.crt .timer { width: 100%; }
.crt .timer p { margin-bottom: 8px; font-weight: 700; }
.crt .timer ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.crt .timer li { display: grid; justify-items: center; padding: 10px 2px; border-radius: 12px; background: var(--ink); color: #fff; font-size: 0.72rem; }
.crt .timer b { color: var(--yellow); font-size: 1.4rem; font-variant-numeric: tabular-nums; }
.crt .stamp { justify-self: end; padding: 8px 18px; border: 4px double; border-radius: 10px; color: var(--deep); font-size: 1.3rem; text-transform: uppercase; rotate: -12deg; animation: crt-stamp 0.5s 1.6s cubic-bezier(0.3, 1.4, 0.5, 1) both; }
.crt .acts { padding: 20px var(--pad) 80px; }
.crt .acts ul { margin-top: 24px; }
.crt .acts li { padding: 14px 0; border-bottom: 2px solid #0398b333; font-size: clamp(1.5rem, 4vw, 3rem); font-weight: 800; color: var(--deep); background: linear-gradient(var(--yellow), var(--yellow)) left / 0 100% no-repeat; transition: background-size 0.45s, padding 0.3s; }
.crt .acts li:hover { padding-left: 20px; color: var(--ink); background-size: 100% 100%; }
.crt .ticker { overflow: hidden; padding: 18px 0; background: var(--yellow); font-size: 1.2rem; font-weight: 800; }
.crt .ticker > div { display: flex; width: max-content; animation: crt-run 36s linear infinite; }
.crt .ticker ul { display: flex; }
.crt .ticker li { padding: 0 32px; white-space: nowrap; }
.crt .faq { display: grid; grid-template-columns: 1fr 1.4fr; gap: 32px; padding: 72px var(--pad); background: #fff; }
.crt details { padding: 18px 0; border-bottom: 1px solid #0398b340; }
.crt summary { font-weight: 700; cursor: pointer; }
.crt details p { padding-top: 8px; line-height: 1.65; }
.crt .cta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; padding: 64px var(--pad); background: var(--ink); color: #fff; }
.crt .quote { display: flex; align-items: center; gap: 20px; padding: 8px 8px 8px 30px; border-radius: 99px; background: var(--deep); color: #fff; font-weight: 700; text-transform: uppercase; }
.crt .quote span { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--yellow); color: var(--ink); font-size: 1.4rem; transition: rotate 0.3s; }
.crt .quote:hover span { rotate: -45deg; }
.crt .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@keyframes crt-stripes { from { translate: 120% 0; } }
@keyframes crt-up { from { translate: 0 40px; rotate: 6deg; } }
@keyframes crt-seal { from { scale: 1.8; rotate: -50deg; opacity: 0; } }
@keyframes crt-spin { to { transform: rotate(360deg); } }
@keyframes crt-roll { from { translate: 0 0; } }
@keyframes crt-stamp { from { scale: 3; rotate: -40deg; opacity: 0; } }
@keyframes crt-run { to { translate: -50% 0; } }
@keyframes crt-slide { from { translate: -60px 0; opacity: 0; } }
@supports (animation-timeline: view()) {
  .crt .acts li { animation: crt-slide linear both; animation-timeline: view(); animation-range: entry 0% cover 25%; }
}
@media (max-width: 860px) {
  .crt .hero { flex-direction: column; align-items: flex-start; padding: 48px 20px 150px; }
  .crt .hero::before { inset: auto -10% 0; height: 110px; }
  .crt .seal { width: 150px; align-self: flex-end; }
  .crt .docs, .crt .faq { grid-template-columns: minmax(0, 1fr); }
  .crt .docs { margin-top: -60px; padding-inline: 14px; }
}
@media (max-width: 420px) {
  .crt .sheet { padding: 18px; }
  .crt .num { font-size: 1.25rem; }
}
@media (prefers-reduced-motion: reduce) {
  .crt *, .crt *::before { animation: none !important; transition: none !important; }
  .crt .ticker { overflow-x: auto; }
}
`;