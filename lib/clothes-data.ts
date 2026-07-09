import { whatsappUrl } from "./site";

/**
 * Placeholder visual fields until real one-of-a-kind photos are confirmed.
 * Do not imply stock, sizing, or condition — inquiry-only.
 */
export const clothesImages = {
  hero: "/images/clothes/hero.svg",
  pieces: {
    a: "/images/clothes/piece-a.svg",
    b: "/images/clothes/piece-b.svg",
    c: "/images/clothes/piece-c.svg",
    d: "/images/clothes/piece-d.svg",
    e: "/images/clothes/piece-e.svg",
    f: "/images/clothes/piece-f.svg",
  },
} as const;

export const clothesMarquee = [
  "One of a kind",
  "Thrift finds",
  "Tamraght",
  "No restocks",
  "Ask before you claim",
  "Vintage cool",
  "Surf lifestyle",
] as const;

export type ClothesPiece = {
  id: string;
  name: string;
  note: string;
  /** Visual field only — not a product claim */
  image: string;
  tall?: boolean;
  whatsappMessage: string;
};

export const clothesPieces: ClothesPiece[] = [
  {
    id: "piece-a",
    name: "Sun-faded tee",
    note: "Photo + fit check before claim — one piece only.",
    image: clothesImages.pieces.a,
    tall: true,
    whatsappMessage:
      "Hi Kechekoucha — I'm interested in the sun-faded tee from the clothes drop. Is it still available?",
  },
  {
    id: "piece-b",
    name: "Worn-in shirt",
    note: "Condition confirmed on inquiry.",
    image: clothesImages.pieces.b,
    whatsappMessage:
      "Hi Kechekoucha — I'd like details on the worn-in shirt from the vintage rack.",
  },
  {
    id: "piece-c",
    name: "Coastal jacket",
    note: "Ask for real photos before deciding.",
    image: clothesImages.pieces.c,
    tall: true,
    whatsappMessage:
      "Hi Kechekoucha — interested in the coastal jacket. Can you send current photos?",
  },
  {
    id: "piece-d",
    name: "Thrift denim",
    note: "Sizing not listed until confirmed.",
    image: clothesImages.pieces.d,
    whatsappMessage:
      "Hi Kechekoucha — asking about the thrift denim piece on the rack.",
  },
  {
    id: "piece-e",
    name: "Market find",
    note: "One-off — gone when claimed.",
    image: clothesImages.pieces.e,
    whatsappMessage:
      "Hi Kechekoucha — is the market find still available to inquire?",
  },
  {
    id: "piece-f",
    name: "Soft knit",
    note: "Details shared on WhatsApp.",
    image: clothesImages.pieces.f,
    tall: true,
    whatsappMessage:
      "Hi Kechekoucha — I'd like to inquire about the soft knit from the drop.",
  },
];

export const clothesCategories = [
  { id: "tees", label: "Tees", hint: "Faded & graphic" },
  { id: "shirts", label: "Shirts", hint: "Worn-in collars" },
  { id: "bottoms", label: "Bottoms", hint: "Denim & more" },
  { id: "outer", label: "Outer", hint: "Jackets & layers" },
] as const;

export const clothesDropSteps = [
  {
    id: "hunt",
    title: "We hunt",
    body: "Local markets and thrift racks around Tamraght — pieces with real wear, not fake vintage.",
  },
  {
    id: "shoot",
    title: "We shoot",
    body: "Each piece gets its own photos. What you see is what exists — no stock photos, no restocks.",
  },
  {
    id: "claim",
    title: "You claim",
    body: "Message us on WhatsApp. First clear claim gets the piece. No cart, no fake urgency.",
  },
] as const;

export const clothesFaq = [
  {
    q: "Is this a shop with sizes in stock?",
    a: "No. Every piece is one-of-a-kind. We don't list sizes or condition as facts until we've confirmed them for that exact item.",
  },
  {
    q: "How do I buy something?",
    a: "Inquire on WhatsApp with the piece name. We'll send current photos, fit notes, and price — then you claim it directly.",
  },
  {
    q: "Do you ship?",
    a: "Ask when you inquire — options depend on the piece and where you're headed. Local pickup in Tamraght is always simplest.",
  },
  {
    q: "When's the next drop?",
    a: "Drops land when we find good pieces — follow the rack on this page and message us to get first look.",
  },
] as const;

export function pieceInquireUrl(message: string) {
  return whatsappUrl(message);
}
