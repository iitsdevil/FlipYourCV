import { Clipboard } from "@capacitor/clipboard";
import { IS_NATIVE } from "../config.js";

// Plain-text version of an optimized CV, for "Copy Text".
export function cvToPlainText(result) {
  return [
    result.name, result.email, result.phone, result.location, result.linkedin,
    "", "PROFESSIONAL SUMMARY", result.summary,
    "", "WORK EXPERIENCE",
    ...(result.experience || []).flatMap(j => [
      `${j.title} — ${j.company} (${j.duration})`,
      ...(j.bullets || []).map(b => `• ${b}`),
    ]),
    "", "EDUCATION",
    ...(result.education || []).map(e => `${e.degree} | ${e.institution} | ${e.year}`),
    "", "SKILLS", (result.skills || []).join(", "),
    "", "LANGUAGES",
    ...(result.languages || []).map(l => `${l.language} — ${l.level}`),
  ].filter(l => l !== undefined).join("\n");
}

// Uses the native clipboard inside the Android/iOS app, the browser one otherwise.
export function copyToClipboard(text) {
  return IS_NATIVE ? Clipboard.write({ string: text }) : navigator.clipboard.writeText(text);
}
