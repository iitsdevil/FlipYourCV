// ATS tips, the ATS guide and the FAQ.
// Keep the FAQ text in sync with the FAQPage structured data in index.html.
export default function GuideAndFAQ({ t }) {
  return (
    <>
      <section className="section">
        <h2>{t("atsTipsTitle")}</h2>
        <dl className="ats-tips">
          {[1, 2, 3, 4].map(n => <div key={n}><dt>{t(`ats${n}t`)}</dt><dd>{t(`ats${n}d`)}</dd></div>)}
        </dl>
      </section>

      <div className="read">
      <section className="section prose">
        <h2>{t("guideAtsTitle")}</h2>
        <p>{t("guideAtsP1")}</p>
        <h3>{t("guideAtsH1")}</h3>
        <p>{t("guideAtsP2")}</p>
        <h3>{t("guideAtsH2")}</h3>
        <p>{t("guideAtsP3")}</p>
      </section>

      <section className="section prose">
        <h2>{t("faqTitle")}</h2>
        {[1, 2, 3, 4].map(n => (
          <details className="faq-item" key={n} open={n === 1}>
            <summary>{t(`faq${n}Q`)}</summary>
            <p>{t(`faq${n}A`)}</p>
          </details>
        ))}
      </section>
      </div>
    </>
  );
}
