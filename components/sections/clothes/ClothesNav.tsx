"use client";

import Image from "next/image";
import Link from "next/link";
import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { site, whatsappUrl } from "@/lib/site";
import { useState } from "react";

const LINKS = [
  { href: "#drop", label: "Drop" },
  { href: "#rack", label: "Rack" },
  { href: "#categories", label: "Shop" },
  { href: "#faq", label: "FAQ" },
  { href: "#inquire", label: "Inquire" },
] as const;

export function ClothesNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-testid="clothes-nav"
      className="fixed inset-x-0 top-0 z-50 border-b border-clothes-cream/20 bg-clothes-plum/95 backdrop-blur-sm"
    >
      <ClothesContent className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
        <Link
          href="/"
          data-testid="clothes-nav-back"
          className="relative flex h-10 w-9 shrink-0 items-center justify-center sm:h-11 sm:w-10"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/logo/logo.webp"
            alt={site.name}
            width={388}
            height={441}
            priority
            sizes="44px"
            className="h-full w-full object-contain object-left brightness-0 invert"
          />
        </Link>

        <nav
          className="hidden flex-1 items-center justify-center gap-6 md:flex"
          aria-label="Clothes page"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-testid={`clothes-nav-${link.label.toLowerCase()}`}
              className="font-display text-sm uppercase tracking-[0.2em] text-clothes-cream/85 hover:text-clothes-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            data-testid="clothes-nav-menu"
            aria-expanded={open}
            aria-controls="clothes-mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="border border-clothes-cream/40 px-2.5 py-1.5 font-display text-xs uppercase tracking-widest text-clothes-cream md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
          <a
            href={whatsappUrl(
              `Hi ${site.name} — I'd like to inquire about a vintage piece from the clothes drop.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="clothes-nav-inquire"
            className="kc-clothes-btn shrink-0 bg-clothes-cream px-3 py-1.5 font-display text-xs uppercase tracking-widest text-clothes-plum sm:px-4 sm:py-2 sm:text-sm"
          >
            Inquire
          </a>
        </div>
      </ClothesContent>

      {open ? (
        <nav
          id="clothes-mobile-nav"
          data-testid="clothes-nav-mobile"
          className="border-t border-clothes-cream/15 bg-clothes-plum px-page-x py-3 md:hidden"
        >
          <ul className="mx-auto flex max-w-clothes flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-testid={`clothes-nav-mobile-${link.label.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-display text-sm uppercase tracking-widest text-clothes-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
