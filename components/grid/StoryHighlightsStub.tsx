export function StoryHighlightsStub() {
  const placeholders = ["New", "Surf", "Vintage", "Trips", "Drop"];

  return (
    <div
      data-testid="story-highlights-stub"
      className="flex justify-center gap-3 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-4 sm:py-4 [&::-webkit-scrollbar]:hidden"
    >
      {placeholders.map((label) => (
        <button
          key={label}
          type="button"
          data-testid={`story-highlight-${label.toLowerCase()}`}
          className="flex shrink-0 flex-col items-center gap-1.5"
          aria-label={`${label} highlight`}
        >
          <span className="flex size-12 items-center justify-center rounded-full border-2 border-ui-border bg-background-secondary text-base text-text-primary/50 shadow-inner sm:size-14 sm:text-lg">
            {label === "New" ? "+" : ""}
          </span>
          <span className="max-w-14 truncate text-[10px] font-medium text-text-secondary">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
