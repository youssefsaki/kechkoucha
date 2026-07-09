"use client";

import { cn } from "@/lib/cn";
import type { MouseEvent, ReactNode } from "react";

type SurfAnchorLinkProps = {
  href: `#${string}`;
  className?: string;
  "data-testid"?: string;
  children: ReactNode;
};

/**
 * In-page nav link: smooth scroll past the fixed header, close mobile menu.
 */
export function SurfAnchorLink({
  href,
  className,
  children,
  "data-testid": testId,
}: SurfAnchorLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    const header = document.querySelector<HTMLElement>("[data-testid='surf-nav']");
    const offset = (header?.offsetHeight ?? 72) + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
    history.pushState(null, "", href);

    const menu = event.currentTarget.closest("details");
    if (menu) menu.open = false;
  };

  return (
    <a
      href={href}
      data-testid={testId}
      onClick={onClick}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
