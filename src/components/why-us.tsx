export default function WhyUs({
  t,
}: {
  t: {
    label: string;
    title: string;
    points: readonly string[];
  };
}) {
  return (
    <section id="why" className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
            {t.label}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            {t.title}
          </h2>
        </div>

        <div className="grid gap-5">
          {t.points.map((point) => (
            <div
              key={point}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-700 shadow-sm"
            >
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}