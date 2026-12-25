import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card text-card-foreground shadow-card transition-colors duration-200",
        className
      )}
      {...props}
    />
  );
}

export function Badge({
  tone = "accent",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "accent" | "gold" | "neutral";
}) {
  const tones = {
    accent: "bg-accent-soft text-accent border-accent/25",
    gold: "bg-muted text-foreground border-border",
    neutral: "bg-muted text-muted-foreground border-border",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
