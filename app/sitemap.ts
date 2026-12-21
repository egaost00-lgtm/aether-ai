import type { MetadataRoute } from "next";

const origin = "https://aetheraisolutions.in";

// List public pages on this host. Homepage sections share the root URL.
const paths = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/contact",
  "/solutions/software-development",
  "/solutions/cloud-devops",
  "/solutions/enterprise-it",
  "/solutions/saas-engineering",
  "/solutions/managed-it",
  "/ai-agents-pricing",
  "/privacy",
  "/terms",
  "/refund",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Add lastModified only when a page has a reliable content update date.
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
