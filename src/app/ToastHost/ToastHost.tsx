import { Toast } from '@/app/ui-kit/Toast/Toast';
import { usePresenter } from './logic/usePresenter';

export const ToastHost = () => {
  const { isVisible, toasts } = usePresenter();

  if (!isVisible) return null;

  return (
    <section
      className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
      aria-label="Уведомления"
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          kind={toast.kind}
          message={toast.message}
          onDismiss={toast.onDismiss}
        />
      ))}
    </section>
  );
};
