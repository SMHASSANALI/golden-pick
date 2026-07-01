import Image from "next/image";
import Link from "next/link";
import { PhoneIcon, StarIcon, ShieldCheckIcon, TagIcon, CheckBadgeIcon } from "../components/icons";
import QuickQuoteForm from "../components/QuickQuoteForm";
import MotionLink from "../components/MotionLink";
import PhoneCTA from "../components/PhoneCTA";
import Reveal from "../components/Reveal";
import { SERVICES } from "../services/servicesData";
import { CITIES } from "../[city]/citiesData";

export const metadata = {
  title: "Get a Free Quote | Goldenpick Florida Home Services",
  description: "Request emergency locksmith, garage door, window, or cleaning service across Florida.",
  robots: {
    index: false,
    follow: true,
  },
};

const VALUE_PROPS = [
  { icon: ShieldCheckIcon, label: "Licensed & Fully Insured" },
  { icon: TagIcon, label: "No Hidden Fees – Flat Rate Pricing" },
  { icon: CheckBadgeIcon, label: "100% Satisfaction Guaranteed" },
];

function buildHeadline(service, city) {
  if (service.urgent) {
    return `Emergency ${service.title}${city ? ` in ${city.name}` : ""} – On Site in 30 Minutes or Less!`;
  }
  return `${city ? `${city.name}'s` : "Florida's"} #1 Choice for ${service.title}`;
}

export default async function QuotePage({ searchParams }) {
  const params = await searchParams;
  const service = SERVICES[params?.service] ?? SERVICES.locksmith;
  const city = CITIES[params?.city];

  const headline = buildHeadline(service, city);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 px-4 sm:px-6">
        <span className="text-xl font-bold tracking-tight text-slate-900">
          Golden<span className="text-amber-500">pick</span>
        </span>
        <MotionLink
          href="tel:+18005551234"
          className="flex h-11 items-center gap-2 rounded-full bg-amber-500 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          <PhoneIcon className="h-4 w-4" />
          (800) 555-1234
        </MotionLink>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="relative flex flex-col items-center overflow-hidden bg-slate-950 px-4 py-16 text-center sm:px-6 sm:py-20">
          <Image
            src={service.image.hero}
            alt={service.image.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/60 to-slate-950/90" />

          <Reveal className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
            {service.urgent && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-4 py-1.5 text-sm font-semibold text-amber-200 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                Dispatch window: under 30 minutes
              </div>
            )}

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              {headline}
            </h1>
            <p className="text-lg leading-8 text-slate-200">{service.subheadline}</p>

            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-lg">
              <div className="flex text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-900">4.9/5</span>
              <span className="text-sm text-slate-500">(142 reviews)</span>
            </div>

            <ul className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              {VALUE_PROPS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-slate-100">
                  <Icon className="h-5 w-5 text-emerald-400" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <PhoneCTA label={service.urgent ? "Call Now — On-Site in 30 Min" : "Call for a Free Estimate"} />
            </div>
          </Reveal>
        </section>

        <section className="bg-slate-50 px-4 py-12 sm:px-6">
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
            <p className="text-sm font-medium text-slate-600">
              Prefer not to call right now?
            </p>
            <QuickQuoteForm ctaLabel={service.urgent ? "Request a Callback" : service.ctaLabel} />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500 sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} Goldenpick Home Services.{" "}
          <Link href="/" className="underline hover:text-slate-700">
            Visit full site
          </Link>
        </p>
      </footer>
    </div>
  );
}
