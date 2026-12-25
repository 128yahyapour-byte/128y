import path from "node:path";
import { pathToFileURL } from "node:url";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { MDXComponents } from "mdx/types";

/** Post body elements, styled with the site's tokens. */
const components: MDXComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      {...props}
      className="mt-12 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 {...props} className="mt-8 text-lg font-semibold" />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p
      {...props}
      className="mt-5 text-base font-light leading-9 text-muted-foreground"
    />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul
      {...props}
      className="mt-5 list-disc space-y-2 ps-6 text-base font-light leading-8 text-muted-foreground"
    />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol
      {...props}
      className="mt-5 list-decimal space-y-2 ps-6 text-base font-light leading-8 text-muted-foreground"
    />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      {...props}
      className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
    />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong {...props} className="font-semibold text-foreground" />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      {...props}
      className="mt-6 border-s-2 border-accent ps-5 text-base font-light italic leading-8 text-muted-foreground"
    />
  ),
  hr: (props: React.ComponentProps<"hr">) => (
    <hr {...props} className="my-10 border-border" />
  ),
  pre: (props: React.ComponentProps<"pre">) => (
    <pre
      {...props}
      dir="ltr"
      className="mt-5 overflow-x-auto rounded-xl border border-border bg-card p-4 text-sm leading-7 [&>code]:bg-transparent [&>code]:p-0"
    />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code {...props} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em]" />
  ),
};

const BASE_URL = pathToFileURL(
  path.join(process.cwd(), "content", "blog", "index.mdx")
);

/** Render one post body, compiled from its MDX source at build time. */
export async function Mdx({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    baseUrl: BASE_URL,
    format: "mdx",
  });
  return <Content components={components} />;
}
