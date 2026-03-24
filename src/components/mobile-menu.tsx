"use client";

import Link from "next/link";
import { useState } from "react";
import LocaleSwitcher from "./locale-switcher";
import type { Locale } from "@/lib/i18n";

export default function MobileMenu({
  locale,
  t,
}: {
  locale: Locale;
  t: {
    nav: {
      fleet: string;
      services: string;
      whyUs: string;
      contact: string;
      requestOffer: string;
    };
    mobileMenu?: {
      menu: string;
      close: string;
    };
  };
}) {
  const [open, setOpen] = useState(false);

  const mobileText =
    t.mobileMenu ??
    (locale === "de"
      ? {
          menu: "Menü",
          close: "Schließen",
          fleet: "Flotte",
        }
      : {
          menu: "Menu",
          close: "Close",
          fleet: "Fleet",
        });

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
      >
        {mobileText.menu}
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
              PADAVIATION
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              {mobileText.close}
            </button>
          </div>

          <div className="flex flex-col gap-8 px-6 py-8">
            <LocaleSwitcher locale={locale} className="flex w-fit" />

            <div className="flex flex-col gap-4 text-lg font-medium text-slate-900">
              <a
                href="#fleet"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-2 py-3 transition hover:bg-slate-50"
              >
                {t.nav.fleet}
              </a>

              <a
                href="#services"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-2 py-3 transition hover:bg-slate-50"
              >
                {t.nav.services}
              </a>

              <a
                href="#why"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-2 py-3 transition hover:bg-slate-50"
              >
                {t.nav.whyUs}
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-2 py-3 transition hover:bg-slate-50"
              >
                {t.nav.contact}
              </a>
            </div>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-fit rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              {t.nav.requestOffer}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}