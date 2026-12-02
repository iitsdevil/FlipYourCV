// "The Ultimate Guide to ATS CV Optimization" article and the FAQ.
// Keep the FAQ text in sync with the FAQPage structured data in index.html.
export default function GuideAndFAQ({ t, lang }) {
  return (
    <div className={`pub-content ${lang === 'ar' ? 'ar' : ''}`} style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
      <div className="pub-section">
        <h2>{t("guideAtsTitle")}</h2>
        <p>{t("guideAtsP1")}</p>
        <h3>{t("guideAtsH1")}</h3>
        <p>{t("guideAtsP2")}</p>
        <h3>{t("guideAtsH2")}</h3>
        <p>{t("guideAtsP3")}</p>
      </div>

      <div className="pub-section">
        <h2>{t("faqTitle")}</h2>

        <div className="faq-item">
          <h4>{t("faq1Q")}</h4>
          <p>{t("faq1A")}</p>
        </div>
        <div className="faq-item">
          <h4>{t("faq2Q")}</h4>
          <p>{t("faq2A")}</p>
        </div>
        <div className="faq-item">
          <h4>{t("faq3Q")}</h4>
          <p>{t("faq3A")}</p>
        </div>
        <div className="faq-item">
          <h4>{t("faq4Q")}</h4>
          <p>{t("faq4A")}</p>
        </div>
      </div>
    </div>
  );
}
