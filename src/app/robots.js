import { SITE_URL } from "./lib/seo";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/quote",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
