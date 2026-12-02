import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { IS_NATIVE } from "../config.js";

// ─── PDF Generator ────────────────────────────────────────────────────────────
export async function generatePDF(data) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 28;          // narrower margins → wider content
  const contentW = pageW - margin * 2;
  let y = 36;

  const checkPage = (needed = 20) => {
    if (y + needed > pageH - 32) { doc.addPage(); y = 36; }
  };

  const sectionTitle = (text) => {
    checkPage(30);
    y += 10;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(30, 30, 30);
    doc.text(text.toUpperCase(), margin, y);
    doc.setDrawColor(30, 30, 30);
    doc.setLineWidth(1);
    doc.line(margin, y + 3, margin + contentW, y + 3);
    y += 16;
  };

  // NAME
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(10, 10, 10);
  doc.text(data.name || "Your Name", margin, y);
  y += 26;

  // CONTACT
  const contactParts = [data.email, data.phone, data.location, data.linkedin].filter(Boolean);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  const contactLine = doc.splitTextToSize(contactParts.join("  |  "), contentW);
  contactLine.forEach(line => { doc.text(line, margin, y); y += 13; });
  y += 2;
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + contentW, y);
  y += 14;

  // SUMMARY
  if (data.summary) {
    sectionTitle("Professional Summary");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    const lines = doc.splitTextToSize(data.summary, contentW);
    lines.forEach(line => { checkPage(14); doc.text(line, margin, y); y += 14; });
    y += 4;
  }

  // EXPERIENCE
  if (data.experience?.length > 0) {
    sectionTitle("Work Experience");
    data.experience.forEach(job => {
      checkPage(44);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(10, 10, 10);
      doc.text(job.title || "", margin, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      const durW = doc.getTextWidth(job.duration || "");
      doc.text(job.duration || "", margin + contentW - durW, y);
      y += 15;
      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text(job.company || "", margin, y);
      y += 13;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(50, 50, 50);
      (job.bullets || []).forEach(bullet => {
        const blines = doc.splitTextToSize(`• ${bullet}`, contentW - 12);
        blines.forEach((line, i) => {
          checkPage(13);
          doc.text(i === 0 ? line : `  ${line.trim()}`, margin + 8, y);
          y += 13;
        });
      });
      y += 6;
    });
  }

  // EDUCATION
  if (data.education?.length > 0) {
    sectionTitle("Education");
    data.education.forEach(edu => {
      checkPage(30);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(10, 10, 10);
      doc.text(edu.degree || "", margin, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      const yearW = doc.getTextWidth(edu.year || "");
      doc.text(edu.year || "", margin + contentW - yearW, y);
      y += 15;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      doc.text(edu.institution || "", margin, y);
      y += 18;
    });
  }

  // SKILLS
  if (data.skills?.length > 0) {
    sectionTitle("Skills");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    // Print 3 skills per row
    const cols = 3;
    const colW = contentW / cols;
    for (let i = 0; i < data.skills.length; i += cols) {
      checkPage(14);
      for (let j = 0; j < cols; j++) {
        if (data.skills[i + j]) {
          doc.text(`• ${data.skills[i + j]}`, margin + j * colW, y);
        }
      }
      y += 14;
    }
    y += 4;
  }

  // LANGUAGES
  if (data.languages?.length > 0) {
    sectionTitle("Languages");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    const cols = 3;
    const colW = contentW / cols;
    for (let i = 0; i < data.languages.length; i += cols) {
      checkPage(28);
      for (let j = 0; j < cols; j++) {
        const lang = data.languages[i + j];
        if (lang) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.setTextColor(30, 30, 30);
          doc.text(lang.language || "", margin + j * colW, y);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          doc.setTextColor(100, 100, 100);
          doc.text(lang.level || "", margin + j * colW, y + 13);
        }
      }
      y += 28;
    }
    y += 4;
  }

  // CERTIFICATIONS
  if (data.certifications?.length > 0) {
    sectionTitle("Certifications");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    data.certifications.forEach(cert => {
      checkPage(14);
      doc.text(`• ${cert}`, margin + 8, y);
      y += 14;
    });
    y += 4;
  }

  // HOBBIES
  if (data.hobbies?.length > 0) {
    sectionTitle("Hobbies & Interests");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    const hobbiesText = data.hobbies.join("  •  ");
    const hlines = doc.splitTextToSize(hobbiesText, contentW);
    hlines.forEach(line => { checkPage(14); doc.text(line, margin, y); y += 14; });
    y += 4;
  }

  // REFERENCES
  if (data.references?.length > 0) {
    sectionTitle("References");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    // Check if "available upon request"
    if (data.references.length === 1 && data.references[0].name?.toLowerCase().includes("available")) {
      checkPage(14);
      doc.text("Available upon request", margin, y);
      y += 14;
    } else {
      const cols = 2;
      const colW = contentW / cols;
      for (let i = 0; i < data.references.length; i += cols) {
        checkPage(56);
        for (let j = 0; j < cols; j++) {
          const ref = data.references[i + j];
          if (ref) {
            const x = margin + j * colW;
            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.setTextColor(20, 20, 20);
            doc.text(ref.name || "", x, y);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(10);
            doc.setTextColor(60, 60, 60);
            if (ref.title) { doc.text(ref.title, x, y + 13); }
            if (ref.company) { doc.text(ref.company, x, y + 26); }
            if (ref.contact) { doc.text(ref.contact, x, y + 39); }
          }
        }
        y += 56;
      }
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
