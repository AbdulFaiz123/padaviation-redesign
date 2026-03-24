import Image from "next/image";

export default function Hero({
  t,
  locale,
}: {
  t: {
    badge: string;
    title: string;
    text: string;
    primary: string;
    secondary: string;
  };
  locale: "en" | "de";
}) {
  const sideCard =
    locale === "de"
      ? {
          label: "Premium Aviation",
          title: "Verlässliche Lösungen für Private Charter und Aircraft Management.",
          items: [
            "Private Jet Charter",
            "Aircraft Management",
            "Premium Support",
          ],
          floatingLabel: "Kundenerlebnis",
          floatingText: "Klare Kontaktführung + Vertrauen + Premium-Auftritt",
        }
      : {
          label: "Premium Aviation",
          title: "Trusted solutions for private charter and aircraft management.",
          items: [
            "Private jet charter",
            "Aircraft management",
            "Premium support",
          ],
          floatingLabel: "Client Experience",
          floatingText: "Clear contact flow + trust + premium feel",
        };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,23,42,0.08),transparent_30%),radial-gradient(circle_at_left,rgba(71,85,105,0.08),transparent_25%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
        <div>
          <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-500 shadow-sm">
            {t.badge}
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl">
            {t.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            {t.text}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              {t.primary}
            </a>
            <a
              href="#fleet"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              {t.secondary}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/60">
            <div className="relative h-[520px] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/jet-hero.jpg"
                alt="Private jet on runway"
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/10 to-transparent" />

              <div className="absolute left-6 top-6 max-w-[320px] rounded-[1.5rem] border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-200">
                  {sideCard.label}
                </div>

                <div className="mt-2 text-xl font-semibold leading-tight">
                  {sideCard.title}
                </div>

                <div className="mt-4 grid gap-2">
                  {sideCard.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/15 bg-black/10 px-3 py-2 text-sm text-slate-100"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xl lg:block">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">
              {sideCard.floatingLabel}
            </div>
            <div className="mt-2 text-sm font-medium text-slate-900">
              {sideCard.floatingText}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}