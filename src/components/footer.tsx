import type { Locale } from "@/lib/i18n";

export default function Footer({
  locale,
}: {
  locale: Locale;
}) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <span className="font-semibold text-slate-900">PADAVIATION</span> —{" "}
          {locale === "de"
            ? "Konzept-Website"
            : "Concept Website"}
        </div>

        <div>
          {locale === "de"
            ? "Erstellt als modernes Redesign-Konzept"
            : "Built as a modern redesign concept"}
        </div>
      </div>
    </footer>
  );
}