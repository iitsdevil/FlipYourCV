import arabicRegular from "../assets/fonts/NotoNaskhArabic-Regular.ttf?url";
import arabicBold from "../assets/fonts/NotoNaskhArabic-Bold.ttf?url";
import latinRegular from "../assets/fonts/LiberationSans-Regular.ttf?url";
import latinBold from "../assets/fonts/LiberationSans-Bold.ttf?url";
import { hasArabic } from "./cvLabels.js";

// jsPDF's built-in Helvetica only covers Western European letters. Arabic, and
// letters like Ł or Ş, need an embedded font. Each line is split into runs and
// every run is drawn in a font that has its letters, so "ERP (SAP)" inside an
// Arabic sentence works. Fonts are downloaded only when a CV needs them.
const EXTRA_FONTS = {
  arabic: { normal: arabicRegular, bold: arabicBold },
  latinExt: { normal: latinRegular, bold: latinBold },
};

const ARABIC_CHAR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFE]/;
const HELVETICA_CHAR = /[\x20-\x7E\xA0-\xFF\u20AC\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u017D\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u017E\u0178]/;
const LATIN_BRACKETS = /[A-Za-z0-9][ ]?\([A-Za-z0-9][^()\u0600-\u06FF\uFB50-\uFEFE]*\)/g;
const LTR_MARK = "\u200E";
const ARABIC_WORD = /[\u0620-\u064A\u066E-\u06D3\u06FA-\u06FF]+/g;
const TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670]/g;

const fontFor = (ch) => (ARABIC_CHAR.test(ch) ? "arabic" : HELVETICA_CHAR.test(ch) ? "helvetica" : "latinExt");

async function loadFont(doc, name) {
  for (const [style, url] of Object.entries(EXTRA_FONTS[name])) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Couldn't load the PDF font. Check your connection and try again.");
    const bytes = new Uint8Array(await res.arrayBuffer());
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    const file = `${name}-${style}.ttf`;
    doc.addFileToVFS(file, btoa(binary));
    doc.addFont(file, name, style);
  }
}

// Two adjustments to how this document handles text
function adjustEvents(doc) {
  const topics = doc.internal.events.getTopics();

  // Text reaches jsPDF already shaped and in drawing order. Its own Arabic step
  // would join letters a second time and misspell words ("ال" became "لا").
  delete topics.preProcessText;

  // Joined letter shapes have their own Unicode codes. Record the normal letters
  // instead, so ATS software and copy-paste read real Arabic words. The "لا" pair
  // keeps its single code: some readers reverse pairs and would scramble it.
  const toNormalLetters = (cmap) => cmap.replace(/><(f[be][0-9a-f]{2})>/g, (whole, code) => {
    const letters = String.fromCharCode(parseInt(code, 16)).normalize("NFKC");
    return letters.length === 1 ? `><${letters.charCodeAt(0).toString(16).padStart(4, "0")}>` : whole;
  });
  for (const entry of Object.values(topics.putFont || {})) {
    const original = entry[0];
    entry[0] = (options) => original({
      ...options,
      putStream: (stream) => options.putStream(
        stream.data?.startsWith?.("/CIDInit") ? { ...stream, data: toNormalLetters(stream.data) } : stream
      ),
    });
  }
}

// allText: everything that will be drawn, to know which fonts to load
export async function createTextWriter(jsPDF, doc, allText) {
  const used = new Set([...allText.normalize("NFC")].map(fontFor));
  used.delete("helvetica");
  for (const name of used) await loadFont(doc, name);
  adjustEvents(doc);

  const bidi = new jsPDF.__bidiEngine__({});
  let style = "normal";

  // Joined letter shapes. Vowel marks are dropped: they'd be misplaced without
  // a full text-shaping engine, and CVs read normally without them.
  const shape = (raw) => {
    const text = raw.normalize("NFC");
    if (!hasArabic(text)) return text;
    // Word by word: jsPDF would treat "،" as a letter and join the one before it
    return text.replace(TASHKEEL, "").replace(ARABIC_WORD, (word) => doc.processArabic(word));
  };

  // Logical order -> the left-to-right order glyphs are drawn in
  const toVisual = (shaped) => {
    if (!ARABIC_CHAR.test(shaped)) return shaped;
    bidi.setOptions({ isInputVisual: false, isOutputVisual: true, isInputRtl: true, isOutputRtl: false, isSymmetricSwapping: true });
    // Keep the brackets of "ERP (SAP, Oracle)" with their Latin text. The invisible
    // mark steers the ordering and is removed before drawing.
    const marked = shaped.replace(LATIN_BRACKETS, (match) => `${match}${LTR_MARK}`);
    return bidi.doBidiReorder(marked).replaceAll(LTR_MARK, "");
  };

  const runsOf = (text) => {
    const runs = [];
    for (const ch of text) {
      const last = runs[runs.length - 1];
      const font = ch === " " && last ? last.font : fontFor(ch);
      if (last && last.font === font) last.text += ch;
      else runs.push({ font, text: ch });
    }
    return runs;
  };

  const useFont = (font) => doc.setFont(font, font === "helvetica" || style !== "italic" ? style : "normal");

  // jsPDF measures Helvetica with kerning but draws it without
  const runWidth = (text) => doc.getStringUnitWidth(text, { doKerning: false }) * doc.getFontSize();

  const shapedWidth = (shaped) =>
    runsOf(shaped).reduce((w, run) => { useFont(run.font); return w + runWidth(run.text); }, 0);

  return {
    setStyle(newStyle, size, gray) {
      style = newStyle;
      doc.setFontSize(size);
      doc.setTextColor(gray, gray, gray);
    },

    width: (text) => shapedWidth(shape(text || "")),

    // Returns lines ready for draw()
    wrap(text, maxWidth) {
      const lines = [];
      let line = "";
      for (let word of shape(text || "").split(/\s+/).filter(Boolean)) {
        const next = line ? `${line} ${word}` : word;
        if (shapedWidth(next) <= maxWidth) { line = next; continue; }
        if (line) lines.push(line);
        // A single word wider than the column (long URL): break it
        while (shapedWidth(word) > maxWidth && word.length > 1) {
          let cut = word.length - 1;
          while (cut > 1 && shapedWidth(word.slice(0, cut)) > maxWidth) cut--;
          lines.push(word.slice(0, cut));
          word = word.slice(cut);
        }
        line = word;
      }
      if (line) lines.push(line);
      return lines;
    },

    // x is the left edge, or the right edge when alignRight is true
    draw(line, x, y, alignRight = false) {
      const visual = toVisual(shape(line || ""));
      let cursor = alignRight ? x - shapedWidth(visual) : x;
      for (const run of runsOf(visual)) {
        useFont(run.font);
        // Already in visual order: stop jsPDF from reordering it again
        doc.text(run.text, cursor, y, { isInputVisual: true, isOutputVisual: true, isInputRtl: false, isOutputRtl: false });
        cursor += runWidth(run.text);
      }
    },
  };
}
