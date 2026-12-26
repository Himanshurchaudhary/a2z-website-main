"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 2800;
const TITLE = "How to Order";

const steps = [
  { icon: "inquiry", title: "Inquiry", text: "Send us your product and quantity requirement." },
  { icon: "quotation", title: "Quotation", text: "We share pricing, terms and sample options." },
  { icon: "order", title: "Order", text: "Confirm the order and agree on payment terms." },
  { icon: "delivery", title: "Delivery", text: "We manage shipping and documents until delivery." },
];

const icons = {
  inquiry: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 6h24v17H15l-7 5v-5H4z" />
      <circle className="type" cx="10" cy="14.5" r="1.2" />
      <circle className="type" cx="16" cy="14.5" r="1.2" />
      <circle className="type" cx="22" cy="14.5" r="1.2" />
    </svg>
  ),
  quotation: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 3h13l5 5v21H7zM20 3v5h5" />
      <path className="write w1" pathLength="1" d="M11 13h10" />
      <path className="write w2" pathLength="1" d="M11 18h10" />
      <path className="write w3" pathLength="1" d="M11 23h6" />
    </svg>
  ),
  order: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M11 6H6v23h20V6h-5M11 3h10v6H11z" />
      <path className="write w1" pathLength="1" d="M11 19l4 4 7-8" />
    </svg>
  ),
  delivery: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g className="parcel">
        <path d="M5 10l11-6 11 6v13l-11 6-11-6z" />
        <path d="M5 10l11 6 11-6M16 16v13" />
      </g>
    </svg>
  ),
};

export default function HowToOrder() {
  const flowRef = useRef(null);
  const headRef = useRef(null);
  const [headIn, setHeadIn] = useState(false);
  const [inView, setInView] = useState(false);
  const [entered, setEntered] = useState(false);
  const [trip, setTrip] = useState({ active: 0, prev: 0 });
  const [moving, setMoving] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [manual, setManual] = useState(false);
  const [reduced, setReduced] = useState(false);

  const { active, prev } = trip;
  const progress = active / (steps.length - 1);
  const playing = inView && !hovered && !manual && !reduced;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(flowRef.current);

    const headObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeadIn(true);
          headObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    headObserver.observe(headRef.current);

    return () => {
      observer.disconnect();
      headObserver.disconnect();
    };
  }, []);

  // Auto play: ek step ke baad agla step
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setTrip({ active: (active + 1) % steps.length, prev: active }),
      DURATION
    );
    return () => clearTimeout(timer);
  }, [playing, active]);

  // Truck chalte waqt wheels ghoomte hain
  useEffect(() => {
    if (active === prev) return;
    setMoving(true);
    const timer = setTimeout(() => setMoving(false), 900);
    return () => clearTimeout(timer);
  }, [active, prev]);

  const select = (i) => {
    setManual(true);
    setTrip((t) => (t.active === i ? t : { active: i, prev: t.active }));
  };

  const truckClass = [
    "runner",
    moving ? "moving" : "",
    moving && active < prev ? "back" : "",
  ].join(" ");

  return (
    <section className="how">
      <div className="wrap">
        <header ref={headRef} className={headIn ? "head in" : "head"}>
          <p className="tag">Process</p>
          <h2 aria-label={TITLE}>
            {Array.from(TITLE).map((ch, i) => (
              <span key={i} className="ch" aria-hidden="true" style={{ "--i": i }}>
                <span>{ch === " " ? "\u00a0" : ch}</span>
              </span>
            ))}
            <svg className="swoosh" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 4 Q150 30 300 4 Q150 46 0 4Z" />
            </svg>
          </h2>
          <p className="lead">A simple path from first enquiry to delivery.</p>
        </header>

        <div
          ref={flowRef}
          className={entered ? "flow in" : "flow"}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div className="road" aria-hidden="true">
            <div className="lane">
              <span className="dashes" />
            </div>
            <div className="fill" style={{ transform: `scaleX(${entered ? progress : 0})` }} />

            {steps.map((step, i) => (
              <span
                key={step.title}
                className={`marker${entered && i <= active ? " on" : ""}${i === active ? " current" : ""}`}
                style={{ left: `${12.5 + i * 25}%` }}
              >
                {i + 1}
              </span>
            ))}

            <div
              className={truckClass}
              style={{ transform: `translateX(${entered ? progress * 100 : -20}%)` }}
            >
              <span className="speed">
                <i />
                <i />
                <i />
              </span>
              <svg className="truck" viewBox="0 0 72 44">
                <g className="body">
                <rect x="2" y="5" width="42" height="29" rx="3" fill="#057c94" />
                <text className="logo" x="23" y="25" textAnchor="middle">A2Z</text>
                <path d="M46 13h13l11 12v9H46z" fill="#ffc928" />
                <path d="M50 17h8l7 8H50z" fill="#fff" />
                </g>
                {[13, 32, 59].map((x) => (
                  <g key={x} className="wheel">
                    <circle cx={x} cy="36" r="6" fill="#0b2a3c" />
                    <path d={`M${x - 3} 36h6M${x} 33v6`} stroke="#fff" strokeWidth="1.5" />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} style={{ "--d": `${0.15 + i * 0.15}s` }}>
                <button
                  type="button"
                  className={i === active ? "card active" : "card"}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => select(i)}
                >
                  <span className="num" aria-hidden="true">{i + 1}</span>
                  <span className="disc">{icons[step.icon]}</span>
                  <span className="title">{step.title}</span>
                  <span className="text">{step.text}</span>
                  {i === active && playing && (
                    <span className="timer" style={{ animationDuration: `${DURATION}ms` }} />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <style jsx>{`
        .how {
          --teal: #0398b3;
          --deep: #057c94;
          --yellow: #ffc928;
          --navy: #0b2a3c;
          background: #fff;
          padding: 80px 0;
          overflow: hidden;
        }
        .wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .head {
          text-align: center;
          margin-bottom: 40px;
        }
        .tag {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 12px;
          color: var(--deep);
          font-weight: 700;
        }
        .tag::before,
        .tag::after {
          content: "";
          width: 36px;
          height: 3px;
          border-radius: 3px;
          background: var(--yellow);
        }
        h2 {
          position: relative;
          display: inline-block;
          margin: 0 0 30px;
          color: var(--navy);
          font-size: clamp(2.5rem, 7vw, 4.6rem);
          font-weight: 800;
          line-height: 1.15;
          white-space: nowrap;
        }
        .ch,
        .ch span {
          display: inline-block;
        }
        .ch {
          opacity: 0;
        }
        .head.in .ch {
          animation: hto-letter 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.5) calc(var(--i) * 55ms) both;
        }
        .head.in .ch span {
          animation: hto-wave 5s ease-in-out calc(1.6s + var(--i) * 70ms) infinite;
        }
        .swoosh {
          position: absolute;
          left: 0;
          bottom: -20px;
          width: 100%;
          height: 26px;
          fill: var(--yellow);
          clip-path: inset(0 100% 0 0);
        }
        .head.in .swoosh {
          animation: hto-wipe 0.8s ease-out 0.85s forwards;
        }
        .lead {
          margin: 0;
          color: #4a5b66;
          font-size: 1.1rem;
          opacity: 0;
        }
        .head.in .lead {
          animation: hto-rise 0.6s ease-out 1.1s both;
        }
        .head {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Road + truck */
        .road {
          position: relative;
          height: 128px;
        }
        .lane,
        .fill {
          position: absolute;
          top: 63px;
          left: 12.5%;
          width: 75%;
          height: 8px;
          border-radius: 8px;
        }
        .lane {
          overflow: hidden;
          background: #e8f7fa;
        }
        .dashes {
          position: absolute;
          top: 2.5px;
          left: -24px;
          width: calc(100% + 24px);
          height: 2px;
          background: repeating-linear-gradient(90deg, var(--teal) 0 10px, transparent 10px 24px);
          animation: hto-flow 1s linear infinite;
        }
        .fill {
          background: var(--yellow);
          transform-origin: left;
          transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .marker {
          position: absolute;
          top: 84px;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          margin-left: -19px;
          border: 2px solid #bfe5ec;
          border-radius: 50%;
          background: #fff;
          color: var(--deep);
          font-weight: 700;
          transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
        }
        .marker.on {
          background: var(--yellow);
          border-color: var(--yellow);
          color: var(--navy);
          transform: scale(1.12);
          transition-delay: 0.6s;
        }
        .runner {
          position: absolute;
          top: 0;
          left: 12.5%;
          width: 75%;
          opacity: 0;
          transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease;
        }
        .in .runner {
          opacity: 1;
        }
        .truck {
          display: block;
          width: 108px;
          height: 66px;
          margin-left: -54px;
          transition: transform 0.2s ease;
        }
        .logo {
          fill: #fff;
          font-size: 13px;
          font-weight: 800;
          transform-origin: 23px 22px;
        }
        .back .truck,
        .back .logo {
          transform: scaleX(-1);
        }
        .wheel {
          transform-box: fill-box;
          transform-origin: center;
        }
        .moving .wheel {
          animation: hto-spin 0.45s linear infinite;
        }

        .marker.current::after {
          content: "";
          position: absolute;
          inset: -2px;
          border: 2px solid var(--yellow);
          border-radius: 50%;
          animation: hto-ring 1.4s ease-out infinite;
        }
        .in .body {
          animation: hto-bob 0.45s ease-in-out infinite alternate;
        }
        .speed {
          position: absolute;
          top: 18px;
          left: -86px;
          width: 28px;
          height: 30px;
          opacity: 0;
        }
        .speed i {
          position: absolute;
          right: 0;
          width: 26px;
          height: 3px;
          border-radius: 3px;
          background: var(--teal);
        }
        .speed i:nth-child(2) {
          top: 12px;
          width: 16px;
        }
        .speed i:nth-child(3) {
          top: 24px;
          width: 21px;
        }
        .moving .speed {
          opacity: 1;
        }
        .back .speed {
          left: 58px;
          transform: scaleX(-1);
        }
        .moving .speed i {
          animation: hto-speed 0.35s linear infinite;
        }

        /* Cards */
        .steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          list-style: none;
          margin: 0;
          padding: 10px 0 0;
        }
        li {
          padding: 0 10px;
          opacity: 0;
        }
        .in li {
          animation: hto-rise 0.55s ease-out var(--d) both;
        }
        .card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          height: 100%;
          overflow: hidden;
          padding: 30px 18px 32px;
          border: 1.5px solid #d5eef3;
          border-radius: 18px;
          background: #fff;
          color: var(--navy);
          font: inherit;
          text-align: center;
          cursor: pointer;
          transition: transform 0.35s ease, background-color 0.35s ease,
            border-color 0.35s ease, box-shadow 0.35s ease, color 0.35s ease;
        }
        .card:focus-visible {
          outline: 3px solid var(--yellow);
          outline-offset: 3px;
        }
        .card.active {
          border-color: var(--deep);
          background: var(--deep);
          color: #fff;
          box-shadow: 0 18px 34px rgba(5, 124, 148, 0.28);
          transform: translateY(-10px);
        }
        .card.active::before {
          content: "";
          position: absolute;
          top: -10%;
          bottom: -10%;
          left: 0;
          width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.24), transparent);
          transform: translateX(-140%) skewX(-20deg);
          animation: hto-shine 1.2s ease-out 0.25s both;
          pointer-events: none;
        }
        @media (hover: hover) {
          .card:not(.active):hover {
            border-color: var(--teal);
            box-shadow: 0 12px 24px rgba(3, 152, 179, 0.16);
            transform: translateY(-6px);
          }
        }
        .num {
          position: absolute;
          top: 6px;
          right: 14px;
          font-size: 3rem;
          font-weight: 800;
          color: rgba(3, 152, 179, 0.12);
        }
        .active .num {
          color: rgba(255, 255, 255, 0.16);
        }
        .disc {
          position: relative;
          display: grid;
          place-items: center;
          width: 72px;
          height: 72px;
          margin-bottom: 18px;
          border-radius: 50%;
          background: #e8f7fa;
          transition: background-color 0.35s ease;
        }
        .active .disc {
          background: var(--yellow);
        }
        .active .disc::after {
          content: "";
          position: absolute;
          inset: 0;
          border: 2px solid var(--yellow);
          border-radius: 50%;
          animation: hto-ring 1.4s ease-out infinite;
        }
        .disc :global(svg) {
          width: 38px;
          height: 38px;
          fill: none;
          stroke: var(--deep);
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .disc :global(.write) {
          stroke-dasharray: 1;
        }
        .active :global(.type) {
          animation: hto-type 0.9s ease-in-out infinite;
        }
        .active :global(.type:nth-of-type(2)) {
          animation-delay: 0.15s;
        }
        .active :global(.type:nth-of-type(3)) {
          animation-delay: 0.3s;
        }
        .active :global(.write) {
          animation: hto-draw 0.5s ease-out both;
        }
        .active :global(.w1) {
          animation-delay: 0.2s;
        }
        .active :global(.w2) {
          animation-delay: 0.45s;
        }
        .active :global(.w3) {
          animation-delay: 0.7s;
        }
        .active :global(.parcel) {
          animation: hto-drop 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
        }
        .title {
          margin-bottom: 8px;
          font-size: 1.2rem;
          font-weight: 700;
        }
        .text {
          font-size: 0.95rem;
          line-height: 1.6;
          opacity: 0.85;
        }
        .timer {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 5px;
          background: var(--yellow);
          transform-origin: left;
          animation: hto-timer linear both;
        }

        @keyframes hto-letter {
          from {
            opacity: 0;
            transform: translateY(-48px) rotate(-14deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotate(0);
          }
        }
        @keyframes hto-wave {
          0%,
          14%,
          100% {
            transform: translateY(0);
            color: var(--navy);
          }
          7% {
            transform: translateY(-10px);
            color: var(--teal);
          }
        }
        @keyframes hto-wipe {
          to {
            clip-path: inset(0 0 0 0);
          }
        }
        @keyframes hto-bob {
          to {
            transform: translateY(1px);
          }
        }
        @keyframes hto-speed {
          from {
            opacity: 1;
            transform: translateX(8px);
          }
          to {
            opacity: 0;
            transform: translateX(-14px);
          }
        }
        @keyframes hto-shine {
          to {
            transform: translateX(360%) skewX(-20deg);
          }
        }
        @keyframes hto-flow {
          to {
            transform: translateX(24px);
          }
        }
        @keyframes hto-spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes hto-rise {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes hto-ring {
          from {
            opacity: 0.9;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(1.45);
          }
        }
        @keyframes hto-type {
          50% {
            transform: translateY(-3px);
          }
        }
        @keyframes hto-draw {
          from {
            stroke-dashoffset: 1;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes hto-drop {
          from {
            opacity: 0;
            transform: translateY(-14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes hto-timer {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        /* Mobile: cards ek ke neeche ek */
        @media (max-width: 760px) {
          .how {
            padding: 60px 0;
          }
          .road {
            display: none;
          }
          .steps {
            grid-template-columns: 1fr;
            gap: 14px;
            padding: 0;
          }
          li {
            padding: 0;
          }
          .card {
            display: grid;
            grid-template-columns: 60px 1fr;
            column-gap: 16px;
            align-content: center;
            padding: 20px 18px;
            text-align: left;
          }
          .card.active {
            transform: none;
          }
          .disc {
            grid-row: span 2;
            width: 60px;
            height: 60px;
            margin: 0;
          }
          .title {
            margin-bottom: 4px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          li,
          .ch,
          .lead {
            opacity: 1;
          }
          .swoosh {
            clip-path: none;
          }
          .head.in .ch,
          .head.in .ch span,
          .head.in .swoosh,
          .head.in .lead,
          .in .body,
          .marker.current::after,
          .card.active::before {
            animation: none !important;
          }
          .in li,
          .dashes,
          .moving .wheel,
          .active .disc::after,
          .disc :global(*) {
            animation: none !important;
          }
          .runner,
          .fill,
          .card,
          .marker {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}