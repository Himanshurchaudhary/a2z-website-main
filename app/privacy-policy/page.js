import Link from "next/link";

// Publish karne se pehle in values ko confirm karein
const UPDATED = "26 December 2026";
const PHONE = "+971 55 862 9343";
const EMAIL = "info@a2ztradinguae.com";
const ADDRESS = "Al Aweer Central Fruit & Vegetable Market, Dubai Food District, Warsan First, Dubai International City, Dubai, United Arab Emirates";

const title = "Privacy Policy | A2Z Trading LLC, Dubai, UAE";
const description = "How A2Z Trading LLC collects, uses, shares and protects your personal information, and your rights under UAE data protection law.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, url: "/privacy-policy", type: "website" },
};

// [heading, paragraph..., [bullet list]]
const sections = [
  ["About this policy",
    "This Privacy Policy explains how A2Z Trading LLC handles personal information when you use this website, contact us or order from us.",
    "Please read it together with our Terms and Conditions."],
  ["Who is responsible",
    `A2Z Trading LLC (business license 2429837.01), ${ADDRESS}, is responsible for the information described here. You can reach us at ${EMAIL} or ${PHONE}.`],
  ["Information you give us",
    ["Your name and company name", "Phone number, email address and delivery address", "Items, quantities and delivery details", "Messages you send and notes of our conversations", "Trade license, Tax Registration Number or identification for business accounts", "Invoice and payment records"]],
  ["Information collected automatically",
    "When you visit, our hosting and service providers may record technical data such as your IP address, device and browser type, the pages requested and the time of your visit. This helps run and protect the website."],
  ["Information from others",
    "We may receive details from a colleague or employer who orders on your behalf, from delivery partners or from public business registers."],
  ["How we use your information",
    ["Reply to enquiries and prepare quotations", "Process, deliver and invoice orders", "Manage accounts and payments", "Handle complaints and claims", "Meet tax, customs and other legal duties", "Prevent fraud and misuse", "Improve our service"]],
  ["Why we are allowed to use it",
    "We process personal information where you have consented, where it is needed to prepare or perform a contract with you, where the law requires it, or where another exception under UAE law applies."],
  ["Enquiry form, WhatsApp and email",
    "Our contact form does not send anything by itself. It opens your WhatsApp or email app with the message filled in, and we receive it only when you press send.",
    "WhatsApp and your email provider handle that message under their own privacy policies."],
  ["Cookies and similar technologies",
    "The website and services embedded in it may store cookies or similar data on your device. You can block or delete them in your browser settings, although some features may then not work.",
    "If we add analytics or advertising cookies, we will update this policy and ask for consent where required."],
  ["Maps and photographs from other services",
    "Our contact page shows a Google map, and some pages load photographs from Unsplash. When these load, Google or Unsplash receive technical data such as your IP address and handle it under their own policies."],
  ["Who we share information with",
    "We share only what each recipient needs:",
    ["Delivery and logistics partners", "Banks and payment providers", "IT, hosting and communication providers", "Accountants, auditors and legal advisers", "Tax, customs and other authorities where required", "A successor if the business is reorganised or sold"]],
  ["We do not sell your information",
    "We do not sell or rent your personal information."],
  ["Transfers outside the UAE",
    "Some service providers may store or process information outside the UAE. Where that happens, we take the steps required by UAE law to protect it."],
  ["How long we keep it",
    "We keep information only as long as needed for the purpose it was collected, and for as long as UAE tax, accounting and commercial laws require records.",
    "When it is no longer needed, we delete it or make it anonymous."],
  ["Keeping information safe",
    "We use reasonable technical and organisational measures, such as limiting who can access information.",
    "No method of sending or storing data is completely secure. Please do not send passwords or card details by WhatsApp or email."],
  ["Data breaches",
    "If a breach affects your information, we will act to contain it and notify you and the authorities as the law requires."],
  ["Your rights",
    "Subject to the conditions and exceptions in UAE law, including Federal Decree-Law No. 45 of 2024, you may ask to:",
    ["know what information we hold and receive a copy", "correct inaccurate information", "delete your information", "restrict or stop processing", "receive your information in a transferable format", "object to direct marketing", "object to decisions made only by automated means", "withdraw consent you have given"]],
  ["How to use your rights",
    `Email ${EMAIL} with your name and request. We may need to confirm your identity, and we will respond within a reasonable time and any period set by law.`],
  ["Marketing messages",
    "We send offers only where you have agreed or the law allows. You can tell us to stop at any time. We may still send messages about your orders."],
  ["Children",
    "Our website and services are for adults. We do not knowingly collect information from anyone under 18. If a child has sent us details, contact us and we will delete them."],
  ["Other people’s details",
    "If you give us details of colleagues or delivery recipients, make sure you are allowed to do so and let them know about this policy."],
  ["A2Z E-commerce",
    "The A2Z E-commerce website and mobile app may collect further information for home delivery. Please read the privacy information shown there."],
  ["Links to other websites",
    "We are not responsible for the privacy practices of other websites we link to."],
  ["Changes to this policy",
    "We may update this policy. The date at the top of this page shows the latest version."],
  ["Complaints",
    "Please contact us first so we can try to resolve your concern. You may also complain to the competent UAE data protection authority."],
  ["Contact us",
    `Email ${EMAIL}, call or WhatsApp ${PHONE}, or write to us at ${ADDRESS}.`],
];

const slug = (t) => "privacy-" + t.toLowerCase().replace(/[^a-z]+/g, "-");

export default function PrivacyPage() {
  return (
    <main className="pp">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="hero">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Privacy Policy</span></nav>
        <h1>Privacy Policy</h1>
        <p>How A2Z Trading LLC collects, uses and protects your information.</p>
        <p className="date">Last updated: {UPDATED}</p>
      </header>

      <div className="layout">
        <nav className="toc" aria-label="Contents">
          {sections.map(([t], i) => <a key={t} href={`#${slug(t)}`}>{i + 1}. {t}</a>)}
        </nav>
        <div className="body">
          {sections.map(([t, ...blocks]) => (
            <article key={t} id={slug(t)}>
              <h2>{t}</h2>
              {blocks.map((b, i) => Array.isArray(b) ? <ul key={i}>{b.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{b}</p>)}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

const css = `
@media (prefers-reduced-motion: no-preference) { html:has(.pp) { scroll-behavior: smooth; } }
.pp { --deep: #036f86; --teal: var(--primary, #0398b3); --yellow: #ffc928; --mist: #e8f7fa; --ink: var(--navy, #0b2a3c); --pad: max(20px, calc((100% - 1100px) / 2)); color: var(--ink); background: var(--mist); }
.pp h1, .pp h2, .pp p { margin: 0; }
.pp .hero { position: relative; isolation: isolate; overflow: hidden; display: grid; gap: 14px; padding: 72px var(--pad) 80px; background: var(--deep); color: #fff; }
.pp .hero::before { content: ""; position: absolute; z-index: -1; inset: 0 -10% 0 66%; background: linear-gradient(90deg, var(--teal) 0 45%, transparent 45% 50%, #fff 50% 52%, transparent 52% 57%, var(--yellow) 57%); transform: skewX(-24deg); animation: pp-stripes 1.1s cubic-bezier(0.7, 0, 0.2, 1) both; }
.pp .hero a { color: var(--yellow); }
.pp h1 { font-size: clamp(2.2rem, 5.4vw, 4.2rem); line-height: 1.1; animation: pp-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
.pp .date { justify-self: start; padding: 6px 16px; border-radius: 99px; background: var(--yellow); color: var(--ink); font-weight: 700; }
.pp .layout { display: grid; grid-template-columns: 290px minmax(0, 1fr); align-items: start; gap: 28px; padding: 40px var(--pad) 80px; }
.pp .toc { position: sticky; top: 16px; max-height: calc(100vh - 32px); overflow: auto; padding: 14px; border-radius: 20px; background: #fff; }
.pp .toc a { display: block; padding: 8px 12px; border-radius: 10px; font-size: 0.9rem; transition: background 0.2s, translate 0.2s; }
.pp .toc a:hover { background: var(--yellow); translate: 4px 0; }
.pp .body { display: grid; gap: 18px; counter-reset: s; }
.pp article { counter-increment: s; scroll-margin-top: 90px; padding: clamp(20px, 4vw, 38px); border-left: 6px solid var(--teal); border-radius: 22px; background: #fff; transition: border-color 0.3s, box-shadow 0.3s; }
.pp article:hover, .pp article:target { border-color: var(--yellow); box-shadow: 0 18px 40px #0b2a3c1a; }
.pp h2 { display: flex; align-items: center; gap: 14px; font-size: clamp(1.2rem, 2.6vw, 1.6rem); line-height: 1.3; }
.pp h2::before { content: counter(s); flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--yellow); font-size: 1rem; }
.pp article p { margin-top: 14px; line-height: 1.8; }
.pp article ul { margin: 14px 0 0; padding-left: 22px; line-height: 1.9; }
.pp li::marker { color: var(--deep); }
@keyframes pp-stripes { from { translate: 120% 0; } }
@keyframes pp-up { from { translate: 0 36px; } }
@keyframes pp-in { from { translate: 0 44px; } }
@keyframes pp-bar { from { transform: scaleX(0); } }
@supports (animation-timeline: scroll()) {
  .pp::before { content: ""; position: fixed; inset: 0 0 auto; z-index: 60; height: 4px; background: var(--yellow); transform-origin: left; animation: pp-bar linear; animation-timeline: scroll(); }
  .pp article { animation: pp-in linear both; animation-timeline: view(); animation-range: entry 0% entry 80px; }
}
@media (max-width: 860px) {
  .pp .hero::before { inset: auto -10% 0; height: 14px; }
  .pp .hero { padding-block: 48px 56px; }
  .pp .layout { grid-template-columns: minmax(0, 1fr); padding-inline: 14px; }
  .pp .toc { position: static; display: flex; gap: 8px; max-height: none; overflow-x: auto; }
  .pp .toc a { flex: none; background: var(--mist); }
}
@media print { .pp .toc, .pp::before { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .pp *, .pp::before, .pp .hero::before { animation: none !important; transition: none !important; }
  .pp::before { display: none; }
}
`;
