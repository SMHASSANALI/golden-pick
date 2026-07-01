import PageShell from "./components/PageShell";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Trust from "./components/Trust";
import ContactCta from "./components/ContactCta";
import JsonLd from "./components/JsonLd";
import { SITE_URL, buildLocalBusinessSchema } from "./lib/seo";

const title = "Goldenpick | 24/7 Locksmith, Garage Door, Windows & Cleaning in Florida";
const description =
  "Florida's trusted home services team: 24/7 emergency locksmith and garage door repair, hurricane-ready impact windows, and home cleaning. On-site in 30 minutes.";

export const metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Goldenpick",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={buildLocalBusinessSchema()} />
      <Hero />
      <Services />
      <Trust />
      <ContactCta />
    </PageShell>
  );
}
