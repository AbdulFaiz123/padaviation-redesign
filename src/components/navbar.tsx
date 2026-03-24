import Link from "next/link";
import LocaleSwitcher from "./locale-switcher";
import MobileMenu from "./mobile-menu";
import type { Locale } from "@/lib/i18n";

export default function Navbar({
  locale,
  t,
}: {
  locale: Locale;
  t: {
    brand: string;
    subbrand: string;
    nav: {
      fleet: string;
      services: string;
      whyUs: string;
      contact: string;
      requestOffer: string;
    };
  };
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href={`/${locale}`}>
          <div className="text-lg font-semibold tracking-[0.18em] text-slate-900">
            {t.brand}
          </div>
          <div className="text-xs uppercase tracking-[0.22em] text-slate-500">
            {t.subbrand}
          </div>
        </Link>

            <nav className="hidden gap-8 text-sm text-slate-600 md:flex">
              <a href="#fleet" className="transition hover:text-slate-900">
            {t.nav.fleet}
          </a>  
          <a href="#services" className="transition hover:text-slate-900">
            {t.nav.services}
          </a>
          <a href="#why" className="transition hover:text-slate-900">
            {t.nav.whyUs}
          </a>
          <a href="#contact" className="transition hover:text-slate-900">
            {t.nav.contact}
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
        <LocaleSwitcher locale={locale} className="hidden sm:flex" />          <a
            href="#contact"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            {t.nav.requestOffer}
          </a>
        </div>

        <MobileMenu locale={locale} t={t} />
      </div>
    </header>
  );
}