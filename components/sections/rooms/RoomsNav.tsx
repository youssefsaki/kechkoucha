import Image from "next/image";
import Link from "next/link";
import { RoomBookButton } from "@/components/sections/rooms/RoomBookButton";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { site } from "@/lib/site";

export function RoomsNav() {
  return (
    <header
      data-testid="rooms-nav"
      className="fixed inset-x-0 top-0 z-50 border-b-4 border-surf-walnut bg-surf-gold font-vintage shadow-[0_4px_0_#2c2416]"
    >
      <SurfContent className="flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-3 md:h-[4.5rem]">
        <Link
          href="/"
          data-testid="rooms-nav-home"
          className="relative flex h-10 w-9 shrink-0 items-center justify-center sm:h-12 sm:w-[2.65rem] md:h-14 md:w-[3.1rem]"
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
          className="flex flex-1 items-center justify-center gap-2 sm:gap-4"
          aria-label="Rooms page"
        >
          <Link
            href="/surf"
            data-testid="rooms-nav-surf"
            className="font-display text-xs uppercase tracking-widest text-surf-walnut hover:text-surf-rust sm:text-sm"
          >
            Surf
          </Link>
          <span
            className="border-2 border-surf-walnut bg-surf-beige px-2 py-0.5 font-display text-xs uppercase tracking-widest text-surf-walnut sm:px-2.5 sm:py-1 sm:text-sm"
            aria-current="page"
          >
            Rooms
          </span>
        </nav>

        <RoomBookButton
          data-testid="rooms-nav-book"
          className="kc-surf-retro-btn min-h-10 shrink-0 bg-surf-walnut px-2.5 py-1.5 font-display text-[10px] uppercase tracking-widest text-surf-gold-light sm:min-h-0 sm:px-4 sm:py-2 sm:text-sm"
        >
          Book
        </RoomBookButton>
      </SurfContent>
    </header>
  );
}
