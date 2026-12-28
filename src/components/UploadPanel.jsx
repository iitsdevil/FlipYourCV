import { UploadIcon, FileIcon, LockIcon } from "./Icons.jsx";

// "Your CV" panel: drop zone, paste box, job title, Cloudflare check, Optimize button.
export default function UploadPanel({
  t,
  file, extracting, dragging, setDragging, onFile, fileInputRef,
  rawText, setRawText, jobTitle, setJobTitle,
  turnstileRef, turnstileToken, agreed, setAgreed, loading, onConvert, onReset,
}) {
  const hasText = rawText.trim().length > 0;
  return (
    <section className="panel">
      <h2 className="panel-title">{t("step1title")}</h2>

      {extracting ? (
        <div className="upload-zone is-busy" role="status">
          <div className="spinner" />
          <strong>{t("reading")}</strong>
        </div>
      ) : file ? (
        <div className="file-loaded">
          <FileIcon size={22} />
          <div className="file-info">
            <div className="file-name"><bdi>{file.name}</bdi></div>
            <div className="file-meta">{(file.size / 1024).toFixed(1)} KB · {t("found", { word: rawText.split(/\s+/).filter(Boolean).length })}</div>
          </div>
          <button className="btn-quiet" onClick={onReset}>{t("remove")}</button>
        </div>
      ) : (
        <div className={`upload-zone ${dragging ? "dragging" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); onFile(e.dataTransfer.files[0]); }}>
          <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt" aria-label={`${t("dropArea")}. ${t("supports")}`} onChange={(e) => onFile(e.target.files[0])} />
          <span className="upload-icon"><UploadIcon size={24} /></span>
          <strong>{t("dropArea")}</strong>
          <span>{t("supports")}</span>
        </div>
      )}

      <textarea className="field cv-textarea" dir="auto" aria-label={t("paste")} placeholder={t("paste")} value={rawText} onChange={(e) => setRawText(e.target.value)} rows={7} maxLength={20000} />
      {hasText && <div className={`char-count ${rawText.length > 18000 ? "near-limit" : ""}`} dir="ltr">{rawText.length.toLocaleString("en")} / 20,000</div>}

      <label htmlFor="job-title" className="field-label">{t("jobLabel")}</label>
      <input id="job-title" className="field" dir="auto" placeholder={t("jobPh")} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} maxLength={200} />

      <div ref={turnstileRef} className="turnstile"></div>
      {/* Starts unticked on purpose: consent must be an action the visitor takes */}
      <label className="consent">
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <span>
          {t("consent")} <a href="/terms.html" target="_blank" rel="noopener">{t("termsLink")}</a> {t("consentAnd")} <a href="/privacy.html" target="_blank" rel="noopener">{t("privacyLink")}</a>.
        </span>
      </label>
      <button className="btn-primary btn-convert" onClick={onConvert} disabled={loading || !hasText || !agreed || !turnstileToken}>
        {loading ? <><span className="spinner" /> {t("converting")}</> : t("convert")}
      </button>
      {!loading && (!hasText || !agreed || !turnstileToken) && <p className="hint">{t(!hasText ? "needCv" : !agreed ? "needConsent" : "needCheck")}</p>}
      <p className="privacy-note"><LockIcon size={14} /><span>{t("privacyNote")}</span></p>
    </section>
  );
}
