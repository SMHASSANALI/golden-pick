"use client";

import { motion } from "motion/react";
import { PhoneIcon } from "./icons";

export default function PhoneCTA({
  label = "Call Now — Available 24/7",
  phoneDisplay = "(800) 555-1234",
  phoneHref = "tel:+18005551234",
  className = "",
}) {
  return (
    <motion.a
      href={phoneHref}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
      className={`group flex items-center gap-3 rounded-full bg-amber-500 py-3 pl-4 pr-6 shadow-xl shadow-amber-500/30 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-slate-950 sm:py-4 sm:pl-5 sm:pr-8 ${className}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950/10 sm:h-12 sm:w-12">
        <PhoneIcon className="h-6 w-6 text-slate-950" />
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-900/70">
          {label}
        </span>
        <span className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          {phoneDisplay}
        </span>
      </span>
    </motion.a>
  );
}
