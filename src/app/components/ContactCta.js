import Image from "next/image";
import Reveal from "./Reveal";
import MotionLink from "./MotionLink";
import { PhoneIcon } from "./icons";
import { CONTACT_IMAGE } from "./images";

export default function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-20 relative isolate overflow-hidden bg-slate-950">
      <Image
        src={CONTACT_IMAGE.src}
        alt={CONTACT_IMAGE.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/75" />

      <Reveal className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready When You Are — Day or Night
        </h2>
        <p className="max-w-xl text-lg text-slate-200">
          Emergency locksmith and garage door help arrives fast. Planned
          cleaning and window projects get a free estimate within 24 hours.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <MotionLink
            href="tel:+18005551234"
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-amber-500 px-8 text-base font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            <PhoneIcon className="h-5 w-5" />
            (800) 555-1234
          </MotionLink>
          <MotionLink
            href="mailto:hello@goldenpick.com"
            className="flex h-14 items-center justify-center rounded-full border-2 border-white px-8 text-base font-semibold text-white transition-colors hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Get a Free Estimate
          </MotionLink>
        </div>
      </Reveal>
    </section>
  );
}
