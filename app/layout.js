import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/siteConfig";
import StyledJsxRegistry from "./registry";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --primary: #00acce;
            --primary-dark: #008aa6;
            --navy: #0b2a3c;
            --text: #1f2d3a;
            --muted: #5b6b78;
            --border: #dbe9ee;
            --bg-soft: #f2f9fb;
          }
          *,
          *::before,
          *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          html {
            scroll-behavior: smooth;
          }
          body {
            font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial,
              sans-serif;
            color: var(--text);
            background: #fff;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
          }
          a {
            color: inherit;
            text-decoration: none;
          }
          img {
            max-width: 100%;
            display: block;
          }
          main {
            min-height: 70vh;
          }
        `}</style>
      </head>
      <body>
        <StyledJsxRegistry>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </StyledJsxRegistry>
      </body>
    </html>
  );
}