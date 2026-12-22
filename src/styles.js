// All app CSS, injected once by <App /> via <style>.
export const STYLES = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg: #f4f4fe; --surface: #ffffff; --surface2: #ebebfa;
    --border: #d5d5ef; --accent: #6C63FF; --accent2: #8B83FF;
    --text: #111118; --muted: #5f5f8f; --danger: #ff4545;
  }
  body { background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; min-height: 100vh; }
  /* AdSense full-width ads overshoot the screen edge in RTL; never allow sideways page scroll.
     'clip' (not 'hidden') keeps the sticky header working. */
  html, body { overflow-x: clip; }
  .app { max-width: 1100px; margin: 0 auto; padding: 40px 24px 80px; }
  .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 56px; padding: 20px 0; border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 100; background: var(--bg); }
  .header::before { content: ""; position: absolute; inset: 0; backdrop-filter: blur(10px); z-index: -1; }
  .header-left, .header-right { flex: 1; }
  .header-right { display: flex; gap: 10px; justify-content: flex-end; }
  .header-center { display: flex; flex-direction: column; align-items: center; text-align: center; }
  @media (max-width: 700px) {
    /* One compact row on phones: logo left, buttons right */
    .header { gap: 12px; padding: 10px 0; margin-bottom: 28px; }
    .header-left, .header .badge { display: none; }
    .header-center { flex: 1; align-items: flex-start; text-align: left; }
    .header-right { flex: none; }
    .logo-area h1 { font-size: 1.6rem; }
  }
  .logo-area h1 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.05; letter-spacing: -1px; }
  .logo-area h1 span { background: linear-gradient(135deg, var(--accent2) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .logo-area p { color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 1rem; margin-top: 8px; letter-spacing: 0.05em; }
  .badge { background: linear-gradient(135deg, var(--accent2) 0%, var(--accent) 100%); color: #fff; font-size: 0.9rem; font-weight: 700; padding: 4px 10px; border-radius: 2px; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 8px; display: inline-block; }
  .ar { direction: rtl; text-align: right; font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-weight: 600; }
  .ar-center { direction: rtl; text-align: center; font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-weight: 600; }
  .main-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
  @media (max-width: 700px) { .main-grid { grid-template-columns: 1fr; } }
  .panel { background: var(--surface); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
  .panel-header { display: flex; align-items: center; gap: 10px; padding: 16px 20px; border-bottom: 1px solid var(--border); background: var(--surface2); }
  .panel-header .num { font-family: 'JetBrains Mono', monospace; font-size: 1rem; color: var(--accent); background: rgba(108,99,255,0.12); padding: 2px 8px; border-radius: 2px; }
  .panel-header h2 { font-size: 1.25rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
  .panel-body { padding: 20px; }
  .upload-zone { border: 1.5px dashed var(--border); border-radius: 4px; padding: 48px 24px; text-align: center; cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden; }
  .upload-zone:hover, .upload-zone.dragging { border-color: var(--accent); background: rgba(108,99,255,0.04); }
  .upload-zone input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; }
  /* ACCESSIBILITY: visible keyboard focus (mouse clicks stay outline-free) */
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .upload-zone:has(input:focus-visible) { outline: 3px solid var(--accent); outline-offset: 2px; border-color: var(--accent); }
  .cv-textarea:focus-visible, .job-input:focus-visible { box-shadow: 0 0 0 3px rgba(108,99,255,0.35); }
  .toast-close:focus-visible { outline-offset: 0; }
  /* Respect the system "reduce motion" setting */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
    .spinner, .big-spinner { animation-duration: 1.5s !important; animation-iteration-count: infinite !important; }
  }
  /* EXTRACTING OVERLAY */
  .extract-overlay { position: absolute; inset: 0; background: rgba(17,17,24,0.88); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; z-index: 2; border-radius: 4px; backdrop-filter: blur(2px); }
  .extract-overlay .big-spinner { width: 30px; height: 30px; border: 2.5px solid rgba(108,99,255,0.25); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.75s linear infinite; }
  .extract-overlay p { font-size: 0.78rem; color: var(--accent); font-family: 'JetBrains Mono', monospace; letter-spacing: 0.04em; }
  .extract-overlay small { font-size: 0.66rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; animation: pulse 1.4s ease-in-out infinite; }
  .upload-icon { font-size: 2.5rem; margin-bottom: 12px; display: block; }
  .upload-zone h3 { font-size: 1.35rem; font-weight: 700; margin-bottom: 6px; }
  .upload-zone p { font-size: 1.05rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; font-weight: 500; }
  .file-loaded { border: 1px solid rgba(108,99,255,0.35); background: rgba(108,99,255,0.06); border-radius: 4px; padding: 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .file-loaded .file-info { flex: 1; min-width: 0; }
  .file-loaded .file-name { font-size: 0.85rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--accent); }
  .file-loaded .file-meta { font-size: 0.7rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
  .btn-remove { background: none; border: 1px solid var(--border); color: var(--muted); padding: 4px 10px; cursor: pointer; font-size: 0.75rem; border-radius: 2px; font-family: 'Inter', sans-serif; transition: all 0.2s; white-space: nowrap; }
  .btn-remove:hover { border-color: var(--danger); color: var(--danger); }
  .cv-textarea { width: 100%; min-height: 220px; background: var(--bg); border: 1px solid var(--border); color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 0.95rem; line-height: 1.6; padding: 14px; border-radius: 4px; resize: vertical; transition: border-color 0.2s; margin-top: 16px; }
  .cv-textarea:focus { outline: none; border-color: var(--accent); }
  .cv-textarea::placeholder { color: var(--muted); font-size: 1.05rem; }
  .field-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; margin-top: 16px; display: block; }
  .job-input { width: 100%; background: var(--bg); border: 1px solid var(--border); color: var(--text); font-family: 'Inter', sans-serif; font-size: 0.9rem; padding: 10px 14px; border-radius: 4px; transition: border-color 0.2s; }
  .job-input:focus { outline: none; border-color: var(--accent); }
  .job-input::placeholder { color: var(--muted); font-size: 1.05rem; }
  .btn-convert { width: 100%; margin-top: 20px; padding: 14px; background: linear-gradient(135deg, var(--accent2) 0%, var(--accent) 100%); color: #fff; border: none; font-family: 'Inter', sans-serif; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; border-radius: 4px; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px; }
  .btn-convert:hover:not(:disabled) { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 4px 20px rgba(108,99,255,0.4); }
  .btn-convert:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
  .spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .output-empty { min-height: 380px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: var(--muted); text-align: center; }
  .output-empty .arrow { font-size: 2rem; animation: float 2s ease-in-out infinite; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  .output-empty p { font-size: 1.05rem; font-family: 'JetBrains Mono', monospace; font-weight: 500; }
  .output-actions { display: flex; gap: 10px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); flex-wrap: wrap; }
  .btn-action { flex: 1; min-width: 100px; padding: 10px; background: none; border: 1px solid var(--border); color: var(--text); font-family: 'Inter', sans-serif; font-size: 0.78rem; font-weight: 600; cursor: pointer; border-radius: 4px; transition: all 0.2s; letter-spacing: 0.05em; }
  .btn-action:hover { border-color: var(--accent); color: var(--accent); }
  .btn-action.primary { background: var(--surface2); }
  .btn-action.highlight { background: linear-gradient(135deg, var(--accent2) 0%, var(--accent) 100%); color: #fff; border: none; }
  .btn-action.highlight:hover { filter: brightness(1.1); color: #fff; box-shadow: 0 4px 16px rgba(108,99,255,0.35); }
  .score-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 4px; padding: 16px; margin-bottom: 16px; display: flex; align-items: center; gap: 20px; }
  .score-num { font-family: 'Space Grotesk', sans-serif; font-size: 2.8rem; color: var(--accent); line-height: 1; min-width: 70px; }
  .score-details { flex: 1; }
  .score-details h4 { font-size: 0.85rem; font-weight: 700; margin-bottom: 4px; }
  .score-details p { font-size: 0.72rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  .score-bar { width: 100%; height: 4px; background: var(--border); border-radius: 2px; margin-top: 8px; overflow: hidden; }
  .score-bar-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 2px; transition: width 1s ease; box-shadow: 0 0 8px rgba(108,99,255,0.5); }
  /* CV PREVIEW */
  .cv-preview { background: white; color: #1a1a1a; border-radius: 4px; padding: 32px 28px; font-family: 'Arial', sans-serif; font-size: 0.8rem; line-height: 1.5; max-height: 520px; overflow-y: auto; }
  .cv-preview::-webkit-scrollbar { width: 4px; }
  .cv-preview::-webkit-scrollbar-track { background: #f0f0f0; }
  .cv-preview::-webkit-scrollbar-thumb { background: #ccc; border-radius: 2px; }
  .cv-preview[dir="ltr"] { text-align: left; }
  .cv-preview[dir="rtl"] { text-align: right; font-family: 'Cairo', Tahoma, Arial, sans-serif; font-weight: 400; }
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
  /* TIPS */
  .tips-list { margin-top: 12px; }
  .tip-item { display: flex; gap: 8px; padding: 8px 12px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px; margin-bottom: 6px; font-size: 0.75rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; line-height: 1.5; }
  .tip-item::before { content: '→'; color: var(--accent); flex-shrink: 0; }
  .tips-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
  .tip { background: var(--surface2); border: 1px solid var(--border); border-radius: 4px; padding: 12px; font-size: 0.9rem; font-weight: 500; color: var(--muted); font-family: 'JetBrains Mono', monospace; line-height: 1.5; }
  .tip strong { color: var(--text); display: block; margin-bottom: 2px; font-size: 1rem; font-weight: 700; }
  .tips-grid.ar .tip { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-size: 0.9rem; font-weight: 500; }
  .tips-grid.ar .tip strong { font-size: 1rem; font-weight: 700; }
  .loading-state { min-height: 380px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
  .loading-state .big-spinner { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
  .loading-state p { font-size: 0.8rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; animation: pulse 1.5s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{opacity:0.5} 50%{opacity:1} }
  .privacy-note { margin-top: 10px; font-size: 0.75rem; line-height: 1.5; color: var(--muted); text-align: center; }
  .privacy-note a, .footer-link { color: var(--accent); }
  [dir="rtl"] .privacy-note { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-size: 0.85rem; }
  .footer { text-align: center; margin-top: 60px; padding-top: 24px; border-top: 1px solid var(--border); font-size: 0.7rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  /* AD SLOT */
  .ad-slot { margin-top: 48px; margin-bottom: 8px; width: 100%; }
  .ad-placeholder { width: 100%; min-height: 90px; border: 1.5px dashed var(--border); border-radius: 4px; display: flex; align-items: center; justify-content: center; background: var(--surface); color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.5; }
  /* PUB CONTENT */
  .pub-content { margin-top: 64px; border-top: 1px solid var(--border); padding-top: 48px; }
  .pub-section { margin-bottom: 40px; }
  .pub-section h2 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(1.6rem, 4vw, 2.2rem); margin-bottom: 16px; color: var(--text); }
  .pub-section h3 { font-family: 'Inter', sans-serif; font-size: 1.25rem; font-weight: 700; margin-top: 24px; margin-bottom: 8px; color: var(--text); }
  .pub-section p { font-size: 1.05rem; color: var(--muted); line-height: 1.75; margin-bottom: 16px; }
  .faq-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 4px; padding: 20px; margin-bottom: 12px; }
  .faq-item h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; color: var(--text); }
  .faq-item p { font-size: 0.95rem; color: var(--muted); line-height: 1.6; margin: 0; }
  .pub-content.ar h2, .pub-content.ar h3, .pub-content.ar h4, .pub-content.ar p { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; }

  /* CONTACT SECTION */
  .contact { margin-top: 64px; padding-top: 48px; border-top: 1px solid var(--border); text-align: center; }
  .contact-label { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); margin-bottom: 10px; }
  .contact h2 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(1.6rem, 4vw, 2.4rem); letter-spacing: -0.5px; margin-bottom: 10px; }
  .contact h2 span { color: var(--accent); }
  .contact p { font-size: 1.15rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; font-weight: 500; max-width: 480px; margin: 0 auto 32px; line-height: 1.7; }
  .contact-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
  .contact-link { display: flex; align-items: center; gap: 8px; padding: 10px 20px; background: var(--surface); border: 1px solid var(--border); border-radius: 4px; color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; text-decoration: none; transition: all 0.2s; }
  .contact-link:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
  .contact-link .icon { font-size: 1rem; }
  /* TOASTS */
  .toast-container { position: fixed; bottom: 24px; right: 24px; display: flex; flex-direction: column; gap: 8px; z-index: 9999; pointer-events: none; }
  .toast { display: flex; align-items: flex-start; gap: 10px; padding: 12px 16px; border-radius: 4px; font-size: 0.78rem; font-family: 'JetBrains Mono', monospace; line-height: 1.5; max-width: 360px; pointer-events: auto; animation: toastIn 0.25s ease forwards; border: 1px solid; }
  @keyframes toastIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .toast.dismissing { animation: toastOut 0.25s ease forwards; }
  @keyframes toastOut { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(10px); } }
  .toast { box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
  .toast-error { background: #fff1f1; border-color: #f3b4b4; color: #b42318; }
  .toast-success { background: #f1f0ff; border-color: #c9c5ff; color: #4b42d6; }
  .toast-info { background: var(--surface); border-color: var(--border); color: var(--text); }
  [data-theme="dark"] .toast-error { background: #3b1a1f; border-color: #7a2e38; color: #ffc2c2; }
  [data-theme="dark"] .toast-success { background: #25224a; border-color: #4b45a0; color: #d4d1ff; }
  .toast-close { background: none; border: none; color: inherit; opacity: 0.7; cursor: pointer; font-size: 1.1rem; padding: 0; line-height: 1; flex-shrink: 0; margin-top: 1px; }
  .toast-close:hover { opacity: 1; }
  /* DARK THEME */
  [data-theme="dark"] {
    --bg: #131318; --surface: #1b1b20; --surface2: #2a292f;
    --border: #464555; --text: #e4e1e9; --muted: #a09eb0;
    --accent: #8781ff; --accent2: #c4c0ff;
  }
  [data-theme="dark"] body { background: var(--bg); }
  /* THEME TOGGLE */
  .theme-btn { background: var(--surface2); border: 1px solid var(--border); color: var(--text); width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: all 0.2s; flex-shrink: 0; }
  .theme-btn:hover { border-color: var(--accent); transform: rotate(20deg); }
  /* ENTRANCE ANIMATIONS */
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .hero { animation: fadeSlideUp 0.55s ease both; }
  .how-strip { animation: fadeSlideUp 0.55s 0.1s ease both; }
  .trust-badges { animation: fadeSlideUp 0.55s 0.18s ease both; }
  .main-grid { animation: fadeSlideUp 0.55s 0.25s ease both; }
  .testimonials { animation: fadeSlideUp 0.55s 0.32s ease both; }
  /* PANEL GLOW */
  .panel { box-shadow: 0 0 0 1px rgba(108,99,255,0.15), 0 8px 32px rgba(0,0,0,0.28); }
  /* HERO */
  .hero { margin-bottom: 48px; }
  .hero-tagline { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
  .hero-tagline::before { content: ''; display: inline-block; width: 24px; height: 1px; background: var(--accent); }
  .hero h2 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2.2rem, 5.5vw, 3.8rem); line-height: 1.06; letter-spacing: -1.5px; margin-bottom: 16px; }
  .hero h2 span { background: linear-gradient(135deg, var(--accent2) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .hero-sub { font-size: 1.15rem; font-weight: 500; color: var(--muted); font-family: 'JetBrains Mono', monospace; line-height: 1.75; max-width: 500px; margin-bottom: 30px; }
  .hero-sub.ar { text-align: center; font-size: 1.15rem; font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-weight: 500; }
  .hero-stats { display: flex; gap: 32px; flex-wrap: wrap; }
  .hero-stat .num { font-family: 'Space Grotesk', sans-serif; font-size: 1.9rem; color: var(--accent); display: block; line-height: 1; }
  .hero-stat .label { font-size: 0.68rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; letter-spacing: 0.06em; margin-top: 2px; display: block; }
  /* HOW IT WORKS */
  .how-strip { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; margin-bottom: 20px; }
  .how-step { background: var(--surface); padding: 20px; display: flex; align-items: flex-start; gap: 14px; }
  .how-num { font-family: 'Space Grotesk', sans-serif; font-size: 2rem; color: var(--accent); opacity: 0.35; line-height: 1; flex-shrink: 0; }
  .how-text h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 4px; letter-spacing: 0.03em; }
  .how-text p { font-size: 0.95rem; font-weight: 500; color: var(--muted); font-family: 'JetBrains Mono', monospace; line-height: 1.55; }
  .how-strip.ar .how-text h4 { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-size: 1.1rem; }
  .how-strip.ar .how-text p { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-size: 0.95rem; font-weight: 500; }
  @media (max-width: 600px) { .how-strip { grid-template-columns: 1fr; } }
  /* TRUST BADGES */
  .trust-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
  .trust-badge { display: flex; align-items: center; gap: 5px; padding: 5px 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 100px; font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; font-weight: 500; color: var(--muted); }
  .trust-badges.ar .trust-badge { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; font-size: 0.85rem; font-weight: 500; }
  .trust-badge .check { color: var(--accent); }
  /* TESTIMONIALS */
  .testimonials { margin-top: 48px; }
  .testimonials-label { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); margin-bottom: 14px; }
  .testimonials-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
  .testimonial { background: var(--surface); border: 1px solid var(--border); border-radius: 4px; padding: 18px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }
  .testimonial-stars { font-size: 0.72rem; color: var(--accent); margin-bottom: 10px; letter-spacing: 2px; }
  .testimonial p { font-size: 0.78rem; color: var(--text); font-family: 'JetBrains Mono', monospace; line-height: 1.65; margin-bottom: 14px; opacity: 0.88; }
  .testimonial-author { display: flex; align-items: center; gap: 10px; }
  .testimonial-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 700; color: #fff; flex-shrink: 0; }
  .testimonial-name { font-size: 0.76rem; font-weight: 700; }
  .testimonial-role { font-size: 0.67rem; color: var(--muted); font-family: 'JetBrains Mono', monospace; }
  @media (max-width: 700px) { .testimonials-grid { grid-template-columns: 1fr; } }
  /* ARABIC SCALING */
  [dir="rtl"] .contact p, [dir="rtl"] .upload-zone p, [dir="rtl"] .upload-zone h3, [dir="rtl"] .output-empty p, [dir="rtl"] .cv-textarea::placeholder, [dir="rtl"] .job-input::placeholder {
    font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif;
    font-weight: 600;
  }
  /* Letter-spacing and the monospace font break up joined Arabic letters */
  [dir="rtl"] .hero-tagline, [dir="rtl"] .hero-tagline span, [dir="rtl"] .toast { font-family: 'Cairo', 'Inter', Tahoma, Arial, sans-serif; letter-spacing: 0; text-transform: none; }
  [dir="rtl"] .toast { font-size: 0.9rem; font-weight: 600; }
  [dir="rtl"] .contact p { font-size: 1.15rem; }
  [dir="rtl"] .upload-zone h3 { font-size: 1.35rem; font-weight: 700; }
  [dir="rtl"] .upload-zone p { font-size: 1.05rem; }
  [dir="rtl"] .output-empty p { font-size: 1.05rem; }
  [dir="rtl"] .cv-textarea::placeholder, [dir="rtl"] .job-input::placeholder { font-size: 1.05rem; }
  /* PHONES: get the tool onto the first screen */
  @media (max-width: 700px) {
    .app { padding-top: 8px; }
    .header { margin-bottom: 16px; }
    .top-section { display: flex; flex-direction: column; }
    .top-section > .hero { order: 0; margin-bottom: 14px; }
    .top-section > .trust-badges { order: 1; }
    .top-section > .main-grid { order: 2; }
    .top-section > .how-strip { order: 3; margin: 32px 0 0; }
    .hero-tagline { margin-bottom: 8px; }
    .hero h2 { font-size: 2rem; letter-spacing: -1px; margin-bottom: 10px; }
    .hero-sub, .hero-sub.ar { font-size: 0.95rem; line-height: 1.6; margin-bottom: 0 !important; }
    /* Trust badges: one swipeable row instead of three wrapped rows */
    .trust-badges { flex-wrap: nowrap; overflow-x: auto; justify-content: flex-start !important; margin: 0 -24px 18px; padding: 0 24px 2px; scrollbar-width: none; }
    .trust-badges::-webkit-scrollbar { display: none; }
    .trust-badge { flex-shrink: 0; }
  }
  /* MOBILE FIXES */
  @media (max-width: 480px) {
    .tips-grid { grid-template-columns: 1fr; }
    .score-card { flex-direction: column; gap: 10px; }
    .score-num { font-size: 2.2rem; min-width: auto; }
    .output-actions { flex-direction: column; }
    /* Top of the screen on phones so toasts never cover the Optimize button */
    .toast-container { right: 12px; left: 12px; top: 12px; bottom: auto; }
    .toast { max-width: 100%; }
  }
`;
