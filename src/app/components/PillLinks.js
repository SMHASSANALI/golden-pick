import Link from "next/link";
import Reveal from "./Reveal";

export default function PillLinks({ title, items }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Reveal>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {items.map((item) =>
            item.href ? (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className="rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-600"
              >
                {item.label}
              </span>
            )
          )}
        </div>
      </Reveal>
    </section>
  );
}
