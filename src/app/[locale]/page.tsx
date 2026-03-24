import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Services from "@/components/services";
import WhyUs from "@/components/why-us";
import { dictionary, isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import TrustSection from "@/components/trust-section";
import FleetSection from "@/components/fleet-section";
import ProcessSection from "@/components/process-section";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = dictionary[locale];

  return (
  <main className="min-h-screen bg-white text-slate-900">
    <Navbar locale={locale} t={t} />
    <Hero t={t.hero} locale={locale} />
    <FleetSection locale={locale} />
    <ProcessSection locale={locale} />
    <Services t={t.services} />
    <WhyUs t={t.whyUs} />
    <TrustSection locale={locale} />
    <ContactForm locale={locale} /> 
    <Footer locale={locale} />
  </main>
);
}