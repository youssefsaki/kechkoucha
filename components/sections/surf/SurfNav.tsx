import Image from "next/image";
import Link from "next/link";
import { SurfAnchorLink } from "@/components/sections/surf/SurfAnchorLink";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { site } from "@/lib/site";

const ANCHOR_LINKS = [
  { href: "#packages", label: "Packages" },
  { href: "#about", label: "About" },
  { href: "#activities", label: "Activities" },
  { href: "#book", label: "Book" },
] as const;

const navLinkClass =
  "border-r border-surf-walnut/25 pr-3 font-display text-sm uppercase tracking-widest text-surf-walnut last:border-0 hover:text-surf-rust";

const mobileLinkClass =
  "block py-2.5 font-display text-sm uppercase tracking-widest text-surf-walnut";

/** Mostly server — only anchor clicks hydrate via SurfAnchorLink */
export function SurfNav() {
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
          {ANCHOR_LINKS.slice(0, 3).map((link) => (
            <SurfAnchorLink
              key={link.href}
              href={link.href}
              data-testid={`surf-nav-${link.label.toLowerCase()}`}
              className={navLinkClass}
            >
              {link.label}
            </SurfAnchorLink>
          ))}
          <Link
            href="/rooms"
            data-testid="surf-nav-rooms"
            className={navLinkClass}
          >
            Rooms
          </Link>
          <SurfAnchorLink
            href="#book"
            data-testid="surf-nav-book-anchor"
            className={navLinkClass}
          >
            Book
          </SurfAnchorLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <details className="relative md:hidden" data-testid="surf-nav-menu">
            <summary className="cursor-pointer list-none border-2 border-surf-walnut px-2.5 py-1.5 font-display text-xs uppercase tracking-widest text-surf-walnut [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              id="surf-mobile-nav"
              data-testid="surf-nav-mobile"
              className="absolute right-0 top-full z-50 mt-2 w-52 border-2 border-surf-walnut bg-surf-gold px-3 py-2 shadow-[4px_4px_0_#2c2416]"
            >
              <ul className="flex flex-col">
                {ANCHOR_LINKS.slice(0, 3).map((link) => (
                  <li key={link.href}>
                    <SurfAnchorLink
                      href={link.href}
                      data-testid={`surf-nav-mobile-${link.label.toLowerCase()}`}
                      className={mobileLinkClass}
                    >
                      {link.label}
                    </SurfAnchorLink>
                  </li>
                ))}
                <li>
                  <Link
                    href="/rooms"
                    data-testid="surf-nav-mobile-rooms"
                    className={mobileLinkClass}
                  >
                    Rooms
                  </Link>
                </li>
                <li>
                  <SurfAnchorLink
                    href="#book"
                    data-testid="surf-nav-mobile-book"
                    className={mobileLinkClass}
                  >
                    Book
                  </SurfAnchorLink>
                </li>
              </ul>
            </nav>
          </details>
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
    </header>
  );
}
