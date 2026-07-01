import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { ChevronRightIcon } from "./icons";
import { SERVICE_LIST } from "../services/servicesData";

export default function Services({ showViewAll = true }) {
  return (
    <section id="services" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Everything Your Home Needs, One Trusted Team
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Whether it&apos;s a locked-out emergency or a planned home upgrade,
          pick the service below to get started.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_LIST.map((service, index) => {
          const { slug, icon: Icon, title, subheadline, ctaLabel, ctaHref, urgent, image } = service;
          return (
            <Reveal key={slug} delay={index * 0.08} className="h-full">
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/services/${slug}`} className="relative block h-44 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />
                  <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-amber-700 shadow">
                    <Icon className="h-5 w-5" />
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <Link href={`/services/${slug}`} className="text-lg font-semibold text-slate-900 hover:text-amber-600">
                    {title}
                  </Link>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{subheadline}</p>
                  <a
                    href={ctaHref}
                    className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold ${
                      urgent ? "text-red-600 hover:text-red-700" : "text-slate-900 hover:text-amber-600"
                    }`}
                  >
                    {ctaLabel}
                    <ChevronRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {showViewAll && (
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-amber-600"
          >
            View all services
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
