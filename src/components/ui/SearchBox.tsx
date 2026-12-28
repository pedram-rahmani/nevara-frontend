import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/FormControls";
import { cn } from "@/lib/utils/cn";

type SearchBoxVariant = "hero" | "compact";

interface SearchSuggestion {
  label: string;
  href: string;
}

interface SearchBoxProps {
  variant?: SearchBoxVariant;
  action?: string;
  name?: string;
  placeholder?: string;
  buttonLabel?: string;
  suggestions?: readonly SearchSuggestion[];
  className?: string;
}

export function SearchBox({
  variant = "hero",
  action = "/search",
  name = "q",
  placeholder = "دکتر، کلینیک، آزمایش یا داروخانه...",
  buttonLabel = "جستجو",
  suggestions = [],
  className,
}: SearchBoxProps) {
  const isHero = variant === "hero";

  return (
    <div className={cn("w-full", className)}>
      <form
        action={action}
        className={cn(
          "flex gap-2 border border-border bg-surface",
          isHero
            ? "flex-col rounded-3xl p-3 shadow-xl shadow-content/5 sm:flex-row"
            : "rounded-xl p-2",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-5 shrink-0 text-content-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <Input
            name={name}
            type="search"
            placeholder={placeholder}
            aria-label="جستجوی خدمات سلامت"
            containerClassName="min-w-0 flex-1"
            className="h-auto border-0 bg-transparent px-0 py-2 shadow-none focus:ring-0"
          />
        </div>
        <Button
          type="submit"
          size={isHero ? "lg" : "md"}
          className={cn("w-full", isHero ? "sm:w-auto" : "")}
        >
          {buttonLabel}
        </Button>
      </form>

      {suggestions.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <ButtonLink
              key={suggestion.label}
              href={suggestion.href}
              variant="ghost"
              size="sm"
              className="border border-border bg-surface text-content-muted hover:bg-surface-hover hover:text-primary"
            >
              {suggestion.label}
            </ButtonLink>
          ))}
        </div>
      )}
    </div>
  );
}
