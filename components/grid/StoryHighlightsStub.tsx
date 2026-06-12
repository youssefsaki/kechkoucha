export function StoryHighlightsStub() {
  const placeholders = ["New", "Surf", "Vintage", "Trips", "Drop"];

  return (
    <div
      data-testid="story-highlights-stub"
      className="flex gap-3 overflow-x-auto py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {placeholders.map((label) => (
        <button
          key={label}
          type="button"
          data-testid={`story-highlight-${label.toLowerCase()}`}
          className="flex shrink-0 flex-col items-center gap-1"
          aria-label={`${label} highlight`}
        >
          <span className="flex size-14 items-center justify-center rounded-full border-2 border-ui-border bg-background-secondary text-lg text-text-primary/40">
            {label === "New" ? "+" : ""}
          </span>
          <span className="max-w-14 truncate text-[10px] text-text-secondary">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
