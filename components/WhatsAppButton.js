"use client";


import { siteConfig } from "@/lib/siteConfig";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with us on WhatsApp"
    >
      WhatsApp

      <style jsx>{`
        .whatsapp-float {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 60;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 18px;
          border-radius: 999px;
          background: #25d366;
          color: #fff;
          font-weight: 600;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }
        .whatsapp-float:hover {
          background: #1ebe57;
        }
      `}</style>
    </a>
  );
}