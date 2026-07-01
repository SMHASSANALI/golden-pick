"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function QuickQuoteForm({ ctaLabel }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex w-full max-w-sm flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center shadow-xl"
      >
        <p className="text-lg font-semibold text-emerald-800">You&apos;re all set!</p>
        <p className="text-sm text-emerald-700">
          Expect a text from Goldenpick within 2 minutes to confirm your quote.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
      noValidate
    >
      <div>
        <label htmlFor="qf-name" className="mb-1 block text-sm font-medium text-slate-700">
          Name
        </label>
        <input
          id="qf-name"
          type="text"
          required
          autoComplete="name"
          className="h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
        />
      </div>
      <div>
        <label htmlFor="qf-phone" className="mb-1 block text-sm font-medium text-slate-700">
          Phone
        </label>
        <input
          id="qf-phone"
          type="tel"
          required
          autoComplete="tel"
          className="h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
        />
      </div>
      <div>
        <label htmlFor="qf-zip" className="mb-1 block text-sm font-medium text-slate-700">
          ZIP Code
        </label>
        <input
          id="qf-zip"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          required
          autoComplete="postal-code"
          className="h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
        />
      </div>
      <motion.button
        type="submit"
        whileTap={{ scale: 0.96 }}
        className="mt-2 h-14 rounded-full bg-amber-500 text-base font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
      >
        {ctaLabel}
      </motion.button>
    </form>
  );
}
