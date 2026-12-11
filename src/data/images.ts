/**
 * The site's images (they live in public/images).
 *
 * To swap an image: put the new one in public/images under the same name,
 * and update width/height to its real dimensions.
 *
 * `alt` is the image description that Google reads (important for SEO).
 * TODO: review the descriptions and write what actually appears in each image.
 */
export type SiteImage = { src: string; width: number; height: number; alt: string };

export const heroImage: SiteImage = {
  src: "/images/hero.jpg",
  width: 678,
  height: 452,
  alt: "أعمال تأسيس وتشطيب سباكة في العاشر من رمضان",
};

/** One image per service: the key is the service slug from services.ts */
export const serviceImages: Record<string, SiteImage> = {
  "plumbing-installation": {
    src: "/images/plumbing-installation.jpg",
    width: 678,
    height: 452,
    alt: "تأسيس سباكة تغذية وصرف في العاشر من رمضان",
  },
  "bathroom-fixtures": {
    src: "/images/bathroom-fixtures.jpg",
    width: 592,
    height: 337,
    alt: "تركيب أطقم حمامات وخلاطات في العاشر من رمضان",
  },
  "concealed-mixers-wall-hung": {
    src: "/images/concealed-mixers-wall-hung.jpg",
    width: 544,
    height: 562,
    alt: "تركيب خلاطات دفن وشاسيه معلق في العاشر من رمضان",
  },
  "water-networks": {
    src: "/images/water-networks.jpg",
    width: 592,
    height: 337,
    alt: "تنفيذ شبكات مياه في العاشر من رمضان",
  },
  "turnkey-supervision": {
    src: "/images/turnkey.jpg",
    width: 500,
    height: 364,
    alt: "تشطيب سباكة وتسليم على المفتاح في العاشر من رمضان",
  },
};

/** The "our work" section */
export const gallery: SiteImage[] = [
  { src: "/images/work-1.jpg", width: 301, height: 281, alt: "من أعمال السباكة في العاشر من رمضان" },
  { src: "/images/work-4.jpg", width: 452, height: 678, alt: "تركيب أدوات صحية في حدائق العاشر من رمضان" },
  { src: "/images/work-5.jpg", width: 447, height: 447, alt: "أعمال سباكة في حدائق العاشر من رمضان" },
];
