import Image from "next/image";
import Link from "next/link";

const title = "How to Order Fresh Fruits & Vegetables in UAE | A2Z Trading";
const description =
  "Order fresh fruits and vegetables from A2Z Trading LLC in Dubai in four steps: choose products, request a quote, we source your order, you receive it.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/how-to-order" },
  openGraph: { title, description, url: "/how-to-order", type: "website" },
};

// A2Z ki apni e-commerce website (home orders ke liye)
const shopUrl = "https://a2ztradinguae.shop/";

// Unsplash ki free photos. Apni photos lagani ho to yahan path badal dein.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

const wall = [
  ["1610348725531-843dff563e2c", "1623227866882-c005c26dfe41", "1542838132-92c53300491e"],
  ["1488459716781-31db52582fe9", "1624436518795-a2c1c77d6896", "1518843875459-f738682238a6"],
  ["1550989460-0adf9ea622e2", "1619546813926-a78fa6372cd2", "1573246123716-6b1782bfc499"],
];
const steps = [
  ["Choose your products", "List the fruits, vegetables or food items you need, with quantities.", u("1635774855717-0aec182f92cc"), "Basket filled with different vegetables"],
  ["Request a quote", "Send us your list and delivery location through the contact page.", u("1597362925123-77861d3fbac7"), "Different vegetables on a white surface"],
  ["We source your order", "We arrange your items through our supply network.", "/images/produce-shipment-uae.webp", "Shipping containers bringing fresh produce to the UAE"],
  ["Receive your order", "Your goods are delivered or made ready for you.", u("1635341083777-5f93a755e916"), "Wooden crate filled with fruits and vegetables"],
];
const items = [
  ["Fruits", "1488459716781-31db52582fe9"],
  ["Vegetables", "1579113800032-c38bd7635818"],
  ["Lemons", "1624436518795-a2c1c77d6896"],
  ["Strawberries", "1623227866882-c005c26dfe41"],
  ["Pineapples", "1624899346311-7dfd9c135c46"],
  ["Grapes and bananas", "1631209121750-a9f656d28f46"],
];

function Photo({ src, alt, eager }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 800px) 100vw, 550px" unoptimized={src.startsWith("http")} loading={eager ? "eager" : "lazy"} />;
}

export default function HowToOrderPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to order from A2Z Trading LLC",
    step: steps.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text })),
  };

  return (
    <main className="ord">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <header className="hero">
        <div className="intro">
          <h1>How to order fresh produce in the UAE</h1>
          <p>Four simple steps for supermarkets, wholesalers, hotels and restaurants.</p>
          <Link href="/contact" className="btn">Request a quote <span aria-hidden="true">→</span></Link>
        </div>
        <div className="wall" aria-hidden="true">
          {wall.map((col, i) => (
            <div key={i}>
              {[...col, ...col].map((id, k) => <figure key={k}><Photo src={u(id)} alt="" eager={k < 3} /></figure>)}
            </div>
          ))}
        </div>
      </header>

      <div className="road" aria-hidden="true">
        <svg viewBox="0 0 90 44">
          <rect y="3" width="56" height="31" rx="4" fill="#ffc928" />
          <path d="M59 13h16l14 13v8H59z" fill="#0398b3" />
          <circle cx="16" cy="35" r="7" fill="#0b2a3c" stroke="#fff" strokeWidth="3" />
          <circle cx="73" cy="35" r="7" fill="#0b2a3c" stroke="#fff" strokeWidth="3" />
        </svg>
      </div>

      <ol className="steps">
        {steps.map(([name, text, src, alt]) => (
          <li key={name}>
            <figure><Photo src={src} alt={alt} /></figure>
            <div><h2>{name}</h2><p>{text}</p></div>
          </li>
        ))}
      </ol>

      <section className="items">
        <h2>What you can order</h2>
        <ul>
          {items.map(([name, id]) => (
            <li key={name}><Photo src={u(id)} alt={name} /><span>{name}</span></li>
          ))}
        </ul>
        <p>We also trade dairy products, eggs, edible oils and fats.</p>
      </section>

      <section className="two">
        <div>
          <h2>Business orders</h2>
          <p>Send us your list and we will reply with a quote.</p>
          <Link href="/contact" className="btn">Contact us <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home">
          <h2>Doorstep Delivery ? Shop online</h2>
          <p>Order from A2Z Trading’s own e-commerce website: food, beverages and household goods.</p>
          <a href={shopUrl} className="btn shop" target="_blank" rel="noopener">
            a2ztradinguae.shop <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}

const css = `
.ord { --teal: var(--primary, #0398b3); --deep: #036f86; --yellow: #ffc928; --mist: #e8f7fa; --ink: var(--navy, #0b2a3c); --pad: max(20px, calc((100% - 1100px) / 2)); color: var(--ink); background: #fff; overflow-x: clip; }
.ord h1, .ord h2, .ord p, .ord ul, .ord ol, .ord figure { margin: 0; padding: 0; }
.ord ul, .ord ol { list-style: none; }
.ord h2 { font-size: clamp(1.5rem, 3.4vw, 2.4rem); line-height: 1.15; }
.ord p { line-height: 1.7; }
.ord img { object-fit: cover; }
.ord figure { position: relative; overflow: hidden; background: var(--mist); }
.ord .hero { display: grid; grid-template-columns: 1fr 1fr; height: 600px; overflow: hidden; background: var(--deep); color: #fff; }
.ord .intro { position: relative; z-index: 1; align-self: center; display: grid; gap: 20px; justify-items: start; padding-left: max(20px, calc((100vw - 1100px) / 2)); animation: ord-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
.ord h1 { font-size: clamp(2.3rem, 5.2vw, 4.2rem); line-height: 1.08; }
.ord .wall { display: grid; grid-template-columns: repeat(3, 1fr); align-items: start; gap: 14px; height: 900px; margin: -150px -60px 0 50px; rotate: 8deg; }
.ord .wall > div { animation: ord-scroll 24s linear infinite; }
.ord .wall > div:nth-child(2) { animation-direction: reverse; }
.ord .wall figure { height: 260px; margin-bottom: 14px; border-radius: 18px; }
.ord .btn { display: inline-flex; align-items: center; gap: 16px; padding: 6px 6px 6px 26px; border-radius: 99px; background: var(--yellow); color: var(--ink); font-weight: 700; }
.ord .btn span { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: var(--ink); color: #fff; transition: rotate 0.3s; }
.ord .btn:hover span { rotate: -45deg; }
.ord .road { position: relative; height: 72px; overflow: hidden; background: var(--ink); }
.ord .road::after { content: ""; position: absolute; inset: 56px -60px auto 0; height: 4px; background: repeating-linear-gradient(90deg, #fff 0 30px, transparent 30px 60px); animation: ord-road 0.6s linear infinite; }
.ord .road svg { position: absolute; bottom: 14px; left: 45%; width: 90px; animation: ord-drive 9s linear infinite; }
.ord .steps { display: grid; gap: 72px; padding: 80px var(--pad); counter-reset: s; }
.ord .steps li { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; counter-increment: s; }
.ord .steps figure { height: 340px; border-radius: 180px 24px 24px 24px; box-shadow: -16px 16px 0 var(--yellow); }
.ord .steps li:nth-child(even) figure { order: 1; border-radius: 24px 180px 24px 24px; box-shadow: 16px 16px 0 var(--teal); }
.ord .steps div::before { content: counter(s); display: block; margin-bottom: 8px; font-size: clamp(4rem, 9vw, 7rem); font-weight: 900; line-height: 1; color: transparent; -webkit-text-stroke: 2px var(--teal); }
.ord .steps p { max-width: 42ch; margin-top: 10px; }
.ord .items { padding: 72px var(--pad); background: var(--mist); }
.ord .items ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 28px 0 18px; }
.ord .items li { position: relative; height: 230px; overflow: hidden; border-radius: 20px; }
.ord .items img { transition: scale 0.6s; }
.ord .items li:hover img { scale: 1.15; }
.ord .items span { position: absolute; left: 10px; bottom: 10px; padding: 7px 16px; border-radius: 99px; background: #fff; font-weight: 700; transition: background 0.3s; }
.ord .items li:hover span { background: var(--yellow); }
.ord .two { display: grid; grid-template-columns: 2fr 3fr; }
.ord .two > div { display: grid; gap: 16px; justify-items: start; align-content: start; padding: 64px 40px; background: var(--deep); color: #fff; }
.ord .two > div:last-child { background: var(--yellow); color: var(--ink); }
.ord .home h2 { font-size: clamp(2rem, 4.4vw, 3.2rem); }
.ord .shop { margin-top: 8px; padding: 10px 10px 10px 30px; background: var(--ink); color: #fff; font-size: clamp(1.1rem, 2.6vw, 1.8rem); animation: ord-pulse 2s ease-out infinite; }
.ord .shop span { background: var(--yellow); color: var(--ink); }
@keyframes ord-pulse { from { box-shadow: 0 0 0 0 rgb(11 42 60 / 0.5); } 70%, to { box-shadow: 0 0 0 18px rgb(11 42 60 / 0); } }
@keyframes ord-up { from { translate: 0 40px; } }
@keyframes ord-scroll { to { translate: 0 -50%; } }
@keyframes ord-road { to { translate: -60px 0; } }
@keyframes ord-drive { from { left: -100px; } to { left: 100%; } }
@keyframes ord-reveal { from { translate: 0 60px; scale: 0.92; opacity: 0; } }
@supports (animation-timeline: view()) {
  .ord .steps figure, .ord .items li { animation: ord-reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
}
@media (max-width: 800px) {
  .ord .hero { grid-template-columns: minmax(0, 1fr); height: auto; }
  .ord .intro { padding: 48px 20px 24px; }
  .ord .wall { height: 320px; margin: 0 -30px -30px; rotate: -4deg; }
  .ord .wall figure { height: 130px; }
  .ord .steps li { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .ord .steps li:nth-child(even) figure { order: 0; }
  .ord .steps figure { height: 230px; margin-inline: 16px; }
  .ord .items ul { grid-template-columns: 1fr 1fr; }
  .ord .items li { height: 160px; }
  .ord .two { grid-template-columns: minmax(0, 1fr); }
  .ord .two > div { padding: 48px 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .ord *, .ord *::after { animation: none !important; transition: none !important; }
}
`;