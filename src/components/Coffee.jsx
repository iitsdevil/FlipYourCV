import { useId, useState } from "react";
import { IS_NATIVE } from "../config.js";
import { copyToClipboard } from "../lib/cvText.js";
import { CheckIcon, CoffeeIcon, CopyIcon } from "./Icons.jsx";

// ── The CliQ alias that receives the money. Double-check any change here. ──
const CLIQ_ALIAS = "MUHH8";

// "Buy me a coffee" button that opens the CliQ alias with a copy button.
// Website only: Google Play has its own rules about payments inside apps.
export default function Coffee({ t }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const boxId = useId();
  if (IS_NATIVE) return null;

  const copy = () => copyToClipboard(CLIQ_ALIAS).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }).catch(() => {}); // the alias stays on screen to type by hand

  return (
    <div className="coffee">
      <button type="button" className="btn-secondary" aria-expanded={open} aria-controls={boxId} onClick={() => setOpen(o => !o)}>
        <CoffeeIcon />{t("coffeeButton")}
      </button>
      <div className="coffee-box" id={boxId} hidden={!open}>
        <p>{t("coffeeHow")}</p>
        <div className="coffee-alias">
          <strong dir="ltr">{CLIQ_ALIAS}</strong>
          <button type="button" className="btn-primary" onClick={copy}>
            {copied ? <><CheckIcon />{t("copied")}</> : <><CopyIcon />{t("coffeeCopy")}</>}
          </button>
        </div>
        <p className="coffee-note">{t("coffeeNote")}</p>
      </div>
    </div>
  );
}
