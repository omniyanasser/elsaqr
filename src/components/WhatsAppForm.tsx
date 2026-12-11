"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/links";

/**
 * A "request a service" form that needs no server:
 * it builds a WhatsApp message from what the visitor typed and opens WhatsApp ready to send.
 */
export function WhatsAppForm() {
  const [name, setName] = useState("");
  const [city, setCity] = useState<string>(site.serviceCities[0]);
  const [district, setDistrict] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "السلام عليكم، عايز أستفسر عن شغل سباكة.",
      name && `الاسم: ${name}`,
      `المكان: ${[district, city].filter(Boolean).join("، ")}`,
      service && `الخدمة: ${service}`,
      details && `التفاصيل: ${details}`,
    ].filter(Boolean);
    window.open(whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <label className="block font-semibold">
        اسمك
        <input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">
          المدينة
          <select value={city} onChange={(e) => setCity(e.target.value)} className={field}>
            {site.serviceCities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold">
          الحي / المجاورة
          <input
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className={field}
            placeholder="مثلاً: الحي 16 - مجاورة 2"
          />
        </label>
      </div>

      <label className="block font-semibold">
        الخدمة
        <select value={service} onChange={(e) => setService(e.target.value)} className={field}>
          <option value="">اختار الخدمة</option>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>حاجة تانية</option>
        </select>
      </label>

      <label className="block font-semibold">
        تفاصيل الشغل
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={4}
          className={field}
          placeholder="مثلاً: تأسيس حمامين ومطبخ لشقة جديدة على المحارة"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-lg font-bold text-white hover:brightness-95"
      >
        <Icon name="whatsapp" className="size-5" />
        ابعت الطلب على الواتساب
      </button>
      <p className="text-center text-sm text-slate-500">
        الواتساب هيفتح والرسالة جاهزة. ممكن تبعت صور الشقة أو الرسم كمان.
      </p>
    </form>
  );
}
