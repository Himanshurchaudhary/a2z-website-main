"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="inner">
        <p className="code">404</p>
        <h1>Page not found</h1>
        <p className="text">
          The page you are looking for does not exist or has moved.
        </p>
        <Link href="/" className="home-btn">
          Back to Home
        </Link>
      </div>

      <style jsx>{`
        .not-found {
          padding: 120px 20px;
          background: var(--bg-soft);
          text-align: center;
        }
        .inner {
          max-width: 600px;
          margin: 0 auto;
        }
        .code {
          font-size: 5rem;
          font-weight: 700;
          color: var(--primary);
          line-height: 1;
        }
        h1 {
          margin-top: 16px;
          font-size: 2rem;
          color: var(--navy);
        }
        .text {
          margin: 12px 0 28px;
          color: var(--muted);
        }
        .home-btn {
          display: inline-block;
          padding: 12px 26px;
          border-radius: 8px;
          background: var(--primary);
          color: #fff;
          font-weight: 600;
        }
        .home-btn:hover {
          background: var(--primary-dark);
        }
      `}</style>
    </section>
  );
}