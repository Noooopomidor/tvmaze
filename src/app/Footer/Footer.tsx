import { usePresenter } from './logic/usePresenter';

export const Footer = () => {
  const { isVisible } = usePresenter();

  if (!isVisible) return null;

  return (
    <footer className="flex flex-col justify-between gap-4 border-t border-cyan-900/50 py-6 font-mono text-xs text-slate-400 sm:flex-row">
      <span>Хорошие истории ближе, чем кажется.</span>
      <a
        className="text-cyan-300 underline decoration-cyan-800 underline-offset-4 transition-colors hover:text-fuchsia-300"
        href="https://www.tvmaze.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Данные и постеры — TVmaze ↗
      </a>
    </footer>
  );
};
