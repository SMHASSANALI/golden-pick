"use client";

import { motion } from "motion/react";
import { PhoneIcon } from "./icons";

export default function MobileCallBar() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <motion.a
        href="tel:+18005551234"
        whileTap={{ scale: 0.97 }}
        className="flex h-16 w-full items-center justify-center gap-2 bg-amber-500 text-base font-bold text-slate-950 active:bg-amber-400"
      >
        <PhoneIcon className="h-5 w-5" />
        Call Now — (800) 555-1234
      </motion.a>
    </motion.div>
  );
}
