"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

// Moving cargo aur dotted line dono isi raaste par chalte hain
const ROUTE = "M50 265C40 170 190 235 205 160S300 60 345 55";

export default function CTASection({
  title = "Ready to start? Get a quote",
  text = "Send us your requirement and our team will get back to you with a detailed quotation.",
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // title ka aakhri shabd peela, neeche pen stroke
  const words = title.trim().split(" ");
  const lastWord = words.pop();

  return (
    <section ref={ref} className={`cta ${inView ? "in" : ""}`}>
      <div className="panel">
        <div className="copy">
          <h2>
            {words.join(" ")}{" "}
            <span className="mark">
              {lastWord}
              <svg
                viewBox="0 0 200 16"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path pathLength="1" d="M4 11C50 4 108 4 196 8" />
              </svg>
            </span>
          </h2>

          <p>{text}</p>

          <div className="actions">
            <Link href="/contact" className="quote">
              <span className="label">Get a Quote</span>
              <span className="knob" aria-hidden="true">
                →
              </span>
            </Link>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="chat"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16v11H10l-5 4v-4H4z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Hero ki dotted line jaisa freight route */}
        <svg
          className="route"
          viewBox="0 0 410 310"
          role="img"
          aria-label="You send the list, we quote, your cargo moves"
        >
          <path className="track" d={ROUTE} />

          <g className="stop first">
            <circle cx="50" cy="265" r="9" />
            <text x="72" y="271">You send the list</text>
          </g>
          <g className="stop second">
            <circle cx="205" cy="160" r="9" />
            <text x="227" y="174">We quote</text>
          </g>
          <g className="stop third">
            <circle className="ping" cx="345" cy="55" r="9" />
            <circle cx="345" cy="55" r="9" />
            <text x="345" y="28" textAnchor="middle">Cargo moves</text>
          </g>

          {/* Chhota container jo raaste par chalta hai */}
          <g className="cargo">
            <rect className="box" x="-18" y="-11" width="36" height="22" rx="3" />
            <path className="ridges" d="M-10 -6V6M-2 -6V6M6 -6V6" />
            <animateMotion
              path={ROUTE}
              dur="7s"
              repeatCount="indefinite"
              rotate="auto"
              calcMode="spline"
              keyPoints="0;1"
              keyTimes="0;1"
              keySplines="0.45 0 0.25 1"
            />
          </g>
        </svg>
      </div>

      <style jsx>{`
        /* Colors seedhe website ke navbar aur hero se */
        .cta {
          --teal: #0398b3;
          --teal-deep: #04758c;
          --aqua: #00acce;
          --sun: #ffc928;
          padding: 72px 20px;
          background: #fff;
        }
        .panel {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
          align-items: center;
          gap: 32px;
          max-width: 1140px;
          margin: 0 auto;
          padding: 60px 56px;
          overflow: hidden;
          border: 6px solid var(--teal);
          border-radius: 48px;
          background: var(--teal-deep);
          color: #fff;
        }
        /* Shipping container jaisi halki dhaariyan */
        .panel::before {
          content: "";
          position: absolute;
          inset: 0 0 0 45%;
          background: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.07) 0 2px,
            transparent 2px 26px
          );
          -webkit-mask-image: linear-gradient(90deg, transparent, #000);
          mask-image: linear-gradient(90deg, transparent, #000);
          pointer-events: none;
        }
        .copy,
        .route {
          position: relative;
        }

        h2 {
          margin: 0;
          color: #fff;
          font-size: clamp(2rem, 4.6vw, 3.5rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }
        .mark {
          position: relative;
          display: inline-block;
          color: var(--sun);
        }
        .mark svg {
          position: absolute;
          left: 0;
          bottom: -0.22em;
          width: 100%;
          height: 0.24em;
          fill: none;
          stroke: var(--sun);
          stroke-width: 4;
          stroke-linecap: round;
        }
        .mark path {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          transition: stroke-dashoffset 0.8s ease 0.7s;
        }
        .in .mark path {
          stroke-dashoffset: 0;
        }
        p {
          max-width: 46ch;
          margin: 26px 0 34px;
          color: #e2f6fa;
          font-size: 1.1rem;
          line-height: 1.65;
        }

        h2,
        p,
        .actions {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease,
            transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        p {
          transition-delay: 0.12s;
        }
        .actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          transition-delay: 0.24s;
        }
        .in h2,
        .in p,
        .in .actions {
          opacity: 1;
          transform: none;
        }

        /* Navbar ke "Request a Quote" jaisa button. Link ke liye :global zaroori hai */
        .actions :global(.quote) {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 26px;
          padding: 8px 8px 8px 30px;
          border-radius: 999px;
          background: #fff;
          color: var(--teal-deep);
          font-size: 0.95rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          transition: color 0.3s, transform 0.2s;
        }
        /* Peela gola hover par poore button mein fail jata hai */
        .actions :global(.quote)::before {
          content: "";
          position: absolute;
          top: 8px;
          right: 8px;
          bottom: 8px;
          width: 50px;
          border-radius: 999px;
          background: var(--sun);
          transition: width 0.45s cubic-bezier(0.7, 0, 0.2, 1);
        }
        .actions :global(.quote:hover),
        .actions :global(.quote:focus-visible) {
          color: #043f4c;
        }
        .actions :global(.quote:hover)::before,
        .actions :global(.quote:focus-visible)::before {
          width: calc(100% - 16px);
        }
        .actions :global(.quote:active) {
          transform: scale(0.97);
        }
        .label,
        .knob {
          position: relative;
        }
        .knob {
          display: grid;
          place-items: center;
          width: 50px;
          height: 50px;
          font-size: 1.35rem;
          transition: transform 0.35s;
        }
        .actions :global(.quote:hover) .knob {
          transform: translateX(-4px) rotate(-45deg);
        }

        .chat {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 19px 28px;
          border: 2px solid rgba(255, 255, 255, 0.65);
          border-radius: 999px;
          color: #fff;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.3s, border-color 0.3s, color 0.3s,
            transform 0.2s;
        }
        .chat svg {
          width: 22px;
          height: 22px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2;
          stroke-linejoin: round;
        }
        .chat:hover,
        .chat:focus-visible {
          border-color: #25d366;
          background: #25d366;
          color: #06351c;
        }
        .chat:active {
          transform: scale(0.97);
        }

        /* Route */
        .route {
          width: 100%;
          overflow: visible;
        }
        .track {
          fill: none;
          stroke: #fff;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 2 13;
          opacity: 0.75;
          animation: march 1.2s linear infinite;
        }
        @keyframes march {
          to {
            stroke-dashoffset: -30;
          }
        }
        .stop {
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .in .stop {
          opacity: 1;
        }
        .in .first {
          transition-delay: 0.3s;
        }
        .in .second {
          transition-delay: 0.6s;
        }
        .in .third {
          transition-delay: 0.9s;
        }
        .stop circle {
          fill: #fff;
          stroke: var(--aqua);
          stroke-width: 5;
        }
        .stop text {
          fill: #fff;
          font-size: 17px;
          font-weight: 700;
        }
        .stop .ping {
          fill: none;
          stroke: var(--sun);
          stroke-width: 3;
          transform-box: fill-box;
          transform-origin: center;
          animation: ping 2s ease-out infinite;
        }
        @keyframes ping {
          from {
            transform: scale(1);
            opacity: 1;
          }
          to {
            transform: scale(3);
            opacity: 0;
          }
        }
        .box {
          fill: var(--sun);
        }
        .ridges {
          fill: none;
          stroke: var(--teal-deep);
          stroke-width: 2;
          stroke-linecap: round;
        }

        @media (max-width: 800px) {
          .cta {
            padding: 48px 14px;
          }
          .panel {
            grid-template-columns: minmax(0, 1fr);
            padding: 40px 22px 30px;
            border-radius: 30px;
          }
          .panel::before {
            inset: 55% 0 0 0;
          }
          .actions {
            flex-direction: column;
            align-items: stretch;
          }
          .actions :global(.quote) {
            justify-content: space-between;
          }
          .chat {
            justify-content: center;
          }
          .route {
            max-width: 360px;
            margin: 0 auto;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          h2,
          p,
          .actions,
          .stop,
          .mark path,
          .knob,
          .actions :global(.quote)::before {
            transition: none;
          }
          .track,
          .stop .ping {
            animation: none;
          }
          .cargo {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}