"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 10, label: "Years of Experience" },
  { value: 15, label: "Countries Served" },
  { value: 50, label: "Fruits & Vegetables" },
  { value: 500, label: "Happy Clients" },
];

// Apne actual products ke hisaab se is list ko badal lein
const produce = [
  { icon: "🥭", name: "Mango" },
  { icon: "🍌", name: "Banana" },
  { icon: "🍇", name: "Grapes" },
  { icon: "🍊", name: "Orange" },
  { icon: "🍎", name: "Apple" },
  { icon: "🧅", name: "Onion" },
  { icon: "🥔", name: "Potato" },
  { icon: "🍅", name: "Tomato" },
  { icon: "🌶️", name: "Green Chilli" },
  { icon: "🧄", name: "Garlic" },
];

// 0-9 do baar: har digit kam se kam ek poora chakkar ghoomta hai
const REEL = Array.from({ length: 20 }, (_, i) => i % 10);

export default function TrustStats() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) setVisible(true);
        // Screen se poora bahar jaaye to reset, wapas aane par dobara chale
        else if (!entry.isIntersecting) setVisible(false);
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={visible ? "trust show" : "trust"}>
      <div className="container">
        <h2 className="title">Fresh Fruits & Vegetables, Export & Import</h2>

        <ul className="grid">
          {stats.map((item, index) => (
            <li
              key={item.label}
              className="item"
              style={{ "--delay": `${index * 130}ms` }}
            >
              <strong className="number">
                <span className="sr">{`${item.value}+`}</span>
                {String(item.value)
                  .split("")
                  .map((digit, i) => (
                    <span key={i} className="window" aria-hidden="true">
                      <span
                        className="reel"
                        style={{
                          "--pos": 10 + Number(digit),
                          "--spin": `${index * 130 + i * 110}ms`,
                        }}
                      >
                        {REEL.map((n, j) => (
                          <span key={j} className="digit">
                            {n}
                          </span>
                        ))}
                      </span>
                    </span>
                  ))}
                <span className="plus" aria-hidden="true">
                  +
                </span>
              </strong>
              <span className="label">{item.label}</span>
            </li>
          ))}
        </ul>

        {/* Produce ki chalti hui patti. Do copy hain taaki loop bina jhatke chale */}
        <div className="marquee">
          <div className="track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="produce" aria-hidden={copy === 1}>
                {produce.map((p) => (
                  <li key={p.name} className="chip">
                    <span aria-hidden="true">{p.icon}</span> {p.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .trust {
          background: var(--navy);
          color: #fff;
          padding: 56px 0 40px;
          overflow: hidden;
        }
        .container {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .title {
          margin: 0 0 36px;
          text-align: center;
          font-size: clamp(1.4rem, 3.5vw, 2rem);
          line-height: 1.3;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          list-style: none;
          margin: 0;
          padding: 0;
        }

        /* Item reveal + divider lines */
        .item {
          position: relative;
          padding: 6px 12px;
          text-align: center;
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.6s ease var(--delay),
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--delay);
        }
        .item + .item::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 1px;
          background: rgba(255, 255, 255, 0.16);
          transform: scaleY(0);
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--delay);
        }
        .show .item {
          opacity: 1;
          transform: none;
        }
        .show .item::before {
          transform: scaleY(1);
        }

        /* Rolling digits */
        .number {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          font-size: clamp(2.5rem, 6vw, 3.75rem);
          font-weight: 700;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .window {
          height: 1.1em;
          overflow: hidden;
        }
        .reel {
          display: block;
          transition: transform 1.9s cubic-bezier(0.16, 1, 0.3, 1) var(--spin);
        }
        .show .reel {
          transform: translateY(calc(var(--pos) * -1.1em));
        }
        .digit {
          display: block;
          height: 1.1em;
        }
        .plus {
          margin-left: 3px;
          color: var(--primary);
          font-size: 0.55em;
        }
        .sr {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }

        .label {
          display: block;
          margin-top: 6px;
          color: rgba(255, 255, 255, 0.74);
          font-size: 0.95rem;
          line-height: 1.4;
          transition: color 0.3s ease;
        }
        .label::after {
          content: "";
          display: block;
          width: 24px;
          height: 2px;
          margin: 12px auto 0;
          background: var(--primary);
          transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Produce patti */
        .marquee {
          margin-top: 36px;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
        }
        .track {
          display: flex;
          width: max-content;
          animation: scroll 30s linear infinite;
        }
        .marquee:hover .track {
          animation-play-state: paused;
        }
        .produce {
          display: flex;
          gap: 12px;
          list-style: none;
          margin: 0;
          padding: 0 12px 0 0;
        }
        .chip {
          padding: 8px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          white-space: nowrap;
          font-size: 0.9rem;
        }

        @keyframes scroll {
          to {
            transform: translateX(-50%);
          }
        }

        @media (hover: hover) {
          .item:hover .number {
            transform: translateY(-5px);
          }
          .item:hover .label {
            color: #fff;
          }
          .item:hover .label::after {
            width: 64px;
          }
        }

        @media (max-width: 768px) {
          .trust {
            padding: 32px 0 24px;
          }
          .title {
            margin-bottom: 16px;
          }
          .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .item {
            padding: 20px 8px;
          }
          .item:nth-child(odd)::before {
            display: none;
          }
          .item:nth-child(n + 3) {
            border-top: 1px solid rgba(255, 255, 255, 0.16);
          }
          .label {
            font-size: 0.875rem;
          }
          .marquee {
            margin-top: 16px;
          }
        }

        /* Motion off ya JS off ho to seedha final numbers */
        @media (prefers-reduced-motion: reduce), (scripting: none) {
          .item,
          .item + .item::before {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .reel {
            transform: translateY(calc(var(--pos) * -1.1em));
            transition: none;
          }
          .track {
            width: auto;
            animation: none;
          }
          .produce {
            flex-wrap: wrap;
            justify-content: center;
          }
          .produce[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}