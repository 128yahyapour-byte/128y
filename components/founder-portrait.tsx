import Image from "next/image";
import { cn, withBase } from "@/lib/utils";

/**
 * Founder portrait with a soft accent glow behind it. In dark mode the
 * frame blends lightly into the page background so the studio backdrop
 * disappears seamlessly.
 */
export function FounderPortrait({
  alt,
  className,
}: {
  alt: string;
  className?: string;
}) {
  return (
    <figure className={cn("group relative mx-auto w-full max-w-sm", className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-teal-400/30 via-blue-500/25 to-indigo-500/30 opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
      />
      <div className="relative overflow-hidden rounded-3xl border border-border shadow-lift dark:[mix-blend-mode:lighten]">
        <Image
          src={withBase("/founder-portrait.webp")}
          alt={alt}
          width={1086}
          height={1448}
          sizes="(max-width: 640px) 384px, 448px"
          className="h-auto w-full object-cover"
        />
      </div>
    </figure>
  );
}
