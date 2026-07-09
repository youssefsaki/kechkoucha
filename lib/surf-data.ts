import { whatsappUrl } from "./site";

export const surfImages = {
  /** Pre-encoded WebP (~26KB) — faster LCP than JPEG + /_next/image roundtrip */
  hero: "/images/surf/hero.webp",
  packages: {
    beginner: "/images/surf/package-starter.jpg",
    advanced: "/images/surf/package-session.jpg",
    trip: "/images/surf/package-week.jpg",
    longboard: "/images/surf/spot-tamraght.jpg",
    guide: "/images/surf/spot-taghazout.jpg",
  },
  spots: {
    tamraght: "/images/surf/spot-tamraght.jpg",
    banana: "/images/surf/spot-banana.jpg",
    taghazout: "/images/surf/spot-taghazout.jpg",
    devilsRock: "/images/surf/spot-devils-rock.jpg",
  },
} as const;

/** Published on kechekouchasurf.com — verify before changing */
export const packagePricing = [
  { days: 3, from: "€249", note: "Perfect for a quick getaway" },
  { days: 4, from: "€299", note: "Ideal for a short adventure" },
  { days: 7, from: "€499", note: "The complete Moroccan experience" },
] as const;

export type SurfPackage = {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  tag: string;
  image: string;
  highlights: string[];
  whatsappMessage: string;
};

export const surfPackages: SurfPackage[] = [
  {
    id: "surf-beginner",
    name: "Surf Beginner",
    subtitle: "Ride Your First Wave",
    tagline: "Learn. Paddle. Surf. Smile",
    tag: "First-timers",
    image: surfImages.packages.beginner,
    highlights: [
      "5 days surf coaching (2h/day)",
      "7 nights surf-style lodging",
      "Board, wetsuit & daily meals",
      "Paradise Valley day trip",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'd like to book the Surf Beginner package. My preferred dates: ",
  },
  {
    id: "surf-advanced",
    name: "Surf Advanced",
    subtitle: "Heat & Heal",
    tagline: "Work out, surf, make friends for life!",
    tag: "Intermediate+",
    image: surfImages.packages.advanced,
    highlights: [
      "Advanced coaching + video analysis",
      "Guided trips to best local breaks",
      "Imsouane day trip",
      "Yoga recovery sessions",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'm interested in the Surf Advanced package. My dates: ",
  },
  {
    id: "surf-trip",
    name: "Surf Trip",
    subtitle: "Grab Your Gear",
    tagline: "Your wave, your way.",
    tag: "Adventure",
    image: surfImages.packages.trip,
    highlights: [
      "Morocco's best surf destinations",
      "Expert local surf guides",
      "Accommodation & meals included",
      "Cultural discoveries between sessions",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'd like info on the Surf Trip package. My dates: ",
  },
  {
    id: "longboard-beginner",
    name: "Long Board Beginner",
    subtitle: "Ride Your First Wave",
    tagline: "Surf, stay, and explore",
    tag: "Longboard",
    image: surfImages.packages.longboard,
    highlights: [
      "Longboard-focused coaching",
      "Stay in Tamraght surf house",
      "Gear & transport included",
      "Small group lessons",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'd like to book Long Board Beginner. My dates: ",
  },
  {
    id: "longboard-advanced",
    name: "Long Board Advanced",
    subtitle: "Heat & Heal",
    tagline: "Surf, stay, and explore",
    tag: "Longboard+",
    image: surfImages.packages.advanced,
    highlights: [
      "Advanced longboard technique",
      "Daily guided surf sessions",
      "Video feedback available",
      "Local spot knowledge",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'm interested in Long Board Advanced. My dates: ",
  },
  {
    id: "surf-guide",
    name: "Surf Guide",
    subtitle: "Grab Your Gear",
    tagline: "Your wave, your Adventure.",
    tag: "Guided",
    image: surfImages.packages.guide,
    highlights: [
      "Local guide to hidden breaks",
      "Flexible daily surf missions",
      "Gear support on request",
      "Tamraght, Taghazout & beyond",
    ],
    whatsappMessage:
      "Hi Kechekoucha — I'd like a Surf Guide package. My dates: ",
  },
];

export const surfAbout = {
  title: "Why Surf with Kechekoucha?",
  body: "At Kechekoucha, surfing is more than a sport — it's our lifestyle. Based in the heart of Tamraght, Morocco, we welcome travelers from all over the world to discover the joy of riding waves.",
  bullets: [
    "Experienced local instructors",
    "Boards & wetsuits included",
    "Flexible rentals for all levels",
    "Moroccan surf vibes",
  ],
} as const;

export const surfCampServices = [
  {
    title: "Daily surf lessons for all levels",
    body: "From first-timers to advanced surfers, our certified instructors guide you every step of the way.",
  },
  {
    title: "Boards and wetsuits included",
    body: "High-quality, well-maintained equipment so you can focus on catching waves.",
  },
  {
    title: "Yoga & recovery sessions",
    body: "Gentle flows and stretches to keep your body ready for every surf session.",
  },
] as const;

export const surfActivities = [
  { name: "Paradise Valley", desc: "Natural pools and hidden waterfalls on a full-day adventure.", image: surfImages.spots.devilsRock },
  { name: "Imsouane Surf & Explore", desc: "Mellow waves and coastal scenery in a charming fishing village.", image: surfImages.spots.banana },
  { name: "Sand Boarding", desc: "Slide down golden desert dunes — adrenaline guaranteed.", image: surfImages.spots.taghazout },
  { name: "Camel / Horse Ride", desc: "Coastal trails with stunning countryside views.", image: surfImages.spots.tamraght },
  { name: "Quad Biking", desc: "Sandy tracks and coastal trails with epic views.", image: surfImages.packages.trip },
  { name: "Moroccan Cooking", desc: "Learn traditional dishes with fresh local ingredients.", image: surfImages.packages.trip },
  { name: "Massage", desc: "Recover after surf with a soothing local massage.", image: surfImages.packages.advanced },
  { name: "Moroccan Hammam", desc: "Traditional steam, scrub, and argan oil care.", image: surfImages.spots.tamraght },
  { name: "Skate Surf", desc: "Practice surf moves on land before hitting the water.", image: surfImages.packages.advanced },
  { name: "Hiking", desc: "Guided trails along Morocco's rugged coastline.", image: surfImages.spots.devilsRock },
] as const;

export const surfSpots = [
  {
    name: "Tamraght",
    tag: "Home break",
    image: surfImages.spots.tamraght,
    tall: true,
  },
  {
    name: "Taghazout",
    tag: "Classic right",
    image: surfImages.spots.taghazout,
    tall: true,
  },
  {
    name: "Imsouane",
    tag: "Longest wave",
    image: surfImages.spots.banana,
    tall: false,
  },
  {
    name: "Paradise Valley",
    tag: "Day trip",
    image: surfImages.spots.devilsRock,
    tall: false,
  },
] as const;

export const surfStats = [
  "Tamraght Beach",
  "Boards included",
  "Yoga & recovery",
  "Paradise Valley",
  "Direct booking",
  "Local instructors",
] as const;

export function packageBookUrl(pkg: SurfPackage) {
  return whatsappUrl(pkg.whatsappMessage);
}
