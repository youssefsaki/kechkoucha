import { RoomsBookingProvider } from "@/components/sections/rooms/RoomBookButton";
import { RoomsCta } from "@/components/sections/rooms/RoomsCta";
import { RoomsGallery } from "@/components/sections/rooms/RoomsGallery";
import { RoomsHero } from "@/components/sections/rooms/RoomsHero";
import { RoomsNav } from "@/components/sections/rooms/RoomsNav";
import { RoomsStay } from "@/components/sections/rooms/RoomsStay";

export function RoomsLandingPage() {
  return (
    <div data-theme="surf-vintage" className="min-h-dvh">
      <RoomsBookingProvider>
        <RoomsNav />
        <main
          data-testid="rooms-landing-page"
          className="kc-surf-vintage-grain overflow-x-hidden bg-surf-beige font-vintage text-surf-ink antialiased"
        >
          <RoomsHero />
          <RoomsStay />
          <RoomsGallery />
          <RoomsCta />
        </main>
      </RoomsBookingProvider>
    </div>
  );
}
