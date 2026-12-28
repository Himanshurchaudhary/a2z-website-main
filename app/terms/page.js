import Link from "next/link";

// Publish karne se pehle in values ko confirm karein
const CLAIM_HOURS = 24;
const UPDATED = "26 December 2026";
const PHONE = "+971 55 862 9343";
const EMAIL = "info@a2ztradinguae.com";
const ADDRESS = "Al Aweer Central Fruit & Vegetable Market, Dubai Food District, Warsan First, Dubai International City, Dubai, United Arab Emirates";

const title = "Terms and Conditions | A2Z Trading LLC, Dubai, UAE";
const description = "Terms for ordering fresh fruits, vegetables and food products from A2Z Trading LLC: quotations, prices, VAT, delivery, claims, refunds and privacy.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: { title, description, url: "/terms-and-conditions", type: "website" },
};

// [heading, paragraph..., [bullet list]]
const sections = [
  ["About these terms",
    "These Terms and Conditions apply to your use of this website and to every enquiry, quotation, order and supply made by A2Z Trading LLC.",
    "By using the website or placing an order, you confirm that you have read and accepted these terms. If you do not agree, please do not use the website or place an order."],
  ["Who we are",
    "A2Z Trading LLC is a limited liability company in the United Arab Emirates, holding Sharjah Media City (Shams) business license 2429837.01 and VAT Tax Registration Number 104346859200003.",
    `Our trading address is ${ADDRESS}.`],
  ["Definitions",
    ["“We”, “us” and “our” mean A2Z Trading LLC.", "“You” means the person or business using the website or ordering from us.", "“Goods” means the products we supply.", "“Quotation” means our written offer of goods, quantities and prices.", "“Order” means your request to buy goods from us."]],
  ["What we supply",
    "We trade fresh fruits and vegetables, food and beverages, dairy products, eggs, edible oils, fats and other food commodities.",
    "Photographs and descriptions are for guidance. Fresh produce naturally varies in size, colour, ripeness and appearance with origin and season. Availability is not guaranteed until we confirm your order."],
  ["Who may order",
    "You must be at least 18 years old and able to enter a binding contract. If you order for a business, you confirm that you have authority to do so.",
    "We may ask for a trade license, Tax Registration Number or identification before supplying a business account, and we may decline an order where the law allows."],
  ["Enquiries and quotations",
    "Sending an enquiry through the website, WhatsApp, phone or email does not by itself create a contract.",
    "A quotation applies to the items, quantities, prices and validity period it states. Fresh produce prices move quickly, so a quotation without a validity period may change before we confirm your order."],
  ["Order confirmation",
    "A contract is formed when we confirm your order in writing, including by email or WhatsApp. Please check the confirmation and tell us promptly about any mistake.",
    "If goods become unavailable after confirmation, we will tell you and refund any amount paid for goods we cannot supply."],
  ["Prices and VAT",
    "Prices are in UAE dirhams unless stated otherwise. They exclude VAT unless the quotation says they include it, and VAT is charged at the applicable rate.",
    "Delivery, packing, handling, customs and other charges are shown in the quotation or invoice. If a price contains an obvious error, we may correct it before supply and you may cancel the affected order."],
  ["Payment",
    "Pay by the method and date stated in your quotation or invoice. We may ask for full or partial payment in advance. Credit terms apply only if agreed in writing.",
    "If a payment is overdue, we may pause further supply until it is settled and recover reasonable collection costs where the law permits."],
  ["Delivery and collection",
    "Delivery dates and times are estimates unless we have agreed them as fixed. You must give an accurate address, safe access and someone able to receive the goods.",
    "If delivery fails for reasons within your control, you may be charged for redelivery and for goods that spoil as a result."],
  ["Risk and ownership",
    "Risk in the goods passes to you on delivery or collection. Ownership passes when we have received payment in full."],
  ["Storage and food safety",
    "After you receive the goods, you are responsible for storing and handling them correctly, including refrigeration, hygiene and stock rotation.",
    "Check labels and use-by dates on packaged goods, and follow the food safety rules that apply to your business."],
  ["Inspection and claims",
    `Please inspect goods on receipt. Report shortages, wrong items or visible damage within ${CLAIM_HOURS} hours of delivery or collection.`,
    ["Your name and invoice or order number", "The items and quantity affected", "Clear photographs of the goods and packaging", "The date and time you received them"],
    "Keep the goods available for inspection. If a problem could not be seen on delivery, tell us as soon as you notice it."],
  ["Returns, replacements and refunds",
    "Because fresh food is perishable, returns are accepted where goods are defective, damaged or incorrect, or where the law gives you that right.",
    "For a valid claim we may replace the goods, issue a credit note or refund the amount paid, subject to your legal rights. Refunds use the original payment method where possible."],
  ["Substitutions",
    "If an item is unavailable, we may offer an alternative of a different origin, size, brand or variety. We will not substitute without your agreement."],
  ["Changes and cancellation",
    "Contact us as early as possible to change or cancel an order. We can usually help before the goods have been sourced or dispatched.",
    "After that point, you may be responsible for costs we have already incurred, to the extent the law permits."],
  ["Import and export orders",
    "For international orders, the quotation sets out the delivery term, required documents and charges.",
    "Unless agreed otherwise, you are responsible for import permits, duties and compliance in the destination country. Shipping, customs and inspection processes may cause delay."],
  ["Home delivery through E-commerce",
    "E-commerce is our associated grocery delivery brand in Dubai. Orders placed through its website or mobile app may carry additional terms shown there."],
  ["Acceptable use of this website",
    "Use the website only for lawful purposes. You must not:",
    ["try to gain unauthorised access to the website or its systems", "introduce viruses or harmful code", "copy or scrape content on a large scale", "send false, abusive or misleading enquiries"]],
  ["Intellectual property",
    "The text, logos, design and images on this website belong to us or our licensors. You may view and print pages for your own use, but may not reproduce them commercially without written permission."],
  ["Third-party services",
    "The website uses or links to services such as Google Maps and WhatsApp. Their own terms and privacy policies apply, and we do not control them."],
  ["Privacy and your information",
    "We use the details you send us, such as your name, phone number, email, address and order, to reply, supply, invoice and meet our legal duties.",
    "We do not sell personal information. We share it only as needed with delivery, payment and service providers, or where the law requires.",
    "We handle it in line with applicable UAE data protection law, including Federal Decree-Law No. 45 of 2024. Contact us to ask about, access or correct your information."],
  ["Our commitment on quality",
    "We will supply goods that match the confirmed order and are fit for sale as food at the time of delivery. Other warranties are excluded to the extent the law permits."],
  ["Limitation of liability",
    "To the extent permitted by law, we are not liable for indirect or consequential loss, or loss of profit, business or goodwill. Our total liability for an order is limited to the amount paid for that order.",
    "Nothing in these terms limits liability that cannot lawfully be limited, including for fraud or for death or personal injury caused by negligence."],
  ["Indemnity",
    "You agree to cover reasonable losses we suffer because you misuse the website, break these terms or handle goods unlawfully after delivery."],
  ["Events outside our control",
    "We are not responsible for delay or failure caused by events beyond our reasonable control, such as severe weather, crop failure, port or airport disruption, strikes, epidemics or government restrictions.",
    "We will tell you, and may delay or cancel the affected part of the order. You will not pay for goods we do not supply."],
  ["Your consumer rights",
    "Nothing in these terms removes rights you have as a consumer under UAE law, including Federal Law No. 15 of 2020 on Consumer Protection and Federal Decree-Law No. 14 of 2023 on Trading through Modern Technology."],
  ["Changes to these terms",
    "We may update these terms. The version published here when you place an order applies to that order."],
  ["Governing law and disputes",
    "These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Sharjah. Please contact us first so we can try to resolve a concern in good faith.",
    "If it cannot be resolved, the courts of Sharjah have jurisdiction, without affecting any mandatory rights you have to bring a claim elsewhere."],
  ["General",
    "If part of these terms is invalid, the rest continues to apply. A delay in enforcing a right does not waive it. You may not transfer your rights without our consent.",
    "These terms, with your quotation and invoice, form our agreement. A specific written agreement prevails where there is a conflict."],
  ["Contact us",
    `Call or WhatsApp ${PHONE}, email ${EMAIL}, or visit us at ${ADDRESS}.`],
];

const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-");

export default function TermsPage() {
  return (
    <main className="tc">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="hero">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Terms and Conditions</span></nav>
        <h1>Terms and Conditions</h1>
        <p>Please read these before ordering from A2Z Trading LLC.</p>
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
@media (prefers-reduced-motion: no-preference) { html:has(.tc) { scroll-behavior: smooth; } }
.tc { --deep: #036f86; --teal: var(--primary, #0398b3); --yellow: #ffc928; --mist: #e8f7fa; --ink: var(--navy, #0b2a3c); --pad: max(20px, calc((100% - 1100px) / 2)); color: var(--ink); background: var(--mist); }
.tc h1, .tc h2, .tc p { margin: 0; }
.tc .hero { position: relative; isolation: isolate; overflow: hidden; display: grid; gap: 14px; padding: 72px var(--pad) 80px; background: var(--deep); color: #fff; }
.tc .hero::before { content: ""; position: absolute; z-index: -1; inset: 0 -10% 0 66%; background: linear-gradient(90deg, var(--teal) 0 45%, transparent 45% 50%, #fff 50% 52%, transparent 52% 57%, var(--yellow) 57%); transform: skewX(-24deg); animation: tc-stripes 1.1s cubic-bezier(0.7, 0, 0.2, 1) both; }
.tc .hero a { color: var(--yellow); }
.tc h1 { font-size: clamp(2.2rem, 5.4vw, 4.2rem); line-height: 1.1; animation: tc-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
.tc .date { justify-self: start; padding: 6px 16px; border-radius: 99px; background: var(--yellow); color: var(--ink); font-weight: 700; }
.tc .layout { display: grid; grid-template-columns: 290px minmax(0, 1fr); align-items: start; gap: 28px; padding: 40px var(--pad) 80px; }
.tc .toc { position: sticky; top: 16px; max-height: calc(100vh - 32px); overflow: auto; padding: 14px; border-radius: 20px; background: #fff; }
.tc .toc a { display: block; padding: 8px 12px; border-radius: 10px; font-size: 0.9rem; transition: background 0.2s, translate 0.2s; }
.tc .toc a:hover { background: var(--yellow); translate: 4px 0; }
.tc .body { display: grid; gap: 18px; counter-reset: s; }
.tc article { counter-increment: s; scroll-margin-top: 90px; padding: clamp(20px, 4vw, 38px); border-left: 6px solid var(--teal); border-radius: 22px; background: #fff; transition: border-color 0.3s, box-shadow 0.3s; }
.tc article:hover, .tc article:target { border-color: var(--yellow); box-shadow: 0 18px 40px #0b2a3c1a; }
.tc h2 { display: flex; align-items: center; gap: 14px; font-size: clamp(1.2rem, 2.6vw, 1.6rem); line-height: 1.3; }
.tc h2::before { content: counter(s); flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--yellow); font-size: 1rem; }
.tc article p { margin-top: 14px; line-height: 1.8; }
.tc article ul { margin: 14px 0 0; padding-left: 22px; line-height: 1.9; }
.tc li::marker { color: var(--deep); }
@keyframes tc-stripes { from { translate: 120% 0; } }
@keyframes tc-up { from { translate: 0 36px; } }
@keyframes tc-in { from { translate: 0 44px; } }
@keyframes tc-bar { from { transform: scaleX(0); } }
@supports (animation-timeline: scroll()) {
  .tc::before { content: ""; position: fixed; inset: 0 0 auto; z-index: 60; height: 4px; background: var(--yellow); transform-origin: left; animation: tc-bar linear; animation-timeline: scroll(); }
  .tc article { animation: tc-in linear both; animation-timeline: view(); animation-range: entry 0% entry 80px; }
}
@media (max-width: 860px) {
  .tc .hero::before { inset: auto -10% 0; height: 14px; }
  .tc .hero { padding-block: 48px 56px; }
  .tc .layout { grid-template-columns: minmax(0, 1fr); padding-inline: 14px; }
  .tc .toc { position: static; display: flex; gap: 8px; max-height: none; overflow-x: auto; }
  .tc .toc a { flex: none; background: var(--mist); }
}
@media print { .tc .toc, .tc::before { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .tc *, .tc::before, .tc .hero::before { animation: none !important; transition: none !important; }
  .tc::before { display: none; }
}
`;