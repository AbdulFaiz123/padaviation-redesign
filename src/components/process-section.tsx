export default function ProcessSection({
  locale,
}: {
  locale: "en" | "de";
}) {
  const content =
    locale === "de"
      ? {
          label: "Ablauf",
          title: "Von der Anfrage bis zum Abflug klar strukturiert.",
          text: "Ein moderner Business-Aviation-Auftritt sollte nicht nur Services zeigen, sondern auch den Prozess einfach und vertrauenswürdig erklären.",
          steps: [
            {
              number: "01",
              title: "Anfrage",
              text: "Der Kunde übermittelt Reisedaten, Präferenzen und besondere Anforderungen über einen klaren Kontaktweg.",
            },
            {
              number: "02",
              title: "Planung",
              text: "Route, Flugzeugtyp, Verfügbarkeit und individuelle Services werden effizient und diskret koordiniert.",
            },
            {
              number: "03",
              title: "Flug",
              text: "Ein nahtloses Premium-Erlebnis vom Boarding bis zur Ankunft — zuverlässig, komfortabel und professionell.",
            },
          ],
        }
      : {
          label: "Process",
          title: "A clear journey from inquiry to departure.",
          text: "A modern business aviation website should not only present services, but also explain the process in a simple and trustworthy way.",
          steps: [
            {
              number: "01",
              title: "Inquiry",
              text: "The client shares travel details, preferences, and special requirements through a clear contact flow.",
            },
            {
              number: "02",
              title: "Planning",
              text: "Route, aircraft type, availability, and individual services are coordinated efficiently and discreetly.",
            },
            {
              number: "03",
              title: "Flight",
              text: "A seamless premium experience from boarding to arrival — reliable, comfortable, and professional.",
            },
          ],
        };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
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
        {content.steps.map((step) => (
          <div
            key={step.number}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm"
          >
            <div className="text-sm font-semibold tracking-[0.2em] text-slate-400">
              {step.number}
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950">
              {step.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}