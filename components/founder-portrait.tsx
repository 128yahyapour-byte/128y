import Image from "next/image";
import { cn, withBase } from "@/lib/utils";

/**
 * Founder portrait in a plain hairline frame; in dark mode the studio
 * backdrop blends lightly into the page background.
 */
export function FounderPortrait({
  alt,
  className,
}: {
  alt: string;
  className?: string;
}) {
  return (
    <figure className={cn("mx-auto w-full max-w-sm", className)}>
      <div className="overflow-hidden rounded-xl border border-border shadow-card dark:[mix-blend-mode:lighten]">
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
