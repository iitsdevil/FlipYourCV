import { Clipboard } from "@capacitor/clipboard";
import { IS_NATIVE } from "../config.js";
import { labelsFor } from "./cvLabels.js";

// Plain-text version of an optimized CV, for "Copy Text".
export function cvToPlainText(result) {
  const labels = labelsFor(result);
  const title = (key) => labels[key].toUpperCase();
  const joined = (parts, sep) => parts.filter(Boolean).join(sep);
  const section = (key, lines) => (lines?.length ? ["", title(key), ...lines] : []);
  return [
    ...[result.name, result.email, result.phone, result.location, result.linkedin].filter(Boolean),
    ...section("summary", result.summary ? [result.summary] : []),
    ...section("experience", (result.experience || []).flatMap(j => [
      joined([joined([j.title, j.company], " — "), j.duration && `(${j.duration})`], " "),
      ...(j.bullets || []).map(b => `• ${b}`),
    ])),
    ...section("education", (result.education || []).map(e => joined([e.degree, e.institution, e.year], " | "))),
    ...section("skills", result.skills?.length ? [result.skills.join(", ")] : []),
    ...section("languages", (result.languages || []).map(l => joined([l.language, l.level], " — "))),
    ...section("certifications", (result.certifications || []).map(c => `• ${c}`)),
  ].join("\n");
}

// Uses the native clipboard inside the Android/iOS app, the browser one otherwise.
export function copyToClipboard(text) {
  return IS_NATIVE ? Clipboard.write({ string: text }) : navigator.clipboard.writeText(text);
}
