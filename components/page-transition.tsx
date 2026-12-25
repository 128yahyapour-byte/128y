"use client";

import * as React from "react";

type ViewTransitionProps = {
  children?: React.ReactNode;
  default?: "auto" | "none";
  enter?: "auto" | "none";
  exit?: "auto" | "none";
  update?: "auto" | "none";
  share?: "auto" | "none";
};

// React 19.3 ships <ViewTransition>; read it at runtime so an older React
// still renders the page, just without the animation.
const ViewTransition = (
  React as unknown as { ViewTransition?: React.ComponentType<ViewTransitionProps> }
).ViewTransition;

/**
 * Animates a route change with the View Transitions API. Next.js navigations are
 * React Transitions, so the browser cross-fades the old page into the new one;
 * CSS turns the animation off under prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const VT = ViewTransition;
  if (!VT) return <>{children}</>;
  return (
    <VT>
      <div>{children}</div>
    </VT>
  );
}
