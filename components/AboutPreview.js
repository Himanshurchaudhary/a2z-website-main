"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

// Company details: publish karne se pehle verify karein
const stats = [
  { value: 100, label: "Sea shipments" },
  { value: 50, label: "Air shipments" },
  { value: 7, label: "Countries" },
];
const countries = ["India", "Vietnam", "China", "Iran", "Pakistan", "Bangladesh"];
const customers = ["Supermarkets", "Wholesalers", "Hotels", "Restaurants", "Home delivery"];
const locations = [
  {
    city: "Dubai",
    street: "Al Aweer Central Fruits & Vegetable Market, Ras Al Khor (Dubai Food District)",
  },
  { city: "Sharjah", street: "Sharjah Media City (Shams), Entry E88" },
];

export default function AboutPreview() {
  const rootRef = useRef(null);
  const [progress, setProgress] = useState(1); // SSR me final numbers dikhte hain (SEO)

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    const count = () => {
      let start;
      const tick = (now) => {
        start ??= now;
        const t = Math.min((now - start) / 1600, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("show");
          if (entry.target.dataset.count !== undefined) count();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    root.classList.add("ready");
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    foundingDate: "2021",
    description:
      "Import, export, wholesale and distribution of fresh fruits and vegetables in the UAE.",
    address: locations.map((l) => ({
      "@type": "PostalAddress",
      streetAddress: l.street,
      addressLocality: l.city,
      addressCountry: "AE",
    })),
  };

  return (
    <section ref={rootRef} className="about" aria-labelledby="about-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="wrap">
        <div className="content">
          <div data-reveal>
            <p className="eyebrow">About {siteConfig.legalName}</p>
            <h2 id="about-heading">
              Fresh fruit and vegetable supplier in <span>Dubai, UAE</span>
            </h2>
            <p className="lead">
              At A2Z Trading LLC, we take pride in being one of the leading
              import-export companies in the UAE, specializing in the trade of
              fresh fruits and vegetables. Based in AL Aweer Fruits & Vegetable
              Market, Dubai, UAE, our company is dedicated to ensuring a
              seamless supply of premium-quality agricultural products to
              supermarkets, wholesalers, and businesses across the region.
            </p>
            <p className="lead">
              With years of expertise in the food and beverage trading sector,
              we have built strong relationships with trusted farmers,
              suppliers, and exporters from various countries, ensuring that our
              customers receive only the finest produce. Our wide range of fresh
              products is sourced from regions known for their rich agricultural
              output, including India, Vietnam, China, Iran, and other
              international markets.
            </p>
            <ul className="chips" aria-label="Who we supply">
              {customers.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <dl className="stats" data-reveal data-count>
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{Math.round(s.value * progress)}+</dd>
              </div>
            ))}
          </dl>

          <div data-reveal>
            <h3>We source from</h3>
            <div className="marquee">
              <div className="track">
                {[0, 1, 2, 3].map((copy) => (
                  <ul key={copy} aria-hidden={copy > 0}>
                    {countries.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          <div className="places" data-reveal>
            {locations.map((l) => (
              <address key={l.city}>
                <strong>{l.city}</strong>
                {l.street}, UAE
              </address>
            ))}
          </div>

          <div className="actions" data-reveal>
            <Link href="/about" className="btn solid">
              Read more about us
            </Link>
            <Link href="/contact" className="btn line">
              Request a quote
            </Link>
          </div>
        </div>

        <div className="visual" data-reveal>
          <div className="orbit" aria-hidden="true" />
          <figure className="arch">
            <div className="photo">
              <Image
                src="/images/fresh-fruits-vegetables-dubai.webp"
                alt="Fresh fruits and vegetables at a wholesale market in Dubai"
                fill
                sizes="(max-width: 900px) 70vw, 380px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </figure>
          <figure className="blob">
            <div className="photo">
              <Image
                src="/images/produce-shipment-uae.webp"
                alt="Shipping containers bringing fresh produce to the UAE"
                fill
                sizes="(max-width: 900px) 50vw, 270px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </figure>
          <div className="badge">
            <span>Since</span>
            <b>2021</b>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about {
          --teal: var(--primary, #0398b3);
          --ink: var(--navy, #0b2a3c);
          --sun: #ffc928;
          --mist: #e8f7fa;
          padding: 88px 0;
          overflow: hidden;
          background: linear-gradient(180deg, #fff, var(--mist));
        }
        .wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
          gap: 72px;
          align-items: center;
        }
        .content {
          min-width: 0;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 28px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--teal);
          font-weight: 700;
        }
        .eyebrow::before {
          content: "";
          width: 40px;
          height: 3px;
          background: var(--sun);
        }
        h2 {
          color: var(--ink);
          font-size: clamp(1.8rem, 3.4vw, 2.6rem);
          line-height: 1.18;
          margin: 12px 0 16px;
        }
        h2 span {
          color: var(--teal);
        }
        h3 {
          color: var(--ink);
          font-size: 1rem;
          margin-bottom: 10px;
        }
        .lead {
          color: var(--muted, #526671);
          line-height: 1.7;
        }
        .lead + .lead {
          margin-top: 14px;
        }
        ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 18px;
        }
        .chips li {
          padding: 7px 14px;
          border-radius: 999px;
          background: #fff;
          border: 1px solid #cdeaf0;
          color: var(--ink);
          font-size: 0.9rem;
          font-weight: 600;
          transition: transform 0.25s, background 0.25s;
        }
        .chips li:hover {
          transform: translateY(-3px);
          background: var(--sun);
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          margin: 0;
          padding: 20px 8px;
          border-radius: 20px 6px;
          background: var(--teal);
          color: #fff;
          text-align: center;
        }
        .stats div {
          display: flex;
          flex-direction: column-reverse;
        }
        .stats dd {
          margin: 0;
          font-size: clamp(1.7rem, 4vw, 2.3rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .stats dt {
          font-size: 0.85rem;
        }

        .marquee {
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
        }
        .track {
          display: flex;
          width: max-content;
          animation: slide 30s linear infinite;
        }
        .marquee:hover .track {
          animation-play-state: paused;
        }
        .track ul {
          display: flex;
          gap: 10px;
          padding-right: 10px;
        }
        .track li {
          padding: 9px 18px;
          border-radius: 8px;
          background: var(--ink);
          color: #fff;
          font-weight: 600;
          border-bottom: 3px solid var(--sun);
        }

        .places {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        address {
          font-style: normal;
          font-size: 0.9rem;
          line-height: 1.55;
          color: var(--muted, #526671);
          background: #fff;
          padding: 16px;
          border-radius: 12px;
          border-left: 4px solid var(--sun);
        }
        address strong {
          display: block;
          color: var(--ink);
          font-size: 1rem;
        }

        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .actions :global(.btn) {
          padding: 13px 26px;
          border-radius: 999px;
          border: 2px solid var(--teal);
          font-weight: 700;
          text-align: center;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .actions :global(.solid) {
          background: var(--teal);
          color: #fff;
        }
        .actions :global(.line) {
          color: var(--teal);
        }
        .actions :global(.btn:hover) {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(3, 152, 179, 0.3);
        }

        /* Images */
        .visual {
          order: -1;
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          aspect-ratio: 5 / 6;
        }
        figure {
          position: absolute;
          margin: 0;
          animation: float 7s ease-in-out infinite;
        }
        .photo {
          position: absolute;
          inset: 0;
          overflow: hidden;
          isolation: isolate;
          border: 8px solid #fff;
          background: linear-gradient(135deg, var(--teal), var(--sun));
          box-shadow: 0 24px 50px rgba(11, 42, 60, 0.2);
        }
        .photo :global(img) {
          transition: transform 0.8s ease;
        }
        figure:hover .photo :global(img) {
          transform: scale(1.1);
        }
        .arch {
          left: 0;
          top: 0;
          width: 74%;
          height: 84%;
        }
        .arch::before {
          content: "";
          position: absolute;
          inset: 18px -18px -18px 18px;
          border: 3px solid var(--sun);
          border-radius: 999px 999px 28px 28px;
          z-index: -1;
        }
        .arch .photo {
          border-radius: 999px 999px 24px 24px;
        }
        .blob {
          right: 0;
          bottom: 0;
          width: 56%;
          aspect-ratio: 1;
          animation-delay: -3.5s;
        }
        .blob .photo {
          animation: morph 9s ease-in-out infinite;
        }
        .orbit {
          position: absolute;
          top: 2%;
          right: 0;
          width: 70%;
          aspect-ratio: 1;
          border: 2px dashed var(--teal);
          border-radius: 50%;
          opacity: 0.5;
          animation: spin 24s linear infinite;
        }
        .orbit::after {
          content: "";
          position: absolute;
          top: -8px;
          left: calc(50% - 8px);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--teal);
        }
        .badge {
          position: absolute;
          right: 4%;
          top: 16%;
          width: 104px;
          height: 104px;
          border-radius: 50%;
          background: var(--sun);
          color: var(--ink);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          animation: float 5s ease-in-out infinite;
        }
        .badge::before {
          content: "";
          position: absolute;
          inset: 7px;
          border: 2px dashed var(--ink);
          border-radius: 50%;
          animation: spin 18s linear infinite;
        }
        .badge b {
          font-size: 1.5rem;
          line-height: 1;
        }

        /* Scroll reveal */
        .about.ready [data-reveal] {
          opacity: 0;
          transform: translateY(32px);
        }
        .about.ready [data-reveal].show {
          opacity: 1;
          transform: none;
          transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        @keyframes float {
          50% {
            transform: translateY(-12px);
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes slide {
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes morph {
          0%,
          100% {
            border-radius: 62% 38% 46% 54% / 55% 48% 52% 45%;
          }
          50% {
            border-radius: 42% 58% 60% 40% / 45% 60% 40% 55%;
          }
        }

        @media (max-width: 900px) {
          .wrap {
            grid-template-columns: minmax(0, 1fr);
            gap: 56px;
          }
          .visual {
            order: 0;
          }
        }
        @media (max-width: 560px) {
          .about {
            padding: 56px 0;
          }
          .places {
            grid-template-columns: 1fr;
          }
          .actions :global(.btn) {
            width: 100%;
          }
          .badge {
            width: 84px;
            height: 84px;
            right: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .about *,
          .about *::before,
          .about *::after {
            animation: none !important;
            transition: none !important;
          }
          .track {
            width: auto;
          }
          .track ul {
            flex-wrap: wrap;
          }
          .track ul[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}