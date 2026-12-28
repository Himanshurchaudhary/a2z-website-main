"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  // { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/certifications", label: "Certifications" },
  { href: "/how-to-order", label: "How to Order" },
  { href: "/contact", label: "Contact" },
    { href: "/gallery", label: "Gallery" },

];

const phoneHref = siteConfig.phone.replace(/\s+/g, "");
const whatsappHref = `https://wa.me/${siteConfig.whatsapp}`;

// Apne asli social media links yahan daalein
const socials = [
  { label: "Facebook", href: "https://www.facebook.com/p/A2Z-Trading-LLC-61578017170978/", icon: "facebook" },
  { label: "X", href: "https://x.com", icon: "twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/a2z-trading-llcuae/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/a2ztradingllc/?hl=en", icon: "instagram" },
  { label: "WhatsApp", href: whatsappHref, icon: "chat" },
];

const MENU_BREAKPOINT = 1240;

// Layout effects run before paint in the browser; useEffect is used during SSR
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ICONS = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </>
  ),
  arrow: (
    <>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </>
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
  twitter: (
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
  chat: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
};

function Icon({ name, size = 14, strokeWidth = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

// Har letter alag se roll hota hai. Duplicate letter text-shadow se banta hai.
function RollText({ text }) {
  return (
    <span className="roll" aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <span key={i} className="roll-char" style={{ "--c": i }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

// Button cursor ki taraf thoda khichta hai (sirf mouse par)
function magnet(event) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  el.style.setProperty("--mx", `${x * 0.12}px`);
  el.style.setProperty("--my", `${y * 0.22}px`);
}

function releaseMagnet(event) {
  event.currentTarget.style.setProperty("--mx", "0px");
  event.currentTarget.style.setProperty("--my", "0px");
}

export default function Header() {
  const pathname = usePathname() || "/";

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pill, setPill] = useState({ left: 0, right: 0, visible: false });

  const navRef = useRef(null);
  const linkRefs = useRef([]);
  const burgerRef = useRef(null);
  const progressRef = useRef(null);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const activeIndex = links.findIndex((link) => isActive(link.href));
  const focusIndex = hoveredIndex ?? activeIndex;
  const isCompact = scrolled || open;

  // Scroll: header compact karo aur border wali progress ring bharo.
  // Header kabhi chhupta nahi, hamesha upar dikhta hai.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.strokeDashoffset = String(1 - ratio);
      }
      setScrolled(y > 12);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Route badalte hi menu band (browser back button bhi)
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Desktop width par menu reset
  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${MENU_BREAKPOINT + 1}px)`);
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Menu khula ho to page scroll lock, Escape se band
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Pill ki position naapo (hover wale link par, warna active link par)
  useIsomorphicLayoutEffect(() => {
    let alive = true;

    const place = () => {
      const nav = navRef.current;
      const el = linkRefs.current[focusIndex];
      if (!alive || !nav) return;
      if (!el) {
        setPill((prev) => ({ ...prev, visible: false }));
        return;
      }
      setPill({
        left: el.offsetLeft,
        right: nav.offsetWidth - el.offsetLeft - el.offsetWidth,
        visible: true,
      });
    };

    place();
    window.addEventListener("resize", place);
    document.fonts?.ready?.then(place);

    return () => {
      alive = false;
      window.removeEventListener("resize", place);
    };
  }, [focusIndex]);

  const headerClass = isCompact ? "site-header is-compact" : "site-header";

  return (
    <>
      <header className={headerClass}>
        <div className="topbar">
          <div className="topbar-inner">
            <div className="topbar-group">
              <a href={`tel:${phoneHref}`} className="topbar-item">
                <span className="ico ico-phone">
                  <Icon name="phone" />
                </span>
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="topbar-item">
                <span className="ico ico-mail">
                  <Icon name="mail" />
                </span>
                {siteConfig.email}
              </a>
            </div>

            <div className="follow">
              <span className="follow-text">Follow us</span>
              <div className="socials">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="social"
                  >
                    <span className="social-window">
                      <span className="social-track">
                        <Icon name={s.icon} size={15} />
                        <Icon name={s.icon} size={15} />
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="shell">
          <span className="shell-shadow" aria-hidden="true" />
          <span className="shell-bg" aria-hidden="true" />
          <div className="bar">
            <Link href="/" className="brand" onClick={() => setOpen(false)}>
              <span className="logo-badge" aria-hidden="true" />
              <span className="ear ear-left" aria-hidden="true" />
              <span className="ear ear-right" aria-hidden="true" />
              <Image
                src={siteConfig.logo}
                alt={siteConfig.legalName}
                width={173}
                height={100}
                priority
                className="logo"
              />
            </Link>

            <nav
              ref={navRef}
              className="nav"
              aria-label="Main navigation"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {links.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  className={i === hoveredIndex ? "nav-link is-hot" : "nav-link"}
                  aria-label={link.label}
                  aria-current={i === activeIndex ? "page" : undefined}
                  style={{ "--i": i }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onFocus={() => setHoveredIndex(i)}
                  onBlur={() => setHoveredIndex(null)}
                >
                  <RollText text={link.label} />
                </Link>
              ))}

              {/* Upar ki safed copy: pill jahan jaata hai, text wahin safed hota hai */}
              <div
                className={pill.visible ? "nav-pill is-on" : "nav-pill"}
                style={{
                  clipPath: `inset(5px ${pill.right}px 5px ${pill.left}px round 999px)`,
                }}
                aria-hidden="true"
              >
                {links.map((link, i) => (
                  <span
                    key={link.href}
                    className={i === hoveredIndex ? "pill-item is-hot" : "pill-item"}
                  >
                    <RollText text={link.label} />
                  </span>
                ))}
              </div>
            </nav>

            <div className="actions">
              <Link
                href="/contact"
                className="cta-btn"
                onPointerMove={magnet}
                onPointerLeave={releaseMagnet}
              >
                <span className="cta-fill" aria-hidden="true" />
                <span className="cta-label">Request a Quote</span>
                <span className="cta-arrow" aria-hidden="true">
                  <Icon name="arrow" size={16} strokeWidth={2.4} />
                </span>
              </Link>

              <button
                ref={burgerRef}
                type="button"
                className={open ? "burger is-open" : "burger"}
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <span />
                <span />
              </button>
            </div>
          </div>

          <span className="ring" aria-hidden="true">
            <svg width="100%" height="100%">
              <rect className="ring-track" width="100%" height="100%" rx="34" />
              <rect
                ref={progressRef}
                className="ring-fill"
                width="100%"
                height="100%"
                rx="34"
                pathLength="1"
              />
            </svg>
          </span>
        </div>
      </header>

      {/* Drawer header ke bahar hai, taaki header transform se smooth chal sake */}
      <div id="mobile-menu" className={open ? "drawer is-open" : "drawer"}>
        <span className="curtain curtain-amber" aria-hidden="true" />
        <span className="curtain curtain-cyan" aria-hidden="true" />
        <span className="curtain curtain-navy" aria-hidden="true" />

        <div className="drawer-body">
        <nav className="drawer-nav" aria-label="Mobile navigation">
          {links.map((link, i) => {
            const active = i === activeIndex;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={active ? "drawer-link is-active" : "drawer-link"}
                style={{ "--i": i }}
              >
                <span className="drawer-mask">
                  <span className="drawer-rise">
                    <span className="drawer-label">{link.label}</span>
                  </span>
                </span>
                <span className="drawer-arrow">
                  <Icon name="arrow" size={22} />
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="drawer-cta">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="drawer-btn primary"
          >
            Request a Quote
            <Icon name="arrow" size={15} strokeWidth={2.4} />
          </Link>
          <div className="drawer-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="drawer-btn ghost"
            >
              <Icon name="chat" size={15} />
              WhatsApp
            </a>
            <a href={`tel:${phoneHref}`} className="drawer-btn ghost">
              <Icon name="phone" size={15} />
              Call us
            </a>
          </div>
          <a href={`mailto:${siteConfig.email}`} className="drawer-mail">
            {siteConfig.email}
          </a>
        </div>
        </div>
      </div>

      <div className="header-spacer" aria-hidden="true" />

      <style jsx>{`
        /* ---------- Shell ---------- */
        .site-header,
        .drawer {
          /* Logo ka cyan + peela */
          --brand: #03adcc;
          --ink: #0398b3; /* background: logo color, safed text padha jaye isliye thoda gehra */
          --text: #04758c; /* safed par text */
          --accent: #ffc928;
          --on-accent: #05495a; /* peele par text */
          --tint: #e8f7fa;
          --swoosh: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 14' preserveAspectRatio='none'><path d='M0 0 Q50 15 100 0 Q50 27 0 0Z'/></svg>")
            center / 100% 100% no-repeat;
          --ease: cubic-bezier(0.22, 1, 0.36, 1);
          --spring: cubic-bezier(0.34, 1.35, 0.5, 1);
          --top: 40px;
          --bar: 84px;
          --inset: 8px;
          --side: 12px;
          --logo-scale: 0.62;
          --glide: cubic-bezier(0.32, 0.72, 0, 1);
        }
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          pointer-events: none;
          transform: translate3d(0, 0, 0);
          transition: transform 0.7s var(--glide);
        }
        .site-header.is-compact {
          transform: translate3d(0, calc(2px - var(--top)), 0);
        }
        .header-spacer {
          height: 124px;
        }

        /* ---------- Top strip ---------- */
        .topbar {
          height: var(--top);
          overflow: hidden;
          background: var(--ink);
          color: #fff;
          font-size: 0.85rem;
          font-weight: 600;
          pointer-events: auto;
          transition: opacity 0.3s ease, visibility 0s;
        }
        .site-header.is-compact .topbar {
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0s 0.3s;
        }
        .topbar-inner {
          box-sizing: border-box;
          max-width: 1200px;
          height: 100%;
          margin: 0 auto;
          padding: 0 24px 0 224px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .topbar-group {
          display: flex;
          gap: 28px;
        }
        .topbar-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #fff;
          transition: color 0.25s ease;
        }
        .topbar-item:hover {
          color: #fff;
          text-decoration: underline wavy var(--accent);
          text-underline-offset: 5px;
        }
        .ico {
          display: inline-flex;
          color: var(--accent);
        }
        .topbar-item:hover .ico-phone {
          animation: ring 0.7s ease;
        }
        .topbar-item:hover .ico-mail {
          animation: hop 0.55s var(--ease);
        }
        .follow {
          position: relative;
          isolation: isolate;
          display: flex;
          align-items: center;
          gap: 14px;
          height: 100%;
          padding-left: 26px;
          color: var(--on-accent);
        }
        .follow::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: 0;
          bottom: 0;
          left: 0;
          width: 100vw;
          background: var(--accent);
          transform: skewX(-24deg);
          transform-origin: 0 100%;
          animation: slide-in 0.9s var(--ease) 0.3s backwards;
        }
        .follow::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: -16px;
          width: 8px;
          background: #fff;
          transform: skewX(-24deg);
          transform-origin: 0 100%;
          animation: slide-in 0.9s var(--ease) 0.42s backwards;
        }
        .follow-text {
          font-family: "Pinyon Script", "Brush Script MT", cursive;
          font-size: 1.4rem;
          line-height: 1;
        }
        .socials {
          display: flex;
          gap: 2px;
        }
        .social {
          display: grid;
          place-items: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          color: var(--on-accent);
          transition: background 0.25s ease, color 0.25s ease,
            transform 0.45s var(--spring);
        }
        .social:hover {
          background: var(--ink);
          color: #fff;
          transform: translateY(-2px) rotate(-10deg);
        }
        .social-window {
          display: block;
          width: 15px;
          height: 15px;
          overflow: hidden;
        }
        .social-track {
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: transform 0.45s var(--ease);
        }
        .social-track :global(svg) {
          display: block;
          flex: none;
        }
        .social:hover .social-track,
        .social:focus-visible .social-track {
          transform: translateY(-25px);
        }

        /* ---------- Main bar: top par full width, scroll par floating capsule ----------
           Sirf clip-path, transform aur opacity animate hote hain, layout nahi hilta */
        .shell {
          position: relative;
          height: var(--bar);
          animation: fade-in 0.6s ease backwards;
        }
        .shell-bg {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          background: #fff;
          pointer-events: auto;
          clip-path: inset(0px 0px round 0px);
          transition: clip-path 0.7s var(--glide);
        }
        .site-header.is-compact .shell-bg {
          clip-path: inset(var(--inset) max(var(--side), 50% - 590px) round 48px);
        }
        .shell-shadow {
          position: absolute;
          top: var(--inset);
          bottom: var(--inset);
          left: max(var(--side), 50% - 590px);
          right: max(var(--side), 50% - 590px);
          border-radius: 48px;
          box-shadow: 0 18px 40px -16px rgba(3, 105, 125, 0.42),
            0 0 0 1px rgba(3, 105, 125, 0.07);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .site-header.is-compact .shell-shadow {
          opacity: 1;
          transition: opacity 0.5s ease 0.2s;
        }
        .shell::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: 100%;
          height: 15px;
          background: var(--accent);
          -webkit-mask: var(--swoosh);
          mask: var(--swoosh);
          transition: opacity 0.3s ease;
        }
        .site-header.is-compact .shell::after {
          opacity: 0;
        }
        .bar {
          position: relative;
          z-index: 1;
          box-sizing: border-box;
          max-width: 1200px;
          height: var(--bar);
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: auto 1fr auto;
          grid-template-rows: var(--bar);
          align-items: center;
          gap: 20px;
        }

        /* Logo ka latakta hua tab, dono taraf ghumavdaar kinare */
        .bar :global(.brand) {
          position: relative;
          isolation: isolate;
          align-self: start;
          justify-self: start;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 172px;
          height: calc(var(--bar) + var(--top) + 8px);
          margin-top: calc(-1 * var(--top));
          pointer-events: auto;
          animation: tab-in 0.9s var(--spring) 0.1s backwards;
        }
        .site-header.is-compact .bar :global(.brand) {
          pointer-events: none;
        }
        .bar :global(.brand)::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          border-radius: 0 0 30px 30px;
          background: #fff;
          box-shadow: 0 20px 24px -18px rgba(3, 105, 125, 0.45);
          transition: opacity 0.35s ease, transform 0.7s var(--glide);
        }
        .site-header.is-compact .bar :global(.brand)::before {
          opacity: 0;
          transform: translateY(-14px);
        }
        .ear {
          position: absolute;
          top: calc(var(--top) - 18px);
          width: 18px;
          height: 18px;
          transition: opacity 0.2s ease;
        }
        .ear-left {
          right: 100%;
          background: radial-gradient(circle at 0 0, transparent 17.5px, #fff 18px);
        }
        .ear-right {
          left: 100%;
          background: radial-gradient(circle at 100% 0, transparent 17.5px, #fff 18px);
        }
        .site-header.is-compact .ear {
          opacity: 0;
        }
        .bar :global(.logo) {
          height: 80px;
          width: auto;
          max-width: 146px;
          object-fit: contain;
          pointer-events: auto;
          transition: transform 0.7s var(--glide);
        }
        .bar :global(.brand):hover :global(.logo) {
          transform: scale(1.07) rotate(-3deg);
        }
        .site-header.is-compact .bar :global(.logo) {
          transform: translateY(calc(var(--top) / 2 - 4px)) scale(var(--logo-scale));
        }

        /* ---------- Desktop navigation ---------- */
        .nav,
        .nav-pill {
          display: flex;
          align-items: center;
          height: 50px;
          padding: 0 5px;
        }
        .nav {
          position: relative;
          justify-self: center;
          border-radius: 999px;
          background: var(--tint);
        }
        .nav :global(.nav-link),
        .pill-item {
          display: inline-flex;
          align-items: center;
          height: 40px;
          padding: 0 12px;
          font-family: "Montserrat", system-ui, sans-serif;
          font-size: 0.73rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .nav :global(.nav-link) {
          position: relative;
          pointer-events: auto;
          color: var(--text);
          border-radius: 999px;
          animation: drop-in 0.7s var(--ease) backwards;
          animation-delay: calc(var(--i, 0) * 60ms + 250ms);
        }
        /* Pill dusre link par ho tab bhi current page dikhe */
        .nav :global(.nav-link)::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: 1px;
          width: 30px;
          height: 8px;
          margin-left: -15px;
          background: var(--accent);
          -webkit-mask: var(--swoosh);
          mask: var(--swoosh);
          transform: scaleX(0);
          transition: transform 0.4s var(--spring);
        }
        .nav :global(.nav-link[aria-current="page"])::after {
          transform: scaleX(1);
        }
        .nav-pill {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          background: var(--ink);
          color: #fff;
          opacity: 0;
          pointer-events: none;
          transition: clip-path 0.55s var(--spring), opacity 0.3s ease;
        }
        .nav-pill.is-on {
          opacity: 1;
        }
        .nav :global(.roll) {
          display: inline-flex;
          height: 1.3em;
          line-height: 1.3em;
          overflow: hidden;
        }
        .nav :global(.roll-char) {
          display: inline-block;
          text-shadow: 0 1.3em currentColor;
          transition: transform 0.45s var(--spring);
          transition-delay: calc(var(--c) * 18ms);
        }
        .nav :global(.is-hot .roll-char) {
          transform: translateY(-1.3em);
        }

        /* ---------- Call to action ---------- */
        .actions {
          justify-self: end;
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .actions :global(.cta-btn) {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 14px;
          height: 50px;
          padding: 0 6px 0 22px;
          border-radius: 999px;
          background: var(--ink);
          color: #fff;
          font-family: "Montserrat", system-ui, sans-serif;
          font-size: 0.73rem;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          white-space: nowrap;
          translate: var(--mx, 0) var(--my, 0);
          transition: translate 0.25s ease-out, color 0.35s ease, scale 0.2s ease,
            background-color 0.5s ease;
          animation: drop-in 0.8s var(--ease) 0.6s backwards;
        }
        .actions :global(.cta-btn):hover,
        .actions :global(.cta-btn):focus-visible {
          color: var(--on-accent);
        }
        .actions :global(.cta-btn):active {
          scale: 0.95;
        }
        /* Gola button ko poora bhar deta hai */
        .cta-fill {
          position: absolute;
          z-index: -1;
          top: 6px;
          right: 6px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--accent);
          transition: transform 0.65s var(--ease);
        }
        .actions :global(.cta-btn):hover .cta-fill,
        .actions :global(.cta-btn):focus-visible .cta-fill {
          transform: scale(14);
        }
        .cta-arrow {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          color: var(--on-accent);
          transition: transform 0.5s var(--spring);
        }
        .actions :global(.cta-btn):hover .cta-arrow {
          transform: rotate(-45deg);
        }

        /* ---------- Capsule ke border par scroll progress ---------- */
        .ring {
          position: absolute;
          z-index: 2;
          top: var(--inset);
          bottom: var(--inset);
          left: max(var(--side), 50% - 590px);
          right: max(var(--side), 50% - 590px);
          border-radius: 48px;
          overflow: hidden;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .site-header.is-compact .ring {
          opacity: 1;
          transition: opacity 0.4s ease 0.45s;
        }
        .ring svg {
          display: block;
        }
        .ring-track,
        .ring-fill {
          fill: none;
          stroke-width: 5px;
        }
        .ring-track {
          stroke: rgba(255, 255, 255, 0.12);
        }
        .ring-fill {
          stroke: var(--accent);
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
        }

        /* ---------- Burger ---------- */
        .burger {
          display: none;
          position: relative;
          pointer-events: auto;
          width: 48px;
          height: 48px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: var(--ink);
          cursor: pointer;
          transition: background 0.3s ease, transform 0.45s var(--spring);
        }
        .burger:active {
          transform: scale(0.9);
        }
        .burger span {
          position: absolute;
          left: 14px;
          width: 20px;
          height: 2px;
          border-radius: 2px;
          background: #fff;
          transition: transform 0.25s var(--ease),
            top 0.25s var(--ease) 0.18s, width 0.3s var(--ease);
        }
        .burger span:nth-child(1) {
          top: 19px;
        }
        .burger span:nth-child(2) {
          top: 27px;
          width: 12px;
          background: var(--accent);
        }
        .burger:hover span:nth-child(2) {
          width: 20px;
        }
        .burger.is-open {
          background: var(--accent);
        }
        .burger.is-open span {
          top: 23px;
          width: 20px;
          background: var(--on-accent);
          transition: top 0.25s var(--ease),
            transform 0.4s var(--spring) 0.18s, width 0.3s var(--ease);
        }
        .burger.is-open span:nth-child(1) {
          transform: rotate(45deg);
        }
        .burger.is-open span:nth-child(2) {
          transform: rotate(-45deg);
        }

        /* ---------- Mobile drawer: teen parde ek ke baad ek girte hain ---------- */
        .drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          z-index: 49;
          visibility: hidden;
          transition: visibility 0s 0.75s;
        }
        .drawer.is-open {
          visibility: visible;
          transition: visibility 0s;
        }
        .curtain {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          border-radius: 0 0 50% 50% / 0 0 14% 14%;
          transform: translateY(-102%);
          transition: transform 0.55s cubic-bezier(0.76, 0, 0.24, 1),
            border-radius 0.55s ease;
        }
        .curtain-amber {
          background: var(--accent);
          transition-delay: 0.16s;
        }
        .curtain-cyan {
          background: #fff;
          transition-delay: 0.08s;
        }
        .curtain-navy {
          background: var(--ink);
        }
        .drawer.is-open .curtain {
          border-radius: 0;
          transform: translateY(0);
        }
        .drawer.is-open .curtain-amber {
          transition-delay: 0s;
        }
        .drawer.is-open .curtain-cyan {
          transition-delay: 0.09s;
        }
        .drawer.is-open .curtain-navy {
          transition-delay: 0.18s;
        }
        .drawer-body {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 28px;
          padding: calc(var(--bar) + 24px) max(24px, (100% - 720px) / 2) 24px;
          overflow-y: auto;
          overscroll-behavior: contain;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .drawer.is-open .drawer-body {
          opacity: 1;
          transition: opacity 0.3s ease 0.3s;
        }
        .drawer-nav {
          display: grid;
          align-content: start;
          column-gap: 40px;
        }
        .drawer-nav :global(.drawer-link) {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.3);
          font-family: "Montserrat", system-ui, sans-serif;
          font-size: clamp(1.4rem, 6.4vw, 2.2rem);
          font-weight: 800;
          text-transform: uppercase;
        }
        .drawer-mask {
          display: block;
          overflow: hidden;
        }
        .drawer-rise {
          display: block;
          line-height: 1.3;
          transform: translateY(110%) rotate(5deg);
          transform-origin: left top;
          transition: transform 0.3s ease;
        }
        .drawer.is-open .drawer-rise {
          transform: none;
          transition: transform 0.75s var(--ease);
          transition-delay: calc(var(--i) * 55ms + 380ms);
        }
        /* Hover par text me amber rang left se bharta hai */
        .drawer-label {
          display: block;
          position: relative;
          width: max-content;
          padding-bottom: 7px;
          color: #fff;
        }
        .drawer-label::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 10px;
          background: var(--accent);
          -webkit-mask: var(--swoosh);
          mask: var(--swoosh);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.45s var(--ease);
        }
        .drawer-arrow {
          display: inline-flex;
          color: var(--accent);
          opacity: 0;
          transform: translateX(-16px) rotate(-45deg);
          transition: opacity 0.3s ease, transform 0.5s var(--spring);
        }
        .drawer-nav :global(.drawer-link):hover .drawer-label::after,
        .drawer-nav :global(.drawer-link.is-active) .drawer-label::after {
          transform: scaleX(1);
        }
        .drawer-nav :global(.drawer-link):hover .drawer-arrow,
        .drawer-nav :global(.drawer-link.is-active) .drawer-arrow {
          opacity: 1;
          transform: translateX(0) rotate(-45deg);
        }
        .drawer-cta {
          display: grid;
          gap: 10px;
          margin-top: auto;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .drawer.is-open .drawer-cta {
          opacity: 1;
          transform: none;
          transition: opacity 0.5s ease 0.65s, transform 0.7s var(--spring) 0.65s;
        }
        .drawer-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .drawer-cta :global(.drawer-btn) {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 16px;
          border-radius: 999px;
          font-family: "Montserrat", system-ui, sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          color: #fff;
        }
        .drawer-cta :global(.drawer-btn.primary) {
          background: var(--accent);
          color: var(--on-accent);
        }
        .drawer-cta :global(.drawer-btn.ghost) {
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .drawer-mail {
          margin-top: 4px;
          text-align: center;
          font-size: 0.86rem;
          color: #fff;
        }

        /* ---------- Scroll ke baad: navy capsule ---------- */
        .shell-bg {
          transition: clip-path 0.7s var(--glide), background-color 0.5s ease;
        }
        .site-header.is-compact .shell-bg {
          background-color: var(--ink);
        }
        .logo-badge {
          position: absolute;
          left: 50%;
          top: calc(var(--top) + var(--bar) / 2);
          width: 112px;
          height: 58px;
          margin: -29px 0 0 -56px;
          z-index: -1;
          border-radius: 18px;
          background: #fff;
          opacity: 0;
          transform: scale(0.5);
          transition: opacity 0.3s ease, transform 0.5s var(--spring);
        }
        .site-header.is-compact .logo-badge {
          opacity: 1;
          transform: scale(1);
          transition: opacity 0.3s ease 0.2s, transform 0.6s var(--spring) 0.2s;
        }
        .nav {
          transition: background-color 0.5s ease;
        }
        .site-header.is-compact .nav {
          background-color: rgba(255, 255, 255, 0.16);
        }
        .site-header.is-compact .nav :global(.nav-link) {
          color: #fff;
        }
        .site-header.is-compact .nav-pill {
          background: var(--accent);
          color: var(--on-accent);
        }
        .site-header.is-compact .actions :global(.cta-btn) {
          background: #fff;
          color: var(--text);
        }
        .site-header.is-compact .burger {
          background: rgba(255, 255, 255, 0.22);
        }
        .site-header.is-compact .burger.is-open {
          background: var(--accent);
        }

        .site-header.is-compact .actions :global(.cta-btn):hover,
        .site-header.is-compact .actions :global(.cta-btn):focus-visible {
          color: var(--on-accent);
        }
        .ring-track {
          stroke: rgba(255, 255, 255, 0.35);
        }

        /* Keyboard focus */
        .bar :global(.brand):focus-visible :global(.logo),
        .nav :global(.nav-link):focus-visible,
        .actions :global(.cta-btn):focus-visible,
        .burger:focus-visible {
          outline: 2px solid var(--brand);
          outline-offset: 2px;
        }
        .topbar-item:focus-visible,
        .social:focus-visible,
        .drawer-nav :global(.drawer-link):focus-visible,
        .drawer-cta :global(.drawer-btn):focus-visible,
        .drawer-mail:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: -2px;
        }

        /* ---------- Keyframes ---------- */
        @keyframes fade-in {
          from {
            opacity: 0;
          }
        }
        @keyframes drop-in {
          from {
            opacity: 0;
            transform: translateY(-14px);
          }
        }
        @keyframes tab-in {
          from {
            transform: translateY(-100%);
          }
        }
        @keyframes slide-in {
          from {
            opacity: 0;
            translate: 60px 0;
          }
        }
        @keyframes ring {
          20% {
            transform: rotate(-18deg);
          }
          40% {
            transform: rotate(14deg);
          }
          60% {
            transform: rotate(-9deg);
          }
          80% {
            transform: rotate(5deg);
          }
        }
        @keyframes hop {
          45% {
            transform: translateY(-4px) rotate(-8deg);
          }
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1240px) {
          .bar {
            grid-template-columns: 1fr auto;
          }
          .nav {
            display: none;
          }
          .burger {
            display: block;
          }
        }
        @media (min-width: 701px) {
          .drawer-nav {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 900px) {
          .site-header,
          .drawer {
            --top: 0px;
            --bar: 78px;
            --logo-scale: 0.76;
          }
          .topbar {
            display: none;
          }
          .header-spacer {
            height: 78px;
          }
          .ear {
            display: none;
          }
          .bar :global(.brand) {
            width: 128px;
          }
          .bar :global(.logo) {
            height: 62px;
            max-width: 108px;
          }
        }
        @media (max-width: 480px) {
          .site-header,
          .drawer {
            --bar: 70px;
            --inset: 5px;
            --side: 8px;
            --logo-scale: 0.84;
          }
          .bar {
            padding: 0 14px;
          }
          .bar :global(.brand) {
            width: 108px;
          }
          .bar :global(.logo) {
            height: 52px;
            max-width: 90px;
          }
          .actions :global(.cta-btn) {
            display: none;
          }
          .logo-badge {
            width: 92px;
            height: 48px;
            margin: -24px 0 0 -46px;
          }
          .header-spacer {
            height: 70px;
          }
        }

        /* ---------- Reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .site-header,
          .drawer,
          .site-header :global(*),
          .site-header :global(*)::before,
          .site-header :global(*)::after,
          .drawer :global(*) {
            animation-duration: 0.01ms !important;
            animation-delay: 0ms !important;
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }
        }
      `}</style>
    </>
  );
}