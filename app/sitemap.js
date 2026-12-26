import { siteConfig } from "@/lib/siteConfig";

// Every public page of the website. Add a route here when you create a new page.
const routes = [
  "",
  "/about",
  "/products",
  "/services",
  "/certifications",
  "/how-to-order",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}