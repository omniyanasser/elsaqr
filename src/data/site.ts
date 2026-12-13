/**
 * All of the plumber's details live here.
 * Change this file and the whole site (text, SEO, Schema) updates automatically.
 */
export const site = {
  /**
   * The site's URL on Cloudflare Pages, without a trailing slash.
   * Important: it goes into the canonical and the sitemap. If you change the project name or buy a domain, change it here.
   */
  url: "https://sabbak-elsaqr.pages.dev",

  /** The name exactly as it appears on the site (no "أسطى" / company / establishment). */
  name: "الصقر",
  /** The name used in <title>, meta description, Open Graph and Schema so Google shows "سباك الصقر". */
  seoName: "سباك الصقر",
  tagline: "تأسيس وتشطيب سباكة في العاشر من رمضان",

  city: "العاشر من رمضان",
  governorate: "الشرقية",
  /** Cities he covers (all of their districts and neighborhoods). */
  serviceCities: ["العاشر من رمضان", "حدائق العاشر من رمضان"],

  experienceYears: 15,

  /** Phone in international format (used for links and Schema). */
  phone: "+201095678617",
  /** Phone as visitors read it. */
  phoneDisplay: "0109 567 8617",
  /** WhatsApp number: digits only, country code first, no + and no leading 0. */
  whatsapp: "201095678617",
} as const;

/** The service-area sentence, used in more than one place. */
export const serviceAreaText = `بنشتغل في جميع الأحياء والمجاورات بمدينة ${site.serviceCities[0]} ومدينة ${site.serviceCities[1]}.`;
