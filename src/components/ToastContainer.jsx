// ─── Toast Container ─────────────────────────────────────────────────────────
export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} role={t.type === "error" ? "alert" : "status"} className={`toast toast-${t.type}${t.dismissing ? " dismissing" : ""}`}>
          <span style={{ flex: 1 }}>{t.type === "error" ? "⚠ " : t.type === "success" ? "✓ " : "ℹ "}{t.message}</span>
          <button className="toast-close" onClick={() => onDismiss(t.id)} aria-label="Dismiss">×</button>
        </div>
      ))}
    </div>
  );
}
