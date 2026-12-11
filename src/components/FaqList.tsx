import type { Faq } from "@/data/services";

/** Frequently asked questions, built with <details> so they open without JavaScript and Google can read them. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-xl border border-slate-200 bg-white p-5 open:shadow-sm">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-slate-800 sm:text-lg [&::-webkit-details-marker]:hidden">
            <h3>{f.q}</h3>
            <span className="text-2xl text-brand-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-8 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
