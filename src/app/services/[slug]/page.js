import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import ServiceHero from "../../components/ServiceHero";
import ServiceHighlights from "../../components/ServiceHighlights";
import PricingTable from "../../components/PricingTable";
import ProcessSteps from "../../components/ProcessSteps";
import FAQSection from "../../components/FAQSection";
import PillLinks from "../../components/PillLinks";
import ContactCta from "../../components/ContactCta";
import JsonLd from "../../components/JsonLd";
import { SERVICES, SERVICE_LIST } from "../servicesData";
import { CITY_LIST } from "../../[city]/citiesData";
import { SITE_URL, buildFaqSchema, buildServiceSchema } from "../../lib/seo";

export function generateStaticParams() {
  return SERVICE_LIST.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICES[slug];
  if (!service) return {};

  const url = `${SITE_URL}/services/${service.slug}`;
  const title = service.metaTitle;
  const description = service.metaDescription;

  return {
    title,
    description,
    keywords: service.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Goldenpick",
      images: [{ url: service.image.hero }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [service.image.hero],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = SERVICES[slug];
  if (!service) notFound();

  const cityLinks = CITY_LIST.map((city) => ({ href: `/${city.slug}`, label: city.name }));

  return (
    <PageShell>
      <JsonLd data={buildServiceSchema({ service })} />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      <ServiceHero service={service} />
      <ServiceHighlights title={service.title} highlights={service.highlights} />
      <PricingTable items={service.pricing} note={service.pricingNote} />
      <ProcessSteps steps={service.process} />
      <PillLinks title={`${service.title} Available in These Florida Cities`} items={cityLinks} />
      <FAQSection faqs={service.faqs} title={`${service.title} FAQs`} />
      <ContactCta />
    </PageShell>
  );
}
