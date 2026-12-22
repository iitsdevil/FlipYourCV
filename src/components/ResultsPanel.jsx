import CVPreview from "./CVPreview.jsx";
import Coffee from "./Coffee.jsx";
import { isArabicCV } from "../lib/cvLabels.js";
import { DownloadIcon, CopyIcon, CheckIcon } from "./Icons.jsx";

// "Preview & Results" panel: loading state, score, CV preview, tips and actions,
// or a sketch of a CV while there is nothing to show yet.
export default function ResultsPanel({ t, loading, loadingMsg, result, displayScore, copied, onDownload, onCopy, onReset }) {
  return (
    <section className="panel" aria-live="polite" aria-busy={loading}>
      <h2 className="panel-title">{t("step2title")}</h2>
      {loading ? (
        <div className="empty"><div className="spinner spinner-lg" /><p dir="auto">{loadingMsg}</p></div>
      ) : result ? (
        <>
          <div className="output-actions">
            <button className="btn-primary" onClick={onDownload}><DownloadIcon />{t("download")}</button>
            <button className="btn-secondary" onClick={onCopy}>{copied ? <><CheckIcon />{t("copied")}</> : <><CopyIcon />{t("copy")}</>}</button>
          </div>
          <div className="score-card">
            <div className="score-num" dir="ltr">{displayScore}<small>/100</small></div>
            <div className="score-details">
              <h3>{t("statusTitle")}</h3>
              <div className="score-bar"><div className="score-bar-fill" style={{ width: `${result.score}%` }} /></div>
              <p>{result.score >= 80 ? t("scoreGood") : result.score >= 60 ? t("scoreOk") : t("scoreBad")}</p>
            </div>
          </div>
          <CVPreview data={result} />
          {result.tips?.length > 0 && (
            <div className="tips">
              <h3>{t("tipsTitle")}</h3>
              <ul dir={isArabicCV(result) ? "rtl" : "ltr"}>{result.tips.map((tip, i) => <li key={i}>{tip}</li>)}</ul>
            </div>
          )}
          <Coffee t={t} />
          <button className="btn-quiet start-over" onClick={onReset}>{t("startOver")}</button>
        </>
      ) : (
        <div className="empty">
          <div className="sketch" aria-hidden="true">
            {["name", "short", "head", "", "", "mid", "head", "", "mid", "head", "short"].map((kind, i) => <i className={kind} key={i} />)}
          </div>
          <p>{t("emptyTitle")}</p>
        </div>
      )}
    </section>
  );
}
