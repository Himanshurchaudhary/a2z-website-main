import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "@/lib/siteConfig";

const PHONE = "+971 55 862 9343";
const TEL = "+971558629343";
const WHATSAPP = "971558629343"; // is number par WhatsApp na ho to "" kar dein
const EMAIL = "info@a2ztradinguae.com";
const ADDRESS = "Al Aweer Central Fruit & Vegetable Market, Dubai Food District, Warsan First, Dubai International City, Dubai, United Arab Emirates";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent("A2Z Trading LLC, Al Aweer Central Fruit & Vegetable Market, Dubai")}&output=embed`;
const MAP_LINK = "https://maps.google.com/?cid=3764106377904221558";

const title = "Contact A2Z Trading LLC | Al Aweer Market, Dubai";
const description = `Contact A2Z Trading LLC on ${PHONE} for fresh fruits and vegetables. Visit us at Al Aweer Central Fruit & Vegetable Market, Dubai.`;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", type: "website" },
};

const icons = {
  phone: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.4.6 3.7.6.5 0 .8.4.8.9V20c0 .5-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.5 0 .9.400.900.900 0 1.300.2 2.500.6 3.700.1.4 0 .8-.2 1z",
  chat: "M4 4h16v12H9l-5 4z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>;

export default function ContactPage() {
  const ways = [
    ["phone", "Call us", PHONE, `tel:${TEL}`],
    WHATSAPP && ["chat", "WhatsApp", "Message us", `https://wa.me/${WHATSAPP}`],
    ["mail", "Email", EMAIL, `mailto:${EMAIL}`],
    ["pin", "Visit", "Al Aweer Market, Dubai", "#visit"],
  ].filter(Boolean);

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.legalName,
    telephone: TEL,
    email: EMAIL,
    hasMap: MAP_LINK,
    image: "/images/fresh-fruits-vegetables-dubai.webp",
    address: { "@type": "PostalAddress", streetAddress: "Al Aweer Central Fruit & Vegetable Market, Dubai Food District, Warsan First", addressLocality: "Dubai", addressCountry: "AE" },
  };

  return (
    <main className="ct">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <header className="hero">
        <Image src="/images/fresh-fruits-vegetables-dubai.webp" alt="Fresh fruits and vegetables at a wholesale market in Dubai" fill sizes="100vw" loading="eager" fetchPriority="high" />
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Contact</span></nav>
        <h1>{"Contact us for fresh produce in Dubai".split(" ").map((w, i) => [<span key={i} style={{ "--i": i }}>{w}</span>, " "])}</h1>
        <p>Call, message or visit us at Al Aweer market.</p>
        <a className="big" href={`tel:${TEL}`}><span className="ring"><Icon name="phone" /></span>{PHONE}</a>
      </header>

      <ul className="ways">
        {ways.map(([icon, label, value, href], i) => (
          <li key={label} style={{ "--i": i }}><a href={href}><Icon name={icon} /><span>{label}</span><b>{value}</b></a></li>
        ))}
      </ul>

      <div className="strip" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <p key={n}>{["Fresh fruits", "Vegetables", PHONE, "Al Aweer Market, Dubai", "Wholesale supply"].map((t) => <span key={t}>{t}</span>)}</p>
          ))}
        </div>
      </div>

      <section className="map" id="visit">
        <iframe title="A2Z Trading LLC location in Dubai" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <address>
          <span className="pin"><Icon name="pin" /></span>
          <h2>Visit us</h2>
          <span>{ADDRESS}</span>
          <a className="btn" href={MAP_LINK} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </address>
      </section>

      <section className="enquiry">
        <figure>
          <Image src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=70" alt="Assorted fruits at a market" fill unoptimized />
          <figcaption>Tell us what you need</figcaption>
        </figure>
        <form data-mail={EMAIL} data-wa={WHATSAPP} action={`mailto:${EMAIL}`} method="post" encType="text/plain">
          <h2>Send an enquiry</h2>
          <label className="f"><input name="Name" placeholder=" " autoComplete="name" required /><span>Your name</span></label>
          <label className="f"><input name="Phone" type="tel" placeholder=" " autoComplete="tel" required /><span>Phone number</span></label>
          <label className="f full"><textarea name="Items" rows="4" placeholder=" " required /><span>Items and quantity</span></label>
          <label className="f full"><input name="Delivery location" placeholder=" " /><span>Delivery location</span></label>
          <div className="send">
            {WHATSAPP && <button className="btn wa" value="wa">Send on WhatsApp</button>}
            <button className="btn" value="mail">Send by email</button>
          </div>
        </form>
      </section>

      <Script id="ct-send">{send}</Script>
    </main>
  );
}

const send = `
document.addEventListener("submit", function (e) {
  var f = e.target;
  if (!f.matches("form[data-mail]")) return;
  e.preventDefault();
  var lines = [];
  new FormData(f).forEach(function (v, k) { if (v) lines.push(k + ": " + v); });
  var text = encodeURIComponent(lines.join("\\n"));
  if (e.submitter && e.submitter.value === "wa") window.open("https://wa.me/" + f.dataset.wa + "?text=" + text, "_blank", "noopener");
  else window.location.href = "mailto:" + f.dataset.mail + "?subject=Website%20enquiry&body=" + text;
});
`;

const css = `
.ct { --deep: #036f86; --yellow: #ffc928; --mist: #e8f7fa; --ink: var(--navy, #0b2a3c); --green: #0f7a52; --pad: max(20px, calc((100% - 1100px) / 2)); color: var(--ink); background: var(--mist); overflow-x: clip; }
.ct h1, .ct h2, .ct p, .ct ul, .ct figure { margin: 0; padding: 0; }
.ct ul { list-style: none; }
.ct h2 { font-size: clamp(1.7rem, 3.4vw, 2.5rem); line-height: 1.15; }
.ct svg { flex: none; width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ct a:focus-visible, .ct button:focus-visible { outline: 3px solid var(--yellow); outline-offset: 3px; }
.ct .hero { position: relative; isolation: isolate; overflow: hidden; display: grid; align-content: center; justify-items: start; gap: 22px; min-height: 600px; padding: 64px var(--pad) 140px; background: var(--ink); color: #fff; }
.ct .hero img { z-index: -2; object-fit: cover; animation: ct-zoom 18s ease-in-out infinite alternate; }
.ct .hero::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(105deg, #036f86f5 30%, #0b2a3cb3 65%, #0b2a3c40); }
.ct .hero::after { content: ""; position: absolute; inset: auto -5% -60px; z-index: -1; height: 100px; background: var(--mist); rotate: -2deg; }
.ct nav a { color: var(--yellow); }
.ct h1 { max-width: 13ch; font-size: clamp(2.6rem, 6.4vw, 5rem); line-height: 1.08; }
.ct h1 span { display: inline-block; animation: ct-up 0.8s calc(var(--i) * 80ms) cubic-bezier(0.16, 1, 0.3, 1) both; }
.ct .big { display: flex; align-items: center; gap: 16px; font-size: clamp(1.5rem, 4vw, 2.8rem); font-weight: 800; white-space: nowrap; }
.ct .ring { display: grid; place-items: center; width: 62px; height: 62px; border-radius: 50%; background: var(--yellow); color: var(--ink); animation: ct-pulse 1.8s infinite; }
.ct .ring svg { animation: ct-shake 1.8s infinite; }
.ct .ways { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: -90px; padding: 0 var(--pad); }
.ct .ways li { animation: ct-pop 0.6s calc(var(--i) * 120ms + 0.4s) both; }
.ct .ways a { box-sizing: border-box; display: grid; justify-items: start; align-content: start; gap: 8px; height: 100%; padding: 24px; border-radius: 32px 8px; background: var(--deep); color: #fff; box-shadow: 0 20px 40px #0b2a3c33; overflow-wrap: anywhere; transition: translate 0.3s, border-radius 0.3s; }
.ct .ways li:nth-child(2) a { background: var(--green); }
.ct .ways li:nth-child(3) a { background: var(--yellow); color: var(--ink); }
.ct .ways li:nth-child(4) a { background: var(--ink); }
.ct .ways a:hover { translate: 0 -10px; border-radius: 8px 32px; }
.ct .strip { overflow: hidden; margin-top: 64px; padding: 14px 0; background: var(--yellow); font-size: 1.2rem; font-weight: 800; }
.ct .strip > div { display: flex; width: max-content; animation: ct-run 28s linear infinite; }
.ct .strip p { display: flex; }
.ct .strip span { padding: 0 30px; white-space: nowrap; }
.ct .map { position: relative; height: 500px; margin: 72px var(--pad) 0; overflow: hidden; border-radius: 32px; background: #fff; box-shadow: 0 30px 60px #0b2a3c24; }
.ct iframe { display: block; width: 100%; height: 100%; border: 0; }
.ct address { box-sizing: border-box; position: absolute; left: 24px; bottom: 24px; display: grid; justify-items: start; gap: 12px; width: min(370px, calc(100% - 48px)); padding: 28px; border-radius: 24px; background: #fff; box-shadow: 0 24px 50px #0b2a3c40; font-style: normal; line-height: 1.65; }
.ct .pin { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: var(--yellow); animation: ct-bounce 1.4s ease-in-out infinite; }
.ct .btn { padding: 13px 26px; border: 0; border-radius: 99px; background: var(--deep); color: #fff; font: inherit; font-weight: 700; cursor: pointer; transition: translate 0.25s; }
.ct .btn:hover { translate: 0 -3px; }
.ct .btn.wa { background: var(--green); }
.ct .enquiry { display: grid; grid-template-columns: 0.9fr 1.1fr; overflow: hidden; margin: 72px var(--pad); border-radius: 32px; background: #fff; box-shadow: 0 30px 60px #0b2a3c1f; }
.ct figure { position: relative; min-height: 320px; }
.ct figure img { object-fit: cover; }
.ct figcaption { position: absolute; inset: auto 0 0; padding: 80px 28px 28px; background: linear-gradient(transparent, #0b2a3ce6); color: #fff; font-size: 1.7rem; font-weight: 800; }
.ct form { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; padding: 40px; }
.ct form h2, .ct .full, .ct .send { grid-column: 1 / -1; }
.ct .f { position: relative; min-width: 0; }
.ct input, .ct textarea { box-sizing: border-box; width: 100%; padding: 24px 14px 8px; border: 0; border-bottom: 2px solid #9ccfdc; border-radius: 10px 10px 0 0; background: var(--mist); color: var(--ink); font: inherit; font-size: 16px; }
.ct input:focus, .ct textarea:focus { outline: none; border-color: var(--deep); box-shadow: 0 4px 0 #036f8633; }
.ct .f span { position: absolute; top: 17px; left: 14px; color: #4a6572; pointer-events: none; transition: top 0.2s, font-size 0.2s; }
.ct .f :focus + span, .ct .f :not(:placeholder-shown) + span { top: 4px; font-size: 0.72rem; font-weight: 700; }
.ct .send { display: flex; flex-wrap: wrap; gap: 12px; }
@keyframes ct-zoom { to { scale: 1.12; } }
@keyframes ct-up { from { translate: 0 44px; rotate: 6deg; } }
@keyframes ct-pulse { from { box-shadow: 0 0 0 0 #ffc928aa; } to { box-shadow: 0 0 0 22px #ffc92800; } }
@keyframes ct-shake { 10%, 30% { rotate: -16deg; } 20%, 40% { rotate: 16deg; } 50% { rotate: 0deg; } }
@keyframes ct-pop { from { translate: 0 60px; opacity: 0; } }
@keyframes ct-run { to { translate: -50% 0; } }
@keyframes ct-bounce { 50% { translate: 0 -10px; } }
@keyframes ct-rise { from { translate: 0 70px; scale: 0.95; } }
@supports (animation-timeline: view()) {
  .ct .map, .ct .enquiry { animation: ct-rise linear both; animation-timeline: view(); animation-range: entry 0% cover 25%; }
}
@media (max-width: 900px) {
  .ct .ways { grid-template-columns: 1fr 1fr; }
  .ct .enquiry { grid-template-columns: minmax(0, 1fr); }
  .ct figure { min-height: 220px; }
}
@media (max-width: 560px) {
  .ct .hero { min-height: 540px; padding: 48px 20px 140px; }
  .ct .ways { gap: 10px; padding: 0 12px; }
  .ct .ways a { padding: 16px; }
  .ct .map { height: auto; margin-inline: 12px; }
  .ct iframe { height: 300px; }
  .ct address { position: static; width: auto; box-shadow: none; }
  .ct .enquiry { margin-inline: 12px; }
  .ct form { grid-template-columns: minmax(0, 1fr); padding: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .ct *, .ct *::before { animation: none !important; transition: none !important; }
}
`;