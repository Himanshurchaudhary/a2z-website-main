"use client";

import { useEffect, useRef, useState } from "react";

const reasons = [
  {
    icon: "quality",
    title: "Quality Assured",
    text: "Every shipment is checked before dispatch, so you receive exactly what you ordered.",
  },
  {
    icon: "global",
    title: "Global Reach",
    text: "We export to and import from several countries through trusted partners.",
  },
  {
    icon: "supply",
    title: "Reliable Supply",
    text: "Consistent volumes, clear timelines and on-time delivery.",
  },
];

const icons = {
  quality: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 4l10 4v7c0 6.5-4.2 11-10 13-5.8-2-10-6.5-10-13V8z" />
      <path className="check" pathLength="1" d="M11 16l3.5 3.5L21.5 12.5" />
    </svg>
  ),
  global: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="12" />
      <path d="M4 16h24" />
      <ellipse className="meridian" cx="16" cy="16" rx="5.5" ry="12" />
    </svg>
  ),
  supply: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g className="truck">
        <path d="M3 9h16v13H3zM19 13h6l4 5v4H19" />
        <circle className="wheel" cx="9" cy="23" r="2.5" />
        <circle className="wheel" cx="24" cy="23" r="2.5" />
      </g>
    </svg>
  ),
};

/* Hero wala dashed arc: shipment route */
const ARC = "M166.67 100 Q500 -20 833.33 100";

export default function WhyChooseUs() {
  const routeRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(routeRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="why">
      {/* Navbar wala yellow curve */}
      <svg className="swoosh" viewBox="0 0 1000 32" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 Q500 32 1000 0 Q500 56 0 0Z" />
      </svg>

      <div className="wrap">
        <header className="head">
          <p className="tag">Why choose us</p>
          <h2>Built on Trust and Quality</h2>
        </header>

        <div ref={routeRef} className={visible ? "route in" : "route"}>
          <div className="track" aria-hidden="true">
            <svg className="line dashed" viewBox="0 0 1000 140" preserveAspectRatio="none">
              <path d={ARC} />
            </svg>
            <svg className="line solid" viewBox="0 0 1000 140" preserveAspectRatio="none">
              <path d={ARC} />
            </svg>
            <span className="runner">
              <span className="dot" />
            </span>
          </div>

          <ul className="stops">
            {reasons.map((item, i) => (
              <li key={item.title} className="stop" style={{ "--d": `${0.15 + i * 0.7}s` }}>
                <div className="pop">
                  <div className="disc">{icons[item.icon]}</div>
                </div>
                <div className="copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .why {
          --teal: #0398b3;
          --deep: #057c94;
          --yellow: #ffc928;
          --navy: #0b2a3c;
          position: relative;
          overflow: hidden;
          background: #fff;
          padding: 84px 0 80px;
          color: var(--navy);
        }
        .swoosh {
          position: absolute;
          top: -1px;
          left: 0;
          width: 100%;
          height: 32px;
          fill: var(--yellow);
        }
        .wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .head {
          text-align: center;
          margin-bottom: 44px;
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
          margin: 0;
          color: var(--navy);
          font-size: clamp(1.8rem, 4vw, 2.7rem);
          line-height: 1.2;
        }

        /* Route */
        .route {
          position: relative;
        }
        .track {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 140px;
        }
        .line {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          fill: none;
        }
        .line path {
          vector-effect: non-scaling-stroke;
        }
        .dashed path {
          stroke: rgba(3, 152, 179, 0.45);
          stroke-width: 2;
          stroke-dasharray: 6 9;
        }
        .solid {
          clip-path: inset(-20px 83.333% -20px 0);
        }
        .solid path {
          stroke: var(--yellow);
          stroke-width: 4;
          stroke-linecap: round;
        }
        .in .solid {
          animation: wcu-reveal 1.4s linear 0.15s forwards;
        }
        .runner {
          position: absolute;
          top: 100px;
          left: 16.667%;
          width: 66.667%;
          opacity: 0;
        }
        .dot {
          position: absolute;
          top: -9px;
          left: -9px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--teal);
          box-shadow: 0 0 0 6px rgba(3, 152, 179, 0.2);
        }
        .in .runner {
          animation: wcu-run-x 3.5s linear 0.15s infinite;
        }
        .in .dot {
          animation: wcu-run-y 3.5s linear 0.15s infinite;
        }

        /* Stops */
        .stops {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .stop {
          position: relative;
          text-align: center;
          padding: 0 20px;
        }
        .pop {
          position: relative;
          z-index: 1;
          width: 72px;
          height: 72px;
          margin: 64px auto 24px;
          opacity: 0;
        }
        .stop:nth-child(2) .pop {
          margin-top: 4px;
        }
        .in .pop {
          animation: wcu-pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.5) var(--d) both;
        }
        .disc {
          position: relative;
          display: grid;
          place-items: center;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--yellow);
          transition: transform 0.25s ease, background-color 0.25s ease;
        }
        .disc::after {
          content: "";
          position: absolute;
          inset: -9px;
          border: 2px solid var(--yellow);
          border-radius: 50%;
          opacity: 0;
          transform: scale(0.8);
          transition: opacity 0.25s ease, transform 0.25s ease;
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
        .disc :global(.wheel) {
          fill: var(--yellow);
        }
        .disc :global(.check) {
          stroke-dasharray: 1;
        }
        .disc :global(.meridian) {
          transform-origin: 16px 16px;
        }
        .copy {
          opacity: 0;
        }
        .in .copy {
          animation: wcu-rise 0.45s ease-out var(--d) both;
        }
        h3 {
          margin: 0 0 8px;
          color: var(--navy);
          font-size: 1.3rem;
        }
        h3::after {
          content: "";
          display: block;
          width: 48px;
          height: 3px;
          margin: 8px auto 0;
          background: var(--yellow);
          transform: scaleX(0.35);
          transition: transform 0.25s ease;
        }
        .copy p {
          max-width: 300px;
          margin: 0 auto;
          color: #4a5b66;
          line-height: 1.65;
        }

        /* Hover */
        @media (hover: hover) {
          .stop:hover .disc {
            background: var(--deep);
            transform: translateY(-6px);
          }
          .stop:hover .disc::after {
            opacity: 1;
            transform: scale(1);
          }
          .stop:hover .disc :global(.wheel) {
            fill: var(--deep);
          }
          .stop:hover .disc :global(svg) {
            stroke: #fff;
          }
          .stop:hover .disc :global(.check) {
            animation: wcu-draw 0.55s ease-out;
          }
          .stop:hover .disc :global(.meridian) {
            animation: wcu-spin 1s linear;
          }
          .stop:hover .disc :global(.truck) {
            animation: wcu-drive 0.55s ease-out;
          }
          .stop:hover h3::after {
            transform: scaleX(1);
          }
        }

        @keyframes wcu-reveal {
          to {
            clip-path: inset(-20px 16.667% -20px 0);
          }
        }
        @keyframes wcu-run-x {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          40% {
            transform: translateX(100%);
            opacity: 1;
          }
          50%,
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        @keyframes wcu-run-y {
          0% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0.333, 0.667, 0.667, 1);
          }
          20% {
            transform: translateY(-60px);
            animation-timing-function: cubic-bezier(0.333, 0, 0.667, 0.333);
          }
          40%,
          100% {
            transform: translateY(0);
          }
        }
        @keyframes wcu-pop {
          from {
            opacity: 0;
            transform: scale(0.3);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes wcu-rise {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes wcu-draw {
          from {
            stroke-dashoffset: 1;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes wcu-spin {
          0%,
          50%,
          100% {
            transform: scaleX(1);
          }
          25%,
          75% {
            transform: scaleX(0.1);
          }
        }
        @keyframes wcu-drive {
          from {
            opacity: 0;
            transform: translateX(-12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Mobile: route vertical ho jata hai */
        @media (max-width: 760px) {
          .why {
            padding: 68px 0 56px;
          }
          .track {
            display: none;
          }
          .stops {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .stop {
            display: grid;
            grid-template-columns: 64px 1fr;
            gap: 20px;
            align-items: start;
            text-align: left;
            padding: 0;
          }
          .stop .pop,
          .stop:nth-child(2) .pop {
            width: 64px;
            height: 64px;
            margin: 0;
          }
          .stop:not(:last-child)::before {
            content: "";
            position: absolute;
            top: 64px;
            bottom: -36px;
            left: 31px;
            border-left: 2px dashed var(--yellow);
            transform: scaleY(0);
            transform-origin: top;
            transition: transform 0.7s linear var(--d);
          }
          .in .stop::before {
            transform: scaleY(1);
          }
          h3::after {
            margin-left: 0;
            transform-origin: left;
          }
          .copy p {
            margin: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pop,
          .copy {
            opacity: 1;
          }
          .in .pop,
          .in .copy,
          .disc :global(*) {
            animation: none !important;
          }
          .solid,
          .in .solid {
            clip-path: none;
            animation: none;
          }
          .runner {
            display: none;
          }
          .stop::before {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}