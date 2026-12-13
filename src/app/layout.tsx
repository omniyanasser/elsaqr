import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { plumberSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

/** Meta description: exactly 160 characters — services + both service areas + phone. */
const description = `${site.seoName} في العاشر من رمضان وحدائق العاشر: تأسيس وتشطيب سباكة، تركيب أطقم حمامات وخلاطات، شبكات مياه بالضمان وتسليم على المفتاح. خبرة ${site.experienceYears} سنة. اتصل 01095678617`;

/** The <title> used for the home page (also reused for Open Graph / Twitter). */
const pageTitle = `${site.seoName} في ${site.city} | تأسيس وتشطيب سباكة`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageTitle,
    // Every page's title gets the plumber's name appended automatically
    template: `%s | ${site.seoName}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: site.seoName,
    url: "/",
    title: pageTitle,
    description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: `${site.seoName} — سباكة في العاشر من رمضان وحدائق العاشر`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: ["/images/og.png"],
  },
  formatDetection: { telephone: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={websiteSchema()} />
        <JsonLd data={plumberSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
