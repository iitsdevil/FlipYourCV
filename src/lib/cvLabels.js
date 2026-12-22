// Section headings for the CV itself. They follow the CV's own language, not the
// website's: an Arabic CV gets Arabic headings even if the site is in English.
const LABELS = {
  en: {
    summary: "Professional Summary", experience: "Work Experience", education: "Education",
    skills: "Skills", languages: "Languages", certifications: "Certifications",
    hobbies: "Hobbies & Interests", references: "References",
    onRequest: "Available upon request", noName: "Your Name",
  },
  ar: {
    summary: "الملخص المهني", experience: "الخبرات العملية", education: "التعليم",
    skills: "المهارات", languages: "اللغات", certifications: "الشهادات",
    hobbies: "الهوايات والاهتمامات", references: "المراجع",
    onRequest: "تُقدَّم عند الطلب", noName: "اسمك",
  },
};

const ARABIC_LETTERS = /[\u0620-\u064A\u066E-\u06D3]/g;
const LATIN_LETTERS = /[A-Za-z]/g;

export const hasArabic = (text) => /[\u0620-\u064A\u066E-\u06D3]/.test(text || "");

// A CV counts as Arabic when most of its letters are
export function isArabicCV(cv) {
  const text = [
    cv.name, cv.summary, ...(cv.skills || []),
    ...(cv.experience || []).flatMap((j) => [j.title, j.company, ...(j.bullets || [])]),
    ...(cv.education || []).flatMap((e) => [e.degree, e.institution]),
  ].join(" ");
  return (text.match(ARABIC_LETTERS) || []).length > (text.match(LATIN_LETTERS) || []).length;
}

export const labelsFor = (cv) => LABELS[isArabicCV(cv) ? "ar" : "en"];

export const isOnRequest = (references) =>
  references?.length === 1 && /available|عند الطلب/i.test(references[0].name || "");
