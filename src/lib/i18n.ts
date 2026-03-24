export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];

export const dictionary = {
  en: {
    brand: "PADAVIATION",
    subbrand: "Business Aviation",
    nav: {
      fleet: "Fleet",
      services: "Services",
      whyUs: "Why Us",
      contact: "Contact",
      requestOffer: "Request Offer",
    },
    hero: {
      badge: "Private Aviation Excellence",
      title: "Charter and aircraft management with precision and discretion.",
      text: "A refined digital experience for private jet charter, aircraft management, and premium client service — designed to reflect trust, speed, and operational excellence.",
      primary: "Request a Flight",
      secondary: "View Fleet",    },
    services: {
      label: "Services",
      title: "Tailored business aviation services.",
      text: "Designed for clients who expect flexibility, reliability, and a seamless travel experience.",
      items: [
        {
          title: "Private Jet Charter",
          text: "Efficient and flexible charter solutions for business and private travel with premium support throughout the journey.",
        },
        {
          title: "Aircraft Management",
          text: "Professional management services covering operations, coordination, and ownership support.",
        },
        {
          title: "Premium Travel Support",
          text: "Concierge-level coordination, ground handling, and tailored assistance for every mission.",
        },
      ],
    },
    whyUs: {
      label: "Why choose us",
      title: "Built on trust, efficiency, and discretion.",
      points: [
        "Fast and clear client communication",
        "Premium operational standards",
        "Tailored solutions for every journey",
        "Professional and discreet service",
      ],
    },
    cta: {
      label: "Contact",
      title: "Let’s discuss your travel requirements.",
      text: "Speak with our team for charter requests, aircraft management inquiries, or tailored aviation solutions.",
      primary: "Contact Us",
    },
  },
    de: {
    brand: "PADAVIATION",
    subbrand: "Business Aviation",
      nav: {
      fleet: "Flotte",
      services: "Leistungen",
      whyUs: "Warum wir",
      contact: "Kontakt",
      requestOffer: "Angebot anfragen",
    },
    hero: {
      badge: "Exzellenz in der Business Aviation",
      title: "Charter und Aircraft Management mit Präzision und Diskretion.",
      text: "Ein hochwertiger digitaler Auftritt für Private Jet Charter, Aircraft Management und Premium-Kundenservice — entwickelt, um Vertrauen, Schnelligkeit und operative Exzellenz zu vermitteln.",
      primary: "Flug anfragen",
      secondary: "Flotte ansehen",
    },
    services: {
      label: "Leistungen",
      title: "Maßgeschneiderte Services in der Business Aviation.",
      text: "Für Kunden entwickelt, die Flexibilität, Zuverlässigkeit und ein nahtloses Reiseerlebnis erwarten.",
      items: [
        {
          title: "Private Jet Charter",
          text: "Effiziente und flexible Charterlösungen für Geschäfts- und Privatreisen mit Premium-Betreuung während der gesamten Reise.",
        },
        {
          title: "Aircraft Management",
          text: "Professionelle Management-Services für Betrieb, Koordination und Unterstützung von Flugzeugeigentümern.",
        },
        {
          title: "Premium Travel Support",
          text: "Concierge-orientierte Koordination, Ground Handling und individuelle Unterstützung für jede Mission.",
        },
      ],
    },
    whyUs: {
      label: "Warum wir",
      title: "Vertrauen, Effizienz und Diskretion.",
      points: [
        "Schnelle und klare Kommunikation",
        "Hochwertige operative Standards",
        "Individuelle Lösungen für jede Reise",
        "Professioneller und diskreter Service",
      ],
    },
    cta: {
      label: "Kontakt",
      title: "Sprechen wir über Ihre Reiseanforderungen.",
      text: "Kontaktieren Sie unser Team für Charteranfragen, Aircraft-Management-Anfragen oder individuelle Aviation-Lösungen.",
      primary: "Kontakt aufnehmen",
    },
  },
} as const;

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}