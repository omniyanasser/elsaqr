import Link from "next/link";
import { ContactButtons } from "@/components/ContactButtons";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <p className="text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">الصفحة دي مش موجودة</h1>
      <p className="mt-3 text-slate-600">
        ارجع{" "}
        <Link href="/" className="font-bold text-brand-600 underline">
          للصفحة الرئيسية
        </Link>{" "}
        أو كلّمني على طول.
      </p>
      <div className="mt-8 flex justify-center">
        <ContactButtons />
      </div>
    </section>
  );
}
