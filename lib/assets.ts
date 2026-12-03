import fs from "node:fs";
import path from "node:path";

/**
 * Server-only helpers that check whether optional user-supplied assets exist.
 * This keeps the UI honest: no dead resume button, no broken portrait image.
 */
function publicFileExists(relative: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relative));
  } catch {
    return false;
  }
}

export const RESUME_PATH = "/resume/MZK-Resume.pdf";
export const PORTRAIT_CANDIDATES = ["portrait.jpg", "portrait.jpeg", "portrait.png", "portrait.webp"];

export function getResumeUrl(): string | null {
  return publicFileExists("resume/MZK-Resume.pdf") ? RESUME_PATH : null;
}

export function getPortraitUrl(): string | null {
  for (const file of PORTRAIT_CANDIDATES) {
    if (publicFileExists(`images/${file}`)) return `/images/${file}`;
  }
  return null;
}
