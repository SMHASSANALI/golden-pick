import Image from "next/image";
import Reveal from "./Reveal";
import { StarIcon, ShieldCheckIcon, TagIcon, CheckBadgeIcon } from "./icons";
import { TRUST_IMAGE } from "./images";

const BADGES = [
  { icon: ShieldCheckIcon, label: "Licensed & Fully Insured" },
  { icon: TagIcon, label: "No Hidden Fees — Flat Rate Pricing" },
  { icon: CheckBadgeIcon, label: "100% Satisfaction Guaranteed" },
];

const REVIEWS = [
  {
    quote:
      "Locked out at 11pm and a technician was at my door in 20 minutes. Professional, fast, and fairly priced.",
    author: "Maria R.",
    city: "Tampa, FL",
  },
  {
    quote:
      "Our impact windows held up perfectly through hurricane season. Clean install, great communication.",
    author: "David K.",
    city: "Orlando, FL",
  },
  {
    quote:
      "Booked a deep clean online in two minutes and got a confirmation text right away. Spotless results.",
    author: "Angela P.",
    city: "Miami, FL",
  },
];

export default function Trust() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl lg:order-1">
            <Image
              src={TRUST_IMAGE.src}
              alt={TRUST_IMAGE.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="order-1 flex flex-col items-start gap-4 lg:order-2">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <div className="flex text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-900">4.9/5 stars</span>
              <span className="text-sm text-slate-500">(142 Google reviews)</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Florida Homeowners Trust Goldenpick
            </h2>
            <p className="text-lg text-slate-600">
              From the Panhandle to the Keys, homeowners call Goldenpick when
              they need it done right, the first time.
            </p>
            <ul className="flex flex-col gap-3">
              {BADGES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Icon className="h-5 w-5 text-emerald-600" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map(({ quote, author, city }, index) => (
            <Reveal key={author} delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-6 text-slate-600">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-slate-900">
                  {author} <span className="font-normal text-slate-500">— {city}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
