"use client";

import { useState } from "react";

export default function ContactForm({
  locale,
}: {
  locale: "en" | "de";
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const text =
    locale === "de"
      ? {
          label: "Kontakt",
          title: "Lassen Sie uns über Ihr Projekt sprechen.",
          text: "Dieses Formular ist Teil des Redesign-Konzepts. Für die Live-Version kann es mit E-Mail, CRM oder einem Backend verbunden werden.",
          name: "Name",
          email: "E-Mail",
          company: "Unternehmen",
          message: "Nachricht",
          button: "Anfrage senden",
        }
      : {
          label: "Contact",
          title: "Let’s talk about your project.",
          text: "This form is part of the redesign concept. In the live version, it can be connected to email, CRM, or a backend service.",
          name: "Name",
          email: "Email",
          company: "Company",
          message: "Message",
          button: "Send Inquiry",
        };

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject =
      locale === "de"
        ? "Anfrage über Website-Konzept"
        : "Inquiry from website concept";

    const body = `
Name: ${form.name}
Email: ${form.email}
Company: ${form.company}

Message:
${form.message}
    `;

    window.location.href = `mailto:abdul.faiz1602@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
            {text.label}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            {text.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            {text.text}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {text.name}
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {text.email}
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {text.company}
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {text.message}
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              {text.button}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}