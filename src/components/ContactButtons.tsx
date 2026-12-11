import { Icon } from "@/components/Icon";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/links";

/**
 * The "Call" and "WhatsApp" buttons, reused all over the site.
 * On mobile they fill the full width (easier to tap), and from sm up they sit side by side.
 */
export function ContactButtons({
  message,
  onDark = false,
}: {
  message?: string;
  /** On a dark background the call button turns white. */
  onDark?: boolean;
}) {
  const base =
    "inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3.5 text-base font-bold shadow-sm transition sm:w-auto sm:px-6 sm:text-lg";
  const callColors = onDark
    ? "bg-white text-brand-700 hover:bg-brand-50"
    : "bg-brand-600 text-white hover:bg-brand-700";
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={telHref} className={`${base} ${callColors}`}>
        <Icon name="phone" className="size-5 shrink-0" />
        اتصل الآن
        <span dir="ltr" className="font-medium">
          {site.phoneDisplay}
        </span>
      </a>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-whatsapp text-white hover:brightness-95`}
      >
        <Icon name="whatsapp" className="size-5 shrink-0" />
        كلّمنا واتساب
      </a>
    </div>
  );
}
