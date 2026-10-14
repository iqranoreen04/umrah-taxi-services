export const siteConfig = {
  name: "Burhan Umrah Taxi Service",
  shortName: "Burhan",
  subtitle: "Umrah Taxi Service",
  logoLetter: "B",
  tagline: "Premium Umrah & Hajj Transportation",
  description:
    "Reliable, comfortable, and hassle-free transportation for your sacred journey across Makkah, Madinah, and Jeddah.",
  url: "https://burhanumrahtaxi.com",
  whatsapp: "966550351700",
  phone: "00966550351700",
  phoneHref: "tel:+966550351700",
  email: "burhanumrataxi@gmail.com",
  address: "Makkah, Saudi Arabia",
  social: {
    twitter: "https://twitter.com/burhanumrahtaxi",
    instagram: "https://instagram.com/burhanumrahtaxi",
    facebook: "https://facebook.com/burhanumrahtaxi",
    youtube: "https://youtube.com/@burhanumrahtaxi",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Routes", href: "/routes" },
    { label: "Fleet", href: "/fleet" },
    { label: "Pricing", href: "/pricing" },
    { label: "Packages", href: "/packages" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ],
};

export type SiteConfig = typeof siteConfig;

export const whatsappNumber = siteConfig.whatsapp;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppBookingLink(data: {
  name?: string;
  pickup?: string;
  destination?: string;
  date?: string;
  time?: string;
  vehicle?: string;
  passengers?: string;
  luggage?: string;
  phone?: string;
  email?: string;
}): string {
  const lines = [
    "Assalamu Alaikum, I would like to book a ride:",
    "",
    data.name ? `Name: ${data.name}` : null,
    data.pickup ? `Pickup: ${data.pickup}` : null,
    data.destination ? `Destination: ${data.destination}` : null,
    data.date ? `Date: ${data.date}` : null,
    data.time ? `Time: ${data.time}` : null,
    data.vehicle ? `Vehicle: ${data.vehicle}` : null,
    data.passengers ? `Passengers: ${data.passengers}` : null,
    data.luggage ? `Luggage: ${data.luggage}` : null,
    data.phone ? `Phone: ${data.phone}` : null,
    data.email ? `Email: ${data.email}` : null,
    "",
    "Please confirm availability and pricing. Jazak Allah Khair.",
  ].filter(Boolean);
  return buildWhatsAppLink(lines.join("\n"));
}
