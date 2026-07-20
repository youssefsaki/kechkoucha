"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/cn";

type RoomBookingDialogProps = {
  open: boolean;
  onClose: () => void;
};

type FormState = {
  fullName: string;
  whatsapp: string;
  email: string;
  guests: string;
  checkIn: string;
  checkOut: string;
  message: string;
};

const INITIAL: FormState = {
  fullName: "",
  whatsapp: "",
  email: "",
  guests: "2",
  checkIn: "",
  checkOut: "",
  message: "",
};

function buildWhatsAppMessage(data: FormState) {
  const lines = [
    "Hi Kechekoucha — I'd like to book the private room in Tamraght.",
    "",
    `Name: ${data.fullName}`,
    `WhatsApp: ${data.whatsapp}`,
    `Email: ${data.email}`,
    `Guests: ${data.guests}`,
    `Check-in: ${data.checkIn}`,
    `Check-out: ${data.checkOut}`,
  ];
  if (data.message.trim()) {
    lines.push("", `Message: ${data.message.trim()}`);
  }
  return lines.join("\n");
}

export function RoomBookingDialog({ open, onClose }: RoomBookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const ids = {
    fullName: useId(),
    whatsapp: useId(),
    email: useId(),
    guests: useId(),
    checkIn: useId(),
    checkOut: useId(),
    message: useId(),
  };
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      setSubmitted(false);
      // Lock body scroll on mobile while open
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }

    if (dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = whatsappUrl(buildWhatsAppMessage(form));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleResetClose() {
    setForm(INITIAL);
    setSubmitted(false);
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-testid="room-booking-dialog"
      className={cn(
        "fixed inset-0 z-[100] m-auto h-fit max-h-[min(94dvh,52rem)] w-[min(100%-0.75rem,42rem)]",
        "border-2 border-surf-walnut bg-surf-beige p-0 shadow-[8px_8px_0_#2c2416] sm:shadow-[12px_12px_0_#2c2416]",
        "font-vintage text-surf-ink open:flex open:flex-col",
        "backdrop:bg-surf-walnut/70 backdrop:backdrop-blur-[3px]",
        "max-sm:max-h-[96dvh] max-sm:w-[min(100%-0.5rem,100%)]",
        "[&:not([open])]:hidden",
      )}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleResetClose();
      }}
    >
      <div className="flex shrink-0 items-start justify-between gap-3 border-b-2 border-surf-walnut bg-surf-vintage-yellow px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <p className="font-vintage text-[10px] font-bold uppercase tracking-[0.28em] text-surf-rust">
            Direct booking
          </p>
          <h2
            id={titleId}
            className="font-display text-xl uppercase leading-tight text-surf-walnut sm:text-2xl"
          >
            Book your room
          </h2>
          <p className="mt-1 hidden text-xs text-surf-walnut/80 sm:block">
            Private room in Tamraght — we confirm dates on WhatsApp.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetClose}
          data-testid="room-booking-close"
          className="min-h-11 shrink-0 border-2 border-surf-walnut bg-surf-beige px-3 py-2 font-display text-xs uppercase tracking-wider text-surf-walnut hover:bg-surf-warm"
          aria-label="Close booking form"
        >
          Close
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
        {submitted ? (
          <div
            data-testid="room-booking-success"
            className="flex min-h-[12rem] flex-col justify-center space-y-4 py-6"
          >
            <p className="font-display text-2xl uppercase text-surf-ink">
              Almost there
            </p>
            <p className="max-w-md text-sm leading-relaxed text-surf-ink sm:text-base">
              WhatsApp should open with your booking details. Send the message
              and we&apos;ll confirm availability directly.
            </p>
            <button
              type="button"
              onClick={handleResetClose}
              data-testid="room-booking-done"
              className="kc-surf-retro-btn w-full bg-surf-walnut px-5 py-4 font-display text-sm uppercase tracking-widest text-surf-gold-light"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            data-testid="room-booking-form"
            className="space-y-4"
            id="room-booking-form"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor={ids.fullName} required>
                <input
                  id={ids.fullName}
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  data-testid="room-booking-name"
                  className={inputClass}
                  placeholder="Your name"
                />
              </Field>

              <Field
                label="WhatsApp"
                htmlFor={ids.whatsapp}
                required
                hint="With country code"
              >
                <input
                  id={ids.whatsapp}
                  name="whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => update("whatsapp", e.target.value)}
                  data-testid="room-booking-whatsapp"
                  className={inputClass}
                  placeholder="+212 6XX XXX XXX"
                />
              </Field>

              <Field label="Email" htmlFor={ids.email} required>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  data-testid="room-booking-email"
                  className={inputClass}
                  placeholder="you@email.com"
                />
              </Field>

              <Field label="Guests" htmlFor={ids.guests} required>
                <select
                  id={ids.guests}
                  name="guests"
                  required
                  value={form.guests}
                  onChange={(e) => update("guests", e.target.value)}
                  data-testid="room-booking-guests"
                  className={inputClass}
                >
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                </select>
              </Field>

              <Field label="Check-in" htmlFor={ids.checkIn} required>
                <input
                  id={ids.checkIn}
                  name="checkIn"
                  type="date"
                  required
                  value={form.checkIn}
                  onChange={(e) => update("checkIn", e.target.value)}
                  data-testid="room-booking-checkin"
                  className={inputClass}
                />
              </Field>

              <Field label="Check-out" htmlFor={ids.checkOut} required>
                <input
                  id={ids.checkOut}
                  name="checkOut"
                  type="date"
                  required
                  value={form.checkOut}
                  onChange={(e) => update("checkOut", e.target.value)}
                  data-testid="room-booking-checkout"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Message" htmlFor={ids.message}>
              <textarea
                id={ids.message}
                name="message"
                rows={3}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                data-testid="room-booking-message"
                className={cn(inputClass, "min-h-[5.5rem] resize-y")}
                placeholder="Anything we should know?"
              />
            </Field>
          </form>
        )}
      </div>

      {!submitted ? (
        <div className="shrink-0 border-t-2 border-surf-walnut bg-surf-warm/50 px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            type="submit"
            form="room-booking-form"
            data-testid="room-booking-submit"
            className="kc-surf-retro-btn w-full bg-surf-walnut px-5 py-4 font-display text-sm uppercase tracking-widest text-surf-gold-light"
          >
            Send booking request
          </button>
          <p className="mt-2.5 text-center text-[11px] leading-snug text-surf-ink/65 sm:text-xs">
            Opens WhatsApp with your details — we confirm availability directly.
          </p>
        </div>
      ) : null}
    </dialog>
  );
}

/** 16px+ text avoids iOS input zoom; min-h for touch */
const inputClass =
  "min-h-12 w-full border-2 border-surf-walnut/50 bg-surf-warm/40 px-3.5 py-3 text-base text-surf-ink outline-none placeholder:text-surf-ink/45 focus:border-surf-rust focus:bg-surf-beige";

function Field({
  label,
  htmlFor,
  required,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="font-vintage text-[10px] font-bold uppercase tracking-[0.24em] text-surf-rust">
          {label}
          {required ? " *" : ""}
        </span>
        {hint ? (
          <span className="text-[10px] text-surf-ink/55">{hint}</span>
        ) : null}
      </span>
      {children}
    </label>
  );
}
