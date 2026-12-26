"use client";


export default function SectionTitle({ eyebrow, title, lead, center = false }) {
  return (
    <div className={center ? "title-block center" : "title-block"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}

      <style jsx>{`
        .title-block {
          margin-bottom: 40px;
        }
        .center {
          text-align: center;
        }
        .eyebrow {
          color: var(--primary-dark);
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        h2 {
          color: var(--navy);
          font-size: 2rem;
          line-height: 1.25;
        }
        .lead {
          color: var(--muted);
          margin-top: 12px;
          max-width: 640px;
        }
        .center .lead {
          margin-left: auto;
          margin-right: auto;
        }
        @media (max-width: 560px) {
          h2 {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </div>
  );
}