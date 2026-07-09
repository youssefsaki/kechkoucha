"use client";

import Image from "next/image";
import Link from "next/link";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { site } from "@/lib/site";
import { useState } from "react";

const LINKS = [
  { href: "#packages", label: "Packages" },
  { href: "#about", label: "About" },
  { href: "#activities", label: "Activities" },
  { href: "#rooms", label: "Rooms" },
  { href: "#book", label: "Book" },
] as const;

export function SurfNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-testid="surf-nav"
      className="fixed inset-x-0 top-0 z-50 border-b-4 border-surf-walnut bg-surf-gold font-vintage shadow-[0_4px_0_#2c2416]"
    >
      <SurfContent className="flex h-16 items-center justify-between gap-3 sm:h-[4.5rem] sm:gap-4">
        <Link
          href="/"
          data-testid="surf-nav-back"
          className="relative flex h-12 w-[2.65rem] shrink-0 items-center justify-center sm:h-14 sm:w-[3.1rem]"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/logo/logo.webp"
            alt={site.name}
            width={388}
            height={441}
            priority
            sizes="56px"
            className="h-full w-full object-contain object-left"
          />
        </Link>

        <nav
          className="hidden flex-1 items-center justify-center gap-3 md:flex"
          aria-label="Surf page"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-testid={`surf-nav-${link.label.toLowerCase()}`}
              className="border-r border-surf-walnut/25 pr-3 font-display text-sm uppercase tracking-widest text-surf-walnut last:border-0 hover:text-surf-rust"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            data-testid="surf-nav-menu"
            aria-expanded={open}
            aria-controls="surf-mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="border-2 border-surf-walnut px-2.5 py-1.5 font-display text-xs uppercase tracking-widest text-surf-walnut md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="surf-nav-book"
            className="kc-surf-retro-btn shrink-0 bg-surf-vintage-yellow px-3 py-1.5 font-display text-xs uppercase tracking-widest text-surf-walnut sm:px-4 sm:py-2 sm:text-sm"
          >
            Book
          </a>
        </div>
      </SurfContent>

      {open ? (
        <nav
          id="surf-mobile-nav"
          data-testid="surf-nav-mobile"
          className="border-t-2 border-surf-walnut bg-surf-gold px-page-x py-3 md:hidden"
        >
          <ul className="mx-auto flex max-w-surf flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-testid={`surf-nav-mobile-${link.label.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-display text-sm uppercase tracking-widest text-surf-walnut"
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
