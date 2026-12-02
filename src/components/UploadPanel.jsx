// Left column: "01 Your CV" — file drop zone, paste box, job title,
// Cloudflare check, Optimize button, and the ATS tips underneath.
export default function UploadPanel({
  t, lang,
  file, extracting, dragging, setDragging, onFile, fileInputRef,
  rawText, setRawText, jobTitle, setJobTitle,
  turnstileRef, turnstileToken, loading, onConvert, onReset,
}) {
  return (
    <div>
      <div className={`panel ${lang === 'ar' ? 'ar' : ''}`}>
        <div className="panel-header" style={lang === 'ar' ? { direction: 'ltr', justifyContent: 'flex-end', fontFamily: 'Cairo' } : {}}><span className="num" style={lang === 'ar' ? { marginRight: '12px' } : {}}>01</span><h2>{t("step1title")}</h2></div>
        <div className="panel-body">
          {!file && !extracting ? (
            <div className={`upload-zone ${dragging ? "dragging" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); onFile(e.dataTransfer.files[0]); }}>
              <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt" aria-label={`${t("dropArea")}. ${t("supports")}`} onChange={(e) => onFile(e.target.files[0])} />
              <span className="upload-icon">📄</span>
              <h3>{t("dropArea")}</h3>
              <p>{t("supports")}</p>
            </div>
          ) : extracting ? (
            <div className="upload-zone" style={{ pointerEvents: "none" }}>
              <div className="extract-overlay">
                <div className="big-spinner" />
                <p>{t("reading")}</p>
                <small>{t("extracting")}</small>
              </div>
              <span className="upload-icon" style={{ opacity: 0.15 }}>📄</span>
              <h3 style={{ opacity: 0.15 }}>{t("dropArea")}</h3>
              <p style={{ opacity: 0.15 }}>{t("supports")}</p>
            </div>
          ) : (
            <div className="file-loaded" style={{ flexDirection: lang === 'ar' ? "row-reverse" : "row", textAlign: lang === 'ar' ? "right" : "left" }}>
              <span>✅</span>
              <div className="file-info" style={lang === 'ar' ? { marginLeft: "auto", marginRight: 0 } : { marginRight: "auto", marginLeft: 0 }}>
                <div className="file-name" style={{ direction: "ltr", textAlign: lang === 'ar' ? "right" : "left" }}>{file.name}</div>
                <div className="file-meta">{(file.size / 1024).toFixed(1)} KB · {t("found", { word: rawText.split(/\s+/).length })}</div>
              </div>
              <button className="btn-remove" onClick={onReset}>{t("remove")}</button>
            </div>
          )}
          <textarea className={`cv-textarea ${lang === 'ar' ? 'ar' : ''}`} aria-label={t("paste")} placeholder={t("paste")} value={rawText} onChange={(e) => setRawText(e.target.value)} rows={8} maxLength={20000} />
          <div style={{ textAlign: lang === 'ar' ? 'left' : 'right', fontSize: '0.68rem', fontFamily: "'JetBrains Mono', monospace", color: rawText.length > 18000 ? 'var(--danger)' : 'var(--muted)', marginTop: 4, opacity: rawText.length > 0 ? 1 : 0 }}>
            {rawText.length.toLocaleString()} / 20,000
          </div>
          <label htmlFor="job-title" className={`field-label ${lang === 'ar' ? 'ar' : ''}`}>{t("jobLabel")}</label>
          <input id="job-title" className={`job-input ${lang === 'ar' ? 'ar' : ''}`} placeholder={t("jobPh")} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} maxLength={200} />

          <div ref={turnstileRef} style={{ margin: '12px 0', display: 'flex', justifyContent: 'center' }}></div>
          <button className="btn-convert" style={{ flexDirection: lang === 'ar' ? "row-reverse" : "row" }} onClick={onConvert} disabled={loading || !rawText.trim() || !turnstileToken}>
            {loading ? <><div className="spinner" /> {t("converting")}</> : <>{lang === 'ar' ? '←' : ''} {t("convert")} {lang === 'en' ? '→' : ''}</>}
          </button>
          <p className="privacy-note">🔒 {t("privacyNote")} <a href="/privacy.html">{t("privacyLink")}</a></p>
        </div>
      </div>
      <div className={`tips-grid ${lang === 'ar' ? 'ar' : ''}`} style={{ marginTop: 16 }}>
        {lang === 'ar' ? [
          ["بدون جداول/أعمدة", "أنظمة ATS لا يمكنها قراءة التخطيطات متعددة الأعمدة"],
          ["خطوط بسيطة", "Arial, Calibri, Times New Roman"],
          ["عناوين قياسية", "استخدم العناوين التي تتوقعها أنظمة ATS"],
          ["الكلمات المفتاحية", "طابق الكلمات الموجودة في الوصف الوظيفي"]
        ].map(([tx, d]) => (
          <div className="tip" key={tx}><strong>{tx}</strong>{d}</div>
        )) : [
          ["No Tables/Columns", "ATS systems cannot read multi-column layouts"],
          ["Simple Fonts", "Arial, Calibri, Times New Roman"],
          ["Standard Headings", "Use standard headings ATS expects"],
          ["Keywords", "Match keywords found in the job description"]
        ].map(([tx, d]) => (
          <div className="tip" key={tx}><strong>{tx}</strong>{d}</div>
        ))}
      </div>
    </div>
  );
}
