import CVPreview from "./CVPreview.jsx";

// Right column: "02 Preview & Results" — loading state, ATS score, CV preview,
// AI tips and the Export / Copy / Remove buttons, or the empty state.
export default function ResultsPanel({ t, lang, loading, loadingMsg, result, displayScore, copied, onDownload, onCopy, onReset }) {
  return (
    <div className={`panel ${lang === 'ar' ? 'ar' : ''}`}>
      <div className="panel-header" style={lang === 'ar' ? { direction: 'ltr', justifyContent: 'flex-end', fontFamily: 'Cairo' } : {}}><span className="num" style={lang === 'ar' ? { marginRight: '12px' } : {}}>02</span><h2>{t("step2title")}</h2></div>
      <div className="panel-body" aria-live="polite" aria-busy={loading}>
        {loading ? (
          <div className="loading-state"><div className="big-spinner" /><p style={{ direction: "ltr" }}>{loadingMsg}</p></div>
        ) : result ? (
          <>
            {result.score != null && (
              <div className="score-card" style={{ flexDirection: lang === 'ar' ? "row-reverse" : "row" }}>
                <div className="score-num" style={{ direction: "ltr" }}>{displayScore}</div>
                <div className="score-details" style={{ textAlign: lang === 'ar' ? "right" : "left" }}>
                  <h4>{t("statusTitle")}</h4>
                  <p>{t("scoreMax")} {result.score >= 80 ? t("scoreGood") : result.score >= 60 ? t("scoreOk") : t("scoreBad")}</p>
                  <div className="score-bar" style={{ transform: lang === 'ar' ? "rotate(180deg)" : "none" }}><div className="score-bar-fill" style={{ width: `${result.score}%` }} /></div>
                </div>
              </div>
            )}
            <div style={{ direction: "ltr", textAlign: "left" }}><CVPreview data={result} /></div>
            {result.tips?.length > 0 && (
              <div className="tips-list">
                {result.tips.map((tip, i) => <div className="tip-item" style={{ flexDirection: lang === 'ar' ? "row-reverse" : "row" }} key={i}>{tip}</div>)}
              </div>
            )}
            <div className="output-actions" style={{ flexDirection: lang === 'ar' ? "row-reverse" : "row" }}>
              <button className="btn-action highlight" onClick={onDownload}>⬇ {t("download")}</button>
              <button className="btn-action" onClick={onCopy}>{copied ? `✓ ${t("copied")}` : `⎘ ${t("copy")}`}</button>
              <button className="btn-action primary" onClick={onReset}>{t("remove")}</button>
            </div>
          </>
        ) : (
          <div className="output-empty">
            <svg width="56" height="70" viewBox="0 0 56 70" fill="none" style={{ color: "var(--border)", marginBottom: 4 }}>
              <rect x="1" y="1" width="54" height="68" rx="3" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="10" y="18" width="36" height="2" rx="1" fill="currentColor" opacity="0.5" />
              <rect x="10" y="26" width="28" height="2" rx="1" fill="currentColor" opacity="0.3" />
              <rect x="10" y="34" width="32" height="2" rx="1" fill="currentColor" opacity="0.3" />
              <rect x="10" y="42" width="24" height="2" rx="1" fill="currentColor" opacity="0.2" />
              <rect x="10" y="50" width="30" height="2" rx="1" fill="currentColor" opacity="0.2" />
              <rect x="10" y="11" width="18" height="4" rx="2" fill="currentColor" opacity="0.45" />
            </svg>
            <p>{lang === 'ar' ? 'ارفع سيرتك الذاتية واضغط على تحويل' : 'Upload your CV and press optimize'}</p>
            <p style={{ opacity: 0.5 }}>{lang === 'ar' ? 'سيتم إنشاء ملف PDF متوافق ونظيف' : 'A clean, ATS-compliant PDF will be generated'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
