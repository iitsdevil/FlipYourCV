// Headline + subtitle at the top of the page.
export function Hero({ t, lang }) {
  return (
    <div className={`hero ${lang === 'ar' ? 'ar-center' : ''}`} style={{ textAlign: "center" }}>
      <div className="hero-tagline" style={{ justifyContent: "center" }}><span>{t("heroTagline")}</span></div>
      <h2>{t("heroTitle1")}<br /><span>{t("heroTitle2")}</span></h2>
      <p className={`hero-sub ${lang === 'ar' ? 'ar' : ''}`} style={{ margin: "0 auto 30px" }}>{t("heroSub")}</p>
    </div>
  );
}

// The three "Upload → AI Analysis → Export PDF" cards.
export function HowItWorks({ t, lang }) {
  return (
    <div className={`how-strip ${lang === 'ar' ? 'ar' : ''}`} style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
      {[
        ["1", t("g1title"), t("g1desc")],
        ["2", t("g2title"), t("g2desc")],
        ["3", t("g3title"), t("g3desc")]
      ].map(([n, tx, d]) => (
        <div className="how-step" key={n}>
          <div className="how-num">{n}</div>
          <div className="how-text"><h4>{tx}</h4><p>{d}</p></div>
        </div>
      ))}
    </div>
  );
}

// "Free to use", "No account needed", ... pills.
export function TrustBadges({ t, lang }) {
  return (
    <div className={`trust-badges ${lang === 'ar' ? 'ar' : ''}`} style={{ justifyContent: "center", direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
      {[
        ["✓", t("trust1")],
        ["✓", t("trust2")],
        ["✓", t("trust3")],
        ["✓", t("trust4")],
        ["✓", t("trust5")],
        ["✓", t("trust6")]
      ].map(([c, tx]) => (
        <div className="trust-badge" key={tx}><span className="check">{c}</span>{tx}</div>
      ))}
    </div>
  );
}
