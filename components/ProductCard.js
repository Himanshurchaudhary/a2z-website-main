"use client";

import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <span className="category">{product.category}</span>
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>

      <ul className="specs">
        <li>
          <strong>Origin:</strong> {product.origin}
        </li>
        <li>
          <strong>MOQ:</strong> {product.moq}
        </li>
      </ul>

      <Link href="/contact" className="enquire-btn">
        Enquire
      </Link>

      <style jsx>{`
        .product-card {
          display: flex;
          flex-direction: column;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 28px;
          box-shadow: 0 6px 20px rgba(11, 42, 60, 0.06);
        }
        .category {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--primary-dark);
        }
        h3 {
          margin-top: 10px;
          font-size: 1.25rem;
          color: var(--navy);
        }
        .description {
          margin-top: 10px;
          color: var(--muted);
          font-size: 0.97rem;
          flex: 1;
        }
        .specs {
          list-style: none;
          margin: 18px 0;
          font-size: 0.92rem;
          color: var(--muted);
        }
        .specs li {
          margin: 4px 0;
        }
        .specs strong {
          color: var(--navy);
        }
        .enquire-btn {
          display: block;
          text-align: center;
          padding: 11px 18px;
          border-radius: 8px;
          border: 2px solid var(--primary);
          color: var(--primary-dark);
          font-weight: 600;
        }
        .enquire-btn:hover {
          background: var(--primary);
          color: #fff;
        }
      `}</style>
    </article>
  );
}