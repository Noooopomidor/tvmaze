import { Button } from '@/app/ui-kit/Button/Button';
import { tw } from '@/app/ui-kit/tw';
import type { ToastProps } from './types';

const variants = {
  success: tw('border-cyan-400/40 shadow-cyan-500/15'),
  error: tw('border-fuchsia-400/50 shadow-fuchsia-500/20'),
};

export const Toast = ({ kind, message, onDismiss }: ToastProps) => (
  <div
    className={tw(
      'flex items-start gap-3 rounded-2xl border bg-slate-900 p-4 text-slate-100 shadow-xl',
      variants[kind],
    )}
    role={kind === 'error' ? 'alert' : 'status'}
  >
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-lg font-semibold text-cyan-300"
      aria-hidden="true"
    >
      {kind === 'success' ? '✓' : '!'}
    </span>
    <div className="min-w-0 flex-1">
      <p className="mb-1 text-sm font-semibold text-white">
        {kind === 'success' ? 'Готово' : 'Не получилось'}
      </p>
      <p className="text-sm leading-relaxed text-slate-300 wrap-anywhere">
        {message}
      </p>
    </div>
    <Button
      variant="ghost"
      className="min-h-8! w-8 shrink-0 p-1! text-xl! leading-none!"
      aria-label="Закрыть уведомление"
      onClick={onDismiss}
    >
      <span aria-hidden="true">×</span>
    </Button>
  </div>
);
