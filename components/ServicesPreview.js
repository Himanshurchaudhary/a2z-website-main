"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Photo badalne ke liye sirf `photo` ka path change karein
const services = [
  {
    name: "Import & Export",
    title: "Import & Export of Fresh Fruits & Vegetables",
    text: "Premium produce from trusted farmers, suppliers and exporters in leading agricultural regions.",
    photo: "/images/produce-shipment-uae-service.webp",
    alt: "Fresh produce shipment arriving in the UAE",
    tag: "World to UAE",
    band: "Sourcing from",
    tags: ["India", "Vietnam", "China", "Iran", "Global markets"],
    points: [
      ["Import services", "International produce to meet the UAE's growing demand."],
      ["Export services", "UAE to global markets, on time and competitively priced."],
      ["Customized sourcing", "Import-export solutions tailored to your needs."],
    ],
  },
  {
    name: "Wholesale Distribution",
    title: "Bulk supply with consistent quality",
    text: "Fresh fruits and vegetables for businesses that need reliable volumes.",
    photo: "/images/fresh-fruits-vegetables-dubai-service.webp",
    alt: "Fresh fruits and vegetables at a wholesale market in Dubai",
    tag: "Daily supply",
    band: "Supplying",
    tags: ["Supermarkets", "Hypermarkets", "Grocery stores", "Hotels", "Restaurants"],
    points: [
      ["Daily fresh supply", "Steady supply for high-volume business demand."],
      ["Competitive pricing", "Strategic sourcing and bulk buying keep rates affordable."],
      ["Direct from suppliers", "Farm-to-market, with no intermediaries."],
    ],
  },
];

export default function ServicesPreview() {
  const frameRef = useRef(null);
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState("static"); // static -> waiting -> open
  const current = services[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("open");
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  // Mouse ke saath crate 3D me jhukta hai
  const tilt = (e) => {
    if (e.pointerType !== "mouse" || phase === "static") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 12}deg`);
    e.currentTarget.style.setProperty("--rx", `${y * -12}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <section className={`services ${phase}`} aria-labelledby="services-heading">
      <div className="wrap">
        <div className="head">
          <h2 id="services-heading">Our Services</h2>
          <p>
            Import-export trading, wholesale distribution and logistics
            management for businesses in the UAE and worldwide.
          </p>
        </div>

        <div className="stage">
          <div ref={frameRef} className="frame" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="crate">
              <div className="window">
                {services.map((s, i) => (
                  <div key={s.name} className={i === active ? "shot on" : "shot"}>
                    <Image
                      src={s.photo}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 900px) 90vw, 500px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ))}
                {/* key badalne par crate dobara khulta hai */}
                <div key={active} className="lid" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <i key={n} style={{ animationDelay: `${n * 0.09}s` }} />
                  ))}
                </div>
              </div>
              <p className="stencil">A2Z Trading, Dubai</p>
            </div>

            <div className="tag">
              <span>{current.tag}</span>
            </div>

            <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="58" />
              <g className="ring">
                <path id="a2z-ring" d="M60 14a46 46 0 1 1-.1 0" fill="none" />
                <text>
                  <textPath href="#a2z-ring" textLength="286">
                    Fresh fruits ★ Vegetables ★ Since 2021 ★
                  </textPath>
                </text>
              </g>
              <text className="mid" x="60" y="69">A2Z</text>
            </svg>
          </div>

          <div className="info">
            <div className="switch">
              {services.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {s.name}
                </button>
              ))}
            </div>

            {services.map((s, i) => (
              <div key={s.name} className="panel" hidden={i !== active}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.points.map(([name, detail], k) => (
                    <li key={name} style={{ animationDelay: `${0.2 + k * 0.12}s` }}>
                      <strong>{name}</strong>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <Link href="/contact" className="quote">
              Request a quote
            </Link>
          </div>
        </div>
      </div>

      <div className="tape">
        <div key={active} className="run">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0}>
              <li className="band">{current.band}</li>
              {current.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services {
          --ink: var(--navy, #0b2a3c);
          --sun: #ffc928;
          padding: 88px 0 72px;
          overflow: hidden;
          background: var(--ink);
          color: #fff;
        }
        .wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 64px;
        }
        h2 {
          margin: 0;
          font-size: clamp(2.8rem, 7vw, 5.4rem);
          line-height: 0.95;
          letter-spacing: -0.03em;
          color: #fff;
        }
        .head p {
          max-width: 38ch;
          line-height: 1.65;
          opacity: 0.8;
        }
        .stage {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
          gap: 72px;
          align-items: center;
        }

        /* Crate frame */
        .frame {
          --rx: 0deg;
          --ry: 0deg;
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          perspective: 900px;
        }
        .crate {
          position: relative;
          padding: 24px 24px 8px;
          border-radius: 10px;
          background: repeating-linear-gradient(0deg, transparent 0 39px, rgba(70, 35, 8, 0.35) 39px 42px),
            repeating-linear-gradient(93deg, #c8904f 0 9px, #bb8041 9px 14px, #d39e5e 14px 23px);
          box-shadow: 0 12px 0 #7a4d22, 0 44px 60px rgba(0, 0, 0, 0.45);
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform 0.2s ease-out;
        }
        .crate::before {
          content: "";
          position: absolute;
          inset: 6px;
          pointer-events: none;
          background: radial-gradient(circle, #3b2208 4px, transparent 5px) 0 0 / 12px 12px no-repeat,
            radial-gradient(circle, #3b2208 4px, transparent 5px) 100% 0 / 12px 12px no-repeat,
            radial-gradient(circle, #3b2208 4px, transparent 5px) 0 100% / 12px 12px no-repeat,
            radial-gradient(circle, #3b2208 4px, transparent 5px) 100% 100% / 12px 12px no-repeat;
        }
        .window {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: 4px;
          background: #5a3716;
        }
        .window::after {
          content: "";
          position: absolute;
          inset: 0;
          box-shadow: inset 0 8px 22px rgba(0, 0, 0, 0.5);
          pointer-events: none;
        }
        .shot {
          position: absolute;
          inset: 0;
          opacity: 0;
        }
        .shot.on {
          opacity: 1;
          animation: zoom 9s ease-in-out infinite alternate;
        }
        .lid {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: grid;
          grid-template-rows: repeat(5, 1fr);
          pointer-events: none;
        }
        .lid i {
          background: repeating-linear-gradient(88deg, #c8904f 0 11px, #b67b3d 11px 17px, #d6a263 17px 29px);
          border-bottom: 4px solid #7a4d22;
          transform: translateX(-102%);
        }
        .waiting .lid i {
          transform: none;
        }
        .open .lid i {
          animation: out-left 0.9s cubic-bezier(0.7, 0, 0.2, 1) both;
        }
        .open .lid i:nth-child(even) {
          animation-name: out-right;
        }
        .stencil {
          margin: 0;
          padding: 10px 0 4px;
          text-align: center;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #4a2a0c;
        }

        /* Latakta hua tag */
        .tag {
          position: absolute;
          left: -16px;
          top: 4px;
          z-index: 3;
          padding-top: 34px;
          transform-origin: 50% 0;
          animation: swing 2.8s ease-in-out infinite alternate;
        }
        .tag::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          width: 2px;
          height: 46px;
          background: #fff;
        }
        .tag span {
          display: block;
          width: 92px;
          padding: 28px 10px 16px;
          background: #fff3d6;
          color: var(--ink);
          font-weight: 800;
          line-height: 1.2;
          text-align: center;
          clip-path: polygon(50% 0, 100% 20%, 100% 100%, 0 100%, 0 20%);
        }

        /* Stamp */
        .stamp {
          position: absolute;
          right: -30px;
          bottom: -36px;
          z-index: 3;
          width: 136px;
          transform: rotate(-8deg);
          filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.35));
        }
        .stamp circle {
          fill: var(--sun);
        }
        .stamp text {
          fill: var(--ink);
          font-size: 10.5px;
          font-weight: 800;
        }
        .stamp .mid {
          font-size: 26px;
          text-anchor: middle;
        }
        .ring {
          transform-origin: 60px 60px;
          animation: spin 16s linear infinite;
        }
        .waiting .stamp {
          opacity: 0;
        }
        .open .stamp {
          animation: thud 0.55s 1.1s cubic-bezier(0.3, 1.5, 0.5, 1) both;
        }

        /* Content */
        .switch {
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
          margin-bottom: 30px;
        }
        .switch button {
          padding: 0 0 10px;
          border: 0;
          cursor: pointer;
          font: inherit;
          font-size: 1.3rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.55);
          background: linear-gradient(var(--sun), var(--sun)) left bottom / 0 5px no-repeat transparent;
          transition: background-size 0.45s, color 0.3s;
        }
        .switch button:hover {
          color: #fff;
        }
        .switch button[aria-pressed="true"] {
          color: #fff;
          background-size: 100% 5px;
        }
        .switch button:focus-visible {
          outline: 2px solid var(--sun);
          outline-offset: 4px;
        }
        h3 {
          margin: 0 0 10px;
          font-size: clamp(1.4rem, 2.6vw, 1.9rem);
          line-height: 1.25;
          color: #fff;
        }
        .panel p {
          line-height: 1.65;
          opacity: 0.8;
        }
        ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .panel ul {
          margin: 22px 0 28px;
        }
        .panel li {
          padding: 14px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.18);
          background: linear-gradient(var(--sun), var(--sun)) left bottom / 0 2px no-repeat;
          transition: background-size 0.45s;
          animation: slide-in 0.6s ease both;
        }
        .panel li:hover {
          background-size: 100% 2px;
        }
        .panel strong {
          display: block;
          color: var(--sun);
        }
        .panel span {
          font-size: 0.93rem;
          opacity: 0.82;
        }
        .info :global(.quote) {
          display: inline-block;
          padding: 15px 30px;
          background: linear-gradient(90deg, #fff 50%, var(--sun) 50%) right / 200% 100%;
          color: var(--ink);
          font-weight: 800;
          box-shadow: 6px 6px 0 rgba(255, 255, 255, 0.25);
          transition: background-position 0.4s, box-shadow 0.3s;
        }
        .info :global(.quote:hover) {
          background-position: left;
          box-shadow: 2px 2px 0 rgba(255, 255, 255, 0.25);
        }

        /* Packing tape */
        .tape {
          margin-top: 88px;
          padding: 16px 0;
          background: var(--sun);
          color: var(--ink);
          transform: rotate(-2deg) scale(1.03);
        }
        .run {
          display: flex;
          width: max-content;
          animation: run 30s linear infinite;
        }
        .run ul {
          display: flex;
        }
        .run li {
          padding: 0 24px;
          font-size: 1.2rem;
          font-weight: 800;
          border-right: 2px solid rgba(11, 42, 60, 0.3);
        }
        .run li.band {
          font-weight: 500;
        }

        @keyframes out-left {
          from { transform: translateX(0); }
          to { transform: translateX(-102%); }
        }
        @keyframes out-right {
          from { transform: translateX(0); }
          to { transform: translateX(102%); }
        }
        @keyframes zoom {
          to { transform: scale(1.12); }
        }
        @keyframes swing {
          from { transform: rotate(-7deg); }
          to { transform: rotate(7deg); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes thud {
          from { opacity: 0; transform: scale(2.4) rotate(-40deg); }
          to { opacity: 1; transform: scale(1) rotate(-8deg); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(36px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes run {
          to { transform: translateX(-50%); }
        }

        @media (max-width: 900px) {
          .stage {
            grid-template-columns: minmax(0, 1fr);
            gap: 72px;
          }
        }
        @media (max-width: 560px) {
          .services {
            padding: 60px 0 56px;
          }
          .head {
            margin-bottom: 40px;
          }
          .tag {
            left: -8px;
          }
          .stamp {
            right: -10px;
            width: 108px;
          }
          .switch {
            gap: 18px;
          }
          .switch button {
            font-size: 1.1rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .services * {
            animation: none !important;
            transition: none !important;
          }
          .run {
            width: auto;
          }
          .run ul {
            flex-wrap: wrap;
            row-gap: 8px;
          }
          .run ul[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}