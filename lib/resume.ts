import fs from "node:fs";
import path from "node:path";

/**
 * Whether public/resume.pdf exists at build time. Pages are prerendered on the
 * build machine, so the answer stays fixed for that deploy and the "Download CV"
 * button never points at a missing file. Import only from server components.
 */
export const hasResumePdf = fs.existsSync(
  path.join(process.cwd(), "public", "resume.pdf")
);
