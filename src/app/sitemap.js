import { SITE_URL } from "./lib/seo";
import { SERVICE_LIST } from "./services/servicesData";
import { CITY_LIST } from "./[city]/citiesData";

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, changeFrequency: "weekly", priority: 0.9 },
  ];

  const serviceRoutes = SERVICE_LIST.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const cityRoutes = CITY_LIST.map((city) => ({
    url: `${SITE_URL}/${city.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes, ...cityRoutes].map((route) => ({
    ...route,
    lastModified: now,
  }));
}
