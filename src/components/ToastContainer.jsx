import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts } = useStore();
  if (!toasts.length) return null;

  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-item">
          <CheckCircle2 size={18} color="var(--accent)" />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
