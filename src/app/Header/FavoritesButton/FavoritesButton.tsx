import { Button } from '@/app/ui-kit/Button/Button';
import { usePresenter } from './logic/usePresenter';

export const FavoritesButton = () => {
  const { isVisible, isSelected, countLabel, ariaLabel, onClick } =
    usePresenter();

  if (!isVisible) return null;

  return (
    <Button
      variant="chip"
      className="h-10 w-24 shrink-0 gap-2! px-3! font-mono! sm:w-auto sm:px-4!"
      aria-pressed={isSelected}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className="text-base" aria-hidden="true">
        ★
      </span>
      <span className="hidden sm:inline">Избранное</span>
      <span
        className="min-w-5 text-center text-xs tabular-nums"
        aria-live="polite"
      >
        {countLabel}
      </span>
    </Button>
  );
};
