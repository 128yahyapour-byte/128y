import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

/**
 * Editorial section opener: a small numbered label on a rule, the display
 * headline, then one line of context. Every section on the site uses it, so
 * the reading rhythm never changes between pages.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-10 max-w-3xl", className)}>
      <div className="flex items-center gap-3">
        {index ? <span className="eyebrow numeral">{index}</span> : null}
        <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      </div>
      <h2 className="display-2 mt-4">{title}</h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-pretty text-sm font-light leading-7 text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
