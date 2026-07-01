import Image from "next/image";
import Reveal from "./Reveal";
import PhoneCTA from "./PhoneCTA";

export default function CityHero({ city }) {
  const { name, region, dispatchNote, tagline, subheadline, image } = city;

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-slate-950">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/55 to-slate-950/90" />

      <Reveal className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 pt-28 pb-16 sm:px-6 sm:pt-32">
        <div
          role="status"
          className="flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-4 py-1.5 text-sm font-semibold text-amber-200 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
          </span>
          {dispatchNote}
        </div>

        <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">{region}</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
          {tagline}
        </h1>
        <p className="max-w-xl text-lg leading-8 text-slate-200">{subheadline}</p>

        <PhoneCTA label={`Call Now — Serving ${name}`} />

        <a
          href="#contact"
          className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-amber-300"
        >
          Get a Free Estimate in {name}
        </a>
      </Reveal>
    </section>
  );
}
