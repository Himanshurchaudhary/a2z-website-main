"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

// Images public/images/ mein rakhein. Har image ka apna title aur text hai.
// Slide 2-4 ka text sample hai, apni actual services ke hisaab se badlein.
// focus: mobile crop mein image ka kaunsa hissa dikhe, jaise "70% center"
const slides = [
  { image: "/images/hero1.webp", label: "Sourcing", focus: "center",
    title: siteConfig.tagline, text: siteConfig.description },
  { image: "/images/hero2.webp", label: "Export & Import", focus: "center",
    title: "Trade without borders", text: "We handle export and import paperwork, so your goods keep moving." },
  { image: "/images/hero3.webp", label: "Logistics", focus: "center",
    title: "Cargo in safe hands", text: "Freight planned around your timeline, from port to warehouse." },
  { image: "/images/hero4.webp", label: "Delivery", focus: "center",
    title: "From our hands to yours", text: "Clear updates from dispatch until your order arrives." },
];

const SLIDE_SECONDS = 6.5; // har slide kitni der rahe
const CHAR_STEP = 0.035; // letters ke beech ka gap

export default function HeroSection() {
  const [{ active, prev, dir }, setSlide] = useState({ active: 0, prev: null, dir: 1 });
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);

  const go = (next) => {
    const i = (next + slides.length) % slides.length;
    if (i !== active) setSlide({ active: i, prev: active, dir: next > active ? 1 : -1 });
  };

  // desktop par mouse ke saath image halki si move karti hai
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  const onTouchStart = (e) => {
    touch.current = [e.touches[0].clientX, e.touches[0].clientY];
  };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current[0];
    const dy = e.changedTouches[0].clientY - touch.current[1];
    // sirf horizontal swipe par slide badle, scroll par nahi
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      className={paused ? "hero paused" : "hero"}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onPointerMove={onPointerMove}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={prev === null ? "slides" : dir > 0 ? "slides moved" : "slides moved back"} aria-hidden="true">
        {slides.map((s, i) => (
          <div key={s.image} className={`slide ${i === active ? "on" : ""} ${i === prev ? "off" : ""}`}>
            <Image
              src={s.image}
              alt=""
              fill
              sizes="(max-width: 700px) 160vw, 100vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              style={{ objectFit: "cover", objectPosition: s.focus }}
            />
          </div>
        ))}
        {prev !== null && <span key={`edge-${active}`} className="edge" />}
      </div>
      <div className="shade" aria-hidden="true" />

      {/* animated shipping route */}
      <svg className="map" viewBox="0 0 600 260" fill="none" aria-hidden="true">
        <path className="sea" d="M30 220C150 40 330 20 420 120S540 130 575 45" />
        <path className="cargo" pathLength="100" d="M30 220C150 40 330 20 420 120S540 130 575 45" />
        <circle className="port" cx="30" cy="220" r="6" />
        <circle className="port" cx="575" cy="45" r="6" />
      </svg>

      <div className="wrap content">
        <p className="company">{siteConfig.legalName}</p>
        <h1 className="sr">{siteConfig.tagline}</h1>

        {/* Saare text ek hi grid cell mein, taaki slide badalne par buttons na hilein */}
        <div className="copies">
          {slides.map((s, i) => {
            const step = Math.min(CHAR_STEP, 1.1 / s.title.length);
            const end = 0.45 + s.title.length * step;
            const text = s.text.split(" ");
            const gap = Math.min(0.03, 0.8 / text.length);
            let n = 0;
            return (
              <div key={s.image} className={`copy${i === active ? " show" : ""}${i === prev ? " leave" : ""}`}>
                <h2 className="title" aria-label={s.title}>
                  {s.title.split(" ").map((word, wi) => (
                    <Fragment key={wi}>
                      <span className="word" aria-hidden="true">
                        {[...word].map((ch, ci) => {
                          const k = n++;
                          return (
                            <span
                              key={ci}
                              className="char"
                              style={{ animationDelay: `${(0.45 + k * step).toFixed(2)}s, ${(end + 0.8 + k * 0.045).toFixed(2)}s` }}
                            >
                              {ch}
                            </span>
                          );
                        })}
                      </span>{" "}
                    </Fragment>
                  ))}
                </h2>
                <span className="rule" aria-hidden="true" />
                <p className="text">
                  {text.map((w, wi) => (
                    <Fragment key={wi}>
                      <span className="w" style={{ animationDelay: `${(end * 0.7 + wi * gap).toFixed(2)}s` }}>{w}</span>{" "}
                    </Fragment>
                  ))}
                </p>
              </div>
            );
          })}
        </div>

        <div className="actions">
          <Link
            href="/products"
            className="btn-solid"
            style={{ animationDelay: "1.2s, 2.2s, 2.2s" }}
          >
            View Products
          </Link>
          <Link
            href="/contact"
            className="btn-line"
            style={{ animationDelay: "1.32s, 2.6s, 2.6s" }}
          >
            Get a Quote
          </Link>
        </div>
      </div>

      <div className="wrap rail">
        <div className="route">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className={`tab${i === active ? " current" : ""}${i < active ? " done" : ""}`}
              onClick={() => go(i)}
              aria-current={i === active}
              aria-label={`Slide ${i + 1}: ${s.label}`}
            >
              <span className="track">
                {i === active && (
                  <span
                    className="bar"
                    style={{ animationDuration: `${SLIDE_SECONDS}s`, animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={() => go(active + 1)}
                  />
                )}
              </span>
              <span className="label">{s.label}</span>
            </button>
          ))}
        </div>
        <div className="controls">
          <button type="button" className="ctrl arrow" onClick={() => go(active - 1)} aria-label="Previous slide">‹</button>
          <button
            type="button"
            className="ctrl pause"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slides" : "Pause slides"}
          >
            {paused ? "►" : "❚❚"}
          </button>
          <button type="button" className="ctrl arrow" onClick={() => go(active + 1)} aria-label="Next slide">›</button>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-height: clamp(560px, 92vh, 820px);
          min-height: clamp(560px, 92svh, 820px);
          overflow: hidden;
          background: var(--navy);
          color: #fff;
          touch-action: pan-y;
        }
        .slides, .slide, .shade { position: absolute; inset: 0; }
        .slides {
          z-index: 0;
          inset: -14px;
          translate: calc(var(--px, 0) * -24px) calc(var(--py, 0) * -16px);
          transition: translate 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .slide { overflow: hidden; opacity: 0; }
        .off { opacity: 1; z-index: 1; }
        .on { opacity: 1; z-index: 2; }
        .moved .on { animation: wipeNext 1.2s cubic-bezier(0.77, 0, 0.18, 1) both; }
        .moved.back .on { animation-name: wipePrev; }
        .moved .off { animation: push 1.2s cubic-bezier(0.77, 0, 0.18, 1) both; }
        .back .off { --push: 6%; }
        .moved .on :global(img) {
          animation:
            zoom 7.5s cubic-bezier(0.2, 0.6, 0.35, 1) both,
            drift 1.4s cubic-bezier(0.77, 0, 0.18, 1) both;
        }
        .back .on { --from: -8%; }
        .edge {
          position: absolute;
          inset: 0;
          z-index: 3;
          border-left: 3px solid var(--primary);
          pointer-events: none;
          animation: edgeNext 1.2s cubic-bezier(0.77, 0, 0.18, 1) both;
        }
        .back .edge { border-left: 0; border-right: 3px solid var(--primary); animation-name: edgePrev; }
        .on :global(img), .off :global(img) { animation: zoom 7.5s cubic-bezier(0.2, 0.6, 0.35, 1) both; }
        .shade {
          z-index: 1;
          background:
            linear-gradient(90deg, rgba(4, 36, 45, 0.6), rgba(4, 36, 45, 0.22) 48%, transparent 75%),
            linear-gradient(0deg, rgba(4, 36, 45, 0.62), transparent 45%);
        }

        .map {
          position: absolute;
          z-index: 1;
          top: 9%;
          right: 4%;
          width: min(50%, 600px);
          overflow: visible;
          pointer-events: none;
        }
        .sea { stroke: rgba(255, 255, 255, 0.65); stroke-width: 2; stroke-dasharray: 4 10; animation: march 1.1s linear infinite; }
        .cargo {
          stroke: var(--primary);
          stroke-width: 5;
          stroke-linecap: round;
          stroke-dasharray: 8 100;
          filter: drop-shadow(0 0 6px var(--primary));
          animation: travel 4s linear infinite;
        }
        .port { fill: var(--primary); transform-box: fill-box; transform-origin: center; animation: port 1.8s ease-in-out infinite; }
        .paused .map * { animation-play-state: paused; }

        .wrap {
          position: relative;
          z-index: 2;
          box-sizing: border-box;
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          padding-left: 20px;
          padding-right: 20px;
        }
        .content { padding-top: 80px; padding-bottom: 48px; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6); }
        .rail { text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7); }

        .company {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 20px;
          font-weight: 600;
          animation: textIn 0.9s ease both;
          animation-delay: 0.1s;
        }
        .company::before {
          content: "";
          flex-shrink: 0;
          width: 32px;
          height: 2px;
          background: var(--primary);
          transform-origin: left center;
          animation: ruleIn 0.9s cubic-bezier(0.6, 0, 0.2, 1) both;
          animation-delay: 0.1s;
        }

        .sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
        .copies { display: grid; grid-template-columns: minmax(0, 1fr); }
        .copy { grid-area: 1 / 1; align-self: end; visibility: hidden; }
        .show { visibility: visible; }
        .leave { visibility: visible; animation: leave 0.45s ease forwards; }
        .title {
          max-width: 16ch;
          margin: 0;
          perspective: 700px;
          font-size: clamp(2rem, 1.1rem + 4.6vw, 4.4rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }
        .word { display: inline-block; white-space: nowrap; }
        .char { display: inline-block; transform-origin: 50% 100%; }
        .show .char {
          animation:
            charIn 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both,
            glint 3s ease-in-out infinite;
        }
        .paused .show .char { animation-play-state: running, paused; }
        .rule {
          display: block;
          width: min(220px, 60%);
          height: 2px;
          margin-top: 18px;
          background: linear-gradient(90deg, var(--primary), rgba(2, 172, 203, 0));
          transform-origin: left center;
        }
        .show .rule { animation: ruleIn 1s cubic-bezier(0.6, 0, 0.2, 1) 0.8s both, ruleLive 2.4s ease-in-out 1.8s infinite; }
        .paused .show .rule { animation-play-state: running, paused; }
        .text {
          max-width: 540px;
          margin: 18px 0 0;
          font-size: clamp(1rem, 1.6vw, 1.15rem);
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.88);
        }
        .w { display: inline-block; }
        .show .w { animation: wordIn 0.7s ease both, wordGlow 4s ease-in-out infinite; }
        .paused .show .w { animation-play-state: running, paused; }

        .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
        .actions :global(a) {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          min-height: 52px;
          padding: 0 30px;
          border: 1px solid transparent;
          border-radius: 6px;
          font-weight: 700;
          transition: color 0.4s ease;
          animation: textIn 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }
        .actions :global(a)::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: #fff;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .actions { text-shadow: none; }
        .actions :global(.btn-solid) {
          background: var(--primary);
          color: var(--navy);
          animation: textIn 0.9s ease both, bob 3s ease-in-out infinite, ring 2.2s ease-out infinite;
        }
        .actions :global(.btn-line) {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(6px);
          animation: textIn 0.9s ease both, bob 3s ease-in-out infinite, glow 3s ease-in-out infinite;
        }
        .paused .actions :global(a), .actions :global(a:hover) { animation-play-state: running, paused, paused; }
        .actions :global(a:active) { scale: 0.96; }
        .actions :global(.btn-line) { border-color: rgba(255, 255, 255, 0.55); color: #fff; }
        .actions :global(.btn-solid)::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 40%;
          pointer-events: none;
          background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.65), transparent);
          transform: translateX(-120%);
          animation: shine 4.5s ease-in-out 2.2s infinite;
        }
        .paused .actions :global(.btn-solid)::after { animation-play-state: paused; }

        @media (hover: hover) {
          .actions :global(a:hover)::before { transform: scaleX(1); }
          .actions :global(.btn-line:hover) { color: var(--navy); border-color: #fff; }
        }

        .rail { display: flex; align-items: center; gap: 24px; padding-bottom: 24px; }
        .route { display: flex; flex: 1; min-width: 0; }
        .tab {
          position: relative;
          flex: 1;
          min-width: 0;
          min-height: 48px;
          padding: 18px 12px 0 0;
          border: 0;
          background: none;
          color: rgba(255, 255, 255, 0.65);
          font: inherit;
          font-size: 0.95rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: flex-grow 0.6s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.3s;
        }
        .current { color: #fff; }
        .track {
          position: absolute;
          top: 0;
          left: 0;
          right: 12px;
          height: 2px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.3);
        }
        .done .track { background: var(--primary); }
        .bar {
          position: absolute;
          inset: 0;
          background: var(--primary);
          transform-origin: left center;
          animation: progress 5s linear forwards;
        }
        .label {
          display: block;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          transition: opacity 0.3s;
        }
        .controls { display: flex; gap: 8px; }
        .ctrl {
          width: 44px;
          height: 44px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 6px;
          background: transparent;
          color: #fff;
          cursor: pointer;
          transition: background-color 0.25s, color 0.25s;
        }
        .arrow { font-size: 1.5rem; }
        button { -webkit-tap-highlight-color: transparent; }
        button:focus-visible, .actions :global(a:focus-visible) { outline: 3px solid #bfeef7; outline-offset: 3px; }

        @media (hover: hover) {
          .tab:hover { color: #fff; }
          .ctrl:hover { background: #fff; color: var(--navy); }
        }

        @keyframes wipeNext { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0); } }
        @keyframes wipePrev { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
        @keyframes drift { from { translate: var(--from, 8%) 0; } to { translate: 0 0; } }
        @keyframes push { to { translate: var(--push, -6%) 0; } }
        @keyframes edgeNext { from { transform: translateX(100%); } 85% { opacity: 1; } to { transform: translateX(0); opacity: 0; } }
        @keyframes edgePrev { from { transform: translateX(-100%); } 85% { opacity: 1; } to { transform: translateX(0); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%); } 30%, to { transform: translateX(270%); } }
        @keyframes march { to { stroke-dashoffset: -14; } }
        @keyframes travel { from { stroke-dashoffset: 8; } to { stroke-dashoffset: -100; } }
        @keyframes port { 50% { transform: scale(1.7); opacity: 0.55; } }
        @keyframes wordGlow { 0%, 50%, 72%, 100% { color: rgba(255, 255, 255, 0.92); } 61% { color: #8fe9fa; } }
        @keyframes ruleLive { 50% { scale: 1.45 1; } }
        @keyframes bob { 50% { translate: 0 -4px; } }
        @keyframes ring { 0% { box-shadow: 0 0 0 0 rgba(2, 172, 203, 0.75); } 70%, 100% { box-shadow: 0 0 0 14px rgba(2, 172, 203, 0); } }
        @keyframes glow { 50% { background-color: rgba(255, 255, 255, 0.24); border-color: #fff; } }
        @keyframes zoom { from { transform: scale(1.1); } to { transform: scale(1); } }
        @keyframes progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes ruleIn { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes charIn {
          from { opacity: 0; transform: translate3d(0, 0.45em, 0) rotateX(-80deg); }
          to { opacity: 1; transform: none; }
        }
        @keyframes glint {
          0%, 24%, 100% { color: #fff; translate: 0 0; scale: 1; }
          12% { color: var(--primary); translate: 0 -0.15em; scale: 1.1; }
        }
        @keyframes leave {
          from { opacity: 1; transform: none; visibility: visible; }
          to { opacity: 0; transform: translateY(-22px); visibility: hidden; }
        }
        @keyframes wordIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @keyframes textIn {
          from { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(6px); }
          to { opacity: 1; transform: none; filter: none; }
        }

        @media (max-width: 700px) {
          .shade { background: linear-gradient(0deg, rgba(4, 36, 45, 0.82), rgba(4, 36, 45, 0.5) 55%, transparent); }
          .content { padding-bottom: 32px; }
          .map { top: 24px; right: 5%; width: 90%; }
          .rail { gap: 12px; padding-bottom: 18px; }
          .arrow { display: none; }
          .tab { font-size: 0.85rem; }
          .current { flex-grow: 3.5; }
          .tab:not(.current) .label { opacity: 0; }
        }
        @media (max-width: 480px) {
          .actions { flex-direction: column; }
          .actions :global(a) { width: 100%; }
        }
        @media (max-height: 520px) and (orientation: landscape) {
          .hero { min-height: 100svh; }
          .title { font-size: 2rem; }
          .map { display: none; }
          .content { padding-top: 32px; padding-bottom: 20px; }
          .text { margin-top: 10px; }
          .actions { margin-top: 16px; }
          .actions { flex-direction: row; }
          .actions :global(a) { width: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
          .slide, .slide :global(img) { animation: none !important; }
          .slides { translate: none; }
          .edge, .actions :global(a)::after { display: none; }
          .company, .company::before, .show .char, .show .w, .show .rule,
          .actions :global(a) { animation: none !important; }
          .leave { visibility: hidden; animation: none; }
          .bar, .pause, .cargo { display: none; }
          .map * { animation: none; }
          .actions :global(a)::before, .tab, .label, .ctrl { transition: none; }
        }
      `}</style>
    </section>
  );
}