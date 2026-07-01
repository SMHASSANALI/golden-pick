import Image from "next/image";
import Reveal from "./Reveal";
import PhoneCTA from "./PhoneCTA";

export default function ServiceHero({ service }) {
  const { icon: Icon, title, tagline, subheadline, image, urgent, ctaLabel, ctaHref } = service;

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-slate-950">
      <Image
        src={image.hero}
        alt={image.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/55 to-slate-950/90" />

      <Reveal className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 pt-28 pb-16 sm:px-6 sm:pt-32">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 backdrop-blur-sm">
          <Icon className="h-6 w-6" />
        </span>
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
          {title}
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
          {tagline}
        </h1>
        <p className="max-w-xl text-lg leading-8 text-slate-200">{subheadline}</p>

        <PhoneCTA
          label={urgent ? "Call Now — On-Site in 30 Min" : "Call for a Free Estimate"}
        />

        {urgent ? (
          <a
            href="#contact"
            className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-amber-300"
          >
            Prefer to schedule instead?
          </a>
        ) : (
          <a
            href={ctaHref}
            className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-amber-300"
          >
            {ctaLabel}
          </a>
        )}
      </Reveal>
    </section>
  );
}
