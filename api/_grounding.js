// Checks the AI's CV against the text the visitor submitted, so facts the model
// made up never reach a real job application. (The leading "_" stops Vercel from
// exposing this file as an API endpoint.)

const HAS_ARABIC = /[\u0621-\u064A]/;

// Make spelling variants comparable: Arabic digits, tashkeel, alef/ya/ta marbuta, case.
export function normalize(text) {
  return String(text ?? "")
    .normalize("NFKC")
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/٫/g, ".").replace(/٬/g, ",")
    .toLowerCase();
}

// "5,000" -> "5000", "99.90" -> "99.9"
function numbersIn(text) {
  const found = normalize(text).match(/\d+(?:[.,]\d+)*/g) || [];
  return found.map((n) => String(Number(n.replace(/,(?=\d{3}(?!\d))/g, "").replace(/,/g, "."))));
}

function wordsIn(text) {
  return (normalize(text).match(/[\p{L}\p{N}]+/gu) || [])
    // Arabic: ignore "the/and the" prefixes and feminine/adjective endings,
    // so "إنجليزي" and "الإنجليزية" count as the same word
    .map((w) => w.replace(/^(?:وال|بال|ال)(?=.{3})/, "").replace(/(?<=.{3})(?:يه|ي|ه)$/, ""))
    .filter((w) => w.length > 2);
}

const digitsOnly = (text) => normalize(text).replace(/\D/g, "");

function makeSource(cvText) {
  const text = normalize(cvText);
  const numbers = new Set(numbersIn(cvText));
  const words = new Set(wordsIn(cvText));
  return {
    text,
    digits: digitsOnly(cvText),
    isArabic: HAS_ARABIC.test(cvText),
    numbersOk: (s) => numbersIn(s).every((n) => numbers.has(n)),
    mentions: (s) => wordsIn(s).some((w) => words.has(w)),
  };
}

// Sentences or bullets that state a number the visitor never gave.
export function findInventedNumbers(result, cvText) {
  const src = makeSource(cvText);
  const claims = [result.summary, ...result.experience.flatMap((j) => j.bullets)];
  return claims.filter((c) => !src.numbersOk(c));
}

// Named tools and standards (SAP, IFRS...) must appear in the CV. In an Arabic CV
// that covers any Latin-script name.
function skillIsSupported(skill, src) {
  const names = skill.match(src.isArabic ? /[A-Za-z][A-Za-z0-9+#.]+/g : /\b[A-Z][A-Z0-9+#]+\b/g) || [];
  return names.every((n) => src.text.includes(normalize(n).replace(/\.$/, ""))) && src.numbersOk(skill);
}

// Last line of defence: remove whatever still isn't backed by the submitted CV.
export function removeUnsupported(result, cvText) {
  const src = makeSource(cvText);
  const inText = (s) => src.text.includes(normalize(s).trim());
  const digits = digitsOnly(result.phone);
  return {
    ...result,
    email: inText(result.email) ? result.email : "",
    phone: digits && src.digits.includes(digits) ? result.phone : "",
    linkedin: inText(result.linkedin.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "")) ? result.linkedin : "",
    location: src.mentions(result.location) ? result.location : "",
    summary: result.summary.split(/(?<=[.!?؟])\s+/).filter(src.numbersOk).join(" "),
    experience: result.experience.map((j) => ({
      ...j,
      duration: src.numbersOk(j.duration) ? j.duration : "",
      bullets: j.bullets.filter(src.numbersOk),
    })),
    education: result.education.map((e) => ({ ...e, year: src.numbersOk(e.year) ? e.year : "" })),
    skills: result.skills.filter((s) => skillIsSupported(s, src)),
    certifications: result.certifications.filter((c) => src.mentions(c) && src.numbersOk(c)),
    languages: result.languages.filter((l) => src.mentions(l.language)),
    hobbies: result.hobbies.filter(src.mentions),
    references: result.references.filter((r) => src.mentions(r.name)),
  };
}
