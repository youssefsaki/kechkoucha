"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { RoomBookingDialog } from "@/components/sections/rooms/RoomBookingDialog";
import { cn } from "@/lib/cn";

type RoomsBookingContextValue = {
  openBooking: () => void;
};

const RoomsBookingContext = createContext<RoomsBookingContextValue | null>(
  null,
);

export function RoomsBookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openBooking = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <RoomsBookingContext.Provider value={value}>
      {children}
      <RoomBookingDialog open={open} onClose={close} />
    </RoomsBookingContext.Provider>
  );
}

type RoomBookButtonProps = {
  children: ReactNode;
  className?: string;
  "data-testid"?: string;
};

export function RoomBookButton({
  children,
  className,
  "data-testid": testId = "room-book-button",
}: RoomBookButtonProps) {
  const ctx = useContext(RoomsBookingContext);
  const [localOpen, setLocalOpen] = useState(false);

  if (ctx) {
    return (
      <button
        type="button"
        onClick={ctx.openBooking}
        data-testid={testId}
        className={cn(className)}
      >
        {children}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setLocalOpen(true)}
        data-testid={testId}
        className={cn(className)}
      >
        {children}
      </button>
      <RoomBookingDialog
        open={localOpen}
        onClose={() => setLocalOpen(false)}
      />
    </>
  );
}
