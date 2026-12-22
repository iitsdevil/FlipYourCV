import { CheckIcon } from "./Icons.jsx";

// Headline, one-line pitch and the three promises.
export function Hero({ t }) {
  return (
    <section className="hero">
      <h1>{t("heroTitle1")}<span>{t("heroTitle2")}</span></h1>
      <p className="hero-sub">{t("heroSub")}</p>
      <ul className="promises">
        {["trust1", "trust2", "trust3"].map(key => <li key={key}><CheckIcon size={16} />{t(key)}</li>)}
      </ul>
    </section>
  );
}

// Shows what the tool does: plain wording in, professional wording out.
export function BeforeAfter({ t }) {
  return (
    <section className="section">
      <h2>{t("demoTitle")}</h2>
      <div className="demo-pairs">
        {[1, 2].map(n => (
          <div className="demo-pair" key={n}>
            <p className="demo-before"><span>{t("demoBefore")}</span>{t(`demo${n}a`)}</p>
            <p className="demo-after"><span>{t("demoAfter")}</span>{t(`demo${n}b`)}</p>
          </div>
        ))}
      </div>
      <p className="demo-note">{t("demoNote")}</p>
    </section>
  );
}

// The three "Upload → AI Analysis → Export PDF" steps.
export function HowItWorks({ t }) {
  return (
    <section className="section">
      <h2>{t("howTitle")}</h2>
      <ol className="steps">
        {[1, 2, 3].map(n => <li key={n}><h3>{t(`g${n}title`)}</h3><p>{t(`g${n}desc`)}</p></li>)}
      </ol>
    </section>
  );
}
