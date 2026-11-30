import { AccountControls } from './AccountControls/AccountControls';
import { FavoritesButton } from './FavoritesButton/FavoritesButton';

export const Header = () => (
  <header className="mb-8 flex min-h-12 shrink-0 flex-wrap items-center gap-3 sm:mb-10 sm:gap-4">
    <span
      className="hidden size-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-400/10 text-2xl text-cyan-300 shadow-lg shadow-cyan-500/20 sm:flex"
      aria-hidden="true"
    >
      ◈
    </span>
    <h1 className="text-3xl leading-none font-black tracking-tighter drop-shadow-lg drop-shadow-fuchsia-500/30 sm:text-6xl">
      <span className="bg-linear-to-r from-cyan-200 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
        showroom
      </span>
      <span className="text-fuchsia-400">.</span>
    </h1>
    <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
      <FavoritesButton />
      <AccountControls />
    </div>
  </header>
);
