"use client";

import { cn } from "@/lib/cn";
import type { GridTileVariant } from "@/lib/grid-data";

interface GridTileProps {
  label: string;
  variant: GridTileVariant;
  tintClass: string;
  testId: string;
  onSelect?: () => void;
}

export function GridTile({
  label,
  variant,
  tintClass,
  testId,
  onSelect,
}: GridTileProps) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-label={label}
      onClick={onSelect}
      className="group relative aspect-square w-full overflow-hidden bg-background-primary transition active:scale-[0.98] hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
    >
      {variant === "photo" && <PhotoVariant label={label} tintClass={tintClass} />}
      {variant === "postcard" && (
        <PostcardVariant label={label} tintClass={tintClass} />
      )}
      {variant === "solid" && <SolidVariant label={label} />}
      {variant === "collage" && (
        <CollageVariant label={label} tintClass={tintClass} />
      )}
    </button>
  );
}

function PhotoVariant({
  label,
  tintClass,
}: {
  label: string;
  tintClass: string;
}) {
  return (
    <>
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br",
          tintClass,
        )}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
      <div className="absolute inset-0 flex items-end justify-center p-2 sm:p-3">
        <span className="text-center font-headline text-xs font-bold uppercase leading-tight tracking-tight text-text-onPhoto sm:text-sm">
          {label}
        </span>
      </div>
    </>
  );
}

function PostcardVariant({
  label,
  tintClass,
}: {
  label: string;
  tintClass: string;
}) {
  return (
    <div className="flex h-full flex-col bg-background-secondary p-2 sm:p-2.5">
      <div
        className={cn(
          "min-h-0 flex-1 rounded-sm bg-gradient-to-br",
          tintClass,
        )}
        aria-hidden="true"
      />
      <p className="mt-2 text-center font-headline text-[10px] font-bold uppercase leading-tight text-text-primary sm:text-xs">
        {label}
      </p>
    </div>
  );
}

function SolidVariant({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-background-accent px-2">
      <span className="text-center font-headline text-xs font-bold uppercase leading-tight tracking-tight text-text-primary sm:text-sm">
        {label}
      </span>
    </div>
  );
}

function CollageVariant({
  label,
  tintClass,
}: {
  label: string;
  tintClass: string;
}) {
  return (
    <div className="relative h-full bg-background-secondary p-2">
      <div className="relative z-10 rounded-sm bg-background-primary p-2 shadow-sm">
        <p className="font-headline text-[10px] font-bold uppercase text-text-primary sm:text-xs">
          {label}
        </p>
      </div>
      <div
        className={cn(
          "absolute bottom-2 right-2 z-0 h-[55%] w-[55%] rounded-sm bg-gradient-to-br shadow-md",
          tintClass,
        )}
        aria-hidden="true"
      />
    </div>
  );
}
