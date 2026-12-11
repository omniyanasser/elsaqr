import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { plumberSchema } from "@/lib/schema";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `سباك في ${site.city} | ${site.name}`,
    // Every page's title gets the plumber's name appended automatically
    template: `%s | ${site.name}`,
  },
  description: `سباك في العاشر من رمضان وحدائق العاشر بخبرة ${site.experienceYears} سنة: تأسيس وتشطيب سباكة تغذية وصرف، أطقم حمامات وخلاطات دفن وشاسيهات معلقة، شبكات مياه بالضمان، وتسليم على المفتاح.`,
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: site.name,
    images: [{ url: "/images/hero.jpg" }],
  },
  formatDetection: { telephone: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={plumberSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
