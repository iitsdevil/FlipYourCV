import { IS_NATIVE } from "../config.js";
import Coffee from "./Coffee.jsx";
import { MailIcon } from "./Icons.jsx";

// Ad slot (website only), "Get in touch" section, and the footer.
export default function ContactAndFooter({ t }) {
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

      {/* ── CONTACT SECTION — edit the email below ── */}
      <section className="contact">
        <h2>{t("contactTitle")}</h2>
        <p>{t("contactText")}</p>
        <a className="btn-secondary" href="mailto:mustafahawwash8@gmail.com" dir="ltr"><MailIcon />mustafahawwash8@gmail.com</a>
        <Coffee t={t} />
      </section>

      <footer className="footer">
        <span>{t("footerText")}</span>
        <span>
          <a href="/terms.html">{t("termsLink")}</a>
          {" · "}
          <a href="/privacy.html">{t("privacyLink")}</a>
        </span>
      </footer>
    </>
  );
}
