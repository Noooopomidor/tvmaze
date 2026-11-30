import { Button } from '@/app/ui-kit/Button/Button';
import { usePresenter } from './logic/usePresenter';

export const AccountControls = () => {
  const { email, loginHref, isLoading, errorMessage, onLogout } =
    usePresenter();

  return email ? (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="max-w-40 truncate text-sm text-cyan-100 sm:max-w-56"
          title={email}
        >
          {email}
        </span>
        <Button variant="ghost" onClick={onLogout} disabled={isLoading}>
          Выйти
        </Button>
      </div>
      {errorMessage && (
        <p className="text-xs text-rose-300" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  ) : (
    <a
      className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-cyan-300"
      href={loginHref}
    >
      Войти
    </a>
  );
};
