// Logo, subtitle badge, and the language / theme buttons.
export default function Header({ t, lang, setLang, theme, setTheme }) {
  return (
    <div className="header" style={{ direction: "ltr" }}>
      <div className="header-left"></div>

      <div className="logo-area header-center">
        <h1><span style={{ color: "var(--accent)" }}>FlipYourCV</span></h1>
        <span className={`badge ${lang === 'ar' ? 'ar' : ''}`} style={{ marginTop: 12, fontSize: '1rem' }}>{t("navSubtitle")}</span>
      </div>

      <div className="header-right">
        <button className="theme-btn" style={{ fontSize: "14px", fontWeight: "bold" }} onClick={() => setLang(l => l === "en" ? "ar" : "en")} aria-label={lang === "en" ? "التبديل إلى العربية (Switch to Arabic)" : "Switch to English"} lang={lang === "en" ? "ar" : "en"}>
          {lang === "en" ? "عربي" : "EN"}
        </button>
        <button className="theme-btn" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}
