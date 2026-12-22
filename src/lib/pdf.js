import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { IS_NATIVE } from "../config.js";
import { createTextWriter } from "./pdfText.js";
import { isArabicCV, labelsFor, isOnRequest } from "./cvLabels.js";

// ─── PDF Generator ────────────────────────────────────────────────────────────
// Works in both directions: "start" is the left edge for English CVs and the
// right edge for Arabic ones, "end" is the opposite edge.
export async function generatePDF(data) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const rtl = isArabicCV(data);
  const labels = labelsFor(data);
  const writer = await createTextWriter(jsPDF, doc, JSON.stringify([data, labels]));

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 28;          // narrower margins → wider content
  const contentW = pageW - margin * 2;
  let y = 36;

  const checkPage = (needed = 20) => {
    if (y + needed > pageH - 32) { doc.addPage(); y = 36; }
  };

  // offset is measured from the start edge
  const atStart = (line, offset = 0, lineY = y) =>
    rtl ? writer.draw(line, pageW - margin - offset, lineY, true) : writer.draw(line, margin + offset, lineY);
  const atEnd = (line) =>
    rtl ? writer.draw(line, margin, y) : writer.draw(line, pageW - margin, y, true);

  const paragraph = (text, lineH, offset = 0) => {
    writer.wrap(text, contentW - offset).forEach(line => { checkPage(lineH); atStart(line, offset); y += lineH; });
  };

  const bullet = (text, lineH) => {
    writer.wrap(text, contentW - 16).forEach((line, i) => {
      checkPage(lineH);
      if (i === 0) atStart("•", 8);
      atStart(line, 15);
      y += lineH;
    });
  };

  // Bold heading with a small date on the opposite side
  const headingWithDate = (heading, date) => {
    writer.setStyle("normal", 10, 100);
    const dateW = date ? writer.width(date) + 12 : 0;
    if (date) atEnd(date);
    writer.setStyle("bold", 12, 10);
    const lines = writer.wrap(heading, contentW - dateW);
    lines.forEach((line, i) => { if (i > 0) y += 14; atStart(line); });
    y += 15;
  };

  // Cells in equal columns. Long text wraps inside its own column.
  const grid = (items, cols, lineH, gap, cellLines) => {
    const colW = contentW / cols;
    for (let i = 0; i < items.length; i += cols) {
      const row = items.slice(i, i + cols).map(item => cellLines(item, colW - 12));
      const height = Math.max(...row.map(lines => lines.length)) * lineH + gap;
      checkPage(height);
      row.forEach((lines, col) => lines.forEach(({ text, style, size, gray }, n) => {
        writer.setStyle(style, size, gray);
        atStart(text, col * colW, y + n * lineH);
      }));
      y += height;
    }
  };
  const cell = (text, maxW, style, size, gray) => {
    writer.setStyle(style, size, gray);
    return writer.wrap(text, maxW).map(line => ({ text: line, style, size, gray }));
  };

  const sectionTitle = (text) => {
    checkPage(44);
    y += 10;
    writer.setStyle("bold", rtl ? 12 : 10, 30);
    atStart(text.toUpperCase());
    doc.setDrawColor(30, 30, 30);
    doc.setLineWidth(1);
    const lineY = y + (rtl ? 6 : 3);
    doc.line(margin, lineY, margin + contentW, lineY);
    y += rtl ? 21 : 16;
  };

  // NAME
  writer.setStyle("bold", 24, 10);
  writer.wrap(data.name || labels.noName, contentW).forEach(line => { atStart(line); y += 26; });

  // CONTACT: each item is placed on its own, so phone numbers and emails keep
  // their left-to-right order inside an Arabic CV
  writer.setStyle("normal", 10, 80);
  const separator = "  |  ";
  let offset = 0;
  [data.email, data.phone, data.location, data.linkedin].filter(Boolean).forEach(part => {
    const partW = writer.width(part);
    if (offset > 0 && offset + writer.width(separator) + partW > contentW) { y += 13; offset = 0; }
    if (offset > 0) { atStart(separator, offset); offset += writer.width(separator); }
    atStart(part, offset);
    offset += partW;
  });
  y += 15;
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + contentW, y);
  y += 14;

  // SUMMARY
  if (data.summary) {
    sectionTitle(labels.summary);
    writer.setStyle("normal", 11, 50);
    paragraph(data.summary, rtl ? 17 : 14);
    y += 4;
  }

  // EXPERIENCE
  if (data.experience?.length > 0) {
    sectionTitle(labels.experience);
    data.experience.forEach(job => {
      checkPage(44);
      headingWithDate(job.title, job.duration);
      writer.setStyle("italic", 10, 60);
      if (job.company) paragraph(job.company, rtl ? 16 : 13);
      writer.setStyle("normal", 11, 50);
      (job.bullets || []).forEach(text => bullet(text, rtl ? 16 : 13));
      y += 6;
    });
  }

  // EDUCATION
  if (data.education?.length > 0) {
    sectionTitle(labels.education);
    data.education.forEach(edu => {
      checkPage(30);
      headingWithDate(edu.degree, edu.year);
      writer.setStyle("normal", 11, 60);
      if (edu.institution) paragraph(edu.institution, 15);
      y += 3;
    });
  }

  // SKILLS
  if (data.skills?.length > 0) {
    sectionTitle(labels.skills);
    grid(data.skills, 3, rtl ? 16 : 14, 0, (skill, maxW) =>
      cell(`• ${skill}`, maxW, "normal", 11, 50));
    y += 4;
  }

  // LANGUAGES
  if (data.languages?.length > 0) {
    sectionTitle(labels.languages);
    grid(data.languages, 3, rtl ? 15 : 13, 2, (lang, maxW) => [
      ...cell(lang.language, maxW, "bold", 11, 30),
      ...cell(lang.level, maxW, "normal", 10, 100),
    ]);
    y += 4;
  }

  // CERTIFICATIONS
  if (data.certifications?.length > 0) {
    sectionTitle(labels.certifications);
    writer.setStyle("normal", 11, 50);
    data.certifications.forEach(cert => bullet(cert, rtl ? 16 : 14));
    y += 4;
  }

  // HOBBIES
  if (data.hobbies?.length > 0) {
    sectionTitle(labels.hobbies);
    writer.setStyle("normal", 11, 50);
    paragraph(data.hobbies.join("  •  "), rtl ? 16 : 14);
    y += 4;
  }

  // REFERENCES
  if (data.references?.length > 0) {
    sectionTitle(labels.references);
    if (isOnRequest(data.references)) {
      writer.setStyle("normal", 11, 50);
      paragraph(labels.onRequest, 14);
    } else {
      grid(data.references, 2, rtl ? 15 : 13, 8, (ref, maxW) => [
        ...cell(ref.name, maxW, "bold", 11, 20),
        ...[ref.title, ref.company, ref.contact].flatMap(text => cell(text, maxW, "normal", 10, 60)),
      ]);
    }
  }

  return savePDF(doc, "ats-optimized-cv.pdf");
}

// Browsers download the file directly. In the app, write it to the cache
// and open the share sheet so the user can save it or send it anywhere.
async function savePDF(doc, fileName) {
  if (!IS_NATIVE) { doc.save(fileName); return; }
  const base64 = doc.output("datauristring").split(",")[1];
  const { uri } = await Filesystem.writeFile({ path: fileName, data: base64, directory: Directory.Cache });
  await Share.share({ title: fileName, files: [uri], dialogTitle: "Save or share your CV" });
}
