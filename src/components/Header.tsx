import { Icon } from "@/components/Icon";
import { MobileMenu } from "@/components/MobileMenu";
import { site } from "@/data/site";
import { telHref } from "@/lib/links";

/** Links to the sections of the page (it's all one page). */
const nav = [
  { href: "#services", label: "الخدمات" },
  { href: "#work", label: "أعمالنا" },
  { href: "#steps", label: "مراحل الشغل" },
  { href: "#faq", label: "أسئلة شائعة" },
  { href: "#contact", label: "تواصل" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-2 font-extrabold text-brand-800">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
            <Icon name="tools" className="size-5" />
          </span>
          <span className="min-w-0 text-lg leading-tight">
            {site.name}
            <span className="block truncate text-xs font-medium text-slate-500">{site.tagline}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 font-semibold text-slate-700 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-brand-600">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 font-bold text-white hover:bg-brand-700 sm:inline-flex"
          >
            <Icon name="phone" className="size-4" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>

          <MobileMenu items={nav} />
        </div>
      </div>
    </header>
  );
}
