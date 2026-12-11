import { services } from "@/data/services";
import { serviceAreaText, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/links";

export function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 pb-24 pt-12 text-slate-300 md:pb-12">
      <div className="container-page grid gap-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">{site.name}</p>
          <p className="mt-3 leading-7">
            خبرة {site.experienceYears} سنة في تأسيس وتشطيب كافة أعمال السباكة. {serviceAreaText}
          </p>
        </div>

        <div>
          <p className="font-bold text-white">الخدمات</p>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-bold text-white">تواصل</p>
          <ul className="mt-3 space-y-2">
            <li>
              تليفون:{" "}
              <a href={telHref} dir="ltr" className="hover:text-white">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                واتساب
              </a>
            </li>
            <li>{site.serviceCities.join(" و")}</li>
          </ul>
        </div>
      </div>
      <p className="container-page mt-10 border-t border-slate-800 pt-6 text-sm text-slate-400">
        © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}
