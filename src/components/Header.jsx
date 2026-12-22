import { MoonIcon, SunIcon } from "./Icons.jsx";

// Slim bar: logo, language and theme buttons.
export default function Header({ lang, setLang, theme, setTheme }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="logo" href="/" dir="ltr"><img src="/favicon-192.png" alt="" width="32" height="32" />FlipYour<span>CV</span></a>
        <div className="header-actions">
          <button className="btn-quiet" onClick={() => setLang(l => l === "en" ? "ar" : "en")} aria-label={lang === "en" ? "التبديل إلى العربية (Switch to Arabic)" : "Switch to English"} lang={lang === "en" ? "ar" : "en"}>
            {lang === "en" ? "العربية" : "English"}
          </button>
          <button className="btn-quiet btn-icon" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
