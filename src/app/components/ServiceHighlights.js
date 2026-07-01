import { CheckBadgeIcon } from "./icons";

export default function ServiceHighlights({ title, highlights }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        What&apos;s Included with {title}
      </h2>
      <ul className="mt-8 flex flex-col gap-4">
        {highlights.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base leading-7 text-slate-700">
            <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
