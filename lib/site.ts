export const site = {
  name: "Kechekoucha",
  brandAlt: "Kechkoucha",
  tagline: "Surf lifestyle · Tamraght / Taghazout",
  location: "Tamraght Beach, Tamraght, Morocco",
  email: "contact@kechekoucha.com",
  phone: "+212 689-519394",
  phoneTel: "+212689519394",
  whatsapp: "212689519394",
  bookingUrl: "https://kechekouchasurf.com/booking/",
  liveSiteUrl: "https://kechekouchasurf.com/",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telUrl() {
  return `tel:${site.phoneTel}`;
}
