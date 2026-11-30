import { Button } from '@/app/ui-kit/Button/Button';
import { usePresenter } from './logic/usePresenter';

export const LoginPage = () => {
  const {
    email,
    isLoading,
    errorMessage,
    explorerHref,
    onEmailChange,
    onSubmit,
  } = usePresenter();

  return (
    <main className="grid flex-1 place-items-center py-8">
      <section className="w-full max-w-md rounded-3xl border border-cyan-400/30 bg-slate-900/80 p-6 shadow-xl shadow-cyan-500/10 sm:p-8">
        <h1 className="text-3xl font-black tracking-tight text-white">
          Вход в Showroom
        </h1>
        <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit}>
          <label
            className="text-sm font-medium text-cyan-100"
            htmlFor="login-email"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            disabled={isLoading}
            onChange={onEmailChange}
            className="rounded-xl border border-cyan-400/30 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30"
          />
          {errorMessage && (
            <p className="text-sm text-rose-300" role="alert">
              {errorMessage}
            </p>
          )}
          <Button type="submit" disabled={isLoading}>
            Войти
          </Button>
        </form>
        <a
          className="mt-5 inline-block text-sm text-cyan-300 hover:underline"
          href={explorerHref}
        >
          Вернуться к поиску
        </a>
      </section>
    </main>
  );
};
