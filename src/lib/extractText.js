// Legacy build includes polyfills (e.g. Promise.withResolvers) for older
// Android WebViews and browsers; the modern build needs Chrome 119+.
import pdfWorkerUrl from "pdfjs-dist/legacy/build/pdf.worker.mjs?url";

// Reads a PDF, DOCX or TXT file in the browser and returns its plain text.
// mammoth (Word) and PDF.js are loaded on demand, only when that file type is used.
export async function extractText(f) {
  const ext = f.name.split(".").pop().toLowerCase();
  if (ext === "txt") return await f.text();
  if (ext === "docx") {
    const buf = await f.arrayBuffer();
    const mod = await import("mammoth");
    const mammoth = mod.default || mod; // CommonJS package
    const res = await mammoth.extractRawText({ arrayBuffer: buf });
    return res.value;
  }
  if (ext === "pdf") {
    const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    const buf = await f.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;

    const pagePromises = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      pagePromises.push(
        pdf.getPage(i).then(page =>
          page.getTextContent().then(content =>
            content.items.map((s) => s.str).join(" ")
          )
        )
      );
    }
    const pageTexts = await Promise.all(pagePromises);
    return pageTexts.join("\n");
  }
  throw new Error("Unsupported file type. Please upload PDF, DOCX, or TXT.");
}
