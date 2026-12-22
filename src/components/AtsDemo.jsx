import { useEffect, useState } from "react";
import { CheckIcon, PauseIcon, PlayIcon, UserIcon } from "./Icons.jsx";

const STEPS = [1, 2, 3];
const STEP_MS = 4000;

// Looping picture story: a normal CV → what hiring software may read → the ATS version.
export default function AtsDemo({ t }) {
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep(s => (s % STEPS.length) + 1), STEP_MS);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="ats-demo" role="group" aria-label={t("adLabel")}>
      {/* The picture is decorative: the step buttons and caption say the same in words */}
      <div className={`ad-stage ad-step${step}`} aria-hidden="true">
        <div className="ad-sheet ad-old">
          <div className="ad-side">
            <div className="ad-photo"><UserIcon size={20} /></div>
            <b>{t("adSkills")}</b>
            <div>Excel</div><i />
            <div>Word</div><i />
          </div>
          <div className="ad-main">
            <b className="ad-name">{t("adName")}</b>
            <div className="ad-role">{t("adJob")}</div>
            <b>{t("adJob")}</b>
            <div>{t("adCompany")}</div>
            <div>{t("adDuty1")}</div>
            <div>{t("adDuty2")}</div>
          </div>
        </div>
        <div className="ad-sheet ad-new">
          <b className="ad-name">{t("adName")}</b>
          <div className="ad-head">{t("adExperience")}</div>
          <b>{t("adJob")}</b>
          <div>{t("adCompany")}</div>
          <div>• {t("adDuty1")}</div>
          <div>• {t("adDuty2")}</div>
          <div className="ad-head">{t("adSkills")}</div>
          <div>Excel, Word</div>
        </div>
        <div className="ad-scan" />
        <div className="ad-seen"><span>{t("adSeenLabel")}</span>{t("adSeen")}</div>
        <div className="ad-ok"><CheckIcon size={14} />{t("adOk")}</div>
      </div>

      <div className="ad-controls">
        {STEPS.map(n => (
          <button type="button" key={n} aria-pressed={step === n} onClick={() => { setPlaying(false); setStep(n); }}>
            {t(`adStep${n}`)}
          </button>
        ))}
        <button type="button" className="ad-play" onClick={() => setPlaying(p => !p)} aria-label={t(playing ? "adPause" : "adPlay")}>
          {playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </button>
      </div>

      {/* All captions share one grid cell, so the page never jumps when the text changes */}
      <div className="ad-captions">
        {STEPS.map(n => <p key={n} className={step === n ? "is-on" : ""}>{t(`adCaption${n}`)}</p>)}
      </div>
    </div>
  );
}
