import { Icon } from "@/components/Icon";
import { telHref, whatsappHref } from "@/lib/links";

/**
 * Contact buttons that stay visible on every page.
 * On mobile: a bar pinned to the bottom of the screen. On desktop: round buttons in the corner.
 */
export function FloatingContact() {
  return (
    <>
      {/* Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white md:hidden">
        <a href={telHref} className="flex items-center justify-center gap-2 bg-brand-600 py-3.5 font-bold text-white">
          <Icon name="phone" className="size-5" />
          اتصل الآن
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-whatsapp py-3.5 font-bold text-white"
        >
          <Icon name="whatsapp" className="size-5" />
          واتساب
        </a>
      </div>

      {/* Desktop */}
      <div className="fixed bottom-6 left-6 z-50 hidden flex-col gap-3 md:flex">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل واتساب"
          className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg transition hover:scale-105"
        >
          <Icon name="whatsapp" className="size-7" />
        </a>
        <a
          href={telHref}
          aria-label="اتصل الآن"
          className="grid size-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg transition hover:scale-105"
        >
          <Icon name="phone" className="size-6" />
        </a>
      </div>
    </>
  );
}
