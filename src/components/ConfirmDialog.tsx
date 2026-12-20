import { useEffect } from "react";

type Props = {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  // warning = အဝါ (reject), error = အနီ (delete)
  tone?: "warning" | "error" | "primary";
  onConfirm: () => void;
  onCancel: () => void;
};

const toneClass = {
  warning: "btn-warning",
  error: "btn-error",
  primary: "btn-primary",
};

// browser ရဲ့ confirm() အစား theme နဲ့ကိုက်တဲ့ dialog
// A themed replacement for window.confirm()
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Confirm",
  tone = "primary",
  onConfirm,
  onCancel,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="modal modal-open" role="dialog" aria-modal="true" onClick={onCancel}>
      <div
        className="modal-box max-w-md rounded-2xl border border-white/10 bg-base-200"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-2xl font-semibold text-primary">{title}</h3>
        <p className="mt-3 text-sm text-base-content/70">{message}</p>
        <div className="modal-action">
          <button type="button" className="btn btn-ghost rounded-full" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={`btn rounded-full ${toneClass[tone]}`} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
