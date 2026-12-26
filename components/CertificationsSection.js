"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { certifications } from "@/lib/certifications";

// Company ke official registrations. Number ya date badalni ho to yahin badlo.
const companyDocuments = [
  {
    id: "trade-license",
    title: "Business License",
    issuer: "Sharjah Media City (Shams) Free Zone",
    numberLabel: "License No.",
    number: "2429837.01",
    startsOn: "2024-04-30", // ye line hatao to timeline bar nahi dikhega
    expiresOn: "2030-04-29",
    verifyUrl:
      "https://portal.shams.ae/web/mydocuments/dc/178245033765?d=TVRFd05EWTA=",
    note: "Licensed for wholesale of food and beverages, fruit and vegetables, dairy, meat, fishery, coffee, tea and spices, along with general trading.",
  },
  {
    id: "vat",
    title: "VAT Registration",
    issuer: "Federal Tax Authority, United Arab Emirates",
    numberLabel: "Tax Registration Number",
    number: "104346859200003",
    since: "2024-06-01",
    note: "A2Z Trading LLC is registered for Value Added Tax in the UAE.",
  },
];

const DAY = 86400000;

const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

/* Element screen par aaye tab true. Sirf ek baar chalta hai. */
function useInView() {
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
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

/* Abhi ka time. Server par null, taaki hydration mismatch na ho. */
function useNow() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

/* Bada title: har shabd neeche se upar aata hai, phir aakhri shabd ke neeche pen stroke. */
function Heading({ eyebrow, title }) {
  const [ref, inView] = useInView();
  const words = title.split(" ");

  return (
    <header ref={ref} className={`cs-head ${inView ? "cs-visible" : ""}`}>
      <div>
        <p className="cs-eyebrow">{eyebrow}</p>

        <h2 className="cs-title" aria-label={title}>
          {words.map((word, i) => {
            const last = i === words.length - 1;
            const piece = (
              <span className="cs-mask">
                <span
                  className={`cs-word ${word === "&" ? "cs-amp" : ""} ${
                    last ? "cs-accent" : ""
                  }`}
                  style={{ "--i": i }}
                >
                  {word}
                </span>
              </span>
            );

            return (
              <Fragment key={`${word}-${i}`}>
                <span className="cs-wordWrap" aria-hidden="true">
                  {piece}
                  {last && (
                    <svg
                      className="cs-stroke"
                      viewBox="0 0 300 20"
                      preserveAspectRatio="none"
                    >
                      <path
                        pathLength="1"
                        d="M4 13C60 6 130 5 182 9s80 6 114-4"
                      />
                    </svg>
                  )}
                </span>{" "}
              </Fragment>
            );
          })}
        </h2>

        <p className="cs-lead">
          Our numbers are public. Copy them, check them, and trade with
          confidence.
        </p>
      </div>

      {/* Ghoomta hua company stamp */}
      <svg className="cs-seal" viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <path
            id="cs-circle"
            d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0"
          />
        </defs>
        <circle cx="75" cy="75" r="72" />
        <circle cx="75" cy="75" r="43" />
        <g className="cs-spin">
          <text>
            <textPath href="#cs-circle" textLength="344">
              A2Z TRADING LLC • SHARJAH • UAE •
            </textPath>
          </text>
        </g>
        <text className="cs-sealSmall" x="75" y="68">
          SINCE
        </text>
        <text className="cs-sealYear" x="75" y="92">
          2021
        </text>
      </svg>
    </header>
  );
}

/* Odometer jaisa number: har digit ghoom kar apni jagah rukta hai. */
function RollingNumber({ value }) {
  return (
    <span className="cs-number">
      <span className="cs-srOnly">{value}</span>
      <span aria-hidden="true">
        {value.split("").map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="cs-digit">
              <span
                className="cs-reel"
                style={{ "--d": Number(char), "--i": i }}
              >
                {"0123456789".split("").map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className="cs-sign">
              {char}
            </span>
          )
        )}
      </span>
    </span>
  );
}

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked ho to kuch nahi karna, number screen par dikh hi raha hai
    }
  };

  return (
    <button
      type="button"
      className="cs-copy"
      onClick={copy}
      aria-label={`Copy ${label}`}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/* License: live din aur term ki timeline */
function LicenseStatus({ startsOn, expiresOn }) {
  const now = useNow();
  const end = new Date(`${expiresOn}T23:59:59+04:00`).getTime(); // UAE time
  const expired = now !== null && now > end;

  let text = `Valid till ${formatDate(expiresOn)}`;
  if (now !== null) {
    text = expired
      ? "Renewal due"
      : `Active, ${Math.floor((end - now) / DAY)} days remaining`;
  }

  let used = 0;
  if (now !== null && startsOn) {
    const start = new Date(`${startsOn}T00:00:00+04:00`).getTime();
    used = Math.min(1, Math.max(0, (now - start) / (end - start)));
  }

  return (
    <div className={expired ? "cs-expired" : ""}>
      {/* <p className="cs-status">
        <span className="cs-dot" />
        {text}
      </p> */}

      {startsOn && (
        <>
          <div className="cs-term" aria-hidden="true">
            <span style={{ "--used": used }} />
          </div>
          <div className="cs-dates">
            <span>{formatDate(startsOn)}</span>
            {/* <span>{formatDate(expiresOn)}</span> */}
          </div>
        </>
      )}
    </div>
  );
}

/* VAT: kitne time se registered, khud calculate hota hai */
function RegisteredSince({ date }) {
  const now = useNow();
  let text = `Registered since ${formatDate(date)}`;

  if (now !== null) {
    const from = new Date(date);
    const to = new Date(now);
    let months =
      (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
      to.getUTCMonth() -
      from.getUTCMonth();
    if (to.getUTCDate() < from.getUTCDate()) months -= 1;

    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts = [
      y > 0 && `${y} year${y > 1 ? "s" : ""}`,
      m > 0 && `${m} month${m > 1 ? "s" : ""}`,
    ].filter(Boolean);
    if (parts.length) text = `Registered `;
  }

  return (
    <>
      <p className="cs-status">
        <span className="cs-dot" />
        {text}
      </p>
      <p className="cs-small">Effective </p>
    </>
  );
}

function DocumentRow({ doc }) {
  const [ref, inView] = useInView();

  return (
    <article ref={ref} className={`cs-row ${inView ? "cs-visible" : ""}`}>
      <div className="cs-what">
        <h3>{doc.title}</h3>
        <p className="cs-issuer">{doc.issuer}</p>
        <p className="cs-note">{doc.note}</p>
      </div>

      <div className="cs-proof">
        <p className="cs-small">{doc.numberLabel}</p>
        <div className="cs-line">
          <RollingNumber value={doc.number} />
          <CopyButton value={doc.number} label={doc.numberLabel} />
        </div>

        {doc.expiresOn && (
          <LicenseStatus startsOn={doc.startsOn} expiresOn={doc.expiresOn} />
        )}
        {doc.since && <RegisteredSince date={doc.since} />}

        {/* {doc.verifyUrl && (
          <a
            className="cs-verify"
            href={doc.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Verify on Shams portal <span aria-hidden="true">↗</span>
          </a>
        )} */}
      </div>
    </article>
  );
}

export default function CertificationsSection({
  eyebrow = "Compliance",
  title = "Certifications & Registrations",
  documents = companyDocuments,
}) {
  const names = certifications.map((c) => c.name);

  return (
    <section className="cs-section">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="cs-container">
        <Heading eyebrow={eyebrow} title={title} />

        <div className="cs-list">
          {documents.map((doc) => (
            <DocumentRow key={doc.id} doc={doc} />
          ))}
        </div>
      </div>

      {names.length > 0 && (
        <div className="cs-ticker">
          <ul className="cs-srOnly">
            {names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <div className="cs-track" aria-hidden="true">
            {[0, 1].map((half) => (
              <div key={half} className="cs-half">
                {/* list chhoti ho to bhi strip bhari rahe, isliye repeat */}
                {Array.from({ length: 4 }).flatMap((_, r) =>
                  names.map((name) => <span key={`${r}-${name}`}>{name}</span>)
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Styles (cs- prefix, taaki baaki site se clash na ho) ---------- */
const css = `
.cs-section {
  --ink: var(--navy, #0b2a3c);
  --line: var(--border, #e2e6ea);
  --accent: var(--primary-dark, #17603f);
  --gold: #d9a441;
  padding: 104px 0 0;
  background: var(--bg-soft, #f6f4ef);
  color: var(--ink);
  overflow: hidden;
}

.cs-container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ---- Heading ---- */
.cs-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  padding: 0 32px;
}
.cs-eyebrow {
  margin: 0 0 14px;
  font-weight: 700;
  color: var(--accent);
  opacity: 0;
  transform: translateX(-20px);
  transition: opacity 0.6s, transform 0.6s;
}
.cs-head.cs-visible .cs-eyebrow {
  opacity: 1;
  transform: none;
}
.cs-title {
  max-width: 14ch;
  margin: 0;
  color: var(--ink);
  font-size: clamp(2.15rem, 10vw, 5.25rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
}
.cs-wordWrap {
  position: relative;
  display: inline-block;
}
.cs-mask {
  display: block;
  overflow: hidden;
  padding: 0 0.06em 0.14em 0;
}
.cs-word {
  display: inline-block;
  transform: translateY(125%) rotate(4deg);
  transform-origin: left bottom;
  transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1)
    calc(var(--i) * 130ms);
}
.cs-head.cs-visible .cs-word {
  transform: none;
}
.cs-amp {
  font-family: Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 400;
  color: var(--gold);
}
/* Aakhri shabd par chalti hui chamak */
.cs-accent {
  background: linear-gradient(
      100deg,
      var(--accent) 40%,
      var(--gold) 50%,
      var(--accent) 60%
    )
    0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: cs-shimmer 5s linear infinite;
}
@keyframes cs-shimmer {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: -66.6% 0;
  }
}
.cs-stroke {
  position: absolute;
  left: 0;
  bottom: -0.06em;
  width: 100%;
  height: 0.22em;
  fill: none;
  stroke: var(--gold);
  stroke-width: 4;
  stroke-linecap: round;
  opacity: 0;
}
.cs-stroke path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.cs-head.cs-visible .cs-stroke {
  opacity: 1;
  transition: opacity 0.1s 0.9s;
}
.cs-head.cs-visible .cs-stroke path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.9s ease 0.9s;
}
.cs-lead {
  max-width: 44ch;
  margin: 22px 0 0;
  font-size: 18px;
  line-height: 1.65;
  opacity: 0.75;
}

.cs-seal {
  flex: none;
  width: 168px;
  height: 168px;
  fill: var(--ink);
  opacity: 0;
  transform: scale(1.5) rotate(-30deg);
  transition: opacity 0.4s ease 0.8s,
    transform 0.6s cubic-bezier(0.3, 1.4, 0.5, 1) 0.8s;
}
.cs-head.cs-visible .cs-seal {
  opacity: 1;
  transform: rotate(-8deg);
}
.cs-seal circle {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
}
.cs-seal text {
  font-size: 11px;
  font-weight: 700;
}
.cs-seal .cs-sealSmall {
  text-anchor: middle;
  letter-spacing: 3px;
  font-size: 10px;
}
.cs-seal .cs-sealYear {
  text-anchor: middle;
  font-size: 24px;
  fill: var(--accent);
}
.cs-spin {
  transform-origin: 75px 75px;
  animation: cs-rotate 24s linear infinite;
}
@keyframes cs-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* ---- Rows ---- */
.cs-list {
  margin-top: 72px;
}
.cs-row {
  --hi: var(--accent);
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 56px;
  padding: 52px 32px;
  color: var(--ink);
  transition: color 0.4s ease;
}
/* Upar ki line khud khinchti hai */
.cs-row::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.2s cubic-bezier(0.7, 0, 0.2, 1);
}
.cs-row.cs-visible::after {
  transform: scaleX(1);
}
/* Hover par ink neeche se bharti hai */
.cs-row::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--ink);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.55s cubic-bezier(0.7, 0, 0.2, 1);
}
@media (hover: hover) {
  .cs-row:hover {
    --hi: #efc570;
    color: #fff;
  }
  .cs-row:hover::before {
    transform: scaleY(1);
  }
}

.cs-what,
.cs-proof {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.8s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1);
}
.cs-proof {
  transition-delay: 0.15s;
}
.cs-row.cs-visible > div {
  opacity: 1;
  transform: none;
}

.cs-row h3 {
  margin: 0;
  color: inherit;
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  line-height: 1.1;
  letter-spacing: -0.025em;
}
.cs-issuer {
  margin: 10px 0 0;
  font-weight: 700;
  color: var(--hi);
}
.cs-note {
  max-width: 46ch;
  margin: 18px 0 0;
  line-height: 1.7;
}
.cs-small {
  margin: 0;
  font-size: 14px;
  opacity: 0.7;
}

.cs-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  margin-top: 4px;
}
.cs-number {
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.2em;
}
.cs-digit {
  display: inline-block;
  height: 1.2em;
  overflow: hidden;
  vertical-align: top;
}
.cs-reel {
  display: flex;
  flex-direction: column;
  transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)
    calc(var(--i) * 60ms);
}
.cs-reel span {
  height: 1.2em;
}
.cs-sign {
  display: inline-block;
  vertical-align: top;
}
.cs-visible .cs-reel {
  transform: translateY(calc(var(--d) * -1.2em));
}

.cs-copy {
  min-width: 82px;
  padding: 7px 14px;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s;
}
.cs-copy:active {
  transform: scale(0.94);
}

/* Live status */
.cs-status {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0 0;
  font-weight: 700;
  color: var(--hi);
}
.cs-expired .cs-status {
  color: #b86e00;
}
.cs-dot {
  position: relative;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: currentColor;
}
.cs-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid currentColor;
  border-radius: 50%;
  animation: cs-ping 2s ease-out infinite;
}
@keyframes cs-ping {
  from {
    transform: scale(1);
    opacity: 0.8;
  }
  to {
    transform: scale(2.8);
    opacity: 0;
  }
}
.cs-status + .cs-small {
  margin-top: 6px;
}

.cs-term {
  height: 6px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 6px;
  background: rgba(128, 140, 150, 0.25);
}
.cs-term span {
  position: relative;
  display: block;
  height: 100%;
  overflow: hidden;
  background: var(--hi);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s,
    background 0.4s;
}
.cs-visible .cs-term span {
  transform: scaleX(var(--used));
}
.cs-term span::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.7),
    transparent
  );
  animation: cs-flow 2.6s ease-in-out infinite;
}
@keyframes cs-flow {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}
.cs-dates {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  font-size: 13px;
  opacity: 0.7;
}

.cs-verify {
  display: inline-block;
  margin-top: 22px;
  padding-bottom: 3px;
  font-weight: 700;
  color: inherit;
  text-decoration: none;
  background: linear-gradient(var(--gold), var(--gold)) left bottom / 32px 2px
    no-repeat;
  transition: background-size 0.4s ease;
}
.cs-verify:hover {
  background-size: 100% 2px;
}

/* ---- Chalti strip ---- */
.cs-ticker {
  margin-top: 72px;
  padding: 24px 0;
  overflow: hidden;
  background: var(--ink);
  color: #fff;
  font-size: 20px;
}
.cs-track {
  display: flex;
  width: max-content;
  animation: cs-slide 45s linear infinite;
}
.cs-ticker:hover .cs-track {
  animation-play-state: paused;
}
.cs-half {
  display: flex;
}
.cs-half span {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-weight: 700;
}
.cs-half span::after {
  content: "";
  width: 7px;
  height: 7px;
  margin: 0 36px;
  background: var(--gold);
  transform: rotate(45deg);
}
@keyframes cs-slide {
  to {
    transform: translateX(-50%);
  }
}

.cs-srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 760px) {
  .cs-section {
    padding-top: 68px;
  }
  .cs-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 28px;
    padding: 0;
  }
  .cs-seal {
    width: 120px;
    height: 120px;
    align-self: flex-end;
  }
  .cs-list {
    margin-top: 40px;
  }
  .cs-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
    padding: 40px 14px;
  }
  .cs-ticker {
    margin-top: 40px;
    font-size: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cs-section *,
  .cs-section *::before,
  .cs-section *::after {
    animation: none !important;
    transition: none !important;
  }
  .cs-ticker {
    overflow-x: auto;
  }
}
`;