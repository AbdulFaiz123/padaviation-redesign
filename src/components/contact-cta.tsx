export default function ContactCta({
  t,
}: {
  t: {
    label: string;
    title: string;
    text: string;
    primary: string;
  };
}) {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="rounded-4xl bg-slate-950 px-8 py-10 text-white md:px-12 md:py-14">
        <div className="max-w-3xl">
          <div className="text-sm uppercase tracking-[0.22em] text-slate-400">
            {t.label}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            {t.text}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:contact@example.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:opacity-90"
            >
              {t.primary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}