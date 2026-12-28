import { useState, useRef, useEffect } from "react";
import { IS_NATIVE, API_BASE, TURNSTILE_SITE_KEY } from "./config.js";
import { STYLES } from "./styles.js";
import { makeT, LOADING_MESSAGES } from "./i18n.js";
import { generatePDF } from "./lib/pdf.js";
import { extractText } from "./lib/extractText.js";
import { cvToPlainText, copyToClipboard } from "./lib/cvText.js";
import ToastContainer from "./components/ToastContainer.jsx";
import Header from "./components/Header.jsx";
import { Hero, BeforeAfter, HowItWorks } from "./components/Hero.jsx";
import AtsDemo from "./components/AtsDemo.jsx";
import UploadPanel from "./components/UploadPanel.jsx";
import ResultsPanel from "./components/ResultsPanel.jsx";
import GuideAndFAQ from "./components/GuideAndFAQ.jsx";
import ContactAndFooter from "./components/ContactAndFooter.jsx";

const MAX_FILE_SIZE_MB = 10;

export default function App() {
  const [lang, setLang] = useState("en"); // <-- Default to English
  const t = makeT(lang);

  const [file, setFile] = useState(null);
  const [rawText, setRawText] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [toasts, setToasts] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);
  const [theme, setTheme] = useState("light");
  const [copied, setCopied] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [agreed, setAgreed] = useState(false); // consent to send the CV text to the AI provider
  const fileInputRef = useRef();
  const turnstileRef = useRef();

  // Tell browsers and screen readers which language/direction the page is in
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Sync theme with <html> attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Animate score count-up when result arrives
  useEffect(() => {
    if (!result?.score) { setDisplayScore(0); return; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setDisplayScore(result.score); return; }
    let cur = 0;
    const target = result.score;
    const step = Math.max(1, Math.round(target / 55));
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      setDisplayScore(cur);
      if (cur >= target) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [result]);

  // Push AdSense ad after component mounts (required in React SPAs)
  useEffect(() => {
    if (IS_NATIVE) return; // AdSense is not permitted inside apps
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_) { }
  }, []);

  // (Re)draws the Cloudflare Turnstile CAPTCHA widget
  const renderTurnstile = () => {
    if (!window.turnstile || !turnstileRef.current) return;
    turnstileRef.current.innerHTML = ""; // clear any previous widget
    window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: "cv_conversion",
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      theme: theme === "dark" ? "dark" : "light",
    });
  };
  // Cloudflare's script loads async and may arrive after React has mounted
  // (slow networks, the Android app): wait for it instead of silently giving up.
  useEffect(() => {
    if (window.turnstile) { renderTurnstile(); return; }
    const timer = setInterval(() => {
      if (window.turnstile) { clearInterval(timer); renderTurnstile(); }
    }, 200);
    return () => clearInterval(timer);
  }, [theme]);

  const showToast = (message, type = "error") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, dismissing: false }]);
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, dismissing: true } : t));
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 260);
    }, 4500);
  };
  const dismissToast = (id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, dismissing: true } : t));
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 260);
  };

  const handleFile = async (f) => {
    if (!f) return;
    if (f.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      showToast(`File too large (${(f.size / 1024 / 1024).toFixed(1)} MB). Max allowed is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }
    setExtracting(true);
    try { const text = await extractText(f); setFile(f); setRawText(text); }
    catch (e) { showToast(e.message); }
    finally { setExtracting(false); }
  };

  const convert = async () => {
    const cvContent = rawText.trim();
    if (!cvContent) { showToast("Please upload a CV or paste your CV text."); return; }
    if (!agreed) { showToast(t("needConsent")); return; }
    if (!turnstileToken) { showToast("Please complete the security check."); return; }
    setLoading(true); setResult(null);
    let msgIdx = 0;
    let timeout;
    const messages = LOADING_MESSAGES[lang];
    setLoadingMsg(messages[0]);
    const interval = setInterval(() => { msgIdx = (msgIdx + 1) % messages.length; setLoadingMsg(messages[msgIdx]); }, 2000);
    try {
      // Request signature checked by api/convert.js (sha256 of cvText + jobTitle + timestamp)
      const timestamp = Date.now().toString();
      const hashBuffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(cvContent + jobTitle + timestamp));
      const signature = Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");

      const offlineMsg = lang === "ar"
        ? "تعذّر الاتصال بالخادم. تحقق من اتصالك بالإنترنت وحاول مرة أخرى."
        : "Couldn't reach the server. Check your internet connection and try again.";
      const errorTexts = { daily_limit: t("errDailyLimit"), ai_timeout: t("errTimeout") };
      let response;
      // Never leave the visitor waiting forever; the server itself gives up within 60s
      const controller = new AbortController();
      timeout = setTimeout(() => controller.abort(), 70000);
      try {
        response = await fetch(`${API_BASE}/api/convert`, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            "x-app-timestamp": timestamp,
            "x-app-signature": signature
          },
          body: JSON.stringify({ cvText: cvContent, jobTitle, turnstileToken }),
        });
      } catch {
        throw new Error(controller.signal.aborted ? errorTexts.ai_timeout : offlineMsg); // network failure / blocked request
      }
      // A non-JSON reply means the request never reached our API (proxy, outage, etc.)
      const data = await response.json().catch(() => { throw new Error(offlineMsg); });
      if (!response.ok) throw new Error(errorTexts[data.code] || data.error || "Something went wrong");
      setResult(data.result);
    } catch (e) {
      showToast(e.message);
    } finally {
      clearInterval(interval);
      clearTimeout(timeout);
      setLoading(false);
      // A Turnstile token can only be used once: get a fresh one after each attempt
      setTurnstileToken("");
      renderTurnstile();
    }
  };

  const reset = () => { setFile(null); setRawText(""); setResult(null); setJobTitle(""); setToasts([]); setDisplayScore(0); setCopied(false); };

  const download = () => Promise.resolve(generatePDF(result)).catch(e => {
    if (!/cancel/i.test(e?.message || "")) showToast("Error: " + e.message); // ignore the user closing the share sheet
  });

  const copyAsText = () => {
    if (!result) return;
    copyToClipboard(cvToPlainText(result)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <>
      <style>{STYLES}</style>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main className="app">
        <div className="top">
          <Hero t={t} />
          <AtsDemo t={t} />
          <div className="tool">
            <UploadPanel
              t={t}
              file={file} extracting={extracting} dragging={dragging} setDragging={setDragging}
              onFile={handleFile} fileInputRef={fileInputRef}
              rawText={rawText} setRawText={setRawText} jobTitle={jobTitle} setJobTitle={setJobTitle}
              turnstileRef={turnstileRef} turnstileToken={turnstileToken} agreed={agreed} setAgreed={setAgreed}
              loading={loading} onConvert={convert} onReset={reset}
            />
            <ResultsPanel
              t={t}
              loading={loading} loadingMsg={loadingMsg} result={result} displayScore={displayScore} copied={copied}
              onDownload={download} onCopy={copyAsText} onReset={reset}
            />
          </div>
        </div>

        <BeforeAfter t={t} />
        <HowItWorks t={t} />
        <GuideAndFAQ t={t} />
        <ContactAndFooter t={t} />
      </main>
    </>
  );
}
