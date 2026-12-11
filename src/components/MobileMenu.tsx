"use client";

import { useRef } from "react";
import { Icon } from "@/components/Icon";

/** Mobile menu: opens with <details>, and closes on its own when a link is tapped. */
export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");

  return (
    <details ref={ref} className="relative lg:hidden">
      <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-lg border border-slate-200 [&::-webkit-details-marker]:hidden">
        <Icon name="menu" />
        <span className="sr-only">القائمة</span>
      </summary>
      <nav className="absolute left-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={close}
            className="block rounded-lg px-4 py-3 font-semibold hover:bg-slate-100"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
