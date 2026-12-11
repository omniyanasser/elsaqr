import { site } from "@/data/site";

export const telHref = `tel:${site.phone}`;

/** A WhatsApp link with a pre-filled message. */
export function whatsappHref(message = `السلام عليكم، محتاج سباك في ${site.city}`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Absolute URL for a path (used in Schema and the sitemap). */
export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
