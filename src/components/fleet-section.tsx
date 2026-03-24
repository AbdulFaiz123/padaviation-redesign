export default function FleetSection({
  locale,
}: {
  locale: "en" | "de";
}) {
  const content =
    locale === "de"
      ? {
          label: "Flotte",
          title: "Für unterschiedliche Reiseanforderungen konzipiert.",
          text: "Diese Sektion zeigt, wie eine moderne Flottenpräsentation für Charter- und Management-Services aussehen kann.",
          cards: [
            {
              title: "Light Jet",
              subtitle: "Effizient für kurze bis mittlere Strecken",
              text: "Ideal für flexible Geschäftsreisen mit schnellem Boarding und hoher Effizienz.",
            },
            {
              title: "Midsize Jet",
              subtitle: "Mehr Komfort und Reichweite",
              text: "Eine starke Wahl für mittel- bis langfristige Reisen mit zusätzlichem Platz und Komfort.",
            },
            {
              title: "Heavy Jet",
              subtitle: "Premium für Langstrecken",
              text: "Für höchste Ansprüche bei Komfort, Kapazität und internationaler Reichweite.",
            },
          ],
        }
      : {
          label: "Fleet",
          title: "Designed for different travel requirements.",
          text: "This section shows how a modern fleet presentation can look for charter and aircraft management services.",
          cards: [
            {
              title: "Light Jet",
              subtitle: "Efficient for short to mid-range travel",
              text: "Ideal for flexible business trips with fast boarding and strong operational efficiency.",
            },
            {
              title: "Midsize Jet",
              subtitle: "More comfort and range",
              text: "A strong choice for medium to longer routes with additional cabin space and comfort.",
            },
            {
              title: "Heavy Jet",
              subtitle: "Premium long-range experience",
              text: "Built for the highest expectations in comfort, capacity, and international reach.",
            },
          ],
        };

  return (
    <section id="fleet" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
            {content.label}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {content.text}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Aircraft Class
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                {card.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {card.subtitle}
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}