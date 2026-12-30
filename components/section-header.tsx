import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function SectionHeader({
  title,
  subtitle,
  className,
  as: Heading = "h2",
}: {
  title: string;
  subtitle?: string;
  className?: string;
  /** Pages whose top section is the page's main heading pass "h1". */
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("mb-10 max-w-2xl", className)}>
      <Heading className="text-2xl font-extrabold tracking-tight sm:text-3xl">
        {title}
      </Heading>
      {subtitle ? (
        <p className="mt-2 text-sm font-light text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
