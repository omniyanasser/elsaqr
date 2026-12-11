import { ContactButtons } from "@/components/ContactButtons";

export function CtaBanner({
  title = "محتاج سباك لشقتك أو مشروعك؟",
  text = "كلّمني أو ابعت تفاصيل الشغل على الواتساب، ونحدد ميعاد للمعاينة.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="container-page my-16">
      <div className="rounded-3xl bg-gradient-to-l from-brand-800 to-brand-600 p-6 text-white sm:p-8 md:p-12">
        <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-white">{text}</p>
        <div className="mt-6">
          <ContactButtons message={message} onDark />
        </div>
      </div>
    </section>
  );
}
