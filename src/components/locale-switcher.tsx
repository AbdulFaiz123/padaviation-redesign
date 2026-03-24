"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LocaleSwitcher({
  locale,
  className = "",
}: {
  locale: "en" | "de";
  className?: string;
}) {
  const pathname = usePathname();

  const switchedPath = (targetLocale: "en" | "de") => {
    const segments = pathname.split("/");
    segments[1] = targetLocale;
    return segments.join("/") || `/${targetLocale}`;
  };

  return (
    <div className={`rounded-full border border-slate-200 p-1 ${className}`}>
      <Link
        href={switchedPath("en")}
        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
          locale === "en" ? "bg-slate-900 text-white" : "text-slate-600"
        }`}
      >
        EN
      </Link>
      <Link
        href={switchedPath("de")}
        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
          locale === "de" ? "bg-slate-900 text-white" : "text-slate-600"
        }`}
      >
        DE
      </Link>
    </div>
  );
}