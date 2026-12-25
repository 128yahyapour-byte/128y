"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Motion tokens (ui-ux-pro-max motion.csv + hyperframes atomic rules). */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Scroll-triggered rise-in, runs once, honors reduced motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.35, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered hero entrance: slide-up + fade, block by block via delay. */
export function HeroReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Waterfall arrival for a headline: words rise one after another, the whole
 * cascade capped under half a second. Persian text is split by word, never by
 * character. Reduced motion renders the plain string.
 */
export function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  const words = text.split(" ");
  const step = Math.min(0.04, 0.5 / Math.max(words.length - 1, 1));

  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          data-reveal
          className="inline-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: i * step, ease: EASE_OUT }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Mask reveal for display headlines: each word rises out of an invisible
 * window, one after another. Words, never characters — Persian joins break if
 * a line is cut mid-word. Reduced motion renders the plain string.
 */
export function MaskReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  const words = text.split(" ");
  const step = Math.min(0.055, 0.5 / Math.max(words.length - 1, 1));

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="my-[-0.12em] inline-block overflow-hidden py-[0.12em] align-bottom"
        >
          <motion.span
            data-reveal
            className="inline-block"
            initial={{ y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.75, delay: delay + i * step, ease: EASE_OUT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Spring pop entrance (hyperframes `spring-pop-entrance`): scale 0.98 → 1. */
export function PopReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealList({
  items,
  className,
  itemClassName,
}: {
  items: React.ReactNode[];
  className?: string;
  itemClassName?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div className={className}>
        {items.map((item, i) => (
          <div key={i} className={itemClassName}>
            {item}
          </div>
        ))}
      </div>
    );
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-64px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {items.map((item, i) => (
        <motion.div
          key={i}
          data-reveal
          className={cn(itemClassName)}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: EASE_OUT },
            },
          }}
        >
          {item}
        </motion.div>
      ))}
    </motion.div>
  );
}
