export default function Services({
  t,
}: {
  t: {
    label: string;
    title: string;
    text: string;
    items: readonly { title: string; text: string }[];
  };
}) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-2xl">
        <div className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
          {t.label}
        </div>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">{t.text}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {t.items.map((service) => (
          <div
            key={service.title}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-slate-950">
              {service.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {service.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}