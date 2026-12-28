"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

// Yahan Ands Cloud ka asli website link daalo
const DEVELOPER_URL = "https://www.andscloud.com/";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/how-to-order", label: "How to Order" },
  { href: "/contact", label: "Contact" },
  { href: "/gallery", label: "Gallery" },
];

// Ek lehar 240px chaudi hai, pattern se poori width mein repeat hoti hai
const WAVE = "M0 14C30 2 90 2 120 14S210 26 240 14V60H0Z";
const waves = [
  { name: "back", color: "#0398b3" },
  { name: "mid", color: "#04758c" },
  { name: "front", color: "#043f4c" },
];

// Ship par rakhe containers: [x, y, color]
const containers = [
  [62, 50, "#ffc928"],
  [92, 50, "#00acce"],
  [122, 50, "#e8f6f9"],
  [152, 50, "#ffc928"],
  [182, 50, "#0398b3"],
  [77, 33, "#0398b3"],
  [107, 33, "#ffc928"],
  [137, 33, "#00acce"],
  [167, 33, "#e8f6f9"],
];

function useInView(threshold) {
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
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const CRANE_STEPS = ["travel", "hook", "lift", "set"];
const paints = ["#0398b3", "#e8f6f9", "#00acce", "#04758c"];

/* Container yard: containers utar kar naam banate hain, phir crane kaam karti rehti hai */
function ContainerYard({ name }) {
  const [ref, inView] = useInView(0.6);
  const [crane, setCrane] = useState({ col: 0, step: 0 });
  const [first = "", second = ""] = name.toUpperCase().split(" ");
  const top = first.split("");
  const bottom = second.split("");
  const topCount = top.length;

  useEffect(() => {
    if (!inView || !topCount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let loop;
    // pehle saare container utar jaayein, phir crane chalu ho
    const start = setTimeout(() => {
      loop = setInterval(() => {
        setCrane(({ col, step }) =>
          step === CRANE_STEPS.length - 1
            ? { col: (col + 1) % topCount, step: 0 }
            : { col, step: step + 1 }
        );
      }, 800);
    }, 2400);

    return () => {
      clearTimeout(start);
      clearInterval(loop);
    };
  }, [inView, topCount]);

  return (
    <div
      ref={ref}
      className={`yard ${inView ? "in" : ""} ${CRANE_STEPS[crane.step]}`}
      style={{
        "--n": Math.max(bottom.length, topCount, 1),
        "--top": topCount,
        "--col": crane.col,
      }}
      role="img"
      aria-label={name}
    >
      <div className="rail" />

      <div className="trolley">
        <span className="wheels" />
        <span className="cable" />
        <span className="spreader" />
      </div>

      <div className="row upper" aria-hidden="true">
        {top.map((letter, i) => (
          <div
            key={i}
            className={`slot ${i === crane.col ? "active" : ""}`}
          >
            <div
              className="box sunny"
              style={{ "--i": bottom.length + i }}
            >
              {letter}
            </div>
          </div>
        ))}
      </div>

      <div className="row" aria-hidden="true">
        {bottom.map((letter, i) => {
          const paint = paints[i % paints.length];
          return (
            <div key={i} className="slot">
              <div
                className="box"
                style={{
                  "--i": i,
                  "--paint": paint,
                  "--ink": paint === "#e8f6f9" ? "#04758c" : "#fff",
                }}
              >
                {letter}
              </div>
            </div>
          );
        })}
      </div>

      <div className="dock" />

      <style jsx>{`
        .yard {
          --gap: 5px;
          --w: min(
            108px,
            calc((100vw - 40px - (var(--n) - 1) * var(--gap)) / var(--n))
          );
          --h: calc(var(--w) * 0.66);
          --sky: calc(var(--h) + 24px);
          --len: calc(var(--sky) - 14px);
          position: relative;
          max-width: 1140px;
          margin: 0 auto;
          padding: var(--sky) 20px 0;
          overflow: hidden;
        }
        .rail {
          position: absolute;
          top: 0;
          right: 20px;
          left: 20px;
          height: 6px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.25);
        }

        /* Crane */
        .trolley {
          position: absolute;
          top: 0;
          left: 50%;
          z-index: 2;
          width: var(--w);
          margin-left: calc(var(--w) / -2);
          transform: translateX(
            calc(
              (var(--col) - (var(--top) - 1) / 2) * (var(--w) + var(--gap))
            )
          );
          transition: transform 0.75s ease-in-out;
          pointer-events: none;
        }
        .wheels,
        .cable,
        .spreader {
          position: absolute;
          left: 50%;
        }
        .wheels {
          top: 0;
          width: 30px;
          height: 12px;
          margin-left: -15px;
          border-radius: 3px;
          background: #ffc928;
        }
        .cable {
          top: 12px;
          width: 2px;
          height: var(--len);
          margin-left: -1px;
          background: #cfe9ef;
          transform: scaleY(0.2);
          transform-origin: top;
          transition: transform 0.75s ease-in-out;
        }
        .spreader {
          top: 10px;
          width: 64%;
          height: 5px;
          margin-left: -32%;
          border-radius: 3px;
          background: #ffc928;
          transform: translateY(calc(var(--len) * 0.2));
          transition: transform 0.75s ease-in-out;
        }
        .hook .cable,
        .set .cable {
          transform: scaleY(1);
        }
        .hook .spreader,
        .set .spreader {
          transform: translateY(var(--len));
        }
        .lift .cable {
          transform: scaleY(0.45);
        }
        .lift .spreader {
          transform: translateY(calc(var(--len) * 0.45));
        }

        /* Containers */
        .row {
          display: flex;
          justify-content: center;
          gap: var(--gap);
        }
        .upper {
          margin-bottom: 3px;
        }
        .slot {
          width: var(--w);
          transition: transform 0.75s ease-in-out;
        }
        .lift .slot.active {
          transform: translateY(calc(var(--len) * -0.55));
        }
        .box {
          --paint: #ffc928;
          --ink: #043f4c;
          position: relative;
          display: grid;
          place-items: center;
          height: var(--h);
          background: repeating-linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.12) 0 3px,
              transparent 3px 11px
            ),
            var(--paint);
          box-shadow: inset 0 4px 0 rgba(0, 0, 0, 0.18),
            inset 0 -4px 0 rgba(0, 0, 0, 0.18),
            inset 3px 0 0 rgba(0, 0, 0, 0.14),
            inset -3px 0 0 rgba(0, 0, 0, 0.14);
          color: var(--ink);
          font-size: calc(var(--h) * 0.62);
          font-weight: 900;
          line-height: 1;
          opacity: 0;
          transition: filter 0.3s;
        }
        .box:hover {
          filter: brightness(1.12);
        }
        /* utarte waqt ki rassi, baad mein upar chali jati hai */
        .box::before {
          content: "";
          position: absolute;
          bottom: 100%;
          left: 50%;
          width: 2px;
          height: 260px;
          background: rgba(207, 233, 239, 0.6);
          transform: scaleY(0);
          transform-origin: top;
        }
        .in .box {
          animation: drop 0.9s cubic-bezier(0.3, 1.2, 0.5, 1)
            calc(var(--i) * 130ms) both;
        }
        .in .box::before {
          animation: reel 1.3s ease calc(var(--i) * 130ms) both;
        }
        @keyframes drop {
          from {
            opacity: 0;
            transform: translateY(-220px);
          }
          15% {
            opacity: 1;
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes reel {
          0%,
          65% {
            transform: scaleY(1);
          }
          100% {
            transform: scaleY(0);
          }
        }

        .dock {
          height: 10px;
          margin-bottom: 26px;
          background: repeating-linear-gradient(
            45deg,
            #ffc928 0 10px,
            #062f3a 10px 20px
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .box {
            opacity: 1;
          }
          .in .box,
          .in .box::before {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default function Footer() {
  const [gridRef, gridIn] = useInView(0.15);
  const [uaeTime, setUaeTime] = useState("");

  // UAE ka live time: buyer ko pata rahe ki abhi office mein kya baja hai
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Dubai",
    });
    const tick = () => setUaeTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  const phoneHref = siteConfig.phone.split(/[/,|]/)[0].replace(/[^+\d]/g, "");

  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      {/* Samundar, lehrein aur chalta hua cargo ship */}
      <div className="sea" aria-hidden="true">
        {waves.map((wave) => (
          <svg key={wave.name} className={`wave ${wave.name}`} height="60">
            <defs>
              <pattern
                id={`footer-wave-${wave.name}`}
                width="240"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path d={WAVE} fill={wave.color} />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="60"
              fill={`url(#footer-wave-${wave.name})`}
            />
          </svg>
        ))}

        <div className="ship">
          <svg viewBox="0 0 240 100">
            {/* bridge aur chimney */}
            <rect x="24" y="14" width="12" height="16" fill="#ffc928" />
            <rect x="24" y="12" width="12" height="5" fill="#043f4c" />
            <rect x="18" y="28" width="36" height="40" rx="2" fill="#e8f6f9" />
            <path
              d="M23 36h7M34 36h7M45 36h5M23 46h7M34 46h7M45 46h5"
              stroke="#04758c"
              strokeWidth="4"
            />
            {containers.map(([x, y, color]) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="28" height="16" fill={color} />
                <path
                  d={`M${x + 7} ${y + 3}v10M${x + 14} ${y + 3}v10M${x + 21} ${
                    y + 3
                  }v10`}
                  stroke="#043f4c"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
              </g>
            ))}
            {/* hull */}
            <path d="M6 66H236L214 96H24Z" fill="#062f3a" />
            <path d="M10 72H232" stroke="#ffc928" strokeWidth="3" />
          </svg>
        </div>
      </div>

      <div ref={gridRef} className={`footer-grid ${gridIn ? "in" : ""}`}>
        <div className="col">
          <div className="logo-box">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.legalName}
              width={150}
              height={100}
              style={{ height: "60px", width: "auto" }}
            />
          </div>
          <p className="about-text">{siteConfig.description}</p>

          <p className="clock">
            <span className="dot" />
            UAE time now
            <strong>{uaeTime || "--:--"}</strong>
          </p>
        </div>

        <nav className="col" aria-label="Footer">
          <h4>Quick Links</h4>
          <ul className="links">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="text">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col">
          <h4>Contact</h4>
          <address>
            <span className="label">Office</span>
            <p>{siteConfig.address}</p>

            <span className="label">Phone</span>
            <p>
              <a href={`tel:${phoneHref}`}>{siteConfig.phone}</a>
            </p>

            <span className="label">Email</span>
            <p>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
          </address>
        </div>
      </div>

      <ContainerYard name={siteConfig.legalName} />

      <div className="bottom">
        <button
          type="button"
          className="top"
          onClick={toTop}
          aria-label="Back to top"
        >
          ↑
        </button>
        <div className="copyright">
          © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights
          reserved. · <Link href="/privacy-policy">Privacy Policy</Link> ·{" "}
          <Link href="/terms">Terms of Use</Link>
          <div className="credit">
            Designed &amp; Developed by{" "}
            <a href={DEVELOPER_URL} target="_blank" rel="noopener">
              Ands Cloud
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          --sea: #043f4c;
          --sun: #ffc928;
          background: var(--sea);
          color: #cfe9ef;
        }

        /* ---- Samundar ---- */
        .sea {
          position: relative;
          height: 130px;
          overflow: hidden;
          background: #fff;
        }
        .wave {
          position: absolute;
          left: 0;
          width: calc(100% + 240px);
          animation: drift linear infinite;
        }
        .wave.back {
          bottom: -8px;
          opacity: 0.6;
          animation-duration: 11s;
        }
        .wave.mid {
          bottom: -22px;
          z-index: 2;
          animation-duration: 7s;
          animation-direction: reverse;
        }
        .wave.front {
          bottom: -34px;
          z-index: 3;
          animation-duration: 5s;
        }
        @keyframes drift {
          to {
            transform: translateX(-240px);
          }
        }
        .ship {
          position: absolute;
          bottom: 16px;
          left: 0;
          z-index: 1;
          width: 230px;
          animation: sail 40s linear infinite;
          animation-delay: -16s;
        }
        .ship svg {
          display: block;
          width: 100%;
          animation: bob 3s ease-in-out infinite alternate;
        }
        @keyframes sail {
          from {
            transform: translateX(-240px);
          }
          to {
            transform: translateX(100vw);
          }
        }
        @keyframes bob {
          from {
            transform: translateY(0) rotate(-0.8deg);
          }
          to {
            transform: translateY(4px) rotate(0.8deg);
          }
        }

        /* ---- Columns ---- */
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr;
          gap: 48px;
          max-width: 1140px;
          margin: 0 auto;
          padding: 44px 20px 36px;
        }
        .col {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease,
            transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .col:nth-child(2) {
          transition-delay: 0.12s;
        }
        .col:nth-child(3) {
          transition-delay: 0.24s;
        }
        .in .col {
          opacity: 1;
          transform: none;
        }
        .logo-box {
          display: inline-block;
          margin-bottom: 18px;
          padding: 10px 18px;
          border-radius: 18px;
          background: #fff;
        }
        .about-text {
          max-width: 40ch;
          margin: 0;
          font-size: 0.97rem;
          line-height: 1.7;
          color: #b9dde6;
        }
        .clock {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 22px 0 0;
          padding: 10px 18px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          font-size: 0.9rem;
        }
        .clock strong {
          color: var(--sun);
          font-variant-numeric: tabular-nums;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #25d366;
          animation: blink 2s ease-out infinite;
        }
        @keyframes blink {
          from {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
          }
          to {
            box-shadow: 0 0 0 10px rgba(37, 211, 102, 0);
          }
        }

        h4 {
          margin: 0 0 18px;
          color: #fff;
          font-size: 1.25rem;
          font-weight: 800;
        }
        ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        li {
          margin: 2px 0;
        }
        /* Link ke andar ke a tag ke liye :global zaroori hai */
        .links :global(a) {
          display: inline-flex;
          align-items: center;
          padding: 7px 0;
          color: #cfe9ef;
          text-decoration: none;
          transition: color 0.3s;
        }
        .arrow {
          width: 0;
          overflow: hidden;
          color: var(--sun);
          opacity: 0;
          transition: width 0.35s ease, opacity 0.35s;
        }
        .links :global(a:hover),
        .links :global(a:focus-visible) {
          color: #fff;
        }
        .links :global(a:hover) .arrow,
        .links :global(a:focus-visible) .arrow {
          width: 26px;
          opacity: 1;
        }

        address {
          font-style: normal;
        }
        .label {
          display: block;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--sun);
        }
        address p {
          margin: 3px 0 16px;
          font-size: 0.97rem;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }
        address a {
          color: #fff;
          text-decoration: none;
          background: linear-gradient(var(--sun), var(--sun)) left bottom / 0 2px
            no-repeat;
          transition: background-size 0.35s ease;
        }
        address a:hover {
          background-size: 100% 2px;
        }

        /* ---- Neeche ki patti ---- */
        .bottom {
          display: flex;
          align-items: center;
          gap: 18px;
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px 28px;
        }
        .top {
          flex: none;
          width: 46px;
          height: 46px;
          border: 0;
          border-radius: 50%;
          background: var(--sun);
          color: var(--sea);
          font-size: 1.3rem;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.25s;
        }
        .top:hover {
          transform: translateY(-5px);
        }
        .copyright {
          font-size: 0.9rem;
          line-height: 1.7;
          color: #b9dde6;
        }
        .copyright :global(a) {
          color: #fff;
        }
        .copyright :global(a:hover) {
          color: var(--sun);
        }
        .copyright .credit a {
          color: var(--sun);
          font-weight: 700;
        }
        .copyright .credit a:hover {
          text-decoration: underline;
        }

        @media (max-width: 800px) {
          .sea {
            height: 100px;
          }
          .ship {
            width: 160px;
          }
          .footer-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 34px;
          }
          .bottom {
            /* floating WhatsApp button text ko na dhake */
            padding-bottom: 100px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wave,
          .ship svg,
          .dot {
            animation: none;
          }
          .ship {
            animation: none;
            transform: translateX(55vw);
          }
          .col {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .arrow,
          .top {
            transition: none;
          }
        }
      `}</style>
    </footer>
  );
}