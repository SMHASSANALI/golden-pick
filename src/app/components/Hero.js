import Image from "next/image";
import ZipChecker from "./ZipChecker";
import Reveal from "./Reveal";
import PhoneCTA from "./PhoneCTA";
import { HERO_IMAGE } from "./images";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
      <Image
        src={HERO_IMAGE.src}
        alt={HERO_IMAGE.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/55 to-slate-950/90" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 pt-28 pb-16 sm:px-6 sm:pt-32">
        <Reveal>
          <div
            role="status"
            className="flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-4 py-1.5 text-sm font-semibold text-amber-200 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
            </span>
            Live Dispatch: Locksmith &amp; Garage response under 30 minutes
          </div>
        </Reveal>

        <Reveal delay={0.1} className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.05]">
            Your Trusted Choice for Florida Home Services
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">
            Locksmith, Garage Doors, Doors &amp; Windows, and Cleaning — one
            trusted local team serving homeowners across Florida, 24/7 for
            emergencies.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <PhoneCTA />
        </Reveal>

        <Reveal delay={0.3} className="w-full max-w-md">
          <p className="mb-2 text-sm font-medium text-slate-300">
            Planning ahead instead? Check availability or request a free estimate:
          </p>
          <ZipChecker />
          <a
            href="#contact"
            className="mt-3 inline-block text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-amber-300"
          >
            Get a Free Estimate
          </a>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center motion-safe:animate-bounce">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7 text-white/70"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
