// Static export writes the locale pages to out/fa/ and out/en/.
// The bare domain (/) should land on the Persian home, so root gets a light
// redirect page instead of a duplicate copy — otherwise Google treats / and
// /fa/ as duplicates and picks its own canonical.
import { writeFile } from "node:fs/promises";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://128y.ir").replace(/\/+$/, "");

const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>حسین یحیی‌پور — 128Y</title>
  <link rel="canonical" href="${SITE}/fa/">
  <link rel="alternate" hreflang="fa" href="${SITE}/fa/">
  <link rel="alternate" hreflang="en" href="${SITE}/en/">
  <link rel="alternate" hreflang="x-default" href="${SITE}/fa/">
  <meta http-equiv="refresh" content="0; url=/fa/">
  <script>location.replace("/fa/");</script>
</head>
<body>
  <p><a href="/fa/">حسین یحیی‌پور — 128Y</a></p>
</body>
</html>
`;

try {
  await writeFile("out/index.html", html, "utf8");
  console.log("postbuild: wrote root redirect → /fa/");
} catch (err) {
  console.warn("postbuild: root index.html not created:", err.message);
}
