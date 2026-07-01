"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function ZipChecker() {
  const [zip, setZip] = useState("");
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setStatus("invalid");
      return;
    }
    setStatus("available");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-start"
      noValidate
    >
      <div className="flex-1">
        <label htmlFor="zip-input" className="sr-only">
          ZIP code
        </label>
        <input
          id="zip-input"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          placeholder="Enter ZIP code"
          value={zip}
          onChange={(e) => {
            setZip(e.target.value.replace(/\D/g, ""));
            setStatus(null);
          }}
          className="h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
        />
        {status === "invalid" && (
          <p role="alert" className="mt-1.5 text-sm text-red-600">
            Please enter a valid 5-digit Florida ZIP code.
          </p>
        )}
        {status === "available" && (
          <p className="mt-1.5 text-sm font-medium text-emerald-700">
            Great news — Goldenpick services your area!
          </p>
        )}
      </div>
      <motion.button
        type="submit"
        whileTap={{ scale: 0.96 }}
        className="h-12 shrink-0 rounded-xl bg-slate-900 px-6 text-base font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/40 focus:ring-offset-2"
      >
        Check Availability
      </motion.button>
    </form>
  );
}
