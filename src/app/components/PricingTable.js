import Reveal from "./Reveal";

export default function PricingTable({ items, note }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Typical Pricing
        </h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <tbody>
              {items.map((item, i) => (
                <tr key={item.label} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-5 py-4 font-medium text-slate-700">{item.label}</td>
                  <td className="px-5 py-4 text-right font-semibold text-slate-900">{item.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="mt-4 text-sm leading-6 text-slate-500">{note}</p>}
      </Reveal>
    </section>
  );
}
