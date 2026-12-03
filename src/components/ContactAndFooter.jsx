import { IS_NATIVE } from "../config.js";

// Ad slot (website only), "Get in touch" section, and the footer.
export default function ContactAndFooter({ t, lang }) {
  return (
    <>
      {/* ── AD SLOT ── */}
      {!IS_NATIVE && (
        <div className="ad-slot">
          <ins className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-2579012016746124"
            data-ad-slot="auto"
            data-ad-format="auto"
            data-full-width-responsive="true" />
        </div>
      )}

      {/* ── CONTACT SECTION — edit the details below ── */}
      <div className={`contact ${lang === 'ar' ? 'ar-center' : ''}`} style={{ textAlign: "center", direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
        <div className="contact-label" style={{ direction: "ltr" }}>// get in touch</div>
        <h2>{lang === 'ar' ? 'دعنا' : 'Get in'} <span>{lang === 'ar' ? 'نتواصل' : 'touch'}</span></h2>
        <p>{lang === 'ar' ? 'هل لديك سؤال، اقتراح، أو تريد فقط إلقاء التحية؟ لا تتردد في التواصل معي — يسعدني سماع رأيك.' : 'Have a question, feedback, or just want to say hi? Feel free to reach out — I\'d love to hear from you.'}</p>
        <div className="contact-links" style={{ justifyContent: "center", flexDirection: lang === 'ar' ? "row-reverse" : "row" }}>
          <a className="contact-link" href="mailto:mustafahawwash8@gmail.com" style={{ direction: "ltr", fontWeight: "normal", fontFamily: "'JetBrains Mono', monospace" }}>
            <span className="icon">✉</span> mustafahawwash8@gmail.com
          </a>
        </div>
      </div>

      <div className="footer" style={{ direction: "ltr", textAlign: "center" }}>
        <div>{t("footerText")}</div>
        <div style={{ marginTop: 6 }}><a href="/privacy.html" className="footer-link">{t("privacyLink")}</a></div>
        <div style={{ marginTop: 4, opacity: 0.7 }}>Made by Atlas</div>
      </div>
    </>
  );
}
