"use client";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <article className="service-card">
      <span className="number">{String(index + 1).padStart(2, "0")}</span>
      <h3>{service.title}</h3>
      <p className="description">{service.text}</p>

      {service.points && (
        <ul>
          {service.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      <style jsx>{`
        .service-card {
          height: 100%;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 28px;
          box-shadow: 0 6px 20px rgba(11, 42, 60, 0.06);
        }
        .number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--primary);
          color: #fff;
          font-weight: 700;
        }
        h3 {
          margin-top: 16px;
          font-size: 1.15rem;
          color: var(--navy);
        }
        .description {
          margin-top: 8px;
          color: var(--muted);
          font-size: 0.97rem;
        }
        ul {
          margin-top: 14px;
          padding-left: 18px;
          color: var(--muted);
          font-size: 0.93rem;
        }
        li {
          margin: 4px 0;
        }
      `}</style>
    </article>
  );
}