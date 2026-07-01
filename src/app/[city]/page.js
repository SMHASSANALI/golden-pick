import { notFound } from "next/navigation";
import PageShell from "../components/PageShell";
import CityHero from "../components/CityHero";
import FAQSection from "../components/FAQSection";
import PillLinks from "../components/PillLinks";
import ContactCta from "../components/ContactCta";
import JsonLd from "../components/JsonLd";
import { CITIES, CITY_LIST } from "./citiesData";
import { SERVICE_LIST } from "../services/servicesData";
import { SITE_URL, buildFaqSchema, buildCityServiceSchema } from "../lib/seo";

export function generateStaticParams() {
  return CITY_LIST.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  const city = CITIES[citySlug];
  if (!city) return {};

  const url = `${SITE_URL}/${city.slug}`;
  const title = city.metaTitle;
  const description = city.metaDescription;

  return {
    title,
    description,
    keywords: city.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Goldenpick",
      images: [{ url: city.image.src }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [city.image.src],
    },
  };
}

export default async function CityPage({ params }) {
  const { city: citySlug } = await params;
  const city = CITIES[citySlug];
  if (!city) notFound();

  const neighborhoodPills = city.neighborhoods.map((name) => ({ label: name }));
  const serviceLinks = SERVICE_LIST.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.title,
  }));

  return (
    <PageShell>
      <JsonLd data={buildCityServiceSchema({ city })} />
      <JsonLd data={buildFaqSchema(city.faqs)} />

      <CityHero city={city} />

      <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6">
        <p className="text-lg leading-8 text-slate-600">{city.localNote}</p>
      </section>

      <PillLinks title={`Services Available in ${city.name}`} items={serviceLinks} />
      <PillLinks title={`Neighborhoods We Serve in ${city.region}`} items={neighborhoodPills} />
      <FAQSection faqs={city.faqs} title={`${city.name} FAQs`} />
      <ContactCta />
    </PageShell>
  );
}
