"use client";

import Link from "next/link";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { useTheme } from "@/lib/theme";

/**
 * Astryx design-system provider, bound to the site's own light/dark state so
 * Astryx components follow the toggle in the navbar.
 */
export function AstryxProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <Theme theme={neutralTheme} mode={theme}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
