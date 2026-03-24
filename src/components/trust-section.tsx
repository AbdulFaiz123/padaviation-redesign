export default function TrustSection({
  locale,
}: {
  locale: "en" | "de";
}) {
  const content =
    locale === "de"
      ? {
          label: "Vertrauen",
          title: "Ein digitaler Auftritt, der zur Branche passt.",
          text: "In der Business Aviation zählt der erste Eindruck. Dieses Konzept setzt auf Klarheit, Eleganz und eine hochwertige Nutzerführung.",
          items: [
            "Klares Premium-Design",
            "Zweisprachige Struktur",
            "Mobil optimiert",
            "Für spätere Erweiterung vorbereitet",
          ],
        }
      : {
          label: "Trust",
          title: "A digital presence that fits the industry.",
          text: "In business aviation, first impressions matter. This concept focuses on clarity, elegance, and a premium user journey.",
          items: [
            "Clean premium design",
            "Bilingual structure",
            "Mobile optimized",
            "Ready for future expansion",
          ],
        };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
            {content.label}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            {content.text}
          </p>
        </div>

        <div className="grid gap-4">
          {content.items.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-700"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}