import { cn } from "@/lib/cn";

const tabs = [
  { id: "grid", label: "Grid", active: true },
  { id: "reels", label: "Reels", active: false },
  { id: "tagged", label: "Tagged", active: false },
] as const;

export function ProfileTabsStub() {
  return (
    <nav
      data-testid="profile-tabs-stub"
      aria-label="Profile view tabs"
      className="flex border-b border-ui-border"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          data-testid={`profile-tab-${tab.id}`}
          aria-current={tab.active ? "page" : undefined}
          className={cn(
            "flex-1 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-text-secondary/50",
            tab.active &&
              "border-b-2 border-text-secondary text-text-secondary",
          )}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
