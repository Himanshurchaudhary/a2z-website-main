import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });

// public/ ke andar wale folder ka naam (capital/small bhi same hona chahiye)
const FOLDER = "gallery";

const title = "Gallery | A2Z Trading LLC Dubai";
const description = "Photos from A2Z Trading LLC, a fresh fruit and vegetable supplier in Dubai, UAE.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { title, description, url: "/gallery", type: "website" },
};

// Folder ki saari images apne aap padhta hai, naam likhne ki zarurat nahi
function getImages() {
  try {
    return fs
      .readdirSync(path.join(process.cwd(), "public", FOLDER))
      .filter((file) => /\.(jpe?g|png|webp|avif|gif)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => ({
        src: `/${FOLDER}/${encodeURIComponent(file)}`,
        alt: file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      }));
  } catch {
    return [];
  }
}

export default function GalleryPage() {
  const images = getImages();

  return (
    <main className={`gal ${display.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link> / <span aria-current="page">Gallery</span>
        </nav>
        <h1>Our gallery</h1>
        <p>Photos from A2Z Trading in the UAE.</p>
      </header>

      <section className="wrap">
        {images.length === 0 ? (
          <p>Photos coming soon.</p>
        ) : (
          <ul className="grid">
            {images.map(({ src, alt }, i) => (
              <li key={src}>
                <button type="button" className="thumb" popoverTarget={`photo-${i}`} aria-label={`View ${alt}`}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 660px) 100vw, (max-width: 980px) 50vw, 380px" />
                </button>

                {/* Click karne par badi photo (bina JavaScript ke) */}
                <div id={`photo-${i}`} popover="auto" className="view">
                  <Image src={src} alt={alt} fill sizes="92vw" />
                  <button type="button" className="close" popoverTarget={`photo-${i}`} popoverTargetAction="hide" aria-label="Close">
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

const css = `
.gal { --ink: var(--navy, #0b2a3c); --sun: #ffc928; --pad: max(20px, calc((100% - 1140px) / 2)); background: #fff; color: var(--ink); }
.gal h1 { font-family: var(--display), sans-serif; font-size: clamp(2.5rem, 5.6vw, 4.2rem); line-height: 1; margin: 0; }
.gal p { margin: 0; line-height: 1.7; }
.gal .head { display: grid; gap: 16px; padding: 64px var(--pad); background: var(--ink); color: #fff; border-bottom: 8px solid var(--sun); }
.gal .crumbs { font-size: 0.85rem; }
.gal .crumbs a { color: var(--sun); }
.gal .wrap { padding: 56px var(--pad); }
.gal .grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 16px; }
.gal .thumb { position: relative; display: block; width: 100%; aspect-ratio: 4 / 3; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: #e8f7fa; cursor: zoom-in; }
.gal .thumb img { object-fit: cover; transition: transform 0.3s; }
.gal .thumb:hover img { transform: scale(1.06); }
.gal button:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }
.gal .view { position: fixed; inset: 0; margin: auto; width: 92vw; height: 86vh; padding: 0; border: 0; background: transparent; overflow: visible; }
.gal .view::backdrop { background: rgb(0 0 0 / 0.9); }
.gal .view img { object-fit: contain; }
.gal .close { position: absolute; top: 0; right: 0; z-index: 1; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--sun); color: #0b2a3c; font-size: 1.6rem; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .gal .thumb img { transition: none; } }
`;