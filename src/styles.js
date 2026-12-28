// All app CSS, injected once by <App /> via <style>.
// Layout uses logical properties (inline-start/end), so Arabic mirrors by itself.
export const STYLES = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg: #f7f7fb; --surface: #ffffff; --surface2: #f1f0fa;
    --border: #dddcec; --text: #17162b; --muted: #5b5a78;
    --accent: #5548e8; --button: #5548e8; --button-hover: #4437d0; --tint: #eeecfe;
    --good: #1a7f4e; --danger: #c02a2a;
    --radius: 14px; --radius-sm: 9px;
    --shadow: 0 1px 2px rgba(23,22,43,0.05), 0 10px 30px -12px rgba(23,22,43,0.14);
    --body-font: 'Inter Variable', system-ui, sans-serif; --head-font: 'Space Grotesk Variable', 'Inter Variable', sans-serif;
  }
  [data-theme="dark"] {
    --bg: #111018; --surface: #1a1924; --surface2: #23222f;
    --border: #363547; --text: #eceaf6; --muted: #aba9c0;
    --accent: #a8a1ff; --button: #6457f0; --button-hover: #5a4de6; --tint: #282447;
    --good: #5fd39a; --danger: #ff8d8d;
    --shadow: none;
  }
  [dir="rtl"] { --body-font: 'Cairo Variable', 'Inter Variable', Tahoma, sans-serif; --head-font: 'Cairo Variable', 'Inter Variable', Tahoma, sans-serif; }

  /* 'clip' (not 'hidden') stops sideways scroll from wide ads and keeps the sticky header working */
  html, body { overflow-x: clip; }
  body { background: var(--bg); color: var(--text); font-family: var(--body-font); font-size: 1rem; line-height: 1.6; min-height: 100vh; }
  button, input, textarea { font: inherit; color: inherit; }
  a { color: var(--accent); }
  h1, h2 { font-family: var(--head-font); line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; }
  [dir="rtl"] h1, [dir="rtl"] h2 { letter-spacing: 0; line-height: 1.4; }
  .app { max-width: 1120px; margin: 0 auto; padding: 0 24px 40px; }

  /* ACCESSIBILITY */
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
    .spinner { animation-duration: 1.5s !important; animation-iteration-count: infinite !important; }
  }

  /* HEADER */
  .header { position: sticky; top: 0; z-index: 100; background: var(--bg); border-bottom: 1px solid var(--border); }
  .header-inner { max-width: 1120px; margin: 0 auto; padding: 10px 24px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .logo { display: inline-flex; align-items: center; font-family: 'Space Grotesk Variable', sans-serif; font-weight: 700; font-size: 1.25rem; letter-spacing: -0.02em; color: var(--text); text-decoration: none; }
  .logo img { border-radius: 8px; margin-right: 10px; }
  .logo span { color: var(--accent); }
  .header-actions { display: flex; gap: 8px; }

  /* BUTTONS */
  .btn-primary, .btn-secondary, .btn-quiet { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 10px 18px; border-radius: var(--radius-sm); border: 1px solid transparent; font-weight: 600; font-size: 0.95rem; line-height: 1.3; cursor: pointer; text-decoration: none; transition: background 0.15s, border-color 0.15s, color 0.15s; }
  .btn-primary { background: var(--button); color: #fff; }
  .btn-primary:hover:not(:disabled) { background: var(--button-hover); }
  .btn-primary:disabled { background: var(--surface2); color: var(--muted); border-color: var(--border); cursor: not-allowed; }
  .btn-secondary { background: var(--surface); border-color: var(--border); color: var(--text); }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
  .btn-quiet { background: none; color: var(--muted); padding: 8px 12px; font-weight: 500; }
  .btn-quiet:hover { background: var(--surface2); color: var(--text); }
  .btn-icon { width: 44px; padding: 0; }

  /* TOP: headline + example, then the tool */
  .top { display: grid; grid-template-columns: 1.15fr 1fr; grid-template-areas: "hero demo" "tool tool"; gap: 36px 48px; align-items: center; padding-top: 40px; }
  .hero { grid-area: hero; }
  .hero h1 { font-size: clamp(2.2rem, 4.6vw, 3.4rem); font-weight: 700; margin-bottom: 14px; }
  .hero h1 span { color: var(--accent); display: block; }
  .hero-sub { font-size: 1.1rem; color: var(--muted); max-width: 34em; }
  .promises { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 20px; margin-top: 18px; font-size: 0.95rem; font-weight: 500; }
  .promises li { display: flex; align-items: center; gap: 6px; }
  .promises svg { color: var(--good); flex-shrink: 0; }

  /* CV animation. The paper stays white in dark mode, like a real page. */
  .ats-demo { grid-area: demo; min-width: 0; }
  .flip-stage { position: relative; height: 248px; overflow: hidden; background: var(--tint); border-radius: var(--radius); }
  .flip-sheet { position: absolute; top: 14px; left: calc(50% - 126px); width: 252px; height: 220px; overflow: hidden; background: #fff; color: #17162b; border: 1px solid #dddcec; border-radius: 6px; font-size: 0.75rem; line-height: 1.5; transition: opacity 0.5s, transform 0.6s; }
  .flip-name { display: block; font-size: 1rem; }
  .flip-old { display: grid; grid-template-columns: 86px 1fr; }
  .flip-side { background: #b8456a; color: #fff; padding: 12px 10px; }
  .flip-side i { display: block; height: 5px; border-radius: 3px; background: #f4c0d1; margin: 3px 0 7px; }
  .flip-side i:last-child { width: 60%; }
  .flip-photo { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #f4c0d1; color: #72243e; margin-bottom: 8px; }
  .flip-main { padding: 12px 10px; }
  .flip-role { color: #b8456a; margin-bottom: 12px; }
  .flip-new { padding: 10px 14px; opacity: 0; transform: translateY(24px); }
  .flip-head { color: #5548e8; font-weight: 600; border-bottom: 1px solid #dddcec; margin: 6px 0 3px; }
  .flip-scan { position: absolute; inset-inline: 0; top: 0; height: 3px; background: var(--accent); opacity: 0; }
  .flip-seen { position: absolute; inset-inline: 12px; bottom: 12px; padding: 9px 12px; background: #17162b; color: #fff; border-radius: var(--radius-sm); font-size: 0.82rem; line-height: 1.5; opacity: 0; transform: translateY(12px); }
  .flip-seen span { display: block; font-size: 0.75rem; color: #ff9d9d; }
  .flip-ok { position: absolute; inset-inline-end: 10px; top: 10px; display: flex; align-items: center; gap: 4px; padding: 3px 9px; background: #1a7f4e; color: #fff; border-radius: var(--radius-sm); font-size: 0.8rem; font-weight: 600; opacity: 0; }
  .flip-step2 .flip-scan { opacity: 1; animation: adScan 1.4s ease-in-out 2 alternate both; }
  .flip-step2 .flip-seen { opacity: 1; transform: none; transition: opacity 0.4s 0.8s, transform 0.4s 0.8s; }
  .flip-step3 .flip-old { opacity: 0; transform: translateX(-60px) rotate(-5deg); }
  .flip-step3 .flip-new { opacity: 1; transform: none; }
  .flip-step3 .flip-ok { opacity: 1; transition: opacity 0.3s 0.6s; }
  @keyframes adScan { to { transform: translateY(245px); } }
  .flip-controls { display: flex; gap: 6px; margin-top: 10px; }
  .flip-controls button { flex: 1; min-height: 44px; padding: 4px 6px; font-size: 0.82rem; font-weight: 600; line-height: 1.25; background: var(--surface); color: var(--muted); border: 1px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; }
  .flip-controls button:hover { border-color: var(--accent); }
  .flip-controls button[aria-pressed="true"] { background: var(--button); border-color: var(--button); color: #fff; }
  .flip-controls .flip-play { flex: 0 0 44px; display: grid; place-items: center; padding: 0; }
  .flip-captions { display: grid; margin-top: 10px; font-size: 0.95rem; line-height: 1.45; }
  .flip-captions p { grid-area: 1 / 1; visibility: hidden; }
  .flip-captions .is-on { visibility: visible; }

  .demo-pairs { display: grid; grid-template-columns: 1fr 1fr; gap: 0 20px; }
  .demo-pair { border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; background: var(--surface); margin-bottom: 10px; }
  .demo-pair p { display: grid; grid-template-columns: 5.6em 1fr; gap: 10px; padding: 9px 14px; font-size: 0.95rem; line-height: 1.45; }
  .demo-pair p span { font-size: 0.85rem; color: var(--muted); }
  .demo-before { color: var(--muted); }
  .demo-after { background: var(--tint); font-weight: 600; }
  .demo-after span { font-weight: 500; }
  .demo-note { font-size: 0.85rem; color: var(--muted); }

  .tool { grid-area: tool; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
  .tool > * { min-width: 0; }

  /* PANELS */
  .panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); padding: 22px; }
  .panel-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 14px; }

  /* UPLOAD */
  .upload-zone { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 150px; padding: 20px; text-align: center; border: 2px dashed var(--border); border-radius: var(--radius-sm); background: var(--bg); transition: border-color 0.15s, background 0.15s; }
  .upload-zone:hover, .upload-zone.dragging { border-color: var(--accent); background: var(--tint); }
  .upload-zone input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
  .upload-zone:has(input:focus-visible) { outline: 3px solid var(--accent); outline-offset: 2px; }
  .upload-zone strong { font-size: 1.05rem; }
  .upload-zone > span { font-size: 0.9rem; color: var(--muted); }
  .upload-zone .upload-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--tint); color: var(--accent); margin-bottom: 8px; }
  .upload-zone.is-busy { gap: 12px; }
  .file-loaded { display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: var(--tint); border-radius: var(--radius-sm); }
  .file-loaded > svg { color: var(--accent); flex-shrink: 0; }
  .file-info { flex: 1; min-width: 0; }
  .file-name { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .file-meta { font-size: 0.85rem; color: var(--muted); }
  .field { width: 100%; background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 11px 14px; font-size: 1rem; transition: border-color 0.15s; }
  .field:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--tint); }
  .field:focus-visible { box-shadow: 0 0 0 3px var(--accent); }
  .field::placeholder { color: var(--muted); opacity: 1; }
  [dir="rtl"] .field:placeholder-shown { direction: rtl; }
  .cv-textarea { display: block; margin-top: 12px; min-height: 150px; line-height: 1.55; resize: vertical; }
  .char-count { font-size: 0.82rem; color: var(--muted); text-align: end; margin-top: 4px; }
  .char-count.near-limit { color: var(--danger); }
  .field-label { display: block; font-weight: 600; font-size: 0.95rem; margin: 14px 0 6px; }
  .turnstile { display: flex; justify-content: center; min-height: 65px; margin: 14px 0; }
  .consent { display: flex; align-items: flex-start; gap: 10px; margin: 0 0 14px; font-size: 0.88rem; line-height: 1.5; cursor: pointer; }
  .consent input { width: 22px; height: 22px; flex-shrink: 0; margin-top: 1px; accent-color: var(--button); cursor: pointer; }
  .btn-convert { width: 100%; min-height: 50px; font-size: 1.05rem; }
  .hint { font-size: 0.88rem; color: var(--muted); text-align: center; margin-top: 8px; }
  .privacy-note { display: flex; justify-content: center; gap: 6px; margin-top: 12px; font-size: 0.85rem; line-height: 1.5; color: var(--muted); }
  .privacy-note svg { flex-shrink: 0; margin-top: 3px; }

  .spinner { width: 20px; height: 20px; border: 2.5px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite; }
  .spinner-lg { width: 40px; height: 40px; color: var(--accent); }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* RESULTS */
  .empty { min-height: 430px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; text-align: center; color: var(--muted); }
  .sketch { width: 210px; padding: 22px 20px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); display: flex; flex-direction: column; gap: 9px; }
  .sketch i { height: 6px; border-radius: 3px; background: var(--border); }
  .sketch .name { height: 12px; width: 60%; background: var(--accent); opacity: 0.55; }
  .sketch .short { width: 42%; } .sketch .mid { width: 78%; }
  .sketch .head { width: 34%; margin-top: 9px; background: var(--muted); opacity: 0.5; }
  .output-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
  .output-actions .btn-primary { flex: 2 1 180px; } .output-actions .btn-secondary { flex: 1 1 130px; }
  .score-card { display: flex; align-items: center; gap: 18px; padding: 14px 16px; margin-bottom: 14px; background: var(--surface2); border-radius: var(--radius-sm); }
  .score-num { font-family: 'Space Grotesk Variable', sans-serif; font-size: 2.5rem; font-weight: 700; line-height: 1; color: var(--accent); font-variant-numeric: tabular-nums; }
  .score-num small { font-size: 0.9rem; font-weight: 500; color: var(--muted); }
  .score-details { flex: 1; min-width: 0; }
  .score-details h3 { font-size: 0.95rem; }
  .score-details p { font-size: 0.88rem; color: var(--muted); line-height: 1.45; }
  .score-bar { height: 6px; margin: 6px 0; border-radius: 3px; background: var(--border); overflow: hidden; }
  .score-bar-fill { height: 100%; border-radius: 3px; background: var(--accent); transition: width 0.8s ease; }
  .tips { margin-top: 16px; }
  .tips h3 { font-size: 1rem; margin-bottom: 6px; }
  .tips ul { padding-inline-start: 20px; }
  .tips li { font-size: 0.93rem; margin-bottom: 6px; }
  .tips li::marker { color: var(--accent); }
  .start-over { margin-top: 10px; width: 100%; }

  /* CV PREVIEW (always paper-white, like the PDF) */
  .cv-preview { background: white; color: #1a1a1a; border: 1px solid var(--border); border-radius: 10px; padding: 28px 24px; font-family: 'Arial', sans-serif; font-size: 0.8rem; line-height: 1.5; max-height: 520px; overflow-y: auto; }
  .cv-preview::-webkit-scrollbar { width: 4px; }
  .cv-preview::-webkit-scrollbar-track { background: #f0f0f0; }
  .cv-preview::-webkit-scrollbar-thumb { background: #ccc; border-radius: 2px; }
  .cv-preview[dir="ltr"] { text-align: left; }
  .cv-preview[dir="rtl"] { text-align: right; font-family: 'Cairo Variable', Tahoma, Arial, sans-serif; font-weight: 400; }
  .cv-preview[dir="rtl"] .cv-section-title { letter-spacing: 0; font-size: 0.85rem; }
  .cv-name { font-size: 1.4rem; font-weight: 700; color: #111; margin-bottom: 4px; }
  .cv-contact { font-size: 0.72rem; color: #555; margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .cv-contact span::after { content: '|'; margin-inline-start: 6px; color: #ccc; }
  .cv-contact span:last-child::after { content: ''; }
  .cv-section-title { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #111; border-bottom: 1.5px solid #111; padding-bottom: 3px; margin: 14px 0 8px; }
  .cv-summary { font-size: 0.78rem; color: #333; line-height: 1.6; }
  .cv-job { margin-bottom: 10px; }
  .cv-job-header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 4px; }
  .cv-job-title { font-weight: 700; font-size: 0.82rem; color: #111; }
  .cv-job-company { font-size: 0.78rem; color: #444; }
  .cv-job-duration { font-size: 0.72rem; color: #777; white-space: nowrap; }
  .cv-bullets { margin: 4px 0 0; margin-inline-start: 16px; }
  .cv-bullets li { font-size: 0.76rem; color: #333; margin-bottom: 2px; }
  .cv-edu-row { display: flex; justify-content: space-between; margin-bottom: 6px; gap: 8px; }
  .cv-edu-degree { font-weight: 600; font-size: 0.78rem; }
  .cv-edu-school { font-size: 0.76rem; color: #555; }
  .cv-edu-year { font-size: 0.72rem; color: #777; white-space: nowrap; }
  .cv-skills-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
  .cv-skill { background: #f0f0f0; border-radius: 2px; padding: 2px 8px; font-size: 0.72rem; color: #333; }
  .cv-lang-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 4px; }
  .cv-lang-item { font-size: 0.76rem; color: #333; }
  .cv-lang-level { font-size: 0.7rem; color: #888; }
  .cv-hobbies { font-size: 0.76rem; color: #333; }
  .cv-ref-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .cv-ref-item { font-size: 0.74rem; color: #333; line-height: 1.5; }
  .cv-ref-name { font-weight: 700; font-size: 0.78rem; color: #111; }

  /* SECTIONS BELOW THE TOOL */
  .section { margin-top: 72px; }
  .section h2 { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; margin-bottom: 20px; }
  .section h3 { font-size: 1.1rem; font-weight: 700; }
  .steps { list-style: none; counter-reset: step; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
  .steps li { counter-increment: step; border-top: 3px solid var(--accent); padding-top: 14px; }
  .steps h3::before { content: counter(step) ". "; color: var(--accent); }
  .steps p { color: var(--muted); margin-top: 4px; }
  .ats-tips { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; }
  .ats-tips > div { padding: 14px 0; border-top: 1px solid var(--border); }
  .ats-tips dt { font-weight: 700; }
  .ats-tips dd { color: var(--muted); }
  .read { display: grid; grid-template-columns: 1fr 1fr; gap: 0 56px; align-items: start; }
  .read > * { min-width: 0; }
  .prose p { color: var(--muted); line-height: 1.75; }
  .prose h3 { margin: 24px 0 6px; }
  .faq-item { border-top: 1px solid var(--border); }
  .faq-item:last-child { border-bottom: 1px solid var(--border); }
  .faq-item summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 0; font-weight: 600; font-size: 1.05rem; cursor: pointer; list-style: none; }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary::after { content: "+"; font-size: 1.5rem; line-height: 1; font-weight: 400; color: var(--accent); }
  .faq-item[open] summary::after { content: "\\2212"; }
  .faq-item summary:hover { color: var(--accent); }
  .faq-item p { padding-bottom: 18px; }
  .ad-slot { margin-top: 64px; width: 100%; }
  .contact { margin-top: 64px; padding: 36px 24px; text-align: center; background: var(--tint); border-radius: var(--radius); }
  .contact h2 { font-size: 1.6rem; margin-bottom: 6px; }
  .contact p { color: var(--muted); margin-bottom: 18px; }
  .contact .btn-secondary { max-width: 100%; overflow-wrap: anywhere; }
  .coffee { margin-top: 14px; text-align: center; }
  .coffee-box { max-width: 420px; margin: 12px auto 0; padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; }
  .coffee-box p { color: var(--text); margin: 0; }
  .coffee-alias { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 16px; margin: 12px 0; }
  .coffee-alias strong { font-size: 1.5rem; letter-spacing: 0.08em; user-select: all; }
  .coffee-box .coffee-note { font-size: 0.85rem; color: var(--muted); }
  .footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--border); font-size: 0.9rem; color: var(--muted); }

  /* TOASTS */
  .toast-container { position: fixed; bottom: 24px; inset-inline-end: 24px; display: flex; flex-direction: column; gap: 8px; z-index: 9999; pointer-events: none; }
  .toast { display: flex; align-items: flex-start; gap: 10px; padding: 12px 16px; border: 1px solid; border-radius: var(--radius-sm); font-size: 0.95rem; line-height: 1.5; max-width: 380px; pointer-events: auto; animation: toastIn 0.25s ease forwards; box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
  @keyframes toastIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .toast.dismissing { animation: toastOut 0.25s ease forwards; }
  @keyframes toastOut { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(10px); } }
  .toast-error { background: #fff1f1; border-color: #f3b4b4; color: #b42318; }
  .toast-success { background: #f1f0ff; border-color: #c9c5ff; color: #4b42d6; }
  .toast-info { background: var(--surface); border-color: var(--border); color: var(--text); }
  [data-theme="dark"] .toast-error { background: #3b1a1f; border-color: #7a2e38; color: #ffc2c2; }
  [data-theme="dark"] .toast-success { background: #25224a; border-color: #4b45a0; color: #d4d1ff; }
  .toast-close { background: none; border: none; color: inherit; opacity: 0.7; cursor: pointer; font-size: 1.1rem; padding: 0; line-height: 1; flex-shrink: 0; margin-top: 1px; }
  .toast-close:hover { opacity: 1; }

  /* ONE COLUMN: tablets and phones */
  @media (max-width: 860px) {
    .top { grid-template-columns: minmax(0, 1fr); grid-template-areas: "hero" "demo" "tool"; gap: 24px; padding-top: 24px; }
    .tool { grid-template-columns: minmax(0, 1fr); }
    .demo-pairs { grid-template-columns: minmax(0, 1fr); }
    .steps { grid-template-columns: 1fr; gap: 20px; }
    .ats-tips, .read { grid-template-columns: minmax(0, 1fr); }
    .section { margin-top: 56px; }
    .empty { min-height: 300px; }
  }
  @media (max-width: 480px) {
    .app { padding-inline: 16px; } .header-inner { padding-inline: 16px; }
    .hero h1 { font-size: 2rem; margin-bottom: 10px; }
    .hero-sub { font-size: 1rem; }
    .promises { font-size: 0.9rem; gap: 4px 14px; margin-top: 12px; }
    .flip-stage { height: 206px; } /* shorter, so the upload box shows sooner */
    .panel { padding: 16px; }
    .upload-zone { min-height: 130px; }
    /* Top of the screen on phones so toasts never cover the Optimize button */
    .toast-container { inset-inline: 12px; top: 12px; bottom: auto; }
    .toast { max-width: 100%; }
  }
`;
