"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  quantity: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const buildMessage = () =>
    [
      `New enquiry from ${siteConfig.name} website`,
      "",
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Product: ${form.product}`,
      `Quantity: ${form.quantity}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

  const sendWhatsApp = (event) => {
    event.preventDefault();
    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    if (!form.name || !form.email) {
      alert("Please enter your name and email before sending by email.");
      return;
    }
    const subject = encodeURIComponent(`Enquiry from ${form.name}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={sendWhatsApp}>
      <div className="row">
        <label>
          Name *
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </label>
        <label>
          Company
          <input name="company" value={form.company} onChange={handleChange} />
        </label>
      </div>

      <div className="row">
        <label>
          Email *
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
      </div>

      <div className="row">
        <label>
          Product
          <input name="product" value={form.product} onChange={handleChange} />
        </label>
        <label>
          Quantity
          <input
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
          />
        </label>
      </div>

      <label>
        Message
        <textarea
          rows={5}
          name="message"
          value={form.message}
          onChange={handleChange}
        />
      </label>

      <div className="actions">
        <button type="submit" className="whatsapp-btn">
          Send on WhatsApp
        </button>
        <button type="button" className="email-btn" onClick={sendEmail}>
          Send via Email
        </button>
      </div>

      <style jsx>{`
        .contact-form {
          display: grid;
          gap: 18px;
        }
        .row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.93rem;
          font-weight: 500;
          color: var(--navy);
        }
        input,
        textarea {
          font: inherit;
          padding: 11px 14px;
          border: 1px solid #c7dbe3;
          border-radius: 8px;
          color: var(--text);
          background: #fff;
        }
        input:focus,
        textarea:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(0, 172, 206, 0.18);
        }
        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 6px;
        }
        .whatsapp-btn,
        .email-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
        }
        .whatsapp-btn {
          border: none;
          background: #25d366;
          color: #fff;
        }
        .whatsapp-btn:hover {
          background: #1ebe57;
        }
        .email-btn {
          border: 2px solid var(--primary);
          background: transparent;
          color: var(--primary-dark);
        }
        .email-btn:hover {
          background: var(--primary);
          color: #fff;
        }
        @media (max-width: 560px) {
          .row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </form>
  );
}