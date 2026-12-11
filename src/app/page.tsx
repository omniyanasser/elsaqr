import type { Metadata } from "next";
import Image from "next/image";
import { ContactButtons } from "@/components/ContactButtons";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { gallery, heroImage, serviceImages } from "@/data/images";
import { services, type Faq } from "@/data/services";
import { serviceAreaText, site } from "@/data/site";

export const metadata: Metadata = {
  // `absolute` stops the name from being appended twice
  title: { absolute: `سباك في العاشر من رمضان | تأسيس وتشطيب سباكة | ${site.name}` },
  alternates: { canonical: "/" },
};

const reasons = [
  {
    icon: "tools" as const,
    title: `خبرة ${site.experienceYears} سنة`,
    text: "سنين طويلة في تأسيس وتشطيب السباكة للشقق والفلل والعمارات.",
  },
  {
    icon: "check" as const,
    title: "اختبار قبل قفل الحيطان",
    text: "كل الخطوط بتتعمل لها اختبار ضغط قبل البلاط، عشان مفيش مفاجآت بعد السكن.",
  },
  {
    icon: "shield" as const,
    title: "جودة وضمان",
    text: "خامات معروفة وشغل بأعلى معايير الجودة، والضمان بيتكتب في الاتفاق.",
  },
  {
    icon: "clock" as const,
    title: "إشراف مباشر واتفاق واضح",
    text: "متابعة بنفسنا لكل مرحلة، والشغل والسعر والمدة متفق عليهم قبل البدء.",
  },
];

const steps = [
  { title: "تواصل ومعاينة", text: "كلّمنا أو ابعت تفاصيل الشقة على الواتساب ونحدد ميعاد للمعاينة." },
  { title: "تخطيط واتفاق", text: "بنحدد أماكن الأجهزة والخامات ونتفق على السعر والمدة." },
  { title: "التأسيس والاختبار", text: "تمديد التغذية والصرف واختبار الضغط قبل البلاط." },
  { title: "التشطيب والتسليم", text: "تركيب الأطقم والخلاطات وتسليمك على المفتاح." },
];

const faqs: Faq[] = [
  {
    q: "بتشتغلوا في أنهي أماكن؟",
    a: serviceAreaText,
  },
  {
    q: "سعر تأسيس السباكة بيتحسب إزاي؟",
    a: "بيعتمد على عدد الحمامات والمطبخ ونوع الخامات وحجم الشغل، وبيتحدد بعد المعاينة. وكل حاجة بتتكتب في الاتفاق قبل ما نبدأ.",
  },
  {
    q: "بتشتغلوا في الشقق بس؟",
    a: "لأ. بنشتغل في الشقق والفلل والعمارات والمحلات، سواء تشطيب جديد أو تجديد سباكة قديمة.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: the first section and the most important one for SEO. The H1 carries the main keyword. */}
      <section id="top" className="bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
              <Icon name="pin" className="size-4" />
              {site.serviceCities.join(" و")}
            </p>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              سباك في العاشر من رمضان
              <span className="block text-brand-600">تأسيس وتشطيب وتسليم على المفتاح</span>
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              {site.name}، خبرة {site.experienceYears} سنة في تأسيس وتشطيب كافة أعمال السباكة (تغذية وصرف)،
              وتركيب أطقم الحمامات والخلاطات والدفن والشاسيهات المعلقة، وتنفيذ شبكات المياه بأعلى معايير
              الجودة والضمان.
            </p>
            <div className="mt-8">
              <ContactButtons />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-slate-700">
              {[`خبرة ${site.experienceYears} سنة`, "شغل بالضمان"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Icon name="check" className="size-5 text-whatsapp" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Image
            src={heroImage.src}
            width={heroImage.width}
            height={heroImage.height}
            alt={heroImage.alt}
            preload
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
          />
        </div>
      </section>

      {/* Services: each service in its own section, with an image and details */}
      <section id="services" className="container-page py-16">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">خدمات السباكة في العاشر من رمضان</h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
          من أول تأسيس التغذية والصرف لحد تسليم الشقة على المفتاح.
        </p>
        <div className="mt-10 space-y-8">
          {services.map((s, i) => {
            const img = serviceImages[s.slug];
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid items-center gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-5"
              >
                {img && (
                  <Image
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={img.alt}
                    className={`h-56 w-full object-cover sm:h-72 md:col-span-2 md:h-full ${i % 2 ? "md:order-last" : ""}`}
                  />
                )}
                <div className="p-6 md:col-span-3 md:p-8">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">{s.name}</h3>
                  <p className="mt-3 leading-8 text-slate-600">{s.description}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-2 leading-7">
                        <Icon name="check" className="mt-1 size-5 shrink-0 text-whatsapp" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBanner />

      {/* Why us */}
      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">ليه {site.name}؟</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl bg-slate-50 p-6">
                <Icon name={r.icon} className="size-8 text-brand-600" />
                <h3 className="mt-3 text-lg font-bold">{r.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our work */}
      <section id="work" className="container-page py-16">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">من أعمالنا</h2>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
          {gallery.map((img) => (
            <Image
              key={img.src}
              src={img.src}
              width={img.width}
              height={img.height}
              alt={img.alt}
              className="aspect-square w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      </section>

      {/* Work steps */}
      <section id="steps" className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">مراحل الشغل</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <span className="grid size-10 place-items-center rounded-full bg-brand-600 text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service area */}
      <section id="areas" className="container-page py-16">
        <div className="rounded-3xl border border-brand-100 bg-brand-50 p-6 sm:p-8 md:p-10">
          <h2 className="flex items-center gap-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            <Icon name="pin" className="size-7 shrink-0 text-brand-600 sm:size-8" />
            أماكن الشغل
          </h2>
          <p className="mt-4 text-lg font-semibold leading-8 text-slate-700 sm:text-xl sm:leading-9">
            {serviceAreaText}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">أسئلة شائعة</h2>
          <div className="mt-8 max-w-3xl">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-page py-16">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">رقم سباك في العاشر من رمضان</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-8 text-slate-600">
              اتصل أو ابعت تفاصيل الشغل على الواتساب (نوع الشغل، عدد الحمامات، والمرحلة اللي الشقة فيها)،
              ونحدد ميعاد للمعاينة.
            </p>
            <ContactButtons />
            <ul className="space-y-4 text-lg">
              <li className="flex items-center gap-3">
                <Icon name="phone" className="size-6 text-brand-600" />
                <a href={`tel:${site.phone}`} dir="ltr" className="inline-block py-2 font-bold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="pin" className="size-6 shrink-0 text-brand-600" />
                {serviceAreaText}
              </li>
            </ul>
          </div>
          <WhatsAppForm />
        </div>
      </section>
    </>
  );
}
