import PageShell from "../components/PageShell";
import Services from "../components/Services";
import ContactCta from "../components/ContactCta";
import JsonLd from "../components/JsonLd";
import { SITE_URL, buildLocalBusinessSchema } from "../lib/seo";

const title = "All Florida Home Services | Locksmith, Garage Door, Windows & Cleaning | Goldenpick";
const description =
  "Locksmith, Garage Door, Doors & Windows, and Cleaning services across Florida — pick a service to see pricing, coverage, and availability.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/services`,
    siteName: "Goldenpick",
    locale: "en_US",
    type: "website",
  },
};

export default function ServicesIndexPage() {
  return (
    <PageShell transparent={false}>
      <JsonLd data={buildLocalBusinessSchema()} />
      <Services showViewAll={false} />
      <ContactCta />
    </PageShell>
  );
}
