type Props = {
  message: string | null;
  title?: string;
  onClose: () => void;
};

// အနီရောင် error banner (alert() အစား)
// A red in-page error banner instead of alert()
export default function ErrorBanner({ message, title, onClose }: Props) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="alert alert-error alert-soft flex items-start gap-3 rounded-xl border border-error/40"
    >
      <span className="mt-0.5 text-lg">⚠</span>
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm opacity-90">{message}</p>
      </div>
      <button type="button" className="btn btn-ghost btn-xs" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}
